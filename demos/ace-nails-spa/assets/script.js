(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var root = document.documentElement;

  /* Color tips. "light" shades get dark text so the page stays readable. */
  var shades = [
    ["Black cherry", "#7a1230"], ["Classic red", "#b80f24"], ["Coral", "#ff8069", 1], ["Hot pink", "#c4146a"],
    ["Ballet pink", "#f6cdd3", 1], ["Lilac", "#c9b3e0", 1], ["Grape", "#54256e"], ["Sky", "#a5cdea", 1],
    ["Navy", "#182a58"], ["Sage", "#b3c5a4", 1], ["Emerald", "#0c5743"], ["Espresso", "#43261d"]
  ];
  var shapes = {
    Square: "M-44 0H44V150Q44 200 0 200Q-44 200-44 150Z",
    Round: "M-44 44Q-44 0 0 0Q44 0 44 44V150Q44 200 0 200Q-44 200-44 150Z",
    Almond: "M-44 100Q-40 22 0-6Q40 22 44 100V150Q44 200 0 200Q-44 200-44 150Z",
    Coffin: "M-26-4H26L44 92V150Q44 200 0 200Q-44 200-44 150V92Z"
  };
  var shade = shades[0];
  var row = $("shade-row"), picker = $("picker");
  shades.forEach(function (s, i) {
    var label = document.createElement("label"), input = document.createElement("input"), dot = document.createElement("span");
    input.type = "radio"; input.name = "shade"; input.value = i; input.checked = i === 0;
    input.setAttribute("aria-label", s[0]);
    dot.style.background = s[1];
    label.append(input, dot); row.append(label);
  });
  function chosen(name) { return picker.querySelector("input[name=" + name + "]:checked").value; }
  function paint() {
    shade = shades[chosen("shade")];
    root.style.setProperty("--polish", shade[1]);
    root.style.setProperty("--on", shade[2] ? "#241318" : "#ffffff");
    var french = chosen("how") === "Pink & white";
    root.style.setProperty("--tip", french ? "#f3bfc4" : shade[1]);
    root.style.setProperty("--french", french ? 1 : 0);
    $("shade-name").textContent = shade[0];
    document.querySelectorAll(".tip-shape").forEach(function (p) { p.setAttribute("d", shapes[chosen("shape")]); });
  }
  picker.addEventListener("change", paint);
  paint();

  /* Visit list: kept in the page only, nothing is sent. */
  var look = null;
  var boxes = Array.prototype.slice.call(document.querySelectorAll("#menu-form input"));
  function items() {
    var list = boxes.filter(function (b) { return b.checked && !(look && look.how === b.value); })
      .map(function (b) { return { text: b.value, drop: function () { b.checked = false; } }; });
    if (look) list.unshift({ text: look.text, color: look.color, drop: function () {
      boxes.forEach(function (b) { if (b.value === look.how) b.checked = false; });
      look = null;
    } });
    return list;
  }
  function draw() {
    var ul = $("slip-items"), list = items();
    ul.textContent = "";
    list.forEach(function (item) {
      var li = document.createElement("li"), dot = document.createElement("i"), text = document.createElement("span"), x = document.createElement("button");
      if (item.color) dot.style.background = item.color;
      text.textContent = item.text;
      x.type = "button"; x.textContent = "Remove"; x.setAttribute("aria-label", "Remove " + item.text);
      x.addEventListener("click", function () { item.drop(); draw(); });
      li.append(dot, text, x); ul.append(li);
    });
    $("slip-empty").hidden = list.length > 0;
    $("count").textContent = "(" + list.length + ")";
    $("copy-status").textContent = "";
  }
  $("menu-form").addEventListener("change", function (e) {
    if (look && e.target.value === look.how && !e.target.checked) look = null;
    draw();
  });
  picker.addEventListener("submit", function (e) {
    e.preventDefault();
    if (look) boxes.forEach(function (b) { if (b.value === look.how) b.checked = false; });
    var how = chosen("how"), french = how === "Pink & white";
    look = { how: how, color: french ? "#f3bfc4" : shade[1], text: how + ", " + chosen("shape").toLowerCase() + (french ? "" : ", " + shade[0].toLowerCase()) };
    boxes.forEach(function (b) { if (b.value === how) b.checked = true; });
    draw();
    $("visit-list").scrollIntoView({ block: "center" });
  });
  $("copy").addEventListener("click", function () {
    var list = items(), status = $("copy-status");
    if (!list.length) { status.textContent = "Add something to the list first."; return; }
    var text = "Ace Nails & Spa, (901) 417-7543\n" + list.map(function (i) { return "- " + i.text; }).join("\n") + "\nDay: " + $("day").value;
    if (!navigator.clipboard) { status.textContent = "Copying isn’t available here. Take a screenshot instead."; return; }
    navigator.clipboard.writeText(text).then(function () { status.textContent = "List copied."; },
      function () { status.textContent = "Copying was blocked. Take a screenshot instead."; });
  });
  draw();

  /* Hours in Memphis time: Mon–Sat 9:30 AM–7 PM */
  var p = {};
  new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", weekday: "long", hour: "numeric", minute: "numeric", hourCycle: "h23" })
    .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
  var m = p.hour * 60 + +p.minute, sun = p.weekday === "Sunday", sat = p.weekday === "Saturday", text;
  if (!sun && m >= 570 && m < 1140) text = "open today until 7 PM";
  else if (!sun && m < 570) text = "opening today at 9:30 AM";
  else text = sat ? "closed until Monday at 9:30 AM" : "closed until tomorrow at 9:30 AM";
  document.querySelector("[data-open-status]").textContent = text;
  document.querySelectorAll("#hours tr").forEach(function (tr) {
    if (tr.cells[0].textContent === p.weekday) tr.className = "today";
  });
})();
