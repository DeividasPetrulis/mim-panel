// Rocrail helpers

const parser = new DOMParser();

/** Turn XML text into its top element, or null */
export function parseXml(xml) {
  const doc = parser.parseFromString(xml, "application/xml");
  return doc.querySelector("parsererror") ? null : doc.documentElement;
}

/** Convert all attributes of an element to an object */
export function attrs(el) {
  const out = {};
  for (const a of el.attributes) out[a.name] = a.value;
  return out;
}

/** Returns the status of a block */
export function blockStatus(bk) {
  if (bk.state === "closed") return "closed";
  if (bk.entering === "true") return "entering";
  if (bk.reserved === "true") return "reserved";
  if (bk.locid) return "occupied";
  return "free";
}
