import { type EdgeInfo, parseEdgeRegion, regionCity } from "@/lib/edge-regions";

// Answers which Vercel edge region received this request. Runs on every request,
// never cached, because the answer depends on where the visitor is.
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const region =
    parseEdgeRegion(request.headers.get("x-vercel-id")) ?? process.env.VERCEL_REGION ?? null;

  const body: EdgeInfo = { region, city: region ? regionCity(region) : null };
  return Response.json(body, { headers: { "Cache-Control": "no-store" } });
}
