export const ARTICLE_H1 =
  "How to Unclog a Glass Pipe Without Cracking It: EarthRoot's Calm Checklist";

export const SEO_TITLE = ARTICLE_H1;

export const CANONICAL_PATH = "/resources/how-to-unclog-a-glass-pipe";

export const CANONICAL_URL = `https://www.earthrootcannabis.ca${CANONICAL_PATH}`;

/** Schema publish dates. The visible line stays "Last checked: 2026-12-22". */
export const DATE_PUBLISHED = "2026-12-28";

export const DATE_MODIFIED = "2026-12-28";

/** One sentence from the intro, kept under 155 characters. */
export const ARTICLE_DESCRIPTION =
  "Never reach for a metal paperclip, and never pour boiling water over the glass.";

export const ARTICLE_MD = `
# How to Unclog a Glass Pipe Without Cracking It: EarthRoot's Calm Checklist

Last checked: 2026-12-22

Here's **how to unclog a glass pipe**: let it cool completely, loosen the buildup with warm (not boiling) tap water, then gently push the blockage through from the mouthpiece or the carb with a wooden toothpick or a soft pipe cleaner. Never reach for a metal paperclip, and never pour boiling water over the glass.

You pull, and nothing moves. The draw feels like sipping a milkshake through a coffee stirrer. Annoying, yes. A crisis, no. EARTHROOT CANNABIS, or EarthRoot for short, likes this one slow and careful. Adults 19+ only. Hardware talk only.

## How to unclog a glass pipe: how do you do it quickly?

To unclog a glass pipe quickly, cool it, tap out the loose ash, run warm tap water through it, and ease the blockage out with a wooden toothpick or soft pipe cleaner. Five calm steps, no brute force.

1. **Let it cool completely.** Set it on a flat surface and wait.
2. **Tap out the loose stuff.** Hold the bowl upside down over a bin or ashtray and tap it gently against your palm. Plenty of clogs are just loose ash in the wrong place.
3. **Look through it.** Hold the mouthpiece end toward a light to see where the tunnel narrows.
4. **Warm water, not hot.** Run warm tap water through the pipe for a short while. Warm water softens sticky resin so it lets go more easily.
5. **Push, don't poke hard.** Slide a wooden toothpick or a soft pipe cleaner in from the mouthpiece end, or through the carb if that's the easier route. Nudge the blockage toward the bowl and let it fall out.

Then check it against the light again. If you can't see straight through, skip down to the stubborn-buildup section.

## Where does a glass pipe usually clog?

A glass pipe usually clogs in one of three spots: the small hole at the bottom of the bowl, the narrow neck or stem, or the mouthpiece.

| Spot | What ends up there | How to spot it |
|---|---|---|
| Bowl hole | Ash, plus bits of ground flower pulled down | Look down into the empty bowl |
| Narrow neck or stem | Sticky resin that cools and hardens on the glass | Hold it to a light; the tunnel looks pinched |
| Mouthpiece | Resin and moisture collecting at the narrow end | Look in from the tip |

Knowing the spot saves you work. A bowl hole packed with ash often clears with a tap and a gentle nudge. A sticky stem usually wants warm water first. A mouthpiece clog is the easiest to reach.

A [one-hitter](/resources/what-is-a-one-hitter) is a narrow straight tube, so there's really only one channel to check. A [spoon pipe](/resources/what-is-a-spoon-pipe) has the bowl, the stem and often a carb, which gives you more than one way in.

## Why does a glass pipe keep clogging, and what tools are safe to use?

A glass pipe keeps clogging because ash, fine bits of flower and sticky resin keep collecting in the same narrow spots, and the safe tools to use are a wooden toothpick, a soft pipe cleaner and warm tap water.

Two habits cause more repeat clogs than anything else:

- **Grinding too fine.** Powder slips straight through the bowl hole and piles up in the neck. A medium, even grind stays put in the bowl.
- **Leaving ash in the bowl.** Ash that's still loose taps out in seconds. Ash that sits, cools and gets damp turns into a plug.

If you've got a clogged weed pipe that blocks up again a day after you clear it, look at those two first.

Here's the EarthRoot short list of tools:

| Safe to use | Leave in the drawer |
|---|---|
| Wooden toothpick | Metal paperclip |
| Soft pipe cleaner | Knife tip or pin |
| Warm tap water | Boiling water |
| Your palm, for gentle tapping | Anything sharp that can lever against the glass |

Why the fuss about metal? A paperclip is stiff and pointed. Push it at an angle and it can chip or scratch the inside of the glass, and a scratch is a weak spot. Wood and soft pipe cleaners give a little instead.

Why not boiling water? Glass doesn't enjoy sudden temperature changes. Pouring boiling water onto a cool pipe, or plunging a hot pipe into cold water, puts stress on the glass that can crack it. If you want the material side of that story, our piece on [what is borosilicate glass](/resources/what-is-borosilicate-glass) explains how pipe glass handles heat.

## How do you clear a blocked pipe when the buildup is stubborn?

How to clear a blocked pipe with stubborn buildup: soak it in warm water with a little dish soap so the hardened resin softens, then go back to the toothpick or pipe cleaner.

1. **Cool the pipe.**
2. **Fill a container with warm water** and a drop of dish soap.
3. **Set the pipe in it** so the water reaches the clogged spots.
4. **Let it soak** until the resin softens. Check it now and then rather than forcing it.
5. **Clear it gently** with the toothpick or pipe cleaner, working from the mouthpiece or carb toward the bowl.
6. **Rinse well** with warm water until the soap is gone, then let it dry fully.

If your glass pipe won't pull even after a soak and a gentle clear, look again with a light. The blockage may have moved rather than left, and a second pass from the other end finishes the job.

A full deep clean, the kind that takes a glass pipe back to clear, is a separate routine. And if you use a pipe screen in the bowl, that's a separate topic too.

## Two habits that keep the airway open

A clog that never forms beats any clog you have to clear. Two small habits keep most glass pipes pulling freely:

- **Don't over-grind.** Stop at a medium, even texture. Your bowl will thank you.
- **Tap out ash while it's still loose.** Right after the bowl is done and the pipe has cooled enough to handle, tip it out.

## Clog cleared? Come talk glass on Dundas West

So that's how to unclog a glass pipe: cool it, tap it, warm water, gentle push with wood or a soft pipe cleaner, and a soak if the resin digs in. Questions about your piece? Come by EARTHROOT CANNABIS at 5120 Dundas St W, Etobicoke, about 670 m from Islington Station and 800 m from Kipling Station. Calm questions, plain answers. Adults 19+ only.

Bring government-issued photo ID.

Last checked: 2026-12-22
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
