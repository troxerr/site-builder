// The arithmetic behind the free tools. The page templates use it for the starting numbers and the browser scripts for every change after that.
export const money = (n) => "$" + Math.round(n).toLocaleString("en-US");

/** Job value the missed calls might have been worth, using only the visitor's own numbers (52 weeks a year). */
export function missedCalls({ calls, value, rate }) {
  const year = calls * 52 * (rate / 100) * value;
  return { month: year / 12, year };
}

// Sample prices for the quote demo. They are made up to show how an estimator works, not real rates for any contractor.
export const TRADES = {
  fence: {
    label: "Wood fence", tab: "Fence",
    size: { label: "Fence length", unit: "ft", min: 50, max: 500, step: 10, value: 150 },
    first: { label: "Fence style", options: [[28, "6 ft treated pine privacy"], [36, "6 ft cedar shadow-box"], [42, "6 ft cedar board-on-board"]] },
    second: { label: "Gates", options: [[0, "No gates"], [250, "1 walk gate"], [650, "1 walk gate and 1 double drive gate"]] },
    spread: 1.18,
    low: (size, rate, gates) => size * rate + gates,
  },
  roof: {
    label: "Roof replacement", tab: "Roof",
    size: { label: "Roof size", unit: "sq ft", min: 1000, max: 5000, step: 100, value: 2200 },
    first: { label: "Material", options: [[4.5, "Architectural shingles"], [5.6, "Impact-resistant shingles"], [8.5, "Standing seam metal"]] },
    second: { label: "Roof pitch", options: [[1, "Standard"], [1.15, "Steep"]] },
    spread: 1.15,
    low: (size, rate, pitch) => size * rate * pitch,
  },
  hvac: {
    label: "HVAC system", tab: "HVAC",
    size: { label: "Heated and cooled area", unit: "sq ft", min: 800, max: 4500, step: 100, value: 2000 },
    first: { label: "System", options: [[6800, "Split AC and gas furnace"], [7900, "Heat pump"], [4200, "AC condenser and coil only"]] },
    second: { label: "Efficiency", options: [[1, "Standard"], [1.22, "High efficiency"]] },
    spread: 1.16,
    low: (size, base, tier) => (base + Math.max(0, (size - 1500) * 1.4)) * tier,
  },
};

export const sizeText = (trade, size) => `${Number(size).toLocaleString("en-US")} ${TRADES[trade].size.unit}`;
export function quoteRange(trade, size, first, second) {
  const t = TRADES[trade], low = Math.round(t.low(Number(size), Number(first), Number(second)));
  return `${money(low)} to ${money(low * t.spread)}`;
}

export const CHECKS = 8;
export function grade(checked) {
  const missing = CHECKS - checked;
  if (missing === 0) return "All eight are in place.";
  const gaps = `${missing} ${missing === 1 ? "item" : "items"} missing.`;
  if (checked <= 3) return `${gaps} Start with the phone and quote items.`;
  if (checked <= 6) return `${gaps} The basics are there.`;
  return `${gaps} Nearly complete.`;
}
