import { GoogleGenAI } from "@google/genai";
import type { Language } from "@/data/sriLankaMarketData";

export const GEMINI_MODEL = "gemini-3.5-flash-lite";

const PLACEHOLDER_KEYS = new Set([
  "",
  "your_actual_gemini_api_key_here",
  "YOUR_GEMINI_API_KEY",
]);

export function getConfiguredApiKey(): string | null {
  const raw = process.env.GEMINI_API_KEY?.trim() ?? "";
  if (PLACEHOLDER_KEYS.has(raw)) {
    return null;
  }
  return raw;
}

export function createGeminiClient(): GoogleGenAI | null {
  const apiKey = getConfiguredApiKey();
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

export function getLanguageDirective(language: Language): string {
  switch (language) {
    case "si":
      return "Respond strictly in natural, conversational Sri Lankan Sinhala (සිංහල) that smallholder farmers easily understand. Use familiar Sri Lankan agricultural terminology.";
    case "ta":
      return "Respond strictly in natural, conversational Sri Lankan Tamil (தமிழ்) that smallholder farmers easily understand. Use familiar Sri Lankan agricultural terminology.";
    case "en":
    default:
      return "Respond strictly in clear, practical Sri Lankan English tailored to smallholder farmers.";
  }
}

export function normalizeLanguage(value: unknown): Language {
  if (value === "si" || value === "ta" || value === "en") {
    return value;
  }
  return "en";
}
