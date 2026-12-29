(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var fill = function (list, items) {
    list.textContent = "";
    items.forEach(function (t) { var li = document.createElement("li"); li.textContent = t; list.append(li); });
  };

  /* Pick a part: the photo refocuses and the notes below change. */
  var parts = {
    roof: ["Roof", "Repairs, leaks and full replacements. A few missing shingles don’t always mean a new roof.",
      ["A stain on a ceiling, even a dry one", "Shingles in the yard after wind", "Dark grit collecting in the gutters"],
      ["Can this be repaired, and for how long?", "Where is the water getting in?"]],
    gutters: ["Gutters", "New gutters, sagging runs and downspouts that dump water in the wrong place.",
      ["Water pouring over the edge in heavy rain", "A run that sags or pulls off the board", "Washed-out soil by the foundation"],
      ["How are they fastened, and how far apart?", "Where will the downspouts send the water?"]],
    soffit: ["Soffit and fascia", "The boards under and along the roof edge. They rot quietly, and the gutters hang from them.",
      ["Peeling paint or soft, dark wood", "Gaps where squirrels or birds get in", "Gutters loosening from the board"],
      ["Is it rot, or only paint?", "Does the gutter have to come off to fix it?"]],
    siding: ["Siding", "Repairs and replacement for the walls that take the wind and rain.",
      ["Boards that are loose, cracked or wavy", "Gaps at corners and around windows", "A damp patch on an inside wall"],
      ["Can you match what’s already there?", "Will you check the wall behind it?"]]
  };
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".parts button"));
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var p = parts[b.dataset.part];
      document.querySelector(".photo").dataset.part = b.dataset.part;
      buttons.forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
      $("d-title").textContent = p[0];
      $("d-what").textContent = p[1];
      fill($("d-signs"), p[2]);
      fill($("d-ask"), p[3]);
    });
  });

  /* Quote checker: whatever isn't ticked becomes a question. */
  function left() {
    return Array.prototype.slice.call(document.querySelectorAll("#check input:not(:checked)")).map(function (i) { return i.dataset.ask; });
  }
  function draw() {
    var q = left();
    fill($("left-list"), q);
    $("left-title").textContent = q.length === 0 ? "Nothing missing" : q.length === 1 ? "1 thing to ask about" : q.length + " things to ask about";
    $("left-done").hidden = q.length > 0;
    $("copy").hidden = q.length === 0;
    $("status").textContent = "";
  }
  $("check").addEventListener("change", draw);
  draw();
  $("copy").addEventListener("click", function () {
    var fail = function () { $("status").textContent = "Copying was blocked. Take a screenshot instead."; };
    if (!navigator.clipboard) { fail(); return; }
    navigator.clipboard.writeText("Questions about my roof quote:\n" + left().map(function (t, i) { return i + 1 + ". " + t; }).join("\n"))
      .then(function () { $("status").textContent = "Questions copied."; }, fail);
  });

  /* Hours in Memphis time: Mon–Sat 8–6 */
  var p = {};
  new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", weekday: "short", hour: "numeric", hourCycle: "h23" })
    .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
  var h = +p.hour, sun = p.weekday === "Sun", text;
  if (!sun && h >= 8 && h < 18) text = "Open now until 6 PM";
  else if (!sun && h < 8) text = "Opens at 8 AM today";
  else text = p.weekday === "Sat" ? "Closed now, opens Monday at 8 AM" : "Closed now, opens tomorrow at 8 AM";
  document.querySelector("[data-open-status]").textContent = text;
})();
