(() => {
  const menuButton = document.querySelector('.menu-btn');
  const nav = document.getElementById('primary-nav');
  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    };
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  const moods = {
    dark: {
      heading: 'Ink, oxblood and a little smoke.',
      summary: 'A deep, glossy set with one detail that catches the light.',
      ideas: [
        'Start with black cherry, oxblood or soft black',
        'Try an almond or stiletto shape',
        'Add one chrome accent, a smoky swirl or fine wine-red line'
      ]
    },
    bright: {
      heading: 'Sunshine, with a little mischief.',
      summary: 'Two bright colors that make each other pop, plus a flash of gold.',
      ideas: [
        'Pick a citrus, coral or fuchsia as the main color',
        'Try a short square or soft coffin shape',
        'Ask for mismatched tips, tiny stars or an abstract swirl'
      ]
    },
    clean: {
      heading: 'Quiet, polished, put together.',
      summary: 'The one-color set that still gets noticed when the light hits.',
      ideas: [
        'Think milky white, sheer pink or a deep glossy green',
        'Try a short almond or rounded square',
        'Keep it simple with a micro-French tip or one fine gold line'
      ]
    },
    occasion: {
      heading: 'Dressed up and impossible to ignore.',
      summary: 'A little extra shine for a date, a dinner or a night out.',
      ideas: [
        'Choose burgundy, inked black or metallic gold',
        'Try a medium almond with a softly pointed tip',
        'Ask about chrome, a velvet effect or a bloom of glitter'
      ]
    }
  };

  const heading = document.getElementById('mood-heading');
  const summary = document.getElementById('mood-summary');
  const list = document.getElementById('mood-list');
  const copyButton = document.getElementById('copy-mood');
  const status = document.getElementById('mood-status');
  const state = { key: 'dark' };

  const render = () => {
    const mood = moods[state.key];
    if (!heading || !summary || !list) return;
    heading.textContent = mood.heading;
    summary.textContent = mood.summary;
    list.replaceChildren(...mood.ideas.map((idea) => {
      const item = document.createElement('li');
      item.textContent = idea;
      return item;
    }));
    if (status) status.textContent = 'Nothing is sent from this page. Your list stays on your device.';
  };

  document.querySelectorAll('.mood').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.mood').forEach((item) => { item.classList.remove('is-active'); item.setAttribute('aria-pressed', 'false'); });
      button.classList.add('is-active');
      button.setAttribute('aria-pressed', 'true');
      state.key = button.dataset.mood;
      render();
    });
  });

  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const mood = moods[state.key];
      const note = `My nail mood: ${mood.heading}\n${mood.summary}\n\nIdeas to bring:\n${mood.ideas.map((idea) => `- ${idea}`).join('\n')}`;
      try {
        await navigator.clipboard.writeText(note);
        copyButton.textContent = 'Copied to clipboard ✓';
        if (status) status.textContent = 'Copied. Bring it to your call or appointment.';
      } catch (error) {
        copyButton.textContent = 'Copy unavailable — read your list above';
        if (status) status.textContent = 'Your browser blocked the clipboard. Read the list above at your appointment.';
      }
      window.setTimeout(() => { copyButton.textContent = 'Copy my mood list'; }, 3200);
    });
  }

  render();
})();
