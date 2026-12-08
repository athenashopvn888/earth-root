import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  ARTICLE_DESCRIPTION,
  ARTICLE_H1,
  ARTICLE_MD,
  CANONICAL_PATH,
  CANONICAL_URL,
  DATE_MODIFIED,
  DATE_PUBLISHED,
  SEO_TITLE,
  articleDescription,
  parseArticle,
} from "../app/resources/what-is-borosilicate-glass/article.ts";

const page = readFileSync("app/resources/what-is-borosilicate-glass/page.tsx", "utf8");
const sitemap = readFileSync("app/sitemap.ts", "utf8");
const resourceData = readFileSync("app/resources/resourceData.ts", "utf8");
const nextConfig = readFileSync("next.config.ts", "utf8");

test("publishes the approved body verbatim", () => {
  assert.equal(ARTICLE_MD.trim().startsWith(`# ${ARTICLE_H1}`), true);
  assert.match(ARTICLE_MD, /^Last checked: 2026-12-02$/m);
  assert.equal(DATE_PUBLISHED, "2026-12-08");
  assert.equal(DATE_MODIFIED, "2026-12-08");
  assert.equal(ARTICLE_MD.includes("3.5"), false);
  assert.equal(ARTICLE_MD.includes("$"), false);
  assert.equal(ARTICLE_MD.includes("Farmers Link"), false);
  const links = [...ARTICLE_MD.matchAll(/\]\(([^)]+)\)/g)].map((match) => match[1]);
  assert.deepEqual(links, ["/resources/what-is-a-spoon-pipe", "/resources/what-is-a-one-hitter"]);
});

test("meta description is one intro sentence and the body structure is intact", () => {
  assert.equal(SEO_TITLE, ARTICLE_H1);
  const description = articleDescription();
  assert.equal(description, ARTICLE_DESCRIPTION);
  assert.equal(description.length <= 155, true);
  assert.equal(description.split(".").length, 2);
  assert.equal(ARTICLE_MD.includes(description), true);
  const blocks = parseArticle(ARTICLE_MD);
  assert.equal(
    blocks.some((block) => block.type === "p" && block.text === "Last checked: 2026-12-02"),
    true,
  );
  assert.deepEqual(
    blocks.filter((block) => block.type === "h2").map((block) => (block.type === "h2" ? block.text : "")),
    [
      "What is borosilicate glass?",
      "Borosilicate vs regular glass: what's the real difference?",
      "Why are glass pipes made of borosilicate, and does it still break?",
      "Is borosilicate glass good for pipes?",
      "How do you tell if a pipe is borosilicate?",
      "Borosilicate glass pipe care checklist",
      "Quick answers",
      "Ask about glass in west Etobicoke",
    ],
  );
  assert.equal(blocks.some((block) => block.type === "h3"), false);
  const tables = blocks.filter((block) => block.type === "table");
  assert.equal(tables.length, 1);
  if (tables[0]?.type === "table") {
    assert.deepEqual(tables[0].headers, ["", "Borosilicate", "Regular (soda-lime) glass"]);
    assert.equal(tables[0].rows.length, 5);
  }
  const steps = blocks.filter((block) => block.type === "ol");
  assert.equal(steps.length, 1);
  assert.ok(steps[0]?.type === "ol" && steps[0].items.length === 4);
  const lists = blocks.filter((block) => block.type === "ul");
  assert.deepEqual(
    lists.map((block) => (block.type === "ul" ? block.items.length : 0)),
    [3, 3, 3, 6, 4],
  );
});

test("page metadata is a self-canonical indexable Article", () => {
  assert.equal(CANONICAL_PATH, "/resources/what-is-borosilicate-glass");
  assert.equal(CANONICAL_URL, "https://www.earthrootcannabis.ca/resources/what-is-borosilicate-glass");
  assert.match(page, /title: \{ absolute: SEO_TITLE \}/);
  assert.match(page, /canonical: CANONICAL_URL/);
  assert.match(page, /index: true/);
  assert.match(page, /follow: true/);
  assert.match(page, /"@type": "Article"/);
  assert.match(page, /datePublished: DATE_PUBLISHED/);
  assert.match(page, /dateModified: DATE_MODIFIED/);
  assert.match(page, /name: "EARTHROOT CANNABIS"/);
  assert.match(page, /<h1>\{ARTICLE_H1\}<\/h1>/);
  assert.equal(page.includes("3.5"), false);
  assert.equal(page.includes("BreadcrumbList"), false);
  assert.equal(page.includes("Review"), false);
  assert.equal(page.includes("AggregateRating"), false);
  assert.equal(page.includes("Offer"), false);
  assert.equal(page.includes("Product"), false);
});

test("sitemap gains this URL and existing resource routes stay put", () => {
  assert.equal(sitemap.split(CANONICAL_PATH).length - 1, 1);
  assert.match(sitemap, /disposable-vape-pens-battery-safety-disposal/);
  assert.match(sitemap, /hand-trimmed-vs-machine-trimmed-weed/);
  assert.match(sitemap, /what-is-a-one-hitter/);
  assert.match(sitemap, /what-is-a-spoon-pipe/);
  assert.match(sitemap, /RESOURCE_PAGES\.map/);
  assert.equal(resourceData.includes('slug: "what-is-borosilicate-glass"'), false);
  assert.doesNotMatch(nextConfig, /source:\s*"\/resources"(?![a-z0-9/-])/);
  assert.doesNotMatch(nextConfig, /source:\s*"\/resources\/:path\*"/);
  assert.doesNotMatch(nextConfig, /what-is-borosilicate-glass/);
});
