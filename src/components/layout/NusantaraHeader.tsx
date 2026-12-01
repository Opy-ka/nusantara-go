"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Fuse from "fuse.js";
import {
  Award,
  Box,
  Globe,
  LayoutGrid,
  Map as MapIcon,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { ALL_PROVINCES, TOTAL_INDONESIA_PROVINCES } from "@/data/provinces";
import { useNusantaraStore } from "@/store/useNusantaraStore";
import { CATEGORY_LABELS, UI_COPY, t } from "@/lib/i18n";

interface NusantaraHeaderProps {
  variant?: "floating" | "sticky";
  onSelectProvinceSlug?: (slug: string) => void;
  onOpenPassport: () => void;
  onOpenMenu?: () => void;
}

export function NusantaraHeader({
  variant = "sticky",
  onSelectProvinceSlug,
  onOpenPassport,
  onOpenMenu,
}: NusantaraHeaderProps) {
  const router = useRouter();
  const {
    hasHydrated,
    locale,
    themeMode,
    mapMode,
    soundEnabled,
    stamps,
    toggleLocale,
    toggleThemeMode,
    setMapMode,
    toggleSound,
  } = useNusantaraStore();

  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const desktopInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        desktopInputRef.current?.focus();
        setSearchOpen(true);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const safeLocale = hasHydrated ? locale : "id";
  const safeTheme = hasHydrated ? themeMode : "day";
  const safeMapMode = hasHydrated ? mapMode : "3d";
  const safeSound = hasHydrated ? soundEnabled : false;
  const stampCount = hasHydrated ? Object.keys(stamps).length : 0;

  const searchIndex = useMemo(() => {
    const records = ALL_PROVINCES.flatMap((province) => [
      {
        kind: "province" as const,
        slug: province.slug,
        title: province.name[safeLocale],
        subtitle: `${province.capital} · ${province.islandLabel[safeLocale]}`,
        keywords: `${province.name.id} ${province.name.en} ${province.capital} ${province.tagline.id} ${province.islandLabel.id}`,
      },
      ...province.items.map((item) => ({
        kind: "item" as const,
        slug: province.slug,
        title: item.name[safeLocale],
        subtitle: `${province.name[safeLocale]} · ${CATEGORY_LABELS[item.category][safeLocale]}`,
        keywords: `${item.name.id} ${item.name.en} ${item.summary.id} ${item.summary.en}`,
      })),
    ]);
    return new Fuse(records, {
      keys: ["title", "subtitle", "keywords"],
      threshold: 0.34,
    });
  }, [safeLocale]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchIndex.search(query).slice(0, 7);
  }, [query, searchIndex]);

  const handlePickResult = (slug: string) => {
    setSearchOpen(false);
    setMobileSearchOpen(false);
    setQuery("");
    if (onSelectProvinceSlug) {
      onSelectProvinceSlug(slug);
    } else {
      router.push(`/provinsi/${slug}`);
    }
  };

  const isFloating = variant === "floating";

  return (
    <header
      className={
        isFloating
          ? "pointer-events-none fixed inset-x-2.5 top-2.5 z-40 sm:inset-x-3 sm:top-3"
          : "sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/92 backdrop-blur-md"
      }
    >
      <div
        className={
          isFloating
            ? "pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/88 px-2 py-1.5 shadow-[var(--shadow-float)] backdrop-blur-xl sm:gap-3 sm:px-4 sm:py-2"
            : "mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6"
        }
      >
        {/* Brand + Optional Menu Button */}
        <div className="flex min-w-0 shrink items-center gap-1 sm:gap-2">
          {onOpenMenu && (
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label={safeLocale === "id" ? "Buka Menu Utama" : "Open Main Menu"}
              title={safeLocale === "id" ? "Menu Utama" : "Main Menu"}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] sm:h-9 sm:w-9"
            >
              <LayoutGrid className="h-4 w-4 text-[var(--accent)]" />
            </button>
          )}

          <Link
            href="/"
            className="flex min-w-0 items-center gap-1 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:gap-2"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="h-6 w-6 shrink-0 sm:h-7 sm:w-7"
            >
              <rect width="32" height="32" rx="8" fill="#231A14" />
              <ellipse cx="16" cy="10" rx="3.2" ry="5.5" fill="#D49B35" />
              <ellipse cx="16" cy="22" rx="3.2" ry="5.5" fill="#D49B35" />
              <ellipse cx="10" cy="16" rx="5.5" ry="3.2" fill="#C4532D" />
              <ellipse cx="22" cy="16" rx="5.5" ry="3.2" fill="#C4532D" />
              <circle cx="16" cy="16" r="2.6" fill="#F7F2E8" />
            </svg>
            <span className="truncate font-serif text-[13.5px] font-bold tracking-tight text-[var(--ink-primary)] min-[390px]:text-base sm:text-lg">
              Nusantara<span className="text-[var(--accent)]">.go</span>
            </span>
          </Link>
        </div>

        {/* Desktop Fuzzy Search with Ctrl+K / Cmd+K */}
        <div ref={searchBoxRef} className="relative hidden max-w-md flex-1 md:block">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
          <input
            ref={desktopInputRef}
            type="search"
            value={query}
            onFocus={() => setSearchOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearchOpen(true);
            }}
            placeholder={t(UI_COPY.searchPlaceholder, safeLocale)}
            aria-label={t(UI_COPY.searchPlaceholder, safeLocale)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 pr-14 pl-9 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--accent)] focus-visible:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSearchOpen(false);
              }}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--ink-muted)] lg:inline-block">
              ⌘K
            </kbd>
          )}

          {searchOpen && results.length > 0 && (
            <div className="absolute top-full right-0 left-0 mt-2 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] shadow-xl">
              {results.map(({ item }, i) => (
                <button
                  key={`${item.slug}-${item.title}-${i}`}
                  type="button"
                  onClick={() => handlePickResult(item.slug)}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-left transition-colors hover:bg-[var(--bg-surface)]"
                >
                  <div>
                    <div className="text-sm font-medium text-[var(--ink-primary)]">
                      {item.title}
                    </div>
                    <div className="text-xs text-[var(--ink-muted)]">
                      {item.subtitle}
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-[var(--accent)]">
                    {safeLocale === "id" ? "Terbang" : "Fly to"}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Utility Controls */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={() => setMobileSearchOpen((v) => !v)}
            aria-label={t(UI_COPY.searchPlaceholder, safeLocale)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] md:hidden"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMapMode(safeMapMode === "3d" ? "2d" : "3d")}
            title={
              safeMapMode === "3d"
                ? t(UI_COPY.mode2D, safeLocale)
                : t(UI_COPY.mode3D, safeLocale)
            }
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] sm:inline-flex"
          >
            {safeMapMode === "3d" ? (
              <Box className="h-3.5 w-3.5 text-[var(--accent)]" />
            ) : (
              <MapIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
            )}
            <span>{safeMapMode === "3d" ? "3D" : "2D"}</span>
          </button>

          <button
            type="button"
            onClick={toggleThemeMode}
            aria-label={
              safeTheme === "day"
                ? t(UI_COPY.nightMode, safeLocale)
                : t(UI_COPY.dayMode, safeLocale)
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] sm:h-9 sm:w-9"
          >
            {safeTheme === "day" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4 text-[#F2BC52]" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={safeSound ? "Mute audio" : "Enable audio"}
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] sm:inline-flex"
          >
            {safeSound ? (
              <Volume2 className="h-4 w-4 text-[var(--accent)]" />
            ) : (
              <VolumeX className="h-4 w-4 text-[var(--ink-muted)]" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] sm:h-9 sm:px-2.5"
          >
            <Globe className="hidden h-3.5 w-3.5 text-[var(--ink-muted)] sm:inline" />
            {safeLocale.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={onOpenPassport}
            className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#231A14] px-1.5 text-xs font-medium text-[#F7F2E8] transition-opacity hover:opacity-90 sm:h-9 sm:gap-1.5 sm:px-3"
          >
            <Award className="h-3.5 w-3.5 text-[#F2BC52]" />
            <span className="hidden sm:inline">
              {t(UI_COPY.ctaPassport, safeLocale)}
            </span>
            <span className="rounded bg-[#D49B35]/25 px-1.5 py-0.5 text-[10px] font-semibold text-[#F2BC52] tabular-nums sm:text-[11px]">
              {stampCount}/{TOTAL_INDONESIA_PROVINCES}
            </span>
          </button>
        </div>
      </div>

      {mobileSearchOpen && (
        <div
          className={
            isFloating
              ? "pointer-events-auto mx-auto mt-2 max-w-7xl rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)]/95 px-4 py-3 shadow-xl backdrop-blur-xl md:hidden"
              : "border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 md:hidden"
          }
        >
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchOpen(true);
              }}
              placeholder={t(UI_COPY.searchPlaceholder, safeLocale)}
              aria-label={t(UI_COPY.searchPlaceholder, safeLocale)}
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] py-2.5 pr-8 pl-9 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--accent)] focus-visible:outline-none"
            />
          </div>
          {results.length > 0 && (
            <div className="mt-2 divide-y divide-[var(--border-subtle)] overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              {results.map(({ item }, i) => (
                <button
                  key={`m-${item.slug}-${item.title}-${i}`}
                  type="button"
                  onClick={() => handlePickResult(item.slug)}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-left"
                >
                  <div>
                    <div className="text-sm font-medium text-[var(--ink-primary)]">
                      {item.title}
                    </div>
                    <div className="text-xs text-[var(--ink-muted)]">
                      {item.subtitle}
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-[var(--accent)]">
                    {safeLocale === "id" ? "Terbang" : "Fly to"}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
