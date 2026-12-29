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

  const work = {
    remove: {
      kicker: 'Tree removal',
      title: 'A tree needs to come down.',
      text: 'Tell Venegas roughly how tall the tree is, whether anything is growing around its base, and how easy it is to reach from the street or driveway.'
    },
    trim: {
      kicker: 'Trimming & pruning',
      title: 'Limbs need a little guidance.',
      text: 'Point out which branches are causing the problem — over the roof, across a driveway or blocking light — and what you want the tree to look like afterward.'
    },
    storm: {
      kicker: 'Storm cleanup',
      title: 'Weather left a mess behind.',
      text: 'Describe what came down, what it is resting on, and whether the yard is still safe to walk through. Keep people and pets away from damaged trees.'
    }
  };
  const place = {
    open: { label: 'Open yard', nearby: 'open yard', access: 'ask how the crew prefers to reach the tree', caution: 'Ask how branches and debris will be handled so your yard is left tidy.', item: 'Where you want the wood and debris to end up.' },
    house: { label: 'House or roof', nearby: 'house or roof', access: 'mention how close the canopy is to your roof and any wires', caution: 'Do not go onto the roof to inspect damage yourself — describe what you can see safely from the ground.', item: 'How close limbs or branches sit to the roof and windows.' },
    fence: { label: 'Fence or driveway', nearby: 'fence or driveway', access: 'mention gates, parked cars and any tight corners', caution: 'Note which fence sections, gates or vehicles need to be kept clear while the crew works.', item: 'Photos taken from the driveway or yard edge, if you can do so safely.' },
    line: { label: 'Near a utility line', nearby: 'utility line', access: 'keep well away until the utility company confirms it is safe', caution: 'Treat every utility line as live. Keep clear and call 911 or the utility company before arranging tree work.', item: 'The location of the line so Venegas can tell you whether the utility must be involved first.' }
  };

  const workChips = [...document.querySelectorAll('[data-work]')];
  const placeChips = [...document.querySelectorAll('[data-place]')];
  const kicker = document.getElementById('tree-kicker');
  const title = document.getElementById('tree-title');
  const text = document.getElementById('tree-text');
  const list = document.getElementById('tree-list');
  const copy = document.getElementById('copy-tree');
  let selectedWork = 'remove';
  let selectedPlace = 'open';

  function render() {
    const w = work[selectedWork];
    const p = place[selectedPlace];
    kicker.textContent = w.kicker + ' · ' + p.label;
    title.textContent = w.title + (selectedPlace === 'line' ? ' — stay clear.' : '');
    text.textContent = w.text + (selectedPlace === 'line' ? ' ' + p.caution : '');
    list.replaceChildren(...[
      'The tree’s approximate height and the area around its base.',
      'The tree is near a ' + p.nearby + ' — ' + p.access + '.',
      p.item
    ].map(item => { const li = document.createElement('li'); li.textContent = item; return li; }));
    workChips.forEach(c => { const on = c.dataset.work === selectedWork; c.classList.toggle('active', on); c.setAttribute('aria-pressed', String(on)); });
    placeChips.forEach(c => { const on = c.dataset.place === selectedPlace; c.classList.toggle('active', on); c.setAttribute('aria-pressed', String(on)); });
  }
  workChips.forEach(c => c.addEventListener('click', () => { selectedWork = c.dataset.work; render(); }));
  placeChips.forEach(c => c.addEventListener('click', () => { selectedPlace = c.dataset.place; render(); }));
  if (copy) copy.addEventListener('click', async () => {
    const rows = [...list.children].map(li => '– ' + li.textContent).join('\n');
    const note = 'Tree Service Venegas call notes\n' + kicker.textContent + '\n' + title.textContent + '\n' + text.textContent + '\n' + rows;
    try { await navigator.clipboard.writeText(note); copy.textContent = 'Copied — ready to call Venegas'; }
    catch (err) { copy.textContent = 'Select the note above to copy'; }
    window.setTimeout(() => { copy.textContent = 'Copy my tree note'; }, 3000);
  });
  render();
})();
