import type { RoofingProduct } from "./data";

// All prices customers see come from this file. Amounts are in naira (NGN).
// Remove a price, or leave it out, and the website shows "Price on request" instead.
// Last checked against published Lagos prices: December 2026.

export type Gauge = "0.40" | "0.45" | "0.50" | "0.55" | "0.60" | "0.70";
export type Grade = "Market" | "Caliper";

// Per m², supplied AND fitted, so no wastage or installation is added on top.
export const ALUMINIUM_RATES: Partial<Record<string, number>> = {
  "Sliding Window": 85880,
  "Casement Window": 100700,
};

// Per m², sheets only.
export const ROOFING_RATES: Record<Grade, Record<RoofingProduct, Partial<Record<Gauge, number>>>> = {
  Market: {
    Longspan: { "0.40": 5600, "0.45": 6200, "0.50": 6800, "0.55": 8100 },
    Steptiles: { "0.45": 6500, "0.50": 7200, "0.55": 8300 },
    Metrocopo: { "0.45": 6700, "0.50": 7400, "0.55": 8400 },
  },
  Caliper: {
    Longspan: { "0.45": 9800, "0.55": 13200, "0.70": 15800 },
    Steptiles: { "0.45": 10100, "0.55": 13500 },
    Metrocopo: { "0.45": 10200, "0.55": 13600 },
  },
};

// Added to the roofing sheet price.
export const ROOFING_WASTAGE_RATE = 0.12;
export const LABOUR_OVERHEAD_RATE = 0.25;
export const PROFIT_RATE = 0.25;
