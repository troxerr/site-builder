(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-btn");
  const nav = document.getElementById("primary-nav");
  const closeMenu = () => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  };
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
        if (nav.classList.contains("is-open")) menuButton.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 940) closeMenu();
    });
  }

  const focusNames = { brows: "Brows", lashes: "Lashes", nails: "Nails" };
  const picks = {
    brows: {
      name: "Brow tint & wax",
      description: "The place to start for shape and tint. Ask whether microblading is a better fit for sparse areas."
    },
    lashes: {
      name: "Classic lash extensions",
      description: "A defined lash line. Ask about lighter clusters if you prefer a softer effect."
    },
    nails: {
      name: "Gel manicure",
      description: "Tell the salon the shape and finish you like, and mention any nail repair or pedicure you also want."
    }
  };
  const combos = {
    brows: {
      title: "Start with the frame.",
      intro: "Brows are one of the owner’s most popular services. Ask which option—tint and wax or microblading—best fits the look you want.",
      note: "Ask when you call: Which brow option do you recommend for me, and what is the current pricing?"
    },
    lashes: {
      title: "Open up the eyes.",
      intro: "Classic extensions and clusters create different effects. Ask the salon which fits your natural lashes, your routine and the look you want.",
      note: "Ask when you call: Should I choose classic extensions or clusters, and how should I care for them?"
    },
    nails: {
      title: "Finish with the hands.",
      intro: "A gel manicure is a simple place to start. Reviewers also mention pedicures and nail repair, so say what your nails need before booking.",
      note: "Ask when you call: Can you help with nail repair, and how much time should I allow for my appointment?"
    },
    "brows+lashes": {
      title: "The eye-framing pair.",
      intro: "Brows and lashes work together. Ask whether both can be done in one visit or need separate appointments.",
      note: "Ask when you call: Can brow tint & wax and classic lashes be booked together, and what is the current pricing?"
    },
    "brows+nails": {
      title: "Face and hands, handled.",
      intro: "A brow appointment and a fresh manicure make an easy confidence reset—together or on separate visits.",
      note: "Ask when you call: Can these services be done in one visit, and what is the current pricing?"
    },
    "lashes+nails": {
      title: "Lash lift-off.",
      intro: "A finished eye and a finished hand. Ask about timing so both appointments fit your schedule.",
      note: "Ask when you call: Can I book classic lashes and a gel manicure close together, and what is the current pricing?"
    },
    "brows+lashes+nails": {
      title: "The full Divine.",
      intro: "Brows, lashes and nails—the complete head-to-hands refresh. Ask whether the salon can fit everything into one visit or suggests splitting it across two.",
      note: "Ask when you call: Could I book all three together, or how would you suggest splitting the visit?"
    }
  };

  const chips = Array.from(document.querySelectorAll(".focus-chip[data-focus]"));
  const resultEl = document.querySelector(".glam-result");
  const elements = {
    kicker: document.getElementById("glam-kicker"),
    title: document.getElementById("glam-title"),
    intro: document.getElementById("glam-intro"),
    list: document.getElementById("glam-list"),
    note: document.getElementById("glam-note")
  };
  const copyButton = document.getElementById("copy-glam");
  const copyStatus = document.getElementById("copy-status");
  const order = ["brows", "lashes", "nails"];
  let selected = ["brows", "nails"];

  function getCombo() {
    return combos[selected.join("+")];
  }

  function renderGlam() {
    selected = order.filter((name) => selected.includes(name));
    chips.forEach((chip) => {
      chip.setAttribute("aria-pressed", String(selected.includes(chip.dataset.focus)));
    });

    if (!selected.length) {
      if (elements.kicker) elements.kicker.textContent = "NOTHING SELECTED YET";
      if (elements.title) elements.title.textContent = "Take your pick.";
      if (elements.intro) elements.intro.textContent = "Choose brows, lashes, nails or any combination to build a short list for your next visit.";
      if (elements.list) elements.list.replaceChildren();
      if (elements.note) elements.note.textContent = "Choose at least one to get a call-ready lineup.";
      if (resultEl) resultEl.setAttribute("aria-label", "Your Divine lineup");
      if (copyButton) copyButton.disabled = true;
      return;
    }

    const combo = getCombo();
    if (elements.kicker) elements.kicker.textContent = selected.map((name) => focusNames[name].toUpperCase()).join(" + ");
    if (elements.title) elements.title.textContent = combo.title;
    if (elements.intro) elements.intro.textContent = combo.intro;
    if (elements.list) {
      elements.list.replaceChildren();
      selected.forEach((name, index) => {
        const li = document.createElement("li");
        const num = document.createElement("span");
        num.textContent = String(index + 1).padStart(2, "0");
        const body = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = picks[name].name;
        const paragraph = document.createElement("p");
        paragraph.textContent = picks[name].description;
        body.append(strong, paragraph);
        li.append(num, body);
        elements.list.appendChild(li);
      });
    }
    if (elements.note) {
      elements.note.replaceChildren();
      const strong = document.createElement("strong");
      strong.textContent = "Ask when you call:";
      const question = combo.note.replace("Ask when you call: ", "");
      elements.note.append(strong, " " + question);
    }
    if (resultEl) resultEl.setAttribute("aria-label", "Your Divine lineup");
    if (copyButton) copyButton.disabled = false;
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const name = chip.dataset.focus;
      if (selected.includes(name)) {
        selected = selected.filter((item) => item !== name);
      } else {
        selected = order.filter((item) => item === name || selected.includes(item));
      }
      if (copyStatus) copyStatus.textContent = "";
      renderGlam();
    });
  });

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        // Fall through to the selection-based copy below.
      }
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }
    document.body.removeChild(area);
    if (copyButton) copyButton.focus();
    return copied;
  }

  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      if (!selected.length) return;
      const lineup = selected.map((name, index) => (index + 1) + ". " + picks[name].name + " — " + picks[name].description);
      const combo = getCombo();
      const text = [
        "Divine Beauty Bar — my Divine lineup",
        "Mood: " + selected.map((name) => focusNames[name]).join(" + "),
        combo.title,
        combo.intro,
        "",
        ...lineup,
        "",
        combo.note,
        "",
        "My name:",
        "Best callback number:",
        "Preferred day or time:",
        "Anything the salon should know (allergies, nail concerns, etc.):"
      ].join("\n");
      const copied = await copyText(text);
      if (copyStatus) {
        copyStatus.textContent = copied ? "Copied. Keep it handy when you call." : "Couldn’t copy automatically. Select the lineup above to copy it.";
        window.setTimeout(() => {
          if (copyStatus) copyStatus.textContent = "";
        }, 4500);
      }
    });
  }

  renderGlam();
})();
