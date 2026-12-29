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

  const projects = {
    driveway: {
      name: "Driveway",
      summary: "A driveway is a first impression and a daily workhorse. A useful first call starts with how you use it, what the ground is doing now, and what you want the finished pour to handle.",
      list: [
        "Where the new driveway should start and stop, and whether you want a wider parking area or turning room",
        "What the current surface is doing: cracks, sunken spots, puddles, crumbling edges or standing water",
        "Whether drainage, slope, joints, thickness, finish or removal of the old concrete matter most to you"
      ],
      ask: "How will you handle drainage and slope? What happens to the old concrete? When could the work start?"
    },
    patio: {
      name: "Patio",
      summary: "A patio should feel like an easy extension of the house. Start with how you want to live on it and what the ground does now.",
      list: [
        "How you picture using it: seating, dining, grilling, a fire pit, play space or simply a cleaner walk-out",
        "What is happening today: uneven slabs, cracks, weeds in the joints, settled spots or water that lingers",
        "The approximate size and shape you have in mind, plus any finish, color or edge preference"
      ],
      ask: "How do you plan for water to move away? What finish options fit the space? How long should the patio cure before furniture returns?"
    },
    slab: {
      name: "Hot tub or equipment slab",
      summary: "A hot tub, shed, AC unit or equipment pad only works when the base under it is flat, solid and ready. This is a practical pour where the details are the whole job.",
      list: [
        "What the slab will hold, plus the exact footprint, thickness and finish the equipment or installer calls for",
        "Where it goes, how the crew will reach it, and whether the ground needs prep or leveling",
        "Any access, drainage, reinforcement or timing requirements from the manufacturer or installer"
      ],
      ask: "What thickness and finish does my equipment need? How will the pad be leveled and drained? How soon can it be used?"
    }
  };

  const chips = Array.from(document.querySelectorAll(".chip[data-project]"));
  const nameEl = document.getElementById("brief-name");
  const summaryEl = document.getElementById("brief-summary");
  const listEl = document.getElementById("brief-list");
  const askEl = document.getElementById("brief-ask");
  const copyButton = document.getElementById("copy-brief");
  const copyStatus = document.getElementById("copy-status");
  let activeKey = "driveway";

  function renderProject(key) {
    const project = projects[key];
    if (!project) return;
    activeKey = key;
    if (nameEl) nameEl.textContent = project.name;
    if (summaryEl) summaryEl.textContent = project.summary;
    if (listEl) {
      listEl.replaceChildren();
      project.list.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        listEl.appendChild(li);
      });
    }
    if (askEl) {
      askEl.replaceChildren();
      const prompt = document.createElement("strong");
      prompt.textContent = "Ask Memphis Magnificent:";
      askEl.append(prompt, " " + project.ask);
    }
    chips.forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.project === key));
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      renderProject(chip.dataset.project);
      if (copyStatus) copyStatus.textContent = "";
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
      const project = projects[activeKey];
      const brief = [
        "Memphis Magnificent Concrete — my pour brief",
        "Project: " + project.name,
        project.summary,
        "",
        "What to mention:",
        ...project.list.map((item) => "• " + item),
        "",
        "Ask: " + project.ask,
        "",
        "My name:",
        "Best callback number:",
        "Neighborhood or project location:",
        "Ideal timing:"
      ].join("\n");
      const copied = await copyText(brief);
      if (copyStatus) {
        copyStatus.textContent = copied ? "Copied. Paste it wherever you keep notes." : "Couldn’t copy automatically. Select the brief above to copy it.";
        window.setTimeout(() => {
          if (copyStatus) copyStatus.textContent = "";
        }, 4500);
      }
    });
  }

  renderProject(activeKey);
})();
