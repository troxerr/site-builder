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
    leak: {
      kicker: 'Leak or stain',
      title: 'Start with where you see it.',
      text: 'Tell MHM where the stain or drip appears, which rooms sit underneath, and whether it gets worse during rain.',
      items: [
        'The room and surface showing the stain or drip',
        'When you first noticed it and whether it returns with heavy rain',
        'Photos from inside — and safe photos of the roof from the ground',
        'Ask about: how the source will be traced before any repair is recommended'
      ]
    },
    shingles: {
      kicker: 'Missing or damaged shingles',
      title: 'Point to the damaged area.',
      text: 'A few missing shingles can be a repair question. The useful details are where they are and how widespread the damage looks.',
      items: [
        'Which slope or side of the roof has missing, lifted or broken shingles',
        'Whether pieces ended up in the yard or gutter',
        'How old the roof is believed to be',
        'Ask about: matching materials and whether a repair makes sense for the roof’s age'
      ]
    },
    storm: {
      kicker: 'Recent storm damage',
      title: 'Start with what changed.',
      text: 'Storm damage is easier to discuss when you separate what you can see from what you suspect.',
      items: [
        'When the storm passed and what you noticed afterward',
        'Visible damage on the roof, siding, gutters or in the yard',
        'Any active leak or water staining inside',
        'Ask about: roof inspection and how repair versus replacement would be evaluated'
      ]
    },
    aging: {
      kicker: 'An aging roof',
      title: 'Think about the roof’s whole life.',
      text: 'If the roof has been repaired before or is nearing the end of its expected years, this is a planning conversation.',
      items: [
        'Approximate age of the roof and any past repairs',
        'Whether you are planning to stay long-term or sell',
        'Any leaks, missing shingles or rising energy bills',
        'Ask about: a roof inspection and what can reasonably wait'
      ]
    },
    selling: {
      kicker: 'Buying or selling',
      title: 'Get a clear read before the deal moves.',
      text: 'A roof inspection can turn a vague concern into specific information for your next conversation.',
      items: [
        'Your timeline and whether the roof is already under contract',
        'Any inspection report notes you want checked',
        'What you know about past repairs or replacements',
        'Ask about: a roof inspection and a written summary of what was found'
      ]
    }
  };

  const tabs = [...document.querySelectorAll('.issue')];
  const kicker = document.getElementById('note-kicker');
  const title = document.getElementById('note-title');
  const text = document.getElementById('note-text');
  const list = document.getElementById('note-list');
  const copy = document.getElementById('copy-notes');
  let current = 'leak';

  function render(key) {
    const d = notes[key];
    current = key;
    kicker.textContent = d.kicker;
    title.textContent = d.title;
    text.textContent = d.text;
    list.replaceChildren(...d.items.map(item => {
      const li = document.createElement('li');
      li.textContent = item;
      return li;
    }));
    tabs.forEach(tab => {
      const on = tab.dataset.issue === key;
      tab.classList.toggle('active', on);
      tab.setAttribute('aria-pressed', String(on));
    });
  }

  tabs.forEach(tab => tab.addEventListener('click', () => render(tab.dataset.issue)));
  if (copy) {
    copy.addEventListener('click', async () => {
      const d = notes[current];
      const note = `MHM Roofing call notes\n${d.kicker}\n${d.text}\n${d.items.map(item => '– ' + item).join('\n')}`;
      try {
        await navigator.clipboard.writeText(note);
        copy.textContent = 'Copied — ready to call MHM';
      } catch (err) {
        copy.textContent = 'Select the notes above to copy';
      }
      window.setTimeout(() => { copy.textContent = 'Copy my roof call notes'; }, 3000);
    });
  }
})();
