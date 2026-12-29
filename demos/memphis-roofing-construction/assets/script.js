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

  var findings = {
    stain: {
      title: "Start with the leak.",
      summary: "A ceiling stain or drip is the clearest place to begin. Note exactly where it shows up and what was happening when you first noticed it.",
      bullet: "Ceiling stain or drip: where it appears, whether it is spreading and when it shows up",
      points: ["Where the stain or drip appears, and whether it is growing", "When it shows up—after rain, wind or all the time", "Any photos taken safely from the ground or inside"],
      ask: "How will you trace the source before recommending a repair or replacement?"
    },
    shingles: {
      title: "A small gap can let a lot in.",
      summary: "Missing or lifted shingles expose the layers underneath. Tell the crew which side of the roof it is on and how long you have noticed it.",
      bullet: "Missing or lifted shingles: which side of the roof and when you first noticed them",
      points: ["Which side of the roof, and roughly how many shingles", "When you first noticed them", "Any photos taken safely from the ground"],
      ask: "Is a section repair enough here, or should the whole roof be evaluated?"
    },
    storm: {
      title: "Storm damage deserves a careful look.",
      summary: "A recent storm can damage more than what is easy to see from the ground. Describe the storm date and anything you have already noticed inside.",
      bullet: "Storm damage or debris: the storm date, visible damage and any leaks or spots inside",
      points: ["The date of the storm", "Any damage or debris you can see from the ground", "Any leaks or spots inside"],
      ask: "How do you document storm damage, and what should be done before repair work begins?"
    },
    age: {
      title: "Age is a clue, not a verdict.",
      summary: "A roof that is getting older does not always need replacing today. An inspection can separate what is working from what is nearing the end of its life.",
      bullet: "Age of the roof: approximate age, any past repairs and how it has performed in heavy rain",
      points: ["The roof’s approximate age, if you know it", "Any past repairs or patches", "How it has performed in heavy rain"],
      ask: "What did you find that needs attention now, and what can be planned for later?"
    },
    sale: {
      title: "Get the roof facts before the closing table.",
      summary: "A pending sale or purchase calls for a clear, plain-language look at condition. Note who needs the information and your timeline.",
      bullet: "Buying or selling: your timeline and what the inspection, buyer or agent needs to know",
      points: ["Your closing date or timeline", "What the inspection, buyer or agent needs to know", "Any known leaks or past repairs"],
      ask: "Can you provide a written summary of the roof’s condition for this transaction?"
    },
    unsure: {
      title: "No name for it yet? That is fine.",
      summary: "You do not need to diagnose anything before calling. Describe what changed, what you see and what worries you, and let an inspection fill in the rest.",
      bullet: "The concern in your own words: what changed, what you see and what worries you",
      points: ["What changed, and when", "What you can see, inside or out", "What worries you most"],
      ask: "Can you take a look and explain what you find before recommending any work?"
    }
  };

  var buttons = Array.prototype.slice.call(document.querySelectorAll(".symptom"));
  var countLabel = document.getElementById("report-count");
  var title = document.getElementById("report-title");
  var summary = document.getElementById("report-summary");
  var list = document.getElementById("report-list");
  var ask = document.getElementById("report-ask");
  var status = document.getElementById("copy-status");
  var selected = ["stain"];

  function fillList(items) {
    list.textContent = "";
    items.forEach(function (text) {
      var li = document.createElement("li");
      li.textContent = text;
      list.append(li);
    });
  }

  function currentReport() {
    if (selected.length === 0) {
      return {
        title: "Start with what you notice.",
        summary: "If you are not sure what is wrong, that is okay. A few simple observations are enough to make the first call more useful.",
        points: [
          "When you first noticed something changed",
          "Any leaks, spots, drafts or loose material you can see safely",
          "Photos taken from the ground or inside, if you have them"
        ],
        ask: "Can you take a look and explain what you find before recommending any work?"
      };
    }
    if (selected.length === 1) {
      return findings[selected[0]];
    }
    return {
      title: "Bring the whole picture.",
      summary: "You have flagged " + selected.length + " things to mention. A roofer can help sort out which are connected and what should be handled first.",
      points: selected.map(function (key) { return findings[key].bullet; }),
      ask: "Which of these are related, and what needs attention first?"
    };
  }

  function render() {
    var report = currentReport();
    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(selected.indexOf(button.dataset.symptom) !== -1));
    });
    if (countLabel) {
      countLabel.textContent = selected.length === 0 ? "Nothing selected" : selected.length + (selected.length === 1 ? " finding" : " findings");
    }
    title.textContent = report.title;
    summary.textContent = report.summary;
    fillList(report.points);
    ask.textContent = "";
    var strong = document.createElement("strong");
    strong.textContent = "Ask Memphis Roofing & Construction: ";
    ask.append(strong, document.createTextNode(report.ask));
    if (status) status.textContent = "";
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var key = button.dataset.symptom;
      var index = selected.indexOf(key);
      if (key === "unsure") {
        selected = index === -1 ? ["unsure"] : [];
      } else if (index === -1) {
        selected = selected.filter(function (item) { return item !== "unsure"; });
        selected.push(key);
      } else {
        selected.splice(index, 1);
      }
      render();
    });
  });

  function reportText() {
    var report = currentReport();
    return "My roof report for Memphis Roofing & Construction\n\n" +
      report.title + "\n" + report.summary + "\n\n" +
      report.points.map(function (point) { return "• " + point; }).join("\n") +
      "\n\nAsk: " + report.ask + "\n\nCall (901) 256-5496";
  }

  var copyButton = document.getElementById("copy-report");
  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var text = reportText();
      var done = function () { status.textContent = "Roof report copied."; };
      var fail = function () { status.textContent = "Copying was blocked. Select the report text above to copy it."; };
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
