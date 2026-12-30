// The three free tools: missed-call calculator, website checklist and quote estimator demo.
import { site, money as price } from "../lib/ui.mjs";
import { TRADES, CHECKS, grade, missedCalls, money, quoteRange, sizeText } from "../js/estimates.js";

const PANEL = "rounded-3xl border border-slate-800 bg-slate-900 p-6 sm:p-8";
const slider = ({ id, name, label, out, min, max, step, value }) => `<div>
            <div class="flex items-center justify-between gap-4"><label class="font-semibold text-white" for="${id}">${label}</label><output class="shrink-0 font-semibold text-blue-300" id="${id}-out" for="${id}">${out}</output></div>
            <input class="mt-3 h-2 w-full cursor-pointer accent-blue-500" type="range" id="${id}"${name ? ` name="${name}"` : ""} min="${min}" max="${max}" step="${step}" value="${value}">
          </div>`;
const intro = (kicker, title, text) => `<div class="max-w-3xl">
        <p class="kicker">${kicker}</p>
        <h1 class="h2">${title}</h1>
        <p class="mt-4 text-lg text-slate-300">${text}</p>
      </div>`;
const next = (title, text, buttons) => `  <section class="border-t border-slate-900 px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="next-title">
    <div class="mx-auto max-w-3xl text-center">
      <h2 id="next-title" class="h2">${title}</h2>
      <p class="mt-4 text-lg text-slate-400">${text}</p>
      <div class="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">${buttons}</div>
    </div>
  </section>`;
const page = (c, body, after) => c.shell(`
<main id="main">
  <section class="px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-6xl">
      ${body}
    </div>
  </section>
${after}
</main>
`);

const START = { calls: 5, value: 1500, rate: 30 };
export const missedCallCalculator = (c) => {
  const total = missedCalls(START);
  return page(c, `${intro("Free calculator", "What are missed calls costing you?", "Use your call log from a typical week. Count first-time inquiries and skip repeat calls from the same person. Enter your average job value and the share of inquiries you usually book. Nothing you enter is sent or saved.")}
      <div class="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form class="space-y-7 ${PANEL}" id="missed-call-form" aria-label="Missed-call calculator">
          ${slider({ id: "job-value", label: "Average job value", out: money(START.value), min: 100, max: 15000, step: 100, value: START.value })}
          ${slider({ id: "calls", label: "New-customer calls missed per week", out: START.calls, min: 1, max: 35, step: 1, value: START.calls })}
          ${slider({ id: "close-rate", label: "Share of those calls you would normally win", out: `${START.rate}%`, min: 5, max: 70, step: 5, value: START.rate })}
        </form>
        <div class="${PANEL}" aria-live="polite">
          <h2 class="font-display text-xl font-extrabold text-white">Possible missed work</h2>
          <p class="mt-5 text-sm text-slate-300">Per month</p>
          <p class="font-display text-3xl font-extrabold text-white" id="month-total">${money(total.month)}</p>
          <p class="mt-5 text-sm text-slate-300">Per year</p>
          <p class="font-display text-4xl font-extrabold text-white" id="year-total">${money(total.year)}</p>
          <p class="mt-6 text-sm text-slate-300">This is the most those calls could be worth at your numbers. Some callers leave a message or try again, so your real figure is likely lower.</p>
        </div>
      </div>
      <p class="mt-6 max-w-3xl text-slate-300">If you miss calls while you’re on a job, give customers a second way to reach you. See how a quote form works on a <a class="link font-semibold" href="/memphis/">Memphis contractor website</a> or compare <a class="link font-semibold" href="/#pricing">Bartlett Website Design’s website plans</a>.</p>`,
  next("Give missed callers a way to reply", `Missed-call text-back sends eligible callers a text when you can't answer. It is ${price(site.pricing.textbackSetup)} to set up, then ${price(site.pricing.textback)} a month.`,
    '<a class="btn btn-primary" href="/text-back/">See how text-back works</a><a class="btn btn-dark" href="/?plan=text-back#contact">Request a text-back demo</a>'));
};

const CHECKLIST = [
  ["Tap-to-call button on phones", "Visitors can call you with one tap from any page."],
  ["Loads quickly on a phone", "Try it on cellular data. The page should be readable within a few seconds."],
  ["An easy way to get a price", "A quote form or estimator that takes a minute or less."],
  ["Your trade and towns near the top", "Visitors can tell what you do and where you work without scrolling."],
  ["Real customer reviews on the homepage", "Shown with permission, or linked to your Google profile."],
  ["A plan for missed calls", "Callers get a text or a quick call back when you can't answer."],
  ["Business details search engines can read", "LocalBusiness structured data with your name, phone number and service area."],
  ["Photos of your own work", "Real jobs, people or premises instead of stock photos."],
];
if (CHECKLIST.length !== CHECKS) throw new Error("CHECKS in src/js/estimates.js must match the checklist");
const websiteCheck = `  <section id="website-check" class="border-t border-slate-900 px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="check-title">
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-14">
      <div>
        <p class="kicker">Free website check</p>
        <h2 id="check-title" class="h2">Want me to check it for you?</h2>
        <p class="mt-4 text-lg text-slate-300">I'll open your site on my phone, go through these five things, and email you the one thing I'd fix first. It's free, and I reply ${site.replyTime}.</p>
        <ol class="mt-6 list-decimal space-y-2 pl-5 text-slate-300">
          <li>Does it load without a security warning?</li>
          <li>Does the Website button on your Google listing work?</li>
          <li>Can a customer call you with one tap?</li>
          <li>Are your trade and towns clear without scrolling?</li>
          <li>Is there an easy way to ask for a quote?</li>
        </ol>
        <p class="mt-6 text-slate-300">No website yet? <a class="link" href="/#contact">Ask for a free draft instead</a>.</p>
      </div>
      <form id="contact-form" class="grid grid-cols-1 gap-4 self-start ${PANEL}" action="https://api.web3forms.com/submit" method="POST" aria-labelledby="check-form-title">
        <h3 id="check-form-title" class="font-display text-xl font-extrabold text-white">Check my website</h3>
        <input type="hidden" name="access_key" value="${site.formKey}">
        <input type="hidden" name="from_name" value="bartlettwebsitedesign.online">
        <input type="checkbox" name="botcheck" class="hidden" tabindex="-1" autocomplete="off" aria-hidden="true">
        <label class="field">Your website or Google listing<input name="website" required maxlength="300" autocapitalize="none" spellcheck="false" placeholder="e.g. taylorroofing.com"></label>
        <label class="field">Your email<input name="email" type="email" autocomplete="email" required placeholder="Where I should send it"></label>
        <button class="btn btn-primary btn-lg" type="submit">Check my website</button>
        <p id="form-status" role="status" class="text-sm"></p>
        <p class="text-sm text-slate-400">I'll use your email to send the check and answer your replies. It won't go on a mailing list. <a class="link" href="/privacy/">Privacy policy</a></p>
      </form>
    </div>
  </section>`;
export const websiteGrader = (c) => page(c, `${intro("Free checklist", "How does your website score?", "Open your website on your phone and tick each thing it already has. Your ticks stay on this page: they aren't sent or saved.")}
      <form class="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3" id="grader" aria-label="Website checklist">
        <fieldset class="lg:col-span-2">
          <legend class="sr-only">What your website has</legend>
          <div class="space-y-3">
${CHECKLIST.map(([title, text], i) => `          <label class="flex cursor-pointer items-start gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5" for="check-${i + 1}"><input class="mt-1 h-5 w-5 shrink-0 accent-blue-500" type="checkbox" id="check-${i + 1}"><span><span class="block font-semibold text-white">${title}</span><span class="mt-1 block text-sm text-slate-300">${text}</span></span></label>`).join("\n")}
          </div>
        </fieldset>
        <div class="self-start ${PANEL} lg:sticky lg:top-28" aria-live="polite">
          <h2 class="font-display text-xl font-extrabold text-white">Your score</h2>
          <p class="mt-3 font-display text-4xl font-extrabold text-white" id="grade-score">0 of ${CHECKS}</p>
          <p class="mt-3 text-slate-300" id="grade-note">${grade(0)}</p>
          <p class="mt-5 text-sm text-slate-300">This is a self-check of common basics. It does not scan your site or predict sales.</p>
        </div>
      </form>`,
websiteCheck + "\n" + next("See what a new site could look like", `I'll build a free working draft for your business before you pay. I reply ${site.replyTime}.`,
  '<a class="btn btn-primary" href="/#contact">Get my free draft</a><a class="btn btn-dark" href="/demos/">See website demos</a>'));

const select = (id, name, { label, options }) => `<label class="field" for="${id}">${label}<select id="${id}" name="${name}">${options.map(([v, text]) => `<option value="${v}">${text}</option>`).join("")}</select></label>`;
const tradeForm = ([key, t], i) => `          <form class="space-y-7" data-trade="${key}" aria-label="${t.label} estimate"${i ? " hidden" : ""}>
          ${slider({ id: `${key}-size`, name: "size", out: sizeText(key, t.size.value), ...t.size })}
          ${select(`${key}-first`, "first", t.first)}
          ${select(`${key}-second`, "second", t.second)}
          </form>`;
export const quoteGenerator = (c) => {
  const trades = Object.entries(TRADES), [firstKey, first] = trades[0];
  return page(c, `${intro("Interactive demo", "Let customers price a job on your website", "This is the kind of estimator I can add to a contractor's website. Pick a trade and change the options to try it.")}
      <div class="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div class="${PANEL}">
          <div class="mb-7 flex flex-wrap gap-2" role="group" aria-label="Trade" data-trade-switch hidden>${trades.map(([key, t], i) => `<button class="trade-tab${i ? "" : " is-active"}" type="button" data-trade="${key}" aria-pressed="${!i}">${t.tab}</button>`).join("")}</div>
${trades.map(tradeForm).join("\n")}
        </div>
        <div class="${PANEL}">
          <h2 class="font-display text-xl font-extrabold text-white">Sample estimate</h2>
          <p class="mt-3 font-display text-3xl font-extrabold text-white" id="quote-total" aria-live="polite">${quoteRange(firstKey, first.size.value, first.first.options[0][0], first.second.options[0][0])}</p>
          <p class="mt-5 text-slate-300">These are made-up prices for the demo. They are not a quote or a guide to local rates.</p>
          <p class="mt-4 text-slate-300">On your site, the estimator would use your prices and could ask for contact details, so the request comes to you.</p>
        </div>
      </div>`,
  next("Want one with your prices?", `Tell me what you sell and how you price it, and I'll tell you what it would take. I reply ${site.replyTime}.`,
    '<a class="btn btn-primary" href="/#contact">Ask about an estimator</a><a class="btn btn-dark" href="/#pricing">See website pricing</a>'));
};
