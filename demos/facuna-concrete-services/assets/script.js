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

  const projects = {
    driveway: { label: 'Driveway', title: 'Start with the daily drive.', text: 'Think about how you pull in, turn around and walk to the door. Those habits shape the right width, layout and finish.', items: ['Rough length and width of the driveway', 'Where the current surface is cracking, sinking or pooling water', 'Whether the old concrete needs to be removed', 'Pictures from the street and from the house'] },
    patio: { label: 'Patio or walkway', title: 'Think about how you want to use it.', text: 'A patio or path should connect the places you already move between, without creating awkward steps or low spots that collect water.', items: ['Rough dimensions and where the patio or path should connect', 'How many people use the space and what furniture or grill might sit there', 'Whether you want a textured or smoother finish', 'Where water currently travels during heavy rain'] },
    slab: { label: 'Slab or flatwork', title: 'Start with what sits on top.', text: 'For sheds, equipment, additions or a simple utility slab, the use determines the thickness and base. Be clear about what will be placed there.', items: ['What will sit on the slab and roughly how heavy it is', 'Dimensions and how equipment can reach the location', 'Whether an existing slab or surface needs removed', 'Any survey, permit or utility details you already have'] }
  };
  const priorities = {
    durability: { label: 'Durability', advice: 'Ask what ground preparation, slab thickness, reinforcement and control joints are planned for this use.' },
    drainage: { label: 'Drainage', advice: 'Point out where water currently goes and ask how the finished slope will direct it away from structures.' },
    removal: { label: 'Old concrete removal', advice: 'Ask whether breaking out, hauling away and disposing of the existing concrete is included in the scope.' },
    looks: { label: 'How it looks', advice: 'Ask about finish options, joint layout and how the edges will be shaped before the pour.' }
  };
  const projectButtons = [...document.querySelectorAll('[data-project]')];
  const priorityButtons = [...document.querySelectorAll('[data-priority]')];
  const label = document.getElementById('brief-label');
  const heading = document.getElementById('brief-heading');
  const text = document.getElementById('brief-text');
  const list = document.getElementById('brief-list');
  const copy = document.getElementById('copy-brief');
  let project = 'driveway';
  let priority = 'durability';

  function render() {
    const p = projects[project];
    const k = priorities[priority];
    label.textContent = p.label + ' · ' + k.label;
    heading.textContent = p.title;
    text.textContent = p.text;
    const items = [...p.items, k.advice];
    list.replaceChildren(...items.map(item => { const li = document.createElement('li'); li.textContent = item; return li; }));
    projectButtons.forEach(b => { const on = b.dataset.project === project; b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on)); });
    priorityButtons.forEach(b => { const on = b.dataset.priority === priority; b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on)); });
  }
  projectButtons.forEach(b => b.addEventListener('click', () => { project = b.dataset.project; render(); }));
  priorityButtons.forEach(b => b.addEventListener('click', () => { priority = b.dataset.priority; render(); }));
  if (copy) copy.addEventListener('click', async () => {
    const items = [...list.children].map(li => '– ' + li.textContent).join('\n');
    const note = 'F.Acuna Concrete Services — pour brief\n' + label.textContent + '\n' + heading.textContent + '\n' + text.textContent + '\n' + items;
    try { await navigator.clipboard.writeText(note); copy.textContent = 'Copied — ready to call F.Acuna'; }
    catch (err) { copy.textContent = 'Select the brief above to copy'; }
    window.setTimeout(() => { copy.textContent = 'Copy my pour brief'; }, 3000);
  });
  render();
})();
