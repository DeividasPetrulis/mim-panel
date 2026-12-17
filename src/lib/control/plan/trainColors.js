import { rocrailState } from "../../rocrail/state.svelte.js";

const COLORS = ["#33ddff", "#ff55dd", "#ffffff", "#ff9933"];

// (Train1 = 0)
function trainIndex(id) {
  return Object.keys(rocrailState.locos).sort().indexOf(id);
}

/** Returns the color of the train. Trains always gets the same color */
export function trainColor(id) {
  return COLORS[trainIndex(id) % COLORS.length] ?? "var(--fg)";
}
