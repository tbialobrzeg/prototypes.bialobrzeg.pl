# Centrum dowodzenia Software Factory — prototyp `r1`

Prototyp UI centrum dowodzenia: przegląd produktów, zadania produktu, zadanie z osią stanów i pracy aktorów, wymagania produktu i wymaganie z przypadkami testów. Dane fikcyjne (produkty Atlas, Kompas, Sygnał, Proces) o kształcie danych procesu. Projekt: Lider procesu (Designer wewnętrzny, Q1074), zadanie `PROC-centrum-prototyp`.

## Uruchomienie

```bash
python3 -m http.server 8766 --bind 127.0.0.1 --directory prototype
```

Otwórz `http://127.0.0.1:8766/index.html` (ekrany) albo `http://127.0.0.1:8766/catalog.html` (katalog komponentów). Nie otwieraj przez `file://`.

Budowa: `assets/components.js` rysuje każdy komponent raz; `catalog.html` i `index.html` używają tych samych funkcji. `assets/fixtures.json` generuje skrypt zadania (stały wynik). W prototypie szczegóły mają zadania `ATL-42` (zamknięte) i `ATL-47` (w toku) oraz wymagania `R-2` i `R-4` produktu Atlas; pozostałe wiersze i produkty nie prowadzą dalej.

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
