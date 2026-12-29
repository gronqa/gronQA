# Praca ze stroną gronka.pl

Projekt buduje statyczne pliki dla domeny [gronka.pl](https://gronka.pl/). Dotychczasowy [workflow GitHub Actions](.github/workflows/deploy.yml) publikuje stronę automatycznie po wysłaniu zmian na `master`. Praca na lokalnej gałęzi i uruchomienie poleceń z [README](README.md) nie publikują niczego.

## Kontrola przed publikacją

1. Uruchom `npm run check`, `npm run build:preview` i `npm run verify`. W obu językach sprawdź stronę główną, kalkulator, poradnik, portfolio, obydwa projekty i politykę prywatności. Sprawdź również stronę błędu.
2. W kalkulatorze wybierz stronę firmową i Bronze. Przy aktualnych stawkach wynik powinien wynieść 3 188–5 188 zł netto. Przejdź do formularza i sprawdź, czy wybór został zachowany.
3. Potwierdź kwoty netto, zakres opieki, przyjmowanie zleceń i odpowiedź w ciągu 24 godzin. Sprawdź zgodność opisu prywatności z faktyczną obsługą zgłoszeń, w tym okresem przechowywania wiadomości i usługami dostawców.
4. Przed zatwierdzoną publikacją uruchom `npm run build` i `npm run verify`. Tryb `build:preview` symuluje formularz i nie służy do publikacji. Sprawdź zawartość `dist/CNAME`, `dist/zohoverify`, `dist/robots.txt` i `dist/sitemap.xml`. Gdy zapadnie decyzja o publikacji, warto sprawdzić dostarczenie jednego autoryzowanego zgłoszenia testowego do skrzynki.

## Pomiar na urządzeniu

Parametr `?pomiar=1` w trybie podglądu włącza [panel testowy](http://127.0.0.1:4322/?pomiar=1). W tej samej karcie przejdź z poradnika do kalkulatora, zmień pakiet i wyślij przykładową wiadomość. Zdarzenie `form_demo` jest oddzielne od `form_success`, które wymaga pozytywnej odpowiedzi HTTP na formularz wersji publicznej. Przycisk telefonu mierzy kliknięcie. Do potwierdzenia rozmowy lub otrzymania wiadomości potrzebna jest weryfikacja po stronie firmy.

Wersja publiczna emituje w oknie przeglądarki zdarzenia `gronka:metric`. Pola `action`, `lang`, `page` i `source` to wyłącznie kategorie. Źródło wynika z bezpośrednio poprzedniej strony, jeśli przeglądarka ją udostępnia. Żeby agregować wyniki wielu odwiedzających, trzeba podłączyć wybrane narzędzie pomiarowe i dopasować informacje o prywatności. Obecnie skrypt nie wysyła zdarzeń do żadnego serwera.

## Pomiar po publikacji

- W [Google Search Console](https://search.google.com/search-console/) wybierz usługę domenową gronka.pl. Zachowaj pomiar za ostatnie 28 pełnych dni przed zmianą.
- Zgłoś [mapę strony](https://gronka.pl/sitemap.xml). Użyj [sprawdzania adresów URL](https://support.google.com/webmasters/answer/9012289?hl=pl) dla strony głównej, cennika, poradnika, portfolio i podstron projektów w obu językach. Sprawdź adres kanoniczny wskazany przez Google. [Mapa witryny](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview?hl=pl) ułatwia odkrywanie adresów, ale nie gwarantuje indeksacji.
- Porównaj kolejne 28 dni z poprzednimi 28 dniami w [raporcie skuteczności](https://support.google.com/webmasters/answer/7576553?hl=pl). Powtórz porównanie po 56 dniach. Oddziel adresy `/en/` od wersji polskiej. Sprawdź zapytania o stworzenie strony, koszt, rodzaj strony i konkretne branże osobno od nazwiska i nazwy firmy. Oddziel kliknięcia z Google od wszystkich wizyt i faktycznych zapytań.
- W tym samym czasie zanotuj liczbę rzeczowych wiadomości w Formspree, telefonów, wysłanych wycen i przyjętych zleceń. W rozmowie zapytaj, skąd klient zna stronę. Nie przypisuj kontaktów do kanału bez potwierdzenia źródła.

## Jak wykorzystać wyniki

| Obserwacja | Pierwsze działanie |
| --- | --- |
| Strony nie są zaindeksowane | Sprawdź przyczynę dla konkretnego adresu, przekierowania i dostępność strony na produkcji. |
| Strony są w indeksie, ale mają mało wyświetleń | Porównaj zapytania z treścią oferty. Rozbuduj konkretną realizację o pytania klientów, materiały i decyzje z projektu. |
| Są wyświetlenia, a mało kliknięć | Sprawdź frazę, pozycję i stronę docelową. Dopasuj tytuł i opis do tematu wyszukiwania. |
| Są kliknięcia, a brakuje rozmów | Zacznij od testu odbioru zapytań i telefonu. Sprawdź na komórce, czy dla tej frazy widać właściwy przykład, zakres prac i cenę. |
| Są rozmowy, lecz brakuje zleceń | Zapisz najczęstsze obiekcje po wysłaniu wyceny i doprecyzuj zakres projektu oraz koszty utrzymania. |
