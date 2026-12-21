# Changelog prototypu

## r1 (2026-12-22)

- Baza: brak (greenfield).
- Docelowa rewizja: `r1`.
- Dodane komponenty: `component.app-shell`, `component.product-nav-item`, `component.refresh-status`, `component.product-card`, `component.metric`, `component.task-state-badge`, `component.test-result-badge`, `component.filter-bar`, `component.data-table`, `component.state-timeline`, `component.work-timeline`, `component.category-breakdown`, `component.event-list`, `component.detail-panel`, `component.requirement-row`, `component.test-case-row`, `component.empty-state`, `component.error-banner` (katalog zaakceptowany przez Tomasza 2026-12-21: „ok, rob ekrany”).
- Dodane ekrany i stany: `overview` (ready, refreshing, refresh-error), `tasks` (ready, filtered-closed, empty), `task-detail` (closed, segment-selected, in-progress), `requirements` (ready), `requirement-detail` (ready, gap).
- Uwaga Tomasza 2026-12-22 do ekranu przeglądu („bardziej jest interesujące ile już trwa wykonanie i ten pasek z podziałem na różne fazy niż od której godziny”): karta produktu pokazuje przy zadaniu w toku „trwa …” (od startu realizacji) zamiast „od <data>” i pasek faz — nowy wariant `compact` komponentu `component.state-timeline` (bez osi i interakcji, od startu realizacji do teraz, suma faz = „trwa”); nowy element `element.overview.card.<id>.elapsed` i `element.overview.card.<id>.phases`.
- Po recenzji: fakty nagłówka zadania to wariant `fact` komponentu `component.metric` (pokazany w katalogu; wygląd bez zmian).
- Zmienione i usunięte ID: brak.
- Założenia: kolory rodzajów pracy to sloty 1–5 walidowanej palety (walidator: wszystkie twarde sprawdzenia zaliczone, kontrast < 3:1 równoważony legendą i tabelą liczb); stan, wynik i sygnał zawsze z etykietą albo ikoną; jeden motyw jasny; obrazów rastrowych brak.
