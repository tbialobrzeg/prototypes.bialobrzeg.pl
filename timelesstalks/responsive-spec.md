# VirtualTutor V4 - responsive-spec R10 (R18-RC3)

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R18-RC3` · **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R17-RC1` (R18-RC3: bez wskaźnika pozostałego czasu, komunikat `limit-notice[subscription-limit-reached]` z datą odnowienia i przyciskiem, wiersz limitu w profilu, ekran subskrypcji bez noty o czasie - §5.19, §5.25, sekcja „R18-RC3”; R18-RC2: darmowy start bez wskaźników, ekran `subscription` tylko po progu, bez okresu próbnego, `landing-pricing` w dwóch krokach - sekcja „R18-RC2” i §5.25, §5.26; R18-RC1: nowy ekran `subscription`, wskaźnik darmowego startu, komunikat końca darmowego startu, baner przed pierwszą opłatą, sekcja subskrypcji w popoverze profilu §5.25; sekcja `landing-pricing` strony §5.26; R17-RC1: sekcja `landing-contact` przed stopką, link „Kontakt” w `landing-nav`, adres w `landing-footer` §5.20; R16-RC3: panel listy języków - nagłówek stały, przewija się tylko lista; R16-RC2: bez zmian układu - nazwy chińskie, adresy wersji językowych, polska pigułka ucznia w podglądzie aplikacji; R16-RC1: strona WWW w 31 językach - przełącznik języka w `landing-nav`, stany `landing-de`, `landing-ja`, `landing-th`, typografia wielojęzyczna §5.20; R15-RC1: treść sekcji `landing-privacy` strony WWW i link „Polityka prywatności” pod kartami §5.20; R14-RC1: okno „Prywatność i AI” `privacy-notice` §5.24, zdanie i odnośnik na `welcome` §5.24, stany `privacy-consent`, `privacy-info-over-chat`, `welcome-privacy-open`; R13-RC2: nazwa widoczna Timeless Talks - wordmark `top-header` §5.1, miara nagłówka `welcome` §6, znak w podglądzie aplikacji na stronie WWW §5.20; R13-RC1: nowy ekran `ui-language` §5.22, wybór języka aplikacji w wierszu pigułek §5.23, teksty tutorów z `app_pl.arb`; pozostała geometria bez zmian) (geometria targetów bez zmian; RC11: §5.21 jakość głosu; RC7: §5.2 meta, §5.7 licznik, §5.8 szerokości; RC8: §5.18 tryb i temat w kompozytorze; RC9: §5.19 dzienny czas rozmowy; RC10: §5.20 strona WWW `landing`) · **Status:** kandydat do odbioru.
- **Target (R10):** `target_id` = `targets[].target_id`. W `mode=capture` klasa układu (§2) wynika z `targets[].width` jawnego targetu, nie z okna przeglądarki; środowisko capture ustawia viewport na `targets[].width × height` targetu.
- **Zakres R9:** (1) `advertisement-screen` pełnoekranowy (§5.13); (2) komponenty dynamiczne z regułami ruchu i klatką capture (§5.16); (3) własne ikony SVG zamiast znaków Unicode/emoji (§5.17); (4) usunięte wejście ekranu (fade 0,4–0,5 s). Pozostała geometria, kolejność, widoczność i minima bez zmian względem R8-RC2. `capture_surface` bez zmian (§1.1).
- **Targety:** `targets[]` manifestu zawiera pięć targetów produktu (`target_id`, `width`, `height`).
- **Towarzyszy:** `catalog.html` (katalog komponentów, `data-component-id`) i `index.html`. `preview-profile` (otoczka, tylko w `mode=user_preview`) przełącza target ramki podglądu.

Wartości w px to px CSS przy DPR 1. Wartość bez zmiany w kolumnie mobile oznacza „jak wide”.

---

> **Stan faktyczny (od R7-RC2, bez zmian UI w R7-RC3/RC4; R7-RC4 dodaje 3 jawne stany tłumaczenia `chat-reply-plain-translation-*` ekranu `chat-reply`):** na wszystkich klasach `anchored-menu` i `confirmation-dialog` są popoverami pod wyzwalaczem (na telefonie szerokość kolumny, przyciski 44 px); dolnego arkusza i przyciemnienia nie ma. `text-composer`: jeden `mic-control[labeled]` we wszystkich stanach, stała wysokość (wide 91 px; telefon: czat i trening 210 px, profil 162 px). `processing` = nieaktywny przycisk „Rozpoznaję mowę”, bez ✕ i bez anulowania. Trening: nagłówek bez zielonego tła, plakietka `TRENING`, przypięta karta zadania, tło sceny `#f3f9f1`.

## 1. Profile

| `profile_id` | Viewport | Klasa układu | Rola |
| --- | ---: | --- | --- |
| `mac-wide` | 1440×900 | `wide` | `role: product`. Wymagany profil odbioru. |
| `iphone-16` | 393×852 | `mobile` | `role: product`. Wymagany. |
| `pixel-8` | 412×915 | `mobile` | `role: product`. Wymagany. |
| `galaxy-s20` | 360×800 | `compact` | `role: product`. Wymagany. |
| `iphone-16-pro-max` | 440×956 | `mobile` | `role: product`. Wymagany. |

### 1.1 Powierzchnia robocza produktu (`capture_surface`)

Przedmiotem porównania aplikacji z prototypem jest powierzchnia robocza produktu, a nie całe okno, pasek debug, selektor profilu ani chrome hosta. Każdy profil produktu ma jeden stały rozmiar logiczny tej powierzchni (px CSS, DPR 1). Aplikacja ustawia swój odpowiadający obszar (AX identifier `element.product-work-surface`) na identyczny rozmiar.

| `target_id` | Klasa | `width × height` (szer. × wys.) | Co obejmuje |
| --- | --- | ---: | --- |
| `mac-wide` | `wide` | **1440 × 900** | Cały obszar roboczy okna produktu. Tło `#fffcf9` od krawędzi do krawędzi, w nim wyśrodkowana kolumna `product-surface` 1180 px o wysokości 900 px. Pasek tytułu okna macOS i chrome hosta nie wchodzą. |
| `iphone-16` | `mobile` | **393 × 852** | Cały ekran aplikacji; `product-surface` = 393 × 852. Safe area jest wewnątrz powierzchni (w profilu przeglądarkowym 0). |
| `pixel-8` | `mobile` | **412 × 915** | Cały ekran aplikacji; `product-surface` = 412 × 915. |
| `galaxy-s20` | `compact` | **360 × 800** | Cały ekran aplikacji; `product-surface` = 360 × 800. |
| `iphone-16-pro-max` | `mobile` | **440 × 956** | Cały ekran aplikacji; `product-surface` = 440 × 956 (kolumna treści 440 px, poniżej progu 560 px). |

- **Anchor:** `element.product-work-surface`, selektor `[data-element-id="element.product-work-surface"]`. W każdym stanie produktu (R14-RC1: 98) (`index.html?mode=capture&state={state_id}&target={target_id}`) jest dokładnie jeden. Ma `position: fixed; top: 0; left: 0` i szerokość oraz wysokość ustawione z `targets[].width × height` targetu. Jest przezroczysty, bez ramki, z `pointer-events: none` i `aria-hidden="true"`. Po zakończeniu renderu ma `data-prototype-ready="true"`. Nie przyjmuje fokusu i nie ma treści ani akcji. Nie jest komponentem ani elementem UI produktu, więc nie ma go w katalogu komponentów. Jego rozmiar wynika z `targets[]` manifestu v3.
- Anchor nie zmienia układu ani wyglądu (jest poza przepływem, bez tła). `product-surface` pozostaje selektorem stanu (`data-screen-id`, `data-state-id`, `data-fixture-id`).
- W `mode=user_preview` anchor jest wewnątrz ramki produktu (`mode=capture`) o rozmiarze targetu. `preview-profile` i pasek wyboru stanu leżą poza nim.

## 2. Klasy układu (reguły według szerokości)

| Klasa | Szerokość viewportu | Kolumna treści | Poziomy margines treści |
| --- | --- | --- | --- |
| `wide` | ≥ 900 px | `product-surface` max 1180 px, wyśrodkowany | 48 px (nagłówki, historia, kompozytor) |
| `mobile` | 375–899 px | 100% do 560 px, powyżej wyśrodkowana kolumna 560 px | 20 px |
| `compact` | ≤ 374 px | 100% | 16 px |

**Uzasadnienie progów.** 900 px zostaje z briefu: poniżej tej szerokości nie mieszczą się w jednym wierszu nagłówek rozmowy z trzema pigułkami (profil ~230 px, `Wyczyść rozmowę`, `Zakończ rozmowę`) ani siatka 3 kart tutorów. 374/375 px oddziela 360 px od 393 px. Wcięcie 24 px kart pomocniczych (F4) i trzy linie kompozytora (E5) zostawiają na 360 px zbyt mało miejsca na układ `mobile`. Wyśrodkowanie do 560 px od 440 px zapobiega rozciąganiu dymków i przycisków na tabletach i szerokich oknach mobilnych.

Wszystkie klasy mają tę samą podróż użytkownika, te same stany, `state_id` i `element_id`. Klasa zmienia tylko `data-variant` layoutu komponentu.

## 3. Reguły globalne

1. **Bez skalowania.** Nie ma `transform: scale`, `zoom` ani przeliczania rozmiaru czcionek względem viewportu. Zmiany typografii wymienia wyłącznie §6.
2. **Bez obcinania.** Etykiety przycisków i pigułek nie mają `ellipsis`, `nowrap` z `overflow: hidden` ani stałej szerokości. Za brak miejsca odpowiada kontener: zawija, przenosi do kolejnego wiersza albo do `anchored-menu` (E1).
3. **Bez ukrywania treści wymaganej.** Treść może zmienić pozycję, ale nie znika. (Etykieta `Krok n z m` usunięta w R11-RC4 — nie występuje w żadnej klasie.)
4. **Cele dotykowe na mobile i compact** mają co najmniej 44×44 px. Jeśli element jest wizualnie mniejszy (`replay-button` 25 px, `pill-button` 32 px), obszar trafienia rozszerza się niewidoczną ramką. Sąsiednie obszary trafienia nie mogą się nakładać, więc odstęp między nimi wynosi co najmniej 8 px.
5. **Tło.** `product-surface` = `#fffcf9` od krawędzi do krawędzi we wszystkich klasach. Nie ma szarego tła, karty, ramki, cienia ani rogów (brief §6.1).
6. **Scroll.** Każdy ekran ma jeden pionowy obszar przewijania. Nagłówki i kompozytor są `sticky` (§5). Na mobile nigdzie nie ma poziomego scrolla.
7. **Safe area** (mobile/compact). Górny nagłówek dostaje `padding-top: env(safe-area-inset-top)`, a kompozytor `padding-bottom: env(safe-area-inset-bottom)`. W profilach przeglądarkowych wartość wynosi 0.

## 4. `app-shell`, `product-surface`, `preview-profile`

| Element | `wide` | `mobile` | `compact` |
| --- | --- | --- | --- |
| `app-shell` | Viewport 100%×100%. Tło = `#fffcf9`. | jw. | jw. |
| `product-surface` | Szerokość `min(100%, 1180px)`, wyśrodkowany, wysokość = viewport. | 100%. Treść w kolumnie `min(100%, 560px)`. | 100% |
| `preview-profile` | Pod ekranem, poza `product-surface`, `product_ui: false`. Zmienia wyłącznie szerokość i wysokość ramki ekranu. | jw. | jw. |

`preview-profile` nigdy nie wchodzi do capture ekranu produktu. Obszar porównania to `[data-element-id="element.product-work-surface"]` o rozmiarze z §1.1. Stan identyfikuje `[data-component-id="product-surface"]`.

## 5. Komponenty zmieniające układ

Kolumny: **kolumny/szerokości · kolejność/pozycja · widoczność/wariant · scroll/sticky · minima**.

### 5.1 `top-header`
| Oś | `wide` | `mobile` / `compact` |
| --- | --- | --- |
| Kolumny | Trzy strefy 110 px \| auto \| 110 px: `Wstecz`, wordmark, prawa strefa. | Trzy strefy auto \| 1fr \| auto, wysokość 56 px. |
| Kolejność | Wiersz pigułek konwersacji (wariant, głos) wyśrodkowany pod wordmarkiem. | Bez zmian. Wiersz pigułek zawija się (`flex-wrap`, gap 8). |
| Widoczność | Prawa strefa pusta we wszystkich ekranach (bez etykiety kroku (brak kropek postępu, brief §6.2). Wariant `advertisement` nie ma wiersza pigułek. | Bez zmian. |
| Scroll | `sticky` top. | `sticky` top. |
| Minima | — | `Wstecz` ma zawsze ikonę i tekst. Cel dotykowy 44 px. |
| Wordmark (R13-RC2) | `TIMELESS TALKS` 21 px, odstęp liter 0,12 em, jeden wiersz (`nowrap`), wysokość wiersza 29,4 px. | `mobile` 18 px, `compact` 15 px; reszta jak `wide` (wysokość wiersza nadal 29,4 px, więc wysokość `top-header` bez zmian). Powód: nazwa jest dłuższa niż `VIRTUALTUTOR` i przy 21 px nachodziła na `Wstecz` (galaxy-s20: −11 px); teraz odstęp od `Wstecz` ≥ 12 px na wszystkich telefonach. Nazwa nie jest tłumaczona, więc szerokość jest stała we wszystkich językach. |

### 5.2 `top-header` w układzie `conversation` (rozmowa i trening)
Jeden nagłówek zamiast dwóch pasków. Styl: `assets/components.css`, `.vt-header`, `.vt-portrait`, `.vt-pill`, `.vt-menu`.

| Oś | `wide` | `mobile` / `compact` |
| --- | --- | --- |
| Kolumny | Portret 120 × 148 (z ramką 126 × 154) w lewym rogu \| nazwa aplikacji \| menu do prawej; odstęp 22 px. Wysokość 189 px, linia tylko pod nagłówkiem. | Portret 84 px szerokości (compact 74), wysoki od góry paska do dołu opisu, min. 96 px; odstępy: góra 8, dół 10, menu 10 px \| nazwa, imię i opis; pod nimi menu od lewej w jednym wierszu (odstęp 8 px). |
| Kolejność | Odmiana → `Ustawienia` → `Wyczyść rozmowę` → `Zakończ rozmowę`. Imię i opis przy dole portretu. | `Ustawienia` → `Wyczyść` → `Zakończ` (krótkie napisy, pełna nazwa dostępna). |
| Widoczność | Bez `Wstecz`. Nagrywanie: odmiana i `Ustawienia`. „Moje błędy”: odmiana i `Wróć do rozmowy`. Trening: odmiana, `Ustawienia`, `Zakończ trening`, plakietka `TRENING` zamiast opisu. Profil: bez menu. | Bez przycisku odmiany: wybiera się ją w `Ustawieniach` (`settings-variant`, powrót `settings-variant-back`). Reszta jw. |
| Scroll | `sticky` top. | jw. |
| Minima | Imię 28 px, opis 16 px. Portret: kadr twarzy 1,28. | Imię 20 px, opis 13 px do 3 linii. Cel dotykowy 44 px. |

### 5.3 `pill-button`
Geometria we wszystkich klasach: wysokość 32 px, padding 6/14, promień 24, 12.5/600, szerokość wynika z treści. Na mobile i compact obszar trafienia ma 44 px wysokości. Nie ma wariantu mobilnego: zmienia się wyłącznie kontener (§5.2).

### 5.4 `anchored-menu` (odmiana, ustawienia)
| Oś | `wide` | `mobile` / `compact` |
| --- | --- | --- |
| Pozycja | Popover zakotwiczony 6 px pod wyzwalaczem, ustawienia 330 px, odmiana min 220 px. | Popover bezpośrednio pod wyzwalaczem, szerokość kolumny (6 px pod wierszem menu). Bez arkusza i bez przyciemnienia. |
| Scroll | Bez scrolla. | Bez scrolla wewnętrznego na profilach docelowych. |
| Minima | Wiersze opcji 40 px. | Wiersze opcji i przyciski 44 px. |

Zamykanie w obu układach: ponowny klik wyzwalacza, kliknięcie obok, wybór opcji, `Esc`. Fokus wraca do wyzwalacza. Elementy `variant-sheet-*` / `sheet-*` z R6 nie renderują się w żadnym stanie (ID zachowane).

### 5.5 `confirmation-dialog`
Popover pod wyzwalaczem we wszystkich klasach. Wide: 326 px przy `Zakończ rozmowę` / `Wyczyść rozmowę`, akcje wyrównane do prawej. Mobile/compact: szerokość kolumny, 8 px pod wierszem akcji, przyciski 44 px. Oba dialogi mają tytuł i opis. Zamykanie: `Anuluj`, ponowny klik wyzwalacza, `Esc`. Dialog pokazuje się natychmiast po kliknięciu, niezależnie od TTS. W treningu dialogu nie ma (C6).

### 5.6 `primary-cta`
Wide: szerokość z treści, padding 16/32. Warianty `primary`, `secondary` (stop testu obsługuje `mic-control[labeled]`, §5.14). Mobile/compact: szerokość 100% kolumny, min. wysokość 52 px, etykieta zawija się, wyśrodkowana. Usunięto `white-space: nowrap` z R5.17, bo np. `Sprawdź rozpoznawanie mowy — English UK` na 360 px wymaga zawinięcia.

### 5.7 `text-composer` (`chat`, `training`, `profile`)
| Oś | `wide` | `mobile` / `compact` |
| --- | --- | --- |
| Kolumny | Jeden wiersz: `mic-control[labeled]` (szerokość z treści: „Rozpocznij nagrywanie” / „Zakończ nagrywanie” / „Rozpoznaję mowę” / „Nagraj ponownie”) \| pole 1fr \| `Wyślij`. Wysokość całego kompozytora 91 px. | Czat i trening: pole (3 linie) nad wierszem akcji; wiersz akcji = siatka `minmax(0, max-content) 1fr auto` (mikrofon z treści \| odstęp \| `Wyślij`). Profil: pole 1 linia. |
| Kolejność | Mikrofon → pole → wyślij. | Pole → [mikrofon \| `Wyślij`] → podpowiedź. W `recording` pole i `Wyślij` znikają, a `Zakończ nagrywanie` stoi sam, na pełną szerokość, wyśrodkowany w pionie. W `processing` tak samo nieaktywny „Rozpoznaję mowę” i podpowiedź „Zamieniam Twoją wypowiedź na tekst…”. Bez miernika, bez „Słucham”, bez ✕. |
| Widoczność | Podpowiedź pod wierszem, 12.5 px. `Wyczyść` w polu, gdy jest tekst. | Podpowiedź pod wierszem B (wszystkie klasy mobile). |
| Scroll | Tekst dłuższy niż pole przewija się wewnątrz pola. | Pole przewija się wewnętrznie po 3 liniach (E5). |
| Sticky | Dół `product-surface`. | `sticky` bottom z safe area. |
| Minima | Wysokość stała we wszystkich trybach (91 px). | Wysokość stała we wszystkich trybach: czat i trening 210 px, profil 162 px (idle, recording, processing, transcribed, error). |

**`char-counter` (RC7, VT-MESSAGE-LENGTH-LIMIT-001):** we wszystkich klasach po prawej w wierszu podpowiedzi (`margin-left: auto`, 12,5 px, cyfry tabelaryczne), tylko w rozmowie głównej i tylko gdy w polu jest tekst. Przekroczenie 9 000 znaków: licznik 700 `#bd413f`, obramowanie pola `#bd413f`, `composer-length-error` w osobnym wierszu pod polem (wysokość kompozytora rośnie o ten wiersz), `Wyślij` wyłączony.

Wariant `profile`: **jeden wiersz** w stanach idle / recording / processing (mikrofon → pole/status → wyślij); w transcribed / error na mobile pole w pełnym wierszu, pod nim `Nagraj ponownie` + `Wyślij`, pole 52 px na mobile, pod spodem podpowiedź i `Anuluj` (tylko edycja).

### 5.8 Strumień rozmowy: `tutor-bubble`, `learner-bubble`, karty pomocnicze
| Oś | `wide` | `mobile` | `compact` |
| --- | --- | --- | --- |
| Szerokość tury tutora | RC7 (VT-CHAT-BUBBLE-WIDTH-001): 80% szerokości historii, dymek wypełnia blok. Pytania profilu: 70%, maks. 748 px | 100% szerokości historii, także pytania profilu | jw. |
| `learner-bubble` | Maks. 80% historii, do prawej (odpowiedzi profilu: 748 px) | Maks. 90%, do prawej | jw. |
| Karty pomocnicze | Start 24 px od lewej krawędzi dymka źródłowego, koniec na jego prawej krawędzi, odstęp 10 px. | Start 12 px od lewej krawędzi dymka, odstęp 8 px. | jw. |
| Kolejność pod jedną odpowiedzią | `translation-card` → `A small grammar correction` / `A more natural way to say it` → `Dialect difference` (F1) | jw. | jw. |
| `Please note` | Karta pod swoim dymkiem powitania. Może mieć własną `translation-card` (F1). | jw. | jw. |
| `tutor-utterance-actions` | Wiersz w dymku, do prawej. | jw. Na compact, jeśli się nie mieści, zawija się do 2 wierszy do prawej. | jw. |

Na 360 px: kolumna 328 px → tura 328 px → karta pomocnicza 316 px. Przy tej szerokości `A small correction` mieści obie akcje (`Odsłuchaj komunikat korekty` 196 px, `Potrenuj z tutorem` 148 px) tylko w dwóch wierszach. Wiersz akcji zawija się, wyrównany do prawej.

### 5.9 `tutor-card` (ekran `characters-select`)
| Oś | `wide` | `mobile` / `compact` |
| --- | --- | --- |
| Kolumny | Siatka 3 × `minmax(0,1fr)`, gap 20, maks. 1000 px. | 1 kolumna, gap 12. |
| Wariant | `tile`: pionowo, avatar 120 px. | `row`: avatar 72 px po lewej, nazwa/opis/tag po prawej, CTA na pełną szerokość pod spodem. |
| Kolejność | Fixture `characters-returning`: ostatnio używany pierwszy, z plakietką `OSTATNIO`. | jw. |
| Minima | Opis: `min-height` = 3 linie (4.5em), bez `line-clamp`. Wiersz siatki wyrównuje wysokość kart (`align-items: stretch`), CTA przyklejone do dołu (`margin-top: auto`). | CTA 48 px. Opis zawija się bez limitu linii, bez rezerwy (każda karta to osobny wiersz). |

### 5.10 `onboarding-stepper`
Wide: 6 segmentów (znacznik 18 px + etykieta 11.5/700) w wierszu z zawijaniem, gap 14. **Mobile i compact:** 6 znaczników 18 px połączonych linią 2 px, pod nimi jedna linia podpisu z etykietą bieżącego etapu (bez `Krok n z 6`). Odpowiedź E4 dotyczyła compact. Rozszerzam to na całe mobile, bo pełna lista etykiet (ok. 540 px) nie mieści się także w 393–440 px. **Do akceptacji.**

### 5.11 `system-check-panel`, `audio-level-meter`
Panel: jedna kolumna wyśrodkowana, tekst wyśrodkowany, maks. szerokość treści 54ch (wide) / 100% (mobile). Nagłówek 21 → 20 px (compact). Start/stop testu: `mic-control[labeled]` (§5.14). Miernik: 20 słupków stale; szerokość słupka 5 px (wide, mobile) / 4 px (compact); gap 4. Ten sam komponent obsługuje wariant `error` (B6).

### 5.12 `voice-selector`, `voice-option`
Viewport listy ma **368 px wysokości we wszystkich klasach** (E3). Szerokość: wide `min(100%, 560px)`, mobile/compact 100% kolumny. Odtwarzanie i błąd próbki zmieniają tylko wiersz (`voice-preview-state`), nigdy wysokość listy. Wiersz `voice-option` ma min. 56 px (wide) / 60 px (mobile). Na compact nazwa zawija się, a `voice-preview-state` zostaje po prawej. Pierwszym zwykłym elementem listy (bez `sticky`) jest `voice-download-callout` (`voice-add-voices`): domyślnie rozwinięty, gdy brak głosu wybranego wariantu, zwinięty, gdy pasujący głos istnieje; rozwinięcie przesuwa głosy w dół. Ilustracje kroków 2 i 3: `width: 100%; max-width: 560px; height: auto`. Podpowiedź przewijania pod listą także wtedy, gdy scroll wynika z rozwiniętego calloutu.

### 5.13 `advertisement-screen` (R9: pełny ekran)
Wszystkie klasy tak samo. Warstwa zajmuje cały obszar roboczy (`element.product-work-surface`, §1.1) i przykrywa wszystko: nie ma `top-header` (znak TIMELESS TALKS, `Wstecz`, pigułki) ani rozmowy.

| Oś | Wszystkie klasy |
| --- | --- |
| Kolumny | Wiersz 48 px: `REKLAMA` (11/700, tracking .1em, `#6d7178`) po lewej \| `Zamknij reklamę` po prawej. Pod nim slot `1fr`. |
| Pozycja | Margines poziomy wiersza = margines treści (wide 48, mobile 20, compact 16 px). Na telefonie wiersz pod `safe-area-inset-top`. Slot od krawędzi do krawędzi, bez proporcji i bez zaokrągleń. |
| Wariant | `fullscreen`. `Zamknij reklamę` = `primary-cta[text]`: sam tekst 14/600 `#286265`, bez tła; hover podkreślenie, fokus obrys 2 px. |
| Scroll | Brak. |
| Minima | Cel dotykowy „Zamknij reklamę” 44 px wysokości. |

Zachowanie: reklama pojawia się po zapisaniu odpowiedzi tutora kończącej co 10. pełną turę; licznik globalny, liczą się też tury treningu; zapis i zwiększenie licznika przed pokazaniem. Dostępne wyłącznie „Zamknij reklamę” i `Escape`; fokus startuje na przycisku i nie wychodzi poza niego. Zamknięcie natychmiast wraca do tej samej rozmowy albo treningu w tym samym miejscu, bez zmiany danych i licznika, bez nowej odpowiedzi; wypowiedź tutora odtwarza się dopiero po zamknięciu. Brak odliczania. Slot to neutralny placeholder `#f5f1ec` bez kreacji.

### 5.14 `mic-control`
Jedna pigułka z etykietą (`labeled`) we wszystkich kontekstach: kompozytor, test mikrofonu, test STT. Skutki różne (patrz `data-interaction-id` w DOM i `catalog.html`). Zwykły `button`, bez `aria-pressed`. Ikona w okręgu przy lewej krawędzi, napis wyśrodkowany w pozostałej części. Szerokość: z treści, gdy obok stoi inny przycisk; 100% kolumny tylko, gdy przycisk stoi w wierszu sam (np. `Zakończ nagrywanie`, testy onboardingu na mobile). Etykieta się zawija. Stany: `ready` (teal 🎙) · `recording` (czerwony ■ z pulsującym pierścieniem) · `processing` („Rozpoznaję mowę”, jasne neutralne tło, trzy falujące kreski w okręgu; **nieaktywny**: disabled, aria-busy; bez ✕ i bez akcji anulowania) · `disabled`. `Nagraj ponownie` ma wygląd `ready`. Testy zachowują ID `mic-check-start/stop` i `speech-check-start/stop` oraz miernik w onboardingu; w kompozytorze miernika nie ma.

### 5.15 `profile-level`
Wybór poziomu: wide 4 opcje w siatce 2×2 (maks. 560 px), mobile/compact 1 kolumna, opcje 56 px.

### 5.16 Komponenty dynamiczne (R9)
Ruch w prototypie = CSS; ten sam ruch jako Lottie w `virtualtutor-ui-assets-r9-RC1.zip → animations/` (60 fps, próbkowane z CSS). Tylko elementy wspierane przez pakiet `lottie` we Flutterze (macOS, web, Android, iOS): kształty, skala, obrót, przesunięcie, krycie, kolor, klatki kluczowe; bez wyrażeń, efektów, masek i tekstu. Wymiary jak w prototypie we wszystkich klasach.

| Komponent | Gdzie | Ruch | Klatka capture |
| --- | --- | --- | --- |
| `recording-indicator` | okrąg 52 px w `mic-control[recording]` (kompozytor, test mikrofonu, test STT) | `vt-ring` 1200 ms ease-out: pierścienie 0→12 px (krycie ,75→0) i 0→22 px (,35→0) w 0–60 % | 300 ms (Lottie 18/72) |
| `processing-indicator` | okrąg 52 px w `mic-control[processing]` | `vt-wave` 1000 ms ease-in-out: scaleY ,35→1→,35; opóźnienia 0/150/300 ms | 500 ms (30/60) |
| `typing-indicator` | kropki w `tutor-bubble[typing]` | `vt-dot` 1200 ms ease: krycie ,3→1, y 0→−2 px w 40 %; 0/150/300 ms | 500 ms (30/72) |
| `voice-preview-indicator` | słupki „Odtwarzam” w `voice-option` | `vt-dot` 900 ms ease; 0/200/400 ms | 450 ms (27/54) |
| `audio-level-meter` | tylko onboarding | bez animacji w pliku: wysokość = 6 + poziom × 34 px co 150 ms; ≥ 40 px = przesterowanie `#bd413f` | próbka `normal` (`quiet` w stanie „zbyt cicho”) |

W `mode=capture` prototyp zatrzymuje ruch w tych klatkach przed sygnałem gotowości; miernik pokazuje poziomy z danych fixture stanu. Szczegóły i sekwencje danych: `catalog.html` §9 (dane ruchu wbudowane w `index.html`).

### 5.17 Ikony (R9)
Znaki Unicode i emoji (←, ▾, ⌄, ⌃, ✓, ▶, ■, 🎙, ⚠, ＋, ◎, 文, 🌐, ↻, ✎, ◆, △, ~, !, 🇺🇸, 🇬🇧) zastąpione własnymi ikonami SVG `vt-*` (siatka 24, obrys 2 px, `currentColor`; flagi 24×16). Rozmiary jak dotychczasowe glify (10–26 px, diagnostyka 38 px), kolor z kontekstu. Zmiana wyglądu wyłącznie w obrębie glifu; układ i odstępy bez zmian. Pliki i reguły: `virtualtutor-ui-assets-r9-RC1.zip`, `ASSETS.md`.

### 5.18 `conversation-focus-bar` (wiersz w kompozytorze), `conversation-steer-button`, `anchored-menu[mode-menu]` (RC8, brief 008)
Wiersz jest pierwszym elementem `composer-dock`, nad polem wiadomości. Tylko rozmowa główna; brak w treningu, pytaniach o profil i edycji profilu. Zostaje widoczny (disabled), gdy pole jest ukryte (oczekiwanie na tutora, błąd odpowiedzi). Nie przewija się z historią.

| Oś | `wide` | `mobile` | `compact` |
| --- | --- | --- | --- |
| Kolumny | Siatka `auto minmax(0,1fr) auto`: pigułka \| temat \| „Zmień temat”; gap 14. Wysokość wiersza 36 px (temat 1–2 wiersze). | Siatka `auto 1fr`, 2 wiersze: pigułka · „Zmień temat” (do prawej) / temat na całą szerokość; gap 10/6. Wysokość ok. 36 + 6 + 34 px. | jw. |
| Pigułka (A1) | min. 36 px, padding 4/10/5/14, promień 14: „chcę” 10,5/600 `#6d7178` nad nazwą trybu 13/700 małą literą + chevron 12 px. Szara `#f5f1ec`/`#e3ddd5`; otwarta lista: `#e0f3f4`/`#c2dedf`, chevron obrócony. Nieznany: „tryb” / „jeszcze nieznany” 500 `#6d7178`. | jw. | jw. |
| Temat | 12/1.4 `#50565e`, EN, do 2 wierszy z wielokropkiem; > 260 znaków — tekst klikalny (rozwiń/zwiń). | do 2 wierszy z wielokropkiem; > 110 znaków — tekst klikalny. | jw. |
| Lista trybów | Popover 340 px nad pigułką (`bottom: 100%`, 6 px), lewa krawędź = lewa krawędź pigułki; wiersze 44 px; nakłada się na historię. | Popover na szerokość kolumny (margines 20 px) nad kompozytorem; wiersze 52 px. | margines 16 px; wiersze 52 px. |
| Disabled | krycie 0,55, bez otwierania listy — warunki jak „Wyślij” (`catalog.html#conversation-focus-bar`). | jw. | jw. |
| Minima | „Zmień temat” 32 px wysokości; obszar trafienia pigułki i linku 44 px na telefonie (§3.4). | jw. | jw. |

### 5.19 `limit-notice` (RC9, brief 009; R18-RC3, brief 021)
Rozmowa główna i trening (`chat-*`, `training-*`); brak w pytaniach o profil i edycji profilu. Bez stałych szerokości i wysokości - teksty zawijają się (aplikacja docelowo wielojęzyczna). **R18-RC3:** `time-left-indicator` (wskaźnik pozostałego czasu) jest usunięty na wszystkich targetach; wiersz pod polem zawiera podpowiedź po lewej i licznik znaków po prawej (gdy pole ma tekst). Rozmowa nie pokazuje licznika ani ostrzeżeń przed wyczerpaniem limitu.

| Oś | `wide` | `mobile` | `compact` |
| --- | --- | --- | --- |
| Komunikat - położenie | Pierwszy element `composer-dock` (nad wierszem trybu i polem), pełna szerokość; padding 12/16, promień 14, ikona w kole 34 px. Tekst 14/1.5. | jw. | jw. |
| `subscription-limit-reached` - siatka | `auto minmax(0,1fr) auto`, odstęp kolumn 12: ikona `vt-calendar` \| tekst (1 linia) \| „Zarządzaj subskrypcją” do prawej (wysokość 44, padding 6/16, szerokość z treści). Wysokość komunikatu 70 px. | `auto minmax(0,1fr)`, odstęp wierszy 10: tekst 2-3 linie, przycisk w 2. wierszu w kolumnie tekstu, do lewej. Wysokość: iphone-16, pixel-8 143 px; iphone-16-pro-max 122 px. | galaxy-s20 143 px. |
| `service-unavailable` - siatka | `auto minmax(0,1fr)` bez przycisku (bez zmian): 60 px. | 89-110 px. | 110 px. |
| Data odnowienia | `<time datetime>`, `white-space:nowrap` - „8 stycznia 2027” nie łamie się; dłuższy format w innym języku przenosi się w całości do kolejnej linii. | jw. | jw. |
| Kompozytor przy blokadzie | Układ bez zmian (§5.7); pole `#f8f5f1` / ramka `#e3ddd5`, szkic zostaje (tylko do odczytu, „Wyczyść” działa), mikrofon szary (`#f5f1ec`, tekst `#6d7178`), „Wyślij” krycie 0,5; podpowiedź ukryta; licznik znaków widoczny przy szkicu. | Kompozytor rośnie o wysokość komunikatu + 12 px; historia odpowiednio niższa i przewijana. | jw. |
| Długie tłumaczenia (+40 %) | Tekst zawija się do 2 linii, przycisk zostaje po prawej (wyśrodkowany w pionie). | Tekst do 4 linii, przycisk pod nim; bez przewijania w bok. | jw. |

### 5.20 Strona WWW — ekran `landing`, stan `landing-default` (RC10, brief 010)
Strona nie korzysta z klas układu §2 ani z atrybutów profilu. Jedynym wejściem jest **szerokość kontenera** `#vt-landing` (`container: vtl / inline-size`, reguły `@container vtl (max-width: …)`): w zakładce — szerokość powierzchni targetu, po publikacji — szerokość okna. Progi: **> 1000 px** szeroki, **601–1000 px** pośredni, **≤ 600 px** telefon. Tylko ilustracje kart funkcji mają dodatkowy przedział **1001–1240 px** (`min-width` i `max-width`) z mniejszymi elementami (TT-14). Strona przewija się w pionie wewnątrz `product-surface`; `element.product-work-surface` ma rozmiar targetu. Kolumna: `min(1180px, 100% − 48px)`, telefon `100% − 32px`. Bez poziomego przewijania na żadnym profilu.

| Sekcja / komponent | `mac-wide` 1440 (> 1000) | 601–1000 | `iphone-16` 393 · `pixel-8` 412 · `galaxy-s20` 360 · `iphone-16-pro-max` 440 (≤ 600) |
| --- | --- | --- | --- |
| `landing-nav` | sticky 64 px; marka, Tutorzy, Co potrafi, Jak zacząć, Kontakt (R17-RC1), „Pobierz” | marka + „Pobierz” | 60 px; marka + „Pobierz” |
| `landing-hero` | wyśrodkowany; wachlarz 7 + 5 portretów 118 px; h1 `clamp(38px, 4.6cqi, 64px)` (64 px); przyciski obok siebie 56 px | portrety 88 px | portrety 52 px; h1 33/1.12; przyciski jeden pod drugim na pełną szerokość |
| `landing-app-preview` + `landing-showcase-captions` | okno Maca max 1040 px na przejściu tła w `#1f5053`; pełny ekran rozmowy (powitanie, uczeń, tutor, tłumaczenie, korekta, wiersz trybu, mikrofon, pole, „Wyślij”); objaśnienia 1–4 w 4 kolumnach | padding okna 24 px; akcje rozmowy pod nazwą tutora; objaśnienia w 2 kolumnach | układ mobilny aplikacji w ramce telefonu (max 420 px): bez paska okna, powitania i tłumaczenia; pole nad mikrofonem i „Wyślij”; objaśnienia w 1 kolumnie |
| `landing-tutor-card` | 4 kolumny, portret 112 px, opis i styl | 3 kolumny | 2 kolumny; portret 76 px; imię + styl (bez opisu) |
| `landing-feature-card` | 3 kolumny; grafika 176 px | 1 kolumna | grafika 150 px; fala skrócona do 12 słupków |
| `landing-install-step` | obok nagłówka (0.8fr / 1.2fr) | pod nagłówkiem | numer 36 px; ścieżka zawija się |
| `landing-platform-tile` | 3 kolumny, wyrównanie do góry | macOS na całą szerokość, „Wkrótce” 2 × | 1 kolumna; parametry jeden pod drugim |
| `landing-privacy` | 3 kolumny; pod kartami link `landing-privacy-policy-link` wyrównany do lewej, odstęp 24 px, wysokość 44 px | 1 kolumna; link jw. | 1 kolumna; link jw. |
| `landing-contact` (R17-RC1) | karta: 2 kolumny `1fr / auto` (tekst, kafel adresu), padding 48/56, promień 28; kafel: ikona 52, adres 24 px, „Kopiuj adres” w jednym wierszu | 1 kolumna, kafel pod tekstem (szerokość treści), padding 40 | padding 28/20, promień 24; kafel na całą szerokość: ikona 44, adres 20 px, przycisk pod adresem |
| `landing-footer` | 1 wiersz siatki: marka, zdanie (`1fr`), adres, © | zawija się | jeden pod drugim, do lewej |
| `landing-language-switcher` (R16-RC1) | pigułka 40 px: globus, autonim, strzałka; panel 600 px pod przyciskiem, wyrównany do jego prawej krawędzi, 3 kolumny × 11, bez przewijania | panel 440 px, 2 kolumny × 16 | pigułka z kodem języka; panel od 16 do 16 px, `top` 68 px, `max-height` 100dvh - 84 px, 2 kolumny, przewijanie w pionie wewnątrz, przyciemnienie tła |
| Sekcje | padding 96 px, `scroll-margin-top` 64 px | jw. | 64 px, 60 px |

Wysokość strony (sprawdzona, z przykładami chromu; R15-RC1 = R14-RC1 + zmiana sekcji prywatności zmierzona w `mode=capture`): 1440 → 6484 px (+92); 393 → 8520 px (+92); 412 → 8393 px (+116); 360 → 8920 px (+140); 440 → 8197 px (+68). Tryb ciemny: brak. Ruch: tylko przejścia hover przycisków (wyłączone przy `prefers-reduced-motion`).

### 5.21 `voice-quality-badge`, `voice-download-option`, `voice-basic-consent` (RC11, brief 011)

- **Lista (`voice-selector`, `voice-list-scroll`):** geometria bez zmian (szerokość `min(100%, 560px)` / 100%, wysokość viewportu jak w §5.12). Nowe elementy nie zmieniają wysokości listy.
- **Wiersz `voice-option`:** imię i `voice-quality-badge` w grupie `flex-wrap` (gap 3/8 px), bez opisu jakości. Wide: jedna linia. Wąskie ekrany: plakietka może zawinąć się pod imię, maks. 2 linie; `voice-preview-state` zostaje po prawej. Plakietka 11/700, padding 1×8, pigułka z obramowaniem 1 px. Bez ikony. Premium i Rozszerzony: wypełnione (`#dcefe2`, `#e0f3f4`); Podstawowy: bez tła, obramowanie `#b8b1a9`, tekst `#50565e`. Znaczenie plakietek: `voice-source-note` nad listą.
- **Kolejność w grupie:** Premium, Rozszerzony, Podstawowy; w obrębie jakości kolejność z systemu. Ten sam głos w dwóch jakościach to dwa wiersze z tym samym imieniem.
- **Grupa „Do pobrania w ustawieniach macOS”:** ostatnia w liście, w tym samym obszarze przewijania. Nagłówek jak inne grupy, pod nim `voice-download-group-note` (12 px, `flex-wrap`, „Pokaż jak” min. 44 px). Wiersze `voice-download-option`: padding 10×18, obramowanie 1,5 px przerywane `#cfc7bd`, ikona `vt-cloud-download`, imię 14,5/700 `#434850`, plakietka, „Niezainstalowany” po prawej. Bez radia i bez Odsłuchaj. Gdy brak niezainstalowanych znanych lepszych głosów, grupy nie ma.
- **`voice-basic-consent`:** pod listą i podpowiedzią przewijania, nad `voice-listen-note`; szerokość jak lista (`max-width: 560px`). Padding 12/16/4, promień `--radius-container-sm`, tło `#fbf6ef`, obramowanie `#e3d6c4`. Wiersz akcji `flex-wrap` (gap 0/20): pole `role="checkbox"` i link, oba min. 44 px. Widoczny tylko przy zaznaczonym głosie Podstawowym.
- **`voice-confirm` zablokowany:** `aria-disabled="true"`, krycie 0,45, kursor domyślny; geometria bez zmian.
- **Kontrast:** plakietki Premium `#2f6b45`/`#dcefe2` 5,3:1, Rozszerzony `#1f5053`/`#e0f3f4` 7,9:1, Podstawowy `#50565e` na tle wiersza `#fefbf8` 7,2:1; tekst zgody `#1b1f27`/`#fbf6ef` 15,4:1, link `#286265`/`#fbf6ef` 6,5:1; ramka pola wyboru `#8a8f96` 3,2:1 (element interfejsu).

### 5.22 `ui-language-picker` - ekran `ui-language`, stany `ui-language-select`, `ui-language-select-de` (R13-RC1, brief 015)
Pierwszy ekran pierwszego uruchomienia, przed `welcome`. `top-header` tylko ze znakiem TIMELESS TALKS (bez `Wstecz`, bez wiersza pigułek).

| Oś | `wide` | `mobile` | `compact` |
| --- | --- | --- | --- |
| Kolumny | Kolumna 1180 px, margines 48 px. Dwie kolumny ekranu: opis 340 px \| odstęp 56 px \| wybór (reszta, ok. 688 px). Siatka wyboru 3 × `minmax(0,1fr)`, gap 8. | Jedna kolumna `min(100%, 560px)`, margines 20 px. Siatka 2 × `minmax(0,1fr)`, gap 8. | jw., margines 16 px. |
| Kolejność | Opis: medalion 60 px → kicker → tytuł (Instrument Serif 38 px) → akapit → karta „Język nauki” → `Dalej`. Wybór: „Z ustawień systemu” (1 pozycja) → „Wszystkie języki” (30 pozycji). Obie kolumny wyśrodkowane w pionie. | Opis wyśrodkowany (medalion 52 px, tytuł 30 px) → karta „Język nauki” → obie sekcje wyboru → `Dalej` w stopce. | jw., tytuł 28 px. |
| Widoczność | Wszystkie elementy widoczne bez przewijania (900 px). | jw. | jw. |
| Scroll | Brak. | Jeden pionowy obszar przewijania (opis + siatka). Stopka z `Dalej` przyklejona do dołu: tło `rgba(244,239,230,.92)` z rozmyciem 10 px, linia `#e1d8c8`, padding 12/20/16 + safe area. Brak przewijania w bok. | jw., padding boczny 16. |
| Minima | Pozycja 44 px, `Dalej` 52 px (min. 220 px szer.). Nazwa języka zawija się tylko na granicy słowa (bez obcinania). | Pozycja 48 px, `Dalej` 100% szer., 52 px. | jw. |

- **Pozycja:** tło `#fdfbf7`, ramka 1,5 px `#e1d8c8`, promień 12, nazwa 14/600, krążek 20 px (ramka `#a39b8b`). Zaznaczona: tło `#f1ebe0`, ramka i krążek `#1d1a16`, ptaszek `#fdfbf7`. Każda nazwa ma swój `lang` (kroje z §6 / R12 dla pism niełacińskich).
- **Język tekstów ekranu** = wybrany język (`lang` na `ui-language-screen`). Prototyp ma teksty pl i de; inny wybór zaznacza pozycję, a teksty zostają w ostatnim przygotowanym języku. Aplikacja używa ARB wybranego języka.
- **Wstępny wybór** = język z ustawień systemu (fixture: `deviceLanguage: "pl"`). Pozycja systemowa jest tylko w sekcji „Z ustawień systemu”, nie powtarza się w siatce.

### 5.23 `ui-language-menu` - wybór języka w pasku rozmowy, stan `ui-language-menu-open` (R13-RC1, brief 015)
Wyzwalacz `ui-language-pill` jest w wierszu pigułek `top-header` zawsze wtedy, gdy jest `variant-pill` (zakończona rozmowa, wybór tutora po onboardingu). W rozmowie i treningu nie ma `ui-language-pill`: tę samą listę otwiera wiersz „Język aplikacji” w `Ustawieniach`, a jej nagłówek ma powrót `settings-language-back`. Na telefonie w rozmowie maks. wysokość listy = wysokość targetu − 220 px.

| Oś | `wide` | `mobile` / `compact` |
| --- | --- | --- |
| Wiersz pigułek | Jeden wiersz wyśrodkowany, gap 10. | Jeden wiersz na wszystkich 4 profilach telefonu przy nazwie „Polski” (galaxy-s20: 135 + 76 + 100 px + 2 × 10 = 331 px przy szerokości 360 px; wiersz nie ma marginesów bocznych). Dłuższa nazwa (np. „Português (Portugal)”) przenosi wyzwalacz do drugiego wiersza (`flex-wrap`, gap 10), wyśrodkowanego. Bez obcinania i bez przewijania w bok. |
| Wyzwalacz | Wysokość 32 px, padding 5/12/5/10, glob 15 px, nazwa 12,5/600, chevron 12 px; tło `#fdfbf7`, ramka `#cfc3ad`. Odróżnienie od odmiany: jasna karta + glob (język aplikacji) wobec beżowej pigułki z flagą (język nauki). | jw.; obszar trafienia 44 px (ujemny margines pionowy 6 px, układ wiersza bez zmian). |
| Lista | Popover 6 px pod wyzwalaczem, wyśrodkowany względem niego, szerokość 600 px; nagłówek (glob 28 px, „Język aplikacji”, objaśnienie) + linia + siatka 3 kolumn; wiersze 40 px. Wysokość z treści (ok. 560 px), maks. wysokość targetu − 150 px; na mac-wide bez przewijania. | Popover 6 px pod wierszem pigułek, na szerokość kolumny (lewo/prawo 20 px, compact 16 px); siatka 2 kolumn, wiersze 44 px. Maks. wysokość = wysokość targetu − 132 px (galaxy-s20: 668 px), przewijanie pionowe wewnątrz listy (`overscroll-behavior: contain`). Bez arkusza i przyciemnienia (jak §5.4). |
| Zamykanie | Wybór pozycji, ponowny klik wyzwalacza, `Esc`; fokus wraca do wyzwalacza. Otwarcie listy zamyka `variant-popover` i odwrotnie. | jw. |

### 5.24 `privacy-notice` - okno „Prywatność i AI”, stany `privacy-consent`, `privacy-info-over-chat`, `welcome-privacy-open`; odnośnik na `welcome` (R14-RC1, brief 017)
Okno leży nad bieżącym widokiem (warstwa `position: fixed` na całej powierzchni roboczej, nad `top-header` i kompozytorem). Pod nim: `welcome` (`privacy-consent`, `welcome-privacy-open`) albo `chat-idle` (`privacy-info-over-chat`), bez zmian układu. Tło: `rgba(36,30,22,.34)` z rozmyciem 7 px.

| Oś | `wide` | `mobile` | `compact` |
| --- | --- | --- | --- |
| Forma | Okno (dialog) 680 px, wyśrodkowane w pionie i poziomie, margines warstwy 40 px, promień 22. | Arkusz od dołu: pełna szerokość, od 12 px pod górną krawędzią do dołu ekranu (maks.), promień 22/22/0/0. Wysokość z treści, gdy się mieści. | jw. |
| Kolejność | Medalion 52 px → tytuł (Instrument Serif 34 px) wyrównane do lewej → 6 punktów (ikona 34 px + tekst 15/1,55) → stopka. | Medalion 46 px → tytuł 29 px wyśrodkowane → punkty → stopka. | Tytuł 27 px, tekst punktów 14,5 px. |
| Stopka | Jeden wiersz: consent = zdanie zgody (13,5/1,5, `#57524a`, elastyczne) \| przycisk zgody (52 px, szerokość z treści); info = `Zamknij` (44 px) do prawej. Padding 18/44/22. | Kolumna: zdanie zgody nad przyciskiem; przycisk zgody i `Zamknij` na całą szerokość, 52 px. Padding 14/20/18 + safe area. | jw., padding boczny 16. |
| Scroll | Brak przy treści polskiej (karta 729 px consent / 721 px info na 900 px). Przy dłuższej treści przewija się tylko obszar nagłówka i punktów (`privacy-notice-body`), maks. wysokość okna = target − 80 px. | Przewija się tylko `privacy-notice-body` (nagłówek + punkty), `overscroll-behavior: contain`; stopka z przyciskiem zawsze widoczna, z cieniem nad treścią. Pomiar pl: iphone-16 i galaxy-s20 przewijanie w obu wariantach, pixel-8 tylko consent, iphone-16-pro-max bez przewijania. | galaxy-s20: przewijanie (treść 833 px, obszar 653 px consent / 705 px info). |
| Minima | Przycisk zgody 52 px, `Zamknij` 44 px. Brak przewijania w bok. | Przyciski 52 px. Brak przewijania w bok. | jw. |

- **Punkty:** fakt = ikona w kafelku 34 × 34 px (tło `#f1ebe0`, obrys `#e1d8c8`, promień 10), tekst `#38332a`; rada (`sensitive`) = cały wiersz w ramce: tło `#fbf1e9`, obrys `#efd6c4`, promień 14, tekst `#5c2310` 600, ikona ostrzeżenia `#9a3413`. Odstęp między punktami 6 px.
- **Długie tłumaczenia (+30-40 %):** tekst punktów zawija się bez obcinania; sprawdzone z każdym tekstem okna wydłużonym o 40 %: mac-wide - karta osiąga target − 80 px i wnętrze przewija się o ok. 35 px; telefony - przewija się wnętrze; na wszystkich 5 targetach przycisk w całości widoczny, brak przewijania w bok. Zdanie zgody zawija się w kolumnie stopki; na mac-wide przycisk zgody zachowuje szerokość z treści, a zdanie ma resztę wiersza.
- **`welcome-privacy-note` (na `welcome`):** akapit pod `welcome-start`, odstęp 28 px na mac-wide (gap ekranu + 2 px), 18 px na telefonach; 13/1,55, `#6a645a`, wyśrodkowany, `text-wrap: balance`; ikona tarczy 14 px przed zdaniem; odnośnik `welcome-privacy-link` w tym samym wierszu po zdaniu. mac-wide: miara 78 ch (jeden wiersz). Telefony: miara 42 ch (2-3 wiersze), obszar trafienia odnośnika 44 px przez padding 12 px z ujemnym marginesem (wiersz nie rośnie). Pozostałe elementy `welcome` przesuwają się w górę, bo hero jest wyśrodkowane w pionie: mac-wide −25 px (1 wiersz), iphone-16 / pixel-8 / iphone-16-pro-max −30/−31/−30 px (2 wiersze), galaxy-s20 −40 px (3 wiersze); pod akapitem zostaje 112-230 px wolnego miejsca.

### 5.25 Subskrypcja: ekran `subscription` i `subscription-status` (R18-RC1, brief 019; R18-RC2, brief 020)

Ekran `subscription` zajmuje całą powierzchnię produktu (jak `characters-select`), host `vts-host` przewija się w pionie wewnątrz powierzchni (`overflow-y:auto`, `overflow-x:hidden`); układ według szerokości hosta (`@container vts`), nie okna.

| Komponent | ≥ 900 px (mac-wide) | 600-899 px | &lt; 600 px (telefony) |
| --- | --- | --- | --- |
| pasek | siatka `1fr auto 1fr`: „Historia rozmów” po lewej (ukryte w `success`), znak 21 px na środku; padding 22/40 | jak ≥ 900, padding 16/24 | `auto 1fr`: przycisk po lewej, znak 17 px po prawej; padding 12/16 |
| `subscription-main` | 2 kolumny `1,05fr / 0,95fr`, odstęp 64, maks. 1120 px, wyśrodkowane w pionie (`align-content:center`), padding 16/56/56 | 1 kolumna, odstęp 24, padding 12/20/28 | 1 kolumna, odstęp 20, padding 8/16/24 |
| `subscription-hero` | portrety 56 px (nachodzą o 12), tytuł 46 px / 1,12 `text-wrap:balance`, zdanie 17 px, 3 korzyści; bez noty o czasie rozmowy (R18-RC3) | portrety 46, tytuł 34 px | portrety 40, tytuł 29 px, zdanie 15,5 px |
| karta oferty | padding 28, promień 28, odstęp 16 | padding 20, promień 24, odstęp 14 | padding 16, promień 22 |
| `plan-option` | siatka `22px 1fr auto`, min. 76 px, promień 18; cena 22 px nie łamie się, nazwa i odznaka zawijają się | jw. | padding 12/14, cena 20 px |
| `subscription-purchase` | 100 % szerokości karty, min. 56 px | jw. | jw. |
| warunki, linki | 13 px wyśrodkowane, `text-wrap:pretty`; linki w jednym wierszu zawijanym, cele 44 px | jw. | jw.; linki zawijają się w 2 wiersze |
| `store-status-notice` | siatka `36px 1fr`, padding 14/16, promień 16 | jw. | jw. |
| `subscription-success` | wyśrodkowane, maks. 520 px, w obu kolumnach | jw. | jw. |

- **Przewijanie:** mac-wide 1440×900: wszystkie stany sklepu mieszczą się bez przewijania. Telefony: treść jest wyższa niż ekran (wartość nad ofertą); ekran przewija się w pionie, przycisk zakupu i warunki są zawsze razem w karcie (warunki nigdy nie są odcięte od przycisku). Bez przewijania w bok na 5 targetach (macierz capture).
- **Rozmowa (R18-RC2, R18-RC3):** w czasie darmowego startu i u subskrybenta rozmowa ma układ zwykłej rozmowy bez żadnego licznika (`time-left-indicator` usunięty w R18-RC3); wiersz pod polem zawiera podpowiedź i licznik znaków. Po wyczerpaniu limitu subskrybenta: `limit-notice[subscription-limit-reached]` (§5.19). Komponenty `free-start-indicator`, `free-start-ended-notice` i `trial-reminder-banner` z R18-RC1 są usunięte.
- **Profil:** `subscription-status` (tylko subskrybent) jako ostatni wiersz `conversation-settings-menu`; szerokość popovera bez zmian. Wariant `subscribed-limit-reached` (R18-RC3): dodatkowy wiersz „Limit rozmów odnowi się {data}” pod datą odnowienia planu - ikona `vt-calendar` 14 px `#6b4b16`, tekst 12,5/1.45 600, do prawej; data bez łamania (na mac-wide 240 px: „Limit rozmów odnowi się” / „8 stycznia 2027”). Bez subskrypcji sekcji nie ma, popover jak w R17-RC1.
- **Ruch:** przejścia 150-200 ms, szkielet cen 1,6 s, potwierdzenie 450 ms, wskaźnik zajętości 0,9 s; `prefers-reduced-motion` i `mode=capture` bez ruchu.

### 5.26 `landing-pricing` - sekcja „Cena” strony WWW (R18-RC1, brief 019; R18-RC2, brief 020)

| Element | > 1000 px | 601-1000 px | ≤ 600 px |
| --- | --- | --- | --- |
| `landing-pricing` (`#pricing`) | nagłówek sekcji jak „Jak zacząć” (nadtytuł, h2, zdanie); padding sekcji 96 px | jw.; 64 px | jw. |
| `landing-pricing-path` | 2 karty w wierszu (`repeat(2, 1fr)`, odstęp 28, maks. 880 px, do lewej jak nagłówek), szewron między kartami (dekoracja) | 1 kolumna, odstęp 16, szewron w dół | 1 kolumna; padding karty 20 |
| krok `landing-pricing-step-plan` | ciepłe tło akcentu (jak kafel kontaktu) | jw. | jw. |
| `landing-pricing-note` | ikona + zdanie, maks. 720 px, pod kartami | jw. | jw. |

Tylko `@container vtl`, bez `@media` z szerokością. `scroll-margin-top` jak sekcja kontaktu (96 / 84 px).

## 6. Typografia zmieniana responsywnie

| Styl | `wide` | `mobile` | `compact` |
| --- | ---: | ---: | ---: |
| Hero (`welcome-headline`) | 42 | 30 | 28 |
| Miara hero (R13-RC2) | maks. 20 ch (było 15 ch), `text-wrap: balance` | jw., ograniczona szerokością kolumny | jw. |
| Tytuł ekranu | 28 | 24 | 22 |
| Tytuł panelu | 21 | 20 | 20 |
| Tekst dymka | 15/1.55 | 15/1.55 | 15/1.55 |
| Pozostałe | bez zmian | bez zmian | bez zmian |

## 7. Macierz ekranów → komponenty zmieniające układ

| Rodzina (brief §5) | Zmienia układ przez |
| --- | --- |
| `welcome` | typografia §6, `primary-cta` §5.6, `welcome-privacy-note` §5.24 |
| `privacy-consent`, `privacy-info` (`privacy-info-over-chat`, `welcome-privacy-open`) | `privacy-notice` §5.24 |
| `characters-select` | `tutor-card` §5.9 |
| `wizard-*` (wariant, mic, STT, błędy, podsumowanie) | `top-header` §5.1, `onboarding-stepper` §5.10, `system-check-panel` §5.11, `primary-cta` §5.6 |
| `wizard-voice-select`, `wizard-voice-change`, `wizard-voice-unavailable` | `voice-selector` §5.12, §5.21 (`voice-quality-badge`, `voice-download-option`, `voice-basic-consent`), `primary-cta` |
| `variant-gate` | `system-check-panel`, `primary-cta` |
| `profile-ask-*`, `profile-edit-*` | strumień §5.8, `text-composer[profile]` §5.7 |
| `profile-level`, `profile-edit-level` | §5.15 |
| `chat-*`, `training-*` | `top-header`, `secondary-conversation-header` / `training-header` §5.2, `conversation-focus-bar` w kompozytorze §5.18 (tylko `chat-*`, nie `training-*`), `limit-notice` §5.19, strumień §5.8, `text-composer` §5.7 |
| `chat-mode-menu` (`chat-mode-menu-open`) | `anchored-menu[mode-menu]` §5.18 |
| `chat-profile-popover`, `variant-popover-open` | `anchored-menu` §5.4 |
| `chat-new-conversation-confirm` | `confirmation-dialog` §5.5 |
| `chat-ad-active` | `advertisement-screen[fullscreen]` §5.13 |
| `landing` (`landing-default`) | wyłącznie szerokość kontenera `#vt-landing` §5.20 (bez klas §2) |

## 8. Capture przy odbiorze

Kadr każdego zrzutu = prostokąt `element.product-work-surface` o rozmiarze `width × height` targetu (§1.1). Klatka ruchu ustalona przez `mode=capture` (§5.16).

- `mac-wide`: każdy stan.
- `landing-default`: wszystkie pięć targetów (strona przewijana — kadr capture to pierwszy ekran; całość strony oceniana w zakładce „Strona WWW”).
- `iphone-16`, `pixel-8`, `galaxy-s20`, `iphone-16-pro-max`: stan bazowy każdej rodziny oraz każdy stan z różnicą układu z §5 (np. `chat-profile-popover` → popover pod pigułką, `chat-transcribed` → pole nad wierszem akcji, `training-active` → karta zadania i `Zakończ trening` widoczne).

## 9. Punkty kandydata (wymagają odbioru)

1. `onboarding-stepper[marks]` na całym mobile (< 900 px) (§5.10).
2. Akcje rozmowy na mobile widoczne bezpośrednio (`Wyczyść rozmowę`, `Zakończ rozmowę`), profil w osobnym wierszu (§5.2). Bez `Więcej`.
3. `text-composer` na mobile: stała wysokość (czat i trening 210 px, profil 162 px); pole nad wierszem mikrofon + `Wyślij`; w `recording`/`processing` sam przycisk mikrofonu na pełną szerokość (§5.7).
4. Tura tutora 96% na mobile i compact (§5.8).
5. `tutor-card[row]` na mobile (§5.9).
6. Reklama na pełnym obszarze roboczym, slot bez proporcji, „Zamknij reklamę” jako tekst w prawym górnym rogu (§5.13, R9).
7. `mic-control[labeled]` jako jedyny wariant: kompozytor i testy onboardingu, ze skutkami zależnymi od kontekstu; `processing` nieaktywny bez anulowania (§5.14).
8. `voice-selector`: pierwszy element listy `voice-download-callout` (`voice-add-voices`) z instrukcją i ilustracjami, bez `sticky` (§5.12).
9. `welcome-tutors`: 12 portretów w układzie 7 + 5 (124 px wide, 56/50 px mobile).
10. Menu i potwierdzenia na telefonie jako popovery pod wyzwalaczem, bez arkusza i przyciemnienia (§5.4, §5.5).
11. Limit rozmów (RC9, R18-RC3): bez wskaźnika pozostałego czasu; komunikat o wyczerpaniu limitu subskrybenta z datą odnowienia i „Zarządzaj subskrypcją” jako pierwszy element `composer-dock`; na telefonie komunikat zabiera wysokość historii (§5.19).
12. Strona WWW (RC10): kolejność sekcji i podgląd aplikacji wg D3 (zaakceptowane 26.10.2026); układ telefonu ≤ 600 px, pośredni ≤ 1000 px (§5.20).


## R12-RC1 - wygląd Porcelana (brief 012)

Układ ekranów, rozmiary `element.product-work-surface` i progi bez zmian. Zmienia się warstwa wizualna oraz dwa detale komponentów, jednakowo dla wszystkich targetów:

- **Kafel tutora:** portret w łukowej ramie 120 × 148 px (wide) / 72 × 88 px (telefony). Opis: min. 3 wiersze (4,5 em) na każdym targecie.
- **Dock:** karta z marginesem {pad} po bokach i 16 px od dołu, zaokrąglenie 24 px, padding poziomy 18 px.
- **Przyciski główne (złoto metaliczne):** tło = dwie warstwy: (1) połysk pionowy rgba(255,255,255,.5) 0% → .06 46%, przyciemnienie rgba(110,70,15,.2) od 54% do 100%; (2) gradient poziomy #B4873B 0% → #DCB96D 20% → #F8E8B6 50% → #DCB96D 80% → #B4873B 100%. Obrys 1 px #A8813C, wewnętrzna jasna krawędź u góry, cień 0 12 24 -12 brąz 85%. Tekst #1D1A16. Krążki dźwięku: gradient radialny #FDF3CF → #ECD08C → #C99C50 → #A87C34. Krążek mikrofonu: radialny #5A5045 → #1D1A16 → #0B0A08, ikona #F3E2B3. Hover: jasność +6%.
- **Kolor i kontrast:** #1D1A16 na #F4EFE6 ok. 16:1, #57524A ok. 7:1, #6A645A ok. 5,4:1, #FDFBF7 na atramencie ok. 17:1, #9A3413 na #F4EFE6 ok. 6,5:1, #24543F ok. 8:1 (AA).
- **Materiał (wdrożenie Flutter):** ziarno jako kafelkowa tekstura 180 px (krycie 9%), światło okna jako gradient radialny; wytłoczenie kart: `BoxShadow` (0,1) #D6CAB5 + (0,18,30,-24) brąz 50% + górna krawędź 1 px biała.
- **Typografia:** Instrument Serif 400 (nagłówki, imiona), Instrument Sans 400-700 (interfejs); cyrylica: `fontFamilyFallback: ['Onest']`. Interlinia: jedna reguła dla 31 języków - każdy tekst tłumaczony (nagłówki, przyciski, pigułki, etykiety, podpowiedzi) ma interlinię ≥ 1,4; wartość wspólna 1,4 (bazowa dla całego dokumentu i kontrolek), bez wyjątków dla języków. Sprawdzona w th, hi i vi przy tekście łamanym na dwa wiersze (karta korekty, przycisk mikrofonu): bez nachodzenia znaków. Poza regułą: tekst `lang="en"`, liczby i ikony. Bez kursywy.
- **Pisma bez Instrument (31 języków):** osadzone kroje obejmują łacinę (bez wietnamskich liter z tonami) i cyrylicę (Onest). Dla poniższych języków cały tekst UI (poza treścią `lang="en"`) używa kroju systemowego macOS - bez mieszania krojów w jednym słowie. Wagi: Instrument Sans 400/500/600/700 → ta sama waga kroju systemowego; Instrument Serif 400 (nagłówki) → 500.

| Język | Krój macOS (Flutter: `fontFamily` dla locale) | Zapas |
|---|---|---|
| el, vi | SF Pro Text (≤ 19 pt) / SF Pro Display (≥ 20 pt) | Helvetica Neue |
| ja | Hiragino Sans | Hiragino Kaku Gothic ProN |
| zh | PingFang SC | - |
| zh_Hant | PingFang TC | - |
| ko | Apple SD Gothic Neo | - |
| th | Thonburi | - |
| hi | Kohinoor Devanagari | - |
| pozostałe łacińskie i cyrylica (pl en de fr es it nl sv da nb fi cs sk hu ro hr tr pt pt_PT id ms uk ru) | Instrument Sans / Serif; cyrylica Onest | SF Pro |

  Prototyp: reguły `[lang|="el"]`, `[lang|="vi"]` itd. w stylu `index.html` i `catalog.html`; nie osadza nowych krojów.
- **Cele kliknięcia:** `replay-button` 40 px; przyciski rosną z etykietą i zawijają się.
- **Ruch:** hover kafla tutora: uniesienie 3 px i rozjaśnienie złocenia (200 ms, ease-out); naciśnięcie przycisku atramentowego: zgaszenie połysku (120 ms); nowy dymek: przenikanie + 8 px (240 ms, cubic-bezier(.2,.8,.2,1)). Animacje RC11 bez zmian.
- **Ograniczony ruch:** bez uniesień i przesunięć; tylko zmiana koloru złocenia i przenikanie ≤ 120 ms.

## R13-RC2 - nazwa Timeless Talks (brief 016)

- **`welcome-headline`:** miara 15 ch → 20 ch. Przy 15 ch nowy nagłówek łamał się na trzy wiersze z jednoliterowym „z” na końcu drugiego; przy 20 ch na wszystkich pięciu targetach: „Rozmawiaj po angielsku” / „z wielkimi umysłami”, wyróżnienie w całości w drugim wierszu. Łamanie naturalne (`balance`), bez jawnego `<br>`. Dłuższy tekst w innym języku zawija się w tej samej mierze.
- **`welcome-subtitle`:** jawne `<br>` przed „bez lekcji, testów i presji.” jak w R13-RC1 (ta sama reguła: druga część zdania po myślniku w nowym wierszu).
- **`top-header` wordmark:** §5.1, wiersz „Wordmark (R13-RC2)”.
- **Strona WWW (§5.20):** `landing-nav-brand` i stopka `TIMELESS TALKS` (te same style, wersaliki); znak w podglądzie aplikacji (`vtl-app-wordmark`) na wąskim kontenerze 12 px / 0,06 em zamiast 13 px / 0,08 em (odstęp od „Wstecz” 13 px zamiast 7 px). Zdanie sekcji wersji na mac-wide zawija się na dwa wiersze (sekcja +27 px), bez zmiany układu.

## R14-RC1 - Prywatność i AI (brief 017)

- **Nowy komponent `privacy-notice`** (§5.24): okno na mac-wide, arkusz od dołu na telefonach; ta sama treść w wariantach `consent` i `info`.
- **`welcome`:** nowy akapit `welcome-privacy-note` z odnośnikiem `welcome-privacy-link` pod przyciskiem startu (§5.24). Pozostała geometria `welcome` bez zmian poza przesunięciem w pionie wynikającym z wyśrodkowania.
- **Pozostałe ekrany i stany:** bez zmian geometrii (porównanie prostokątów wszystkich `data-element-id` z R13-RC2: 94 stany × 5 targetów identyczne).

## R18-RC3 - limit subskrybenta w okresie, bez liczników, nowe ceny roczne (brief 021)

- **Rozmowa i trening:** `time-left-indicator` usunięty na 5 targetach; poza tym DOM wszystkich stanów rozmowy i treningu identyczny z R18-RC2 (Raport kontroli). Nowe stany `chat-subscription-limit-reached` (`chat-reply`) i `training-subscription-limit-reached` (`training`): komunikat §5.19, kompozytor zablokowany, szkic w polu (rozmowa), historia przewijana nad kompozytorem.
- **Ekran `subscription`:** bez `subscription-daily-note`; część wartości niższa o jeden wiersz (ok. 32 px). Wysokość `.vts-host` (scrollHeight, R18-RC2 → R18-RC3): mac-wide 900/900 bez zmian we wszystkich stanach; iphone-16 `ready` 968 → 936, `pending` 1141 → 1110, `restore-nothing` 1100 → 1068; pixel-8 `ready` 930 → 915 (bez przewijania); galaxy-s20 `ready` 1012 → 980, `pending` 1185 → 1154, `restore-nothing` 1144 → 1112, `store-error` 860 → 828, `loading` 889; `unavailable-country`, `success` bez przewijania. Ceny roczne dłuższe o 1 znak („229,99 zł”, „$73.00”, „¥9,790”) mieszczą się w kolumnie ceny w jednej linii na 360 px. Bez przewijania w bok.
- **Profil:** §5.25 „Profil” - wiersz limitu tylko w wariancie `subscribed-limit-reached`.
- **Strona:** bez zmian względem R18-RC2.

## R18-RC2 - darmowy start bez liczników, subskrypcja bez okresu próbnego (brief 020)

- **Rozmowa w czasie darmowego startu** (`chat-reply-free-start`, dane `access.kind = free`): układ identyczny z `chat-reply-plain`, bez `time-left-indicator` i bez żadnej wzmianki o opłacie. Ten sam widok przed progiem i po nim; po progu próba wysłania (także zmiana trybu i tematu) albo nagrania otwiera `subscription-ready`, a szkic zostaje w polu.
- **Ekran `subscription`:** jeden wariant wejścia (`threshold`); pasek tylko z „Historia rozmów” (ukryte w `success`); karta oferty bez daty pierwszej opłaty, więc niższa. Wysokość `.vts-host` (scrollHeight): mac-wide 900/900 we wszystkich stanach; iphone-16 `ready` 968/852, `pending` 1141, `restore-nothing` 1100, `store-error`, `unavailable-country`, `success` bez przewijania; galaxy-s20 `ready` 1012/800, `pending` 1185, `restore-nothing` 1144, `store-error` 860, `unavailable-country` i `success` bez przewijania. Bez przewijania w bok.
- **Profil:** `chat-profile-popover` (subskrybent) bez zmian względem R18-RC1.
- **Strona:** `landing-pricing` ma dwa kroki (`landing-pricing-step-free`, `landing-pricing-step-plan`); `landing-pricing-step-trial` usunięty. Wysokość strony (`#vt-landing`, `mode=capture`, R18-RC1 → R18-RC2; w nawiasie wysokość sekcji „Cena”):

| Stan | 1440 | 393 | 412 | 360 | 440 |
| --- | --- | --- | --- | --- | --- |
| `landing-default` (pl) | 7677 → 7701 (712) | 10319 → 10108 (892) | 10124 → 9912 (866) | 10709 → 10473 (931) | 9926 → 9714 (866) |
| `landing-de` | 8080 → 8104 (712) | 10851 → 10615 (931) | 10517 → 10305 (892) | 11220 → 10984 (955) | 10295 → 10083 (892) |
| `landing-ja` | 7913 → 7889 (750) | 10502 → 10266 (931) | 10339 → 10127 (931) | 10769 → 10533 (931) | 10122 → 9910 (931) |
| `landing-th` | 7539 → 7539 (664) | 9927 → 9692 (818) | 9883 → 9647 (818) | 10136 → 9924 (842) | 9534 → 9322 (794) |

- **Geometria pozostałych sekcji:** elementy powyżej „Ceny” bez zmian, poniżej przesunięte w pionie o różnicę wysokości sekcji. Bez przewijania w bok 20/20.

## R18-RC1 - subskrypcja i cena (brief 019, poprzedni kandydat)

- **Ekrany aplikacji:** nowy ekran `subscription` (§5.25) na pełnej powierzchni produktu, 15 stanów; w rozmowie `free-start-indicator` w miejscu `time-left-indicator`, `free-start-ended-notice` w miejscu paska trybu i pola, `trial-reminder-banner` nad strumieniem; `subscription-status` w popoverze profilu. Pozostałe ekrany i stany: DOM identyczny z R17-RC1 (505/510 otwarć; wyjątek `chat-profile-popover` z nową sekcją).
- **Wysokość ekranu subskrypcji** (`.vts-host`, scrollHeight / wysokość targetu): mac-wide 900/900 we wszystkich sprawdzonych stanach; iphone-16 `ready` 1014/852, `ready-no-trial` 974, `pending` 1167, `restore-nothing` 1146, `store-error`, `unavailable-country`, `success` bez przewijania; galaxy-s20 `ready` 1058/800, `pending` 1232, `store-error` 860.
- **Baner przed pierwszą opłatą:** mac-wide jeden wiersz 66 px (tekst, „Zarządzaj subskrypcją”, X); iphone-16 i galaxy-s20 116 px, przyciski pod tekstem.
- **Strona:** sekcja `landing-pricing` (`id="pricing"`) między „Jak zacząć” (`#vtl-jak-zaczac`) a „Pobierz” (`#vtl-pobierz`). Wysokość strony (`#vt-landing`, `mode=capture`, R17-RC1 → R18-RC1; w nawiasie wysokość sekcji „Cena”):

| Stan | 1440 | 393 | 412 | 360 | 440 |
| --- | --- | --- | --- | --- | --- |
| `landing-default` (pl) | 6989 → 7677 (688) | 9216 → 10319 (1104) | 9046 → 10124 (1078) | 9542 → 10709 (1167) | 8847 → 9926 (1078) |
| `landing-de` | 7392 → 8080 (688) | 9684 → 10851 (1167) | 9413 → 10517 (1104) | 10029 → 11220 (1191) | 9191 → 10295 (1104) |
| `landing-ja` | 7140 → 7913 (774) | 9335 → 10502 (1167) | 9196 → 10339 (1143) | 9602 → 10769 (1167) | 8979 → 10122 (1143) |
| `landing-th` | 6875 → 7539 (664) | 8873 → 9927 (1054) | 8828 → 9883 (1054) | 9082 → 10136 (1054) | 8527 → 9534 (1006) |

- **Geometria pozostałych sekcji:** prostokąty elementów strony powyżej sekcji „Cena” identyczne z R17-RC1; elementy poniżej przesunięte w pionie o wysokość sekcji. Bez przewijania w bok 20/20.

## R17-RC1 - kontakt (brief 018)

- **Kolejność:** … `landing-privacy` → `landing-contact` (`id="contact"`) → `landing-footer`. Sekcja kontaktu ma `padding-top:0` (odstęp daje dolny padding sekcji Prywatność), dolny padding jak sekcje (96 / 64 px). `scroll-margin-top` 96 px (> 600) i 84 px (≤ 600): po skoku z nawigacji karta stoi 32 px pod lepką nawigacją; sekcja jest blisko końca strony, więc na mac-wide strona dochodzi do końca przewijania i karta stoi niżej (ok. 430 px od góry), w całości widoczna razem ze stopką.
- **Karta:** tło `#fdfbf7 → #f8f1e4` (135°), obramowanie `--vtl-line`, cień 0 30 60 -40; złota poświata w prawym górnym rogu (dekoracja, `overflow:hidden`). Kafel: `--vtl-surface`, promień 22, padding 20. Adres: 24 / 20 px, 600, podkreślenie 1,5 px odsunięte 6 px, `user-select:text`, łamie się (`overflow-wrap:anywhere`) tylko, gdy nie mieści się w wierszu (na 360 px mieści się: 211 px). Przycisk kopiowania 44 px, ukryty bez skryptu albo bez schowka.
- **Nawigacja:** „Kontakt” jako czwarty link sekcji; widoczność jak pozostałe linki (tylko > 1000 px). Na mac-wide nawigacja de mieści się w jednym wierszu (Tutoren, Was die App kann, Erste Schritte, Kontakt | Deutsch, Herunterladen). Na telefonie kontakt jest dostępny przez sekcję i stopkę; nawigacja bez zmian, bez przewijania w bok.
- **Stopka:** > 1000 px siatka `auto 1fr auto auto` (marka | zdanie | adres | ©), ≤ 1000 px flex z zawijaniem, ≤ 600 px kolumna do lewej. Adres 14 px / 600 z ikoną koperty 16 px, obszar 44 px.
- **Wysokość strony** (`#vt-landing`, `mode=capture`, R16-RC3 → R17-RC1; w nawiasie wysokość sekcji kontaktu):

| Stan | 1440 | 393 | 412 | 360 | 440 |
| --- | --- | --- | --- | --- | --- |
| `landing-default` (pl) | 6634 → 6989 (351) | 8664 → 9216 (496) | 8520 → 9046 (470) | 8990 → 9542 (496) | 8321 → 8847 (470) |
| `landing-de` | 7010 → 7392 (378) | 9132 → 9684 (496) | 8862 → 9413 (496) | 9452 → 10029 (521) | 8639 → 9191 (496) |
| `landing-ja` | 6785 → 7140 (351) | 8784 → 9335 (496) | 8645 → 9196 (496) | 9025 → 9602 (521) | 8427 → 8979 (496) |
| `landing-th` | 6520 → 6875 (351) | 8322 → 8873 (496) | 8277 → 8828 (496) | 8531 → 9082 (496) | 8001 → 8527 (470) |

- **Geometria pozostałych sekcji:** prostokąty wszystkich `data-element-id` strony powyżej sekcji kontaktu identyczne z R16-RC3; na mac-wide przesuwają się tylko trzy linki nawigacji (miejsce na „Kontakt”), zmienia się stopka (nowy element). Ekrany aplikacji bez zmian.

## R16-RC3 - lista języków

- **Panel otwarty:** kolumna flex; nagłówek „Język strony” stały (`flex:none`), lista `flex:1; min-height:0; overflow-y:auto`. Panel sam się nie przewija (`overflow:hidden`). Wymiary: mac-wide 600 × 583; iphone-16 361 × 768 (lista przewijana); pixel-8 380 × 813; galaxy-s20 328 × 716 (lista przewijana); iphone-16-pro-max 408 × 813. Bieżący język jest widoczny po otwarciu na każdym profilu, nagłówek w całości widoczny także po End/Home z klawiatury.
- **Grubość nazw:** Instrument Sans 500; SF Pro (el, ru, uk, vi) 450; Hiragino, PingFang, Apple SD Gothic Neo, Thonburi, Kohinoor 400; bieżący 700 / 600.
- **Capture całej strony:** powierzchnia capture ma rozmiar targetu, a `landing` przewija się wewnątrz niej; zrzut całej strony wymaga rozwinięcia hosta (`[data-testid="landing-host"]`: `height:auto; overflow:visible`), nie wyższego okna.

## R16-RC2 - decyzje Lidera (bez zmian układu)

- Pigułka ucznia w podglądzie aplikacji po polsku („Anna · 34 lata · średnio zaawansowany”): 277 px na mac-wide, 264 px na 360 px, jeden wiersz na wszystkich profilach; wysokości strony jak w R16-RC1 (tabela niżej). Nazwy 简体中文 i 繁體中文 w liście mieszczą się w kolumnie jak poprzednie.

## R16-RC1 - strona WWW w wielu językach (brief R16)

- **Przełącznik języka (§5.20):** w `landing-nav` między linkami a „Pobierz” (na telefonie między marką a „Pobierz”); cel 44 px. Panel listy - patrz wiersz `landing-language-switcher` w tabeli §5.20. Zmierzone wymiary panelu (otwarty, `capture_scenario=landing-language-menu-open`): mac-wide 600 × 579 bez przewijania; iphone-16 361 × 768 z przewijaniem; pixel-8 380 × 809 (ja 820); galaxy-s20 328 × 716 z przewijaniem; iphone-16-pro-max 408 × 809. Żadna szerokość nie ma przewijania w bok.
- **Odporność na długie teksty i pisma bez spacji:** `overflow-wrap:break-word` dla całej strony, `word-break:auto-phrase` w h1-h3, przyciski i pigułki z `white-space:normal` tam, gdzie tekst bywa dłuższy (mikrofon, „Zmień temat”, „Pobierz” na telefonie, etykiety stylu tutorów); parametry wersji Maca w siatce `max-content / 1fr` z `subgrid`, na telefonie 1 kolumna. Bez reguł dla konkretnego języka (poza krojem pisma według `lang`).
- **Wysokość strony** (`#vt-landing`, `mode=capture`, ten sam pomiar dla wszystkich): 

| Stan | 1440 | 393 | 412 | 360 | 440 |
| --- | --- | --- | --- | --- | --- |
| R15-RC1 `landing-default` | 6656 | 8664 | 8520 | 8990 | 8321 |
| `landing-default` (pl) | 6634 | 8664 | 8520 | 8990 | 8321 |
| `landing-de` | 7010 | 9132 | 8862 | 9452 | 8639 |
| `landing-ja` | 6785 | 8784 | 8645 | 9025 | 8427 |
| `landing-th` | 6520 | 8322 | 8277 | 8531 | 8001 |

  Polska wersja zmienia się tylko na 1440 (-22 px: parametry wersji Maca w `subgrid`). Na telefonach polska geometria sekcji jest identyczna z R15-RC1; jedyny przesunięty element to „Pobierz” w nawigacji (x 288 → 292, szerokość 89 → 85 px), bo pigułka języka zajmuje miejsce linków.
- **Pozostałe ekrany i stany:** bez zmian (porównanie DOM i ID 97 stanów × 5 targetów z R15-RC1: identyczne).

## R15-RC1 - prywatność na stronie WWW (brief R15)

- **`landing-privacy` (§5.20):** nowa treść trzech kart (bez zmiany układu: 3 kolumny na mac-wide, 1 kolumna ≤ 1000 px). Pod kartami, w tej samej kolumnie `vtl-wrap`, jeden link tekstowy `landing-privacy-policy-link` „Polityka prywatności” ze strzałką: 16 px / 600, podkreślenie 1,5 px z odsunięciem 5 px, wysokość obszaru 44 px, odstęp od kart 24 px, wyrównanie do lewej na wszystkich targetach; nie zawija się (182 px).
- **Wysokości kart (pl):** mac-wide 259 px (wszystkie trzy, siatka wyrównuje wiersz); iphone-16 i pixel-8 251 / 179 / 251 px; galaxy-s20 275 / 179 / 275 px; iphone-16-pro-max 227 / 179 / 227 px. Sekcja rośnie o odstęp i link (68 px) plus różnicę wysokości kart: razem +92 px (1440, 393), +116 px (412), +140 px (360), +68 px (440); `landing-footer` przesuwa się w dół o tyle samo.
- **Ruch:** przy najechaniu podkreślenie ciemnieje, strzałka przesuwa się o 3 px w prawo (150 ms, `ease`); `prefers-reduced-motion`: bez przejść i bez przesunięcia.
- **Pozostałe sekcje strony, ekrany i stany:** bez zmian geometrii (porównanie prostokątów wszystkich `data-element-id` z R14-RC1: 97 stanów × 5 targetów identyczne; różni się tylko `landing-default` poniżej sekcji prywatności).
