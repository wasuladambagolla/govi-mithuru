import { NextResponse } from "next/server";
import { type Schema, Type } from "@google/genai";
import {
  GEMINI_MODEL,
  createGeminiClient,
  getLanguageDirective,
  normalizeLanguage,
} from "@/lib/geminiClient";
import { buildDemoListing } from "@/lib/demoFallbacks";
import type { BuyerListingDraft, GeneratedListingResult } from "@/types/govi";

const LISTING_RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    whatsappMessage: {
      type: Type.STRING,
      description:
        "Persuasive, well-formatted bilingual (Sinhala + English, plus Tamil when Tamil language is active) WhatsApp wholesale buyer card with clean line breaks and emojis.",
    },
    smsMessage: {
      type: Type.STRING,
      description:
        "Concise plain-text SMS listing under 280 characters with crop, kg, LKR/kg price, location, harvest date, and contact number.",
    },
    buyerHighlights: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        "3 short bullet highlights describing why a wholesale buyer should pick up this lot.",
    },
  },
  required: ["whatsappMessage", "smsMessage", "buyerHighlights"],
  propertyOrdering: ["whatsappMessage", "smsMessage", "buyerHighlights"],
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      draft?: BuyerListingDraft;
      language?: unknown;
      demoMode?: boolean;
    };

    const language = normalizeLanguage(body.language);
    const draft = body.draft;
    const demoMode = Boolean(body.demoMode);

    if (
      !draft ||
      !draft.cropName?.trim() ||
      !draft.quantityKg?.trim() ||
      !draft.district?.trim() ||
      !draft.askingPriceLkr?.trim()
    ) {
      return NextResponse.json(
        {
          error:
            "Crop name, quantity, district, and asking price are required.",
        },
        { status: 400 }
      );
    }

    if (demoMode) {
      const listing = buildDemoListing(draft, language);
      return NextResponse.json({
        listing,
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

    const systemInstruction = [
      "You are a Sri Lankan Agricultural Commerce Copywriter helping smallholder farmers sell directly to wholesale buyers via WhatsApp groups and SMS.",
      "Always craft `whatsappMessage` as a crisp, trustworthy bilingual (Sinhala + English) wholesale post with WhatsApp bold formatting (*text*), clean spacing, and emojis. If the selected UI language is Tamil (`ta`), also include a concise Tamil summary block inside `whatsappMessage`.",
      `For \`buyerHighlights\`: ${getLanguageDirective(language)}`,
    ].join("\n\n");

    const prompt = [
      "Generate a polished wholesale buyer listing for this farm lot:",
      `- Crop: ${draft.cropName}`,
      `- Quantity: ${draft.quantityKg} kg`,
      `- Quality Grade: ${draft.qualityGrade || "Grade A / Wholesale"}`,
      `- Harvest Date: ${draft.harvestDate || "Today"}`,
      `- Location: ${draft.village ? `${draft.village}, ${draft.district}` : draft.district}`,
      `- Asking Price: LKR ${draft.askingPriceLkr}/kg`,
      `- Contact Phone/WhatsApp: ${draft.contactNumber || "Available on request"}`,
      draft.healthNote ? `- Field Quality / Health Note: ${draft.healthNote}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        systemInstruction,
        temperature: 0.4,
        responseMimeType: "application/json",
        responseSchema: LISTING_RESPONSE_SCHEMA,
      },
    });

    const rawText = response.text?.trim();
    if (!rawText) {
      throw new Error("Empty listing response from Gemini.");
    }

    const parsed = JSON.parse(rawText) as Partial<GeneratedListingResult>;
    const fallback = buildDemoListing(draft, language);
    const listing: GeneratedListingResult = {
      whatsappMessage: parsed.whatsappMessage || fallback.whatsappMessage,
      smsMessage: parsed.smsMessage || fallback.smsMessage,
      buyerHighlights:
        Array.isArray(parsed.buyerHighlights) && parsed.buyerHighlights.length > 0
          ? parsed.buyerHighlights.slice(0, 3).map(String)
          : fallback.buyerHighlights,
    };

    return NextResponse.json({
      listing,
      mode: "gemini",
      model: GEMINI_MODEL,
      language,
    });
  } catch (error) {
    console.error("Error in /api/generate-listing:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Failed to generate buyer listing.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
