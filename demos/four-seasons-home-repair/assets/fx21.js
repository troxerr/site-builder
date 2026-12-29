/* Effects adapted from Magic UI components listed on 21st.dev (Marquee, Number Ticker, Magic Card, Border Beam,
   Shiny Button, Blur Fade). Copyright (c) Magic UI, MIT License:
   https://github.com/magicuidesign/magicui/blob/main/LICENSE.md
   Rewritten without React. The <script> tag's data-* attributes hold the selectors for each site.
   People who ask their device for less motion get the plain page. */
(function () {
  'use strict';
  var cfg = document.currentScript ? document.currentScript.dataset : {};
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function all(sel) { return sel ? Array.prototype.slice.call(document.querySelectorAll(sel)) : []; }
  function free(el, pseudo) { return getComputedStyle(el, pseudo).content === 'none'; }
  function rgb(color) { var m = (color || '').match(/[\d.]+/g); return m && /^rgb/.test(color) && (m.length < 4 || +m[3] > 0.5) ? m.slice(0, 3).map(Number) : null; }
  function light(c) { return (c[0] * 299 + c[1] * 587 + c[2] * 114) / 1000; }
  function ground(el) {
    for (; el; el = el.parentElement) { var c = rgb(getComputedStyle(el).backgroundColor); if (c) return c; }
    return [255, 255, 255];
  }
  function anchor(el) { if (getComputedStyle(el).position === 'static') el.style.position = 'relative'; }
  // Runs once, the first time each element is on screen
  function onView(els, margin, run) {
    var left = els.slice(), timer;
    function go(el, i) {
      var at = left.indexOf(el);
      if (at < 0) return;
      left.splice(at, 1); io.unobserve(el); run(el, i);
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e, i) { if (e.isIntersecting) go(e.target, i); });
    }, { rootMargin: margin });
    els.forEach(function (el) { io.observe(el); });
    // A fast scroll or a jump link can pass an element before the observer reports it
    addEventListener('scroll', function () {
      if (!left.length) return;
      clearTimeout(timer);
      timer = setTimeout(function () {
        left.filter(function (el) { return el.getClientRects().length && el.getBoundingClientRect().bottom < 0; }).forEach(function (el) { go(el, 0); });
      }, 120);
    }, { passive: true });
  }

  /* Marquee */
  all(cfg.marquee).forEach(function (row) {
    var strip = row.parentElement;
    if (!strip || row.children.length < 2) return;
    var last = row.lastElementChild, sep = row.querySelector('i');
    if (sep && last.tagName !== 'I') row.appendChild(sep.cloneNode(true));
    Array.prototype.forEach.call(row.querySelectorAll('i'), function (i) { i.setAttribute('aria-hidden', 'true'); });
    var items = Array.prototype.slice.call(row.children), clones = [], paused = false;
    strip.removeAttribute('aria-hidden');
    var bg = ground(strip);
    strip.style.setProperty('--fx-strip-bg', 'rgb(' + bg.join(',') + ')');
    strip.classList.add('fx-strip'); row.classList.add('fx-row');
    function copy() {
      items.forEach(function (it) { var c = it.cloneNode(true); c.setAttribute('aria-hidden', 'true'); row.appendChild(c); clones.push(c); });
    }
    function lay() {
      clones.forEach(function (c) { c.remove(); }); clones = [];
      copy(); copy();
      // Two copies apart, so the first item's missing divider never shows a jump
      var period = clones[items.length].getBoundingClientRect().left - clones[0].getBoundingClientRect().left;
      if (period < 40) return;
      var need = Math.ceil(strip.clientWidth / period) + 2;
      for (var n = 2; n < need; n++) copy();
      row.style.setProperty('--fx-period', period + 'px');
      row.style.setProperty('--fx-time', Math.round(period / 38) + 's');
    }
    lay();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(lay);
    var width = innerWidth, timer;
    addEventListener('resize', function () { if (innerWidth === width) return; width = innerWidth; clearTimeout(timer); timer = setTimeout(lay, 150); });
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'fx-pause';
    btn.setAttribute('aria-label', 'Pause moving text');
    btn.innerHTML = '<svg class="fx-stop" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1h3v10H2zM7 1h3v10H7z"/></svg><svg class="fx-play" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z"/></svg>';
    btn.addEventListener('click', function () {
      paused = !paused; strip.classList.toggle('fx-paused', paused);
      btn.setAttribute('aria-label', paused ? 'Play moving text' : 'Pause moving text');
    });
    strip.appendChild(btn);
  });

  /* Shiny Button */
  var buttons = all(cfg.shine).filter(function (el) {
    var s = getComputedStyle(el), c = rgb(s.backgroundColor);
    if (!c || s.backgroundImage !== 'none') return false;
    el.style.setProperty('--fx-sheen', light(c) > 200 ? 'rgba(0,0,0,.1)' : 'rgba(255,255,255,.3)');
    el.classList.add('fx-shine');
    return true;
  });
  onView(buttons, '0px 0px -10% 0px', function (el) { setTimeout(function () { el.classList.add('fx-shine-run'); }, 500); });

  /* Border Beam, in the site's own button color when that shows up on the card */
  var tones = buttons.map(function (b) { return rgb(getComputedStyle(b).backgroundColor); });
  var beams = all(cfg.beam).filter(function (el) {
    var side = free(el, '::after') ? 'after' : free(el, '::before') ? 'before' : '';
    if (!side) return false;
    var base = light(ground(el));
    var tone = tones.filter(function (c) { return c && Math.abs(light(c) - base) > 60; })[0];
    if (tone) el.style.setProperty('--fx-beam', 'rgb(' + tone.join(',') + ')');
    anchor(el); el.classList.add('fx-beam-' + side);
    return true;
  });
  onView(beams, '0px 0px -25% 0px', function (el) { el.classList.add('fx-beam-run'); });

  /* Magic Card, for devices with a mouse */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    all(cfg.cards).forEach(function (el) {
      if (beams.indexOf(el) > -1) return;
      if (getComputedStyle(el).backgroundImage === 'none') el.classList.add('fx-card');
      var side = free(el, '::after') ? 'after' : free(el, '::before') ? 'before' : '';
      if (side) { anchor(el); el.classList.add('fx-edge-' + side); }
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--fx-x', (e.clientX - r.left) + 'px');
        el.style.setProperty('--fx-y', (e.clientY - r.top) + 'px');
      });
      el.addEventListener('pointerleave', function () { el.style.removeProperty('--fx-x'); el.style.removeProperty('--fx-y'); });
    });
  }

  /* Number Ticker: always ends on the exact text that was in the page */
  var numbers = all(cfg.numbers).filter(function (el) { return el.childElementCount === 0 && /^\s*\d+(\.\d+)?/.test(el.textContent); });
  onView(numbers, '0px 0px -8% 0px', function (el) {
    var full = el.textContent, m = full.match(/^(\s*)(\d+(?:\.(\d+))?)([\s\S]*)$/);
    var end = parseFloat(m[2]), places = (m[3] || '').length, start = null;
    el.style.fontVariantNumeric = 'tabular-nums';
    function tick(now) {
      if (start === null) start = now;
      var p = Math.min(1, (now - start) / 1100);
      el.textContent = p < 1 ? m[1] + (end * (1 - Math.pow(1 - p, 4))).toFixed(places) + m[4] : full;
      if (p < 1) requestAnimationFrame(tick); else el.style.fontVariantNumeric = '';
    }
    requestAnimationFrame(tick);
  });

  /* Blur Fade: only for things that start below the screen */
  var fades = all(cfg.fade).filter(function (el) {
    return el.getBoundingClientRect().top > innerHeight && getComputedStyle(el).opacity === '1' && !el.closest('[hidden]');
  });
  fades = fades.filter(function (el) { return !fades.some(function (o) { return o !== el && o.contains(el); }); });
  fades.forEach(function (el) { el.classList.add('fx-wait'); });
  onView(fades, '0px 0px -40px 0px', function (el, i) {
    el.animate([{ opacity: 0, translate: '0 16px', filter: 'blur(6px)' }, { opacity: 1, translate: '0 0', filter: 'blur(0)' }],
      { duration: 500, delay: Math.min(i, 5) * 70, easing: 'ease-out', fill: 'backwards' });
    el.classList.remove('fx-wait');
  });
})();
