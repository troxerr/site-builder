// The demos page. Data: src/data/demos.json. Public demos, shown in catalogue order.
import { ic, HL, publicDemos as demos, demoPageCard, site, DEMO_CATEGORIES } from "../lib/ui.mjs";

const TEL = `tel:${site.phone.tel}`, PHONE = site.phone.display;

export default (c) => c.shell(`
<main id="main">
  <section class="relative overflow-hidden bg-gradient-to-b from-brand/25 via-slate-950 to-slate-950 px-4 pb-10 pt-12 sm:px-6 sm:pt-16 lg:px-8" aria-labelledby="pg-title">
    <div class="mx-auto max-w-6xl">
      <p class="text-sm text-slate-400"><a class="link" href="/">Home</a> &rsaquo; Website demos</p>
      <p class="kicker mt-6">Website demos</p>
      <h1 id="pg-title" class="mt-2 max-w-4xl font-display text-[2.3rem] font-extrabold leading-[1.08] tracking-tight sm:text-6xl">Live website demos. ${HL}Try them on your phone.</span></h1>
      <p class="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">Ten live demos, from two roofing sites and a neighborhood builder to a tree crew, truck repair shop and tire and auto shop &mdash; plus a salon, a barbecue joint, a booking workflow and an interactive 3D study. Open each one and try it for yourself.</p>
      <p class="mt-6 flex max-w-3xl gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-slate-300">${ic("eye", "w-5 h-5 shrink-0 text-blue-400")}<span>Interactive concept builds and design studies, customizable for your business. Some feature invented businesses; others are concept drafts for real local companies. None is an official business website or a client result; confirm details, hours and prices with the business.</span></p>
    </div>
  </section>

  <!-- BEFORE / AFTER SHOWCASE -->
  <section id="showcase" class="border-y border-slate-900 bg-slate-950/60 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="showcase-title">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto mb-10 max-w-3xl text-center">
        <p class="kicker">Before &amp; after</p>
        <h2 id="showcase-title" class="h2">An old website next to <span class="bg-gradient-to-r from-blue-400 to-sky-200 bg-clip-text text-transparent">a new one.</span></h2>
        <p class="mt-4 text-lg text-slate-400">Drag the slider to compare a typical outdated site with the kind of site I build: one tap to call, quick quote buttons and a text-back for the calls you can't take.</p>
      </div>

      <div class="mx-auto mb-5 flex max-w-4xl flex-col items-stretch justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/90 p-2.5 sm:flex-row sm:items-center">
        <div class="flex rounded-xl border border-slate-800 bg-slate-950 p-1" role="tablist" aria-label="Choose a trade">
          <button type="button" role="tab" aria-selected="true" aria-controls="comparison-stage" id="tab-roofing" data-trade="roofing" class="trade-tab is-active">Roofing</button>
          <button type="button" role="tab" aria-selected="false" aria-controls="comparison-stage" id="tab-auto" data-trade="auto" class="trade-tab">Auto repair</button>
        </div>
        <div class="flex items-center justify-end gap-2 px-1 text-xs font-semibold">
          <button type="button" data-slide="92" class="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-300 hover:bg-red-500/20">Show the old site</button>
          <button type="button" data-slide="8" class="rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-blue-300 hover:bg-blue-500/20">Show the new site</button>
        </div>
      </div>

      <div id="comparison-stage" class="no-select relative h-[600px] w-full touch-pan-y overflow-hidden rounded-2xl border-2 border-slate-800 bg-slate-900 shadow-2xl sm:h-[560px]">

        <!-- AFTER -->
        <div class="absolute inset-0 flex flex-col bg-slate-900">
          <div class="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-950 px-3 py-2.5 sm:px-4">
            <div class="flex min-w-0 items-center gap-2">
              <span class="hidden gap-1.5 sm:flex" aria-hidden="true"><i class="h-3 w-3 rounded-full bg-red-500/80"></i><i class="h-3 w-3 rounded-full bg-amber-500/80"></i><i class="h-3 w-3 rounded-full bg-emerald-500/80"></i></span>
              <span class="truncate rounded border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-400">&#128274; Secure &middot; <span class="font-semibold text-blue-400">fast on phones</span></span>
            </div>
            <span class="shrink-0 rounded-full border border-blue-500/40 bg-blue-500/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-blue-200 sm:text-xs">&check; After</span>
          </div>

          <div id="after-roofing" class="after-pane flex flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-5 sm:p-8">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
              <div class="flex items-center gap-3"><span class="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 font-display text-sm font-extrabold">SR</span><span><span class="block font-display text-[15px] font-extrabold leading-none">SUMMIT ROOFING CO.</span><span class="mt-1 block text-xs text-blue-300">Roofing &amp; repairs &middot; Memphis area</span></span></div>
              <div class="flex items-center gap-2"><span class="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/15 px-3 py-1.5 text-xs font-semibold text-blue-200"><span class="h-2 w-2 rounded-full bg-blue-400 motion-safe:animate-ping" aria-hidden="true"></span>Storm mode on</span><span class="hidden rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold shadow-md sm:inline-flex">&#128222; Call now</span></div>
            </div>
            <div class="my-auto grid grid-cols-1 items-center gap-6 py-4 lg:grid-cols-12 lg:gap-8">
              <div class="space-y-3 lg:col-span-7">
                <p class="inline-flex rounded-md border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-200">Free roof inspections &middot; Help with insurance claims</p>
                <p class="font-display text-2xl font-extrabold leading-tight sm:text-4xl">Storm damage? <span class="text-blue-400">Book a free inspection in 30 seconds.</span></p>
                <p class="max-w-xl text-sm text-slate-300 sm:text-base">Send a photo of the damage, pick a time and get a call back. Built for the week after a storm, when every roofer's phone is ringing.</p>
                <div class="flex flex-wrap gap-2.5 pt-1"><span class="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold shadow-lg shadow-blue-600/30">Book a free inspection &rarr;</span><span class="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold">Text a photo of the leak</span></div>
              </div>
              <div class="hidden rounded-2xl border border-slate-800 bg-slate-950/90 p-4 shadow-xl lg:block lg:col-span-5">
                <div class="mb-3 flex items-center justify-between border-b border-slate-800 pb-2.5"><span class="flex items-center gap-2 text-xs font-semibold text-slate-200"><span class="h-2.5 w-2.5 rounded-full bg-blue-400" aria-hidden="true"></span>Missed-call text-back</span><span class="font-mono text-[11px] text-blue-300">Example</span></div>
                <div class="space-y-2.5 text-xs">
                  <div class="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-slate-400"><span>&#128245; Missed call &middot; (901) 555-0142</span><span class="text-[10px]">2:14 PM</span></div>
                  <div class="rounded-xl rounded-bl-none bg-blue-600 px-3 py-2.5 font-medium shadow-md">&ldquo;Hi, this is Summit Roofing. Sorry we missed you, the crew's up on a roof. Is this about a leak or an inspection?&rdquo;</div>
                  <div class="ml-6 rounded-xl rounded-br-none border border-slate-700 bg-slate-800 px-3 py-2">&ldquo;Shingles blew off near Stage Rd. Need an estimate.&rdquo;</div>
                  <p class="flex items-center gap-1 pt-1 text-[11px] font-semibold text-blue-300">&check; Lead saved and sent to the owner</p>
                </div>
              </div>
            </div>
            <div class="grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-3 text-center text-[11px] font-semibold text-white sm:text-xs"><span>&check; Text-back on missed calls</span><span>&check; Photo upload</span><span>&check; One-tap calling</span></div>
          </div>

          <div id="after-auto" class="after-pane hidden flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-5 sm:p-8">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
              <div class="flex items-center gap-3"><span class="grid h-10 w-10 place-items-center rounded-xl bg-sky-400 font-display text-sm font-extrabold text-slate-950">PAR</span><span><span class="block font-display text-[15px] font-extrabold leading-none">PARKVIEW AUTO REPAIR</span><span class="mt-1 block text-xs text-sky-300">Auto repair &middot; Memphis</span></span></div>
              <div class="flex items-center gap-2"><span class="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-200"><span class="h-2 w-2 rounded-full bg-sky-400" aria-hidden="true"></span>Book a drop-off</span><span class="hidden rounded-lg bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow-md sm:inline-flex">&#128222; Call the shop</span></div>
            </div>
            <div class="my-auto grid grid-cols-1 items-center gap-6 py-4 lg:grid-cols-12 lg:gap-8">
              <div class="space-y-3 lg:col-span-7">
                <p class="inline-flex rounded-md border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-200">Symptom finder &middot; Typical price ranges up front</p>
                <p class="font-display text-2xl font-extrabold leading-tight sm:text-4xl">Check engine light on? <span class="text-sky-300">Book a diagnostic in 30 seconds.</span></p>
                <p class="max-w-xl text-sm text-slate-300 sm:text-base">Tell the shop what the car is doing, see a typical price range and pick a drop-off time, all from your phone.</p>
                <div class="flex flex-wrap gap-2.5 pt-1"><span class="rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20">Book a drop-off &rarr;</span><span class="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold">Text the shop</span></div>
              </div>
              <div class="hidden rounded-2xl border border-slate-800 bg-slate-950/90 p-4 shadow-xl lg:block lg:col-span-5">
                <div class="mb-3 flex items-center justify-between border-b border-slate-800 pb-2.5"><span class="flex items-center gap-2 text-xs font-semibold text-slate-200"><span class="h-2.5 w-2.5 rounded-full bg-sky-400" aria-hidden="true"></span>Missed-call text-back</span><span class="font-mono text-[11px] text-sky-300">Example</span></div>
                <div class="space-y-2.5 text-xs">
                  <div class="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-slate-400"><span>&#128245; Missed call while techs are in the bay</span><span class="text-[10px]">10:05 AM</span></div>
                  <div class="rounded-xl rounded-bl-none bg-sky-400 px-3 py-2.5 font-medium text-slate-950 shadow-md">&ldquo;Hi, this is Parkview Auto Repair. Our hands are under a hood right now. What year, make and model, and what's it doing?&rdquo;</div>
                  <div class="ml-6 rounded-xl rounded-br-none border border-slate-700 bg-slate-800 px-3 py-2">&ldquo;2018 F-150, grinding brakes when I stop.&rdquo;</div>
                  <p class="flex items-center gap-1 pt-1 text-[11px] font-semibold text-sky-300">&check; Details sent to the shop for a call back</p>
                </div>
              </div>
            </div>
            <div class="grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-3 text-center text-[11px] font-semibold text-white sm:text-xs"><span>&check; Symptom finder</span><span>&check; Missed-call text-back</span><span>&check; Google review requests</span></div>
          </div>
        </div>

        <!-- BEFORE (a made-up outdated site) -->
        <div id="before-overlay" class="absolute inset-y-0 left-0 z-20 w-1/2 overflow-hidden border-r-2 border-blue-500" aria-hidden="true">
          <div id="before-inner" class="flex h-full flex-col bg-stone-200 text-stone-800">
            <div class="flex items-center justify-between gap-2 border-b border-stone-400 bg-stone-300 px-3 py-2.5 sm:px-4">
              <span class="truncate rounded border border-stone-400 bg-stone-100 px-2.5 py-1 font-mono text-[11px] text-red-800">&#9888; Not secure | http://old-site.net &middot; <b>slow</b></span>
              <span class="shrink-0 rounded-full bg-red-700 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white sm:text-xs">&times; Before</span>
            </div>
            <div class="flex flex-1 flex-col justify-between bg-stone-100 p-5 font-serif sm:p-8">
              <div class="flex flex-col justify-between gap-2 border-b-4 border-double border-stone-400 pb-4 sm:flex-row sm:items-center">
                <div><p id="before-title" class="text-xl font-bold uppercase tracking-tight sm:text-2xl">Generic Mid-South Roofing Co.</p><p class="text-xs text-stone-600">Serving the area since 2009 &bull; Desktop view only</p></div>
                <p class="border border-stone-400 bg-stone-200 px-3 py-2 font-mono text-xs text-stone-700">Call Office: 901-555-0100</p>
              </div>
              <div class="my-auto grid grid-cols-1 items-center gap-6 py-4 lg:grid-cols-12">
                <div class="space-y-3 lg:col-span-7">
                  <p class="inline-block rounded border border-red-300 bg-red-100 px-2.5 py-1 font-sans text-xs font-semibold text-red-800">&#9888; Hard to use on a phone</p>
                  <p class="text-xl font-bold sm:text-2xl">About Us &amp; Our Mission Statement</p>
                  <p id="before-copy" class="font-sans text-sm leading-relaxed text-stone-700">We pride ourselves on quality roofs. If you have hail damage or a roof leak, please fill out our 9-field email form and our office will check the inbox within 3 to 5 business days.</p>
                  <ul class="grid grid-cols-2 gap-2 pt-1 font-sans text-xs font-semibold text-red-800"><li>&times; Phone number not tappable</li><li>&times; Missed calls go to a full voicemail</li><li>&times; Tiny text needs pinching</li><li>&times; No text-back</li></ul>
                </div>
                <div class="hidden border-2 border-stone-400 bg-white p-4 font-sans shadow-inner lg:block lg:col-span-5">
                  <p class="mb-3 border-b border-stone-300 pb-2 text-xs font-bold uppercase text-stone-700">Send email inquiry</p>
                  <div class="space-y-2 text-xs"><p class="border border-stone-300 bg-stone-100 px-2.5 py-1.5 text-stone-500">First &amp; last name *</p><p class="border border-stone-300 bg-stone-100 px-2.5 py-1.5 text-stone-500">Email address *</p><p class="border border-stone-300 bg-stone-100 px-2.5 py-1.5 text-stone-500">Enter CAPTCHA: 8X9qB2 *</p><p class="mt-1 bg-stone-400 py-2 text-center font-bold text-stone-900">Submit (reply in 3&ndash;5 days)</p></div>
                </div>
              </div>
              <p class="border-t border-stone-300 pt-3 text-center font-sans text-xs text-stone-600">Copyright &copy; 2012 &bull; All Rights Reserved</p>
            </div>
          </div>
        </div>

        <div id="slider-handle" class="group absolute inset-y-0 left-1/2 z-30 flex -translate-x-1/2 cursor-ew-resize items-center justify-center" role="slider" tabindex="0" aria-label="Compare the old site and the new site" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="Half old site, half new site">
          <span class="grid h-12 w-12 place-items-center rounded-full border-4 border-slate-950 bg-blue-600 text-lg font-extrabold text-white shadow-xl shadow-black/60 transition-transform group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-sky-300" aria-hidden="true">&harr;</span>
        </div>
      </div>
      <p class="mx-auto mt-4 max-w-4xl text-center text-xs text-slate-400">Both sides are made-up examples, not any real business's website. Prices, details and the text conversation are examples. <a class="link" id="showcase-link" href="/demos/">See the sample demos</a>.</p>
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
      <p class="mt-8 text-slate-300">Run a roofing company? <a class="link font-semibold" href="/roofing/">See what I build for roofers</a>.</p>
      <div class="mt-14 flex flex-col gap-6 rounded-3xl border border-blue-900/50 bg-gradient-to-r from-blue-950/50 via-slate-900 to-slate-900 p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div><h2 class="font-display text-2xl font-extrabold sm:text-3xl">Want a free working draft of yours?</h2><p class="mt-2 text-slate-300">Tell me about your business and I'll build a free working draft. You only pay if you love it.</p>${c.foundingNote("mt-4")}</div>
        <div class="flex shrink-0 flex-col gap-3 sm:flex-row"><a class="btn btn-primary" href="/#contact">Get my free draft</a><a class="btn btn-dark" href="${TEL}">${ic("phone")}${PHONE}</a></div>
      </div>
    </div>
  </section>
</main>
`);

