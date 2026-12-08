import { NextResponse } from "next/server";
import {
  type Content,
  type FunctionDeclaration,
  type Part,
  Type,
} from "@google/genai";
import {
  GEMINI_MODEL,
  createGeminiClient,
  getLanguageDirective,
  normalizeLanguage,
} from "@/lib/geminiClient";
import {
  calculateHarvestProfit,
  getWholesalePrices,
} from "@/lib/marketTools";
import { buildDemoMarketAdvisor } from "@/lib/demoFallbacks";
import type {
  AdvisorVerdict,
  MarketAdvisorRecommendation,
  ToolCallTraceEntry,
} from "@/types/govi";

const TOOL_DECLARATIONS: FunctionDeclaration[] = [
  {
    name: "getWholesalePrices",
    description:
      "Queries live Sri Lankan Dedicated Economic Center wholesale crop prices (Dambulla, Peliyagoda, Tambuttegama, Nuwara Eliya) in LKR per kg, 7-day price trends, and highest-paying market center.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        cropName: {
          type: Type.STRING,
          description:
            "Crop name in English, Sinhala, or Tamil (e.g., Green Chili, Tomato, Red Onion, Big Onion, Potato, Brinjal, Nadu Paddy).",
        },
        marketCenter: {
          type: Type.STRING,
          description:
            "Optional specific economic center filter: dambulla, peliyagoda, tambuttegama, or nuwara_eliya. Omit to compare all 4 centers.",
        },
      },
      required: ["cropName"],
    },
  },
  {
    name: "calculateHarvestProfit",
    description:
      "Computes gross revenue, estimated lorry/handling transport costs from the farmer's Sri Lankan district to each Economic Center, and net profit in LKR.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        cropName: {
          type: Type.STRING,
          description: "Crop name to evaluate.",
        },
        estimatedKg: {
          type: Type.NUMBER,
          description: "Estimated harvest weight in kilograms (kg).",
        },
        district: {
          type: Type.STRING,
          description:
            "Farmer district in Sri Lanka (e.g., Kurunegala, Anuradhapura, Matale, Polonnaruwa, Nuwara Eliya, Badulla, Puttalam, Jaffna, Hambantota, Kandy).",
        },
      },
      required: ["cropName", "estimatedKg", "district"],
    },
  },
];

function executeMarketTool(
  toolName: string,
  args: Record<string, unknown>
): Record<string, unknown> {
  if (toolName === "getWholesalePrices") {
    const cropName = String(args.cropName ?? "");
    const marketCenter =
      typeof args.marketCenter === "string" ? args.marketCenter : undefined;
    return getWholesalePrices(cropName, marketCenter) as unknown as Record<
      string,
      unknown
    >;
  }

  if (toolName === "calculateHarvestProfit") {
    const cropName = String(args.cropName ?? "");
    const estimatedKg = Number(args.estimatedKg ?? 100);
    const district = String(args.district ?? "Kurunegala");
    return calculateHarvestProfit(
      cropName,
      estimatedKg,
      district
    ) as unknown as Record<string, unknown>;
  }

  return { error: `Unknown tool requested: ${toolName}` };
}

function sanitizeVerdict(value: unknown): AdvisorVerdict {
  if (
    value === "SELL_NOW" ||
    value === "HOLD_AND_MONITOR" ||
    value === "TARGET_SPECIFIC_MARKET"
  ) {
    return value;
  }
  return "TARGET_SPECIFIC_MARKET";
}

function parseAdvisorJson(
  rawText: string,
  toolLogs: ToolCallTraceEntry[]
): MarketAdvisorRecommendation {
  const cleaned = rawText
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();

  const jsonStart = cleaned.indexOf("{");
  const jsonEnd = cleaned.lastIndexOf("}");
  const candidate =
    jsonStart !== -1 && jsonEnd > jsonStart
      ? cleaned.slice(jsonStart, jsonEnd + 1)
      : cleaned;

  try {
    const parsed = JSON.parse(candidate) as Partial<MarketAdvisorRecommendation>;
    const profitTrace = [...toolLogs]
      .reverse()
      .find((t) => t.toolName === "calculateHarvestProfit");
    const bestNet = profitTrace?.result?.bestNetMarket as
      | { centerName?: string; estimatedNetRevenueLkr?: number }
      | undefined;

    return {
      recommendationHeadline:
        parsed.recommendationHeadline || "Market Harvest Recommendation",
      actionVerdict: sanitizeVerdict(parsed.actionVerdict),
      bestMarketCenter:
        parsed.bestMarketCenter || bestNet?.centerName || "Dambulla",
      cropMatched: parsed.cropMatched || "Crop",
      estimatedQuantityKg: Number(parsed.estimatedQuantityKg ?? 100),
      expectedNetProfitLkr: Number(
        parsed.expectedNetProfitLkr ?? bestNet?.estimatedNetRevenueLkr ?? 0
      ),
      summary: parsed.summary || rawText,
      reasoningPoints: Array.isArray(parsed.reasoningPoints)
        ? parsed.reasoningPoints.map(String)
        : [],
      harvestWindowAdvice:
        parsed.harvestWindowAdvice ||
        "Harvest in cool morning hours and dispatch early to catch peak wholesale bidding.",
      riskAlerts: Array.isArray(parsed.riskAlerts)
        ? parsed.riskAlerts.map(String)
        : [],
      spokenSummary:
        parsed.spokenSummary || parsed.summary || parsed.recommendationHeadline || rawText,
    };
  } catch {
    return {
      recommendationHeadline: "Sri Lanka Market Advisor Summary",
      actionVerdict: "TARGET_SPECIFIC_MARKET",
      bestMarketCenter: "Dambulla",
      cropMatched: "Produce",
      estimatedQuantityKg: 100,
      expectedNetProfitLkr: 0,
      summary: rawText,
      reasoningPoints: [],
      harvestWindowAdvice:
        "Coordinate morning lorry dispatch for peak economic center arrivals.",
      riskAlerts: [],
      spokenSummary: rawText.slice(0, 260),
    };
  }
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let query = "";
    let language = normalizeLanguage("en");
    let demoMode = false;
    let audioBlob: Blob | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      query = String(formData.get("query") ?? "").trim();
      language = normalizeLanguage(formData.get("language"));
      demoMode = formData.get("demoMode") === "true";
      const audio = formData.get("audio");
      if (audio instanceof Blob && audio.size > 0) {
        audioBlob = audio;
      }
    } else {
      const body = (await request.json()) as {
        query?: string;
        language?: unknown;
        demoMode?: boolean;
      };
      query = String(body.query ?? "").trim();
      language = normalizeLanguage(body.language);
      demoMode = Boolean(body.demoMode);
    }

    if (!query && !audioBlob) {
      return NextResponse.json(
        { error: "Please enter or speak a market question." },
        { status: 400 }
      );
    }

    if (demoMode) {
      const demo = buildDemoMarketAdvisor(
        query || "I have 250kg of Green Chili in Kurunegala.",
        language
      );
      return NextResponse.json({
        recommendation: demo.recommendation,
        toolCalls: demo.toolCalls,
        turnsExecuted: 2,
        mode: "demo",
        model: `${GEMINI_MODEL} (demo)`,
        language,
      });
    }

    const ai = createGeminiClient();
    if (!ai) {
      return NextResponse.json(
        {
          error:
            "GEMINI_API_KEY is not configured in .env.local. Add your Google AI Studio key or enable Demo Mode.",
          code: "MISSING_API_KEY",
        },
        { status: 503 }
      );
    }

    const userParts: Part[] = [];
    if (audioBlob) {
      const audioBuffer = Buffer.from(await audioBlob.arrayBuffer());
      const audioMime =
        (audioBlob.type || "audio/webm").split(";")[0] || "audio/webm";
      userParts.push({
        inlineData: {
          mimeType: audioMime,
          data: audioBuffer.toString("base64"),
        },
      });
    }

    userParts.push({
      text:
        query ||
        "Listen to the farmer's spoken question in the attached audio, call the required wholesale price and harvest profit tools, and provide the final recommendation.",
    });

    const systemInstruction = [
      "You are Govi Mithuru's Sri Lankan Agricultural Market & Harvest Timing Agent.",
      getLanguageDirective(language),
      "ALWAYS call the provided tools (`getWholesalePrices` and, whenever quantity or district is mentioned or implied, `calculateHarvestProfit`) BEFORE giving advice. Never invent wholesale prices.",
      "Once all tool data is collected, return ONLY a raw valid JSON object (no markdown fences, no commentary outside JSON) matching this exact structure:",
      `{
  "recommendationHeadline": "short actionable headline in the requested language",
  "actionVerdict": "SELL_NOW" | "HOLD_AND_MONITOR" | "TARGET_SPECIFIC_MARKET",
  "bestMarketCenter": "Dambulla" | "Peliyagoda" | "Tambuttegama" | "Nuwara Eliya",
  "cropMatched": "crop name",
  "estimatedQuantityKg": number,
  "expectedNetProfitLkr": number,
  "summary": "clear 2-3 sentence commercial explanation with exact LKR numbers",
  "reasoningPoints": ["bullet 1", "bullet 2", "bullet 3"],
  "harvestWindowAdvice": "specific harvest & lorry timing advice",
  "riskAlerts": ["post-harvest or market risk 1", "risk 2"],
  "spokenSummary": "concise 2-sentence natural summary for TTS playback"
}`,
    ].join("\n\n");

    const contents: Content[] = [{ role: "user", parts: userParts }];
    const toolLogs: ToolCallTraceEntry[] = [];
    let turnsExecuted = 0;
    let finalResponseText = "";

    const MAX_TURNS = 5;
    for (let turn = 0; turn < MAX_TURNS; turn++) {
      turnsExecuted = turn + 1;
      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents,
        config: {
          systemInstruction,
          temperature: 0.2,
          tools: [{ functionDeclarations: TOOL_DECLARATIONS }],
        },
      });

      const functionCalls = response.functionCalls;
      if (functionCalls && functionCalls.length > 0) {
        const modelContent = response.candidates?.[0]?.content;
        if (modelContent) {
          contents.push(modelContent);
        } else {
          contents.push({
            role: "model",
            parts: functionCalls.map((fc) => ({ functionCall: fc })),
          });
        }

        const functionResponseParts: Part[] = [];
        for (const fc of functionCalls) {
          const toolName = fc.name || "unknown";
          const args = (fc.args as Record<string, unknown>) || {};
          const startedAt = Date.now();
          const result = executeMarketTool(toolName, args);
          const durationMs = Math.max(1, Date.now() - startedAt);

          toolLogs.push({
            step: toolLogs.length + 1,
            toolName,
            args,
            result,
            durationMs,
          });

          functionResponseParts.push({
            functionResponse: {
              id: fc.id,
              name: toolName,
              response: { output: result },
            },
          });
        }

        contents.push({
          role: "user",
          parts: functionResponseParts,
        });
        continue;
      }

      finalResponseText = response.text?.trim() || "";
      break;
    }

    if (!finalResponseText) {
      throw new Error("Market advisor did not produce a final response.");
    }

    const recommendation = parseAdvisorJson(finalResponseText, toolLogs);

    return NextResponse.json({
      recommendation,
      toolCalls: toolLogs,
      turnsExecuted,
      mode: "gemini",
      model: GEMINI_MODEL,
      language,
    });
  } catch (error) {
    console.error("Error in /api/market-advisor:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Failed to run market advisor.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
