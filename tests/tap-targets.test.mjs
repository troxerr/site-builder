// On a phone, every standalone link, button and form field is at least 44px tall.
// Links inside running text are exempt (WCAG 2.2, 2.5.8 inline exception); the SMS checkbox is judged by its full-width label.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { FIRST_PARTY } from "../tools/lib/pages.mjs";
import { startEnv } from "./helpers.mjs";

let env;
before(async () => { env = await startEnv(); });
after(async () => { await env.close(); });

for (const page of FIRST_PARTY) {
  test(`tap targets are 44px tall on ${page} at 375px`, async () => {
    const p = await env.newPage({ width: 375 });
    await p.goto(env.site.url + page, { waitUntil: "networkidle" });
    await p.evaluate(() => document.querySelectorAll("details").forEach((d) => { d.open = true; }));
    const short = await p.evaluate(() => {
      const out = [];
      for (const el of document.querySelectorAll("a[href],button,input:not([type=hidden]):not([type=checkbox]):not([type=radio]),select,textarea,summary")) {
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden" || el.closest("[hidden]") || el.matches(".skip")) continue;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height || r.height >= 43.5) continue;
        const inText = el.tagName === "A" && cs.display === "inline" && [...el.parentNode.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
        if (!inText) out.push(`${el.tagName.toLowerCase()} "${(el.innerText || el.getAttribute("aria-label") || "").trim().slice(0, 30)}" is ${Math.round(r.height)}px`);
      }
      return out;
    });
    assert.deepEqual(short, [], "controls shorter than 44px");
    await p.context().close();
  });
}
