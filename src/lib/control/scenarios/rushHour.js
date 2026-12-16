// Scenario: rush hour
import { startAuto, runSchedule, trainsBusy } from "./helpers.js";

const TRAINS = ["Train1", "Train2", "Train3"];

export default {
  name: "Rush hour",
  description: "All 3 trains run one lap from their stations",
  schedules: Object.fromEntries(TRAINS.map((id) => [id, `RUSH-${id}`])),
  isRunning: () => trainsBusy(TRAINS),
  start() {
    startAuto();
    for (const id of TRAINS) {
      runSchedule(id, `RUSH-${id}`);
    }
  },
};
