// Which item a scroll position belongs to, when `count` items share the scroll equally.
// progress 0 → first item, progress 1 → last item. Values outside 0–1 are kept in range.
export function getActiveIndex(progress: number, count: number): number {
  if (count <= 0) return 0;

  const index = Math.floor(progress * count);

  return Math.min(Math.max(index, 0), count - 1);
}
