import { site } from "../lib/ui.mjs";

export const privacy = (c) => c.shell(`
<main id="main">
  <section class="relative overflow-hidden bg-gradient-to-b from-brand/25 via-slate-950 to-slate-950 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
    <div class="mx-auto max-w-3xl">
      <p class="kicker">Legal</p>
      <h1 class="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Privacy Policy</h1>
      <p class="mt-3 text-sm text-slate-400">Effective January 1, 2027</p>
      <div class="mt-9 space-y-7 text-sm leading-relaxed text-slate-300">
<div>
  <h2 class="font-display text-xl font-extrabold text-white">Who we are</h2>
  <p class="mt-3">Bartlett Website Design provides website design and missed-call text-back services for local businesses. This policy explains how we handle information collected through our website, phone number, and SMS messages.</p>
</div>
<div>
  <h2 class="font-display text-xl font-extrabold text-white">Information we collect</h2>
  <p class="mt-3">When you contact us, we may collect your name, phone number, email address, business name, the content of your message or inquiry, and basic technical information such as your browser type and pages visited.</p>
</div>
<div>
  <h2 class="font-display text-xl font-extrabold text-white">How we use your information</h2>
  <p class="mt-3">We use your information to respond to your inquiry, provide a requested draft or quote, deliver missed-call text-back messages, forward your replies to the business owner, maintain records, and improve our services. We send marketing texts about our website services only if you separately opt in.</p>
</div>
<div>
  <h2 class="font-display text-xl font-extrabold text-white">SMS messaging</h2>
  <p class="mt-3">Our <a class="link" href="/#contact">inquiry form</a> has two optional, unchecked boxes. One allows a missed-call follow-up about your website inquiry. The other allows recurring automated marketing texts about website previews, proposals and web design offers. You can choose either, both or neither. Providing a number or calling us does not grant marketing permission.</p>
  <p class="mt-3">For each program you select, we record your mobile number, choice, disclosure wording and version, source page and browser timestamp. Our form provider delivers this record to our business inbox with a receipt time. We review it before authorizing messages and keep opt-out records to prevent further sends. Reply STOP to opt out or HELP for help. See our <a class="link" href="/terms/">SMS Terms</a>.</p>
  <p class="mt-3">We do not share, sell, rent, or provide your mobile phone number, SMS opt-in data, or messaging consent data to third parties or affiliates for marketing or promotional purposes. Mobile information is used only to deliver the messaging program you requested and to support that conversation.</p>
</div>
<div>
  <h2 class="font-display text-xl font-extrabold text-white">Website chat</h2>
  <p class="mt-3">The chat on our homepage is an automated assistant, not a person. What you type is sent to our AI provider, Anthropic, which writes the answers and may keep messages for a limited time under its own policies. We do not save chat messages. We keep usage counts, and a scrambled form of your IP address for about a day to limit misuse. Please do not enter sensitive information in the chat.</p>
</div>
<div>
  <h2 class="font-display text-xl font-extrabold text-white">Sharing and service providers</h2>
  <p class="mt-3">We may share information with service providers that help us operate our business, such as our website host, form processor, SMS provider (Twilio), and AI provider for website chat (Anthropic), solely to deliver the services you request. We do not sell personal information. We may disclose information when required by law.</p>
</div>
<div>
  <h2 class="font-display text-xl font-extrabold text-white">Retention and security</h2>
  <p class="mt-3">We retain inquiry and messaging records only as long as needed to respond, maintain business records, or comply with legal obligations. We use reasonable safeguards, but no method of transmission or storage is completely secure.</p>
</div>
<div>
  <h2 class="font-display text-xl font-extrabold text-white">Your choices</h2>
  <p class="mt-3">You can opt out of SMS at any time by replying STOP. You can ask us to access, correct, or delete your information by emailing <a class="link" href="mailto:${site.email}">${site.email}</a>. We may need to retain certain records for legal or operational reasons.</p>
</div>
<div>
  <h2 class="font-display text-xl font-extrabold text-white">Changes</h2>
  <p class="mt-3">We may update this policy from time to time. The effective date above shows the latest version. Material changes will be posted on this page.</p>
</div>
</div>
      <p class="mt-10 text-sm text-slate-400">Questions? Email <a class="link" href="mailto:${site.email}">${site.email}</a> or call or text <a class="link" href="tel:${site.phone.tel}">${site.phone.display}</a>.</p>
    </div>
  </section>
</main>
`);

export const smsTerms = (c) => c.shell(`
<main id="main">
  <section class="relative overflow-hidden bg-gradient-to-b from-brand/25 via-slate-950 to-slate-950 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
    <div class="mx-auto max-w-3xl">
      <p class="kicker">Legal</p>
      <h1 class="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">SMS Terms</h1>
      <p class="mt-3 text-sm text-slate-400">Effective January 1, 2027</p>
      <div class="mt-9 space-y-7 text-sm leading-relaxed text-slate-300">
<div>
  <h2 class="font-display text-xl font-extrabold text-white">SMS terms</h2>
  <p class="mt-3">Bartlett Website Design offers two optional text programs. Enter your own mobile number and check the corresponding box on our <a class="link" href="/#contact">inquiry form</a>. You may choose either, both or neither. Calling us or requesting a draft alone does not enroll you.</p>
  <p class="mt-3"><strong>Missed-call follow-up.</strong> We send one automated text after a missed call about your website-design inquiry. Further service replies respond to your messages. This choice does not authorize marketing.</p>
  <p class="mt-3"><strong>Marketing texts.</strong> With your separate express written consent, Bartlett Website Design may send recurring automated texts from (844) 569-5383 about website previews, proposals and web design offers. You can withdraw consent at any time.</p>
</div>
<div>
  <h2 class="font-display text-xl font-extrabold text-white">Message frequency and cost</h2>
  <p class="mt-3">Message frequency varies for marketing and depends on your inquiries for customer care. Message and data rates may apply. Consent is optional and is not a condition of purchase.</p>
</div>
<div>
  <h2 class="font-display text-xl font-extrabold text-white">Opting out and help</h2>
  <p class="mt-3">Reply <strong class="text-white">STOP</strong> to opt out at any time. Reply <strong class="text-white">HELP</strong> for help, or contact us at <a class="link" href="mailto:${site.email}">${site.email}</a>. Opt-out requests are honored promptly.</p>
</div>
<div>
  <h2 class="font-display text-xl font-extrabold text-white">Accuracy and availability</h2>
  <p class="mt-3">You agree to provide accurate contact information. Wireless carriers are not liable for delayed or undelivered messages. The service may be unavailable during maintenance or events outside our control.</p>
</div>
<div>
  <h2 class="font-display text-xl font-extrabold text-white">Privacy</h2>
  <p class="mt-3">Our <a class="link" href="/privacy/">Privacy Policy</a> explains what information we collect and how we use it, including our commitment not to share mobile numbers or messaging consent data with third parties for marketing.</p>
</div>
<div>
  <h2 class="font-display text-xl font-extrabold text-white">Contact</h2>
  <p class="mt-3">Bartlett Website Design, Bartlett, TN. Call or text <a class="link" href="tel:${site.phone.tel}">${site.phone.display}</a> or email <a class="link" href="mailto:${site.email}">${site.email}</a>.</p>
</div>
</div>
      <p class="mt-10 text-sm text-slate-400">Questions? Email <a class="link" href="mailto:${site.email}">${site.email}</a> or call or text <a class="link" href="tel:${site.phone.tel}">${site.phone.display}</a>.</p>
    </div>
  </section>
</main>
`);
