import { quoteRange, sizeText } from "./estimates.js";

const tabs = document.querySelector("[data-trade-switch]");
const buttons = tabs.querySelectorAll("button");
const forms = document.querySelectorAll("form[data-trade]");
const total = document.getElementById("quote-total");
function update(form) {
  const { size, first, second } = form.elements, trade = form.dataset.trade;
  form.querySelector("output").textContent = sizeText(trade, size.value);
  total.textContent = quoteRange(trade, size.value, first.value, second.value);
}
forms.forEach((form) => {
  form.addEventListener("input", () => update(form));
  form.addEventListener("submit", (e) => e.preventDefault());
});
buttons.forEach((button) => button.addEventListener("click", () => {
  buttons.forEach((b) => { b.setAttribute("aria-pressed", String(b === button)); b.classList.toggle("is-active", b === button); });
  forms.forEach((form) => { form.hidden = form.dataset.trade !== button.dataset.trade; if (!form.hidden) update(form); });
}));
tabs.hidden = false;
update(forms[0]);
