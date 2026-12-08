import assert from "node:assert/strict";
import test from "node:test";
import { getDeliveryCatalog, resetDeliveryCatalogCache } from "../app/lib/deliveryCatalog.ts";
import { productsFromCatalogPayload } from "../app/lib/deliveryCatalogParse.ts";

const STORE = "ER";
const SEED_IMPORTED_AT = "2026-07-28T06:16:25.622Z";

function product(id: string) {
  return {
    publicProductId: id,
    name: `Strain ${id}`,
    tier: "Exotics",
    images: [] as string[],
    priceOptions: [{ key: "weight_28g", label: "28g", price: 100 }],
  };
}

function catalog(count: number, extra: Record<string, unknown> = {}) {
  return {
    ok: true,
    storeId: STORE,
    versionId: "fl-20261125000032-203af103",
    importedAt: "2026-11-25T00:00:13.239Z",
    products: Array.from({ length: count }, (_, index) => product(`prd_${index}`)),
    ...extra,
  };
}

function mockFetch(body: unknown, status = 200): typeof fetch {
  return (async () => new Response(typeof body === "string" ? body : JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  })) as typeof fetch;
}

test("a 49-product catalog is the live menu", async () => {
  resetDeliveryCatalogCache();
  try {
    const parsed = productsFromCatalogPayload(catalog(49));
    assert.equal(parsed?.length, 49);
    const state = await getDeliveryCatalog(mockFetch(catalog(49)));
    assert.equal(state.products.length, 49);
    assert.equal(state.importedAt, "2026-11-25T00:00:13.239Z");
    assert.equal(state.products[0]?.publicProductId, "prd_0");
  } finally {
    resetDeliveryCatalogCache();
  }
});

test("a failed fetch keeps the last good menu, otherwise the shipped snapshot", async () => {
  resetDeliveryCatalogCache();
  try {
    const live = await getDeliveryCatalog(mockFetch(catalog(49)));
    assert.equal(live.products.length, 49);
    const kept = await getDeliveryCatalog((async () => { throw new Error("network"); }) as typeof fetch);
    assert.equal(kept.products.length, 49);
    assert.equal(kept.importedAt, live.importedAt);
    assert.equal(kept.products[0]?.publicProductId, "prd_0");

    const wrongStore = await getDeliveryCatalog(mockFetch(catalog(1, { storeId: "OTHER", importedAt: "2099-01-01T00:00:00.000Z" })));
    assert.equal(wrongStore.products.length, 49);
    assert.equal(wrongStore.products[0]?.publicProductId, "prd_0");

    resetDeliveryCatalogCache();
    const seeded = await getDeliveryCatalog((async () => { throw new Error("network"); }) as typeof fetch);
    assert.equal(seeded.products.length, 63);
    assert.equal(seeded.importedAt, SEED_IMPORTED_AT);
    assert.equal(productsFromCatalogPayload({ ok: true, storeId: STORE, products: [] }), null);
  } finally {
    resetDeliveryCatalogCache();
  }
});
