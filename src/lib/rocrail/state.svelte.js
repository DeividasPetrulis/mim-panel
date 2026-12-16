// Rocrail state: what we currently know about the layout
import { parseXml, attrs } from "./xml.js";
import { TOPIC } from "../topics.js";

export const rocrailState = $state({
  online: false,
  power: null,
  auto: null,
  title: "",
  locos: {},
  tracks: {},
  switches: {},
  sensors: {},
  blocks: {},
  routes: {},
  schedules: {},
});

// Which list each kind of element belongs to
const LISTS = {
  lc: "locos",
  tk: "tracks",
  sw: "switches",
  fb: "sensors",
  bk: "blocks",
};

// Check if Rocrail is running. A new (not retained) message means it's online
function updateOnline(topic, xml, retained) {
  if (xml.includes('cmd="shutdown"')) {
    rocrailState.online = false;
  } else if (!retained && topic !== TOPIC.client) {
    rocrailState.online = true;
  }
}

// Update routes
function updateRoutes(el) {
  rocrailState.routes = {};
  for (const item of el.querySelectorAll("stlist > st")) {
    const st = attrs(item);
    st.swcmds = {}; // { sw3: "turnout", sw4: "straight" }
    for (const cmd of item.querySelectorAll("swcmd")) {
      st.swcmds[cmd.getAttribute("id")] = cmd.getAttribute("cmd");
    }
    rocrailState.routes[st.id] = st;
  }
}

// Update schedules
function updateSchedules(el) {
  rocrailState.schedules = {};
  for (const item of el.querySelectorAll("sclist > sc")) {
    rocrailState.schedules[item.getAttribute("id")] = [
      ...item.querySelectorAll("scentry"),
    ].map((entry) => entry.getAttribute("block"));
  }
}

// Update all of the lists with the contents of a new plan element
function updatePlan(el) {
  rocrailState.title = el.getAttribute("title") ?? "";

  for (const [tag, list] of Object.entries(LISTS)) {
    rocrailState[list] = {};
    for (const item of el.querySelectorAll(`${tag}list > ${tag}`)) {
      const a = attrs(item);
      rocrailState[list][a.id] = a;
    }
  }

  updateRoutes(el);
  updateSchedules(el);
}

// Merge one changed item into its list
function updateItem(el) {
  const a = attrs(el);
  if (!a.id) return;
  const list = LISTS[el.tagName];
  rocrailState[list][a.id] = { ...rocrailState[list][a.id], ...a };
}

// Update Rocrail's overall state (currently only using the power attribute)
function updateState(el) {
  if (el.hasAttribute("power")) {
    rocrailState.power = el.getAttribute("power") === "true";
  }
}

// Auto mode changed
function updateAuto(el) {
  const cmd = el.getAttribute("cmd");
  if (cmd === "on") rocrailState.auto = true;
  else if (cmd === "off") rocrailState.auto = false;
}


/** the MQTT handler calls this for every rocrail message */
export function handleRocrailMessage(topic, xml, retained) {
  updateOnline(topic, xml, retained);

  if (topic !== TOPIC.info) return;

  const el = parseXml(xml);
  if (!el) return;

  if (el.tagName in LISTS) updateItem(el);
  else if (el.tagName === "state") updateState(el);
  else if (el.tagName === "auto") updateAuto(el);
  else if (el.tagName === "plan") updatePlan(el);
}

/** Returns the status of a block */
export function blockStatus(bk) {
  if (bk.state === "closed") return "closed";
  if (bk.entering === "true") return "entering";
  if (bk.reserved === "true") return "reserved";
  if (bk.locid) return "occupied";
  return "free";
}