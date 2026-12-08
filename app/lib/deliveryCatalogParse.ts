export const DELIVERY_STORE_ID = "ER";
export const DELIVERY_CATALOG_URL = `https://milestone-1-demo.vercel.app/api/catalog?store=${DELIVERY_STORE_ID}`;

export type PricedDeliveryProduct = {
  publicProductId: string;
  name: string;
  tier: string;
  images: string[];
  priceOptions: { key: string; label: string; price: number }[];
};

/**
 * A same-store catalog is a menu when it has at least one priced product.
 * Version and import time are not checked. A count floor of 50 rejected the
 * live 49-product catalog.
 */
export function pricedDeliveryProducts(raw: unknown): PricedDeliveryProduct[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((entry): entry is PricedDeliveryProduct => {
    if (!entry || typeof entry !== "object") return false;
    const product = entry as PricedDeliveryProduct;
    return typeof product.publicProductId === "string"
      && product.publicProductId.length > 0
      && typeof product.name === "string"
      && product.name.trim().length > 0
      && typeof product.tier === "string"
      && product.tier.length > 0
      && Array.isArray(product.images)
      && Array.isArray(product.priceOptions)
      && product.priceOptions.length > 0;
  });
}

export function productsFromCatalogPayload(data: unknown): PricedDeliveryProduct[] | null {
  if (!data || typeof data !== "object") return null;
  const record = data as Record<string, unknown>;
  if (record.code === "STORE_NOT_FOUND" || record.ok === false) return null;
  if (record.storeId !== DELIVERY_STORE_ID) return null;
  const products = pricedDeliveryProducts(record.products);
  return products.length > 0 ? products : null;
}
