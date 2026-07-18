const isBus = (title = '') => /bus/i.test(title);
const isCNG = (title = '') => /cng/i.test(title);

// Only splits into a value+unit pair when the whole string is "number + simple word"
// (e.g. "80 HP"). Messier multi-variant strings (e.g. Partner's "10ft LB / 6250 Kg <br/> ...")
// are shown as-is rather than mis-split.
function buildStatItem(label, raw, icon) {
  if (!raw) return null;
  const text = String(raw).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const match = text.match(/^([\d.,]+)\s*([a-zA-Z%]*)$/);
  if (match) {
    return { label, value: match[1], unit: match[2], icon };
  }
  return { label, text, icon };
}

// dost-xl-cng already had a hand-authored `specs` array wired to icons in /public/icons
// that nothing rendered. Reuse it verbatim where present; otherwise derive from `values`,
// which every vehicle has.
export function getVehicleSpecStrip(vehicle = {}) {
  if (Array.isArray(vehicle.specs) && vehicle.specs.length > 0) {
    return vehicle.specs;
  }

  const { values = {} } = vehicle;
  return [
    buildStatItem('POWER', values.power, '/icons/power.svg'),
    buildStatItem('PAYLOAD', values.payload, '/icons/PAYLOAD.svg'),
    buildStatItem('GVW', values.gvw, '/img/gvw.webp'),
    buildStatItem('WHEEL BASE', values.wheelbase, '/img/wheel-base.webp'),
  ].filter(Boolean);
}

export function getVehicleFeaturePills(vehicle = {}) {
  const { title = '', values = {} } = vehicle;
  const bus = isBus(title);
  const cng = isCNG(title);

  const pills = [];
  if (values.payload) pills.push('High Payload');
  if (values.power) pills.push(bus ? 'Powerful Performance' : 'High Torque Engine');
  pills.push(bus ? 'Spacious Cabin' : 'Compact & Agile');
  pills.push(cng ? 'Green Fuel (CNG)' : 'Fuel-Efficient Diesel');

  return pills.slice(0, 4);
}
