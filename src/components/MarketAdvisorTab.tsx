"use client";

import React, { useMemo, useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Search,
  Bot,
  ChevronDown,
  ChevronUp,
  Wrench,
  Sparkles,
  Loader2,
  AlertCircle,
  ArrowRight,
  MapPin,
  Wallet,
  Clock,
  ShieldAlert,
  CheckCircle2,
} from "lucide-react";
import {
  ECONOMIC_CENTERS,
  SRI_LANKA_MARKET_DATA,
  type EconomicCenterId,
  type Language,
} from "@/data/sriLankaMarketData";
import { useLanguage } from "@/context/LanguageContext";
import { VoiceRecorderButton } from "@/components/VoiceRecorderButton";
import { SpeechPlayButton } from "@/components/SpeechPlayButton";
import type {
  MarketAdvisorApiResponse,
  MarketAdvisorRecommendation,
  ToolCallTraceEntry,
} from "@/types/govi";

const QUICK_PROMPTS: Record<Language, string[]> = {
  en: [
    "I have 250kg of Green Chili in Kurunegala. Should I harvest and sell at Dambulla today or wait?",
    "I harvested 400kg of Tomato in Matale. Which economic center gives the best net profit after transport?",
    "Compare wholesale prices for Red Onion and Potato across Sri Lanka today.",
  ],
  si: [
    "මගේ කුරුණෑගල ඉඩමේ අමු මිරිස් 250kg ක් තියෙනවා. අද දඹුල්ලට ගෙනියන එකද ලාභදායී නැත්නම් ඉන්නද?",
    "මාතලේ තක්කාලි 400kg ක් සඳහා ප්‍රවාහන ගාස්තු අඩු කළ පසු වැඩිම ලාභය ලැබෙන ආර්ථික මධ්‍යස්ථානය කුමක්ද?",
    "අද ශ්‍රී ලංකාවේ රතු ලූනු සහ අර්තාපල් තොග මිල ගණන් සසඳන්න.",
  ],
  ta: [
    "குருநாகலில் 250 கிலோ பச்சை மிளகாய் உள்ளது. இன்று தம்புள்ளையில் விற்கலாமா அல்லது காத்திருக்கலாமா?",
    "மாத்தளையில் 400 கிலோ தக்காளிக்கு போக்குவரத்து செலவுக்குப் பிறகு எந்தச் சந்தையில் அதிக இலாபம் கிடைக்கும்?",
    "இன்று இலங்கையில் சின்ன வெங்காயம் மற்றும் உருளைக்கிழங்கு மொத்த விலைகளை ஒப்பிடுங்கள்.",
  ],
};

interface MarketAdvisorTabProps {
  initialQuery?: string;
  onCreateListingFromAdvisor: (payload: {
    cropName: string;
    quantityKg?: string;
    askingPriceLkr?: string;
    district?: string;
  }) => void;
  onEnableDemoMode: () => void;
}

export function MarketAdvisorTab({
  initialQuery,
  onCreateListingFromAdvisor,
  onEnableDemoMode,
}: MarketAdvisorTabProps) {
  const { language, t, demoMode } = useLanguage();

  const [selectedCenter, setSelectedCenter] = useState<
    "all" | EconomicCenterId
  >("all");
  const [searchFilter, setSearchFilter] = useState("");

  const [customQuery, setCustomQuery] = useState<string | null>(
    initialQuery ?? null
  );
  const query = customQuery ?? QUICK_PROMPTS[language][0];
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isMissingKeyError, setIsMissingKeyError] = useState(false);

  const [recommendation, setRecommendation] =
    useState<MarketAdvisorRecommendation | null>(null);
  const [toolCalls, setToolCalls] = useState<ToolCallTraceEntry[]>([]);
  const [meta, setMeta] = useState<{
    mode: string;
    model: string;
    turnsExecuted: number;
  } | null>(null);
  const [traceExpanded, setTraceExpanded] = useState(false);

  const centerIds: EconomicCenterId[] = [
    "dambulla",
    "peliyagoda",
    "tambuttegama",
    "nuwara_eliya",
  ];

  const filteredCrops = useMemo(() => {
    const token = searchFilter.trim().toLowerCase();
    return SRI_LANKA_MARKET_DATA.filter((crop) => {
      if (!token) return true;
      return (
        crop.name.en.toLowerCase().includes(token) ||
        crop.name.si.toLowerCase().includes(token) ||
        crop.name.ta.toLowerCase().includes(token) ||
        crop.aliases.some((a) => a.toLowerCase().includes(token))
      );
    });
  }, [searchFilter]);

  const runAdvisor = async (overrideQuery?: string, forceDemo = false) => {
    const activeQuery = (overrideQuery ?? query).trim();
    if (!activeQuery && !audioBlob) return;

    setLoading(true);
    setErrorMsg(null);
    setIsMissingKeyError(false);

    try {
      let resp: Response;
      if (audioBlob) {
        const formData = new FormData();
        formData.append("query", activeQuery);
        formData.append("audio", audioBlob, "market-question.webm");
        formData.append("language", language);
        if (demoMode || forceDemo) {
          formData.append("demoMode", "true");
        }
        resp = await fetch("/api/market-advisor", {
          method: "POST",
          body: formData,
        });
      } else {
        resp = await fetch("/api/market-advisor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: activeQuery,
            language,
            demoMode: demoMode || forceDemo,
          }),
        });
      }

      const data = (await resp.json()) as MarketAdvisorApiResponse & {
        error?: string;
        code?: string;
      };

      if (!resp.ok) {
        if (data.code === "MISSING_API_KEY") {
          setIsMissingKeyError(true);
        }
        throw new Error(data.error || "Failed to consult Market Advisor.");
      }

      setRecommendation(data.recommendation);
      setToolCalls(data.toolCalls || []);
      setMeta({
        mode: data.mode,
        model: data.model,
        turnsExecuted: data.turnsExecuted,
      });
      setTraceExpanded(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to run market advisor."
      );
    } finally {
      setLoading(false);
    }
  };

  const renderTrendBadge = (trend: "rising" | "falling" | "stable", pct: number) => {
    if (trend === "rising") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 text-xs font-bold text-emerald-900">
          <TrendingUp className="h-3.5 w-3.5 text-emerald-700" />
          <span>
            {t.market.trends.rising} (+{pct.toFixed(1)}%)
          </span>
        </span>
      );
    }
    if (trend === "falling") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-red-100 border border-red-300 px-2.5 py-0.5 text-xs font-bold text-red-900">
          <TrendingDown className="h-3.5 w-3.5 text-red-700" />
          <span>
            {t.market.trends.falling} ({pct.toFixed(1)}%)
          </span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#EFE7D6] border border-[#D4C7AE] px-2.5 py-0.5 text-xs font-bold text-[#3D4B41]">
        <Minus className="h-3.5 w-3.5" />
        <span>
          {t.market.trends.stable} ({pct >= 0 ? "+" : ""}
          {pct.toFixed(1)}%)
        </span>
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-[#134E3A] via-emerald-800 to-[#785322] text-white p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight">
              {t.market.heroTitle}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-emerald-50/90 leading-relaxed max-w-2xl">
              {t.market.heroSubtitle}
            </p>
          </div>
          <span className="self-start inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-xs font-semibold shrink-0">
            <Bot className="h-3.5 w-3.5" />
            {demoMode ? t.common.demoAiBadge : "Function Calling Agent"}
          </span>
        </div>
      </section>

      {/* Interactive Ask Harvest Advisor Card */}
      <section className="rounded-2xl border-2 border-[#D9CEB8] bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#17221B] flex items-center gap-2">
              <Bot className="h-5 w-5 text-emerald-800 shrink-0" />
              <span>{t.market.advisorTitle}</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#4D5E52] mt-0.5">
              {t.market.advisorSubtitle}
            </p>
          </div>
        </div>

        {/* Quick-Tap Farmer Prompts */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-[#3C4B40]">
            {t.market.quickPromptsTitle}
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_PROMPTS[language].map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setCustomQuery(prompt);
                  void runAdvisor(prompt);
                }}
                className="rounded-xl border border-[#D4C7AE] bg-[#FAF5EB] px-3 py-2 text-left text-xs font-semibold text-[#1D3024] hover:border-emerald-700 hover:bg-emerald-50 transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Query Input + Voice Mic */}
        <div className="space-y-3">
          <textarea
            rows={2}
            value={query}
            onChange={(e) => setCustomQuery(e.target.value)}
            placeholder={t.market.queryPlaceholder}
            className="w-full rounded-xl border-2 border-[#D7CCB6] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#17221B] placeholder:text-[#78827A] focus:border-emerald-700"
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <VoiceRecorderButton
              audioBlob={audioBlob}
              onAudioChange={setAudioBlob}
              compact
              startLabel={t.market.voiceMicBtn}
              stopLabel={t.market.voiceMicListening}
            />

            <button
              type="button"
              disabled={loading}
              onClick={() => void runAdvisor()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm sm:text-base font-bold text-white shadow-sm hover:bg-emerald-900 disabled:opacity-60 transition-colors min-h-[48px] cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{t.market.askingAdvisorBtn}</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>{t.market.askAdvisorBtn}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="rounded-xl border border-red-300 bg-red-50 p-3 text-xs sm:text-sm text-red-900 space-y-2">
            <div className="flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-red-700 shrink-0 mt-0.5" />
              <span className="font-medium">{errorMsg}</span>
            </div>
            {isMissingKeyError && (
              <button
                type="button"
                onClick={() => {
                  onEnableDemoMode();
                  void runAdvisor(undefined, true);
                }}
                className="rounded-lg bg-amber-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-900 cursor-pointer"
              >
                {t.demoBannerEnableBtn}
              </button>
            )}
          </div>
        )}

        {/* Agent Tool Execution Trace + Recommendation Card */}
        {recommendation && (
          <div className="space-y-4 pt-2 border-t border-[#ECE4D5]">
            {/* Collapsible Agent Tool Execution Trace Pill */}
            {toolCalls.length > 0 && (
              <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setTraceExpanded(!traceExpanded)}
                  className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left min-h-[44px] cursor-pointer hover:bg-emerald-100/60 transition-colors"
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-800 text-white px-2.5 py-0.5 text-xs font-bold">
                      <Wrench className="h-3 w-3" />
                      {t.market.toolTraceToggle}
                    </span>
                    <span className="text-xs font-semibold text-emerald-950">
                      {toolCalls.map((c) => c.toolName).join(" → ")}
                    </span>
                    {meta && (
                      <span className="text-[11px] text-emerald-800 font-medium">
                        ({meta.turnsExecuted} turns • {meta.model})
                      </span>
                    )}
                  </div>
                  {traceExpanded ? (
                    <ChevronUp className="h-4 w-4 text-emerald-900 shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-emerald-900 shrink-0" />
                  )}
                </button>

                {traceExpanded && (
                  <div className="border-t border-emerald-200 bg-white/90 p-3 space-y-2.5">
                    {toolCalls.map((call) => (
                      <div
                        key={call.step}
                        className="rounded-lg border border-[#E2D8C4] bg-[#FCF9F3] p-2.5 text-xs space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-emerald-900">
                            {t.market.toolTraceStep} {call.step}:{" "}
                            <code className="font-mono bg-emerald-100 px-1.5 py-0.5 rounded">
                              {call.toolName}
                            </code>
                          </span>
                          <span className="text-[11px] text-[#5C6A5F]">
                            {call.durationMs}ms
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-[#4B5A4F] mb-0.5">
                              {t.market.toolTraceInput}:
                            </p>
                            <pre className="rounded bg-[#F1ECE0] p-2 text-[11px] font-mono text-[#1E2E23] overflow-x-auto">
                              {JSON.stringify(call.args, null, 2)}
                            </pre>
                          </div>
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-[#4B5A4F] mb-0.5">
                              {t.market.toolTraceOutput}:
                            </p>
                            <pre className="rounded bg-[#F1ECE0] p-2 text-[11px] font-mono text-[#1E2E23] max-h-36 overflow-auto">
                              {JSON.stringify(call.result, null, 2)}
                            </pre>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Structured Commercial Recommendation Card */}
            <div className="rounded-2xl border-2 border-emerald-700 bg-[#FAFDFB] p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-800 px-3 py-1 text-xs font-bold text-white">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {t.market.verdicts[recommendation.actionVerdict]}
                  </span>
                  <h4 className="text-lg font-bold text-[#14281D]">
                    {recommendation.recommendationHeadline}
                  </h4>
                </div>
                <SpeechPlayButton
                  text={recommendation.spokenSummary}
                  className="shrink-0"
                />
              </div>

              {/* KPI Metrics Strip */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-emerald-200 bg-white p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#4E5E52]">
                    <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                    <span>{t.market.bestCenterLabel}</span>
                  </div>
                  <p className="mt-1 text-base sm:text-lg font-bold text-emerald-900">
                    {recommendation.bestMarketCenter}
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-white p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#4E5E52]">
                    <Wallet className="h-3.5 w-3.5 text-amber-700" />
                    <span>{t.market.estNetProfitLabel}</span>
                  </div>
                  <p className="mt-1 text-base sm:text-lg font-bold text-amber-900">
                    {t.common.lkr}{" "}
                    {recommendation.expectedNetProfitLkr.toLocaleString()}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#1F3125] leading-relaxed">
                {recommendation.summary}
              </p>

              {recommendation.reasoningPoints.length > 0 && (
                <div className="space-y-1.5">
                  <h5 className="text-xs font-bold uppercase tracking-wide text-[#425447]">
                    {t.market.reasoningTitle}
                  </h5>
                  <ul className="space-y-1.5">
                    {recommendation.reasoningPoints.map((pt, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-[#1E2E23]"
                      >
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-emerald-700 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#F4EFE4] border border-[#E1D7C2] p-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#3D311E]">
                    <Clock className="h-4 w-4 text-amber-800" />
                    <span>{t.market.harvestWindowTitle}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#2F2617] leading-relaxed">
                    {recommendation.harvestWindowAdvice}
                  </p>
                </div>

                {recommendation.riskAlerts.length > 0 && (
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-950">
                      <ShieldAlert className="h-4 w-4 text-amber-700" />
                      <span>{t.market.riskAlertsTitle}</span>
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-amber-950">
                      {recommendation.riskAlerts.map((alert, idx) => (
                        <li key={idx}>• {alert}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  const matchedEntry = SRI_LANKA_MARKET_DATA.find((c) =>
                    c.name.en
                      .toLowerCase()
                      .includes(recommendation.cropMatched.toLowerCase())
                  );
                  const bestQuote = matchedEntry
                    ? Math.max(
                        ...Object.values(matchedEntry.prices).map(
                          (p) => p.avgPriceLkr
                        )
                      )
                    : undefined;
                  onCreateListingFromAdvisor({
                    cropName:
                      matchedEntry?.name.en || recommendation.cropMatched,
                    quantityKg: String(
                      recommendation.estimatedQuantityKg || 250
                    ),
                    askingPriceLkr: bestQuote ? String(bestQuote) : undefined,
                  });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-900 transition-colors min-h-[48px] cursor-pointer"
              >
                <span>{t.market.sellHarvestCta}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Economic Center Wholesale Price Board */}
      <section className="rounded-2xl border-2 border-[#D9CEB8] bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#17221B]">
              {t.market.priceBoardTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#4D5E52]">
              {t.market.priceBoardSubtitle}
            </p>
          </div>

          {/* Search Crop Input */}
          <div className="relative w-full md:w-72">
            <Search className="h-4 w-4 text-[#5F6E63] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder={t.market.searchPlaceholder}
              className="w-full rounded-xl border-2 border-[#D7CCB6] bg-[#FFFDF9] pl-9 pr-3 py-2 text-sm text-[#17221B] placeholder:text-[#78827A] focus:border-emerald-700 min-h-[42px]"
            />
          </div>
        </div>

        {/* Center Filter Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCenter("all")}
            className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors min-h-[40px] cursor-pointer ${
              selectedCenter === "all"
                ? "bg-emerald-800 text-white"
                : "bg-[#F3ECE0] text-[#28382D] hover:bg-[#E7DCC7]"
            }`}
          >
            {t.market.allCenters}
          </button>
          {centerIds.map((id) => {
            const active = selectedCenter === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedCenter(id)}
                className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors min-h-[40px] cursor-pointer ${
                  active
                    ? "bg-emerald-800 text-white"
                    : "bg-[#F3ECE0] text-[#28382D] hover:bg-[#E7DCC7]"
                }`}
              >
                {ECONOMIC_CENTERS[id].shortName[language]}
              </button>
            );
          })}
        </div>

        {/* Mobile Cards (<md) — Zero horizontal overflow */}
        <div className="space-y-3 md:hidden">
          {filteredCrops.map((crop) => {
            const visibleCenters =
              selectedCenter === "all" ? centerIds : [selectedCenter];
            const bestAvg = Math.max(
              ...visibleCenters.map((cid) => crop.prices[cid].avgPriceLkr)
            );
            return (
              <div
                key={crop.cropId}
                className="rounded-xl border border-[#DFD5C3] bg-[#FCF9F3] p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-[#142419]">
                      {crop.name[language]}
                    </h4>
                    {language !== "en" && (
                      <p className="text-[11px] font-medium text-[#546358]">
                        {crop.name.en}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onCreateListingFromAdvisor({
                        cropName: crop.name.en,
                        askingPriceLkr: String(bestAvg),
                      })
                    }
                    className="rounded-lg bg-emerald-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-900 cursor-pointer"
                  >
                    {t.market.quickUseForListing}
                  </button>
                </div>

                <div className="space-y-2">
                  {visibleCenters.map((cid) => {
                    const q = crop.prices[cid];
                    return (
                      <div
                        key={cid}
                        className="rounded-lg bg-white border border-[#E6DEC9] p-2.5 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#223428]">
                            {ECONOMIC_CENTERS[cid].shortName[language]}
                          </span>
                          <span className="text-sm font-bold text-emerald-900">
                            {t.common.lkr} {q.minPriceLkr}–{q.maxPriceLkr}
                            {t.common.perKg}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          {renderTrendBadge(q.trend, q.changePercent7d)}
                          <span className="text-[11px] font-semibold text-[#5A4E3B]">
                            {t.market.demandLevels[q.demand]}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#4E5E52] leading-snug">
                          {q.transportNote[language]}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Table (>=md) */}
        <div className="hidden md:block overflow-x-auto rounded-xl border border-[#DFD5C3]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F4EFE4] border-b border-[#DFD5C3] text-xs font-bold uppercase tracking-wide text-[#38493D]">
                <th className="py-3 px-4">{t.market.tableCrop}</th>
                <th className="py-3 px-4">{t.market.tableCenter}</th>
                <th className="py-3 px-4">{t.market.tablePrice}</th>
                <th className="py-3 px-4">{t.market.tableTrend}</th>
                <th className="py-3 px-4">{t.market.tableDemand}</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE4D5] text-sm">
              {filteredCrops.flatMap((crop) => {
                const visibleCenters =
                  selectedCenter === "all" ? centerIds : [selectedCenter];
                return visibleCenters.map((cid, idx) => {
                  const q = crop.prices[cid];
                  return (
                    <tr
                      key={`${crop.cropId}-${cid}`}
                      className="hover:bg-[#FAF6EE] transition-colors"
                    >
                      <td className="py-3 px-4 align-top">
                        {idx === 0 || selectedCenter !== "all" ? (
                          <div>
                            <p className="font-bold text-[#142419]">
                              {crop.name[language]}
                            </p>
                            {language !== "en" && (
                              <p className="text-xs text-[#546358]">
                                {crop.name.en}
                              </p>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs text-[#7D887F]">↳</span>
                        )}
                      </td>
                      <td className="py-3 px-4 align-top">
                        <p className="font-semibold text-[#1E2E23]">
                          {ECONOMIC_CENTERS[cid].shortName[language]}
                        </p>
                        <p className="text-xs text-[#5B695F] max-w-xs">
                          {q.transportNote[language]}
                        </p>
                      </td>
                      <td className="py-3 px-4 align-top font-bold text-emerald-900 whitespace-nowrap">
                        <div>
                          {t.common.lkr} {q.avgPriceLkr}
                          {t.common.perKg}
                        </div>
                        <div className="text-xs font-medium text-[#5A675D]">
                          ({q.minPriceLkr}–{q.maxPriceLkr})
                        </div>
                      </td>
                      <td className="py-3 px-4 align-top whitespace-nowrap">
                        {renderTrendBadge(q.trend, q.changePercent7d)}
                      </td>
                      <td className="py-3 px-4 align-top whitespace-nowrap">
                        <span className="text-xs font-semibold text-[#3C4B40]">
                          {t.market.demandLevels[q.demand]}
                        </span>
                      </td>
                      <td className="py-3 px-4 align-top text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() =>
                            onCreateListingFromAdvisor({
                              cropName: crop.name.en,
                              askingPriceLkr: String(q.avgPriceLkr),
                            })
                          }
                          className="rounded-lg border border-emerald-700 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-900 hover:bg-emerald-800 hover:text-white transition-colors cursor-pointer"
                        >
                          {t.market.quickUseForListing}
                        </button>
                      </td>
                    </tr>
                  );
                });
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
