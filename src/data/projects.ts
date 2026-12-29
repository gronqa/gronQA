import kropla from '../assets/projects/kropla.png';
import kroplaMobile from '../assets/projects/kropla-mobile.png';
import babka from '../assets/projects/babka.png';
import babkaMobile from '../assets/projects/babka-mobile.png';

export const projects = [
  {
    slug: 'kropla-baltyku',
    title: 'Kropla Bałtyku',
    category: 'Wynajem apartamentu',
    location: 'Tupadły',
    liveUrl: 'https://kropla-baltyku.pl/',
    desktop: kropla,
    mobile: kroplaMobile,
    color: '#cde4f2',
    heading: 'Strona internetowa dla apartamentu na wynajem',
    meta: 'Kropla Bałtyku łączy galerię, mapę i kontakt do właściciela na jednej stronie. Zobacz, jak zaplanować i wycenić stronę apartamentu na wynajem.',
    result: 'Gość może zadzwonić w sprawie terminu już z pierwszego ekranu na telefonie. Jeśli woli najpierw obejrzeć wnętrze, od galerii dzieli go jedno kliknięcie.',
    scenario: 'Strona dla jednego apartamentu',
    advice: 'Dla jednego obiektu zacząłbym od wizytówki z galerią, listą udogodnień, mapą i telefonem. Jeśli wynajmujesz kilka mieszkań, warto dać każdemu osobną podstronę. Kalendarz dostępności i płatności online wyceniam oddzielnie.',
    site: 'wizytowka',
    description: 'Goście mogą obejrzeć apartament, sprawdzić odległość od plaży i zadzwonić do właściciela w sprawie terminu.',
    goal: 'Przy wyborze noclegu liczą się konkrety. Czy cztery osoby będą miały gdzie spać? Jak daleko jest do morza? Czy na miejscu można zaparkować? Stronę ułożyłem wokół tych pytań.',
    decisions: [
      ['Zdjęcia na pierwszym planie', 'Pierwszy ekran pokazuje obiekt i prowadzi prosto do galerii lub kontaktu. Osoba, która zna już apartament, nie musi przewijać całej strony, żeby zapytać o termin.'],
      ['Wyposażenie i okolica', 'Wyróżniłem liczbę miejsc, układ sypialni i udogodnienia, w tym ogródek i parking. Przy lokalizacji pokazałem odległości do plaży, sklepu i centrum miejscowości.'],
      ['Rezerwacja bezpośrednia', 'W widoku na telefonie przycisk „Zadzwoń” jest w nagłówku. Na dole strony gość znajdzie też e-mail i link do mapy z adresem apartamentu.'],
    ],
  },
  {
    slug: 'adwokat-barbara-babka',
    title: 'Adwokat Barbara Babka',
    category: 'Kancelaria adwokacka',
    location: 'Katowice i Żory',
    liveUrl: 'https://adwokat-babka.pl/',
    desktop: babka,
    mobile: babkaMobile,
    color: '#e8e2d4',
    heading: 'Strona internetowa dla kancelarii adwokackiej',
    meta: 'Jak przedstawić specjalizacje adwokata i ułatwić umówienie spotkania w dwóch biurach? Zobacz projekt dla kancelarii Barbary Babki i koszt podobnej strony.',
    result: 'Klient szukający pomocy w sprawie alimentów znajdzie ją wśród konkretnych przykładów. Może wybrać biuro w Katowicach lub Żorach i skorzystać z podanego numeru.',
    scenario: 'Strona dla kancelarii',
    advice: 'Przy kilku specjalizacjach zacząłbym od strony firmowej. Dla każdej dziedziny można przygotować oddzielny opis z przykładami spraw i informacją, jak umówić spotkanie. Koszt bloga i przeniesienia artykułów zależy od liczby materiałów.',
    site: 'firmowa',
    description: 'Klient może znaleźć swoją sprawę na liście specjalizacji, poznać zasady współpracy i umówić konsultację w Katowicach lub Żorach.',
    goal: 'Ktoś, kto szuka pomocy prawnej, zwykle wie, z jakim problemem się mierzy. Nie zawsze wie, do jakiej dziedziny prawa go przypisać. Dlatego obok nazw specjalizacji umieściłem przykłady spraw.',
    decisions: [
      ['Wybór specjalizacji', 'Rozdzieliłem prawo cywilne, rodzinne, karne i gospodarcze. Przy każdej dziedzinie można sprawdzić, czym zajmuje się kancelaria, od spraw spadkowych po alimenty.'],
      ['Przygotowanie do spotkania', 'Z głównego menu można przejść do zasad współpracy i artykułów na blogu. Osoby odwiedzające stronę pierwszy raz mogą też od razu poznać adwokat prowadzącą kancelarię.'],
      ['Kontakt z kancelarią', 'Wyeksponowałem przycisk umawiania spotkania i numery telefonów. W stopce zebrałem osobno informacje o kancelarii w Katowicach i filii w Żorach.'],
    ],
  },
];

export type Project = typeof projects[number];

const english: Record<string, Pick<Project, 'title' | 'heading' | 'meta' | 'location' | 'category' | 'goal' | 'description' | 'decisions' | 'result' | 'scenario' | 'advice'>> = {
  'kropla-baltyku': {
    title: 'Kropla Bałtyku',
    category: 'Holiday rental',
    location: 'Tupadły, Poland',
    heading: 'Holiday rental website design',
    meta: 'See how a seaside rental combines photos, a map and direct enquiries on one page. Explore the design and estimate the cost of a similar site.',
    description: 'Guests can explore the apartment, check the distance to the beach and call the owner to ask about available dates.',
    goal: 'Where will four guests sleep? How far is the sea? Is there a parking space? I organised the page around the questions people ask before booking a seaside holiday.',
    decisions: [
      ['Photos first', 'The opening screen shows the property and offers a choice between the gallery and contact details. Returning guests can go straight to the owner.'],
      ['Amenities and location', 'The page highlights the sleeping arrangements, garden and parking. It also shows distances to the beach, nearest shop and town centre.'],
      ['Direct enquiries', 'The mobile header includes a call button. Further down, guests can email the owner or open the address in a map.'],
    ],
    result: 'On a phone, guests can call about dates without scrolling. If they want to see the rooms first, the gallery is one tap away.',
    scenario: 'A website for a single rental',
    advice: 'For one property I would start with a single page featuring a gallery, amenities, a map and a call button. For several rentals I would give each one a page of its own. Availability calendars and online payments are quoted separately.',
  },
  'adwokat-barbara-babka': {
    title: 'Barbara Babka Law Office',
    category: 'Law firm',
    location: 'Katowice and Żory, Poland',
    heading: 'Law firm website design',
    meta: 'Explore a law firm website with four practice areas and two offices. See how clients can find the right lawyer and estimate your own website budget.',
    description: 'Visitors can identify the right legal service, learn what to expect and arrange a consultation in Katowice or Żory.',
    goal: 'People know what happened to them, but may be unsure which area of law applies. I paired the legal terms with examples they can recognise.',
    decisions: [
      ['Finding the right service', 'Each of the four practice areas includes examples of the cases the firm handles, from inheritance disputes to child maintenance.'],
      ['Before the first meeting', 'The main menu links to the consultation process, the blog and a profile of the lawyer who runs the practice.'],
      ['Choosing an office', 'The appointment button and phone numbers are easy to find. The footer separates the contact details for the main office in Katowice and the branch in Żory.'],
    ],
    result: 'Someone seeking help with child maintenance can find it among the examples, choose the office closest to them and call the relevant number.',
    scenario: 'A website for a law firm',
    advice: 'For a firm with several practice areas I would start with a multi-page website. Each service can have its own examples and appointment details. The cost of adding a blog and migrating articles depends on the amount of content.',
  },
};

export function localizedProjects(en: boolean) {
  return en ? projects.map(project => ({ ...project, ...english[project.slug] })) : projects;
}
