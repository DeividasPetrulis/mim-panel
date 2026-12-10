// All MQTT Topics
export const TOPIC = {
  rocrailAll: "rocrail/#", // everything Rocrail sends (what we subscribe to)
  client: "rocrail/service/client", // we send commands to Rocrail here
  info: "rocrail/service/info", // Rocrail reports layout changes here
  command: "rocrail/service/command", // Rocrail's commands to the hardware
  field: "rocrail/service/field", // hardware reports (sensors) to Rocrail

  // our topics..
  eitAll: "eit/#",
  train: "eit/train",
};