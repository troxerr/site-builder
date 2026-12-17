// Switches between the example text-back conversations.
const exampleControls = document.querySelector(".textback-switch");
const examples = exampleControls.querySelectorAll("button");
const transcripts = document.querySelectorAll("[data-textback-transcript]");
exampleControls.hidden = false;
examples.forEach((button) => button.addEventListener("click", () => {
  examples.forEach((example) => example.setAttribute("aria-pressed", String(example === button)));
  transcripts.forEach((transcript) => {
    transcript.hidden = transcript.dataset.textbackTranscript !== button.dataset.textbackExample;
  });
}));
