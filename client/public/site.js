const menuButton = document.querySelector('.menu-toggle');
const menu = document.getElementById('main-nav');
if (menuButton && menu) {
  const setOpen = (open) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menu.classList.toggle('is-open', open);
  };
  menuButton.addEventListener('click', () => setOpen(menuButton.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { setOpen(false); } });
  document.addEventListener('click', event => { if (!menu.contains(event.target) && !menuButton.contains(event.target)) setOpen(false); });
}

const search = document.getElementById('document-search');
const category = document.getElementById('document-category');
const count = document.getElementById('document-count');
const empty = document.getElementById('document-empty');
const clear = document.getElementById('clear-filters');
if (search && category && count && empty && clear) {
  const cards = [...document.querySelectorAll('.document-card')];
  let solution = new URLSearchParams(window.location.search).get('solution') || '';
  const update = () => {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const matches = (!query || card.dataset.search.includes(query)) && (!category.value || card.dataset.category === category.value) && (!solution || card.dataset.solutions.split(' ').includes(solution));
      card.hidden = !matches;
      if (matches) visible++;
    });
    count.textContent = visible + ' of ' + cards.length + ' documents' + (solution ? ' · selected solution' : '');
    empty.hidden = visible !== 0;
  };
  search.addEventListener('input', update);
  category.addEventListener('change', update);
  clear.addEventListener('click', () => { search.value = ''; category.value = ''; solution = ''; history.replaceState({}, '', window.location.pathname); update(); search.focus(); });
  update();
}

const form = document.getElementById('enquiry-form');
if (form) {
  const status = document.getElementById('enquiry-status');
  const preview = document.getElementById('enquiry-preview');
  const previewLabel = document.getElementById('enquiry-preview-label');
  const buildDraft = () => {
    if (!form.reportValidity()) return null;
    const values = new FormData(form);
    const subject = 'Infrastructure recovery assessment — ' + values.get('region');
    const body = [
      'IPXCOM team,', '', 'I would like to discuss an infrastructure recovery assessment.', '',
      'Name: ' + values.get('name'), 'Work email: ' + values.get('email'),
      'Organization: ' + (values.get('company') || 'Not specified'), 'Project region: ' + values.get('region'),
      'First recovery priority: ' + values.get('priority'), '', 'Site condition and requirement:', values.get('challenge'), '',
      'Please contact me to discuss the appropriate scope and next steps.'
    ].join('\n');
    preview.value = 'Subject: ' + subject + '\n\n' + body;
    previewLabel.hidden = false;
    return { subject, body, text: preview.value };
  };
  form.addEventListener('submit', event => {
    event.preventDefault();
    const draft = buildDraft();
    if (!draft) return;
    status.textContent = 'Your draft is ready. Opening your email application; review it there before sending. If it does not open, copy the prepared enquiry below.';
    window.location.href = 'mailto:Sales@IPXCOM.COM?subject=' + encodeURIComponent(draft.subject) + '&body=' + encodeURIComponent(draft.body);
  });
  document.getElementById('copy-enquiry').addEventListener('click', async () => {
    const draft = buildDraft();
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.text);
      status.textContent = 'Enquiry copied. Paste it into an email to Sales@IPXCOM.COM. Nothing has been sent by this website.';
    } catch {
      preview.focus(); preview.select();
      status.textContent = 'Select and copy the prepared enquiry below, then email Sales@IPXCOM.COM. Nothing has been sent.';
    }
  });
  form.querySelectorAll('[data-draft-control]').forEach(button => { button.disabled = false; });
}

document.querySelectorAll('.solution').forEach(detail => {
  detail.addEventListener('toggle', () => { if (detail.open) detail.dataset.opened = 'true'; });
});
const openHash = () => {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (!id) return;
  const detail = document.getElementById(id);
  if (detail?.tagName === 'DETAILS') { detail.open = true; detail.scrollIntoView({ block: 'start' }); }
};
window.addEventListener('hashchange', openHash);
openHash();

const requestedPriority = new URLSearchParams(window.location.search).get('priority');
if (requestedPriority === 'telecom') {
  const prioritySelect = document.querySelector('select[name="priority"]');
  if (prioritySelect) prioritySelect.value = 'Telecom tower construction & upgrades';
}
