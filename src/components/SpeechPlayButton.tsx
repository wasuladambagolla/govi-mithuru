"use client";

import React, { useEffect, useState } from "react";
import { Volume2, Square } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getBcp47Locale } from "@/i18n/translations";

interface SpeechPlayButtonProps {
  text: string;
  className?: string;
}

export function SpeechPlayButton({ text, className = "" }: SpeechPlayButtonProps) {
  const { language, t } = useLanguage();
  const [speaking, setSpeaking] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggle = () => {
    setNotice(null);
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setNotice(t.diagnose.ttsUnsupported);
      return;
    }

    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }

    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const targetLocale = getBcp47Locale(language);
    utterance.lang = targetLocale;
    utterance.rate = 0.95;

    const voices = synth.getVoices();
    const langPrefix = language === "si" ? "si" : language === "ta" ? "ta" : "en";
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase() === targetLocale.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    setSpeaking(true);
    synth.speak(utterance);
  };

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleToggle}
        className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors min-h-[44px] cursor-pointer ${
          speaking
            ? "bg-amber-700 text-white hover:bg-amber-800"
            : "bg-emerald-800 text-white hover:bg-emerald-900"
        } ${className}`}
      >
        {speaking ? (
          <>
            <Square className="h-4 w-4 fill-current" />
            <span>{t.diagnose.stopListenBtn}</span>
          </>
        ) : (
          <>
            <Volume2 className="h-4 w-4" />
            <span>{t.diagnose.listenBtn}</span>
          </>
        )}
      </button>
      {notice && (
        <p className="text-xs text-amber-800 font-medium">{notice}</p>
      )}
    </div>
  );
}
