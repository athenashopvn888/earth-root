"use client";

import { useCigaretteState } from "./components/CigaretteStateProvider";

import { cigaretteSafeContent, SHOW_CIGARETTES } from "./lib/siteConfig";

import { HOME_TITLE } from "./lib/homeDelivery";
import CohortDeliveryActions from "./components/CohortDeliveryActions";
import HomeDeliverySection from "./components/HomeDeliverySection";
import HomepageTopNotices from "./components/HomepageTopNotices";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import FleetAnnouncementBanner from "./components/FleetAnnouncementBanner";
import SheetAnnouncementBanner from "./components/fleet/FleetAnnouncementBanner";
import type { ResolvedBanner } from "./lib/fleet/types";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FlowerCard from "./components/FlowerCard";
import Papa from "papaparse";
import { WeedDiscoveryModule } from "./components/WeedDiscoveryModule";
import { HOME_FAQS, STORE } from "./lib/storeIdentity";
import { useLiveFlowers } from "./lib/useLiveMenu";
import { storeTierRange, tierRangeText } from "./lib/tierPriceRanges";

/* ── Bento Mosaic Config ── */
const BENTO_TIERS = [
  {
    name: "EXOTICS",
    slug: "exotic",
    price: "$10-$12/g",
    banner: "/banners/exotics_banner.webp",
    className: styles.bentoExotic,
  },
  {
    name: "PREMIUM",
    slug: "premium",
    price: "$7-$10/g",
    banner: "/banners/premium_banner.webp",
    className: styles.bentoPremium,
  },
  {
    name: "AAA+",
    slug: "aaa",
    price: "$5-$6/g",
    banner: "/banners/aaa_plus_banner.webp",
    className: styles.bentoTile,
  },
  {
    name: "AA",
    slug: "aa",
    price: "$4/g",
    banner: "/banners/aa_banner.webp",
    className: styles.bentoTile,
  },
  {
    name: "BUDGET",
    slug: "budget",
    price: "$3/g",
    banner: "/banners/budget_banner.webp",
    className: styles.bentoTile,
  },
  {
    name: "EDIBLES • PREROLLS • MORE",
    slug: "items/edibles",
    price: "Shop Tiers",
    banner: "/banners/edibles_prerolls_more_banner.webp",
    className: styles.bentoEdibles,
  },
];

const TIER_KEY_BY_SLUG: Record<string, string> = {
  exotic: "EXOTIC",
  "exotic-weed": "EXOTIC",
  premium: "PREMIUM",
  "premium-weed": "PREMIUM",
  aaa: "AAA+",
  "aaa-weed": "AAA+",
  aa: "AA",
  "aa-weed": "AA",
  budget: "BUDGET",
  "budget-weed": "BUDGET",
};

/* ── Explore Categories Config (New Banners) ── */
const EXPLORE_CATEGORIES = cigaretteSafeContent([
  {
    name: "Vape Pens",
    slug: "items/vapes",
    banner: "/banners/01_Vape_Pens.webp",
    icon: "💨",
  },
  {
    name: "Nic Vape",
    slug: "items/vape-disposables",
    banner: "/banners/02_Vape_Disposable.webp",
    icon: "💨",
  },
  {
    name: "Concentrates",
    slug: "items/concentrates",
    banner: "/banners/03_Concentrates.webp",
    icon: "💎",
  },
  {
    name: "Pre-Rolls",
    slug: "items/prerolls",
    banner: "/banners/04_Pre_Rolls.webp",
    icon: "🚬",
  },
  {
    name: "Accessories",
    slug: "items/add-ons",
    banner: "/banners/05_Accessories.webp",
    icon: "➕",
  },
  {
    name: "Cigarettes",
    slug: "items/cigarettes",
    banner: "/banners/native-cigarette-offer-20260822.webp",
    icon: "🏷️",
  },
  {
    name: "Magic Stuff",
    slug: "items/magic",
    banner: "/banners/09_Magic_Stuff.webp",
    icon: "🍄",
  },
]);


interface Review {
  name: string;
  comment: string;
  date: string;
}

interface ReviewStats {
  total: number;
  avg: number;
}

export default function HomePageClient({ initialFlowers, contentBanners }: { initialFlowers: Parameters<typeof storeTierRange>[0]; contentBanners?: ResolvedBanner[] }) {
  const { web: showCigarettes } = useCigaretteState();
    const __liveFlowers = useLiveFlowers();
  const [featuredStrains, setFeaturedStrains] = useState<any[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewsStats, setReviewsStats] = useState<ReviewStats | null>(null);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  /* ── 1. Fetch Client-Side Review Comments ── */
  useEffect(() => {
    const STORE_KEY = "ERC01";
    const url =
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSu6iy9W3YKRzBYo_r96rXcbJsAOzlkzn5Rw9QMFnE0NbYSBgPxKX8kPRZNC9QcffZYj57155esmnqH/pub?gid=1555782756&single=true&output=csv";

    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`Review feed returned ${r.status}`);
        return r.text();
      })
      .then((raw) => {
        const rows = Papa.parse<Record<string, string>>(raw, {
          header: true,
          skipEmptyLines: true,
        }).data;

        const reviewsPool: Review[] = [];
        let totalVal: number | null = null;
        let avgVal: number | null = null;
        let hasStats = false;

        rows.forEach((row) => {
          if (row.StoreKey !== STORE_KEY) return;

          const rn = row.ReviewerName || "";
          if (rn === "__STATS__") {
            const parsedTotal = parseInt(row.Comment || "", 10);
            const parsedAvg = parseFloat(row.CreateTime || "");
            if (Number.isFinite(parsedTotal) && Number.isFinite(parsedAvg)) {
              totalVal = parsedTotal;
              avgVal = parsedAvg;
              hasStats = true;
            }
            return;
          }

          const comment = row.Comment || "";
          if (!comment || comment.length < 10) return;
          if (!SHOW_CIGARETTES && /grabba/i.test(comment)) return;
          const name = rn || "Customer";
          const dateStr = row.CreateTime || "";
          reviewsPool.push({ name, comment, date: dateStr });
        });

        setReviews(reviewsPool.slice(0, 6));
        if (hasStats && totalVal !== null && avgVal !== null) {
          setReviewsStats({ total: totalVal, avg: avgVal });
        }
        setReviewsLoading(false);
      })
      .catch((err) => {
        console.warn("Reviews fetch failed:", err);
        setReviewsLoading(false);
      });
  }, []);

  /* ── 2. Build Featured Strains ── */
  useEffect(() => {
    const pool = [...__liveFlowers].filter((f) => f.image);
    // Shuffle pool securely
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    const picked: typeof pool = [];
    const tierCounts: Record<string, number> = {};

    for (const f of pool) {
      if (picked.length >= 8) break;
      const tc = tierCounts[f.tier] || 0;
      if (tc >= 2) continue; // max 2 per tier
      if (picked.some((p) => p.name === f.name)) continue; // avoid exact duplicates
      picked.push(f);
      tierCounts[f.tier] = tc + 1;
    }

    setFeaturedStrains(picked);
  }, [__liveFlowers]);

  return (
    <main className={styles.main}>
      <Navbar />
      {contentBanners ? <SheetAnnouncementBanner title={HOME_TITLE} banners={contentBanners} /> : <FleetAnnouncementBanner title={HOME_TITLE} />}
      <HomepageTopNotices />
      {/* ── NAVBAR ── */}


      {/* ── WELCOME BANNER ── */}
      <section className={styles.welcomeBannerSection}>
        <div className={styles.welcomeBannerContainer}>
          <img
            src="/banners/welcome_banner.webp"
            alt="Earthroot Cannabis Dispensary Weed Delivery"
            className={styles.welcomeBannerImg}
          />
        </div>
      </section>

      {/* ── BENTO MOSAIC HERO ── */}


      <section className={styles.hiringCallout} aria-label="Hiring at EarthRoot Cannabis">
        <div className={styles.hiringCalloutInner}>
          <div>
            <span className={styles.hiringEyebrow}>Budtenders / Managers Wanted</span>
            <h2>Join EarthRoot</h2>
            <p>EarthRoot is taking online applications for budtender and manager roles. We are looking for motivated, reliable people with calm customer energy. Online applications only. Please do not call the store about hiring.</p>
          </div>
          <Link href="/careers/budtender" className={styles.hiringButton}>Apply Online</Link>
        </div>
      </section>

<section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroOverlay} />
        <div className={styles.heroStars} />

        <div className={styles.heroContent}>
          {/* Brand branding */}
          <div className={styles.brandBlock}>
            <img
              src="/storeFavicon.webp"
              alt="EarthRoot Cannabis Icon"
              style={{
                height: "60px",
                width: "60px",
                objectFit: "contain",
                borderRadius: "8px",
                marginBottom: "8px",
              }}
            />
            <p className={styles.brandTitle}>{HOME_TITLE}</p>
            <CohortDeliveryActions variant="hero" />
            <p className={styles.brandSub}>
              24 Hour Etobicoke Walk-In · Islington · Six Points
            </p>
            <div className={styles.brandBadge}>
              Open 24 Hours · Adults 19+ · {STORE.streetAddress}
            </div>
          </div>

          {/* Bento Grid */}
          <p className="price-rule-notice"><strong>IN-STORE PRICES ONLY.</strong> These prices do not apply to delivery orders. Delivery has its own prices. Why? <Link href="/faq#delivery-price-rule">See the FAQ</Link></p>
          <div className={styles.bentoGrid}>
            {BENTO_TIERS.map((tier) => (
              <Link
                key={tier.slug}
                href={`/${tier.slug}`}
                className={`${styles.bentoTile} ${tier.className}`}
              >
                <div
                  className={styles.bentoTileBg}
                  style={{ backgroundImage: `url('${tier.banner}')` }}
                />
                <div className={styles.bentoTileOverlay} />
                <div className={styles.bentoTileContent}>
                  <span className={styles.bentoLabel}>{tier.name}</span>
                  {TIER_KEY_BY_SLUG[tier.slug] ? (() => { const line = tierRangeText(storeTierRange(initialFlowers, TIER_KEY_BY_SLUG[tier.slug])); return line ? <span className={styles.bentoPrice}><small className="price-scope-label">In-store price</small>{line}</span> : null; })() : <span className={styles.bentoPrice}>{tier.price}</span>}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomeDeliverySection />

      {/* ── EXPLORE CATEGORIES ── */}
      <section className={styles.categoriesSection} id="menu">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Explore Categories</h2>
            <p className={styles.sectionSubtitle}>
              Choose a lane for this Dundas West stop — flower, vapes, pre-rolls,
              or the rest of the Etobicoke menu — then read the live listing.
            </p>
          </div>

          <div className={styles.categoriesGrid}>
            {EXPLORE_CATEGORIES.filter((category) => showCigarettes || category.slug !== "items/cigarettes").map((cat) => (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                className={styles.categoryCard}
              >
                <div
                  className={styles.categoryCardBg}
                  style={{ backgroundImage: `url('${cat.banner}')` }}
                />
                <div className={styles.categoryCardOverlay} />
                <div className={styles.categoryCardContent}>
                  <h3 className={styles.categoryCardName}>
                    {cat.icon} {cat.name}{" "}
                    <span className={styles.categoryCardArrow}>→</span>
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WeedDiscoveryModule />

      <section className={styles.categoriesSection} aria-labelledby="local-guides-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle} id="local-guides-heading">EarthRoot local guides</h2>
            <p className={styles.sectionSubtitle}>Plan a Dundas and Kipling visit, compare delivery information, or open the current adult product categories.</p>
          </div>
          <div className={styles.categoriesGrid}>
            {[
              ["Weed dispensary at Dundas & Kipling in Etobicoke","/weed-dispensary-dundas-kipling"],
              ["Open 24 hours, 7 days","/24-hour-dundas-kipling-dispensary"],
              ["Dispensary near Islington","/dispensary-islington"],
              ["Delivery","/weed-delivery-etobicoke"],
              ...(showCigarettes ? [["Native cigarettes: cartons and packs","/native-cigarettes-dundas-kipling"] as [string, string]] : []),
              ["Nicotine vapes, pods and pouches","/nicotine-vape-dundas-kipling"],
              ["Current Etobicoke vape listings","/vape-shop-etobicoke"],
              ["How to get here: transit and parking","/visit"],
            ].map(([label,href])=><Link key={href} href={href} className={styles.categoryCard}><div className={styles.categoryCardContent}><h3 className={styles.categoryCardName}>{label} <span className={styles.categoryCardArrow}>→</span></h3></div></Link>)}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className={styles.featuredSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Featured Strains</h2>
            <p className={styles.sectionSubtitle}>
              A rotating sample from the 5120 Dundas St W flower wall. Open the
              item page; do not treat this row as a stock or price guarantee.
            </p>
          </div>

          <div className={styles.featuredScroll}>
            {featuredStrains.map((strain, i) => (
              <div key={`${strain.sku}-${i}`} className={styles.scrollItem}>
                <FlowerCard flower={strain} tierKey={strain.tier} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEO PANEL WRITE-UP ── */}
      <section className={styles.seoSection}>
        <div className={styles.container}>
          <div className={styles.seoPanel}>
            <h2 className={styles.seoPanelTitle}>
              Walk in on Dundas Street West at Kipling
            </h2>
            <p className={styles.seoPanelText}>
              EarthRoot Cannabis sits at {STORE.addressLine}, on the Etobicoke
              Dundas Street West frontage between Kipling Avenue and Islington
              Avenue. The Kingsway, Cloverdale, Humbertown, and Six Points are
              the local handles — not a downtown Toronto hunt. Adults 19+ with
              photo ID can walk in any hour we list as open.
            </p>
            <p className={styles.seoPanelText}>
              Use this homepage as the visit hub: address, phone{" "}
              {STORE.phoneDisplay}, 24-hour hours, and the map pin below. For
              TTC from Kipling Station or Islington Station, curb parking notes,
              and the last-block approach, open the{" "}
              <Link href="/visit">how to reach EarthRoot Cannabis</Link> page.
            </p>
            <p className={styles.seoPanelText}>
              Menu categories live on this site so you can plan the stop. Posted
              names and prices change; ask at the counter before you travel for
              one item. No medical claims — adult recreational retail only.
            </p>
          </div>
        </div>
      </section>

      {/* ── CLIENT-SIDE CUSTOMER FEEDBACK SHOWCASE ── */}
      <section className={styles.reviewsSection}>
        <div className={styles.container}>
          <div className={styles.reviewsHeader}>
            <h2 className={styles.sectionTitle}>Customer Feedback</h2>
            {reviewsStats && (
              <div className={styles.reviewsStarsSummary}>
                <span className={styles.reviewsStars}>★★★★★</span>
                <span className={styles.reviewsAvg}>
                  {reviewsStats.avg.toFixed(1)}
                </span>
                <span className={styles.reviewsCount}>
                  ({reviewsStats.total} reviews)
                </span>
              </div>
            )}
          </div>

          <div className={styles.reviewsGrid}>
            {reviewsLoading ? (
              <div className={styles.reviewsLoading}>
                Loading customer feedback...
              </div>
            ) : reviews.length === 0 ? (
              <div className={styles.reviewsLoading}>
                Customer feedback is unavailable right now.
              </div>
            ) : (
              reviews.map((rv, idx) => (
                <div key={idx} className={styles.rvCard}>
                  <div className={styles.rvTop}>
                    <div className={styles.rvAvatar}>
                      {rv.name.charAt(0).toUpperCase()}
                    </div>
                    <div className={styles.rvMeta}>
                      <span className={styles.rvName}>{rv.name}</span>
                      {rv.date && (
                        <span className={styles.rvDate}>
                          {new Date(rv.date).toLocaleDateString("en-CA", {
                            year: "numeric",
                            month: "short",
                          })}
                        </span>
                      )}
                    </div>
                    <span className={styles.rvStars}>★★★★★</span>
                  </div>
                  <p className={styles.rvText}>
                    {rv.comment.length > 180
                      ? `${rv.comment.substring(0, 177)}...`
                      : rv.comment}
                  </p>
                </div>
              ))
            )}
          </div>

          <div className={styles.reviewCtaRow}></div>
        </div>
      </section>

      {/* ── FAQS SECTION ── */}
      <section className={styles.faqSection}>
        <div className={styles.faqContainer}>
          <h2
            className={styles.sectionTitle}
            style={{ textAlign: "center", marginBottom: "32px" }}
          >
            Frequently Asked Questions
          </h2>
          {HOME_FAQS.map((faq) => (
            <details key={faq.q} className={styles.faqItem}>
              <summary className={styles.faqQuestion}>{faq.q}</summary>
              <p className={styles.faqAnswer}>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── STORE LOCATION GRID ── */}
      <section className={styles.storeSection} id="contact">
        <div className={styles.container}>
          <div className={styles.storeGrid}>
            <div className={styles.storeCard}>
              <span className={styles.storeIcon}>📍</span>
              <h3 className={styles.storeCardTitle}>Location</h3>
              <p className={styles.storeCardText}>
                {STORE.streetAddress}
                <br />
                {STORE.city}, {STORE.region} {STORE.postalCode}
                <br />
                <a href={`tel:${STORE.phoneE164}`} className={styles.storeLink}>
                  {STORE.phoneDisplay}
                </a>
              </p>
            </div>
            <div className={styles.storeCard}>
              <span className={styles.storeIcon}>🕒</span>
              <h3 className={styles.storeCardTitle}>Hours</h3>
              <p className={styles.storeCardText}>
                Open 7 Days a Week
                <br />
                <span className={styles.storeHighlight}>{STORE.hoursLabel}</span>
              </p>
            </div>
            <div className={styles.storeCard}>
              <span className={styles.storeIcon}>🔥</span>
              <h3 className={styles.storeCardTitle}>Walk In</h3>
              <p className={styles.storeCardText}>
                Adults 19+ · no appointment
                <br />
                <span className={styles.storeHighlight}>
                  {STORE.intersection}, Etobicoke
                </span>
              </p>
            </div>
          </div>

          <p className={styles.visitHubCta}>
            Need TTC, driving, or parking notes for this corridor?{" "}
            <Link href="/visit">How to reach 5120 Dundas St W</Link>
          </p>

          <div className={styles.mapWrap}>
            <iframe
              title="Map of EarthRoot Cannabis at 5120 Dundas St W, Etobicoke"
              src={STORE.mapEmbedUrl}
              className={styles.mapIframe}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <Footer />
    </main>
  );
}
