// Scenario state and helpers
import { rocrailState } from "../../../rocrail/state.svelte.js";

export const RACERS = ["Train1", "Train2"];

export const bet = $state({
  bets: [], // { name, train }
  running: false,
  left: {}, // which trains have left their home station
  winner: null,
  startedAt: null,
  endedAt: null,
});

function blockOf(id) {
  return rocrailState.locos[id]?.blockid ?? "";
}

function homeOf(id) {
  return rocrailState.locos[id]?.home ?? "";
}

/** True when every racer has a home station set in Rocrail */
export function racersHaveHomes() {
  return RACERS.every((id) => homeOf(id));
}

/** Add a player's bet to the list */
export function addBet(name, train) {
  bet.bets.push({ name, train });
}

/** Take a bet back out of the list */
export function removeBet(index) {
  bet.bets.splice(index, 1);
}

/** Clear the bets and the result */
export function newRound() {
  bet.bets = [];
  bet.winner = null;
  bet.startedAt = null;
  bet.endedAt = null;
}

/** Start the race with the bets in the list */
export function startRace() {
  bet.running = true;
  bet.left = {};
  bet.winner = null;
  bet.startedAt = Date.now();
  bet.endedAt = null;
}

/** Cancel a running race (e.g. after RESET ALL) */
export function stopRace() {
  bet.running = false;
  bet.left = {};
  bet.winner = null;
  bet.startedAt = null;
  bet.endedAt = null;
}

/** Look at where the trains are. The first one back home is the winner */
export function checkRace() {
  if (!bet.running) return;

  for (const id of RACERS) {
    const block = blockOf(id);
    const home = homeOf(id);
    if (block && block !== home) {
      bet.left[id] = true;
    } else if (block === home && bet.left[id]) {
      bet.winner = id;
      bet.running = false;
      bet.endedAt = Date.now();
      return;
    }
  }
}
