// All scenarios and which one is selected
import rushHour from "./rushHour.js";
import betOnATrain from "./betOnATrain/index.js";

export const SCENARIOS = [rushHour, betOnATrain];

let selected = $state.raw(null);

/** Get the currently selected scenario */
export function getSelected() {
  return selected;
}

/** Toggle a scenario */
export function toggleSelected(scenario) {
  selected = selected === scenario ? null : scenario;
}