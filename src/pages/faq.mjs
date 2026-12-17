// Every question and answer. The homepage shows the short list.
export default (c) => c.shell(`
<main id="main">
  <!-- FAQ -->
  <section id="faq" class="border-t border-slate-900 bg-slate-900/40 px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="faq-title">
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr]">
      <div>
        <p class="kicker">FAQ</p>
        <h1 id="faq-title" class="h2">Questions owners ask me.</h1>
        <p class="mt-4 text-slate-400">Don't see yours? <a class="link" href="tel:+19013210023">Call or text</a> or <a class="link" href="/#contact">send a message</a>.</p>
      </div>
      <div class="space-y-3">
${c.faqAllItems}
      </div>
    </div>
  </section>
</main>
`);
