// Rocrail shape calculations

export const CELL = 36; // how many pixels per grid cell

const PLUS_ANGLE = { east: 0, south: -90, west: 180, north: 90 };
const QUARTER_TURN = { W: "S", S: "E", E: "N", N: "W" };
const STEPS = { west: 0, north: 1, east: 2, south: 3 };

/** Turn a layout piece based on its orientation */
function rotate(sides, ori) {
  const steps = STEPS[ori] ?? 0;
  return sides.map((side) => {
    for (let i = 0; i < steps; i++) side = QUARTER_TURN[side];
    return side;
  });
}

/** Returns where the middle of one side of a cell is in pixels */
export function sidePoint(x, y, side) {
  const cx = x * CELL + CELL / 2; // middle of the cell (x axis)
  const cy = y * CELL + CELL / 2; // middle of the cell (y axis)
  if (side === "N") return [cx, y * CELL];
  if (side === "S") return [cx, (y + 1) * CELL];
  if (side === "W") return [x * CELL, cy];
  else return [(x + 1) * CELL, cy];
}

/** Returns SVG path data for a rail line across one cell, from the middle of one side, to the middle of another. */
export function rail(item, from, to) {
  const x = Number(item.x),
    y = Number(item.y);
  const [ax, ay] = sidePoint(x, y, from);
  const [bx, by] = sidePoint(x, y, to);
  const cx = x * CELL + CELL / 2,
    cy = y * CELL + CELL / 2;
  return `M${ax},${ay} Q${cx},${cy} ${bx}, ${by}`;
}

/** Returns SVG data that puts the direction arrow at the front end of the block */
export function arrowTransform(bk, lc) {
  const s = blockSize(bk);
  const half = (s.isVertical ? s.h : s.w) / 2;

  let angle = PLUS_ANGLE[bk.ori ?? "west"];
  if (lc.blockenterside === "true") angle += 180;

  return `translate(${s.tx} ${s.ty}) rotate(${angle}) translate(${half - 8} 0)`;
}

/** Returns the two sides a track piece or sensor connects*/
export function trackSides(tk) {
  return rotate(tk.type === "curve" ? ["S", "W"] : ["W", "E"], tk.ori);
}

/** Returns the 2 track lines that a switch piece holds */
export function switchLines(sw) {
  const turnout = sw.state === "turnout"; // the state is either turnout or straight
  const lines = (a, b) => [
    { sides: rotate(a, sw.ori), active: !turnout },
    { sides: rotate(b, sw.ori), active: turnout },
  ];

  if (sw.type === "right") return lines(["W", "E"], ["W", "S"]);
  if (sw.type === "left") return lines(["W", "E"], ["E", "S"]);
  if (sw.type === "twoway") return lines(["E", "N"], ["E", "S"]);

  // There are other types too (single line as fallback for now)
  return [{ sides: rotate(["W", "E"], sw.ori), active: true }];
}

/** Returns the size of blocks in pixels, as well as the text position relative to it */
export function blockSize(bk) {
  const isVertical = bk.ori === "north" || bk.ori === "south";
  const len = bk.smallsymbol === "true" ? 2 : 4;
  const left = Number(bk.x) * CELL;
  const top = Number(bk.y) * CELL;

  const x = left + (isVertical ? 6 : 1);
  const y = top + (isVertical ? 1 : 6);
  const w = isVertical ? CELL - 12 : len * CELL - 2;
  const h = isVertical ? len * CELL - 2 : CELL - 12;

  return {
    x,
    y,
    w,
    h,
    tx: x + w / 2,
    ty: y + h / 2,
    isVertical,
  };
}