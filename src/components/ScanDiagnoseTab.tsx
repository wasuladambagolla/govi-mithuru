"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Camera,
  Upload,
  Sparkles,
  AlertCircle,
  CheckSquare,
  Square,
  Leaf,
  FlaskConical,
  Clock,
  ArrowRight,
  TrendingUp,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { VoiceRecorderButton } from "@/components/VoiceRecorderButton";
import { SpeechPlayButton } from "@/components/SpeechPlayButton";
import type {
  CropDiagnosisResult,
  DiagnosisApiResponse,
} from "@/types/govi";

interface SampleLeafOption {
  id: string;
  imagePath: string;
  sampleHint: string;
  label: { en: string; si: string; ta: string };
  subLabel: { en: string; si: string; ta: string };
}

const SAMPLE_LEAVES: SampleLeafOption[] = [
  {
    id: "chili",
    imagePath: "/samples/chili-leaf-curl.png",
    sampleHint: "chili-leaf-curl",
    label: {
      en: "Green Chili Leaf",
      si: "අමු මිරිස් පත්‍රය",
      ta: "பச்சை மிளகாய் இலை",
    },
    subLabel: {
      en: "Leaf Curl Symptoms",
      si: "කොළ කොඩවීම",
      ta: "இலை சுருட்டு",
    },
  },
  {
    id: "tomato",
    imagePath: "/samples/tomato-early-blight.png",
    sampleHint: "tomato-early-blight",
    label: {
      en: "Tomato Leaf",
      si: "තක්කාලි පත්‍රය",
      ta: "தக்காளி இலை",
    },
    subLabel: {
      en: "Concentric Spots",
      si: "කොළ පුල්ලි රෝගය",
      ta: "கருகல் புள்ளிகள்",
    },
  },
  {
    id: "paddy",
    imagePath: "/samples/paddy-leaf-blast.png",
    sampleHint: "paddy-leaf-blast",
    label: {
      en: "Nadu Paddy Leaf",
      si: "නාඩු වී පත්‍රය",
      ta: "நாடு நெல் இலை",
    },
    subLabel: {
      en: "Blast Lesions",
      si: "ගොයම් කොළ පාළුව",
      ta: "குலை நோய்",
    },
  },
];

interface ScanDiagnoseTabProps {
  onCreateListingFromDiagnosis: (diagnosis: CropDiagnosisResult) => void;
  onAskMarketFromDiagnosis: (cropName: string) => void;
  onEnableDemoMode: () => void;
}

export function ScanDiagnoseTab({
  onCreateListingFromDiagnosis,
  onAskMarketFromDiagnosis,
  onEnableDemoMode,
}: ScanDiagnoseTabProps) {
  const { language, t, demoMode } = useLanguage();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [sampleHint, setSampleHint] = useState<string>("");
  const [activeSampleId, setActiveSampleId] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isMissingKeyError, setIsMissingKeyError] = useState(false);

  const [result, setResult] = useState<CropDiagnosisResult | null>(null);
  const [resultMeta, setResultMeta] = useState<{
    mode: string;
    model: string;
  } | null>(null);
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [treatmentTab, setTreatmentTab] = useState<"organic" | "chemical">(
    "organic"
  );

  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileSelected = (file: File | null, hint = "", sampleId: string | null = null) => {
    if (!file) return;
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setSampleHint(hint);
    setActiveSampleId(sampleId);
    setErrorMsg(null);
    setIsMissingKeyError(false);
  };

  const handleSelectSample = async (sample: SampleLeafOption) => {
    setErrorMsg(null);
    try {
      const resp = await fetch(sample.imagePath);
      if (!resp.ok) throw new Error("Failed to load sample image.");
      const blob = await resp.blob();
      const file = new File([blob], `${sample.sampleHint}.png`, {
        type: blob.type || "image/png",
      });
      handleFileSelected(file, sample.sampleHint, sample.id);
    } catch {
      setErrorMsg("Could not load sample image.");
    }
  };

  const runDiagnosis = async (forceDemo = false) => {
    if (!selectedFile) {
      setErrorMsg(t.diagnose.missingImageError);
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setIsMissingKeyError(false);

    try {
      const formData = new FormData();
      formData.append("image", selectedFile);
      if (audioBlob) {
        formData.append("audio", audioBlob, "farmer-voice.webm");
      }
      if (notes.trim()) {
        formData.append("notes", notes.trim());
      }
      formData.append("language", language);
      if (sampleHint) {
        formData.append("sampleHint", sampleHint);
      }
      if (demoMode || forceDemo) {
        formData.append("demoMode", "true");
      }

      const resp = await fetch("/api/diagnose", {
        method: "POST",
        body: formData,
      });

      const data = (await resp.json()) as DiagnosisApiResponse & {
        error?: string;
        code?: string;
      };

      if (!resp.ok) {
        if (data.code === "MISSING_API_KEY") {
          setIsMissingKeyError(true);
        }
        throw new Error(data.error || "Diagnosis failed.");
      }

      setResult(data.diagnosis);
      setResultMeta({ mode: data.mode, model: data.model });
      setCheckedSteps({});
      setTreatmentTab("organic");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to diagnose crop leaf."
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const severityStyles = {
    Low: {
      badge: "bg-emerald-100 text-emerald-950 border-emerald-400",
      icon: ShieldCheck,
    },
    Moderate: {
      badge: "bg-amber-100 text-amber-950 border-amber-400",
      icon: AlertTriangle,
    },
    Critical: {
      badge: "bg-red-100 text-red-950 border-red-400",
      icon: ShieldAlert,
    },
  };

  return (
    <div className="space-y-5">
      {/* Hero Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-[#1E4E37] text-white p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight">
              {t.diagnose.heroTitle}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-emerald-100 leading-relaxed max-w-2xl">
              {t.diagnose.heroSubtitle}
            </p>
          </div>
          <span className="self-start inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-xs font-semibold text-emerald-50 shrink-0">
            <Sparkles className="h-3.5 w-3.5" />
            {demoMode ? t.common.demoAiBadge : t.common.liveAiBadge}
          </span>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Multimodal Capture Form */}
        <section className="lg:col-span-5 rounded-2xl border-2 border-[#E2D8C4] bg-white p-4 sm:p-5 shadow-xs space-y-5">
          {/* 1. Image Capture / Upload */}
          <div className="space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-[#17221B]">
              {t.diagnose.uploadCardTitle}
            </h3>

            {/* Hidden File Inputs */}
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={(e) =>
                handleFileSelected(e.target.files?.[0] ?? null)
              }
            />
            <input
              ref={galleryInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) =>
                handleFileSelected(e.target.files?.[0] ?? null)
              }
            />

            {/* Image Preview Box */}
            {previewUrl ? (
              <div className="relative rounded-xl overflow-hidden border-2 border-emerald-700 bg-[#F4EFE4]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewUrl}
                  alt="Selected crop leaf preview"
                  className="w-full h-52 sm:h-56 object-cover"
                />
                <div className="p-2.5 bg-white/95 border-t border-[#E3DAC9] flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#2A3B2F] truncate">
                    {selectedFile?.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => galleryInputRef.current?.click()}
                    className="text-xs font-bold text-emerald-800 hover:underline shrink-0 cursor-pointer"
                  >
                    {t.diagnose.changePhoto}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-emerald-600 bg-emerald-50/70 px-3 py-5 text-emerald-950 hover:bg-emerald-100/80 transition-colors min-h-[112px] cursor-pointer"
                >
                  <Camera className="h-7 w-7 text-emerald-800" />
                  <span className="text-xs sm:text-sm font-bold text-center">
                    {t.diagnose.cameraButton}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => galleryInputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#B6A98F] bg-[#FAF6EE] px-3 py-5 text-[#223228] hover:bg-[#F2EAD9] transition-colors min-h-[112px] cursor-pointer"
                >
                  <Upload className="h-7 w-7 text-[#6A5739]" />
                  <span className="text-xs sm:text-sm font-bold text-center">
                    {t.diagnose.galleryButton}
                  </span>
                </button>
              </div>
            )}

            {/* 1-Click Sample Crop Selector */}
            <div className="pt-1 space-y-2">
              <div>
                <p className="text-xs font-bold text-[#334438]">
                  {t.diagnose.samplesTitle}
                </p>
                <p className="text-[11px] text-[#5B685E]">
                  {t.diagnose.samplesHint}
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {SAMPLE_LEAVES.map((sample) => {
                  const isActive = activeSampleId === sample.id;
                  return (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => handleSelectSample(sample)}
                      className={`group rounded-xl border-2 overflow-hidden text-left transition-all cursor-pointer ${
                        isActive
                          ? "border-emerald-700 bg-emerald-50 ring-2 ring-emerald-600/30"
                          : "border-[#E3DAC9] bg-[#FCF9F3] hover:border-emerald-600"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={sample.imagePath}
                        alt={sample.label[language]}
                        className="w-full h-14 object-cover"
                      />
                      <div className="p-1.5">
                        <p className="text-[11px] font-bold text-[#17221B] leading-tight">
                          {sample.label[language]}
                        </p>
                        <p className="text-[10px] font-medium text-[#546358] leading-tight mt-0.5">
                          {sample.subLabel[language]}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. Audio Voice Recorder */}
          <div className="space-y-2 border-t border-[#ECE4D5] pt-4">
            <label className="block text-sm font-bold text-[#17221B]">
              {t.diagnose.voiceLabel}
            </label>
            <VoiceRecorderButton
              audioBlob={audioBlob}
              onAudioChange={setAudioBlob}
            />
          </div>

          {/* 3. Optional Written Notes */}
          <div className="space-y-2 border-t border-[#ECE4D5] pt-4">
            <label
              htmlFor="diagnose-notes"
              className="block text-sm font-bold text-[#17221B]"
            >
              {t.diagnose.notesLabel}
            </label>
            <textarea
              id="diagnose-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.diagnose.notesPlaceholder}
              className="w-full rounded-xl border-2 border-[#D7CCB6] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#17221B] placeholder:text-[#78827A] focus:border-emerald-700"
            />
          </div>

          {/* Error Notice */}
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
                    void runDiagnosis(true);
                  }}
                  className="rounded-lg bg-amber-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-900 cursor-pointer"
                >
                  {t.demoBannerEnableBtn}
                </button>
              )}
            </div>
          )}

          {/* Submit Diagnosis Button */}
          <button
            type="button"
            disabled={loading}
            onClick={() => void runDiagnosis(false)}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3.5 text-base font-bold text-white shadow-sm hover:bg-emerald-900 disabled:opacity-60 transition-colors min-h-[52px] cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>{t.diagnose.analyzingBtn}</span>
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" />
                <span>{t.diagnose.submitBtn}</span>
              </>
            )}
          </button>
        </section>

        {/* Right Column: Structured Diagnosis Cards */}
        <section className="lg:col-span-7 space-y-4">
          {!result ? (
            <div className="rounded-2xl border-2 border-dashed border-[#D8CCB6] bg-[#FFFDF8] p-8 text-center space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
                <Leaf className="h-7 w-7" />
              </div>
              <h3 className="text-base font-bold text-[#17221B]">
                {t.diagnose.resultHeader}
              </h3>
              <p className="text-sm text-[#4D5D52] max-w-md mx-auto">
                {t.diagnose.emptyStateHint}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Primary Identification & Severity Card */}
              <div className="rounded-2xl border-2 border-[#D9CEB8] bg-white p-4 sm:p-5 shadow-xs space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-950">
                        {t.diagnose.cropLabel}: {result.cropIdentified}
                      </span>
                      {resultMeta && (
                        <span className="rounded-lg bg-[#F3ECE0] px-2.5 py-1 text-[11px] font-semibold text-[#5A4E3B]">
                          {resultMeta.model}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#142419] pt-1">
                      {result.diseaseOrPestName}
                    </h3>
                    <p className="text-sm font-semibold text-emerald-800">
                      {t.diagnose.localNameLabel}: {result.localSriLankanName}
                    </p>
                  </div>

                  {/* Severity Badge */}
                  {(() => {
                    const sev = severityStyles[result.severity];
                    const SevIcon = sev.icon;
                    return (
                      <div
                        className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs sm:text-sm font-bold shrink-0 ${sev.badge}`}
                      >
                        <SevIcon className="h-4 w-4 shrink-0" />
                        <span>
                          {t.diagnose.severityLevels[result.severity]}
                        </span>
                      </div>
                    );
                  })()}
                </div>

                {/* Confidence Meter */}
                <div className="rounded-xl bg-[#F9F6EE] border border-[#E5DAC5] p-3 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#2A3A2E]">
                    <span>{t.diagnose.confidenceLabel}</span>
                    <span>{result.confidencePercentage}%</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#E3DAC9] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-700 transition-all duration-500"
                      style={{ width: `${result.confidencePercentage}%` }}
                    />
                  </div>
                </div>

                {/* TTS Listen / අහන්න Control */}
                <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm text-[#1D3225] leading-relaxed">
                    {result.spokenSummary}
                  </p>
                  <SpeechPlayButton
                    text={result.spokenSummary}
                    className="shrink-0"
                  />
                </div>
              </div>

              {/* Immediate Action Steps Checklist */}
              <div className="rounded-2xl border-2 border-[#D9CEB8] bg-white p-4 sm:p-5 shadow-xs space-y-3">
                <h4 className="text-sm sm:text-base font-bold text-[#17221B]">
                  {t.diagnose.immediateStepsTitle}
                </h4>
                <ul className="space-y-2">
                  {result.immediateActionSteps.map((step, idx) => {
                    const done = Boolean(checkedSteps[idx]);
                    return (
                      <li key={idx}>
                        <button
                          type="button"
                          onClick={() => toggleStep(idx)}
                          className={`w-full flex items-start gap-3 rounded-xl border p-3 text-left transition-colors min-h-[48px] cursor-pointer ${
                            done
                              ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                              : "bg-[#FCF9F3] border-[#E5DAC5] text-[#17221B] hover:bg-[#F5EFE2]"
                          }`}
                        >
                          {done ? (
                            <CheckSquare className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                          ) : (
                            <Square className="h-5 w-5 text-[#69786D] shrink-0 mt-0.5" />
                          )}
                          <span
                            className={`text-sm leading-relaxed ${
                              done ? "line-through opacity-75" : "font-medium"
                            }`}
                          >
                            {step}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Organic vs Chemical Treatment Tabs */}
              <div className="rounded-2xl border-2 border-[#D9CEB8] bg-white p-4 sm:p-5 shadow-xs space-y-3">
                <h4 className="text-sm sm:text-base font-bold text-[#17221B]">
                  {t.diagnose.treatmentTitle}
                </h4>

                <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F3ECE0] p-1 border border-[#DDD1B8]">
                  <button
                    type="button"
                    onClick={() => setTreatmentTab("organic")}
                    className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-[11px] sm:text-sm font-bold min-h-[44px] leading-tight text-center transition-all cursor-pointer ${
                      treatmentTab === "organic"
                        ? "bg-emerald-800 text-white shadow-xs"
                        : "text-[#293A2E] hover:bg-[#E7DCC7]"
                    }`}
                  >
                    <Leaf className="h-4 w-4 shrink-0" />
                    <span>{t.diagnose.organicTab}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTreatmentTab("chemical")}
                    className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-[11px] sm:text-sm font-bold min-h-[44px] leading-tight text-center transition-all cursor-pointer ${
                      treatmentTab === "chemical"
                        ? "bg-amber-800 text-white shadow-xs"
                        : "text-[#293A2E] hover:bg-[#E7DCC7]"
                    }`}
                  >
                    <FlaskConical className="h-4 w-4 shrink-0" />
                    <span>{t.diagnose.chemicalTab}</span>
                  </button>
                </div>

                <div
                  className={`rounded-xl border p-4 text-sm leading-relaxed ${
                    treatmentTab === "organic"
                      ? "bg-emerald-50/60 border-emerald-200 text-[#152B1E]"
                      : "bg-amber-50/70 border-amber-200 text-[#2E1E0A]"
                  }`}
                >
                  {treatmentTab === "organic"
                    ? result.organicTreatment
                    : result.chemicalTreatment}
                </div>
              </div>

              {/* Harvest Timing Impact + Cross-Tab CTAs */}
              <div className="rounded-2xl border-2 border-amber-300 bg-[#FFFBF2] p-4 sm:p-5 shadow-xs space-y-4">
                <div className="flex items-start gap-2.5">
                  <Clock className="h-5 w-5 text-amber-800 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-sm sm:text-base font-bold text-[#2F210A]">
                      {t.diagnose.harvestImpactTitle}
                    </h4>
                    <p className="text-sm text-[#3F2E14] leading-relaxed">
                      {result.harvestImpactAdvice}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onCreateListingFromDiagnosis(result)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-900 transition-colors min-h-[48px] cursor-pointer"
                  >
                    <span>{t.diagnose.createListingCta}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onAskMarketFromDiagnosis(result.cropIdentified)
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-emerald-800 bg-white px-4 py-3 text-sm font-bold text-emerald-900 hover:bg-emerald-50 transition-colors min-h-[48px] cursor-pointer"
                  >
                    <TrendingUp className="h-4 w-4 shrink-0" />
                    <span>{t.diagnose.askMarketCta}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
