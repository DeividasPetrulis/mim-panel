// MQTT message shortcuts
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