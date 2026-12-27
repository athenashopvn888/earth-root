"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import styles from "./SixRedLeafTopBanner.module.css";

const DESKTOP_SRC = "/images/sixredleaf-delivery-desktop.webp";
const MOBILE_SRC = "/images/sixredleaf-delivery-mobile.webp";
const OFFSET_VAR = "--sixredleaf-visible-bottom";

function isTvBoardPath(pathname: string | null): boolean {
  if (!pathname) return false;
  return (
    pathname === "/tv" ||
    pathname === "/tv2" ||
    pathname.startsWith("/tv/") ||
    pathname.startsWith("/tv2/")
  );
}

function setVisibleBottom(px: number) {
  document.documentElement.style.setProperty(OFFSET_VAR, `${Math.max(0, Math.round(px))}px`);
}

export default function SixRedLeafTopBanner() {
  const pathname = usePathname();
  const bannerRef = useRef<HTMLAnchorElement>(null);
  const hidden = isTvBoardPath(pathname);

  useLayoutEffect(() => {
    if (hidden) {
      document.documentElement.style.removeProperty(OFFSET_VAR);
      return;
    }

    const banner = bannerRef.current;
    if (!banner) return;

    let frame = 0;
    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        setVisibleBottom(banner.getBoundingClientRect().bottom);
      });
    };

    update();
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(banner);
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("load", update);
    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("load", update);
      document.documentElement.style.removeProperty(OFFSET_VAR);
    };
  }, [hidden, pathname]);

  if (hidden) return null;

  return (
    <>
      <a
        ref={bannerRef}
        className={styles.banner}
        data-sixredleaf-top-banner=""
        href="https://sixredleaf.com/delivery"
        target="_blank"
        rel="sponsored noopener noreferrer"
        aria-label="SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)"
      >
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet={DESKTOP_SRC}
            width={1440}
            height={480}
          />
          <img
            className={styles.image}
            src={MOBILE_SRC}
            alt="Native cigarette carton delivery Toronto - Six Red Leaf (Sponsored)"
            width={800}
            height={800}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </a>
      <div className={styles.spacer} data-sixredleaf-announcement-spacer="" aria-hidden="true" />
    </>
  );
}
