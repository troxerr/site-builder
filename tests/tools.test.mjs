// The free tools: the arithmetic, and what a visitor sees when they use each page.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { missedCalls, quoteRange, grade } from "../src/js/estimates.js";
import { startEnv } from "./helpers.mjs";

let env;
before(async () => { env = await startEnv(); });
after(async () => { await env.close(); });
const open = async (path) => { const p = await env.newPage(); await p.goto(env.site.url + path); return p; };
const set = (p, id, value) => p.locator(id).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event("input", { bubbles: true })); }, String(value));

test("estimates follow the visitor's numbers", () => {
  assert.deepEqual(missedCalls({ calls: 5, value: 1500, rate: 30 }), { month: 9750, year: 117000 });
  assert.equal(quoteRange("fence", 150, 28, 0), "$4,200 to $4,956");
  assert.equal(quoteRange("roof", 2200, 4.5, 1), "$9,900 to $11,385");
  assert.equal(quoteRange("hvac", 2000, 6800, 1), "$7,500 to $8,700");
  assert.equal(quoteRange("hvac", 800, 6800, 1), "$6,800 to $7,888", "small homes are not priced below the base");
  assert.match(grade(7), /^1 item missing/);
});

test("missed-call calculator updates its labels and totals", async () => {
  const p = await open("/missed-call-calculator/");
  assert.equal(await p.textContent("#year-total"), "$117,000");
  await set(p, "#calls", 10);
  await set(p, "#close-rate", 50);
  assert.equal(await p.textContent("#calls-out"), "10");
  assert.equal(await p.textContent("#close-rate-out"), "50%");
  assert.equal(await p.textContent("#year-total"), "$390,000");
  assert.equal(await p.textContent("#month-total"), "$32,500");
  await p.context().close();
});

test("website checklist counts ticks both ways", async () => {
  const p = await open("/website-grader/");
  for (let i = 1; i <= 8; i++) await p.check(`#check-${i}`);
  assert.equal(await p.textContent("#grade-score"), "8 of 8");
  await p.uncheck("#check-3");
  assert.equal(await p.textContent("#grade-score"), "7 of 8");
  await p.context().close();
});

test("quote demo switches trades and keeps each trade's choices", async () => {
  const p = await open("/quote-generator/");
  await p.selectOption("#fence-second", "250");
  assert.equal(await p.textContent("#quote-total"), "$4,450 to $5,251");
  await p.click("button[data-trade=roof]");
  assert.equal(await p.isVisible("#fence-size"), false);
  assert.equal(await p.textContent("#quote-total"), "$9,900 to $11,385");
  await set(p, "#roof-size", 3000);
  assert.equal(await p.textContent("#roof-size-out"), "3,000 sq ft");
  await p.click("button[data-trade=fence]");
  assert.equal(await p.textContent("#quote-total"), "$4,450 to $5,251");
  await p.context().close();
});

/** Opens the checklist page with the form provider replaced by a stand-in that records what would be sent. */
async function checkPage(reply) {
  const sent = [];
  const p = await env.newPage({ route: (context) => context.route("https://api.web3forms.com/**", (route) => {
    sent.push(Object.fromEntries([...route.request().postData().matchAll(/name="([^"]+)"\r\n\r\n([^\r]*)/g)].map((m) => [m[1], m[2]])));
    return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(reply) });
  }) });
  await p.goto(env.site.url + "/website-grader/");
  return { p, sent };
}

test("website check form needs both fields, sends only them, and lands on its own thanks page", async () => {
  const { p, sent } = await checkPage({ success: true });
  await p.check("#check-1");
  await p.click("#contact-form button[type=submit]");
  await p.fill("#contact-form [name=website]", "taylorroofing.com");
  await p.fill("#contact-form [name=email]", "not-an-email");
  await p.click("#contact-form button[type=submit]");
  assert.equal(sent.length, 0, "nothing is sent until both fields are valid");
  await p.fill("#contact-form [name=email]", "owner@business.test");
  await p.click("#contact-form button[type=submit]");
  await p.waitForURL(/\/thanks\/website-check\/$/);
  assert.equal(sent.length, 1);
  assert.deepEqual(Object.keys(sent[0]).sort(), ["access_key", "email", "from_name", "subject", "website"], "the ticks are not sent");
  assert.equal(sent[0].subject, "Website check request: taylorroofing.com");
  assert.ok(sent[0].access_key);
  await p.context().close();
});

test("website check form: a failed send keeps what was typed and offers another way", async () => {
  const { p } = await checkPage({ success: false, message: "nope" });
  await p.fill("#contact-form [name=website]", "taylorroofing.com");
  await p.fill("#contact-form [name=email]", "owner@business.test");
  await p.click("#contact-form button[type=submit]");
  await p.locator("#form-status a[href^='mailto:']").waitFor();
  assert.equal(await p.inputValue("#contact-form [name=website]"), "taylorroofing.com");
  assert.equal(await p.locator("#contact-form button[type=submit]").isEnabled(), true);
  await p.context().close();
});
