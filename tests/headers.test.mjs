// Response headers as the host will send them, computed from _headers with the same rules the host uses.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseHeadersFile, headersFor, ROOT } from "../tools/serve.mjs";
import { join } from "node:path";

const rules = parseHeadersFile(readFileSync(join(ROOT, "_headers"), "utf8"));
const at = (path) => headersFor(rules, path);

for (const path of ["/", "/dental/", "/demos/", "/memphis/", "/demos/jim-fields-plumbing/", "/assets/og-image.png", "/thanks/"]) {
  test(`baseline security headers on ${path}`, () => {
    const h = at(path);
    assert.equal(h["x-content-type-options"], "nosniff");
    assert.equal(h["referrer-policy"], "strict-origin-when-cross-origin");
    assert.match(h["permissions-policy"], /camera=\(\)/);
    assert.match(h["strict-transport-security"], /max-age=31536000/);
    assert.equal(h["cross-origin-opener-policy"], "same-origin");
  });
}

test("first-party pages get the strict CSP; demos (self-contained sites) do not", () => {
  for (const path of ["/", "/dental/", "/demos/", "/memphis/", "/text-back/", "/about/", "/faq/", "/privacy/", "/terms/", "/bail-bonds/", "/roofing/", "/thanks/", "/thanks/booking-agent/", "/thanks/website-check/", "/404.html"]) {
    const csp = at(path)["content-security-policy"];
    assert.ok(csp, `${path} has a CSP`);
    for (const d of ["default-src 'self'", "object-src 'none'", "base-uri 'self'", "frame-ancestors 'self'"]) assert.ok(csp.includes(d), `${path}: ${d}`);
    assert.ok(!/unsafe-eval/.test(csp) && !/style-src[^;]*unsafe-inline/.test(csp), "no unsafe-eval, no inline styles");
    assert.ok(!/script-src[^;]*unsafe-inline/.test(csp), `${path}: script-src must not allow 'unsafe-inline'`);
  }
  assert.equal(at("/demos/jim-fields-plumbing/")["content-security-policy"], undefined);
});

test("no header is accidentally doubled by overlapping rules", () => {
  for (const path of ["/assets/css/site.0123456789.css", "/assets/js/home.0123456789.js", "/assets/work/x.webp", "/assets/og-image.png", "/assets/logo-mark.svg", "/assets/fonts/inter-latin.woff2", "/demos/big-m-roofing/assets/a.png", "/"]) {
    const h = at(path);
    assert.ok((h["cache-control"] ?? "").split("max-age").length <= 2, `${path} cache-control doubled: ${h["cache-control"]}`);
    assert.ok(!/nosniff.*nosniff|same-origin.*same-origin|max-age=31536000.*max-age=31536000/.test(`${h["x-content-type-options"]} ${h["cross-origin-opener-policy"]} ${h["strict-transport-security"]}`), `${path} security header doubled`);
  }
});

test("hashed CSS and JS are immutable for a year; other assets for a week", () => {
  assert.match(at("/assets/css/site.0123456789.css")["cache-control"], /^public, max-age=31536000, immutable$/);
  assert.match(at("/assets/js/home.0123456789.js")["cache-control"], /^public, max-age=31536000, immutable$/);
  assert.match(at("/assets/work/x.webp")["cache-control"], /^public, max-age=604800$/);
});

test("static assets are cached", () => {
  assert.match(at("/assets/work/demo-big-m-roofing.webp")["cache-control"], /max-age=\d{6,}/);
  assert.match(at("/demos/big-m-roofing/assets/site.css")["cache-control"], /max-age=\d{6,}/);
});

test("header file parser follows the host's rules (joining, splats, removal)", () => {
  const r = parseHeadersFile("/a/*\n  X-One: 1\n  X-Two: a\n/a/b\n  X-Two: b\n  ! X-One\n");
  assert.deepEqual(headersFor(r, "/a/x"), { "x-one": "1", "x-two": "a" });
  assert.deepEqual(headersFor(r, "/a/b"), { "x-two": "a, b" });
});

test("every first-party page has the CSP, and nothing under /demos/ (each demo is a self-contained site) does", async () => {
  const { FIRST_PARTY } = await import("../tools/lib/pages.mjs");
  for (const path of FIRST_PARTY) assert.ok(at(path)["content-security-policy"], `${path} has the CSP`);
  for (const path of ["/demos/jim-fields-plumbing/", "/demos/summit-roofing/index.html", "/demos/summit-roofing/assets/site.css", "/assets/work/x.webp"]) {
    const h = at(path)["content-security-policy"];
    assert.ok(path.startsWith("/assets/") || !h, `${path} must not get the first-party CSP (it would block the demo's inline styles and fonts)`);
  }
  assert.ok(!at("/*")["content-security-policy"], "the CSP is never set on /*");
});

test("only the homepage may load the chat assistant, as a script and a connection and nothing else", async () => {
  const { FIRST_PARTY } = await import("../tools/lib/pages.mjs");
  const { origin } = JSON.parse(readFileSync(join(ROOT, "src/data/site.json"), "utf8")).chat;
  const allowing = (path) => at(path)["content-security-policy"].split(";").map((d) => d.trim()).filter((d) => d.split(" ").includes(origin)).map((d) => d.split(" ")[0]);
  assert.deepEqual(allowing("/"), ["script-src", "connect-src"]);
  for (const path of FIRST_PARTY.filter((p) => p !== "/")) {
    assert.deepEqual(allowing(path), [], path);
    assert.ok(!readFileSync(join(ROOT, path.endsWith("/") ? `${path}index.html` : path), "utf8").includes(origin), `${path} must not load the chat`);
  }
});
