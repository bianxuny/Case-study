let lastFocused = null;

function closeModal() {
  const modal = document.getElementById('wechat-modal');
  if (!modal) return;
  modal.classList.remove('wechat-modal--open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('wechat-modal-open');
  lastFocused?.focus?.();
  lastFocused = null;
}

function openModal(trigger) {
  const modal = document.getElementById('wechat-modal');
  if (!modal) return;
  lastFocused = trigger;
  modal.classList.add('wechat-modal--open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('wechat-modal-open');
  document.getElementById('wechat-modal-close')?.focus();
}

export function initWechatQr() {
  const modal = document.getElementById('wechat-modal');
  if (!modal || modal.dataset.ready === 'true') return;
  modal.dataset.ready = 'true';

  document.getElementById('page-navigation')?.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-wechat]');
    if (trigger) openModal(trigger);
  });

  document.getElementById('wechat-modal-close')?.addEventListener('click', closeModal);
  document.getElementById('wechat-modal-backdrop')?.addEventListener('click', closeModal);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('wechat-modal--open')) closeModal();
  });
}
