import { leadForm } from "./lead-form.js";


// Keep the curated five in the same order on every visit.
document.querySelectorAll(".work-item:not(.wide)").forEach((li) => { li.hidden = false; });

// Plan buttons preselect the plan in the form
const plan = document.getElementById("plan");
const formTitle = document.getElementById("contact-form-title");
const contactTitle = document.getElementById("contact-title");
const contactKicker = document.getElementById("contact-kicker");
const contactIntro = document.getElementById("contact-intro");
const websiteSteps = document.getElementById("contact-website-steps");
const textbackSteps = document.getElementById("contact-textback-steps");
const chatbotSteps = document.getElementById("contact-chatbot-steps");
const submit = plan.form.querySelector('button[type="submit"]');
const websiteIntro = contactIntro.textContent;

function updateInquiry() {
  const textback = plan.value.startsWith("Missed-call text-back");
  const booking = plan.value.startsWith("Missed-call booking agent");
  const chatbot = plan.value.startsWith("Installed chatbot");
  const phoneService = textback || booking;
  const service = booking ? "booking agent" : "text-back";
  contactKicker.textContent = chatbot ? "Website chatbot" : phoneService ? "Phone workflow" : "Website design";
  contactTitle.textContent = chatbot ? "Get a chatbot installed on your website." : phoneService ? `See how ${service} would work for you.` : "Get your free working draft.";
  contactIntro.textContent = chatbot ? "Tell me about your website and the questions customers ask most. I’ll confirm what the chatbot will cover before you commit." : phoneService ? "Tell me how your business handles calls today. I’ll show you a realistic example and check what would work with your setup." : websiteIntro;
  formTitle.textContent = chatbot ? "Ask about the chatbot" : phoneService ? `Request a ${service} demo` : "Request my free draft";
  if (!submit.disabled) submit.textContent = chatbot ? "Ask about the chatbot" : phoneService ? `Request my ${service} demo` : "Get my free draft";
  websiteSteps.hidden = phoneService || chatbot;
  chatbotSteps.hidden = !chatbot;
  textbackSteps.hidden = !phoneService;
}

plan.addEventListener("change", updateInquiry);
window.addEventListener("pageshow", updateInquiry);
document.querySelectorAll("[data-plan]").forEach((link) => link.addEventListener("click", () => {
  plan.value = link.dataset.plan;
  updateInquiry();
}));
// A link like /?plan=text-back#contact preselects the text-back plan
if (new URLSearchParams(location.search).get("plan") === "text-back") {
  const o = [...plan.options].find((x) => x.value.startsWith("Missed-call text-back"));
  if (o) plan.value = o.value;
}
updateInquiry();

const consent = document.getElementById("sms-consent");
const marketing = document.getElementById("sms-marketing");
const mobile = document.getElementById("sms-mobile");

function mobileE164(value) {
  const digits = value.trim().replace(/[\s().-]/g, "");
  if (/^(?:\+?1)?[2-9]\d{2}[2-9]\d{6}$/.test(digits)) return "+1" + digits.slice(-10);
  return "";
}

function validateSms() {
  mobile.required = consent.checked || marketing.checked;
  const invalid = mobile.required && mobile.value.trim() && !mobileE164(mobile.value);
  mobile.setCustomValidity(invalid ? "Enter a valid US mobile number, or clear both SMS choices." : "");
}

consent.addEventListener("change", validateSms);
marketing.addEventListener("change", validateSms);
mobile.addEventListener("input", validateSms);
window.addEventListener("pageshow", validateSms);
consent.form.addEventListener("reset", () => queueMicrotask(validateSms));
consent.form.addEventListener("formdata", ({ formData }) => {
  const at = new Date().toISOString();
  const phone = mobileE164(mobile.value);
  if (consent.checked && phone) {
    formData.set("sms_mobile", phone);
    formData.set("sms_consent_at", at);
  } else {
    formData.set("sms_consent", "no");
    formData.delete("sms_mobile");
    formData.delete("sms_disclosure");
    formData.delete("sms_disclosure_version");
    formData.delete("sms_source");
  }
  if (marketing.checked && phone) {
    formData.set("sms_marketing_mobile", phone);
    formData.set("sms_marketing_consent_at", at);
    formData.set("sms_marketing_disclosure", document.getElementById("sms-marketing-copy").textContent);
    formData.set("sms_marketing_disclosure_version", "bwd-marketing-2027-01-01");
    formData.set("sms_marketing_source", location.origin + "/#contact");
  } else {
    formData.set("sms_marketing_consent", "no");
  }
});
marketing.disabled = false;
consent.disabled = false;
validateSms();

leadForm({
  idle: "Get my free draft",
  success: "Got it, thanks! I'll reply " + __REPLY__ + " with a couple of quick questions. Nothing to pay unless you love your draft.",
  subject: (f) => {
    const p = f.plan.value;
    return (p.startsWith("Missed-call booking agent") ? "Booking agent inquiry: " : p.includes("text-back") ? "Text-back inquiry: " : p.startsWith("Installed chatbot") ? "Chatbot inquiry: " : "Free draft request: ") + f.business.value + " (" + p + ")";
  },
  redirect: (f) => (f.plan.value.startsWith("Missed-call booking agent") ? "/thanks/booking-agent/" : "/thanks/"),
});

