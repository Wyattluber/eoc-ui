// Cards side by side. `CardRows` for pages where things are set: two cards
// in a row share one height and keep their place. `Masonry` for pages that
// only show things: cards of unequal height in columns that end on one
// line. `Wide` spans the row in both. Taken from the GuildOtter dashboard
// on 13.12.2026.

import { Children, isValidElement, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Cards of unequal height in columns, without the holes a grid leaves.
 *
 * A grid aligns rows: a short card next to a tall one leaves its column
 * empty until the tall one ends, and the next row starts below both. Here
 * the cards are dealt into the columns so that the columns end as close
 * together as possible, and each column simply stacks. What difference is
 * left goes to the last card of each shorter column, which grows down to
 * the longest one: the columns end on one line, never ragged.
 *
 * A card wrapped in `<Wide>` spans every column, below everything before
 * it; the cards after it are dealt again from there. That is the place for
 * a card that reads better wide (a table, a list with numbers) and for the
 * last card of a page.
 *
 * The deal is decided once the cards have a size, and again only when the
 * set of cards or the column count changes, or when something resizes while
 * nobody is working inside (a preview that finished loading, the window).
 * A card that grows under the cursor (a toggle reveals rows) pushes its
 * column down and never hops to the other one. The cards keep their place
 * in the DOM: they are positioned, not re-parented, so their state survives.
 *
 * `className` carries the grid's own classes (gap, breakpoint); the number
 * of columns and the gap are read from the computed grid, so Tailwind's
 * breakpoints stay the one source. Before the first measurement, at one
 * column, and on the server, it is exactly that grid.
 */
export function Masonry({ children, className = 'gap-6 xl:grid-cols-2' }: { children: ReactNode; className?: string }) {
  const items = Children.toArray(children).filter(Boolean);
  const wide = items.map((child) => isValidElement(child) && child.type === Wide);
  const wideKey = wide.map((w) => (w ? 1 : 0)).join('');
  const ref = useRef<HTMLDivElement>(null);
  const slots = useRef<(HTMLDivElement | null)[]>([]);
  // Column per card, kept between measurements; the key says what it was dealt for
  const deal = useRef<{ key: string; cols: number[] } | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const style = getComputedStyle(el);
      const columnCount = style.gridTemplateColumns.split(' ').filter(Boolean).length;
      const gap = parseFloat(style.columnGap) || 0;
      const nodes = slots.current.slice(0, items.length);
      if (columnCount < 2 || nodes.some((n) => !n)) {
        deal.current = null;
        setLayout(null);
        return;
      }
      // A card's own height, without what it was stretched by last time
      const stretched = nodes.map((n) => n!.style.minHeight);
      for (const n of nodes) n!.style.minHeight = '';
      const heights = nodes.map((n) => n!.offsetHeight);
      nodes.forEach((n, i) => { n!.style.minHeight = stretched[i]; });

      const width = (el.clientWidth - gap * (columnCount - 1)) / columnCount;
      const key = `${columnCount}:${wideKey}`;
      const busy = el.contains(document.activeElement);
      if (!deal.current || deal.current.key !== key || !busy) {
        deal.current = { key, cols: dealRuns(heights, wide, columnCount) };
      }
      const next = place(heights, wide, deal.current.cols, columnCount, gap);
      setLayout((prev) => {
        const candidate = { ...next, width, full: el.clientWidth, gap };
        return prev && sameLayout(prev, candidate) ? prev : candidate;
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };

    const ro = new ResizeObserver(schedule);
    ro.observe(el);
    for (const n of slots.current) if (n) ro.observe(n);
    measure();
    return () => { ro.disconnect(); if (frame) cancelAnimationFrame(frame); };
    // The slot nodes are stable per index; a new count or a new wide card re-runs the effect
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length, wideKey]);

  const positioned = layout !== null && layout.cols.length === items.length;
  return (
    <div
      ref={ref}
      className={`grid items-start ${className}`}
      style={positioned ? { position: 'relative', height: layout.height } : undefined}
    >
      {items.map((child, i) => {
        const isWide = wide[i];
        const fill = positioned ? layout.fill[i] : 0;
        return (
          <div
            key={(child as { key?: string | number | null }).key ?? i}
            ref={(n) => { slots.current[i] = n; }}
            // Let scrollable tables and long labels shrink inside the single-column grid.
            className={`min-w-0 ${isWide ? 'col-span-full' : ''} ${positioned ? 'flex flex-col *:grow' : ''}`}
            style={positioned ? {
              position: 'absolute',
              top: layout.tops[i],
              left: isWide ? 0 : layout.cols[i] * (layout.width + layout.gap),
              width: isWide ? layout.full : layout.width,
              minHeight: fill > 0 ? fill : undefined,
            } : undefined}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
}

// Written out, so Tailwind finds each class in the source
const SPAN_TWO: Record<string, string> = {
  '': 'col-span-2', sm: 'sm:col-span-2', md: 'md:col-span-2', lg: 'lg:col-span-2', xl: 'xl:col-span-2', '2xl': '2xl:col-span-2',
};

/**
 * Settings cards in rows: two side by side always share one height and
 * keep their order. A card that grows while someone sets it up (a switch
 * reveals rows) makes its row taller and never moves, which a Masonry
 * deal cannot promise. Pages that only show things (usage, an overview)
 * keep the Masonry.
 *
 * `<Wide>` spans the row, as in the Masonry. A card left alone at the end
 * of a run (an odd count before a wide card or the end) spans the row too,
 * so no row ends in a hole. `className` carries the grid's classes as for
 * the Masonry; its `grid-cols-2` breakpoint is where a lone card widens.
 */
export function CardRows({ children, className = 'gap-6 xl:grid-cols-2' }: { children: ReactNode; className?: string }) {
  const items = Children.toArray(children).filter(Boolean);
  const wide = items.map((child) => isValidElement(child) && child.type === Wide);
  const twoAt = /(?:^|\s)(?:(\w+):)?grid-cols-2(?:\s|$)/.exec(className);
  const spanTwo = twoAt ? SPAN_TWO[twoAt[1] ?? ''] ?? '' : '';
  // The last card of a run with an odd count
  const alone = new Set<number>();
  for (const run of runsOf(wide)) if (run.length % 2 === 1) alone.add(run.at(-1)!);
  return (
    <div className={`grid items-stretch ${className}`}>
      {items.map((child, i) => (
        <div
          key={(child as { key?: string | number | null }).key ?? i}
          className={`${wide[i] ? 'col-span-full' : alone.has(i) ? spanTwo : ''} flex min-w-0 flex-col *:grow`}
        >
          {child}
        </div>
      ))}
    </div>
  );
}

/** Spans every column of the Masonry or the CardRows it is in. */
export function Wide({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

interface Layout {
  tops: number[];
  cols: number[];
  /** The height a card is stretched to, 0 when it keeps its own */
  fill: number[];
  width: number;
  full: number;
  gap: number;
  height: number;
}

/** The runs of cards between wide ones, each as the indexes it holds. */
function runsOf(wide: boolean[]): number[][] {
  const runs: number[][] = [[]];
  wide.forEach((w, i) => {
    if (w) runs.push([]);
    else runs.at(-1)!.push(i);
  });
  return runs.filter((r) => r.length > 0);
}

/** The column of every card, each run dealt on its own; a wide card's is -1. */
function dealRuns(heights: number[], wide: boolean[], columnCount: number): number[] {
  const cols = wide.map(() => -1);
  for (const run of runsOf(wide)) {
    const dealt = dealColumns(run.map((i) => heights[i]), columnCount);
    run.forEach((i, j) => { cols[i] = dealt[j]; });
  }
  return cols;
}

/**
 * Where each card sits: the runs one below the other, a wide card across
 * all columns between them. Within a run the last card of every column
 * reaches down to the run's longest column.
 */
function place(heights: number[], wide: boolean[], cols: number[], columnCount: number, gap: number) {
  const tops = heights.map(() => 0);
  const fill = heights.map(() => 0);
  let y = 0;
  let i = 0;
  while (i < heights.length) {
    if (wide[i]) {
      tops[i] = y;
      y += heights[i] + gap;
      i += 1;
      continue;
    }
    const bottoms = new Array<number>(columnCount).fill(y);
    const last = new Array<number>(columnCount).fill(-1);
    for (; i < heights.length && !wide[i]; i += 1) {
      tops[i] = bottoms[cols[i]];
      bottoms[cols[i]] += heights[i] + gap;
      last[cols[i]] = i;
    }
    const end = Math.max(...bottoms);
    for (const j of last) if (j >= 0 && tops[j] + heights[j] + gap < end) fill[j] = end - gap - tops[j];
    y = end;
  }
  return { tops, cols, fill, height: Math.max(0, y - gap) };
}

/**
 * Which column each card goes to. Up to twelve cards every deal is tried
 * and the one whose tallest column is lowest wins; ties go to the deal that
 * keeps more of the reading order. Beyond that, each card takes the column
 * that is shortest when its turn comes.
 */
function dealColumns(heights: number[], columnCount: number): number[] {
  const n = heights.length;
  if (columnCount === 2 && n <= 12) {
    let best: number[] = [];
    let bestMax = Infinity;
    for (let mask = 0; mask < 1 << n; mask += 1) {
      let a = 0;
      let b = 0;
      for (let i = 0; i < n; i += 1) {
        if (mask & (1 << i)) b += heights[i]; else a += heights[i];
      }
      const max = Math.max(a, b);
      // The first card stays left: a mirror-image deal is the same deal
      if (max < bestMax && !(mask & 1)) {
        bestMax = max;
        best = Array.from({ length: n }, (_, i) => (mask & (1 << i) ? 1 : 0));
      }
    }
    return best;
  }
  const bottoms = new Array<number>(columnCount).fill(0);
  return heights.map((h) => {
    const col = bottoms.indexOf(Math.min(...bottoms));
    bottoms[col] += h;
    return col;
  });
}

function sameLayout(a: Layout, b: Layout) {
  return a.width === b.width && a.full === b.full && a.gap === b.gap && a.height === b.height
    && a.tops.length === b.tops.length
    && a.tops.every((t, i) => t === b.tops[i] && a.cols[i] === b.cols[i] && a.fill[i] === b.fill[i]);
}
