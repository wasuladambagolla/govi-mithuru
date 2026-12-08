import type { Language } from "@/data/sriLankaMarketData";

export type AppTab = "diagnose" | "market" | "listing";

export type DiagnosisSeverity = "Low" | "Moderate" | "Critical";

export interface CropDiagnosisResult {
  cropIdentified: string;
  diseaseOrPestName: string;
  localSriLankanName: string;
  severity: DiagnosisSeverity;
  confidencePercentage: number;
  immediateActionSteps: string[];
  organicTreatment: string;
  chemicalTreatment: string;
  harvestImpactAdvice: string;
  spokenSummary: string;
}

export interface DiagnosisApiResponse {
  diagnosis: CropDiagnosisResult;
  mode: "gemini" | "demo";
  model: string;
  language: Language;
}

export interface ToolCallTraceEntry {
  step: number;
  toolName: string;
  args: Record<string, unknown>;
  result: Record<string, unknown>;
  durationMs: number;
}

export type AdvisorVerdict =
  | "SELL_NOW"
  | "HOLD_AND_MONITOR"
  | "TARGET_SPECIFIC_MARKET";

export interface MarketAdvisorRecommendation {
  recommendationHeadline: string;
  actionVerdict: AdvisorVerdict;
  bestMarketCenter: string;
  cropMatched: string;
  estimatedQuantityKg: number;
  expectedNetProfitLkr: number;
  summary: string;
  reasoningPoints: string[];
  harvestWindowAdvice: string;
  riskAlerts: string[];
  spokenSummary: string;
}

export interface MarketAdvisorApiResponse {
  recommendation: MarketAdvisorRecommendation;
  toolCalls: ToolCallTraceEntry[];
  turnsExecuted: number;
  mode: "gemini" | "demo";
  model: string;
  language: Language;
}

export interface BuyerListingDraft {
  cropName: string;
  quantityKg: string;
  qualityGrade: string;
  harvestDate: string;
  district: string;
  village: string;
  askingPriceLkr: string;
  contactNumber: string;
  healthNote?: string;
}

export interface GeneratedListingResult {
  whatsappMessage: string;
  smsMessage: string;
  buyerHighlights: string[];
}

export interface GenerateListingApiResponse {
  listing: GeneratedListingResult;
  mode: "gemini" | "demo";
  model: string;
  language: Language;
}
