// Small helpers for the page. The rules of the app are not here.
const byId = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, "0");
const now = new Date();
const TODAY = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
const newId = () => `i${Date.now()}${Math.floor(Math.random() * 1000)}`;

function button(label, action) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = label;
  b.addEventListener("click", action);
  return b;
}

// textContent, never innerHTML: a name is shown as text and can never run as code.
function row(text, ...extra) {
  const li = document.createElement("li");
  const label = document.createElement("span");
  label.textContent = text;
  const actions = document.createElement("span");
  actions.className = "actions";
  actions.append(...extra);
  li.append(label, actions);
  return li;
}

function fill(listId, rows, empty) {
  byId(listId).replaceChildren(...(rows.length ? rows : [row(empty)]));
}

function fillSelect(id, items) {
  const before = byId(id).value;
  byId(id).replaceChildren(...items.map((item) => new Option(item.label, item.value)));
  if (items.some((item) => item.value === before)) byId(id).value = before;
}

// Runs save(values) when a form is sent. save returns a problem, or "" when everything was fine.
function onSubmit(formId, save) {
  byId(formId).addEventListener("submit", (event) => {
    event.preventDefault();
    const problem = save(new FormData(event.target));
    byId("message").textContent = problem || "Saved.";
    if (problem) return;
    event.target.reset();
    saveData(data);
    draw();
  });
}

function change(action) {
  return () => {
    byId("message").textContent = action() || "";
    saveData(data);
    draw();
  };
}
