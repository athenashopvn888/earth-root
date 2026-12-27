"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import styles from "./SixRedLeafTopBanner.module.css";
import { useSixRedLeafBannerConfig } from "./useSixRedLeafBannerConfig";

const DESKTOP_SRC = "/images/sixredleaf-delivery-desktop.webp";
const MOBILE_SRC = "/images/sixredleaf-delivery-mobile.webp";

function isTvBoardPath(pathname: string | null): boolean {
  if (!pathname) return false;
  return (
    pathname === "/tv" ||
    pathname === "/tv2" ||
    pathname.startsWith("/tv/") ||
    pathname.startsWith("/tv2/")
  );
}

export default function SixRedLeafTopBanner() {
  const pathname = usePathname();
  const wrapRef = useRef<HTMLDivElement>(null);
  const srl = useSixRedLeafBannerConfig();
  const hidden = isTvBoardPath(pathname) || !srl.visible;

  useLayoutEffect(() => {
    if (hidden) return;
    const wrap = wrapRef.current;
    if (!wrap) return;

    const restored: Array<{ el: HTMLElement; paddingTop: string; marginTop: string }> = [];
    let node = wrap.nextElementSibling as HTMLElement | null;
    while (node) {
      if (node.tagName === "SCRIPT" || node.tagName === "STYLE") {
        node = node.nextElementSibling as HTMLElement | null;
        continue;
      }
      const cs = window.getComputedStyle(node);
      const paddingTop = Number.parseFloat(cs.paddingTop) || 0;
      const marginTop = Number.parseFloat(cs.marginTop) || 0;
      const collapsePadding = paddingTop >= 72;
      const collapseMargin = marginTop >= 72;
      if (!collapsePadding && !collapseMargin) break;
      restored.push({ el: node, paddingTop: node.style.paddingTop, marginTop: node.style.marginTop });
      if (collapsePadding) node.style.paddingTop = "16px";
      if (collapseMargin) node.style.marginTop = "8px";
      node = node.nextElementSibling as HTMLElement | null;
    }

    return () => {
      for (const item of restored) {
        item.el.style.paddingTop = item.paddingTop;
        item.el.style.marginTop = item.marginTop;
      }
    };
  }, [hidden, pathname]);

  if (hidden) return null;

  return (
    <div ref={wrapRef} className={styles.wrap} data-sixredleaf-top-banner="">
      <a
        className={styles.banner}
        href={srl.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        aria-label="SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)"
      >
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet={srl.desktopImage ?? DESKTOP_SRC}
            width={1440}
            height={480}
          />
          <img
            className={styles.image}
            src={srl.mobileImage ?? MOBILE_SRC}
            alt="Native cigarette carton delivery Toronto - Six Red Leaf (Sponsored)"
            width={800}
            height={800}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </a>
    </div>
  );
}
