import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  HIDDEN_SRL_BANNER_CONFIG,
  parseSixRedLeafBannerConfig,
  SRL_DEFAULT_HREF,
  SRL_STORE_IDS,
} from "../app/lib/sixRedLeafBannerConfig.ts";

const hook = fs.readFileSync("app/components/useSixRedLeafBannerConfig.ts", "utf8");
const banner = fs.readFileSync("app/components/SixRedLeafTopBanner.tsx", "utf8");
const navbar = fs.readFileSync("app/components/Navbar.tsx", "utf8");

test("SRL banner stays hidden until config explicitly enables it", () => {
  assert.equal(HIDDEN_SRL_BANNER_CONFIG.visible, false);
  assert.match(hook, /useState<SixRedLeafBannerConfig>\(HIDDEN_SRL_BANNER_CONFIG\)/);
  assert.match(hook, /setConfig\(HIDDEN_SRL_BANNER_CONFIG\)/);
  assert.match(banner, /if \(hidden\) return null/);
  assert.match(navbar, /<SixRedLeafTopBanner \/>/);
});

test("enabled true for this store shows the banner and keeps href/image overrides", () => {
  const parsed = parseSixRedLeafBannerConfig(
    [
      {
        enabled: true,
        disabled_stores: [],
        href: "https://sixredleaf.com/custom",
        desktop_image: "https://cdn.example/desktop.webp",
        mobile_image: "https://cdn.example/mobile.webp",
      },
    ],
    SRL_STORE_IDS,
  );
  assert.deepEqual(parsed, {
    visible: true,
    href: "https://sixredleaf.com/custom",
    desktopImage: "https://cdn.example/desktop.webp",
    mobileImage: "https://cdn.example/mobile.webp",
  });
});

test("enabled false, store disable, missing row, and malformed config stay hidden", () => {
  assert.equal(
    parseSixRedLeafBannerConfig([{ enabled: false, disabled_stores: [] }], SRL_STORE_IDS).visible,
    false,
  );
  assert.equal(
    parseSixRedLeafBannerConfig(
      [{ enabled: true, disabled_stores: ["ERC"] }],
      SRL_STORE_IDS,
    ).visible,
    false,
  );
  assert.equal(
    parseSixRedLeafBannerConfig(
      [{ enabled: true, disabled_stores: ["earth-root"] }],
      SRL_STORE_IDS,
    ).visible,
    false,
  );
  assert.equal(parseSixRedLeafBannerConfig([], SRL_STORE_IDS).visible, false);
  assert.equal(parseSixRedLeafBannerConfig(null, SRL_STORE_IDS).visible, false);
  assert.equal(parseSixRedLeafBannerConfig({ enabled: true }, SRL_STORE_IDS).visible, false);
  assert.equal(
    parseSixRedLeafBannerConfig([{ enabled: "true", disabled_stores: [] }], SRL_STORE_IDS).visible,
    false,
  );
  assert.equal(
    parseSixRedLeafBannerConfig([{ disabled_stores: [] }], SRL_STORE_IDS).visible,
    false,
  );
  assert.equal(
    parseSixRedLeafBannerConfig(
      [{ enabled: true, disabled_stores: "ERC" }],
      SRL_STORE_IDS,
    ).visible,
    false,
  );
});

test("blank href and images fall back to the existing defaults", () => {
  const parsed = parseSixRedLeafBannerConfig(
    [{ enabled: true, disabled_stores: [], href: "  ", desktop_image: "", mobile_image: null }],
    SRL_STORE_IDS,
  );
  assert.equal(parsed.visible, true);
  assert.equal(parsed.href, SRL_DEFAULT_HREF);
  assert.equal(parsed.desktopImage, null);
  assert.equal(parsed.mobileImage, null);
});
