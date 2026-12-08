"use client";

import React from "react";
import { Sprout, Sparkles, FlaskConical, AlertTriangle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { Language } from "@/data/sriLankaMarketData";

interface HeaderProps {
  apiKeyConfigured: boolean | null;
}

const LANGUAGE_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: "en", label: "English" },
  { code: "si", label: "සිංහල" },
  { code: "ta", label: "தமிழ்" },
];

export function Header({ apiKeyConfigured }: HeaderProps) {
  const { language, setLanguage, t, demoMode, setDemoMode } = useLanguage();

  return (
    <>
      <header className="sticky top-0 z-40 border-b-2 border-[#D9CEB8] bg-[#FFFDF8]/95 backdrop-blur-md shadow-xs">
        <div className="mx-auto max-w-6xl px-3 sm:px-6 py-2.5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            {/* Brand Identity */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-900 text-white shadow-sm">
                  <Sprout className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h1 className="text-base sm:text-lg font-bold tracking-tight text-[#14281D] truncate">
                      Govi Mithuru{" "}
                      <span className="font-semibold text-emerald-800">
                        (ගොවි මිතුරු)
                      </span>
                    </h1>
                  </div>
                  <p className="text-[11px] sm:text-xs font-medium text-[#4E5E52] truncate">
                    {t.brandSubtitle}
                  </p>
                </div>
              </div>

              {/* Mobile AI / Demo badge */}
              <button
                type="button"
                onClick={() => setDemoMode(!demoMode)}
                className={`sm:hidden inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold border transition-colors shrink-0 cursor-pointer ${
                  demoMode
                    ? "bg-amber-100 border-amber-400 text-amber-950"
                    : "bg-emerald-50 border-emerald-300 text-emerald-900"
                }`}
              >
                {demoMode ? (
                  <FlaskConical className="h-3 w-3" />
                ) : (
                  <Sparkles className="h-3 w-3" />
                )}
                <span>{demoMode ? "Demo" : "Gemini"}</span>
              </button>
            </div>

            {/* Language Switcher & Desktop AI Mode Toggle */}
            <div className="flex items-center justify-between sm:justify-end gap-2">
              <div
                role="group"
                aria-label="Language switcher"
                className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto rounded-xl bg-[#EFE7D6] p-1 border border-[#DDD1B8]"
              >
                {LANGUAGE_OPTIONS.map((opt) => {
                  const active = language === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLanguage(opt.code)}
                      aria-pressed={active}
                      className={`rounded-lg px-3 py-2 text-xs sm:text-sm font-bold transition-all min-h-[38px] cursor-pointer text-center ${
                        active
                          ? "bg-emerald-800 text-white shadow-sm"
                          : "text-[#29382E] hover:bg-[#E5DAC2]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setDemoMode(!demoMode)}
                className={`hidden sm:inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold border transition-colors min-h-[40px] shrink-0 cursor-pointer ${
                  demoMode
                    ? "bg-amber-100 border-amber-400 text-amber-950 hover:bg-amber-200"
                    : "bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100"
                }`}
                title="Toggle Hackathon Demo Mode"
              >
                {demoMode ? (
                  <FlaskConical className="h-3.5 w-3.5" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
                <span>{demoMode ? t.demoModeOn : t.demoModeOff}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {apiKeyConfigured === false && !demoMode && (
        <div className="bg-amber-50 border-b border-amber-300 px-3 sm:px-6 py-2.5">
          <div className="mx-auto max-w-6xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-start sm:items-center gap-2 text-xs sm:text-sm text-amber-950">
              <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5 sm:mt-0" />
              <div>
                <span className="font-bold">{t.demoBannerTitle}: </span>
                <span>{t.demoBannerText}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDemoMode(true)}
              className="self-start sm:self-auto shrink-0 rounded-lg bg-amber-800 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-amber-900 transition-colors min-h-[36px] cursor-pointer"
            >
              {t.demoBannerEnableBtn}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
