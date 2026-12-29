import { packages } from './business';

export const sites = [
  { id: 'wizytowka', title: 'Strona wizytówka', english: 'One-page website', min: 1000, max: null },
  { id: 'firmowa', title: 'Strona firmowa', english: 'Multi-page website', min: 2000, max: 4000 },
];

export const plans = [
  { id: 'bez', title: 'Bez pakietu', monthly: 0 },
  ...packages.flatMap(({ name, price }) => price === null ? [] : [
    { id: name, title: name, monthly: price },
  ]),
];

const polish = new Intl.NumberFormat('pl-PL', { useGrouping: 'always' });
const english = new Intl.NumberFormat('en-GB');
function money(value: number, en: boolean) {
  return en ? 'PLN ' + english.format(value) : polish.format(value) + ' zł';
}

export function netLabel(en: boolean) {
  return en ? 'excl. VAT' : 'netto';
}

export function netMoney(value: number, en: boolean) {
  return money(value, en) + ' ' + netLabel(en);
}

// For layouts that render the net label separately alongside the amount.
export function priceAmount(site: typeof sites[number], monthly = 0, en = false) {
  const format = en ? english : polish;
  const min = site.min + 12 * monthly;
  if (!site.max) return (en ? 'from ' : 'od ') + money(min, en);
  const range = format.format(min) + '–' + format.format(site.max + 12 * monthly);
  return en ? 'PLN ' + range : range + ' zł';
}

export function price(site: typeof sites[number], monthly = 0, en = false) {
  return priceAmount(site, monthly, en) + ' ' + netLabel(en);
}
