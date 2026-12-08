"use client";

import React from "react";
import { ScanLine, TrendingUp, MessageSquareShare } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { AppTab } from "@/types/govi";

interface NavigationTabsProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

export function NavigationTabs({
  activeTab,
  onTabChange,
}: NavigationTabsProps) {
  const { t } = useLanguage();

  const items: Array<{
    id: AppTab;
    fullLabel: string;
    shortLabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: "diagnose",
      fullLabel: t.tabs.diagnose,
      shortLabel: t.tabs.diagnoseShort,
      icon: ScanLine,
    },
    {
      id: "market",
      fullLabel: t.tabs.market,
      shortLabel: t.tabs.marketShort,
      icon: TrendingUp,
    },
    {
      id: "listing",
      fullLabel: t.tabs.listing,
      shortLabel: t.tabs.listingShort,
      icon: MessageSquareShare,
    },
  ];

  return (
    <>
      {/* Desktop & Tablet Top Segmented Navigation */}
      <nav
        aria-label="Primary navigation"
        className="hidden md:block border-b border-[#E3DAC9] bg-[#F5EFE2]"
      >
        <div className="mx-auto max-w-6xl px-6 py-2.5 flex items-center gap-2">
          {items.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-bold transition-all min-h-[46px] cursor-pointer ${
                  active
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "bg-white/80 text-[#26382D] border border-[#DDD1B8] hover:bg-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.fullLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Outdoor-Friendly Fixed Bottom Navigation Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t-2 border-[#D4C7AE] bg-[#FFFDF8]/98 backdrop-blur-md shadow-[0_-4px_16px_rgba(23,34,27,0.08)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-3 gap-1 px-2 py-1.5">
          {items.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-2 min-h-[54px] transition-colors cursor-pointer ${
                  active
                    ? "bg-emerald-800 text-white shadow-xs"
                    : "text-[#293B2F] hover:bg-[#F3ECE0]"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="text-[11px] font-bold leading-tight text-center truncate max-w-full">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
