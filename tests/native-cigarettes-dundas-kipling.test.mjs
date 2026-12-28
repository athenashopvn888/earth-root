import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");

test("native cigarettes Dundas and Kipling page keeps title, h1 source, and canonical", () => {
  const page = read("app/native-cigarettes-dundas-kipling/page.tsx");
  assert.match(page, /Native Cigarettes Dundas & Kipling, Etobicoke \| EarthRoot Cannabis/);
  assert.match(page, /canonical:"\/native-cigarettes-dundas-kipling"/);
  assert.match(page, /<h1>\{page\.title\}<\/h1>/);
  assert.match(read("app/lib/authorityPages.ts"), /Native Cigarettes at Dundas & Kipling in Etobicoke/);
});

test("native cigarettes page loads live cigarette menu cards and packs-and-cartons copy", () => {
  const page = read("app/native-cigarettes-dundas-kipling/page.tsx");
  assert.match(page, /getWebMenuData/);
  assert.match(page, /CIGARETTE/);
  assert.match(page, /\/item\/\$\{item\.slug\}/);
  assert.match(page, /\/items\/cigarettes/);
  assert.match(page, /Packs &amp; Cartons Only/);
  assert.match(page, /5120 Dundas St W, Etobicoke, ON/);
  assert.match(page, /BreadcrumbList/);
  assert.match(page, /FAQPage/);
  assert.doesNotMatch(page, /loose cigarette/i);
});

test("sitemap, homepage, and footer keep the Dundas and Kipling cigarette URL", () => {
  const sitemap = read("app/sitemap.ts");
  assert.match(sitemap, /\{ url: `\$\{BASE\}\/native-cigarettes-dundas-kipling`, lastModified: now, changeFrequency: "weekly", priority: 0\.9 \}/);
  assert.match(read("app/HomePageClient.tsx"), /\/native-cigarettes-dundas-kipling/);
  assert.match(read("app/components/Footer.tsx"), /\/native-cigarettes-dundas-kipling/);
  assert.match(read("app/info/\[seoPage\]/page.tsx"), /native-cigarettes-etobicoke/);
});
