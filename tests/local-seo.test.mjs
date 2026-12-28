// Local SEO rules: one business entity that every page points at, the same service area everywhere, and footer links to the policies.
import { test } from "node:test";
import assert from "node:assert/strict";
import { FIRST_PARTY, CITIES } from "../tools/lib/pages.mjs";
import { read, jsonLd, SITE_URL } from "./helpers.mjs";

const ID = `${SITE_URL}/#business`;
const AREAS = ["Bartlett, TN", "Memphis, TN", "Germantown, TN", "Cordova, TN", "Arlington, TN", "Lakeland, TN", "Collierville, TN"];
const block = (page, type) => jsonLd(read(page)).find((b) => b["@type"] === type);
const names = (b) => b.areaServed.map((a) => { assert.equal(a["@type"], "City"); return a.name; });

test("the homepage defines the business once, serving all seven cities", () => {
  const b = block("/", "ProfessionalService");
  assert.equal(b["@id"], ID);
  assert.deepEqual(names(b).sort(), [...AREAS].sort());
  for (const p of FIRST_PARTY.filter((x) => x !== "/")) assert.ok(!block(p, "ProfessionalService"), `${p} describes the business again`);
});

test("service pages point at that business and carry their prices", () => {
  for (const [page, prices] of [["/dental/", 2], ["/text-back/", 2], ["/bail-bonds/", 1]]) {
    const s = block(page, "Service");
    assert.equal(s.provider["@id"], ID, page);
    assert.deepEqual(names(s).sort(), [...AREAS].sort(), page);
    const specs = [s.offers.priceSpecification].flat();
    assert.equal(specs.length, prices, page);
    assert.ok(specs.some((x) => x.unitCode === "MON"), `${page} has a monthly price`);
  }
  const roofing = block("/roofing/", "Service");
  assert.equal(roofing.provider["@id"], ID, "/roofing/");
  assert.deepEqual(names(roofing).sort(), [...AREAS].sort(), "/roofing/");
  for (const c of CITIES) assert.equal(block(`/${c}/`, "Service").provider["@id"], ID, c);
});

test("every page with visible questions has FAQ structured data", () => {
  for (const p of FIRST_PARTY) if (/<details[^>]*><summary/.test(read(p))) assert.ok(block(p, "FAQPage"), p);
});

test("every footer names Collierville and links both policies", () => {
  for (const p of FIRST_PARTY) {
    const footer = read(p).match(/<footer[\s\S]*<\/footer>/)[0];
    assert.ok(footer.includes("Collierville") && footer.includes('href="/privacy/"') && footer.includes('href="/terms/"'), p);
  }
});
