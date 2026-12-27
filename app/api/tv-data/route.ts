import { NextResponse } from "next/server";
import { getCigaretteSnapshot, reconcileSurfaceItems, snapshotHeaders } from "../../lib/cigaretteFeed";
import { allFlowers, catalogItems } from "../../lib/products";
import { getTvData } from "../../lib/fullPos";

export const runtime = "nodejs";

// Always run the handler. Upstream Apps Script reads are cached for ~300s
// inside getTvData; the cigarette flag is re-read about every 60s.
// This response itself is not cached (Cache-Control: no-store).
export const revalidate = 0;

export async function GET(request: Request) {
  const type = new URL(request.url).searchParams.get("type") || "flowers";
  const snap = await getCigaretteSnapshot();
  const cigHeaders = snapshotHeaders(snap);
  const status = 200; const { body, headers, dataset } = await getTvData({
    type,
    staticFlowers: allFlowers,
    staticItems: catalogItems,
  });

  let payload: unknown[] = body;
  if (type === "items" && Array.isArray(body)) {
    payload = reconcileSurfaceItems(dataset.items, [], snap.tv.show);
    headers["x-tv-data-item-count"] = String(payload.length);
  }

  return NextResponse.json(payload, { headers: { ...headers, ...cigHeaders }, status });
}
