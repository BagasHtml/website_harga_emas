import React from "react";
import { RefreshButton } from "./RefreshButton";
import { formatRupiah, formatDate } from "../utils/formatDate";

interface Preview {
  nama: string;
  source: string;
  beli: number;
  jual: number;
  satuan: string;
}

interface Props {
  loading: boolean;
  onRefresh: () => void;
  preview: Preview | null;
  lastUpdated: string | null;
}

const Sparkle: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M12 0c.6 5.4 2.6 7.4 8 8-5.4.6-7.4 2.6-8 8-.6-5.4-2.6-7.4-8-8 5.4-.6 7.4-2.6 8-8z" />
  </svg>
);

export const Hero: React.FC<Props> = ({ loading, onRefresh, preview, lastUpdated }) => (
  <section className="border-b border-line bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      {/* Kiri: teks */}
      <div>
        <nav className="text-xs text-ink-500 mb-4 flex items-center gap-2">
          <span>Logam Mulia</span>
          <span className="text-ink-400">›</span>
          <span className="text-ink-700">Dashboard Harga</span>
        </nav>

        <h1 className="text-4xl sm:text-5xl font-normal text-ink-900 leading-[1.1] tracking-tight">
          Harga Emas
          <br />
          <span className="text-dev-green">Hari Ini</span>
        </h1>

        <p className="mt-5 text-lg text-ink-500 max-w-xl leading-relaxed">
          Bandingkan harga beli & jual emas dari berbagai sumber terpercaya di
          Indonesia — diperbarui secara real-time lewat satu API terpadu.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <RefreshButton onClick={onRefresh} loading={loading} variant="primary" />
          <a
            href="https://logam-mulia-api.iamutaki.workers.dev/api/docs"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-dev-blue hover:text-dev-blueDark text-[15px] font-medium"
          >
            Baca dokumentasi API
            <span aria-hidden>→</span>
          </a>
        </div>

        {lastUpdated && (
          <p className="mt-5 text-xs text-ink-400">
            Terakhir diperbarui: {formatDate(lastUpdated)}
          </p>
        )}
      </div>

      {/* Kanan: kartu preview + dekorasi */}
      <div className="relative">
        <div className="absolute -top-6 -right-4 h-40 w-40 rounded-full bg-dev-blue/10 blur-2xl" />
        <div className="absolute -bottom-8 -left-6 h-44 w-44 rounded-full bg-dev-green/10 blur-2xl" />
        <Sparkle className="absolute -top-3 left-6 h-7 w-7 text-dev-lime drop-shadow" />
        <Sparkle className="absolute top-10 -right-2 h-4 w-4 text-dev-lime" />

        <div className="relative rounded-2xl border border-line bg-white shadow-card p-6">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-wider text-dev-blue">
              {preview ? preview.source : "—"}
            </span>
            <span className="text-[11px] text-ink-400">1 {preview?.satuan ?? "gram"}</span>
          </div>

          <h3 className="mt-2 text-xl font-medium text-ink-900">
            {preview ? preview.nama : "Memuat…"}
          </h3>

          {preview ? (
            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-surface p-4">
                <p className="text-xs text-ink-500">Harga Beli</p>
                <p className="mt-1 text-lg font-medium text-dev-green tnum">
                  {formatRupiah(preview.beli)}
                </p>
              </div>
              <div className="rounded-xl bg-surface p-4">
                <p className="text-xs text-ink-500">Harga Jual</p>
                <p className="mt-1 text-lg font-medium text-dev-blue tnum">
                  {formatRupiah(preview.jual)}
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              <div className="h-16 rounded-xl bg-surface2 animate-pulse" />
            </div>
          )}

          <div className="mt-5 flex items-center gap-2 text-xs text-ink-400">
            <span className="inline-block h-2 w-2 rounded-full bg-dev-greenBright animate-pulse" />
            {loading ? "Menyinkronkan data…" : "Tersambung ke API"}
          </div>
        </div>
      </div>
    </div>
  </section>
);