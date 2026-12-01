"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Award,
  Compass,
  Globe,
  Moon,
  Route,
  Sparkles,
  Sun,
  Target,
} from "lucide-react";
import { Locale } from "@/types/culture";
import { TOTAL_INDONESIA_PROVINCES } from "@/data/provinces";
import { ExploreHubTab } from "./ExploreHubModal";

interface WelcomeMenuProps {
  open: boolean;
  locale: Locale;
  isNight: boolean;
  stampCount: number;
  onStartMap: () => void;
  onStartTour: () => void;
  onStartGeoGame: () => void;
  onOpenCompare: () => void;
  onOpenPassport: () => void;
  onOpenExploreHub: (tab: ExploreHubTab) => void;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
}

export function WelcomeMenu({
  open,
  locale,
  isNight,
  stampCount,
  onStartMap,
  onStartTour,
  onStartGeoGame,
  onOpenCompare,
  onOpenPassport,
  onOpenExploreHub,
  onToggleLocale,
  onToggleTheme,
}: WelcomeMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="welcome-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-start overflow-y-auto bg-[#0B1B22]/52 px-3 py-4 backdrop-blur-[3px] sm:justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Utama Nusantara.go"
        >
          {/* Top-right floating language & theme controls */}
          <div className="mb-2.5 flex w-full max-w-xl shrink-0 items-center justify-end gap-2 sm:absolute sm:top-5 sm:right-5 sm:mb-0 sm:w-auto">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle day or night"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-[#1B1410]/75 px-3 text-xs font-medium text-[#F7F2E8] backdrop-blur-md transition-colors hover:bg-[#1B1410]"
            >
              {isNight ? (
                <Sun className="h-3.5 w-3.5 text-[#F2BC52]" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-[#F2BC52]" />
              )}
              <span>
                {isNight
                  ? locale === "id"
                    ? "Siang"
                    : "Day"
                  : locale === "id"
                  ? "Malam"
                  : "Night"}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleLocale}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-[#1B1410]/75 px-3 text-xs font-semibold text-[#F7F2E8] backdrop-blur-md transition-colors hover:bg-[#1B1410]"
            >
              <Globe className="h-3.5 w-3.5 text-[#D49B35]" />
              {locale.toUpperCase()}
            </button>
          </div>

          {/* Double-Bezel Artisanal Welcome Frame */}
          <motion.div
            initial={{ y: 18, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -14, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.32, 0.72, 0, 1] }}
            className="w-full max-w-xl rounded-[2rem] bg-white/12 p-1.5 ring-1 ring-white/20 shadow-[var(--shadow-bezel)]"
          >
            <div className="relative overflow-hidden rounded-[calc(2rem-0.375rem)] bg-[var(--bg-canvas)]/95 p-6 text-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)] sm:p-9">
              {/* Subtle Kawung Corner Motifs */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 -left-8 h-32 w-32 opacity-[0.06] text-[var(--ink-primary)]"
                viewBox="0 0 120 120"
                fill="currentColor"
              >
                <circle cx="60" cy="30" r="18" />
                <circle cx="60" cy="90" r="18" />
                <circle cx="30" cy="60" r="18" />
                <circle cx="90" cy="60" r="18" />
              </svg>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -bottom-8 h-32 w-32 opacity-[0.06] text-[var(--ink-primary)]"
                viewBox="0 0 120 120"
                fill="currentColor"
              >
                <circle cx="60" cy="30" r="18" />
                <circle cx="60" cy="90" r="18" />
                <circle cx="30" cy="60" r="18" />
                <circle cx="90" cy="60" r="18" />
              </svg>

              {/* Brand Crest */}
              <div className="mx-auto flex h-13 w-13 items-center justify-center rounded-2xl bg-[#231A14] shadow-md ring-2 ring-[#D49B35]/40">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <ellipse cx="16" cy="9.5" rx="3.4" ry="5.8" fill="#D49B35" />
                  <ellipse cx="16" cy="22.5" rx="3.4" ry="5.8" fill="#D49B35" />
                  <ellipse cx="9.5" cy="16" rx="5.8" ry="3.4" fill="#C4532D" />
                  <ellipse cx="22.5" cy="16" rx="5.8" ry="3.4" fill="#C4532D" />
                  <circle cx="16" cy="16" r="2.8" fill="#F7F2E8" />
                </svg>
              </div>

              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-surface)] px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[var(--accent)] uppercase">
                {locale === "id"
                  ? "Atlas Diorama 3D · 38 Provinsi"
                  : "3D Cultural Atlas · 38 Provinces"}
              </span>

              <h1 className="mt-2.5 font-serif text-4xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
                Nusantara<span className="text-[var(--accent)]">.go</span>
              </h1>

              <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
                {locale === "id"
                  ? "Selami warisan arsitektur, tari, bunyi, dan kuliner Indonesia dari Sabang sampai Merauke dalam peta diorama 3D."
                  : "Explore Indonesia's architecture, dance, music, and cuisine from Sabang to Merauke in a living 3D diorama."}
              </p>

              {/* Decisive Primary Pill CTA with Button-in-Button Icon */}
              <div className="mt-6">
                <button
                  type="button"
                  onClick={onStartMap}
                  className="group inline-flex w-full items-center justify-between rounded-full bg-[var(--accent)] py-2 pr-2 pl-6 text-sm font-semibold text-[#F7F2E8] shadow-md transition-colors duration-300 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
                >
                  <span className="flex items-center gap-2.5">
                    <Compass className="h-4 w-4" />
                    <span>
                      {locale === "id"
                        ? "Mulai Jelajah Peta 3D Indonesia"
                        : "Enter Interactive 3D Map"}
                    </span>
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              </div>

              {/* 3 Curated Feature Modes */}
              <div className="mt-4 grid grid-cols-1 gap-2.5 text-left sm:grid-cols-3">
                <button
                  type="button"
                  onClick={onStartTour}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[#231A14] p-3.5 text-[#F7F2E8] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <Route className="h-4 w-4 text-[#F2BC52]" />
                  <div className="mt-3">
                    <div className="text-xs font-semibold text-[#F2BC52]">
                      {locale === "id" ? "Tur Jalur Budaya" : "3D Story Tours"}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug text-[#C5B7A6]">
                      {locale === "id"
                        ? "Jalur Rempah & UNESCO"
                        : "Spice Route & UNESCO"}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onStartGeoGame}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] active:scale-[0.98]"
                >
                  <Target className="h-4 w-4 text-[var(--accent)]" />
                  <div className="mt-3">
                    <div className="text-xs font-semibold text-[var(--ink-primary)]">
                      {locale === "id" ? "Tebak Provinsi 3D" : "Geo-Culture Game"}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug text-[var(--ink-muted)]">
                      {locale === "id"
                        ? "Tantangan 304 petunjuk"
                        : "304 cultural clues"}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenExploreHub("spotlight")}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] active:scale-[0.98]"
                >
                  <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                  <div className="mt-3">
                    <div className="text-xs font-semibold text-[var(--ink-primary)]">
                      {locale === "id" ? "Pustaka & Bunyi" : "Library & Sound"}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug text-[var(--ink-muted)]">
                      {locale === "id"
                        ? "Sorotan, Direktori & Festival"
                        : "Spotlight, Directory & Events"}
                    </div>
                  </div>
                </button>
              </div>

              {/* Clean Utility Row */}
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5 text-xs">
                <button
                  type="button"
                  onClick={onOpenCompare}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--ink-primary)]"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>
                    {locale === "id" ? "Bandingkan 2 Provinsi" : "Compare 2 Provinces"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenPassport}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--bg-surface)] px-3 py-1.5 font-semibold text-[var(--ink-primary)] ring-1 ring-[var(--border-subtle)] transition-colors hover:ring-[#D49B35]"
                >
                  <Award className="h-3.5 w-3.5 text-[#D49B35]" />
                  <span className="tabular-nums">
                    {locale === "id" ? "Paspor" : "Passport"} · {stampCount}/
                    {TOTAL_INDONESIA_PROVINCES}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
