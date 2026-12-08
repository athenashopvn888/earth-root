import menu from "../delivery/delivery-menu.json" with { type: "json" };
import { DELIVERY_CATALOG_URL, pricedDeliveryProducts, productsFromCatalogPayload, type PricedDeliveryProduct } from "./deliveryCatalogParse.ts";

export type DeliveryMenuSnapshot = { products: PricedDeliveryProduct[]; importedAt: string };

const memory = globalThis as typeof globalThis & { __ercDeliveryLastGood?: DeliveryMenuSnapshot };

export function resetDeliveryCatalogCache(): void {
  memory.__ercDeliveryLastGood = undefined;
}

function seedCatalog(): DeliveryMenuSnapshot | null {
  if (menu.storeId !== "ER") return null;
  const products = pricedDeliveryProducts(menu.products);
  if (products.length === 0) return null;
  return { products, importedAt: String(menu.importedAt || "") };
}

function remember(products: PricedDeliveryProduct[], importedAt: string): DeliveryMenuSnapshot {
  const saved = { products, importedAt };
  memory.__ercDeliveryLastGood = saved;
  return saved;
}

/** Last live menu in this process, otherwise the shipped snapshot. */
function lastGood(reason: string): DeliveryMenuSnapshot {
  const saved = memory.__ercDeliveryLastGood;
  if (saved && saved.products.length > 0) {
    console.warn(`[delivery] ${reason}; serving the last good menu`);
    return saved;
  }
  const seed = seedCatalog();
  if (seed) {
    console.warn(`[delivery] ${reason}; serving the shipped menu`);
    return seed;
  }
  console.warn(`[delivery] ${reason}; no menu stored`);
  return { products: [], importedAt: "" };
}

/** Server fetch for this store only. Never throws. A bad read keeps the last good menu. */
export async function getDeliveryCatalog(fetchImpl: typeof fetch = fetch): Promise<DeliveryMenuSnapshot> {
  try {
    const res = await fetchImpl(DELIVERY_CATALOG_URL, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(15000),
    });
    let data: unknown = null;
    try { data = await res.json(); } catch { data = null; }
    if (!res.ok) return lastGood("catalog fetch failed");
    const products = productsFromCatalogPayload(data);
    if (!products) return lastGood("catalog payload could not be used");
    const importedAt = data && typeof data === "object" && "importedAt" in data
      ? String((data as { importedAt?: unknown }).importedAt || "")
      : "";
    return remember(products, importedAt);
  } catch {
    return lastGood("catalog fetch failed");
  }
}
