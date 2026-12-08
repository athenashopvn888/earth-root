export const ARTICLE_H1 =
  "What Is Borosilicate Glass? The Lab-Grade Secret Inside Your Glass Pipe";

export const SEO_TITLE = ARTICLE_H1;

export const CANONICAL_PATH = "/resources/what-is-borosilicate-glass";

export const CANONICAL_URL = `https://www.earthrootcannabis.ca${CANONICAL_PATH}`;

/** Schema publish dates. The visible line stays "Last checked: 2026-12-02". */
export const DATE_PUBLISHED = "2026-12-08";

export const DATE_MODIFIED = "2026-12-08";

/** One sentence from the intro, kept under 155 characters. */
export const ARTICLE_DESCRIPTION =
  "Hand pipes live a rough life: flame on one end, cool air on the other, then a rinse, then a shelf.";

export const ARTICLE_MD = `
# What Is Borosilicate Glass? The Lab-Grade Secret Inside Your Glass Pipe

Last checked: 2026-12-02

Here's a fact worth knowing before you pick up your next piece: the glass in a lot of weed pipes is the same family of glass used for lab beakers and oven dishes. That's not a coincidence. Hand pipes live a rough life: flame on one end, cool air on the other, then a rinse, then a shelf. Ordinary glass doesn't love that routine. So **what is borosilicate glass**, why do pipe makers reach for it, and does it make your piece unbreakable? EARTHROOT CANNABIS walks through it the calm way, with a care checklist at the end. Adults 19+. Hardware talk only.

## What is borosilicate glass?

Borosilicate glass is a heat-resistant glass made mainly from silica and boron trioxide, the same family used for lab glassware and ovenware, and a common glass for pipes and bongs. What matters here is how it handles heat. Borosilicate expands far less than ordinary glass when it warms up, about a third as much, according to its reference entry.

That's the whole trick. Less expansion means less stress inside the glass when one part is hotter than the next, which is what makes it more resistant to cracking from big temperature changes.

A few names you'll hear for it:

- **Boro.** Glassworkers' shorthand.
- **Hard glass.** Lampworkers call it that because it melts at a higher temperature than "soft glass."
- **Lab glass.** Because it's what flasks and beakers are made of.

It moved from science benches into kitchens in the early 20th century, and much later into glass pipes.

## Borosilicate vs regular glass: what's the real difference?

The real difference is how each one handles heat: borosilicate tolerates much bigger temperature changes before it cracks, while regular soda-lime glass (everyday glassware) cracks sooner. Here's the side-by-side:

| | Borosilicate | Regular (soda-lime) glass |
|---|---|---|
| Main ingredients | Silica + boron trioxide | Silica + soda + lime |
| Expansion when heated | Low, about a third of soda-lime | Higher |
| Sudden temperature change | Handles a much bigger swing | Cracks sooner |
| Dropped on a hard floor | Somewhat harder to break | Breaks more easily |
| Typical uses | Lab glass, ovenware, lampwork, pipes | Everyday glassware |

Borosilicate is also generally slightly more expensive than soda-lime glass, and its reference entry notes it stays clear over a longer period of time. That's the whole borosilicate vs regular glass story in one table.

## Why are glass pipes made of borosilicate, and does it still break?

Glass pipes are made of borosilicate because a pipe heats in one spot while the rest stays cool, and borosilicate handles that uneven heat far better than ordinary glass. And yes, it still breaks. Heat-resistant is not unbreakable.

Think about what a hand pipe goes through every time it's used:

1. A flame hits the bowl.
2. The stem and mouthpiece stay near room temperature.
3. The piece cools down on a table or a shelf.
4. Later it gets a rinse.

Every step is a temperature swing. A borosilicate glass pipe handles that cycle again and again. Ordinary glass would be more likely to crack early. That's why Leafly's glass pipe guide says glass spoons have always been made of borosilicate.

But the same reference that praises borosilicate also says it can still crack or shatter under rapid or uneven temperature changes. Drop it on tile and it breaks. Run cold water over a hot bowl and you're gambling. A crack, once it shows up, is a different conversation: heat makes cracks grow, so a cracked piece is one to retire, not to keep lighting.

## Is borosilicate glass good for pipes?

Yes, borosilicate glass is good for pipes in the material sense: it's durable, heat-resistant and handles temperature swings better than everyday glass. That's why so many pipe makers use it. What it doesn't do is change what's in the bowl. It's a material choice, not a promise about anything else.

Where borosilicate shows up in the glass world:

- **Spoon pipes.** The classic hand pipe. Our explainer on [what a spoon pipe is](/resources/what-is-a-spoon-pipe) covers the shape and parts.
- **One-hitters.** Straight, slim tubes. See [what a one-hitter is](/resources/what-is-a-one-hitter) for that format.
- **Bongs and bubblers.** Water pieces with bigger glass walls.

## How do you tell if a pipe is borosilicate?

Honestly, you usually can't tell by eye, so the maker's or seller's product information is your most reliable source. Many glass pipes are borosilicate, but a clear piece of soda-lime glass and a clear piece of boro look much alike on a counter.

A few calm, generic checks:

- **Read the label or product info.** If the maker states the glass type, that's your answer.
- **Ask at the counter.** Fair question, plain answer.
- **Don't run a heat test.** Torching a piece to "see what happens" is how you end up with a broken one.

We won't give you a stamp or mark to look for. Markings vary, and we're not going to invent a rule that sounds official.

## Borosilicate glass pipe care checklist

Heat-resistant glass still deserves calm handling. Our checklist:

- **Let it cool before rinsing.** Warm glass plus cold water is the classic crack recipe.
- **Pad it for storage.** A soft pouch or case, not loose in a bag.
- **Set it down on a soft surface.** A cloth or silicone mat beats stone countertops.
- **Tap ash out gently**, against your palm, not the edge of a table.
- **Keep it out of reach** of children and pets.
- **Retire cracked pieces.** Heat makes cracks grow.

## Quick answers

- **What is borosilicate glass, in one line?** Heat-resistant glass made with boron, used for lab glass, ovenware and most glass pipes.
- **Is a borosilicate glass pipe unbreakable?** No. It's tougher with heat, not drop-proof.
- **Can you tell by looking?** Usually not. Check the product info.
- **Why not regular glass?** It handles temperature swings poorly.

## Ask about glass in west Etobicoke

So now you know what is borosilicate glass and why it sits at the heart of most pipes. Want to talk materials, shapes or care? Come by EARTHROOT CANNABIS at 5120 Dundas St W, Etobicoke, about 670 m from Islington Station and 800 m from Kipling Station. Calm questions, plain answers. Adults 19+ only.

Bring government-issued photo ID.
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
