import { getCigaretteSnapshot, toPublicCigaretteState, reconcileSurfaceItems } from "../lib/cigaretteFeed";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CigaretteSeasonalNotice from "../components/CigaretteSeasonalNotice";
import SafeImage from "../components/SafeImage";
import { AUTHORITY_PAGES, publicAuthorityPage } from "../lib/authorityPages";
import { STORE, stringifyJsonLd } from "../lib/storeIdentity";
import { getWebMenuData } from "../lib/webMenu";
import { getItemPriceDisplay } from "../lib/itemPricing";
import type { ItemProduct } from "../lib/products";
import landing from "../components/AuthorityLanding.module.css";
import styles from "./page.module.css";

export const metadata:Metadata={title:{absolute:"Native Cigarettes Dundas & Kipling, Etobicoke | EarthRoot Cannabis"},description:AUTHORITY_PAGES.cigarettes.summary,alternates:{canonical:"/native-cigarettes-dundas-kipling"}};

export const dynamic = "force-dynamic";

const PATH = "/native-cigarettes-dundas-kipling";

function isCigaretteCategory(category: string | null | undefined) {
  const value = String(category || "").trim().toUpperCase();
  return value === "CIGARETTE" || value === "CIGARETTES" || value.includes("CIGARETTE");
}

function accessoryNames(items: ItemProduct[]) {
  return items
    .filter((item) => /grabba|backwoods|wrap|rolling[- ]?paper|shaker|cigarillo/i.test(`${item.name} ${item.slug}`))
    .map((item) => item.name);
}

export default async function Page() {
  const snapshot = await getCigaretteSnapshot();
  const showCigarettes = toPublicCigaretteState(snapshot).web;
  if (!showCigarettes) redirect("/items/vapes");
  const page = publicAuthorityPage("cigarettes");
  if (!page) redirect("/items/vapes");

  const { items: menuItems } = await getWebMenuData();
  const cigaretteItems = reconcileSurfaceItems(menuItems, [], showCigarettes).filter((item) =>
    isCigaretteCategory(item.category),
  );
  const carriedAccessories = accessoryNames(cigaretteItems);
  const accessoryAnswer = carriedAccessories.length
    ? `The live cigarette category currently lists ${carriedAccessories.join(", ")}. Confirm packs, cartons, Grabba, and smoke accessories on the live menu before you visit, because listings can change.`
    : "Grabba and smoke accessories appear on this page only when the live cigarette menu lists them. Check the current cigarette category or ask staff at the Dundas and Kipling counter.";

  const faqs = [
    ...page.faqs,
    {
      q: "Where is EarthRoot Cannabis for native cigarette packs and cartons near Dundas and Kipling?",
      a: "EarthRoot Cannabis is at 5120 Dundas St W, Etobicoke, ON, on Dundas Street West at the Dundas and Kipling pocket. Adults 19+ can walk in with valid photo ID.",
    },
    {
      q: "Is the Dundas and Kipling store open 24 hours?",
      a: "Yes. The EarthRoot Cannabis counter at 5120 Dundas St W in Etobicoke is open 24 hours, seven days a week, for walk-in visits.",
    },
    {
      q: "Are cigarette packs and cartons priced from the live store menu?",
      a: "Yes. Pack and carton names and prices on this page come from the store's live cigarette menu. EarthRoot lists packs and cartons only. Check the live cards or /items/cigarettes before you travel, because listings can change.",
    },
    {
      q: "Can I walk in or use delivery for packs and cartons?",
      a: "Yes. Adults 19+ can walk in at 5120 Dundas St W, and EarthRoot Cannabis also offers delivery in Etobicoke. Call +1 437 523 4850 or use the delivery page to confirm the next step for your address.",
    },
    {
      q: "Does EarthRoot carry Grabba or smoke accessories with the cigarette shelf?",
      a: accessoryAnswer,
    },
  ];

  const url = `${STORE.url}${PATH}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.title,
        description: page.summary,
        isPartOf: { "@id": `${STORE.url}/#website` },
        about: { "@id": `${STORE.url}/#cannabis-store` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: STORE.url },
          { "@type": "ListItem", position: 2, name: page.title, item: url },
        ],
      },
    ],
  };

  return (
    <main className={landing.main}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(schema) }} />
      <Navbar />
      <CigaretteSeasonalNotice sticky />
      <section className={landing.hero}>
        <div className={landing.wrap}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>{page.title}</span>
          </nav>
          <span>{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.summary}</p>
          <div className={landing.actions}>
            <Link href={page.menuHref}>{page.menuLabel}</Link>
            <a href={STORE.mapLinkUrl}>Open Google Maps</a>
          </div>
        </div>
      </section>

      <section className={landing.content}>
        <div className={landing.wrap}>
          <article>
            <h2>At the Dundas and Kipling counter</h2>
            <p>{page.body}</p>
          </article>
          <aside>
            <h2>Plan your visit</h2>
            <p>
              <strong>{STORE.name}</strong>
              <br />
              {STORE.addressLine}
              <br />
              <a href={`tel:${STORE.phoneE164}`}>{STORE.phoneDisplay}</a>
              <br />
              Open 24 hours, seven days a week
            </p>
            <p>Adults 19+ with government photo ID.</p>
            <Link href="/visit">Transit, parking and arrival details</Link>
          </aside>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="live-cigarette-grid-heading">
        <div className={styles.wrap}>
          <h2 id="live-cigarette-grid-heading">Live cigarette packs and cartons</h2>
          <p>
            These cards load the current CIGARETTE listings from the same store menu used on{" "}
            <Link href="/items/cigarettes">/items/cigarettes</Link>. Names and prices come from that live feed.
          </p>
          {cigaretteItems.length > 0 ? (
            <div className={styles.grid}>
              {cigaretteItems.map((item) => {
                const itemPrice = getItemPriceDisplay(item.price, item.sku);
                return (
                  <Link key={item.sku} href={`/item/${item.slug}`} className={styles.card}>
                    <div className={styles.cardMedia}>
                      {item.image ? (
                        <SafeImage src={item.image} alt={item.name} loading="lazy" className={styles.cardImg} />
                      ) : (
                        <div className={styles.cardPlaceholder}>{item.name[0]}</div>
                      )}
                    </div>
                    <div className={styles.cardBody}>
                      <h3 className={styles.cardName}>{item.name}</h3>
                      {item.price ? <p className={styles.cardPrice}>{itemPrice.display}</p> : null}
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className={styles.empty}>
              <p>
                The live cigarette menu is empty right now. Open the{" "}
                <Link href="/items/cigarettes">cigarette category</Link> or call{" "}
                <a href={`tel:${STORE.phoneE164}`}>{STORE.phoneDisplay}</a> for the current packs and cartons.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`} aria-labelledby="packs-cartons-heading">
        <div className={styles.wrap}>
          <h2 id="packs-cartons-heading">Packs &amp; Cartons Only</h2>
          <div className={styles.facts}>
            <div className={styles.factCard}>
              <p>
                EarthRoot Cannabis sells cigarette packs and cartons only. Live stock and pricing update from the store
                menu. Adults 19+ need valid photo ID.
              </p>
              <ul>
                <li>Packs and cartons only</li>
                <li>Adults 19+ with valid photo ID</li>
                <li>Live stock and pricing from the store menu</li>
              </ul>
            </div>
            <div className={styles.factCard}>
              <h2>Dundas &amp; Kipling visit and delivery</h2>
              <p>
                <strong>{STORE.name}</strong>
                <br />
                5120 Dundas St W, Etobicoke, ON
                <br />
                Dundas &amp; Kipling / Etobicoke
                <br />
                Open 24 hours
                <br />
                Walk-in and delivery
                <br />
                <a href={`tel:${STORE.phoneE164}`}>{STORE.phoneDisplay}</a>
              </p>
              <p>
                <Link href="/delivery">Delivery details</Link>
                {" · "}
                <Link href="/visit">Walk-in directions</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="local-cigarette-faq-heading">
        <div className={`${styles.wrap} ${styles.faq}`}>
          <h2 id="local-cigarette-faq-heading">Frequently asked questions</h2>
          {faqs.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
