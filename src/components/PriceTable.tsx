import React from "react";
import type { GoldSourceData } from "../types/gold";
import { formatRupiah, formatDate } from "../utils/formatDate";

export const PriceTable: React.FC<{ data: GoldSourceData[] }> = ({ data }) => (
  <div className="rounded-xl border border-line overflow-hidden shadow-card bg-white">
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="border-b border-line bg-surface">
            <th className="text-left text-xs font-medium uppercase tracking-wider text-ink-500 px-5 py-3">
              Sumber
            </th>
            <th className="text-left text-xs font-medium uppercase tracking-wider text-ink-500 px-5 py-3">
              Berat
            </th>
            <th className="text-right text-xs font-medium uppercase tracking-wider text-ink-500 px-5 py-3">
              Harga Beli
            </th>
            <th className="text-right text-xs font-medium uppercase tracking-wider text-ink-500 px-5 py-3">
              Harga Jual
            </th>
            <th className="text-left text-xs font-medium uppercase tracking-wider text-ink-500 px-5 py-3">
              Diperbarui
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((source, si) =>
            (source.harga ?? []).map((item, hi) => (
              <tr
                key={`${si}-${hi}`}
                className="border-b border-lineLight last:border-0 hover:bg-surface transition"
              >
                {hi === 0 && (
                  <td
                    rowSpan={source.harga.length}
                    className="px-5 py-4 align-top border-r border-lineLight"
                  >
                    <p className="font-medium text-ink-900">{source.nama}</p>
                    <p className="text-[11px] uppercase tracking-wider text-dev-blue mt-0.5">
                      {source.source}
                    </p>
                  </td>
                )}
                <td className="px-5 py-3 text-ink-700 tnum">
                  {item.berat} {item.satuan}
                </td>
                <td className="px-5 py-3 text-right font-medium text-dev-green tnum">
                  {formatRupiah(item.harga_beli)}
                </td>
                <td className="px-5 py-3 text-right font-medium text-dev-blue tnum">
                  {formatRupiah(item.harga_jual)}
                </td>
                {hi === 0 && (
                  <td
                    rowSpan={source.harga.length}
                    className="px-5 py-4 align-top text-xs text-ink-400"
                  >
                    {formatDate(source.last_updated)}
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
);