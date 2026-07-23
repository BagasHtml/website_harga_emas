import React from "react";
import type { GoldSourceData } from "../types/gold";
import { formatRupiah, formatDate } from "../utils/formatDate";

const oneGram = (d: GoldSourceData) =>
  d.harga.find((h) => h.berat === 1) ?? d.harga[0];

export const PriceCard: React.FC<{ data: GoldSourceData }> = ({ data }) => {
  const g = oneGram(data);

  return (
    <article className="group rounded-xl border border-line bg-white p-5 shadow-card hover:shadow-cardHover hover:border-dev-blue/40 transition">
      {/* kategori (mirip label fitur docs) */}
      <p className="text-[11px] font-medium uppercase tracking-wider text-dev-blue">
        {data.source}
      </p>

      <h3 className="mt-1 text-lg font-medium text-ink-900">{data.nama}</h3>

      {g ? (
        <div className="mt-4 flex items-baseline justify-between">
          <div>
            <p className="text-xs text-ink-500">Beli · {g.berat} {g.satuan}</p>
            <p className="text-2xl font-medium text-dev-green tnum">
              {formatRupiah(g.harga_beli)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-ink-500">Jual</p>
            <p className="text-2xl font-medium text-dev-blue tnum">
              {formatRupiah(g.harga_jual)}
            </p>
          </div>
        </div>
      ) : (
        <p className="mt-4 text-sm text-ink-400">Data tidak tersedia</p>
      )}

      <div className="mt-5 pt-4 border-t border-lineLight flex items-center justify-between">
        <span className="text-xs text-ink-400">🕐 {formatDate(data.last_updated)}</span>
        <a
          href="#perbandingan"
          className="text-sm font-medium text-dev-blue hover:text-dev-blueDark inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition"
        >
          Detail <span aria-hidden>→</span>
        </a>
      </div>
    </article>
  );
};