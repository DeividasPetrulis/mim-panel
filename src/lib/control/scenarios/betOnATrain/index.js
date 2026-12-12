// Scenario: bet on a train
import { startAuto, runSchedule } from "../helpers.js";
import { bet, RACERS, racersHaveHomes, startRace, stopRace } from "./bet.svelte.js";
import BetView from "./BetView.svelte";

export default {
  name: "Bet on a train",
  description:
    "Both trains run two laps and swap stations halfway",
  view: BetView,
  canStart: () => bet.bets.length > 0 && racersHaveHomes(),
  isRunning: () => bet.running,
  stop: stopRace,
  start() {
    startRace();
    startAuto();
    for (const id of RACERS) {
      runSchedule(id, `BET-${id}`);
    }
  },
};
