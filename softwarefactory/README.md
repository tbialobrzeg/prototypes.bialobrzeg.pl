# Dyspozytornia Fabryk (Software Factory) — prototyp `r3.4`

Prototyp UI Dyspozytorni Fabryk: przegląd produktów, zadania produktu, zadanie z osią stanów i pracy aktorów, wymagania produktu i wymaganie z przypadkami testów. Dane fikcyjne (produkty Atlas, Kompas, Sygnał, Proces) o kształcie danych procesu, a od `r2` także prawdziwe dane procesu (fixture `real`, migawka `process dashboard data` z 2026-12-22, Q1075). Projekt: Lider procesu (Designer wewnętrzny, Q1074), zadania `PROC-centrum-prototyp` (r1) i `PROC-centrum-aplikacja` (r2).

## Uruchomienie

```bash
python3 -m http.server 8766 --bind 127.0.0.1 --directory prototype
```

Otwórz `http://127.0.0.1:8766/index.html` (ekrany) albo `http://127.0.0.1:8766/catalog.html` (katalog komponentów). Nie otwieraj przez `file://`.

Budowa: `assets/components.js` rysuje każdy komponent raz i trzyma etykiety interfejsu; `assets/screens.js` składa z nich ekrany (`window.CCScreens(ctx)`: dane, stan interfejsu i nawigacja w `ctx`). `index.html` (stany manifestu z fixture), `catalog.html` i aplikacja (`process/dashboard-app/`, dowiązanie do `assets/`) używają tych samych funkcji, więc każda zmiana `assets/` zmienia też aplikację. `assets/fixtures.json` generuje skrypt zadania (stały wynik). W prototypie szczegóły mają: w fixture `default` zadania `ATL-42` i `ATL-47` oraz wymagania `R-2` i `R-4` Atlasu; w fixture `real` zadania `PROC-centrum-dane` i `BLG-44` (oraz `BLG-182`, tylko w katalogu, stan z 2026-12-22 06:09) i wymagania `P-1` i `R-8` (Bloomgrid; lista ma `R-1`, `R-7`, `R-8` i `S-1`); pozostałe wiersze i produkty nie prowadzą dalej.

## Raport kontroli

| Kontrola | Wynik |
| --- | --- |
| Układ paczki i `checksums.sha256` | zgodne ze standardem; sumy dla wszystkich plików poza `checksums.sha256` |
| Manifest | v3, `revision_id` `r1`, target `mac-wide` 1440×900, 12 stanów, fixture `default` istnieje |
| Zasoby lokalne | tylko pliki z `assets/`, bez sieci i CDN |
| Otwarcie stanów | 12/12 w `mode=capture`: dokładnie jeden nieinteraktywny `element.product-work-surface` 1440×900, `data-prototype-ready="true"`, bez paska narzędzi, bez błędów konsoli, bez powtórzonych `data-element-id` |
| Kontrakty interakcji | każdy przycisk, link i pole poza paskiem narzędzi ma `data-element-id` i `data-interaction-id`; `action`/`expected_effect` w `catalog.html` |
| Błędne parametry | brak `state`/`target` w `mode=capture` i nieznany parametr kończą się jawnym błędem |
| Po uwadze do przeglądu (pasek faz na karcie) | 12/12 stanów i katalog ponownie: jeden anchor, brak powtórzonych ID, brak zagnieżdżonych przycisków, brak błędów |
| Interakcje w podglądzie | filtr stanu, wiersz tabeli → zadanie, wybór zdarzenia (panel i kursor na osiach), zamknięcie panelu — sprawdzone |
| Capture procesu | `process capture full --source prototype` dla 12 stanów na `mac-wide`: 12/12 powodzenie, zrzuty obejrzane |

### Rewizja r3.4 (2026-12-24)

Moduły testów procesu przy wymaganiach (`component.module-list`, `component.module-summary`) i lista modułów narzędziowych. Zmierzone w 1440×900 i 1024×700: bez poziomego przewijania; stany z manifestu i katalog otwarte bez błędów.

### Rewizja r3.3 (2026-12-24)

Linki do opublikowanej wersji i prototypu w nagłówkach ekranów Zadania i Wymagania (`component.product-links`). Zmierzone w 1440×900 i 1024×700: linki w linijce pod tytułem, bez poziomego przewijania; stany z manifestu i katalog otwarte bez błędów.

### Rewizja r3.2.2 (2026-12-24)

Rewizja do publikacji: bez fragmentów kodu procesu i ścieżek użytkownika w danych, 31 stanów z manifestu i katalog otwarte w przeglądarce (1440×900) bez błędów. Podpis sygnału na karcie zmierzony w 1440×900 i 1024×700.

### Rewizja r3.2.1 (2026-12-24)

Karta produktu pokazuje nieudany test także po zielonym pełnym przebiegu; reszta jak w r3.2 (opis zmian: `changelog.md`).

### Rewizja r3.2 (2026-12-24)

Ekran startowy „Fabryki” zaczyna się od niskich kart stanu produktów, pod nimi jeden wiersz na zadanie w toku; rysunek linii został tylko na ekranie zadania i jest mniejszy. Stany ekranu startowego i zadania obejrzane w 1440×900, aplikacja na danych czterech produktów także w 1024×700: karty i linie bez przewijania w 1440×900, bez poziomego przewijania; tytuły zadań, które się nie mieszczą, skraca wielokropek z pełnym tekstem w `title`, napisy co najmniej 4,5:1. Kolejność linii, motyw i zegar sprawdza `process/development/tests/test_dashboard_app.py`. Sumy przeliczone.

### Rewizja r3.1 (2026-12-23)

Ciemny motyw na wszystkich ekranach, przegląd jako hala, linia na ekranie zadania. 32 stany i katalog w przeglądarce (1440×900): każdy napis co najmniej 4,5:1, bez powtórzonych `data-element-id`; skracane wielokropkiem są tylko nazwy z pełnym tekstem w `title`. Aplikacja na danych czterech produktów w 1440×900 i 1024×700: 32 widoki bez poziomego przewijania i słabego kontrastu; taśma rusza przy świeżej pracy i staje po 5 minutach bez odświeżenia, z zachowanym fokusem i przewinięciem. Motyw, stacje, zegar i wybór zadania na hali sprawdza `process/development/tests/test_dashboard_app.py`. Sumy przeliczone.

### Rewizja r3.0 (2026-12-23)

Katalog w ciemnym motywie fabryki: linia produkcyjna w 11 przykładach, ikony, karta produktu. 29 stanów w jasnym motywie porównane z r2.4: różnice tylko w miejscach ikon (z rozmyciem krawędzi) i w kartach produktów na przeglądzie; układ ekranów bez zmian. Katalog w `mode=capture`: bez powtórzonych `data-element-id`, bez zagnieżdżonych przycisków, taśma nieruchoma. Kontrast ciemnego motywu, komplet tokenów i stacje linii sprawdza `process/development/tests/test_dashboard_app.py`. Sumy przeliczone.

### Rewizja r2.4 (2026-12-23)

Kolory w tokenach bez zmiany wyglądu; te same 29 stanów co r2.3. Zrzuty porównane z r2.3; w stanach przewiniętych dopuszczona jest różnica samego paska przewijania. Sumy przeliczone.

### Rewizja r2.3 (2026-12-23)

Lista wymagań z opisami i testami (`component.requirement-card`, `component.criterion-row`, `component.test-case`, `component.test-summary`, `component.coverage-bar`, `component.requirement-filter`, `component.requirement-index`), 7 nowych stanów. Otwarcie 29 stanów i katalogu w `mode=capture`: jeden `element.product-work-surface`, bez powtórzonych `data-element-id`, bez zagnieżdżonych przycisków, bez błędów konsoli; każdy przycisk, link i pole ma `data-element-id` i `data-interaction-id`. Manifest `revision_id` `r2.3`, checksums przeliczone. Porównanie zrzutów z r2.2: treść 16 stanów spoza wymagań bez zmian; 13 identycznych bajt w bajt, a trzy stany przewinięte do commitów (`task-detail.commits`, `.diff`, `.diff-real`) różnią się samym paskiem przewijania (kolumna x 1430–1438), który nie jest powtarzalny także między zrzutami niezmienionego r2.2.

### Rewizja r2.2 (2026-12-22)

Commity zadania i podgląd zmian pliku (`component.commit-list`, `component.diff-view`), stany `task-detail.commits`, `task-detail.diff`, `task-detail.diff-real`. Capture 22 stanów bez błędów: 19 dotychczasowych identycznych bajt w bajt z r2.1, 3 nowe obejrzane. Każdy stan ma jeden `element.product-work-surface` 1440×900. Manifest `revision_id` `r2.2`, checksums przeliczone.

### Rewizja r2.1 (2026-12-22)

Długie ekrany przewijają się w obszarze treści (siatka okna z `minmax(0, 1fr)`). Capture 19 stanów: 12 identycznych z r2, 7 z treścią dłuższą niż 900 px różni się tylko przewijanym obszarem. Manifest `revision_id` `r2.1`, checksums przeliczone.

### Rewizja r2 (2026-12-22)

| Kontrola | Wynik |
| --- | --- |
| Manifest | v3, `revision_id` `r2`, 19 stanów (12 z r1 na fixture `default`, 7 nowych na fixture `real`) |
| Stany r1 bez zmian | capture 12 stanów r1 z zatwierdzonego commitu r1 (pakiet `aebbddbd…`) i z r2: wszystkie 12 obrazów identyczne bajt w bajt |
| Otwarcie stanów | 19/19 w `mode=capture` i katalog: jeden nieinteraktywny anchor 1440×900, `data-prototype-ready="true"`, bez powtórzonych `data-element-id`, bez zagnieżdżonych przycisków, bez błędów konsoli; każdy przycisk, link i pole ma `data-element-id` i `data-interaction-id` |
| Capture procesu | 19/19 powodzenie, 7 nowych zrzutów obejrzanych |
| Katalog | 16 nowych wariantów „r2” na prawdziwych danych; odznaki stanów i wyników z jednego słownika etykiet |
