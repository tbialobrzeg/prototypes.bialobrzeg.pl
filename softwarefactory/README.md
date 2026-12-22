# Centrum dowodzenia Software Factory — prototyp `r2.1`

Prototyp UI centrum dowodzenia: przegląd produktów, zadania produktu, zadanie z osią stanów i pracy aktorów, wymagania produktu i wymaganie z przypadkami testów. Dane fikcyjne (produkty Atlas, Kompas, Sygnał, Proces) o kształcie danych procesu, a od `r2` także prawdziwe dane procesu (fixture `real`, migawka `process dashboard data` z 2026-12-22, Q1075). Projekt: Lider procesu (Designer wewnętrzny, Q1074), zadania `PROC-centrum-prototyp` (r1) i `PROC-centrum-aplikacja` (r2).

## Uruchomienie

```bash
python3 -m http.server 8766 --bind 127.0.0.1 --directory prototype
```

Otwórz `http://127.0.0.1:8766/index.html` (ekrany) albo `http://127.0.0.1:8766/catalog.html` (katalog komponentów). Nie otwieraj przez `file://`.

Budowa: `assets/components.js` rysuje każdy komponent raz i trzyma etykiety interfejsu; `assets/screens.js` składa z nich ekrany (`window.CCScreens(ctx)`: dane, stan interfejsu i nawigacja w `ctx`). `index.html` (stany manifestu z fixture), `catalog.html` i aplikacja centrum (`process/dashboard-app/`, dowiązanie do `assets/`) używają tych samych funkcji, więc każda zmiana `assets/` zmienia też aplikację. `assets/fixtures.json` generuje skrypt zadania (stały wynik). W prototypie szczegóły mają: w fixture `default` zadania `ATL-42` i `ATL-47` oraz wymagania `R-2` i `R-4` Atlasu; w fixture `real` zadania `PROC-centrum-dane` i `KIO-1` oraz wymagania `P-1` i `R-8` (Bloomgrid); pozostałe wiersze i produkty nie prowadzą dalej.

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
