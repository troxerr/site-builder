(function () {
  "use strict";

  var menuButton = document.querySelector(".menu-btn");
  var nav = document.getElementById("primary-nav");
  if (menuButton && nav) {
    var setMenu = function (open) {
      menuButton.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    menuButton.addEventListener("click", function () {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuButton.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 920) setMenu(false);
    });
  }

  var projects = {
    "roof-full": {
      title: "Roof replacement",
      summary: "A full replacement conversation starts with the roof’s age, condition and what you want the finished job to include.",
      points: [
        "The roof’s approximate age and any past repairs",
        "Whether you already have a quote or inspection report",
        "Any active leaks, storm damage or upcoming plans for the house"
      ],
      ask: "Are tear-off, underlayment, flashing and cleanup included in the quote?"
    },
    "roof-repair": {
      title: "Roof repair or leak",
      summary: "A repair call is easier to help with when you can describe where the water shows up and when it appears.",
      points: [
        "Where you notice the stain, drip or damaged shingle",
        "When it happens—after rain, wind or all the time",
        "Any photos you can take safely from the ground"
      ],
      ask: "How will you trace the source, and is the repair meant to be a long-term fix?"
    },
    "interior": {
      title: "Kitchen, bath or flooring",
      summary: "Remodeling starts with what you want to change and what you already like about the space.",
      points: [
        "The room or rooms involved and what you want to change",
        "What can stay—cabinets, layout, fixtures or flooring",
        "Your timing and the range you are comfortable investing"
      ],
      ask: "What is included in the scope, and how will the work area be protected and cleaned?"
    },
    "exterior": {
      title: "Fence or wood repairs",
      summary: "For fence and wood work, a few details help Alliance understand whether this is a repair or a replacement.",
      points: [
        "What is damaged or what you want built",
        "The approximate length, material and current condition",
        "Photos taken safely from a distance, if you have them"
      ],
      ask: "Are you matching existing materials, and what does the finished job include?"
    }
  };

  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var title = document.getElementById("brief-title");
  var summary = document.getElementById("brief-summary");
  var list = document.getElementById("brief-list");
  var ask = document.getElementById("brief-ask");
  var status = document.getElementById("copy-status");
  var current = "roof-full";

  function fillList(items) {
    list.textContent = "";
    items.forEach(function (text) {
      var li = document.createElement("li");
      li.textContent = text;
      list.append(li);
    });
  }

  function draw(key) {
    var p = projects[key];
    if (!p || !title) return;
    current = key;
    chips.forEach(function (chip) {
      chip.setAttribute("aria-pressed", String(chip.dataset.project === key));
    });
    title.textContent = p.title;
    summary.textContent = p.summary;
    fillList(p.points);
    ask.textContent = "";
    var strong = document.createElement("strong");
    strong.textContent = "Ask Alliance: ";
    ask.append(strong, document.createTextNode(p.ask));
    if (status) status.textContent = "";
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () { draw(chip.dataset.project); });
  });

  function briefText() {
    var p = projects[current];
    return "My call list for Alliance Roofing and Remodeling\n\nProject: " + p.title + "\n\n" +
      p.points.map(function (point) { return "• " + point; }).join("\n") +
      "\n\nQuestion: " + p.ask + "\n\nCall (423) 501-9856";
  }

  var copyButton = document.getElementById("copy-brief");
  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var text = briefText();
      var done = function () { status.textContent = "Call list copied."; };
      var fail = function () { status.textContent = "Copying was blocked. Select the list above to copy it."; };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { legacyCopy(text) ? done() : fail(); });
      } else {
        legacyCopy(text) ? done() : fail();
      }
    });
  }

  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.append(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    area.remove();
    return ok;
  }
})();
