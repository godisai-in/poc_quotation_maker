// Rules from SPEC.md. Money is counted in paise: ₹1 is 100.

// "12.5" becomes 1250. Returns null when the text is not a price.
function toPaise(text) {
  const match = /^(\d{1,9})(?:\.(\d{1,2}))?$/.exec(String(text).trim());
  return match ? Number(match[1]) * 100 + Number((match[2] || "").padEnd(2, "0")) : null;
}

function showRupees(paise) {
  const amount = (Math.abs(paise) / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${paise < 0 ? "-" : ""}₹${amount}`;
}

// item: { what, quantity, price } with the price in paise
function checkItem(item) {
  if (!item.what) return "Enter what it is.";
  if (!Number.isInteger(item.quantity) || item.quantity < 1) return "Enter a quantity of 1 or more.";
  return item.price > 0 ? "" : "Enter a price above 0, with at most two decimals.";
}

function checkPercent(value) {
  return Number.isFinite(value) && value >= 0 && value <= 100 ? "" : "Enter a number between 0 and 100.";
}

function totals(items, discountPercent, taxPercent) {
  // The percentage has at most two decimals, so 18.25 becomes the whole number 1825.
  const part = (amount, percent) => Math.floor((amount * Math.round(percent * 100) + 5000) / 10000);
  const sum = items.reduce((all, item) => all + item.quantity * item.price, 0);
  const discount = part(sum, discountPercent);
  const tax = part(sum - discount, taxPercent);
  return { sum, discount, tax, total: sum - discount + tax };
}

if (typeof module !== "undefined") module.exports = { toPaise, showRupees, checkItem, checkPercent, totals };
