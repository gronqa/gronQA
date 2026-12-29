export const paths = {
  pl: { home: '/', pricing: '/cennik/', portfolio: '/realizacje/', guide: '/strona-wizytowka-czy-firmowa/', privacy: '/polityka-prywatnosci/' },
  en: { home: '/en/', pricing: '/en/pricing/', portfolio: '/en/work/', guide: '/en/one-page-vs-multi-page-website/', privacy: '/en/privacy/' },
};

export type Language = keyof typeof paths;
export const languages: Language[] = ['pl', 'en'];

export function localize(url: URL) {
  const en = url.pathname.startsWith('/en/');
  const lang = en ? 'en' : 'pl';
  const other = en ? 'pl' : 'en';
  const links = paths[lang];
  const pathname = url.pathname.replace(/\/?$/, '/');
  const key = (Object.keys(links) as (keyof typeof links)[]).find(k => links[k] === pathname);
  const alternate = key ? paths[other][key] : pathname.startsWith(links.portfolio)
    ? pathname.replace(links.portfolio, paths[other].portfolio)
    : paths[other].home;
  return { en, lang, links, other, alternate, t: (pl: string, english: string) => en ? english : pl };
}
