(function () {
  "use strict";
  /* Slider scene: each piece is roped down to the drop zone, top first, then the lawn is raked. */
  var $ = function (id) { return document.getElementById(id); };
  var pieces = Array.prototype.slice.call($("pieces").children).reverse();
  /* start point (centre of each piece), resting place in the drop zone, turn in degrees */
  var plan = [
    { from: [600, 128], to: [600, 556], turn: 86 },
    { from: [534, 226], to: [470, 534], turn: -44 },
    { from: [664, 236], to: [730, 534], turn: 46 },
    { from: [601, 278], to: [560, 530], turn: 90 },
    { from: [602, 407], to: [650, 548], turn: 90 }
  ];
  var notes = [
    [4, "Mark the drop zone first, so everyone knows where it’s going."],
    [34, "Top comes off first, lowered on a rope instead of dropped."],
    [50, "Then the limbs, one side at a time, away from both roofs."],
    [82, "Then the trunk in sections, straight into the zone."],
    [99, "Haul it off and rake up."],
    [101, "Two houses, no tree, clean lawn."]
  ];
  var ease = function (t) { return t * t * (3 - 2 * t); };
  var clamp = function (t) { return Math.max(0, Math.min(1, t)); };
  function draw() {
    var v = +$("scrub").value, rope = "", gone = clamp((v - 84) / 12);
    plan.forEach(function (p, i) {
      var t = ease(clamp((v - 4 - i * 15.5) / 15.5));
      var x = (p.to[0] - p.from[0]) * t, y = (p.to[1] - p.from[1]) * t;
      pieces[i].setAttribute("transform", "translate(" + x + " " + y + ") rotate(" + p.turn * t + " " + p.from[0] + " " + p.from[1] + ")");
      pieces[i].style.opacity = 1 - gone;
      if (t > 0 && t < 1) rope = "M600 -10L" + (p.from[0] + x) + " " + (p.from[1] + y);
    });
    $("rope").setAttribute("d", rope);
    $("stump").style.opacity = $("cut").style.opacity = v > 80 ? 1 - gone : 0;
    $("zone").style.opacity = 1 - gone;
    $("rake").style.opacity = gone;
    var note = notes.find(function (n) { return v < n[0]; })[1];
    if ($("scrub-note").textContent !== note) $("scrub-note").textContent = note;
  }
  $("scrub").addEventListener("input", draw);
  draw();
})();
