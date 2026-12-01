import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center bg-[var(--bg-canvas)] px-4 py-16 text-center">
      <div className="rounded-[2rem] bg-black/5 p-1.5 ring-1 ring-black/8 dark:bg-white/5 dark:ring-white/10">
        <div className="max-w-md rounded-[calc(2rem-0.375rem)] bg-[var(--bg-surface)] px-8 py-10 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#231A14] shadow-md ring-2 ring-[#D49B35]/40">
            <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <ellipse cx="16" cy="9.5" rx="3.4" ry="5.8" fill="#D49B35" />
              <ellipse cx="16" cy="22.5" rx="3.4" ry="5.8" fill="#D49B35" />
              <ellipse cx="9.5" cy="16" rx="5.8" ry="3.4" fill="#C4532D" />
              <ellipse cx="22.5" cy="16" rx="5.8" ry="3.4" fill="#C4532D" />
              <circle cx="16" cy="16" r="2.8" fill="#F7F2E8" />
            </svg>
          </div>

          <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-surface-strong)] px-3 py-1 text-[11px] font-semibold tracking-wider text-[var(--accent)] uppercase">
            <Compass className="h-3.5 w-3.5" />
            404 · Nusantara.go
          </p>

          <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[var(--ink-primary)]">
            Pulau tidak ditemukan di peta
          </h1>

          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            Koordinat provinsi atau halaman budaya yang Anda cari belum tersedia atau telah berpindah.
          </p>

          <Link
            href="/?map=1"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#F7F2E8] shadow-sm transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Peta 3D Indonesia</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
