# Ogrodnik Dalekich Krain — specyfikacja responsywności i ruchu

## r28 „Środkiem ścieżki, mocniej w wietrze” (2026-12-28)

- **Ruch w tle próby** (`component.garden-wind`), w pikselach mapy: kołysanie najwyżej 1,25 px, zwykły podmuch najwyżej 4,4 px, mocny najwyżej 6,7 px i o 1,2 s dłuższy; razem z kołysaniem najwyżej 8 px. Mocny jest drugi, a potem po jednym albo dwóch zwykłych. Zastępuje liczby r27.
- **Trasy scen** idą co najmniej 12 px mapy od brzegu drogi, a na drodze węższej niż 48 px co najmniej ćwierć jej szerokości; wyjątkiem są przejścia w bramach.

## r27 „Lekki wiatr” (2026-12-28)

- **Ruch w tle próby** (`component.garden-wind`) jest liczony w pikselach mapy, więc w każdym oknie rusza się ta sama część rośliny. Kołysanie: dwa okresy (ok. 5 s i 3 s), odchylenie najwyżej 1 px mapy; podmuch najwyżej 3 px mapy, co 12–18 s, pierwszy po 5 s.
- **Motyl** (26 px na telefonie, 36 px w układzie szerokim) pierwszy raz po ok. 9 s, potem co 22–34 s. **Płatki** na telefonie 3, w układzie szerokim 5 na podmuch. **Śnieg** 12 i 22 płatki.
- **Warstwa** leży pod planszą, trójką, licznikami i przyciskami i nie przyjmuje dotyku.
- **Ograniczenie ruchu:** tło stoi, drobiazgów nie ma.
- **Etykieta sceny a ogrodnik:** gdy głowa ogrodnika weszłaby pod etykietę u góry, etykieta gaśnie w 300 ms, zanim do tego dojdzie (zapas 8 px), i w tej części sceny nie wraca; gdy stoi pod nią od początku, etykiety nie ma wcale. Dotyczy wyjść bramą oraz miejsc Lodowy staw 5 i Staw z liliami 5.
- **Nazwa krainy na mapie poziomów** mieści się w jednym wierszu bez wielokropka: czcionka maleje z 20 px, najmniej do 12 px, a podpis „Ogrody a–b” nie jest od niej większy (najmniej 11,5 px).

## r26 „Ogród z nazwą” (2026-12-28)

- **Etykieta próby** (`component.level-label`): nazwa zakątka, jeden wiersz, w tym samym miejscu i z tą samą wysokością. Okno węższe niż 375 px: czcionka maleje, najmniej do 11,5 px, bez wielokropka. Układ szeroki: jeden wiersz, a gdy brakuje szerokości, dwa wiersze. Wzmianki niżej o „Poziom n · ogród” są historyczne.
- **Kwiat Konewki** (`component.combo-badge`), układ szeroki: pas nad planszą 112 px; w każdym z trzech etapów kwiat kończy się co najmniej 8 px pod licznikiem celu.
- **Scena, telefon:** nazwa zakątka 22 px, najwyżej dwa równe wiersze.

## r24 „Ślimak w drodze” (2026-12-27)

- **Ujęcia ślimaka** według kąta drogi od pionu: do 16° z tyłu, do 42° ze skosu, dalej z boku. Rozmiar ślimaka bez zmian w każdym oknie.
- **„Nie zapisano”, telefon w pionie od 384 px szerokości z miejscem na komunikat:** przycisk po lewej, tekst nad plakietką sadzonek. Węższe okno: pas.
- **Pas w telefonie poziomo:** 852×393 y 102–132, licznik celu 139,5–177,5; 852×340 y 75–105, licznik 113–151. Zastępuje liczby z tabeli niżej.

## r23 „Jeden powód, cały ogród” (2026-12-27)

- **Sceny ogrodu (`ogrod.html`) na całe okno:** kadr logiczny (393 × 852 w pionie, 1440 × 900 w pozostałych) mieści się w oknie w całości, a mapa ogrodu wypełnia resztę okna; pasów po bokach nie ma. Gdy mapa nie sięga krawędzi, kadr powiększa się, aż ją zakryje (3440 × 1300: 4%). Przyciemnienie, czerń i poświaty na całe okno; napisy na środku u dołu okna, w tej samej wielkości.
- **Kamera zaczyna i kończy w ujęciu tła gry:** mapa nie przeskakuje między grą a sceną. Dojazd: 1700 ms na początku i 1500 ms na końcu, przed gaśnięciem; telefon w pionie 1500 i 1440 ms, z końcem razem z końcem gaśnięcia (BACK + 500 ms).
- **Granice (telefon w pionie):** kamera na końcu najwyżej 62% okna na sekundę, napis z ogrodnikiem w kadrze co najmniej 0,9 s. Czasy scen bez zmian.
- **Karta porażki:** tytuł w jednym wierszu na 320 px w obu językach.

## r22 „Złote przyciski” (2026-12-27)

Pauzy nie ma (przycisk, panel, stany); wzmianki o niej niżej są historyczne.

- **Przyciski z napisami:** okna 56 px, menu 78 px wysokości; na 320 px napis menu 18 px, okrągła ikona 34 px.
- **Tabliczka „Nie ma już miejsca na żadną sadzonkę”:** napis 19 px w jednej linii; niskie okno i telefon w poziomie 15 px i 40 px wysokości, dłuższy napis w dwóch liniach, gdy się nie mieści; nigdy na liczniku celu.
- **„Od nowa”:** okrągły przycisk co najmniej 44 px na prawo od przycisku z „Kontynuuj”.
- **Objaśnienie:** pokaz raz: krok 2 po 3,2 s, krok 3 po 11,5 s, koniec po ok. 14 s, potem „Pokaż jeszcze raz”. Druga strona ma cztery obrazki z opisem. Bez przewijania.

## r38 „Bukiet i pszczoła” (2026-12-30)

- Pszczoła (`component.bee-mark`): 60 px na telefonie, 84 px na tablecie i Macu, 50 px na telefonie w poziomie i 44 px na niskim telefonie. Droga to najdłuższy wolny odcinek górnej ramy (8 px od paska podlewania, licznika celu i nazwy ogrodu), a w telefonie w poziomie i na niskim telefonie (dwa liczniki zajmują całą ramę) górny pasek między domem a przełącznikami. Uniesienie i podskok kończą się przed licznikiem nad pszczołą.

## r31 „Kot w pierwszym ogrodzie” (2026-12-29)

- Kot (`component.cat-mark`) ma wielkość i miejsce liczone jak Śnieżna kula w r19 (`BG.placeGlobe`), na każdym profilu. W Ogrodzie 1 nie ma znaku zasady, więc na telefonie w pionie zajmuje całe wolne miejsce obok doniczki.

## r20 „Otwarta droga” (2026-12-26)

- **Koniec podróży, okno węższe niż 360 px:** koła krain 48 px, tytuł karty 21 px. Reszta układu bez zmian.

## r19 „Znak Śnieżnej kuli” (2026-12-26)

Wielkość d i miejsce kuli (`BG.placeGlobe`); s = pole planszy, R = prawy brzeg ostatniej kolumny:

- **Telefon i tablet w pionie:** górna rama przy prawym rogu, lewy brzeg kuli w R − 1,15 d, dół kuli 4 px nad górnym brzegiem planszy. d = min(76 px, tablet 92 px; tyle, ile zostaje obok doniczki i znaku zasady z odstępami po 8 px), nie mniej niż 1,3 s. Znak zasady stoi 8 px na lewo od kuli: na telefonie sam obrazek 44 px, 5 px niżej niż środek paska (8 px pod licznikiem celu), na tablecie z napisem.
- **phone-merged:** d = 56 px, w środku wolnego miejsca między doniczką a licznikiem celu, licząc 1,12 d (przechył w prawo). Znak zasady zostaje na górnym pasku.
- **Telefon w poziomie:** d = 50 px, na górnym pasku, w środku między domem a przyciskami po prawej (ruch tła i dźwięk), dół równo z paskiem.
- **Mac:** bez zmian: 90 px, na górnej ramie, odsunięta od rogu o 0,7 d.
- **Przechył:** obrót 24° (podgląd linii) i 38° (obrót grządki) wokół środka podstawy, bez przesunięcia.

## r18 „Podróż ślimakiem” (P1–P12, 2026-12-26)

- **Mapa krain:** obraz krainy zawsze na szerokość okna; świat przesuwa się w pionie za ślimakiem (ślimak na 80% wysokości w pionie, 72% w szerokim). Pod domkiem mapa kończy się równo z dołem okna.
- **Pion (wysokość > 1,2 szerokości; telefony i tablet):** widać od 3 do 4 krain przed ślimakiem (tablet 2–3), brama na całe okno.
- **Szerokie okno i telefon w poziomie:** widać jedną krainę z bliska; na początku podróży kamera zjeżdża z trzeciej krainy do domku (3,4 s); zeskok przy bramie na mapie.
- **Ślimak:** stała szerokość przez całą drogę. Szerokie okno i telefon w poziomie: widoczny ślimak ma 19% szerokości okna (obraz razem z przezroczystymi brzegami 22,9%). Pion: obraz 24% okna, widoczny ślimak ok. 20%.
- **Obrazy map:** pion bierze `map-<kraina>-phone.webp` (szerokość 1200 px), pozostałe okna `map-<kraina>.webp` (2752 px). W scenie są tylko krainy, które kamera pokaże (3–6).
- **Przycisk domu:** lewy górny róg, 16 px od krawędzi, w pionie pod górnym marginesem `--pad-t`; nad mapą, bramą i tabliczką. Przerywa scenę. Stuknięcie w scenę albo Escape przyspiesza ×3.
- **Start:** obrazy są zdekodowane i narysowane zawczasu (`warm()`), dopiero potem scena wchodzi w 400 ms.
- **Ograniczenie ruchu:** jedna stała klatka przez 3000 ms (ogrodnik przy bramie macha, tabliczka z nazwą krainy), wejście w 150 ms.

## r17 „Strona główna i objaśnienie gry” (G1–G10, 2026-12-26)

Zastępuje wszystkie wcześniejsze opisy ekranu startowego; wzmianki niżej o karcie mapy podróży, haśle, znaku i tle `blossom-wall` są historyczne.

- **Obraz** (`component.home-picture`): przykrywa całe okno. Okno wyższe niż szerokie — `bg-home-phone.webp`, pozostałe — `bg-home-wide.webp`. Kadr liczy `BG.homeCrop`; prostokąt postaci (ślimak z ogrodnikiem) w ułamkach obrazu: pion 0,09–0,92 × 0,447–0,772, szeroki 0,597–0,996 × 0,158–0,886.
- **Pion:** od góry rząd przycisków 44 px (margines `--pad-t`), nazwa, ślimak, przyciski menu przy dolnym marginesie (do 560 px szerokości, odstęp 12 px). Postać ma szerokość najwyżej okna bez 16 px i stoi w środku wolnego miejsca między nazwą a przyciskami; obraz nigdy nie odsłania krawędzi okna.
- **Poziomo:** obraz przy prawej krawędzi. Kolumna po lewej kończy się 16 px (mac-wide 32 px) przed postacią: telefon do 400 px, mac-wide do 560 px (przyciski do 440 px). Na telefonie wszystkie cztery okrągłe przyciski stoją nad kolumną, bo w prawym rogu zasłaniałyby domek; mac-wide ma przyciski dźwięku w prawym górnym rogu.
- **Nazwa** (`component.wordmark`): najwyżej dwa wiersze, wysokość wiersza 0,98. Rozmiar od największego: pion 13,6% szerokości okna (najwyżej 84 px), telefon w poziomie 48 px, mac-wide 76 px; maleje co 1 px, aż mieści się w szerokości i zostawia wysokość postaci.
- **Niskie okno w pionie** (niższe niż 640 px, `is-low`), komunikat (`is-tight`) i telefon w poziomie: przyciski 56 px (z komunikatem w poziomie 50 px; w dużym oknie z komunikatem 65 px), etykieta 18 px, podpis 13,5 px.
- **Podpis „Kontynuuj · Ożywione ogrody: N”**: zawsze jeden wiersz, 13 px (telefon w poziomie 12,5 px, okno węższe niż 360 px 12 px).
- **Komunikat nieudanego wczytania gry**: dwa wiersze na każdym oknie (dawniej w poziomie jeden).
- **Objaśnienie** (`component.game-explanation`): pion — opis, grządka, kroki, przycisk; pole 44 px (iphone-se 34–38, phone-short 28, phone-small 27). Telefon w poziomie — karta do 680 px, tekst po lewej, grządka z polem 34 px po prawej. mac-wide — karta 460 px, pole 50 px (okno niższe niż 760 px: 44 px). Bez przewijania na wszystkich targetach w pl i en.
- **Ruch objaśnienia:** od r22 pokaz leci raz (ok. 14 s), patrz r22. Ograniczenie ruchu: stała klatka z pełnym rzędem i pełną kolumną.

## r16 „Losowy ogród” (L1–L12, 2026-12-26)

- Każda gra ma układ próby poziomu; wynik, rekord, wstęga wyzwania, panel końca gry i dawne tła nie istnieją. Wzmianki niżej o nich i o ich stanach są historyczne.
- **Etykieta próby** losowego ogrodu: samo „Losowy ogród” w miejscu „Poziom n · ogród”, ta sama tabliczka i wysokość wiersza.
- **Karta porażki** ma trzy przyciski: telefon w pionie w kolumnie, w poziomie w jednym rzędzie (karta do 560 px), mac-wide „Jeszcze raz” nad parą.
- **Karta wygranej:** wiersz „Ożywione ogrody: N” w złotej pigułce (ikona 30 px, tekst 17 px).

## r14 „Zima i koniec podróży” (Reprezentant W1–W12, 2026-12-24)

- **Słońce** (`component.sunray-mark`): 1,1 pola z promieniami, w pokazie 1,15 pola; bez krążka. Wchodzi na pierwsze pole rzędu na 0,36–0,42 pola. Na wąskim telefonie maleje, żeby zmieścić się w oknie, najniżej do 0,95 pola (`BG.sunFit`); w 640 × 360 wchodzi na 0,63 pola. Kwiat i podgląd z pierwszego pola tego rzędu rysują się nad słońcem (`.is-sunspot`). Pas światła leży pod polami i wystaje w odstępach, a dno pól rozjaśnia `rgb(255 211 84 / .24)`. Kwiaty, ramki, ziemia i podświetlenie linii są nad światłem.
- **Gil** (`component.bullfinch-mark`): 1,05 pola, przy prawym górnym rogu pola swojego kwiatu, w połowie poza polem; piórko 0,9 pola w tym samym miejscu następnego kwiatu. Bez kwiatów Gil stoi na ramie nad pierwszą kolumną.
- **Śnieżna kula** (`component.globe-mark`): miejsce i wielkość opisuje sekcja r19. Klatki „Przed” i „Po” kuli stoją obok siebie w telefonie niższym niż 600 px.
- Znaki nie przyjmują dotyku i nie zmieniają rozmiaru ani położenia planszy.
- **Czas kuli:** przechył z postojem 300 ms, obrót 900 ms, osadzenie 160 ms. Obrót jest jedną warstwą z przekształceniem; w połowie drogi grządka maleje do 0,71, więc jej rogi nie wychodzą za ramę. Kwiaty i przeszkody cały czas stoją prosto. Do końca obrotu nie można podnieść sadzonki.
- **Czas Promienia:** rozbłysk na rzędy obok 450 ms, potem rozkwit. Światło schodzi po całym ruchu 600 ms; z ostatniego rzędu gaśnie i zapala się w pierwszym (400 ms). Po sadzonce bez linii rusza po 500 ms.
- **Czas Gila:** podrywa się z rozkwitem swojego kwiatu, krąg 300 ms, rozkwit ośmiu pól, przelot 750 ms.
- reduced-motion: przenikanie 150 ms; plansza od razu obrócona, Gil i światło od razu w nowym miejscu.

## r13 „Złoty Sad” (Reprezentant 2026-12-24)

- **Jeż przy planszy** (`component.hedgehog-mark`): krążek ma do 1,05 pola, wchodzi na pierwsze istniejące pole rzędu na 0,34 pola i jest wyśrodkowany na rzędzie. Telefon w pionie: rama + odstęp + 16 px marginesu + 0,34 pola. Tablet, telefon w poziomie i Mac: 1,05 pola. W pokazie 1,1 pola. Rozmiar i położenie planszy bez zmian. `pointer-events: none`.
- **Znak rzędu Jeża:** warstwa tła pola `rgb(255 186 84 / .16)` we wszystkich istniejących polach rzędu, na każdym oknie tak samo. Podświetlenie linii przy przeciąganiu leży nad nim i ma obrys, znak obrysu nie ma. Przejście do następnego rzędu trwa tyle, co powrót Jeża (700 ms); reduced-motion: przezroczystość 150 ms.
- **Czas Jeża:** rozgląda się 400 ms, do kwiatu 160 ms + 90 ms na pole (najwyżej 520), przy kwiecie 220, postój 200, powrót przy następny rząd 700 ms.
- **Czas Grabi:** pojawienie i postój 500 ms, zsunięcie 1000 ms, zniknięcie 250 ms.
- reduced-motion: przenikanie 150 ms; Jeż od razu stoi przy następnym rzędzie, grabie się nie pokazują.

## r11 „Nowe krainy: sześć zasad i koniec podróży” (Reprezentant Q-R11-1…6, 2026-12-23)

- **Karta z dwiema zasadami:** w pionie i na Macu jedna pod drugą; telefon w poziomie obok siebie.
- **Telefon w poziomie, karta celu:** przycisk domu stoi w lewym górnym rogu okna, żeby nie zasłaniał obrazka zasady.
- **Koniec podróży:** telefon w poziomie i Mac: karta po lewej, altana i ogrodnik widoczne po prawej; podpisy krain ≥ 11,5 px.
- **Czasy zasad:** lot nasion 420 ms i wyrastanie 400 ms; Krąg 620 ms; Zbiór 700 ms; Ślizg: postój 160 ms, potem 75 ms na pole, razem najwyżej 860 ms; postój między zasadami 300 ms.
- reduced-motion: każda zasada to przenikanie 150 ms, Ślizg bez ruchu.

## r10.8 „Sadzonka rośnie w całości” (Tomasz 2026-12-23 „wersja B”)

- **Wzrost po posadzeniu** (każdy układ): Po posadzeniu kwiat z trójki do 20% czasu siada na ziemi jako kwiat małej sadzonki (34% pełnej wielkości), spod niego pokazuje się jej łodyga z liśćmi (12–20%), a od 20 do 92% cała roślina rośnie od dolnej krawędzi do pełnej wielkości z lekkim odbiciem. Sadzonka w żadnej chwili nie jest mniejsza niż 34% swojej pełnej wielkości, a pole ani przez klatkę nie jest puste. Czas 1000 ms, w polu czyszczonej linii 400 ms (potem rozkwit linii). Krzywe: siadanie `cubic-bezier(.215,.61,.355,1)`, wzrost `cubic-bezier(.34,1.36,.64,1)`. Kwiat z trójki znika od 20 do 32% nad tym samym kwiatem na obrazie rośliny.
- Pole zbite następnym ruchem w czasie wzrostu: kopia znika z początkiem rozkwitu pola.
- reduced-motion: bez wzrostu.

## r10.7 „Niskie okna laptopa” (Reprezentant Q-BLG167-4, Q-BLG167-5, Q-LW-1, 2026-12-21)

Tylko układ szeroki (okno ≥ 1024 px). Nowe targety: `mac-laptop` 1440×800, `mac-low` 1280×720.

- Ekran gry: bez zmian reguły r10.5 (`BG.fitHeight`, gałąź `wide`): pole planszy = min(pole naturalne, ⌊(okno − 156 − 9·odstęp − 2·rama) / 8⌋) — przy oknie niższym niż 720 px plansza maleje (1440×680: 59 px, 1440×620: 51, 1024×700: 61, 1024×640: 54); pole w trójce i slot z szerokości i wysokości kolumny (okno − 120); gniazdo karty ruchu 150–216 px. Komunikat błędu zapisu (88 px z odstępem) leży na wierszu wyniku (`saveOver`, wyśrodkowany na karcie wyniku, 380 px), gdy kolumna z nim nie mieści się w oknie: kolumna 79 + 76 + 72 + slot + gniazdo + 88 > okno − 120 (1440×800, 1280×800, 1280×720 tak; 1440×900, 1024×768 nie).

## r10.5 „Tablet w pionie” (decyzja Reprezentanta produktu 2026-12-18, zasada 6 „wykorzystać dostępne miejsce”)

Na `tablet-narrow` (820×1180) plansza miała pole 46 px w kolumnie 440 px, a nad grupą gry zostawało ok. 400 px pustego tła.

- **Tablet w pionie** (`geo.tablet`): okno 700–1023 px szerokości (`BG.TABLET_MIN` = 700, poniżej `BG.WIDE_MIN`) i wyższe niż szerokie. Kolumna do 760 px (`BG.TABLET_COL_MAX`; zmienna CSS `--col-w` zastępuje stałe 440 px w `.bg-phone .bg-screen` i pasku awarii), margines boczny 16 px, odstęp i rama planszy 4 / 8 px (jak mac-wide).
- Pole planszy c = największe, przy którym (1) plansza mieści się w szerokości treści, (2) trzy sloty i dwa odstępy 12 px mieszczą się w szerokości treści, (3) układ naturalny mieści się w wysokości okna: góra 59 + nagłówek 48 + wiersz poziomu 24 + 8 + wynik 58 + pasek 56 + plansza + **44** + trójka + dół 34. Odstęp plansza–trójka 44 px (telefon 16) mieści licznik sadzonek w zwykłym wariancie (ikona 34, liczba 24) nad prawym slotem, bez zasłaniania pól. Nigdy mniej niż pole z reguły telefonu.
- Trójka: pole p = round(c / 2), odstęp 3 px; slot 5·p + 4·3 + 40 szeroki (20 px z każdej strony — rama obrazu slotu ma ok. 14 px, więc linia 5 nie dotyka ramy) i 5·p + 4·3 + 42 wysoki.
- `tablet-narrow` 820×1180, przed → po: kolumna 440 → **760 px**, pole planszy 46 → **70 px**, plansza 407 → **612 px** (x 104–716, y 253–865 w `game.level-11`), odstęp / rama 3 / 6 → 4 / 8, pole w trójce 20 → **35 px**, slot 128×126 → **226×229 px**, trójka 408 → 728 px (917–1146), licznik sadzonek 152×46 (880–926, 9 px na trójce, jak na telefonach). Okno bez przewijania we wszystkich sprawdzonych stanach (poziom, cel, linia 5 w trójce, brak ruchu, błąd zapisu — komunikat w pasie zamiast wiersza poziomu, `saveBand`, jak na niższych telefonach).
- Ekran startowy i mapa podróży korzystają z tej samej kolumny (`--col-w`): przyciski menu do 560 px, wyśrodkowane (jak mac-wide; bez tego 728 px), obrazek krainy bez zmian (do 400 px); mapa na całą szerokość okna jak dotąd.
- Bez zmian (pomiar przed i po, `tmp/r10.5/measure10.cjs`, `game.level-11` i `game.no-moves-classic`): iphone-standard, iphone-se, android-standard, mobile-compact, mobile-large, phone-short, phone-landscape, phone-landscape-short.
- **mac-wide — poprawka marginesu slotu z r10.4**: przy marginesie 8 px linia 5 leżała na ramie obrazu slotu (widoczne na zbliżeniu trójki przy 2× w pierwszym przebiegu r10.5; po poprawce `tmp/r10.5/shots/trojka-mac-wide-no-moves-classic.png`). Margines 20 px jak na tablecie: pole w trójce 32 px bez zmian, slot 188×190 → **212×214 px**, kolumna 588 → **660 px**, siatka gry 564 + 72 + 660 = 1296 px (plansza x 72–636, kolumna 708–1368).
- Zwarta plakietka licznika sadzonek (iphone-se, phone-short, `phone-merged`): słowo 11,5 px (było 10 px; decyzja Reprezentanta — minimum tekstu drugorzędnego z r9.9.13); „18 sadzonek” 110×26 px, prawa krawędź 6 px od krawędzi okna 375 px, bez nachodzenia na pola i kawałek.
- Podgląd położenia (R-1.4, Q-N4-62): kwiat gatunku (`--flower`) na ciemnym dnie pola, biały obrys 2 px i poświata jak dotąd; kafle `tile-*` nie są rysowane w żadnym stanie.
- `ogrod.html`: kolumna trójki w scenach przejść ma szerokość `geo.sideW` (była stała 380 px — od r10.4 trójka mac-wide wychodziła na planszę).

## r10.4 „Większe sadzonki w trójce na Macu” (Tomasz 2026-12-18 „czy na macu sadzonki ie sa za male ?”)

Tylko układ szeroki (okno ≥ 1024 px, `BG.WIDE_MIN`); układy telefonu (pion, `phone-merged`, `landscape`) bez zmian.

- Pole kawałka w trójce ≈ 50% pola planszy: największe p ≤ round(pole planszy / 2), dla którego (1) trzy sloty i dwa odstępy 12 px mieszczą się w miejscu obok planszy (okno − 2·40 − plansza − 72, nie mniej niż 380 px) i (2) kolumna (wynik 79 + Podlewanie 76 + 3·24 + slot + gniazdo karty ≥ 150) mieści się w wysokości okna − 120. Odstęp pól 3 px przy p ≥ 24, inaczej 2 px. Gdy nic nie spełnia warunków, zostaje pole z reguły telefonu (18 px).
- Slot mieści największy kawałek gry (linia 5, R-1.2) z marginesem 8 px: szerokość 5·p + 4·odstęp + 16, wysokość 5·p + 4·odstęp + 18. Kolumna trójki = max(380, 3·slot + 24) px; nagłówek i siatka gry rosną razem z nią (`--side-w`).
- mac-wide 1440×900: pole w trójce 18 → **32 px**, odstęp 2 → **3 px**, slot 118×116 → **188×190 px**, odstęp slotów 13 → 12 px, kolumna 380 → **588 px**; linia 5 rysuje się 172×32 w slocie 188 px. Siatka gry 564 + 72 + 588 = 1224 px (plansza x 108–672, kolumna 744–1332). Zmierzone `game.level-11`: trójka 597–787, licznik sadzonek nad prawym slotem (552–606, jak dotąd nachodzi 10 px na górną krawędź trójki), Podlewanie 295–333, cel 169–233; `game.classic-start`: wynik 162–241, trójka 605–795. Elementy kolumny bez nachodzenia, okno bez przewijania (także `game.save-error-no-fit-with-cans`).
- Przeciąganie bez zmian: przeciągany kawałek ma pole planszy (64 px), punkt chwytu przeliczony proporcjonalnie z pola trójki.
- `tablet-narrow` (820 px) i `phone-landscape` (852 px) mają układ telefonu i poziomu — bez zmian (pole w trójce 20 i 18 px).

## r9 „Poziomy z celem” (Q-N4-1…Q-N4-10)

- **Nagłówek gry w poziomie** (`component.level-goal`): na telefonach w pionie licznik celu w miejscu dużego wyniku (r9.9.16: sama pigułka celu — worek przeszedł do trójki, ikona celu 38 px, liczby 30 px), wynik mniejszym wierszem pod nimi; mac-wide — w kolumnie po prawej planszy, nad pigułką Podlewania (ikona 48 px, liczby 40 px); phone-merged i telefon w poziomie — ikona 30 px, liczby 24 px. Cel z kolorami (poziom 8): pozycje obok siebie z kreską między nimi.
- **Worek nasion przy trójce** (r9.9.16, `element.game.seed-bag`): pigułka worka stoi nad prawym slotem trójki — prawa krawędź 6 px od prawej krawędzi trójki, dolna krawędź 10 px na górnej krawędzi trójki; warstwa (`position: absolute`, z-index nad trójką), nie zajmuje miejsca w układzie, więc żadne okno nie dostaje przewijania. Rozmiary jak dotąd: telefon w pionie ikona 34 px / liczba 24 px, mac-wide 42 / 30 px, phone-merged i telefon w poziomie 28 / 20 px. Ruch: przy każdym położeniu klocka liczba podskakuje (350 ms), a nad workiem wznosi się czerwone „−1” (20 px / 900, biała poświata): 650 ms ease-out — pojawia się (0–18%), wznosi o 16 px, znika (70–100%). Stała klatka: `game.level-bag-tick`. Wariant ≤ 5 (czerwień, puls 1,1 s) bez zmian.
- **Karta celu**: karta `component.panel` na środku ekranu, do 340 px (mac-wide 420 px), zasłona tylko nad planszą i trójką. Ruch: wejście 300 ms, postój do stuknięcia przycisku „Start” (r9.9.18; dawniej 2,5 s / 3,5 s), wyjście 300 ms i lot ikony 550 ms do licznika.
- **Plansza w kształcie**: pola `void` przezroczyste, pod nimi warstwa drewna i ziemi skrzyni tylko pod istniejącymi polami (`BG.shapeLayer`), rama ta sama. Rozmiar pola bez zmian.
- **Zazielenienie**: 500 ms od 250 ms po wyczyszczeniu linii, kolejno wzdłuż linii (+18 ms na pole); kruszenie cegły 450 ms z odłamkami; pęknięcie Kamienia 300 ms.
- **Rozkwit** (r9.9.14): kwiat na każdym polu kształtu planszy, falą rząd po rzędzie od dołu; krok fali = min(280 ms, 2300 / (rzędy − 1)), wzrost kwiatu 700 ms, razem ≤ 3 s; stuknięcie przyspiesza ×3; licznik worka się nie zmienia; dźwięk seed-bloom (aplikacja) raz na krok fali, coraz wyżej. Stałe klatki: `game.level-seed-bloom` (4 rzędy fali), `game.level-seed-bloom-end` (wszystkie pola).
- **Zysk wygranej** (r9.9.14) — usunięty w r9.9.16: karta wygranej nie ma wiersza „+k kropelek”, kropelki nie lecą do wskaźnika Podlewania, wygrana nie zmienia kropelek ani Konewek; stan `game.level-win-drops` usunięty (migracja do `game.level-win`).
- **Karta wygranej / panel porażki**: karta `component.panel` (do 380 px, mac-wide 460 px). r9.9.16: karta wygranej — tytuł, podtytuł celu, „Dalej” (bez kwiatów oceny i wierszy o nasionach).
- **Mapa poziomów**: mac-wide i tablet — cała mapa ogrodu w widoku (kadr dopasowany do miejsc poziomów, reszta tła rozmyta); telefon w pionie — mapa na pełną wysokość widoku, przewijana palcem w poziomie, kadr startowy na bieżącym miejscu; telefon w poziomie — jak mac-wide. Miejsca 54 px (numer ≥ 15 px niezależnie od skali mapy, `--inv`). Tytuł na telefonie: krótka nazwa krainy.
- **Ozdoba ukończonego miejsca** (r9.9.16, `element.journey.done-N`): jedna złota stokrotka 28 px (× `--inv`) w jasnej tabliczce, w prawym dolnym rogu zielony znak ukończenia 17 px (× `--inv`); zastępuje 1–3 kwiaty oceny.

## r8.7.2 „Wynik i Konewka przy błędzie zapisu” (Q201, R-4.5, R-7.5, R-7.6; decyzje Reprezentanta produktu 2026-12-04)

Powód: błąd zapisu potrafi trwać całą grę (tryb prywatny, Q201), więc na każdym oknie gracz widzi wynik, a komunikat „Brak miejsca — użyj Konewki” nie znika pod komunikatem zapisu. Dotyczy tylko stanów z komunikatem błędu zapisu; pozostałe stany na wszystkich 10 targetach bez zmian.

**Komunikat błędu zapisu — gdzie stoi** (`element.game.save-error`, `component.alert` `save-error`):

| Target | Położenie | Pas / komunikat | Cyfry wyniku | „Spróbuj ponownie” (pole dotyku) |
|---|---|---|---|---|
| mac-wide | pod trójką w kolumnie (r6, bez zmian) | 848–1228 × 737,5–801,5 | 170,5–233,5 | 44 px przycisku |
| iphone-standard, android-standard, mobile-large (tablet-narrow do r10.4; od r10.5 w pasie wiersza poziomu, `saveBand`) | między planszą a trójką (r6, bez zmian; miejsce na 76 px jest) | np. iphone-standard 627–691 | widoczne, nad paskiem | 44 px przycisku |
| iphone-se 375×667 | **pas w miejscu wiersza poziomu** (r8.7.2; było: na wierszu wyniku, wynik zasłonięty) | 16–359 × 59–95 | 103–145 | 32 px, pole 44 px: 59–103 |
| mobile-compact 360×800 | **pas w miejscu wiersza poziomu** (r8.7.2; było: na wierszu wyniku) | 16–344 × 107–143 | 189,5–231,5 | 32 px, pole 44 px: 107–151 |
| phone-landscape 852×393 | **pas w miejscu wiersza poziomu** (r8.7.2; było: na wierszu wyniku) | 427,5–807,5 × 96–132 | 139,5–181,5 | 32 px, pole 44 px: 96–140 |
| phone-short 375×548 | pas w miejscu wiersza poziomu (r8.7.1) | 16–359 × 52–88 | 96–138 | 32 px, pole 44 px: 52–96 |
| phone-landscape-short 852×340 | pas w miejscu wiersza poziomu (r8.7.1) | 399,5–779,5 × 69–105 | 113–155 | 32 px, pole 44 px: 69–113 |

- Reguła (`BG.fitHeight` → `saveBand`): pas zawsze tam, gdzie komunikat 76 px nie mieści się w kolumnie (`saveOver`) — każdy układ telefonu w pionie (naturalny bez zapasu 76 px, ściśnięty, `phone-merged`) i każde okno w poziomie. Wygląd i zachowanie pasa jak w r8.7.1: 36 px od górnej krawędzi wiersza poziomu, na jego szerokość, z-index 11; wiersz poziomu i etykieta „Wynik” schowane, cyfry widoczne (≥ 8 px pod pasem), tabliczka wyniku od 4 px nad cyframi; pole dotyku od górnej krawędzi pasa w dół, więc nigdy na przyciskach nagłówka (kończą się 2–6 px nad pasem); pod pasem tylko cyfry wyniku. Po udanym ponowieniu pas znika, wiersz poziomu i „Wynik” wracają.
- mac-wide w niskim oknie szerokim (poniżej targetów paczki) bez zmian: wariant jednowierszowy na wierszu wyniku (r6).

**Stan łączony — błąd zapisu i brak ruchu z Konewkami** (`game.save-error-no-fit-with-cans`, `.en`): gdy na ekranie jest komunikat błędu zapisu (pas albo komunikat między planszą a trójką), komunikat R-7.6 (`element.game.no-fit-cans.message`) stoi **przy pigułce z Konewką** — tam, gdzie gracz ma stuknąć:

- `data-place="can"` (wszystkie telefony w pionie poza `phone-merged` i telefony w poziomie): po prawej od pigułki w pasku Podlewania (prawa część paska jest pusta od r7.3), 12 px od pigułki do prawej krawędzi treści, wyśrodkowany na pigułce; tekst 13 px / 15 px w 2 wierszach („Brak miejsca —” / „użyj Konewki” z ikoną 18×13; EN „No room — use a” / „watering can”), tabliczka 38 px z obwódką 2 px `#2D7CC0`, zaokrąglenie 10 px. Przykłady: iphone-se 220,5–359 × 151–189 (pigułka 154–186), iphone-standard 221,5–377 × 204,5–242,5, phone-landscape 620–807,5 × 188,5–226,5, phone-landscape-short 592–779,5 × 162–200.
- `data-place="can-below"` (`phone-merged`, gdzie po prawej od pigułki stoi wynik): 1 px pod pigułką i cyframi wyniku, na szerokość treści, jeden wiersz 12 px / 14 px, ikona 16×12; 375×548: 16–359 × 138–154 — na pasku 12 px i górnej ramie planszy (pola od 156), może nachodzić na dolny brzeg tabliczki wyniku (cyfry do 138).
- mac-wide: bez zmian — zapis pod trójką, R-7.6 nad trójką (r8.4); oba widoczne.
- Oba komunikaty widoczne, wynik widoczny, przyciski nagłówka, pigułka z Konewką, pola planszy i trójka odsłonięte. Zachowanie R-7.6 jak w r8.4: chowa się przy włączonym podlewaniu, wraca po wyłączeniu, czeka na koniec kolejki kart. Po udanym ponowieniu zapisu R-7.6 wraca na swoje zwykłe miejsce (`tray`, `card` albo `level-row`).

## r8.7 „Niskie okna” (Q177, Q181, Q199, Q201, Q232, Q348, Q349; brief r8.7)

Dotyczy tylko okien, w których układ naturalny się nie mieści: `phone-merged` (telefon w pionie, przy 375 px szerokości okna 548–591 px; od 592 px układ `phone`, BG.fitHeight r8.6 bez zmian) i telefon w poziomie (`landscape`) przy niskim oknie. Wygląd w oknach naturalnych (iphone-standard, mac-wide i pozostałe targety) bez zmian; wyjątek: samouczek Konewki w poziomie także na `phone-landscape` 852×393 (w r8.6 wychodził poza ekran, niżej).

Nowe targety (manifest): `phone-short` 375×548 — telefon w pionie, dotyk, widoczny obszar iPhone SE w Safari z paskami (dolna granica Q181); `phone-landscape-short` 852×340 — telefon w poziomie z paskami Safari (dolna granica Q181). Każdy stan paczki otwiera się na obu; żaden ekran nie przewija się ani w pionie, ani w poziomie (zmierzone: wszystkie stany × oba targety). `phone-landscape-short` jest osobnym targetem, a nie wariantem okna stanu, bo standard paczki wiąże rozmiar powierzchni (`element.product-work-surface`) z `targets[].width × height`.

### Telefon w pionie, `phone-merged` (375×548)

Kolejność od góry (px od górnej krawędzi powierzchni 375×548; razem dokładnie 548):

| Pas | Wysokość | Położenie |
|---|---|---|
| margines górny | 4 | 0–4 |
| nagłówek (dom, pauza / „Muzyka”, „Efekty”) | 48 | 4–52 (przyciski 6–50) |
| wiersz poziomu (etykieta albo wstęga wyzwania) | 24 | 52–76 |
| odstęp wyniku | 4 | 76–80 |
| **wiersz wyniku**: pigułka Podlewania z Konewką + wynik | 58 | 80–138 |
| pasek (rama planszy wysunięta 8 px + 4) | 12 | 138–150 |
| plansza (pole 32 px) | 295 | 150–445 (pola 156–439) |
| odstęp trójki | 8 | 445–453 |
| trójka (pole klocka 13 px) | 91 | 453–544 |
| margines dolny | 4 | 544–548 |

`BG.fitHeight`: arytmetyka r8.6 bez zmian — `phone-merged` = góra 4 + 48 + 24 + 4 + 58 + 12 + plansza + 8 + trójka + 4; przy 375 px: 548 px (375×548 mieści się dokładnie). W oknach 549–591 px nadmiar dzieli się po równo nad i pod grupą gry (wynik + plansza), jak dotąd.

**Wiersz wyniku** (szerokość treści, 16–359 px; siatka `auto 1fr`, odstęp 24 px; stała wysokość 58 px + odstęp, więc wiersz nie zmienia wysokości przy żadnym wyniku):

- Po lewej `component.combo-badge` wariant `with-can` w wariancie zwartym: lewa krawędź na lewej krawędzi treści (x 16, pod przyciskiem domu), dolna krawędź 4 px nad dołem wiersza (pigułka 32 px: 102–134), roślina w ramce 38×42 (r8.2: rośnie ponad pigułkę, nad wierszem wyniku), krople w kolumnie 7×9, strzałka 14 px, przycisk Konewki `element.game.watering-can` **jak na innych targetach**: 26 px wysokości, ok. 66 px szerokości (ikona 32×22, „×N” 15 px / 900; 375×548: 81–147,5 × 105–131); wariant `attention` (r8.4) bez zmian. Pigułka ok. 138 px (16–154,5). Wariant zwarty to układ, nie usunięcie funkcji: Konewka z licznikiem jest zawsze w pigułce.
- Po prawej `element.game.score` wyrównany do prawej: prawa krawędź elementu 12 px od prawej krawędzi treści (x 347), więc tabliczka wyniku (wystaje 12 px) kończy się na prawej krawędzi treści (x 359, pod „Efektami”). Etykieta „Wynik” 13 px, cyfry 40 px. Gdy wynik nie mieści się w miejscu po prawej od pigułki (szerokość wiersza − pigułka − 36 px = 168,5 px przy 375 px), cyfry maleją o 1 px do najwyżej 28 px; przeliczane przy każdej zmianie wyniku (także w czasie doliczania). Tabliczka wyniku jest zawsze ≥ 12 px od pigułki. Zmierzone: „0” 41 px (305,6–347), „4080” 106 px, „59 200” 140 px — 40 px; „9 999 999” — cyfry 33 px, 166 px (180,8–347), prześwit tabliczka–pigułka 14,3 px.
- Pasek 12 px pod wierszem jest pusty (punkty ruchu są w karcie ruchu, r7.3).

**Karta ruchu** (`component.move-card`, Q348, Q349 — obowiązuje, nie tymczasowo): warstwa nad ekranem, karta na szerokość treści (343 px), wyśrodkowana. Linia odniesienia: górna krawędź wiersza wyniku (80 px). Nad nią do górnej krawędzi nagłówka (4 px) jest 70 px, a karta ma 104–117 px, więc w `phone-merged` zawsze działa reguła 2: karta stoi od górnej krawędzi nagłówka w dół (375×548: 4–108 px, najwyższa karta — punkty z najdłuższym rozbiciem w 2 wierszach, `game.move-card-longest` — 4–120,7 px). Zasłania nagłówek, wiersz poziomu, wynik (ukryty, jak dotąd) i górę pigułki (roślina Podlewania jest nad kartą, z-index 10 > 9, jak w r8.4). Do planszy nie dochodzi (rama od 142 px); gdyby dłuższa karta weszła na planszę, część nad planszą ma tło 82% (reguła 3). Przygaszenie nad klockiem 18%, nigdy na trójce, `pointer-events: none` (stuknięcie trafia w przycisk Konewki pod kartą).

**Komunikat R-7.6 „Brak miejsca — użyj Konewki”** (`component.no-moves-step` wariant `with-cans`, `element.game.no-fit-cans.message`): w miejscu karty nad linią odniesienia; w `phone-merged` to miejsce między nagłówkiem a wierszem wyniku jest tylko wierszem poziomu (28 px), więc tabliczka ma **wariant wąski** (`data-place="level-row"`): 24 px wysokości dokładnie w wierszu poziomu (52–76 px), na szerokość treści (16–359), tekst 14 px / 800 w jednym wierszu (PL i EN), ikona Konewki 22×16 px po ostatnim słowie, obwódka 2 px `#2D7CC0`, zaokrąglenie 12 px. Etykieta poziomu (wstęga wyzwania) pod tabliczką jest ukryta i wraca, gdy tabliczka znika. Tabliczka nie zasłania przycisków nagłówka, pigułki z Konewką, pól planszy ani trójki; wynik zostaje widoczny. Jak w r8.4: czeka na koniec kolejki kart ostatniego ruchu (karta zasłania wiersz poziomu), chowa się przy włączonym podlewaniu, wraca po wyłączeniu.

**Komunikat błędu zapisu** (Q201, `element.game.save-error`, wariant jednowierszowy; r8.7.1, decyzja Reprezentanta produktu 2026-12-04 — błąd zapisu potrafi trwać całą grę, np. tryb prywatny, więc gracz nie może grać bez wyniku): w `phone-merged` i w telefonie w poziomie niższym niż 352 px (`phone-landscape-short`; `BG.fitHeight` → `saveBand`) komunikat leży w **pasie 36 px w miejscu wiersza poziomu** — od jego górnej krawędzi, na jego szerokość (375×548: 16–359 × 52–88 px; 852×340: 399,5–779,5 × 69–105 px), nad rośliną Podlewania (z-index 11): ikona, „Nie zapisano”, „Spróbuj ponownie”. Wiersz poziomu i etykieta „Wynik” są schowane; **cyfry wyniku zostają widoczne** 8 px pod pasem (375×548: 96–138 px; 852×340: 113–155 px), tabliczka wyniku zaczyna się 4 px nad cyframi. Przycisk „Spróbuj ponownie” 32 px wysokości (tekst 14 px), **pole dotyku 44 px** od górnej krawędzi pasa w dół (2 px nad przyciskiem, 10 px pod nim; szerokość przycisku): nad pasem są przyciski nagłówka (375×548: do 50 px; 852×340: do 63 px), więc pole dotyku na nie nie wchodzi; pod pasem są tylko cyfry wyniku (bez akcji). Komunikat nigdy nie zasłania przycisków nagłówka, pigułki z Konewką (R-7.5), planszy ani trójki. Po udanym „Spróbuj ponownie” pas znika, wiersz poziomu i etykieta „Wynik” wracają. r8.7.2: ten sam pas na każdym oknie telefonu, w którym komunikat nie mieści się w kolumnie (`iphone-se`, `mobile-compact`, `phone-landscape` i inne; sekcja „r8.7.2”).

**Krok końca gry** (`element.game.no-moves.message`) bez zmian reguły r5: tabliczka 4 px nad trójką (375×548: 412–449 px), na dolnym rzędzie przygaszonej planszy (pola do 439 px), nigdy na trójce.

**Ekrany poza grą (375×548):**

- Ekran startowy: przełączniki 4–48, znak 60–128, karta mapy od 158 px kurczy się przed przyciskami menu (bez zapisu: 158–379; z „Kontynuuj”: 158–296, z błędem odczytu: 158–308; najmniejsza — wyzwanie w toku: 158–278, pas mapy ok. 40 px), przyciski menu bez zmian (70,6 px, odstęp 12), ostatni kończy się 4 px nad dolną krawędzią (544).
- Panel końca gry klasycznej i wyzwania, pauza (r8.5: dialog wyjścia usunięty — wyjście bez pytania, „Ekran główny” w pauzie), samouczek Konewki: karta wyśrodkowana, padding 14 / 18 px, przerwy 8 px (r6); najwyższy panel (wyzwanie z nowym rekordem dnia) 64–484 px, pauza 145–403, samouczek mieści się w powierzchni. Przyciski jeden pod drugim.
- r8.7 (poprawka): reguły zwartego Podlewania `phone-merged` obejmują tylko pigułkę w grze — pigułka samouczka i krople w wierszu kropelek panelu końca mają zwykły wygląd (w r8.6 przy 375×548 dostawały krople w kolumnie).

### Telefon w poziomie przy 852×340 (`landscape`)

- Kolumna 380 px bez zmian (Q180, Q200): nagłówek 48, wiersz poziomu 24, wynik 58, pasek 44, trójka 116, przerwy 4 px — 306 px; plansza 295 px (pole 32). Przy 852×340 kolumna i plansza mieszczą się bez zmiany kolumny (`minH` 335 ≤ 340). Zmierzone: nagłówek 19–63, wiersz poziomu 69–93, wynik 97–155, pigułka 166–196, trójka 207–323; plansza 22,5–317,5.
- Pigułka Podlewania: pełna, z przyciskiem Konewki, w pasku 44 px nad trójką (roślina 44×48) — obowiązuje (było „tymczasowo, BLG-20”); 852×340: 399,5–580, przycisk Konewki 510,5–577 × 168–194.
- Karta ruchu (Q348, Q349): linia odniesienia — górna krawędź paska Podlewania w kolumnie; karta 6 px nad nią, na szerokość kolumny (380 px). Zmierzone 852×340: karta 104 px 49–153, najwyższa (`game.move-card-longest`, 117 px) 36–153 — mieści się nad pigułką (reguła 1; od nagłówka 19 px jest 134 px); gdyby karta była wyższa niż 134 px, stoi od górnej krawędzi nagłówka (reguła 2) i może zajść na pigułkę, nigdy na trójkę (od 207 px).
- Komunikat R-7.6: w miejscu karty, tabliczka 6 px nad paskiem (852×340: tabliczka ok. 115–153, pigułka od 166), wynik pod nią ukryty — jak w r8.4.
- Komunikat zapisu: na wierszu wyniku w kolumnie (99–153), pigułka i trójka widoczne — jak w r6.
- Ekran startowy: dwie kolumny jak w r6; 852×340: znak 14–84, mapa 98–326, menu 64–300 (z „Kontynuuj”; r8.7.4: menu wyśrodkowane w pionie, ale nie wyżej niż 8 px pod przyciskami dźwięku 12–56 — w r8.7.3 menu 52–288 zachodziło 3,9 px pod przełączniki). Karta mapy: nazwa krainy w jednym wierszu do 13 px; gdy najdłuższy tytuł krainy w danym języku nie mieści się obok kropek krain (karta 300 px w poziomie, 328 px na mobile-compact), krótka nazwa w każdej krainie (r8.7.4).
- **Panele ciasne** (okno w poziomie niższe niż 352 px; powierzchnia ma `data-panel="tight"`): przerwy 5 px, padding 10 / 18 px, wynik panelu 44 px (było 54), przyciski 2 px niżej niż treść. Najwyższy panel (koniec wyzwania z nowym rekordem dnia) 22–318 px przy 852×340 (w r8.6 wychodził 4 px poza ekran); koniec gry klasycznej 29–311, pauza 81–259. Na 852×393 i wyższych bez zmian.
- **Samouczek Konewki w poziomie** (wszystkie okna `landscape`, także `phone-landscape` 852×393 — tam w r8.6 karta miała 442 px wysokości i wychodziła poza ekran): karta do 680 px w dwóch kolumnach; po lewej tytuł, podpis i przyciski „Pokaż jeszcze raz” / „Graj” jeden pod drugim (na szerokość kolumny), po prawej pigułka (64 → 56 px miejsca na roślinę nad nią) obok planszy 4×4 (pola 46 px), odstęp kolumn 20 px, pigułka–plansza 16 px. 852×340: karta ok. 233 px wysokości, wyśrodkowana.

### Stany r8.7

- `game.move-card-longest` — karta punktów z najdłuższym rozbiciem: „Pusta grządka!” / „+21 600” / „5 linii naraz · Kolorowa rabata +720 · Pusta grządka +14 400” (podpis w 2 wierszach; karta 116,7 px na telefonach). Wszystkie targety.
- `game.journey-level-35`, `game.journey-level-35.en`, `game.journey-level-75` — najdłuższe nazwy ogrodów w wierszu poziomu (Q232): EN „Level 35 · Hydrangea fountain”, PL „Poziom 75 · Ostrokrzewowy dziedziniec” (263 px na phone-short) — jedna linia bez wielokropka na każdym targecie. Wszystkie targety.
- Na `phone-short` i `phone-landscape-short` brief wymienia: `game.classic-start`, `game.daily-start`, `game.combo-color`, `game.watering-can-3`, `game.no-fit-with-cans` (+ `.en`), `game.move-card-longest`, `game.queue-level` (karta poziomu), `game.journey-level-35.en`, `game.journey-level-75`; ekrany poza grą: `home.*`, `game.over-classic`, `game.over-daily`, `game.over-daily-new-record`, `game.pause`, `game.save-error`. Pozostałe stany paczki też mają oba targety.


## r8.6 „Nieaktywna pauza” (Q549, Q559, Q563, Q565)

Dotyczy wszystkich 8 targetów; geometria nagłówka bez zmian (pauza nieaktywna ma ten sam rozmiar i położenie co aktywna, nic się nie przesuwa).

- Przycisk pauzy (`element.game.pause`, `component.icon-button` wariant `pause`) jest nieaktywny od położenia klocka, po którym przychodzi karta komunikatu (także karta poziomu bez czyszczenia linii), pauza Pustej grządki (1900 ms albo do stuknięcia) albo koniec gry — do końca kolejki kart (także scena przejścia poziomu po karcie „Nowy poziom”) oraz w kroku końca i panelu końca.
- Q565: położenie klocka bez karty nie zmienia pauzy — zostaje aktywna przez całe osiadanie, rozkwit i błysk (wiersze 1–3 tabeli „Ruch”); domyślne jest ciche, duża pigułka nie miga na szaro przy każdym ruchu. Podlewanie pola Konewką bez końca gry pauzy nie blokuje.
- Wygląd: szarość 85%, krycie 55% (jak przycisk Konewki przy zapasie 0), kursor zwykły, bez hover i pressed. Zmiana aktywna ↔ nieaktywna bez animacji (przejście jest natychmiastowe także przy reduced-motion).
- Dom (`element.game.exit`) jest zawsze aktywny.
- Stała klatka (`mode=capture`): pauza nieaktywna w każdym stanie z kartą komunikatu, krokiem końca, panelem końca albo sceną przejścia poziomu; w pozostałych aktywna.

## r8.5 „Rekord tylko w wyzwaniu dnia” (Q535, Q542, Q544)

Dotyczy wszystkich 8 targetów; sekcje niżej obowiązują tam, gdzie r8.5 ich nie zmienia. Wzmianki niżej o rekordzie w grze klasycznej, o dialogu wyjścia („Nakładki: dialog i panel końca gry”, „dialog wyjścia”) i o wariancie `danger` są historyczne — r8.5 je zastępuje.

### Nagłówek gry klasycznej (bez rekordu)

- Siatka nagłówka bez zmian (`1fr auto 1fr`, min. 48 px, mac-wide 56 px). Kolumna 1: dom (`element.game.exit`) i pauza (`element.game.pause`), odstęp jak dotąd (telefony 4 px, mac-wide 12 px). Kolumna 3 (`.bg-head-right`): para „Muzyka” / „Efekty” (`component.sound-toggle`, 44 px, mac-wide 56 px, odstęp 4 / 12 px), wyrównana do prawej: prawa krawędź na prawej krawędzi treści (telefony 16 px od krawędzi kolumny; mac-wide na prawej krawędzi kolumny trójki, jak wcześniej rekord, siatka Q112; phone-landscape — prawa krawędź kolumny bocznej). Środek: na mac-wide etykieta poziomu (bez zmian), na telefonach pusty (etykieta poziomu w wierszu pod nagłówkiem, Q232). r29: pod parą otwiera się `component.sound-level` (196 px szerokości, wiersze 44 px, 8 px pod przyciskiem, prawa krawędź na prawej krawędzi pary), w całości w oknie na każdym targecie, bez przesuwania układu.
- Zmierzone (r8.5, `game.classic-start`): para dźwięku iphone-standard x 285–377, mobile-compact 252–344, mac-wide 1104–1228, phone-landscape 716–808; odstęp lewej grupy od pary dźwięku 99 px (mobile-compact) – 179 px (mobile-large, tablet-narrow), 114 px iphone-se; wysokość nagłówka bez zmian (48 / 56 px); nic się nie nakłada (pomiar wszystkich stanów gry klasycznej na 8 targetach w Raporcie kontroli).
- Wyzwanie dnia bez zmian: dom, pauza, „Muzyka”, „Efekty” po lewej, rekord dnia (`element.game.record`) po prawej.

### Panel końca gry klasycznej

- Kolejność wierszy: tytuł „Koniec gry”, powód, wynik (54 px), **„Do poziomu n+1 brakuje N”** (`element.game.over.level-gap`, 16 px / 800 `#2A1C10`, wiersz `.bg-over-gap` jak różnica do rekordu dnia), „Poziom n · ogród”, kraina, kropelki (gdy są), przyciski. Bez wiersza rekordu, plakietki i różnicy do rekordu; panel o jeden wiersz niższy niż w r8.4 (karta wyśrodkowana jak dotąd).
- Wiersz drogi do poziomu mieści się w 1 wierszu na każdym targecie (PL i EN; najdłuższy możliwy tekst ma 5 znaków liczby poziomu i 3 cyfry N).
- Panel wyzwania dnia bez zmian (rekord dnia, „Nowy rekord dnia!” — plakietka może być szersza o ok. 40 px niż „Nowy rekord!”, mieści się w karcie na 360 px).

### Ekran startowy

- „Nowa gra”: wiersz informacji „Od poziomu n” / „From level n” zamiast „Rekord N”; przycisk zostaje dwuwierszowy (min. 68 px), więc układ ekranu startowego się nie zmienia.

### Karta „Nowy rekord dnia!”

- Tylko w wyzwaniu dnia. Nagłówek karty 22 px / 900 (mac-wide 26 px) mieści „Nowy rekord dnia!” / „New daily best!” w jednym wierszu na iphone-standard i szerszych (na 360 px może się zawinąć — nagłówki kart zawijają się w wyrównane wiersze jak dotąd). Czas karty: co najmniej 3000 ms, jak karty 4, 8 i 9 (R-2.13, Q536.2; `data-duration-ms` 3000; w r8.4 karta 7 miała 2000 ms).

## r8.4 „Konewka: brak ruchu z Konewkami” (Q469, Q470 B, Q477)

Dotyczy wszystkich 8 targetów; sekcje niżej obowiązują tam, gdzie r8.4 ich nie zmienia.

### Brak ruchu z Konewkami (`game.no-fit-with-cans`)

- Kiedy: żaden klocek trójki nie mieści się na planszy, a zapas Konewek > 0 (gra klasyczna i wyzwanie dnia). Gra trwa — bez zasłony, panelu i limitu czasu; plansza **bez** przygaszenia (gracz podlewa jej pola).
- Komunikat: `component.no-moves-step`, wariant `with-cans` (`element.game.no-fit-cans`, tekst `element.game.no-fit-cans.message`): tabliczka krok końca (krem, 17 px / 800, zaokrąglenie 16 px), obwódka 2 px `#2D7CC0` zamiast ceglanej, padding 16 px, ikona Konewki 28×20 px po ostatnim słowie. Tekst w jednym wierszu na każdym targecie: PL „Brak miejsca — użyj Konewki” (270 px z ikoną), EN „No room — use a watering can” (280 px); najwęższa tabliczka mobile-compact ma 296 px na tekst. Warstwa nie przyjmuje gestów.
- Położenie (tabliczka nigdy na polach planszy ani na pigułce z Konewką, nigdy na trójce):
  - mac-wide, tablet-narrow, telefony w pionie (iphone-standard, android-standard, mobile-compact, mobile-large): nad trójką jak krok końca — tekst 12 px nad trójką, tabliczka 4 px nad nią, na szerokość trójki; tabliczka może nachodzić na dolną ramę planszy (nie na pola). Zmierzone: iphone-standard tabliczka 665–703 px (pola do 646), mobile-compact 623–661 (pola do 609), mac-wide 599–638 w kolumnie trójki; pasek z pigułką zostaje widoczny (inaczej niż w kroku końca).
  - phone-landscape (pasek z pigułką stoi 11 px nad trójką), iphone-se (między polami a trójką 15 px) i każde okno, gdzie tabliczka nie mieści się między polami planszy a trójką: w miejscu karty komunikatu — tabliczka 6 px nad paskiem, na szerokość trójki. r8.7: w `phone-merged` wariant wąski 24 px w wierszu poziomu (sekcja r8.7). Wynik pod tabliczką jest ukryty, jak pod kartą komunikatu; komunikat czeka, aż skończy się kolejka kart ostatniego ruchu (nigdy dwa naraz). Zmierzone: iphone-se 103–141 px (pigułka od 154), phone-landscape 141–180 (pigułka od 193).
- Trójka: klocki w wariancie `no-fit`, slot z kreskowaniem i znakiem przekreślonego koła (jak krok końca), nazwa dostępna z dopiskiem „ — nie mieści się”. Oznaczenie znika, gdy po podlaniu pola któryś klocek znów się mieści.
- Przycisk Konewki (`element.game.watering-can`): wariant `attention` (`data-variant`), dopóki podlewanie jest wyłączone — złota obwódka 2 px `#D79A12`, pierścień 5 px rgba(255,214,90,.5), poświata 14 px; ruch: wiersz 16 w „Ruch”. Po stuknięciu: podlewanie jak w `game.watering-can-aiming` (obwódka planszy, podpowiedź), komunikat i wyróżnienie schowane; po wyłączeniu podlewania wracają, jeśli dalej nic się nie mieści. Ostatnia Konewka zużyta i nic się nie mieści — krok końca gry (sekcja „Krok końca gry”), potem panel.

### Inne zmiany r8.4

- Podpis karty kropelek (karta 5, `card_drops_hint`): „3 kropelki = Konewka” / „3 drops = a watering can” (było „… = Pełne podlanie” / „… = Full bloom”). Długość karty bez zmian (krótszy tekst).
- Konewki od 0 w każdej grze (Q470 B): „Zagraj ponownie” i „Nowa gra” zaczynają bez Konewek; kropelki gry klasycznej dalej przechodzą (Q364).
- Trójka bez pustego slotu: wariant slotu `empty` i tekst `slot_empty_sr` usunięte (trójka zawsze pełna od r8.2).
- Roślina Podlewania nad kartą komunikatu (telefony w pionie): karta stoi 6 px nad paskiem, a roślina pigułki (r8.2) wychodzi do ok. 60 px ponad pigułkę (2 kropelki, iphone-standard: od 175 px, karta do 233 px) — w r8.3 karta ją zasłaniała. Na telefonach (także w poziomie) roślina ma z-index 10 nad warstwą kart (9) i nachodzi na dolny lewy róg karty (ilustrację), jak kwiatek w kroku „Pełne podlanie!” (Q348). mac-wide bez zmian (karta stoi pod pigułką).


## r8 „Podróż przez krainy” (baza r7.4 + zaakceptowane szkice, Q418–Q436) — zastępuje krąg motywów, +480 i obrazek ekranu startowego

Wszystko poniżej dotyczy wszystkich 8 targetów; liczby w px powierzchni roboczej. Sekcje r7.4 i starsze dalej obowiązują tam, gdzie r8 ich nie zmienia.

### Model podróży

- 4 krainy × 4 ogrody × 5 poziomów (`assets/lands/world.json`), 80 poziomów. Poziom gry klasycznej L = 1 + ⌊wynik / 800⌋ (R-2.11) liczony w całej podróży; nowa gra zaczyna się od progu najwyższego osiągniętego poziomu, wynik 800 · (L − 1) (Q418–Q423).
- L → kraina ⌊(L−1)/20⌋, ogród ⌊(L−1)/5⌋ mod 4, ukończone poziomy ogrodu (L−1) mod 5. Wejście do poziomu L to krok (L−1) mod 5 + 1 sceny ogrodu (`ogrod.html`), który odsłania miejsce o tym numerze; na poziomie L odsłonięte są miejsca 1 … (L−1) mod 5 + 1.
- Przejście L → L+1: krok bieżącego ogrodu; gdy L+1 jest pierwszym poziomem ogrodu — wyjście bramą ogrodu z tabliczką (krok 6), po 4. ogrodzie krainy podróż ślimakiem, potem wejście bramą nowego ogrodu (krok 1). Części przechodzą jedna w drugą przez 400 ms. Po poziomie 80 nie ma sceny, od razu `journey.end`.

### screen.game — gra klasyczna

- Tło: `component.garden-backdrop` na całej powierzchni pod ekranem (z-index 0): mapa ogrodu w wysokości 1,5 ekranu na telefonach (także w poziomie) i w szerokości 1,5 ekranu na mac-wide; ostatnio odsłonięte miejsce w środku kadru, kadr przycięty do mapy; mgła nad nieodkrytymi miejscami; winieta ku brzegom (do 35% ciemności). Tło nie przewija się z ekranem.
- Etykieta poziomu: „Poziom n · ogród” — miejsce i wymiary jak w r7 (telefony: wiersz pod nagłówkiem, jedna linia; mac-wide: środek nagłówka, dwa wiersze). Najdłuższa nazwa ogrodu: „Ostrokrzewowy dziedziniec” (25 znaków) — przy braku miejsca skraca się wielokropkiem jak nazwa motywu r7 (pomiar na 320–375 px do zrobienia przy capture Lidera).
- Kafle krainy: powierzchnia ma `data-land` (spring | summer | autumn | winter); te same wymiary kafli, inne obrazy (`assets/lands/tile-*`).
- Nagłówek: dom, pauza, „Muzyka”, „Efekty” w lewej grupie (gra klasyczna i wyzwanie dnia). Pauza to pigułka 44 px wysokości (mac-wide 56 px) z ikoną 16 px i napisem 15 px / 900 (mac-wide 18 px), padding 10/12 px.
- Pigułka Podlewania z Konewką (`component.combo-badge` with-can): kwiatek, 3 kropelki, strzałka 14 px, przycisk Konewki 26 px wysokości (mac-wide 28 px), ikona 32×22 px, „×N” 15 px / 900. Miejsce pigułki jak w r7.3 (pasek nad planszą, mac-wide w kolumnie pod wynikiem).
- Podlewanie włączone: obwódka planszy 3 px (#8FD3FF) odsunięta o 3 px, pulsuje 1,4 s (tylko `user_preview`); podpowiedź `element.game.can-hint` przy dolnej krawędzi ekranu (8 px), do 90% szerokości, 14 px / 800, na wspólnej tabliczce (`component.plaque`); okno do 374 px: 12 px, 4 px od dołu, do 96% szerokości, najwyżej dwa wiersze.
- Konewka nad polem: 1,9 pola szerokości, wejście 0,14 s, przechył do 28°, 4 krople od 0,2 s, kółko wody 0,55 s od 0,4 s, rozkwit pola od 0,33 s (600 ms), razem ok. 0,9 s. Pole puste: drgnięcie 0,3 s.
- Trójka uzupełniana od razu (Q429): nowy klocek wjeżdża w slot położonego (24 px z dołu, skala 0,6 → 1, 420 ms); slot nigdy nie jest pusty.
- Okna (`component.panel`: dialog, panel końca, pauza, samouczek): jak „Nakładki: dialog i panel końca gry” — karta do 380 px (mac-wide 460 px), przyciski w kolumnie, na mac-wide i w poziomie w wierszu. Samouczek: plansza 4×4 pól 46 px, przyciski w wierszu na każdym targecie.
- Panel końca gry klasycznej: pod „Poziom n · ogród” wiersz z nazwą krainy (14 px / 700).

### Sceny w grze (`element.game.level-entry`, `element.game.level-scene`)

- Warstwa na całej powierzchni (z-index 80), czarne tło, scena `ogrod.html` w trybie osadzenia skalowana „contain”: targety o szerokości ≥ 1024 px (mac-wide) — kadr 1440×900; pozostałe — kadr 393×852. Na targetach o innych proporcjach czarne pasy (np. android-standard 412×915: kadr 412×893, pasy po 11 px; phone-landscape: kadr 181×393 na środku).
- Wejście do poziomu: wyłonienie z czerni 0,8 s, postój 1 s, napis miejsca 1,4 s, wygaszenie warstwy 0,5 s.
- Przejście poziomu: po karcie „Nowy poziom” plansza, trójka, wynik i etykieta poziomu odpływają (0,4 s: przezroczystość, skala 0,96, rozmycie 4 px); krok 2–5 jak dotąd, wyjście z ogrodu i wejście: czasy w README, raport r20; koniec — w chwili powrotu planszy sceny (krok 1–5) a wyjście z ogrodu po 2 s pełnej widoczności tabliczki; warstwa gaśnie 0,5 s, gra wraca z nowym tłem, etykietą i kaflami. Kolejka kart czeka na koniec sceny.
- `mode=capture`: wejście — klatka postoju (koniec rozwiewania mgły, bez etykiety sceny); przejście — klatka napisu sceny (napis + 0,7 s).

### Ograniczenie ruchu (prefers-reduced-motion)

Jak w r7.3: wejścia i zaniki tylko przezroczystością 150 ms; konewka nad polem i ręka samouczka bez ruchu (pole znika od razu z przezroczystością). Sceny podróży grają bez zmian (to treść, nie ozdobnik) — do decyzji przy wdrożeniu.

---


r7.4 (Q394–Q402): punktacja i poziomy jak w aplikacji od 2026-11-20 (sekcja „Punktacja i poziomy (r7.4)”). Wygląd, układ i ruch bez zmian; zmieniają się liczby w kartach i stanach oraz tła stanów, które wynikają z poziomu (README.md, „Tła stanów”). Opisy punktów i progów w starszych sekcjach zastępuje ta sekcja.

## Punktacja i poziomy (r7.4, Q394–Q402) — zastępuje wcześniejsze liczby punktów i progi poziomów

- Jednostka X = 80 (R-2.1). Położenie klocka bez zbicia linii daje 0 punktów, więc ruch bez linii nie ma karty punktów, awansu ani rekordu (karta „położony klocek” znika).
- k linii naraz daje X·3^(k−1): 1 linia 80, 2 — 240, 3 — 720, 4 — 2160, 5 — 6480, 6 — 19 440 (R-2.2).
- Każda linia jednego koloru („Kolorowa rabata”) +9X = 720 (R-2.4); plakietka w podglądzie przeciągania ma tekst „+720”.
- Kropelki bez zmian (L − 1 za ruch); każde 3 kropelki = „Pełne podlanie” +6X = 480 (R-2.3); karta 6 pokazuje „+480”.
- Pusta grządka (plansza pusta po ruchu z linią): gra klasyczna max(12X, 6X × poziom sprzed ruchu) — poziom 1 i 2: 960, od poziomu 3: 480 × poziom; wyzwanie dnia 25X = 2000 (R-2.10). Prototyp liczy premię z reguły (bez danych premii w stanie).
- Poziom gry klasycznej = 1 + ⌊wynik / 800⌋ — nowy poziom co 10X (R-2.11; zastępuje progi Q197 i Q371). Motyw tła: krąg sześciu od poziomu 1 (Łąka o świcie) jak w r7.1.
- Przykładowe liczby kart (katalog, sekcja „Komunikaty chwilowe”): 1 „+80 / 1 linia”; 2 „Wspaniale! / +720 / 3 linie naraz”; 3 „Kolorowa rabata! / +800 / 1 linia · Kolorowa rabata +720”; 4 „Pusta grządka! / +1200 / 2 linie naraz · Pusta grządka +960”; 6 „Pełne podlanie! / +480”; 7 „Nowy rekord! / 18 480”. Rozmiary kart bez zmian.

r7.3, korekta Q366 (zaakceptowana przez Tomasza): komunikaty chwilowe to osiem kart z własną ilustracją, kolorem, animacją, dźwiękiem i czasem (2–3,4 s), jedna naraz w kolejce; poza kartą nie ma efektów komunikatów (zostaje rozkwit kwiatka wskaźnika przy karcie 6), a przy Pustej grządce trójka pojawia się po 1900 ms (stuknięcie po 600 ms pomija). Opis: podsekcja „Osiem kart” i wiersze 12, 14, 15 (korekta Q366) w „Ruch”; zastępuje opisy wcześniejsze tam, gdzie się różnią.

r7.3 (Q339–Q362) wprowadza jeden sposób komunikatów chwilowych: kartę ruchu w stałym miejscu nad planszą, w kolejce kroków po 2000 ms (punkty z pochwałą i pełnym rozbiciem → kropelki albo święto → nowy rekord → nowy poziom) zamiast pochwały nad planszą, dopisków punktów w pasku i plakietki awansu na wyniku. Podlewanie to kropelki za zbicie kilku linii naraz (L − 1), bez serii i więdnięcia; 3 kropelki dają święto pełnego podlania (+500). Roślina Podlewania jest większa (telefony 56×61, mac-wide 66×72), pasek Podlewania na telefonach ma 54 px (było 44), kolumna mac-wide ma nowe odstępy i gniazdo karty. Na linii jednego koloru plakietka „+500” zamiast „×2”. Opis: sekcja „Karta ruchu i święto pełnego podlania (r7.3)”, wiersze 14 i 15 w „Ruch”; zmienione miejsca oznacza „r7.3”. Układy `phone-merged` i `landscape` mają kartę i święto w położeniu telefonu (Q349, potwierdzone 2026-12-04, opis r8.7 na początku pliku): karta jest warstwą nad ekranem według reguł Q348; w `phone-merged` jej linia odniesienia to górna krawędź wiersza wyniku (karta stoi od górnej krawędzi nagłówka, reguła 2), w `landscape` — górna krawędź paska Podlewania w kolumnie; najwyższa karta przy 375×548 i 852×340 nie wchodzi na trójkę (r8.7, zmierzone).

r7 (Q232–Q234 i brief r7) dodaje: dwa przełączniki obok siebie, „Muzyka” i „Efekty”, na ekranie startowym i w nagłówku gry (sekcje „screen.game — telefony”, „screen.home”). Na telefonach etykieta poziomu i nazwa trybu przechodzą do wiersza 24 px pod nagłówkiem (sekcja „Etykieta poziomu”). Sekcja „Wysokość okna (r6)” ma nowe minimalne odstępy. Dochodzą też: drabina czterech pochwał, „Kolorowa rabata!”, „Podlewanie” zamiast plakietki serii oraz święto Pustej grządki (premia max(1000, 500 × poziom), w wyzwaniu 2000; ok. 2,5 s); opisują je sekcja „Pochwały i Podlewanie (r7)” i wiersze 4, 12, 13 oraz „—” w „Ruch”. Geometria planszy, trójki i mac-wide bez zmian. Na telefonach w pionie grupa gry przesuwa się o wiersz poziomu (24 px), plansza nie zmienia rozmiaru, poza oknami, które w r6 i tak się kurczyły.

r6 (Q147–Q153, Q175, Q176, Q184, Q185) dodaje: etykietę poziomu w środku nagłówka gry klasycznej, plakietkę awansu i przenikanie tła, poziom w panelu końca i trzy nowe tła kręgu motywów — sekcja „Poziomy (r6)” oraz wiersze 10 i 11 w „Ruch”. Q177–Q181 i Q199–Q203: każdy ekran mieści się w oknie bez przewijania do 375×548 / 852×340 — sekcja „Wysokość okna (r6)”; nowy target `iphone-se`; telefon w poziomie w układzie obok siebie; pochwała „Pusta grządka! +300” i reguła dopisków punktów. Geometria r5 bez zmian poza: nowym elementem w środku nagłówka gry klasycznej (nagłówek nie zmienia wysokości), wyższym panelem końca gry klasycznej (+28 px, linia poziomu) i stanami po ruchu bez ramki czyszczenia (pola w pełnym rozmiarze).

r5 (Q128–Q143, Q162) dodaje: przełącznik dźwięku na ekranie startowym i w nagłówku gry, krok końca gry z komunikatem nad trójką, powód końca i różnicę do rekordu w panelu, animacje (sekcja „Ruch” na końcu), wyśrodkowany tekst komunikatu bez przycisku i punkty ruchu w jednym wierszu na telefonach. Zmiany geometrii r5: sekcje „screen.game — telefony” (pasek serii i punktów, nagłówek), „screen.home” (przełącznik, znak), „Krok końca gry”.

r4 (Q111–Q114) zmienia geometrię w trzech miejscach, opisanych niżej: wspólna siatka ekranu gry na mac-wide (sekcja „screen.game — mac-wide”), całkowite szerokości slotów trójki na wszystkich targetach (sekcja „Geometria planszy i trójki”) i przyciski menu z wyśrodkowanym tekstem i większym wierszem informacji (sekcja „screen.home”, Q111, Q115). Pozostała geometria jak w r3 (r3: wygląd z Q96, Q102; brak nazwy trybu w grze klasycznej, Q107). Nowe są sekcje „Tło i grafiki” i „Tła na targetach” na końcu.

Targety: `mac-wide` 1440×900, `iphone-standard` 393×852, `iphone-se` 375×667 (r6, Q178), `android-standard` 412×915, `mobile-compact` 360×800, `mobile-large` 440×956, `tablet-narrow` 820×1180, `phone-landscape` 852×393; r8.7: `phone-short` 375×548 i `phone-landscape-short` 852×340 (granice Q181). `element.product-work-surface` obejmuje cały ekran targetu.

## Reguła układu dla dowolnej szerokości okna (r2, Q65 wariant A)

O układzie decyduje wyłącznie szerokość okna:

| Szerokość okna | Układ |
|---|---|
| < 1024 px | Układ telefonu (sekcje „telefony” niżej) w kolumnie o szerokości min(okno, 440 px), wyśrodkowanej poziomo. Tło (niebo i pas ogrodu) na całą szerokość okna. Geometria planszy i trójki liczona z szerokości kolumny, więc od 440 px w górę jest taka jak na `mobile-large`. |
| ≥ 1024 px | Układ `mac-wide` (sekcje „mac-wide” niżej), treść do 1040 px wyśrodkowana. |

- ~~Wysokość nie zmienia układu; ekran telefonu ma co najmniej 800 px, niższe okno przewija~~ — zasada r2 usunięta w r6 (Q177). Obowiązuje sekcja „Wysokość okna (r6)” niżej.
- Wyższe okno (np. `tablet-narrow`) daje układ telefonu z większym wolnym miejscem: grupa gry wyśrodkowana pionowo, trójka i menu przy dolnej krawędzi.
- Podczas przeciągania strona się nie przewija (`touch-action: none` na planszy i klockach); blokadę przewijania dokumentu (Q187) wdraża aplikacja.

## Wysokość okna (r6, Q177–Q181, Q199–Q202)

Każdy ekran — start, gra (także wyzwanie dnia), krok końca, panel końca, dialog wyjścia i komunikaty — mieści się w widocznym obszarze okna bez przewijania pionowego i poziomego. Układ liczy się od dynamicznej wysokości okna (w aplikacji `100dvh` albo równoważnie; paski Safari zmieniają wysokość). Dolna granica (Q181): 375×548 w pionie i 852×340 w poziomie mieszczą się zawsze; mniejsze okna mogą się przewijać, ale pole planszy nigdy nie spada poniżej 32 px. W prototypie liczy to `BG.fitHeight` (`assets/bloomgrid-ui.js`), a wynik stoi na powierzchni jako `data-layout` i zmienne CSS (`--pad-t`, `--pad-b`, `--score-gap`, `--tray-gap`, `--min-h`).

### Układy

| Układ (`data-layout`) | Kiedy | Co |
|---|---|---|
| `phone` | okno < 1024 px, wyższe niż szerokie | jak r5: nagłówek, wynik, pasek serii i punktów, plansza, trójka w kolumnie do 440 px |
| `phone-merged` (Q199) | jak `phone`, ale po skurczeniu odstępów i planszy do pola 32 px nadal brak miejsca (375 px szerokości: okno < 578 px; od r7.3 — pasek 56 px — okno < 592 px, r8.7) | seria (skrócona do ikony i „×c”) po lewej i punkty ruchu po prawej stronie wyniku, w jego wierszu; pasek znika z układu; pole 32 px |
| `landscape` (Q180, Q200) | okno < 1024 px, szersze niż wysokie | plansza po lewej na całą wysokość, po prawej kolumna 380 px: nagłówek (dom, dźwięk, poziom albo nazwa trybu, rekord), wynik, pasek, trójka; odstęp 32 px; ekran startowy w dwóch kolumnach (Q202) |
| `wide` | okno ≥ 1024 px | siatka Q112; plansza od wysokości okna (pole do 64 px), nagłówek = plansza + 72 + 380 px |

### Kolejność dopasowania w pionie (Q179)

1. Odstępy: góra 59 → 8 px, dół 34 → 8 px, wynik pod nagłówkiem 8 → 4 px, trójka pod planszą 16 → 12 px — proporcjonalnie, tyle, ile trzeba. r7 (Q232): w układzie telefonu w pionie minimum to góra 4, dół 4, wynik pod wierszem poziomu 4 i trójka pod planszą 8 px. Odstęp wyniku 4 px zamiast proponowanych 0 wynika z tego, że tabliczka wyniku wystaje 4 px w górę, a tabliczka wiersza poziomu (20 px) kończy się 2 px nad dołem wiersza. Między tabliczkami zostają więc 2 px; przy 0 px nachodziłyby na siebie do 4,5 px (zmierzone). Potrzebna wysokość = góra + nagłówek 48 + wiersz poziomu 24 + odstęp wyniku + wynik 58 + pasek (46, w `phone-merged` 12; r7.3: 56 — pasek 54 px z większą rośliną, `phone-merged` bez zmian) + plansza + odstęp trójki + trójka + dół. Przy 375×548 (`phone-merged`, pole 32 px) zajmuje dokładnie 548 px. Dalej odstępów się nie zmniejsza: gdy wiersz poziomu się nie mieści, skraca się nazwa w wierszu (wielokropek).
2. Plansza i trójka proporcjonalnie (pole trójki = pole trójki naturalne × pole / pole naturalne, w dół), do pola 32 px.
3. Q199: seria i punkty do wiersza wyniku (`phone-merged`), pole 32 px.
4. Gdy i to się nie mieści, ekran przewija się (wysokość ekranu = `--min-h`), pole zostaje 32 px.
- Szerokość: margines boczny 16 px; gdy przy nim pole byłoby < 32 px (okno węższe niż 344 px), margines 12 px.
- Ekran startowy: te same odstępy; potem zmniejsza się obrazek (ozdoba, do 48 px wysokości), przyciski menu nie.
- Panel końca i dialog: w `phone-merged` i `landscape` karta ma mniejsze odstępy (padding 14 / 18 px, przerwy 8 px), w `landscape` przyciski obok siebie. r8.7.3: w `landscape` karta okna (panel końca, pauza, dialogi; bez samouczka) ma do 420 px szerokości (było 380), żeby dwa przyciski obok siebie mieściły się w treści karty bez łamania etykiet (PL „Zagraj ponownie” + „Ekran startowy” = 362 px, treść 384 px); wysokość karty bez zmian.
- Komunikat błędu zapisu (Q201): gdy jego 76 px nie mieści się w kolumnie (każde okno niższe niż układ naturalny + 76 px: `iphone-se`, 390×660, 375×548, poziomo), leży na wierszu wyniku w wariancie jednowierszowym (ikona, „Nie zapisano”, „Spróbuj ponownie”; 56 px), szerokość treści (poziomo: kolumny). Zasłania wynik, serię i punkty, nigdy przycisków nagłówka, planszy ani trójki. r8.7.1 / r8.7.2: na telefonach w pionie i w poziomie zamiast tego pas w miejscu wiersza poziomu, cyfry wyniku widoczne (sekcja „r8.7.2”); wariant na wierszu wyniku zostaje tylko w niskim oknie szerokim.
- ~~Punkty ruchu (Q203): suma i dopiski serii i koloru, gdy się mieszczą; gdy nie — zostaje dopisek o większej wartości (mobile-compact, `phone-merged`). W `phone-merged` suma nad dopiskiem, dopisek może zawinąć się w 2 wiersze.~~ — r7.3: punkty ruchu z pełnym rozbiciem są w karcie ruchu; reguła Q203 i dopiski w pasku usunięte.

## Marginesy treści

- Telefony: 59 px u góry (pasek stanu), 34 px u dołu (wskaźnik), 16 px po bokach — na wysokich oknach; niższe okna kurczą je do 8 px (sekcja „Wysokość okna (r6)”). Szerokość treści = szerokość targetu − 32 px (328 / 361 / 380 / 408 px).
- `mac-wide`: 32 px u góry i u dołu, 40 px po bokach. Treść wyśrodkowana, maksymalnie 1040 px szerokości.

## Geometria planszy i trójki

| Target | Pole planszy | Odstęp / rama | Plansza | Pole w trójce | Slot (wys.) | Klocek nad palcem |
|---|---|---|---|---|---|---|
| mobile-compact | 36 | 3 / 6 | 327 | 15 | 101 | 44 |
| iphone-standard | 40 | 3 / 6 | 359 | 17 | 111 | 48 |
| android-standard | 42 | 3 / 6 | 375 | 18 | 116 | 50 |
| mobile-large | 46 | 3 / 6 | 407 | 20 | 126 | 54 |
| tablet-narrow (r10.5) | 70 | 4 / 8 | 612 | 35, odstęp 3 | 229 (slot 226 px) | 78 |
| mac-wide | 64 | 4 / 8 | 564 | 32 (r10.4; było 18), odstęp 3 | 214 (slot 212 px, r10.5) | — (mysz) |

- Plansza = 8·pole + 9·odstęp + 2·rama. Na telefonach pole = ⌊(min(szerokość treści, 420) − 9·odstęp − 2·rama) / 8⌋; plansza nie rośnie powyżej 420 px.
- Pole w trójce = ⌊(szerokość slotu − 16 − 4·2) / 5⌋, żeby slot mieścił klocek 5×5, gdzie szerokość slotu = (szerokość trójki − 2·12) / 3.
- r4: sloty rysowane są w całkowitej szerokości S = ⌊(szerokość trójki − 24) / 3⌋, zmniejszonej o 1, gdy (szerokość trójki − 3·S) jest nieparzyste; dwa odstępy = (szerokość trójki − 3·S) / 2. Wynik: iphone-standard 111 px / odstęp 14, mobile-compact 100 / 14, android-standard i mac-wide 118 / 13, mobile-large, tablet-narrow i phone-landscape 128 / 12. Trzy sloty stoją na całkowitych pozycjach i rysują się identycznie (slot to jeden obraz rozciągnięty na cały slot, bez 9-slice). Pole w trójce i wysokość slotu bez zmian.
- Klocek nad palcem (R-1.8): dolna krawędź rysowanego klocka max(44 px, pole + 8 px) nad punktem dotyku, klocek wyśrodkowany poziomo względem palca. Miejsce wyznacza lewy górny róg rysowanego klocka, zaokrąglony do najbliższego pola.
- Mysz: przeciągany klocek ma rozmiar pól planszy i zachowuje punkt chwytu (proporcjonalnie przeliczony z trójki).
- Przeciągany klocek podąża za wskaźnikiem bez przyciągania; przyciągane jest tylko podświetlenie pól. W stanach `game.dragging-*` klocek stoi 0,3 pola w lewo i w górę od pól docelowych, więc podświetlenie jest widoczne.
- Plakietka „×2” (22×18 px) nie zasłania żadnego pola (Q59). Rząd: od prawej ramki na wysokości rzędu, wystaje do 14 px poza planszę (na telefonach mieści się w marginesie 16 px). Kolumna: nad górną ramką, wystaje do 10 px ponad planszę, w pas serii.
- r7.3 (Q346): plakietka ma tekst „+500” (premia Kolorowej rabaty) zamiast „×2”, moneta 24×18 px (mac-wide 30×18), tekst 9 / 11 px. Rząd: lewa krawędź na krawędzi pól, wystaje do 16 px poza element planszy (telefony: margines boczny ≥ 16,5 px, zmierzone bez wyjścia poza powierzchnię). Kolumna bez zmian. Tekst czytnika: „linia jednego koloru, Kolorowa rabata +500”.

## screen.game — telefony

Kolejność od góry:

1. Nagłówek (min. 48 px), siatka `1fr auto 1fr`: po lewej `component.icon-button` 44 px i obok niego `component.sound-toggle` 44 px (r5, odstęp 4 px, środki na jednej linii), `component.mode-label` w środku tylko w wyzwaniu dnia (zawija się do 2 wierszy; r3, Q107: w grze klasycznej środek pusty), `component.score-display` `record` po prawej (zawsze trzecia kolumna siatki).
   - r7: po lewej wyjście, „Muzyka” (`element.game.music`) i „Efekty” (`element.game.sound`): trzy przyciski 44 px w odstępach 4 px, razem 140 px. Środek nagłówka jest pusty, bo etykieta poziomu i nazwa trybu stoją w wierszu pod nim. Najmniejszy odstęp „Efekty”–tabliczka rekordu (wynik 9 999 999, rekord 9 999 999) wynosi 87,5 px (mobile-compact EN).
   - r7 (Q232): wiersz poziomu 24 px pod nagłówkiem (sekcja „Etykieta poziomu”).
2. Grupa gry wyśrodkowana pionowo w miejscu między nagłówkiem a trójką:
   - `component.score-display` `score` (etykieta 13 px, cyfry 40 px), 8 px pod nagłówkiem;
   - pasek 44 px o szerokości planszy: `component.combo-badge` po lewej, `component.move-points` po prawej; pasek ma stałą wysokość także bez obu elementów, więc plansza nie skacze. r5: zawartość wyśrodkowana w górnych 36 px paska (dolne 8 px zajmuje rama planszy wysunięta w górę), punkty ruchu w jednym wierszu: suma, potem dopiski (wcześniej dopiski pod sumą wychodziły pod ramę i były przycięte, np. „seria +150” w `game.combo`); tabliczka punktów kończy się ≥ 1,9 px nad ramą;
   - `component.board` wyśrodkowana.
   - r7.3: pasek ma 54 px (zawartość w górnych 46 px): po lewej Podlewanie (pigułka 32 px, roślina 56×61 — największa, przy której przy wyniku 9 999 999 zostają ≥ 2 px do tabliczki wyniku; przy treści węższej niż 335 px szerokość rośliny = treść − 279 px, mobile-compact 49×53), prawa część pusta — punkty ruchu są w karcie ruchu. Zmierzony prześwit roślina–tabliczka wyniku przy 9 999 999: iphone-standard 11,3, iphone-se 3,3, android-standard 19,3, mobile-compact 2,3, mobile-large i tablet-narrow 35,3 px; do wiersza poziomu ≥ 46 px. Karta ruchu leży na warstwie nad ekranem (sekcja „Karta ruchu i święto pełnego podlania (r7.3)”).
3. Tylko `game.save-error`: `component.alert` `save-error` na pełną szerokość treści, 12 px pod grupą gry. Grupa gry przesuwa się w górę (38 px), trójka zostaje na miejscu.
4. `component.piece-tray` na pełną szerokość treści, przy dolnym marginesie (zasięg kciuka), co najmniej 16 px pod grupą gry.

Zmierzone położenie (px od góry, mobile-compact / iphone / android / mobile-large):

| Stan | Plansza | Komunikat zapisu | Trójka |
|---|---|---|---|
| `game.classic-start` | 271–598 / 276–635 / 297–672 / 296–703 | — | 665–766 / 707–818 / 765–881 / 796–922 |
| `game.save-error` | 233–560 / 238–597 / 259–634 / 258–665 | 585–649 / 627–691 / 685–749 / 716–780 | jw. |

Nadmiar wysokości dzieli się po równo nad i pod grupą gry.

- r5: wstęga wyzwania dnia na telefonach wystaje w bok 9 px (było 11), żeby nie nachodziła na przełącznik dźwięku; najmniejszy odstęp wstęga–przełącznik 2,9 px (mobile-compact EN), wstęga–tabliczka rekordu 3 px.

## Krok końca gry (r5, Q128–Q131)

- Po ruchu kończącym grę (R-1.7) — po animacji tego ruchu — przez 3 s (r23; dotąd 1,5 s): plansza przygaszona (pola i ziemia, rama bez zmian), klocki trójki w wariancie `no-fit`, komunikat `element.game.no-moves.message` nad trójką; warstwa `element.game.no-moves` pokrywa cały ekran gry (przewija się z nim), bez zasłony. Potem panel końca gry; przygaszenie i oznaczenie zostają pod panelem.
- Komunikat: tabliczka na szerokość trójki, tekst 17 px wyśrodkowany i zawijany w wyrównane wiersze, dolna krawędź tekstu 12 px nad trójką (tabliczka 4 px nad trójką). Telefony: między planszą a trójką; gdzie miejsca brak (mobile-compact: tekst PL w 2 wierszach; phone-landscape: 16 px między planszą a trójką), tabliczka nachodzi na dolną ramę przygaszonej planszy (do 33 px), nigdy na trójkę. mac-wide: w kolumnie trójki, w miejscu paska serii i punktów (w kroku zawartość paska jest ukryta).
- Stuknięcie, klik albo Esc w czasie kroku pokazuje panel od razu; panel przez 300 ms nie przyjmuje kliknięć, a fokus trafia na „Zagraj ponownie” po tym czasie.

`game.crash` (telefony): zasłona na całą powierzchnię, pasek `component.alert` `crash` 16 px od boków, u góry na 59 px (w miejscu nagłówka).

## screen.game — mac-wide

- r5 (Q143): przełącznik dźwięku 56×56 px obok przycisku wyjścia (x 280, odstęp 12 px), środki obu na jednej linii z rekordem (y 60).
- r4 (Q112) — wspólna siatka: nagłówek ma szerokość planszy + odstępu + kolumny trójki (564 + 72 + 380 = 1016 px), wyśrodkowany jak siatka gry. Przycisk wyjścia (56×56 px, Q113) stoi lewą krawędzią na lewej krawędzi planszy (x 212), rekord (etykieta 14 px, cyfry 22 px, tekst wyśrodkowany w tabliczce) prawą krawędzią na prawej krawędzi kolumny trójki (x 1228); środki przycisku i rekordu na jednej linii (y 60). Nazwa trybu w środku tylko w wyzwaniu dnia (Q107). Nagłówek ma 56 px wysokości.
- Pod nim siatka `564px 380px` z odstępem 72 px, wyśrodkowana w poziomie i w pionie:
  - lewa kolumna: plansza 564 px (pole 64 px);
  - prawa kolumna, od góry: wynik (etykieta 13 px, cyfry 60 px), pasek 96 px, trójka 380 px (sloty 118 px, odstęp 13, wysokość 116 px); w `game.save-error` pod trójką komunikat zapisu 380 px.
  - Oś pionowa: wynik (etykieta i cyfry), seria i punkty ruchu są wyśrodkowane na osi środkowego slotu trójki (x 1038 = środek kolumny). Pasek ma układ kolumnowy: seria (32 px), odstęp 6 px, punkty ruchu z dopiskami; stała wysokość 96 px, więc kolumna nie skacze, gdy seria albo punkty znikają.
  - r7.3 (Q345) zastępuje zdanie wyżej: kolumna od góry — wynik (79 px), 24 px, Podlewanie w pasku 76 px (pigułka 38 px przy dolnej krawędzi, roślina 66×72 wystaje 34 px nad pigułkę), 24 px, gniazdo karty ruchu 216 px (karta przy górnej krawędzi, do 380 px), 24 px, trójka (116 px); razem 559 px przy planszy 564 px, kolumna wyśrodkowana w pionie względem planszy. Zmierzone (`game.full-watering`, capture): wynik 198,5–277,5 (tabliczka cyfr do 281,5), pasek 301,5–377,5, pigułka 339,5–377,5, roślina 307,5–379,5, gniazdo 401,5–617,5, trójka 641,5–757,5. Prześwit roślina–tabliczka wyniku 26 px, także przy wyniku 9 999 999 (r7.2: roślina sięgała do wyniku), pigułka–karta 24 px (r7.2: 6 px). Stała wysokość gniazda: kolumna nie skacze, gdy karta znika. Niższe okno szerokie: gniazdo = min(216, wysokość okna − 120 − 343) px, najmniej 150 px (1280×680: 216 px); gdy kolumna z komunikatem zapisu (88 px) się nie mieści (okno niższe niż 767 px), komunikat leży na wierszu wyniku w wariancie jednowierszowym (jak Q201).
  - Tolerancja wspólnych krawędzi i osi: ±1 px (zmierzone 0 px w `game.combo`, `game.color-bonus`, `game.line-clear`, `game.classic-start`, `game.dragging-line-preview`, `game.daily-start`).
- Zmierzone (px od góry, `game.classic-start`): plansza 196–760, wynik 312,5–391,5, trójka 527,5–643,5; `game.save-error`: wynik 270,5, trójka 485,5–601,5, komunikat 621,5–685,5. `game.crash`: pasek 560 px wyśrodkowany, 32 px od góry, na zasłonie.
- Gdzie siatka Q112 obowiązuje: tylko w układzie mac-wide (okno ≥ 1024 px), bo tylko tam kolumna trójki stoi obok planszy. `tablet-narrow` (820 px) i `phone-landscape` (852 px) mają układ telefonu (kolumna do 440 px; trójka pod planszą), więc Q112 ich nie zmienia; na telefonach przycisk wyjścia i rekord zostają przy krawędziach treści (rekord prawą krawędzią przy prawej krawędzi trójki, 0 px).
- Uzasadnienie: przy 900 px wysokości układ kolumnowy wymusiłby pole ~48 px. Układ obok siebie daje pole 64 px, a droga myszy z trójki na planszę to ~300 px.
- Hover na klocku (tylko urządzenia z kursorem): rozjaśnienie i cień, kursor `grab`; podczas przeciągania `grabbing`.

## Nakładki: dialog i panel końca gry

- Zasłona na całą powierzchnię (`rgba(28,22,14,.46)`), karta do 380 px (`mac-wide` do 460 px) wyśrodkowana, margines 16 px. Etykiety przycisków nie łamią się.
- Telefony: przyciski jeden pod drugim, na pełną szerokość karty. `mac-wide`: przyciski obok siebie, równa szerokość.
- Panel końca gry nie zasłania nagłówka logicznie (zasłona go przyciemnia), końcowa plansza pozostaje widoczna pod zasłoną.

## screen.home

Obowiązuje sekcja „r17 „Strona główna i objaśnienie gry””. Dawny układ (znak z hasłem, karta mapy podróży, obrazek skrzyni) nie istnieje.

## Tło i grafiki

- Tło sceny (Q98, Q104): jedna z trzech ilustracji `blossom-wall`, `garden-dusk`, `hedge`, każda w dwóch kadrach: pionowym 9:16 (`assets/img/bg-<tło>-phone.webp`, 768×1376) i poziomym 16:9 (`bg-<tło>-desktop.webp`, 1376×768). Ekran startowy ma zawsze `blossom-wall`; gra klasyczna — tło losowane przy nowej grze; wyzwanie dnia — tło z daty ciągu (numer dnia od 1970-01-01 modulo 3). Tło jest dekoracją, nie zawiera informacji, nie przewija się z ekranem.
- r6 (Q147, Q148): krąg sześciu motywów gry klasycznej w kolejności `blossom-wall`, `lily-pond`, `garden-dusk`, `dawn-meadow`, `hedge`, `firefly-night` (dzienne i wieczorne na przemian). Nowe tła mają te same kadry 9:16 i 16:9 i te same zasady (cover, u dołu), z wyjątkiem `bg-lily-pond-desktop.webp` 1202×676 (wycinek bez brzegu papieru, ta sama proporcja 16:9; na mac-wide skala 1,331 zamiast 1,172). Ekran startowy i wyzwanie dnia bez zmian (trzy pierwotne tła).
- Kafle kolorów (R-1.9, Q103): `assets/img/tile-<color>.webp` (128×128) wypełniają pole planszy i przeciągany klocek (pole 36–64 px); klocki w trójce (pole 15–20 px) mają uproszczony kafel `tile-<color>-s.webp` (64×64): jeden duży kwiat z grubym konturem, czytelny przy 15 px.
- Rama planszy: `assets/img/board-frame.webp` jako border-image o szerokości rama + wysunięcie: telefony 6 + 8 px, mac-wide 8 + 10 px. Wysunięcie (border-image-outset) nie zmienia układu; na telefonach mieści się w bocznym marginesie 16 px.
- Wyzwanie dnia (Q108): nazwa trybu na śliwkowej wstędze (`assets/img/daily-ribbon.webp`, pseudo-element wystający 5 px w górę, 16 px w dół i w bok 22 px na mac-wide, 11 px na telefonach); na ramie planszy złota listwa 2 px (−3…−1 px od krawędzi planszy) i złote słońca w narożnikach (22 px telefony, 30 px mac-wide, środek w narożniku ramy); dialog i panel końca na karcie `daily-card.webp`. Układ bez zmian.
- r4: rama planszy, ramy kart, pigułki przycisków i plakietka serii są rozciągane (`border-image-repeat: stretch`). W r3 `round` na ramach z fakturą zostawiał widoczne złącza powtórzeń na środku boków. Slot trójki, przycisk wyjścia, moneta „×2” i wstęga wyzwania to pojedyncze obrazy rozciągnięte na cały element (bez 9-slice).
- Od r41 każdy napis i licznik na tle sceny stoi na `component.plaque` (to samo tło, ramka i cień na każdym targecie). Tabliczka z nazwą krainy w podróży ślimakiem ma najwyżej szerokość okna minus 128 px, więc nie wchodzi pod przycisk domu; dłuższa nazwa łamie się na dwa wiersze, do 374 px szerokości okna napis ma 16,5 px. Nad mapą nazwa ogrodu ma najwyżej dwa wiersze; nazwa krainy pod nią zmniejsza czcionkę do 12 px, a na 320 px może zejść do drugiego wiersza (r42).
- Tekst na tle sceny (rekord, wynik, punkty ruchu, znak z hasłem) leży na tabliczce rysowanej pseudo-elementem wystającym 4 px w pionie i 12 px w poziomie (znak: 10 / 14 px); nie zmienia rozmiaru elementów. Na mac-wide wynik zajmuje kolumnę 380 px, więc tabliczka leży tylko pod cyframi i etykietą.

## Tła na targetach

Kadr wybiera proporcja powierzchni, nie układ: powierzchnia wyższa niż szeroka → kadr 9:16, pozostałe → 16:9. Obraz pokrywa całą powierzchnię (cover), zakotwiczony u dołu i wyśrodkowany w poziomie.

| Target | Powierzchnia | Kadr | Skala | Przycięcie |
|---|---|---|---|---|
| mac-wide | 1440×900 | 16:9 | 1,172 (1612×900) | po 86 px z boków |
| iphone-standard | 393×852 | 9:16 | 0,619 (476×852) | po 41 px z boków |
| android-standard | 412×915 | 9:16 | 0,665 (511×915) | po 49 px z boków |
| mobile-compact | 360×800 | 9:16 | 0,581 (447×800) | po 43 px z boków |
| mobile-large | 440×956 | 9:16 | 0,695 (534×956) | po 47 px z boków |
| tablet-narrow | 820×1180 | 9:16 | 1,068 (820×1469) | 289 px od góry (gałęzie, niebo) |
| phone-landscape | 852×393 | 16:9 | 0,619 (852×475) | 82 px od góry |

- `tablet-narrow`: układ telefonu (kolumna 440 px), ale tło na całą szerokość okna z kadru pionowego; obraz powiększony o 7%, przycięta górna część nieba.
- `phone-landscape`: r6 — układ obok siebie bez przewijania (Q180), tło z kadru poziomego.
- `iphone-se` 375×667 (r6): kadr 9:16, cover jak pozostałe telefony.

## Pasek narzędzi podglądu (tylko user_preview i katalog)

Pasek jest przyklejony do dołu okna przeglądarki, poza powierzchnią. Powierzchnia skaluje się do miejsca nad paskiem (maks. 100%). Na wąskim oknie rzędy się zawijają, a pole uwag zajmuje cały wiersz. W `mode=capture` paska nie ma.

## Teksty EN

Fixture `english` zmienia wszystkie etykiety. Kontenery tekstu nie mają stałej szerokości ani `nowrap`, z wyjątkiem plakietek (seria, „×2”, nowy rekord) i dopisków punktów ruchu, które zawijają się między dopiskami. Najdłuższe teksty EN („Your score won't count toward your best”, „A new daily challenge is available.”) zawijają się w karcie 328 px. Grupowanie cyfr według `Intl.NumberFormat` (R-2.5): pl od 10 000 („2340”, „18 420”), en od 1 000 („6,842”). r5: komunikat końca „No room for any piece” mieści się w jednym wierszu na każdym targecie (tekst PL na mobile-compact w 2 wyśrodkowanych wierszach); różnica do rekordu „11,578 short of your best”.

## Poziomy (r6)

### Etykieta poziomu (Q147, Q151)

r7 (Q232) na układach `phone`, `phone-merged` i `landscape`:
- Etykieta poziomu (gra klasyczna) i nazwa trybu z datą (wyzwanie dnia, na wstędze) nie stoją w środku nagłówka, tylko w wierszu 24 px tuż pod nim. Wiersz jest wyśrodkowany w kolumnie treści.
- Treść to jedna linia „Poziom n · <ogród>” (numer 14 px, nazwa 13 px). Kropka środkowa jest widoczna tylko w wierszu, czytnik jej nie czyta.
- Tabliczka (i wstęga wyzwania) ma 20 px wysokości, 2 px od góry i dołu wiersza. Od tabliczki wyniku dzieli ją co najmniej 2 px, zmierzone na każdym targecie telefonu, przy 375×548, 390×660 i 852×340.
- Wiersz się nie zawija (`nowrap`). Gdy treść się nie mieści, skraca się tylko nazwa, wielokropkiem; numer poziomu i odstępy zostają.
- Zmierzone przy poziomie 2504, z najdłuższą nazwą w każdym języku i na każdym targecie oraz przy 375×548, 390×660 i 852×340: jedna linia, bez wielokropka i bez przycięcia. PL „Ogród o zmroku” zajmuje 208,8 px, EN „Dawn meadow” 184,1 px, wstęga z datą 195,6 px.
- Na mac-wide (`wide`) etykieta zostaje w środku nagłówka, w dwóch wierszach jak w r6.

Opis r6 (dla `wide`):

- Tylko gra klasyczna, środek nagłówka — to samo miejsce co nazwa trybu w wyzwaniu dnia (oś treści między lewą grupą wyjście + dźwięk a rekordem; wyśrodkowanie zmierzone 0 px na każdym targecie). Nagłówek bez zmiany wysokości: 48 px telefony, 56 px mac-wide.
- Dwa wiersze na kremowej tabliczce (jak wynik i rekord): „Poziom n” 16 px / 800, nazwa motywu 12,5 px / 700 w jednym wierszu; mac-wide 18 / 14 px. Etykieta 32,8 px wysokości na telefonach, 36,8 px na mac-wide.
- Nazwy motywów mają najwyżej 14 znaków, żeby na mobile-compact tabliczka nie sięgała pod przełącznik dźwięku: najmniejszy odstęp tabliczki od przełącznika 10 px („Ogród o zmroku”), od tabliczki rekordu 31 px (mobile-compact). EN krótsze.
- Poziom z wyniku (Q197, Q153; r7.4 zastępuje: poziom = 1 + ⌊wynik / 800⌋, sekcja „Punktacja i poziomy (r7.4)”): progi 300, 800, 2000, 3500, 6000, 9000, dalej co 4000; poziom = 1 + liczba osiągniętych progów. Motyw poziomu n: `CIRCLE[(start + n − 1) mod 6]`, `start` losowany przy nowej grze (Q148). W prototypie `start` wynika z tła stanu.
- r7.1 (Q219, Q237) zastępuje zdanie wyżej i kolejność z r6: motyw wynika wyłącznie z poziomu. Poziom n ma motyw numer (n − 1) mod 6 z kręgu `dawn-meadow` (Łąka o świcie), `blossom-wall` (Kwietna ściana), `lily-pond` (Staw z liliami), `hedge` (Żywopłot), `garden-dusk` (Ogród o zmroku), `firefly-night` (Noc świetlików). Ekran startowy i wyzwanie dnia bez zmian.

### Plakietka awansu i przenikanie tła (Q150, Q188)

r7.3 (Q342): plakietka awansu na wyniku jest usunięta (`component.level-up-badge`); awans jest wpisem „Nowy poziom n · ogród” w karcie ruchu, a wynik nie jest zasłaniany przez awans. Przenikanie tła bez zmian. Dwa punkty niżej opisują r6–r7.2.

- Plakietka na wyniku: środek plakietki = środek elementu wyniku (0 px, zmierzone), w opakowaniu `.bg-score-wrap`. Telefony: 24 / 15 px, wysokość 57,6 px (wynik 58 px), szerokość wg treści (mobile-compact „Poziom 4! · Żywopłot” 160 px); mac-wide: 32 / 17 px, 215×75 px na wyniku 380×79 w kolumnie trójki. Nie nachodzi na planszę (z ramą 8 / 10 px) ani trójkę na żadnym targecie; na telefonach od ramy planszy dzieli ją pasek serii i punktów (mobile-compact 38 px).
- Pochwała z tego samego ruchu stoi nad środkiem planszy (jak w r5) — plakietka awansu i pochwała są widoczne naraz, w różnych miejscach, bez nakładania (`game.level-up-praise`).
- Przenikanie: nowe tło od razu na powierzchni, stare na warstwie `.bg-bgfade` (pierwsze dziecko powierzchni, pod ekranem) gaśnie liniowo 800 ms; reduced-motion 150 ms.

### Pusta grządka (Q189, Q203)

- Pochwała „Pusta grządka! +300” (`component.praise`, `data-variant="empty-garden"`) nad środkiem pustej planszy: tekst 26 px (mac-wide 40 px), wyśrodkowany, zawija się w planszy (szerokość do planszy − 24 px; telefony 2 wiersze). Ma pierwszeństwo przed „Świetnie!” i „Wspaniale!” — jedna pochwała na ruch.
- Rozkwit: płatki 0,6 pola na 24 z 64 pól w stałym wzorze (co trzecie pole), na warstwie efektów planszy; stała klatka w capture.
- r9.9.14: Pusta grządka daje +1 Konewkę (najwyżej 3, we wszystkich trybach): karta ma wiersz „+1 Konewka” z ikoną (`element.game.empty-garden-can`); po postoju 900 ms ikona leci łukiem 750 ms do licznika Konewek (×n), który podskakuje; przy 3 Konewkach bez wiersza i lotu.
- Punkty ruchu: suma ruchu (z premią), bez dopisku „pusta grządka”.

r7: premia za pustą planszę w grze klasycznej wynosi max(1000, 500 × poziom), w wyzwaniu dnia 2000 (r7.4: max(960, 480 × poziom sprzed ruchu), w wyzwaniu 2000; stany: `game.empty-garden` poziom 6, +2880, awans 6 → 10; `game.empty-garden-level-up` poziom 3, +1440, awans 3 → 5). Napis „Pusta grządka! +N” ma 32 px, na mac-wide 48 px. W prototypie premia liczy się z poziomu, na którym zagrano ruch (przed ewentualnym awansem). `game.empty-garden` jest na poziomie 7 (+3500, bez awansu), a `game.empty-garden-level-up` awansuje z poziomu 4 na 5 (+2000). Przebieg święta opisuje wiersz 12 w „Ruch”.

r7.3: święto bez zmian. Punkty ruchu pokazuje karta ruchu 1500 ms po ruchu (razem z przenikaniem tła awansu), z częścią „Pusta grządka +N” w rozbiciu i ewentualnym wpisem poziomu; karta nie ma pochwały (pochwałą jest napis święta). Napis święta zachowuje `element.game.praise` (`data-variant="empty-garden"`).

## Pochwały i Podlewanie (r7, Q233, Q234)

r7.3: pochwała nie stoi już nad środkiem planszy, tylko jako największy element karty ruchu (sekcja niżej), w rozmiarach 24 / 27 / 30 / 33 px (mac-wide 30 / 34 / 37 / 40 px); pierwszeństwo i drabina bez zmian. Dopiski punktów zastąpiło rozbicie w karcie. Roślina Podlewania: 56×61 na telefonach, 66×72 na mac-wide, pigułka 32 / 38 px; wariant zwarty na pasku telefonu (`is-tight`) usunięty, w `phone-merged` zostaje (38×42). Poniżej opis r7.

- Jedna pochwała na ruch, w kolejności pierwszeństwa: Pusta grządka, potem „Kolorowa rabata!” (ruch czyści linię jednego koloru), potem drabina. Pochwała stoi nad środkiem planszy, nigdy na trójce.
- Drabina liczy S = L + max(0, c − 1), gdzie L to liczba linii ruchu, a c to Podlewanie po ruchu:

  | S | Pochwała | Tekst (telefony / mac-wide) |
  |---|---|---|
  | 0–1 | brak | — |
  | 2–3 | „Świetnie!” / „Great!” | 26 / 34 px |
  | 4–5 | „Wspaniale!” / „Wonderful!” | 30 / 38 px, złoty blask |
  | 6 | „Cudownie!” / „Amazing!” | 34 / 42 px, jaśniejszy gradient i mocniejszy blask |
  | ≥ 7 | „Rajski ogród!” / „Paradise!” | 38 / 48 px, złoto-różowy gradient i rozbłysk 16 płatków |

  „Kolorowa rabata!” / „Flower bed!” ma 30 / 38 px, różową tabliczkę i złoty błysk na linii (wiersz 3 w „Ruch”).
- Szerokość pochwały: najwyżej szerokość planszy − 24 px. Dłuższy tekst zawija się w wyrównane, wyśrodkowane wiersze, więc pochwała nie wychodzi poza planszę ani na trójkę.
- Dopiski punktów ruchu (r7.4: +720): „kolorowa rabata +500” za każdą linię jednego koloru i „podlewanie +N”. Reguła Q203 (gdy brak miejsca, zostaje dopisek o większej wartości) obowiązuje dalej.
- `component.combo-badge` „Podlewanie” zastępuje plakietkę „Seria ×c”. To kremowa pigułka 30 px (mac-wide 34 px) z rośliną w doniczce po lewej, „×c” i trzema kroplami. Roślina 44×48 px (mac-wide 50×56) wystaje nad pigułkę, ale nie sięga nad planszę ani na wynik. W kontroli par nie nakłada się na żaden element na żadnym targecie.
  - Stopnie rośliny: ×2 kiełek, ×3 listki, ×4 pąk, ×5 kwiat, ×6 i więcej złoty kwiat z promieniami. Obrazy z generatora (`assets/img/plant-<stopień>.webp`, 88×96 = 2×) mają stałą ramkę 44×48 px i doniczkę tej samej szerokości. Roślina rośnie w obrazie, a ramka się nie zmienia. Przy złotym kwiecie pigułka ma złotą obwódkę i poświatę.
  - Krople to zapas wody (3 − ruchy bez linii). Przy ostatniej kropli pąk i kwiat (×4, ×5) zmieniają się w obraz zwiędłej rośliny (`plant-wilt.webp`). Kiełek, listki i złoty kwiat zostają swoim obrazem, przygaszonym (CSS `saturate(.5) brightness(.9) sepia(.2)`), żeby stopień był dalej czytelny.
  - Bez koloru stopień czyta się z kształtu rośliny i z „×c”, a zapas z liczby pełnych kropli. Czytnik dostaje pełny tekst: „Podlewanie ×c, zapas wody: d z 3”.
  - Wariant zwarty: krople stoją w kolumnie (7×9 px), roślina ma ramkę 38×42 px, pigułka zaczyna się 38 px od lewej. Pigułka ma wtedy ok. 78 px zamiast ok. 113 px.
    - W `phone-merged` wariant zwarty obowiązuje zawsze (r6: skrócona plakietka). Pigułka stoi w wierszu wyniku po lewej, dolną krawędzią 4 px nad dołem wyniku, więc roślina nie sięga do wiersza poziomu. r8.7: z przyciskiem Konewki, wynik po prawej — sekcja „r8.7 „Niskie okna”” na początku pliku.
    - Na pasku telefonu wariant zwarty włącza się (klasa `is-tight` na pasku), gdy suma i oba dopiski nie mieszczą się obok pełnej pigułki. Dopiero gdy i to nie wystarcza, zostaje jeden dopisek o większej wartości (Q203).
    - Zmierzone: mobile-compact i `iphone-se` w `game.combo-color` mają wariant zwarty i jeden dopisek „kolorowa rabata +500” w jednym wierszu. Między tabliczką punktów a pigułką zostaje co najmniej 2 px.
  - `phone-merged`, r7: wiersz wyniku jest 12 px szerszy z każdej strony niż plansza, ale nie szerszy niż treść. Seria i punkty sięgają w boczny margines planszy. Dopisek w tym wierszu ma 11,5 px, nie ma ikony i zajmuje najwyżej 2 wiersze, np. „kolorowa rabata” / „+500”.

## Karta ruchu i święto pełnego podlania (r7.3, Q339–Q368)

### Osiem kart (korekta Q366, zaakceptowana przez Tomasza) — zastępuje opisy niżej tam, gdzie się różnią

- Wspólne dla wszystkich kart: jedno miejsce (telefony: warstwa nad ekranem, dolna krawędź 6 px nad paskiem Podlewania; mac-wide: gniazdo w kolumnie trójki), jedna karta naraz w kolejce, kremowa karta z obrysem 2 px i cieniem, zaokrąglenie 20 px (mac-wide 24 px), po lewej ilustracja w kwadracie 76 px (mac-wide 100 px, zaokrąglenie 16 px), po prawej tekst do lewej: nagłówek 22 px / 900 (mac-wide 26 px), liczba 32 px / 900 `var(--green-d)` (mac-wide 42 px), podpis 13 px / 700 `#5A4630` (mac-wide 15 px). Padding 10 / 16 px (mac-wide 12 / 20 px), odstęp ilustracja–tekst 12 px (mac-wide 16 px). Szerokość: telefony szerokość treści do 361 px, mac-wide do 380 px. Wysokość: telefony 104–117 px, mac-wide 128–171 px (nagłówek „Kolorowa rabata!” i „Pusta grządka!” może zawinąć się w dwa wiersze; gniazdo mac-wide ma 150–216 px).
- Własne dla każdej karty (`data-art`), dźwięk z R-6.1 (`data-sound`, nazwy z `sound-output.ts`):

  | nr | treść | ilustracja · kolor | wejście i efekt | dźwięk |
  |---|---|---|---|---|
  | 1 | punkty | pięć kafli kwiatów na pasie ziemi · zieleń | kafle podskakują po kolei (70 ms odstępu, 500 ms), błysk wzdłuż pasa (800 ms od 300 ms) | `line`; ruch bez czyszczenia `place` |
  | 2 | pochwała | złota rozeta ze wstążkami na promieniach, 1–3 gwiazdki według szczebla, „Rajski ogród!” także płatki · złoto, obwódka rośnie ze szczeblem | rozeta wskakuje z obrotem (550 ms), promienie obracają się o 60° (2,5 s), gwiazdki po kolei | `praise-great` / `-wonderful` / `-amazing` / `-paradise` |
  | 3 | Kolorowa rabata | łuk pięciu kwiatów wiśni w różowej poświacie · malina | kwiaty wyrastają po kolei (80 ms odstępu), złota smuga, iskry | `flower-bed` |
  | 4 | Pusta grządka | mini-plansza w drewnianej ramie z płatkami, girlanda płatków na ramce karty, płatki opadają przez kartę · złoto, mocna poświata | płatki rozkwitają falą od środka (140 ms na pierścień), opadają (1,6 s), girlanda rozkwita od 600 ms | `empty-garden` |
  | 5 | kropelki | konewka nad pąkiem w doniczce, licznik kropelek po ruchu (z 3) · błękit | konewka się przechyla, dwie krople lecą (400 / 600 ms), nowa kropla w liczniku wskakuje (900 ms) | `watering-drop` |
  | 6 | Pełne podlanie | złoty kwiat na złotych promieniach, rozbłysk płatków, girlanda na ramce · złoto | pąk → kwiat → złoty kwiat (1,6 s), rozbłysk 8 płatków (od 500 ms), girlanda od 1,1 s | `watering-grow` |
  | 7 | nowy rekord | złoty puchar z gwiazdą w wieńcu laurowym, konfetti z płatków · złoto i brąz | puchar wskakuje, błysk przez puchar, konfetti opada | `new-record` |
  | 8 | nowy poziom | okno w łuku z miniaturą tła nowego poziomu · zieleń | ogród poprzedniego poziomu przechodzi w nowy (odsłanianie od dołu, 900 ms od 300 ms), iskry | `level-up` |

  Ilustracje są dekoracją (`aria-hidden`) z własnych SVG i istniejących obrazów (kafle, płatki, rośliny, tła), bez nowych obrazów z generatora. Stała klatka stanu (capture) i każda klatka po efekcie to klatka szczytowa ilustracji.
- Karty 1–4 to warianty karty punktów ruchu: ruch pokazuje dokładnie jedną z nich, z pierwszeństwem R-2.9 — Pusta grządka, Kolorowa rabata, pochwała z liczby linii, zwykłe punkty. Kolejka jednego ruchu ma najwyżej 4 karty: punkty → kropelki (5) albo Pełne podlanie (6) → rekord (7) → poziom (8).
- Czas karty: tyle, ile trzeba na przeczytanie — max(2000, 1200 + 40 ms × liczba znaków treści), zaokrąglony do 100 ms; karty 4, 6 i 8 co najmniej 3000 ms (`data-duration-ms`; w przykładach z katalogu 2,0 / 2,4 / 3,3 / 3,4 / 2,8 / 3,0 / 2,0 / 3,0 s, w stanach gry 2,0–3,4 s). Wejście 250 ms (10 px w górę, skala 0,94 → 1, nagłówek 350 ms od 100 ms), efekt ilustracji do ok. 1,6 s, postój, zanik w ostatnich 300 ms; następna karta zaczyna się, gdy poprzednia znika.
- Pusta grządka: nowa trójka pojawia się po 1900 ms (Q241, wyjątek od Q136; także przy reduced-motion, Q254). Do tej chwili miejsca trójki są puste (klocki ukryte, układ bez zmian) — tak pokazuje to stała klatka `game.empty-garden`. Stuknięcie albo klik w dowolnym miejscu ekranu gry po 600 ms (`interaction.game.empty-garden-skip`, atrybuty na ekranie gry na czas pauzy) kończy pauzę: karta 4 znika, trójka wjeżdża od razu, rusza następna karta kolejki. Stuknięcie przed 600 ms nic nie robi.
- Poza kartą nie ma efektów komunikatów: bez osobnego napisu „Pełne podlanie!” przy pigułce, bez warstw święta (promienie, poświata, płatki, girlanda na ramie), bez napisu „Pusta grządka! +N” na planszy, bez płatków na polach planszy i przez cały ekran. Zostaje rozkwit kwiatka wskaźnika (`element.game.combo`) w czasie karty 6 — trwa tyle co karta (3000 ms: wzrost 0–30%, pąk → kwiat → złoty kwiat 0 / 300 / 600 ms, dwa pulsy poświaty, powrót od 80%; telefony 2×, mac-wide 1,35×; zachodzi na kartę i nagłówek). Na planszy zostają zwykłe efekty czyszczenia (rozkwit linii, przy linii jednego koloru złoty błysk; wiersze 2 i 3 (korekta Q366) w „Ruch”); plakietki „+500” po ruchu nie ma (premię pokazuje karta 3), zostaje tylko w podglądzie przeciągania (R-1.4).
- Telefony (poprawka po zrzutach r7.3): karta jest w pełni nieprzezroczysta nad nagłówkiem, wierszem poziomu i wynikiem. Tabliczka wyniku (`element.game.score`), na którą karta zachodzi, na czas karty znika (visibility: hidden) i wraca, gdy kolejka się kończy — nic nie prześwituje ani nie wystaje spod karty. Półprzezroczystość z Q348 (tło 82%) ma tylko część karty nad planszą (z ramą wysuniętą 8 px); przygaszenie nad niesionym klockiem (18%) bez zmian. mac-wide bez zmian (gniazdo w kolumnie nie zachodzi na wynik).
- reduced-motion: bez wejścia i efektu ilustracji (od razu klatka szczytowa), karta pojawia się i znika przezroczystością po 150 ms, ten sam czas; kwiatek wskaźnika bez wzrostu, ze stałą poświatą.

### Jedna karta, osiem treści (Q366–Q368) — wcześniejsza wersja; wygląd i czas zastępuje sekcja wyżej

- Wszystkie komunikaty chwilowe pokazuje `component.move-card` (`element.game.move-card`) w jednym miejscu (telefony: nad paskiem Podlewania; mac-wide: gniazdo w kolumnie trójki), z jednym wyglądem i trzema wierszami: nagłówek (24 px / 900 `#3A2405`, mac-wide 30 px), duża liczba (36 px / 900 `var(--green-d)`, mac-wide 46 px), podpis (13 px / 700 `#5A4630`, mac-wide 15 px). Pusty wiersz się nie pokazuje. Karta: kremowa `rgba(255,246,226,.97)`, obrys `#8A5A1E` 2 px, cień, padding 8 / 14 px (mac-wide 12 / 18 px), szerokość od 180 px (mac-wide 220 px) do szerokości treści (380 px). Jedyny akcent: obwódka mocniejsza przy pochwale szczebla 2–4.
- Osiem treści (nagłówek / liczba / podpis):
  1. punkty: — / „+80” / „1 linia” (r7.4; było „+243”);
  2. punkty z pochwałą: „Świetnie!” | „Wspaniale!” | „Cudownie!” | „Rajski ogród!” / „+720” / „3 linie naraz” (2 linie: „2 linie naraz”; 5+: „5 linii naraz”);
  3. Kolorowa rabata: „Kolorowa rabata!” / „+800” / „1 linia · Kolorowa rabata +720”;
  4. Pusta grządka: „Pusta grządka!” / „+1200” / „2 linie naraz · Pusta grządka +960”;
  5. kropelki: „+1 kropelka” | „+2 kropelki” / — / „3 kropelki = Pełne podlanie”;
  6. Pełne podlanie: „Pełne podlanie!” / „+480” / „kwiatek zaczyna od nowa”;
  7. nowy rekord: „Nowy rekord!” / „18 480” (wynik) / —;
  8. nowy poziom: „Nowy poziom!” / „4” / „Żywopłot”.
  Ruch bez linii: r7.4 — bez karty (0 punktów; było Q347: — / „+4” / „położony klocek”). Liczba karty punktów to przyrost wyniku bez premii „Pełne podlanie” (ma kartę 6 „+480”), więc suma kart = przyrost wyniku. Podpis bez rachunku pól (Q368).
- Publiczne ID wierszy: nagłówek pochwały, Kolorowej rabaty i Pustej grządki — `element.game.praise` (`component.praise`, `data-variant`); kropelek — `element.game.drops-gain`; Pełnego podlania — `element.game.full-watering`; rekordu — `element.game.new-record`; poziomu — `element.game.level-up`; liczba punktów — `element.game.move-points` (`component.move-points`).
- Kolejka bez zmian (punkty → kropelki albo Pełne podlanie → rekord → poziom), każda karta 2000 ms, także 4 i 6 (było: święto pełnego podlania 3000 ms, kolejka Pustej grządki od 1500 ms). Ta sama animacja wejścia i zaniku dla każdej treści (bez rozbłysku płatków przy „Rajski ogród!”).
- Usunięte (Q367): osobny napis „Pełne podlanie!” przy pigułce, złote promienie, poświata, płatki w tle i girlanda na ramie (`component.full-watering` jako warstwy, `interaction.game.full-watering-skip` — nie ma czego pomijać); przy Pustej grządce napis „Pusta grządka! +N” na planszy i płatki przez cały ekran. Zostaje: rozkwit kwiatka wskaźnika (`element.game.combo`) w czasie karty 6 (2000 ms: wzrost 0–600 ms, pąk → kwiat → złoty kwiat 0 / 300 / 600 ms, dwa pulsy poświaty, powrót od 1600 ms; telefony 2×, mac-wide 1,35×; zachodzi na kartę i nagłówek) oraz przy Pustej grządce rozkwit pól planszy, doliczanie wyniku i pauza trójki (R-2.10).
- Katalog: sekcja „Komunikaty chwilowe” (`data-element-id="specimen.move-cards"`, karty `specimen.move-card.<nr>-phone` i `specimen.move-card.<nr>-mac-wide`).

### Podlewanie — kropelki (Q355, Q357–Q359, Q362)

- Ruch, który czyści L linii naraz, daje L − 1 kropelek (1 linia: 0, 2: 1, 3: 2, 4: 3…). Kropelki zbierają się między ruchami i nie znikają; puste ruchy nic nie zabierają; kwiatek nie więdnie. Każde 3 kropelki = „Pełne podlanie” (święto i +500), potem od nowa; nadmiar przechodzi dalej (2 + 3 → nagroda, zostają 2). Ruch, który daje więcej niż jedną nagrodę (np. 2 + 5 → 7 kropelek), pokazuje jedno święto, a premia w rozbiciu jest wielokrotnością 500.
- Między grami (Q364, Q365): w grze klasycznej kropelki (0–2) zostają po końcu gry i są widoczne od pierwszego ruchu następnej; nowa gra nie zeruje kwiatka (stan `game.classic-start-drops`). Panel końca gry klasycznej przy kropelkach &gt; 0 ma wiersz `element.game.over.drops`: trzy krople (13×17 px, pełne = zebrane) i „2 z 3 kropelek — dokończ w następnej grze” (14 px / 700 `#145C9E`, wyśrodkowany, zawija się w wyrównane wiersze), pod wierszem poziomu; panel bez innych zmian. Wyzwanie dnia: własny kwiatek, w każdym podejściu od zera; kropelki z wyzwania nie przechodzą do gry klasycznej; bez wiersza na panelu.
- Wskaźnik `element.game.combo` (`component.combo-badge`): zawsze w grze (także 0 kropelek) — kwiatek i trzy krople (pełne = zebrane). Stopień kwiatka: 0 kiełek, 1 pąk, 2 kwiat; przy 3 (tylko w święcie) kwiat rozkwita w złoty. Bez „×c”.
- Usunięte (Q362): licznik ×2…×6, kropelki jako zapas („życia”), więdnięcie po 3 pustych ruchach, premia serii 50·c i część „Podlewanie +N” w rozbiciu, obraz i stan zwiędłej rośliny.
- Wymiary pigułki i rośliny bez zmian (r7.3, Q345); kropelki 13×17 px (mac-wide 15×19).

### Kolejka komunikatów ruchu (Q356, Q360, Q361)

- Komunikaty jednego ruchu idą po kolei, każdy osobno, nigdy kilka naraz, w kolejności: (1) punkty — pochwała, jeśli jest, „+N” i rozbicie; (2) kwiatek — „+1 kropelka” / „+2 kropelki” (z podpowiedzią „3 kropelki = Pełne podlanie”) albo święto nagrody; (3) „Nowy rekord!”; (4) nowy poziom — zawsze na końcu. Kroków, których ruch nie ma, nie ma. Karta kroku trwa 2000 ms, święto 3000 ms.
- Gra się nie zatrzymuje; kroki następnego ruchu dołączają na koniec kolejki. Stuknięcie pomija tylko święto (wtedy od razu następny krok).
- Kropelki w pigułce zmieniają się z początkiem kroku 2; tło i etykieta poziomu — z początkiem kroku 4. Ruch z Pustą grządką: kolejka tego ruchu startuje 1500 ms po ruchu (po napisie święta).
- Pochwała tylko z liczby linii naraz (Q361; szczegóły Q363 czekają): L = 1 bez pochwały, 2 „Świetnie!”, 3 „Wspaniale!”, 4 „Cudownie!”, ≥ 5 „Rajski ogród!”; „Kolorowa rabata!” i Pusta grządka mają pierwszeństwo jak dotąd.

### Karta ruchu (`component.move-card`, `element.game.move-card`)

- Krok `points`: pochwała (`element.game.praise`, największa), suma „+N” (`element.game.move-points`, 24 / mac-wide 30 px) i pod nią rozbicie „pola +4 · 3 linie +720 · Kolorowa rabata +500 · Pełne podlanie +500 · Pusta grządka +N” (13 / 15 px; tylko niezerowe części; suma = przyrost wyniku). Krok `drops`: krople i „+2 kropelki” (26 / 32 px, `element.game.drops-gain`) oraz „3 kropelki = Pełne podlanie” (13 / 15 px). Krok `record`: „Nowy rekord!” na złotej pigułce (24 / 28 px, `element.game.new-record`). Krok `level`: „Nowy poziom n · ogród” na zielonej pigułce (`element.game.level-up`).
- Kiedy: krok punktów tylko przy ruchu z czyszczeniem (r7.4; było: bez czyszczenia, gdy ruch ma rekord albo poziom, Q347). „Nowy rekord!” raz na grę, w ruchu przekroczenia rekordu trybu sprzed gry; przy rekordzie 0 sprzed gry bez (Q352); w wyzwaniu dnia tylko, gdy podejście liczy się do rekordu dnia (R-3.6). Poziom tylko w grze klasycznej.
- Czas: każdy krok 2000 ms (wejście 250 ms, zanik w ostatnich 300 ms); zastępowanie bez kolejki (Q340, Q353) zastąpiła kolejka (Q360).
- mac-wide: gniazdo 216 px w kolumnie trójki pod Podlewaniem; karta do 380 px, wyśrodkowana na osi kolumny, przy górnej krawędzi gniazda. Nie zasłania planszy, wyniku ani trójki.
- Telefony (`phone`, `phone-merged`, `landscape`; Q349, r8.7): warstwa nad ekranem, karta do szerokości treści (kolumna `landscape`: 380 px), wyśrodkowana nad planszą (`landscape`: nad kolumną). Położenie w pionie (Q348):
  1. dolna krawędź 6 px nad górną krawędzią paska Podlewania (`phone-merged`: nad wierszem wyniku), więc karta zachodzi na wynik, wiersz poziomu i nagłówek;
  2. gdy karta jest wyższa niż miejsce od górnej krawędzi nagłówka do tej linii, stoi od górnej krawędzi nagłówka i schodzi w dół — na pasek, a dopiero potem na górę planszy;
  3. część na planszy (z ramą wysuniętą 8 px) — karta półprzezroczysta (tło 82%); plansza nie maleje.
- Zmierzone (capture): karta jednego kroku mieści się nad paskiem Podlewania na każdym targecie telefonu w układzie `phone` (np. iphone-se, `game.dragging-under-card`: karta punktów 110 px, 31–141 px, pasek od 147 px), więc nie dochodzi do planszy.
- Przygaszenie (Q348): gdy prostokąt przeciąganego albo niesionego klocka przecina kartę, karta ma przezroczystość 18%; po puszczeniu albo wyjściu klocka znad karty wraca. Stan `game.dragging-under-card` (iphone-se): klocek niesiony nad kartą (nad planszą, bez podglądu).
- Bez interakcji: `pointer-events: none`; stuknięcie w miejscu karty trafia w to, co pod nią (przycisk nagłówka, klocek).

### Święto pełnego podlania (`component.full-watering`, `element.game.full-watering`)

- Wyzwalacz (Q357): ruch, po którym zebrane kropelki dochodzą do 3. Święto jest krokiem 2 kolejki komunikatów (zamiast karty kropelek), po kroku punktów; w czasie święta wskaźnik ma 3 pełne krople, po nim — 0 albo nadmiar. Premię +500 pokazuje rozbicie kroku 1 („Pełne podlanie +500”); napis święta bez liczby (Q354). (Q350 — „przy każdej serii, która dojdzie do ×6” — nieaktualne.)
- Miejsce: nigdy na polach planszy ani na trójce. Tył (pod planszą, wynikiem, kartą i trójką, nad tłem sceny): promienie od środka planszy na całą powierzchnię, poświata o średnicy 1,9 × szerokość planszy, 22 płatki spadające przez tło. Przód: girlanda 28 kwiatków (telefony 18 px, mac-wide 26 px) na linii ramy planszy, 1 px poza krawędzią elementu planszy (na drewnie, nie na polach); rozbłysk płatków z kwiatka wskaźnika; napis „Pełne podlanie!” / „Full bloom!” (Q354) tuż przy kwiatku.
- Kwiatek (poprawka r7.3): jedynym kwiatkiem na ekranie jest roślina pigułki Podlewania (`element.game.combo`, ten sam element co przy „×6”) — bez osobnych roślin święta. Rośnie od dna doniczki, nad kartą ruchu, wynikiem i nagłówkiem (z-index w ekranie; „×c” i krople zostają nad nią):
  - mac-wide do 1,35× (89×97 px; środek wzrostu na środku ramki) — największe powiększenie bez wejścia na tabliczkę wyniku (zmierzone: kwiatek 282,3, tabliczka do 281,5 px); napis 20 px nad pigułką, od prawego brzegu powiększonego kwiatka (4 px), w odstępie między wynikiem a pigułką.
  - Telefony do 2× (112×122 px, mobile-compact 98×107; środek wzrostu 20% szerokości ramki od lewej, więc kwiatek nie wychodzi poza ekran) — zachodzi na kartę ruchu, wynik i na niskich oknach na wiersz poziomu (Q348); napis 17 px w pasku tuż za pigułką, na jej wysokości.
  - W czasie święta kwiatek ma ostre obrazy `plant-3…5-big.webp` (352×384), potem wraca do zwykłego obrazu.
- Przebieg 3000 ms: wiersz 15 w „Ruch”. Gra się nie zatrzymuje (trójka wjeżdża od razu, klocki można chwytać).
- Pominięcie (Q351): stuknięcie albo klik w dowolnym miejscu ekranu gry — święto znika w 150 ms, a to samo stuknięcie działa normalnie (chwyta klocek, naciska przycisk). Interakcja `interaction.game.full-watering-skip`.
- Stała klatka (capture `game.full-watering`): kwiatek wskaźnika w szczycie (złoty kwiat, pełne powiększenie, złota poświata), girlanda, promienie, poświata, płatki w tle w stałych miejscach, napis.

### Interakcja klocka

- Wygląd przeciągania bez zmian względem r5 (klocek nad palcem z odsunięciem max(44 px, pole + 8 px), slot `lifted`). Stuknij-stuknij nie ma (Q185). Moment podniesienia, pole chwytu, niesienie myszą i blokadę przewijania (Q182, Q186, Q187, R-1.10, R-1.11) wdraża Wykonawca; prototyp ich nie pokazuje.

## Ruch (r5, Q135–Q139; r6: wiersze 8, 10, 11, 12; r7: wiersze 4, 12, 13, —)

Zasady: animacje grają tylko po interakcji gracza i nie blokują gry — stan po ruchu (plansza po czyszczeniu, nowa trójka, wynik) jest od razu końcowy, a efekty leżą na warstwie nad planszą albo na klasie elementu zdejmowanej po czasie (Q136); następny klocek można chwycić w trakcie animacji. Bez wstrząsu ekranu, bez błysków częstszych niż 3/s (jeden złoty błysk na linię), bez efektów kasynowych (Q137). W `mode=capture` animacji nie ma: każdy stan to stała klatka końcowa (0 animacji, DOM stały). Stałe czasów: `BG.MOTION` w `assets/bloomgrid-ui.js`.

| # | Animacja | Czas | Krzywa i przebieg | reduced-motion |
|---|---|---|---|---|
| 1 | osadzenie położonego klocka (pola, które zostały na planszy) | 150 ms | ease-out; skala 0,84 → 1,06 (60%) → 1 | przezroczystość 0 → 1, 150 ms linear |
| 2 | czyszczenie linii — rozkwit | 450 ms | kopia kafla na warstwie efektów: ease-in; skala 1 → 1,14 (30%) → 0,3 z obrotem 18°, przezroczystość 1 → 0 (od 30%); 3 płatki w kolorze kafla (`assets/img/petal-<kolor>.webp`, ½ pola) z jego środka: ease-out, przesunięcie do ±0,75 pola w bok i 0,45–1,15 pola w dół, obrót ±90–210°, skala 0,6 → 1, przezroczystość 1 → 0 | kopia kafla zanika (przezroczystość 1 → 0, 150 ms), bez płatków |
| 3 | linia jednego koloru | 600 ms | rozkwit jak 2, ale 600 ms; jeden złoty błysk (gradient 40% długości linii) przesuwa się wzdłuż linii ease-in-out, pojawia się i znika w 15% / 85%; kopia plakietki „×2” podskakuje (skala 0,4 → 1,3 (25%) → 1 (45%)) i gaśnie od 80% | zanikanie 150 ms, bez błysku, „×2” zanika |
| 3 (korekta Q366) | linia jednego koloru (zastępuje 3 w części plakietki) | 600 ms | rozkwit i złoty błysk jak 3; **bez plakietki „+500” po ruchu** — premię pokazuje karta 3 (komunikaty tylko w jednym miejscu, Q366). Plakietka „+500” zostaje wyłącznie w podglądzie przeciągania nad linią jednego koloru (R-1.4) | zanikanie 150 ms, bez błysku |
| 4 | r7: Podlewanie przy wzroście licznika bez zmiany stopnia rośliny (zmiana stopnia: wiersz 13). r7.3: kropelka bez zmiany stopnia nie występuje (każda kropelka zmienia stopień); podbicie zostaje w kodzie dla zgodności | 250 ms | ease-out; skala 1 → 1,22 (40%) → 1 | przezroczystość 150 ms |
| 5 | punkty ruchu (r7.3: usunięte, punkty są w karcie ruchu — 14) | 300 ms | ease-out; 10 px w górę i pojawienie; zostają widoczne do następnego położenia (r4: znikały po 1,4 s) | przezroczystość 150 ms |
| 6 | wynik dolicza się | ≤ 400 ms | ease-out cubic, wartość pośrednia zaokrąglana, `requestAnimationFrame` | od razu nowa wartość |
| 7 | nowa trójka | 3 × 80 ms | klocki wjeżdżają kolejno: start co 80 ms, każdy wjazd 240 ms `cubic-bezier(.2,.8,.3,1.2)`, z 18 px niżej i skali 0,7 | przezroczystość 150 ms, wszystkie naraz |
| 7 (r8.2) | nowy klocek trójki (zastępuje 7; Q442, Q452) | 420 ms | po położeniu klocka na jego miejsce wjeżdża jeden nowy klocek: `cubic-bezier(.3,1.4,.5,1)`, z 24 px niżej i skali 0,6, przezroczystość 0 → 1 (jak `.fx-refill` szkicu r8.1); dwa pozostałe klocki bez animacji; nowy klocek można chwycić w trakcie wjazdu | przezroczystość 150 ms |
| 8 | nowy rekord — deszcz płatków na karcie panelu | 1000 ms | 18 płatków pięciu kolorów, start rozłożony do 400 ms, spadek liniowy przez kartę z obrotem, każdy kończy w 1000 ms. r6 (Q176): droga spadku = wysokość karty + 48 px (`--fall`; start 24 px nad górną krawędzią karty, koniec 24 px pod dolną), więc płatki są na karcie przez całą sekundę na każdym targecie. Zmierzone: mac-wide karta 325 px, droga 373 px (r5: stałe 520 px — płatki opuszczały kartę po ok. 60% czasu); iphone-standard karta 324 px; płatków na karcie w 250 / 500 / 750 ms: 14 / 18 / 18 z 18 | brak |
| 9 | krok końca gry | 1500 ms | przygaszenie planszy 300 ms ease-out, komunikat wsuwa się 8 px w górę w 300 ms; po 1,5 s panel końca: 250 ms ease-out (12 px w górę, skala 0,96 → 1); stuknięcie, klik albo Esc skraca krok | ten sam czas 1,5 s; komunikat i panel tylko przezroczystość 150 ms |
| 10 | r6: awans — plakietka poziomu na wyniku (Q150, Q188). r7.3: usunięta, awans jest wpisem karty ruchu (14); zostaje wyskok etykiety poziomu (250 ms) | 1500 ms | ease-out; skala 0,7 → 1,06 (14%) → 1 (22%), postój, zanik od 85% (1275 ms); równocześnie etykieta poziomu jak 4 (250 ms) i — gdy ruch czyści 2+ linie — pochwała nad planszą | pojawienie 150 ms, widoczna, zanik 150 ms (tylko przezroczystość); etykieta: przezroczystość 150 ms |
| 11 | r6: przenikanie tła przy awansie (Q150) | 800 ms | linear; stare tło na warstwie nad nowym, przezroczystość 1 → 0 | przezroczystość 150 ms |
| 12 | r6: pusta grządka (Q189) | 1200 ms | rozkwit falą od środka planszy: płatki na polach, pierścień co 60 ms (do 4 pierścieni, start ≤ 240 ms), każdy płatek 600 ms ease-out: skala 0,2 → 1,15 (35%) → 0,9, przezroczystość 0 → 1 → 0, 6 px w górę; pochwała „Pusta grządka! +300” (Q203): skala 0,6 → 1,08 (15%) → 1 (25%), postój, zanik od 85% (1020 ms); punkty ruchu jak 5, wynik jak 6 | bez fali i skali: płatki przezroczystość 150 ms, plakietka pojawienie 150 ms, widoczna, zanik 150 ms |
| 12 (r7) | święto Pustej grządki (zastępuje opis r6 powyżej) | ok. 2500 ms | rozkwit falą od środka planszy jak w r6 (pierścień co 60 ms, każdy płatek 1200 ms: skala 0,2 → 1,15 (25%) → 1 (35%), zanik od 80%); równocześnie 28 płatków spada przez cały ekran (warstwa nad ekranem, liniowo 1600 ms, start rozłożony do 900 ms, droga = wysokość ekranu + 60 px); napis „Pusta grządka! +N” na planszy (premia sekcji „Pusta grządka”): skala 0,5 → 1,12 (8%) → 1 (14%), postój, zanik od 88%; wynik dolicza się przez 1500 ms (ease-out cubic). Klocki nowej trójki są ukryte do 1900 ms, potem wjeżdżają jak 7. Przy awansie plakietka awansu (10) i przenikanie tła (11) startują 1500 ms po ruchu | bez fali, lotu płatków i skali: płatki na planszy przezroczystość 150 ms; napis pojawia się w 150 ms, stoi i znika w 150 ms (2,5 s); wynik od razu; trójka wjeżdża po 1900 ms także przy ograniczeniu ruchu (wjazd jak 7), bo pauza święta jest regułą produktu, a nie animacją; pominięcie działa po 600 ms (Q254) |
| 13 | Podlewanie — nowy stopień kwiatka (r7.3: z początkiem kroku kropelek; więdnięcie usunięte, Q358) | 300 ms | nowy stopień: kwiatek podskakuje (ease-out; skala 0,85 → 1,15 z 6 px w górę (45%) → 1) i pigułka rozbłyska złotą poświatą (40%) | tylko przezroczystość 150 ms |
| 14 | r7.3: kolejka komunikatów — krok karty ruchu (Q356, Q360) | 2000 ms na krok | wejście 250 ms ease-out (8 px w górę, skala 0,96 → 1); pochwała w karcie wyskakuje 350 ms ease-out (skala 0,7 → 1,08 (60%) → 1); „Rajski ogród!” z rozbłyskiem 16 płatków (800 ms); postój; zanik w ostatnich 300 ms ease-in (6 px w górę); potem następny krok (punkty → kropelki albo święto 15 → rekord → poziom). Przygaszenie nad klockiem: przezroczystość 18% (przejście 120 ms). Po Pustej grządce kolejka startuje 1500 ms po ruchu | wejście i zanik tylko przezroczystością po 150 ms, ten sam czas; przygaszenie bez przejścia |
| 15 | r7.3: święto pełnego podlania (Q344, Q357; krok 2 kolejki przy 3 kropelkach) | 3000 ms | 0–300 ms: promienie i poświata wchodzą, promienie obracają się o 24° do końca; girlanda rozkwita falą od rogu planszy najbliżej pigułki (kwiatek 450 ms: skala 0 → 1,25 → 1, start do 700 ms); kwiatek wskaźnika Podlewania (poprawka r7.3, jedyny kwiatek) rośnie od dna doniczki ze skali 1 do pełnego powiększenia (0–900 ms, ease-out) i rozkwita: obraz pąk (0 ms) → kwiat (300 ms) → złoty kwiat (600 ms); 600 ms: rozbłysk 14 płatków z kwiatu; złota poświata kwiatka z dwoma pulsami (szczyty 900 i 1800 ms), pigułka świeci (szczyt 900 ms); 300–800 ms: napis wyskakuje (0,6 → 1,08 → 1); płatki w tle spadają 2,2 s (start do 1 s); 2400–3000 ms: kwiatek wraca do skali 1 i traci poświatę, potem zwykły obraz; 2500–3000 ms: warstwy gasną. Stuknięcie: warstwy gasną i kwiatek wraca do skali 1 w 150 ms | kwiatek bez wzrostu i zmiany obrazu, ze stałą złotą poświatą; girlanda, promienie i napis: pojawienie 150 ms, postój, zanik 150 ms; bez obrotu, fali i deszczu; 3000 ms |
| 12 (korekta Q366) | Pusta grządka (zastępuje 12 i 12 (r7)) | pauza Pustej grządki 1900 ms | efekt tylko w karcie 4 (kolejka od razu); na planszy zwykły rozkwit czyszczonych linii jak 2; wynik dolicza się 1500 ms (ease-out cubic); nowy klocek (r8.2: na miejscu położonego, wjazd jak 7 (r8.2)) pojawia się po 1900 ms (wjazd jak 7), wcześniej miejsca trójki puste; stuknięcie albo klik w ekran gry po 600 ms kończy pauzę (karta 4 znika, trójka od razu, następna karta) | rozkwit linii przezroczystością 150 ms, wynik od razu; trójka po 1900 ms także tu (reguła produktu, Q254); pominięcie po 600 ms |
| 14 (korekta Q366) | karta komunikatu (zastępuje 14) | max(2000, 1200 + 40 ms × znaki), karty 4, 6, 8 ≥ 3000 ms | wejście 250 ms ease-out (10 px w górę, skala 0,94 → 1), nagłówek 350 ms od 100 ms; efekt ilustracji własny dla karty (tabela w „Osiem kart”), do ok. 1,6 s; postój w klatce szczytowej; zanik 300 ms na końcu; następna karta od razu | bez wejścia i efektu ilustracji; pojawienie i zanik przezroczystością 150 ms; ten sam czas |
| 15 (korekta Q366) | rozkwit kwiatka wskaźnika przy karcie 6 (zastępuje 15) | czas karty 6 (3000 ms) | jak 15, ale bez warstw święta, napisu i pominięcia: rośnie do 30% czasu, pąk → kwiat → złoty kwiat 0 / 300 / 600 ms, dwa pulsy poświaty, wraca od 80% | bez wzrostu i zmiany obrazu, stała złota poświata |
| 16 (r8.4) | wyróżnienie przycisku Konewki (`attention`) przy braku ruchu z Konewkami | 1200 ms, w pętli, dopóki stan trwa | ease-in-out; skala 1 → 1,1 (50%) → 1; pierścień 4 → 6 px i poświata 8 → 18 px (przezroczystość 0,45 → 0,85) i z powrotem; komunikat `element.game.no-fit-cans.message` wsuwa się jak w 9 (8 px w górę, 300 ms ease-out) po animacji ruchu (150 / 450 / 600 ms); w `mode=capture` stała klatka: obwódka, pierścień 5 px i poświata 14 px | bez ruchu: stała obwódka, pierścień i poświata; komunikat tylko przezroczystość 150 ms |
| — | pochwała (Q139; r7: Q233, Q234). r7.3: zastąpiona kartą ruchu (14); opis r7 niżej | 800 ms | ease-out; skala 0,7 → 1,06 (20%) → 1 (30%), potem unosi się o 30% wysokości i gaśnie od 75%. r7: szczebel drabiny albo „Kolorowa rabata!” (sekcja „Pochwały i Podlewanie (r7)”), najwyżej jedna na ruch. Przy „Rajski ogród!” rozbłysk 16 płatków z środka pochwały (800 ms ease-out, do 120 px w bok, obrót, zanik). Przy „Kolorowa rabata!” złoty błysk linii (wiersz 3). Pochwała nie zasłania trójki | pojawienie 144 ms, widoczna, zanik 144 ms (tylko przezroczystość); bez rozbłysku i błysku |

- r6 (Q175): stany `game.line-clear`, `game.color-bonus`, `game.combo` pokazują stan po ruchu (plansza po czyszczeniu, wynik i punkty ruchu, seria); rozkwit i ramka czyszczenia są tylko w katalogu (`foundation.motion`) i na żywo.
- r7.3: kolejność po ruchu: 1–3, 6, 14 (karta ruchu) i przy awansie 11 startują razem; 15 gdy Podlewanie przechodzi z ×5 na ×6; przy Pustej grządce 12, potem 14 i 11 po 1500 ms, a 15 po 2500 ms. Zdanie niżej opisuje r7.
- Kolejność po ruchu: 1–3, 5, 6 i pochwała (albo przy awansie 10 i 11 zamiast pochwały) startują razem; 4 gdy licznik serii rośnie; 7 gdy ruch dobrał nową trójkę; krok końca (9) zaczyna się po animacji ruchu (150 / 450 / 600 ms, przy reduced-motion 150 ms).
- Katalog (`foundation.motion`, `component.game-over-panel`, `component.no-moves-step`) ma przyciski „Odtwórz” przy animacjach.
