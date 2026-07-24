export type GoldSource =
  | "anekalogam" | "bankbsi" | "brankaslm" | "cermati"
  | "emasku" | "galeri24" | "hargaemas-com" | "hargaemas-net"
  | "hargaemas-org" | "hartadinataabadi" | "indogold" | "kursdolar"
  | "lakuemas" | "logammulia" | "pegadaian" | "sakumas"
  | "sampoernagold" | "treasury";

export const SOURCE_LABELS: Record<GoldSource, string> = {
  anekalogam: "Aneka Logam",
  bankbsi: "Bank BSI",
  brankaslm: "Brankas LM",
  cermati: "Cermati",
  emasku: "Emasku",
  galeri24: "Galeri 24",
  "hargaemas-com": "HargaEmas.com",
  "hargaemas-net": "HargaEmas.net",
  "hargaemas-org": "HargaEmas.org",
  hartadinataabadi: "Hartadinata Abadi",
  indogold: "IndoGold",
  kursdolar: "Kurs Dolar",
  lakuemas: "Laku Emas",
  logammulia: "Logam Mulia (Antam)",
  pegadaian: "Pegadaian",
  sakumas: "Sakumas",
  sampoernagold: "Sampoerna Gold",
  treasury: "Treasury",
};

export interface GoldPriceItem {
  berat: number;
  harga_beli: number;
  harga_jual: number;
  satuan: string;
}

export interface AllPricesResponse {
  success: boolean;
  data: GoldPriceItem[];
  timestamp?: string;
  error?: string;
}

export interface GoldSourceData {
  source: GoldSource; 
  nama: string;
  harga: GoldPriceItem[];
  last_updated: string;
}

export interface SingleSourceResponse {
  success: boolean;
  data: GoldSourceData;
  timestamp?: string;
  error?: string;
}

export type GoldApiResponse = AllPricesResponse | SingleSourceResponse;

export interface GoldHistoryItem {
  tanggal: string;
  harga_beli: number;
  harga_jual: number;
  berat: number;
}

export interface GoldHistoryResponse {
  success: boolean;
  data: GoldHistoryItem[];
  timestamp?: string;
  error?: string;
}