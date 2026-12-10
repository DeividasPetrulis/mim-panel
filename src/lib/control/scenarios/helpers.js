// Small helpers shared by the scenarios
import { publish } from "../../mqtt.svelte.js";
import { TOPIC } from "../../topics.js";
import { CMD } from "../../commands.js";
import { rocrailState } from "../../rocrail/state.svelte.js";

/** True while any of these trains is driving or waiting in auto mode */
export function trainsBusy(ids) {
  return ids.some((id) => {
    const mode = rocrailState.locos[id]?.mode;
    return mode === "auto" || mode === "wait";
  });
}

/** Turn on track power and Rocrail's auto mode */
export function startAuto() {
  publish(TOPIC.client, CMD.powerOn);
  publish(TOPIC.client, CMD.autoOn);
}

/** Give a train a schedule and let it go */
export function runSchedule(id, schedule) {
  publish(TOPIC.client, CMD.useSchedule(id, schedule));
  publish(TOPIC.client, CMD.go(id));
}
