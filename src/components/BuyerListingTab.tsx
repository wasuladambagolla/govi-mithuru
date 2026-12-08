"use client";

import React, { useMemo, useState } from "react";
import {
  Sparkles,
  Copy,
  Check,
  MessageCircle,
  Smartphone,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  DISTRICT_TRANSPORT_PROFILES,
  SRI_LANKA_MARKET_DATA,
} from "@/data/sriLankaMarketData";
import { useLanguage } from "@/context/LanguageContext";
import { buildDemoListing } from "@/lib/demoFallbacks";
import { resolveCropEntry } from "@/lib/marketTools";
import type {
  BuyerListingDraft,
  GenerateListingApiResponse,
  GeneratedListingResult,
} from "@/types/govi";

interface BuyerListingTabProps {
  draft: BuyerListingDraft;
  onDraftChange: (updated: BuyerListingDraft) => void;
  onEnableDemoMode: () => void;
}

export function BuyerListingTab({
  draft,
  onDraftChange,
  onEnableDemoMode,
}: BuyerListingTabProps) {
  const { language, t, demoMode } = useLanguage();

  const [aiResult, setAiResult] = useState<{
    listing: GeneratedListingResult;
    mode: string;
    model: string;
    signature: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isMissingKeyError, setIsMissingKeyError] = useState(false);

  const [previewChannel, setPreviewChannel] = useState<"whatsapp" | "sms">(
    "whatsapp"
  );
  const [copied, setCopied] = useState(false);

  const draftSignature = useMemo(
    () => JSON.stringify({ draft, language }),
    [draft, language]
  );

  const activeAiResult =
    aiResult && aiResult.signature === draftSignature ? aiResult : null;

  const instantTemplate = useMemo(
    () => buildDemoListing(draft, language),
    [draft, language]
  );

  const activeListing = activeAiResult?.listing || instantTemplate;
  const aiMeta = activeAiResult
    ? { mode: activeAiResult.mode, model: activeAiResult.model }
    : null;
  const activeMessage =
    previewChannel === "whatsapp"
      ? activeListing.whatsappMessage
      : activeListing.smsMessage;

  const matchedMarketCrop = useMemo(
    () => resolveCropEntry(draft.cropName),
    [draft.cropName]
  );

  const topDecAverage = useMemo(() => {
    if (!matchedMarketCrop) return null;
    const all = Object.values(matchedMarketCrop.prices);
    return Math.max(...all.map((p) => p.avgPriceLkr));
  }, [matchedMarketCrop]);

  const updateField = <K extends keyof BuyerListingDraft>(
    key: K,
    value: BuyerListingDraft[K]
  ) => {
    onDraftChange({ ...draft, [key]: value });
  };

  const handlePolishWithAi = async (forceDemo = false) => {
    if (
      !draft.cropName.trim() ||
      !draft.quantityKg.trim() ||
      !draft.district.trim() ||
      !draft.askingPriceLkr.trim()
    ) {
      setErrorMsg(t.listing.validationError);
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setIsMissingKeyError(false);

    try {
      const resp = await fetch("/api/generate-listing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          draft,
          language,
          demoMode: demoMode || forceDemo,
        }),
      });

      const data = (await resp.json()) as GenerateListingApiResponse & {
        error?: string;
        code?: string;
      };

      if (!resp.ok) {
        if (data.code === "MISSING_API_KEY") {
          setIsMissingKeyError(true);
        }
        throw new Error(data.error || "Failed to polish buyer listing.");
      }

      setAiResult({
        listing: data.listing,
        mode: data.mode,
        model: data.model,
        signature: draftSignature,
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not generate listing."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    activeListing.whatsappMessage
  )}`;

  return (
    <div className="space-y-5">
      {/* Hero Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-[#065F46] via-emerald-800 to-[#1F4F3B] text-white p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight">
              {t.listing.heroTitle}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-emerald-100 leading-relaxed max-w-2xl">
              {t.listing.heroSubtitle}
            </p>
          </div>
          <span className="self-start inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-xs font-semibold shrink-0">
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp & SMS Bridge
          </span>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Farmer Harvest Form */}
        <section className="lg:col-span-6 rounded-2xl border-2 border-[#D9CEB8] bg-white p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-bold text-[#17221B]">
              {t.listing.formTitle}
            </h3>
            {draft.healthNote && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 text-[11px] font-bold text-emerald-950">
                <ShieldCheck className="h-3.5 w-3.5" />
                {t.listing.healthBadgePrefix.replace(/:\s*$/, "")}
              </span>
            )}
          </div>

          {/* Quick Crop Chips */}
          <div className="flex flex-wrap gap-1.5">
            {SRI_LANKA_MARKET_DATA.map((crop) => {
              const selected =
                draft.cropName.toLowerCase() === crop.name.en.toLowerCase();
              const topAvg = Math.max(
                ...Object.values(crop.prices).map((p) => p.avgPriceLkr)
              );
              return (
                <button
                  key={crop.cropId}
                  type="button"
                  onClick={() =>
                    onDraftChange({
                      ...draft,
                      cropName: crop.name.en,
                      askingPriceLkr: String(topAvg),
                    })
                  }
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                    selected
                      ? "bg-emerald-800 text-white border-emerald-800"
                      : "bg-[#FAF5EB] text-[#26362B] border-[#DDD1B8] hover:border-emerald-700"
                  }`}
                >
                  {crop.name[language]}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="listing-crop"
                className="block text-xs font-bold text-[#2C3B31] mb-1"
              >
                {t.listing.cropNameLabel}
              </label>
              <input
                id="listing-crop"
                type="text"
                value={draft.cropName}
                onChange={(e) => updateField("cropName", e.target.value)}
                className="w-full rounded-xl border-2 border-[#D7CCB6] bg-[#FFFDF9] px-3 py-2.5 text-sm font-medium text-[#17221B] min-h-[44px]"
              />
            </div>

            <div>
              <label
                htmlFor="listing-qty"
                className="block text-xs font-bold text-[#2C3B31] mb-1"
              >
                {t.listing.quantityLabel}
              </label>
              <input
                id="listing-qty"
                type="number"
                min={1}
                value={draft.quantityKg}
                onChange={(e) => updateField("quantityKg", e.target.value)}
                className="w-full rounded-xl border-2 border-[#D7CCB6] bg-[#FFFDF9] px-3 py-2.5 text-sm font-medium text-[#17221B] min-h-[44px]"
              />
            </div>

            <div>
              <label
                htmlFor="listing-grade"
                className="block text-xs font-bold text-[#2C3B31] mb-1"
              >
                {t.listing.qualityGradeLabel}
              </label>
              <select
                id="listing-grade"
                value={draft.qualityGrade}
                onChange={(e) => updateField("qualityGrade", e.target.value)}
                className="w-full rounded-xl border-2 border-[#D7CCB6] bg-[#FFFDF9] px-3 py-2.5 text-sm font-medium text-[#17221B] min-h-[44px]"
              >
                {t.listing.grades.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="listing-date"
                className="block text-xs font-bold text-[#2C3B31] mb-1"
              >
                {t.listing.harvestDateLabel}
              </label>
              <input
                id="listing-date"
                type="date"
                value={draft.harvestDate}
                onChange={(e) => updateField("harvestDate", e.target.value)}
                className="w-full rounded-xl border-2 border-[#D7CCB6] bg-[#FFFDF9] px-3 py-2.5 text-sm font-medium text-[#17221B] min-h-[44px]"
              />
            </div>

            <div>
              <label
                htmlFor="listing-district"
                className="block text-xs font-bold text-[#2C3B31] mb-1"
              >
                {t.listing.districtLabel}
              </label>
              <select
                id="listing-district"
                value={draft.district}
                onChange={(e) => updateField("district", e.target.value)}
                className="w-full rounded-xl border-2 border-[#D7CCB6] bg-[#FFFDF9] px-3 py-2.5 text-sm font-medium text-[#17221B] min-h-[44px]"
              >
                {DISTRICT_TRANSPORT_PROFILES.map((d) => (
                  <option key={d.id} value={d.name.en}>
                    {d.name[language]} ({d.name.en})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="listing-village"
                className="block text-xs font-bold text-[#2C3B31] mb-1"
              >
                {t.listing.villageLabel}
              </label>
              <input
                id="listing-village"
                type="text"
                value={draft.village}
                onChange={(e) => updateField("village", e.target.value)}
                placeholder={t.listing.villagePlaceholder}
                className="w-full rounded-xl border-2 border-[#D7CCB6] bg-[#FFFDF9] px-3 py-2.5 text-sm font-medium text-[#17221B] placeholder:text-[#78827A] min-h-[44px]"
              />
            </div>

            <div>
              <label
                htmlFor="listing-price"
                className="block text-xs font-bold text-[#2C3B31] mb-1"
              >
                {t.listing.askingPriceLabel}
              </label>
              <input
                id="listing-price"
                type="number"
                min={1}
                value={draft.askingPriceLkr}
                onChange={(e) => updateField("askingPriceLkr", e.target.value)}
                className="w-full rounded-xl border-2 border-[#D7CCB6] bg-[#FFFDF9] px-3 py-2.5 text-sm font-medium text-[#17221B] min-h-[44px]"
              />
              {topDecAverage && (
                <p className="mt-1 text-[11px] font-semibold text-emerald-800">
                  {t.listing.marketRefHint} {t.common.lkr} {topDecAverage}
                  {t.common.perKg}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="listing-contact"
                className="block text-xs font-bold text-[#2C3B31] mb-1"
              >
                {t.listing.contactLabel}
              </label>
              <input
                id="listing-contact"
                type="tel"
                value={draft.contactNumber}
                onChange={(e) => updateField("contactNumber", e.target.value)}
                placeholder={t.listing.contactPlaceholder}
                className="w-full rounded-xl border-2 border-[#D7CCB6] bg-[#FFFDF9] px-3 py-2.5 text-sm font-medium text-[#17221B] placeholder:text-[#78827A] min-h-[44px]"
              />
            </div>
          </div>

          {draft.healthNote && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-950">
              <span className="font-bold">{t.listing.healthBadgePrefix} </span>
              <span>{draft.healthNote}</span>
            </div>
          )}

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
                    void handlePolishWithAi(true);
                  }}
                  className="rounded-lg bg-amber-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-900 cursor-pointer"
                >
                  {t.demoBannerEnableBtn}
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            disabled={loading}
            onClick={() => void handlePolishWithAi(false)}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3.5 text-sm sm:text-base font-bold text-white shadow-sm hover:bg-emerald-900 disabled:opacity-60 transition-colors min-h-[50px] cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>{t.listing.polishingBtn}</span>
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" />
                <span>{t.listing.polishBtn}</span>
              </>
            )}
          </button>
        </section>

        {/* Right Column: Live WhatsApp / SMS Preview Card */}
        <section className="lg:col-span-6 rounded-2xl border-2 border-[#D9CEB8] bg-white p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-[#17221B]">
              {t.listing.previewTitle}
            </h3>
            {aiMeta && (
              <span className="rounded-full bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 text-[11px] font-bold text-emerald-950">
                {aiMeta.model}
              </span>
            )}
          </div>

          {/* Channel Toggle */}
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F3ECE0] p-1 border border-[#DDD1B8]">
            <button
              type="button"
              onClick={() => setPreviewChannel("whatsapp")}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs sm:text-sm font-bold min-h-[42px] transition-all cursor-pointer ${
                previewChannel === "whatsapp"
                  ? "bg-[#075E54] text-white shadow-xs"
                  : "text-[#293A2E] hover:bg-[#E7DCC7]"
              }`}
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>{t.listing.whatsappTab}</span>
            </button>
            <button
              type="button"
              onClick={() => setPreviewChannel("sms")}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs sm:text-sm font-bold min-h-[42px] transition-all cursor-pointer ${
                previewChannel === "sms"
                  ? "bg-emerald-800 text-white shadow-xs"
                  : "text-[#293A2E] hover:bg-[#E7DCC7]"
              }`}
            >
              <Smartphone className="h-4 w-4 shrink-0" />
              <span>{t.listing.smsTab}</span>
            </button>
          </div>

          {/* Authentic WhatsApp / SMS Bubble Card */}
          <div className="rounded-2xl overflow-hidden border border-[#C9D6CA] shadow-xs">
            <div
              className={`px-4 py-2.5 text-white flex items-center justify-between text-xs font-bold ${
                previewChannel === "whatsapp" ? "bg-[#075E54]" : "bg-[#2C3E34]"
              }`}
            >
              <span>
                {previewChannel === "whatsapp"
                  ? "Sri Lanka Agri Wholesale Buyers Group"
                  : "Direct SMS Buyer Alert"}
              </span>
              <span className="opacity-85">Today</span>
            </div>

            <div
              className={`p-4 ${
                previewChannel === "whatsapp" ? "bg-[#ECE5DD]" : "bg-[#F4F6F4]"
              }`}
            >
              <div className="rounded-xl rounded-tl-xs bg-white border border-black/10 p-3.5 shadow-xs">
                <pre className="whitespace-pre-wrap break-words font-sans text-xs sm:text-sm text-[#17221B] leading-relaxed">
                  {activeMessage}
                </pre>
              </div>
            </div>
          </div>

          {/* Buyer Highlights */}
          {activeListing.buyerHighlights.length > 0 && (
            <div className="rounded-xl bg-[#FAF6EE] border border-[#E3DAC9] p-3.5 space-y-2">
              <p className="text-xs font-bold text-[#38493D]">
                {t.listing.highlightsTitle}
              </p>
              <ul className="space-y-1.5">
                {activeListing.buyerHighlights.map((hl, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#1D2D23]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* One-Click Copy & Share via WhatsApp CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center justify-center gap-2 rounded-xl border-2 border-emerald-800 bg-white px-4 py-3 text-sm font-bold text-emerald-950 hover:bg-emerald-50 transition-colors min-h-[48px] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-700" />
                  <span>{t.listing.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>{t.listing.copyBtn}</span>
                </>
              )}
            </button>

            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#0D7468] transition-colors min-h-[48px]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>{t.listing.shareWhatsappBtn}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
