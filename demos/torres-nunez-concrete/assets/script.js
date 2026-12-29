(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var form = $("slab"), summary = "";
  function pick(name) { return form.querySelector("input[name=" + name + "]:checked").value; }

  /* Slab sketch: drawn to scale against the house wall at the top of the plan. */
  function draw() {
    var shape = pick("shape"), finish = pick("finish"), thick = +pick("thick");
    var w = +$("w").value, d = shape === "half" ? w / 2 : +$("d").value;
    var s = Math.min(500 / w, 325 / d), W = w * s, D = d * s, x = 320 - W / 2, y = 58, path, area, joints = "";
    if (shape === "half") {
      area = Math.PI * d * d / 2;
      path = "M" + x + " " + y + "A" + D + " " + D + " 0 0 0 " + (x + W) + " " + y + "Z";
      [45, 90, 135].forEach(function (a) { var r = a * Math.PI / 180; joints += "M" + (x + D) + " " + y + "l" + D * Math.cos(r) + " " + D * Math.sin(r); });
    } else if (shape === "rect") {
      area = w * d;
      path = "M" + x + " " + y + "h" + W + "v" + D + "h" + -W + "Z";
    } else {
      area = w * d * .75; /* an L with one quarter cut out */
      path = "M" + x + " " + y + "h" + W + "v" + D / 2 + "h" + -W / 2 + "v" + D / 2 + "h" + -W / 2 + "Z";
    }
    if (shape !== "half") {
      var nx = Math.max(shape === "ell" ? 2 : 1, Math.round(w / 10)), ny = Math.max(shape === "ell" ? 2 : 1, Math.round(d / 10)), i;
      if (shape === "ell") { nx += nx % 2; ny += ny % 2; }
      for (i = 1; i < nx; i++) joints += "M" + (x + W * i / nx) + " " + y + "v" + (shape === "ell" && i / nx > .5 ? D / 2 : D);
      for (i = 1; i < ny; i++) joints += "M" + x + " " + (y + D * i / ny) + "h" + (shape === "ell" && i / ny > .5 ? W / 2 : W);
    }
    ["slab-form", "slab-base", "slab-tex"].forEach(function (id) { $(id).setAttribute("d", path); });
    $("slab-tex").setAttribute("fill", "url(#f-" + finish.split(" ")[0] + ")");
    $("joints").setAttribute("d", joints);
    var by = y + D + 26, dx = x + W + 26;
    $("dim-w").setAttribute("d", "M" + x + " " + by + "h" + W + "M" + x + " " + (by - 8) + "v16M" + (x + W) + " " + (by - 8) + "v16");
    $("dim-d").setAttribute("d", "M" + dx + " " + y + "v" + D + "M" + (dx - 8) + " " + (y + D) + "h16");
    $("txt-w").setAttribute("x", 320); $("txt-w").setAttribute("y", by + 32); $("txt-w").textContent = w + " ft";
    $("txt-d").setAttribute("x", dx + 16); $("txt-d").setAttribute("y", y + D / 2); $("txt-d").textContent = d + " ft";

    var cubic = area * thick / 12;
    $("w-out").textContent = w + " ft"; $("d-out").textContent = d + " ft";
    $("d-row").hidden = shape === "half";
    $("area").textContent = Math.round(area).toLocaleString("en-US");
    $("yards").textContent = (cubic / 27).toFixed(1);
    $("bags").textContent = Math.ceil(cubic / .6).toLocaleString("en-US");
    var names = { half: "Half circle", rect: "Rectangle", ell: "L-shape" };
    summary = names[shape] + ", " + w + " by " + d + " ft, " + thick + " in thick, " + finish.toLowerCase() + " finish (about " + Math.round(area) + " sq ft)";
    $("plan-label").textContent = "Plan of your slab: " + summary;
  }
  form.addEventListener("input", draw);
  draw();
  $("use").addEventListener("click", function () { $("size").value = summary; });

  /* Message: opens the visitor's own email app. Nothing is sent from the page. */
  function body() {
    var bad = ["name", "reach"].filter(function (id) {
      var empty = !$(id).value.trim();
      $(id).setAttribute("aria-invalid", String(empty));
      return empty;
    });
    $("error").textContent = bad.length ? "Add your " + bad.map(function (b) { return b === "name" ? "name" : "phone number"; }).join(" and ") + " so Angel can get back to you." : "";
    if (bad.length) { $(bad[0]).focus(); return null; }
    return "Hi Angel,\n\nJob: " + $("job").value + "\nThere now: " + $("now").value + ($("size").value.trim() ? "\nSize and finish: " + $("size").value.trim() : "") + "\n\nName: " + $("name").value.trim() + "\nPhone: " + $("reach").value.trim();
  }
  $("note").addEventListener("submit", function (e) {
    e.preventDefault();
    var text = body();
    if (!text) return;
    location.href = "mailto:torreslavi1987@gmail.com?subject=" + encodeURIComponent("Concrete job: " + $("job").value) + "&body=" + encodeURIComponent(text);
    $("status").textContent = "Your email app should be open. If it isn’t, copy the text instead.";
  });
  $("copy").addEventListener("click", function () {
    var text = body();
    if (!text) return;
    var fail = function () { $("status").textContent = "Copying was blocked. Call (901) 219-3564 instead."; };
    if (!navigator.clipboard) { fail(); return; }
    navigator.clipboard.writeText(text).then(function () { $("status").textContent = "Copied. Paste it into an email to torreslavi1987@gmail.com."; }, fail);
  });
})();
