/** What /api/edge answers: the region that served the visitor, and its city. */
export type EdgeInfo = {
  region: string | null;
  city: string | null;
};

// Vercel region codes and the cities they stand for.
// https://vercel.com/docs/edge-network/regions
const regionCities: Record<string, string> = {
  arn1: "Stockholm",
  bom1: "Mumbai",
  cdg1: "Paris",
  cle1: "Cleveland",
  cpt1: "Cape Town",
  dub1: "Dublin",
  dxb1: "Dubai",
  fra1: "Frankfurt",
  gru1: "São Paulo",
  hkg1: "Hong Kong",
  hnd1: "Tokyo",
  iad1: "Washington, D.C.",
  icn1: "Seoul",
  kix1: "Osaka",
  lhr1: "London",
  pdx1: "Portland",
  sfo1: "San Francisco",
  sin1: "Singapore",
  syd1: "Sydney",
};

/** The city for a region code, or null when the code is unknown. */
export function regionCity(code: string): string | null {
  return regionCities[code] ?? null;
}

/**
 * The edge region from Vercel's `x-vercel-id` request header, which looks like
 * `fra1::iad1::abcde-1700000000000-0123456789ab`: the first part is the edge that
 * received the request. Returns null when the header is missing or malformed.
 */
export function parseEdgeRegion(vercelId: string | null): string | null {
  if (!vercelId) return null;
  const first = vercelId.split("::")[0]?.trim().toLowerCase();
  return first && /^[a-z]{3}\d$/.test(first) ? first : null;
}
