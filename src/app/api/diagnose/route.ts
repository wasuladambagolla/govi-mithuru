import { NextResponse } from "next/server";
import { type Part, Type, type Schema } from "@google/genai";
import {
  GEMINI_MODEL,
  createGeminiClient,
  getLanguageDirective,
  normalizeLanguage,
} from "@/lib/geminiClient";
import { buildDemoDiagnosis } from "@/lib/demoFallbacks";
import type { CropDiagnosisResult, DiagnosisSeverity } from "@/types/govi";

const DIAGNOSIS_RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    cropIdentified: {
      type: Type.STRING,
      description: "Identified crop name in the requested language.",
    },
    diseaseOrPestName: {
      type: Type.STRING,
      description:
        "Accurate scientific/common disease, nutrient deficiency, or pest diagnosis.",
    },
    localSriLankanName: {
      type: Type.STRING,
      description:
        "Familiar Sri Lankan local/farmer name for this condition in the requested language.",
    },
    severity: {
      type: Type.STRING,
      format: "enum",
      enum: ["Low", "Moderate", "Critical"],
      description: "Risk level strictly one of Low, Moderate, or Critical.",
    },
    confidencePercentage: {
      type: Type.NUMBER,
      description: "Diagnostic confidence percentage from 0 to 100.",
    },
    immediateActionSteps: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3 to 4 concrete, prioritized immediate actions for the farmer.",
    },
    organicTreatment: {
      type: Type.STRING,
      description:
        "Practical Sri Lankan organic/bio remedies such as Kohomba (Neem) oil, wood ash, Trichoderma, or sticky traps.",
    },
    chemicalTreatment: {
      type: Type.STRING,
      description:
        "Department of Agriculture (DOA) Sri Lanka recommended active ingredients, dilution guidance, and mandatory Pre-Harvest Interval (PHI).",
    },
    harvestImpactAdvice: {
      type: Type.STRING,
      description:
        "Clear commercial advice on whether to harvest mature produce first or treat before harvesting.",
    },
    spokenSummary: {
      type: Type.STRING,
      description:
        "A concise 2-sentence natural summary written purely for Text-to-Speech playback in the requested language (no markdown or bullets).",
    },
  },
  required: [
    "cropIdentified",
    "diseaseOrPestName",
    "localSriLankanName",
    "severity",
    "confidencePercentage",
    "immediateActionSteps",
    "organicTreatment",
    "chemicalTreatment",
    "harvestImpactAdvice",
    "spokenSummary",
  ],
  propertyOrdering: [
    "cropIdentified",
    "diseaseOrPestName",
    "localSriLankanName",
    "severity",
    "confidencePercentage",
    "immediateActionSteps",
    "organicTreatment",
    "chemicalTreatment",
    "harvestImpactAdvice",
    "spokenSummary",
  ],
};

function sanitizeSeverity(val: unknown): DiagnosisSeverity {
  if (val === "Low" || val === "Moderate" || val === "Critical") {
    return val;
  }
  return "Moderate";
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const image = formData.get("image");
    const audio = formData.get("audio");
    const notesRaw = formData.get("notes");
    const language = normalizeLanguage(formData.get("language"));
    const sampleHint = String(formData.get("sampleHint") ?? "");
    const demoMode = formData.get("demoMode") === "true";

    const notes = typeof notesRaw === "string" ? notesRaw.trim() : "";

    if (!(image instanceof Blob) || image.size === 0) {
      return NextResponse.json(
        { error: "A crop leaf photo is required for diagnosis." },
        { status: 400 }
      );
    }

    if (demoMode) {
      const diagnosis = buildDemoDiagnosis(
        language,
        sampleHint || notes || (image instanceof File ? image.name : "")
      );
      return NextResponse.json({
        diagnosis,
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

    const imageBuffer = Buffer.from(await image.arrayBuffer());
    const imageMime = (image.type || "image/jpeg").split(";")[0] || "image/jpeg";

    const parts: Part[] = [
      {
        inlineData: {
          mimeType: imageMime,
          data: imageBuffer.toString("base64"),
        },
      },
    ];

    let hasAudio = false;
    if (audio instanceof Blob && audio.size > 0) {
      const audioBuffer = Buffer.from(await audio.arrayBuffer());
      const audioMime =
        (audio.type || "audio/webm").split(";")[0] || "audio/webm";
      parts.push({
        inlineData: {
          mimeType: audioMime,
          data: audioBuffer.toString("base64"),
        },
      });
      hasAudio = true;
    }

    const promptText = [
      "Analyze this crop leaf image from a Sri Lankan smallholder farm.",
      hasAudio
        ? "Listen carefully to the attached farmer voice description (which may be in Sinhala, Tamil, or English) and incorporate the spoken symptoms and timeline into your diagnosis."
        : "",
      notes ? `Farmer written field notes: "${notes}"` : "",
      "Provide a practical, actionable DOA-aligned field diagnosis as structured JSON matching the schema. Keep spokenSummary to 2 clear sentences with zero markdown symbols.",
    ]
      .filter(Boolean)
      .join("\n");

    parts.push({ text: promptText });

    const systemInstruction = [
      "You are an expert Sri Lankan Department of Agriculture (DOA) Crop Extension Officer assisting smallholder farmers in the field.",
      getLanguageDirective(language),
      "Keep all string fields (except the 'severity' enum which must stay strictly 'Low', 'Moderate', or 'Critical') written in the requested language.",
      "Prioritize locally accessible Sri Lankan organic inputs (Kohomba/Neem oil, wood ash, sticky traps) alongside safe DOA-recommended chemical options with explicit Pre-Harvest Interval (PHI) warnings.",
    ].join("\n");

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [{ role: "user", parts }],
      config: {
        systemInstruction,
        temperature: 0.2,
        responseMimeType: "application/json",
        responseSchema: DIAGNOSIS_RESPONSE_SCHEMA,
      },
    });

    const rawText = response.text?.trim();
    if (!rawText) {
      throw new Error("Empty response received from Gemini model.");
    }

    const parsed = JSON.parse(rawText) as Partial<CropDiagnosisResult>;
    const diagnosis: CropDiagnosisResult = {
      cropIdentified: parsed.cropIdentified || "Unknown Crop",
      diseaseOrPestName: parsed.diseaseOrPestName || "Leaf Stress / Unclear",
      localSriLankanName:
        parsed.localSriLankanName || parsed.diseaseOrPestName || "Unknown",
      severity: sanitizeSeverity(parsed.severity),
      confidencePercentage: Math.max(
        1,
        Math.min(100, Math.round(Number(parsed.confidencePercentage ?? 80)))
      ),
      immediateActionSteps:
        Array.isArray(parsed.immediateActionSteps) &&
        parsed.immediateActionSteps.length > 0
          ? parsed.immediateActionSteps.slice(0, 4).map(String)
          : ["Inspect surrounding plants and consult local Agrarian Service Officer."],
      organicTreatment:
        parsed.organicTreatment ||
        "Apply Neem (Kohomba) oil spray during cool morning hours.",
      chemicalTreatment:
        parsed.chemicalTreatment ||
        "Consult local DOA officer for crop-specific chemical dosage and PHI.",
      harvestImpactAdvice:
        parsed.harvestImpactAdvice ||
        "Inspect ripe produce separately before mixing healthy and affected harvest.",
      spokenSummary:
        parsed.spokenSummary ||
        "Leaf inspection complete. Please review the immediate action steps and treatment options.",
    };

    return NextResponse.json({
      diagnosis,
      mode: "gemini",
      model: GEMINI_MODEL,
      language,
    });
  } catch (error) {
    console.error("Error in /api/diagnose:", error);
    const message =
      error instanceof Error ? error.message : "Failed to analyze crop leaf.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
