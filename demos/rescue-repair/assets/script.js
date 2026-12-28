/* Rescue Repair Services — interactions */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header + mobile navigation ---------- */
  var header = document.getElementById("site-header");
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("rescue-nav");

  function closeNav(returnFocus) {
    if (!toggle || !nav || !nav.classList.contains("is-open")) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    if (returnFocus) toggle.focus();
  }

  if (header) {
    var updateHeader = function () {
      header.classList.toggle("is-stuck", window.scrollY > 10);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" || event.key === "Esc") closeNav(true);
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      closeNav(false);
    });
  }

  /* ---------- Call sheet builder ---------- */
  var form = document.getElementById("call-sheet-form");
  var result = document.getElementById("ticket-result");
  var resultList = document.getElementById("sheet-list");
  var editBtn = document.getElementById("edit-sheet");

  function clean(value) {
    return String(value == null ? "" : value).trim();
  }

  if (form && result && resultList && editBtn) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (typeof form.reportValidity === "function" && !form.reportValidity()) return;

      var data = new FormData(form);
      var entries = [
        ["Issue", clean(data.get("issue"))],
        ["Vehicle", clean(data.get("unit"))],
        ["Location", clean(data.get("location"))],
        ["Can it roll?", clean(data.get("roll"))]
      ];

      var caller = clean(data.get("caller"));
      if (caller) entries.push(["Caller", caller]);

      resultList.textContent = "";
      entries.forEach(function (entry) {
        var row = document.createElement("div");
        var dt = document.createElement("dt");
        var dd = document.createElement("dd");
        dt.textContent = entry[0];
        dd.textContent = entry[1];
        row.appendChild(dt);
        row.appendChild(dd);
        resultList.appendChild(row);
      });

      form.hidden = true;
      result.hidden = false;
      result.focus({ preventScroll: true });
      result.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    });

    editBtn.addEventListener("click", function () {
      result.hidden = true;
      form.hidden = false;
      var first = form.querySelector('input[name="issue"]:checked') || form.querySelector('input[name="issue"]');
      if (first) first.focus();
    });
  }
})();
