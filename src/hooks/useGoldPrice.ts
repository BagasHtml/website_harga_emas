import { useState, useEffect, useCallback } from "react";
import { emasApi } from "../api/emasApi";
import type { GoldSourceData, GoldSource } from "../types/gold";

interface UseGoldPriceReturn {
  data: GoldSourceData[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useGoldPrice = (source?: GoldSource): UseGoldPriceReturn => {
  const [data, setData] = useState<GoldSourceData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = source
        ? await emasApi.getPriceBySource(source)
        : await emasApi.getAllPrices();

      console.log("[useGoldPrice] full response:", res);

      if (!res.success) {
        setError(res.error || "Gagal mengambil data");
        setData([]);
        return;
      }

      if (Array.isArray(res.data)) {
        setData(res.data);
      } else {
        console.warn("[useGoldPrice] data BUKAN array:", res.data);
        setData([]);
        setError("Struktur response bukan array. Cek Console untuk raw response, lalu paste ke sini.");
      }
    } catch (err) {
      console.error("[useGoldPrice] exception:", err);
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
      setData([]);
    } finally {
      setLoading(false);
    }
  }, [source]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
};