import { txt } from './i18n.js';
import { UI } from './ui-strings.js';

/** @param {string} phone */
export function formatPhoneDisplay(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 11) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 7)} ${digits.slice(7)}`;
  }
  return phone || '';
}

/** @param {string} phone */
export function phoneTelHref(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 11) return `tel:+86${digits}`;
  return digits ? `tel:${digits}` : '';
}

/** @param {string} value */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** @param {string} url */
function handleFromUrl(url) {
  try {
    const parts = new URL(url).pathname.split('/').filter(Boolean);
    return parts[parts.length - 1] || url;
  } catch {
    return url;
  }
}

/** @param {object} data @param {import('./i18n.js').Locale} locale */
export function renderContactFooter(data, locale) {
  const openEl = document.getElementById('footer-open-to-work');
  const openText = document.getElementById('footer-open-text');
  const linksEl = document.getElementById('footer-links');
  const leadEl = document.getElementById('footer-close-lead');
  const accentEl = document.getElementById('footer-close-accent');
  const returnEl = document.getElementById('footer-return');
  if (!linksEl) return;

  const openToWork = txt(data.contact?.openToWork, locale);
  if (openText) openText.textContent = openToWork;
  if (openEl) openEl.hidden = !openToWork;
  if (leadEl) leadEl.textContent = txt(UI.footerCloseLead, locale);
  if (accentEl) accentEl.textContent = txt(UI.footerCloseAccent, locale);
  if (returnEl) returnEl.textContent = txt(UI.footerBack, locale);
  linksEl.setAttribute('aria-label', txt(UI.footerContact, locale));

  const contact = data.contact || {};
  const instagram = data.about?.instagram || '';
  const links = [
    contact.email && {
      href: `mailto:${contact.email}`,
      label: txt(UI.footerEmail, locale),
      value: contact.email,
      external: false,
    },
    contact.phone && {
      href: phoneTelHref(contact.phone),
      label: txt(UI.footerPhone, locale),
      value: formatPhoneDisplay(contact.phone),
      external: false,
    },
    contact.linkedin && {
      href: contact.linkedin,
      label: txt(UI.footerLinkedIn, locale),
      value: handleFromUrl(contact.linkedin),
      external: true,
    },
    contact.xiaohongshu && {
      href: contact.xiaohongshu,
      label: txt(UI.footerXiaohongshu, locale),
      value: txt(UI.footerXiaohongshu, locale),
      external: true,
    },
    contact.resume && {
      href: contact.resume,
      label: txt(UI.footerResume, locale),
      value: txt(UI.footerResume, locale),
      external: false,
      download: true,
    },
    instagram && {
      href: instagram,
      label: txt(UI.footerInstagram, locale),
      value: handleFromUrl(instagram),
      external: true,
    },
  ].filter(Boolean);

  linksEl.innerHTML = links
    .map(
      (link) => `
        <a class="site-footer__cell" href="${escapeHtml(link.href)}"${link.external ? ' target="_blank" rel="noopener noreferrer"' : ''}${link.download ? ' download' : ''}>
          <span class="site-footer__cell-head">
            <span class="site-footer__cell-label text-label-01">${escapeHtml(link.label)}</span>
            <span class="site-footer__cell-arrow" aria-hidden="true">→</span>
          </span>
          <span class="site-footer__cell-value">${escapeHtml(link.value)}</span>
        </a>`
    )
    .join('');

  const footerRole = document.getElementById('footer-role');
  if (footerRole) footerRole.textContent = txt(UI.footerRole, locale);
}
