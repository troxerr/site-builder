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
/* Gear selector: moves the knob, shows the matching advice and fills in the form. */
(function () {
  "use strict";
  var radios = Array.from(document.querySelectorAll('input[name="gear"]')), knob = document.querySelector(".knob");
  function show() {
    var i = radios.findIndex(function (r) { return r.checked; });
    knob.style.setProperty("--i", i);
    document.querySelectorAll("[data-g]").forEach(function (el) { el.hidden = el.dataset.g !== radios[i].value; });
    document.getElementById("g").selectedIndex = i;
  }
  show();
  radios.forEach(function (r) { r.addEventListener("change", function () { knob.classList.add("moves"); show(); }); });
})();
