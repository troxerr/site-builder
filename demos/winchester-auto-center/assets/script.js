(function () {
  "use strict";
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function clock(m) {
    var h = Math.floor(m / 60), min = m % 60;
    return (h % 12 || 12) + (min ? ":" + String(min).padStart(2, "0") : "") + (h < 12 ? " AM" : " PM");
  }
  /* Open or closed right now, in Memphis time. data-hours: seven [open, close] pairs in minutes, Sunday first, null = closed. */
  document.querySelectorAll("[data-hours]").forEach(function (el) {
    var hours = JSON.parse(el.dataset.hours), parts = {};
    new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", weekday: "long", hour: "numeric", minute: "numeric", hourCycle: "h23" })
      .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    var day = DAYS.indexOf(parts.weekday), now = Number(parts.hour) * 60 + Number(parts.minute), today = hours[day];
    if (today && now >= today[0] && now < today[1]) { el.textContent = "Open now until " + clock(today[1]); return; }
    for (var i = 0; i < 8; i++) {
      var d = (day + i) % 7;
      if (hours[d] && (i > 0 || now < hours[d][0])) {
        el.textContent = "Closed now. Opens " + (i === 0 ? "today" : i === 1 ? "tomorrow" : DAYS[d]) + " at " + clock(hours[d][0]);
        return;
      }
    }
  });
  /* Turns the form into a message the visitor sends. Nothing leaves the page on its own. */
  document.querySelectorAll("form[data-message]").forEach(function (form) {
    var result = form.parentNode.querySelector(".result"), text = result.querySelector("textarea");
    var mail = result.querySelector("[data-mail]"), copy = result.querySelector("[data-copy]"), status = result.querySelector("[role=status]");
    function link() {
      if (mail) mail.href = "mailto:" + form.dataset.email + "?subject=" + encodeURIComponent(form.dataset.message) + "&body=" + encodeURIComponent(text.value);
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var lines = [], seen = {};
      new FormData(form).forEach(function (v, k) {
        v = String(v).trim();
        if (!v) return;
        if (seen[k] === undefined) { seen[k] = lines.length; lines.push(k + ": " + v); } else lines[seen[k]] += ", " + v;
      });
      text.value = lines.join("\n");
      status.textContent = "";
      link();
      form.hidden = true;
      result.hidden = false;
      result.querySelector("h2").focus();
    });
    text.addEventListener("input", link);
    result.querySelector("[data-edit]").addEventListener("click", function () {
      result.hidden = true;
      form.hidden = false;
      form.querySelector("input,select,textarea").focus();
    });
    copy.addEventListener("click", function () {
      function manual() { text.focus(); text.select(); status.textContent = "Message selected. Copy it from here."; }
      if (!navigator.clipboard) return manual();
      navigator.clipboard.writeText(text.value).then(function () { status.textContent = "Message copied."; }, manual);
    });
  });
})();
/* The form asks different questions for tires, repairs and used cars. */
(function () {
  "use strict";
  var ask = {
    "Tires": ["Your car: year, make and model", "Tire size, if you know it"],
    "A repair": ["Your car: year, make and model", "What's it doing?"],
    "A used car": ["What kind of car do you want?", "Your budget"]
  };
  document.querySelectorAll('input[name="I need"]').forEach(function (r) {
    function set() {
      document.getElementById("vl").textContent = ask[r.value][0];
      document.getElementById("ml").textContent = ask[r.value][1];
    }
    r.addEventListener("change", function () {
      var box = document.getElementById("m");
      if (r.value !== "Tires" && /^\d{3}\/\d{2}R\d{2}$/.test(box.value.trim())) box.value = "";
      set();
    });
    if (r.checked) set();
  });
})();
/* Tire size picker: writes the size on the sidewall and carries it into the form. */
(function () {
  "use strict";
  var w = document.getElementById("tw"), r = document.getElementById("tr"), m = document.getElementById("tm"), use = document.getElementById("usesize");
  function size() { return w.value + "/" + r.value + "R" + m.value; }
  function show() { document.getElementById("sizetext").textContent = size(); use.textContent = "Ask about " + size(); }
  [w, r, m].forEach(function (s) { s.addEventListener("change", show); });
  show();
  use.addEventListener("click", function () {
    var form = document.querySelector("form[data-message]"), tires = document.querySelector('input[name="I need"][value="Tires"]');
    if (form.hidden) document.querySelector("[data-edit]").click();
    tires.checked = true;
    tires.dispatchEvent(new Event("change"));
    document.getElementById("m").value = size();
    setTimeout(function () { document.getElementById("v").focus({ preventScroll: true }); }, 0);
  });
})();
