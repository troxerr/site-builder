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

  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var sizeSelect = document.getElementById("tree-size");
  var summary = document.getElementById("tree-summary");
  var list = document.getElementById("tree-list");
  var ask = document.getElementById("tree-ask");
  var status = document.getElementById("copy-status");

  function nearValues() {
    return chips.filter(function (chip) { return chip.getAttribute("aria-pressed") === "true"; })
      .map(function (chip) { return chip.dataset.around; });
  }

  function lowerFirst(value) {
    return value.charAt(0).toLowerCase() + value.slice(1);
  }

  function joinItems(items) {
    var lowered = items.map(lowerFirst);
    if (lowered.length === 0) return "";
    if (lowered.length === 1) return lowered[0];
    if (lowered.length === 2) return lowered[0] + " and " + lowered[1];
    return lowered.slice(0, -1).join(", ") + ", and " + lowered[lowered.length - 1];
  }

  function draw() {
    if (!summary || !sizeSelect) return;
    var near = nearValues();
    var size = sizeSelect.value;
    var summaryText = near.length
      ? "I have " + size + " near " + joinItems(near) + "."
      : "I have " + size + " on the property, and I can point out what’s close to it when we talk.";
    summary.textContent = summaryText;

    var points = [];
    if (near.length) {
      points.push("How close the trunk and limbs are to " + joinItems(near));
    } else {
      points.push("What sits near the tree—even if nothing seems especially close");
    }
    if (near.indexOf("House or roof") !== -1 || near.indexOf("Fence or pool") !== -1) {
      points.push("Whether any branches hang over a roof, fence or pool");
    } else {
      points.push("Whether any limbs are already cracked, hanging or touching something");
    }
    if (near.indexOf("Power line") !== -1) {
      points.push("Keep people and pets clear of the line, and never touch anything in contact with it");
    } else {
      points.push("What kind of equipment can safely reach the tree, and where it can go");
    }
    list.textContent = "";
    points.forEach(function (text) {
      var li = document.createElement("li");
      li.textContent = text;
      list.append(li);
    });

    var question = "How will you bring it down without damaging what’s nearby, and what does clean-up include?";
    if (near.indexOf("Power line") !== -1) {
      question = "What should I do about the power line before you arrive, and how will you work safely around it?";
    } else if (near.indexOf("House or roof") !== -1) {
      question = "How will you protect the roof and anything below it, and what does clean-up include?";
    }
    ask.textContent = "";
    var strong = document.createElement("strong");
    strong.textContent = "Ask: ";
    ask.append(strong, document.createTextNode(question));
    status.textContent = "";
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chip.setAttribute("aria-pressed", String(chip.getAttribute("aria-pressed") !== "true"));
      draw();
    });
  });
  if (sizeSelect) sizeSelect.addEventListener("change", draw);

  function noteText() {
    var items = Array.prototype.slice.call(list.querySelectorAll("li")).map(function (li) {
      return "• " + li.textContent;
    }).join("\n");
    return "My tree note for Diego’s Tree Service\n\n" + summary.textContent + "\n\n" + items + "\n\n" + ask.textContent + "\n\nCall (901) 721-5224";
  }

  var copyButton = document.getElementById("copy-note");
  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var text = noteText();
      var done = function () { status.textContent = "Tree note copied."; };
      var fail = function () { status.textContent = "Copying was blocked. Select the note above to copy it."; };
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

  draw();
})();
