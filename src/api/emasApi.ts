import type { GoldPriceResponse, GoldHistoryResponse, GoldSource } from "../types/gold";

const BASE = "/api";

export const emasApi = {
  getAllPrices: async (): Promise<GoldPriceResponse> => {
    const res = await fetch(`${BASE}/prices`);
    return res.json();
  },

  getPriceBySource: async (source: GoldSource): Promise<GoldPriceResponse> => {
    const res = await fetch(`${BASE}/prices/${source}`);
    return res.json();
  },

  getHistory: async (source: GoldSource): Promise<GoldHistoryResponse> => {
    const res = await fetch(`${BASE}/prices/${source}/history`);
    return res.json();
  },
};