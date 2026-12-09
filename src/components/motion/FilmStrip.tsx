"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef, useState, type FocusEvent, type ReactNode } from "react";

import { getActiveIndex, getTileScrollTop } from "./filmStripMath";
import { ScrollProgressProvider } from "./ScrollProgressContext";
import styles from "./FilmStrip.module.css";

export type FilmStripItem = {
  id: string;
  tile: ReactNode;
};

type FilmStripProps = {
  // The text column in the middle (e.g. a WordHighlight paragraph).
  children: ReactNode;
  // The thin sideways label on the far left, e.g. "Projects · 2024 — 2026".
  sideLabel: string;
  // Accessible name of the list of tiles.
  listLabel: string;
  items: FilmStripItem[];
};

// The text finishes lighting up at 70% of the section, so it can be read before the section leaves.
const TEXT_END = 0.7;

function formatCount(value: number): string {
  return String(value).padStart(2, "0");
}

// One copy of the tiles. Copies after the first are only there so the column never runs out:
// `inert` takes them out of keyboard focus and hides them from screen readers.
function TileList({
  items,
  label,
  isCopy,
  onFocus,
}: {
  items: FilmStripItem[];
  label?: string;
  isCopy?: boolean;
  onFocus?: (event: FocusEvent<HTMLUListElement>) => void;
}) {
  return (
    <ul
      className={styles.list}
      aria-label={label}
      inert={isCopy}
      data-copy={isCopy || undefined}
      onFocus={onFocus}
    >
      {items.map((item) => (
        <li key={item.id}>{item.tile}</li>
      ))}
    </ul>
  );
}

// A pinned section: while the visitor scrolls through it, the text stays on screen and lights up,
// and two columns of tiles flow past in opposite directions (left up, right down).
// The sideways label counts which item the scroll has reached (01 / 04).
// On phones and with reduced motion nothing is pinned or moved (FilmStrip.module.css).
export function FilmStrip({ children, sideLabel, listLabel, items }: FilmStripProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // 0 when the section's top reaches the top of the screen, 1 when its bottom reaches the bottom.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const textProgress = useTransform(scrollYProgress, [0, TEXT_END], [0, 1]);

  // Each column holds its tiles twice, so moving it by 50% of its height moves it by one full copy.
  const upY = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  const downY = useTransform(scrollYProgress, [0, 1], ["-50%", "0%"]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setActiveIndex(getActiveIndex(progress, items.length));
  });

  // Keyboard users: a tile that gets focus may still be far below the pinned screen.
  // Scroll the page to the point where the column has brought that tile to the middle.
  function showFocusedTile(event: FocusEvent<HTMLUListElement>) {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const tile = event.target.closest("li");
    const column = event.currentTarget.parentElement;
    // Not pinned (phone, reduced motion): the tile is already in the normal page flow.
    if (!section || !pin || !tile || !column || getComputedStyle(pin).position !== "sticky") {
      return;
    }

    const top = getTileScrollTop({
      sectionTop: section.getBoundingClientRect().top + window.scrollY,
      sectionHeight: section.offsetHeight,
      viewportHeight: window.innerHeight,
      columnHeight: column.offsetHeight,
      // offsetTop ignores the column's transform: the tile's place before any movement.
      tileTop: tile.offsetTop,
      tileHeight: tile.offsetHeight,
    });
    window.scrollTo({ top, behavior: "instant" });
  }

  const reversedItems = [...items].reverse();

  return (
    <div ref={sectionRef} className={styles.section}>
      <div ref={pinRef} className={styles.pin} data-pin>
        <div className={styles.side} aria-hidden="true">
          <p>
            {sideLabel} · {formatCount(activeIndex + 1)} / {formatCount(items.length)}
          </p>
        </div>

        <div className={styles.text}>
          <ScrollProgressProvider value={textProgress}>{children}</ScrollProgressProvider>
        </div>

        <div className={styles.strip}>
          <motion.div data-motion className={styles.column} style={{ y: upY }}>
            <TileList items={items} label={listLabel} onFocus={showFocusedTile} />
            <TileList items={items} isCopy />
          </motion.div>
          <motion.div
            data-motion
            className={`${styles.column} ${styles.secondColumn}`}
            style={{ y: downY }}
          >
            <TileList items={reversedItems} isCopy />
            <TileList items={reversedItems} isCopy />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
