# gronka.pl

Statyczna, polsko-angielska strona Michała Gronki w Astro 5. Kod HTML, mapa strony i warianty zdjęć powstają podczas budowania. Kalkulator, przeniesienie wyboru i komunikaty po wysłaniu korzystają z JavaScriptu. Treść, menu, porównanie i formularz w wersji publicznej działają także bez niego.

## Praca lokalna

W katalogu projektu, z Node.js 22.13+ lub 24, uruchom kolejno

```sh
npm ci
npm run dev
```

Adres wypisze serwer, zwykle [localhost:4321](http://localhost:4321/). Do podglądu statycznego bez realnej wysyłki użyj

```sh
npm run check
npm run build:preview
npm run verify
npm run preview -- --host 127.0.0.1 --port 4322
```

- [Strona polska](http://127.0.0.1:4322/) i [angielska](http://127.0.0.1:4322/en/) mają własne adresy. Przełącznik języka zachowuje projekt i pakiet kalkulatora.
- [Tryb pomiaru lokalnego](http://127.0.0.1:4322/?pomiar=1) dodaje rozwijany panel testowy w lewym dolnym rogu. Liczniki dotyczą tylko bieżącej karty. Wyłączenie panelu czyści liczniki. W trybie dev i build:preview formularz symuluje wysyłkę.
- `npm run build` tworzy w tym samym katalogu `dist` wersję z **aktywnym formularzem Formspree**, bez testowego panelu. Polecenie sprawdza metadane, domenę oraz obecność aktywnego formularza w obu językach. Samo budowanie nie publikuje plików. Używając później lokalnego podglądu, ponownie wykonaj `npm run build:preview`.
- `npm run verify` sprawdza aktualny katalog `dist`. Kontroluje mapę, tytuły, opisy, obrazy, adresy kanoniczne i wzajemne wskazania wersji językowych.

## Edycja

- [Ścieżki PL i EN](src/data/routes.ts) są wspólne dla generatora stron, menu i [mapy](src/pages/sitemap.xml.ts). Architektura treści i wersje językowe znajdują się w [widokach](src/views/) i [komponentach](src/components/).
- [Dane firmy i opieka](src/data/business.ts) zawierają telefon, adres i miesięczne stawki. [Cennik](src/data/pricing.ts) wylicza kwoty z cen wykonania i 12 miesięcy opieki. Po zmianie cennika sprawdź też opisy w [kalkulatorze](src/views/Pricing.astro), na stronie głównej i w metadanych.
- [Projekty](src/data/projects.ts) generują portfolio, podstrony i wpisy w mapie. Zrzuty są w `src/assets/projects`. Nowy projekt wymaga opisu po polsku i angielsku.
- [Portret](src/components/Portrait.astro) wykorzystuje maskę SVG dopasowaną do zdjęcia `src/assets/author.jpg`. Grafiki udostępniania to `public/gronka.jpg` oraz `public/gronka-en.jpg`.
- [Formularz](src/components/Contact.astro) przekazuje też język oraz opcjonalną odpowiedź o źródle kontaktu. [Zdarzenia](src/lib/events.ts) nie zawierają wpisanych danych. Nie podłączono zewnętrznej analityki.

Więcej informacji o publikacji i pomiarach zawiera [WORKFLOW.md](WORKFLOW.md).
