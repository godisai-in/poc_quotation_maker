// Connects the page to the rules. The rules themselves are in the other files.
const data = loadData();

onSubmit("item-form", (form) => {
  const item = { what: form.get("what").trim(), quantity: Number(form.get("quantity")), price: toPaise(form.get("price")) };
  const problem = checkItem(item);
  if (!problem) data.items.push(item);
  return problem;
});

byId("settings-form").addEventListener("submit", (event) => event.preventDefault());
byId("print").addEventListener("click", () => window.print());
for (const name of ["customer", "discount", "tax"]) {
  byId(name).value = data[name];
  byId(name).addEventListener("change", change(() => {
    const text = byId(name).value;
    const problem = name === "customer" ? "" : text === "" ? "Enter a number between 0 and 100." : checkPercent(Number(text));
    if (problem) byId(name).value = data[name];
    else data[name] = name === "customer" ? text.trim() : Number(text);
    return problem;
  }));
}

function totalRow(label, amount) {
  const tr = document.createElement("tr");
  for (const text of [label, showRupees(amount)]) tr.append(Object.assign(document.createElement("td"), { textContent: text }));
  return tr;
}

function draw() {
  byId("head").textContent = `For ${data.customer || "(customer)"}, ${TODAY}`;
  fill("items", data.items.map((item) => row(`${item.quantity} x ${item.what}, ${showRupees(item.price)} each: ${showRupees(item.quantity * item.price)}`,
    button("Delete", change(() => { data.items = data.items.filter((other) => other !== item); })))), "No items yet.");
  const t = totals(data.items, data.discount, data.tax);
  byId("totals").replaceChildren(totalRow("Sum", t.sum), totalRow(`Discount ${data.discount}%`, -t.discount), totalRow(`Tax ${data.tax}%`, t.tax), totalRow("Total", t.total));
}

draw();
