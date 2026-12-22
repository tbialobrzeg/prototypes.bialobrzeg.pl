# Changelog prototypu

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
