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

  const briefs = {
    removal: {
      heading: 'A tree needs to come down.',
      intro: 'I have a tree that needs to come down',
      points: [
        (place) => `How close is the tree to the ${place}, and what is underneath it?`,
        () => 'Are there limbs already touching a structure or utility line?',
        () => 'How will the crew protect the yard and handle the debris?'
      ]
    },
    trim: {
      heading: 'A limb needs a closer look.',
      intro: 'I have limbs that need trimming or pruning',
      points: [
        (place) => `Which limbs are crowding the ${place}, and how long have they been growing?`,
        () => 'How much will be pruned, and how will the cuts keep the tree healthy?',
        () => 'Will the clippings be cleaned up and removed?'
      ]
    },
    storm: {
      heading: 'Storm damage needs attention.',
      intro: 'I have storm damage to a tree',
      points: [
        (place) => `Is anything still touching the ${place}, and is anything hanging overhead?`,
        () => 'Is the tree down, cracked or still standing?',
        () => 'When did the storm pass, and is everyone clear of the area?'
      ]
    },
    stump: {
      heading: 'A stump or debris is still there.',
      intro: 'I have a stump or tree debris that needs to go',
      points: [
        (place) => `Is the stump near the ${place} and in the way of mowing or a project?`,
        () => 'How deep will the stump be ground, and what happens to the chips?',
        () => 'Is there old wood or storm debris that also needs hauling?'
      ]
    }
  };

  const heading = document.getElementById('brief-heading');
  const summary = document.getElementById('brief-summary');
  const list = document.getElementById('brief-list');
  const status = document.getElementById('copy-status');
  const copyButton = document.getElementById('copy-brief');
  const state = { brief: 'removal', place: 'a house, roof or garage' };

  const render = () => {
    const brief = briefs[state.brief];
    if (!heading || !summary || !list) return;
    heading.textContent = brief.heading;
    summary.textContent = `${brief.intro} near ${state.place}.`;
    list.replaceChildren(...brief.points.map((point) => {
      const item = document.createElement('li');
      item.textContent = point(state.place);
      return item;
    }));
    if (status) status.textContent = 'Nothing is sent from this page. Your note stays on your device.';
  };

  document.querySelectorAll('[data-brief]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-brief]').forEach((item) => item.classList.remove('is-active'));
      button.classList.add('is-active');
      state.brief = button.dataset.brief;
      render();
    });
  });
  document.querySelectorAll('[data-place]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-place]').forEach((item) => item.classList.remove('is-active'));
      button.classList.add('is-active');
      state.place = button.dataset.place;
      render();
    });
  });

  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const note = `${heading.textContent} ${summary.textContent}\n\n${[...list.children].map((item, index) => `${index + 1}. ${item.textContent}`).join('\n')}`;
      try {
        await navigator.clipboard.writeText(note);
        copyButton.textContent = 'Copied to clipboard ✓';
        if (status) status.textContent = 'Copied. Paste it into a text, email or note before you call.';
      } catch (error) {
        copyButton.textContent = 'Copy unavailable — read your note above';
        if (status) status.textContent = 'Your browser blocked the clipboard. Read the note above to your crew instead.';
      }
      window.setTimeout(() => { copyButton.textContent = 'Copy my tree note'; }, 3200);
    });
  }
})();
