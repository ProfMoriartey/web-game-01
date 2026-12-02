/** Shelf packing: places rectangles left to right in rows, tallest first. */
export interface PackItem {
  w: number;
  h: number;
}

export interface Placed {
  x: number;
  y: number;
}

export function shelfPack(
  items: PackItem[],
  width: number,
  padding = 1,
): { places: Placed[]; height: number } {
  const order = items
    .map((_, i) => i)
    .sort((a, b) => (items[b] as PackItem).h - (items[a] as PackItem).h);
  const places: Placed[] = new Array<Placed>(items.length);
  let x = padding;
  let y = padding;
  let rowH = 0;
  for (const i of order) {
    const it = items[i] as PackItem;
    if (it.w + padding * 2 > width)
      throw new Error(`Frame ${it.w}px wide does not fit a ${width}px atlas`);
    if (x + it.w + padding > width) {
      x = padding;
      y += rowH + padding;
      rowH = 0;
    }
    places[i] = { x, y };
    x += it.w + padding;
    rowH = Math.max(rowH, it.h);
  }
  return { places, height: y + rowH + padding };
}
