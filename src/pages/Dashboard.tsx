import React, { useMemo, useState } from "react";
import { TopBar } from "../components/TopBar";
import { Hero } from "../components/Hero";
import { SectionHeading } from "../components/SectionHeading";
import { PriceCard } from "../components/PriceCard";
import { PriceTable } from "../components/PriceTable";
import { RefreshButton } from "../components/RefreshButton";
import { Footer } from "../components/Footer";
import { useGoldPrice } from "../hooks/useGoldPrice";
import { SOURCE_LABELS } from "../types/gold";
import type { GoldSource, GoldSourceData } from "../types/gold";

const SOURCES = Object.keys(SOURCE_LABELS) as GoldSource[];

const pickOneGram = (d: GoldSourceData) => d.harga.find((h) => h.berat === 1) ?? d.harga[0];

export const Dashboard: React.FC = () => {
  const [selectedSource, setSelectedSource] = useState<GoldSource | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState("");
  const { data, loading, error, refetch } = useGoldPrice(selectedSource);

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return data.filter((d) => {
      const matchSource = !selectedSource || d.source === selectedSource;
      const matchTerm =
        !term ||
        d.nama.toLowerCase().includes(term) ||
        d.source.toLowerCase().includes(term);
      return matchSource && matchTerm;
    });
  }, [data, selectedSource, searchTerm]);

    const lastUpdated = useMemo(() => {
    const first = data[0];
    if (!first) return null;
    return data.reduce(
      (max, d) => (new Date(d.last_updated) > new Date(max) ? d.last_updated : max),
      first.last_updated
    );
  }, [data]);

  const preview = useMemo(() => {
    const src = filtered[0];
    if (!src) return null;
    const g = pickOneGram(src);
    if (!g) return null;
    return {
      nama: src.nama,
      source: src.source,
      beli: g.harga_beli,
      jual: g.harga_jual,
      satuan: g.satuan,
    };
  }, [filtered]);

  const toolbar = (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={selectedSource ?? ""}
        onChange={(e) =>
          setSelectedSource(e.target.value === "" ? undefined : (e.target.value as GoldSource))
        }
        className="h-9 px-3 rounded-full border border-line bg-white text-sm text-ink-700 outline-none focus:border-dev-blue focus:ring-2 focus:ring-blue-100 transition"
      >
        <option value="">Semua sumber</option>
        {SOURCES.map((s) => (
          <option key={s} value={s}>
            {SOURCE_LABELS[s]}
          </option>
        ))}
      </select>
      <RefreshButton onClick={refetch} loading={loading} variant="icon" />
    </div>
  );

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white">
      <TopBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <Hero
        loading={loading}
        onRefresh={refetch}
        preview={preview}
        lastUpdated={lastUpdated}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-12">
        {/* Error */}
        {error && (
          <div className="mb-8 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            ❌ {error}
          </div>
        )}

        <SectionHeading
          id="ringkasan"
          eyebrow="Sorotan"
          title="Harga per sumber"
          description="Ringkasan harga 1 gram dari tiap sumber. Arahkan kursor untuk melihat detail."
          action={toolbar}
        />

        {loading && data.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-line p-5 shadow-card">
                <div className="h-3 w-20 bg-surface2 rounded animate-pulse" />
                <div className="mt-3 h-5 w-32 bg-surface2 rounded animate-pulse" />
                <div className="mt-5 h-8 w-full bg-surface2 rounded animate-pulse" />
              </div>
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item, i) => (
              <PriceCard key={i} data={item} />
            ))}
          </div>
        ) : (
          <EmptyState term={searchTerm} />
        )}

        <div className="mt-16">
          <SectionHeading
            id="perbandingan"
            eyebrow="Perbandingan"
            title="Tabel harga lengkap"
            description="Seluruh pecahan berat dari setiap sumber, dalam satu tampilan."
          />
          {filtered.length > 0 ? (
            <PriceTable data={filtered} />
          ) : (
            <EmptyState term={searchTerm} />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

const EmptyState: React.FC<{ term: string }> = ({ term }) => (
  <div className="rounded-xl border border-dashed border-line py-16 text-center">
    <p className="text-4xl mb-3">🔍</p>
    <p className="text-ink-700 font-medium">
      {term ? `Tidak ada sumber cocok dengan “${term}”` : "Belum ada data"}
    </p>
    <p className="text-sm text-ink-400 mt-1">
      {term ? "Coba kata kunci lain atau bersihkan pencarian." : "Tekan “Perbarui Harga” untuk memuat."}
    </p>
  </div>
);