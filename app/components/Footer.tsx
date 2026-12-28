"use client";

import { useCigaretteState } from "./CigaretteStateProvider";


import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  const { web: showCigarettes } = useCigaretteState();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          {/* Column 1 — Store Description */}
          <div className={styles.col}>
            <div className={styles.brand}>EARTHROOT CANNABIS</div>
            <p className={styles.desc}>
              Adult 19+ walk-in at 5120 Dundas St W in Etobicoke, on Dundas
              Street West between Kipling and Islington. Open 24 Hours. Check
              the current menu in store — we do not post medical claims.
            </p>
            <div className={styles.buttons}>
              <a href="tel:+14375234850" className={styles.btnPrimary}>
                Call Now
              </a>
            </div>
          </div>

          {/* Column 2 — Contact Info */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Contact Info</h3>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Address:</span>
              <span>5120 Dundas St W</span>
              <span>Etobicoke, ON M9A 1C2</span>
              <span>Canada</span>
            </div>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Phone:</span>
              <span>
                <a href="tel:+14375234850" style={{ color: "inherit" }}>
                  +1 437 523 4850
                </a>
              </span>
            </div>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Hours:</span>
              <span className={styles.highlight}>Open 24 Hours</span>
            </div>
          </div>

          {/* Column 3 — Quick Links */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Quick Links</h3>
            <nav className={styles.links}>
              <Link href="/">Home</Link>
              <Link href="/visit">How to Reach Us</Link>
              <Link href="/exotic-weed">Exotic Weed</Link>
              <Link href="/premium-weed">Premium Weed</Link>
              <Link href="/aaa-weed">AAA+ Weed</Link>
              <Link href="/aa-weed">AA Weed</Link>
              <Link href="/budget-weed">Budget Weed</Link>
              <Link href="/items/edibles">Edibles</Link>
              {showCigarettes ? (<Link href="/items/cigarettes">Cigarettes</Link>) : null}
              {showCigarettes ? (<Link href="/native-cigarettes-dundas-kipling">Native cigarettes Dundas &amp; Kipling</Link>) : null}
              <Link href="/items/vapes">Vape Pens</Link>
              <Link href="/resources">Resources</Link>
              <Link href="/guides">Guides</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/hours">Store Hours</Link>
              <Link href="/weed-dispensary-dundas-kipling">Dundas &amp; Kipling dispensary</Link>
              <Link href="/weed-delivery-etobicoke">Weed Delivery</Link>
              <Link href="/info/etobicoke-weed-dispensary">
                Etobicoke Dispensary
              </Link>
              <Link href="/info/cheap-weed-etobicoke">
                Cheap Weed Etobicoke
              </Link>
              {showCigarettes ? (<Link href="/info/native-cigarettes-etobicoke">
                Native Cigarettes Islington
              </Link>) : null}
              <Link href="/info/nicotine-vapes-etobicoke">
                Nicotine Vapes Etobicoke
              </Link>
              <Link href="/info/weed-store-near-dundas-st-w-islington-etobicoke">
                Weed Store Near Islington
              </Link>
              <Link href="/weed-dispensary-etobicoke/">
                EarthRoot Cannabis Weed Dispensary in Etobicoke
              </Link>
              <Link href="/contact">Contact Us</Link>
            </nav>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} EarthRoot Cannabis. Must be 19+ to
            enter.
          </p>
        </div>
      </div>
    </footer>
  );
}
