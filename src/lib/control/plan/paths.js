// Train paths/route calculations
import { rocrailState } from "../../rocrail/state.svelte.js";
import { rail, trackSides, switchLines } from "./geometry.js";

/** The route from block a to block b */
function routeBetween(a, b) {
  return Object.values(rocrailState.routes).find(
    (st) => st.bka === a && st.bkb === b,
  );
}

/** True when a piece belongs to this route or to the same route driven the other way */
function onRoute(item, st) {
  const ids = item.routeids?.split(",") ?? [];
  const reverse = routeBetween(st.bkb, st.bka);
  return ids.includes(st.id) || (reverse !== undefined && ids.includes(reverse.id));
}

/** SVG path data for every piece of one route */
function railsOfRoute(st) {
  const rails = [];
  const pieces = [
    ...Object.values(rocrailState.tracks),
    ...Object.values(rocrailState.sensors),
  ];
  for (const tk of pieces) {
    if (onRoute(tk, st)) rails.push(rail(tk, ...trackSides(tk)));
  }
  for (const sw of Object.values(rocrailState.switches)) {
    if (!onRoute(sw, st)) continue;
    const state = st.swcmds[sw.id] ?? sw.state;
    const line = switchLines({ ...sw, state }).find((l) => l.active);
    rails.push(rail(sw, ...line.sides));
  }
  return rails;
}

/** Returns the routes a train takes through a list of blocks (for example a schedule) */
export function routesAlong(blocks) {
  const routes = [];
  for (let i = 0; i < blocks.length - 1; i++) {
    const st = routeBetween(blocks[i], blocks[i + 1]);
    if (st) routes.push(st);
  }
  return routes;
}

/** Returns the route a train has reserved right now */
export function currentRoute(lc) {
  if (!lc.blockid) return [];
  const next = Object.values(rocrailState.blocks).find(
    (bk) => bk.reserved === "true" && bk.locid === lc.id && bk.id !== lc.blockid,
  );
  const dest = next?.id ?? lc.destblockid;
  if (!dest) return [];
  return routesAlong([lc.blockid, dest]);
}

/** Returns SVG path data for every piece of a list of routes */
export function railsOf(routes) {
  return routes.flatMap(railsOfRoute);
}
