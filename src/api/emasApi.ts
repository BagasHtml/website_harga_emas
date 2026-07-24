import type { 
  AllPricesResponse, 
  SingleSourceResponse, 
  GoldHistoryResponse, 
  GoldSource 
} from "../types/gold";

const TARGET_BASE = "https://logam-mulia-api.iamutaki.workers.dev";
const CORS_PROXY = "https://corsproxy.io/?"; 

export const emasApi = {
  getAllPrices: async (): Promise<AllPricesResponse> => {
    const targetUrl = `${TARGET_BASE}/api/prices`;
    const res = await fetch(`${CORS_PROXY}${encodeURIComponent(targetUrl)}`);
    if (!res.ok) throw new Error(`Gagal mengambil data: ${res.status}`);
    return res.json();
  },

  getPriceBySource: async (source: GoldSource): Promise<SingleSourceResponse> => {
    const targetUrl = `${TARGET_BASE}/api/prices/${source}`;
    const res = await fetch(`${CORS_PROXY}${encodeURIComponent(targetUrl)}`);
    if (!res.ok) throw new Error(`Gagal mengambil data dari ${source}: ${res.status}`);
    return res.json();
  },

  getHistory: async (source: GoldSource): Promise<GoldHistoryResponse> => {
    const targetUrl = `${TARGET_BASE}/api/prices/${source}/history`;
    const res = await fetch(`${CORS_PROXY}${encodeURIComponent(targetUrl)}`);
    if (!res.ok) throw new Error(`Gagal mengambil history dari ${source}: ${res.status}`);
    return res.json();
  },
};