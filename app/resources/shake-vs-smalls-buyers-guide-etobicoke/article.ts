export const ARTICLE_H1 =
  "Shake vs Smalls: Two Value Words, Two Very Different Jars";

export const SEO_TITLE = ARTICLE_H1;

export const CANONICAL_PATH = "/resources/shake-vs-smalls-buyers-guide-etobicoke";

export const CANONICAL_URL = `https://www.earthrootcannabis.ca${CANONICAL_PATH}`;

export const DATE_PUBLISHED = "2026-12-21";

export const DATE_MODIFIED = "2026-12-21";

/** One sentence from the intro, kept under 155 characters. */
export const ARTICLE_DESCRIPTION =
  "Two words show up on value shelves everywhere: shake and smalls.";

export const ARTICLE_MD = `
# Shake vs Smalls: Two Value Words, Two Very Different Jars

Last checked: October 25, 2026

Two words show up on value shelves everywhere: shake and smalls. They sound like the same thing. They aren't. EarthRoot, at 5120 Dundas St W in Etobicoke (Islington Station is about 670 m away, Kipling about 800 m), explains **shake vs smalls** calmly, with a checklist, for adults 19+.

## Shake vs smalls: the core difference

**Smalls** are whole buds, just little ones. They grew lower on the plant or on smaller branches. They're intact flowers.

**Shake** is loose material: bits of bud, small leaf pieces and trichome dust that break off as flower is handled, trimmed and moved around. It's already broken up.

Whole vs broken. That's the essential line between shake vs smalls.

## Side by side

| | Smalls | Shake |
|---|---|---|
| Form | Whole small buds | Loose, broken pieces |
| Looks like | Mini nugs | Coarse, crumbly mix |
| Grinding | Needed | Mostly already done |
| Typical use | Like regular flower | Rolling, pre-roll fill |
| Label class | Dried cannabis | Dried cannabis |

Both are dried cannabis on a legal label. Same required lines: net weight, Total THC and Total CBD, lot number and packaging date.

## Why smalls exist

Cannabis plants don't grow uniform buds. The top flowers get the most light and grow biggest. Lower down, buds stay small. Sorting by size puts those little buds in their own jar. Size is about where they grew, not what's inside.

## Why shake exists

Every time flower is trimmed, jarred or moved, some pieces fall off. Collected together, that material is shake. It can include some leaf, so it often looks less tidy.

## A calm buyer's checklist

1. **Read the class line.** Both should say dried cannabis.
2. **Check the packaging date.** Broken material dries out faster.
3. **Look at the net weight.** 3g, 7g, 28g, whatever it is, it's printed.
4. **Ask what's in the mix** if a product says "shake" and you want to know about leaf content.
5. **Skip assumptions.** Neither word is a potency rating.

## Storage

Shake has more surface area, so it loses aroma faster. Keep both sealed, cool, dark and away from kids and pets.

## Shake vs smalls: what's in each jar, in more detail

**What smalls usually contain:**
- Whole buds, just under the size of a typical top flower
- Stems and structure intact
- Trichomes still on the surface

**What shake usually contains:**
- Broken bud pieces
- Small leaf fragments
- Loose trichome dust
- Sometimes bits of stem

Neither list is good or bad. They're just different forms of dried cannabis.

## Common misunderstandings

**"Smalls are leftovers."** They're full flowers that grew smaller. Size reflects where they grew on the plant.

**"Shake is floor sweepings."** Legal shake is packaged, labelled dried cannabis with the same required label information as any other dried product.

**"Smalls and shake have lower THC."** Size and form don't set the number. The label does.

**"You can't roll smalls."** You can. They just need grinding first.

## A calm word on value shelves

Shake and smalls often sit on value-oriented menus because they look less uniform. That's a display choice. We don't make claims about pricing here, and the regulated label lines are the same regardless of where the product sits on a menu.

## How storage differs

| Factor | Smalls | Shake |
|---|---|---|
| Surface exposed to air | Lower | Higher |
| Aroma loss over time | Slower | Faster |
| Trichome loss when handled | Moderate | Already partly lost |
| Best habit | Sealed, cool, dark | Sealed, cool, dark, use the packaging date as a guide |

## Possession, same for both

Ontario's public possession limit for adults 19+ is 30 g of dried cannabis or the equivalent. Shake and smalls both count as dried cannabis, gram for gram. Keep them in the original labelled packaging.

## Grinding: a safety-minded note

Smalls need grinding; shake mostly doesn't. Whatever you do, keep your tools clean and keep everything stored away from kids and pets.

## A grounded way to choose between them

Start with how you plan to use it. If you want something that behaves like regular flower, smalls are the familiar choice. If you want material that's already broken up, shake fits. Then read the label lines on both: class, net weight, Total THC, Total CBD and packaging date. Pick on those facts and on your own preference, not on the size of the buds in the jar.

## Learn more

More flower explainers live in our [EarthRoot guides](/guides), and trip details are on the [visit page](/visit). Store details are on our [Etobicoke weed dispensary](/weed-dispensary-etobicoke) page.

Shake vs smalls: whole little buds versus loose broken bits, both dried cannabis. EarthRoot is for adults 19 and over. Staff ask for ID from anyone who looks under 25.
`;

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] };

function splitRow(line: string) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function isSeparator(line: string) {
  const cells = splitRow(line);
  return cells.length > 1 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

export function parseArticle(markdown: string): ArticleBlock[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: ArticleBlock[] = [];
  let paragraph: string[] = [];
  let bullets: string[] | null = null;
  let numbered: string[] | null = null;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    blocks.push({ type: "p", text: paragraph.join(" ") });
    paragraph = [];
  };
  const flushBullets = () => {
    if (!bullets?.length) {
      bullets = null;
      return;
    }
    blocks.push({ type: "ul", items: bullets });
    bullets = null;
  };
  const flushNumbered = () => {
    if (!numbered?.length) {
      numbered = null;
      return;
    }
    blocks.push({ type: "ol", items: numbered });
    numbered = null;
  };
  const flush = () => {
    flushParagraph();
    flushBullets();
    flushNumbered();
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();
    if (!line) {
      flush();
      continue;
    }
    if (line.startsWith("# ") && !line.startsWith("## ")) continue;
    if (line.startsWith("|") && line.endsWith("|")) {
      flush();
      const tableLines: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith("|") && lines[index].trim().endsWith("|")) {
        tableLines.push(lines[index].trim());
        index += 1;
      }
      index -= 1;
      const headerSource = tableLines[0];
      const hasSeparator = tableLines.length > 1 && isSeparator(tableLines[1]);
      const headers = splitRow(headerSource);
      const rowLines = hasSeparator ? tableLines.slice(2) : tableLines.slice(1);
      blocks.push({ type: "table", headers, rows: rowLines.map(splitRow) });
      continue;
    }
    if (line.startsWith("### ")) {
      flush();
      blocks.push({ type: "h3", text: line.slice(4) });
      continue;
    }
    if (line.startsWith("## ")) {
      flush();
      blocks.push({ type: "h2", text: line.slice(3) });
      continue;
    }
    if (line.startsWith("- ")) {
      flushParagraph();
      flushNumbered();
      if (!bullets) bullets = [];
      bullets.push(line.slice(2));
      continue;
    }
    const ordered = line.match(/^\d+\. (.*)$/);
    if (ordered) {
      flushParagraph();
      flushBullets();
      if (!numbered) numbered = [];
      numbered.push(ordered[1]);
      continue;
    }
    flushBullets();
    flushNumbered();
    paragraph.push(line);
  }

  flush();
  return blocks;
}

export function articleDescription() {
  const description = ARTICLE_DESCRIPTION;
  if (description.length > 155) throw new Error("Article description is longer than 155 characters");
  if (!ARTICLE_MD.includes(description)) throw new Error("Article description is not taken from the body");
  return description;
}
