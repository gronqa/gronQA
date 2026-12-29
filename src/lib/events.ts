import { localize } from '../data/routes';

export type Action = 'page_view' | 'calculator_open' | 'calculator_change' | 'quote_click' | 'phone_click' | 'form_start' | 'form_success' | 'form_error' | 'form_demo';

function sourceGroup() {
  if (!document.referrer) return 'unknown';
  const ref = new URL(document.referrer);
  if (ref.origin === location.origin) return 'internal';
  if (/^(www\.)?(google\.(pl|com|co\.uk)|bing\.com|duckduckgo\.com)$/.test(ref.hostname)) return 'search';
  if (/(^|\.)(instagram|facebook|linkedin)\.com$/.test(ref.hostname)) return 'social';
  return 'referral';
}

// The event contains categories only. No form values, URLs, query strings or identifiers.
export function measure(action: Action) {
  const { lang, links } = localize(new URL(location.href));
  const page = Object.entries(links).find(([, path]) => path === location.pathname)?.[0] ?? 'other';
  const detail = { action, lang, page: location.pathname.startsWith(links.portfolio) && page === 'other' ? 'project' : page, source: sourceGroup() };
  window.dispatchEvent(new CustomEvent('gronka:metric', { detail }));
}

export function observe() {
  measure('page_view');
  const { links } = localize(new URL(location.href));
  if (location.pathname === links.pricing) measure('calculator_open');
  document.addEventListener('click', event => {
    const link = (event.target as Element).closest('a');
    if (link?.protocol === 'tel:') measure('phone_click');
    if (link?.hash === '#contact' && link.origin === location.origin) measure('quote_click');
  });
  document.querySelector('#estimate')?.addEventListener('change', () => measure('calculator_change'), { once: true });
  document.querySelector('#contact form')?.addEventListener('input', () => measure('form_start'), { once: true });
}
