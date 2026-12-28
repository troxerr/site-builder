import { CHECKS, grade } from "./estimates.js";

const form = document.getElementById("grader");
function update() {
  const checked = form.querySelectorAll("input:checked").length;
  document.getElementById("grade-score").textContent = `${checked} of ${CHECKS}`;
  document.getElementById("grade-note").textContent = grade(checked);
}
form.addEventListener("change", update);
form.addEventListener("submit", (e) => e.preventDefault());
update();
