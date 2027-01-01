import { site, careRange, attr, money, agentPlan, chatbotPlan, intake, intakeActive, foundingActive, starterPrice } from "../lib/ui.mjs";

export const textBackPlan = `Missed-call text-back (${money(site.pricing.textback)}/mo + ${money(site.pricing.textbackSetup)} setup)`;
export const textBackTerms = "Setup is due before I start, and refunded if carrier registration can't be approved. First 7 days free once texting is live.";

const smsDisclosure = "I agree to receive one automated missed-call follow-up text from Bartlett Website Design about my website-design inquiry at the mobile number I provide. Further service replies are only in response to my messages. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is optional and is not a condition of purchase.";

// Homepage. Dynamic parts come from tools/build.mjs (c = page context); everything else is the page itself.
export default (c) => `${c.head}
<body class="bg-slate-950 font-sans text-white antialiased selection:bg-blue-600 selection:text-white">
${c.top}

<main id="main">
  <span id="top"></span>

  <!-- HERO -->
  <section class="studio-hero relative overflow-hidden bg-gradient-to-b from-brand/25 via-slate-950 to-slate-950 px-4 pb-16 pt-8 sm:px-6 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24" aria-labelledby="hero-title">
    <div class="pointer-events-none absolute left-1/2 top-1/3 h-[350px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[150px]" aria-hidden="true"></div>
    <div class="hero-layout relative z-10 mx-auto max-w-5xl text-center">
      <div class="hero-copy">
      <p class="mb-4 hidden items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 sm:mb-6 sm:inline-flex text-xs font-semibold uppercase tracking-wider text-blue-300"><span class="h-2 w-2 rounded-full bg-blue-400 motion-safe:animate-pulse" aria-hidden="true"></span>Free draft before you pay &bull; No long-term contracts</p>
      <h1 id="hero-title" class="font-display text-[2.1rem] font-extrabold leading-[1.08] sm:text-[2.4rem] tracking-tight sm:text-6xl lg:text-7xl">Bartlett web design. See your site <span class="bg-gradient-to-r from-blue-400 via-sky-300 to-white bg-clip-text text-transparent"><span class="whitespace-nowrap">before you pay.</span></span></h1>
      <p class="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-slate-300 sm:mt-6 sm:text-xl">I’m Austin. I build mobile-friendly websites for small businesses in Bartlett, TN and Memphis.</p>
      <div class="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row">
        <a class="btn btn-primary btn-lg w-full sm:w-auto" href="#contact">Get my free draft<svg class="icon w-5 h-5" aria-hidden="true"><use href="#i-arrow"/></svg></a>
        <a class="btn btn-dark btn-lg w-full sm:w-auto" href="/text-back/">See how text-back works</a>
      </div>
      <p class="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">At Bartlett Website Design, you work directly with me and get a free working draft before you pay. Your customers can see which neighborhoods you serve, call from their phones or request a quote while you’re out on a job. I build sites for roofers, plumbers and other local trades.</p>
      <a class="hero-offer" href="#chatbot">
        <span class="hero-offer-price">${money(site.pricing.chatbot)}</span>
        <span><b>Installed chatbot package</b>A chatbot that answers common questions on your website, set up for you. Then ${money(site.pricing.chatbotMonthly)} a month. <u>See the offer</u></span>
      </a>
      <p class="mt-4 text-sm text-slate-400">Or call or text <a class="link font-semibold text-white" href="tel:+19013210023">(901) 321-0023</a>. It reaches me directly, and I reply ${site.replyTime}.</p>
      </div>
      <div class="hero-aside">
      <figure class="hero-shot mx-auto mt-10 max-w-md">
        <a class="block overflow-hidden rounded-2xl border border-slate-300 bg-slate-200" href="/demos/summit-roofing/"><img src="/assets/work/demo-summit-roofing-sm.webp" width="560" height="350" fetchpriority="high" decoding="async" alt="Home page of the Summit Roofing sample website: a roofing company with a hero photo, a call button and a free-estimate form"></a>
        <figcaption class="mt-2 text-center text-xs text-slate-700">A sample site I designed for a made-up roofing company. <a class="font-semibold text-slate-900 underline" href="/demos/">See more website demos</a></figcaption>
      </figure>
      <div class="draft-panel mx-auto mt-10 flex max-w-2xl items-start gap-4 rounded-2xl border border-blue-500/30 bg-blue-500/10 p-5 text-left">
        <span class="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-600 font-display text-lg font-extrabold" aria-hidden="true">$0</span>
        <div><p class="font-display font-extrabold text-white">See a free working draft of your site before you pay.</p><p class="mt-1 text-sm text-slate-300">Send me a few details and I'll build a real, clickable draft with your name, services and hours in 2&ndash;3 days. Love it, then we talk price. Don't, and you owe nothing. No card needed for the draft.</p></div>
      </div>
${c.founding.hero}
      </div>
      <ul class="mt-12 grid grid-cols-2 gap-4 border-t border-slate-800 pt-8 text-sm font-semibold text-slate-300 md:grid-cols-4">
        <li class="flex items-center justify-center gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg>Built in Bartlett</li>
        <li class="flex items-center justify-center gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg>Missed-call text-back</li>
        <li class="flex items-center justify-center gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg>Fast on any phone</li>
        <li class="flex items-center justify-center gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg>Text me directly</li>
      </ul>
      <p class="mt-6 flex items-center justify-center gap-2 text-sm text-slate-400"><svg class="icon w-4 h-4 text-blue-400" aria-hidden="true"><use href="#i-pin"/></svg><span>Serving Bartlett, <a class="link" href="/memphis/">Memphis</a>, <a class="link" href="/cordova/">Cordova</a>, <a class="link" href="/germantown/">Germantown</a>, <a class="link" href="/arlington/">Arlington</a>, <a class="link" href="/lakeland/">Lakeland</a> &amp; Collierville</span></p>
    </div>
  </section>

  <!-- PROOF: who I am, how you can check my work, real reviews once there are some -->
  <section id="about" class="border-t border-slate-900 px-4 py-14 sm:px-6 sm:py-16 lg:px-8" aria-labelledby="about-title">
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-14">
      <div>
        ${c.aboutPhoto}
        <p class="kicker">About</p>
        <h2 id="about-title" class="h2">Hi, I'm Austin, your web designer in Bartlett.</h2>
        <p class="mt-4 text-lg leading-relaxed text-slate-300">I was born in Memphis and have lived in Bartlett for over 15 years. I build custom websites for local contractors, shops, groomers, clinics and salons. When you call or text, you get me: no sales team, no call center. I reply ${site.replyTime}.</p>
        <p class="mt-4"><a class="tap link font-semibold" href="/about/">More about me and how I work</a></p>
      </div>
        <div class="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h3 class="font-display text-lg font-extrabold">Check it yourself</h3>
          <ul class="mt-4 space-y-3 text-sm text-slate-300">
            <li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span><b class="text-white">Try a live demo.</b> Open <a class="link" href="/demos/summit-roofing/">Summit Roofing</a> or <a class="link" href="/demos/cedar-and-hickory-bbq/">Cedar &amp; Hickory BBQ</a> on your phone and see how fast it loads.</span></li>
            <li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span><b class="text-white">Custom-built, not a template.</b> Every site is designed around your business, your services and your customers.</span></li>
            <li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span><b class="text-white">Local.</b> Based in Bartlett, so we can meet in person if you'd like.</span></li>
            <li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span><b class="text-white">Everything stays in your name.</b> Your domain, your files, your accounts.</span></li>
          </ul>
        </div>
    </div>
${c.testimonials}
  </section>

  <!-- DEMOS -->
  <section id="work" class="border-t border-slate-900 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="work-title">
    <div class="mx-auto max-w-6xl">
      <div class="max-w-3xl">
        <p class="kicker">Live demos</p>
        <h2 id="work-title" class="h2">Five designs. Five different approaches.</h2>
        <p class="mt-4 text-lg text-slate-400">Selected for clear layouts, distinctive typography and useful interactions. Explore three business websites, a booking workflow and an interactive 3D study.</p>
      </div>
      <ul class="work mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
${c.demoPool}
        <li class="work-item wide"><a class="flex h-full flex-col justify-center rounded-2xl border-2 border-dashed border-blue-700/60 bg-blue-950/30 p-7 transition hover:border-blue-500" href="#contact" data-plan="Not sure yet">
          <span class="w-fit rounded-full border border-blue-500/40 px-3 py-1 text-xs font-semibold text-blue-300">Your business here</span>
          <h3 class="mt-4 font-display text-2xl font-extrabold">Want to see yours next?</h3>
          <p class="mt-2 text-slate-400">Tell me about your business and I'll build a free working draft in 2&ndash;3 days. Contractors, shops, clinics, salons and restaurants all welcome.</p>
          <span class="mt-5 inline-flex items-center gap-1.5 font-semibold text-blue-400">Get my free draft<svg class="icon w-4 h-4" aria-hidden="true"><use href="#i-arrow"/></svg></span></a></li>
      </ul>
      <p class="mt-10 text-center"><a class="btn btn-primary" href="/demos/">See all ${c.demoCount} website demos<svg class="icon w-5 h-5" aria-hidden="true"><use href="#i-arrow"/></svg></a></p>
      <p class="mx-auto mt-4 max-w-3xl text-center text-sm text-slate-400">Five selected concepts, each showing a different approach to design and interaction. Sample businesses and design studies; customizable for your brand.</p>
    </div>
  </section>

  <!-- PRICING -->
  <section id="pricing" class="border-t border-slate-900 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="pricing-title">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto max-w-3xl text-center">
        <p class="kicker">Pricing</p>
        <h2 id="pricing-title" class="h2">How much does a small business website cost in Bartlett, TN?</h2>
        <p class="mt-4 text-lg leading-relaxed text-slate-300">At Bartlett Website Design, a one-page Starter website is ${money(site.pricing.starter)} and a five-page Business website is ${money(site.pricing.business)}, both paid once with hosting included. ${foundingActive() ? `The first ${site.founding.of} clients pay ${money(starterPrice())} for Starter or ${money(site.pricing.business - site.founding.discount)} for Business. ` : ""}You see a free working draft in 2–3 days and pay only after you approve it.</p>
        <p class="mt-4 text-lg text-slate-400">Need a site for a shop or a service crew? See <a class="link font-semibold" href="/memphis/">Memphis small business website examples</a> or <a class="link font-semibold" href="/website-grader/">check your current site</a> before choosing a plan.</p>
      </div>

${c.founding.banner}
      <h3 class="mt-12 font-display text-xl font-extrabold">Websites <span class="mt-1 block text-sm font-sans font-normal text-slate-400 sm:ml-2 sm:mt-0 sm:inline sm:align-middle">Nothing to pay until you approve your draft</span></h3>
      <ul class="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
        <li class="relative flex flex-col rounded-3xl border border-slate-800 bg-slate-900/90 p-7">
          <p class="text-xs font-semibold uppercase tracking-wider text-blue-400">Starter · 1-page website</p>
          ${c.card.starter}
          <p class="mt-1 text-xs text-slate-400">Upgrade to Business within ${site.pricing.upgradeCreditMonths} months and what you've paid counts toward it.</p>
          <p class="mt-3 text-sm text-slate-400">A simple one-page site, so people who look you up find more than a phone number.</p>
          <ul class="mt-5 mb-7 space-y-2.5 text-sm text-slate-300"><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span>One page with your name, colors and photos</span></li><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span>Services, hours, map and tap to call</span></li><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span>Quote request form that goes to your email</span></li><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span>Built for phones</span></li><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span>1 round of changes before launch</span></li><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span>Hosting included</span></li></ul>
          <a class="btn btn-dark mt-auto w-full" href="#contact" ${c.attr.starter}>Start with a free draft</a></li>
        <li class="relative flex flex-col rounded-3xl border-2 border-blue-600 bg-gradient-to-b from-blue-950/50 via-slate-900 to-slate-900 shadow-2xl shadow-blue-600/10 p-7"><span class="absolute -top-3 right-6 rounded-full bg-blue-600 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">Most popular</span>
          <p class="text-xs font-semibold uppercase tracking-wider text-blue-400">Business · 5-page website</p>
          ${c.card.business}
          <p class="mt-3 text-sm text-slate-400">Everything in Starter, across 5 pages for your business.</p>
          <ul class="mt-5 mb-7 space-y-2.5 text-sm text-slate-300"><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span>Custom logo design</span></li><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span>Online booking or price list</span></li><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span>Google Business Profile setup</span></li><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span>Matching email address</span></li><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span>3 rounds of changes</span></li></ul>
          <a class="btn btn-primary mt-auto w-full" href="#contact" ${c.attr.business}>Get my free draft</a></li>
        <li class="relative flex flex-col rounded-3xl border border-slate-800 bg-slate-900/90 p-7">
          <p class="text-xs font-semibold uppercase tracking-wider text-blue-400">Business Pro · 8–10 pages</p>
          ${c.card.businessPro}
          <p class="mt-3 text-sm text-slate-400">More room for a growing business with several services.</p>
          <ul class="mt-5 mb-7 space-y-2.5 text-sm text-slate-300">${["Everything in Business", "8–10 custom-designed pages", "Dedicated service or location pages", "Clear call, quote and booking links"].map(t => `<li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span>${t}</span></li>`).join("")}</ul>
          <a class="btn btn-dark mt-auto w-full" href="#contact" ${c.attr.businessPro}>Get my free draft</a></li>
      </ul>

      <div class="mt-6 rounded-3xl border border-slate-800 bg-slate-900/90 p-7">
        <p class="font-display text-xl font-extrabold">Optional maintenance for Business sites · ${careRange()}/month</p>
        <p class="mt-3 text-sm text-slate-400">Hours, prices and photo updates, plus domain renewal handling. Your monthly rate depends on your site and update needs. We agree on the scope before work starts. Cancel any time. Changes to a one-page site are quoted before I start.</p>
        <a class="btn btn-dark mt-5" href="#contact" data-plan="${attr(`Care plan (${careRange()}/mo)`)}">Ask about maintenance</a>
      </div>

      <p class="mx-auto mt-8 max-w-4xl rounded-2xl border border-slate-800 bg-slate-900/50 p-5 text-sm leading-relaxed text-slate-300"><strong class="text-white">Which one do I need?</strong> Starter is one page for <strong class="text-white">${money(starterPrice())} once</strong>${foundingActive() ? ` (${money(site.pricing.starter)} after my first ${site.founding.of} clients)` : ""}. It suits a business that needs its services, hours, photos and phone number in one place. Business is <strong class="text-white">${money(site.pricing.business)} once</strong> for five pages, and adds a custom logo, online booking or a price list, Google Business Profile setup and matching email. Hosting is free on both, and your domain is about $10 to $12 a year, paid to the registrar.</p>

      <h3 class="mt-14 font-display text-xl font-extrabold">Add-ons <span class="mt-1 block text-sm font-sans font-normal text-slate-400 sm:ml-2 sm:mt-0 sm:inline sm:align-middle">Optional extras for your business</span></h3>
      <div class="mt-5 flex flex-col gap-5 rounded-3xl border border-slate-800 bg-slate-900/90 p-7 lg:flex-row lg:items-center lg:justify-between">
        <div class="max-w-2xl"><p class="text-xs font-semibold uppercase tracking-wider text-blue-400">Missed-call text-back</p><p class="mt-1 font-display text-xl font-extrabold">Follow up on the calls you can't answer.</p><p class="mt-2 text-sm text-slate-400">Eligible missed callers get a text, and their replies go straight to your team. Works with any site, month to month, cancel any time. ${textBackTerms} <a class="link" href="/text-back/">How it works</a></p></div>
        <div class="shrink-0 lg:text-right"><p class="font-display text-4xl font-extrabold text-white">${money(site.pricing.textback)}<span class="ml-1 font-sans text-base font-normal text-slate-400">/ month</span></p><p class="mt-1 text-sm font-semibold text-blue-300">+ ${money(site.pricing.textbackSetup)} one-time setup</p><a class="btn btn-dark mt-4" href="#contact" data-plan="${attr(textBackPlan)}">Request a text-back demo</a></div>
      </div>

      <div id="chatbot" class="mt-6 flex flex-col gap-5 rounded-3xl border border-slate-800 bg-slate-900/90 p-7 lg:flex-row lg:items-center lg:justify-between">
        <div class="max-w-2xl"><p class="text-xs font-semibold uppercase tracking-wider text-blue-400">Installed chatbot package</p><p class="mt-1 font-display text-xl font-extrabold">Answer common questions on your website.</p><p class="mt-2 text-sm text-slate-400">A chatbot that answers common questions using your business details. I set it up and install it for you. The monthly price covers hosting, chat use up to a monthly limit and up to 2 answer updates a month. Month to month, cancel any time.</p></div>
        <div class="shrink-0 lg:text-right"><p class="font-display text-4xl font-extrabold text-white">${money(site.pricing.chatbot)}<span class="ml-1 font-sans text-base font-normal text-slate-400">installed</span></p><p class="mt-1 text-sm font-semibold text-blue-300">+ ${money(site.pricing.chatbotMonthly)} / month</p><div class="mt-4 flex flex-wrap gap-3 lg:justify-end"><a class="btn btn-primary chat-try" href="#contact" data-chat-open>Try the chatbot</a><a class="btn btn-dark" href="#contact" data-plan="${attr(chatbotPlan)}">Ask about the chatbot</a></div></div>
      </div>

      <p class="mx-auto mt-8 max-w-4xl text-center text-sm leading-relaxed text-slate-400">You pay a website <strong class="text-white">after</strong> you approve your draft. I confirm every price in writing before anything starts.</p>

      <h3 id="more-services" class="mt-14 font-display text-xl font-extrabold">More services <span class="mt-1 block text-sm font-sans font-normal text-slate-400 sm:ml-2 sm:mt-0 sm:inline sm:align-middle">For specific kinds of business</span></h3>
      <ul class="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
        <li class="flex flex-col rounded-3xl border border-slate-800 bg-slate-900/70 p-6"><p class="text-xs font-semibold uppercase tracking-wider text-blue-400">Appointment-based offices</p><p class="mt-1 font-display text-lg font-extrabold">Missed-call booking agent</p><p class="mt-2 text-sm text-slate-400">Text-back plus real booking: it offers open times and books into your calendar, with a front-desk summary for every booking.</p><p class="mt-3 text-sm font-semibold text-slate-200">${money(site.pricing.agent.setup)} setup + ${money(site.pricing.agent.monthly)}/month</p><a class="btn btn-dark mt-auto w-full" href="#contact" data-plan="${attr(agentPlan)}">Request a booking-agent demo</a></li>
        <li class="flex flex-col rounded-3xl border border-slate-800 bg-slate-900/70 p-6"><p class="text-xs font-semibold uppercase tracking-wider text-blue-400">Dental offices</p><p class="mt-1 font-display text-lg font-extrabold">Booking agent for dental</p><p class="mt-2 text-sm text-slate-400">The booking agent set up for dental front desks, with a live demo line you can call.</p><a class="btn btn-dark mt-auto w-full" href="/dental/">Booking agent for dental offices</a></li>
        <li class="flex flex-col rounded-3xl border border-slate-800 bg-slate-900/70 p-6"><p class="text-xs font-semibold uppercase tracking-wider text-blue-400">Bail bond offices</p><p class="mt-1 font-display text-lg font-extrabold">After-hours call intake</p><p class="mt-2 text-sm text-slate-400">An assistant that answers after-hours calls, collects the details and texts you the lead. 14-day free trial.</p><p class="mt-3 text-sm font-semibold text-slate-200">${intakeActive() ? `<s class="mr-1 text-slate-400">${intake.regular}</s>${intake.founding}` : intake.regular}/month</p><a class="btn btn-dark mt-auto w-full" href="/bail-bonds/">Answering service for bail bond offices</a></li>
      </ul>
    </div>
  </section>

  <!-- PROCESS -->
  <section id="process" class="border-t border-slate-900 bg-slate-900/40 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="process-title">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto max-w-3xl text-center">
        <p class="kicker">How it works</p>
        <h2 id="process-title" class="h2">From &ldquo;we need a website&rdquo; to live in four steps.</h2>
        <p class="mt-4 text-lg text-slate-400">You see a real, clickable draft before you spend a dime, with no card on file.</p>
      </div>
      <ol class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <li class="rounded-2xl border border-slate-800 bg-slate-950 p-6"><p class="text-xs font-semibold uppercase tracking-wider text-blue-400">${site.replyTimeShort} &middot; Free</p><h3 class="mt-1 font-display text-lg font-extrabold">Quick chat</h3><p class="mt-2 text-sm text-slate-400">I reply ${site.replyTime} with a couple of quick questions. A 15-minute call or a few texts, your pick.</p></li>
        <li class="rounded-2xl border border-slate-800 bg-slate-950 p-6"><p class="text-xs font-semibold uppercase tracking-wider text-blue-400">After our chat &middot; Free</p><h3 class="mt-1 font-display text-lg font-extrabold">Your draft</h3><p class="mt-2 text-sm text-slate-400">I build a working draft with your name, services, hours and a custom look, and text you the link.</p></li>
        <li class="rounded-2xl border border-slate-800 bg-slate-950 p-6"><p class="text-xs font-semibold uppercase tracking-wider text-blue-400">Once approved</p><h3 class="mt-1 font-display text-lg font-extrabold">Tweak and launch</h3><p class="mt-2 text-sm text-slate-400">Tell me what to change. Once you love it, you pay, I connect your domain in your name, and you're live.</p></li>
        <li class="rounded-2xl border border-slate-800 bg-slate-950 p-6"><p class="text-xs font-semibold uppercase tracking-wider text-blue-400">After launch</p><h3 class="mt-1 font-display text-lg font-extrabold">Stay current</h3><p class="mt-2 text-sm text-slate-400">New prices, hours or photos? Text them to me, the same person who built your site.</p></li>
      </ol>
      <p class="mx-auto mt-8 max-w-3xl text-center text-sm text-slate-400">Your domain, your files and your accounts stay in your name, and there are no long-term contracts on websites. <a class="link" href="/about/#no-risk">How ownership works</a></p>
    </div>
  </section>

  <!-- FAQ -->
  <section id="faq" class="border-t border-slate-900 bg-slate-900/40 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="faq-title">
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr]">
      <div>
        <p class="kicker">FAQ</p>
        <h2 id="faq-title" class="h2">Questions owners ask me.</h2>
        <p class="mt-4 text-slate-400">Don't see yours? <a class="link" href="/faq/">See every question</a>, <a class="link" href="tel:${site.phone.tel}">call or text</a>, or <a class="link" href="#contact">send a message</a>.</p>
      </div>
      <div class="space-y-3">
${c.faqItems}
      </div>
    </div>
  </section>

  <!-- CONTACT -->
  <section id="contact" class="border-t border-slate-900 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="contact-title">
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1fr_1.15fr]">
      <div>
        <p id="contact-kicker" class="kicker">Website design</p>
        <h2 id="contact-title" class="h2">Get your free working draft.</h2>
        <p id="contact-intro" class="mt-4 text-lg text-slate-400">Tell me a little about your business and I'll build a free, clickable draft.</p>
        <h3 class="mt-8 font-display font-extrabold">What happens next</h3>
        <ol id="contact-website-steps" class="mt-4 space-y-4 text-sm text-slate-300">
          <li class="flex gap-3"><span class="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue-600 font-display text-xs font-extrabold">1</span><span><b class="block text-white">I reply ${site.replyTime}</b>By text or email, with a couple of quick questions.</span></li>
          <li class="flex gap-3"><span class="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue-600 font-display text-xs font-extrabold">2</span><span><b class="block text-white">You get a link to your draft in 2&ndash;3 days</b>A real, working site you can open on your phone and share.</span></li>
          <li class="flex gap-3"><span class="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue-600 font-display text-xs font-extrabold">3</span><span><b class="block text-white">You decide</b>Love it, and we agree on a price before you pay. If not, you owe nothing.</span></li>
        </ol>
        <ol id="contact-chatbot-steps" class="mt-4 list-decimal space-y-3 pl-5 text-sm text-slate-300" hidden>
          <li>I reply ${site.replyTime} to learn about your website and what customers ask.</li>
          <li>You get the scope and price in writing before deciding.</li>
          <li>I set up the chatbot and install it on your website.</li>
        </ol>
        <ol id="contact-textback-steps" class="mt-4 list-decimal space-y-3 pl-5 text-sm text-slate-300" hidden>
          <li>I reply ${site.replyTime} to learn how your calls are handled.</li>
          <li>We walk through an example for your business and check whether your phone setup can connect.</li>
          <li>You get the price and scope in writing before deciding.</li>
        </ol>
        <a class="mt-8 flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:border-blue-600" href="tel:+19013210023"><span class="grid h-12 w-12 place-items-center rounded-xl bg-blue-600"><svg class="icon w-6 h-6" aria-hidden="true"><use href="#i-phone"/></svg></span><span><small class="block text-sm text-slate-400">Rather talk? Call or text Austin</small><b class="font-display text-2xl font-extrabold">(901) 321-0023</b></span></a>
        <p class="mt-4 flex items-center gap-2 text-sm text-slate-400"><svg class="icon w-4 h-4 text-blue-400" aria-hidden="true"><use href="#i-mail"/></svg><a class="tap link" href="mailto:${site.email}">${site.email}</a></p>
      </div>
      <form id="contact-form" class="grid grid-cols-1 gap-4 rounded-3xl border border-blue-900/50 bg-slate-900 p-6 shadow-2xl sm:grid-cols-2 sm:p-8" action="https://api.web3forms.com/submit" method="POST">
        <h3 id="contact-form-title" class="font-display text-xl font-extrabold sm:col-span-2">Request my free draft</h3>
        <p class="-mt-2 text-sm text-slate-400 sm:col-span-2">Takes about a minute. Only your name, business and a way to reach you are required.</p>
        <input type="hidden" name="access_key" value="20844a35-5000-46b3-997a-be5114bb4edf">
        <input type="hidden" name="from_name" value="bartlettwebsitedesign.online">
        <input type="checkbox" name="botcheck" class="hidden" tabindex="-1" autocomplete="off" aria-hidden="true">
        <label class="field">Your name<input name="name" autocomplete="name" required placeholder="e.g. Mike Taylor"></label>
        <label class="field">Business name<input name="business" autocomplete="organization" required placeholder="e.g. Taylor Roofing"></label>
        <label class="field sm:col-span-2">Phone or email<input name="reach" required placeholder="Best number to text, or your email"></label>
        <label class="field">Where are you online now?
          <select name="current"><option>Nowhere yet</option><option>Facebook or Instagram only</option><option>A booking page or Linktree</option><option>An old website</option></select>
        </label>
        <label class="field">What are you interested in?
          <select name="plan" id="plan">${c.planOptions}</select>
        </label>
        <label class="field sm:col-span-2"><span>Anything else? <span class="font-normal text-slate-400">(optional)</span></span><textarea name="message" rows="4" placeholder="Your trade, your website or Facebook page if you have one, and what customers should be able to do"></textarea></label>
        <fieldset class="min-w-0 space-y-3 rounded-2xl border border-slate-700 p-4 text-sm text-slate-300 sm:col-span-2">
          <legend class="px-2 font-semibold text-white">Optional text messages</legend>
          <label class="field" for="sms-mobile">Mobile number for SMS<input id="sms-mobile" name="sms_mobile" type="tel" autocomplete="tel" placeholder="e.g. (901) 555-0123" aria-describedby="sms-help"></label>
          <p id="sms-help">Choose either option, both or neither. Enter your own mobile number if you opt in. You can request a draft without texts.</p>
          <label class="flex items-start gap-3">
            <input id="sms-consent" class="mt-1 h-6 w-6 shrink-0" type="checkbox" name="sms_consent" value="yes" disabled>
            <span>${smsDisclosure}</span>
          </label>
          <label class="flex items-start gap-3">
            <input id="sms-marketing" class="mt-1 h-6 w-6 shrink-0" type="checkbox" name="sms_marketing_consent" value="yes" disabled>
            <span id="sms-marketing-copy">I agree to receive recurring automated marketing texts from Bartlett Website Design at the number I provide about website previews, proposals and web design offers. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is optional and is not a condition of purchase.</span>
          </label>
          <p class="flex flex-wrap items-center gap-x-3"><a class="tap link" href="/privacy/">Privacy Policy</a> <span aria-hidden="true">·</span> <a class="tap link" href="/terms/">SMS Terms</a></p>
          <input type="hidden" name="sms_disclosure_version" value="bwd-website-care-2026-11-15">
          <input type="hidden" name="sms_disclosure" value="${attr(smsDisclosure)}">
          <input type="hidden" name="sms_source" value="${site.url}/#contact">
        </fieldset>
        <button class="btn btn-primary btn-lg sm:col-span-2" type="submit">Get my free draft</button>
        <p class="flex items-center gap-2 text-xs text-slate-400 sm:col-span-2"><svg class="icon w-4 h-4" aria-hidden="true"><use href="#i-lock"/></svg>I use your details to reply about your website. Our form provider delivers your inquiry.</p>
        <p class="text-sm text-slate-400 sm:col-span-2" id="form-status" role="status" aria-live="polite">No payment or card needed. Prefer to talk? Call or text <a class="link" href="tel:+19013210023">(901) 321-0023</a>.</p>
      </form>
    </div>
  </section>
</main>

${c.bottom}

${c.scripts}
</body>
</html>
`;

