// src/components/PriceCard.tsx
import React from "react";
import { TrendingUp, TrendingDown, Scale } from "lucide-react";
import type { GoldSourceData } from "../types/gold";

interface PriceCardProps {
  data: GoldSourceData;
}

export const PriceCard: React.FC<PriceCardProps> = ({ data }) => {
  // Safety check: Jika harga tidak ada, tampilkan placeholder
  if (!data.harga || data.harga.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="font-bold text-lg text-gray-800 mb-2">{data.nama}</h3>
        <p className="text-sm text-gray-500">Data harga belum tersedia.</p>
      </div>
    );
  }

  // Ambil harga 1 gram atau item pertama sebagai fallback
  const primaryPrice = data.harga.find((h) => h.berat === 1) ?? data.harga[0];

  const formatRupiah = (val: number | undefined) => {
    if (typeof val !== "number") return "-";
    return new Intl.NumberFormat("id-ID", { 
      style: "currency", currency: "IDR", minimumFractionDigits: 0 
    }).format(val);
  };

  return (
    <div className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-all duration-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg text-gray-900 truncate pr-2">{data.nama}</h3>
        <Scale size={18} className="text-gray-400 shrink-0" />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
          <div className="flex items-center gap-2">
            <TrendingUp size={16} className="text-green-600" />
            <span className="text-xs font-medium text-green-700 uppercase tracking-wider">Harga Beli</span>
          </div>
          <span className="font-bold text-green-700 text-lg">
            {formatRupiah(primaryPrice.harga_beli)}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100">
          <div className="flex items-center gap-2">
            <TrendingDown size={16} className="text-red-600" />
            <span className="text-xs font-medium text-red-700 uppercase tracking-wider">Harga Jual</span>
          </div>
          <span className="font-bold text-red-700 text-lg">
            {formatRupiah(primaryPrice.harga_jual)}
          </span>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500">
        <span>{primaryPrice.berat} {primaryPrice.satuan}</span>
        <span>Update: {new Date(data.last_updated).toLocaleTimeString("id-ID")}</span>
      </div>
    </div>
  );
};