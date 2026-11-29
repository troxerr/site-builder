// The demos page. Data: src/data/demos.json. A curated set of five, shown in a fixed order.
import { ic, HL, publicDemos as demos, demoPageCard, site, DEMO_CATEGORIES } from "../lib/ui.mjs";

const TEL = `tel:${site.phone.tel}`, PHONE = site.phone.display;

export default (c) => c.shell(`
<main id="main">
  <section class="relative overflow-hidden bg-gradient-to-b from-brand/25 via-slate-950 to-slate-950 px-4 pb-10 pt-12 sm:px-6 sm:pt-16 lg:px-8" aria-labelledby="pg-title">
    <div class="mx-auto max-w-6xl">
      <p class="text-sm text-slate-400"><a class="link" href="/">Home</a> &rsaquo; Website demos</p>
      <p class="kicker mt-6">Website demos</p>
      <h1 id="pg-title" class="mt-2 max-w-4xl font-display text-[2.3rem] font-extrabold leading-[1.08] tracking-tight sm:text-6xl">Five selected demos. ${HL}Five distinct approaches.</span></h1>
      <p class="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">Three business websites, a booking workflow and an interactive 3D study. Selected for their visual identity, clear hierarchy and useful interactions. Open each one and try it for yourself.</p>
      <p class="mt-6 flex max-w-3xl gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-slate-300">${ic("eye", "w-5 h-5 shrink-0 text-blue-400")}<span>Interactive concept builds and design studies, customizable for your business. The businesses and conversations are fictional; these are examples of the work, not client results.</span></p>
    </div>
  </section>

  <section class="px-4 pb-10 sm:px-6 lg:px-8" aria-label="New AI receptionist demo">
    <div class="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-blue-900/60 bg-gradient-to-br from-blue-950/60 via-slate-900 to-slate-900">
      <div class="grid items-stretch gap-0 lg:grid-cols-2">
        <div class="flex flex-col justify-center p-6 sm:p-9">
          <p class="kicker">New &middot; Website AI receptionist</p>
          <h2 class="mt-3 font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">Answers the website questions your office misses.</h2>
          <p class="mt-3 text-slate-300">A live chat front desk for home-service websites. It answers services, hours and service-area questions, then books an open slot and alerts the office. Website chat only &mdash; it does not answer the phone or replace a dispatcher.</p>
          <ul class="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold text-slate-300"><li class="rounded-full border border-slate-700 px-2.5 py-1">Home services sample</li><li class="rounded-full border border-slate-700 px-2.5 py-1">Live booking</li><li class="rounded-full border border-slate-700 px-2.5 py-1">Owner dashboard</li></ul>
          <div class="mt-6 flex flex-col gap-3 sm:flex-row"><a class="btn btn-primary" href="https://demo.bartlettwebsitedesign.online/" target="_blank" rel="noopener">Try the live AI receptionist<svg class="icon w-4 h-4" aria-hidden="true"><use href="#i-out"/></svg></a><a class="btn btn-dark" href="/#contact">Ask about it</a></div>
        </div>
        <a class="group block border-t border-blue-900/50 lg:border-l lg:border-t-0" href="https://demo.bartlettwebsitedesign.online/" target="_blank" rel="noopener" aria-label="Open the AI receptionist demo"><img class="h-full min-h-[260px] w-full object-cover object-top" src="/assets/work/demo-ai-receptionist.webp" alt="Northstar Plumbing AI receptionist demo with chat, service information and booking" loading="lazy" width="1120" height="700"></a>
      </div>
    </div>
  </section>

  <section class="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8" aria-label="All demos">
    <div class="mx-auto max-w-6xl">
      <div id="demo-filter" hidden><div class="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter demos by industry">
        <button type="button" class="chip is-active" data-filter="all" aria-pressed="true">All ${demos.length}</button>
${DEMO_CATEGORIES.filter(([k]) => demos.some((d) => d.category === k)).map(([k, n]) => `        <button type="button" class="chip" data-filter="${k}" aria-pressed="false">${n} ${demos.filter((d) => d.category === k).length}</button>`).join("\n")}
      </div></div>
      <p id="demo-count" class="sr-only" role="status" aria-live="polite"></p>
      <ul class="demo-list grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
${demos.map(demoPageCard).join("")}      </ul>
      <div class="mt-14 flex flex-col gap-6 rounded-3xl border border-blue-900/50 bg-gradient-to-r from-blue-950/50 via-slate-900 to-slate-900 p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div><h2 class="font-display text-2xl font-extrabold sm:text-3xl">Want to see yours next?</h2><p class="mt-2 text-slate-300">Tell me about your business and I'll build a free working draft. You only pay if you love it.</p>${c.foundingNote("mt-4")}</div>
        <div class="flex shrink-0 flex-col gap-3 sm:flex-row"><a class="btn btn-primary" href="/#contact">Get my free draft</a><a class="btn btn-dark" href="${TEL}">${ic("phone")}${PHONE}</a></div>
      </div>
    </div>
  </section>
</main>
`);

