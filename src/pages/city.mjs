// A city landing page ("Website design in Bartlett"). Data: src/data/cities.json
import { ic, HL, CHECK, plain, founding, foundingActive, publicDemos as demos, demoCityCard, faqDetails, promise, areas, areaPath, money, careRange, site } from "../lib/ui.mjs";

const P = site.pricing, TEL = `tel:${site.phone.tel}`, PHONE = site.phone.display;
const price = (name, amt, unit, what) => `<li class="rounded-2xl border border-slate-800 bg-slate-900/90 p-6"><p class="text-xs font-semibold uppercase tracking-wider text-blue-400">${name}</p><p class="mt-1 font-display text-3xl font-extrabold">${amt}<span class="ml-1 font-sans text-sm font-normal text-slate-400">${unit}</span></p><p class="mt-2 text-sm text-slate-400">${what}</p></li>`;

/** The FAQ entries for a city page, with the founding deal mentioned wherever a price is quoted. */
export const cityFaqs = (city) => city.faqs.map(([q, a0]) => { const a = a0.replaceAll("{{REPLY}}", site.replyTime[0].toUpperCase() + site.replyTime.slice(1)); return { q, a: foundingActive() ? a.replace("$1,495 one-time, with free hosting.", `$1,495 one-time, with free hosting. My first ${site.founding.of} clients get ${money(site.founding.discount)} off the Business site instead.`) : a }; });

/** Direct answer under a question-style price heading (cities.json draftAnswer). Prices follow the founding deal. */
const draftAnswer = (city) => {
  const deal = foundingActive();
  const starter = money(P.starter) + (deal ? ` (${money(site.founding.starterPrice)} for the first ${site.founding.of} clients)` : "");
  const business = money(P.business) + (deal ? ` (${money(P.business - site.founding.discount)} for founding clients)` : "");
  return `
      <p class="mt-4 text-lg leading-relaxed text-slate-300">Yes. Bartlett Website Design builds ${city.name} small businesses a free, clickable draft in 2–3 days, with no card needed. If you love it, a one-page site is ${starter} and a five-page site is ${business}. If you don't, you owe nothing.</p>`;
};

export default (c, slug, city) => {
  const h1 = city.h1.replace('<span class="hl">', HL);
  const points = city.points.map(([t, d]) => `<li class="rounded-2xl border border-slate-800 bg-slate-900/80 p-5"><p class="flex gap-2 font-display font-extrabold text-white">${CHECK}<span>${t}</span></p><p class="mt-1 pl-6 text-sm text-slate-400">${d}</p></li>`).join("");
  const card = demoCityCard(demos.find((d) => d.city?.key === city.example.demo));
  // The parts of town a business might be in, and what its site needs there. Optional: only cities with "areas" show it.
  const parts = city.areas ? `
    <div class="mx-auto mt-10 max-w-6xl">
      <h3 class="font-display text-xl font-extrabold">Parts of ${city.name} I build for</h3>
      <ul class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">${city.areas.map(([t, d]) => `<li class="rounded-2xl border border-slate-800 bg-slate-900/80 p-5"><p class="font-display font-extrabold text-white">${t}</p><p class="mt-1 text-sm text-slate-400">${d}</p></li>`).join("")}</ul>
    </div>` : "";
  const also = city.example.also ? `<p class="mt-4"><a class="tap link font-semibold" href="/demos/${city.example.also[0]}/">${city.example.also[1]} &rarr;</a></p>` : "";
  const nearby = city.neighbors.map((k) => areas.find(([s]) => s === k)).map(([sl, n]) => `<a class="link font-semibold" href="${areaPath(sl)}">${n}</a>`).join(", ");
  const areaLinks = areas.map(([s, n]) => !areaPath(s) ? `<li><span class="inline-block rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200">${n}</span></li>` : `<li><a class="inline-block rounded-full border px-4 py-2 text-sm font-semibold transition ${s === slug ? "border-blue-500 bg-blue-600 text-white" : "border-slate-700 text-slate-200 hover:border-blue-500 hover:text-white"}" href="${areaPath(s)}"${s === slug ? ' aria-current="page"' : ""}>${n}</a></li>`).join("");
  return c.shell(`
<main id="main">
  <section class="relative overflow-hidden bg-gradient-to-b from-brand/25 via-slate-950 to-slate-950 px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-20" aria-labelledby="hero-title">
    <div class="mx-auto max-w-6xl">
      <p class="text-sm text-slate-400"><a class="link" href="/">Home</a> &rsaquo; Website design in ${city.name}</p>
      <p class="mt-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-300">${ic("pin", "w-3.5 h-3.5")}${city.name}, TN</p>
      <h1 id="hero-title" class="mt-5 max-w-4xl font-display text-[2.3rem] font-extrabold leading-[1.08] tracking-tight sm:text-6xl">${h1}</h1>
      <p class="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">${city.lede}</p>
      ${promise()}
      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <a class="btn btn-primary btn-lg" href="/#contact">Get my free draft${ic("arrow")}</a>
        <a class="btn btn-dark btn-lg" href="${TEL}">${ic("phone")}Call or text ${PHONE}</a>
      </div>
      <ul class="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">${points}</ul>
    </div>
  </section>

  <section class="border-t border-slate-900 px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="local-title">
    <div class="mx-auto max-w-3xl">
      <h2 id="local-title" class="font-display text-2xl font-extrabold sm:text-3xl">${city.localTitle ?? `Around ${city.name}`}</h2>
      <p class="mt-4 text-lg leading-relaxed text-slate-300">${city.local}</p>
      <p class="mt-4 text-slate-300">I also build sites for businesses in ${nearby}.</p>
      <p class="mt-4 text-slate-300">I'm <a class="link font-semibold" href="/about/">Austin</a>, and I do the work myself. Call or text <a class="link font-semibold" href="${TEL}">${PHONE}</a> and you reach me, not a sales team. I reply ${site.replyTime}.</p>
    </div>${parts}
  </section>

  <section class="border-t border-slate-900 bg-slate-900/40 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="demos-title">
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
      <div>
        <p class="kicker">${city.example.kicker}</p>
        <h2 id="demos-title" class="h2">${city.example.title}</h2>
        <p class="mt-4 text-lg leading-relaxed text-slate-300">${city.example.body}</p>
        <p class="mt-5 flex flex-wrap gap-x-6 gap-y-2"><a class="tap link font-semibold" href="${city.example.link ? city.example.link[0] : "/demos/"}">${city.example.link ? city.example.link[1] : "See all website demos"} &rarr;</a>${city.example.link ? `<a class="tap link font-semibold" href="/demos/">See all website demos &rarr;</a>` : `<a class="tap link font-semibold" href="/text-back/">Add missed-call text-back &rarr;</a>`}</p>
        ${also}
      </div>
      <ul class="grid grid-cols-1 gap-6">
${card}      </ul>
    </div>
  </section>

  <section class="border-t border-slate-900 px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="price-title">
    <div class="mx-auto max-w-3xl">
      <h2 id="price-title" class="h2">${city.priceTitle ?? "What it costs"}</h2>${city.draftAnswer ? draftAnswer(city) : ""}
      ${founding.cityNote("mt-6")}
      <p class="mt-4 text-lg leading-relaxed text-slate-300">${city.draftAnswer ? "You pay once" : `${founding.cityPrice("starter")} for a one-page site, ${founding.cityPrice("business")} for five pages, paid once`}, after you approve your draft. No monthly fee: hosting is free, and your domain is about $10 to $12 a year, paid to the registrar. Missed-call text-back is an optional add-on. <a class="link font-semibold" href="/#pricing">See every plan</a> or <a class="link font-semibold" href="/faq/">read the FAQ</a>.</p>
    </div>
  </section>

  <section class="border-t border-slate-900 bg-slate-900/40 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="faq-title">
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr]">
      <div>
        <p class="kicker">FAQ</p>
        <h2 id="faq-title" class="h2">Questions from ${city.name} owners.</h2>
        <p class="mt-4 text-slate-400">Don't see yours? <a class="link" href="${TEL}">Call or text</a> or <a class="link" href="/#contact">send a message</a>.</p>
      </div>
      <div class="space-y-3">
${faqDetails(cityFaqs(city))}
      </div>
    </div>
  </section>

  <section class="border-t border-slate-900 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="cta-title">
    <div class="mx-auto max-w-6xl">
      <div class="flex flex-col gap-6 rounded-3xl border border-blue-900/50 bg-gradient-to-r from-blue-950/50 via-slate-900 to-slate-900 p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div><h2 id="cta-title" class="font-display text-2xl font-extrabold sm:text-3xl">Let's see what your site could look like.</h2><p class="mt-2 text-slate-300">Free working draft in 2&ndash;3 days. No payment, no card and no obligation.</p></div>
        <div class="flex shrink-0 flex-col gap-3 sm:flex-row"><a class="btn btn-primary" href="/#contact">Get my free draft</a><a class="btn btn-dark" href="${TEL}">${PHONE}</a></div>
      </div>
      <h2 class="kicker mt-12">Other areas I serve</h2>
      <ul class="mt-4 flex flex-wrap gap-2">${areaLinks}<li><a class="inline-block rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-blue-500 hover:text-white" href="/">All of the Memphis area</a></li></ul>
    </div>
  </section>
</main>
`);
};
