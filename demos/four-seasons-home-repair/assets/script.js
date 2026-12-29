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

  const seasons = {
    spring: {
      step: "01 / 04",
      kicker: "SPRING · BEFORE THE FIRST HOT SPELL",
      title: "Get ahead of the heat.",
      intro: "Spring is a smart time to check that the cooling side is ready before the first 90-degree afternoon—and to think about the attic before summer heat builds.",
      list: [
        "Replace or check the air filter if it has been a while.",
        "Clear leaves and debris from around the outdoor unit.",
        "Note the last service date and any rooms that were warmer last summer."
      ],
      ask: "Is a spring tune-up available, and what does it include?",
      call: "If the system trips the breaker, blows warm air or leaks water, turn it off and call rather than waiting for the first hot day."
    },
    summer: {
      step: "02 / 04",
      kicker: "SUMMER · WHEN THE SYSTEM WORKS OVERTIME",
      title: "Listen for the strain.",
      intro: "Long run times are normal on a triple-digit day. What is not normal: ice, water, a burning smell or a home that never catches up.",
      list: [
        "Note the thermostat setting and how long the system runs before the house cools.",
        "Check whether any rooms stay warm while others are comfortable.",
        "Look for ice or water near indoor or outdoor units—but do not open the equipment panels."
      ],
      ask: "What should I check before scheduling a repair visit?",
      call: "If there is a burning smell, visible sparking or water pooling near electrical components, stop the system and call. For immediate danger, call 911."
    },
    autumn: {
      step: "03 / 04",
      kicker: "AUTUMN · BEFORE THE FIRST COLD SNAP",
      title: "Switch gears before the cold.",
      intro: "Before heating season starts, test the furnace or heat pump on a mild afternoon and catch small issues while the schedule is easier.",
      list: [
        "Switch the thermostat from cool to heat and let it run through a cycle.",
        "Replace the filter and check that supply vents are open and clear.",
        "Notice any odd smell on first start—a little dust can burn off, but a strong burning or gas smell is a call-now concern."
      ],
      ask: "What does a pre-winter heating inspection cover?",
      call: "If you smell gas, leave the house and call your gas utility or 911 from a safe place. Do not wait to test the heat."
    },
    winter: {
      step: "04 / 04",
      kicker: "WINTER · WHEN COLD AIR FINDS THE GAPS",
      title: "Watch the drafts and the bills.",
      intro: "Cold spots can come from windows, doors, ductwork or insulation. The pattern helps a comfort pro know where to look first.",
      list: [
        "Jot down which rooms are coldest and whether floors or walls feel drafty.",
        "Compare this season’s bills with the same month last year.",
        "Look for condensation on windows or dampness on walls and ceilings."
      ],
      ask: "Could insulation or air sealing make a difference in these rooms?",
      call: "If pipes are frozen or an area has no heat during freezing temperatures, act promptly to prevent damage. If you smell gas or see a problem with a gas appliance, leave and call for help."
    }
  };

  const tabs = Array.from(document.querySelectorAll(".season-tab[data-season]"));
  const elements = {
    step: document.getElementById("season-step"),
    kicker: document.getElementById("season-kicker"),
    title: document.getElementById("season-title"),
    intro: document.getElementById("season-intro"),
    list: document.getElementById("season-list"),
    ask: document.getElementById("season-ask"),
    call: document.getElementById("season-call")
  };
  let active = "spring";

  function renderSeason(key) {
    const season = seasons[key];
    if (!season) return;
    active = key;
    if (elements.step) elements.step.textContent = season.step;
    if (elements.kicker) elements.kicker.textContent = season.kicker;
    if (elements.title) elements.title.textContent = season.title;
    if (elements.intro) elements.intro.textContent = season.intro;
    if (elements.list) {
      elements.list.replaceChildren();
      season.list.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        elements.list.appendChild(li);
      });
    }
    if (elements.ask) {
      elements.ask.replaceChildren();
      const strong = document.createElement("strong");
      strong.textContent = "Good to ask:";
      elements.ask.append(strong, " " + season.ask);
    }
    if (elements.call) elements.call.textContent = season.call;
    tabs.forEach((tab) => {
      tab.setAttribute("aria-pressed", String(tab.dataset.season === key));
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => renderSeason(tab.dataset.season));
  });

  renderSeason(active);
})();
