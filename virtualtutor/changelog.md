# changelog - VT-VIRTUALTUTOR-PROTOTYPE-R17-RC1

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R17-RC1` · **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R16-RC3` (zaakceptowana) · **Status:** kandydat do odbioru, niezaakceptowany.
- **Brief:** `VT-DESIGNER-BRIEF-018` - kontakt na stronie produktu (Support URL w App Store); decyzja Użytkownika 2026-12-20: adres wsparcia `support@bialobrzeg.pl`. Bramka pytań: brak pytań.
- **`id_migrations`:** `[]`. Usuniętych ID: brak. Zmienionej semantyki ID: brak.

## R17-RC1 (względem R16-RC3) - kontakt

### Dodane ID

| `element_id` | `component_id` | Rola, nazwa dostępna | `action` | `expected_effect` |
| --- | --- | --- | --- | --- |
| `landing-contact` | `landing-contact` (nowy) | region nazwany nagłówkiem h2 „Kontakt”; kotwica `id="contact"` | brak | - |
| `landing-contact-text` | - | akapit: pytania, problemy, opinie - napisz na adres poniżej | brak | - |
| `landing-contact-email` | `landing-contact` | link `mailto:support@bialobrzeg.pl`, tekst = adres, nazwa „Napisz e-mail na adres support@bialobrzeg.pl” | kliknięcie, Enter | nowa wiadomość do support@bialobrzeg.pl w programie pocztowym (w podglądzie prototypu: komunikat w pasku, `data-prototype-last-action="mailto:support@bialobrzeg.pl:<element_id>"`) |
| `landing-contact-copy` | `landing-contact` [`idle` / `copied`] | button „Kopiuj adres” (pokazywany przez skrypt, gdy schowek jest dostępny) | kliknięcie, Enter, Spacja | kopiuje adres; „Skopiowano” z ptaszkiem na 2 s i komunikat `role="status"`; przy błędzie schowka zaznacza adres |
| `landing-nav-link-contact` | `landing-nav` | link „Kontakt” → `#contact` | kliknięcie, Enter | przewija stronę do sekcji kontaktu (widoczny jak pozostałe linki sekcji: > 1000 px) |
| `landing-footer-contact` | `landing-footer` | link `mailto:support@bialobrzeg.pl` z adresem, nazwa jak wyżej | kliknięcie, Enter | jak `landing-contact-email` |

### Zmienione

- **`landing-nav`:** czwarty link sekcji „Kontakt” po „Jak zacząć”. Na mac-wide trzy istniejące linki przesuwają się w lewo; na ≤ 1000 px nawigacja bez zmian.
- **`landing-footer`:** adres e-mail z ikoną między zdaniem a ©; na szerokim ekranie siatka jednego wiersza zamiast `flex` z `space-between` (zdanie zajmuje środek, adres i © przy prawej krawędzi, bez przypadkowego zawijania długich zdań de); ≤ 1000 px jak dotąd.
- **`script#vt-landing-script`:** `init` wywołuje też `initContact` (pokazanie przycisku kopiowania, zapis do schowka, stan `copied`, status). Przełącznik języka bez zmian.
- **`assets/fixtures.json`:** w `fx-landing-de/ja/th` 5 nowych kluczy (Kontakt, zdanie, nazwa linku, „Kopiuj adres”, „Skopiowano”) - przykłady realistycznej długości, nie tłumaczenie do publikacji. Adres nie jest tłumaczony.
- **Podgląd (chrom prototypu, poza fragmentem strony):** kliknięcie linku `mailto:` nie otwiera programu pocztowego, tylko pokazuje komunikat w pasku - jak pobranie.
- Katalog: nowy wpis `landing-contact` (z wariantem przycisku po skopiowaniu), zmienione `landing-nav` i `landing-footer`; licznik komponentów 54.

### Decyzje wizualne i uzasadnienie

- **Adres jako główny element sekcji, dużym tekstem (24 px), nie przycisk „Napisz do nas”.** Odwiedzający z App Store szuka kontaktu wzrokiem; widoczny adres działa także, gdy klikanie `mailto:` nic nie daje, i spełnia wymóg realnego kontaktu.
- **Przycisk „Kopiuj adres” (decyzja formy w zakresie sekcji).** Wiele osób używa poczty w przeglądarce, gdzie `mailto:` nie otwiera nic; jedno kliknięcie i potwierdzenie „Skopiowano” w miejscu etykiety rozwiązuje to bez formularza i bez danych osobowych. Bez skryptu przycisk się nie pojawia, więc strona statyczna nie ma martwego elementu.
- **Kafel z ikoną koperty na złotej monecie.** Ta sama moneta co ikona żetonu w podglądzie aplikacji (`vtl-app-chip-ico`): sekcja należy do tej samej rodziny wizualnej co aplikacja (porcelana, złoto, atrament), a nie wygląda jak doklejony szablon.
- **Karta zamykająca stronę przed ciemną stopką.** Spokojny, jasny akcent po sekcji Prywatność; głębia (cień, poświata) oddziela kontakt od kart prywatności o podobnym tle.
- **Sam nagłówek „Kontakt” bez nadtytułu.** Brief wymaga krótkiego tytułu; zdanie pod nim mówi, w jakich sprawach pisać - jeden tekst do przetłumaczenia na 31 języków, bez gry słów.
- **Link w nawigacji widoczny tylko na szerokim ekranie,** jak pozostałe linki sekcji; na telefonie nawigacja zostaje bez zmian (marka, język, „Pobierz”), a kontakt jest na końcu strony i w stopce - bez przewijania w bok i bez nowego menu.

## Poprzednia rewizja: VT-VIRTUALTUTOR-PROTOTYPE-R16-RC3

## R16-RC3 (względem R16-RC2) - poprawki listy języków

### Zmienione

- **`landing-language-list` - nagłówek zawsze widoczny.** Przyczyna w R16-RC2: przewijał się cały panel (`overflow-y` na panelu), a przewinięcie do bieżącego języka (`scrollIntoView`) i fokus klawiatury (End, strzałki) przesuwały razem z listą nagłówek „Język strony” (galaxy-s20: nagłówek 22 px nad krawędzią panelu po End/Home). Teraz otwarty panel jest kolumną flex: nagłówek stoi, przewija się tylko `ul.vtl-lang-list` (`min-height:0`, `overflow-y:auto`, `overscroll-behavior:contain`); skrypt przewija do bieżącego języka wyłącznie listę. Na szerokim ekranie lista nadal mieści się bez przewijania (panel 600 × 583 px, +4 px wewnętrznego marginesu listy na obrys fokusu).
- **`landing-language-option-*` - jednakowa grubość i kolor.** Przyczyna: wszystkie opcje miały `font-weight:500`; Instrument Sans 500 jest lekki, a kroje systemowe przy 500 wyglądają ciężej (SF Pro dla greki, cyrylicy i wietnamskiego), Hiragino i PingFang mają tylko W3/W6, więc 500 dawało W6. Teraz: łacińskie nazwy Instrument Sans 500; greka, cyrylica, wietnamski SF Pro 450 (krój zmienny); japoński, chiński, koreański, tajski, dewanagari 400; bieżący język: 700 (Instrument Sans) albo 600 (kroje systemowe). Kolor wszystkich `--vtl-ink` (#1d1a16). Krój każdego pisma bez zmian.
- Katalog: wpis `landing-language-switcher` (profil telefonu i grubości).

### Sprawdzone, bez zmiany

- **Puste sekcje na wysokim zrzucie mac-wide (2400 px):** artefakt zrzutu, nie animacja. Strona nie ma animacji pojawiania przy przewijaniu, `IntersectionObserver` ani `content-visibility`. W `mode=capture` powierzchnia `element.product-work-surface` ma rozmiar targetu (1440 × 900), a strona przewija się wewnątrz niej; okno 2400 px pokazuje więc 900 px strony i puste tło pod powierzchnią. Pełną stronę daje zrzut z rozwiniętym hostem (jak w Raporcie kontroli) albo strona złożona do publikacji: sprawdzono ją bez JS, z `prefers-reduced-motion: reduce`, oraz w trybie druku - wszystkie sekcje widoczne (0 elementów z `opacity` < 1, `visibility:hidden` lub ukrytych poza linkami nawigacji, które na telefonie są ukryte z założenia).

## R16-RC2 (względem R16-RC1) - decyzje Lidera

### Zmienione

| Element | R16-RC1 | R16-RC2 | Powód (decyzja Lidera) |
| --- | --- | --- | --- |
| `landing-language-option-zh` - autonim | 中文（简体） | 简体中文 | jedno źródło nazw języków z aplikacją (`UI_LANGUAGES`) |
| `landing-language-option-zh-hant` - autonim | 中文（繁體） | 繁體中文 | jw. |
| `href` opcji `pt` (Português (Brasil)) | `/timelesstalks/pt/` | `/timelesstalks/pt-br/` | adresy w BCP 47 małymi literami |
| `href` opcji `pt-pt` | `/timelesstalks/pt_PT/` | `/timelesstalks/pt-pt/` | jw. |
| `href` opcji `zh` | `/timelesstalks/zh/` | `/timelesstalks/zh-hans/` | jw. |
| `href` opcji `zh-hant` | `/timelesstalks/zh_Hant/` | `/timelesstalks/zh-hant/` | jw. |
| pigułka ucznia w `landing-app-preview` (pl) | Anna · 34 years old · Intermediate | Anna · 34 lata · średnio zaawansowany | w języku odwiedzającego jest wszystko poza wypowiedziami po angielsku |

- Pozostałe 27 adresów bez zmian (dwuliterowe, `pl` → `/timelesstalks/pl/`). `hreflang` i `lang` bez zmian (BCP 47). Adres główny `/timelesstalks/` wybiera język przeglądarki (domyślnie en) przy składaniu stron; w prototypie przełącznik prowadzi do `/timelesstalks/pl/`.
- **`element_id` bez zmian:** `landing-language-option-pt` (Português (Brasil)) i `landing-language-option-zh` (简体中文) zostają mimo nowych ścieżek `pt-br` i `zh-hans`; slug ID = identyfikator języka aplikacji, nie ścieżka adresu.
- Klucz słownika w `fx-landing-de/ja/th` zmieniony na nowy polski tekst pigułki; tłumaczenia bez zmian.
- **Układ:** polska pigułka jest szersza (mac-wide 277 px, 360 px: 264 px), mieści się w jednym wierszu na wszystkich profilach; opis tutora obok niej na szerokim ekranie dalej skraca się wielokropkiem po 2 wierszach, jak w aplikacji. Wysokości strony bez zmian względem R16-RC1.
- Katalog: wpis `landing-language-switcher` opisuje tagi adresów i źródło nazw języków; `landing-app-preview` - pigułka w języku strony.

## R16-RC1 (względem R15-RC1) - strona WWW w wielu językach

### Dodane ID

| `element_id` | `component_id` | Rola, nazwa dostępna | `action` | `expected_effect` |
| --- | --- | --- | --- | --- |
| `landing-language-switcher` | `landing-language-switcher` | `button`, „Język strony: <autonim>” (nazwa tłumaczona), `aria-expanded`, `aria-controls="vtl-lang-panel"` | kliknięcie, Enter, Spacja, strzałka w dół | otwiera/zamyka listę języków; strzałka w dół otwiera i ustawia fokus na bieżącym języku |
| `landing-language-list` | `landing-language-switcher` | panel `popover` z listą `<ul>` nazwaną nagłówkiem „Język strony” | Escape, kliknięcie poza panelem | zamyka listę, fokus wraca na przycisk |
| `landing-language-option-<slug>` × 31 | `landing-language-switcher` | `link` z `lang` i `hreflang` języka; bieżący ma `aria-current="page"` i znacznik ✓ | kliknięcie, Enter | przejście pod `/timelesstalks/<język>/`; w podglądzie: przełączenie na stan języka (pl, de, ja, th) albo komunikat o adresie |

`<slug>` = identyfikator języka z ARB małymi literami, `_` → `-` (np. `pt-pt`, `zh-hant`). Adresy: `/timelesstalks/<tag ARB>/` (np. `/timelesstalks/pt_PT/`, `/timelesstalks/zh_Hant/`). Kolejność stała, alfabetyczna według autonimu jak lista `UI_LANGUAGES` aplikacji: najpierw łacinka, potem greka, cyrylica, dewanagari, tajski, japoński, koreański, chiński.

### Dodane stany i fixture

| `state_id` | `fixture_id` | Opis |
| --- | --- | --- |
| `landing-de` | `fx-landing-de` | strona po niemiecku (teksty ok. 20-40% dłuższe od polskich, długie złożenia) |
| `landing-ja` | `fx-landing-ja` | strona po japońsku (pismo bez spacji, CJK) |
| `landing-th` | `fx-landing-th` | strona po tajsku (pismo bez spacji, wysokie znaki diakrytyczne) |

Fixture zawiera `landingLocale`: `lang`, `slug`, `policyHref` i słownik `strings` (127 tekstów i nazw dostępnych, klucz = tekst polski). Teksty są przykładami realistycznej długości, nie tłumaczeniem do publikacji. Stan `landing-default` (pl) i `fx-landing-default` bez zmian.

**Scenariusz capture:** `capture_scenario=landing-language-menu-open` dla `landing-default`, `landing-de`, `landing-ja`, `landing-th` - otwarta lista języków; kotwica dostaje `data-capture-scenario-id`. Inny scenariusz albo inny stan → błąd adresu (jak nieznany parametr).

### Zmienione

- **`landing-nav`:** po linkach separator i przełącznik języka (pigułka 40 px: globus, autonim, strzałka) przed „Pobierz”; na telefonie pigułka pokazuje kod (`PL`, `DE`, `JA`, `TH`, `简体`, `繁體`), nazwa dostępna zostaje pełna. Przycisk „Pobierz” w nawigacji nie łamie się na szerokim ekranie; na telefonie może zawinąć się do 2 wierszy (np. „Herunterladen” mieści się w jednym).
- **Marka „TIMELESS TALKS”** w nawigacji, stopce i podglądzie aplikacji ma `lang="en" translate="no"`: zawsze Instrument Sans, bez tłumaczenia przez przeglądarkę.
- **Wstawki po angielsku** (`[lang|="en"]`: wypowiedzi w podglądzie aplikacji, słowa US/UK, zdania treningu) mają krój strony w każdym języku, także na stronie ja i th.
- **Typografia wielojęzyczna:** `overflow-wrap:break-word` na całej stronie, `word-break:auto-phrase` w nagłówkach (japoński łamie się na granicach fraz). Kroje pisma według `lang` (dotychczasowe reguły: Hiragino, PingFang, Apple SD Gothic Neo, Thonburi, Kohinoor Devanagari, SF Pro dla greki). Lista języków: każdy autonim swoim krojem niezależnie od języka strony. Celowo bez `hyphens:auto` (słowniki podziału różnią się między przeglądarkami, capture byłby niepowtarzalny).
- **`landing-platform-mac` - parametry:** siatka `max-content / 1fr` z `subgrid`, etykieta i wartość w wierszu wyrównane do jednej kolumny; na telefonie jedna kolumna. Zmiana wysokości pl: mac-wide sekcja wersji 811 → 790 px.
- **`landing-app-preview`:** przycisk mikrofonu i link „Zmień temat” mogą zawijać tekst; „Wyślij” nie zawija się.
- **`landing-feature-card` (trening):** dymki zdań mieszczą się w ilustracji (w R15-RC1 „to London.” wystawało o 3 px na 1440 i o 11 px na 360): mniejszy padding ilustracji, na telefonie zdania mogą zawinąć się w dymku.
- **`landing-tutor-card`:** etykieta stylu zawija się wyśrodkowana (długie niemieckie etykiety).
- **`landing-privacy-policy-link`:** pl → `https://bialobrzeg.pl/timelesstalks/privacy/`; pozostałe języki → `https://bialobrzeg.pl/timelesstalks/privacy/#en` (sekcja angielska strony polityki).
- **Chrom podglądu:** lista „Wybierz ekran” ma 3 nowe stany; wybór języka w zakładce „Strona WWW” przełącza stan (pl, de, ja, th), dla pozostałych języków pokazuje komunikat „Przejście pod /timelesstalks/<język>/ (prototyp pokazuje wersje pl, de, ja, th)”.

### Język tekstów

Wszystko poza elementami `[lang="en"]`, marką i listą języków jest w języku odwiedzającego (nagłówki, opisy, nazwy przycisków, nazwy dostępne, przyciski i podpisy w podglądzie aplikacji, imiona tutorów w zwyczajowej formie). Po angielsku zostają: wypowiedzi tutora i ucznia, temat rozmowy, tytuły „Translation” i „A small grammar correction”, zdanie „Say …”, słowa US/UK, „English US”, „Ava”. Opis w katalogu: wpis `landing-app-preview`, akapit „Język tekstów (R16-RC1)”.

### Decyzje wizualne

- **Autonimy bez flag** (flaga to państwo, nie język: pt-BR/pt-PT, zh-Hans/zh-Hant, en). Pigułka z globusem jak w Apple, Stripe i Linear; lista w panelu nad stroną, a nie `<select>` (31 pozycji czytelnych naraz, pismo każdego języka swoim krojem).
- **Panel:** szeroki ekran 600 px, 3 kolumny po 11 wierszy (kolejność w dół kolumn), bez przewijania; 601-1000 px 440 px i 2 kolumny; telefon - arkusz od 16 px do 16 px pod nawigacją, 2 kolumny, przewijanie w pionie wewnątrz, przyciemnienie tła. Bieżący język: tło `primary-soft`, pogrubienie i ✓.
- **Ruch:** panel pojawia się 160 ms (przezroczystość + 6 px w dół), strzałka obraca się; `prefers-reduced-motion` - bez przejść.
- **Dostępność:** cele 44 px; nazwa przycisku zawiera widoczny autonim (WCAG 2.5.3); Escape i kliknięcie poza panelem zamykają listę (Popover API), fokus wraca na przycisk; strzałki góra/dół, lewo/prawo (między kolumnami), Home/End.

### Usunięte

Brak.

## R15-RC1 (względem R14-RC1) - sekcja „Prywatność” strony WWW

### Dodane ID

| `element_id` | `component_id` | Rola, nazwa dostępna | `action` | `expected_effect` |
| --- | --- | --- | --- | --- |
| `landing-privacy-policy-link` | `landing-privacy` | `link`, „Polityka prywatności” | kliknięcie | otwiera politykę prywatności pod adresem https://bialobrzeg.pl/timelesstalks/privacy/ |

Zwykły link (`<a href>` bez `target` i `rel`), ta sama karta przeglądarki; strzałka jest dekoracją (`aria-hidden`). Jak pozostałe linki strony WWW nie ma `data-interaction-id` w DOM; kontrakt interakcji jest w katalogu (`landing-privacy`) i w tej tabeli. W podglądzie prototypu kliknięcie przechodzi pod ten adres (link nie jest przechwytywany jak pobranie pliku).

### Zmienione

- **`landing-privacy` - treść trzech kart** (dosłownie z briefu; nagłówek „Prywatność” i lead „Bez konta. Historia zostaje na Twoim Macu.” bez zmian):

| Element | Przed (R14-RC1) | Po (R15-RC1) |
| --- | --- | --- |
| `landing-privacy-model` - tytuł | Model AI | bez zmian |
| `landing-privacy-model` - tekst | Odpowiedzi tutora tworzy model AI DeepSeek. Rozmowy przechodzą przez serwer Timeless Talks, który nie zapisuje ich treści - przechowuje tylko zbiorcze statystyki, przez 90 dni. | Odpowiedzi tutora tworzy model AI DeepSeek. Za Twoją zgodą treść rozmowy oraz imię i poziom angielskiego z profilu trafiają do niego przez serwer Timeless Talks, który nie zapisuje treści rozmów. |
| `landing-privacy-history` | Historia na Macu / Historia rozmów jest zapisana wyłącznie na Twoim komputerze. | bez zmian |
| `landing-privacy-account` - tytuł | Bez konta | Co zapisuje serwer |
| `landing-privacy-account` - tekst | Nie zakładasz konta i nie podajesz danych osobowych. Aplikacja używa anonimowego identyfikatora urządzenia - skrótu, a nie danych osobowych. | Pseudonimowy identyfikator urządzenia i adres IP do dziennego limitu (3 dni) oraz zgłoszenia błędów z wersją aplikacji, macOS i modelem Maca (90 dni). Bez konta, reklam śledzących i sprzedaży danych. |
| `landing-privacy-account` - ikona (dekoracja) | osoba | serwer (dwie szuflady) |
| Pod kartami | - | link `landing-privacy-policy-link` „Polityka prywatności →” |

- **`element_id` `landing-privacy-account` zostaje** mimo nowego tytułu karty (brief: wszystkie ID bez zmian); znaczenie elementu: trzecia karta sekcji prywatności - co zapisuje serwer.
- **Usunięte ID:** brak. `id_migrations: []`. Manifest różni się od R14-RC1 tylko `revision_id`.
- **Bez zmian:** wszystkie pozostałe `screen_id`, `state_id`, `component_id`, `element_id`, `data-testid` i `data-interaction-id` (zbiór ID w DOM identyczny z R14-RC1 w 97 stanach × 5 targetów; w `landing-default` tylko dodany link). Znaczniki `<!-- vt-landing:start/end -->`, `<style id="vt-landing-style">`, przedrostek klas `vtl-*`, kotwica `#vtl-prywatnosc` i sposób wstawiania strony do zakładki „Strona WWW” bez zmian. Jedno źródło dla obu widoków strony w prototypie (stan `landing-default` i zakładka „Strona WWW” w podglądzie): `template#vt-landing-source`.

### Decyzje wizualne i uzasadnienie

1. **Link tekstowy pod kartami, wyrównany do lewej z kartami.** Czytelnik kończy fakty i trafia na jedno miejsce „więcej”, jak w sekcjach prywatności Apple; przycisk konkurowałby z „Pobierz” w następnej sekcji.
2. **Podkreślenie w kolorze `--vtl-ink-3` z odsunięciem 5 px + strzałka →.** Link odróżnia się od tekstu kart bez dodatkowego koloru (WCAG 1.4.1); strzałka mówi „przejdź dalej” i nie sugeruje nowego okna, bo link otwiera się w tej samej karcie.
3. **Mikrointerakcja:** przy najechaniu podkreślenie ciemnieje do koloru tekstu, a strzałka przesuwa się o 3 px (150 ms) - potwierdza klikalność jedynego interaktywnego elementu sekcji. `prefers-reduced-motion`: bez ruchu.
4. **Obszar 44 px wysokości, ten sam obrys fokusu co reszta strony** (promień 6 px dopasowany do wiersza tekstu). Cel dotyku zgodny z HIG bez zwiększania wizualnej wagi.
5. **Ikona serwera w karcie „Co zapisuje serwer”.** Ikona osoby pasowała do „Bez konta”; przy nowym tytule wprowadzałaby w błąd, a ikony w tej sekcji mówią, czego dotyczy karta.

### Etykiety rewizji

`revision_id` w manifeście, komentarz rewizji w `index.html`, nagłówek katalogu i oznaczenie „zmieniony · R15-RC1” w karcie `landing-privacy`, `responsive-spec.md`, README.

---

## Historia: changelog VT-VIRTUALTUTOR-PROTOTYPE-R14-RC1

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R14-RC1` · **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R13-RC2` (zaakceptowana) · **Status:** kandydat do odbioru, niezaakceptowany.
- **Brief:** `VT-DESIGNER-BRIEF-017` (zgoda na rozmowy z modelem AI DeepSeek i okno „Prywatność”). Wymaganie: `VT-PRIVACY-AI-CONSENT-001`. Bramka pytań: brak pytań.

## R14-RC1 (względem R13-RC2) - Prywatność i AI

### Dodane stany (manifest, fixture)

| `state_id` | `screen_id` | `fixture_id` | Co pokazuje |
| --- | --- | --- | --- |
| `privacy-consent` | `privacy-consent` | `fx-privacy-consent` | Pierwsze uruchomienie po wyborze języka: okno zgody (`privacy-notice[consent]`) nad przyciemnionym `welcome`. |
| `privacy-info-over-chat` | `privacy-info` | `fx-privacy-info-over-chat` | Okno otwarte z menu aplikacji (Timeless Talks → Prywatność…) nad `chat-idle`, wariant `info`. |
| `welcome-privacy-open` | `privacy-info` | `fx-welcome-privacy-open` | Okno otwarte odnośnikiem `Prywatność` z `welcome`, wariant `info`. |

Fixture = dane `fx-welcome` / `fx-chat-idle` + `privacy` (`consent` | `info`) i `privacyConsented`. Manifest: 96 → 99 wpisów `states[]`; pozostałe wpisy i targety bez zmian.

### Dodane ID

- **Komponent (1):** `privacy-notice` (katalog §14, warianty `consent`, `info`; części `scroll`, `point: fact|advice`, `accept`, `close`, `link`).
- **Ekrany (2):** `privacy-consent`, `privacy-info`.
- **Okno:** `privacy-notice-layer`, `privacy-notice-scrim`, `privacy-notice`, `privacy-notice-body`, `privacy-notice-title`, `privacy-notice-points`, `privacy-notice-point-{ai|transfer|history|server|speech|sensitive}`, `privacy-notice-footer`, `privacy-consent-statement`, `privacy-consent-accept`, `privacy-notice-close`.
- **`welcome`:** `welcome-privacy-note`, `welcome-privacy-link`.
- **Interakcje (`data-interaction-id` w DOM, kontrakt w katalogu §14):**

| `interaction_id` | Element | `action` | `expected_effect` |
| --- | --- | --- | --- |
| `privacy-consent-accept-press` | `privacy-consent-accept` | zgadza się (jednorazowa akcja, `button`) | Zgoda zapisana; okno znika, widać `welcome` (pierwsze uruchomienie). Okno zgody nie wraca. |
| `privacy-notice-close-press` | `privacy-notice-close` | zamyka (również `Esc`) | Powrót do widoku, z którego otwarto okno, bez zmian: `privacy-info-over-chat` → `chat-idle`, `welcome-privacy-open` → `welcome`. |
| `welcome-privacy-open-press` | `welcome-privacy-link` | otwiera okno | `welcome-privacy-open` (wariant `info` nad `welcome`). |

### Zmienione

- **`welcome`:** nowe zdanie „Tutor to model AI DeepSeek. Rozmowy są wysyłane do DeepSeek, nie zapisujemy ich.” z odnośnikiem `Prywatność` pod `welcome-start`. Pozostałe elementy bez zmian treści i ID; przesuwają się w górę o 25-40 px, bo hero jest wyśrodkowane w pionie (responsive-spec §5.24).
- **`ui-language-continue-press` (zmiana efektu, ID bez zmian):** „Dalej” prowadzi teraz do okna zgody `privacy-consent`, gdy zgody nie zapisano (kolejność z briefu §2.1), a dopiero po zgodzie do `welcome`. Opis w katalogu §13 zaktualizowany.
- **Bez zmian:** wszystkie pozostałe `screen_id`, `state_id`, `component_id`, `element_id`, `data-testid` i `data-interaction-id` (zbiór ID w DOM identyczny z R13-RC2 w 94 stanach × 5 targetów; w `welcome` tylko dodane ID). Usuniętych ID brak, `id_migrations: []`. API `window.VirtualTutorPrototype`, anchor `element.product-work-surface` i sposób przełączania podglądu bez zmian.

### Treść

Teksty dosłownie z briefu §2, bez dodanych nagłówków punktów. Jedno źródło dla obu wariantów: stała `PRIVACY_COPY` w `index.html` (tytuł, 6 punktów, zdanie zgody, etykiety, zdanie i odnośnik na `welcome`); każdy punkt i każde zdanie występuje w `index.html` dokładnie raz. W aplikacji: jeden zestaw kluczy ARB dla obu wariantów.

### Decyzje wizualne i uzasadnienie

1. **Okno nad przyciemnionym i rozmytym `welcome`, a nie osobny ekran.** Uczeń widzi, że to jeden krok przed startem, a po zgodzie okno znika i odsłania powitanie bez przeskoku (wzorzec arkuszy macOS i zgody Apple Intelligence → ChatGPT).
2. **Jedna rodzina, dwa znaczenia rozróżnione stopką.** `consent`: zdanie zgody + złoty przycisk główny (ta sama oprawa co „Dalej” i „Zacznij rozmowę”, bo to krok podróży). `info`: jasny przycisk `Zamknij` z obrysem, bo to tylko zamknięcie informacji; uczeń nie pomyli czytania z ponownym wyrażeniem zgody.
3. **Zgody nie da się pominąć.** Brak drugiego przycisku, `Esc` i kliknięcie tła nic nie robią, Tab krąży w oknie. Recenzenci App Store odrzucali zgody, które dało się przeoczyć.
4. **Punkty z ikonami zamiast akapitu.** Sześć faktów ma po ikonie (AI, wysyłka, Mac, serwer, mikrofon, ostrzeżenie): uczeń skanuje, czego dotyczy każdy fakt, a tekst zostaje dosłowny. Ikony to dekoracja (aria-hidden), więc nie zmieniają treści.
5. **Rada o danych wrażliwych wyróżniona.** To jedyne polecenie dla ucznia; ciepłe tło #fbf1e9 i pogrubienie odróżniają ją od faktów bez alarmowej czerwieni (kontrast 11:1).
6. **Stopka zawsze widoczna, przewija się tylko treść.** Na mac-wide cała treść polska mieści się bez przewijania (karta 729 px); na telefonach arkusz od dołu z przewijaną listą i cieniem stopki nad treścią, która sygnalizuje ciąg dalszy. Sprawdzone z tekstem dłuższym o 40 %.
7. **Medalion z tarczą w stylu medalionu `ui-language`.** Wiąże pierwsze uruchomienie w jeden ciąg: język → prywatność → powitanie.
8. **Zdanie na `welcome` jako przypis pod przyciskiem.** 13 px, przygaszony kolor (5,1:1), ikona tarczy; na mac-wide w jednym wierszu. Jest zawsze obecne, ale „Zacznij rozmowę” zostaje jedynym mocnym elementem. Odnośnik ma na telefonach obszar trafienia 44 px bez zmiany wysokości wiersza.
9. **Ruch:** tło 200 ms; karta 260 ms (uniesienie 10 px), arkusz 320 ms z dołu, `cubic-bezier(.2,.8,.2,1)`; bez animacji wyjścia, żeby zgoda od razu odsłaniała powitanie. `prefers-reduced-motion` i `mode=capture`: bez ruchu.

### Ograniczenia prototypu (nie zmieniają kontraktu)

- Menu natywne macOS (Timeless Talks → Prywatność…) nie jest rysowane; stan `privacy-info-over-chat` pokazuje jego skutek. Okno z menu otwiera się nad dowolnym bieżącym widokiem; prototyp pokazuje `chat-idle`.
- Zgoda u istniejącego ucznia bez zapisanej zgody (okno raz przy starcie, przed listą tutorów) ma ten sam wygląd co `privacy-consent`; prototyp pokazuje wariant pierwszego uruchomienia.
- Prototyp nie zapamiętuje zgody między otwarciami (każdy stan = jego fixture).

### Etykiety rewizji

`revision_id` w manifeście, komentarz rewizji w `index.html`, nagłówek katalogu, `responsive-spec.md`, README.

---

## Historia: changelog VT-VIRTUALTUTOR-PROTOTYPE-R13-RC2

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R13-RC2` · **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R13-RC1` (zaakceptowana) · **Status:** kandydat do odbioru, niezaakceptowany.
- **Brief:** `VT-DESIGNER-BRIEF-016` (nazwa produktu Timeless Talks, ekran powitalny ze sloganem). Wymagania: `VT-MACOS-APPLICATION-BRANDING-001`, `VT-BRAND-TIMELESS-TALKS-TEXTS-001`. Bramka pytań: brak pytań.

## R13-RC2 (względem R13-RC1) - nazwa Timeless Talks

### Dodane, zmienione i usunięte ID

- **Brak.** Wszystkie `screen_id`, `state_id`, `component_id`, `element_id`, `data-testid`, `data-interaction-id` bez zmian (95 stanów × 5 targetów: zbiór ID w DOM identyczny z R13-RC1). `id_migrations: []`. Manifest różni się od R13-RC1 tylko `revision_id`.
- `window.VirtualTutorPrototype`, tytuł ramki `VirtualTutor - podgląd produktu`, klasy `vtl-*`, przedrostek `VT-VIRTUALTUTOR-PROTOTYPE` - bez zmian (brief §3, poza zakresem).

### Zmienione teksty (przed → po)

| Stan / element | Przed (R13-RC1) | Po (R13-RC2) |
| --- | --- | --- |
| `welcome` / `welcome-headline` | Ucz się języka, *po prostu rozmawiając* | Rozmawiaj po angielsku *z wielkimi umysłami* (wyróżnienie: ten sam `data-ui-part="emphasis"`, krój 500) |
| `welcome` / `welcome-subtitle` | VirtualTutor uczy przez naturalne rozmowy z osobistym tutorem -⏎bez lekcji, testów i presji. | Timeless Talks to swobodne rozmowy głosowe z wybitnymi postaciami historii –⏎bez lekcji, testów i presji. (⏎ = jawne `<br>` jak dotąd) |
| wszystkie stany z `top-header` / `app-wordmark` | VIRTUALTUTOR | TIMELESS TALKS |
| `wizard-mic-error` / `mic-error-permission-body` | VirtualTutor potrzebuje dostępu do mikrofonu… | Timeless Talks potrzebuje dostępu do mikrofonu… |
| `wizard-stt-error-permission` / `stt-error-permission-body` | VirtualTutor potrzebuje dostępu do rozpoznawania mowy… | Timeless Talks potrzebuje dostępu do rozpoznawania mowy… |
| `landing-default` / `landing-nav-brand` (tekst i `aria-label`) | VIRTUALTUTOR; „VirtualTutor, początek strony” | TIMELESS TALKS; „Timeless Talks, początek strony” |
| `landing-default` / `landing-hero-download-mac`, `landing-download-mac` (`aria-label`) | Pobierz VirtualTutor na Maca, plik VirtualTutor.dmg | Pobierz Timeless Talks na Maca, plik VirtualTutor.dmg |
| `landing-default` / `landing-app-preview` (`aria-label`) | Ekran rozmowy w aplikacji VirtualTutor: … | Ekran rozmowy w aplikacji Timeless Talks: … |
| `landing-default` / pasek okna podglądu (`vtl-app-bar-title`) | VirtualTutor | Timeless Talks |
| `landing-default` / znak w podglądzie (`vtl-app-wordmark`) | VIRTUALTUTOR | TIMELESS TALKS |
| `landing-default` / krok instalacji 2 | …przeciągnij ikonę VirtualTutor do folderu Aplikacje. | …przeciągnij ikonę Timeless Talks do folderu Aplikacje. |
| `landing-default` / krok instalacji 3 | Spróbuj otworzyć VirtualTutor, zamknij komunikat… | Spróbuj otworzyć Timeless Talks, zamknij komunikat… |
| `landing-default` / `landing-versions` | Dziś VirtualTutor działa na Macu. … | Dziś Timeless Talks działa na Macu. … |
| `landing-default` / `landing-privacy-model` | …przechodzą przez serwer VirtualTutor, który… | …przechodzą przez serwer Timeless Talks, który… |
| `landing-default` / `landing-footer` (znak) | VIRTUALTUTOR | TIMELESS TALKS |
| `catalog.html` / makiety `top-header`, opisy `landing-nav`, `landing-hero`, `landing-platform-tile`, warstwa reklamy | VIRTUALTUTOR / VirtualTutor | TIMELESS TALKS / Timeless Talks (nazwa pliku `VirtualTutor.dmg` bez zmian) |

Kroki instalacji 2 i 3 oraz zdanie o serwerze to zdania w treści strony z nazwą produktu (brief §3 pkt 3); nazwa zainstalowanej aplikacji to `Timeless Talks.app` (`VT-MACOS-APPLICATION-BRANDING-001`). Pozostała treść strony bez zmian.

### Zmiany układu wymuszone długością tekstu (uzasadnienie)

1. **`welcome-headline`: miara 15 ch → 20 ch.** Przy 15 ch nagłówek miał trzy wiersze, a jednoliterowe „z” zostawało na końcu drugiego, oddzielone od reszty wyróżnienia. Przy 20 ch na wszystkich targetach: „Rozmawiaj po angielsku” / „z wielkimi umysłami” - dwa wiersze jak w R13-RC1, wyróżniony fragment w całości w drugim wierszu, więc slogan czyta się jako zdanie z puentą. Łamanie naturalne (`text-wrap: balance`), bez `<br>` i bez twardej spacji: ta sama reguła działa dla każdego języka.
2. **`app-wordmark`: 21 px na `wide`, 18 px na `mobile`, 15 px na `compact`; `nowrap`; wysokość wiersza stała 29,4 px.** `TIMELESS TALKS` jest szersze niż `VIRTUALTUTOR` i przy 21 px nachodziło na `Wstecz` (galaxy-s20: −11 px, „WsteczTIMELESS”). Teraz odstęp od `Wstecz` wynosi 12-13 px na telefonach, a wysokość `top-header` się nie zmienia (pozostałe elementy bez przesunięcia, sprawdzone geometrią). Na mac-wide bez zmian.
3. **Strona WWW, `vtl-app-wordmark` na wąskim kontenerze: 12 px / 0,06 em** (było 13 px / 0,08 em). Odstęp od „Wstecz” w podglądzie aplikacji: 13 px zamiast 7 px.
4. **Naturalne zawijanie bez zmiany reguł:** zdanie sekcji wersji na mac-wide zawija się na dwa wiersze (+27 px wysokości sekcji); `landing-nav-brand` mieści się w jednym wierszu na 360 px.

Kolory, kroje, wyróżnienie (krój 500, ten sam kolor co nagłówek, jak w R13-RC1), komponenty i ruch bez zmian.

### Pozostałe wystąpienia „VirtualTutor” (techniczne, bez zmian)

- Nazwa pliku `VirtualTutor.dmg`: atrybut `download` (brief §3 - poza zakresem) oraz ta sama nazwa pliku w tekście kroku 1 („Plik VirtualTutor.dmg ma …”), w tabeli wersji („VirtualTutor.dmg, …”) i na końcu `aria-label` przycisków pobrania. Tekst musi nazywać plik, który przeglądarka faktycznie zapisze; zmieni się razem z decyzją o pobieraniu (App Store).
- API `window.VirtualTutorPrototype`, komunikaty konsoli `VirtualTutorPrototype: …`, tytuł ramki `VirtualTutor - podgląd produktu`, komunikat otoczki „Pobranie VirtualTutor.dmg (prototyp: …)” - narzędzia podglądu, nie UI produktu.
- `revision_id` i komentarze z `VT-VIRTUALTUTOR-PROTOTYPE-…`; nagłówki dokumentów („VirtualTutor V4 - …”, tytuł i nagłówek `catalog.html`, „Ikony VirtualTutor (R9)”, `virtualtutor-ui-assets-r9-RC1.zip`) - nazwa projektu i pakietów w dokumentacji designu.

---

## Historia: changelog VT-VIRTUALTUTOR-PROTOTYPE-R13-RC1

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R13-RC1` · **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R12-RC3` (zaakceptowana) · **Status:** kandydat do odbioru, niezaakceptowany.
- **Brief:** `VT-DESIGNER-BRIEF-015` (wybór języka interfejsu i teksty tutorów). Bramka pytań: brak pytań o decyzje produktu.

## R13-RC1 (względem R12-RC3) - język interfejsu i teksty tutorów

### Dodane stany (manifest, fixture)

| `state_id` | `screen_id` | `fixture_id` | Co pokazuje |
| --- | --- | --- | --- |
| `ui-language-select` | `ui-language` | `fx-ui-language-select` | Pierwszy ekran pierwszego uruchomienia: język interfejsu, wstępnie wybrany Polski (język z ustawień systemu). |
| `ui-language-select-de` | `ui-language` | `fx-ui-language-select-de` | Ten sam ekran po wyborze Deutsch: wszystkie teksty ekranu po niemiecku, `lang="de"`. |
| `ui-language-menu-open` | `ui-language-menu-open` | `fx-ui-language-menu-open` | Rozmowa (`chat-idle`) z otwartą listą 31 języków, bieżący Polski zaznaczony. |

Pasek zamknięty z nowym wyborem pokazują istniejące stany z wierszem pigułek (`chat-*`, `training-*`, `characters-returning`, `variant-popover-open`, `chat-variant-switched` …). Lista podglądu otwiera się teraz na `ui-language-select` (pierwszy ekran aplikacji; wcześniej `welcome`).

### Dodane ID

- **Komponenty (2):** `ui-language-picker`, `ui-language-menu` (katalog §13, 51 → 53 `component_id`).
- **Ekran startowy:** `ui-language-screen`, `ui-language-eyebrow`, `ui-language-title`, `ui-language-body`, `ui-language-learning-note`, `ui-language-picker`, `ui-language-suggested-label`, `ui-language-all-label`, `ui-language-choice-{slug}` (31), `ui-language-continue` (`primary-cta`).
- **Pasek rozmowy:** `ui-language-pill`, `ui-language-pill-label`, `ui-language-popover`, `ui-language-popover-title`, `ui-language-popover-hint`, `ui-language-option-{slug}` (31).
- **`{slug}`** = tag pliku ARB małymi literami, „_” → „-”: `cs da de el en es fi fr hi hr hu id it ja ko ms nb nl pl pt pt-pt ro ru sk sv th tr uk vi zh zh-hant`.
- **Interakcje (`data-interaction-id` w DOM, opis w katalogu):** `ui-language-choice-select`, `ui-language-continue-press`, `ui-language-menu-toggle`, `ui-language-option-select`.

### Zmienione ID i usunięte ID

- Brak zmienionych i usuniętych ID (`id_migrations: []`). Wiersz pigułek `top-header` dostał `data-part="pill-row"` i `flex-wrap: wrap` (zgodnie z §5.1 spec, który już przewidywał zawijanie); bez nowego ID.

### Teksty tutorów (brief §3.4)

Opisy perspektyw i etykiety stylów 12 tutorów dosłownie z `app_pl.arb` (`tutorPerspective*`, `tutorStyle*`): kafle `characters` / `characters-returning`, karty strony WWW `landing-default`, przykłady w katalogu. Ten sam opis jest metą nagłówka rozmowy (VT-CHAT-HEADER-PERSPECTIVE-001), więc w stanach rozmowy nagłówek Marii pokazuje „Oddziela fakty od obaw - pyta, co naprawdę wiesz, a co tylko zakładasz, i jak to sprawdzić.” (2 linie z wielokropkiem na mac-wide, jak dotąd). `tutorPerspectiveDefault` nie ma odpowiednika w prototypie. Wygląd kart bez zmian.

| Tutor | Styl (było → jest) |
| --- | --- |
| Leonardo da Vinci | Kreatywne odkrywanie → Wynalazca |
| Maria Skłodowska-Curie | Dokładne wyjaśnienia → Badaczka |
| Sherlock Holmes | Logiczne myślenie → Detektyw |
| Kleopatra | Pewne rozmowy → Władczyni-strateg |
| Mikołaj Kopernik | Rozmowy oparte na pytaniach → Inna perspektywa |
| Ada Lovelace | Logiczne rozmowy → Dwa głosy |
| Konfucjusz | Rozmowy pełne refleksji → Nauczyciel charakteru |
| Jane Austen | Rozmowy o życiu → Obserwatorka |
| William Shakespeare | Kreatywne opowieści → Namiętności |
| Amelia Earhart | Odkrywczyni (bez zmian; opis bez zmian) |
| Robin Hood | Przygodowe rozmowy → Banita-obrońca |
| Dorotka z Krainy Oz | Codzienne rozmowy → Zdrowy rozsądek |

### Decyzje wizualne i uzasadnienie

1. **Ekran startowy na mac-wide w dwóch kolumnach (opis | wybór).** Wszystkie 31 języków, wyjaśnienie i „Dalej” mieszczą się na 900 px bez przewijania; uczeń czyta, czego dotyczy wybór, i od razu widzi swój język (wzorzec Asystenta ustawień macOS).
2. **Sekcja „Z ustawień systemu” nad „Wszystkimi językami”.** Pokazuje, skąd wziął się wstępny wybór, i daje jedno kliknięcie dla najczęstszego przypadku, a uczeń z Makiem w innym języku od razu wie, że wybór można zmienić (wzorzec Airbnb „Sugerowane języki”, Apple „Preferowane języki”).
3. **Nazwy we własnym języku i atrybut `lang` przy każdej pozycji.** Uczeń szuka swojego języka po jego nazwie, nie po nazwie w obcym języku; `lang` daje poprawną wymowę czytnika ekranu i właściwy krój dla 8 pism. Autonimy jak w macOS (`简体中文`, `繁體中文`, `Português (Brasil)` / `(Portugal)`).
4. **Karta „Język nauki” z flagami US/UK, w przerywanej ramce.** Najważniejsze rozróżnienie briefu jest widoczne na pierwszym ekranie, a inna oprawa (informacja, nie opcja) nie pozwala pomylić jej z wyborem języka.
5. **Natychmiastowa zmiana tekstów ekranu.** Wybór Deutsch od razu przepisuje tytuł, opis, kartę, etykiety i przycisk; uczeń widzi skutek, zanim naciśnie „Dalej”.
6. **Telefony: jedna kolumna, „Dalej” w przyklejonej stopce z rozmyciem tła.** Lista 2 × 48 px przewija się pionowo, a główna akcja jest zawsze w zasięgu kciuka.
7. **W pasku rozmowy jasna karta z globem obok beżowych pigułek nauki.** Dwa elementy różnią się materiałem (karton vs beż), ikoną (glob vs flaga/fala) i treścią (`Polski` vs `English US`), więc „język aplikacji” nie miesza się z „językiem nauki” nawet na 360 px. Glob zamiast ikony „Przetłumacz”, żeby wybór języka nie wyglądał jak akcja tłumaczenia.
8. **Lista jako popover, także na telefonie (bez arkusza).** Zgodnie z regułą R7-RC2 (§5.4) wszystkie menu VirtualTutor otwierają się pod wyzwalaczem; na telefonie lista ma szerokość kolumny i przewija się pionowo wewnątrz.
9. **Pozycja listy = `menuitem` + `aria-current`.** Wybór jest jednorazową akcją (brief §3.3): lista zamyka się, fokus wraca do wyzwalacza; zaznaczenie bieżącego to informacja, nie przełącznik.
10. **Ruch:** tła i ramki 150 ms, chevron 180 ms `cubic-bezier(.2,.8,.2,1)`; `prefers-reduced-motion` wyłącza przejścia; `mode=capture` jest statyczny.

### Ograniczenia prototypu (nie zmieniają kontraktu)

- Teksty ekranu startowego są w prototypie dla pl i de. Inny wybór zaznacza pozycję, teksty zostają w ostatnim przygotowanym języku. Aplikacja używa ARB wybranego języka.
- Wybór w pasku rozmowy zmienia w prototypie tylko etykietę wyzwalacza; ekrany prototypu zostają po polsku (brief §3, poza zakresem). „Dalej” prowadzi do polskiego `welcome`.
- Zapis systemowym językiem aplikacji macOS i menu systemowe po ponownym uruchomieniu nie mają odpowiednika w UI (brief §2).

### Etykiety rewizji

`revision_id` w manifeście, komentarz rewizji w `index.html`, nagłówek katalogu, `responsive-spec.md`, README.


## Poprzednia rewizja: R12-RC3

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R12-RC3` · **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R12-RC2` · **Status:** zaakceptowana.
- **Brief:** `VT-DESIGNER-BRIEF-014` (szybkie pierwsze otwarcie). Bramka pytań: „Brak pytań”.

## R12-RC3 (względem R12-RC2) - sposób ładowania i noindex

Zmiana wyłącznie sposobu ładowania i `noindex`. **Brak dodanych, zmienionych i usuniętych ID** (`id_migrations: []`). Wygląd, treść, logika, stany, fixture, katalog i strona WWW bez zmian.

1. **Zdjęcia tutorów raz, w osobnych plikach.** 12 zdjęć w `assets/tutors/<tutor>.webp` (curie, davinci, sherlock, cleopatra, copernicus, lovelace, confucius, austen, shakespeare, earhart, robinhood, dorothy), każde raz w paczce. `index.html` i `catalog.html` odwołują się do tych samych plików (wcześniej: 12 PNG 384 px wklejonych dwa razy w `index.html`, osobne WebP 288 px na stronie WWW i kolejne kopie PNG w katalogu).
2. **Rozdzielczość 296 × 296 px.** Największy rozmiar wyświetlania zdjęcia to kafel tutora na mac-wide: 120 × 148 px z `object-fit: cover` (kwadratowe zdjęcie skalowane do 148 px), × 2 = 296 px. Pozostałe: powitanie 124 px, strona WWW 118 px (wachlarz), 112 px (karta), 84 px i 64 px, nagłówek rozmowy 42 px. Źródło: PNG 384 px z R12-RC2, zmniejszone i zapisane jako WebP (jakość 0,9), 11-27 KB na zdjęcie.
3. **Jedno pobranie `index.html` w podglądzie.** Ramka podglądu otwiera ten sam adres co strona, a parametry capture przekazuje po `#` (`index.html#mode=capture&state=…&target=…`). Ten sam adres = ta sama pozycja w pamięci podręcznej przeglądarki, więc ramka nie pobiera pliku drugi raz (GitHub Pages: `cache-control: max-age=600`). Dokument przyjmuje parametry capture z `?` (jak dotąd) albo, gdy `?` jest pusty, z `#mode=capture&…`. `VirtualTutorPrototype.go()` aktualizuje adres w tej samej postaci, w jakiej dokument został otwarty.
4. **Runtime nie pobiera własnego `index.html` ponownie.** Runtime komponentów po starcie pobierał `location.href`, żeby odświeżyć szablon (narzędzie edycji). Szablon jest już w dokumencie, więc `window.__resources = {}` w `<head>` wyłącza to pobranie. Pozostałe ścieżki runtime bez zmian (brak zasobów w `__resources` = zachowanie domyślne).
5. **`<meta name="robots" content="noindex">`** w `<head>` `index.html` i `catalog.html`.
6. **Kontrakt capture bez zmian:** `index.html?mode=capture&state=…&target=…` otwarty bezpośrednio działa jak w R12-RC2; zdjęcia ładowane z `assets/tutors/` (ten sam origin), `data-prototype-ready` czeka na ich wczytanie jak dotąd.
7. **Strona WWW:** treść i wygląd bez zmian; `<img src>` w bloku `vt-landing` wskazują `assets/tutors/*.webp`. Publikując blok na innej stronie, trzeba skopiować też katalog `assets/tutors/`.
8. **Uwaga o bazie:** R12-RC3 zawiera zmianę tła ekranu szkolenia wprowadzoną w R12-RC2 na prośbę Użytkownika (domyślne tło obszaru rozmowy, zielony tylko panel nagrywania i wpisywania). Jeśli opublikowana R12-RC2 jej nie miała, to jedyna różnica wyglądu względem publikacji.
9. **Etykiety rewizji:** `revision_id`, komentarz rewizji w `index.html`, nagłówek katalogu, `responsive-spec.md`, README.

## Poprzednia rewizja: R12-RC2

- **Brief:** `VT-DESIGNER-BRIEF-013` (szybkie przełączanie stanów).

## R12-RC2 (względem R12-RC1) - przełączanie stanów w podglądzie

Zmiana wyłącznie mechanizmu przełączania w podglądzie (`index.html` bez parametrów i `mode=user_preview`). **Brak dodanych, zmienionych i usuniętych ID** (`id_migrations: []`). Wygląd, treść, logika, stany, fixture, katalog i strona WWW bez zmian.

1. **Ramka podglądu ładuje `index.html` raz.** Adres ramki (`src`) ustala się przy pierwszym wyborze i potem się nie zmienia. Wybór stanu z listy, strzałki ← → (przyciski i klawiatura) i zmiana profilu wywołują w już załadowanym dokumencie `VirtualTutorPrototype.go(state_id, target_id)`.
2. **`VirtualTutorPrototype.go(state_id, target_id)`** (nowa metoda API dokumentu capture): ustawia target (`targets[].width × height`), zeruje przewinięcia i fokus, a następnie wykonuje tę samą ścieżkę co świeże otwarcie adresu capture (`debugApply`: stan początkowy komponentu + dane fixture, zatrzymanie timerów, `markReady`). Adres ramki jest aktualizowany przez `history.replaceState` na `?mode=capture&state=…&target=…` (bez nawigacji). Gdy pary stan + target nie da się przełączyć (np. stan niedostępny dla targetu), podgląd wraca do dotychczasowego przeładowania ramki.
3. **Kontrakt capture bez zmian:** bezpośrednie otwarcie `index.html?mode=capture&state=…&target=…` działa jak w R12-RC1 (`go` nie jest wywoływane; samodzielny dokument, jeden `element.product-work-surface` z `data-prototype-ready="true"`, bez narzędzi podglądu).
4. **Ruch na żywo w podglądzie:** po każdym przełączeniu, gdy stan jest gotowy, podgląd wznawia animacje nieskończone (`setMotionFrame(null)`), jak dotąd po załadowaniu ramki.
5. **Tło ekranu szkolenia (na prośbę Użytkownika, 2026-11-16):** obszar rozmowy i karta „Ćwiczysz zdanie” w trybie szkolenia mają domyślne tło jak w zwykłej rozmowie (było zielone #E8F1E9). Zielone tło zostaje tylko w panelu nagrywania i wpisywania wiadomości. Elementy, ID i treść bez zmian.
6. **Etykiety rewizji:** `revision_id` w manifeście, komentarz rewizji w `index.html`, nagłówek katalogu, `responsive-spec.md`, README.

## Poprzednia rewizja: R12-RC1

- **Brief:** `VT-DESIGNER-BRIEF-012` i uwagi Lidera `VT-DESIGNER-BRIEF-012-answers.md`, `VT-DESIGNER-BRIEF-012-answers-2.md`.

## R12-RC1 (względem R11-RC11) - wygląd Porcelana

Decyzja Użytkownika: po kierunkach 1a Nokturn, 1c Aura i propozycjach kolorów wybrany **4a Porcelana** (R12 Jasne premium.dc.html), „zmień tylko wygląd, nie logikę”. Wersje Nokturn i Aura są zachowane osobno (`…-R12-RC1-nokturn.zip`, `…-R12-RC1-aura.zip`).

Logika, przepływy, stany (93), teksty (poza tabelą B i listą tutorów), elementy i ich kolejność są bez zmian. Karta korekty jak w RC11: tytuł-przełącznik, „Say “…”” (tylko poprawna forma), wyjaśnienie, „Odsłuchaj komunikat korekty”, „Potrenuj z tutorem”.

1. **Paleta:** papier #F4EFE6 (tło), karton #FDFBF7 (karty), linie #E1D8C8 / #D9CFBD, tekst atrament #1D1A16, potem #57524A i #6A645A. Akcje główne: atrament z połyskiem (gradient #2D2924 → #14120F, jasna krawędź u góry). Złocenie (#9C7633 → #F3E2B3 → #A8813C) na ramach portretów i krążku mikrofonu. Korekta i akcent: cynober #9A3413 / #B8401A. Tłumaczenie: butelkowa zieleń #24543F. Błąd: #B3261E. Flagi i światła okna bez zmian.
2. **Materiał i światło:** tło z delikatnym ziarnem papieru i miękkim światłem okna z lewej-góry. Karty (kafle tutorów, dymki tutora, dock, lista głosów) jak wytłoczone w grubym kartonie: jasna krawędź u góry, linia 1 px, cień 1 px pod krawędzią i miękki cień w odcieniu brązu.
3. **Portrety:** na liście tutorów łukowa rama (zaokrąglona góra, 120 × 148 px na mac-wide, 72 × 88 px na telefonach) ze złotym obramowaniem i cieniem.
4. **Lista tutorów (uwaga Użytkownika):** opis osobowości ma zawsze zarezerwowane 3 wiersze (min. 4,5 em przy interlinii 1,5) na wszystkich targetach, więc plakietka stylu i przyciski „Zacznij rozmowę” są na tej samej wysokości. Dłuższy tekst (de/fi/ru) może zająć więcej wierszy - nie jest ucinany.
5. **Typografia:** Instrument Serif 400 (nagłówki od 20 px, imiona tutorów 24 px, skala ×1,35 względem RC11), Instrument Sans 400-700 (interfejs, rozmowa). Cyrylica: Onest jako osadzony krój zapasowy. OFL, `data:` WOFF2. Bez kursywy.
6. **„Odsłuchaj” i „Przetłumacz”:** 40 px wysokości, ikona 20 px w krążku 28 px (atrament = dźwięk, butelkowa = tłumaczenie), etykieta 14 px, jasna pigułka z linią i cieniem. Dotyczy wszystkich instancji, także listy głosów.
7. **Karta korekty:** pieczęć cynobru (krążek 30 px z ikoną) przy tytule, miękki cień w kolorze cynobru.
8. **Dock wpisywania:** osobna wytłoczona karta z zaokrągleniem 24 px i marginesem od krawędzi; mikrofon w atramencie ze złotym krążkiem.
9. **Plakietki jakości:** Premium atrament ze złotym napisem (#1D1A16 / #F3E2B3), Rozszerzony jasny (#ECE5D8 / #1D1A16), Podstawowy tylko ramka. Callout „Pobierz głosy wysokiej jakości” na złotawym tle z ramką #E4CF9F.
10. **Poprawki po uwagach Użytkownika (zgodność z wizualizacją 4a):** nagłówki znów wyśrodkowane jak w RC11 (np. „Ucz się języka, po prostu rozmawiając”); znak VIRTUALTUTOR w Instrument Serif; kroki kreatora w jednej wytłoczonej pigułce, bieżący krok w atramencie ze złotym numerem, ukończone z zieloną butelkową kropką; nieaktywne „Wyślij” jasne (#ECE5D8) zamiast przygaszonego atramentu. Porównanie położenia elementów RC11 vs R12 (92 stany × mac-wide i iphone-16): poza celowo większymi przyciskami „Odsłuchaj”/„Przetłumacz” i węższym krojem żadnych przesunięć układu.
11. **Przyciski w złocie z połyskiem (decyzja Użytkownika, wariant 5e):** przyciski główne („Zacznij rozmowę”, „Dalej”, „Ten głos mi odpowiada”, „Wyślij”, mikrofon, potwierdzenia w oknach), bieżący krok kreatora i plakietka Premium mają złoto metaliczne: jaśniejszy środek #F8E8B6 przechodzi w ciemniejsze boki #B4873B (gradient poziomy), na to pas połysku w górnej połowie i lekkie przyciemnienie u dołu; obrys #A8813C, jasna krawędź u góry, ciepły cień. Tekst #1D1A16 (kontrast ok. 9:1). Krążki „Odsłuchaj”: złota kula (gradient radialny z jasnym odblaskiem). Krążek mikrofonu na złotym przycisku: atrament z gradientem radialnym i złota ikona #F3E2B3 (bez złota na złocie). Nagrywanie: przycisk czerwony #B3261E ze złotą kulą. Nagrywanie: czerwień metaliczna w tym samym stylu co złoto (jaśniejszy środek #C63A2D, ciemniejsze boki #8A1A14, pas połysku, obrys #7A1510, ciepły cień), biały napis z delikatnym cieniem; krążek atramentowy z gradientem radialnym i złotą ikoną stop, jak w złotym przycisku. Hover na złocie: jaśniejsze złoto (#FFF3CC w środku, #C39648 na bokach) i mocniejszy cień, napis dalej atramentowy - przycisk nie ciemnieje. Złote są też „Rozpocznij sprawdzanie mikrofonu”, „Sprawdź rozpoznawanie mowy”, „Nagraj ponownie”, „Otwórz ustawienia głosów”, zapis pól profilu, potwierdzenia w oknach oraz przyciski główne strony WWW. Katalog komponentów (primary-cta, mic-control, replay-button, voice-quality-badge, onboarding-stepper, chat-send, potwierdzenia) pokazuje te same kolory co aplikacja.
12. **Amelia Earhart:** portret ten sam co w aplikacji.

## Poprawki po uwagach Lidera (2026-11-15)

Użytkownik potwierdził: wszystkie uwagi wprowadzić tak, jak chce Lider.

1. **„Dorotka z Krainy Oz”** przywrócona wszędzie (nazwa, powitanie PL, `aria-label`, karta WWW), jak `tutorNameDorothyOfOz` w `app_pl.arb`.
2. **Amelia Earhart - teksty z aplikacji:** styl „Odkrywczyni” (`tutorStyleAmeliaEarhart`), opis „Pyta, gdzie kończy się Twoja mapa - pomaga dobrze się przygotować i odważyć na nieznane.” (`tutorPerspectiveAmeliaEarhart`), powitanie EN = `tutorGreeting.amelia-earhart.0` skrócone jak u pozostałych tutorów (pierwszy akapit + pytanie), PL = tłumaczenie tego powitania. Przykładowy błąd jak w RC11 (bez zmian).
3. **Interlinia nagłówków ≥ 1,4** (VT-I18N-TYPOGRAPHY-STANDARD-001): 12 nagłówków w aplikacji i 14 w katalogu (było 1,08), nagłówek powitania (było 1,15), na stronie WWW `.vtl-h2` (1,12), `h3` (1,3), wariant pisowni (1,25).
4. **Kontrast na stronie WWW:** tekst w kolorze `--vtl-primary` był złoty (ok. 1,7:1); `--vtl-primary` wraca do atramentu #1D1A16 (ok. 16:1). Złote są wyłącznie tła przycisków (napis atramentowy, ok. 15:1 w środku złota i 6:1 na bokach).
5. **Pisma 31 języków:** łańcuchy krojów zastępczych macOS w stosach `font-family` oraz reguły `[lang|=…]` dla el, vi, ja, zh, zh-Hant, ko, th, hi: w tych językach cały tekst używa kroju systemowego (bez mieszania glifów Instrument i systemowych w jednym słowie), nagłówki 500, th/hi interlinia 1,6. Teksty z `lang="en"` zostają w Instrument. Sprawdzone w prototypie (tymczasowe wstawienie przykładowych zdań): nagłówek powitania, karta korekty i dock w el, vi, ja, th, hi - wysokość wierszy i waga spójne, brak nachodzenia znaków. Szczegóły w `responsive-spec.md`.
6. **Plakietka jakości:** wartości w `index.html` jak w katalogu (Premium złoto, Rozszerzony #F1EBE0 / #CFC3AD / #38332A, Podstawowy ramka #A39B8B).
7. **Strona WWW:** atrapy „Odsłuchaj”, „Przetłumacz”, „Potrenuj z tutorem” w podglądzie rozmowy: 40 px, ikona 20 px w krążku 28 px (złota kula, tłumaczenie butelkowa), etykieta 14 px - jak w aplikacji. W katalogu ikona `replay-button` 20 px (było 16 px).
8. **README i katalog** zaktualizowane (stan paczki, kroje, pisma, Amelia).
9. **Kontrola** na 5 profilach - wynik w README.

## Lista tutorów (decyzja Użytkownika po RC1, lista z briefu 012)

- **Alicja z Krainy Czarów → Amelia Earhart** (id 9, ta sama pozycja i płeć). Teksty z aplikacji (patrz „Poprawki po uwagach Lidera”, p. 2). ID: `photo-alice` → `photo-earhart`, `landing-tutor-alice` → `landing-tutor-earhart` (`id_migrations`).
- **„Dorotka z Krainy Oz”** bez zmian względem RC11.

## Tabela B - ID i teksty bez nazwy języka (`id_migrations`)

| RC11 | R12-RC1 |
| --- | --- |
| `chat-polish-names-notice` | `chat-names-notice` |
| `chat-polish-names-notice-toggle` | `chat-names-notice-toggle` |
| `dialect-note-polish` | `dialect-note-explanation` |
| `polish-explanation` (data-ui-part, katalog) | `learner-language-explanation` |
| `cat-polish-names-notice` (katalog) | `cat-names-notice` |
| `corrPolish`, `dialPolish` | `corrExplanation`, `dialExplanation` |

Teksty: „Translation to Polish” → „Translation”, „Tłumaczenie na polski” → „Tłumaczenie”. Nota o imionach: „I may not recognise names or place names in your language correctly.” / „Mogę nie rozpoznać poprawnie imion ani nazw miejsc w Twoim języku.” (dalsza część noty bez zmian). Pozostałe ID bez zmian.

---

# Historia

## Rewizja R11-RC11

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R11-RC11` · **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R11-RC10` · **Status:** kandydat do odbioru, niezaakceptowany.
- **Brief:** `VT-DESIGNER-BRIEF-011` (jakość głosów na liście wyboru głosu). Bramka §4: ocena propozycji Lidera i 4 pytania; odpowiedzi Lidera `VT-DESIGNER-BRIEF-011-answers.md` (03.11.2026) z decyzją Użytkownika: wybór głosu Podstawowego wymaga zgody.

## R11-RC11 (względem R11-RC10) - jakość głosów

1. **Jakość mowy przy każdym głosie** (`voice-quality-badge`): jeden zestaw nazw **Premium / Rozszerzony / Podstawowy** w wierszach, w grupie do pobrania i w `voice-download-callout`. Plakietka bez ikony (ikona słupków sugerowała głośność; uwaga Użytkownika 03.11), z nazwą dostępną „Jakość mowy: …”. Premium i Rozszerzony wypełnione w kolorze aplikacji, Podstawowy neutralny, tylko obramowanie. Bez opisu w każdym wierszu (uwaga Użytkownika 03.11: powtarzany opis „Naturalne brzmienie” przy każdym głosie). Znaczenie plakietek wyjaśnia raz opis nad listą (p. 8). Wiersz: imię i plakietka, maks. 2 linie na wąskich ekranach.
2. **Nazwa bez przyrostka jakości:** „Daniel (Enhanced)” jest pokazywany jako „Daniel” z plakietką Rozszerzony. Dwie jakości tego samego głosu to dwa wiersze (`uk-m-daniel`, `uk-m-daniel-enhanced`).
3. **Kolejność w grupie:** Premium, Rozszerzony, Podstawowy (wcześniej bez rankingu). Grupy i ich kolejność bez zmian.
4. **Grupa „Do pobrania w ustawieniach macOS”** na końcu listy, w tym samym obszarze przewijania: znane lepsze głosy (Premium, Rozszerzony) danej odmiany i płci, których nie ma zainstalowanych. Źródło: lista znanych głosów w aplikacji (`KNOWN_BETTER_VOICES`); porównanie po imieniu i jakości. Widoczna zawsze, także gdy użytkownik ma już dobry głos; znika, gdy wszystkie znane lepsze głosy są zainstalowane. Wiersze bez wyboru i bez Odsłuchaj; nota grupy z akcją „Pokaż jak”.
5. **Zgoda na głos Podstawowy** (`voice-basic-consent`), pod listą, poza obszarem listy (odpowiedź 1). Po zaznaczeniu głosu Podstawowego: „{imię} to głos Podstawowy i może brzmieć mniej naturalnie. Tak brzmią podstawowe głosy macOS, to nie zależy od aplikacji. Lepsze głosy pobierzesz bezpłatnie w ustawieniach macOS.” Pole „Wybieram głos Podstawowy” i link „Jak pobrać lepszy głos”. Dopóki pole nie jest zaznaczone, `voice-confirm` ma `aria-disabled="true"` (krycie 0,45), a kliknięcie przenosi fokus na pole. Zgoda dotyczy bieżącego wyboru: zaznaczenie innego głosu ją kasuje. Przy głosie Premium lub Rozszerzonym nie ma zgody. Dotyczy kreatora i zmiany głosu z rozmowy.
6. **„Pokaż jak” i „Jak pobrać lepszy głos”** rozwijają istniejący `voice-download-callout`, przewijają listę na górę i przenoszą fokus na nagłówek calloutu.
7. **Treść `voice-download-callout`:** „Standardowe” → „Podstawowe”; „Ustawieniach systemowych” w podpowiedzi → „ustawieniach macOS”; krok 3: „Znajdź głos Premium albo Rozszerzony i kliknij przy nim niebieską chmurkę pobierania. Ikoną odtwarzania odsłuchasz przykład.”; nowy akapit `voice-settings-quality-names`: w ustawieniach macOS jakość może być opisana w języku systemu (Rozszerzony = Enhanced, Premium = Premium, Podstawowy bez dopisku).
8. **Opis listy** (`voice-source-note`): „Plakietka przy głosie to jakość mowy: Premium i Rozszerzony brzmią naturalnie, Podstawowy słabo, komputerowo. Lista pokazuje głosy zainstalowane na tym Macu, więc jakość zależy od nich, a nie od aplikacji.” (wcześniej „… nie jest to ocena jakości …”, sprzeczne z oznaczeniem jakości).
9. **Bez długiego myślnika** w tekstach ekranów wyboru głosu: kicker „GŁOS KOBIECY - ENGLISH US”, `voice-list-empty`, podpowiedź calloutu, opis listy. Pozostałe ekrany: sekcja „Długi myślnik” niżej.
10. **Poprawka:** zatwierdzenie głosu z grupy drugiej odmiany (np. UK w kreatorze US) nie działało, bo `wConfirmVoice` szukał głosu tylko w odmianie i innych akcentach. Teraz szuka wśród wszystkich głosów listy.
11. **Dane fixture:** głos ma `q` (`premium` | `enhanced` | `default`); `appConfig.voices` zapisuje `{ id, name, q }`. Nowe pole stanu `voiceInventory` (opcjonalne) zastępuje zainstalowane głosy prototypu: `{ US:{F,M}, UK:{F,M}, OTHER:{F,M} }`. Nowe pole kreatora `basicConsentId`.
12. **Ikony:** `vt-cloud-download` (wiersz do pobrania), `vt-check` (pole zgody).

### Stany
| `state_id` | Zmiana |
| --- | --- |
| `wizard-voice-f` | zmieniony: mieszanka jakości (Rozszerzony, Podstawowy, Premium w UK), grupa do pobrania (Ava Premium, Zoe Premium, Samantha Rozszerzony) |
| `wizard-voice-m` | zmieniony: plakietki; zaznaczony Evan (Rozszerzony), bez zgody |
| `wizard-voice-change-only` | zmieniony: plakietki; zaznaczona Ava (Rozszerzony), bez zgody |
| `wizard-voice-change-only-selected` | zmieniony: zaznaczona Samantha (Podstawowy) → zgoda niezaznaczona, `voice-confirm` zablokowany |
| `wizard-voice-sample-playing`, `wizard-voice-sample-error` | zmienione tylko wizualnie (plakietki; w `sample-playing` Samantha → zgoda widoczna) |
| `wizard-voice-basic-only` | **nowy**: wyłącznie głosy Podstawowe (US: Samantha, Nicky; UK: Martha; inne akcenty: Charlotte, Tessa), grupa do pobrania z 7 głosami |
| `wizard-voice-quality-mixed` | **nowy**: English UK, głos męski: Jamie (Premium), Daniel (Rozszerzony), Oliver (Rozszerzony), Daniel (Podstawowy), Arthur, Graham; do pobrania: Jamie Rozszerzony, Arthur Rozszerzony |
| `wizard-voice-basic-selected` | **nowy**: po wyborze głosu Podstawowego (Samantha), zgoda niezaznaczona, CTA zablokowane |
| `wizard-voice-basic-consented` | **nowy**: zgoda zaznaczona, CTA aktywne |
| `wizard-voice-premium-installed` | **nowy**: zainstalowana i zaznaczona Ava (Premium); grupa do pobrania nadal widoczna (Zoe Premium, Samantha Rozszerzony) |
| `wizard-voice-all-better-installed` | **nowy**: wszystkie znane lepsze głosy US F zainstalowane, grupy do pobrania nie ma |
| `wizard-voice-unavailable-*` | treść bez zmian; dziedziczą plakietki w liście zamienników i nowe teksty calloutu (wspólny szablon) |

Stany: 86 → **92** (manifest: 93 wpisy z `catalog`); fixtures: 86 → 92.

### ID
- **Dodane `component_id` (katalog 48 → 51):** `voice-quality-badge` [`premium`|`enhanced`|`default`], `voice-download-option` [`premium`|`enhanced`], `voice-basic-consent` [`unchecked`|`checked`].
- **Dodane `element_id`:** `voice-group-heading-download`, `voice-download-group-note`, `voice-download-group-howto`, `voice-download-option-{id}`, `voice-download-option-{id}-name`, `voice-download-option-{id}-quality`, `voice-basic-consent`, `voice-basic-consent-text`, `voice-basic-consent-check`, `voice-basic-consent-howto`, `voice-settings-quality-names`; nowe wiersze głosów `voice-option-uk-m-daniel-enhanced`, `voice-option-uk-m-jamie`, `voice-option-us-f-ava-premium`, `voice-option-us-f-zoe-premium`, `voice-option-us-f-samantha-enhanced` (dane fixture).
- **Zmienione (ID bez zmian):** `voice-option-{id}-quality` - teraz plakietka jakości (`voice-quality-badge`), zawsze widoczna (w RC10 nieużywana etykieta akcentu); `voice-option-{id}-name` - `span` zamiast `div`; `voice-confirm` - `data-state` `enabled`|`disabled` i `aria-disabled`.
- **Chronione, bez zmian:** `voice-list-scroll`, `voice-option-{id}`, `voice-add-voices` (`voice-download-callout`), `voice-option-{id}-preview` (Odsłuchaj), geometria listy.
- **Usunięte:** brak. `id_migrations: []`.

### Instancje akcji (interactions)
| `element_id` | `component_id[wariant]` | `action` | `expected_effect` |
| --- | --- | --- | --- |
| `voice-basic-consent-check` | `voice-basic-consent` | przełącz | `aria-checked` true/false; `voice-confirm` `enabled`/`disabled` |
| `voice-basic-consent-howto` | `voice-basic-consent` | pokaż instrukcję | `voice-add-voices` `open`, lista przewinięta na górę, fokus na `voice-add-voices-toggle` |
| `voice-download-group-howto` | nota grupy do pobrania | pokaż instrukcję | jw. |
| `voice-confirm` (zablokowany) | `primary-cta` | kliknięcie | brak zapisu; fokus na `voice-basic-consent-check` |
| `voice-option-{id}` | `voice-option` | wybór | jak w RC10; dodatkowo kasuje zgodę, gdy wybrano inny głos |
| `voice-download-option-{id}` | `voice-download-option` | brak | - |

### Długi myślnik (odpowiedzi Lidera 2, p. 4)
Decyzja Użytkownika: w tekstach widocznych dla użytkownika nie ma „—”. Zamiana „—” → „-” we wszystkich tekstach ekranów prototypu (`index.html`, `assets/fixtures.json`) i w przykładach produktu w `catalog.html`. Komentarze w kodzie, struktura, ID i pozostała treść bez zmian. Proza dokumentacyjna katalogu i puste komórki tabel katalogu („—”) bez zmian.

| Miejsce | Było | Jest |
| --- | --- | --- |
| `welcome` | „… z osobistym tutorem —<br>bez lekcji, testów i presji.” | „… z osobistym tutorem -<br>bez lekcji, testów i presji.” |
| `characters-select` | „Każda osoba prowadzi rozmowę na swój sposób — wybierz tę, …” | „… na swój sposób - wybierz tę, …” |
| opisy 12 tutorów (`tutor-card`, strona WWW `landing-tutor-*`, `landing-app-preview`) | „Cierpliwa i wspierająca — spokojnie …” itd. | „Cierpliwa i wspierająca - spokojnie …” itd. (12 opisów) |
| `wizard-mic-intro` | „To jedyny test mikrofonu — dotyczy obu wariantów językowych.” | „… mikrofonu - dotyczy …” |
| `wizard-mic-*` (ciche nagranie) | „Nagranie jest zbyt ciche — mów trochę głośniej” | „Nagranie jest zbyt ciche - mów trochę głośniej” |
| `wizard-mic-result` CTA | „Sprawdź rozpoznawanie mowy — English US” | „Sprawdź rozpoznawanie mowy - English US” |
| `wizard-stt-*` kicker | „ROZPOZNAWANIE MOWY — …”, „SŁUCHAM — …” | „ROZPOZNAWANIE MOWY - …”, „SŁUCHAM - …” |
| `voice-unavailable-heading` | „Brak na Twoim komputerze głosu kobiecego — English US” | „… kobiecego - English US” |
| `wizard-summary`, `variant-gate` (etykiety listy) | „Rozpoznawanie mowy — English US”, „Głos kobiecy — …”, „Głos męski — …” | „Rozpoznawanie mowy - English US”, „Głos kobiecy - …”, „Głos męski - …” |
| `wizard-summary` tytuł i podtytuł | „Konfiguracja gotowa — English US”; „… brakujące elementy — reszta …”; „Sprawdź poniższe elementy — wszystko …” | „Konfiguracja gotowa - English US”; „… elementy - reszta …”; „… elementy - wszystko …” |
| `profile-level` (legenda poziomów) | „… a nie jej temat — o każdym …”; „Beginner — …”, „Elementary — …”, „Intermediate — …”, „Advanced — …” | „… temat - o każdym …”; „Beginner - …” itd. |
| kompozytor (podpowiedzi) | „Mów teraz — naciśnij ■, gdy skończysz.”; „Sprawdź tekst przed wysłaniem — możesz …”; „Naciśnij mikrofon i mów — albo wpisz …” | „Mów teraz - naciśnij …”; „… wysłaniem - możesz …”; „… i mów - albo wpisz …” (także strona WWW) |
| kompozytor (błąd) | „Wiadomość jest za długa — skróć ją” | „Wiadomość jest za długa - skróć ją” |
| `time-left-indicator[unknown]` | „Zostało dziś: —” | „Zostało dziś: -” |
| profil (`chat-profile-popover`), brak wartości | „—” | „-” |
| karta wymowy US/UK | „To ta sama barwa — różni się tylko pisownia.” | „To ta sama barwa - różni się tylko pisownia.” |
| wyjaśnienie poprawki | „„Agree” to czasownik — nie potrzebuje „am” …” | „… czasownik - nie potrzebuje …” |
| rozmowa (fixture, tutor EN i tłumaczenie PL) | „… before a change is accepted — the architecture …” / „… zostanie przyjęta — architekturę …” | „… accepted - the architecture …” / „… przyjęta - architekturę …” |
| fixture `variant-gate` (UK) | „Rozpoznawanie mowy — English UK”, „Głos kobiecy — English UK”, „Głos męski — English UK” | z „-” |
| strona WWW `landing` | „… porozmawiasz — i o czym.”; „… obok rozmowy — nie zamiast niej.”; „… wybranym głosem — możesz …”; „… w App Store — to jednorazowe.”; „… głosem — pisać możesz od razu.”; „… mowy — opcjonalnie, …”; „… ich treści — przechowuje …”; „… urządzenia — skrótu, …” | „-” w tych samych miejscach |
| chrom podglądu | `title` ramki „VirtualTutor — podgląd produktu”; placeholder „Uwagi do tego stanu — zapis automatyczny”; lista stanów „— wybierz stan —”; komunikat startowy „… — plik musi leżeć obok index.html …” | „-” w tych samych miejscach |
| `catalog.html` (przykłady) | te same teksty produktu (opisy tutorów, podpowiedzi kompozytora, etykiety kroków, „Zostało dziś: —”, przykład tutora EN) | z „-” |

Uwaga: tytuł i opis strony WWW w szablonie publikacji (`README.md`, „VirtualTutor — rozmowy po angielsku …”) nie są tekstem ekranu prototypu i zostały bez zmian; do decyzji przy publikacji.

### Odpowiedzi Lidera 2 (03.11.2026)
- Wysokość listy: prototyp 368 px bez zmian, przykład w katalogu (338 px) bez zmian; 338 px to świadoma różnica aplikacji.
- `KNOWN_BETTER_VOICES`: przykładowe głosy wystarczają; bez zmian.
- D3 strony WWW: `accepted`; bez zmian.

---

# changelog — VT-VIRTUALTUTOR-PROTOTYPE-R11-RC10 (historia)

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R11-RC10` · **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R11-RC9` · **Status:** kandydat do odbioru, niezaakceptowany.
- **Brief:** `VT-DESIGNER-BRIEF-010` (aktualizacja 26.10.2026: pierwsza wersja 1.0.0, bez „beta”) — publiczna strona WWW do pobrania aplikacji na Maca. Bramka §4: 10 pytań, odpowiedzi Lidera `VT-DESIGNER-BRIEF-010-answers.md` (26.10.2026). D1, D2 `accepted`; **D3 `accepted`** (kolejność sekcji i podgląd w oknie Maca).

## R11-RC10 (względem R11-RC9) — strona WWW `landing`

1. **Nowy ekran `landing`, stan `landing-default`** — cała strona, przewijana. Kolejność po przeglądzie Użytkownika 27.10.2026 (zmienia propozycję D3 z 26.10): nawigacja → hero (12 portretów tutorów, hasło „Rozmawiaj o tym, co Cię ciekawi. Angielski przyjdzie przy okazji.”, pobranie) → ekran rozmowy z objaśnieniami 1–4 → Tutorzy (12 kart) → Co jeszcze potrafi (3 karty z grafikami) → Jak zacząć (4 kroki) → Wersje i pobranie → Prywatność → stopka.
2. **Uwagi Użytkownika z przeglądu (27.10):** portrety tutorów na stronie; przekaz „ciekawa rozmowa + nauka przy okazji”; ekran rozmowy odtworzony według ekranu `chat-*` R11 (Sherlock Holmes jako główna postać, spójna rozmowa o znikającym serze); grafiki funkcji zamiast elementów UI; trening pokazany jako seria podobnych zdań z tą samą poprawką; **brak jakichkolwiek informacji o limitach**; równe portrety w hero.
3. **Kod strony w `index.html`** (brief §7.1): `<style id="vt-landing-style">` (koniec `<head>`) i `<!-- vt-landing:start -->` … `<main id="vt-landing" …>` … `<!-- vt-landing:end -->` (w `<template id="vt-landing-source">` przed `</body>`). Bez skryptu strony.
4. **Izolacja:** selektory wyłącznie `#vt-landing …`; tokeny `--vtl-*` z wartościami R11 (w tym 9 teł `tutor-card`); kroje `VTL Plus Jakarta Sans` i `VTL Lora` (italic) jako `data:`; 12 portretów jako WebP 288 px `data:` (z portretów aplikacji, łącznie ok. 160 KB); `#vt-landing` pozycjonowany absolutnie — marginesy i tło `body` bez wpływu.
5. **Responsywność wyłącznie przez `@container vtl`** (progi 1000 i 600 px) — responsive-spec §5.20.
6. **Wartości do podstawienia:** `[[VT_DOWNLOAD_URL_MAC]]` (2 × href), `[[VT_APP_VERSION]]` (2), `[[VT_DMG_SIZE]]` (3), `[[VT_MIN_MACOS]]` (2).
7. **Treść wg odpowiedzi Lidera 26.10:** pierwsze uruchomienie (zdanie wyjaśnienia, Ustawienia systemowe › Prywatność i ochrona › „Otwórz mimo to”, drobniej macOS 14 i starsze); „Mac z Apple Silicon lub Intel, [[VT_MIN_MACOS]] lub nowszy”; prywatność (DeepSeek, serwer nie zapisuje treści, zbiorcze statystyki 90 dni, historia tylko na Macu, anonimowy identyfikator urządzenia — bez wzmianki o limicie); stopka „© 2026 Tomasz Białobrzeg Cyber IT”. Bez słowa „beta”.
8. **Chrom prototypu:** przełącznik „Aplikacja | Strona WWW”; ten sam wybór profilu; przykłady (1.0.0, 28 MB, macOS 10.15 z `fx-landing-default`) tylko w tekście kopii; kliknięcie pobrania przechwytywane → „Pobranie VirtualTutor.dmg (prototyp: plik nie jest pobierany)”.
9. **Katalog:** sekcja „12 · Strona WWW” (9 komponentów), przykłady wczytywane z `index.html`.

### Stany
| `state_id` | Zmiana |
| --- | --- |
| `landing-default` | **nowy**: ekran `landing`, fixture `fx-landing-default` |
| pozostałe 85 | bez zmian |

Stany: 85 → **86** (manifest: 87 wpisów z `catalog`); fixtures: 85 → 86.

### ID
- **Dodane `component_id` (katalog 39 → 48):** `landing-nav`, `landing-hero`, `landing-app-preview`, `landing-tutor-card`, `landing-feature-card`, `landing-install-step`, `landing-platform-tile` [`available`|`soon`], `landing-privacy`, `landing-footer`.
- **Dodane `element_id` strony (47):** `landing-page`, `landing-nav`, `landing-nav-brand`, `landing-nav-link-tutors`, `landing-nav-link-features`, `landing-nav-link-install`, `landing-nav-download`, `landing-hero`, `landing-hero-tutors`, `landing-hero-download-mac`, `landing-hero-install-link`, `landing-hero-meta`, `landing-showcase`, `landing-app-preview`, `landing-showcase-captions`, `landing-tutors`, `landing-tutor-{curie|davinci|sherlock|cleopatra|copernicus|lovelace|confucius|austen|shakespeare|alice|robinhood|dorothy}` (12), `landing-features`, `landing-feature-training`, `landing-feature-dialect`, `landing-feature-voice`, `landing-install-steps`, `landing-install-step-1` … `-4`, `landing-versions`, `landing-platform-mac`, `landing-download-mac`, `landing-platform-iphone`, `landing-platform-android`, `landing-privacy`, `landing-privacy-model`, `landing-privacy-history`, `landing-privacy-account`, `landing-footer`.
- **Dodane `element_id` chromu (4):** `preview-view-switch`, `preview-view-app`, `preview-view-landing`, `preview-download-notice`.
- **Usunięte / zmienione:** brak. `id_migrations: []`. Wszystkie ID, stany i zachowanie RC9 bez zmian.

### Instancje akcji (interactions)
| `element_id` | `component_id[wariant]` | `action` | `expected_effect` |
| --- | --- | --- | --- |
| `landing-hero-download-mac` | `landing-hero` | pobranie pliku | przeglądarka pobiera `VirtualTutor.dmg` (`[[VT_DOWNLOAD_URL_MAC]]`); w zakładce: `preview-download-notice` |
| `landing-download-mac` | `landing-platform-tile[available]` | pobranie pliku | jw. |
| `landing-platform-iphone`, `landing-platform-android` | `landing-platform-tile[soon]` | brak („Wkrótce”) | — |
| `landing-nav-brand` | `landing-nav` | kotwica | `#vtl-start` |
| `landing-nav-link-tutors` / `-features` / `-install` | `landing-nav` | kotwica | `#vtl-tutorzy` / `#vtl-co-potrafi` / `#vtl-jak-zaczac` |
| `landing-nav-download` | `landing-nav` | kotwica | `#vtl-pobierz` |
| `landing-hero-install-link` | `landing-hero` | kotwica | `#vtl-jak-zaczac` |
| `preview-view-app` / `preview-view-landing` | chrom | wybór widoku | ostatni stan aplikacji / `landing-default` |

---

# changelog — VT-VIRTUALTUTOR-PROTOTYPE-R11-RC9 (historia)

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R11-RC9` · **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R11-RC8` · **Status:** kandydat do odbioru, niezaakceptowany.
- **Brief:** `VT-DESIGNER-BRIEF-009` — dzienny limit czasu rozmowy widoczny w aplikacji. Bramka §4: 6 pytań, odpowiedzi Lidera 24.10.2026. D1–D4 `accepted`; D5 — propozycja Designera przyjęta jako kierunek, forma do oceny Użytkownika w tej paczce.
- **Korekta briefu (odpowiedź Lidera):** „Przetłumacz” korzysta z modelu przez serwer i zużywa limit — przy wyczerpanym limicie jest wyłączone; „Odsłuchaj” działa zawsze (głos systemowy).

## R11-RC9 (względem R11-RC8) — dzienny czas rozmowy

1. **Wskaźnik pozostałego czasu** (`time-left-indicator`, `composer-time-left`): „Zostało dziś: 1 h 52 min” w wierszu pod polem wiadomości, w prawej grupie razem z `composer-char-counter` (`data-part="composer-status"`); podpowiedź po lewej. Grupa zawija się pod podpowiedź, gdy brakuje miejsca. Gdy pole jest ukryte (oczekiwanie na tutora, błąd odpowiedzi), wskaźnik stoi sam pod wierszem trybu. Rozmowa główna i trening; nie w pytaniach o profil ani edycji profilu.
2. **Warianty:** `normal` (12,5/500 `#50565e`), `low` ≤ 10 min (12,5/700 `#8a4b00` + ikona `vt-clock`), `unknown` „Zostało dziś: —” (`#6d7178`, bez wymyślonej wartości i bez animacji), `exhausted` „Zostało dziś: 0 min”. Format: „1 h 20 min”, „45 min”, „mniej niż 1 min”.
3. **Zmiana wartości** wyłącznie po odpowiedzi tutora (prototyp: −3 min na odpowiedź; pierwsza odpowiedź dnia zamienia `unknown` na wartość). Odpowiedź rozpoczęta przed wyczerpaniem zawsze się kończy; po niej stan `exhausted`. Bez odliczania na żywo.
4. **Ogłoszenie „mało czasu”:** `composer-time-announcement` (`role="status"`, wizualnie ukryty) — jednorazowo „Zostało mniej niż 10 minut rozmowy na dziś.” Wskaźnik ma `role="timer"` i nazwę „Pozostały czas rozmowy dzisiaj: …”.
5. **Komunikat** `limit-notice` (`composer-limit-notice`) jako pierwszy element `composer-dock`: `personal-exhausted` „Dzisiejszy czas rozmowy się skończył. Limit odnowi się o północy.” (ikona `vt-moon`), `service-unavailable` „Rozmowy są dziś chwilowo niedostępne z powodu dużego zainteresowania. Spróbuj ponownie jutro.” (ikona `vt-info`; wskaźnik czasu ukryty). `role="status"`, bez akcji.
6. **Blokada przy wyczerpanym limicie** (osobistym i usługi): `chat-send` i `composer-mic-button` wyłączone; `chat-input-field` `aria-disabled="true"`, tło `#f8f5f1`, pole tylko do odczytu (szkic czytelny, do skopiowania, „Wyczyść” działa); podpowiedź ukryta; pigułka trybu i „Zmień temat” `aria-disabled="true"` (reguła RC8: niedostępne, gdy niedostępne jest wysłanie); „Przetłumacz” wyłączone (`aria-disabled="true"`, krycie 0,55), wczytane tłumaczenia widoczne; „Odsłuchaj” działa; historia widoczna.
7. **Limit usługi przy wysyłce:** wiadomość nie jest wysłana i zostaje w polu jako szkic (`chat-service-unavailable`).
8. **Odnowienie:** o północy czasu użytkownika aplikacja sama odblokowuje rozmowę, bez stanu przejścia (prototyp tego nie symuluje).

### Stany
| `state_id` | Zmiana |
| --- | --- |
| `chat-idle` | zmieniony: wskaźnik `normal` „Zostało dziś: 1 h 52 min” (fixture: `timeLeft`) |
| `chat-time-unknown` | **nowy**: „Zostało dziś: —”; wysyłanie aktywne (decyduje serwer) |
| `chat-time-low` | **nowy**: 8 min, `low`; tryb „Nauczyć się”, historia jednej wymiany |
| `chat-time-exhausted` | **nowy**: limit osobisty wyczerpany po odpowiedzi tutora; komunikat, kompozytor i sterowanie wyłączone; wczytane tłumaczenie widoczne |
| `chat-service-unavailable` | **nowy**: limit usługi; niewysłany szkic w polu, wskaźnik ukryty |
| `training-time-exhausted` | **nowy**: trening przy wyczerpanym limicie osobistym |
| pozostałe `chat-*` i `training-*` | wskaźnik `normal` 1 h 52 min (wartość domyślna stanu; fixture bez zmian) |

Stany: 80 → **85** (manifest: 86 wpisów z `catalog`); fixtures: 80 → 85.

### ID
- **Dodane `component_id`:** `time-left-indicator`, `limit-notice` (katalog: 37 → 39).
- **Dodane `element_id`:** `composer-time-left`, `composer-time-announcement`, `composer-limit-notice`, `composer-limit-notice-text`.
- **Dodane `state_id`:** 5 (tabela wyżej). **Zmienione:** `chat-idle` (fixture).
- **Zmienione warunki (semantyka bez zmian):** `chat-send`, `composer-mic-button` (+ `aria-disabled`), `chat-input-field` (+ `aria-disabled`, textarea `aria-readonly`), `conversation-mode-change`, `conversation-topic-change`, `*-translation-action` — dodatkowy warunek wyłączenia: wyczerpany limit.
- **Usunięte:** brak. `id_migrations: []`. Chronione ID RC8 bez zmian, wiersz trybu i tematu bez zmian zachowania.

### Instancje akcji
Nowe komponenty są nieinteraktywne (brak `action`). Instancje akcji RC8 bez zmian; w stanach wyczerpania: `action` bez skutku (`expected_effect`: brak — element `aria-disabled`/`disabled`).

---


- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R11-RC8` · **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R11-RC7` · **Status:** kandydat do odbioru, niezaakceptowany.
- **Źródło zmiany:** decyzje Użytkownika z przeglądu RC7 (24.10.2026), szkic „Propozycja tryb przy kompozytorze”. Brief `VT-DESIGNER-BRIEF-008` bez zmian (położenie i forma były po stronie Designera; D3 nadal spełnione).

## R11-RC8 (względem R11-RC7) — tryb i temat przy polu wiadomości

1. **Położenie:** pasek `conversation-focus` spod nagłówka rozmowy usunięty. Ten sam element jest teraz **wierszem w `composer-dock` nad polem wiadomości**. Widoczny tylko w rozmowie głównej — **nie w treningu** (`training-*`), pytaniach o profil ani edycji profilu. Wiersz zostaje widoczny (disabled), gdy pole wiadomości jest ukryte: oczekiwanie na tutora (`chat-typing`, `chat-mode-switch-sent`) i błąd odpowiedzi (`chat-reply-error`).
2. **Pigułka trybu (wariant A1):** `conversation-mode-change` łączy informację i przycisk — małe „chcę” (10,5/600 `#6d7178`) nad nazwą trybu małą literą (13/700), np. „chcę / nauczyć się”, chevron w górę. Kolor szary (`#f5f1ec`, ramka `#e3ddd5`), turkus (`#e0f3f4` / `#c2dedf`) tylko przy otwartej liście — celowo inaczej niż pigułka profilu, żeby nie konkurować z mikrofonem i „Wyślij”. Nieznany tryb: „tryb / jeszcze nieznany” (500, `#6d7178`). Nazwa dostępna: „Zmień tryb rozmowy. Obecny: …”.
3. **Lista trybów** (`conversation-mode-menu`) otwiera się **w górę**: wide — 340 px nad pigułką; telefon — na szerokość kolumny nad kompozytorem, wiersze 52 px. Pozycje, opisy i wysyłane wiadomości bez zmian, poza opisem niżej.
4. **Opis trybu „Wygadać się”:** „Tutor głównie słucha.” → **„Tutor rozumie, co czujesz.”** Wysyłana wiadomość EN bez zmian (tabela briefu §2).
5. **Temat:** 12/1.4 `#50565e`, EN, **do 2 wierszy z wielokropkiem**. Wide: między pigułką a „Zmień temat” (długi przykład mieści się w 1 wierszu). Telefon: pigułka i „Zmień temat” w pierwszym wierszu, temat pod nimi na całą szerokość. Skrócony temat (> 110 znaków na telefonie, > 260 na wide) jest przyciskiem `conversation-topic-expand` — kliknięcie pokazuje całość.
6. **„Zmień temat”** (`conversation-topic-change`): link tekstowy 12,5/600 `#286265` na końcu wiersza (był pigułką). Zachowanie bez zmian.

**ID:** usunięte (względem RC7, nieodebranej) `conversation-mode-label` („TRYB”) i `conversation-topic-label` („TEMAT”); dodane `conversation-mode-lead` („chcę” / „tryb”). `conversation-topic-expand` zmienia formę (link „Pokaż cały temat” → klikalny tekst tematu). Pozostałe ID RC7 i wszystkie ID RC6 bez zmian; `id_migrations: []` (RC7 nie została odebrana, więc ID z RC7 nie są publiczne).
**Stany:** te same 80 `state_id` i fixture co w RC7. **Bez zmian:** wyrównanie do 4 odstępstw z RC7, licznik znaków, karty poprawek, nagłówek z perspektywą.

---

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R11-RC7` · **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R11-RC6` · **Status:** kandydat do odbioru, niezaakceptowany.
- **Brief:** `VT-DESIGNER-BRIEF-008` — tryb i temat rozmowy widoczne i sterowane przez ucznia. Bramka §4: brak pytań.

## R11-RC7 (względem R11-RC6)

### 1. Tryb i temat rozmowy (nowe)
- **`conversation-focus-bar`** (`conversation-focus`): pasek pod `secondary-conversation-header`, nad historią, tylko w rozmowie głównej (nie w treningu, profilu i edycji profilu). Pokazuje „TRYB” + nazwę trybu i „TEMAT” + temat po angielsku (jak zapisuje tutor, `lang="en"`). Informacja, nie przełącznik.
- **Nieznany tryb/temat** (nowa rozmowa, przed pierwszą odpowiedzią tutora): osobny wygląd — „jeszcze nieznany” i „Tutor rozpozna tryb i temat po Twojej pierwszej wiadomości.” w kolorze `#6d7178`, zwykła grubość; akcje dostępne.
- **„Zmień tryb”** (`conversation-mode-change`, `conversation-steer-button[mode]`) obok nazwy trybu otwiera `anchored-menu[mode-menu]` (`conversation-mode-menu`) z 5 pozycjami `mode-option` (`conversation-mode-option-{vent|learn|sort|decide|chat}`), bieżąca oznaczona (`menuitemradio`, `aria-checked`, tło `#e0f3f4`, znacznik). Wybór innego trybu wysyła widoczny dymek ucznia z tekstem EN z briefu i zwykłe oczekiwanie na tutora; wybór bieżącego tylko zamyka listę. Wyświetlany tryb zmienia się po odpowiedzi tutora (podąża za rozpoznaniem).
- **„Zmień temat”** (`conversation-topic-change`, `conversation-steer-button[topic]`): wysyła dymek `I'd like to change the subject.`; tutor odpowiada pytaniem o nowy temat; wyświetlany temat zostaje do ponownego rozpoznania.
- **Długi temat:** do 2 wierszy z wielokropkiem (pełny tekst w `title` i nazwie dostępnej); na telefonie przy temacie > 72 znaków link „Pokaż cały temat” / „Zwiń temat” (`conversation-topic-expand`, `aria-expanded`), na wide > 200 znaków.
- **Dostępność akcji:** disabled (krycie 0,55, `aria-disabled="true"`) jak wysłanie wiadomości — oczekiwanie na tutora, nagrywanie, rozpoznawanie mowy, błąd odpowiedzi tutora z ukrytym polem (do „Popraw wiadomość”), reklama. Wybrana akcja nie czyści szkicu w polu wiadomości.
- **Prototyp:** poprzednia wymiana przechodzi do historii (`chat-history-learner-n`, `chat-history-tutor-n`) przy kolejnej wiadomości; „Wyczyść rozmowę” zeruje tryb, temat i historię.

### 2. Wyrównanie do aplikacji (zaakceptowane odstępstwa)
- **VT-CHAT-HEADER-PERSPECTIVE-001** — `chat-tutor-meta`: zamiast etykiety stylu opis perspektywy z kafelka tutora (w prototypie `personality` z karty `tutor-card`), 12,5 px, `#50565e`, do 2 wierszy z wielokropkiem; nagłówek 75 px. **Zmiana semantyki chronionego ID** (etykieta stylu → opis perspektywy); ID bez zmian.
- **VT-CHAT-BUBBLE-WIDTH-001** — dymki ucznia i tutora (z powitaniem i Please note, także historia) do 80% szerokości historii we wszystkich klasach; dymek tutora wypełnia swój blok; karty pomocnicze od +24 px do prawej krawędzi dymka. Pytania i odpowiedzi profilu bez zmian (748 px / dotychczasowe %).
- **VT-MESSAGE-LENGTH-LIMIT-001** — `char-counter` (`composer-char-counter`) „X / 9 000 znaków” po prawej w wierszu podpowiedzi, gdy w polu jest tekst; po przekroczeniu: czerwony licznik i obramowanie pola, `composer-length-error` „Wiadomość jest za długa — skróć ją” pod polem, `chat-send` wyłączony (także strażnik wysyłki). Tylko rozmowa główna.
- **VT-TUTORS-ARCHETYPES-R2-001-CORRECTION-KINDS** — `correction-card` z `data-option`: `grammar` „A small grammar correction” (dotychczasowy wygląd) i `natural` „A more natural way to say it” (`#e9f3e5`, ramka `#bcd9b4`, tekst `#2f6334`, ikona dymka `vt-speech`). Tytuł ma ID `correction-title`.

### 3. Stany
| `state_id` | Zmiana |
| --- | --- |
| `chat-idle` | zmieniony: pasek w stanie `unknown`, akcje dostępne, nagłówek z perspektywą |
| `chat-mode-topic-known` | **nowy**: tryb „Nauczyć się”, długi temat EN, historia jednej wymiany |
| `chat-mode-menu-open` | **nowy**: otwarta lista trybów, „Nauczyć się” oznaczony |
| `chat-mode-switch-sent` | **nowy**: po wyborze „Podjąć decyzję” — dymek `I need to make a decision. Help me weigh my options.`, „Tutor pisze”, akcje disabled, tryb nadal „Nauczyć się” |
| `chat-topic-change-sent` | **nowy**: dymek `I'd like to change the subject.` i odpowiedź tutora z pytaniem o temat; temat poprzedni |
| `chat-message-too-long` | **nowy**: przekroczony limit 9 000 znaków (9 015), krótki temat EN, tryb „Podjąć decyzję” |
| `chat-reply-correction-natural` | **nowy**: karta „A more natural way to say it” |
| `chat-reply-correction`, `chat-reply-plain` | zmienione: pasek (tryb „Pogadać”, temat), szerokości 80%, tytuł „A small grammar correction” |
| `chat-reply-plain-translation-*`, `chat-reply-dialect`, `chat-reply-both`, `chat-new-conversation-confirm`, `chat-profile-popover`, `chat-variant-switched`, `chat-ad-active` | fixture uzupełnione o rozpoznany tryb i temat (po odpowiedzi tutora) |
| `chat-typing`, `chat-recording`, `chat-processing`, `chat-transcribed`, `chat-reply-error`, `variant-popover-open` | pasek `unknown` (pierwsza wiadomość bez odpowiedzi); w `chat-typing`, `chat-recording`, `chat-processing`, `chat-reply-error` akcje disabled |

Stany: 74 → **80** (manifest: 81 wpisów z `catalog`); fixtures: 74 → 80.

### 4. ID
- **Dodane `element_id`:** `conversation-focus`, `conversation-mode-label`, `conversation-mode-value`, `conversation-mode-change`, `conversation-mode-menu`, `conversation-mode-menu-note`, `conversation-mode-option-vent`, `conversation-mode-option-learn`, `conversation-mode-option-sort`, `conversation-mode-option-decide`, `conversation-mode-option-chat`, `conversation-topic-label`, `conversation-topic-value`, `conversation-topic-expand`, `conversation-topic-change`, `composer-char-counter`, `composer-length-error`, `correction-title`, `chat-history-learner-{n}`, `chat-history-tutor-{n}` (+ pochodne `-replay`, `-actions`, `-translation-*`).
- **Dodane `component_id`:** `conversation-focus-bar`, `conversation-steer-button`, `mode-option`, `char-counter`. **Rozszerzone:** `anchored-menu` (wariant `mode-menu`), `supplemental-tutor-card[correction]` (`data-option` `grammar` | `natural`).
- **Dodane `state_id`:** 6 (tabela §3).
- **Zmieniona semantyka:** `chat-tutor-meta` (opis perspektywy zamiast etykiety stylu; `data-ui-variant` `meta` → `perspective`).
- **Usunięte:** brak. `id_migrations: []`.
- **Zachowane bez zmian semantyki:** wszystkie pozostałe `element_id`, `component_id` i `state_id` RC6, w tym `chat-input-field`, `chat-send` (nowy warunek wyłączenia: przekroczony limit — zgodnie z odstępstwem), `composer-mic-button`, `secondary-conversation-header`, `chat-messages`, `chat-bubble-user`, `chat-bubble-reply`, `chat-typing-indicator`, `correction-card`, `chat-reply-error`.

### 5. Instancje akcji
| `element_id` | `component_id`[wariant] | `action` | `expected_effect` | Rola · nazwa dostępna | Przełącznik |
| --- | --- | --- | --- | --- | --- |
| `conversation-mode-change` | `conversation-steer-button[mode]` | otwórz/zamknij listę trybów | `conversation-mode-menu` widoczne/ukryte; nic nie wysłane | button · „Zmień tryb rozmowy” (`aria-haspopup="menu"`, `aria-expanded`) | nie |
| `conversation-mode-option-vent` | `mode-option` | wybierz „Wygadać się” | dymek ucznia `I just need to talk something through. Please mostly listen.` → oczekiwanie na tutora; bieżący: tylko zamyka listę | menuitemradio · „Wygadać się” | nie |
| `conversation-mode-option-learn` | `mode-option` | wybierz „Nauczyć się” | dymek `I want to learn about something. Please explain and teach me.` → oczekiwanie | menuitemradio · „Nauczyć się” | nie |
| `conversation-mode-option-sort` | `mode-option` | wybierz „Poukładać myśli” | dymek `I want to sort out my thoughts. Help me put them in order.` → oczekiwanie | menuitemradio · „Poukładać myśli” | nie |
| `conversation-mode-option-decide` | `mode-option` | wybierz „Podjąć decyzję” | dymek `I need to make a decision. Help me weigh my options.` → oczekiwanie | menuitemradio · „Podjąć decyzję” | nie |
| `conversation-mode-option-chat` | `mode-option` | wybierz „Pogadać” | dymek `I'd just like to chat.` → oczekiwanie | menuitemradio · „Pogadać” | nie |
| `conversation-topic-change` | `conversation-steer-button[topic]` | zmień temat | dymek `I'd like to change the subject.` → oczekiwanie → tutor pyta o temat | button · „Zmień temat rozmowy” | nie |
| `conversation-topic-expand` | link tekstowy | rozwiń/zwiń temat | pełny / skrócony tekst tematu; nic nie wysłane | button · „Pokaż cały temat” / „Zwiń temat” (`aria-expanded`) | nie |

**Chronione bez zmian:** 5 targetów, kontrakt capture i `element.product-work-surface`, schema manifestu v3, `assets/voice_help/*`, wszystkie ekrany poza rozmową główną (kreator, profil, wybór tutora, trening).

---

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R11-RC6` · **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R11-RC5` · **Status:** kandydat do odbioru, niezaakceptowany.
- **Źródło zmiany:** decyzja Lidera z podglądu.

## R11-RC6 (względem R11-RC5) — widoczny przycisk „Ten głos mi odpowiada”

1. **`wizard-voice-m`** — fixture: zaznaczony głos `us-m-evan` (Evan, pierwszy wiersz listy, `data-ui-state="selected"`), bez odtwarzania próbki (`sampleVoiceId: null`). Dzięki temu na ekranie widoczny jest przycisk `voice-confirm` „Ten głos mi odpowiada”. Stan nadal przedstawia listę głosów męskich drugiego kroku głosu.
2. **Bez zmian:** `wizard-voice-f` pozostaje stanem początkowym listy bez zaznaczenia (bez przycisku); `wizard-voice-sample-playing` (odtwarzanie), `wizard-voice-sample-error`, `wizard-voice-unavailable-*`, `wizard-voice-change-only*` bez zmian.
3. **Numer rewizji** RC6 w `prototype-manifest.json`, komentarzu `REVISION` w `index.html`, `catalog.html`, `responsive-spec.md`, `README.md`, `changelog.md`. Kod i UI `index.html` bez zmian.

**Chronione bez zmian:** 74 `state_id`, 5 targetów, interakcje, publiczne `element_id` (`id_migrations: []`), `voice-download-callout`, `assets/voice_help/*`. Zmieniony jest wyłącznie fixture `fx-wizard-voice-m` w `assets/fixtures.json`.

---

- **Brief:** `VT-DESIGNER-BRIEF-006` — korekta katalogu po odbiorze R11-RC4.

## R11-RC5 (względem R11-RC4) — wyłącznie `catalog.html`

1. **Katalog listy głosów (`voice-selector` / `voice-option`):** usunięty przykład zbiorczej grupy „INNE AKCENTY ANGIELSKIE” z wierszem „Karen · akcent australijski”. Zamiast niego grupy per konkretny akcent, w zapisie ekranów produktu: „Głosy English UK” (Kate), „Głosy English Australia” (Karen, Charlotte), „Głosy English Ireland” (Moira), „Głosy English South Africa” (Tessa). „Głosy English India” nie jest pokazany — przykład katalogu używa głosów kobiecych, a w danych ten akcent występuje tylko dla głosów męskich.
2. **Nagłówki grup w katalogu** zapisane jak na ekranach produktu, bez drukowanych liter — także istniejący „GŁOSY ENGLISH US” → „Głosy English US”.
3. **Wiersze głosów w przykładzie** zawierają wyłącznie nazwę głosu i akcję „Odsłuchaj”, bez nazwy akcentu.
4. **Numer rewizji** zaktualizowany do RC5 w `catalog.html`, `prototype-manifest.json` (`revision_id`), `responsive-spec.md`, `README.md`, `changelog.md` oraz w komentarzu `REVISION` w `index.html` (decyzja Lidera: jedyna zmiana w `index.html`).

**Bez zmian:** kod, UI i zachowania `index.html`; `assets/fixtures.json`; `assets/voice_help/*`; 74 `state_id`, 5 targetów, interakcje; `voice-download-callout`; publiczne `element_id` (`id_migrations: []`). Zmiany R11-RC4 (`open-sound-input-settings`, `profile-menu-cancel`, usunięcie `wizard-step-label`) pozostają.

---


## R11-RC4 (względem R11-RC3) — 4 zmiany ze zgodności aplikacja ↔ prototyp

1. **`wizard-mic-error-no-signal`, `wizard-mic-error-too-quiet`** — dodany secondary button „Otwórz ustawienia wejścia dźwięku” (`primary-cta[secondary]`, nowe ID `open-sound-input-settings`) obok „Spróbuj ponownie” (`retry-check`, bez zmian). Akcja otwiera ustawienia wejścia dźwięku (w prototypie: przekazanie do ustawień systemowych, ekran błędu zostaje).
2. **Listy głosów z fallbackami** (`wizard-voice-*`) — usunięta zbiorcza grupa „Inne akcenty angielskie” (zastępuje zapis z R11-RC3). Głosy zastępcze grupowane nagłówkami per akcent: „Głosy English UK” / „Głosy English US” (drugi wariant), „Głosy English Australia”, „Głosy English Ireland”, „Głosy English South Africa”, „Głosy English India”. Wiersze głosów bez dopisanego akcentu. `voice-download-callout` bez zmian (pierwszy element listy; zwinięty przy dostępnym właściwym głosie, rozwinięty przy jego braku).
3. **`chat-profile-popover`** — dodany „Anuluj” (ID `profile-menu-cancel`, `primary-cta[secondary]`): zamyka popover bez zmiany profilu.
4. **Pasek postępu onboardingu** — usunięta etykieta „Krok n z 6”: z prawej strefy `top-header` (`wizard-step-label`, wide) i z podpisu `onboarding-stepper` (mobile/compact; podpis pokazuje tylko etykietę bieżącego etapu). Sam pasek etapów bez zmian. `catalog.html` i `responsive-spec.md` zaktualizowane.

**Chronione bez zmian:** 74 `state_id`, 5 targetów, manifest v3 (`id_migrations: []`), `assets/fixtures.json` (bez zmian względem R11-RC3), publiczne ID poza: dodane `open-sound-input-settings`, `profile-menu-cancel`; usunięte `wizard-step-label`.

---

- **Źródła zmian:** brief korekt R11 po audycie Lidera (pkt 1–13) oraz uwagi i decyzje Lidera z podglądu, które mają pierwszeństwo tam, gdzie się z briefem nie zgadzają. Rewizja R11-RC2 była wersją pośrednią; jej zmiany zawiera ta rewizja.
- **Paczka:** 10 plików — 8 plików standardu oraz `assets/voice_help/open-voice-details-compact.png` i `assets/voice_help/download-voice-compact.png` (decyzja Lidera). Wszystkie 9 plików poza `checksums.sha256` w checksumach.

## R11-RC3 (względem R11-RC1) — zmienione stany i elementy

### Wizard i ekran powitalny
- **`welcome`** — `welcome-subtitle`: złamanie po „—”, obie linie wyśrodkowane (wyjątek Lidera od pkt 13).
- **`wizard-choose-variant`** — `choose-variant-us` / `choose-variant-uk`: wspólny komponent `primary-cta[primary]` (turkusowy), dwa równorzędne przyciski; wcześniej lokalne `choice_card`. Dodane publiczne ID `choose-variant-heading`.
- **Wszystkie `wizard-*`, `wizard-summary`, `variant-gate`** — tytuły i opisy bez `max-width`; zdania opisów w osobnych wierszach. `max-width` zostaje dla list, fraz STT i szarego pola `wizard-stt-result-mismatch`.
- **Token `--width-copy-standard`**: 44ch → 55ch (globalnie). **Token `--width-heading-error`** usunięty — nieużywany (pkt 6 briefu w tej części nieaktualny).
- **Pigułka wariantu `variant-pill`** — nie występuje w żadnym stanie `wizard-*`, w pytaniach o profil (`profile-name*`, `profile-age*`, `profile-level`) ani w edycji profilu (`profile-edit-*`); na wyborze tutora tylko po zakończonym onboardingu (`characters-returning` tak, `characters` nie); w rozmowie i treningu bez zmian.

### Lista głosów (wszystkie 8 stanów `wizard-voice-*`)
- `voice-source-note` złamany po „—”; `voice-source-note` i `voice-unavailable-description` na tokenach opisu ekranu (`--type-screen-description-*`).
- `voice-list-scroll`: 338 → **368 px**. Strzałka przy „Przewiń listę, aby zobaczyć wszystkie głosy” usunięta; podpowiedź pod listą także przy scrollu wynikającym z rozwiniętego calloutu.
- **`voice-download-callout`** (element `voice-add-voices`): pierwszy zwykły element listy, bez `sticky`; rozwinięty domyślnie, gdy brak głosów wybranego wariantu, zwinięty, gdy istnieje pasujący głos. 4 kroki z briefu; ilustracje pod krokami 2 i 3 — pliki bez zmian, statyczne, nieklikalne, skalowane w CSS (`width: 100%; max-width: 560px`). Nowe ID: `voice-settings-steps`, `voice-help-open-details`, `voice-help-download`.
- **Grupa „Inne akcenty angielskie”** zawiera drugi wariant (dla US: głosy UK, „akcent brytyjski”; dla UK: głosy US, „akcent amerykański”) i pozostałe akcenty.
- **`wizard-voice-unavailable-with-fallbacks`** — fixture: brak głosów English US, lista: English UK + inne akcenty; callout rozwinięty.
- **`wizard-voice-unavailable-empty`** — fixture: brak jakichkolwiek głosów angielskich; pusta lista z komunikatem; callout rozwinięty.
- **`wizard-voice-sample-error`** — fixture: błąd próbki w pierwszym widocznym wierszu (`voice-option-us-f-ava`).

### Profil
- **`profile-level`, `profile-edit-level`** — `profile-level-legend`: `width: 100%; max-width: 900px`.
- **`profile-edit-level`** — wybór poziomu zapisuje od razu; `profile-edit-save` (`Zapisz`) usunięty; `profile-edit-cancel` jako obrysowana pigułka `primary-cta[secondary]`.

### Rozmowa i trening
- **`chat-reply-*`** — `translation-card` (loading, ready, error) z tą samą lewą krawędzią i szerokością co `supplemental-tutor-card[notice]` (24 px; w drugiej gałęzi było 48 px).
- **`chat-reply-both` i pozostałe stany rozmowy** — strumień `chat-messages` otwiera się przewinięty na sam dół: widoczny najniższy element ostatniej odpowiedzi (tłumaczenie, small correction, dialect).
- **`chat-reply-error`, `training-tutor-reply-error`, `chat-reply-plain-translation-error`** — jedna wizualna karta błędu (tło, obramowanie, typografia, główna akcja `primary-cta[primary]`). Tutor: „Nie udało się uzyskać odpowiedzi tutora.”, akcje „Spróbuj ponownie” i „Popraw wiadomość” (nowe ID `chat-reply-edit`, `training-tutor-reply-edit`). Tłumaczenie: „Nie udało się przetłumaczyć odpowiedzi.”, tylko „Spróbuj ponownie”. „Ponów” usunięty. W błędzie tutora i treningu composer ukryty; „Popraw wiadomość” ukrywa kartę i pokazuje composer z zachowaną treścią.
- **`characters-returning`** — plakietka `OSTATNIO` nad avatarem (`z-index`, w układzie wąskim `position: relative`).
- **`chat-variant-switched`** — fixture wskazuje English UK; pigułka w headerze: `English UK`.
- **Pkt 13** — opisy zawijają się naturalnie, bez dzielenia słów; ręczne łamania wyłącznie jako wyjątki Lidera powyżej.

### Otoczka podglądu (poza produktem i capture)
- Pole „Uwagi do stanu” (zapis w przeglądarce, „Kopiuj (N)”, „Wyczyść”); pasek w 2 wierszach; lewa krawędź ramki osiągalna przy oknie węższym niż target.

### Chronione bez zmian
74 `state_id`, 5 targetów (`mac-wide` 1440×900), schema manifestu v3 (`id_migrations: []` — żadne publiczne ID nie zostało zastąpione), `element.product-work-surface` i kontrakt capture. Zachowane publiczne ID m.in.: `choose-variant-us`, `choose-variant-uk`, `welcome-subtitle`, `voice-list-scroll`, `voice-add-voices`, `voice-add-voices-toggle`, `voice-settings-instruction`, `open-voice-settings`, `voice-list-scroll-hint`, `voice-list-empty`, `profile-level-legend`, `profile-edit-cancel`, `chat-reply-error`, `chat-reply-retry`, `training-tutor-reply-error`, `training-tutor-reply-retry`, `variant-pill`. Usunięte: `profile-edit-save` (pkt 7 briefu). Fixture zmienione wyłącznie w stanach: `wizard-voice-unavailable-with-fallbacks`, `wizard-voice-unavailable-empty`, `wizard-voice-sample-error`, `chat-variant-switched`.

---

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R11-RC1` · **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R10-RC2` (zaakceptowana) · **Status:** kandydat do odbioru, niezaakceptowany.

## R11-RC1 (względem R10-RC2) — rozmiar targetu `mac-wide`

1. **`mac-wide`: 1440×932 → 1440×900.** `target_id` bez zmian; bez `id_migrations`, aliasów i kompatybilności wstecznej (`id_migrations: []`). Pozostałe targety bez zmian.
2. **Zaktualizowane deklaracje rozmiaru:** `prototype-manifest.json → targets[mac-wide].height`, lista targetów otoczki podglądu w `index.html` (przycisk profilu i ramka), lista profili w `catalog.html`, komentarze referencyjne w `index.html`, `responsive-spec.md` (tabela profili, tabela obszaru roboczego, wysokość `product-surface`), `README.md`. Rozmiar anchoru w capture wynika z `targets[]` bez dodatkowych zmian kodu.
3. **Fit i scroll na `mac-wide` (pomiar DOM 74 stanów, 932 vs 900, bez zrzutów):** żaden stan nie zaczął się przewijać ani nie wychodzi poza obszar roboczy; brak przewijania dokumentu. 15 stanów przewijało się wewnętrznie już przy 932 i nadal się przewija — ich obszar przewijania jest o 32 px niższy, reguły responsywności bez zmian: `characters`, `characters-returning` (`characters-catalog`); `chat-reply-correction`, `chat-reply-dialect`, `chat-reply-both`, `chat-new-conversation-confirm`, `chat-profile-popover` (`chat-messages`); `wizard-voice-f`, `wizard-voice-m`, `wizard-voice-sample-playing`, `wizard-voice-sample-error`, `wizard-voice-unavailable-with-fallbacks`, `wizard-voice-unavailable-empty`, `wizard-voice-change-only`, `wizard-voice-change-only-selected` (`voice-list-scroll`). Lista głosów (`voice-list-scroll`, 336 px) i pozostałe stany bez zmiany geometrii w pionie poza wysokością kolumny.
4. **Bez zmian:** treść, komponenty, CSS, 74 stany, `assets/fixtures.json` (bajtowo), publiczne ID, zachowanie UI, kontrakt URL.

---


- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R10-RC2` · **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R10-RC1` (`product/ux/prototypes/macos/r10-rc1/prototype/`) · **Status:** kandydat do odbioru, niezaakceptowany.
- **Brief:** `VT-DESIGNER-BRIEF-005`, standard `CANONICAL_PROTOTYPE_PACKAGE_STANDARD-V3`.

## R10-RC2 (względem R10-RC1) — migracja techniczna do standardu v3, bez zmiany designu

1. **Manifest v3.** `prototype-manifest.json` ma dokładnie pięć kluczy: `schema_version: 3`, `revision_id`, `id_migrations: []`, `targets[]` (`target_id`, `width`, `height`; 5 targetów, wymiary bez zmian) i `states[]` (`state_id`, `fixture_id`; 74 stany i fixture bez zmian, bez `target_ids` — wszystkie 370 par dozwolone). Usunięte: `base_revision`, `product`, `entry`, `profiles`, `screens`, `components`, `instances`, `state_templates`, `fixtures`, `responsive_rules`, `interactions`. Informacja o ekranach, komponentach, elementach i interakcjach pozostaje w DOM (`data-screen-id`, `data-state-id`, `data-component-id`, `data-element-id`, `data-interaction-id`), `catalog.html` i `responsive-spec.md`.
2. **Migracje ID.** Brak nowych migracji (`id_migrations: []`). Historia 39 migracji z R5–R10-RC1 — sekcja „Historia migracji ID” na końcu pliku.
3. **`index.html` — capture.** `index.html?mode=capture&state=<state_id>&target=<target_id>`: wymaga obu parametrów; każdy inny parametr, nieznany stan, nieznany target i para spoza `states[].target_ids` (gdy podane) dają jawny błąd (`data-prototype-state="__error__"`). Target z `targets[]`, rozmiar `element.product-work-surface` = `width × height`; dane z `assets/fixtures.json` przez `states[].fixture_id`. Manifest z `schema_version` innym niż 3 jest odrzucany.
4. **`index.html` — podgląd.** `mode=user_preview` (i brak `mode`) przyjmuje opcjonalnie kompletną parę `state` + `target` i otwiera otoczkę z tą parą wybraną; bez obu — jak dotąd (`mac-wide`, `welcome`). Tylko jeden parametr z pary, nieznany stan lub target → jawny błąd. Pozostałe parametry (także `embed`, `profile`, `fixture`) są ignorowane. Wygląd otoczki bez zmian.
5. **Dane wbudowane w `index.html`** zamiast usuniętych sekcji manifestu: stan startowy podglądu (`welcome`) i ścieżka `assets/fixtures.json`. Mapowanie stan → ekran (etykiety listy w podglądzie) i lista targetów otoczki były już wbudowane.
6. **Dokumentacja.** `README.md` przepisany; `responsive-spec.md` i `catalog.html`: wyłącznie korekty odwołań do usuniętych sekcji manifestu i numer rewizji. Treść projektowa bez zmian.
7. **Poprawka po zwrocie odbioru (gotowość na anchorze).** W `mode=capture` atrybut `data-prototype-ready="true"` jest ustawiany na jedynym anchorze `element.product-work-surface` dopiero po zakończeniu renderu (wcześniej tylko na `body`, przez co selektor gotowości wspólnego renderera nie był spełniony). Przy każdym ponownym renderze i błędzie anchor wraca do `false`. Atrybut na `body` pozostaje pomocniczo. UI, stany, fixture, ID, targety i manifest v3 bez zmian.
8. **Bez zmian:** wygląd, zachowanie, treści, CSS, assety, ikony, `assets/fixtures.json` (bajtowo), 74 `state_id`, publiczne ID DOM, targety i wymiary.

---

# changelog — VT-VIRTUALTUTOR-PROTOTYPE-R10-RC1

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R10-RC1` · **base_revision:** `VT-VIRTUALTUTOR-PROTOTYPE-R9-RC2 (local working copy)` · **Status:** kandydat do odbioru.
- **Identyfikacja bazy:** lokalna kopia robocza `VirtualTutor-V4/product/ux/prototype/r9-rc2/` (jej `checksums.sha256` 7/7 zgodne z plikami folderu). Zawiera późniejsze uzgodnione decyzje względem historycznego ZIP-a R9-RC2 (SHA-256 `1a2c41ea…0650e7`): brak profilu technicznego `mac-canonical` oraz pięć profili produktu `mac-wide`, `ios-iphone-15`, `android-pixel-8`, `android-galaxy-s20`, `ios-iphone-16-pro-max`. Historycznego ZIP-a nie użyto; `mac-canonical` nie został przywrócony ani zmigrowany.
- **Brief:** `VT-DESIGNER-BRIEF-004`, standard `CLD-PROTOTYPE-TECHNICAL-STANDARD-004`. **Towarzyszy:** `virtualtutor-ui-assets-r9-RC1.zip` (bez zmian).

## R10-RC1 (względem R9-RC2 local working copy) — migracja techniczna, bez zmiany wyglądu i zachowania

1. **Kontrakt URL.** Dwa jawne tryby:
   - `entry.capture_url_template` = `index.html?mode=capture&state={state_id}&target={target_id}` — czysty produkt, bez otoczki, paska stanu i selektora targetu. `target_id` = `profiles[].profile_id`. Układ i rozmiar `element.product-work-surface` wynikają z `capture_surface.logical_size` jawnego targetu, nie z okna przeglądarki. Animacje nieskończone zatrzymane w klatce `components[].motion.capture_frame_ms` przed sygnałem gotowości.
   - `entry.user_preview_url` = `index.html?mode=user_preview` — otoczka ręcznego podglądu. Wybór stanu i targetu wewnątrz otoczki; adres pozostaje stały. Ramka podglądu otwiera `mode=capture` i wznawia ruch animacji. Brak `mode` = `user_preview` (np. podgląd w aplikacji Claude, który nie przekazuje parametrów); jawny `mode` jest zawsze respektowany, capture ustawia `mode=capture`.
    - Pasek `preview-profile` (otoczka, `product_ui: false`): ukryte napisy `PREVIEW-PROFILE · PRODUCT_UI: FALSE` i `state=…` (identyfikatory zostają w atrybutach `data-*`); dodany link „Katalog komponentów” → `catalog.html`; wszystkie napisy paska powiększone o 30%. Produkt i klatki capture bez zmian.
    - Manifest: dodana techniczna instancja `element.product-work-surface` (`product_ui: false`, bez interakcji, 74 stany × 5 targetów, zgodna z `profiles[].capture_surface`). Format instancji bez zmian (`configuration`, `visibility.state_ids/profile_ids`). HTML i UI bez zmian.
    - Paczka: katalog główny ZIP-a = `prototype/` (wcześniej `r10-out/prototype/`).
   - Usunięte adresy legacy `?embed=1&state=…&profile=…`, parametr `profile` oraz przepisywanie adresu przez otoczkę. `embed`, `profile`, `fixture`, nieznany `mode` dają ekran diagnostyczny (`data-prototype-state="__error__"`); w `mode=capture` także brak lub nieznany `state` / `target`.
2. **Fixture jako dane.** `assets/fixtures.json` = `{ "fixtures": { "<fixture_id>": { "data": { … } } } }`, 74 fixture 1:1 z 74 stanami (bez deduplikacji). Dane to dokładnie te wartości, które w R9-RC2 budowały wyrażenia `builder` / `shared` (ekran, konfiguracja dialektu, kreator, rozmowa, trening, otwarte warstwy, tryb kompozytora, poziomy miernika), zapisane jako JSON, bez zmiany treści. Usunięte z pliku: `schema`, `revision_id`, `note`, `shared` (kod), `builder` (kod), `state_id` i `catalog_data` (te same dane są w `components[].examples`). Opis karty tłumaczenia (`translation`: `state`, `target`) trzech stanów tłumaczenia przeszedł do danych jako `translationPanel`; `index.html` czyta stan karty z danych zamiast z mapy po `state_id`. HTML po wyborze stanu czyta manifest → `states[].fixture_id` → `fixtures[].path` → `fixtures[fixture_id].data`. Builderów stanów nie ma już w `index.html`.
3. **Manifest w kształcie standardu** (`schema_version: "1.0"`):
   - `product` = `{ product_id, name }` (usunięte `status`, `language`).
   - `entry` = `path`, `catalog`, `responsive_spec`, `initial_state`, `capture_url_template`, `user_preview_url`, `ready_selector`. Usunięte `fixtures_file`, `url_contract`, `technical_ui`, `keyboard`, `transport`, `capture_surface`, `motion_capture`, `assets` (opis przeniesiony do README i `responsive-spec.md`; klawisz Escape pozostaje w `interactions[]`).
   - `screens[]` = `screen_id`, `title`, `selector`; `states[]` = `state_id`, `screen_id`, `description`, `fixture_id`, `selector` (usunięte `open_url`, `visibility`, `base_state_id`, `state_ids`).
   - `instances[]`: jeden kształt `screen_id`, `state_id`, `component_id`, `element_id`, `variant`, `configuration`, `visibility: { state_ids, profile_ids }`, `interaction_id` (także `null`), `product_ui`. Dawne formy `states`/`profiles: "all"`, `by_layout`/`profiles_by_layout`, `template_id`, `after_interaction`, `technical` zamienione na jawne listy stanów i targetów zgodne z renderem. Warunek z szablonu jest opisem w `configuration.template_condition`, pojawienie po interakcji w `configuration.appears_after_interaction`, element otoczki w `configuration.technical`, notatki w `configuration.note` / `visibility_note`.
   - `state_templates[]` = `template_id`, `parameters`, `instances` (+ opis). Usunięte `states` i `visibility_rules`, żeby widoczność miała jeden zapis — w `instances[]`.
   - `fixtures[]` = `{ fixture_id, path }` (usunięte `state_id`, `default`, `open_url`, `data`).
   - `responsive_rules` = `{ path, rules[] }`; progi klas i przypisanie targetów przeniesione do reguły `rr-layout-classes`.
   - `components[app-shell].configuration` = `?mode=capture|user_preview`, `?state`, `?target`; `preview-profile.configuration` = `target`, `state` (usunięte `?profile`, `?embed`, `?fixture`); opisy `ix-preview-profile` i `ix-preview-state-select` mówią o ramce `mode=capture`, nie o adresie otoczki.
   - Uzupełnienia wykryte pełną kontrolą R10 (bez zmiany renderu; braki odziedziczone z R9-RC2): `interactions[]` + `ix-chat-input-field` (pole wiadomości, `textbox`; instancja `chat-input-field` dostaje `interaction_id`) — 65 → 66 interakcji; `visibility.state_ids` karty tłumaczenia zgodne z renderem stanów fixture: `{{ it.trCardId }}` = `chat-reply-plain-translation-loading|ready|error`, `{{ it.trToggleId }}` i `{{ it.trDetailId }}` = `-ready`, `{{ it.trRetryId }}` = `-error`.
   - `components[].motion.capture` opisuje klatkę `mode=capture`; miernik pokazuje w capture dane fixture.
4. **Migracje ID profili** (`id_migrations[]`, wymiary, układ i wygląd bez zmian): `ios-iphone-15` → `iphone-16` (393×852), `android-pixel-8` → `pixel-8` (412×915), `android-galaxy-s20` → `galaxy-s20` (360×800), `ios-iphone-16-pro-max` → `iphone-16-pro-max` (440×956). `mac-wide` (1440×932) bez migracji. Pozostałe publiczne ID bez zmian.
5. **Wewnętrzny mechanizm `index.html`** (bez wpływu na render): każdy stan = stan początkowy komponentu + dane fixture (bez resztek poprzedniego stanu); usunięty alias `window.__vtDebug`. `window.VirtualTutorPrototype` pozostaje pomocniczym, niekontraktowym API.
6. **Dokumenty:** `catalog.html` (baner rewizji, URL, klatka capture, nazwy targetów), `responsive-spec.md` (target, anchor, URL), README z raportem kontroli.

## R9-RC2 (względem R9-RC1) — bez zmiany wyglądu i zachowania (historia)

Zmiany techniczne, konieczne do przejścia pełnej kontroli 370/370:

1. **Manifest — listy widoczności zgodne z renderem.** Render się nie zmienił; manifest pomijał stany, w których elementy są widoczne:
   - `app-shell`, `product-surface`, `top-header`, `back-button`, `app-wordmark`, `variant-pill`, `voice-change-entry`, `chat-secondary-header`, `chat-tutor-identity`, `chat-header-avatar`, `chat-tutor-name`, `chat-tutor-meta`, `learner-profile-summary`, `new-conversation-button`, `chat-finish`, `chat-messages`, `text-composer`, `composer-hint`, `{{ it.id }}`, `{{ it.actionsId }}`, `{{ it.replayId }}`, `{{ it.trActionId }}`: `visibility.states` + `chat-reply-plain-translation-loading`, `-ready`, `-error`.
   - `voice-confirm`: + `wizard-voice-change-only`.
   - `state_templates[tpl-tutor-reply].states` + `chat-ad-active`, trzy stany tłumaczenia, `variant-popover-open` (18 → 23); `state_templates[tpl-composer].states` + stany odpowiedzi, dialogów i menu rozmowy (30 → 41).
   - `new-conv-confirm-title`: `by_layout.mobile` / `compact` = `chat-new-conversation-confirm` (tytuł jest w popoverze także na telefonie).
   - `tutor-tile-{{ char.id }}-last-used-badge`, `continue-conversation-{{ char.id }}`: `by_layout.mobile` / `compact` = tylko `characters-returning` (w `characters` — pierwsza wizyta — nie ma ostatnio używanego tutora na żadnym profilu).
2. **Bez zbędnych żądań przy starcie.** Nierozwiązane szablony adresów były pobierane jako pliki: `{{ shellSrc }}` (ramka powłoki) i `{{ char.photoSrc }}` / `{{ selChar.photoSrc }}` (portrety), a `image-slot.js` odczytywał nieistniejący `.image-slots.state.json`. Poprawki: `loading="lazy"` na ramce powłoki; w osadzonym `image-slot.js` pominięcie `src` zawierającego `{{` i brak odczytu sidecara. Portrety i powłoka wyglądają i działają jak w R9-RC1.
3. **Identyfikatory rewizji** w manifeście, `fixtures.json`, `index.html`, `catalog.html`, `responsive-spec.md`, README.

## R9-RC1 (względem R8-RC2) — zmienia widoczne UI (historia)

1. **Reklama (`chat-ad-active`, bez nowego ekranu).** `advertisement-screen[fullscreen]`: warstwa na cały obszar roboczy, bez `top-header` i rozmowy; wiersz „REKLAMA” (lewo) / „Zamknij reklamę” (prawo, sam tekst, `primary-cta[text]`), pod nim neutralny slot od krawędzi do krawędzi. Zachowanie opisane w `components[advertisement-screen].behavior`: próg co 10. pełnej tury (globalny, z treningiem), zapis i licznik przed reklamą, tylko „Zamknij reklamę” i `Escape` (nowy klawisz), fokus uwięziony na przycisku, powrót w to samo miejsce bez zmiany danych, TTS po zamknięciu, bez odliczania. Poprawka: fixture `fx-chat-ad-active` odwoływał się do nieistniejącego `AD_CONFIG.firstAfterTurns` (licznik `undefined`); teraz `AD_CONFIG.everyTurns` (10).
2. **Komponenty dynamiczne.** Nowe `components[]`: `recording-indicator`, `processing-indicator`, `typing-indicator`, `voice-preview-indicator` (33 zamiast 29) z ID, wariantami, konfiguracją, `motion` (klatki, czas, krzywa, opóźnienia, `capture_frame_ms`, plik Lottie) i `examples` (sekwencje danych). `audio-level-meter`: warianty danych `silence` / `quiet` / `normal` / `clipping`, reguła wysokości, próbki; przesterowanie (≥ 40 px) `#bd413f`. Miernik odtwarza deterministyczne próbki zamiast losowych.
3. **Nowe ID instancji (6):** `mic-check-recording-indicator`, `speech-check-recording-indicator`, `composer-recording-indicator`, `composer-processing-indicator`, `chat-typing-dots`, `voice-option-{{ v.id }}-preview-indicator`. Istniejące ID bez zmian; brak migracji.
4. **Capture.** `VirtualTutorPrototype.setMotionFrame('capture' | ms | null)`: zatrzymuje animacje w jawnej klatce komponentu i ustawia próbkę miernika. Coverage (zrzuty) nie wykonano — decyzja właściciela produktu z 27.09.2026; patrz README.
5. **Ikony.** Wszystkie znaki Unicode i emoji w UI produktu (←, ▾, ⌄, ⌃, ✓, ▶, ■, 🎙, ⚠, ＋, ◎, 文, 🌐, ↻, ✎, ◆, △, ~, !, 🇺🇸, 🇬🇧) zastąpione własnymi ikonami SVG `vt-*`, osadzonymi inline w `index.html` i `catalog.html`. Pliki, licencja projektu i reguły: `virtualtutor-ui-assets-r9-RC1.zip`.
6. **Usunięte wejście ekranu** (`vt-fade` 0,4–0,5 s na powitaniu, wyborze tutora, kreatorze i bramce wariantu).
7. **Dane katalogowe** (nie stany): długie imię, długa odpowiedź tutora, długa nazwa głosu — `components[].examples`, `assets/fixtures.json → catalog_data`, `catalog.html` §9. Stanów nadal 74, fixture 74 (1:1).
8. **Portrety Tutorów:** bez zmian wyglądu; w `entry.assets` i `ASSETS.md`: źródło „generowanie AI dla VirtualTutor”, licencja projektu, zastosowanie „portrety Tutorów”.
9. **Dokumentacja:** `responsive-spec.md` §5.13 (reklama), §5.16 (ruch), §5.17 (ikony), §8; `catalog.html` §9 (komponenty dynamiczne, warianty miernika, dane, ikony) i nowy wpis `advertisement-screen`.

## R8-RC2 (względem R8-RC1) — historia

Tylko dowód visual capture. UI, zachowanie, stany, fixture, komponenty, interakcje, publiczne ID i `capture_surface` bez zmian.

- Nowe coverage: 370 zrzutów (74 stany × 5 profili), każdy dokładnie w granicy `element.product-work-surface` i o rozmiarze `capture_surface.logical_size`. Osobne archiwum w dwóch częściach, każda z pełnym `index.csv` i `checksums.sha256`.
- `README.md`: raport kontroli uzupełniony o wynik coverage 370/370 oraz o sumy kontrolne archiwów.
- Pozostałe pliki: zmieniony wyłącznie identyfikator rewizji (`revision_id` / `base_revision` w manifeście, `fixtures.json`, banner `catalog.html`, komentarz `index.html`, nagłówek `responsive-spec.md`).
- Coverage R7-RC4 przestaje być dowodem odbioru.

## R8-RC1 (względem R7-RC5)

Dostosowanie do wspólnego standardu prototypów i visual capture. To nie jest zmiana projektu UI: widoczne UI, zachowanie, profile, stany, fixture, komponenty, instancje, interakcje i publiczne ID pozostają jak w R7-RC5.

- `profiles[]`: każdy z 5 profili `role: product` ma `capture_surface` z `element_id: "element.product-work-surface"`, selektorem `[data-element-id="element.product-work-surface"]` i `logical_size`: `mac-wide` 1440×932, `ios-iphone-15` 393×852, `android-pixel-8` 412×915, `android-galaxy-s20` 360×800, `ios-iphone-16-pro-max` 440×956.
- `entry.capture_surface`: opis anchoru (nieinteraktywny, `product_ui: false`, jeden na stan, poza `components[]`, `instances[]` i `interactions[]`).
- `index.html`: w dokumencie produktu (`?embed=1`) dochodzi jeden element `data-element-id="element.product-work-surface"` (`position: fixed; inset: 0`, przezroczysty, `pointer-events: none`, `aria-hidden="true"`). Bez wpływu na układ.
- `README.md`: poprawiony nieaktualny opis fixture tłumaczenia (każde z trzech należy do własnego stanu, zgodnie z manifestem od R7-RC4). Nowy raport kontroli anchoru.
- `responsive-spec.md`: nowa §1.1 z rozmiarem powierzchni roboczej osobno dla każdego profilu. §4 i §8 wskazują anchor jako obszar porównania.
- Liczby bez zmian: 74 stanów · 30 ekranów · 29 komponentów · 195 instancji · 65 interakcji · 74 fixture · 35 migracji ID. Brak nowych migracji ID.
- Coverage: bez nowych zrzutów. Archiwum coverage R7-RC4 pokazuje niezmienione UI, ale jego kadr ma szerokość profilu i wysokość ok. 540 px, a nie `capture_surface.logical_size`. Nie jest więc zrzutem powierzchni roboczej w rozumieniu nowego standardu. Porównanie z aplikacją wykonuje się na kadrze anchoru (patrz README, raport kontroli).

## R7-RC5 — historia

- **Rewizja:** `VT-VIRTUALTUTOR-PROTOTYPE-R7-RC5` · **Status:** zastąpiona przez R8-RC1.
- **Baza:** `VT-VIRTUALTUTOR-PROTOTYPE-R6-RC3`, ZIP `virtualtutor-prototype-r6-RC3.zip`, SHA-256 `1d2b32cf1f252ed9db353cb9373642534990c623d31cdb57618244c9014e2f27`.
- **Źródła:** `VT-DESIGNER-BRIEF-003` (z poprawioną tabelą `replay-button`), `VT-DESIGNER-QUESTIONS-003` (odpowiedzi Lidera A1–A4, B1–B8), `CANONICAL_PROTOTYPE_PACKAGE_STANDARD.md`. Status decyzji prowadzi Lider w rejestrze decyzji.
- **Zakres:** migracja kontraktu paczki. Wygląd, copy, podróże, zachowanie przycisków, semantyka mikrofonu, dostępność i geometria responsywna pozostają jak w RC3.

### R7-RC5 (względem R7-RC4)

Poprawka dokumentacji w `catalog.html`. UI, zachowanie, stany, fixture, ID i coverage bez zmian.

- `app-shell` i `preview-profile`: wejście opisane jako `?state=<state_id>` + opcjonalny `&profile=<profile_id>`. `embed=1` to techniczny tryb kadru produktu. Usunięto aktywny opis parametru `?fixture=`.
- `translation-card`: zamiast przykładu `?state=chat-idle&fixture=translation-error` katalog wskazuje trzy jawne stany `chat-reply-plain-translation-loading`, `-ready`, `-error`.
- W `catalog.html` nie ma już żadnego wystąpienia `?fixture=` / `&fixture=`. Wzmianki o parametrze `fixture` w starszych sekcjach tego changelogu i w `id_migrations[]` są historyczne (stan sprzed R7-RC4).
- Coverage: bez nowych zrzutów. Obowiązuje archiwum coverage R7-RC4 (SHA-256 `1510f50724674247b282e58d5e6b3190aecf420e6b5313c8a56cc4b9aba47abc`), bo UI i zachowanie się nie zmieniły.

## Zmienione

1. **Układ paczki:** dokładnie `prototype/` z 8 plikami kanonicznymi. Katalogi `assets/fonts` i `assets/tutors` oraz pliki `support.js`, `image-slot.js`, `VALIDATION.md` i `coverage/` nie wchodzą do ZIP-a.
2. **Zasoby wbudowane (A1–A2):** fonty (Plus Jakarta Sans, Lora, Lora Italic), 12 portretów oraz skrypty runtime prototypu są w `index.html` i `catalog.html` jako `data:` URI.
3. **React i ReactDOM wbudowane.** Przy migracji wykryłem, że runtime RC3 ładował React 18.3.1 i ReactDOM 18.3.1 z `unpkg.com` w czasie działania. RC3 nie działał więc w pełni offline, a kontrola RC3 tego nie wykryła, bo sprawdzała wyłącznie odwołania w plikach HTML. W R7 obie biblioteki są w paczce. Pomiar `performance.getEntriesByType('resource')`: 0 żądań poza `localhost`.
4. **Portrety przeskalowane z 1254×1254 do 384×384 px**, bo po wbudowaniu `index.html` przekraczał limit 20 MB na plik (34 MB). Największy rozmiar wyświetlania to 124 px CSS, więc 384 px pokrywa DPR 3. Regresja wizualna: `welcome` na mac-wide różni się od RC3 o 0,37% pikseli (miękkość portretów). Pozostałe ekrany bez różnic powyżej 0,3%.
5. **Manifest kanoniczny:** 15 sekcji w kolejności standardu. Pola RC3 (`elements`, `visibility_rules`, `url_contract`, `layout_classes`, `technical_ui`, `keyboard`, `removed_states`, `id_migrations_r6`, `element_id_migrations` i inne) przeniesione do sekcji kanonicznych. Bez drugiego formatu i bez adaptera.
6. **Stan → `fixture_id` (B1):** [stan R7-RC1; od R7-RC2: 71 stanów, 74 fixture] każdy z 72 stanów ma jedno główne `fixture_id` (`fx-<state_id>`). Dane fixture (wyrażenia budujące stan + wspólne definicje) są w `assets/fixtures.json`. Parametr `?fixture=` przyjmuje wyłącznie fixture zadeklarowaną dla danego stanu; każda inna kombinacja otwiera ekran diagnostyczny. Na `product-surface` dodano `data-fixture-id`.
7. **Wzorce list (B2):** 44 instancje z `configuration.pattern: true`, `pattern_parameter` i jawną listą `pattern_values`. Jedna interakcja na wzorzec.
8. **Mikrofon kompozytora (B3):** wpis RC3 `{{ micButtonTestId }}` zastąpiony dwiema instancjami i dwoma kontraktami: `composer-mic-button` (start / anuluj przetwarzanie — stan R7-RC1; od R7-RC2 processing jest nieaktywny, bez anulowania) i `composer-stop-recording` (stop i rozpoznaj). ID w HTML bez zmian.
9. **„Odsłuchaj” (B4):** kontrakt `replay`: kliknięcie w trakcie odtwarzania odtwarza wypowiedź ponownie od początku. Zachowanie RC3 bez zmian.
10. **Powłoka podglądu (B6):** komponent techniczny `preview-profile` (`product_ui: false`) z instancjami `preview-profile` i `preview-state-select`, opisany też w `entry.technical_ui` i `entry.url_contract`.
11. **Szablon błędu (B7):** `tpl-system-error` z parametrem `presentation: panel | inline-card`, bez zmiany wyglądu.
12. **API prototypu:** `VirtualTutorPrototype.setState(stateId, fixtureId?)`, nowe `listFixtures(stateId)` i `getFixture()`.
13. **Katalog:** sekcja „Katalog = components[] manifestu R7”. 20 wpisów obejmuje wszystkie 29 `component_id`.

## Dodane ID

- **Fixture:** `fx-<state_id>` × 72 (stan R7-RC1; od R7-RC2: 71 + 3 nakładki = 74).
- **Szablony stanów:** `tpl-system-error`, `tpl-profile-question`, `tpl-tutor-reply`, `tpl-composer`, `tpl-bottom-sheet` (nieużywany od R7-RC2).
- **Reguły responsywne:** `rr-*` × 14.
- **Interakcje:** `interaction_id` `ix-*` × 62.
- **Instancje obecne w HTML RC3, pominięte w manifeście RC3** (HTML bez zmian): `preview-state-select`, `voice-add-voices`, `voice-list-empty`, `voice-sample-status`, `chat-tutor-name`, `profile-level-legend`.

## Zmienione ID (`id_migrations[]`, revision = R7-RC1)

| from | to | reason |
| --- | --- | --- |
| `translation-loading` (fixture) | `fx-chat-reply-plain-translation-loading` | B1 |
| `translation-ready` (fixture) | `fx-chat-reply-plain-translation-ready` | B1 |
| `translation-error` (fixture) | `fx-chat-reply-plain-translation-error` | B1 |
| `{{ micButtonTestId }}` (wpis manifestu RC3) | `composer-mic-button` + `composer-stop-recording` | B3 |

Pozostałe wpisy `id_migrations[]` (20) to scalone listy migracji z R5.13, R5.x i R6. Publiczne `screen_id`, `state_id`, `component_id` i `element_id` z HTML RC3 są niezmienione.

## Usunięte ID (w R7-RC1)

W R7-RC1 nie usunięto żadnego stanu, ekranu, komponentu ani elementu HTML. Usunięcia z R7-RC2 opisuje sekcja „Usunięte i połączone ID w R7-RC2” niżej.

## Liczby względem kryteriów migracji (B5) — do odbioru

- **Instancje: 192 zamiast 185** = 185 z manifestu RC3 − 1 (`{{ micButtonTestId }}`) + 2 (B3) + 6 elementów HTML, które manifest RC3 pomijał. Pełna zgodność HTML ↔ manifest: 0 rozbieżności.
- **Interakcje: 62 zamiast 59** = 59 z RC3 + 1 (podział B3) + 2 techniczne powłoki (`preview-state-select`, `preview-profile`, `product_ui: false`). **Interakcji produktowych jest 60.** Liczby 59 nie da się zachować przy jednoczesnym spełnieniu B3 i reguły „każda interaktywna instancja wskazuje jeden wpis `interactions[]`”.
- **Instancje nieosiągalne w zadeklarowanych stanach** (zachowane dla stabilności ID, opisane w `visibility.note`): `voice-sample-status`, `voice-sample-error` (martwy kod od RC2) oraz `voice-list-empty` (brak fixture z pustą listą głosów w RC3).


## VT-VIRTUALTUTOR-PROTOTYPE-R7-RC2 — zmiany po przeglądzie użytkownika (26.09)

Źródło: uwagi z przeglądu prototypu przekazane 26.09. Status decyzji prowadzi Lider w rejestrze decyzji. Każda pozycja poniżej zmienia widoczne UI lub zachowanie względem RC3/R7-RC1, więc wymaga odbioru.

### Mikrofon: jeden element, cztery stany
1. **Jeden przycisk mikrofonu z tekstem wszędzie** (kompozytor rozmowy, treningu, pytań profilu i testy onboardingu): pigułka z ikoną w okręgu przy lewej krawędzi i wyśrodkowanym napisem. Stany: gotowy „🎙 Rozpocznij nagrywanie” (turkus) · nagrywanie „■ Zakończ nagrywanie” (czerwony, pulsujący pierścień) · rozpoznawanie „Rozpoznaję mowę” (jasna pigułka, ciemnoturkusowy okrąg z falującymi kreskami, **nieaktywny**) · wyłączony (wyszarzony). Powód: jeden wygląd dla tej samej czynności; tekst mówi, co się stanie.
2. **„Nagraj ponownie”** ma ten sam wygląd co „Rozpocznij nagrywanie” (wcześniej przezroczysty przycisk z obrysem).
3. **Brak „Anuluj rozpoznawanie” i ✕.** Aplikacja nie ma akcji anulowania rozpoznawania.
4. **Usunięte z kompozytora:** napis „Słucham” (`composer-recording-status`), miernik poziomu (`composer-meter`) i status z kropkami „Rozpoznaję mowę…” (`composer-processing-status`). Stan pokazuje sam przycisk. Miernik zostaje w testach onboardingu.
5. **Podpowiedź przy rozpoznawaniu:** „Zamieniam Twoją wypowiedź na tekst…”.
6. **Stała wysokość kompozytora** we wszystkich stanach (Mac 91 px; telefon: rozmowa i trening 210 px, pytania profilu 162 px). Wcześniej rozpoznawanie było niższe, bo znikała podpowiedź.
7. **Telefon:** przycisk mikrofonu obok „Wyślij” ma szerokość według treści (siatka `minmax(0, max-content) 1fr auto`, bez stałych szerokości, napis zawija się przy długich tłumaczeniach); pełna szerokość tylko dla przycisku, który stoi w wierszu sam. Na telefonie nagrywanie i rozpoznawanie są wyśrodkowane w pionie w obszarze kompozytora.

### Rozmowa
8. **Stan `chat-sending` połączony z `chat-typing`.** Jedno zapytanie HTTP do modelu: od kliknięcia „Wyślij” wiadomość ucznia jest od razu w rozmowie, a tutor „pisze” do czasu odpowiedzi. Stany: 72 → 71. Usunięte: `chat-sending`, `chat-sending-status`, `fx-chat-sending`.
9. **Menu i potwierdzenia na telefonie otwierają się pod wyzwalaczem** (wariant języka, profil ucznia, „Wyczyść rozmowę”, „Zakończ rozmowę”) zamiast dolnego arkusza z przyciemnieniem. Zamykanie: ponowny klik wyzwalacza, Escape, wybór opcji, „Anuluj”. Przyciski w menu i potwierdzeniach mają 44 px na telefonie. Powód: palec jest przy wyzwalaczu u góry ekranu. Instancje arkusza (`variant-sheet-scrim`, `variant-sheet-close`, `sheet-scrim`, `sheet-close`, `{{ c6.sheetId }}`) zostają w HTML jako nieosiągalne, ID zachowane.
10. **Potwierdzenie „Zakończyć rozmowę z …?” ma opis:** „Historia tej rozmowy zostanie zapisana i w dowolnym momencie możesz do niej wrócić.” (nowy `finish-conv-confirm-body`). W aplikacji tego tekstu nie ma, więc to nowa treść do wdrożenia.
11. **Zmiana głosu z rozmowy:** lista otwiera się z zaznaczonym bieżącym głosem i widocznym „Ten głos mi odpowiada” (także w `wizard-voice-change-only`).
12. **Poprawka przyciemnienia:** menu wariantu na telefonie było pod przyciemnieniem (stare `z-index`). Błąd był już w RC3.

### Trening (wersja 1c)
13. **Nagłówek treningu bez zielonego tła** (ciepła biel, jak w rozmowie) z plakietką **TRENING** (`training-mode-badge`) zamiast „Correcting:”.
14. **Przypięta karta „ĆWICZYSZ ZDANIE”** pod nagłówkiem, ze zdaniem do przećwiczenia (`training-task-sentence`, dawniej `training-header-correction`) i „Odsłuchaj wzór” (`training-task-replay`).
15. **Tło sceny treningu** `#f3f9f1`, zielona ramka pola i podpowiedź w pustym polu: „Powiedz albo wpisz zdanie…”. Zmienia to wymaganie z briefu R6 („zielony drugi nagłówek”).

### Pozostałe
16. `characters-returning` (telefon): plakietka „OSTATNIO” była ucięta od góry; teraz stoi w całości w karcie nad portretem.
17. `variant-gate` i błędy uprawnień (telefon): „Zostań przy English US” i „Sprawdź ponownie” mają pełną szerokość, jak przycisk główny.
18. **Powłoka podglądu** (`product_ui: false`): przyciski ‹ / › i klawisze ← / → do przechodzenia po stanach (`preview-state-prev`, `preview-state-next`, `preview-state-counter`). Pasek ma 2 wiersze.
19. **Katalog:** wpis `mic-control` pokazuje wyłącznie ostateczne wersje (5 pigułek); przykład kompozytora zgodny z ekranami.

### Liczby R7-RC2
71 stanów · 30 ekranów · 29 komponentów · 195 instancji · 65 interakcji (61 produktowych + 4 techniczne) · 74 fixture · 31 migracji ID.


## VT-VIRTUALTUTOR-PROTOTYPE-R7-RC3 — poprawka dowodów odbioru (bez zmian UI i zachowania)

Źródło: uwagi Lidera do odbioru R7-RC2 z 26.09. Decyzje produktowe z RC2 bez zmian.

### Usunięte i połączone ID w R7-RC2 (zapis skonsolidowany)

| from | to | rodzaj | powód |
| --- | --- | --- | --- |
| `chat-sending` (state_id) | `chat-typing` | stan połączony | Jedno zapytanie HTTP do modelu: od kliknięcia „Wyślij” jedno oczekiwanie (tutor pisze). Stany: 72 → 71. |
| `chat-sending` (screen_id) | `chat-typing` | ekran połączony | Jak wyżej. Ekrany: 31 → 30. |
| `fx-chat-sending` (fixture_id) | — | fixture usunięta | Fixture usuniętego stanu. Fixture: 75 → 74. |
| `chat-sending-status` (element_id) | — | element usunięty | Napis „Wysyłanie wypowiedzi” należał wyłącznie do usuniętego stanu. Nie miał kontraktu interakcji. |
| `composer-processing-status` | `composer-mic-button[data-state=processing]` | element zastąpiony | Napis „Rozpoznaję mowę” jest w przycisku mikrofonu. |
| `composer-recording-status` | — | element usunięty | „Słucham” usunięte; nagrywanie pokazuje „Zakończ nagrywanie”. |
| `composer-meter` | — | element usunięty | Miernik usunięty z kompozytora (zostaje w onboardingu). |
| `training-header-correction` | `training-task-sentence` | element przeniesiony | Zdanie w przypiętej karcie zadania (tryb treningu 1c). |

Wszystkie te wpisy są też w `prototype-manifest.json → id_migrations[]` z `revision: VT-VIRTUALTUTOR-PROTOTYPE-R7-RC2`. Pozostałe usunięte stany, ekrany, komponenty ani kontrakty interakcji nie występują.

### Zmiany w R7-RC3
1. **Rewizja** `VT-VIRTUALTUTOR-PROTOTYPE-R7-RC3` w README, manifeście, changelogu, `index.html` i `catalog.html`. Treść UI i zachowanie są identyczne z R7-RC2.
2. **Nowe, pełne coverage RC3** poza kanonicznym ZIP-em: 71 stanów × 5 profili = 355 zrzutów (`virtualtutor-prototype-r7-RC3-coverage.zip`). Zastępuje coverage RC1 jako dowód wizualny.
3. **Przegląd ręczny** wykonany i opisany w README → „Raport kontroli”.
4. Ten skonsolidowany zapis migracji `chat-sending` usuwa sprzeczność z sekcją „Usunięte ID” z R7-RC1.


## VT-VIRTUALTUTOR-PROTOTYPE-R7-RC5 — ujednolicenie dokumentacji i jawne stany tłumaczenia (bez zmian UI)

Źródło: uwagi Lidera do RC3 z 26.09 oraz decyzja B1. Status decyzji prowadzi Lider w rejestrze decyzji.

### Stany i fixture
| from | to | powód |
| --- | --- | --- |
| `fx-chat-reply-plain-translation-loading` (nakładka na `chat-reply-plain`, `&fixture=`) | stan `chat-reply-plain-translation-loading` + ta sama `fixture_id` | B1: każdy stan używany w odbiorze otwieralny przez `?state=` |
| `fx-chat-reply-plain-translation-ready` (nakładka) | stan `chat-reply-plain-translation-ready` + ta sama `fixture_id` | jw. |
| `fx-chat-reply-plain-translation-error` (nakładka) | stan `chat-reply-plain-translation-error` + ta sama `fixture_id` | jw. |
| parametr URL `fixture` | usunięty; obecność → ekran diagnostyczny | jeden sposób wyboru stanu |

Stany: 71 → 74 (nowe są stanami ekranu `chat-reply`, nie osobnymi ekranami; `chat-reply-plain` pozostaje stanem bez otwartego tłumaczenia). Fixture: 74, po jednym na stan. Ekrany: 30. `fixture_id` nie zmieniły się. Wpisy są w `id_migrations[]` z `revision: VT-VIRTUALTUTOR-PROTOTYPE-R7-RC5`. API: `setState(stateId)`; opcjonalny drugi argument przyjmuje wyłącznie własne fixture stanu.

### Dokumentacja ujednolicona z faktycznym RC3
1. **Menu i potwierdzenia:** we wszystkich klasach popover pod wyzwalaczem (spec §5.4, §5.5, `rr-overlays`, komponenty `anchored-menu` i `confirmation-dialog`, skutki `variant-pill`, `learner-profile-summary`, `new-conversation-button`, katalog). Szablon `tpl-bottom-sheet` i elementy `*-sheet-*` opisane jako nieużywane od R7-RC2 (ID zachowane).
2. **„Rozpoznaję mowę”:** nieaktywny, bez ✕ i bez anulowania (spec §5.7, §5.14, `mic-control`, katalog). Nazwa dostępna `composer-stop-recording` = „Zakończ nagrywanie”.
3. **Liczby i URL:** 74 stany, 74 fixture, 30 ekranów; `?state=` bez `fixture` (README, manifest `url_contract`, komentarz `index.html`).
4. **Opisy odziedziczone z RC1/RC2 usunięte lub oznaczone jako historyczne:** `Więcej` i `conversation-more` (katalog), zielony nagłówek treningu `#e8f4e6` (spec §5.2), miernik i „Słucham” w kompozytorze, `chat-sending` w warunkach zajętości i skutku „Wyślij”, arkusze w safe area i promieniach, liczby 72/75 i anulowanie w sekcjach R7-RC1 changelogu (adnotacje „stan R7-RC1”).
5. **Narzędzia podglądu:** `technical_ui` obejmuje `preview-state-prev`, `preview-state-next`, `preview-state-counter`.

## Historia migracji ID (R5–R10-RC1)

Przeniesione z `id_migrations[]` manifestu R10-RC1. Manifest v3 zawiera wyłącznie migracje bieżącej rewizji.

| from | to | rewizja | powód |
| --- | --- | --- | --- |
| `progress` | `conversation-complete` | R5.13 | semantic_correction: Stan oznacza zakończenie rozmowy, nie wyliczony postęp. Brak aliasu renderującego stary stan. |
| `wizard-voice-f-missing` | `wizard-voice-unavailable-with-fallbacks` | R5.13 | screen_consolidation: Jeden ekran wizard-voice-unavailable; roznica to fixture fallbackVoices. |
| `wizard-voice-handoff` | `wizard-voice-unavailable-empty` | R5.13 | screen_consolidation: Jak wyzej; pusty fixture nie renderuje listy. |
| `voice-error-missing` | `voice-unavailable-icon` | R5.x | migracja elementu R5.x |
| `voice-settings-handoff` | `voice-unavailable-icon` | R5.x | migracja elementu R5.x |
| `voice-missing-heading` | `voice-unavailable-heading` | R5.x | migracja elementu R5.x |
| `voice-settings-handoff-heading` | `voice-unavailable-heading` | R5.x | migracja elementu R5.x |
| `voice-missing-body` | `voice-unavailable-description` | R5.x | migracja elementu R5.x |
| `voice-settings-handoff-body` | `voice-unavailable-description` | R5.x | migracja elementu R5.x |
| `conversation-complete (state_id)` | `null` | R6 | usunięty; po potwierdzeniu zakończenia → characters-select |
| `conversation-complete-*` | `null` | R6 | R6: zmiana semantyki lub usunięcie |
| `header-progress, header-progress-dot-1..4` | `null` | R6 | R6: zmiana semantyki lub usunięcie |
| `debug-state-picker, debug-state-select` | `preview-state-select (powłoka, product_ui:false)` | R6 | R6: zmiana semantyki lub usunięcie |
| `mic-icon` | `mic-check-stop[data-state=recording]` | R6 | R6: zmiana semantyki lub usunięcie |
| `speech-icon` | `speech-check-stop[data-state=recording]` | R6 | R6: zmiana semantyki lub usunięcie |
| `voice-sample-status` | `voice-option-<id>-preview (voice-preview-state)` | R6 | R6: zmiana semantyki lub usunięcie |
| `voice-download-more-link` | `voice-add-voices-toggle + open-voice-settings` | R6 | R6: zmiana semantyki lub usunięcie |
| `correction-wrong` | `null` | R6 | R6: zmiana semantyki lub usunięcie |
| `welcome-wordmark` | `null` | R6 | duplikat app-wordmark |
| `conversation-more (tylko wcześniejszy kandydat R6)` | `new-conversation-button + chat-finish widoczne bezpośrednio na mobile` | R6 | R6: zmiana semantyki lub usunięcie |
| `translation-loading (fixture)` | `fx-chat-reply-plain-translation-loading` | VT-VIRTUALTUTOR-PROTOTYPE-R7-RC1 | B1: każda kombinacja stanu i nakładki ma własne fixture_id |
| `translation-ready (fixture)` | `fx-chat-reply-plain-translation-ready` | VT-VIRTUALTUTOR-PROTOTYPE-R7-RC1 | B1 |
| `translation-error (fixture)` | `fx-chat-reply-plain-translation-error` | VT-VIRTUALTUTOR-PROTOTYPE-R7-RC1 | B1 |
| `{{ micButtonTestId }} (wpis manifestu RC3)` | `composer-mic-button + composer-stop-recording` | VT-VIRTUALTUTOR-PROTOTYPE-R7-RC1 | B3: dwa publiczne ID mikrofonu kompozytora, dwa kontrakty interakcji; ID w HTML bez zmian |
| `chat-sending` | `chat-typing` | VT-VIRTUALTUTOR-PROTOTYPE-R7-RC2 | Jedno zapytanie HTTP do modelu: od kliknięcia Wyślij do odpowiedzi trwa jedno oczekiwanie (tutor pisze); aplikacja nie ma zdarzenia rozdzielającego „wysyłanie” od „pisania”. |
| `chat-sending-status` | `null` | VT-VIRTUALTUTOR-PROTOTYPE-R7-RC2 | Usunięty razem ze stanem chat-sending (napis „Wysyłanie wypowiedzi”). |
| `fx-chat-sending` | `null` | VT-VIRTUALTUTOR-PROTOTYPE-R7-RC2 | Fixture usuniętego stanu chat-sending. |
| `composer-processing-status` | `composer-mic-button[data-state=processing]` | VT-VIRTUALTUTOR-PROTOTYPE-R7-RC2 | Napis „Rozpoznaję mowę” jest w przycisku mikrofonu (nieaktywny w processing); bez osobnego statusu z kropkami. |
| `training-header-correction` | `training-task-sentence` | VT-VIRTUALTUTOR-PROTOTYPE-R7-RC2 | Tryb treningu 1c: zdanie przeniesione z nagłówka do przypiętej karty zadania; w nagłówku plakietka TRENING (training-mode-badge). |
| `composer-recording-status` | `null` | VT-VIRTUALTUTOR-PROTOTYPE-R7-RC2 | Napis „Słucham” usunięty; stan nagrywania pokazuje przycisk „Zakończ nagrywanie”. |
| `composer-meter` | `null` | VT-VIRTUALTUTOR-PROTOTYPE-R7-RC2 | Miernik poziomu usunięty z kompozytora (zostaje w testach onboardingu). |
| `fx-chat-reply-plain-translation-loading (nakładka na chat-reply-plain, &fixture=)` | `chat-reply-plain-translation-loading (state_id) + fx-chat-reply-plain-translation-loading` | VT-VIRTUALTUTOR-PROTOTYPE-R7-RC5 | Decyzja B1 (po RC3): każdy stan używany w odbiorze otwieralny przez ?state=; jedno fixture na stan. fixture_id bez zmian. |
| `fx-chat-reply-plain-translation-ready (nakładka na chat-reply-plain, &fixture=)` | `chat-reply-plain-translation-ready (state_id) + fx-chat-reply-plain-translation-ready` | VT-VIRTUALTUTOR-PROTOTYPE-R7-RC5 | Decyzja B1 (po RC3): każdy stan używany w odbiorze otwieralny przez ?state=; jedno fixture na stan. fixture_id bez zmian. |
| `fx-chat-reply-plain-translation-error (nakładka na chat-reply-plain, &fixture=)` | `chat-reply-plain-translation-error (state_id) + fx-chat-reply-plain-translation-error` | VT-VIRTUALTUTOR-PROTOTYPE-R7-RC5 | Decyzja B1 (po RC3): każdy stan używany w odbiorze otwieralny przez ?state=; jedno fixture na stan. fixture_id bez zmian. |
| `parametr URL fixture` | `null` | VT-VIRTUALTUTOR-PROTOTYPE-R7-RC5 | Usunięty; stan wybiera wyłącznie ?state=<state_id>. |
| `ios-iphone-16-pro-max` | `iphone-16-pro-max` | VT-VIRTUALTUTOR-PROTOTYPE-R10-RC1 | profile_rename: profile_id = target_id nazywa konkretne urządzenie używane do capture; wymiary, układ i wygląd bez zmian. |
| `ios-iphone-15` | `iphone-16` | VT-VIRTUALTUTOR-PROTOTYPE-R10-RC1 | profile_rename: profile_id = target_id nazywa konkretne urządzenie używane do capture; wymiary, układ i wygląd bez zmian. |
| `android-pixel-8` | `pixel-8` | VT-VIRTUALTUTOR-PROTOTYPE-R10-RC1 | profile_rename: profile_id = target_id nazywa konkretne urządzenie używane do capture; wymiary, układ i wygląd bez zmian. |
| `android-galaxy-s20` | `galaxy-s20` | VT-VIRTUALTUTOR-PROTOTYPE-R10-RC1 | profile_rename: profile_id = target_id nazywa konkretne urządzenie używane do capture; wymiary, układ i wygląd bez zmian. |

## Poprawki po uwagach Lidera, runda 2 (2026-11-15)

Żadna z trzech spraw nie była wcześniej zmieniana na prośbę Użytkownika, więc wprowadzono je bez dodatkowego pytania.

1. **Interlinia ≥ 1,4 dla wszystkich tekstów tłumaczonych**, nie tylko nagłówków: każda wartość bez jednostki poniżej 1,4 w `index.html` i `catalog.html` (aplikacja, strona WWW `#vt-landing`, także `@container vtl (max-width: 600px)`) podniesiona do 1,4, m.in. `.vtl-captions h3`, `.vtl-tutor h3`, `.vtl-step h3`, `.vtl-platform-name`, `.vtl-btn`, `.vtl-app-who b`, `.vtl-app-mode`, `.vtl-h1` na telefonie, pigułka trybu rozmowy, przycisk mikrofonu i główny przycisk docka, „Nie udało się · Odtwórz ponownie”, `stt-phrase`. Teksty bez jawnej interlinii dziedziczyły `normal` (ok. 1,2): dodano bazową regułę `html,body{line-height:1.4}` i `line-height:inherit` dla `button`, `input`, `textarea`, `select`. Wyjątek: znacznik numeru na ilustracji WWW (`line-height:1`, sama cyfra).
   Audyt na żywym DOM: każdy element z tekstem (poza `lang="en"`, liczbami i ikonami) w 92 stanach × mac-wide i iphone-16 oraz w całym katalogu - **0 elementów poniżej 1,4** (przed poprawką: ponad 190 rodzajów elementów w katalogu).
2. **Jedna interlinia dla 31 języków:** usunięto regułę `[lang|="th"],[lang|="hi"]{line-height:1.6}` ze stylów i z `responsive-spec.md`. Wartość wspólna 1,4 sprawdzona w th, hi i vi (tekst łamany na dwa wiersze w karcie korekty i na przycisku mikrofonu) - bez nachodzenia znaków. Kroje systemowe pism bez zmian.
3. **Paczka:** jeden ZIP `VT-VIRTUALTUTOR-PROTOTYPE-R12-RC1.zip` z katalogiem `prototype/` w korzeniu archiwum, jak w RC11.
4. **Kontrola** na 5 profilach - wynik w README.
