(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };

  /* Cutaway house: [what you notice, safe check, what to tell Greg] */
  var info = {
    outdoor: { title: "Outdoor unit", box: [694, 286, 136, 196],
      cool: ["It hums but the fan isn’t turning, it’s iced over, or it’s silent while the thermostat calls for cooling.", "See whether its breaker has tripped. Reset it once only. Clear leaves from around the unit, but leave the cover on.", "Whether the fan spins, any ice, and how long it’s been this way."],
      heat: ["If you have a heat pump, this unit runs in winter too. A little frost that melts off is normal. A solid coat of ice isn’t.", "Clear leaves or snow from around it. Don’t chip at the ice.", "Whether it’s a heat pump, if you know, and whether the ice ever clears."] },
    handler: { title: "Indoor unit", box: [340, 92, 144, 102],
      cool: ["Water around the unit, a musty smell, or air that’s moving but not cold.", "Look at the filter. If it’s gray and furry, change it. If you see ice, switch cooling off and let it thaw.", "When the filter was last changed, and any water or ice."],
      heat: ["It clicks but won’t light, blows cold, or starts and stops every few minutes.", "Check the filter and the breaker. Leave the burner and panels alone.", "Whether it’s gas or electric, and what it does in the first minute."] },
    vents: { title: "Vents and rooms", box: [178, 110, 456, 160],
      cool: ["One room never cools, or the air coming out is weak everywhere.", "Make sure the vents are open and furniture isn’t sitting on them.", "Which rooms, what time of day, and whether it was always like that."],
      heat: ["Some rooms stay cold while others roast.", "Open the vents in the cold rooms. Hold a hand up: is air moving?", "Which rooms, and whether the air there is weak, cool or both."] },
    thermostat: { title: "Thermostat", box: [340, 284, 56, 56],
      cool: ["The screen is blank, or the number on it doesn’t match how the house feels.", "Try fresh batteries. Check that it’s set to Cool and Auto, not just Fan.", "The make, if it’s printed on the front, and what the screen shows."],
      heat: ["You turn it up and nothing happens.", "Try fresh batteries. Check that it’s set to Heat and a few degrees above the room.", "Whether you hear a click when you turn it up."] },
    fridge: { title: "Refrigeration", box: [550, 306, 92, 172],
      cool: ["A cooler or freezer that’s running warm, or never stops running.", "Check the door seals properly and nothing is blocking the airflow inside.", "What kind of unit it is, home or business, and the temperature it’s holding. Ask if it’s one he works on."] }
  };
  info.fridge.heat = info.fridge.cool;
  /* Open on the season visitors are living in: heating from November to March */
  var month = new Date().getMonth(), winter = month > 9 || month < 3;
  var season = winter ? "heat" : "cool", part = winter ? "handler" : "outdoor", ring = document.querySelector(".ring");
  function draw() {
    var i = info[part], t = i[season];
    document.body.dataset.season = season;
    $("part-title").textContent = i.title;
    $("part-sign").textContent = t[0];
    $("part-check").textContent = t[1];
    $("part-tell").textContent = t[2];
    ["x", "y", "width", "height"].forEach(function (a, n) { ring.setAttribute(a, i.box[n]); });
    all(".parts button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.part === part)); });
    all(".season button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.season === season)); });
  }
  all("[data-part]").forEach(function (el) { el.addEventListener("click", function () { part = el.dataset.part; draw(); }); });
  all(".season button").forEach(function (b) { b.addEventListener("click", function () { season = b.dataset.season; draw(); }); });
  $("use-part").addEventListener("click", function () {
    $("issue").value = part === "fridge" ? "Refrigeration" : (season === "cool" ? "Cooling: " : "Heating: ") + info[part].title.toLowerCase();
  });
  draw();

  /* Message: opens the visitor's own email app. Nothing is sent from the page. */
  function body() {
    var bad = ["name", "reach"].filter(function (id) {
      var empty = !$(id).value.trim();
      $(id).setAttribute("aria-invalid", String(empty));
      return empty;
    });
    $("error").textContent = bad.length ? "Add your " + bad.map(function (b) { return b === "name" ? "name" : "phone number"; }).join(" and ") + " so Greg can get back to you." : "";
    if (bad.length) { $(bad[0]).focus(); return null; }
    var notes = $("notes").value.trim();
    return "Hi Greg,\n\nNeeds looking at: " + $("issue").value + "\nWhere: " + $("place").value + (notes ? "\nWhat it's doing: " + notes : "") + "\n\nName: " + $("name").value.trim() + "\nPhone: " + $("reach").value.trim();
  }
  $("form").addEventListener("submit", function (e) {
    e.preventDefault();
    var text = body();
    if (!text) return;
    location.href = "mailto:ambient35@live.com?subject=" + encodeURIComponent($("issue").value) + "&body=" + encodeURIComponent(text);
    $("status").textContent = "Your email app should be open. If it isn’t, copy the text instead.";
  });
  $("copy").addEventListener("click", function () {
    var text = body();
    if (!text) return;
    var fail = function () { $("status").textContent = "Copying was blocked. Call (901) 282-2222 instead."; };
    if (!navigator.clipboard) { fail(); return; }
    navigator.clipboard.writeText(text).then(function () { $("status").textContent = "Copied. Paste it into an email to ambient35@live.com."; }, fail);
  });

  /* Hours in Memphis time: every day 9–5 */
  var h = +new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", hour: "numeric", hourCycle: "h23" }).format(new Date());
  document.querySelector("[data-open-status]").textContent = h >= 9 && h < 17 ? "Open now until 5 PM" : h < 9 ? "Opens at 9 AM today" : "Closed now, opens at 9 AM";
})();
