// Reads and writes everything in this browser. Nothing is sent anywhere.
const STORE_KEY = "poc_quotation_maker";

function loadData() {
  const saved = localStorage.getItem(STORE_KEY);
  return saved ? JSON.parse(saved) : { customer: "", discount: 0, tax: 18, items: [] };
}

function saveData(data) {
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
}
