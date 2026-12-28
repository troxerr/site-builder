import { missedCalls, money } from "./estimates.js";

const input = (id) => document.getElementById(id);
const form = input("missed-call-form");
function update() {
  const calls = +input("calls").value, value = +input("job-value").value, rate = +input("close-rate").value;
  const { month, year } = missedCalls({ calls, value, rate });
  input("calls-out").textContent = calls;
  input("job-value-out").textContent = money(value);
  input("close-rate-out").textContent = rate + "%";
  input("month-total").textContent = money(month);
  input("year-total").textContent = money(year);
}
form.addEventListener("input", update);
form.addEventListener("submit", (e) => e.preventDefault());
update(); // a reloaded page can keep the visitor's earlier slider positions
