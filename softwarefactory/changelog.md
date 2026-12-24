# Changelog prototypu

## r3.4 (2026-12-24)

- Baza: `r3.3`. Zadanie `PROC-testy-wymagan-procesu` (Tomasz: „testy podpiete pod wymagania”).
- Nowe `component.module-summary` (`element.requirements.req.<ID>.modules`) i `component.module-list` (`element.requirement-detail.modules`, `element.requirements.tools`); wynik `unknown` („wynik nieznany”). Wymaganie procesu ma pole `modules`, a produkt `tool_modules`. Pozostałe ID bez zmian.

## r3.3 (2026-12-24)

- Baza: `r3.2.2`. Zadanie `PROC-podglad-produktow` (Tomasz: „zobaczyc jak pracuje fabryka i jak dzialaja produkty”).
- Nowy `component.product-links` w linijce pod tytułem ekranów Zadania (`element.tasks.links`) i Wymagania (`element.requirements.links`), z linkami `.app` i `.prototype` (`interaction.open-product-link`); brakujący adres jest nazwany, a błędny wpis ustawień podaje powód. Dane produktu mają `links` {app, prototype, error}. Pozostałe ID bez zmian.

## r3.2.2 (2026-12-24)

- Baza: `r3.2.1`. Zadanie `PROC-male-poprawki-12-24`: przygotowanie do publikacji. Usunięty stan `task-detail.diff-real` z przykładem w katalogu i danymi (fragmenty kodu procesu); podgląd zmian pokazują fikcyjne stany `task-detail.commits` i `task-detail.diff`. Ścieżki produktów w danych bez folderu użytkownika.
- `component.product-card`: przy nieudanym teście zwrot zadania stoi przed brakami, a podpis z dwiema przyczynami jest krótki („testy i zwrot”, „testy i braki”), żeby nie nachodził na nazwę produktu; liczbę nieudanych podaje pole Testy. Opis sygnału nawigacji wymienia nieudany test. Pozostałe ID bez zmian.

## r3.2.1 (2026-12-24)

- Baza: `r3.2`. Zadanie `PROC-karta-nieudany-test`: `component.product-card` pokazuje nieudany test także po zielonym pełnym przebiegu: czerwona liczba, podpis „N nieudany” zamiast daty (data pełnego przebiegu w `title`) i źródło sygnału „nieudany test”; liczby na karcie 14 px zamiast 15 px, żeby opis braków mieścił się także przy ponad tysiącu testów. ID bez zmian.

## r3.2 (2026-12-24)

- Baza: `r3.1`. Zadanie `PROC-centrum-uklad` (Tomasz: „ekran startowy powinien pokazywać najpierw stan każdego produktu, a bieżące zadanie poniżej i nie powinny być dominujące”, „ilość miejsca zajmowana przez elementy UI mniejsza”).
- Nazwy (Tomasz: „Dyspozytornia Fabryk”, „mamy Fabryki”, „a linie produkcyjne”): aplikacja „Dyspozytornia Fabryk” zamiast „Centrum dowodzenia”, ekran startowy „Fabryki” zamiast „Przegląd”; ID bez zmian.
- Przegląd: karty produktów pierwsze, pod nimi `element.overview.line` jako sekcja „Linie produkcyjne” z niskim wierszem na każde zadanie w toku (nowy `component.line-row`, `element.overview.line.<produkt>` → ekran zadania). Dużego rysunku na przeglądzie nie ma. Usunięte ID: `element.overview.line.open`, `.state` i `.activity` całej linii (są w wierszach) oraz stacje `element.overview.line.<stacja>`; `.last-closed` zostaje.
- `component.product-card`: niższa, stan całej fabryki (stan linii, zadania otwarte i zamknięte w 7 dni, wymagania, testy, braki, jedno ostatnio zamknięte zadanie). Usunięte ID karty: `.elapsed`, `.track` (są w wierszu linii).
- Karta Procesu: wynik własnych testów procesu z datą i liczbą modułów (`.modules` zamiast `.gaps`), gdy dane mają `last_full_run.modules`; nagłówek wymagań procesu też go podaje.
- Wiersz linii podaje ostatnią aktywność bez dopisku „(dane z …)”, bo czas danych stoi w nagłówku ekranu; dopisek zostaje na ekranie zadania. Opis braków obu rodzajów: „w tym N bez testu”, pełny podział w `title`.
- `component.production-line` tylko na ekranie zadania, rysunek najwyżej 800 px szerokości; bez wariantów przeglądu.

## r3.1 (2026-12-23)

- Baza: `r3.0`. Zadanie `PROC-centrum-fabryka-ekrany` (Tomasz: „zrob nowa wersie prototypu ui pod wyglad aprofesjonalnej fabryki”, „zeby zobaczyc jak pracuje fabryka i jak dzialaja produkty”; tryb Reprezentanta procesu).
- Ciemny motyw jest jedyny: wartości w `assets/styles.css`, `assets/theme-factory.css` usunięty. Realizacja i odbiór mają jeden kolor na linii, w odznace i na osi (`--stage`); zieleń oznacza tylko dobry wynik.
- Przegląd jest halą: `element.overview.line` pokazuje linię zadania z najświeższą aktywnością, podpisaną produktem i zadaniem (`element.overview.line.open` → ekran zadania), a bez zadania w toku krótki stan pusty z ostatnio zamkniętym (`.last-closed`).
- Ekran zadania zaczyna się linią `element.task-detail.line`; oś czasu, zdarzenia, podział czasu i commity zostają pod nią z tymi samymi ID i akcjami.
- `component.product-card`: wymagania, testy z datą (bez testów wymagań „brak danych”), braki, trzy ostatnio zamknięte zadania z datą i commitem, sygnał podpisany źródłem, skrót linii z czasami. Dodane ID karty: `.requirements`, `.tests`, `.gaps`, `.recent`. Usunięte: `.last-run` (zastępuje je `.tests`), `.closed7` (liczba jest w `.open`), `.phases` (zastępuje je `.track` z czasami).
- `component.production-line`: oczekiwanie na Lidera z pola `question` zadania (kolejność zdarzeń tylko bez tego pola), „praca” kończy się po 5 minutach bez aktywności, dopisek „(dane z GG:MM)” przy starszych danych, podejścia liczone z pominięciem wstrzymania.
- `component.state-timeline`: bez wariantu skróconego (był tylko na karcie); etykieta odcinka pokazuje całość, sam stan albo nic.
- `component.data-table` w treści węższej niż 900 px: ciaśniejsze kolumny, bez kolumny „Pytania do Tomasza” (jest na ekranie zadania).
- Zadanie w toku ma jedno pole „Trwa” (`element.task-detail.fact.duration`); `element.task-detail.fact.end` jest tylko przy zadaniu zamkniętym. „Odśwież” w spoczynku ma strzałkę, a kręci się tylko w trakcie pobierania.
- Dodane stany: `overview.waiting`, `overview.red`, `overview.idle` (fixture `hall-waiting`, `hall-red`, `hall-idle`).
- Fixture `real` ma tylko Proces i Bloomgrid; zadanie w planowaniu to `BLG-44` zamiast `KIO-1`.

## r3.0 (2026-12-23)

- Baza: `r2.4`. Zadanie `PROC-centrum-fabryka-katalog` (Tomasz: „zrob nowa wersie prototypu ui pod wyglad aprofesjonalnej fabryki, z ikonami, mega fajnymi elementami wizualnymi, taki premium dla inzyniera”; tryb Reprezentanta procesu). Rewizja katalogu: ekrany i aplikacja przejdą na ciemny motyw w następnym zadaniu.
- Ciemny motyw w `assets/theme-factory.css` (plik tymczasowy, włączony tylko w `catalog.html`); nowe tokeny hali w `styles.css`. Kontrast i komplet tokenów sprawdza `test_dashboard_app`.
- Ikony SVG `assets/icons.js` (`CC.icon`) zamiast znaków tekstu; `aria-label` sygnału bez zmian.
- Nowy komponent `component.production-line` (warianty `working`, `queued`, `waiting`, `suspended`, `red`, `done`, `cancelled`, `empty`, `no_data`); stacje liczy `assets/line.js` z zapisanych stanów i zdarzeń.
- `component.product-card`: tabliczka rodzaju produktu, kolumna sygnalizacyjna z nazwą stanu, skrót stacji, cienki pasek faz. Dodane ID: `<karta>.signal`, `<karta>.track`. Zmienione i usunięte ID: brak.
- Podpis „brak wymagań” tylko przy pustej liście wymagań.
- Fixture `real`: stany i zdarzenia zadania `BLG-182` dla katalogu.

## r2.4 (2026-12-23)

- Baza: `r2.3`. Zadanie `PROC-centrum-tokeny` (przygotowanie motywu r3; tryb Reprezentanta procesu).
- Kolory z reguł `styles.css` przeniesione do nazwanych tokenów w `:root` z tymi samymi wartościami; wygląd istniejących stanów bez zmian.
- Produkt bez wymagań: podpis „brak wymagań” i stan pusty bez filtra (`element.requirements.empty`).

## r2.3 (2026-12-23)

- Baza: `r2.2`. Zadanie `PROC-centrum-wymagania` (Tomasz: „na liscie wymagan powinno byc widac opis wymagan i podpiete tesy pod wymaganie pokazane tak zeby to bylo wygodne dla czloweika”; tryb Reprezentanta procesu).
- Lista wymagań: karta każdego wymagania jest zawsze otwarta i pokazuje wszystkie kryteria (skrót będący dosłownym początkiem tekstu i wynik testów słowami). Klik całego wiersza kryterium otwiera pełny tekst i testy opisane „Robi” i „Oczekuje”. Kryterium z czerwonym testem jest otwarte od razu (`OPEN_BY_DEFAULT` w `assets/screens.js`), czerwone testy są pierwsze.
- Filtr kryteriów (wszystkie, wymagają uwagi, z testem ręcznym, zaplanowane), wyszukiwanie po pełnych tekstach z podświetleniem, przełącznik „Pokaż wszystkie testy”, spis wymagań. Liczby nagłówka i filtra dzielą kryteria na te same grupy; test liczy się w wymaganiu raz.
- Ekran wymagania: te same komponenty, wszystkie kryteria otwarte; panel testu ma pełną akcję, oczekiwany wynik i warunki. Wymagania procesu mają opis i stan.
- Nowe komponenty: `component.requirement-card`, `component.criterion-row`, `component.test-case`, `component.test-summary`, `component.coverage-bar`, `component.requirement-filter`, `component.requirement-index`. Usunięte: `component.requirement-row`, `component.test-case-row` (zastąpione).
- Dodane stany: `requirements.all-tests`, `requirements.search`, `requirements.no-results`, `requirements.case-selected` (fixture `default`), `requirements.product`, `requirements.attention`, `requirements.open-criterion` (fixture `real`, Bloomgrid `R-1`, `R-7`, `R-8`, `S-1` z 2026-12-23).
- Zmienione ID: metryki `element.requirements.metric.*` nazywają wynik kryterium (`fail`, `stale`, `not_run`, `no_test`, `planned`, `manual`, `pass`; dawne `gaps` znika); `element.requirements.req.<id>` to karta. Usunięte: `element.requirements.req.<id>.toggle`, `.tally.*`, `.<kryterium>.result`, `.task.*`, `element.requirements.process-note`. Dodane: `element.requirements.criterion.<id>`, `element.requirements.case.<id>`, `element.requirements.filters.*`, `element.requirements.index.<id>`, `element.requirements.empty`.

## r2.2 (2026-12-22)

- Baza: `r2.1`. Zadanie `PROC-centrum-commity` (Tomasz: „zadania powinny miec podpiete commity do gita i mozliwosc zobczenia zmian w plikach”; tryb Reprezentanta procesu).
- Nowe komponenty: `component.commit-list` (commit: hash, tytuł, data, +/−; plik: ścieżka, etykieta „sekret”, +/− albo „binarny”, pasek proporcji dodanych i usuniętych linii; plik to przycisk `interaction.open-diff`, drugi klik zamyka) i `component.diff-view` (warianty `ready`, `truncated`, `binary`, `secret`, `loading`, `error` z `interaction.retry-diff`; zamknięcie `interaction.close-diff`; numery starej i nowej linii, dodane na zielonym tle, usunięte na czerwonym, nagłówki fragmentów `@@`). Podgląd rozwija się bezpośrednio pod klikniętym plikiem.
- Ekran zadania: panel „Commity” pod zdarzeniami i podziałem czasu (dane bez `commits` nie mają panelu).
- Dodane ID: `element.task-detail.commits`, `element.task-detail.commits.commit.<short>`, `element.task-detail.commits.commit.<short>.file.<ścieżka>`, `element.task-detail.diff` (`.close`, `.retry`, `.truncated`), `element.task-detail.commits.empty`.
- Dodane stany: `task-detail.commits` i `task-detail.diff` (fixture `default`, fikcyjne commity ATL-42 z plikiem binarnym, sekretem i przyciętym podglądem w danych), `task-detail.diff-real` (fixture `real`: commit 66ce3b8 zadania `PROC-centrum-dane` z repozytorium procesu). Publikowana fixture ma diffy tylko z repozytorium procesu.
- Zmienione i usunięte ID: brak. Capture 22 stanów: 19 dotychczasowych identycznych bajt w bajt z r2.1 (panel jest poniżej pierwszego ekranu).

## r2.1 (2026-12-22)

- Baza: `r2`. Zadanie `PROC-centrum-przewijanie` (zgłoszenie Tomasza: „skrolowanie gola dol nie dziala na liscie zadan, nie widze co jest na dole”).
- `assets/styles.css`: wiersze siatki okna `.shell`, `.shell-main` i `.shell-content.with-panel` mają `minmax(0, 1fr)` (wcześniej `1fr`/auto rosły do wysokości treści, więc obszar treści nie przewijał się, a dół długich ekranów był ucięty). ID, stany i komponenty bez zmian.
- Capture 19 stanów: 12 identycznych bajt w bajt z r2; 7 stanów z treścią dłuższą niż 900 px (`task-detail.closed`, `task-detail.segment-selected`, `tasks.process`, `task-detail.process`, `task-detail.planning`, `requirements.process`, `requirement-detail.manual`) różni się tylko tym, że treść jest teraz w przewijanym obszarze; pierwszy ekran wygląda tak samo.

## r2 (2026-12-22)

- Baza: `r1` (commit 78c8d5c). Docelowa rewizja: `r2`. Zadanie `PROC-centrum-aplikacja` (plan centrum dowodzenia, tryb Reprezentanta procesu 2026-12-22–2026-12-29: warianty dodające przyjęte za Tomasza, który oceni ich wygląd po powrocie).
- Struktura: ekrany przeniesione z `index.html` do `assets/screens.js` (`window.CCScreens(ctx)`, wspólne z aplikacją centrum); etykiety interfejsu przeniesione z fixture do `assets/components.js` (`CC.labels`). 12 stanów r1 rysuje się bajt w bajt tak samo.
- Nowa fixture `real`: migawka prawdziwych danych `process dashboard data` (Q1075) — przegląd 4 produktów, zadania procesu, zadania `PROC-centrum-dane` i `KIO-1`, wymagania procesu i `R-8` Bloomgrid.
- Dodane stany: `overview.real`, `tasks.process`, `task-detail.process`, `task-detail.planning`, `requirements.process`, `requirement-detail.process`, `requirement-detail.manual`.
- Warianty komponentów (włączane tylko przez dane, które je mają):
  - czasy z sekundami (`RRRR-MM-DDTGG:MM:SS`); oś czasu dla zadań dłuższych niż 36 h ma podziałkę 6 h albo dni;
  - `component.task-state-badge` i `component.state-timeline`: dawne stany `planning` („planowanie”, `--st-planning`) i `awaiting_plan_approval` („plan do oceny”, `--st-awaiting_plan_approval`); legenda osi dopisuje dawne stany obecne w zadaniu; koniec osi zadania zamkniętego z końca ostatniego przedziału, gdy dane go mają;
  - `component.work-timeline`: pas „Inni” (aktor `other`);
  - `component.category-breakdown`: sumy z `work_totals` (sekundy) zamiast zaokrąglonych odcinków;
  - `component.test-result-badge`: wynik `manual` („ręczny”, ikona ✎); wynik kryterium uwzględnia przypadki bez testu i zaplanowane, a same ręczne dają „ręczny”;
  - poziomy przypadków `visual` („wizualny”), `schema` („schemat danych”), `property` („własności”);
  - `component.event-list`: ikony zdarzeń `plan`, `question`, `answer`, `gates`, `user_acceptance`, `cancelled`;
  - `component.detail-panel`: czas odcinka w sekundach poniżej minuty; przypadek bez zadania pokazuje wpis katalogu; szczegóły zdarzenia z podziałem wierszy; długie ścieżki plików łamią się;
  - `component.product-card`: „bez pełnego przebiegu” i „—” testów, gdy produkt nie ma pełnego przebiegu; liczba „bez testu / nieaktualne”, gdy dane mają przypadki nieaktualne; „bez startu” bez paska faz, gdy zadanie w toku nie ma startu;
  - `component.requirement-row`: wymaganie procesu pokazuje „stan: …” zamiast liczby kryteriów i wyników;
  - `component.data-table`: liczby, daty i ID w komórkach bez łamania.
- Ekrany: kolumna i fakt „Pytania do Tomasza” pokazują „nie mierzone”, gdy dane nie mają tej liczby (proces nie zapisuje pytań do Tomasza; usunięcie kolumny zostaje decyzją Tomasza); nowa kolumna i fakt „Pytania Wykonawcy” (`lead_questions`), gdy dane je mają (nagłówek zadania z sześcioma faktami); sortowanie po ID dla ID bez numeru według utworzenia; zadanie bez telemetrii pokazuje „Brak telemetrii”; wymagania procesu: notka zamiast czterech liczb i panel stanu w wymaganiu; brak pełnego przebiegu w nagłówku wymagań jako „—”.
- Dodane ID: `element.task-detail.fact.lead-questions`, `element.task-detail.no-telemetry`, `element.requirements.process-note`, `element.requirement-detail.process-status`, `element.overview.card.<id>.last-run` (wariant `none`), `element.requirements.req.<id>.status`; przypadek pokrywający kilka kryteriów: `element.requirement-detail.case.<przypadek>@<kryterium>`.
- Zmienione i usunięte ID: brak.
- Założenia: kolory dawnych stanów planowania są jaśniejszymi odcieniami realizacji i odbioru (nie należą do palety kategorii); fixture `real` jest migawką i nie odświeża się.

## r1 (2026-12-22)

- Baza: brak (greenfield).
- Docelowa rewizja: `r1`.
- Dodane komponenty: `component.app-shell`, `component.product-nav-item`, `component.refresh-status`, `component.product-card`, `component.metric`, `component.task-state-badge`, `component.test-result-badge`, `component.filter-bar`, `component.data-table`, `component.state-timeline`, `component.work-timeline`, `component.category-breakdown`, `component.event-list`, `component.detail-panel`, `component.requirement-row`, `component.test-case-row`, `component.empty-state`, `component.error-banner` (katalog zaakceptowany przez Tomasza 2026-12-21: „ok, rob ekrany”).
- Dodane ekrany i stany: `overview` (ready, refreshing, refresh-error), `tasks` (ready, filtered-closed, empty), `task-detail` (closed, segment-selected, in-progress), `requirements` (ready), `requirement-detail` (ready, gap).
- Uwaga Tomasza 2026-12-22 do ekranu przeglądu („bardziej jest interesujące ile już trwa wykonanie i ten pasek z podziałem na różne fazy niż od której godziny”): karta produktu pokazuje przy zadaniu w toku „trwa …” (od startu realizacji) zamiast „od <data>” i pasek faz — nowy wariant `compact` komponentu `component.state-timeline` (bez osi i interakcji, od startu realizacji do teraz, suma faz = „trwa”); nowy element `element.overview.card.<id>.elapsed` i `element.overview.card.<id>.phases`.
- Po recenzji: fakty nagłówka zadania to wariant `fact` komponentu `component.metric` (pokazany w katalogu; wygląd bez zmian).
- Zmienione i usunięte ID: brak.
- Założenia: kolory rodzajów pracy to sloty 1–5 walidowanej palety (walidator: wszystkie twarde sprawdzenia zaliczone, kontrast < 3:1 równoważony legendą i tabelą liczb); stan, wynik i sygnał zawsze z etykietą albo ikoną; jeden motyw jasny; obrazów rastrowych brak.
