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

  const projects = {
    driveway: {
      label: 'Driveway',
      questions: [
        'How will the base be prepared and compacted?',
        'What are the slab thickness, concrete strength and reinforcement?',
        'Where will water go, and how will the slope be set?',
        'How will joints be laid out and finished?',
        'What happens to the old surface and the cleanup debris?'
      ]
    },
    patio: {
      label: 'Patio',
      questions: [
        'How will the patio meet the house and protect the foundation?',
        'What are the dimensions, thickness, reinforcement and joint layout?',
        'How will downspouts, grading and runoff be managed?',
        'How are extras like a fire pit or seat wall built into the pour?',
        'Can I see recent patios or speak with their owners?'
      ]
    },
    wall: {
      label: 'Retaining wall',
      questions: [
        'What will the wall hold back, and how is water handled behind it?',
        'What are the footing, block and reinforcement details?',
        'Will gravel and a drain pipe run behind the wall?',
        'How will the wall handle slopes and finished height?',
        'Can I see a wall that has been in place for several years?'
      ]
    },
    pad: {
      label: 'Concrete pad',
      questions: [
        'What will the pad support, and how thick does it need to be?',
        'How will the subgrade be prepared and compacted?',
        'Where will reinforcement and control joints go?',
        'What are the finished size, elevation and drainage plan?',
        'When can it be loaded, and what are the curing instructions?'
      ]
    },
    fence: {
      label: 'Fence',
      questions: [
        'What material, height, layout and gate placement are included?',
        'How will post holes be dug, sized and set?',
        'How will the fence handle slopes, corners and gates?',
        'Is old fencing removed and hauled away?',
        'What are the care and warranty details after installation?'
      ]
    }
  };

  const list = document.getElementById('ask-list');
  const heading = document.getElementById('check-heading');
  const label = document.getElementById('check-project-label');
  const count = document.getElementById('check-count');
  const copyButton = document.getElementById('copy-questions');
  const note = document.getElementById('copy-note');
  let current = 'driveway';

  const updateCount = () => {
    if (!list || !count) return;
    const boxes = list.querySelectorAll('input[type="checkbox"]');
    const checked = list.querySelectorAll('input[type="checkbox"]:checked').length;
    count.textContent = `${checked} / ${boxes.length}`;
  };

  const render = () => {
    const project = projects[current];
    if (!list || !heading || !label) return;
    heading.textContent = `${project.label} questions`;
    label.textContent = project.label;
    list.replaceChildren(...project.questions.map((question, index) => {
      const item = document.createElement('label');
      item.className = 'ask-item';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.value = question;
      input.id = `question-${index + 1}`;
      input.addEventListener('change', updateCount);
      const text = document.createElement('span');
      text.textContent = question;
      item.append(input, text);
      return item;
    }));
    if (count) count.textContent = `0 / ${project.questions.length}`;
    if (note) note.textContent = `Five practical questions for your ${project.label.toLowerCase()} estimate conversation.`;
  };

  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((item) => { item.classList.remove('is-active'); item.setAttribute('aria-pressed', 'false'); });
      tab.classList.add('is-active');
      tab.setAttribute('aria-pressed', 'true');
      current = tab.dataset.project;
      render();
    });
  });

  if (copyButton && list) {
    copyButton.addEventListener('click', async () => {
      const all = [...list.querySelectorAll('.ask-item span')].map((item) => item.textContent);
      const checked = [...list.querySelectorAll('input:checked')].map((input) => input.value);
      const chosen = checked.length ? checked : all;
      const text = `${projects[current].label} questions for National Concrete & Landscaping\n\n${chosen.map((item) => `- ${item}`).join('\n')}`;
      try {
        await navigator.clipboard.writeText(text);
        copyButton.textContent = 'Copied to clipboard ✓';
        if (note) note.textContent = checked.length ? 'Copied your checked questions.' : 'Copied all five questions. Check off the ones you want before pasting.';
      } catch (error) {
        copyButton.textContent = 'Copy unavailable — read from the list';
        if (note) note.textContent = 'Your browser blocked the clipboard. Read through the list above instead.';
      }
      window.setTimeout(() => { copyButton.textContent = 'Copy my question list'; }, 3200);
    });
  }
  render();
})();
