import { useState, useEffect, useCallback } from "react";
import { emasApi } from "../api/emasApi";
import type { GoldSource, GoldSourceData } from "../types/gold";

export const useGoldPrice = (source?: GoldSource) => {
  const [data, setData] = useState<GoldSourceData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (!source) {
      setData(null);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await emasApi.getPriceBySource(source);
      if (!response.success || !response.data) {
        throw new Error("API mengembalikan data kosong atau gagal");
      }
      setData(response.data);
    } catch (err) {
      console.error("[useGoldPrice] Error:", err);
      setError(err instanceof Error ? err.message : "Gagal memuat harga");
    } finally {
      setLoading(false);
    }
  }, [source]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
};