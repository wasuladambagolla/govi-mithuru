"use client";

import React, { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { NavigationTabs } from "@/components/NavigationTabs";
import { ScanDiagnoseTab } from "@/components/ScanDiagnoseTab";
import { MarketAdvisorTab } from "@/components/MarketAdvisorTab";
import { BuyerListingTab } from "@/components/BuyerListingTab";
import { useLanguage } from "@/context/LanguageContext";
import { resolveCropEntry } from "@/lib/marketTools";
import type {
  AppTab,
  BuyerListingDraft,
  CropDiagnosisResult,
} from "@/types/govi";

const DEFAULT_DRAFT: BuyerListingDraft = {
  cropName: "Green Chili",
  quantityKg: "250",
  qualityGrade: "Grade A / Wholesale",
  harvestDate: new Date().toISOString().slice(0, 10),
  district: "Kurunegala",
  village: "",
  askingPriceLkr: "605",
  contactNumber: "077 450 8821",
};

export default function HomePage() {
  const { language, setDemoMode, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<AppTab>("diagnose");
  const [apiKeyConfigured, setApiKeyConfigured] = useState<boolean | null>(
    null
  );
  const [marketInitialQuery, setMarketInitialQuery] = useState<
    string | undefined
  >(undefined);
  const [marketQueryVersion, setMarketQueryVersion] = useState(0);
  const [listingDraft, setListingDraft] =
    useState<BuyerListingDraft>(DEFAULT_DRAFT);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/health")
      .then((res) => res.json())
      .then((data: { apiKeyConfigured?: boolean }) => {
        if (!cancelled) {
          setApiKeyConfigured(Boolean(data.apiKeyConfigured));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setApiKeyConfigured(null);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleCreateListingFromDiagnosis = (diagnosis: CropDiagnosisResult) => {
    const matchedCrop = resolveCropEntry(diagnosis.cropIdentified);
    const cropName = matchedCrop?.name.en || diagnosis.cropIdentified;
    const topPrice = matchedCrop
      ? Math.max(
          ...Object.values(matchedCrop.prices).map((p) => p.avgPriceLkr)
        )
      : 250;

    setListingDraft((prev) => ({
      ...prev,
      cropName,
      askingPriceLkr: String(topPrice),
      healthNote: `${diagnosis.diseaseOrPestName} (${diagnosis.severity}) — ${diagnosis.harvestImpactAdvice}`,
    }));
    setActiveTab("listing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAskMarketFromDiagnosis = (cropName: string) => {
    const matched = resolveCropEntry(cropName);
    const resolvedCrop = matched ? matched.name[language] : cropName;
    const promptByLang =
      language === "si"
        ? `මගේ කුරුණෑගල වගාවේ ${resolvedCrop} 250kg ක් තියෙනවා. අද විකිණීමට වඩාත් ලාභදායී ආර්ථික මධ්‍යස්ථානය කුමක්ද?`
        : language === "ta"
          ? `குருநாகலில் 250 கிலோ ${resolvedCrop} உள்ளது. இன்று எந்தப் பொருளாதார மத்திய நிலையத்தில் விற்க அதிக இலாபம் கிடைக்கும்?`
          : `I have 250kg of ${resolvedCrop} in Kurunegala. Which Sri Lankan economic center gives the highest net profit today?`;
    setMarketInitialQuery(promptByLang);
    setMarketQueryVersion((v) => v + 1);
    setActiveTab("market");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCreateListingFromAdvisor = (payload: {
    cropName: string;
    quantityKg?: string;
    askingPriceLkr?: string;
    district?: string;
  }) => {
    setListingDraft((prev) => ({
      ...prev,
      cropName: payload.cropName || prev.cropName,
      quantityKg: payload.quantityKg || prev.quantityKg,
      askingPriceLkr: payload.askingPriceLkr || prev.askingPriceLkr,
      district: payload.district || prev.district,
      healthNote: undefined,
    }));
    setActiveTab("listing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F1]">
      <Header apiKeyConfigured={apiKeyConfigured} />
      <NavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 mx-auto w-full max-w-6xl px-3 sm:px-6 pt-4 sm:pt-6 pb-24 md:pb-10">
        {activeTab === "diagnose" && (
          <ScanDiagnoseTab
            onCreateListingFromDiagnosis={handleCreateListingFromDiagnosis}
            onAskMarketFromDiagnosis={handleAskMarketFromDiagnosis}
            onEnableDemoMode={() => setDemoMode(true)}
          />
        )}

        {activeTab === "market" && (
          <MarketAdvisorTab
            key={`market-${marketQueryVersion}`}
            initialQuery={marketInitialQuery}
            onCreateListingFromAdvisor={handleCreateListingFromAdvisor}
            onEnableDemoMode={() => setDemoMode(true)}
          />
        )}

        {activeTab === "listing" && (
          <BuyerListingTab
            draft={listingDraft}
            onDraftChange={setListingDraft}
            onEnableDemoMode={() => setDemoMode(true)}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-[#E3DAC9] bg-[#F5EFE2] py-4 px-6 text-center text-xs text-[#4D5D52]">
        <span className="font-semibold text-[#1D3225]">
          Govi Mithuru (ගොවි මිතුරු)
        </span>{" "}
        • {t.hackathonBadge} • Powered by Google Gemini 2.5 Flash
      </footer>
    </div>
  );
}
