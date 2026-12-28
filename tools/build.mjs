#!/usr/bin/env node
// Builds the site. Run from the repo root: `npm run build`.
//   src/pages/*.mjs + src/data/*.json + src/partials/*  →  index.html, dental/, demos/, five city pages, thanks pages, 404.html
//   src/css  →  ONE stylesheet for every first-party page, content-hashed: assets/css/site.<hash>.css
//   src/js   →  small bundles, content-hashed: assets/js/<name>.<hash>.js
//   sitemap.xml is generated from the pages marked `indexable`; a page's <lastmod> moves only when its content changes.
// The generated files are committed (Cloudflare deploys the repo root as is); CI runs `npm run build:check` to be sure they're current.
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as esbuild from "esbuild";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = (...p) => join(ROOT, "src", ...p);
const ui = await import(pathToFileURL(src("lib/ui.mjs")));
const { head, structuredData, SITE_URL } = await import(pathToFileURL(src("lib/head.mjs")));
const { default: home } = await import(pathToFileURL(src("pages/home.mjs")));
const { default: dental, dentalFaqs } = await import(pathToFileURL(src("pages/dental.mjs")));
const { default: bailBonds, intakeFaqs, homeCard: intakeCard } = await import(pathToFileURL(src("pages/bail-bonds.mjs")));
const { default: roofing, roofingFaqs } = await import(pathToFileURL(src("pages/roofing.mjs")));
const { default: city, cityFaqs } = await import(pathToFileURL(src("pages/city.mjs")));
const { default: demosPage } = await import(pathToFileURL(src("pages/demos.mjs")));
const { default: textBack } = await import(pathToFileURL(src("pages/text-back.mjs")));
const { default: about } = await import(pathToFileURL(src("pages/about.mjs")));
const { default: faqPage } = await import(pathToFileURL(src("pages/faq.mjs")));
const { missedCallCalculator, websiteGrader, quoteGenerator } = await import(pathToFileURL(src("pages/tools.mjs")));
const { notFound, thanks, thanksAgent } = await import(pathToFileURL(src("pages/simple.mjs")));
const { privacy, smsTerms } = await import(pathToFileURL(src("pages/policies.mjs")));
const { site, cities, areas, demos, publicDemos, testimonials, clientExamples, aboutPhoto, faqEntries, homeFaqEntries, faqDetails, founding, planOptions, attr, demoHomeCard } = ui;

// Contact details come from src/data/site.json only: partials use {{EMAIL}}, {{PHONE}} and {{PHONE_TEL}}.
const partial = (name) => readFileSync(src("partials", name), "utf8").trimEnd()
  .replaceAll("{{EMAIL}}", site.email).replaceAll("{{PHONE_TEL}}", site.phone.tel).replaceAll("{{PHONE}}", site.phone.display);
const sprite = partial("sprite.svg").replace("</svg>", `  ${partial("dental-sprite-extras.svg")}\n</svg>`);
const spriteFor = (p) => (p.sprite === "dental" ? sprite : partial("sprite.svg"));
const BEACON = `<!-- Cloudflare Web Analytics: cookieless page views -->\n<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${site.beaconToken}"}'></script>`;

// The chat assistant (a separate Worker). A page that loads it needs its address in that page's policy in _headers.
const CHAT = `<script defer src="${site.chat.origin}/widget.js" data-client="${site.chat.client}" data-bottom-bar=".mobile-bar"></script>`;

// ---------- the pages ----------
const FOUNDING_ATTR = (key) => `data-plan="${attr(founding.plan(key))}"`;
const money = ui.money;

/** What every page template can use. */
function context(p) {
  const scripts = [`<script defer src="{{JS:site}}"></script>`, p.js && `<script defer src="{{JS:${p.js}}}"></script>`, p.chat && CHAT, BEACON].filter(Boolean).join("\n");
  const top = `${spriteFor(p)}\n<a class="skip" href="#main">Skip to content</a>\n${partial(p.sprite === "dental" ? "dental-header.html" : "header.html")}`;
  const bar = p.bar === false ? "" : partial(p.barFile ?? (p.sprite === "dental" ? "dental-mobile-bar.html" : "mobile-bar.html"));
  const bottom = `${partial("footer.html")}\n\n${bar}`;
  const c = {
    reply: site.replyTime,
    head: head(p), top, bottom, scripts,
    founding: { hero: founding.hero(), banner: founding.banner() },
    foundingNote: (cls) => founding.cityNote(cls),
    card: { starter: founding.card("starter"), business: founding.card("business"), businessPro: founding.card("businessPro") },
    attr: { starter: FOUNDING_ATTR("starter"), business: FOUNDING_ATTR("business"), businessPro: FOUNDING_ATTR("businessPro") },
    planOptions: planOptions(), faqItems: faqDetails(homeFaqEntries(), { indent: "        " }), faqAllItems: faqDetails(faqEntries(), { indent: "        " }),
    intakeCard: intakeCard(), testimonials: testimonials() + clientExamples(), aboutPhoto: aboutPhoto(),
    demoPool: publicDemos.filter((d) => d.home).sort((a, b) => a.home.order - b.home.order).map(demoHomeCard).join("\n"), demoCount: publicDemos.length,
  };
  c.shell = (body) => `${c.head}\n<body class="bg-slate-950 font-sans text-white antialiased selection:bg-blue-600 selection:text-white">\n${c.top}\n${body}\n${c.bottom}\n\n${c.scripts}\n</body>\n</html>\n`;
  return c;
}

const mkPage = (p) => ({ ...p, html: (p.render)(context(p)) });

const defs = [
  { path: "/", out: "index.html", js: "home", chat: true, indexable: true, render: home,
    title: "Bartlett Website Design | Free Working Draft Before You Pay",
    description: `See a free working draft before you pay. Web design for small businesses in Bartlett and the Mid-South. One page from ${money(ui.starterPrice())}, five pages for ${money(site.pricing.business)}.`,
    ogTitle: "Bartlett Website Design · Websites and missed-call text-back",
    ogDescription: "Fast websites and instant text-back for Bartlett and Memphis businesses. See a free working draft before you pay.",
    ld: structuredData.home() },
  { path: "/dental/", out: "dental/index.html", js: "dental", sprite: "dental", indexable: true, render: dental,
    title: "Missed-Call Text-Back for Dental Offices | Bartlett, TN",
    description: `Your dental office misses a call. The caller gets a text within a minute and can book an open time. ${money(site.pricing.agent.setup)} setup, then ${money(site.pricing.agent.monthly)} a month.`,
    ogTitle: "Missed calls, booked · for dental offices",
    ogDescription: "Missed calls get a text back within a minute and are booked into your schedule. Anything urgent goes straight to your team.",
    ogImage: "/assets/og-dental.png", ld: structuredData.dental(dentalFaqs()) },
  { path: "/bail-bonds/", out: "bail-bonds/index.html", js: "bail-bonds", barFile: "bail-bonds-mobile-bar.html", indexable: true, render: bailBonds,
    title: "Answering Service for Bail Bond Offices | 14-Day Free Trial",
    description: `An AI assistant answers after-hours calls for Memphis-area bail bond offices and texts you the lead. Free for ${ui.intake.trialDays} days, then ${money(ui.intake.price())} a month.`,
    ogTitle: "Every after-hours call, answered in seconds · for bail bond offices",
    ogDescription: "An AI intake assistant that answers when you can't, collects the details and sends the lead to you. Try it free for 14 days.",
    ld: structuredData.intake(intakeFaqs()) },
  { path: "/roofing/", out: "roofing/index.html", indexable: true, render: roofing,
    title: "Roofing Company Websites in Memphis | Free Draft First",
    description: `Websites for Memphis-area roofers: storm calls, ballpark prices and inspection requests. Free working draft in 2-3 days, then from ${money(ui.starterPrice())} one time.`,
    ld: structuredData.roofing(roofingFaqs()) },
  { path: "/demos/", out: "demos/index.html", js: "demos", indexable: true, render: demosPage,
    title: "Live Website Demos to Try | Bartlett Website Design",
    description: "Try ten live demos: roofing, home building, tree care, truck repair, tire service, a salon, a restaurant and more. Get a free working draft of yours first." },
  { path: "/text-back/", out: "text-back/index.html", js: "text-back", indexable: true, render: textBack, ld: structuredData.textBack(),
    title: "Missed-Call Text-Back | Bartlett Website Design",
    description: `When you can't answer, your caller gets a text and their reply goes to your team. ${money(site.pricing.textbackSetup)} setup, then ${money(site.pricing.textback)}/month, month to month.`,
    ogTitle: "Missed-call text-back · Bartlett Website Design", ogDescription: "Missed callers get a text back and their replies reach your team. Month to month, no long-term contract." },
  { path: "/about/", out: "about/index.html", indexable: true, render: about,
    title: "About Austin | Bartlett Website Design",
    description: "Austin builds custom websites for Bartlett and Memphis-area small businesses. Meet the designer and see how domain and file ownership works." },
  { path: "/faq/", out: "faq/index.html", indexable: true, render: faqPage, ld: structuredData.faq(),
    title: "Website Design FAQ | Bartlett Website Design",
    description: "Answers to common questions about free drafts, pricing, domain ownership, hosting, changes after launch and missed-call text-back." },
  { path: "/missed-call-calculator/", out: "missed-call-calculator/index.html", js: "missed-call-calculator", indexable: true, render: missedCallCalculator,
    title: "Missed-Call Cost Calculator | Bartlett Website Design",
    description: "Free calculator for contractors and local businesses: enter your job value, missed calls and close rate to see what missed calls could be worth." },
  { path: "/website-grader/", out: "website-grader/index.html", js: "website-grader", indexable: true, render: websiteGrader,
    title: "Free Website Checklist | Bartlett Website Design",
    description: "Score your local business website against eight basics, from tap-to-call and reviews to photos of your own work. Free, with nothing to sign up for." },
  { path: "/quote-generator/", out: "quote-generator/index.html", js: "quote-generator", indexable: true, render: quoteGenerator,
    title: "Quote Estimator Demo for Contractors | Bartlett Website Design",
    description: "Try a sample online quote estimator for fencing, roofing and HVAC, and see how one could work on your contractor website with your own prices." },
  ...Object.entries(cities).map(([slug, ct]) => ({
    path: `/${slug}/`, out: `${slug}/index.html`, indexable: true, title: ct.title, description: ct.desc,
    render: (c) => city(c, slug, ct), ld: structuredData.city(slug, ct, cityFaqs(ct)),
  })),
  { path: "/privacy/", out: "privacy/index.html", indexable: true, render: privacy,
    title: "Privacy Policy | Bartlett Website Design", description: "How Bartlett Website Design handles website inquiries, mobile numbers, and SMS consent." },
  { path: "/terms/", out: "terms/index.html", indexable: true, render: smsTerms,
    title: "SMS Terms | Bartlett Website Design", description: "Terms for optional missed-call follow-up texts, including how to opt in, get help, and stop messages." },
  { path: "/thanks/", out: "thanks/index.html", robots: "noindex", bar: false, render: thanks, title: "Thanks | Bartlett Website Design", description: "Your free draft request was sent." },
  { path: "/thanks/booking-agent/", out: "thanks/booking-agent/index.html", robots: "noindex", bar: false, render: thanksAgent, title: "Thanks | Bartlett Website Design", description: "Your booking agent request was sent." },
  { path: "/404.html", out: "404.html", robots: "noindex", render: notFound, title: "Page not found | Bartlett Website Design", description: "That page doesn't exist. See live website demos or get a free draft of your site." },
];

/** All pages as { path, out, html } with {{CSS}} and {{JS:name}} placeholders still in place. */
export function renderPages() {
  return defs.map(mkPage);
}

// ---------- assets ----------
const sha = (buf) => createHash("sha256").update(buf).digest("hex").slice(0, 10);
const TAILWIND = join(ROOT, "node_modules/.bin/tailwindcss");

function buildCss(pages) {
  const tmp = mkdtempSync(join(tmpdir(), "site-css-"));
  try {
    const files = pages.map((p, i) => { const f = join(tmp, `p${i}.html`); writeFileSync(f, p.html); return f; });
    const out = join(tmp, "out.css");
    execFileSync(TAILWIND, ["-c", src("css/tailwind.config.js"), "-i", src("css/input.css"), "-o", out, "--minify"],
      { stdio: ["ignore", "ignore", "pipe"], env: { ...process.env, SITE_CONTENT: [...files, join(src("js"), "*.js")].join(",") } });
    // The editorial layer is bundled into the same fingerprinted stylesheet.
    const editorial = esbuild.transformSync(readFileSync(src("css/editorial.css"), "utf8"), { loader: "css", minify: true }).code;
    return Buffer.concat([readFileSync(out), Buffer.from(editorial)]);
  } finally { rmSync(tmp, { recursive: true, force: true }); }
}

async function buildJs() {
  const contact = { phone: site.phone.display, tel: site.phone.tel, email: site.email };
  const res = await esbuild.build({
    entryPoints: Object.fromEntries(["site", "home", "dental", "demos", "bail-bonds", "text-back", "missed-call-calculator", "website-grader", "quote-generator"].map((n) => [n, src("js", `${n}.js`)])),
    tsconfigRaw: {}, // ignore any tsconfig.json in a parent folder, so every machine builds the same files as CI
    bundle: true, minify: true, format: "iife", target: "es2019", write: false, outdir: "out", legalComments: "none",
    define: { __CONTACT__: JSON.stringify(contact), __REPLY__: JSON.stringify(site.replyTime) },
  });
  return Object.fromEntries(res.outputFiles.map((f) => [f.path.split("/").pop().replace(/\.js$/, ""), Buffer.from(f.contents)]));
}

// ---------- output ----------
const written = new Set();
function write(rel, data) {
  const file = join(ROOT, rel), buf = Buffer.isBuffer(data) ? data : Buffer.from(data);
  written.add(rel);
  if (existsSync(file) && readFileSync(file).equals(buf)) return;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, buf);
}

function sweep(dir, pattern) {
  const abs = join(ROOT, dir);
  if (!existsSync(abs)) return;
  for (const f of readdirSync(abs)) if (pattern.test(f) && !written.has(`${dir}/${f}`)) rmSync(join(abs, f));
}

const lastmodFile = src("data/lastmod.json");
function sitemap(pages) {
  const prev = existsSync(lastmodFile) ? JSON.parse(readFileSync(lastmodFile, "utf8")) : {};
  const next = {}, today = process.env.SOURCE_DATE || new Date().toISOString().slice(0, 10);
  for (const p of pages.filter((x) => x.indexable)) {
    const fingerprint = sha(p.html); // before asset names are filled in, so a CSS rebuild alone doesn't touch every date
    next[p.path] = prev[p.path]?.hash === fingerprint ? prev[p.path] : { hash: fingerprint, date: today };
  }
  writeFileSync(lastmodFile, JSON.stringify(next, null, 2) + "\n");
  const urls = Object.entries(next).map(([path, v]) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n    <lastmod>${v.date}</lastmod>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

/** security.txt is generated so the contact address is the one value in site.json. */
function securityTxt() {
  return `Contact: mailto:${site.email}\nExpires: ${site.securityTxtExpires}\nPreferred-Languages: en\nCanonical: ${SITE_URL}/.well-known/security.txt\n`;
}

export async function build() {
  const pages = renderPages();
  const css = buildCss(pages), js = await buildJs();
  const cssPath = `/assets/css/site.${sha(css)}.css`;
  const jsPaths = Object.fromEntries(Object.entries(js).map(([n, buf]) => [n, `/assets/js/${n}.${sha(buf)}.js`]));
  write(cssPath.slice(1), css);
  for (const [n, buf] of Object.entries(js)) write(jsPaths[n].slice(1), buf);
  const sitemapXml = sitemap(pages);
  for (const p of pages) {
    write(p.out, p.html.replace("{{CSS}}", cssPath).replace(/\{\{JS:([\w-]+)\}\}/g, (_, n) => jsPaths[n]));
  }
  write("sitemap.xml", sitemapXml);
  write(".well-known/security.txt", securityTxt());
  sweep("assets/css", /^site\..*\.css$/);
  sweep("assets/js", /\.js$/);
  console.log(`Built ${pages.length} pages, ${cssPath} (${(css.length / 1024).toFixed(1)} KB), ${Object.keys(js).length} scripts`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await build();

