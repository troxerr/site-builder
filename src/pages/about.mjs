// About Austin and how ownership works: the long material that used to sit on the homepage.
import { site } from "../lib/ui.mjs";

export default (c) => c.shell(`
<main id="main">
  <!-- ABOUT + PROOF (no invented reviews; the dashed cards show only with ?preview) -->
  <section id="about" class="border-t border-slate-900 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="about-title">
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
      <div>
        ${c.aboutPhoto}
        <p class="kicker">About</p>
        <h1 id="about-title" class="h2">Hi, I'm Austin.</h1>
        <p class="mt-4 text-lg leading-relaxed text-slate-300">I was born in Memphis and have lived in Bartlett for over 15 years. I build websites for the kinds of local businesses I grew up around: contractors, shops, groomers, clinics and salons.</p>
        <p class="mt-4 text-lg leading-relaxed text-slate-300">I built my first fully working website at age 10, in fifth grade. Now, at 23, I build custom sites for local businesses, designed to load fast and do exactly what your customers need.</p>
        <p class="mt-4 text-lg leading-relaxed text-slate-300">When you call or text, you get me. There's no sales team and no call center, and I reply ${site.replyTime}.</p>
        <div class="mt-7 flex flex-col gap-3 sm:flex-row"><a class="btn btn-primary" href="/#contact">Get my free draft<svg class="icon w-5 h-5" aria-hidden="true"><use href="#i-arrow"/></svg></a><a class="btn btn-dark" href="tel:+19013210023"><svg class="icon w-5 h-5" aria-hidden="true"><use href="#i-phone"/></svg>Call or text me</a></div>
      </div>
      <div class="space-y-5">
        <div class="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 class="font-display text-lg font-extrabold">Check it yourself</h2>
          <ul class="mt-4 space-y-3 text-sm text-slate-300">
            <li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span><b class="text-white">Try a live demo.</b> Open <a class="link" href="/demos/summit-roofing/">Summit Roofing</a> or <a class="link" href="/demos/cedar-and-hickory-bbq/">Cedar &amp; Hickory BBQ</a> on your phone and see how fast it loads.</span></li>
            <li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span><b class="text-white">Custom-built, not a template.</b> Every site is designed around your business, your services and your customers.</span></li>
            <li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span><b class="text-white">Local.</b> Based in Bartlett, so we can meet in person if you'd like.</span></li>
            <li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span><b class="text-white">Everything stays in your name.</b> Your domain, your files, your accounts.</span></li>
          </ul>
        </div>
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div class="rounded-2xl border border-slate-800 bg-slate-900 p-6"><h3 class="font-display font-extrabold">A good fit if&hellip;</h3><ul class="mt-3 space-y-2 text-sm text-slate-300"><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span>You run a local service business or trade</span></li><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span>You want more calls, quotes or bookings</span></li><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-blue-400" aria-hidden="true"><use href="#i-check"/></svg><span>You'd rather text a person than learn a website builder</span></li></ul></div>
          <div class="rounded-2xl border border-slate-800 bg-slate-900 p-6"><h3 class="font-display font-extrabold">Probably not if&hellip;</h3><ul class="mt-3 space-y-2 text-sm text-slate-300"><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-slate-400" aria-hidden="true"><use href="#i-x"/></svg><span>You need a big online store</span></li><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-slate-400" aria-hidden="true"><use href="#i-x"/></svg><span>You need custom software or a customer portal</span></li><li class="flex gap-2"><svg class="icon w-4 h-4 shrink-0 mt-1 text-slate-400" aria-hidden="true"><use href="#i-x"/></svg><span>You want someone to run your ads and social media</span></li></ul></div>
        </div>
      </div>
    </div>
${c.testimonials}
  </section>

  <!-- NO RISK -->
  <section id="no-risk" class="border-t border-slate-900 bg-slate-900/40 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="risk-title">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto max-w-3xl text-center">
        <p class="kicker">No risk, no lock-in</p>
        <h2 id="risk-title" class="h2">You keep control of everything.</h2>
        <p class="mt-4 text-lg text-slate-400">Plenty of owners have been burned by a web company that held their site hostage. Here's how I make sure that never happens to you.</p>
      </div>
      <ul class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        <li class="rounded-2xl border border-slate-800 bg-slate-950 p-5"><svg class="icon w-6 h-6 text-blue-400" aria-hidden="true"><use href="#i-eye"/></svg><h3 class="mt-3 font-display font-extrabold">Free draft first</h3><p class="mt-1 text-sm text-slate-400">See your actual site before paying anything.</p></li>
        <li class="rounded-2xl border border-slate-800 bg-slate-950 p-5"><svg class="icon w-6 h-6 text-blue-400" aria-hidden="true"><use href="#i-key"/></svg><h3 class="mt-3 font-display font-extrabold">Your domain, your name</h3><p class="mt-1 text-sm text-slate-400">Registered to you, at cost, not to me.</p></li>
        <li class="rounded-2xl border border-slate-800 bg-slate-950 p-5"><svg class="icon w-6 h-6 text-blue-400" aria-hidden="true"><use href="#i-cloud"/></svg><h3 class="mt-3 font-display font-extrabold">Hosting</h3><p class="mt-1 text-sm text-slate-400">Fast, secure hosting. In the one-page plan's $50 a month, free on Business sites.</p></li>
        <li class="rounded-2xl border border-slate-800 bg-slate-950 p-5"><svg class="icon w-6 h-6 text-blue-400" aria-hidden="true"><use href="#i-file"/></svg><h3 class="mt-3 font-display font-extrabold">Every file is yours</h3><p class="mt-1 text-sm text-slate-400">You get a full copy of the site to keep.</p></li>
        <li class="rounded-2xl border border-slate-800 bg-slate-950 p-5"><svg class="icon w-6 h-6 text-blue-400" aria-hidden="true"><use href="#i-unlock"/></svg><h3 class="mt-3 font-display font-extrabold">No long-term contracts</h3><p class="mt-1 text-sm text-slate-400">Websites are paid once. Monthly plans are month to month.</p></li>
      </ul>
    </div>
  </section>
</main>
`);
