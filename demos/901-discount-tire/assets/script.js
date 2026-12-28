/* 901 Discount Tire & Auto Tech — interactions */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header shadow + mobile navigation ---------- */
  var header = document.getElementById("site-header");
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("primary-nav");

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

  /* ---------- Reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (revealEls.length) {
    if ("IntersectionObserver" in window && !reduceMotion) {
      var observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  }

  /* ---------- Tire request builder ---------- */
  var form = document.getElementById("quote-form");
  var summary = document.getElementById("request-summary");
  var summaryList = document.getElementById("summary-list");
  var emailLink = document.getElementById("request-email");
  var editBtn = document.getElementById("edit-request");

  function clean(value) {
    return String(value == null ? "" : value).trim();
  }

  if (form && summary && summaryList && emailLink && editBtn) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (typeof form.reportValidity === "function" && !form.reportValidity()) return;

      var data = new FormData(form);
      var entries = [
        ["Vehicle", clean(data.get("vehicle"))],
        ["Need", clean(data.get("need"))],
        ["Tire size", clean(data.get("tire_size")) || "Not sure yet"],
        ["Name", clean(data.get("first_name"))],
        ["Phone", clean(data.get("phone"))],
        ["Mostly driving", clean(data.get("driving")) || "Not specified"],
        ["Notes", clean(data.get("notes")) || "None"]
      ];

      summaryList.textContent = "";
      entries.forEach(function (entry) {
        var row = document.createElement("div");
        var dt = document.createElement("dt");
        var dd = document.createElement("dd");
        dt.textContent = entry[0];
        dd.textContent = entry[1];
        row.appendChild(dt);
        row.appendChild(dd);
        summaryList.appendChild(row);
      });

      var subject = "Tire request - " + entries[3][1] + " - " + entries[0][1];
      var body =
        entries
          .map(function (entry) {
            return entry[0] + ": " + entry[1];
          })
          .join("\n") + "\n\nSent from the 901 Discount Tire request builder.";

      emailLink.href =
        "mailto:901tire@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

      form.hidden = true;
      summary.hidden = false;
      summary.focus({ preventScroll: true });
      summary.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    });

    editBtn.addEventListener("click", function () {
      summary.hidden = true;
      form.hidden = false;
      var vehicle = form.querySelector("#vehicle");
      if (vehicle) vehicle.focus();
    });
  }
})();
