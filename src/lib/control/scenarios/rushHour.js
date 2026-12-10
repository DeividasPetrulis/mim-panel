// Scenario: all trains run one lap at the same time
import { startAuto, runSchedule, trainsBusy } from "./helpers.js";

const TRAINS = ["Train1", "Train2", "Train3"];

export default {
  name: "Rush hour",
  description: "All 3 trains run one lap from their stations",
  isRunning: () => trainsBusy(TRAINS),
  start() {
    startAuto();
    for (const id of TRAINS) {
      runSchedule(id, `RUSH-${id}`);
    }
  },
};
