/* One Stop Roofing, Inc. — interactions */
(() => {
  "use strict";

  document.documentElement.classList.add("js");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /* ---------- Header + mobile menu ---------- */
  const header = $("#site-header");
  const nav = $("#osr-nav");
  const toggle = $(".menu-toggle");

  function closeNav({ restoreFocus = false } = {}) {
    if (!nav || !toggle) return;
    const wasOpen = nav.classList.contains("open");
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("menu-open");
    if (restoreFocus && wasOpen) toggle.focus();
  }

  function openNav() {
    if (!nav || !toggle) return;
    nav.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    document.body.classList.add("menu-open");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      if (nav.classList.contains("open")) closeNav({ restoreFocus: true });
      else openNav();
    });

    $$("a", nav).forEach((link) => {
      link.addEventListener("click", () => closeNav());
    });

    document.addEventListener("click", (event) => {
      if (!nav.classList.contains("open")) return;
      if (toggle.contains(event.target) || nav.contains(event.target)) return;
      closeNav();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        closeNav({ restoreFocus: true });
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1100) closeNav();
    });
  }

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-stuck", window.scrollY > 6);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll reveal ---------- */
  const revealItems = $$(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        obs.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.06 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("in-view"));
  }

  /* ---------- FAQ: only one open at a time ---------- */
  const faqList = $(".faq-list");
  if (faqList) {
    $$("details", faqList).forEach((item) => {
      item.addEventListener("toggle", () => {
        if (!item.open) return;
        $$("details", faqList).forEach((other) => {
          if (other !== item) other.open = false;
        });
      });
    });
  }

  /* ---------- Estimate request review ---------- */
  const form = $("#roof-form");
  const fields = $("#form-fields");
  const result = $("#form-result");
  const resultTitle = $("#result-title");
  const summary = $("#result-summary");
  const sendLink = $("#result-send");
  const editButton = $("#result-edit");

  if (form && fields && result && resultTitle && summary && sendLink && editButton) {
    const boxes = $$('input[name="needs"]', form);
    const specifics = boxes.filter((box) => box.value !== "Not sure yet");
    const notSure = boxes.find((box) => box.value === "Not sure yet");

    function syncChips(event) {
      const changed = event.target;
      if (changed === notSure && notSure.checked) {
        specifics.forEach((box) => { box.checked = false; });
      } else if (specifics.includes(changed) && changed.checked && notSure) {
        notSure.checked = false;
      }
    }
    boxes.forEach((box) => box.addEventListener("change", syncChips));

    function clean(value) {
      return String(value || "").replace(/\s+/g, " ").trim();
    }
    function shown(value) {
      if (Array.isArray(value)) return value.length ? value.join(", ") : "Not specified";
      return value || "Not specified";
    }
    function addRow(label, value) {
      const row = document.createElement("div");
      row.className = "result-row";
      const dt = document.createElement("dt");
      dt.textContent = label;
      const dd = document.createElement("dd");
      dd.textContent = shown(value);
      row.append(dt, dd);
      summary.appendChild(row);
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const needs = data.getAll("needs").map(clean);
      const entry = {
        name: clean(data.get("name")),
        phone: clean(data.get("phone")),
        email: clean(data.get("email")),
        address: clean(data.get("address")),
        needs,
        details: clean(data.get("details")),
      };
      const firstName = entry.name.split(" ")[0] || "there";

      summary.replaceChildren();
      addRow("Name", entry.name);
      addRow("Phone", entry.phone);
      if (entry.email) addRow("Email", entry.email);
      if (entry.address) addRow("Address / ZIP", entry.address);
      addRow("Help with", needs);
      addRow("The roof", entry.details);

      resultTitle.textContent = `Looks good, ${firstName}. Ready to send?`;
      const lines = [
        "Hi One Stop Roofing,",
        "",
        "I'd like to talk about my roof.",
        "",
        `Name: ${entry.name}`,
        `Phone: ${entry.phone}`,
      ];
      if (entry.email) lines.push(`Email: ${entry.email}`);
      if (entry.address) lines.push(`Address / ZIP: ${entry.address}`);
      lines.push(`Help with: ${shown(needs)}`, "", "What the roof is doing:", entry.details, "");
      const subject = `Roof estimate request from ${entry.name}`;
      sendLink.href = `mailto:roofing.onestop@yahoo.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`;

      fields.hidden = true;
      result.hidden = false;
      resultTitle.focus({ preventScroll: false });
      if (!reduceMotion) result.scrollIntoView({ block: "center", behavior: "smooth" });
    });

    editButton.addEventListener("click", () => {
      result.hidden = true;
      fields.hidden = false;
      const first = $("#osr-name", fields) || $("input", fields);
      if (first) first.focus();
    });
  }
})();
