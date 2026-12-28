// Landing page for roofing companies. One page for the trade, on purpose: no roofing-times-city copies (Google treats those as doorway pages).
// It may only describe what /demos/summit-roofing/ really does. Prices, phone and reply time come from src/data/site.json.
import { ic, CHECK, HL, site, founding, faqDetails, money, publicDemos } from "../lib/ui.mjs";
import { textBackTerms } from "./home.mjs";

const TEL = `tel:${site.phone.tel}`, PHONE = site.phone.display, P = site.pricing;
const demo = publicDemos.find((d) => d.id === "summit-roofing");

export const roofingFaqs = () => [
  { q: "Can my site show a ballpark price without locking me into it?", a: "Yes. You give me your price ranges by material and pitch, and the site shows a low-to-high range, not a single number. It says next to the range that the final price follows an inspection and a written scope." },
  { q: "What happens when someone calls while my crew is on a roof?", a: `A website can't answer the phone, but its estimate form gives that caller another way to reach you. If you add missed-call text-back, eligible callers also get a text asking what they need, and their reply goes to your team. It costs ${money(P.textbackSetup)} to set up, then ${money(P.textback)} a month, and you can cancel any time.` },
  { q: "What do you need from me to build the draft?", a: "Your company name, phone number, the towns you cover and the work you want more of, such as repairs, replacements or storm damage. A few phone photos of roofs you've finished help a lot. You can text me all of it." },
];

const need = (t, d) => `<li class="rounded-2xl border border-slate-800 bg-slate-900/80 p-5"><h3 class="flex gap-2 font-display text-lg font-extrabold text-white">${CHECK}<span>${t}</span></h3><p class="mt-1 pl-6 text-[15px] leading-relaxed text-slate-400">${d}</p></li>`;
const feature = (t, d) => `<li class="flex gap-2">${CHECK}<span><b class="text-white">${t}</b> ${d}</span></li>`;
const plan = (key, name, pages, d) => `<li class="rounded-2xl border border-slate-800 bg-slate-900/90 p-6"><h3 class="text-sm font-semibold text-blue-300">${name} &middot; ${pages}</h3><p class="mt-1 font-display text-3xl font-extrabold">${founding.cityPrice(key)}<span class="ml-1 font-sans text-sm font-normal text-slate-400">one time</span></p><p class="mt-2 text-sm text-slate-400">${d}</p></li>`;

export default (c) => c.shell(`
<main id="main">
  <section class="relative overflow-hidden bg-gradient-to-b from-brand/25 via-slate-950 to-slate-950 px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-20" aria-labelledby="hero-title">
    <div class="mx-auto max-w-6xl">
      <p class="text-sm text-slate-400"><a class="link" href="/">Home</a> &rsaquo; Roofing companies</p>
      <h1 id="hero-title" class="mt-6 max-w-4xl font-display text-[2.3rem] font-extrabold leading-[1.08] tracking-tight sm:text-6xl">Websites for <span class="whitespace-nowrap">Memphis-area</span> roofers, with a free draft ${HL}before you pay.</span></h1>
      <p class="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">When a roof leaks, the homeowner is on a phone and wants to know three things: can you come, roughly what will it cost, and how do I reach you? I build roofing websites that answer all three.</p>
      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <a class="btn btn-primary btn-lg" href="/#contact">Get my free draft${ic("arrow")}</a>
        <a class="btn btn-dark btn-lg" href="${TEL}">${ic("phone")}Call or text ${PHONE}</a>
      </div>
      <p class="mt-4 max-w-2xl text-sm text-slate-400">Your draft is usually ready 2&ndash;3 days after we first talk. That number is mine. I'm Austin, I build the sites, and I reply ${site.replyTime}.</p>
    </div>
  </section>

  <section class="border-t border-slate-900 bg-slate-900/40 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="needs-title">
    <div class="mx-auto max-w-6xl">
      <h2 id="needs-title" class="h2 max-w-3xl">What a roofing website has to do</h2>
      <ul class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        ${need("Take the storm call", "After hail or high wind, people call down a list. Your number stays on screen as they scroll, and one tap dials it.")}
        ${need("Give a ballpark price", "Homeowners want a rough number before they let anyone on the roof. Show a range from your own prices, marked as a ballpark.")}
        ${need("Ask for the inspection", "A short form collects the name, phone number and problem, then emails it to you. You call back and set the time.")}
        ${need("Get a photo of the leak", "A &ldquo;Text a photo&rdquo; button opens a message to your number, so they can send the ceiling stain or missing shingles before you drive out.")}
      </ul>
    </div>
  </section>

  <section class="border-t border-slate-900 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="demo-title">
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
      <div>
        <h2 id="demo-title" class="h2">Try a sample roofing site</h2>
        <p class="mt-4 text-lg leading-relaxed text-slate-300">Summit Roofing Co. is a company I made up to show the work. Open it on your phone and try these:</p>
        <ul class="mt-6 space-y-3 text-[15px] leading-relaxed text-slate-300">
          ${feature("Price slider.", "Set the roof size, material and pitch, and the price range changes as you go.")}
          ${feature("Call button that stays put.", "On a phone, Call Now and Free Estimate sit at the bottom of the screen until you reach the form.")}
          ${feature("Short estimate form.", "Name, phone and the service needed. They tick a box to say you can call or text. Email and a message are optional.")}
          ${feature("Before-and-after slider.", "Drag across the photo to compare the old roof with the new one. Yours would use photos of your own jobs.")}
        </ul>
        <p class="mt-7"><a class="btn btn-primary" href="/demos/summit-roofing/">Open the sample site${ic("arrow")}</a></p>
      </div>
      <figure>
        <a class="block overflow-hidden rounded-2xl border border-slate-800" href="/demos/summit-roofing/"><img class="aspect-[8/5] w-full object-cover object-top" src="/assets/work/${demo.thumb}-sm.webp" srcset="/assets/work/${demo.thumb}-sm.webp 560w, /assets/work/${demo.thumb}.webp 1120w" sizes="(max-width: 1023px) calc(100vw - 32px), 560px" alt="${demo.alt}" loading="lazy" width="1120" height="700"></a>
        <figcaption class="mt-3 text-sm text-slate-400">Summit Roofing is fictional. Its reviews, ratings, prices and photos are placeholders, and its form doesn't send anything. It doesn't have the photo button.</figcaption>
      </figure>
    </div>
  </section>

  <section class="border-t border-slate-900 bg-slate-900/40 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="missed-title">
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-16">
      <div>
        <h2 id="missed-title" class="h2">You can't answer the phone from a roof</h2>
        <p class="mt-4 text-lg leading-relaxed text-slate-300">Missed-call text-back is an add-on for the calls that come in while the crew is working. Eligible callers get a text asking what they need. Their reply goes to your team, so you know if it's an active leak or a quote for next month before you call back.</p>
        <p class="mt-5 flex flex-wrap gap-x-6 gap-y-2"><a class="tap link font-semibold" href="/text-back/">See how text-back works</a><a class="tap link font-semibold" href="/missed-call-calculator/">Work out what missed calls cost you</a></p>
      </div>
      <div class="rounded-2xl border border-slate-800 bg-slate-900/90 p-6">
        <p class="font-display text-3xl font-extrabold">${money(P.textback)}<span class="ml-1 font-sans text-sm font-normal text-slate-400">/ month</span></p>
        <p class="mt-1 text-sm font-semibold text-blue-300">+ ${money(P.textbackSetup)} one-time setup</p>
        <p class="mt-3 text-sm text-slate-400">Month to month. ${textBackTerms}</p>
      </div>
    </div>
  </section>

  <section class="border-t border-slate-900 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="price-title">
    <div class="mx-auto max-w-6xl">
      <h2 id="price-title" class="h2">Pay once, after you approve the draft</h2>
      <p class="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">Hosting is included and there's no required monthly fee. If you want a price slider or photo button, tell me up front. I confirm what's included before paid work starts.</p>
      ${c.foundingNote("mt-6")}
      <ul class="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        ${plan("starter", "Starter", "1 page", "Your services, service area, photos, tap to call and an estimate request form.")}
        ${plan("business", "Business", "5 pages", "Room for separate repair, replacement and storm damage pages. Adds a logo and Google Business Profile setup.")}
        ${plan("businessPro", "Business Pro", "8&ndash;10 pages", "For companies that also do commercial roofs, gutters or siding and want a page for each.")}
      </ul>
      <p class="mt-6"><a class="tap link font-semibold" href="/#pricing">Compare every plan</a></p>
    </div>
  </section>

  <section class="border-t border-slate-900 bg-slate-900/40 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="faq-title">
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr]">
      <div><h2 id="faq-title" class="h2">Roofing website questions</h2><p class="mt-4 text-slate-400">Don't see yours? <a class="link" href="${TEL}">Call or text</a> or <a class="link" href="/#contact">send a message</a>.</p></div>
      <div class="space-y-3">
${faqDetails(roofingFaqs())}
      </div>
    </div>
  </section>

  <section class="border-t border-slate-900 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="cta-title">
    <div class="mx-auto max-w-6xl">
      <div class="flex flex-col gap-6 rounded-3xl border border-blue-900/50 bg-gradient-to-r from-blue-950/50 via-slate-900 to-slate-900 p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div><h2 id="cta-title" class="font-display text-2xl font-extrabold sm:text-3xl">See your roofing site before you pay for it.</h2><p class="mt-2 text-slate-300">Free working draft in 2&ndash;3 days. No card, and nothing owed if you don't like it.</p></div>
        <div class="flex shrink-0 flex-col gap-3 sm:flex-row"><a class="btn btn-primary" href="/#contact">Get my free draft</a><a class="btn btn-dark" href="${TEL}">${ic("phone")}${PHONE}</a></div>
      </div>
    </div>
  </section>
</main>
`);
