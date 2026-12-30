import { CHECKS, grade } from "./estimates.js";
import { leadForm } from "./lead-form.js";

const form = document.getElementById("grader");
function update() {
  const checked = form.querySelectorAll("input:checked").length;
  document.getElementById("grade-score").textContent = `${checked} of ${CHECKS}`;
  document.getElementById("grade-note").textContent = grade(checked);
}
form.addEventListener("change", update);
form.addEventListener("submit", (e) => e.preventDefault());
update();

// The website check request. It never includes the ticks above.
leadForm({
  idle: "Check my website",
  success: "Got it, thanks! I'll email your website check " + __REPLY__ + ".",
  subject: (f) => "Website check request: " + f.website.value.trim(),
  redirect: () => "/thanks/website-check/",
});
