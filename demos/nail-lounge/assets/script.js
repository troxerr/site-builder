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
    pedicure: { label: 'Pedicure & gel', title: 'A slow reset for hands or feet.', text: 'A basic pedicure with gel polish is the sort of appointment reviewers describe. Tell the team whether you want a manicure, pedicure or both, and bring a color idea if you have one.', items: ['Say whether you want a basic pedicure, gel polish or both', 'Ask which gel colors are available right now', 'Mention any sensitivities, allergies or nail concerns', 'Ask how long to allow for the appointment'] },
    polish: { label: 'Fresh gel color', title: 'A color that feels like you.', text: 'Reviewers mention a wide selection of gel polish colors. Save a screenshot or describe the palette you have in mind — soft neutral, deep green, a warm red — and ask what the team recommends for your natural nails.', items: ['Bring a photo or name the colors you are drawn to', 'Ask for a gel polish recommendation for your nails', 'Mention if you are considering a pedicure too', 'Confirm current pricing and how long the color should last'] },
    extra: { label: 'Waxing or lashes', title: 'A little extra self-care.', text: 'Nail Lounge is listed under nails, waxing and eyelash services. Call to confirm the exact treatment, timing and price before you book.', items: ['Name the waxing or lash service you are interested in', 'Ask whether a patch test or consultation is recommended', 'Mention sensitivities or products you are currently using', 'Confirm the current menu, price and appointment length'] },
    unsure: { label: 'Not sure yet', title: 'Start with how you want to feel.', text: 'Tell the team whether you want a tidy-up, a fresh gel color or a fuller reset for hands and feet. They can help narrow the menu when you call.', items: ['Describe the result you want, rather than a service name', 'Share any nail concerns, sensitivities or allergies', 'Ask what the team would recommend for a first visit', 'Confirm current services, timing and pricing'] }
  };
  const moods = [...document.querySelectorAll('.mood')];
  const kicker = document.getElementById('mood-kicker');
  const title = document.getElementById('mood-title');
  const text = document.getElementById('mood-text');
  const list = document.getElementById('mood-list');
  const copy = document.getElementById('copy-booking');
  let current = 'pedicure';
  function render() {
    const d = notes[current];
    kicker.textContent = d.label; title.textContent = d.title; text.textContent = d.text;
    list.replaceChildren(...d.items.map(item => { const li = document.createElement('li'); li.textContent = item; return li; }));
    moods.forEach(m => { const on = m.dataset.focus === current; m.classList.toggle('active', on); m.setAttribute('aria-pressed', String(on)); });
  }
  moods.forEach(m => m.addEventListener('click', () => { current = m.dataset.focus; render(); }));
  if (copy) copy.addEventListener('click', async () => {
    const d = notes[current];
    const note = 'Nail Lounge booking note\n' + d.label + '\n' + d.title + '\n' + d.text + '\n' + d.items.map(item => '– ' + item).join('\n') + '\n376 Perkins Extd #205, Memphis TN 38117\n(901) 406-0150';
    try { await navigator.clipboard.writeText(note); copy.textContent = 'Copied — ready to call'; }
    catch (err) { copy.textContent = 'Select the note above to copy'; }
    window.setTimeout(() => { copy.textContent = 'Copy my booking note'; }, 3000);
  });
  render();
})();
