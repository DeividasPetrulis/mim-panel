// MQTT message shortcuts
export const CMD = {
  powerOn: '<sys cmd="go"/>',
  powerOff: '<sys cmd="stop"/>',
  autoOn: '<auto cmd="on"/>',
  autoOff: '<auto cmd="off"/>',
  autoReset: '<auto cmd="reset"/>',
  requestPlan: '<model cmd="plan"/>',
  speed: (id, v) => `<lc id="${id}" V="${v}"/>`,
  useSchedule: (id, schedule) => `<lc id="${id}" cmd="useschedule" scheduleid="${schedule}"/>`,
  go: (id) => `<lc id="${id}" cmd="go"/>`,
  stop: (id) => `<lc id="${id}" cmd="stop"/>`,
  gotoBlock: (id, block) => `<lc id="${id}" cmd="gotoblock" blockid="${block}"/>`,
  setBlock: (id, block) => `<lc id="${id}" cmd="block" blockid="${block}"/>`,
};