# VirtualTutor V4 (Timeless Talks) - prototyp VT-VIRTUALTUTOR-PROTOTYPE-R18-RC3

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R18-RC3` (ta sama w `prototype-manifest.json → revision_id`, `index.html`, `catalog.html`, `responsive-spec.md` i `changelog.md`).
- **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R17-RC1` (zaakceptowana). Baza designu: kandydat `VT-VIRTUALTUTOR-PROTOTYPE-R18-RC2` (projekt przyjęty przez Użytkownika z poprawkami z briefu 021).
- **Brief:** `VT-DESIGNER-BRIEF-021` - subskrypcja bez obietnicy czasu rozmowy; limit subskrybenta liczony przez serwer w okresie miesięcznym od daty zakupu (także w planie rocznym); bez liczników i ostrzeżeń; po wyczerpaniu limitu spokojna informacja z datą odnowienia; nowe ceny roczne jako dane.
- **Standard:** minimalny manifest v3; paczka: 8 plików standardu + `assets/` (`fixtures.json`, `voice_help/*.png`, `tutors/*.webp`), razem 22 pliki.
- **Status:** kandydat do odbioru, niezaakceptowany.
- **Zakres R18-RC3 (względem R17-RC1):** wszystko z R18-RC2 (ekran `subscription` po progu darmowego startu, `chat-reply-free-start`, sekcja subskrypcji w profilu, `landing-pricing`) oraz: usunięty wskaźnik pozostałego czasu i 4 stany limitu na dobę, nowe `chat-subscription-limit-reached` i `training-subscription-limit-reached` (komunikat w kompozytorze z datą odnowienia i „Zarządzaj subskrypcją”), wiersz „Limit rozmów odnowi się {data}” w profilu, ekran subskrypcji bez noty o czasie rozmowy, ceny roczne, cena miesięczna planu rocznego i „Oszczędzasz X%” z danych. 114 wpisów `states[]`, 52 wpisy katalogu, `id_migrations`: 2 wpisy. Szczegóły: `changelog.md` (sekcje „R18-RC3” i „Zmiany względem R18-RC2”), `responsive-spec.md` (§5.19, §5.25, sekcja R18-RC3).

## Uruchomienie podglądu

`python3 -m http.server 8765 --bind 127.0.0.1` w katalogu `prototype/`, potem `http://127.0.0.1:8765/index.html`. Subskrypcja: na liście ekranów stany `subscription-*`, `chat-reply-free-start` (darmowy start), `chat-profile-popover` (subskrybent), `chat-subscription-limit-reached` i `training-subscription-limit-reached` (limit subskrybenta wyczerpany). Strona WWW: przełącznik widoku „Strona WWW”; wybór języka na stronie przełącza wersję (pl, de, ja, th). Nie przez `file://`.

W podglądzie: w `chat-subscription-limit-reached` pole ze szkicem, „Wyślij”, mikrofon, tryb, temat i „Przetłumacz” są zablokowane; „Zarządzaj subskrypcją” pokazuje komunikat w pasku podglądu i zapisuje `data-prototype-last-action="open:apple-manage-subscriptions"`; pigułka profilu otwiera popover z wierszem „Limit rozmów odnowi się 8 stycznia 2027”. W `chat-reply-free-start` próba wysłania albo nagrania otwiera `subscription-ready`. Ekran subskrypcji: wybór planu (klik, strzałki), „Subskrybuj” → zakup w toku (1,6 s) → potwierdzenie → „Wróć do rozmowy”; „Przywróć zakupy” → przywracanie (1,4 s) → „Nie znaleźliśmy subskrypcji”; „Spróbuj ponownie” po błędzie sklepu → wczytywanie → plany; „Historia rozmów” → `chat-reply-free-start`.

Zrzut całej strony w `mode=capture`: powierzchnia ma rozmiar targetu, a strona przewija się wewnątrz niej; trzeba rozwinąć `[data-testid="landing-host"]` (`height:auto; overflow:visible`). Ekran subskrypcji na telefonach przewija się w pionie wewnątrz `.vts-host` (zob. `responsive-spec.md` §5.25).

Adresy stanów: `index.html?mode=capture&state=<state_id>&target=<target_id>`; otwarta lista języków strony: dodatkowo `&capture_scenario=landing-language-menu-open`.

## Publikacja wersji językowych

- Bloki do skopiowania: styl `<style id="vt-landing-style">`, fragment `<!-- vt-landing:start -->…<!-- vt-landing:end -->` oraz `<script id="vt-landing-script">` (wstawić przed `</body>`). W R18-RC3 wszystkie trzy bloki są bajt w bajt takie same jak w R18-RC2.
- Wersja językowa: `<html lang="<tag>">` (albo `lang` na `#vt-landing`), teksty z ARB strony; adresy `/timelesstalks/<tag>/` (tag BCP 47 małymi literami); autonimy z `UI_LANGUAGES`; kontakt `support@bialobrzeg.pl` stały; kotwice `#contact` i `#pricing` takie same we wszystkich wersjach. Szczegóły jak w R17-RC1 i R18-RC2 (sekcje raportów niżej).
- **Teksty aplikacji R18-RC3 do lokalizacji (31 języków):** „Limit rozmów w tym okresie został wykorzystany.”, „Odnowi się {data}.”, „Zarządzaj subskrypcją”, „Limit rozmów odnowi się {data}”. Data w formacie języka interfejsu (pl: „8 stycznia 2027”); zdania bezosobowe, bez rodzaju gramatycznego ucznia.

## Otwarte

- **Strona WWW: sekcje „Jak zacząć” i „Pobierz” nadal opisują instalację z pliku DMG i mówią, że aplikacja nie jest jeszcze w App Store**, a sekcja „Cena” odsyła do App Store. Poza zakresem briefów 019-021.
- **Manifest bez `base_revision`:** brief prosi o `base_revision` w manifeście, ale standard paczki (minimalny manifest v3) wymienia ten klucz wśród pól, których się nie zapisuje; baza R17-RC1 jest w `changelog.md`, tutaj i w komentarzu `index.html`.
- **Pierwsze otwarcie podglądu - 2 pobrania `index.html`** (ramka podglądu ładuje `index.html#mode=capture…` jako drugi dokument), bez zmian względem zaakceptowanej R17-RC1, R18-RC1 i R18-RC2; chrom podglądu poza zakresem briefu. Transfer także z drugim pobraniem w limicie 3 MB (niżej).
- **`chat-service-unavailable`** (wspólny limit usługi, „dziś … jutro”) bez zmian - nie dotyczy limitu ucznia.
- **Zaokrąglenie ceny miesięcznej planu rocznego** pochodzi z danych (brief: $6.08; reguła „w górę” z R18-RC1 dałaby $6.09); JPY ¥816 obliczone jako 9790 / 12 zaokrąglone zwykle. Kwoty JPY są przykładowym progiem Apple.
- **Obrys przycisku „Zarządzaj subskrypcją”** `#d9cfbd` ma kontrast 1,4:1 z tłem komunikatu - jak wszystkie przyciski obrysowane aplikacji (`learner-subscription-manage`, „Anuluj”); przycisk rozpoznaje się po tekście 16,8:1 i kształcie wypełnienia `#fdfbf7`, fokus 15,8:1.

## Raport kontroli: nagłówek rozmowy (2026-12-30)

| Kontrola | Wynik |
| --- | --- |
| 111 stanów aplikacji × 5 targetów w `mode=capture`: jedna kotwica w rozmiarze targetu, 0 błędów konsoli, nic nie wychodzi w bok, elementy nagłówka nie nachodzą na siebie, okienka mieszczą się w ekranie | 555/555 |
| Ekrany przed rozmową i subskrypcja na mac-wide względem poprzedniej wersji (położenie i tekst elementów, tolerancja 1 px) | bez zmian |
| Bloki strony WWW (`vt-landing-*`) | bajt w bajt identyczne |
| Klikanie: ustawienia, lista języków i powrót, wybór języka, `Esc`, klik obok, jedno okienko naraz, zmiana imienia, wieku, poziomu i głosu z powrotem | działa |
| Ruch portretu Konfucjusza: czeka, słucha, mówi | działa |

**Nie sprawdzono:** Safari i Firefox, VoiceOver, teksty menu w pozostałych 30 językach.

## Raport kontroli R18-RC3 (2026-12-21)

Narzędzia: Chrome (Playwright, `/Applications/Google Chrome.app`, headless), serwer `python3 -m http.server --bind 127.0.0.1`; R18-RC2 serwowany równolegle do porównań. Serwery zatrzymane po kontroli.

| Kontrola | Wynik |
| --- | --- |
| Struktura ZIP: katalog `prototype/` w korzeniu, 22 pliki; `checksums.sha256` (21 plików) zgodne po rozpakowaniu ZIP-a do pustego katalogu | OK |
| `prototype-manifest.json` parsuje się, dokładnie pola `schema_version` 3, `revision_id` = `VT-VIRTUALTUTOR-PROTOTYPE-R18-RC3`, `id_migrations` (2 wpisy `state_id`), `targets` (5), `states` (114: 116 z R18-RC2 − 4 + 2); każdy `fixture_id` istnieje w `assets/fixtures.json` (113 fixture, brak osieroconych) | OK |
| Macierz capture: 113 stanów ekranów × 5 targetów = 565 otwarć `?mode=capture`: jedna nieinteraktywna kotwica `element.product-work-surface`, `data-prototype-ready="true"`, stan zgodny, rozmiar = target, bez przewijania w bok, 0 błędów konsoli (poza 404 `favicon.ico`) | **565/565** |
| DOM powierzchni capture względem R18-RC2 (111 wspólnych stanów × 5 = 555; z R18-RC2 usunięto przed porównaniem tylko `composer-time-left` i `composer-time-announcement`; strona porównana osobno) | różni się tylko 12 stanów `subscription-*` (nota o czasie usunięta, nowe ceny; `subscription-success` identyczny); wszystkie stany rozmowy i treningu, w tym `chat-service-unavailable` i `chat-profile-popover`, identyczne |
| Strona WWW: bloki `vt-landing-style`, `vt-landing:start…end`, `vt-landing-script` i fixture `landing-*` względem R18-RC2 | bajt w bajt identyczne (ID, `@container`, brak półpauzy i „beta” bez zmian) |
| Wyszukanie słów w całej paczce: „2 h”, „godzin”, „dziennie”, „Zostało” | `index.html`, `catalog.html`, `assets/fixtures.json`, `prototype-manifest.json`, `responsive-spec.md`: **0 / 0 / 0 / 0**. Trafienia tylko w dokumentacji historii: `changelog.md` (listy usuniętych tekstów i sekcje poprzednich rewizji) i `README.md` (ten raport, który cytuje szukane słowa, oraz raporty poprzednich rewizji niżej) |
| Usunięcia w `index.html`: `time-left-indicator`, `composer-time-left`, `composer-time-announcement`, `subscription-daily-note`, `vts-daily`, `personal-exhausted`, `vt-moon`, `timeLeft`, `DAILY_LIMIT`, `chat-time-*`, `training-time-*` | 0 wystąpień poza komentarzem rewizji (lista usuniętych stanów) |
| Zasoby z innych hostów w `index.html` i `catalog.html`; `noindex` | **0**; linki zewnętrzne jak w R18-RC2 (warunki Apple, polityka prywatności); `noindex` w obu plikach HTML |
| Kompletność interakcji: elementy interaktywne nowych i zmienionych stanów (`chat-subscription-limit-reached`, `training-subscription-limit-reached`, popover w stanie limitu, ekran subskrypcji) | każdy ma `data-element-id`; nowy przycisk `composer-limit-notice-manage` ma `data-interaction-id="limit-notice-manage-press"` z `action` i `expected_effect` w `changelog.md` i `catalog.html` |
| Interakcje w podglądzie (kliknięcia w ramce) | `chat-subscription-limit-reached`: komunikat `role="status"`, wariant `subscription-limit-reached`, „Limit rozmów w tym okresie został wykorzystany. Odnowi się 8 stycznia 2027.”, `<time datetime="2027-01-08">`; szkic „We fed the ducks…” w polu; „Wyślij” `disabled`, wymuszone kliknięcie i „Rozpocznij nagrywanie” nie zmieniają stanu ani historii; „Zarządzaj subskrypcją” → `open:apple-manage-subscriptions`, stan bez zmian; popover profilu: „Subskrypcja / Plan roczny / Odnawia się 8 listopada 2027 / Limit rozmów odnowi się 8 stycznia 2027 / Zarządzaj subskrypcją”; `training-subscription-limit-reached`: ten sam komunikat; `chat-idle`: 0 `composer-time-left`, 0 ogłoszeń, 0 komunikatów; `chat-profile-popover`: bez wiersza limitu. Ekran subskrypcji (pełny scenariusz R18-RC2 powtórzony): warunki „229,99 zł/rok, płatne od razu. …”, miesięczny „29,99 zł/miesiąc …”, strzałki, zakup → sukces → `chat-idle`, przywracanie → „Nie znaleźliśmy subskrypcji”, „Historia rozmów” → `chat-reply-free-start` i stamtąd wysłanie/nagranie → `subscription-ready`, ponowienie po błędzie, kraj bez sprzedaży bez zakupu; 0 błędów |
| Dane cen (nazwa dostępna planu rocznego) | „Plan roczny, 73,00 € na rok, 6,08 € miesięcznie, oszczędzasz 39%”; USD „$73.00 na rok, $6.08 miesięcznie, oszczędzasz 39%”; JPY „¥9,790 na rok, ¥816 miesięcznie, oszczędzasz 37%”, miesięczny „¥1,300 na miesiąc”; PLN „229,99 zł”, „19,17 zł miesięcznie”, „Oszczędzasz 36%” |
| Dostępność | kolejność Tab w stanie limitu: „Zarządzaj subskrypcją” → pigułka trybu → „Zmień temat” → pole (tylko do odczytu) → „Wyczyść” (jak w `chat-service-unavailable`; pigułka i temat `aria-disabled`); na ekranie subskrypcji bez zmian względem R18-RC2. Kontrast: tekst komunikatu `#1d1a16` na `#f8f4ed` 15,8:1, przycisk 16,8:1, ikona w kole 14,6:1, ikona w profilu `#6b4b16` na `#fdfbf7` 7,7:1, fokus 15,8:1 (obrys przycisku: „Otwarte”); przycisk 177 × 44 px na wszystkich targetach |
| Geometria komunikatu (`composer-limit-notice`) | mac-wide 70 px (1 linia, przycisk po prawej); iphone-16, pixel-8, galaxy-s20 143 px, iphone-16-pro-max 122 px (przycisk pod tekstem); tekst wydłużony o ok. 40 % (de): mac-wide 2 linie z przyciskiem po prawej, telefony 4 linie, bez wychodzenia poza komunikat i bez przewijania w bok |
| Wysokość ekranu subskrypcji (`.vts-host` scrollHeight) | mac-wide 900/900 we wszystkich stanach; iphone-16 `ready` 936/852, `pending` 1110, `restore-nothing` 1068; pixel-8 `ready` bez przewijania; galaxy-s20 `ready` 980/800, `pending` 1154, `restore-nothing` 1112, `store-error` 828, `loading` 889; przewijanie w pionie wewnątrz ekranu, nigdy w bok |
| `catalog.html` (1440 i 360 px): 52 wpisy (53 − `time-left-indicator`), 0 błędów konsoli poza `favicon.ico`, bez przewijania w bok, bez nierozwiniętych `{{ }}`, bez słów „Zostało”, „dziennie”, „godzin”, „2 h” w tekście strony | OK |
| Pierwsze otwarcie podglądu: pobrania `index.html` | **2** - patrz „Otwarte”; gotowe w ok. 0,38 s lokalnie |
| Transfer pierwszego otwarcia po gzip (17 plików, każdy raz): `index.html` 1 087 799 B → 369 814 B | **638 638 B ≈ 0,64 MB** (z drugim pobraniem `index.html` ≈ 1,01 MB), limit 3 MB; **≈ 0,80 s** przy 0,8 MB/s (≈ 1,26 s z drugim pobraniem; obliczone) |
| Przełączanie w podglądzie (mac-wide): 27 przełączeń, 17 różnych stanów (subskrypcja, rozmowa, stan limitu, trening, popover, strona, welcome) listą, strzałkami i zmianą 5 targetów | **0 nowych żądań**, najdłuższe **127 ms** |

**Przegląd wizualny (obejrzane zrzuty):**
- `chat-subscription-limit-reached`, mac-wide: historia rozmowy nad kompozytorem; komunikat w jednej linii z ikoną kalendarza, pogrubionym zdaniem, datą i obrysowanym „Zarządzaj subskrypcją” po prawej; szkic w szarym polu, „Wyślij” i mikrofon wygaszone; pod polem tylko licznik znaków.
- `chat-subscription-limit-reached`, galaxy-s20 i iphone-16: komunikat w 3 liniach, data w całości w ostatniej, przycisk pod tekstem wyrównany do tekstu; kompozytor i szkic widoczne, historia przewijana wyżej.
- `chat-subscription-limit-reached` z otwartym profilem, mac-wide i galaxy-s20: „Odnawia się 8 listopada 2027”, pod nim pogrubiony wiersz z kalendarzem „Limit rozmów odnowi się / 8 stycznia 2027” (data nie łamie się), potem „Zarządzaj subskrypcją”.
- `training-subscription-limit-reached`, mac-wide: ten sam komunikat na zielonym kompozytorze treningu, karta zadania i podpowiedź tutora bez zmian.
- `subscription-ready` (PLN), mac-wide i galaxy-s20: trzy korzyści bez noty o czasie; „229,99 zł /rok”, „Oszczędzasz 36%”, „19,17 zł miesięcznie”, warunki „229,99 zł/rok, płatne od razu…”; na 360 px ceny w jednej linii.
- `subscription-ready-usd`, mac-wide i galaxy-s20: „$73.00 /rok”, „Oszczędzasz 39%”, „$6.08 miesięcznie”, „$9.99 /miesiąc”.
- `chat-profile-popover` (subskrybent bez wyczerpanego limitu), galaxy-s20: „Subskrypcja · Plan roczny · Odnawia się 21 grudnia 2027 · Zarządzaj subskrypcją”, bez wiersza limitu i bez licznika.
- `catalog.html`, mac-wide: `limit-notice` (wide na całą szerokość, telefon i limit usługi obok), `subscription-status` w dwóch wariantach.

**Nie sprawdzono:** systemowe zarządzanie subskrypcjami Apple (poza aplikacją); VoiceOver (sprawdzono role, nazwy, `role="status"` i kolejność w DOM); Safari i Firefox; pozostałe 30 języków i prawdziwe tłumaczenia (tylko symulacja +40 % po niemiecku); prawdziwe ceny i daty ze StoreKit i serwera; logika limitu (serwer, poza prototypem); czas przy 0,8 MB/s obliczony; pomiar na GitHub Pages - po publikacji.

## Raport kontroli R18-RC2 (2026-12-21, poprzedni kandydat)

Narzędzia: Chrome (Playwright, `/Applications/Google Chrome.app`, headless), serwer `python3 -m http.server --bind 127.0.0.1`; R18-RC1 i zaakceptowana R17-RC1 serwowane równolegle do porównań; dodatkowo serwer z `Cache-Control: max-age=600` (jak GitHub Pages).

| Kontrola | Wynik |
| --- | --- |
| Struktura ZIP: katalog `prototype/` w korzeniu, 22 pliki; `checksums.sha256` (21 plików) zgodne po rozpakowaniu ZIP-a | OK |
| `prototype-manifest.json` parsuje się, `schema_version` 3, `revision_id` = `VT-VIRTUALTUTOR-PROTOTYPE-R18-RC2`, `id_migrations: []`, 5 targetów, 116 wpisów `states[]` (102 z R17-RC1 + 13 `subscription-*` + `chat-reply-free-start`), każdy `fixture_id` istnieje w `assets/fixtures.json` (115 fixture, brak osieroconych) | OK |
| Macierz capture: 115 stanów ekranów × 5 targetów = 575 otwarć `?mode=capture`: jedna nieinteraktywna kotwica `element.product-work-surface`, `data-prototype-ready="true"`, stan zgodny, rozmiar = target, bez przewijania w bok, 0 błędów konsoli (poza 404 `favicon.ico`) | **575/575** |
| DOM powierzchni capture względem zaakceptowanej R17-RC1 (102 stany × 5 = 510, normalizacja numerów szablonu, klas `scp*` i pustych węzłów; strona porównana osobno) | **505/510 identyczne**; różni się tylko `chat-profile-popover` (sekcja subskrypcji subskrybenta, zamierzone) |
| DOM względem kandydata R18-RC1 (stany wspólne, 115 × 5) | różni się tylko 13 stanów `subscription-*` (zamierzone); `chat-profile-popover` identyczny z R18-RC1 |
| Usunięcia: w `index.html` 0 wystąpień `free-start-indicator`, `free-start-ended-notice`, `trial-reminder-*`, `subscription-close`, `subscription-first-charge`, „Wypróbuj”, okresu próbnego; w `catalog.html` brak usuniętych wpisów i tekstów okresu próbnego | OK |
| Strona: ID i geometria względem R18-RC1, 4 języki × 5 targetów | usunięty dokładnie 1 ID (`landing-pricing-step-trial`), dodane 0; elementy powyżej „Ceny” bez zmian, poniżej przesunięte w pionie; sekcja między `#vtl-jak-zaczac` a `#vtl-pobierz`, h2 nazywa region (pl, de, ja, th) |
| Brak przewijania w bok na stronie: pl, de, ja, th × 360 / 393 / 412 / 440 / 1440 px | **20/20** OK |
| Zasoby z innych hostów w `index.html` i `catalog.html` | **0**; linki zewnętrzne jak w R18-RC1 (warunki Apple, polityka prywatności) |
| `noindex`; półpauza (—) i „beta” we fragmencie `vt-landing`; półpauza w `fixtures.json`; `@media` z szerokością w stylu strony; znaczniki składania | OK; **0**, **0**, **0**, **0** (tylko `@container vtl`); `vt-landing-style`, `vt-landing:start/end`, `vt-landing-script` zachowane |
| Kompletność interakcji: 76 elementów interaktywnych w 13 stanach `subscription-*` i w sekcji subskrypcji `chat-profile-popover` | każdy ma `data-element-id` i `data-interaction-id` (0 braków); kontrakty w `changelog.md` i `catalog.html` |
| Interakcje w podglądzie (kliknięcia w ramce) | `subscription-ready`: „Subskrybuj”, warunki „199,00 zł/rok, płatne od razu. …”; plan miesięczny → „29,99 zł/miesiąc, płatne od razu. …”; strzałka w górę → roczny z fokusem; zakup → `purchasing` (`aria-busy`) → `success` „Plan roczny jest aktywny. Odnawia się 21 grudnia 2027. …” (miesięczny: 21 stycznia 2027), bez „Historia rozmów” → „Wróć do rozmowy” → `chat-idle`; przywracanie → `restoring` → `nothing-to-restore`; „Historia rozmów” → `chat-reply-free-start` bez „Zostało dziś”; tam wysłanie wpisanej wiadomości i „Rozpocznij nagrywanie” → `subscription-ready`; w `chat-reply-plain` (bez danych dostępu) wysłanie działa jak dotąd; „Spróbuj ponownie” → `loading` → plany; `unavailable-country`: 0 przycisków zakupu, planów i przywracania, „Historia rozmów” jest; popover subskrybenta „Subskrypcja / Plan roczny / Odnawia się 21 grudnia 2027 / Zarządzaj subskrypcją” → `open:apple-manage-subscriptions`; link warunków → `open:https://www.apple.com/legal/…`, ramka zostaje; 0 błędów |
| Dostępność | kolejność Tab: „Historia rozmów” → grupa planów (jeden przystanek) → „Subskrybuj” → „Przywróć zakupy” → „Warunki korzystania (Apple)” → „Polityka prywatności”; nazwa radia np. „Plan roczny, 59,99 € na rok, 5,00 € miesięcznie, oszczędzasz 49%”; kolory bez zmian względem R18-RC1: warunki `#57524a` na `#fdfbf7` 7,5:1, ceny `#1d1a16` 16,8:1, odznaka 14,2:1, przycisk zakupu ≥ 10,7:1; cele dotyku ≥ 44 pt |
| Wysokość ekranu subskrypcji (`.vts-host` scrollHeight) | mac-wide 900/900 we wszystkich 6 sprawdzonych stanach; iphone-16 `ready` 968/852, `pending` 1141, `restore-nothing` 1100, pozostałe bez przewijania; galaxy-s20 `ready` 1012/800, `pending` 1185: przewijanie w pionie wewnątrz ekranu, nigdy w bok |
| `catalog.html` (1440 i 360 px): 53 wpisy (56 − 3 usunięte), 0 błędów konsoli poza `favicon.ico`, bez przewijania w bok, bez nierozwiniętych `{{ }}`, bez tekstów okresu próbnego | OK |
| Pierwsze otwarcie podglądu: pobrania `index.html` (log serwera) | **2** - patrz „Otwarte” (tak samo z nagłówkiem `max-age=600`); gotowe w ok. 0,23 s lokalnie |
| Transfer pierwszego otwarcia po gzip (17 plików, każdy raz): `index.html` 1 089 532 B → 369 993 B | **638 840 B ≈ 0,64 MB** (z drugim pobraniem `index.html` ≈ 1,01 MB), limit 3 MB; **≈ 0,8 s** przy 0,8 MB/s (≈ 1,26 s z drugim pobraniem; obliczone) |
| Przełączanie w podglądzie (mac-wide): 26 przełączeń, 16 różnych stanów (subskrypcja, rozmowa, popover, strona, welcome) listą, strzałkami i zmianą 5 targetów | **0 nowych żądań**, najdłuższe **83 ms** (serwer jak Pages: 95 ms) |

**Przegląd wizualny (obejrzane zrzuty):**
- `subscription-ready`, mac-wide: dwie kolumny; nadtytuł „Subskrypcja Timeless Talks”, tytuł „Za Tobą pierwsze rozmowy z wielkimi postaciami” w dwóch wierszach, zdanie o historii; karta z planem rocznym wybranym, „Subskrybuj”, jedno zdanie warunków „199,00 zł/rok, płatne od razu…” w dwóch wierszach, linki; „Historia rozmów” w lewym górnym rogu.
- `subscription-ready`, galaxy-s20 (360 px): jedna kolumna, „Historia rozmów” i znak w jednym wierszu, korzyści zawijają się, ceny w jednej linii, przycisk i warunki razem pod planami.
- `subscription-unavailable-country`, mac-wide: zdanie „Twoje rozmowy są zapisane w historii.”, w karcie tylko komunikat o braku subskrypcji w kraju i polityka prywatności; bez cen i zakupu.
- `chat-reply-free-start`, mac-wide i galaxy-s20: zwykła rozmowa z historią, pasek trybu i pole; pod polem tylko podpowiedź, bez „Zostało dziś” i bez wzmianki o opłacie.
- `chat-profile-popover`, galaxy-s20: sekcja „Subskrypcja · Plan roczny · Odnawia się 21 grudnia 2027 · Zarządzaj subskrypcją” nad przyciskami zmiany profilu.
- `subscription-success`, iphone-16: złota moneta z ptaszkiem, „Gotowe, możesz rozmawiać dalej”, data odnowienia, jeden przycisk; pasek bez „Historia rozmów”.
- Strona, sekcja „Cena”: pl i de na mac-wide (dwie karty z szewronem, plan na ciepłym tle, nota pod kartami), de na iphone-16 (jedna kolumna, szewron w dół, bez ucięć).
- `catalog.html`, mac-wide: wpis `subscription-screen` (gotowy i zakup w toku, „Subskrybuj”, nowe warunki, tabela bez `subscription-close`).

**Nie sprawdzono:** systemowy arkusz zakupu Apple i zarządzanie subskrypcjami (poza aplikacją); VoiceOver (sprawdzono role, nazwy i kolejność w DOM); Safari i Firefox; strona ja i th tylko liczbowo (bez przewijania w bok, nagłówki, ID); pozostałe 27 języków i prawdziwe tłumaczenia; ceny i daty z prawdziwego StoreKit; próg kosztu (logika serwera, poza prototypem); czas przy 0,8 MB/s obliczony; pomiar na GitHub Pages - po publikacji.

## Raport kontroli R18-RC1 (2026-12-21, poprzedni kandydat)

Narzędzia: Chrome (Playwright 1.62, `/Applications/Google Chrome.app`, headless), serwer `python3 -m http.server --bind 127.0.0.1`; baza R17-RC1 serwowana równolegle do porównań.

| Kontrola | Wynik |
| --- | --- |
| Struktura ZIP: katalog `prototype/` w korzeniu, 22 pliki; `checksums.sha256` (21 plików) zgodne po rozpakowaniu ZIP-a | OK |
| `prototype-manifest.json` parsuje się, `schema_version` 3, `revision_id` = `VT-VIRTUALTUTOR-PROTOTYPE-R18-RC1`, `id_migrations: []`, 5 targetów, 123 wpisy `states[]` (102 z bazy bez zmian + 21 nowych), każdy `fixture_id` istnieje w `assets/fixtures.json` | OK |
| Macierz capture: 122 stany ekranów × 5 targetów = 610 otwarć `?mode=capture`: jedna kotwica `element.product-work-surface`, `data-prototype-ready="true"`, `data-prototype-state` = stan, rozmiar = target, bez przewijania w bok, 0 błędów konsoli (poza 404 `favicon.ico`) | **610/610** |
| DOM powierzchni capture względem R17-RC1: 102 dotychczasowe stany × 5 targetów = 510 otwarć, `outerHTML` bez numerów szablonu `data-dc-tpl`, wygenerowanych nazw klas `scp*` i pustych węzłów tekstu (przesunięte przez nowe fragmenty szablonu, bez wpływu na wygląd); strona WWW porównana osobno niżej | **505/510 identyczne**; różni się tylko `chat-profile-popover` (5 targetów) - zamierzona nowa sekcja subskrypcji |
| Strona: ID i geometria względem R17-RC1, 4 języki × 5 targetów | dodane dokładnie 6 ID (`landing-pricing`, `-path`, `-step-free`, `-step-trial`, `-step-plan`, `-note`), usunięte 0; przesunięte w pionie tylko elementy poniżej nowej sekcji (Pobierz, Prywatność, Kontakt, stopka); sekcja między `#vtl-jak-zaczac` a `#vtl-pobierz`, h2 nazywa region (pl „Zacznij za darmo, bez karty”, de, ja, th) |
| Brak przewijania w bok na stronie: pl, de, ja, th × 360 / 393 / 412 / 440 / 1440 px (`#vt-landing.scrollWidth` = szerokość, żaden element poza krawędzią) | **20/20** OK |
| Zasoby z innych hostów w `index.html` i `catalog.html` (`src`/`url()`/`@import` z `http(s)://`) | **0**; linki zewnętrzne: warunki Apple i polityka prywatności na ekranie subskrypcji (otwierane w przeglądarce), na stronie bez nowych |
| `noindex`; półpauza (—) i „beta” we fragmencie `vt-landing` i jego stylu; półpauza w `fixtures.json`; `@media` z szerokością w stylu strony | OK; **0**, **0**, **0**, **0** (tylko `@container vtl`); znaczniki składania `vt-landing-style`, `vt-landing:start/end`, `vt-landing-script` zachowane |
| Interakcje w podglądzie (kliknięcia w ramce): wybór planu miesięcznego → `aria-checked`, warunki „… potem 29,99 zł/miesiąc …”; strzałka w górę → plan roczny wybrany i z fokusem; zakup → `purchasing` (`aria-busy`) → `success` → „Wróć do rozmowy” → `chat-idle`; przywracanie → `restoring` → `nothing-to-restore`; „Zamknij” → `chat-free-start`; „Spróbuj ponownie” → `loading` → `ready` z planami; „Historia rozmów” → `chat-free-start-ended` → „Zobacz plany” → `subscription-free-start-ended`; „Zobacz plany” przy `low` i w popoverze → `subscription-ready`; baner: „Zarządzaj subskrypcją” → `data-prototype-last-action="open:apple-manage-subscriptions"` i komunikat w pasku, „Ukryj do jutra” → baner znika; link warunków → `open:https://www.apple.com/legal/…`, ramka zostaje na prototypie | **wszystkie OK** |
| Dostępność ekranu subskrypcji: kolejność Tab | „Zamknij” → grupa planów (jeden przystanek, wybrany plan) → zakup → „Przywróć zakupy” → „Warunki korzystania (Apple)” → „Polityka prywatności”; nazwa radia np. „Plan roczny, 59,99 € na rok, 5,00 € miesięcznie, oszczędzasz 49%”; komunikat `aria-live` przy mało darmowego startu: „Zostało mniej niż 15 minut darmowego startu.” |
| Kontrast (WCAG, obliczony z kolorów CSS) | warunki, cena miesięczna, „/rok” `#57524a` na `#fdfbf7` **7,5:1**; data pierwszej opłaty i ceny `#1d1a16` **16,8:1**; odznaka `#f8e8b6` na `#1d1a16` **14,2:1**; ostrzeżenie darmowego startu `#9a3413` na `#fffdf9` **7,2:1**; baner `#1d1a16` na `#fffaf0` **16,7:1**; przycisk zakupu `#1d1a16` na złocie (najjaśniejszy punkt `#e9c77b`) **10,7:1**; cele dotyku ≥ 44 pt |
| Wysokość ekranu subskrypcji (`.vts-host` scrollHeight / wysokość) | mac-wide: wszystkie 8 sprawdzonych stanów 900/900 (bez przewijania); iphone-16: `ready` 1014/852, `pending` 1167/852, `store-error` i `success` bez przewijania; galaxy-s20: `ready` 1058/800 - przewijanie w pionie wewnątrz ekranu, nigdy w bok |
| `catalog.html` (1440 i 360 px): 56 wpisów (46 + 10 nowych), 0 błędów konsoli poza `favicon.ico`, bez przewijania w bok, bez nierozwiniętych `{{ }}`; wpis `landing-pricing` z przykładem z `index.html` | OK |
| Pierwsze otwarcie podglądu (`index.html` bez parametrów): pobrania `index.html` | **2** - patrz „Otwarte”; pierwsze otwarcie gotowe w ok. 0,37 s lokalnie |
| Transfer pierwszego otwarcia po gzip (17 różnych plików, każdy raz): `index.html` 1 103 062 B → 371 901 B gzip; pozostałe pliki (obrazy, manifest, fixture) jak w bazie plus 7 kB fixture | **641 816 B ≈ 0,64 MB** (z drugim pobraniem `index.html` 1 013 717 B ≈ 1,01 MB), limit 3 MB; **≈ 0,8 s** przy 0,8 MB/s (≈ 1,27 s z drugim pobraniem; obliczone) |
| Przełączanie w podglądzie (mac-wide): 26 przełączeń, 16 różnych stanów (subskrypcja, rozmowa, strona) listą, strzałkami i zmianą 5 targetów | **0 nowych żądań**, najdłuższe **112 ms** |

**Przegląd wizualny (obejrzane zrzuty):**
- `subscription-ready`, mac-wide: dwie kolumny wyśrodkowane w pionie; portrety, tytuł krojem znaku, 3 korzyści, nota o 2 h dziennie; karta z planem rocznym wybranym (złote obramowanie, „Oszczędzasz 44%”, 16,59 zł miesięcznie), złoty przycisk, warunki z pogrubioną datą 28 grudnia 2026, linki.
- `subscription-ready`, iphone-16: jedna kolumna, znak po prawej, „Zamknij” po lewej; cena w jednej linii; karta oferty pod wartością.
- `subscription-free-start-ended`, mac-wide: nadtytuł „Darmowy start wykorzystany” w kolorze akcentu, „Historia rozmów” zamiast „Zamknij”.
- `subscription-ready-no-trial`, galaxy-s20: „Subskrybuj”, warunki bez wzmianki o 7 dniach, „Pierwsza opłata dziś, 21 grudnia 2026.”.
- `subscription-unavailable-country`, mac-wide: komunikat zamiast planów, bez przycisku zakupu i warunków Apple, tylko polityka prywatności.
- `subscription-ready-jpy`, iphone-16: ¥7,500 / ¥1,200, ¥625 miesięcznie, 47% - bez łamania cen.
- `subscription-purchasing`, `-loading`, `-success`, `-store-error` (iphone-16): zajęty przycisk z wskazówką; szkielet planów; potwierdzenie ze złotą monetą; komunikat z „Spróbuj ponownie”.
- `chat-free-start-low`, mac-wide: pierścień i tekst w kolorze ostrzeżenia, „Zobacz plany” obok.
- `chat-free-start-ended`, mac-wide i galaxy-s20: historia rozmowy nad komunikatem; kompozytor zastąpiony zdaniem i złotym „Zobacz plany” (na telefonie pod zdaniem).
- `chat-trial-ending-banner`, mac-wide (jeden wiersz, 66 px) i galaxy-s20 (przyciski pod tekstem, 116 px).
- `chat-profile-popover-free-start` (mac-wide) i `chat-profile-popover-trial` (iphone-16): sekcja z paskiem pozostałego czasu / datą końca okresu próbnego.
- Strona, sekcja „Cena”: pl i de na mac-wide (3 karty w wierszu z szewronami, ostatnia na ciepłym tle), de i th na iphone-16 (jedna kolumna, szewrony w dół, bez ucięć).
- `catalog.html`: wpisy `subscription-screen` (stan gotowy i zakup w toku) i `subscription-status` (4 warianty).

**Nie sprawdzono:** systemowy arkusz zakupu Apple i zarządzanie subskrypcjami (poza aplikacją, prototyp ich nie rysuje); VoiceOver (sprawdzono role, nazwy i kolejność w DOM); Safari i Firefox; zrzuty ja i pozostałych profili strony tylko liczbowo (bez przewijania w bok, nagłówki, ID); pozostałe 27 języków i prawdziwe tłumaczenia; ceny i daty z prawdziwego StoreKit; czas przy 0,8 MB/s obliczony; pomiar na GitHub Pages - po publikacji.

## Poprzednie raporty (R17-RC1 i starsze)

## Raport kontroli R17-RC1 (2026-12-20, poprzednia rewizja)

Narzędzia: Chrome 159 (Playwright 1.62, `/Applications/Google Chrome.app`), serwer `python3 -m http.server --bind 127.0.0.1`; baza R16-RC3 serwowana równolegle do porównań.

| Kontrola | Wynik |
| --- | --- |
| Struktura ZIP: katalog `prototype/` w korzeniu, 22 pliki; `checksums.sha256` (21 plików) zgodne po rozpakowaniu ZIP-a | OK |
| `prototype-manifest.json` parsuje się, `schema_version` 3, `revision_id` = `VT-VIRTUALTUTOR-PROTOTYPE-R17-RC1`, `id_migrations: []`, 5 targetów, 102 wpisy `states[]` (bez zmian poza `revision_id`), każdy `fixture_id` istnieje | OK |
| Zasoby z innych hostów w `index.html` i `catalog.html` (`src`/`url()`/`@import` z `http(s)://`); linki zewnętrzne we fragmencie `vt-landing` | **0** zasobów; linki zewnętrzne: polityka prywatności (jak w bazie) i nowy `mailto:support@bialobrzeg.pl` (2×: sekcja, stopka) |
| `noindex` w `index.html` i `catalog.html`; półpauza (—) i „beta” we fragmencie i w nowych tekstach fixture; `@media` z szerokością w stylu strony | OK; **0**, **0**, **0** (układ tylko `@container vtl`) |
| Znaczniki składania `<style id="vt-landing-style">`, `<!-- vt-landing:start/end -->`, `<script id="vt-landing-script">` | zachowane |
| Macierz capture: 102 stany × dozwolone targety = 510 otwarć `?mode=capture`: jedna kotwica `element.product-work-surface`, `data-prototype-ready="true"`, rozmiar = target, bez przewijania w bok, 0 błędów konsoli (poza 404 `favicon.ico`) | **510/510** (2 otwarcia przekroczyły 15 s przy 10 równoległych kartach; ponowione pojedynczo: OK) |
| DOM powierzchni capture względem R16-RC3 (te same 510 otwarć, hash `outerHTML`) | **510/510 identyczne** (strona WWW renderuje się w hoście `landing-host`, sprawdzona osobno niżej) |
| Strona: ID i geometria względem R16-RC3, 4 stany × 5 targetów | dodane dokładnie 6 ID (`landing-contact`, `-text`, `-email`, `-copy`, `landing-nav-link-contact`, `landing-footer-contact`), usunięte 0; zmienione prostokąty: tylko `landing-footer` oraz na mac-wide 3 linki nawigacji; pozostałe sekcje identyczne |
| Brak przewijania w bok: pl, de, ja, th × 360 / 393 / 412 / 440 / 1440 px (`#vt-landing.scrollWidth` = szerokość, żaden element poza krawędzią) | **20/20** OK |
| Kolejność i nagłówki: sekcja po `#vtl-prywatnosc`, następna `footer`; h2 „Kontakt” / „Kontakt” / „お問い合わせ” / „ติดต่อเรา” nazywa region (`aria-labelledby`) | OK 20/20 |
| Kotwica `#contact` z nawigacji (mac-wide, 4 języki): kliknięcie „Kontakt” → `location.hash` `#contact`, strona przewinięta do końca, karta kontaktu w całości widoczna (góra ok. 406-433 px od góry hosta, bo sekcja jest tuż nad stopką) | OK 4/4; na ≤ 1000 px link ukryty jak pozostałe linki sekcji |
| Link `mailto:`: `href` = `mailto:support@bialobrzeg.pl` w sekcji i stopce, tekst = adres, `user-select: text`; nazwa dostępna zawiera adres (pl „Napisz e-mail na adres support@bialobrzeg.pl”, de, ja, th przetłumaczone z adresem) | OK 20/20; w podglądzie kliknięcie daje `data-prototype-last-action="mailto:support@bialobrzeg.pl:landing-contact-email"` i komunikat w pasku |
| Przycisk kopiowania (20 stanów × targetów): widoczny, 44 px; kliknięcie → schowek = `support@bialobrzeg.pl`, `data-state="copied"`, etykieta i status „Skopiowano” / „Kopiert” / „コピーしました” / „คัดลอกแล้ว”, po 2 s `idle` | OK 20/20 |
| Cele dotyku i kontrast | adres, przycisk, link stopki 44 px; adres `#1d1a16` na `#fdfbf7` 16,8:1; „Skopiowano” `#2f6b45` na `#e8f1e9` 5,9:1; link stopki `#fdfbf7` na `#1d1a16` 16,8:1 |
| `catalog.html` (1440 i 360 px): 0 błędów konsoli, bez przewijania w bok; wpis `landing-contact` z przykładem sekcji i wariantem „Skopiowano”, wpisy `landing-nav` i `landing-footer` z nowymi elementami | OK |
| Pierwsze otwarcie podglądu (`index.html` bez parametrów): pobrania `index.html` (log serwera) | **2** - patrz „Otwarte”; baza R16-RC3 w tym samym pomiarze również 2 |
| Transfer pierwszego otwarcia po gzip (17 różnych plików, każdy liczony raz); czas przy 0,8 MB/s | **≈ 0,62 MB** (z drugim pobraniem `index.html` ≈ 0,96 MB), limit 3 MB; **≈ 0,77 s** (≈ 1,2 s z drugim pobraniem; obliczone) |
| Przełączanie w podglądzie (mac-wide): 23 przełączenia, 14 różnych stanów (w tym 4 stany strony) listą (12), strzałkami (6) i zmianą 5 targetów | **0 nowych żądań**, najdłuższe **199 ms** (powtórzone: 236 ms) |

**Przegląd wizualny (obejrzane zrzuty):**
- `landing-default`, mac-wide, sekcja kontaktu: nagłówek i zdanie po lewej, kafel z monetą, adresem 24 px i „Kopiuj adres” w jednym wierszu po prawej, złota poświata w rogu bez ucięć.
- `landing-de`, mac-wide, sekcja, nawigacja i stopka: zdanie de w 4 wierszach, „Adresse kopieren” w jednej linii; nawigacja z „Kontakt” mieści się obok „Deutsch” i „Herunterladen”; stopka w jednym wierszu (marka, zdanie, adres, ©).
- `landing-default`, iphone-16 (393 px): kafel na całą szerokość, moneta, adres w jednym wierszu (211 px), przycisk pod adresem; karta kończy się przed stopką.
- `landing-de`, iphone-16, sekcja i stopka: zdanie de w 4 wierszach, adres w jednym wierszu; stopka po poprawce wyrównana do lewej (pierwsza wersja środkowała elementy - poprawione przed kontrolą końcową).
- `landing-th`, iphone-16, sekcja: nagłówek „ติดต่อเรา”, zdanie łamane przez przeglądarkę bez ucięć, „คัดลอกอีเมล” w jednej linii.
- `catalog.html`, mac-wide: przykład sekcji i przycisku w stanie „Skopiowano” (zielony, ptaszek).

**Nie sprawdzono:** zrzuty ja (wszystkie profile) i th poza iphone-16 sprawdzone tylko liczbowo (bez przewijania w bok, nagłówki, przyciski); pozostałe 27 języków; Safari i Firefox; VoiceOver (sprawdzono role i nazwy w DOM); zachowanie `mailto:` na prawdziwym Macu z i bez programu pocztowego; czas przy 0,8 MB/s obliczony; pomiar na GitHub Pages - po publikacji.


## Raport kontroli R16-RC3 (2026-12-18)

| Kontrola | Wynik |
| --- | --- |
| Struktura ZIP: katalog `prototype/` w korzeniu, 22 pliki; `checksums.sha256` (21 plików) zgodne po rozpakowaniu ZIP-a | OK |
| `prototype-manifest.json` parsuje się, `schema_version` 3, `revision_id` = `VT-VIRTUALTUTOR-PROTOTYPE-R16-RC3`, `id_migrations: []`, 5 targetów, 102 wpisy `states[]`, każdy `fixture_id` istnieje; `assets/fixtures.json` identyczny z R16-RC2 | OK |
| Zasoby z innych hostów w `index.html` i `catalog.html`; żądania poza 127.0.0.1 przy renderze 4 stanów strony × 5 targetów (lista zamknięta i otwarta) | **0** zasobów, **0** żądań (jedyny adres zewnętrzny to nawigacyjny `href` polityki) |
| `noindex` w `index.html` i `catalog.html`; półpauza (—) i „beta” we fragmencie `vt-landing` | OK; **0** i **0** |
| Macierz capture: 101 stanów × 5 targetów (jedna kotwica, `data-prototype-ready="true"`, rozmiar = target, bez przewijania w bok, 0 błędów konsoli) | **505/505**, 0 błędów |
| ID, DOM i geometria względem R16-RC2 (101 stanów × 5, lista zamknięta) | **505/505 identyczne** (zmiany tylko w stylu i skrypcie listy) |
| Nagłówek listy, `capture_scenario=landing-language-menu-open`, pl/de/ja/th × 5 targetów: panel się nie przewija (`scrollTop` 0), nagłówek w całości nad listą, bieżący język widoczny; po End i Home z klawiatury nagłówek nadal 15 px od górnej krawędzi panelu | **20/20** OK (R16-RC2 dla porównania: galaxy-s20 po End/Home panel przewinięty o 37 px, nagłówek 22 px nad krawędzią) |
| Lista przewijana wewnątrz tylko tam, gdzie się nie mieści (iphone-16, galaxy-s20); mac-wide 600 × 583 bez przewijania | OK |
| Grubość i kolor nazw (styl obliczony): łacińskie 500, el/ru/uk/vi 450, ja/zh/ko/th/hi 400, wszystkie `rgb(29, 26, 22)`; bieżący 700/600 | OK |
| Brak przewijania w bok i ucięć tekstu: pl, de, ja, th × 360 / 393 / 412 / 440 / 1440 px, lista zamknięta i otwarta | **40/40** OK; jedyne zgłoszenie sondy jak wcześniej: ja 440 px, końcowy „）” przycinany przez Chrome - artefakt pomiaru |
| Wysokość strony vs R16-RC2 | identyczna (pl, de, ja, th × 5 targetów) |
| Widoczność treści bez przewinięcia skryptem: strona złożona ze stylu i fragmentu (jak do publikacji), 1440 px bez JS z `prefers-reduced-motion: reduce`, 1440 px z JS w trybie druku, 393 px bez JS | 0 elementów z `opacity` < 1 lub `visibility:hidden`; ukryte (`display:none`) tylko 3 linki nawigacji na telefonie - z założenia |
| Klawiatura (de mac-wide, ja galaxy-s20, pl iphone-16, th pixel-8): Tab, Enter, Spacja, strzałki, End, Escape z powrotem fokusu, strzałka w dół na bieżący język, kliknięcie obok; `aria-expanded` zgodny | OK 4/4 |
| Wybór języka: capture `navigate:/timelesstalks/pt-pt/`; podgląd: Deutsch → `landing-de`, Polski → `landing-default`, 繁體中文 → komunikat z `/timelesstalks/zh-hant/`; 0 żądań, 0 błędów | OK |
| Błędy adresu (zły scenariusz, scenariusz poza stroną, nieznany parametr) i determinizm scenariusza | OK 3/3; identyczny DOM przy dwóch otwarciach |
| `catalog.html`: 0 błędów konsoli, bez przewijania w bok na 1440 i 360 px; wpis `landing-language-switcher` zaktualizowany | OK |
| Pierwsze otwarcie podglądu: pobrania `index.html` (log serwera HTTP) | **1** (18 żądań, każdy plik raz, manifest 2×) |
| Transfer pierwszego otwarcia po gzip, 17 plików; czas przy 0,8 MB/s | **≈ 0,59 MB** (`index.html` 0,342 MB z 0,99 MB), limit 3 MB; **≈ 0,73 s** (obliczony) |
| Przełączanie w podglądzie (mac-wide): 26 przełączeń, 17 stanów (w tym 4 stany strony), listą, strzałkami i zmianą 5 targetów | **0 nowych żądań**, najdłuższe **119 ms** |

**Przegląd wizualny (obejrzane zrzuty):**
- `landing-ja`, iphone-16, lista otwarta: nagłówek „サイトの言語” z globusem w całości nad linią, lista od Bahasa Indonesia, 日本語 z ✓ widoczny; nazwy greckie, cyrylickie, wietnamska i azjatyckie w tej samej grubości co łacińskie.
- `landing-de`, mac-wide, lista otwarta (oraz powiększenie 2×): trzecia kolumna (Ελληνικά, Русский, Українська, हिन्दी, ไทย, 日本語) optycznie tej samej grubości i koloru co Nederlands, Polski, Română.
- `landing-de`, mac-wide, okno 1440 × 2400 w `mode=capture`: pod powierzchnią 900 px puste tło - potwierdzona przyczyna pustych sekcji na zrzucie Lidera (rozmiar powierzchni capture, nie animacja).
- Strona złożona do publikacji, 1440 px bez JS i z ograniczeniem ruchu: wszystkie sekcje widoczne od nawigacji do stopki (portrety w tym teście bez obrazów, bo plik złożono poza katalogiem `prototype/`).

**Nie sprawdzono:** pozostałe 27 języków w treści; Safari i Firefox (Chrome 140); VoiceOver (rola, nazwa i stan w drzewie dostępności); czas przy 0,8 MB/s obliczony; pomiar na GitHub Pages - po publikacji.

## Raport kontroli R16-RC2 (2026-12-18, poprzednia rewizja)

| Kontrola | Wynik |
| --- | --- |
| Struktura ZIP: katalog `prototype/` w korzeniu, 22 pliki; `checksums.sha256` (21 plików) zgodne po rozpakowaniu ZIP-a | OK |
| `prototype-manifest.json` parsuje się, `schema_version` 3, `revision_id` = `VT-VIRTUALTUTOR-PROTOTYPE-R16-RC2`, `id_migrations: []`, 5 targetów, 102 wpisy `states[]`, każdy `fixture_id` istnieje; poza `revision_id` identyczny z R16-RC1 | OK |
| Zasoby z innych hostów w `index.html` i `catalog.html`; żądania poza 127.0.0.1 przy renderze 4 stanów strony × 5 targetów (lista zamknięta i otwarta) | **0** zasobów, **0** żądań (jedyny adres zewnętrzny to nawigacyjny `href` polityki) |
| `<meta name="robots" content="noindex">` w `index.html` i `catalog.html`; półpauza (—) i „beta” we fragmencie `vt-landing` | OK; **0** i **0** |
| Macierz capture: 101 stanów × 5 targetów, świeże otwarcie `?mode=capture`: jedna kotwica `element.product-work-surface`, `data-prototype-ready="true"`, rozmiar = target, zgodny stan, bez przewijania w bok, 0 błędów konsoli | **505/505**, 0 błędów |
| ID, DOM i geometria względem R16-RC1 (101 stanów × 5) | ID **505/505 identyczne**; DOM 485/505 identyczny - różnią się tylko 4 stany strony (autonimy chińskie, 4 adresy, pigułka pl); prostokąty wszystkich `data-element-id` identyczne |
| Adresy 31 opcji: `/timelesstalks/<tag>/` małymi literami, `pt-br`, `pt-pt`, `zh-hans`, `zh-hant`, pozostałe dwuliterowe, `pl` → `/timelesstalks/pl/`; `hreflang`/`lang` bez zmian | OK 31/31 |
| Pokrycie: pigułka ucznia w pl „Anna · 34 lata · średnio zaawansowany”; w de/ja/th tłumaczenia z fixture działają na nowym kluczu | OK |
| Brak przewijania w bok i ucięć tekstu: pl, de, ja, th × 360 / 393 / 412 / 440 / 1440 px, lista zamknięta i otwarta (`capture_scenario=landing-language-menu-open`) | **40/40** OK; jedyne zgłoszenie sondy jak w R16-RC1: ja 440 px, końcowy pełnoszerokościowy „）” przycinany przez Chrome - artefakt pomiaru, bez ucięcia na zrzucie |
| Wysokość strony vs R16-RC1 | identyczna dla pl, de, ja, th na 5 targetach |
| Scenariusz i błędy adresu: zły scenariusz, scenariusz dla stanu spoza strony, nieznany parametr → stan błędu; dwa otwarcia tego samego adresu → identyczny DOM | OK 3/3; deterministyczny |
| Klawiatura (de mac-wide, ja galaxy-s20, pl iphone-16, th pixel-8): Tab do przycisku, Enter i Spacja otwierają, strzałki ±1 i między kolumnami, End, Escape zamyka z powrotem fokusu, strzałka w dół otwiera na bieżącym języku, kliknięcie obok zamyka; `aria-expanded` zgodny | OK 4/4 |
| Wybór języka: capture `navigate:/timelesstalks/pt-pt/`, lista zamknięta; podgląd: Deutsch → `landing-de`, Polski → `landing-default`, 繁體中文 → komunikat „Przejście pod /timelesstalks/zh-hant/”; 0 żądań, 0 błędów | OK |
| `catalog.html`: wczytuje się, 0 błędów konsoli, bez przewijania w bok na 1440 i 360 px; wpis `landing-language-switcher` z nowymi autonimami i opisem tagów adresów | OK |
| Pierwsze otwarcie podglądu: pobrania `index.html` (log serwera HTTP) | **1** (18 żądań, każdy plik raz, manifest 2×) |
| Transfer pierwszego otwarcia po gzip, 17 plików; czas przy 0,8 MB/s | **≈ 0,59 MB** (`index.html` 0,341 MB z 0,99 MB), limit 3 MB; **≈ 0,73 s** (obliczony) |
| Przełączanie w podglądzie (mac-wide): 26 przełączeń, 17 stanów (w tym `landing-default`, `landing-de`, `landing-ja`, `landing-th`), listą, strzałkami i zmianą 5 targetów | **0 nowych żądań**, najdłuższe **77 ms** |

**Przegląd wizualny (obejrzane zrzuty):**
- `landing-default`, mac-wide: pigułka „Anna · 34 lata · średnio zaawansowany” w jednym wierszu (277 px) obok „Wyczyść rozmowę” i „Zakończ rozmowę”; opis tutora skraca się po 2 wierszach jak wcześniej.
- `landing-default`, galaxy-s20 (360 px): pigułka w jednym wierszu (264 px) pod nazwą tutora, bez ucięcia.
- `landing-de`, mac-wide, otwarta lista: 简体中文 i 繁體中文 w trzeciej kolumnie krojem PingFang, wyrównane z pozostałymi.
- Stany `landing-de/ja/th` na 393 i 1440 px nie zmieniły treści poza listą języków; całe strony obejrzane w R16-RC1 (sekcja niżej).

**Nie sprawdzono:** pozostałe 27 języków w treści; Safari i Firefox (Chrome 140); VoiceOver (sprawdzono rolę, nazwę i stan w drzewie dostępności); czas przy 0,8 MB/s obliczony, nie zmierzony z ograniczeniem łącza; pomiar na GitHub Pages - po publikacji.

## Raport kontroli R16-RC1 (2026-12-18, poprzednia rewizja)

| Kontrola | Wynik |
| --- | --- |
| Struktura ZIP: katalog `prototype/` w korzeniu, 22 pliki; `checksums.sha256` (21 plików) zgodne po rozpakowaniu ZIP-a | OK |
| `prototype-manifest.json` parsuje się, `schema_version` 3, `revision_id` = `VT-VIRTUALTUTOR-PROTOTYPE-R16-RC1`, `id_migrations: []`, 5 targetów, 102 wpisy `states[]` (101 + `catalog`), każdy `fixture_id` istnieje w `assets/fixtures.json` (3 nowe `fx-landing-de/ja/th`; `fx-landing-default` bez zmian) | OK |
| Zasoby z innych hostów (`src`/`url()`/`@import` z `http(s)://`) w `index.html` i `catalog.html`; żądania poza 127.0.0.1 przy renderze 4 stanów strony × 5 targetów, zamkniętej i z otwartą listą | **0** zasobów, **0** żądań; jedyny adres zewnętrzny to nawigacyjny `href` polityki |
| `<meta name="robots" content="noindex">` w `index.html` i `catalog.html` | OK |
| Półpauza (—) i słowo „beta” we fragmencie `vt-landing` i w fixture de/ja/th | **0** |
| Macierz capture: 101 stanów × 5 targetów, świeże otwarcie `?mode=capture&state=…&target=…`: jedna kotwica `element.product-work-surface`, `data-prototype-ready="true"`, rozmiar = target, zgodny stan, bez przewijania w bok, 0 błędów konsoli | **505/505**, 0 błędów |
| ID i DOM względem R15-RC1 (98 wspólnych stanów × 5) | **485/490 identyczne**; 5 różnic = `landing-default` na 5 targetach: tylko dodane `landing-language-switcher`, `landing-language-list`, 31 × `landing-language-option-*`; usuniętych 0 |
| Scenariusz `capture_scenario=landing-language-menu-open`: 4 stany × 5 targetów; lista otwarta, `data-capture-scenario-id` na kotwicy; zły scenariusz, scenariusz dla stanu spoza strony i nieznany parametr → stan błędu; dwa otwarcia tego samego adresu → identyczny DOM | OK 20/20; 3/3 błędy adresu; deterministyczny |
| Brak przewijania w bok (`#vt-landing.scrollWidth` = szerokość, żaden tekst poza swoim pudełkiem): pl, de, ja, th × 360 / 393 / 412 / 440 / 1440 px, lista zamknięta i otwarta | **40/40** OK. Jedno zgłoszenie sondy: ja 440 px, parametr „Głos” - prostokąt tekstu wychodzi 7 px za wiersz przez końcowy pełnoszerokościowy nawias „）”, który Chrome przycina (`text-spacing-trim`); na zrzucie brak ucięcia - artefakt pomiaru |
| Panel listy: mac-wide 600 × 579, 3 kolumny, bez przewijania, wyrównany do prawej krawędzi przycisku; telefony od 16 do 16 px, `top` 68, wysokość ≤ ekran - 84 px, przewijanie w pionie wewnątrz na 360 i 393 px | OK |
| Klawiatura (de mac-wide, ja galaxy-s20, pl iphone-16, th pixel-8): Tab dochodzi do przycisku; Enter i Spacja otwierają (`aria-expanded` true); Tab → pierwsza opcja; strzałka w dół/w górę ±1, w prawo/w lewo między kolumnami, End → ostatnia; Escape zamyka, fokus wraca na przycisk (`aria-expanded` false); strzałka w dół na przycisku otwiera i ustawia fokus na bieżącym języku; kliknięcie poza panelem zamyka | OK 4/4 |
| Drzewo dostępności przycisku: rola `button`, nazwa „Język strony: Polski” / „Sprache der Website: Deutsch” / „サイトの言語: 日本語” / „ภาษาของเว็บไซต์: ไทย”; bieżąca opcja `aria-current="page"`; opcje z `lang` i `hreflang` | OK |
| Wybór języka: w capture `data-prototype-last-action="navigate:/timelesstalks/fr/"` i lista zamknięta; w podglądzie (zakładka „Strona WWW”) Deutsch → stan `landing-de`, Polski → `landing-default`, 한국어 → komunikat z adresem `/timelesstalks/ko/`; 0 żądań, 0 błędów | OK |
| Link polityki: pl → `https://bialobrzeg.pl/timelesstalks/privacy/`; de, ja, th → `…/privacy/#en` (sekcja `id="en"` istnieje na opublikowanej stronie) | OK |
| Pokrycie tłumaczeń de/ja/th: 158 węzłów tekstu i nazw dostępnych jak w pl; bez zmian zostają tylko nazwy własne, liczby, „English US”, „Ava”, „macOS”, „iPhone”, „Android”, nazwa pliku i stopka praw autorskich | OK |
| Wysokość polskiej strony vs R15-RC1 | telefony identyczne (393, 412, 360, 440); 1440: -22 px (parametry wersji Maca w `subgrid`) |
| `catalog.html`: wczytuje się, 0 błędów konsoli, bez przewijania w bok na 1440 i 360 px; nowy wpis `landing-language-switcher` (statyczna lista 31 opcji, 3 wiersze kontraktu), makieta nawigacji z działającym przełącznikiem | OK |
| Kontrast | tekst przycisku i opcji `#1d1a16` na `#fdfbf7` 16,8:1; bieżąca opcja na `primary-soft` 14,6:1; nagłówek panelu `#1d1a16` 16,8:1; cele 44 px |
| Pierwsze otwarcie podglądu (`index.html` bez parametrów): pobrania `index.html` (log serwera HTTP) | **1** (18 żądań, każdy plik raz, manifest 2×) |
| Łączny transfer pierwszego otwarcia po gzip, 17 plików | **≈ 0,59 MB** (`index.html` 0,341 MB z 0,99 MB); limit 3 MB |
| Czas pierwszego otwarcia przy 0,8 MB/s | **≈ 0,73 s** transferu (obliczony z rozmiarów po gzip) |
| Przełączanie w podglądzie (mac-wide): 26 przełączeń, 17 różnych stanów (w tym `landing-de`, `landing-ja`, `landing-th`, `landing-default`), listą (14), strzałkami (6), zmianą profilu (5 targetów) | w tym samym dokumencie, **0 nowych żądań**, najdłuższe **76 ms** |

**Przegląd wizualny (obejrzane zrzuty):**
- `landing-de`, 1440 i 393 px, cała strona: nagłówek w 4 wierszach na telefonie bez dzielenia słów, „Herunterladen” w nawigacji w jednym wierszu obok pigułki `DE`; długie etykiety stylu („Herrscherin und Strategin”) zawijają się wyśrodkowane; parametry wersji Maca w jednej kolumnie; sekcja prywatności i stopka bez ucięć.
- `landing-ja`, 1440 i 393 px: nagłówki łamią się na granicach fraz (自然と / 身につく。), opisy tutorów w 3-4 wierszach; wypowiedzi po angielsku i marka w kroju Instrument Sans (wcześniej Hiragino rozpychał zdania treningu).
- `landing-th`, 1440 i 393 px: wysokie znaki tajskie nie nachodzą na wiersze nad nimi (interlinia strony wystarcza), przyciski w podglądzie aplikacji mieszczą tekst.
- Otwarta lista: ja na iphone-16 (arkusz, przewijanie, ✓ przy 日本語, każdy autonim swoim krojem - po poprawce greka i cyrylica nie dostają już kroju japońskiego), th na mac-wide (3 kolumny, panel pod przyciskiem), de na mac-wide.
- `catalog.html`, 1440 px, wpis `landing-language-switcher`.

**Nie sprawdzono:** pozostałe 27 języków w treści (lista ich autonimów obejrzana w kroju każdego pisma, układ strony sprawdzony na de/ja/th); podgląd na macOS w Safari i Firefoksie (Popover API i `word-break:auto-phrase` w Chrome 140; bez `auto-phrase` japoński łamie się po znaku, bez ucięć; pozycjonowanie kotwiczone ma zapasową pozycję `right`); czytnik ekranu (VoiceOver) - sprawdzono rolę, nazwę i stan w drzewie dostępności; czas przy 0,8 MB/s obliczony, nie zmierzony z ograniczeniem łącza; pomiar na GitHub Pages - po publikacji.

## Raport kontroli R15-RC1 (2026-12-18, poprzednia rewizja)

| Kontrola | Wynik |
| --- | --- |
| Struktura ZIP: katalog `prototype/` w korzeniu, 22 pliki (8 plików standardu + `assets/fixtures.json`, `assets/voice_help/*.png` ×2, `assets/tutors/*.webp` ×12); `checksums.sha256` (21 plików) zgodne po rozpakowaniu ZIP-a | OK |
| `prototype-manifest.json` parsuje się, `schema_version` 3, `revision_id` = `VT-VIRTUALTUTOR-PROTOTYPE-R15-RC1`, `id_migrations: []`, 5 targetów, 99 wpisów `states[]` (98 + `catalog`), każdy `fixture_id` istnieje; poza `revision_id` identyczny z R14-RC1; `assets/fixtures.json` identyczny z R14-RC1 | OK |
| Zasoby z innych hostów (`src`/`url()`/`@import` z `http(s)://`), `index.html` i `catalog.html`; żądania sieciowe poza 127.0.0.1 podczas renderu `landing-default` (5 targetów × 2 ustawienia ruchu) | **0** zasobów, **0** żądań; jedyny adres zewnętrzny to nawigacyjny `href` nowego linku |
| `<meta name="robots" content="noindex">` w `index.html` i `catalog.html` | OK |
| Macierz capture: 98 stanów × 5 targetów, świeże otwarcie `index.html?mode=capture&state=…&target=…`: jeden nieinteraktywny `element.product-work-surface`, `data-prototype-ready="true"`, rozmiar = target, zgodny `data-prototype-state`, brak przewijania w bok, 0 błędów konsoli | **490/490**, 0 błędów |
| ID względem R14-RC1 (zbiór `data-screen/state/component/element/interaction-id` i `data-testid` w DOM, 490 par) | **485/490 identyczne**; 5 różnic = `landing-default` na 5 targetach, tylko dodany `landing-privacy-policy-link`; usuniętych 0 |
| Wygląd chronionych stanów: DOM `product-surface` R15-RC1 vs R14-RC1 i prostokąty wszystkich `data-element-id` / `data-testid` | DOM **485/490 identyczne** (różni się tylko `landing-default`); geometria: przesunięte tylko `landing-privacy` (karty, link) i elementy poniżej (`landing-footer`, wysokość `landing-page`) |
| Treść `landing-privacy` vs brief (dosłownie, `textContent` po renderze: nagłówek, lead, 3 tytuły, 3 teksty) | **8/8** zgodne na 5 targetach |
| Link `landing-privacy-policy-link`: jeden `<a>`, `href` = https://bialobrzeg.pl/timelesstalks/privacy/, bez `target` i `rel` (ta sama karta), nazwa dostępna „Polityka prywatności”, wysokość 44 px, pod kartami; podkreślony; przy najechaniu strzałka +3 px, przy `prefers-reduced-motion` bez przejść i przesunięcia | OK na 5 targetach |
| Brak przewijania w bok: dokument, `#vt-landing` (`scrollWidth` = szerokość) i żaden element sekcji poza jej krawędzią, 360 / 393 / 412 / 440 / 1440 px | OK 5/5 |
| Drugi widok strony: zakładka „Strona WWW” w podglądzie (`index.html`, mac-wide) pokazuje nową treść i link; 0 błędów konsoli | OK |
| `catalog.html`: wczytuje się, 0 błędów konsoli, brak przewijania w bok na 1440 i 360 px; wpis `landing-privacy` z oznaczeniem „zmieniony · R15-RC1”, nowa semantyka, wiersz kontraktu linku (3 wiersze tabeli), makieta z linkiem | OK |
| Kontrast nowych elementów | tekst linku `#1d1a16` na `#f4efe6` 15,1:1; podkreślenie `#6a645a` 5,1:1; teksty kart bez zmiany koloru (`#57524a` na `#f8f4ed` 7,1:1) |
| Pierwsze otwarcie podglądu (`index.html` bez parametrów): pobrania `index.html` z serwera (log serwera HTTP) | **1** (ramka: ten sam adres po `#`, z pamięci podręcznej) |
| Łączny transfer pierwszego otwarcia (po gzip, jak na GitHub Pages), 17 plików | **≈ 0,56 MB** (`index.html` 0,335 MB z 1,0 MB); limit 3 MB |
| Czas pierwszego otwarcia przy 0,8 MB/s | **≈ 0,70 s** transferu (obliczony z rozmiarów po gzip) |
| Przełączanie w podglądzie (mac-wide): 23 przełączenia, 14 różnych stanów (w tym `landing-default`, `welcome`, `privacy-consent`, `chat-idle`, `characters`, `training-active`), listą (12), strzałkami (6), zmianą profilu na 5 targetów (5) | w tym samym dokumencie, **0 nowych żądań do serwera** (log serwera: 18 żądań, wszystkie przy pierwszym otwarciu, każdy plik raz, manifest 2×), najdłuższy **91 ms** |

**Przegląd wizualny (obejrzane zrzuty):**
- `landing-default`, mac-wide, sekcja prywatności: trzy karty równej wysokości (259 px) z nową treścią i ikoną serwera w trzeciej, link „Polityka prywatności →” pod pierwszą kartą wyrównany do lewej krawędzi kart, czytelnie oddzielony od stopki.
- `landing-default`, galaxy-s20 (360 px, najwęższy): karty jedna pod drugą, tekst „Co zapisuje serwer” w 6 wierszach bez ucięć, link w jednym wierszu z wyraźnym podkreśleniem, bez przewijania w bok.
- `catalog.html`, 1440 px, wpis `landing-privacy`: makieta wczytana z `index.html` z nową treścią i linkiem, semantyka i tabela kontraktów z nowym wierszem.

**Nie sprawdzono:** treść opublikowanej polityki (brief podaje tekst jako decyzję Lidera; paczka nie pobierała strony polityki); podgląd na macOS z systemowymi krojami (kroje przeglądarki z paczki); czytnik ekranu (VoiceOver) - sprawdzono tylko rolę i nazwę dostępną w DOM; czas przy 0,8 MB/s obliczony, nie zmierzony z ograniczeniem łącza; pomiar na GitHub Pages - po publikacji.

## Raport kontroli R14-RC1 (2026-12-17, poprzednia rewizja)

| Kontrola | Wynik |
| --- | --- |
| Struktura ZIP: katalog `prototype/` w korzeniu, 22 pliki (8 plików standardu + `assets/fixtures.json`, `assets/voice_help/*.png` ×2, `assets/tutors/*.webp` ×12); `checksums.sha256` (21 plików) zgodne po rozpakowaniu ZIP-a | OK |
| `prototype-manifest.json` parsuje się, `schema_version` 3, `revision_id` = `VT-VIRTUALTUTOR-PROTOTYPE-R14-RC1`, `id_migrations: []`, 5 targetów bez zmian, 99 wpisów `states[]` (98 + `catalog`; +3 względem R13-RC2), każdy `fixture_id` istnieje (98 kluczy) | OK |
| Zasoby z innych hostów (`http(s)://` w `src`/`href`/`url()`), `index.html` i `catalog.html` | 0 |
| `<meta name="robots" content="noindex">` w `index.html` i `catalog.html` | OK |
| Macierz capture: 98 stanów × 5 targetów, świeże otwarcie `index.html?mode=capture&state=…&target=…`: jeden nieinteraktywny `element.product-work-surface`, `data-prototype-ready="true"`, rozmiar = target, zgodny `data-prototype-state`, brak przewijania w bok (dokument i wnętrze okna), 0 błędów konsoli | **490/490**, 0 błędów |
| ID względem R13-RC2 (zbiór `data-screen/state/component/element/interaction-id` i `data-testid` w DOM, 95 stanów × 5 targetów) | **470/475 identyczne**; 5 różnic = `welcome` na 5 targetach, tylko dodane: `welcome-privacy-note`, `welcome-privacy-link`, `privacy-notice[link]`, `welcome-privacy-open-press`; usuniętych 0 |
| Wygląd chronionych stanów: DOM `product-surface` R14-RC1 vs R13-RC2 po usunięciu artefaktów runtime (numery szablonów, generowane klasy), mac-wide; prostokąty wszystkich `data-element-id` / `data-testid` na 5 targetach | DOM: **94/95 identyczne** (różni się tylko `welcome`); geometria: przesunięte tylko elementy `welcome` (hero wyśrodkowane: −25 px mac-wide, −30/−31 px telefony, −40 px galaxy-s20) |
| Teksty okna i `welcome` vs brief §2 (dosłownie, `textContent` po renderze i źródło) | 13/13 zgodne; każdy punkt i zdanie w `index.html` raz (`PRIVACY_COPY`, jedno źródło obu wariantów) |
| Interakcje (`mode=capture`, mac-wide i galaxy-s20): „Dalej” → okno zgody; okno `dialog` + `aria-modal`, fokus na oknie; `Esc` nie zamyka zgody; przycisk zgody `button` bez `aria-pressed`, nazwa dostępna = etykieta; Tab krąży w oknie; zgoda → widok identyczny z `welcome`; `Prywatność` → widok identyczny z `welcome-privacy-open`; `Zamknij` → `welcome` bez zmian; `Zamknij` i `Esc` nad rozmową → widok identyczny z `chat-idle` | **24/24** (12 × 2 targety), 0 błędów konsoli |
| Kompletność kontraktów: każdy nowy `data-interaction-id` (3) ma wpis z `action` i `expected_effect` w katalogu §14 i w changelogu; zmieniony efekt `ui-language-continue-press` opisany w katalogu §13 | OK |
| Przewijanie okna (tekst pl): mac-wide bez przewijania (karta 729 px consent / 721 px info); iphone-16, galaxy-s20 - wnętrze w obu wariantach; pixel-8 - tylko consent; iphone-16-pro-max - bez przewijania; przycisk w całości widoczny na 15/15 parach | OK |
| Tekst okna dłuższy o 40 % (wszystkie punkty, tytuł, zdanie zgody), 5 targetów × 2 warianty | przewija się tylko wnętrze (mac-wide ok. 35 px), przycisk widoczny 10/10, brak przewijania w bok |
| Kontrast nowych tekstów | zdanie na `welcome` 5,1:1; punkty 12,1:1; rada 11,1:1; zdanie zgody 7,1:1 |
| `catalog.html`: wczytuje się, 0 błędów konsoli, brak przewijania w bok na 1440 i 360 px, nowa sekcja §14 `privacy-notice` (44 wpisy katalogu) | OK |
| Pierwsze otwarcie podglądu (`index.html` bez parametrów): pobrania `index.html` z serwera (log serwera HTTP) | **1** (ramka: ten sam adres po `#`, z pamięci podręcznej) |
| Łączny transfer pierwszego otwarcia (po gzip, jak na GitHub Pages) | **≈ 0,56 MB** (`index.html` 0,334 MB z 1,0 MB, zdjęcia i `voice_help` 0,22 MB, manifest i fixture 0,008 MB); limit 3 MB |
| Czas pierwszego otwarcia przy 0,8 MB/s | **≈ 0,70 s** transferu (obliczony z rozmiarów po gzip) |
| Przełączanie w podglądzie (mac-wide): 23 przełączenia, 14 różnych stanów (w tym `privacy-consent`, `welcome-privacy-open`, `privacy-info-over-chat`, `welcome`, `chat-idle`, `landing-default`), listą (12), strzałkami (6), zmianą profilu na 5 targetów (5) | w tym samym dokumencie, **0 nowych żądań do serwera** (log serwera: każdy plik pobrany raz, wszystkie przy pierwszym otwarciu), 15-85 ms (najdłuższy 85 ms) |

**Przegląd wizualny (obejrzane zrzuty):**
- `privacy-consent`, mac-wide: okno 680 px nad rozmytym `welcome`, tytuł, 6 punktów z ikonami i wyróżniona rada mieszczą się bez przewijania; zdanie zgody po lewej, złoty przycisk po prawej, oba czytelne.
- `privacy-consent`, galaxy-s20: arkusz od 12 px, tytuł wyśrodkowany, lista przewija się, stopka ze zdaniem zgody i przyciskiem na całą szerokość zawsze widoczna, cień stopki sygnalizuje dalszą treść.
- `welcome`, mac-wide: zdanie o AI z odnośnikiem w jednym wierszu, 13 px, przygaszone pod „Zacznij rozmowę” - przycisk pozostaje jedynym mocnym elementem; galaxy-s20: zdanie w 3 wierszach, odnośnik w ostatnim.
- `privacy-info-over-chat`, mac-wide: ta sama treść, w stopce tylko jasny „Zamknij” po prawej; rozmowa widoczna pod przyciemnieniem.
- `welcome-privacy-open`, iphone-16: arkusz z przewijaną treścią i „Zamknij” na całą szerokość.
- `catalog.html` §14, 1440 px: makiety consent (mac-wide), info (telefon) i odnośnika, specyfikacja i tabela kontraktów.

**Nie sprawdzono:** podgląd na macOS z systemowymi krojami (środowisko projektowe użyło krojów przeglądarki: Instrument Serif/Sans z paczki); czytnik ekranu (VoiceOver) - sprawdzono tylko role, nazwy i kolejność fokusu w DOM; czas przy 0,8 MB/s obliczony, nie zmierzony z ograniczeniem łącza; pomiar na GitHub Pages - po publikacji.

## Raport kontroli R13-RC2 (2026-12-16, poprzednia rewizja)

| Kontrola | Wynik |
| --- | --- |
| Struktura ZIP: katalog `prototype/` w korzeniu, 22 pliki (8 plików standardu + `assets/fixtures.json`, `assets/voice_help/*.png` ×2, `assets/tutors/*.webp` ×12); `checksums.sha256` (21 plików) zgodne po rozpakowaniu | OK |
| `prototype-manifest.json` parsuje się, `schema_version` 3, `revision_id` = `VT-VIRTUALTUTOR-PROTOTYPE-R13-RC2`, `id_migrations: []`, 5 targetów, 96 wpisów `states[]` (95 + `catalog`), każdy `fixture_id` istnieje (95 kluczy); poza `revision_id` identyczny z R13-RC1 | OK |
| Zasoby z innych hostów (`http(s)://` w `src`/`href`/`url()`), `index.html` i `catalog.html` | 0 |
| `<meta name="robots" content="noindex">` w `index.html` i `catalog.html` | OK |
| Macierz capture: 95 stanów × 5 targetów, świeże otwarcie `index.html?mode=capture&state=…&target=…`: jeden `element.product-work-surface`, `data-prototype-ready="true"`, rozmiar = target, zgodny `data-prototype-state`, brak przewijania w bok, 0 błędów konsoli | **475/475**, 0 błędów |
| ID względem R13-RC1 (zbiór `data-screen/state/component/element/interaction-id` i `data-testid` w DOM, 475 par stan × target) | **475/475 identyczne** |
| Interakcje: kontrakty `interactions` / `data-interaction-id` | bez zmian względem R13-RC1 (te same ID i znaczniki we wszystkich stanach; zmienione tylko teksty i style) |
| Geometria względem R13-RC1 (prostokąty wszystkich `data-element-id` / `data-testid`, 475 par) | przesunięte tylko: `app-wordmark` (nowa nazwa i rozmiar), `welcome-headline` / `welcome-subtitle`, `mic-error-permission-body`, `stt-error-permission-body` (tekst), `landing-nav-brand`, na mac-wide sekcje strony WWW poniżej `landing-versions` (+27 px, zdanie w 2 wierszach); `ui-language-eyebrow` na mac-wide różni się o 0,02 px (zaokrąglenie wysokości wiersza wordmarku). Wysokość `top-header` bez zmian na wszystkich targetach |
| `welcome-headline` na 5 targetach | 2 wiersze: „Rozmawiaj po angielsku” / „z wielkimi umysłami”, wyróżnienie (`data-ui-part="emphasis"`) = „z wielkimi umysłami”; `textContent` dosłownie jak w briefie; zdanie `welcome-subtitle` dosłownie (z „–”) |
| Odstęp `Wstecz` → `app-wordmark` (galaxy-s20 / iphone-16 / pixel-8 / iphone-16-pro-max) | 12 / 13 / 22 / 36 px (R13-RC1: galaxy-s20 −4 px, iphone-16 8 px; nowa nazwa przy 21 px: galaxy-s20 −11 px) |
| Automatyczny przegląd nazwy (`grep` tekstu widocznego i `aria-label`/`title`/`alt`/`placeholder` w DOM po renderze, 475 par) | `VirtualTutor` / `Virtual Tutor` / `VIRTUALTUTOR` tylko w `landing-default` jako nazwa pliku `VirtualTutor.dmg` (tekst kroku 1, tabela wersji, koniec `aria-label` dwóch przycisków pobrania); 0 w pozostałych 94 stanach |
| `catalog.html`: wczytuje się, 0 błędów konsoli, brak przewijania w bok na 1440 i 360 px; makiety `top-header` z `TIMELESS TALKS` | OK |
| Pierwsze otwarcie podglądu (`index.html` bez parametrów): pobrania `index.html` z serwera (log serwera HTTP) | **1** |
| Łączny transfer pierwszego otwarcia (po gzip, jak na GitHub Pages) | **≈ 0,59 MB** (`index.html` 0,345 MB z 0,99 MB, zdjęcia i `voice_help` 0,232 MB, manifest 2 × 0,001 MB, fixture 0,006 MB); limit 3 MB |
| Czas pierwszego otwarcia przy 0,8 MB/s | **≈ 0,73 s** transferu (obliczony z rozmiarów po gzip) |
| Przełączanie w podglądzie (mac-wide): 21 przełączeń, 12 różnych stanów (w tym `welcome`, `landing-default`, `wizard-mic-error`, `wizard-stt-error-permission`), listą (10), strzałkami (6), zmianą profilu na 5 targetów (5) | w tym samym dokumencie, **0 nowych żądań do serwera**, 12-126 ms (najdłuższy 126 ms) |

**Pozostałe wystąpienia „VirtualTutor” w plikach (techniczne):** nazwa pliku `VirtualTutor.dmg` (atrybut `download`, tekst i `aria-label` jak wyżej); API `window.VirtualTutorPrototype` i komunikaty konsoli `VirtualTutorPrototype: …`; tytuł ramki `VirtualTutor - podgląd produktu` i komunikat otoczki „Pobranie VirtualTutor.dmg (prototyp: …)”; `revision_id` / komentarze `VT-VIRTUALTUTOR-PROTOTYPE-…`; nagłówki dokumentacji („VirtualTutor V4 - …”, tytuł i nagłówek `catalog.html`, „Ikony VirtualTutor (R9)”, `virtualtutor-ui-assets-r9-RC1.zip`).

**Przegląd wizualny (obejrzane zrzuty):**
- `welcome`, mac-wide: wordmark `TIMELESS TALKS` wyśrodkowany, nagłówek w dwóch zrównoważonych wierszach z „z wielkimi umysłami” w drugim, zdanie w dwóch wierszach z „bez lekcji…” po `<br>`, przycisk bez przesunięcia względem portretów.
- `welcome`, galaxy-s20 (najwęższy): nagłówek w dwóch wierszach bez ucięć, zdanie w trzech wierszach, wordmark 15 px w jednym wierszu, bez przewijania w bok.
- `chat-idle`, galaxy-s20: „Wstecz” i `TIMELESS TALKS` wyraźnie rozdzielone (12 px), wiersz pigułek i wysokość nagłówka jak w R13-RC1.
- `landing-default`, mac-wide: nawigacja `TIMELESS TALKS` w tej samej konwencji wersalików, pasek okna podglądu „Timeless Talks”, sekcja wersji i stopka z nową nazwą; galaxy-s20: marka obok „Pobierz” w jednym wierszu, znak w podglądzie aplikacji oddzielony od „Wstecz”.
- `catalog.html`, mac-wide: makiety `top-header` (onboarding, rozmowa) z `TIMELESS TALKS`.

**Nie sprawdzono:** podgląd na macOS z systemowymi krojami (środowisko projektowe użyło krojów przeglądarki: Instrument Serif z paczki); czas przy 0,8 MB/s obliczony, nie zmierzony z ograniczeniem łącza; pomiar na GitHub Pages - po publikacji.

## Raport kontroli R13-RC1 (2026-12-12)

| Kontrola | Wynik |
| --- | --- |
| Struktura ZIP: katalog `prototype/` w korzeniu, 22 pliki (8 plików standardu + `assets/fixtures.json`, `assets/voice_help/*.png` ×2, `assets/tutors/*.webp` ×12); `checksums.sha256` (21 plików) zgodne po rozpakowaniu | OK |
| `prototype-manifest.json` parsuje się, `schema_version` 3, `revision_id` = `VT-VIRTUALTUTOR-PROTOTYPE-R13-RC1`, `id_migrations: []`, 5 targetów, 96 wpisów `states[]` (95 + `catalog`), każdy `fixture_id` istnieje w `assets/fixtures.json` (95 kluczy) | OK |
| Zasoby z innych hostów (`http(s)://` w `src`/`href`/`url()` poza `data:` i przestrzeniami nazw SVG) | 0 |
| Macierz capture: 95 stanów × 5 targetów, świeże otwarcie `index.html?mode=capture&state=…&target=…`: jeden `element.product-work-surface`, `data-prototype-ready="true"`, rozmiar = target, zgodny `data-state-id`, brak przewijania dokumentu w bok, 0 błędów konsoli, brak „—” w tekście, wszystkie widoczne obrazy wczytane, interlinia ≥ 1,4 w nowych elementach | **475/475**, 0 błędów |
| Chronione stany względem R12-RC3 (DOM `product-surface` na mac-wide po usunięciu artefaktów runtime: numery szablonów, generowane klasy, białe znaki) | 92/92 wyjaśnione: **33 identyczne**; 6 (`training-*`) różni się tylko nowym wyborem języka w wierszu pigułek; 53 różni się tylko tekstami tutorów z ARB (i, w rozmowie, wyborem języka) |
| Teksty tutorów vs `app_pl.arb` (`characters`, `landing-default`): 12 perspektyw + 12 stylów obecnych dosłownie; karty strony WWW (imię → opis, styl) | **24/24** w obu stanach; karty WWW **12/12** dokładnie |
| Interakcje (`mode=capture`, mac-wide): wybór Deutsch zmienia tytuł i `lang` ekranu, przenosi `aria-checked`; wybór języka bez tekstów (fr) zostawia ostatnie teksty; „Dalej” → `welcome`; wyzwalacz w rozmowie: `aria-expanded`, 31 pozycji, 1 z `aria-current="true"`; wybór 日本語 zamyka listę, zmienia nazwę wyzwalacza, `variant-pill` bez zmian, fokus na wyzwalaczu; otwarcie listy zamyka listę odmiany i odwrotnie; `Esc` zamyka i oddaje fokus | 11/11 |
| Wiersz pigułek galaxy-s20 (360 px): `variant-pill` 135 + `voice-change-entry` 76 + `ui-language-pill` 100 px + 2 × 10 | jeden wiersz; po wyborze „Português (Portugal)” wyzwalacz przechodzi do 2. wiersza, `scrollWidth` 360 (bez przewijania w bok) |
| `catalog.html`: wczytuje się, 0 błędów konsoli, brak przewijania w bok na 1440 i 360 px, sekcja §13 z 2 komponentami | OK |
| Pierwsze otwarcie podglądu (`index.html` bez parametrów): pobrania `index.html` z serwera (log serwera HTTP) | **1** (ramka: ten sam adres po `#`, z pamięci podręcznej) |
| Łączny transfer pierwszego otwarcia (po gzip, jak na GitHub Pages) | **≈ 0,60 MB** (`index.html` 0,345 MB z 0,99 MB, zdjęcia i `voice_help` 0,242 MB, fixture 0,007 MB, manifest 2 × 0,001 MB); limit 3 MB |
| Czas pierwszego otwarcia przy 0,8 MB/s | **≈ 0,75 s** transferu (obliczony z rozmiarów po gzip) |
| Przełączanie w podglądzie: 20 przełączeń, 12 różnych stanów (w tym 3 nowe), listą (9), strzałkami (6), zmianą profilu na 5 targetów (5) | w tym samym dokumencie, **0 nowych żądań do serwera**, 25-90 ms (najdłuższy 90 ms) |
| `<meta name="robots" content="noindex">` w `index.html` i `catalog.html` | OK |

**Przegląd wizualny (obejrzane zrzuty):**
- `ui-language-select`, mac-wide: dwie kolumny bez przewijania, wszystkie 31 nazw w jednym wierszu, Polski zaznaczony w sekcji systemowej, „Dalej” pod kartą „Język nauki”.
- `ui-language-select-de`, mac-wide i galaxy-s20: wszystkie teksty ekranu po niemiecku, Deutsch zaznaczony, Polski w sekcji systemowej odznaczony, tytuł bez obcinania.
- `ui-language-select`, galaxy-s20 i iphone-16-pro-max: opis wyśrodkowany, siatka 2 kolumn zawija „Bahasa Indonesia” na granicy słowa, stopka z „Dalej” przyklejona nad treścią.
- `ui-language-menu-open`, mac-wide: popover 600 px pod wyzwalaczem, 3 kolumny, bez przewijania, Polski z ptaszkiem; galaxy-s20 i iphone-16: lista na szerokość kolumny, 2 kolumny, przewijanie pionowe wewnątrz.
- `chat-idle`, `variant-popover-open`, `characters-returning`, galaxy-s20: wybór języka (jasna karta z globem) i odmiana (beżowa z flagą) w jednym wierszu, wyraźnie różne; lista odmiany otwiera się jak w R12-RC3.
- `characters`, mac-wide: nowe opisy i style tutorów, kafle i plakietki bez zmian wyglądu.

**Nie sprawdzono:** podgląd na macOS z systemowymi krojami SF / Hiragino / Thonburi / Kohinoor (środowisko projektowe użyło krojów przeglądarki); czas przy 0,8 MB/s jest obliczony, nie zmierzony z ograniczeniem łącza; pomiar na GitHub Pages - po publikacji.

## Raport kontroli R12-RC3 (2026-11-16, poprzednia rewizja)

| Kontrola | Wynik |
| --- | --- |
| Struktura ZIP: katalog `prototype/` w korzeniu, 22 pliki (8 plików standardu + `assets/fixtures.json`, `assets/voice_help/*.png`, `assets/tutors/*.webp`); `checksums.sha256` zgodne po rozpakowaniu | OK |
| `prototype-manifest.json` parsuje się, `schema_version` 3, `revision_id` = `VT-VIRTUALTUTOR-PROTOTYPE-R12-RC3`, `id_migrations: []` | OK |
| Macierz capture: 92 stany × 5 profili, świeże otwarcie każdego adresu: `data-prototype-ready` na jedynym `element.product-work-surface`, zgodny `data-state-id`, rozmiar = target, brak błędów konsoli, brak „—”, interlinia ≥ 1,4, wszystkie widoczne `<img>` wczytane, `noindex` | **460/460**, 0 błędów |
| Ten sam wynik co R12-RC2: `outerHTML` `element.product-work-surface` R12-RC3 vs R12-RC2 dla 92 stanów na mac-wide (źródło zdjęcia sprowadzone do nazwy tutora, bo zmienia się tylko z `data:` na `assets/tutors/…`) | **92/92 identyczne** |
| Zdjęcia: każde z 12 zdjęć w paczce raz (`assets/tutors/*.webp`, 296 × 296 px, 11-27 KB, razem 202 KB); `index.html` i `catalog.html` nie zawierają już obrazów `data:image` | OK |
| Wygląd zdjęć R12-RC2 vs R12-RC3 przy największym rozmiarze wyświetlania (kafel 148 px × 2 = 296 px; strona WWW 118 px × 2 = 236 px): średnia różnica kanału RGB | 1,4-2,9 / 255 (aplikacja), 1,6-3,4 / 255 (strona WWW) - bez widocznej różnicy |
| Pierwsze otwarcie podglądu: liczba pobrań `index.html` z sieci | **1** (ramka otwiera ten sam adres po `#`, wpis ramki w Resource Timing: `transferSize` 0 = pamięć podręczna; samoodczyt runtime usunięty) |
| Łączny transfer pierwszego otwarcia podglądu (po gzip, jak na GitHub Pages) | **≈ 0,59 MB** (`index.html` 0,34 MB z 0,96 MB, zdjęcia 0,20 MB, `voice_help` 0,03 MB, manifest i fixture 0,01 MB); R12-RC2: ≈ 11,4 MB × 2 |
| Czas do pierwszego stanu przy 0,8 MB/s | ≈ 0,7 s transferu + start dokumentu; w środowisku projektowym (bez gzip, 1,0 MB) pierwszy stan po 5,6-6,6 s, R12-RC2 w tym samym środowisku po 28-65 s |
| Przełączanie w podglądzie (widoczna karta): 20 przełączeń, 15 różnych stanów, listą (9), strzałkami ← → (6), zmianą profilu na wszystkie 5 targetów (5) | wszystkie w tym samym dokumencie, **0 nowych pobrań**, 10-46 ms (najdłuższy 46 ms) |
| Błędy konsoli w podglądzie i w macierzy | 0 |
| `<meta name="robots" content="noindex">` w `index.html` i `catalog.html` | OK |

Uwagi:
- Czas przy 0,8 MB/s jest obliczony z rozmiarów po gzip, a nie zmierzony z ograniczeniem łącza; środowisko projektowe nie pozwala ustawić przepustowości ani nagłówków GitHub Pages. Do potwierdzenia na Pages po publikacji.
- Jedno pobranie `index.html` zakłada pamięć podręczną przeglądarki dla tego samego adresu (Pages: `cache-control: max-age=600`). Ramka ma ten sam adres co strona, różni się tylko częścią po `#`, której przeglądarka nie wysyła do serwera.
- Porównanie z R12-RC2 wykonano na mac-wide (92 stany); pozostałe 4 targety sprawdzono w macierzy R12-RC3 (kryteria jak wyżej).

## Raport kontroli R12-RC2 (poprzednia rewizja)

| Kontrola | Wynik |
| --- | --- |
| Struktura ZIP: katalog `prototype/` w korzeniu, 10 plików (8 plików standardu + `assets/voice_help/*.png`); `checksums.sha256` zgodne po rozpakowaniu | OK |
| `prototype-manifest.json` parsuje się, `schema_version` 3, `revision_id` = `VT-VIRTUALTUTOR-PROTOTYPE-R12-RC2`, `id_migrations: []` | OK |
| Macierz capture: 92 stany × 5 profili, świeże otwarcie każdego adresu `?mode=capture&state=…&target=…`: gotowość `data-prototype-ready` na jedynym `element.product-work-surface`, zgodny `data-state-id`, rozmiar = target, brak błędów konsoli, brak „—”, interlinia ≥ 1,4 | **460/460**, 0 błędów (wynik jak w R12-RC1) |
| Podgląd: 20 przełączeń, 12 różnych stanów (`welcome`, `chat-idle`, `chat-time-unknown`, `wizard-voice-f`, `profile-level`, `profile-edit-name`, `training-active`, `landing-default`, `chat-reply-correction`, `chat-reply-correction-natural`, `wizard-voice-basic-selected`, `characters`); listą (9), strzałkami ← → (6), zmianą profilu na wszystkie 5 targetów (5) | wszystkie w tym samym dokumencie ramki |
| Żądania sieciowe `index.html` przy przełączaniu (Resource Timing i Navigation Timing ramki) | **0**; jedyne pobranie to pierwsze załadowanie ramki |
| Czas od wyboru do gotowego stanu (`data-prototype-ready="true"`, właściwy stan i szerokość), mac-wide i telefony | 13-95 ms (wymóg < 1 s) |
| Wygląd przełączonego stanu = wygląd jego adresu capture: porównanie `outerHTML` `element.product-work-surface`, wartości pól i przewinięć z tym samym stanem otwartym od nowa | 20/20 identyczne |
| Błędy konsoli w ramce podglądu podczas przełączania | 0 |

Uwagi:
- Pierwsze załadowanie podglądu nadal pobiera `index.html` (poza zakresem, §4). Podczas startu dokument raz odczytuje własne źródło (`fetch` tego samego adresu, jak w R12-RC1); przy przełączaniu nic się nie pobiera.
- Pomiar wykonano w środowisku projektowym, nie na GitHub Pages. Przełączanie nie zależy od sieci, więc czas na Pages powinien być taki sam; potwierdzić po publikacji.
- Gdy wybranej pary stan + target nie da się przełączyć w dokumencie, podgląd przeładowuje ramkę jak w R12-RC1. W obecnym manifeście każdy stan jest dostępny na każdym z 5 targetów, więc ta ścieżka nie występuje.

## Raport kontroli R12-RC1 (poprzednia rewizja)

| Kontrola | Wynik |
| --- | --- |
| Macierz: 92 stany × 5 profili (`mode=capture`: mac-wide, iphone-16, pixel-8, galaxy-s20, iphone-16-pro-max), gotowość `data-prototype-ready`, zgodny `data-state-id`, rozmiar `element.product-work-surface` = target, brak błędów konsoli, brak „—” w widocznym tekście i w `aria-label` / `placeholder` / `title`, brak „Alicja”, „Dorota z”, „Rozmowy o wyzwaniach”, każdy element z tekstem tłumaczonym ma interlinię ≥ 1,4 (pomiar na żywym DOM, poza `lang="en"`, liczbami i ikonami) | **460/460**, 0 błędów (2026-11-15, runda 2 uwag Lidera; `wizard-voice-unavailable-with-fallbacks` na mac-wide za pierwszym razem nie załadował się w 20 s, przy ponownym sprawdzeniu przeszedł) |
| `catalog.html` ładuje się, 51 `component_id` | OK |
| Stare ID z tabeli B w `index.html` i `catalog.html` | 0 wystąpień |
| Nowe ID: `chat-names-notice` (5), `dialect-note-explanation` (2), `learner-language-explanation` (1 + 2 w katalogu), `cat-names-notice` (1), `corrExplanation` / `dialExplanation` (po 2) | OK |
| „Translation to Polish”, „Tłumaczenie na polski”, „polskich imion”, „Polish names” | 0 wystąpień |
| `font-style: italic` w interfejsie | 0 wystąpień |
| Kroje Plus Jakarta Sans / Lora | usunięte; Instrument Serif + Instrument Sans osadzone, cyrylica: Onest (`data:` WOFF2); pozostałe pisma: kroje systemowe macOS |
| Kontrast kluczowych par tekstu (responsive-spec, sekcja R12) | ≥ 4,5:1 |
| Karta korekty: tytuł-przełącznik, „Say “…””, wyjaśnienie, „Odsłuchaj komunikat korekty”, „Potrenuj z tutorem”, bez przekreślonej formy | jak w RC11 |

Zgoda na głos Podstawowy i inne interakcje: kod logiki nie był zmieniany (zmieniono wartości kolorów, krojów i rozmiarów w stylach, teksty Amelii Earhart i „Dorotka” wg uwag Lidera), więc wyniki interakcji RC11 obowiązują; nie powtarzano ręcznie 28 interakcji zgody.

Pisma: nagłówek powitania, karta korekty i dock sprawdzone z tymczasowo wstawionymi zdaniami w el, vi, ja, th, hi (krój systemowy, interlinia, waga, brak nachodzenia znaków). Podgląd nie był uruchomiony na macOS - kroje SF Pro / Hiragino / Thonburi / Kohinoor zastąpiła przeglądarka; zgodność z macOS do potwierdzenia na Macu.

## Pliki

| Plik | Rola |
| --- | --- |
| `index.html` | Produkt (R16-RC1): 101 stanów (97 aplikacji + `landing-default`, `landing-de`, `landing-ja`, `landing-th`), tryby `capture` i `user_preview`; zawiera kod strony WWW do publikacji (wygląd Porcelana, treść jak w RC11 poza Amelią Earhart) |
| `catalog.html` | Katalog komponentów (R13-RC1: 53 `component_id`, nowa sekcja §13 Język aplikacji); nowy wpis „Jakość głosu, głosy do pobrania i zgoda” w sekcji wyboru głosu |
| `prototype-manifest.json` | Manifest v3; 102 wpisy `states[]` (z `catalog`) |
| `responsive-spec.md` | Specyfikacja responsywności (nowy §5.21) |
| `assets/fixtures.json` | R16-RC1: 3 nowe `fx-landing-de/ja/th` (`landingLocale`) |
| `assets/voice_help/*.png` | bez zmian |
| `changelog.md` | Zmiany R12-RC1 (wygląd Porcelana, tabela B, poprawki po uwagach Lidera 2026-11-15), historia |
| `checksums.sha256` | SHA-256 pozostałych 9 plików |

## Jakość głosów (brief 011)

- **Dane głosu:** imię (bez przyrostka jakości), płeć, jakość `q` (`premium` | `enhanced` | `default`), odmiana. W interfejsie: Premium / Rozszerzony / Podstawowy.
- **Źródło grupy do pobrania:** lista znanych głosów w aplikacji (`KNOWN_BETTER_VOICES` w `index.html`, wartości przykładowe do zastąpienia listą produktu). Pozycja jest w grupie, gdy dla tej odmiany i płci nie ma zainstalowanego głosu o tym samym imieniu i tej samej jakości.
- **Zgoda:** `wizard.basicConsentId` = ID głosu, na który użytkownik się zgodził; ważna tylko, gdy równa bieżącemu wyborowi.
- **Fixture:** opcjonalne `voiceInventory` zastępuje zainstalowane głosy prototypu (`{ US:{F,M}, UK:{F,M}, OTHER:{F,M} }`).
- **Geometria listy:** bez zmian. Uwaga do odbioru: brief podaje 560×338; w produkcie `voice-list-scroll` ma 560×368 (responsive-spec §5.12, E3), a 338 px ma przykład w katalogu. Obie wartości zostały bez zmian.

## Adresy

- **Nowe stany:** `index.html?mode=capture&state=<state_id>&target=<target_id>` dla `wizard-voice-basic-only`, `wizard-voice-quality-mixed`, `wizard-voice-basic-selected`, `wizard-voice-basic-consented`, `wizard-voice-premium-installed`, `wizard-voice-all-better-installed` (ekran `wizard-voice-select`). Są też na liście „Wybierz ekran”.
- **Strona WWW i pozostałe adresy:** jak w RC11 (`index.html` → „Aplikacja | Strona WWW”, `landing-default`).

## Publikacja strony (brief §7)

Kod strony leży wyłącznie w `index.html`, w dwóch blokach (bloku skryptu nie ma — strona go nie potrzebuje):

1. **Styl** — `<style id="vt-landing-style"> … </style>`, ostatni element `<head>` (poprzedza go komentarz `vt-landing: blok stylu`). Zawiera fonty jako `data:` (Instrument Serif i Instrument Sans (WOFF2, OFL), wspólne z aplikacją); ok. 575 KB. Portrety tutorów (12 × WebP 288 px, ok. 160 KB) są `data:` w fragmencie. **Żaden `<link>` do fontów nie jest potrzebny.**
2. **Fragment** — od `<!-- vt-landing:start -->` do `<!-- vt-landing:end -->` włącznie: dokładnie jeden `<main id="vt-landing" data-screen-id="landing" data-state-id="landing-default">`. W prototypie fragment leży w `<template id="vt-landing-source">` tuż przed `</body>` (chrom klonuje go do zakładki) — kopiuje się tylko tekst między komentarzami, bez znacznika `<template>`.

Złożenie (zamień `STYL` i `FRAGMENT` na skopiowane bloki):

```html
<!doctype html><html lang="pl"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>VirtualTutor — rozmowy po angielsku z tutorami-postaciami na Macu</title>
<meta name="description" content="Rozmawiaj po angielsku o tym, co Cię ciekawi — z Sherlockiem Holmesem, Kleopatrą i innymi tutorami. Tutor przy okazji poprawia błędy i tłumaczy na polski.">
STYL
</head><body>
FRAGMENT
</body></html>
```

- **Tytuł:** `VirtualTutor — rozmowy po angielsku z tutorami-postaciami na Macu`
- **Opis:** `Rozmawiaj po angielsku o tym, co Cię ciekawi — z Sherlockiem Holmesem, Kleopatrą i innymi tutorami. Tutor przy okazji poprawia błędy i tłumaczy na polski.`

### Wartości do podstawienia

| Wartość | Miejsca we fragmencie | Przykład w zakładce |
| --- | --- | --- |
| `[[VT_DOWNLOAD_URL_MAC]]` | `href` w `landing-hero-download-mac` i `landing-download-mac` (2) | bez podstawienia; kliknięcie przechwytuje chrom |
| `[[VT_APP_VERSION]]` | `landing-hero-meta` („Wersja …”), parametr „Wersja” w `landing-platform-mac` (2) | 1.0.0 |
| `[[VT_DMG_SIZE]]` | `landing-hero-meta`, `landing-install-step-1` („Plik VirtualTutor.dmg ma …”), parametr „Plik” w `landing-platform-mac` (3) | 28 MB |
| `[[VT_MIN_MACOS]]` | `landing-hero-meta` („… lub nowszy”), parametr „Wymagania” w `landing-platform-mac` (2) | macOS 10.15 |

Przykłady pochodzą z `fx-landing-default` i są wstawiane przez chrom tylko w tekście kopii w zakładce; źródło w `index.html` zawiera znaczniki. Linki `download="VirtualTutor.dmg"` pomagają przy tym samym pochodzeniu; przy Cloudflare o nazwie pliku decyduje serwer.

### Izolacja

- Wszystkie selektory zaczynają się od `#vt-landing`; brak reguł dla `html`, `body`, `*`, `:root` i klas prototypu; tokeny `--vtl-*` zdefiniowane na `#vt-landing` (wartości z R11). Jedyne `@media` to `prefers-reduced-motion`; układ — `@container vtl`.
- `#vt-landing` ma `position:absolute; top:0; left:0; right:0; min-height:100%`: domyślny margines `body` pustej strony i tło `body` prototypu nie wpływają na wygląd; dokument przewija się normalnie (nawigacja `sticky`).
- Fragment nie zawiera `{{ }}`, `sc-*`, skryptów, atrybutów `style`, obrazów zewnętrznych ani odwołań do prototypu; ikony i flagi to inline SVG, portrety `data:image/webp`. Atrybuty `data-element-id` / `data-component-id` zostają.

## Raport kontroli (kontrola eksportu R12-RC1, 03.11.2026, wersja końcowa)

Kontrola wykonana na plikach tej paczki, po ostatnich zmianach (plakietki bez ikony, długi myślnik), przed liczeniem checksum.

- **Bramka:** odpowiedzi `VT-DESIGNER-BRIEF-011-answers.md` i `VT-DESIGNER-BRIEF-011-answers-2.md` (03.11.2026) wdrożone; uwagi Użytkownika z 03.11 (opis przy każdym głosie, ikona plakietki) wdrożone (`changelog.md`).
- **Struktura ZIP-a:** katalog główny `prototype/`, 10 plików (8 plików standardu + 2 obrazy `assets/voice_help/`).
- **Checksumy:** `checksums.sha256` obejmuje 9 plików; liczone na plikach zapisanych do ZIP-a.
- **Manifest v3:** JSON parsuje się; `schema_version: 3`; `revision_id` = `VT-VIRTUALTUTOR-PROTOTYPE-R12-RC1`; `id_migrations: []`; 5 targetów; 92 stany (+ `catalog`), każdy `fixture_id` ma dane.
- **Macierz stanów (capture):** 92 × 5 = **460/460** (R12-RC1, 2026-11-15, po rundzie 2 uwag Lidera), w tym interlinia ≥ 1,4 każdego tekstu tłumaczonego.
- **Interlinia w katalogu:** pomiar na żywym DOM całego `catalog.html` - 0 elementów z tekstem poniżej 1,4. Dla każdej pary: `body[data-prototype-state]` = stan, jeden `element.product-work-surface` z `data-prototype-ready="true"` i rozmiarem targetu, `[data-state-id]` stanu, 0 błędów skryptu, **brak „—”** w widocznym tekście i w `aria-label`, `placeholder`, `title`.
- **Stany wyboru głosu (12 stanów × 5 targetów = 60/60):** `voice-list-scroll` 368 px (bez zmian); wiersze nie wychodzą poza listę ani nie przewijają się w poziomie; dokument bez poziomego przewijania (360-1440 px); każdy wiersz ma plakietkę; brak opisu jakości w wierszach; opis nad listą zawiera wyjaśnienie plakietek; wiersz głosu ≤ 56 px na 1440 px i ≤ 72 px na wąskich; liczba głosów do pobrania zgodna z danymi (3, 2, 3, 3, 7, 2, 3, 3, 2, 0); nagłówek grupy tylko gdy grupa niepusta; zgoda tylko przy zaznaczonym głosie Podstawowym; `aria-checked` i `voice-confirm[aria-disabled]` zgodne ze stanem; cele w zgodzie ≥ 44 px.
- **Interakcje zgody (`user_preview`, 28/28; mac-wide i galaxy-s20):** kliknięcie zablokowanego CTA nie zapisuje i przenosi fokus na zgodę; zaznaczenie zgody odblokowuje CTA; wybór innego głosu Podstawowego kasuje zgodę i podmienia imię; głos Rozszerzony bez zgody; powrót do Podstawowego wymaga zgody ponownie; „Jak pobrać lepszy głos” i „Pokaż jak” rozwijają `voice-download-callout`, przewijają listę na górę (fokus na nagłówku calloutu); zgoda + CTA przechodzi do głosu męskiego; zmiana głosu z rozmowy: bez zgody zostaje na ekranie, ze zgodą wraca do rozmowy; Premium zatwierdza się bez zgody; dwa „Daniel”: Rozszerzony bez zgody, Podstawowy ze zgodą.
- **Katalog:** wczytuje się (`data-prototype-ready="true"`), 0 błędów konsoli; wpis `voice-quality` z `voice-quality-badge`, `voice-download-option`, `voice-basic-consent`.
- **Strona WWW:** R12-RC1 zmienia wygląd (Porcelana), atrapy „Odsłuchaj” / „Przetłumacz” / „Potrenuj z tutorem” jak w aplikacji, kontrast tekstu (bez złotego tekstu) oraz kartę Amelii Earhart; `landing-default` sprawdzona w macierzy na 5 profilach.
- **Ograniczenia:** zrzuty referencyjne i porównania pikselowe nie wykonane.
