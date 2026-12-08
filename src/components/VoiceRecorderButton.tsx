"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Mic, Square, Trash2, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface VoiceRecorderButtonProps {
  audioBlob: Blob | null;
  onAudioChange: (blob: Blob | null) => void;
  compact?: boolean;
  startLabel?: string;
  stopLabel?: string;
}

export function VoiceRecorderButton({
  audioBlob,
  onAudioChange,
  compact = false,
  startLabel,
  stopLabel,
}: VoiceRecorderButtonProps) {
  const { t } = useLanguage();
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const previewUrl = useMemo(
    () => (audioBlob ? URL.createObjectURL(audioBlob) : null),
    [audioBlob]
  );

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((tr) => tr.stop());
      }
    };
  }, []);

  const startRecording = async () => {
    setErrorMsg(null);
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setErrorMsg(t.diagnose.voiceUnsupported);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const preferredMime = MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : MediaRecorder.isTypeSupported("audio/mp4")
          ? "audio/mp4"
          : "";

      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const mimeType = recorder.mimeType || preferredMime || "audio/webm";
        const recordedBlob = new Blob(chunksRef.current, { type: mimeType });
        if (recordedBlob.size > 0) {
          onAudioChange(recordedBlob);
        }
        stream.getTracks().forEach((tr) => tr.stop());
        streamRef.current = null;
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setSeconds(0);
      setRecording(true);
      timerRef.current = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    } catch {
      setErrorMsg(t.diagnose.voiceUnsupported);
      setRecording(false);
    }
  };

  const stopRecording = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }
    setRecording(false);
  };

  const clearRecording = () => {
    onAudioChange(null);
    setSeconds(0);
  };

  const formatDuration = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${mins}:${rem.toString().padStart(2, "0")}`;
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        {!recording ? (
          <button
            type="button"
            onClick={startRecording}
            className={`inline-flex items-center justify-center gap-2 rounded-xl border-2 border-emerald-700 bg-emerald-50 text-emerald-900 font-semibold hover:bg-emerald-100 transition-colors cursor-pointer ${
              compact ? "px-3.5 py-2.5 text-sm min-h-[44px]" : "px-4 py-3 text-sm sm:text-base min-h-[48px] w-full sm:w-auto"
            }`}
          >
            <Mic className="h-4 w-4 text-emerald-700 shrink-0" />
            <span>{startLabel || t.diagnose.voiceStart}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={stopRecording}
            className={`inline-flex items-center justify-center gap-2.5 rounded-xl bg-red-700 text-white font-semibold hover:bg-red-800 transition-colors cursor-pointer shadow-sm ${
              compact ? "px-3.5 py-2.5 text-sm min-h-[44px]" : "px-4 py-3 text-sm sm:text-base min-h-[48px] w-full sm:w-auto"
            }`}
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-200 opacity-85" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
            </span>
            <Square className="h-4 w-4 fill-current shrink-0" />
            <span>
              {stopLabel || t.diagnose.voiceStop} ({formatDuration(seconds)})
            </span>
          </button>
        )}

        {audioBlob && !recording && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-300 px-3 py-2 text-xs sm:text-sm text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
            <span className="font-medium">{t.diagnose.voiceRecorded}</span>
            <button
              type="button"
              onClick={clearRecording}
              aria-label={t.diagnose.voiceClear}
              className="ml-1 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>{t.diagnose.voiceClear}</span>
            </button>
          </div>
        )}
      </div>

      {previewUrl && !recording && !compact && (
        <audio
          controls
          src={previewUrl}
          className="w-full h-10 rounded-lg"
        />
      )}

      {errorMsg && (
        <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          {errorMsg}
        </p>
      )}
    </div>
  );
}
