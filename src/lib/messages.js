// All MQTT topics and message shortcuts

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

// Rocrail commands
export const CMD = {
  powerOn: '<sys cmd="go"/>',
  powerOff: '<sys cmd="stop"/>',
  autoOn: '<auto cmd="on"/>',
  autoOff: '<auto cmd="off"/>',
  requestPlan: '<model cmd="plan"/>',
  speed: (id, v) => `<lc id="${id}" V="${v}"/>`,
  useSchedule: (id, schedule) => `<lc id="${id}" cmd="useschedule" scheduleid="${schedule}"/>`,
  go: (id) => `<lc id="${id}" cmd="go"/>`,
};