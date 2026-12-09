// Which item a scroll position belongs to, when `count` items share the scroll equally.
// progress 0 → first item, progress 1 → last item. Values outside 0–1 are kept in range.
export function getActiveIndex(progress: number, count: number): number {
  if (count <= 0) return 0;

  const index = Math.floor(progress * count);

  return Math.min(Math.max(index, 0), count - 1);
}

export type TileLayout = {
  // Where the section starts on the page, and how tall it is.
  sectionTop: number;
  sectionHeight: number;
  viewportHeight: number;
  // The moving column (two copies of the tiles); it moves by half its height in total.
  columnHeight: number;
  // The tile's top inside the pinned screen before any movement, and its height.
  tileTop: number;
  tileHeight: number;
};

// The page scroll position at which a tile sits in the middle of the pinned screen.
// Used when a keyboard user tabs to a tile that the column has not brought on screen yet.
export function getTileScrollTop(layout: TileLayout): number {
  const pinnedScroll = layout.sectionHeight - layout.viewportHeight;
  const columnTravel = layout.columnHeight / 2;

  const tileMiddle = layout.tileTop + layout.tileHeight / 2;
  const distanceToMiddle = tileMiddle - layout.viewportHeight / 2;
  const progress = Math.min(Math.max(distanceToMiddle / columnTravel, 0), 1);

  return layout.sectionTop + progress * pinnedScroll;
}
