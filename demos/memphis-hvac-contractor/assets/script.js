(function () {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  const notes = {
    cooling: { label: 'Not cooling enough', title: 'The house won’t get comfortable.', text: 'Describe the gap between the thermostat setting and what the house actually feels like, and whether any rooms are worse than others.', items: ['Your thermostat setting and the actual temperature', 'When you first noticed the problem and if it is constant', 'Whether the outdoor unit is running or making any noise', 'Your system’s approximate age and the last time it was serviced'] },
    heating: { label: 'Not heating enough', title: 'The warmth isn’t reaching the rooms.', text: 'Note the thermostat setting, the temperature you are feeling and whether the system runs, stops early or never starts.', items: ['Your thermostat setting and what the house actually feels like', 'Which rooms are coldest and whether the problem began suddenly', 'Any unusual sounds, smells or short cycling', 'Your system’s approximate age and service history'] },
    noise: { label: 'Noise, smell or leak', title: 'Something changed. Point to it.', text: 'Describe the sound, smell or water you notice and where it is coming from. If anything smells like gas or burning, leave and call 911 or the utility first.', items: ['What the sound, smell or leak is like and where it is coming from', 'When it started and whether it happens on startup or constantly', 'Whether you see ice, water or debris around the equipment', 'Any recent work, storm or power interruption'] },
    replacement: { label: 'Planning a replacement', title: 'Start with the whole house.', text: 'A replacement conversation is a good time to talk about comfort, efficiency and what you want the next system to handle.', items: ['The approximate age and type of your current system', 'What is not working well today: hot rooms, high bills, frequent repairs', 'Any plans for an addition, renovation or extended vacancy', 'Questions about equipment options, timeline and what the estimate covers'] }
  };
  const tabs = [...document.querySelectorAll('.tab')];
  const label = document.getElementById('call-label');
  const title = document.getElementById('call-title');
  const text = document.getElementById('call-text');
  const list = document.getElementById('call-list');
  const copy = document.getElementById('copy-call');
  let current = 'cooling';
  function render() {
    const d = notes[current];
    label.textContent = d.label; title.textContent = d.title; text.textContent = d.text;
    list.replaceChildren(...d.items.map(item => { const li = document.createElement('li'); li.textContent = item; return li; }));
    tabs.forEach(t => { const on = t.dataset.issue === current; t.classList.toggle('active', on); t.setAttribute('aria-pressed', String(on)); });
  }
  tabs.forEach(t => t.addEventListener('click', () => { current = t.dataset.issue; render(); }));
  if (copy) copy.addEventListener('click', async () => {
    const d = notes[current];
    const note = 'Memphis HVAC Contractor call note\n' + d.label + '\n' + d.title + '\n' + d.text + '\n' + d.items.map(item => '– ' + item).join('\n');
    try { await navigator.clipboard.writeText(note); copy.textContent = 'Copied — ready to call'; }
    catch (err) { copy.textContent = 'Select the note above to copy'; }
    window.setTimeout(() => { copy.textContent = 'Copy my HVAC call note'; }, 3000);
  });
  render();
})();
