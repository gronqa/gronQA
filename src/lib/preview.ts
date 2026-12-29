import type { Action } from './events';

const labels: Record<Action, string> = {
  page_view: 'Odsłony',
  calculator_open: 'Otwarcia kalkulatora',
  calculator_change: 'Użycia kalkulatora',
  quote_click: 'Kliknięcia kontaktu',
  phone_click: 'Kliknięcia numeru',
  form_start: 'Rozpoczęte formularze',
  form_demo: 'Testy formularza',
  form_success: 'Przyjęte przez Formspree',
  form_error: 'Błędy wysyłki',
};

export function attachPreview() {
  const key = 'gronka-preview';
  const toggle = new URLSearchParams(location.search).get('pomiar');
  if (toggle === '1') {
    sessionStorage.setItem(key, 'on');
    const url = new URL(location.href);
    url.searchParams.delete('pomiar');
    history.replaceState(history.state, '', url.href);
  }
  if (sessionStorage.getItem(key) !== 'on') return;

  const subscriptions = new AbortController();
  const panel = document.createElement('details');
  panel.className = 'preview-panel';
  panel.innerHTML = `<summary>Pomiar lokalny</summary><p>Tylko testy w tej karcie</p><p class="origin"></p><dl></dl>
    <button type="button">Wyzeruj</button> <button type="button">Wyłącz</button>`;
  panel.lang = 'pl';
  const values = new Map<string, HTMLElement>();
  for (const [action, label] of Object.entries(labels)) {
    const item = document.createElement('dt');
    const count = document.createElement('dd');
    item.textContent = label;
    count.textContent = sessionStorage.getItem(key + action) ?? '0';
    panel.querySelector('dl')!.append(item, count);
    values.set(action, count);
  }
  const sources = new Map([
    ['search', 'wyszukiwarka'], ['social', 'media społecznościowe'], ['referral', 'inna witryna'],
    ['internal', 'własna witryna'], ['unknown', 'brak danych'],
  ]);
  window.addEventListener('gronka:metric', event => {
    const action = (event as CustomEvent).detail.action;
    if (action === 'page_view') {
      const first = sessionStorage.getItem(key + '-source') ?? (event as CustomEvent).detail.source;
      sessionStorage.setItem(key + '-source', first);
      panel.querySelector('.origin')!.textContent = 'Źródło wejścia · ' + sources.get(first);
    }
    const value = values.get(action);
    if (!value) return;
    value.textContent = String(Number(sessionStorage.getItem(key + action)) + 1);
    sessionStorage.setItem(key + action, value.textContent);
  }, { signal: subscriptions.signal });
  window.addEventListener('pageshow', () => {
    for (const [action, value] of values) value.textContent = sessionStorage.getItem(key + action) ?? '0';
    if (!sessionStorage.getItem(key)) {
      panel.remove();
      subscriptions.abort();
    }
  }, { signal: subscriptions.signal });
  const [reset, stop] = panel.querySelectorAll('button');
  reset.onclick = () => {
    for (const [action, value] of values) {
      sessionStorage.removeItem(key + action);
      value.textContent = '0';
    }
  };
  stop.onclick = () => {
    reset.click();
    sessionStorage.removeItem(key);
    sessionStorage.removeItem(key + '-source');
    subscriptions.abort();
    panel.remove();
  };
  document.body.append(panel);
}
