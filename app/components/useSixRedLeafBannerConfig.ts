"use client";

import { useEffect, useState } from "react";
import {
  HIDDEN_SRL_BANNER_CONFIG,
  parseSixRedLeafBannerConfig,
  SRL_STORE_IDS,
  type SixRedLeafBannerConfig,
} from "../lib/sixRedLeafBannerConfig";

const CONFIG_URL =
  "https://xiunwctdcneminuiylip.supabase.co/rest/v1/fleet_banner_config?id=eq.srl_top_banner&select=enabled,disabled_stores,href,desktop_image,mobile_image";
const CONFIG_KEY = "sb_publishable_0tzH7Rydb7yTIwRD286v1A_ouLWvOve";

export { SRL_STORE_IDS };

export function useSixRedLeafBannerConfig(storeIds: string[] = SRL_STORE_IDS): SixRedLeafBannerConfig {
  const [config, setConfig] = useState<SixRedLeafBannerConfig>(HIDDEN_SRL_BANNER_CONFIG);
  const storeKey = storeIds.map((s) => s.trim().toLowerCase()).filter(Boolean).join(",");

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const ids = storeKey ? storeKey.split(",") : [];

    fetch(CONFIG_URL, {
      cache: "no-store",
      headers: { apikey: CONFIG_KEY },
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((rows) => {
        setConfig(parseSixRedLeafBannerConfig(rows, ids));
      })
      .catch(() => {
        setConfig(HIDDEN_SRL_BANNER_CONFIG);
      })
      .finally(() => clearTimeout(timer));

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [storeKey]);

  return config;
}
