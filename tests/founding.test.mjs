// The founding-client deal is one number in src/data/site.json. Render the site with 3, 1 and 0 spots left and check every page agrees.
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { ROOT } from "../tools/serve.mjs";

function render(spots, intake = spots, showSpots = true) {
  const code = `const { renderPages } = await import("./tools/build.mjs"); console.log(JSON.stringify(Object.fromEntries(renderPages().map((p) => [p.path, p.html]))));`;
  return JSON.parse(execFileSync("node", ["--input-type=module", "-e", code], { cwd: ROOT, env: { ...process.env, FOUNDING_SPOTS: String(spots), SHOW_SPOTS: showSpots ? "1" : "0", FOUNDING_INTAKE_SPOTS: String(intake) }, maxBuffer: 64 * 1024 * 1024 }));
}
const count = (s, re) => (s.match(re) || []).length;
const CITY = ["/memphis/", "/germantown/", "/cordova/", "/arlington/", "/lakeland/"];

for (const spots of [3, 1]) {
  test(`${spots} spots left: shown on the homepage and demos page, founding prices and plan names everywhere`, () => {
    const pages = render(spots, 0), label = `${spots} of 3 spots left`;
    assert.equal(count(pages["/"], new RegExp(label, "g")), 2, "homepage hero + banner");
    assert.ok(pages["/"].includes('id="founding"'));
    assert.ok(pages["/"].includes('data-plan="Starter ($200 founding price)"'));
    assert.ok(pages["/"].includes("<option>Business ($1,395 founding price)</option>"));
    assert.ok(pages["/"].includes("from $200,") && pages["/"].includes('"price":"200"') && pages["/memphis/"].includes("from $200."), "Starter founding price in the search text and data");
    assert.ok(pages["/demos/"].includes("Founding-client deal"));
    for (const c of CITY) { assert.ok(pages[c].includes(label), c); assert.ok(pages[c].includes("<s class=") || pages[c].includes("$750 ($200 for the first 3 clients)"), `${c} shows the regular price, struck through or in words`); }
  });
}

test("0 spots left: the deal disappears everywhere and regular prices return", () => {
  const pages = render(0);
  for (const [path, html] of Object.entries(pages)) {
    assert.ok(!/founding/i.test(html), `${path} still mentions the founding deal`);
    assert.ok(!/spots left/i.test(html), `${path} still shows spots left`);
  }
  assert.ok(pages["/"].includes("<option>Starter ($750)</option>") && pages["/"].includes("<option>Business ($1,495)</option>"));
  assert.ok(pages["/"].includes('data-plan="Starter ($750)"'));
  for (const c of CITY) assert.ok(!pages[c].includes("<s class="), c);
  for (const [path, html] of Object.entries(pages)) assert.ok(!html.includes("$200") && !html.includes("{{STARTER"), `${path} still shows the $200 price`);
  assert.ok(pages["/"].includes("from $750,") && pages["/"].includes('"price":"750"'));
});

test("bail-bond assistant offer has its own counter: 3 and 1 show $147, 0 shows plain $197", () => {
  for (const spots of [3, 1]) {
    const pages = render(0, spots), page = pages["/bail-bonds/"];
    assert.ok(page.includes(`${spots} of 3 spots left`) && page.includes("$147") && page.includes("$197"), `intake ${spots}`);
    assert.ok(pages["/"].includes("$147"), "homepage card shows the founding price");
    assert.ok(!/founding/i.test(pages["/dental/"]), "website deal at 0 stays hidden");
  }
  const pages = render(3, 0);
  assert.ok(!/founding|\$147|spots left/i.test(pages["/bail-bonds/"]), "bail-bonds page has no founding text at 0");
  assert.ok(pages["/bail-bonds/"].includes("$197") && !pages["/"].includes("$147"));
  assert.ok(pages["/"].includes("Founding-client deal"), "website deal unaffected");
});

test("every dollar amount on a page matches src/data/site.json", () => {
  const { site } = { site: JSON.parse(execFileSync("cat", ["src/data/site.json"], { cwd: ROOT, encoding: "utf8" })) };
  const P = site.pricing, F = site.founding;
  const allowed = new Set([P.starter, P.business, P.businessPro, P.care, P.careMax, P.textback, P.textbackSetup, P.chatbot, P.chatbotMonthly, P.agent.setup, P.agent.monthly, F.discount, F.starterPrice, P.business - F.discount, P.businessPro - F.discount, P.textback * 12, P.intake.monthly, P.intake.founding, 10, 12, 2600, 0] // 10-12 = yearly domain fee paid to the registrar; 2600 = the dental calculator's starting output (dental.js recalculates it)
    .map((n) => "$" + n.toLocaleString("en-US")));
  const pages = render(site.founding.spotsLeft);
  for (const path of ["/", "/dental/", "/bail-bonds/", "/roofing/", ...CITY, "/demos/"]) {
    const text = pages[path].replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
    const strays = [...new Set((text.match(/\$\d[\d,]*\d|\$\d/g) || []).filter((m) => !allowed.has(m)))];
    assert.deepEqual(strays, [], `${path} shows amounts that aren't in site.json`);
  }
});

test("the spots-left counter is hidden by default, but the founding terms stay", () => {
  const pages = render(3, 3, false);
  for (const [path, html] of Object.entries(pages)) assert.ok(!/spots left/i.test(html), `${path} shows a spots-left counter`);
  assert.ok(pages["/"].includes('id="founding"') && pages["/"].includes("Founding-client deal"), "home keeps the founding terms");
  assert.ok(pages["/"].includes("$100 off") && pages["/memphis/"].includes("Founding-client deal"));
  assert.ok(pages["/bail-bonds/"].includes("$147"), "bail-bond founding price stays");
  assert.ok(JSON.parse(execFileSync("cat", ["src/data/site.json"], { cwd: ROOT, encoding: "utf8" })).founding.showSpotsLeft === false, "site.json ships with the counter off");
});
