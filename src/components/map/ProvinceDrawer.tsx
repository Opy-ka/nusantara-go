"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Award, MapPin, Volume2, X } from "lucide-react";
import { Locale, Province } from "@/types/culture";
import { CATEGORY_LABELS, UI_COPY, t } from "@/lib/i18n";
import { playProvinceChime } from "@/lib/sound";
import { ProvinceStampSvg } from "@/components/passport/ProvinceStampSvg";

interface ProvinceDrawerProps {
  province: Province | null;
  locale: Locale;
  hasStamp: boolean;
  onClose: () => void;
  onOpenQuiz: (province: Province) => void;
}

export function ProvinceDrawer({
  province,
  locale,
  hasStamp,
  onClose,
  onOpenQuiz,
}: ProvinceDrawerProps) {
  return (
    <AnimatePresence>
      {province && (
        <motion.aside
          key={province.slug}
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 32, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
          className="absolute right-4 bottom-4 z-30 w-[calc(100%-2rem)] max-w-sm rounded-[1.5rem] bg-black/10 p-1.5 ring-1 ring-black/10 shadow-[var(--shadow-bezel)] backdrop-blur-xl dark:bg-white/10 dark:ring-white/15 sm:top-20 sm:bottom-auto"
        >
          <div className="rounded-[calc(1.5rem-0.375rem)] bg-[var(--bg-canvas)]/96 p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.28)]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="shrink-0">
                  <ProvinceStampSvg
                    province={province}
                    earned={hasStamp}
                    size={54}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                    <span>
                      {province.capital} · {province.islandLabel[locale]}
                    </span>
                  </div>
                  <h2 className="mt-0.5 font-serif text-2xl font-bold tracking-tight text-[var(--ink-primary)]">
                    {province.name[locale]}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close province preview"
                className="rounded-lg p-1.5 text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-surface-strong)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Greeting card with optional chime */}
            {province.greeting && (
              <div className="mt-3.5 flex items-center justify-between rounded-xl bg-[var(--bg-surface)] px-3.5 py-2.5">
                <div>
                  <div className="font-serif text-sm font-semibold text-[var(--ink-primary)]">
                    “{province.greeting.phrase}”
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)]">
                    {province.greeting.meaning[locale]}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    playProvinceChime(true, province.name.id.length)
                  }
                  aria-label="Play regional chime"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface-strong)] text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[#F7F2E8]"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            )}

            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {province.tagline[locale]}
            </p>

            {/* Quick Highlights (3 sample items) */}
            <div className="mt-4 grid grid-cols-1 gap-2">
              {province.items.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-3 py-2"
                >
                  <span className="text-xs font-medium text-[var(--ink-primary)]">
                    {item.name[locale]}
                  </span>
                  <span className="text-[11px] text-[var(--ink-muted)]">
                    {CATEGORY_LABELS[item.category][locale]}
                  </span>
                </div>
              ))}
            </div>

            {/* Actions with Button-in-Button CTA */}
            <div className="mt-5 flex flex-col gap-2">
              <Link
                href={`/provinsi/${province.slug}`}
                className="group inline-flex w-full items-center justify-between rounded-full bg-[var(--accent)] py-1.5 pr-1.5 pl-5 text-sm font-semibold text-[#F7F2E8] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
              >
                <span>{t(UI_COPY.openProvince, locale)}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:scale-105">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>

              <button
                type="button"
                onClick={() => onOpenQuiz(province)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-gold)] active:scale-[0.98]"
              >
                <Award
                  className={`h-4 w-4 ${
                    hasStamp ? "text-[#3F6B4E]" : "text-[#D49B35]"
                  }`}
                />
                <span>
                  {hasStamp
                    ? t(UI_COPY.stampEarned, locale)
                    : t(UI_COPY.takeQuiz, locale)}
                </span>
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
