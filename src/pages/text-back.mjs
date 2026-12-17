// The missed-call text-back page: the explainer that used to be the second section of the homepage.
import { site, attr, money } from "../lib/ui.mjs";
import { textBackPlan, textBackTerms } from "./home.mjs";

export default (c) => c.shell(`
<main id="main">
  <section id="text-back" class="textback-section px-4 lg:px-8" aria-labelledby="textback-title">
    <div class="mx-auto">
      <div class="textback-layout">
        <div class="textback-copy">
          <h1 id="textback-title" class="h2">Miss a call.<br>Give the customer a way to reply.</h1>
          <p class="textback-intro">When your crew is on a job or your service desk is tied up, missed-call text-back gives eligible callers a way to tell you what they need. Their reply reaches your team so you can follow up with the details in hand.</p>
          <ul class="textback-scope">
            <li>One business line, with a message written for your shop</li>
            <li>Replies forwarded to your team for a personal follow-up</li>
            <li>Setup, testing and ongoing monitoring</li>
          </ul>
          <div class="textback-offer">
            <p><strong>${money(site.pricing.textback)}</strong> / month + ${money(site.pricing.textbackSetup)} one-time setup</p>
            <a class="btn btn-primary" href="/?plan=text-back#contact">Request a text-back demo</a>
          </div>
          <p class="textback-note">Month to month. ${textBackTerms} I'll check your phone setup and confirm usage costs before you commit.</p>
        </div>
        <section class="textback-preview" aria-labelledby="textback-preview-title">
          <div class="textback-preview-header">
            <h2 id="textback-preview-title">Example conversation</h2>
            <p>Interactive preview. No text is sent.</p>
            <div class="textback-switch" role="group" aria-label="Example business" hidden>
              <button type="button" aria-pressed="true" data-textback-example="auto">Auto repair</button>
              <button type="button" aria-pressed="false" data-textback-example="contractor">Contractor</button>
            </div>
          </div>
          <div class="textback-transcript" aria-live="polite" aria-atomic="true">
            <div data-textback-transcript="auto">
              <p class="textback-event">Missed call at an auto repair shop</p>
              <p class="textback-message"><span>Shop · automated text</span>Sorry we missed your call. What vehicle are you bringing in, and what’s going on with it?</p>
              <p class="textback-message textback-message-reply"><span>Customer</span>2018 Honda Civic. The brakes squeal when I slow down. Can you take a look this week?</p>
              <p class="textback-result"><strong>Service desk receives</strong> Vehicle, issue and requested timing.</p>
            </div>
            <div data-textback-transcript="contractor" hidden>
              <p class="textback-event">Missed call while the crew is on a job</p>
              <p class="textback-message"><span>Contractor · automated text</span>Sorry we missed you. What kind of work do you need, and where is the job?</p>
              <p class="textback-message textback-message-reply"><span>Customer</span>We’ve got a roof leak in Bartlett. Could someone come by this week?</p>
              <p class="textback-result"><strong>Crew receives</strong> Job type, location and requested timing.</p>
            </div>
          </div>
        </section>
      </div>
      <figure class="textback-video">
        <div class="textback-video-copy">
          <h3>Watch the missed-call flow in 40 seconds</h3>
          <p id="textback-video-note">A short animation of the missed call, the automatic text and the handoff to your team. It is an illustration; no real customer or business is shown.</p>
        </div>
        <video controls preload="none" playsinline width="960" height="540" poster="/assets/video/missed-call-text-back.jpg" aria-describedby="textback-video-note">
          <source src="/assets/video/missed-call-text-back.mp4" type="video/mp4">
          <track kind="captions" src="/assets/video/missed-call-text-back.vtt" srclang="en" label="English">
          Your browser can't play this video. <a class="link" href="/assets/video/missed-call-text-back.mp4">Open the video file</a>.
        </video>
      </figure>
      <p class="textback-next">Need customers to book directly into your calendar? <a class="link" href="/demos/missed-call-booking-agent/">See the booking agent demo</a>.</p>
      <p class="textback-next">Prefer the website version? <a class="link" href="https://demo.bartlettwebsitedesign.online/" target="_blank" rel="noopener">Try the AI receptionist demo</a>.</p>
    </div>
  </section>
  <section class="border-t border-slate-900 px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="tb-cta-title">
    <div class="mx-auto max-w-3xl text-center">
      <h2 id="tb-cta-title" class="h2">Want to see it work for your business?</h2>
      <p class="mt-4 text-lg text-slate-400">Tell me how your calls are handled today and I'll show you a realistic example. I reply ${site.replyTime}.</p>
      <div class="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"><a class="btn btn-primary" href="/?plan=text-back#contact">Request a text-back demo</a><a class="btn btn-dark" href="/#pricing">See pricing</a></div>
    </div>
  </section>
</main>
`);
