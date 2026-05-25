const caseCards = Array.from(document.querySelectorAll('.case-card'));
caseCards.forEach((card) => {
  const toggle = card.querySelector('.case-toggle');
  toggle.addEventListener('click', () => {
    const willOpen = !card.classList.contains('is-open');
    caseCards.forEach((item) => {
      item.classList.remove('is-open');
      item.querySelector('.case-toggle').setAttribute('aria-expanded', 'false');
    });
    if (willOpen) {
      card.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    }
  });
});

const modal = document.getElementById('contactModal');
const form = document.getElementById('leadForm');
const statusEl = document.getElementById('formStatus');
const openModal = () => {
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  setTimeout(() => modal.querySelector('input').focus(), 40);
};
const closeModal = () => {
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  statusEl.textContent = '';
};
document.querySelectorAll('.js-open-modal').forEach((button) => button.addEventListener('click', openModal));
document.querySelectorAll('.js-close-modal').forEach((button) => button.addEventListener('click', closeModal));
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const nome = String(data.get('nome') || '').trim();
  const telefone = String(data.get('telefone') || '').trim();
  const situacao = String(data.get('situacao') || '').trim();
  if (!nome || !telefone || !situacao) {
    statusEl.textContent = 'Preencha nome, WhatsApp e situação do imóvel.';
    return;
  }
  statusEl.textContent = 'Solicitação registrada. Um especialista entrará em contato pelo WhatsApp informado.';
  form.reset();
});
