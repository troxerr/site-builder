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

  const concerns = {
    cooling: {
      heading: 'The house isn’t cooling the way it should.',
      summary: 'I’m calling about an air conditioning issue.',
      points: [
        'When did you first notice it, and how warm is it inside?',
        'Is the outdoor unit running, or is it silent?',
        'Has the air filter been changed recently?'
      ]
    },
    heating: {
      heading: 'The house isn’t warming up the way it should.',
      summary: 'I’m calling about a heating issue.',
      points: [
        'When did you first notice it, and how cold is it inside?',
        'Is the system running, short-cycling or staying off?',
        'Do you smell gas or notice soot, sparking or unusual noises?'
      ]
    },
    noise: {
      heading: 'Something sounds or looks different.',
      summary: 'I’m calling about an unusual noise, leak or ice around the system.',
      points: [
        'Where is the sound or water coming from—inside, outside or at a vent?',
        'Is there ice, dripping water or a musty smell?',
        'When did it start, and did anything change before it did?'
      ]
    },
    replace: {
      heading: 'I’m thinking about a new system.',
      summary: 'I’d like to talk about replacing or upgrading my heating and cooling system.',
      points: [
        'How old is the current system, and what type is it?',
        'What is it no longer keeping up with—temperature, humidity or bills?',
        'What is the home’s square footage, and have there been recent changes?'
      ]
    }
  };

  const heading = document.getElementById('concern-heading');
  const summary = document.getElementById('concern-summary');
  const list = document.getElementById('concern-list');
  const copyButton = document.getElementById('copy-concern');
  const status = document.getElementById('concern-status');
  const state = { key: 'cooling' };

  const render = () => {
    const concern = concerns[state.key];
    if (!heading || !summary || !list) return;
    heading.textContent = concern.heading;
    summary.textContent = concern.summary;
    list.replaceChildren(...concern.points.map((point) => {
      const item = document.createElement('li');
      item.textContent = point;
      return item;
    }));
    if (status) status.textContent = 'Nothing is sent from this page. Your note stays on your device.';
  };

  document.querySelectorAll('.concern').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.concern').forEach((item) => item.classList.remove('is-active'));
      button.classList.add('is-active');
      state.key = button.dataset.concern;
      render();
    });
  });

  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const concern = concerns[state.key];
      const note = `${concern.heading} ${concern.summary}\n\n${concern.points.map((point) => `- ${point}`).join('\n')}`;
      try {
        await navigator.clipboard.writeText(note);
        copyButton.textContent = 'Copied to clipboard ✓';
        if (status) status.textContent = 'Copied. Paste it into a note or read it before you dial (901) 256-6758.';
      } catch (error) {
        copyButton.textContent = 'Copy unavailable — read your note above';
        if (status) status.textContent = 'Your browser blocked the clipboard. Read the note above when you call.';
      }
      window.setTimeout(() => { copyButton.textContent = 'Copy my call note'; }, 3200);
    });
  }
  render();
})();
