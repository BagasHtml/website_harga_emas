// src/pages/Dashboard.tsx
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

// Helper murni untuk mengambil harga 1 gram
const pickOneGram = (d: GoldSourceData) => 
  d.harga?.find((h) => h.berat === 1) ?? d.harga?.[0];

export const Dashboard: React.FC = () => {
  // Default langsung ke 'logammulia' agar halaman tidak kosong saat pertama load
  const [selectedSource, setSelectedSource] = useState<GoldSource>("logammulia");
  const [searchTerm, setSearchTerm] = useState("");

  const { data, loading, error, refetch } = useGoldPrice(selectedSource);

  // Filter sumber untuk dropdown pencarian
  const filteredSources = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return SOURCES.filter(s => 
      !term || 
      SOURCE_LABELS[s].toLowerCase().includes(term) || 
      s.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  // Preview untuk Hero Component
  const preview = useMemo(() => {
    if (!data) return null;
    const g = pickOneGram(data);
    if (!g) return null;
    
    return {
      nama: data.nama,
      source: data.source,
      beli: g.harga_beli,
      jual: g.harga_jual,
      satuan: g.satuan,
    };
  }, [data]);

  // Toolbar UI dipisah agar JSX utama bersih
  const toolbar = (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative">
        <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
        <input
          type="text"
          placeholder="Cari sumber..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="h-9 pl-8 pr-3 rounded-full border border-gray-200 bg-white text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition w-40 sm:w-56"
        />
      </div>

      <select
        value={selectedSource}
        onChange={(e) => setSelectedSource(e.target.value as GoldSource)}
        className="h-9 px-3 rounded-full border border-gray-200 bg-white text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg%20xmlns%3d%22http%3a%2f%2fwww.w3.org%2f2000%2fsvg%22%20width%3d%2212%22%20height%3d%2212%22%20viewBox%3d%220%200%2012%2012%22%3e%3cpath%20fill%3d%22%236b7280%22%20d%3d%22M2%204l4%204%204-4%22%2f%3e%3c%2fsvg%3e')] bg-no-repeat bg-[length:12px] bg-[right_12px_center]"
      >
        {filteredSources.map((s) => (
          <option key={s} value={s}>{SOURCE_LABELS[s]}</option>
        ))}
      </select>

      <RefreshButton onClick={refetch} loading={loading} variant="icon" />
    </div>
  );

  // Render State: Loading
  if (loading && !data) {
    return (
      <div id="top" className="min-h-screen flex flex-col bg-gray-50 font-['Inter']">
        <TopBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        {/* Hero dengan state loading eksplisit */}
        <Hero loading={true} onRefresh={refetch} preview={null} lastUpdated={null} />
        
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-12">
          <SectionHeading title="Memuat data..." action={toolbar} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-gray-200 p-5 shadow-sm bg-white animate-pulse">
                <div className="h-4 w-1/3 bg-gray-200 rounded mb-4" />
                <div className="h-8 w-full bg-gray-200 rounded" />
              </div>
            ))}
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Render State: Error
  if (error) {
    return (
      <div id="top" className="min-h-screen flex flex-col bg-gray-50 font-['Inter']">
        <TopBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <main className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center max-w-md">
            <i className="bi bi-exclamation-triangle-fill text-4xl text-red-500 mb-4 block"></i>
            <h2 className="text-xl font-bold text-red-800 mb-2">Gagal Memuat Data</h2>
            <p className="text-red-600 mb-6">{error}</p>
            <button onClick={refetch} className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
              Coba Lagi
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Render State: Success (Data Ada)
  if (!data) return null; // Safety fallback

  return (
    <div id="top" className="min-h-screen flex flex-col bg-gray-50 font-['Inter']">
      <TopBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <Hero
        loading={false}
        onRefresh={refetch}
        preview={preview}
        lastUpdated={data.last_updated}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-12">
        <SectionHeading
          id="ringkasan"
          eyebrow="Sorotan"
          title={`Harga ${SOURCE_LABELS[data.source]}`}
          description="Ringkasan harga per gram dari sumber terpilih."
          action={toolbar}
        />

        {/* PriceCard menerima objek tunggal, bukan array */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          <PriceCard data={data} />
        </div>

        <SectionHeading
          id="perbandingan"
          eyebrow="Detail"
          title="Tabel Harga Lengkap"
          description="Seluruh pecahan berat yang tersedia."
        />
        
        {/* PriceTable MENERIMA ARRAY: Bungkus data tunggal menjadi [data] */}
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
          <PriceTable data={[data]} />
        </div>
      </main>

      <Footer />
    </div>
  );
};