// ESP32 state: what we currently know about each board
// Mock data right now
export const esp32State = $state({
  boards: [
    { id: "esp-train1", online: true, rssi: -52, lastSeen: 1 },
    { id: "esp-layout", online: false, rssi: -61, lastSeen: 491 },
  ],
});
