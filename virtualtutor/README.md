# VirtualTutor V4 (Timeless Talks) - prototyp VT-VIRTUALTUTOR-PROTOTYPE-R14-RC1

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R14-RC1` (ta sama w `prototype-manifest.json → revision_id`, `index.html`, `catalog.html`, `responsive-spec.md` i `changelog.md`).
- **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R13-RC2` (zaakceptowana).
- **Brief:** `VT-DESIGNER-BRIEF-017` - zgoda na rozmowy z modelem AI DeepSeek i okno „Prywatność” (`VT-PRIVACY-AI-CONSENT-001`).
- **Standard:** minimalny manifest v3; paczka: 8 plików standardu + `assets/` (`fixtures.json`, `voice_help/*.png`, `tutors/*.webp`), razem 22 pliki.
- **Status:** kandydat do odbioru, niezaakceptowany.
- **Zakres R14-RC1:** nowy komponent `privacy-notice` (warianty `consent` i `info`, jedna treść), nowe stany `privacy-consent`, `privacy-info-over-chat`, `welcome-privacy-open`, na `welcome` zdanie o AI z odnośnikiem `Prywatność`, „Dalej” na `ui-language-select` prowadzi do okna zgody. Dodane ID i kontrakty interakcji: `changelog.md`; układ: `responsive-spec.md` §5.24; katalog §14.

## Uruchomienie podglądu

`python3 -m http.server 8765 --bind 127.0.0.1` w katalogu `prototype/`, potem `http://127.0.0.1:8765/index.html` (podgląd otwiera się na `ui-language-select`; następny stan na liście to `privacy-consent`). Nie przez `file://`.

Adresy nowych stanów: `index.html?mode=capture&state=privacy-consent&target=<target_id>` (oraz `privacy-info-over-chat`, `welcome-privacy-open`), dla wszystkich 5 targetów.

## Otwarte

- **Menu natywne macOS** (Timeless Talks → Prywatność…) nie jest rysowane (brief §3); `privacy-info-over-chat` pokazuje skutek wyboru pozycji menu.
- **Teksty w innych językach** tłumaczy aplikacja; układ sprawdzony z każdym tekstem okna dłuższym o 40 % (przycisk zawsze widoczny, przewija się tylko treść).
- Poprzednie otwarte punkty R13-RC2 (nazwa pliku `VirtualTutor.dmg` na stronie WWW, nagłówek `welcome` w innych językach) bez zmian.

## Raport kontroli R14-RC1 (2026-12-17)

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
| `index.html` | Produkt (R14-RC1): 98 stanów (97 aplikacji + `landing-default`), tryby `capture` i `user_preview`; zawiera kod strony WWW do publikacji (wygląd Porcelana, treść jak w RC11 poza Amelią Earhart) |
| `catalog.html` | Katalog komponentów (R13-RC1: 53 `component_id`, nowa sekcja §13 Język aplikacji); nowy wpis „Jakość głosu, głosy do pobrania i zgoda” w sekcji wyboru głosu |
| `prototype-manifest.json` | Manifest v3; 96 wpisów `states[]` (z `catalog`) |
| `responsive-spec.md` | Specyfikacja responsywności (nowy §5.21) |
| `assets/fixtures.json` | 95 wpisów; R13-RC1: 3 nowe `fx-ui-language-*` |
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
