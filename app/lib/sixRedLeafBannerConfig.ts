export const SRL_STORE_IDS: string[] = ["ERC", "earth-root"];

export const SRL_DEFAULT_HREF = "https://sixredleaf.com/delivery";

export type SixRedLeafBannerConfig = {
  visible: boolean;
  href: string;
  desktopImage: string | null;
  mobileImage: string | null;
};

export const HIDDEN_SRL_BANNER_CONFIG: SixRedLeafBannerConfig = {
  visible: false,
  href: SRL_DEFAULT_HREF,
  desktopImage: null,
  mobileImage: null,
};

function nonEmpty(v: unknown): string | null {
  return typeof v === "string" && v.trim() !== "" ? v.trim() : null;
}

function hiddenWithOverrides(row: Record<string, unknown> | null): SixRedLeafBannerConfig {
  return {
    visible: false,
    href: nonEmpty(row?.href) ?? SRL_DEFAULT_HREF,
    desktopImage: nonEmpty(row?.desktop_image),
    mobileImage: nonEmpty(row?.mobile_image),
  };
}

export function parseSixRedLeafBannerConfig(
  rows: unknown,
  storeIds: string[] = SRL_STORE_IDS,
): SixRedLeafBannerConfig {
  if (!Array.isArray(rows) || rows.length === 0) return HIDDEN_SRL_BANNER_CONFIG;
  const row = rows[0];
  if (!row || typeof row !== "object" || Array.isArray(row)) return HIDDEN_SRL_BANNER_CONFIG;

  const rec = row as Record<string, unknown>;
  if (typeof rec.enabled !== "boolean") return hiddenWithOverrides(rec);
  if (rec.disabled_stores != null && !Array.isArray(rec.disabled_stores)) {
    return hiddenWithOverrides(rec);
  }

  const mine = new Set(storeIds.map((s) => s.trim().toLowerCase()).filter(Boolean));
  const disabled = Array.isArray(rec.disabled_stores)
    ? rec.disabled_stores.map((s) => String(s).trim().toLowerCase())
    : [];
  const offForThisStore = disabled.some((s) => mine.has(s));

  return {
    visible: rec.enabled === true && !offForThisStore,
    href: nonEmpty(rec.href) ?? SRL_DEFAULT_HREF,
    desktopImage: nonEmpty(rec.desktop_image),
    mobileImage: nonEmpty(rec.mobile_image),
  };
}
