# Changelog

## r42 „Kraina, ogród i zakątek” (2026-12-30)

- Rewizja bazowa: `r41`. Rewizja docelowa: `r42`. Wejście: Tomasz 2026-12-30 „nazwy musz isc w parze z terminem czego dotycza”, „co do liczenia poziomow to tylko na stornie glownej w buttonie podajmy nazwe”, „tak, plan ok” na listę nazw i wygląd (BLG-285; Q-U71).
- **Trzy terminy w każdej nazwie, pl i en:** 4 krainy, 16 ogrodów (mapa ze ścieżką), 80 zakątków (jedna plansza). Dotąd planszę nazywał „Ogród n”, a mapa nie miała nazwy rodzaju.
- **Ekran startowy:** „Graj · n” albo „Kontynuuj · n”, pod spodem nazwa zakątka, w razie potrzeby w dwóch wierszach. Tylko tu jest numer. „Losowy zakątek”, „Ożywione zakątki: n”.
- **Mapa:** nazwa ogrodu (najwyżej dwa wiersze, bez wielokropka), pod nią kraina zamiast „Ogrody a–b”; przycisk samo „Graj”.
- **Plansza, karta celu, okno „Zacznij od nowa”:** sama nazwa zakątka. **Karta wygranej:** „Zakątek ożywiony!”.
- **Sceny podróży:** nazwa zakątka bez „Ogród n”, na telefonie 22 px w dwóch równych wierszach; pod nią nazwa ogrodu bez „k z 5”. Dopisek „dalej brama wyjścia” zostaje.
- **Pochwała** „Rajski ogród!” → „Rajski zakątek!”; po angielsku „Clear garden!” → „Clear nook!”.
- **Karta ruchu:** na telefonie nazwa zakątka i licznik celu znikają na czas karty, bo karta zakrywała tylko ich część (Q-U72).
- **320 px (Q-U73):** tabliczka mapy stoi 4 px od górnej krawędzi, a tekst „Graj” i „Kontynuuj” jest na środku przycisku.
- Usunięte teksty, których nic nie pokazywało: `journey_garden`, `lmap_garden`, `locked`, `pin_locked_sr`, `saved_attempt_note`, `land_titles`.
- ID, stany i nazwy plików bez zmian. `level` i `garden` w ID to nazwy historyczne: `level` oznacza zakątek.

## r41 „Jedna tabliczka” (2026-12-30)

- Rewizja bazowa: `r40`. Rewizja docelowa: `r41`. Wejście: Tomasz 2026-12-30 „ja chce zeby bylo spojnie, potrzebujemy tyle roznych sposob w renderowania napisow na tle ?”, „podczas podrozy po krainie nazwa ogordu nie ma ramki a w ogordiz enazwy juz maja ramki”, „czemu ogrody w trybie debug nie maja nazw tlk numery”, „ok” na porównanie teraz i po zmianie (BLG-284).
- **Nowy `component.plaque`:** jedno kremowe tło, brązowa ramka i cień pod każdym napisem i licznikiem na tle ogrodu, mapy i podróży. Wcześniej dziewięć różnych wyglądów. Złotą tabliczkę mają tylko napisy, które świętują.
- **„Nie ma już miejsca na żadną sadzonkę”:** ciemny napis na tabliczce z medalionem zamiast jasnego na drewnianej desce.
- **„Brak miejsca — użyj Konewki”:** ta sama brązowa ramka zamiast niebieskiej; gdy komunikat stoi nad trójką, licznik sadzonek jest ukryty.
- **Podpowiedź podlewania** (`element.game.can-hint`): wspólna tabliczka zamiast białego napisu na granatowym. Szerokość do 90% ekranu, więc na telefonie dwa wiersze zamiast czterech albo pięciu; do 374 px szerokości okna napis 12 px, 4 px od dołu, żeby sadzonki zostały widoczne.
- **Karta ruchu:** brązowa ramka każdego rodzaju; blask według siły pochwały zostaje.
- **Mapa:** nazwa krainy na tabliczce zamiast białego napisu na ciemnym pasku.
- **Sceny podróży:** etykieta u góry „Ogród n: nazwa miejsca” zamiast samego numeru; stary i nowy napis przenikają się na wspólnej osi.
- **Podróż ślimakiem:** długa nazwa krainy łamie się, zamiast wchodzić pod przycisk domu (320 px).
- **Krój:** znaki „−”, „‹” i „›” także w Quicksand.
- Dodane ID: `component.plaque`. Pozostałe bez zmian.

## r40 „Quicksand” (2026-12-30)

- Rewizja bazowa: `r39`. Rewizja docelowa: `r40`. Wejście: Tomasz 2026-12-30 „font najwiekszego napisu brzydki”, „wez inne fonty jeszcze bo sa zbyt bold wszystko wygaldna na pogrubione”, wybór „Quicksand”.
- **Krój:** Quicksand (Google Fonts, licencja OFL) z `assets/fonts/`, w każdej przeglądarce ten sam. Grubości z arkusza zostają, a krój daje im lżejsze pliki: do 600 → 500, 700 → 600, 800 i 900 → 700.
- **Obwódka jasnych napisów** (zielone przyciski, „Nie ma już miejsca na żadną sadzonkę”) z cieni zamiast obrysu, który przy literach z, k i w robił ostre kolce. Grubość i kolory bez zmian.
- **Licznik sadzonek** ma stałą szerokość na cyfrę, bo w Quicksand „1” jest węższa.
- ID bez zmian.

## r39 „Czytelna karta bukietu” (2026-12-30)

- Rewizja bazowa: `r38`. Rewizja docelowa: `r39`. Wejście: Tomasz 2026-12-30 po grze („bez sensu opis, u gory widze 2 kwiaty poniezj jedne”, „po skonczeniu poziomu napis gotowe ma w sobie tylko jeden kwiat a jak juz ma cos miec to 2 kwiaty”; BLG-283).
- **Karta Ogrodu 3:** nowość „bukiet” bez obrazka, ze zdaniem „Zapełnij rząd albo kolumnę. Maki i chabry, które tam rosną, trafią do bukietu.” / „Fill a row or a column. The poppies and cornflowers growing there go into your bouquet.”.
- **Licznik „Gotowe!”** (`component.level-goal`) pokazuje ikony wszystkich celów, nie tylko pierwszego.
- ID bez zmian.

## r38 „Bukiet i pszczoła” (2026-12-30)

- Rewizja bazowa: `r37`. Rewizja docelowa: `r38`. Wejście: Tomasz 2026-12-29 i 30 („mozemy zrobic prostszy ogord gdzie trzeba zbierac kolory i jest malo ruchow”, „i sa 2 kolory do zebrania”, „dodajmy przyjazna pszczole…”, „pszczola ok ale brzecznie za glosne”, „2 brzmi ladnie”, „ok”; BLG-283).
- **Ogród 3:** cel 10 maków i 10 chabrów, 10 sadzonek, pusta plansza bez kształtu i ziemi; karta z nowością „bukiet”.
- **Ogród 4:** karta z nowością „plansza w kształcie” (dotąd w Ogrodzie 3). **Ogród 6:** karta bez nowości. Plansze i cele bez zmian.
- **Nowy `component.bee-mark`** (`element.game.bee`, `BG.beeMark`, `BG.FIGURES[3]`): pszczoła spaceruje po górnej ramie, przystaje, brzęczy po zbiciu i tańczy po wygranej. Dźwięk jest w grze, nie w prototypie.
- Nowe stany: `game.level-3-bee-buzz`, `game.level-3-bee-dance`, `game.level-3-goal-card` (ostatni także `.en`).
- Obrazy `bee-look`, `bee-walk-1`, `bee-walk-2`, `bee-buzz`, `bee-buzz-2` (skrzydła z `bee-buzz`, reszta z `bee-look`) i `bee-dance` (prompty w `assets/prompts/`). ID spoza zmiany bez zmian.

## r37 „Łatwiejszy Ogród 2” (2026-12-29)

- Rewizja bazowa: `r36`. Rewizja docelowa: `r37`. Wejście: Tomasz 2026-12-29 po grze („jest ok”, „jest trudny poziom, za trudny chyba”, „ok” na 36; BLG-282).
- **Ogród 2:** 36 sadzonek zamiast 30.
- Reszta bez zmian, ID bez zmian.

## r36 „Psocący kot” (2026-12-29)

- Rewizja bazowa: `r35`. Rewizja docelowa: `r36`. Wejście: Tomasz 2026-12-29 („kot ma zawsze psocic na tym polega poziom”, „Po następnej linii kot idzie przez najpełniejszy rząd…”, „powinien byc wiekszy i moze byc przesuniety lekk poza plansze”, „obrazki kota ok”; BLG-282).
- **Ogród 2:** cel 48 pól ziemi w rzędach 3–8, 30 sadzonek, osiem kwiatów na starcie, nowa zasada `cat`.
- **Zasada `cat`:** zbicie budzi kota i siada on obok planszy przy najpełniejszym rzędzie (remis: wyższy); gdy inny rząd jest pełniejszy, przesiada się. Następne zbicie to psota: kot przechodzi przez rząd od prawej do lewej, każdy kwiat spada na najbliższe wolne pole swojej kolumny (remis: pod rzędem), a ożywione pola rzędu znów wysychają i licznik celu rośnie. Potem kot wraca na ramę i zasypia. Ożywienie ostatniej ziemi wygrywa bez psoty.
- **`component.cat-mark`:** drugi tryb, psocący (`BG.catRule`, `BG.FIGURES[2]`), z pozami `watch`, `walk`, `swat` i napisem „z z Z” w czasie snu. Nowy `element.game.cat-row`: obwódka rzędu, przy którym kot czuwa. Kot jest częścią zasady, więc planszę opisuje też słowami („Kot śpi na ramie”, „Kot czuwa przy rzędzie 6”).
- Karta „Nowość: Psocący kot”, znak zasady „Uwaga, kot psoci!”, pokaz zasady z trzema zdaniami i stałe klatki „Przed” i „Po”.
- Na niskim oknie Maca ozdoba na ramie (kot, Śnieżna kula) nie zasłania nazwy ogrodu: przesuwa się w lewo, 8 px przed nią.
- Nowe stany: `game.level-2-cat-awake`, `game.level-2-cat-prank`, `game.level-2-goal-card`, `game.rule-demo-cat`, `game.rule-demo-cat-start` (trzy ostatnie także `.en`).
- Stany ogólne z dawnej planszy Ogrodu 2 (`game.level-progress`, `-greened`, `-goal-done`, `-seed-bloom`, `-seed-bloom-end`, `-win`, `-bag-tick`, `-grass-b`, `-grass-c`, `-green-replay`, `-praise`) pokazują teraz Ogród 5, bez zasady. ID bez zmian.
- Obrazy `cat-watch`, `cat-walk-1`, `cat-walk-2` i `cat-swat` (prompty w `assets/prompts/`).

## r35 „Otwarte oczy w tańcu” (2026-12-29)

- Rewizja bazowa: `r34`. Rewizja docelowa: `r35`. Wejście: Tomasz 2026-12-29 „kot ma zawsze zmkniete oczy”.
- `cat-dance.webp`: ta sama poza z szeroko otwartymi oczami; w podskoku (`cat-cheer`) oczy zostają zmrużone ze śmiechu. ID i ruch bez zmian.
- W tańcu kot miauczy przy każdym podskoku (1,8 s po początku i co 2,4 s) zamiast mruczeć (Tomasz: „mruczenie nie pasuje do tanca, lepsze chyba miauczenie co podskok”).

## r34 „Ten sam kot w podskoku” (2026-12-29)

- Rewizja bazowa: `r33`. Rewizja docelowa: `r34`. Wejście: Tomasz 2026-12-29 „jak kot skacze w gore to jest chudszy, ten jedne obrazek trzeba poprawic”, „i jak sie cieszy to tez powinien mruczesc”.
- `cat-cheer.webp` narysowany od nowa na wzór `cat-dance`: ta sama głowa, brzuch i skala; obie pozy mają w `bg-cat-dance` i `bg-cat-cheer` ten sam mnożnik 1,12.
- W stanie `dance` kot mruczy: z początkiem tańca i z każdą pętlą co 4,8 s (dźwięk jest w grze, nie w prototypie). ID bez zmian.

## r33 „Taniec kota” (2026-12-29)

- Rewizja bazowa: `r32`. Rewizja docelowa: `r33`. Wejście: Tomasz 2026-12-29 „supr ale fajnie gdyby kt tanczyl na koncu jak user przejdzie gre i cie cieczysl”.
- **`component.cat-mark`:** stan `sit` zastępuje `dance`: od Rozkwitu do końca karty wygranej kot tańczy. Osiem kroków po 0,6 s w pętli: trzy wymachy na zmianę w obie strony i podskok, potem to samo w lustrze. Przy ograniczeniu ruchu stoi z uniesioną łapą.
- Nowe obrazy `cat-dance.webp` i `cat-cheer.webp`; `cat-sit.webp` usunięty (oryginał zostaje, bo jest wzorem dla nowych).
- Stan `game.level-1-cat-sit` nazywa się teraz `game.level-1-cat-dance`. Pozostałe ID bez zmian.

## r32 „Kot miauczy przy sadzeniu” (2026-12-29)

- Rewizja bazowa: `r31`. Rewizja docelowa: `r32`. Wejście: Tomasz 2026-12-29 po zagraniu w Ogród 1 („etpa jest prosty i chyba nie ma potrzeby konewka atakowac”, „kot mruczy ale nie miauczy, moze powinien jak sie kladzie klocek ?”).
- **Ogród 1:** na starcie dochodzą dwa chabry w rzędzie 6, kolumny 1–2. Pierwsza linia nie opróżnia już planszy, więc nie daje Pustej grządki ani Konewki (50 prób komputerowego gracza: ani jednej Konewki, zwykle 11 ruchów jak dotąd).
- **`component.cat-mark`:** zbita linia daje zawsze `stretch` (mruczenie), a położenie bez linii `peek` (miauknięcie), co drugie: 1., 3., 5. Położenie w trakcie reakcji nic nie zmienia i się nie liczy. Pozy, czasy, miejsce i ID bez zmian.

## r31 „Kot w pierwszym ogrodzie” (2026-12-29)

- Rewizja bazowa: `r30`. Rewizja docelowa: `r31`. Wejście: Tomasz 2026-12-29 („moze wiersze i kolumny razem ?”, „niech kot miauczy jak zbijesz linie, lub jakos reaguje”, „kot ok”, „specyfikacj aok”; uwagi U-1…U-5 do BLG-281).
- **Ogród 1:** cel 28 pól ziemi w rzędach 3 i 6 oraz kolumnach 3 i 6 (było 16 w rzędach 6–7), pięć kwiatów w rzędzie 3 na starcie, pierwsza trójka 1×3 mak, 1×3 słonecznik i pionowa 1×4 koniczyna, nowy drugi wiersz karty celu.
- **Nowy `component.cat-mark`** (`element.game.cat`, `data-state`): śpi (`sleep`), po 10 s bez ruchu macha ogonem (`idle`), przy 1., 3., 5. zbiciu otwiera oko (`peek`), przy 2., 4., 6. przeciąga się (`stretch`), po wygranej siada (`sit`). Reakcja trwa 2 s i niczego nie wstrzymuje. Stoi w miejscu ozdoby na ramie, liczonym tak jak miejsce Śnieżnej kuli; kula bez zmian.
- Postać i jej miejsce wybiera się dla każdego ogrodu osobno (`BG.FIGURES`); teraz jest tylko kot w Ogrodzie 1.
- Obrazy: `assets/img/cat-*.webp` z oryginałów `assets/generated/cat-*.png` (prompty w `assets/prompts/`); tło wycięte, w `cat-stretch` usunięta kreska pod łapami.
- Nowe stany: `game.level-1-cat-peek`, `game.level-1-cat-stretch`, `game.level-1-cat-sit`. Dotychczasowe ID bez zmian.

## r30 „Listek” (2026-12-29)

- Rewizja bazowa: `r29`. Rewizja docelowa: `r30`. Wejście: Tomasz 2026-12-28 („Czy dodać w grze wyłącznik ruchu tła? … - ok”), decyzja Reprezentanta Q-U40.
- **Nowy `component.motion-toggle`**: listek „Ruch tła” (`element.game.background-motion`) w nagłówku gry, na lewo od pary dźwięku. Wyłączony jest przekreślony, a tło stoi. Ukryty, gdy system ogranicza ruch.
- Nowe stany: `game.level-3-motion-off` (także `.en`) i `game.level-3-motion-hidden`. Dotychczasowe ID i miejsca pozostałych elementów bez zmian.

## r29 „Głośność pod przyciskiem” (2026-12-29)

- Rewizja bazowa: `r28`. Rewizja docelowa: `r29`. Wejście: Tomasz 2026-12-29 („button muzyki i dzwieku poinine umozliwaic wybro poziomu dziwku i muzyki lacznie z wylczeniem ich”), decyzje Reprezentanta z tego samego dnia (Q-U28…Q-U31, Q-U35).
- **Nowy `component.sound-level`**: przyciski „Muzyka” i „Efekty” otwierają pod sobą okienko z czterema poziomami: Wyłączona / Wyłączone, Cicho, Średnio, Głośno. Wybór działa od razu, a okienko zostaje otwarte. Zamyka je stuknięcie poza, ten sam przycisk albo Escape.
- **`component.sound-toggle`** nie jest już przełącznikiem: pokazuje poziom trzema kreskami, a wyłączenie przekreśloną ikoną. Zamiast `aria-pressed` ma `aria-expanded` i nazwę z poziomem.
- Nowe stany: `home.music-level`, `home.sound-level` (także `.en`), `game.level-3-music-level`, `game.level-3-sound-level`, `journey.level-map-music-level`. Dotychczasowe ID i stany bez zmian.

## r28 „Środkiem ścieżki, mocniej w wietrze” (2026-12-28)

- Rewizja bazowa: `r27`. Rewizja docelowa: `r28`. Wejście: Tomasz 2026-12-28 („dojscie do ogrod 10 nadal scina droge w przegladarce”, „scina droge po przejsci schodow”, „ten normalny ma byc troche mocniejszy ale czasem ma byc podmuch zancznie mozcniejszy”), decyzje Reprezentanta z tego samego dnia.
- **Trasy** (`walk`, `exitWalk` w `assets/lands/garden-*.json`): 33 z 96 tras odsunięte od brzegu drogi, bo maska liczy kamienie obrzeża jako drogę. W pięciu dojściach (Kwietna ściana 5, Jabłoniowy sad 1, Szklarnia o zmroku 2, Dyniowe pole 4, Różana brama 1) znika zbędny zwrot, więc marsz trwa 3,0 s zamiast 3,64 s.
- **Dwa postoje** z kamieni na drogę: Kwietna ściana 5 [418, 268], Zorzowy ogród 3 [430, 250]. Mapy i maski bez zmian.
- **Wiatr** (`component.garden-wind`, `assets/bloomgrid-wind.js`): kołysanie 1,25 px mapy (było 0,95), zwykły podmuch 3,6 px (było 2,7), a co drugi albo trzeci mocny: 6,2 px i o 1,2 s dłuższy szczyt. Pierwszy podmuch po 5 s i odstęp 12–18 s bez zmian. Tulipany w donicach Kwietnej ściany ruszają się słabiej, żeby zachowały kształt.
- ID i stany bez zmian.

## r27 „Lekki wiatr” (2026-12-28)

- Rewizja bazowa: `r26`. Rewizja docelowa: `r27`. Wejście: Tomasz 2026-12-28 („tlo podczas grania ma elmenty dynamiczne, jakies minimalne dajace warzenie ze tlo nie jest calkiem statyczne, nektore rosliny poruszaja sie na wietrze”), decyzje Reprezentanta z tego samego dnia.
- **Ruch w tle próby** (nowy `component.garden-wind`, `assets/bloomgrid-wind.js`): kępy, korony drzew i trawa mapy ogrodu ledwo się kołyszą, co kilkanaście sekund z lewej idzie podmuch. Drogi, mury, woda, ule, latarnie i namalowane owady stoją.
- **Drobiazgi:** co 22–34 s przelatuje motyl (nowy `assets/img/butterfly.webp`, wycięty z mapy Fontanny hortensji), przy podmuchu lecą 3–5 płatków (jesienią złote liście); zimą zamiast nich pada śnieg, w Szklarni o zmroku krążą trzy świetliki. Lecą za planszą i licznikami.
- **Kiedy stoi:** przeciąganie, Rozkwit i inne animacje planszy, karty, pokazy; gaśnie w 0,3 s i wraca w 0,9 s. Ograniczenie ruchu w systemie wyłącza go całkiem, także w trakcie próby. Gdy urządzenie nie nadąża (dwa razy z rzędu średnio poniżej 40 klatek na sekundę przez 2 s) albo WebGL przestaje działać, tło stoi do końca próby.
- **Etykieta sceny** gaśnie, zanim ogrodnik pod nią wejdzie (wyjścia bramą, Staw z liliami 5, Lodowy staw 5). **Nazwa krainy** na mapie w wąskim telefonie jest mniejsza zamiast uciętej. Zgoda Reprezentanta 2026-12-28.
- Teksty zgodne z wymaganiami: angielska nowość dwóch celów (R-9.37), karta wygranej Losowego ogrodu z dwoma celami „Ogród ożywiony!” (R-9.60).
- ID i stany bez zmian; zrzuty stanów bez ruchu są takie jak w r26 poza tymi miejscami.

## r26 „Ogród z nazwą” (2026-12-28)

- Rewizja bazowa: `r25`. Rewizja docelowa: `r26`. Wejście: Tomasz 2026-12-28 („czy slowo poziom powinno byc uzywane skoro chodzimy po ogrodach ?”, „a czemu nie Ogrod 3: nazwa i ogrod numerujemy od 1 do pelnej ilosci po krinach”, „w przegladarce kwiat z konewki nie musi nachodzic na wynik”), decyzje Reprezentanta z tego samego dnia.
- **Zamiast „Poziom n”** wszędzie „Ogród n” („Garden n”), n od 1 do 80 przez wszystkie krainy. Nad planszą i na karcie celu „Ogród n: nazwa miejsca”; na „Graj”, mapie i „Zacznij od nowa” samo „Ogród n”. Mapa: „Ogrody a–b”. Wygrana: „Ogród n ożywiony!”.
- **Nazwy 80 miejsc**: skrócone tak, żeby „Ogród n: nazwa” mieściło się w jednym wierszu telefonu 393 px. Ta sama nazwa w scenie, nad planszą i dla czytnika.
- **Sceny** (`ogrod.html`): napis „Ogród n” / nazwa / „ogród mapy · k z 5”; etykieta „Ogród n” → „Ogród n + 1”; koniec „Łąka o świcie znów żyje!”. Mały napis „Ogród n” na telefonie co najmniej 12 px.
- **Mac: kwiat Konewki** nie nachodzi na licznik celu: pas nad planszą ma 112 px (było 76), pigułka i licznik bez zmiany rozmiaru.
- **Kamera w pionie**: dojazd do kadru gry rozpędza się i hamuje po 20% czasu, a w środku jedzie równo (R-8.6-j).
- **Mapa poziomów**: gdy głowa ogrodnika wystawałaby ponad widok, mapa schodzi albo rośnie, aż się zmieści (R-9.16; na telefonie Ogród 15). Kadr obejmuje punkt postoju ogrodnika także wtedy, gdy miejsce nie ma osobnego `stand` (od r25 był pomijany).
- ID, stany i pozostałe czasy bez zmian.

## r25 „Zawsze ścieżką” (2026-12-28)

- Rewizja bazowa: `r24`. Rewizja docelowa: `r25`. Wejście: Tomasz 2026-12-28 („ogrodik nie chodzi poprawnie po sciezkach w ogrodzie w przegladarce , scina je”), decyzje Reprezentanta z tego samego dnia.
- **Ogrodnik idzie i staje tylko na ścieżce** w każdym z 16 ogrodów, od bramy do bramy. Trasy (`walk`, `exitWalk`), zejścia i postoje w `assets/lands/garden-*.json` są nowe, odsunięte od brzegów drogi.
- **Boczne ścieżki** do miejsc oddalonych od drogi domalowane na 13 mapach (`garden-*.webp`) piaskiem z dróg gry. Bez zmian obrazu: Dyniowe pole, Szklarnia o zmroku, Zorzowy ogród.
- **Kadr telefonu na postoju** w pięciu miejscach jest szerszy i przesunięty ku miejscu (`phoneWide`): Rumiankowe wzgórze 1, Klonowy zagajnik 5, Polana przebiśniegów 2, Lodowy staw 4, Lawendowe pole 5.
- **Mapa poziomów:** ogrodnik stoi w postoju `stop` ze scen. Wyjątkiem (`stand`, też na ścieżce) są miejsca, które by zasłaniał: Szklarnia o zmroku 5, Dyniowe pole 5 i Zorzowy ogród 4.
- **Zasłony** (`occluders`): w Kwietnej ścianie obszar róż przycięty, żeby nie zasłaniał nowej ścieżki.
- Limit marszu 3000 ms, ID, stany i teksty bez zmian. Czasy scen zależą od długości tras, więc są inne.

## r24 „Ślimak w drodze” (2026-12-27)

- Rewizja bazowa: `r23`. Rewizja docelowa: `r24`. Wejście: Tomasz 2026-12-27 („slimak musi miec wiecej ujec, takze podczas jazdy na wprost do gory zeby podczas skretow lepiej go wygladalo”; po obejrzeniu „tak, slimak ok”), decyzje Reprezentanta z tego samego dnia.
- **Ślimak w podróży** (`component.snail-cart`): trzy ujęcia zamiast jednego — z tyłu, ze skosu i z boku, w lewo odbite. Zmiana zawsze o jedno ujęcie; postój, wsiadanie i zsiadanie tylko z boku. Nowe obrazy `journey/snail-back.webp`, `journey/snail-back-turn.webp`.
- **„Nie zapisano” w telefonie w pionie** (`component.alert`, `is-short`): przycisk po lewej, krótki tekst obok, nic nie zachodzi na plakietkę sadzonek; okno węższe niż 384 px ma pas.
- **Pas w telefonie poziomo:** 30 px, 4 px wyżej, a licznik celu na czas pasa 6 px niżej.
- ID, stany, trasy i czasy bez zmian.

## r23 „Jeden powód, cały ogród” (2026-12-27)

- Rewizja bazowa: `r22`. Rewizja docelowa: `r23`. Wejście: Tomasz 2026-12-27 („widze 2 napisy nie ma juz miejsca, jeden po drugim, po co ?”, „a pierwszy bardzo krotko”, „czemu ekran ogrodu jak ogrodnik idzie od miejsca do miejsca jest przyciety na bokach i rozmywty”), decyzje Reprezentanta z tego samego dnia.
- **Karta porażki:** przyczynę mówi raz szyld nad trójką. Tytuł karty „Prawie!” albo „Nie tym razem” („Not this time”, nowy tekst `fail_title`), pod nim to, czego zabrakło. Usunięte: `element.game.level-fail.reason`, teksty `fail_bag`, `fail_space`, `fail_reason_bag`, `fail_reason_space`.
- **Krok końca:** szyld stoi 3 s (dotąd 1,5 s); przez pierwsze 1,5 s stuknięcie i Escape nic nie robią.
- **Sceny ogrodu** (`ogrod.html`): na całe okno, bez pasów; kamera zaczyna i kończy w ujęciu tła gry. Czasy i trasy bez zmian.
- Pozostałe ID, stany i obrazy bez zmian.

## r22 „Złote przyciski” (2026-12-27)

- Rewizja bazowa: `r21`. Rewizja docelowa: `r22`. Wejście: Tomasz 2026-12-27 (napis, przyciski, objaśnienie na starcie, zbędna pauza; wybór przycisków „B (złota z kwiatami)” i zgoda na szyld), decyzje Reprezentanta D-1…D-5.
- **Przyciski z napisami** (`component.button`, `component.menu-button`): złota oprawa, kremowy napis z obrysem jak nazwa gry, słonecznik i mak przy głównym przycisku menu. Rysowane w CSS, bez rozciąganych obrazów. „Graj” i „Losowy ogród” zawsze z ikoną ▶.
- **„Skończyły się sadzonki” i „Brak miejsca”:** drewniany szyld zamiast zwykłego napisu.
- **Objaśnienie gry** (`component.game-explanation`): pokaz leci raz i zostaje na ożywionej grządce, potem „Pokaż jeszcze raz” (`element.home.explanation.replay`). Druga strona „Po drodze spotkasz”: sucha ziemia, cegła, kamień, znak zasady (`element.home.explanation.obstacles`, `.obstacle-*`). Nowy stan `home.explanation-objects`.
- **Pauza usunięta:** `element.game.pause`, `element.game.pause-panel` z zawartością, wariant `pause` komponentu `component.icon-button`, stany `game.pause`, `game.pause-disabled`, `game.level-pause`, `game.level-36-pause`, `game.random-pause` i teksty `pause_*`. Karty poziomu i Losowego ogrodu mówią tak samo „Ekran startowy” / „Home” (`to_home`). Wyjście domem zapisuje próbę, a powrót prowadzi wprost do niej.
- **„Od nowa” na ekranie startowym:** okrągły przycisk przy przycisku z „Kontynuuj” (`element.home.play-restart`, `element.home.random-garden-restart`) i okno `element.home.restart-panel` (`.restart`, `.other-garden`, `.back`). Nowe stany `home.restart-level`, `home.restart-random`.
- **Karta końca podróży:** przyciski działają od 1100 ms, gdy karta jest już widoczna (jak w grze).
- **Karty:** pod ramą z obrazu jest tło w jej kolorach, więc przy ułamkowej gęstości ekranu nie widać cienkich linii.
- **Poprawki po pomiarze (2026-12-27):** napis przycisków menu dokładnie na środku, „Random garden” w jednej linii na 360 px, szyld na niskim telefonie w dwóch liniach, a w telefonie poziomo niższy, żeby nie zasłaniał licznika celu. Karta końca z dwoma przyciskami w telefonie poziomo ma 460 px (było 420), bo przyciski z oprawą wychodziły na ramę; odstęp przycisków ekranu startowego w niskim oknie z komunikatem 4 px, żeby nie zasłaniały ślimaka. Karta celu, samouczek Konewki i pokaz zasady mają na telefonie z oknem do 700 px wysokości przyciski 46 px (karta celu w oknie do 352 px: 44 px i mniejsze odstępy), a w oknie węższym niż 400 px ciaśniejszy rząd dwóch przycisków samouczka, żeby karta mieściła się w oknie. Przycisk w komunikacie o błędzie poza pasem ma 44 px i 16 px czcionki, żeby komunikat nie spychał trójki w dolny margines. Na wąskim, wysokim telefonie (do 374 px, od 640 px) komunikat na ekranie startowym jest o 8 px niższy, a odstęp przycisków ma 6 px, żeby ślimak nie był przycięty po bokach. W wąskiej kolumnie przycisków (do 340 px, np. okno 1024×768) napisy mają 22 px, a obok okrągłego przycisku 20 px, żeby „Random garden” został w jednym wierszu. Po obejrzeniu gry (BLG-262): nazwa obok okrągłego przycisku ma w dużym oknie 25 px, słonecznik na wąskim telefonie stoi dalej w prawo, a trzy przyciski okna „od nowa” na telefonie w poziomie stoją obok siebie (karta 560 px).
- Obrazy bez zmian. Migracje stanów w manifeście.

## r21 „Otwarta droga” (2026-12-26)

- Rewizja bazowa: `r20`. Rewizja docelowa: `r21`. Wejście: decyzja Reprezentanta z 2026-12-26 (koniec obecnych krain nie zamyka podróży).
- **Koniec podróży** (`journey.end`, `journey.end.en`): `end_title` „Odwiedzone ogrody znów kwitną!” / „The gardens you visited are in bloom again!”; `end_text` „Dziękujemy, ogrodniku. Dalsza droga wkrótce się otworzy, a losowy ogród zawsze czeka na ożywienie.” / „Thank you, gardener. The road ahead will open soon, and there is always a random garden to revive.”
- **Karta celu poziomu 80:** `card_story_80` „Zima w pełnym rozkwicie.” / „Winter in full bloom.” (dotąd „Ostatni ogród. Obudź go.”). Poziom ma 23 sadzonki, jak w danych gry (dotąd 24).
- **Okna węższe niż 360 px:** koła krain na końcu podróży mają 48 px (dotąd 64 px wychodziły poza kartę), a tytuł 21 px, żeby po angielsku miał dwa wiersze i nie wypychał ogrodnika poza ekran.
- ID, stany i obrazy bez zmian.

## r20 „Jedna droga” (2026-12-26)

- Rewizja bazowa: `r19`. Rewizja docelowa: `r20`. Wejście: Tomasz 2026-12-26 (po wyjściu z ogrodu widać starą mapę krainy), decyzja Reprezentanta z 2026-12-26 o nawigacji.
- **Zasada:** są trzy miejsca: dom, mapa krain (tylko ślimak) i ogród (pieszo). Dawnej mapy krainy nie widać nigdzie.
- **Wyjście z ogrodu** (krok 6 `ogrod.html`, `game.garden-end`, `game.land-change`): ogrodnik idzie do bramy wyjścia najwyżej 3 s i w niej znika, wtedy pojawia się jedna tabliczka: „Ogród ukończony” z nazwą ogrodu albo „Kraina ukończona” z nazwą krainy i podpisem „Wszystkie ogrody tej krainy rozkwitły”. Tabliczka jest w pełni widoczna 2 s.
- **Wejście do ogrodu** (krok 1): w każdym z 16 ogrodów bramą na dole mapy, jak dotąd w pierwszym. Scena nie zaczyna się od planszy, więc nie ma w niej odpływu planszy i konfetti.
- **Usunięte:** wzlot nad mapę krainy, droga i drzwi na mapie krainy, dawne przejście kamery między krainami, scena 80 → 81, napisy „Nowy ogród”, „drugi ogród krainy”, „dalej: …”, „Podróż ukończona”.
- **„Graj” przed wejściem do nowego ogrodu** (pierwszy poziom ogrodu, bez próby i bez porażek) gra to samo co „Dalej”. Po porażce i przy zapisanej próbie zostaje krótkie ujęcie przy miejscu, także na poziomie 1. „Graj” na mapie ogrodów działa tak samo jak na ekranie startowym.
- **Mapa ogrodów:** przed wejściem do nowego ogrodu pokazuje ukończony ogród z ogrodnikiem przy miejscu 5 (`journey.level-map-garden-done`), a przed pierwszą podróżą pierwszy ogród bez ogrodnika (`journey.level-map-start`). Stany `journey.level-map-garden-3` i `-4` mają poziomy 12 i 17 (dotąd 11 i 16), żeby dalej pokazywały ogrody 3 i 4.
- **`journey.end`:** koła krain to wycinki map podróży ślimakiem (`assets/journey/map-<kraina>-phone.webp`).
- **Po scenie** od razu widać planszę i kartę celu poziomu L: następny stan wczytuje się pod ostatnią klatką sceny i wchodzi na nią w 500 ms. Dotąd widać było przez chwilę planszę poprzedniego stanu i pustą stronę.
- **Dom w czasie podróży** pokazuje ekran startowy z „Graj · Poziom L” bez „Kontynuuj”; następne „Graj” gra scenę od początku, także na poziomie 1.
- Obrazy bez zmian. `assets/lands/map-*` używa już tylko katalog.

## r19 „Znak Śnieżnej kuli” (2026-12-26)

- Rewizja bazowa: `r18`. Rewizja docelowa: `r19`. Wejście: decyzja Reprezentanta z 2026-12-26 (kula na prawym rogu ramy, znak zasady na telefonie w pionie samym obrazkiem 44 px, odstępy co najmniej 8 px).
- **Telefon w pionie:** `component.rule-sign` Śnieżnej kuli to sam obrazek 44 px na lewo od `component.globe-mark`. Gdy brakuje szerokości, maleje kula (63 px przy 344 i 360 px), najniżej do 1,3 pola. Tablet: znak z napisem na lewo od kuli.
- **phone-merged:** kula w środku wolnego miejsca między doniczką a licznikiem celu (dotąd na środku ramy nachodziła na Konewkę przy 320 px).
- **Telefon w poziomie:** kula 50 px na górnym pasku, między Pauzą a przełącznikami dźwięku (dotąd przy lewym dolnym rogu ramy; w węższych oknach wychodziła poza ekran).
- **Słońce** (warunek Reprezentanta): z promieniami ok. całego pola także na wąskim telefonie, tarcza 0,8–0,9 pola (dotąd ok. 0,6–0,7). Ten sam rysunek ma większą tarczę i krótsze promienie (przekształcenie `assets/generated/idea-sun-tarcza.py`, bez nowego generowania). Kwiat i podgląd sadzonki z pierwszego pola oświetlonego rzędu rysują się nad słońcem.
- **Obrazy:** Gil, Gil w locie i słońce 200 px, kula 240 px; piórko i ikony Gila i Promienia zapisane oszczędniej. Pozostałe rysunki bez zmian, pliki źródłowe w `assets/generated/`.
- ID, stany i teksty bez zmian.

## r18 „Podróż ślimakiem” (2026-12-26)

- Rewizja bazowa: `r17`. Rewizja docelowa: `r18`. Wejście: Tomasz 2026-12-25 (podróż ogrodnika między krainami, próbka 5), decyzje Reprezentanta P1–P12 z 2026-12-26.
- **Nowe:** `component.lands-map`, `component.snail-cart`, `component.gardener-wave`, `component.land-gate`; scena `element.game.journey-ride` (`assets/bloomgrid-journey.js`, obrazy `assets/journey/`).
- **Nowe stany:** `journey.ride-start`, `journey.ride-road`, `journey.ride-gate-spring`, `-summer` (także `.en`), `-autumn`, `-winter`.
- **Zmienione:** pierwsze „Graj” na poziomie 1 i `game.land-change`: po napisie „Kraina ukończona” podróż zamiast przesunięcia kamery w bok; potem dotychczasowe wejście do ogrodu.
- `game.land-change` (stała klatka): napis „Kraina ukończona” na mapie krainy zamiast dawnego napisu „Nowa kraina”. Dawne przejście kamery w bok widać już tylko w podglądzie scen `podroz.html`.
- **Szerokie okno:** widoczny ślimak ma 19% szerokości okna (wcześniej 19% miał obraz z przezroczystymi brzegami, a sam ślimak 15,7%).
- **Telefon w pionie:** mniejsze mapy `map-<kraina>-phone.webp` (razem 436 kB zamiast 1377 kB).
- **Przycisk domu i Escape:** dom kończy scenę i wraca na ekran startowy, Escape i stuknięcie przyspieszają ×3.
- **Dźwięki (P11):** `journeyRide().cues` podaje chwile i nazwy istniejących efektów (wiatr na starcie jazdy i przeglądu krain, krok przy zeskoku, akord tabliczki), a `music` chwilę zmiany muzyki. Prototyp ich nie odtwarza.
- **Strona główna, dwa błędy r17 poprawione w grze (BLG-257):** w szerokim oknie wyższym niż szerokie (1024 × 1366) przyciski stoją przy dolnym marginesie, a długi podpis („Kontynuuj · Ożywione ogrody: 123”) na telefonie do 375 px nie wchodzi na ikonę.
- **Płynność:** `warm()` rysuje obrazy przed pokazaniem sceny; bez tego pierwsze klatki trwały do 300 ms.

## r17 „Strona główna i objaśnienie gry” (2026-12-26)

- Poprawka 2026-12-26 (BLG-257, obejrzenie gry): na szerokim i niezbyt wysokim oknie (1024 × 720, iPad 1180 × 820) przyciski mają szerokość kolumny, więc nie zasłaniają ślimaka, a przy kolumnie do 460 px długi podpis ma 13 px.
- Rewizja bazowa: `r16` z objaśnieniem gry z r16.1. Rewizja docelowa: `r17`. Wejście: Tomasz 2026-12-25 („strona glowna na komorce jest ladna, nie wiem po co nazwy krain”, „przy pierwszym uruchomieniau trzeba tez pokazac wyjasnienie gry”, „wybieram Gardener of Faraway Lands”), decyzje G1–G10.
- **Ekran startowy od nowa** (G1, G5, G8, G9): malowany obraz na całe okno (`component.home-picture`, `element.home.picture`), nazwa jako napis na niebie (`component.wordmark` bez tabliczki, znaku i hasła), „Graj · Poziom n” i „Losowy ogród”.
- **Okrągłe przyciski** (G2): `element.home.map` „Mapa ogrodów” (malowana złożona mapa) i `element.home.help` „Jak grać” — warianty `map` i `help` komponentu `component.icon-button`.
- **Objaśnienie gry** (G3): `component.game-explanation` (`element.home.explanation`, `.text`, `.board`, `.step-1`…`.step-3`, `.close`) — raz po pierwszym „Graj” albo „Losowy ogród”, potem z „?”. Pokaz na silniku `component.rule-demo`: rząd, potem kolumna.
- **Nazwa** (G6): „Ogrodnik Dalekich Krain” / „Gardener of Faraway Lands” na ekranie i w tytułach stron. Nazwy plików i kluczy bez zmian.
- **Teksty** (G7): `end_text` bez liczby krain; usunięte `tagline`, `journey_head`, `journey_sr`.
- **Usunięte:** `component.journey-map`, `element.home.journey-map` (i `.head`, `.land`), `interaction.home.journey-map`, stany `home.journey-level-7`, `-21`, `-68`, tło `blossom-wall` ekranu startowego z obrazami i pochodzeniem.
- **Nowe stany:** `home.explanation`, `home.explanation-help` (oba także `.en`).
- Tablet i komputer (okno od 700 × 700 px): przyciski menu i objaśnienie są większe niż na telefonie; kolumna przycisków w układzie szerokim do 500 px.
- Podpis „Kontynuuj · Ożywione ogrody: N” jest w jednym wierszu na każdym oknie; komunikat nieudanego wczytania gry ma dwa wiersze także w poziomie.

## r16.1 „Objaśnienie gry” (2026-12-26)

- Rewizja bazowa: `r16`. Rewizja docelowa: `r16.1`. Wejście: Tomasz 2026-12-25 („przy pierwszym uruchomieniau trzeba tez pokazac wyjasnienie gry”), Reprezentant 2026-12-26 (G3, G4, G7 i podział zadań).
- **component.game-explanation** (`element.home.explanation`, przycisk `element.home.explanation.close`): okno nad dzisiejszym ekranem startowym po pierwszym „Graj” albo „Losowy ogród”; tekst, grządka 5×5 z pokazem rzędu i kolumny (`BG.GAME_DEMO`) i trzy kroki, z których bieżący jest podświetlony.
- Nowe stany: `home.explanation`, `home.explanation.en`. Usunięte: brak. Ekran startowy bez zmian.
- Znacznik wersji plików `?v=r16` → `?v=r16.1`.

## r16 „Losowy ogród” (2026-12-26)

- Rewizja bazowa: `r15.1`. Rewizja docelowa: `r16`. Wejście: Tomasz 2026-12-25 („wyzwania dnia nie bedzie … lista np 1000 ogrodow”, „nie ma tez wolnej grzadki”), decyzje Reprezentanta L1–L12 z 2026-12-25.
- **Tryb `random`** (L4, L6, L7, L11): próba z celem jak na poziomie, na tych samych komponentach — karta celu, licznik celu, worek, znak zasady, pokaz, przeszkody, obiekty. Nagłówek i karta celu mówią samo „Losowy ogród”. Bez scen podróży, bez Konewki i licznika za porażki.
- **Usunięte tryby `classic` i `daily`** (L9): przyciski, teksty, „Zakwitło kwiatów”, rekord, „Nowy rekord dnia!”, karta „Nowy poziom”, wstęga, złota listwa i słońca ramy, panel końca gry (`component.game-over-panel`), `component.score-display`, `component.mode-label`, tła „Ogród o zmroku” i „Żywopłot” (L8) z obrazami i pochodzeniem.
- **Ekran startowy** (L5, L6, L10): `element.home.random-garden` pod „Graj · Poziom n”; podpis „Za każdym razem inny”, potem „Ożywione ogrody: N”, w toku „Kontynuuj · Ożywione ogrody: N”. Po ukończeniu podróży główny przycisk; w `journey.end` i na karcie „Kolejne ogrody wkrótce” zastępuje Wolną grządkę.
- **Karta wygranej:** `element.game.win.revived`, „Następny ogród” (`element.game.level-win.next`), „Ekran główny” (`element.game.level-win.home`). **Porażka:** „Jeszcze raz”, `element.game.fail.other-garden` „Inny ogród”, „Ekran główny”. **Pauza:** także `element.game.pause.other-garden`.
- Stany ogólne (przeciąganie, karty ruchu, Konewka, pauza, błędy, `game.journey-level-*`) mają te same ID; stoją na `random` z pełną planszą i celem zebrania maków. Jedna zwykła linia nie ma karty. `game.level-entry`, `game.level-transition`, `game.garden-end` i `game.land-change` stoją na poziomach podróży.
- Nowe stany: `game.random-rule`, `game.random-win`, `game.random-fail`, `game.random-pause` (win, fail i pause także `.en`), `home.random-progress`.
- Zmienione ID: `game.classic-start` → `game.random-start` (`.en`), `game.classic-resumed` → `game.random-resumed`, `game.no-moves-classic` → `game.random-no-moves` (`.en`), `game.over-classic` → `game.random-fail-no-room` (`.en`), `home.daily-in-progress` → `home.random-resume`.
- Usunięte stany (migracja do najbliższego w `id_migrations`): `game.classic-start-drops`, `game.daily-start`, `game.pause-daily`, `game.no-moves-daily`, `game.over-daily` (`.en`), `game.over-daily-new-record` (`.en`), `game.over-daily-tied`, `game.over-daily-new-day`, `game.move-card-record`.
- Znacznik wersji plików `?v=r15.1` → `?v=r16`.

## r15.1 „Małe okna telefonu” (2026-12-26)

- Rewizja bazowa: `r15`. Rewizja docelowa: `r15.1`. Powód: w oknach węższych niż 360 px doniczka zasłaniała licznik dwóch celów, a karta poziomu 56 nie mieściła się w oknie; w poziomie przy 667 px trzecia sadzonka była poza ekranem (Reprezentant 2026-12-26).
- **Telefon w poziomie** od 660 px szerokości mieści się bez przewijania w poziomie: poniżej 739 px margines 12 px, odstęp od planszy 16 px, kolumna 325–380 px, napis zasady w dwóch wierszach, plansza z jeżem odsunięta o 4 px jak w grze, licznik dwóch celów zwarty przy prawej krawędzi kolumny.
- **phone-merged** węższy niż 360 px: pauza bez napisu, zwarty licznik celu (ikona 30 px, liczby 20 px) co najmniej 8 px od doniczki; wynik gry bez poziomu zostaje 24 px od pigułki. W każdym pionowym oknie węższym niż 360 px: zwarta karta celu, karta ruchu z ilustracją 60 px, węższe przyciski okna pokazu i samouczka Konewki (15 px), ciaśniejsze klatki „Przed” i „Po”.
- Nowe targety: `phone-small` 320×568 i `phone-landscape-small` 667×375. ID bez zmian. Znacznik wersji plików `?v=r15` → `?v=r15.1`.

## r15 „Obiekty ogrodu i nowe plansze” (2026-12-25)

- Rewizja bazowa: `r14.4`. Rewizja docelowa: `r15`. Wejście: Tomasz 2026-12-25 („w srodku moze byc brak grzadki bo stoi ull, w goru brak grzadki bo jest lawka ogrodniak”, „plansze ok”), Reprezentant D1–D5.
- **component.board-object** (`BG.ruleLayer`, pole `objects` poziomu): malowany obiekt stoi w miejscu bez pól, które nie jest kształtem rabaty. Obiekt wewnątrz grządki stoi na trawniku (`.bg-lawn`), obiekt przy brzegu na tle ogrodu. Nie przyjmuje dotyku, nie rusza się, a po końcu gry ciemnieje z planszą.
- Poziomy 4, 8 i 10–60: układy, cele, zasady i worki po strojeniu, jak w plikach poziomów gry.
- Fontannę rysuje tylko zasada Krąg; inne miejsce bez pól w środku ma własny obiekt.
- Karty celu: `goals` na 13 (dotąd 27), `two` na 19 (dotąd 36 i 56), „Wraca …” na 38, 48, 55, 56 i 58; historie na 25, 32 i 40, bez historii na 28.
- Nowe stany: `game.level-13`, `-17`, `-42`, `-52`; `game.level-13-goal-card` i `game.level-19-goal-card` (także `.en`). Usunięte: brak. Znaczenie zmieniają `game.level-27-goal-card` i `game.level-36-goal-card` (sam znak zasady).
- Nowe grafiki `assets/img/object-*.webp` (prompty i pochodzenie w `assets/`). Do narysowania po 2026-12-28: drzewo, młode drzewko, skrzynki i studnia od frontu; do tego czasu stoją jabłoń, taczka i obecna studnia. Znacznik wersji plików `?v=r14.4` → `?v=r15`.
- Uzupełnienie tego samego dnia: na poziomach 18, 24, 55 i 57 cegły i Kamienie stoją poza ziemią (limit 24: 25, 55: 12 sadzonek), a stany `game.level-16` i `game.level-16-fall` mają pełną ziemię poziomu 16.

## r14.4 „Znak zasady na najniższym telefonie” (2026-12-25)

- Rewizja bazowa: `r14.3`. Rewizja docelowa: `r14.4`. Powód: przy dwóch celach i dwóch zasadach drugi obrazek wychodził poza ekran, a doniczka zasłaniała licznik celu.
- **component.rule-sign** w układzie phone-merged stoi na górnym pasku, między pauzą a przełącznikami dźwięku. Pozostałe układy i ID bez zmian. Znacznik wersji plików `?v=r14.3` → `?v=r14.4`.

## r14.3 „Znak zasady podczas gry” (2026-12-25)

- Rewizja bazowa: `r14.2`. Rewizja docelowa: `r14.3`. Wejście: Tomasz 2026-12-25 („jak w danym ogrodzie dziala wir lub opadanie to tego nie widac”), miejsce i teksty według Reprezentanta.
- **component.rule-sign** (`element.game.rule-sign`, `element.game.rule-sign.rule-<zasada>`): przez całą próbę poziomu z zasadą widać malowany obrazek zasady i krótki napis; przy dwóch zasadach dwa obrazki. Na telefonie w pionie obok doniczki, w poziomie i na Macu obok licznika celu, w niskim oknie sam obrazek.
- Stuknięcie znaku otwiera pokaz zasady i wraca do gry. Gdy zasada działa, znak krótko podskakuje; przy ograniczeniu ruchu tylko jaśnieje.
- Zmieniają się obrazy stanów gry na poziomach z zasadą; ID bez zmian. Znacznik wersji plików `?v=r14.2` → `?v=r14.3`.

## r14.2 „Kwiaty opadają na sam dół” (2026-12-25)

- Rewizja bazowa: `r14.1`. Rewizja docelowa: `r14.2`. Wejście: Tomasz 2026-12-25 („czemu kwiaty czasem opadaja jedna linie nizej a czasem na sam dol ?”, „ok”), warunki i teksty według Reprezentanta.
- **Opadanie**: gdy zakwitnie rząd, wszystkie kwiaty planszy spadają na dno swojej kolumny, na inny kwiat albo na przeszkodę. Szybkość i długość ruchu bez zmian.
- Karta „Nowość: Opadanie”, „Wraca Opadanie” i pokaz Opadania (pl, en) mówią o opadaniu na sam dół albo do przeszkody.
- Worki poziomów z Opadaniem po pomiarze: 16: 24 → 14, 17: 28 → 19.
- Stany `game.level-16` i `game.level-16-fall` mają nową planszę przykładu: gracz zamyka dolny rząd, kwiaty spadają i zakwita drugi rząd, a poziom gra dalej. ID bez zmian. Znacznik wersji plików `?v=r14.1` → `?v=r14.2`.

## r14.1 „Wir omija kwiaty do bukietu” (2026-12-25)

- Rewizja bazowa: `r14`. Rewizja docelowa: `r14.1`. Wejście: Tomasz 2026-12-25 („moze sie okazac ze bedzie za malo kwiatow danego typu”), reguła i teksty według Reprezentanta.
- **Wir** nie zmienia kwiatów w kolorach celu poziomu; pozostałe zmieniają się jak dotąd i mogą stać się kwiatami celu.
- Karta „Nowość: Wir”, „Wraca Wir” i pokaz Wiru (pl, en) mówią o kwiatach do bukietu; w pokazie mak obok rabaty zostaje, a wiśnia zmienia się w mak.
- Poziom 15 bez zasady; worki poziomów 11, 12, 13, 15 i 38 jak w grze. ID bez zmian. Znacznik wersji plików `?v=r14` → `?v=r14.1`.

## r14 „Zima i koniec podróży” (2026-12-25)

- Rewizja bazowa: `r13.0.1`. Rewizja docelowa: `r14`. Wejście: reguły i teksty według Reprezentanta (W1–W12).
- **Większe znaki zasad** (Tomasz 2026-12-24: „Gil i sniezna kula na pokazie … sa za male, tak samo inne elementy jak slonce, reszta ok”): Gil 0,6 → 1,05 pola, piórko 0,62 → 0,9 pola, Śnieżna kula 46 → 76 px na telefonie, słońce i Jeż 25 → ok. 39 px na telefonie; w pokazach zasad tak samo. Reguły, ruch i ID bez zmian.
- **Poziomy 21–38 jak w grze (BLG-217):** cele, plansze i worki z pliku poziomów gry; poziom 31 bez cegły. Karta „Wraca …” ma pod spodem znak drugiej zasady (poziom 38), a na telefonie w poziomie układ karty 27. Pauza pod kartą celu jest nieaktywna, a stała klatka po ruchu pokazuje licznik i worek po ruchu.
- **Śnieżna kula** (`globe`, poziom 66): gdy zakwitnie linia, po całej reakcji grządka z ziemią i przeszkodami obraca się o ćwierć obrotu w prawo. Linie ułożone przez obrót zakwitają przy następnej sadzonce.
- **component.globe-mark** (`BG.globeMark`): kula na górnej ramie, w telefonie w poziomie przy lewym dolnym rogu. Przechyla się, gdy podgląd zamyka linię.
- **Gil** (`bullfinch`, poziom 71): siedzi na kwiecie; gdy ten kwiat zakwita, zakwita też osiem pól dookoła, a Gil przelatuje na następny kwiat w dół ogrodu. Pole Gila należy do próby (`state.bullfinch`).
- **component.bullfinch-mark** (`BG.bullfinchMark`): Gil przy rogu pola, piórko na kwiecie, na którym usiądzie. Bez kwiatów czeka na ramie, cały w oknie także na telefonie w poziomie. Opis planszy dla czytnika mówi, gdzie siedzi.
- **Promień słońca** (`sunray`, poziom 76): gdy zakwitnie oświetlony rząd, zakwitają też rzędy obok. Po każdej posadzonej sadzonce światło schodzi o rząd niżej; Konewka go nie przesuwa. Rząd należy do próby (`state.sunray`).
- **component.sunray-mark** (`BG.sunrayMark`): słońce przy lewym brzegu rzędu i pas światła pod polami. Używa zmiennej `--hogy` znaku rzędu Jeża.
- **Ślizg**: sadzonka zjeżdża tylko wtedy, gdy nie zamyka linii tam, gdzie ją położono (W2). Podgląd pokazuje wtedy samą sadzonkę.
- Kolejność zasad: Ślizg → linie → Zbiór → Pszczoły → Jeż → Promień → Gil → Wir → Rozsiew → Krąg → Grabie → Opadanie → Śnieżna kula.
- Kamień dostaje najwyżej jedno uderzenie w ogniwie, także przy Promieniu i Gilu.
- **Blokada w czasie zasady:** od ruchu do końca kroków zasady nie można podnieść sadzonki ani włączyć Konewki, jak w grze (R-9.24, R-9.41). Obowiązuje też w czasie obrotu Śnieżnej kuli.
- **component.journey-map:** cały ogrodnik mieści się w oknie mapy na każdym poziomie. Czwarty ogród krainy leży przy górnej krawędzi mapy, więc tam ogrodnik maleje (dotąd krawędź ucinała mu głowę). Kadry i miejsca bez zmian.
- **Koniec poziomu z zasadą:** „Gotowe!” i Rozkwit czekają na koniec ruchu zasady (dotąd liczył się stały czas po linii).
- Powtórka ruchu w `user_preview` zaczyna się ze znakami zasad z miejsca sprzed ruchu (dotąd Jeż stał już w miejscu po ruchu).
- **Koniec podróży:** „Dalej” na karcie wygranej poziomu 80 otwiera `journey.end`. Po poziomie 80 ekran startowy (`home.journey-complete`) otwiera ten sam ekran z mapy.
- Poziomy 66, 71, 76, 79 i 80 w danych prototypu; cele i układy są wstępne.
- Pokazy Śnieżnej kuli, Gila i Promienia przechodzą z pomysłów do zasad gry; krok liczy reguła gry.
- Nowe stany: `game.level-61-stay` i `-drag`; `game.level-66`, `-drag`, `-globe`; `game.level-71-bullfinch`, `-wait`; `game.level-76`, `-drag`, `-sunray`, `-light`; `game.level-79`, `-drag`, `-two`; `game.level-80-win`; karty celu 66, 76, 79 i 80; `game.rule-demo-{globe,bullfinch,sunray}` i `-start`; `home.journey-complete`. Karty, pokazy i `home.journey-complete` także `.en`. Usunięte: brak. Znaczenie zmieniają `game.level-71`, `game.level-71-drag` i `game.level-71-goal-card` (oraz `.en`).
- Nowa strona `zima.html` (poza manifestem): pięć kroków po kolei — Śnieżna kula, Gil, Promień słońca, sześć rysunków i koniec podróży.
- Nowe grafiki `rule-icon-{globe,bullfinch,sunray}`, `rule-globe`, `rule-bullfinch-fly` i `rule-feather` (prompty i pochodzenie w `assets/`). Dźwięków trzech zasad jeszcze nie ma. Znacznik wersji plików `?v=r13` → `?v=r14`.
- **Nadtytuł napisu końca ogrodu i zmiany krainy** na telefonie w pionie ma 10,4 px, jak w grze (dotąd 7,2 px; S-2 `scene-end-eyebrow-readable` wygasa).

## r13.0.1 „Koszyk bez białej plamy” (2026-12-25)

- Rewizja bazowa: `r13`. Rewizja docelowa: `r13.0.1` (Reprezentant 2026-12-25).
- `assets/img/rule-harvest-basket.webp`: prześwit pod uchwytem koszyka jest przezroczysty; dotąd był biały w każdej animacji Zbioru. Kształt, kolor, wielkość, ruch i ID bez zmian. Maska policzona z `assets/generated/harvest-basket.png`.

## r13 „Złoty Sad” (2026-12-24)

- Rewizja bazowa: `r12.3.1`. Rewizja docelowa: `r13`. Wejście: Tomasz 2026-12-24 („wszystkie nowe zasady mi się podobają”), reguły i teksty według Reprezentanta (S1–S11).
- **Większy Jeż** (Tomasz 2026-12-24: „Gil i sniezna kula na pokazie … sa za male, tak samo inne elementy jak slonce, reszta ok”): 25 → ok. 39 px na telefonie, w pokazie 1,1 pola. Reguły, ruch i ID bez zmian.
- **Poziomy 21–38 jak w grze (BLG-217):** cele, plansze i worki z pliku poziomów gry; poziom 31 bez cegły. Karta „Wraca …” ma pod spodem znak drugiej zasady (poziom 38), a na telefonie w poziomie układ karty 27. Pauza pod kartą celu jest nieaktywna, a stała klatka po ruchu pokazuje licznik i worek po ruchu.
- **component.journey-map:** cały ogrodnik mieści się w oknie mapy na każdym poziomie. Czwarty ogród krainy leży przy górnej krawędzi mapy, więc tam ogrodnik maleje (dotąd krawędź ucinała mu głowę). Kadry i miejsca bez zmian.
- **Usunięte Kępa i Zorza**: reguły, ruch, teksty, ikony, próbki dźwięku i podgląd linii naprzeciwko. Stany poziomu 71 zostają bez zasady do rewizji zimy. Ogród „Zorzowy ogród” i zorza na końcu podróży bez zmian.
- **Jeż** (`hedgehog`, poziom 46): stoi przy jednym rzędzie, po rabacie zbiera trzy pierwsze kwiaty od lewej i przechodzi do następnego rzędu; z ostatniego wraca do pierwszego. Rząd Jeża należy do próby (`state.hedgehog`).
- **component.hedgehog-mark** (`BG.hedgehogMark`, `element.game.hedgehog`): Jeż na jasnym krążku przy lewym brzegu rzędu, ten sam na planszy i w pokazie. Na telefonie w pionie krążek ma 25 px (rama i margines), w poziomie i na Macu do 44 px. Kończy się przed pierwszym polem i nie przyjmuje dotyku. Opis planszy dla czytnika mówi „Jeż stoi przy rzędzie 3”.
- **Znak rzędu Jeża** (część `component.hedgehog-mark`): ciepłe, stałe światło na dnie pól jego rzędu, pod roślinami i ramkami, nad ziemią; pól poza kształtem nie rozjaśnia. Ten sam na planszy, w pokazie i w klatkach „Przed” i „Po”. Przechodzi razem z Jeżem, przy ograniczeniu ruchu zmianą przezroczystości.
- **Teksty pokazu Jeża**: drugi podpis „Jeż zbiera trzy pierwsze kwiaty od lewej ze swojego rzędu.”, a klatki „Przed” i „Po” mają zdanie karty (pl i en).
- **Grabie** (`rake`, poziom 51): po zakwitnięciu rzędu kwiaty z rzędów nad nim i pod nim zsuwają się w lewo, do krawędzi albo przeszkody. Grabie leżą zębami w lewo i pchają kwiaty; w pomyśle z r12 stały pionowo.
- **Zbiór**: koszyk bierze tylko pola spoza zakwitłych linii, bez kroku, gdy nic by nie zmienił; Kamień dostaje najwyżej jedno uderzenie w ogniwie. Licznik celu dolicza kwiaty z koszyka w chwili, gdy je zbiera (dotąd dopiero po następnym ruchu). Poziom 41 ma kwiaty i ziemię na czterech polach po skosie, stałą pierwszą trójkę z narożnikiem i cel 24 (wstępny), równy liczbie pól ziemi. Pierwszy ruch narożnikiem ożywia 19 pól, a pięć zostaje w małym krzyżu w prawym dolnym rogu.
- Kolejność zasad: Zbiór → Pszczoły → Jeż → Wir → Rozsiew → Krąg → Grabie → Opadanie.
- Pokazy Jeża i Grabi przechodzą z pomysłów do zasad gry; krok liczy reguła gry. „Jak działają Grabie” / „How Rakes work”.
- Samouczek Konewki ma płatki krainy, jak plansza (S-2, `can-tutorial-petals-until-prototype-update`).
- Nowe stany: `game.level-46`, `game.level-46-row-3`, `game.level-46-hedgehog`, `game.level-51-rake`, `game.level-56`, `game.level-56-two`, `game.level-46-goal-card`, `game.level-56-goal-card`, `game.rule-demo-hedgehog`, `game.rule-demo-rake` (pokazy także `-start`; karty i pokazy także `.en`). Usunięte: `game.level-51-clump`, `game.level-71-aurora`. Znaczenie zmieniają `game.level-51`, `game.level-51-goal-card`, `game.level-71-goal-card` (oraz `.en`), `game.level-71-drag` i `game.level-41-goal-card` (oraz `.en`).
- Teksty celu krainy Złoty Sad: „astrów” zamiast „asterów” (Reprezentant 2026-12-24).
- Nowe grafiki `rule-icon-hedgehog` i `rule-icon-rake` (prompty i pochodzenie w `assets/`). Dźwięków Jeża i Grabi jeszcze nie ma. Znacznik wersji plików `?v=r1231` → `?v=r13`.

## r12.3.1 „Jak działają Pszczoły” (2026-12-24)

- Rewizja bazowa: `r12.3`. Rewizja docelowa: `r12.3.1`. Wejście: błąd gramatyczny „Jak działa Pszczoły”.
- Nowy tekst `demo_how_many` („Jak działają {r}”, „How {r} work”) dla zasad z nazwą w liczbie mnogiej (`BG.PLURAL_RULES`). ID i stany bez zmian.
- Znacznik wersji plików `?v=r123` → `?v=r1231`.

## r12.3 „Pszczoły” (2026-12-24)

- Rewizja bazowa: `r12.2`. Rewizja docelowa: `r12.3`. Wejście: Tomasz 2026-12-24 („wszystkie nowe zasady mi się podobają”), układ zasad według Reprezentanta.
- Nowa zasada Pszczoły (`beesCells`, krok `bees`, ruch `PLAY.bees`): cztery takie same kwiaty w zbitej linii wzywają pszczoły do wszystkich takich kwiatów w ogrodzie; zakwitają naraz. Pokaz przechodzi z pomysłów do zasad gry i używa tego samego ruchu co gra.
- Lawendowe pole: 26 Pszczoły, 27 dwa cele naraz, 28 Pusta grządka z historią ogrodu. Karta „Wraca Wir” przechodzi z 28 na 38 (Rumiankowe wzgórze, Krąg i Wir).
- Nowe stany: `game.level-26`, `game.level-26-bees`, `game.level-27-goal-card`, `game.level-38-goal-card`, `game.rule-demo-bees`, `game.rule-demo-bees-start` (karty i pokazy także `.en`). Znaczenie zmieniają `game.level-26-goal-card` i `game.level-28-goal-card` (oraz `.en`).
- Nowa grafika `rule-icon-bees` (prompt i pochodzenie w `assets/`). Znacznik wersji plików `?v=r122` → `?v=r123`.
- Licznik celu na żywo dolicza kwiaty i ziemię każdego kroku zasady w chwili jego rozkwitu (dotąd od razu po ruchu).

## r12.2 „Obrazki jak w grze” (2026-12-24)

- Rewizja bazowa: `r12.1`. Rewizja docelowa: `r12.2`. Wejście: pary przeglądu wizualnego BLG-206.
- Obrazki Wiru i Opadania mają w małych polach same kwiaty, jak sadzonki w trójce i jak w grze (od r10.8 rysowały całe rośliny).
- Ikona celu koloru ma obwódkę w kolorze kwiatu (S-2, `goal-icon-ring-until-prototype-update`).
- Klatka „Po” ma własne ID `element.game.rule-demo.board-after`; ID istniejące bez zmian.
- Znacznik wersji plików `?v=r121` → `?v=r122`, także w `pokazy.html`.

## r12.1 „Pokaz w kwiatach poziomu” (2026-12-24)

- Rewizja bazowa: `r12`. Rewizja docelowa: `r12.1`. Wejście: Reprezentant produktu 2026-12-24 (przyciski pokazu).
- Pokaz ma kwiaty krainy poziomu, z którego go otwarto; teksty Rozsiewu mówią „kwiaty” zamiast „róże”.
- Pokaz otwarty ze znaku zasady albo z pauzy ma „Wróć” w pełni widoczne od początku. Pokaz po „Start” ma oba przyciski przygaszone do końca, jak samouczek Konewki.
- Znacznik wersji plików `?v=r12` → `?v=r121`. ID bez zmian.

## r12 „Pokazy zasad i nowy Ślizg” (2026-12-24)

- Rewizja bazowa: `r11`. Rewizja docelowa: `r12`.
- Wejście: Tomasz 2026-12-23 „reszta ok ale wymaga wyjaśnienia userowi tj pokazania tych animacji co się dzieje z opisem słownym jako konewka”; o Ślizgu: „można położyć kwiaty i zakwitnie linia ale jeśli nie ma linii to się ześlizgną”. Wygląd i teksty: Reprezentant produktu 2026-12-24.
- **component.rule-demo** (`assets/bloomgrid-demo.js`): okno pokazu zasady wzorem samouczka Konewki — mała plansza w kwiatach krainy, ręka sadzi, rabata zakwita, zasada działa animacjami gry, trzy podpisy. Rozsiew, Krąg, Wir, Opadanie, Zbiór, Ślizg. Po „Start” każda zasada raz na urządzenie, dwie zasady jedna po drugiej; ponownie ze znaku zasady na karcie celu i z „Jak działa …” w pauzie. Ograniczenie ruchu: klatki „Przed” i „Po” z jednym zdaniem.
- **Ślizg**: sadzonka, która zamyka linię tam, gdzie ją położono, zostaje; inna zjeżdża, aż na coś trafi (`slideEnd`, tak samo podgląd). Tekst `novelty_slide` pl i en.
- Nowe stany: `game.rule-demo-<zasada>` (klatki), `game.rule-demo-<zasada>-start` (początek pokazu), `game.level-36-pause`, każdy pl i en. Nowe ID: `element.game.rule-demo` (`.board`, `.caption`, `.replay`, `.play`), `element.game.level-goal-card.rule-<zasada>`, `element.game.pause.rules`, `element.game.pause.rule-<zasada>`. ID istniejące bez zmian.
- `pokazy.html` (poza manifestem): pokazy do oceny Tomasza i sześć pomysłów do wyboru (`BG.IDEA_DEMOS`, `assets/img/idea-*.webp`); po wyborze niewybrane znikają razem z Kępą i Zorzą.
- Znacznik wersji plików `?v=r109` → `?v=r12`.

## r11 „Nowe krainy: sześć zasad i koniec podróży” (2026-12-23)

- Rewizja bazowa: `r10.8`. Rewizja docelowa: `r11`.
- Wejście: plan N-4 (Tomasz 2026-12-21 „akceptuje plan”, Q-N4-100…119; Q-N4-116: jedna rewizja z wszystkimi zasadami). Wygląd i teksty: Reprezentant produktu Q-R11-1…6 (2026-12-23). Gust animacji i dźwięków ocenia Tomasz na `zasady.html`.
- **Sześć zasad** (`assets/bloomgrid-rules.js`, `BG.fx.ruleSteps`, `BG.fx.slide`): Rozsiew (`spread`, poziom 21), Krąg (`ring`, 31), Zbiór (`harvest`, 41), Kępa (`clump`, 51), Ślizg (`slide`, 61), Zorza (`aurora`, 71). Zasady jednego ruchu grają po kolei z postojem 300 ms. Podgląd przy przeciąganiu pokazuje miejsce zatrzymania na lodzie i linię naprzeciwko, którą zbije Zorza.
- Plansza: fontanna 2×2 z malowanym kanałem na 12 polach (Krąg), malowany lód i strzałki kierunku na ramie (Ślizg).
- **Karty zasad**: nowość z malowaną ikoną, „Dwie zasady naraz”, „Wraca …”; mały znak zasady na pozostałych poziomach; cel podwójny (ziemia i kolor); nazwy kwiatów krainy w celach (pl i en). Tekst Wiru z R-9.8.
- **Koniec podróży** (`journey.end`, `.en`) po poziomie 80; po 20 poziomach: `journey.level-map-complete`, `home.levels-complete`.
- Poziomy 11–20 i worki 6 i 8 takie jak w grze. Worek 24 na poziomach 21 i dalszych to liczba do pokazu; właściwą da strojenie w zadaniach krain.
- Telefon w poziomie: przycisk domu w rogu na czas karty celu, dwie zasady obok siebie.
- Obrazy z generatora: fontanna, kanał, lód, koszyk, płatki lata, jesieni i zimy, 6 ikon zasad (`assets/generated/`, prompty `assets/prompts/`).
- **Dźwięki zasad** (`sound-samples/zasady/`, próbki do oceny): każdy w odległości co najmniej 40 od każdego efektu gry i od pozostałych pięciu (miara S-4.1, minimum z 6 ogrodów). Strona `zasady.html` (poza manifestem) gra próbkę na znak animacji `bg-rule`.
- ID istniejące bez zmian; nowe stany w `prototype-manifest.json`. Znacznik wersji plików `?v=r108` → `?v=r109`.

## r10.8 „Sadzonka rośnie w całości” (2026-12-23)

- Rewizja bazowa: `r10.7`. Rewizja docelowa: `r10.8`.
- Wejście: Tomasz 2026-12-19 „poprawic animacj wzrosu sadzonki po posadneniu bo nie sa poprawne”; po obejrzeniu trzech wersji Tomasz 2026-12-23 „wersja B”. Przyczyna: kwiat malał i wisiał nad przerwą, liście były ucięte poziomą krawędzią, a reszta rośliny pojawiała się skokiem.
- Wzrost (`BG.fx.plantGrow`, keyframes `gpl`, `gpl-in`, `gfl`, `gfl-out`): Po posadzeniu kwiat z trójki do 20% czasu siada na ziemi jako kwiat małej sadzonki (34% pełnej wielkości), spod niego pokazuje się jej łodyga z liśćmi (12–20%), a od 20 do 92% cała roślina rośnie od dolnej krawędzi do pełnej wielkości z lekkim odbiciem. Sadzonka w żadnej chwili nie jest mniejsza niż 34% swojej pełnej wielkości, a pole ani przez klatkę nie jest puste. Czasy bez zmian: 1000 ms, w czyszczonej linii 400 ms; przy ograniczeniu ruchu bez wzrostu.
- Szybkie ruchy (Reprezentant Q-WZR-2, Q-WZR-4): gdy ruch zbija pole, na którym sadzonka jeszcze rośnie, jej kopia znika w chwili, w której zaczyna się rozkwit tego pola (`BG.fx.plantGrowEnd`).
- Znacznik wersji plików `?v=r107` → `?v=r108`. ID bez zmian.

## r10.7 „Niskie okna laptopa” (2026-12-21)

- Rewizja bazowa: `r10.6`. Rewizja docelowa: `r10.7`.
- Wejście: decyzje Reprezentanta produktu Q-BLG167-4 i Q-BLG167-5 (okna szerokie niższe niż ekran gry, komunikat zapisu przy 1440×800) i Q-LW-1 (2026-12-21): „W układzie szerokim, gdy ekran startowy nie mieści się w oknie, obowiązuje ta sama reguła co na telefonie. Najpierw maleją odstępy, potem karta mapy podróży, z zachowaną proporcją obrazka i obrazkiem nie niższym niż ok. 240 px. Przyciski menu się nie zmieniają.”
- Nowe targety manifestu: `mac-laptop` 1440×800 (laptop z paskiem przeglądarki) i `mac-low` 1280×720. Geometria gry na nich wynika z istniejącej reguły r10.5 (`BG.fitHeight`): pole planszy z wysokości okna, gniazdo karty ruchu 150–216 px, komunikat błędu zapisu na wierszu wyniku, gdy nie mieści się w kolumnie (`saveOver`: 1440×800 i 1280×720 tak, 1440×900 nie).
- Ekran startowy w układzie szerokim (`index.html`, `fitWideHome`; `assets/bloomgrid.css`: `.bg-wide .bg-home` ma wysokość okna): gdy treść wychodzi poza okno, górny odstęp maleje z 40 do 16 px, potem karta mapy podróży maleje razem z obrazkiem w jego proporcji 1376:768 (szerokość z wysokości obrazka, obrazek ≥ 240 px); przyciski menu bez zmian; poniżej minimum ekran się przewija. Odstęp między kartą mapy a menu nie mniejszy niż między przyciskami (12 px), pod ostatnim przyciskiem co najmniej 16 px (Reprezentant Q-LW-2). Zrzuty `home.resume-available`: `mac-wide` bez zmian wobec r10.5; `mac-laptop` i `mac-low` bez przewijania (mac-low z obrazkiem 430×240, na minimum); ekran startowy przewija się w oknie szerokim niższym niż ok. 715 px.
- Znacznik wersji plików `?v=r106` → `?v=r107`. ID bez zmian.

## r10.6 „Poziom 5: widoczna ziemia” (2026-12-18)

- Rewizja bazowa: `r10.5`. Rewizja docelowa: `r10.6`.
- Wejście: Tomasz 2026-12-18 „czemu na poziomie 5 mam juz sadzoneki ?”, po przejściu „zrobilem ale ta plansza jest slaba, nie do konca zrozumiala”. RCA Lidera: cel „Ożyw 24 pola ziemi”, a 21 z 24 pól ziemi zakrywały sadzonki startowe (widać było 3); od r10.2 startowe pola wyglądają jak sadzonki gracza.
- Decyzja Reprezentanta produktu 2026-12-18 (wariant A + drugi wiersz): ziemia w rzędach 6–8 bez zmian; na starcie po 2 sadzonki w rzędach 6–8 — (6,2) mak, (6,7) kropla, (7,4) liść, (7,5) słońce, (8,1) jagoda, (8,8) słońce (położenie: Lider); rzędy 1–5 puste; widać 18 pól suchej ziemi.
- Worek poziomu 5: 13 → 20 ze strojenia botem R-9.18 (1000 prób; bez limitu 888, z workiem 20: 723, iloraz 1,228 w przedziale roli Święto 1,10–1,35; `tmp/tasks/draft-level5/tuning-result.json`).
- Karta celu poziomu 5 ma drugi wiersz historii „Ktoś zaczął tu sadzić. Dokończ rabaty, a ziemia ożyje.” (en „Someone started planting here. Finish the beds and the soil will come back to life.”); `BG.levelGoalCard` czyta `card_story_<n>` dla poziomów 1 i 5. Nowy stan `game.level-5-goal-card` (i `.en`).
- `assets/bloomgrid-rules.js` (poziom 5), `assets/bloomgrid-levels.js` (wiersz historii), `assets/fixtures.json` (teksty i stan), `catalog.html` (lista stanów karty). Znacznik wersji plików `?v=r105` → `?v=r106`.
- ID bez zmian; nowe stany: `game.level-5-goal-card`, `game.level-5-goal-card.en`.

## r10.5 „Tablet w pionie” (2026-12-18)

- Rewizja bazowa: `r10.4` (commit 5223368). Rewizja docelowa: `r10.5`.
- Wejście: decyzja Reprezentanta produktu 2026-12-18 — na `tablet-narrow` (820×1180) plansza ma pole 46 px, a nad nią zostaje ok. 400 px pustego tła; to łamie zasadę 6 („wykorzystać dostępne miejsce”). Kierunek: plansza wyraźnie większa, trójka z polem połowy pola planszy jak na Macu, bez przewijania, licznik kwiatów, Podlewanie i licznik sadzonek czytelne i bez nachodzenia. Tomasz 2026-12-18 „jest ok, rob calosc do konca”.
- Reguła (`assets/bloomgrid-ui.js`, `BG.geometry`, `BG.fitHeight`): **tablet w pionie** = okno 700–1023 px szerokości, wyższe niż szerokie. Kolumna do 760 px zamiast 440, odstęp i rama planszy 4 / 8 jak mac-wide, pole planszy największe, przy którym plansza i trójka mieszczą się w szerokości, a układ naturalny (z odstępem plansza–trójka 44 px na licznik sadzonek) w wysokości okna; pole w trójce round(pole / 2), odstęp 3 px, slot z marginesem 20 px.
- Dlaczego szersza kolumna: granica 440 px (`BG.PHONE_COL_MAX`) wiązała planszę z telefonem; przy 820×1180 to wysokość, nie szerokość, ogranicza planszę (pole 70 px daje kolumnę 1180 px), a trójka z polem połowy planszy potrzebuje 3 × 227 + 24 = 705 px. Kolumna 720 px dawała pole 66 px; 760 px pozwala na 70 px i zostawia 46 px marginesu po bokach. Granica 700 px leży nad najszerszym telefonem (440 px) i składanymi w pionie, a pod iPadem mini (744 px), więc telefony nie zmieniają się wcale. Okna w poziomie (`phone-landscape`, `phone-landscape-short`) mają własny układ i ich reguła tabletu nie dotyczy.
- `tablet-narrow`: pole planszy 46 → 70 px, plansza 407 → 612 px, pole w trójce 20 → 35 px, slot 128×126 → 226×229, kolumna 440 → 760 px. Pomiar przed i po na 10 targetach (`tmp/r10.5/before.json`, `tmp/r10.5/after.json`): poza tabletem zmienia się tylko slot mac-wide (niżej).
- Poprawka r10.4 (mac-wide): przy marginesie 8 px linia 5 leżała na ramie obrazu slotu (rama ok. 14 px). Margines 20 px z każdej strony: slot 188×190 → 212×214, kolumna 588 → 660 px; pole w trójce 32 px bez zmian. Gdy pole nie rośnie (okno ≥ 1024 px, ale zbyt ciasne), slot i pole jak przed r10.4.
- `assets/bloomgrid.css`: `.bg-phone .bg-screen` i pasek awarii mają szerokość `var(--col-w, 440px)`; przyciski menu ekranu startowego do 560 px, wyśrodkowane (na tablecie byłyby 728 px; telefony bez zmian); `index.html` ustawia `--col-w` z geometrii. `ogrod.html`: kolumna trójki w scenach przejść ma szerokość `geo.sideW` (stała 380 px po r10.4 kładła trójkę mac-wide na planszy).
- Błąd zapisu na tablecie: komunikat w pasie w miejscu wiersza poziomu (`saveBand`, jak na niższych telefonach), bo cała wysokość idzie na planszę.
- **Słowo licznika w zwartej plakietce 11,5 px** (decyzja Reprezentanta produktu 2026-12-18: minimum tekstu drugorzędnego z r9.9.13; było 10 px). Zmierzone na iphone-se i phone-short (`tmp/r10.5/bagword.cjs`): czcionka 11,5 px, plakietka „18 sadzonek” 110×26 px (prawa krawędź 369 px przy oknie 375), „18 seedlings” tak samo, „4 sadzonki” 96 px; bez wyjścia poza ekran, bez nachodzenia na pola planszy i kawałek w prawym slocie (`level-11`, `level-11-goal-card.en`, `level-bag-low`, `level-step-bag`, `level-bag-tick`, `level-2`).
- **Podgląd położenia: kwiat zamiast kafla** (decyzja Reprezentanta produktu 2026-12-18, Q-N4-62): pola podglądu (R-1.4) pokazują kwiat gatunku (`--flower`, jak w trójce i przy przeciąganiu) w kolorze kwiatu na ciemnym dnie pola; kształt podglądu jak dotąd — biały obrys 2 px i poświata. Kafle `tile-*` nie są już nigdzie rysowane ani wczytywane: usunięte zmienne `--tile` i `--tile-s` (wiosna i 15 gatunków krain), wpisy w liście wczytywania z wyprzedzeniem, a ilustracja karty ruchu „punkty” (pas pięciu kwiatów) używa `flower-<klucz>-s.webp`. Ikony celu i mapa nie używały kafli (ikona celu to pole z sadzonką). Kontrola `tmp/r10.5/notile.cjs`: 139 stanów × 3 targety (iphone-standard, mac-wide, tablet-narrow) i 5 stron dodatkowych — żadnego żądania `tile-*` ani tła / obrazu `tile-*` w DOM (receipt 3546). Końcowa pełna kontrola r10.5: receipt 3549, 1381 par, `problems: []`.
- Pliki `assets/img/tile-*.webp` i `assets/lands/tile-*.webp` zostają w paczce: prototyp ich nie używa, ale testy aplikacji porównują z nimi pliki aplikacji (`tests/R-1/symbols.spec.ts`, `tests/R-8/land-tiles.test.ts`); usunięcie wymaga najpierw zmiany tych testów (zadanie aplikacji).
- `responsive-spec.md`: sekcja r10.5 (także licznik i podgląd), wiersze tabletu i mac-wide w „Geometria planszy i trójki”. Znacznik wersji plików `?v=r104` → `?v=r105`.
- ID bez zmian.

## r10.4 „Większe sadzonki w trójce na Macu” (2026-12-18)

- Rewizja bazowa: `r10.3` (commit dde9af4). Rewizja docelowa: `r10.4`.
- Wejście: Tomasz 2026-12-18 „czy na macu sadzonki ie sa za male ?” — na mac-wide pole kawałka w trójce miało 18 px przy polu planszy 64 px, slot 118 px w szerokiej, pustej prawej kolumnie. Decyzja Lidera: tylko układ szeroki, pole w trójce ok. 50% pola planszy, slot mieści największy kawałek z marginesem, układ telefonu bez zmian.
- `BG.fitHeight` (układ `wide`, `assets/bloomgrid-ui.js`): pole w trójce = największe p ≤ round(pole planszy / 2), przy którym trzy sloty mieszczą się obok planszy, a kolumna w wysokości okna; odstęp pól 3 px (p ≥ 24); slot 5·p + 4·odstęp + 16 × 5·p + 4·odstęp + 18; kolumna max(380, 3·slot + 24) px przez `--side-w`.
- mac-wide 1440×900: pole 18 → 32 px, odstęp 2 → 3 px, slot 118×116 → 188×190 px, kolumna 380 → 588 px; linia 5 (172×32) mieści się z marginesem 8 px. Siatka gry i nagłówek rosną z kolumną (`assets/bloomgrid.css`: `.bg-wide .bg-game-main` i `.bg-wide .bg-game-head` używają `--side-w`). Licznik sadzonek dalej nad prawym slotem; wynik, cel i Podlewanie na osi kolumny.
- Bez zmian: telefony w pionie, `phone-merged`, telefon w poziomie (`phone-landscape`, `phone-landscape-short`), `tablet-narrow`; przeciągany kawałek ma pole planszy (64 px).
- `responsive-spec.md`: sekcja r10.4 i wiersz mac-wide w „Geometria planszy i trójki”. Znacznik wersji plików `?v=r103` → `?v=r104`.
- ID bez zmian.

## r10.3 „Sadzonki we wszystkich krainach, w trójce same kwiaty” (2026-12-18)

- Rewizja bazowa: `r10.2` (commit 0e65d99). Rewizja docelowa: `r10.3`.
- Wejście: Reprezentant produktu 2026-12-18, decyzja A — krainy lato, jesień i zima dostają malowane sadzonki teraz, bo **jeden element ma mieć jeden wygląd** (w r10.2 gra klasyczna w tych krainach zostawała przy kaflach).
- Obrazy 15 gatunków (lato: róża, lilia, rumianek, lawenda, hortensja; jesień: dalia, chryzantema, rudbekia, aster, zawilec; zima: gwiazda betlejemska, przebiśnieg, ciemiernik, krokus, jaśmin) z arkuszy generatora `tmp/r10.3/gen/<pora>-<kwiat>-grown-sheet.png`: `assets/img/seedling-<pora>-<kwiat>{,-s}.webp`, `assets/img/plant-<pora>-<kwiat>{,-s}.webp`; prompty `assets/prompts/seedling-<pora>-<kwiat>-sheet.txt`, pochodzenie `assets/img/seedling-<pora>-<kwiat>-sheet.json` i `assets/img/seedlings-derived.json`.
  - Wycięcie (`tmp/r10.3/cut.mjs`): białe tło usunięte z całego arkusza, podział w najszerszej pustej kolumnie między przedmiotami, potem przycięcie do zawartości — żaden przedmiot nie dotyka krawędzi (stałe ramki r10.2 ucięłyby jaśmin, krokus, przebiśnieg, dalię i inne szersze rośliny, a także ok. 4 px dołu kostek).
- Ten sam wygląd i ruch co wiosna w r10.2 (`[data-land=<pora>] .bg-cell[data-color=<klucz>]`: `--seed`, `--seed-s`, `--plant`, `--plant-s`, `--ring`): trójka (jasne podłoże), pole planszy (dno, roślina 90%, obwódka koloru kwiatu), wzrost 1000/400 ms, zbicie linii, Wir, Opadanie, Rozkwit, Konewka. Wyjątek „krainy bez sadzonki” usunięty z CSS. Kafle krain (`--tile`) zostają tylko dla podglądu położenia.
- Obwódki (bez zieleni u gatunków z zielonym akcentem): róża `rgba(214,40,50,.9)`, lilia `rgba(240,150,190,.9)`, rumianek kremowo-biały `rgba(250,244,222,.95)`, lawenda `rgba(150,100,220,.9)`, hortensja `rgba(110,150,240,.9)`; dalia `rgba(240,90,30,.9)`, chryzantema `rgba(205,125,45,.9)`, rudbekia `rgba(245,190,20,.9)`, aster `rgba(170,120,230,.9)`, zawilec `rgba(240,140,190,.9)`; gwiazda betlejemska `rgba(220,40,30,.9)`, przebiśnieg biały `rgba(236,244,250,.95)`, ciemiernik `rgba(190,110,160,.9)`, krokus `rgba(140,80,220,.9)`, jaśmin `rgba(250,210,40,.9)`.
- Wczytywanie z wyprzedzeniem: obrazy sadzonek krain dołączone do listy `BG` (obok kafli krain). Znacznik wersji plików `?v=r10` → `?v=r103` w `index.html`, `catalog.html`, `ogrod.html`, `podroz.html` (przeglądarki po publikacji pobiorą nowe CSS i JS).
- ID bez zmian.
- **Trójka i przeciąganie: same kwiaty** (Tomasz 2026-12-18 „co do sadzonek podczas brania to tam powinny byc same kwiaty zeby bylo widac istote czyli korlol i ksztal kwiatu”; próbka `tmp/r10.4/probka-trojka.html`): w każdym polu kawałka sam kwiat gatunku (bez kostki torfu i łodygi) na ok. 90% pola — wszystkie 20 gatunków. Podłoże pola kawałka (Lider 2026-12-18, przed odbiorem: białe i blade kwiaty — przebiśnieg, rumianek, lilia, wiśnia — ginęły na jasnym podłożu): to samo ciemne dno co puste pole planszy (`cell-empty` z ciemną nakładką) z cienką obwódką w kolorze kwiatu, jak na planszy; kształt kawałka to ciemne pola na jasnym kafelku trójki. Kawałek, który się nie mieści (`no-fit`), zostaje wyszarzony i odróżnialny. Główki wycięte z podrośniętej rośliny arkuszy (`tmp/r10.3/cut2.mjs`: piksele kwiatu = nieprzezroczyste, nie zielone, nie ciemny kontur; kiście wiśni, jaśminu, krokusa, lawendy i przebiśniegu w całości; koniczyna z różowych pikseli i maską elipsy, bo za główką leżą liście) — `assets/img/flower-<kolor>{,-s}.webp`, `flower-<pora>-<kwiat>{,-s}.webp`. Kostki `seedling-*.webp` (42 pliki) usunięte z paczki; ich pliki pochodzenia `seedling-*-sheet.json` zostają (opisują arkusze, z których są `plant-*` i `flower-*`).
- **Wzrost** (Reprezentant 2026-12-18, zmiana przejścia): kwiat z trójki nie znika — zostaje główką rosnącej sadzonki. Od pola (90%, środek) unosi się do miejsca i rozmiaru kwiatu na obrazie `plant-*` (do 70% czasu; współrzędne główki `--hx`, `--hy`, `--hs` z wycięcia), spod niej od dołu wyrasta łodyga z liśćmi (`plant-*` odsłaniany do dołu główki), od 70% pod główką jest cały obraz `plant-*`, a główka znika do 100% — te same piksele w tym samym miejscu, przejście bez mignięcia. Czasy bez zmian: 1000 ms, w zbijanej linii 400 ms; przy ograniczeniu ruchu od razu podrośnięta sadzonka. Rozmiar główki: przy przeciąganiu kwiat zajmuje 90% pola, na podrośniętej sadzonce 54–81% pola — główka w czasie wzrostu przesuwa się w górę i zmniejsza do kwiatu sadzonki (bez fazy duży–mały–duży).
- **Licznik sadzonek** (Tomasz 2026-12-18 „3. skrzynka + słowo „sadzonek””): ikona — drewniana skrzynka z trzema kwitnącymi sadzonkami (`tmp/r10.4/tray-icon.png`, białe tło usunięte wypełnieniem od krawędzi; `assets/img/seedling-tray-icon{,-s}.webp`, prompt `assets/prompts/seedling-tray-icon.txt`, pochodzenie `assets/img/seedling-tray-icon.json`); za liczbą słowo w odmianie (`Intl.PluralRules`: 1 sadzonka, 2–4 sadzonki, 5+ sadzonek; seedling / seedlings) w pełnej i w zwartej plakietce (słowo 10 px). Nazwa dostępna bez zmian.
- **Rośliny wiosny wycięte ponownie** (zgoda Lidera): stałe ramki r10.2 ucinały ok. 4 px dołu; `plant-<kolor>{,-s}.webp` z nowego skryptu (podział w pustej kolumnie, bez ucięć).

## r10.2 „Sadzonki zamiast klocków” (2026-12-18)

- Rewizja bazowa: `r10.1` (commit 840c3c6). Rewizja docelowa: `r10.2`.
- Wejście: Tomasz 2026-12-18 „nie powinno byc klockow tylko sadzonek, i to powinny byc kolorowe sadzonki, i licznik sadzonek”, „a sadzonki powinny wygladac bardziej jak sadzonki”, „ikona licznika ma wygladac jak licznika sadzonek ale same sadzonki tez jak sadzonki bardziej a mniej jak klocki”, „wszystkie klocki maja wygladac jak sadzonki bo nie ma klockow, sa sadzonki”; Reprezentant produktu 2026-12-18 Q-N4-58…64.
- **Teksty** (Q-N4-59, Q-N4-60…64): słowo „klocek” / „piece” znika ze wszystkich tekstów dla gracza; odmiana przez `Intl.PluralRules` języka strony (`BG.pluralCat`, `BG.seedlingWord`, klucze `seedling_one|few|many`).
  - licznik (nazwa dostępna): „Została 1 sadzonka / Zostały 22 sadzonki / Zostało 19 sadzonek do posadzenia” / „N seedlings left to plant”;
  - karta celu: „Masz 24 sadzonki” / „You have 24 seedlings”; poziom 1: „Bez limitu sadzonek — graj spokojnie” / „No seedling limit — take your time”;
  - krok końca „Skończyły się sadzonki” / „You're out of seedlings”; tytuł i przyczyna porażki „Brak sadzonek” / „No seedlings left”;
  - hasło „Sadź kwiaty na grządce 8×8” / „Plant seedlings in an 8×8 garden bed”; „posadzona sadzonka” / „seedling planted” (karta ruchu bez linii); „Ten sam ciąg sadzonek obowiązuje do północy.” / „The same seedlings apply until midnight.”; tacka „Sadzonki do posadzenia” / „Seedlings to plant”; sadzonka „Sadzonka: {n} {cells}, {color}” / „Seedling: …”, rola „sadzonka do przeciągnięcia” / „draggable seedling”; „Nie ma już miejsca na żadną sadzonkę” / „No room for any seedling”; „Brak ruchów — żadna sadzonka się nie mieści” / „No moves left — no seedling fits”; `piece_1|few|many` = sadzonka / sadzonki / sadzonek (seedling / seedlings).
  - Wiersz łączący na karcie poziomu 2 („Każdy położony klocek to jedna sadzonka”) odpadł (Q-N4-60…64).
- **Malowane sadzonki** (Tomasz 2026-12-18 o rysunkach SVG: „nie tak, to nadal ma byc sadzonaka, z malym kwiatem na poczzarku a potem duzym ale nadal sadzonka a nie sam kwiat”; po próbce: „jest ok, wzrost dluzszy 1 sekunda”; Reprezentant produktu Q-N4-65…69). Ręczne SVG wariantów A/B/C i strona `probki-sadzonki.html` usunięte.
  - Obrazy: z arkuszy generatora (mak, słonecznik, koniczyna, chaber, kwiat wiśni) wycięte w przeglądarce (`tmp/r10.2/cut.mjs`, usunięcie białego tła wypełnieniem od krawędzi) — `assets/img/seedling-<kolor>.webp` (mała sadzonka z małym kwiatem w kostce torfu) i `assets/img/plant-<kolor>.webp` (podrośnięta sadzonka z dużym kwiatem), po 192 px, wersje `-s` 64 px; prompty `assets/prompts/seedling-<kolor>-sheet.txt`, pochodzenie `assets/img/seedling-<kolor>-sheet.json` i `assets/img/seedlings-derived.json`.
  - Trójka i przeciąganie (Q-N4-65): każde pole sadzonki to mała sadzonka w kostce torfu na jasnym podłożu pola z cienką obwódką — kształt i granice pól czytelne także przy polu 13 px (phone-short). W trójce (warunek Reprezentanta: sadzonki nie mogą czytać się jak kropki) pole ma rozmiar pola kafla r10 (13–20 px, odstęp 2 px), a obraz sadzonki jest rysowany wyżej niż pole: kostka zajmuje ok. 84% szerokości pola, roślina z kwiatem wychodzi ponad pole (rząd niżej przed kostką rzędu wyżej). Przeciąganie bez zmian (pola w rozmiarze pól planszy).
  - Pole zajęte planszy (Q-N4-66): dno pola bez zmian (ciemny dołek albo sucha ziemia), podrośnięta sadzonka na 90% pola, cienka obwódka koloru kwiatu wcięta o 5% pola (mak `rgba(232,70,30,.85)`, słonecznik `rgba(242,184,28,.9)`, koniczyna różowa `rgba(214,120,180,.9)`, chaber `rgba(60,130,245,.9)`, wiśnia `rgba(240,140,180,.9)`); bez kolorowego kafla. Tak wszędzie, gdzie był kafel: pola startowe poziomu, Wir, Opadanie, Rozkwit wygranej, rozkwit linii, Konewka, ikony celów na kartach i pasku, katalog. Podgląd położenia bez zmian (kształt, kolor kwiatu).
  - Wzrost po posadzeniu (Q-N4-67, `BG.fx.plantGrow`, keyframes `sd`/`fl` z próbki, `transform-origin` u dołu): poza czyszczoną linią 1000 ms równolegle z resztą; w czyszczonej linii 400 ms, dopiero potem sekwencja linii R-9.2 (wszystkie jej czasy +400 ms, koniec 2100 ms; „Gotowe!”, krok końca i zasada poziomu po sekwencji). Wejście gracza nie jest blokowane. Ograniczenie ruchu: bez wzrostu. `BG.MOTION.growPlant` 1000, `growLine` 400.
  - Zbicie linii (Q-N4-68): cała sadzonka znika w rozkwicie linii, płatki opadają jak dotąd, pole wraca do dna.
  - Krainy lato, jesień i zima (gra klasyczna) zostają przy swoich kaflach — malowanych sadzonek ich gatunków nie ma (do decyzji, czy je generować).
- **Ikona licznika sadzonek** (Q-N4-63): `BG.seedlingIcon()` — dwie malowane sadzonki w kostkach (chaber z tyłu, mak z przodu; `assets/img/seedling-icon.webp`), także na karcie celu; w zwartej plakietce (`is-tight`, 16–20 px) jedna sadzonka maku (`seedling-icon-s.webp`) — dwie przy 16 px zlewały się w kropki.
- ID bez zmian (`component.piece`, `element.game.seed-bag`, `element.game.level-goal-card.bag`).

## r10.1 „Zwykłe pole po ożywieniu i licznik klocków” (2026-12-17)

- Rewizja bazowa: `r10`. Rewizja docelowa: `r10.1`.
- Wejście: uwagi Tomasza 2026-12-17 „jak ziemia sie zazieleni to pola powinno byc normalne bo ten zielony kolor myli” i „a ikona ilosci klockow musi mowic jasno ze to licznik klockow bo uzytkownicy mysla ze to pieniadze”; decyzje Reprezentanta produktu 2026-12-17 Q-N4-48…54.
- **Pole ożywione = zwykłe pole** (Q-N4-48, uchyla T-4): pole `data-ground="grass"` bez kafla wygląda dokładnie jak zwykłe puste pole (ten sam dołek i dno). Powierzchnia nie ma już domyślnego `data-grass="c"`; darń T-4 (a | b | c) zostaje tylko tam, gdzie strona albo stan ustawia próbkę jawnie (`probki.html`, katalog, stany próbek `game.level-grass-b`, `game.level-grass-c`). Silnik prototypu nadal zna pola ożywione (cel, licznik).
- **Animacja ożywiania** (Q-N4-49): sekwencja r9.4 bez zmian do wsiąkania płatków z zielonym poblaskiem; kopia ziemi rozstępuje się od środka (500 ms) i odsłania zwykłe dno — bez mchu i kiełka (`BG.SPROUT_FX` nieużywany). `BG.fx.green` (Opadanie, Pusta grządka, ograniczenie ruchu) też zdejmuje kopię ziemi zamiast rysować trawę; przy ograniczeniu ruchu ziemia znika przezroczystością w 150 ms (`.fx-soil-fade`).
- **Licznik klocków** (Q-N4-52): ikona worka (`BG.seedBagSVG`) zastąpiona `BG.pieceIcon()` — płaski klocek L z trzech małych kafli (mak, słońce, chaber; bez zieleni) w plakietce z liczbą, mniejszy niż kafle trójki (komórka ok. 11 px przy ikonie 34 px), bez cienia uniesienia i bez stanu „do wzięcia”; „−1” bez zmian. Ta sama ikona na karcie celu.
- **Teksty** (Q-N4-53; pl / en): nazwa dostępna licznika „Został 1 klocek / Zostały N klocki / Zostało N klocków do położenia” / „N pieces left to place” (`bag_sr_one|few|many`); karta celu „Masz N klocków” / „You have N pieces” (`card_bag`); poziom 1 bez limitu „Bez limitu klocków — graj spokojnie” / „No piece limit — take your time” (Q-N4-56); krok końca „Skończyły się klocki” / „You're out of pieces” (`step_bag`); tytuł i przyczyna porażki „Brak klocków” / „No pieces left” (`fail_bag`, `fail_reason_bag`). Tekst widoczny dla gracza nie zawiera już „nasion”, „worka” ani „seed”. „Rozkwit nasion” nie występuje w tekstach gracza (tylko w komentarzach i opisie katalogu).
- ID: bez zmian (`element.game.seed-bag`, `element.game.level-goal-card.bag`, stany `game.level-bag-*`, `game.level-step-bag`, `game.level-fail-bag`). Klucze tekstów: `bag_sr` → `bag_sr_one|few|many`; `card_bag` ma teraz `{n} {w}`.
- Q-N4-54: obie zmiany w jednej rewizji; w grze to dwa osobne zadania.
- Q-N4-55 (Reprezentant 2026-12-17): stała zielona obwódka świeżo ożywionych pól (`fx-green-still`, stan `game.level-greened`) usunięta — zielony poblask tylko w trakcie animacji, stan stały to zwykłe pole. Dane `greened` w fixture zostają bez skutku wizualnego.
- Q-N4-56: wiersz poziomu 1 pl „Bez limitu klocków — graj spokojnie” (en bez zmian).
- Q-N4-57: ikona celu ziemi (kopczyk z kiełkiem) bez zmian.

## r10 Wir i Opadanie — przyjęty warunkowo przez Reprezentanta (2026-12-17); poprawki P1–P4

r10 przyjęty przez Reprezentanta (2026-12-17) po poprawkach P1–P4 (Wir bez smug, Wir po kolumnie, ikony nowości z kafli, bez brązowego pasa w Opadaniu). Ocena gustu Tomasza: animacje, karty celu, mapy ogrodów 3–4, dźwięki rule-swirl i rule-fall.

- **P1 (Wir bez smug):** usunięta fala `.fx-ripple` (szaro-białe poziome pasy nad rzędem, mix-blend). Każdy zmieniany kafel obraca się sam: kopia w starym kolorze 0→180° (350 ms, `.fx-swirl-a`), kopia w nowym kolorze 180→360° (350 ms, `.fx-swirl-b`) — kolor zmienia się w połowie obrotu; wokół kafla krąg wody (`.fx-ring`, 600 ms). Pod kopiami pole bez kwiatu (ziemia widoczna), po 700 ms plansza końcowa. Postój 500 ms + Wir 700 ms bez zmian; reduced-motion: przenikanie 150 ms. `BG.fx.rule` dostaje planszę końcową (5. argument).
- **P2 (Wir po kolumnie):** reguła już zmieniała kolumny obok zbitej kolumny (linia = rząd albo kolumna); nowy stan `game.level-11-swirl-col` pokazuje ten przypadek (kolumna 4 zbita, zmieniają się kolumny 3 i 5). Tekst nowości: pl „Po każdej rabacie kwiaty tuż obok niej zmieniają kolor na następny w kole.”, en „After each bed, the flowers right next to it turn to the next colour on the wheel.” Opadanie bez zmian.
- **P3 (ikony nowości):** `BG.NOVELTY_ART.swirl` i `.fall` złożone z prawdziwych kafli gry (`component.cell`, malowane kafle małego rozmiaru `tile-*-s.webp`, `.bg-small-tiles`) na malowanym tle (`.bg-nov-art`, gradient z połyskiem): Wir — pięć kafli w kolejności koła (poppy, sun, leaf, drop, berry zgodnie ze wskazówkami zegara) wokół białej strzałki na wodzie; Opadanie — kafel ze smugami nad strzałką w dół i rzędem trzech kafli na ziemi. Bez generatora obrazów.
- **P4 (Opadanie bez ciemnego pasa):** w czasie spadku pola docelowe były ukrywane (`visibility: hidden` całego pola z warstwą terenu), więc ożywiony rząd mignął jako brązowy pas. Teraz plansza w czasie spadku ma pola docelowe puste (trawa i ziemia widoczne), po lądowaniu plansza po osunięciu.
- Nowy stan: `game.level-11-swirl-col` (`default`). ID poza zmianą bez zmian.

## r10 „Wir i Opadanie — zasady etapu 2” (2026-12-17)

- Rewizja bazowa: `r9.9.19`. Rewizja docelowa: `r10`.
- Wejście: decyzja Tomasza 2026-12-17 („dokladnie tak”, Q-N4-45…47: urozmaicenia etapu 2 to zdarzenia zmieniające planszę po zbiciu linii, nie nowe pola ani kształty) i warunki Reprezentanta produktu 2026-12-17; polecenie „tak, dopisz i zrób prototyp r10”.
- **Zasady poziomu** (`BGRules.applyRule`, wywołanie w `play()` przy `opts.levelN`, gdy `levelData(n).rule` istnieje; tylko poziomy — Wolna grządka i wyzwanie dnia bez zasad):
  - **Wir** (`rule: 'swirl'`, ogród 3 „Staw z liliami”): po zbiciu linii każdy kafel kwiatu w rzędach (kolumnach) sąsiadujących ze zbitym rzędem (kolumną) przechodzi na następny kolor koła poppy → sun → leaf → drop → berry → poppy, razem z kształtem kwiatu; kierunek stały, bez losowania; kafel przy dwóch liniach zmienia się raz; pola zbitych linii, cegły, Kamienie, ziemia i pola spoza kształtu bez zmian. Wir nie zbija linii (zmiana koloru nie zmienia zajętości pól). Poziomy z Wirem mają cel bukietu.
  - **Opadanie** (`rule: 'fall'`, ogród 4 „Szklarnia o zmroku”): tylko po zbiciu rzędu kafle nad zwolnionym polem osuwają się w kolumnie; cegły, Kamienie i pola spoza kształtu stoją i zatrzymują kafle nad sobą (odcinek kolumny między przeszkodami); ziemia (warstwa terenu) stoi. Po osunięciu gra znów sprawdza linie: pełne linie zbija jak zwykle (kwiaty, bukiet, ożywienie ziemi, kruszenie, pęknięcie Kamienia) — to ogniwo łańcucha; zbity rząd znów daje Opadanie (najwyżej 8 ogniw). Linie łańcucha liczą się do Podlewania (kropelki, Pełne podlanie, Konewki) jak kolejne linie ruchu.
  - Wynik ruchu: `move.rule = { rule, swirl: [{i, from, to, line}], chain: [{moves, boardBefore, boardFallen, lines, clearedCells, crumbled, cracked, greened, boardAfter}], flowers, lines, greened, colorCount }`; stan po ruchu ma już skutki zasady (plansza, kwiaty, bukiet, Podlewanie).
- **Animacja zasady** (`BG.fx.rule`, wywołanie z `commit` w grze): plansza najpierw w stanie po zbiciu linii gracza, po animacji linii postój `BG.MOTION.ruleHold` = 500 ms, potem zasada; do jej końca gra jest zablokowana (`ruleHold`, jak pauza Pustej grządki).
  - Wir 700 ms (`BG.MOTION.swirl`): każdy kafel obraca się sam, kolor zmienia się w połowie obrotu, wokół kafla krąg wody (po poprawce P1).
  - Opadanie, jedno ogniwo ≤ 1,2 s: kafle spadają z przyspieszeniem (160 ms + 90 ms na rząd, najwyżej 520 ms), lądują z lekkim ugięciem (160 ms), postój 150 ms, zbicie linii łańcucha (rozkwit 450 ms ze złotą obwódką rzędu `.fx-chain`, ożywienie ziemi, kruszenie), 250 ms do następnego ogniwa.
  - reduced-motion: każdy krok to przenikanie 150 ms bez ruchu.
- **Karta celu z nowością** (`component.level-goal-card`, wiersz drugi): nowości `swirl` i `fall` z obrazkiem z kafli gry (`BG.NOVELTY_ART.swirl`, `.fall`, po poprawce P3) i tekstem — założenia Lidera do odbioru Reprezentanta:
  - pl: „Wir” — „Po każdej rabacie kwiaty tuż obok niej zmieniają kolor na następny w kole.” (P2); „Opadanie” — „Gdy zakwitnie rząd, kwiaty nad nim opadają. Może zakwitnąć następny rząd.”
  - en: „Whirl” — „After each bed, the flowers right next to it turn to the next colour on the wheel.” (P2); „Falling” — „When a row blooms, the flowers above it fall down. The next row may bloom.”
- **Poziomy 11 i 16 — przykład** (`LEVELS[10]`, `LEVELS[15]`): założenie Lidera do pokazu zasad, nie tabela poziomów (układy, cele i worki poziomów 11–20 ustali tabela poziomów etapu 2). Poziom 11: Wprowadzenie ogrodu 3, cel bukiet 14 jagód, worek 24, pusta plansza. Poziom 16: Wprowadzenie ogrodu 4, cel ziemi 16 pól (rzędy 7–8 ziemią), worek 24, dwie cegły. Plansze stanów ruchu (`game.level-11`, `game.level-16`) to ułożone przykłady, w których jeden ruch pokazuje zasadę.
- **Mapa poziomów ogrodów 3 i 4**: stan z `levels.max: 20` (tylko stany r10) pokazuje ogród bieżącego poziomu 11–20 z poziomami do gry, ogrodnikiem i „Graj · Poziom n”; stany bez `max` bez zmian (etap 1, poziom 10 to koniec). Punkty `stand` (stopy ogrodnika) przy każdym miejscu, dobrane na zrzutach (trawa albo ścieżka obok rysunku miejsca):
  - lily-pond: 1 [405, 560] (= `stop`), 2 [972, 414] (= `stop`, brzeg pod młynkiem — wysepka z irysami w wodzie), 3 [738, 365], 4 [838, 342], 5 [335, 452] (cypel nad liliami; postój `stop` [304, 97] przy górnej krawędzi wychodził poza widok w poziomie).
  - dusk-greenhouse: 1 [1090, 515], 2 [872, 315.5], 3 [399.5, 510.5], 4 [559.5, 356] (1–4 = `stop`), 5 [1085, 415] (ścieżka obok szklarni; postój `stop` [977.5, 323.5] stał w drzwiach szklarni).
  - Wygrana poziomu > 10 w pokazie prowadzi do mapy ogrodu tego poziomu (`journey.level-map-garden-3|4`), bo poziomy 12–15 i 17–20 nie mają danych.
- **Dźwięki** (szkic do aplikacji, prototyp gry nie odtwarza dźwięków): synteza `tmp/r10/sound/rule-effects.ts` na instrumentach silnika gry, w stylu R-9.20; miara rozróżnialności i WAV w `tmp/r10/sound/` (wynik w raporcie kontroli).
- Nowe stany (`default`): `game.level-11-goal-card`, `game.level-11`, `game.level-11-swirl` (ruch z Wirem, odtwarzany w podglądzie), `game.level-16-goal-card`, `game.level-16`, `game.level-16-fall` (ruch z Opadaniem i łańcuchem), `journey.level-map-garden-3`, `journey.level-map-garden-4`; (`english`): `game.level-11-goal-card.en`, `game.level-16-goal-card.en`.
- ID: bez migracji; istniejące ID bez zmian. Nowe wartości: `novelty` `swirl` i `fall` w `element.game.level-goal-card.novelty`; elementy efektów bez ID (warstwa `bg-fx`, `aria-hidden`).
- `?v=r10`.

## r9.9.19 „Ogrodnik obok miejsca” (2026-12-17)

- Rewizja bazowa: `r9.9.18`. Rewizja docelowa: `r9.9.19`.
- Wejście: uwaga Tomasza 2026-12-17 z opublikowanej gry („w krainie ogrodnik jest źle ustawiony, tj. nachodzi na drzwi; po zmianie ekranu krainy trzeba poprawnie ustalić położenie ogrodnika”, „widzę to w krainie Wiosennej Łąki”). Przyczyna: mapa poziomów stawiała `element.journey.gardener` w środku miejsca (`at`) z przesunięciem 30/6 px, a element miał wymiary 0×0, więc `translate(-50%,-100%)` nie działał i ogrodnik wisiał głową w punkcie — na rysunku miejsca (drzwi w łuku róż na poziomie 9, filar glicynii na 7, studnia, ule, drzewo, schody, mur, ławka). Od r9.9.18 mapa pokazuje ogród 2 z ogrodnikiem, więc wada stała się widoczna na drzwiach.
- **Punkt ogrodnika** `stand: [x, y]` (stopy ogrodnika, pole 1376×768) przy każdym miejscu ogrodów etapu 1 w `assets/lands/garden-dawn-meadow.json` i `garden-blossom-wall.json`: trawa albo ścieżka obok rysunku miejsca, nad dolnym murem i przyciskiem „Graj”, tak nisko, żeby cała postać mieściła się w kadrze `phone-landscape` (najmniejsza skala mapy). Dobrane na zrzutach 10 stanów × 3 profile (`tmp/r9/r9919/`).
  - dawn-meadow: 1 [575, 565], 2 [953, 484] (= `stop`), 3 [625, 333.5] (= `stop`), 4 [810, 345], 5 [430, 262].
  - blossom-wall: 1 [339, 542] (= `stop`), 2 [940, 548], 3 [555, 500], 4 [950, 336], 5 [445, 275].
  - Pozostałe 14 ogrodów (poza etapem 1) bez `stand`: reguła — ogrodnik w postoju `stop` ze scen podróży; ich `stand` dobiera rewizja, która je otworzy.
- `BG.levelMapView`: ogrodnik stopami w `stand` (bez niego `stop`, bez niego `at`); kadr szerokiego widoku obejmuje miejsca i `stand`; kadr startowy telefonu w pionie na środku między miejscem a ogrodnikiem.
- CSS `.bg-lmap-gardener`: wymiary rysunku 38×92 px (stopy w punkcie dzięki `translate(-50%,-100%)`, skala `--inv` od stóp), bez przesunięcia 30/6 px.
- ID bez zmian; pozostałe ekrany bez zmian. `?v=r9919`.

## r9.9.18 „Mapa bez przycisków, karta celu ze Startem” (2026-12-17)

- Rewizja bazowa: `r9.9.17`. Rewizja docelowa: `r9.9.18`.
- Wejście: uwagi Tomasza 2026-12-17 z opublikowanej gry („wyglądają jak przyciski”, zakładki ogrodów bez sensu i z dźwiękiem, „cel znika sam, powinien być button start, bo znika za szybko”, „napis 2 rabaty zakwitły wychodzi poza tło”); szczegóły zdecydował Reprezentant produktu 2026-12-17.
- **Ozdoba „ukończone”** (`element.journey.done-N`, `.bg-lplace`): bez jasnego talerzyka, ciemnej obwódki i cienia pod spodem (wygląd przycisku); stokrotka 36 px (było 28) leży wprost na mapie z miękką złotą poświatą bez krawędzi (rozmyty krąg 72 px), znak ukończenia 18 px w rogu kwiatu. Bez pointera, hover i fokusu; `role="img"` i nazwa „Poziom n, ukończony” bez zmian.
- **Bez zakładek ogrodów** na mapie poziomów: usunięte `element.journey.gardens`, `element.journey.garden-1` … `garden-4` i interakcje `interaction.journey.garden-1…4` (zakładki ogrodów 3–4 z „Wkrótce” też). Mapa pokazuje zawsze ogród bieżącego poziomu z ogrodnikiem: poziomy 1–5 ogród 1, 6–10 ogród 2, po poziomie 10 ogród 2 z kartą „Kolejne ogrody wkrótce”. Podpis nagłówka „Poziomy 1–5” / „Poziomy 6–10” bez zmian.
  - Stan `journey.level-map-soon` usunięty (manifest, fixture, katalog) — bez zakładek nie da się otworzyć ogrodów 3–4.
  - Stan `journey.level-map-garden-1` zmienia znaczenie: dawniej ogród 1 oglądany zakładką przy bieżącym poziomie 7, teraz mapa przy bieżącym poziomie 4 (ogród 1 z ogrodnikiem, ozdoby poziomów 1–3).
- **Karta celu** (`component.level-goal-card`): każda karta (zwykła, z historią na poziomie 1, z nowością na 3, 6, 7, 9) czeka na jedyny przycisk główny „Start” / „Start” (`element.game.level-goal-card.start`, `interaction.game.level-goal-card.start`, fokus po pokazaniu, Enter i spacja). Nie zamyka się sama (dawniej 2,5 s), stuknięcie w tło i Esc nic nie robią; dom w nagłówku działa. Zmiana ID: `element.game.level-goal-card.next` („Dalej”) → `element.game.level-goal-card.start` (wpis w `id_migrations`); wskazówka „Stuknij, aby zacząć” znika. Nowy tekst `card_start`.
- **Karta ruchu w próbie poziomu** (`component.move-card`): tekst „k rabaty zakwitły” w miejscu liczby (`.bg-mcard-num.is-beds`) w jednym wierszu, 22 px (układ szeroki 28 px; było 26/34 px); gdy szerszy niż kolumna tekstu, `BG.fitCardText` zmniejsza go co 1 px do min. 18 px. Liczba kwiatów Wolnej grządki (`.is-text`) bez zmian 26/34 px, z tym samym dopasowaniem. Pomiar `tmp/r9/r9918/card-text.cjs` produktu.

## r9.9.17 „Licznik worka mieści dwie cyfry” (2026-12-17)

- Rewizja bazowa: `r9.9.16`. Rewizja docelowa: `r9.9.17`.
- Wejście: odbiór BLG-153 — na `iphone-se` licznik zwarty z workiem dwucyfrowym (19, 33) miał 63 px i zasłaniał 8×6 px górnego pola klocka I5 pionowo w prawym slocie; prototyp sprawdzał tylko jedną cyfrę. Decyzja Reprezentanta produktu 2026-12-17: wariant B i 9 px.
- **Licznik worka** (`element.game.seed-bag`): wariant zwarty `is-tight` — ikona 20 px (było 24), liczba 16 px (było 18), padding `3px 7px 3px 3px`, odstęp 1 px; dwie cyfry mieszczą się w ≤ 54 px. Dolna krawędź licznika zwykłego 9 px na trójce (było 10 px), próg wariantu zwartego w `placeBag` „pas < wysokość − 9 px”. Przy 10 px licznik nachodził 1 px na górne pole I5.
- ID bez zmian; pozostałe ekrany bez zmian.

## r9.9.16 „Worek to tylko ograniczenie” (2026-12-16)

- Rewizja bazowa: `r9.9.15` (commit `812c82a`). Rewizja docelowa: `r9.9.16`.
- Wejście: decyzja Tomasza 2026-12-16 („nie róbmy logiki do tych nasion, to po prostu ograniczenie poziomu, przeszkoda”) po uwadze, że karta wygranej z kwiatami oceny i „Zostało w worku” daje dwie niewiadome; szczegóły potwierdził Reprezentant produktu 2026-12-16 (bez oceny, bez kropelek za wygraną, licznik przy trójce z „−1”, bez lotu klocka z worka i bez słowa „nasiono” na klockach).
- **Karta wygranej** (`BG.levelResult`, `component.level-result`): zostają tytuł „Poziom n ukończony!”, podtytuł celu (`element.game.level-win.subtitle`) i „Dalej”. Usunięte: kwiaty oceny (`element.game.level-win.rating`), wiersz „Zostało w worku: N nasion” (`element.game.level-win.seeds`), wiersz „+k kropelek” (`element.game.level-win.drops`), zdanie poziomu 2 o nasionach i kropelkach (`element.game.level-win.seeds-hint`) oraz lot kropelek do wskaźnika Podlewania. Rozkwit przed kartą i kwiaty pod kartą bez zmian.
- **Ocena znika z gry:**
  - `BGRules.rating` usunięte; `index.html` (`lvOpenWin`) nie liczy oceny ani zysku; zapas kropelek i Konewek po wygranej się nie zmienia (`game.addDrop` i `BG.MOTION.winFull` usunięte, warstwa `is-win-gain` i ułożenie karty pod wskaźnikiem usunięte).
  - Mapa poziomów (`BG.levelMapView`): ukończone miejsce ma jedną ozdobę „ukończone” — złotą stokrotkę (te same malowane płatki co dawniej, `BG.goldFlowerSVG`) z zielonym znakiem ukończenia (prosty SVG) w jasnej tabliczce; dawniej 1–3 kwiaty oceny. Nazwa dostępna „Poziom n, ukończony” (`pin_done_sr` bez oceny).
  - `levels.ratings` w zapisie (fixture'y) zostaje bez migracji, ale nic go nie czyta.
  - Dźwięk `rating-flower`: prototyp gry nie odtwarza dźwięków, a `pokaz.html` go nie ma — nic do usunięcia w prototypie; dźwięk jest tylko w aplikacji (`source/app/sound`), usunie go zadanie aplikacji.
  - Karta „Kolejne ogrody wkrótce” (`journey.level-map-complete`): trzy złote stokrotki zostają jako obrazek (`BG.goldFlowers`, `element.journey.coming-soon.art`, `aria-hidden`), nie jako ocena.
- **Licznik worka przy trójce** (`element.game.seed-bag`, `BG.levelGoal` zwraca `bag` osobno; `component.level-goal` w nagłówku ma już tylko licznik celu):
  - Miejsce: nad prawym slotem trójki — prawa krawędź 6 px od prawej krawędzi trójki, dolna krawędź 10 px na górnej krawędzi trójki; warstwa (`position: absolute` w `.bg-tray-wrap`), nie zajmuje miejsca w układzie (żadne okno nie dostaje przewijania). Układ szeroki ma teraz `.bg-tray-wrap` wokół trójki (jak telefony).
  - Ciasny pas między dolnymi polami a trójką (telefon w pionie, gdy pas < wysokość worka − 10 px: `iphone-se` 18 px, `phone-short` 17 px): wariant zwarty `is-tight` (ikona 24 px, liczba 18 px), górna krawędź 3 px pod dolnym rzędem pól (na dolnej ramie planszy), przesunięty 10 px poza prawą krawędź trójki, żeby klocek w prawym slocie (także I5 pionowo i kwadrat 3×3) był odsłonięty (`placeBag` w `layout()`).
  - Każde położenie klocka: liczba podskakuje (350 ms) i po lewej stronie worka pojawia się czerwone „−1” (20 px / 900, biała poświata), odpływa 14 px w lewo i znika — 650 ms (`BG.MOTION.bagMinus`); „−1” jest `aria-hidden`. Po lewej, nie nad workiem: nad workiem „−1” wchodziłby na dolny rząd pól na telefonach.
  - Nazwa dostępna: „Worek nasion: N klocków do położenia” / „Seed bag: N pieces to place” (`bag_sr`, nowe odmiany `piece_1` / `piece_few` / `piece_many`).
  - Wariant ≤ 5 (czerwień, puls) bez zmian; poziom 1 bez worka wygląda jak dotąd (licznik ukryty).
- **Karta celu poziomu 2:** nie miała zdań o kropelkach (sprawdzone: wiersz worka „W worku 19 nasion”) — bez zmian; pozostałe karty celu bez zmian.
- **ID i stany:**
  - Usunięte ID: `element.game.level-win.rating`, `element.game.level-win.seeds`, `element.game.level-win.drops`, `element.game.level-win.seeds-hint` (bez następców).
  - Zmiana ID: `element.journey.rating-N` → `element.journey.done-N` (N = 1…10; migracje w manifeście).
  - Usunięty stan `game.level-win-drops` (migracja do `game.level-win`; fixture usunięty).
  - Nowy stan `game.level-win-4`: karta wygranej poziomu 4 (cel: cała ziemia 64 pola ożywiona, w worku 4 — przypadek z uwagi Tomasza), zapas: 1 kropelka, 1 Konewka.
  - Nowy stan `game.level-bag-tick`: poziom 2 jak `game.level-progress`, stała klatka „−1” przy worku (`bagTick: 0.45`).
  - Zmiana znaczenia: `game.level-win-1` (poziom 7) — karta jak każda wygrana, bez 1 kwiatu oceny; `element.game.seed-bag` — miejsce przy trójce i nazwa dostępna.
  - Usunięte teksty: `win_seeds_*`, `win_seeds_hint`, `rating_sr`.
- Katalog: `component.level-goal` (worek obok licznika z opisem miejsca, próbka „−1”, wariant low z resztą 4), `component.level-result` (wygrana bez oceny: poziom 2 i 8), `component.level-map` (ozdoba „ukończone”); `responsive-spec.md`: worek przy trójce, ozdoba ukończonego miejsca, zysk wygranej usunięty.
- Wersja plików `?v=r9916`; manifest `revision_id` `r9.9.16`.
- Założenia wyglądu (do oceny Tomasza, nie pytania): (1) worek nad prawym slotem, nie po lewej — po lewej nad trójką w telefonie w poziomie stoi pigułka Podlewania; (2) ozdoba „ukończone” to stokrotka ze znakiem, nie sam znak — mapa zostaje malowana; (3) przy komunikacie kroku końca „Worek nasion pusty” nad trójką worek z „0” zagląda spod prawej krawędzi tabliczki (tabliczka leży nad workiem).
- Kontrola: README, tabela „Raport kontroli”, wiersz r9.9.16.

## r9.9.15 „Poziom 10 M1 i worki ze strojenia” (2026-12-16)

- Rewizja bazowa: `r9.9.14` (commit `03d343d`). Rewizja docelowa: `r9.9.15`.
- Wejście: decyzje Reprezentanta produktu 2026-12-16 po strojeniu BLG-147 na bocie dążącym do celu (`tmp/tasks/BLG-147/l10-variants.md` produktu): układ poziomu 10 wariant M1 i nowe worki poziomów 2–10; warunek: aplikacja i prototyp pokazują te same liczby.
- Poziom 10 (`BGRules.LEVELS`): ziemia w rzędach 2–4 — `.ss..ss.`, `..ssss..`, `ssssssss` (16 pól = cel 16), rzędy 1, 5, 6 i 7 bez ziemi; wcześniej serce w rzędach 1–4. Worek 13, cegły (`...BB...` w rzędzie 1, `.B....B.` w rzędzie 3) i kształt planszy bez zmian; 0 pól ziemi pod przeszkodą.
- Worki (`BGRules.LEVELS`): 2: 60 → 19, 3: 22 → 12, 4: 54 → 26, 5: 10 → 13, 6: 30 → 27, 7: 47 → 33, 8: 26 (bez zmian), 9: 46 → 22, 10: 13 (bez zmian). Karta celu, licznik worka, karta wygranej i porażki biorą worek z `LEVELS`.
- Stany ze stałą liczbą położonych klocków (`placed` w `assets/fixtures.json`): reszta w worku mniejsza od worka, ta sama ocena przy wygranej (próg 3 = 40% worka, 2 = 20%) i ten sam wariant licznika (niski ≤ 5):
  - poziom 2 (worek 19): `game.level-goal-done`, `game.level-seed-bloom`, `game.level-seed-bloom-end`, `game.level-win`, `game.level-win-drops` (także `.en`) — placed 32 → 10, w worku 28 → 9 (ocena 3); `game.level-progress`, `game.level-greened`, `game.level-grass-b`, `game.level-grass-c` — placed 44 → 13, w worku 16 → 6; `game.level-green-replay`, `game.level-praise` — placed 42 → 12, w worku 18 → 7;
  - poziom 7 (worek 33): `game.level-7-resumed`, `game.level-pause` — placed 29 → 20, w worku 18 → 13; `game.level-bag-low` — placed 43 → 29, w worku 4 (bez zmian); `game.level-win-1` — placed 44 → 30, w worku 3 (ocena 1); `game.level-fail-almost` (także `.en`), `game.level-fail-can`, `game.level-step-bag` — placed 47 → 33, w worku 0;
  - poziom 4 (worek 26): `game.level-fail-bag` — placed 54 → 26, w worku 0; `game.level-greened-wide` — placed 26 → 13, w worku 28 → 13;
  - poziom 9 (worek 22): `game.level-fail-space` — placed 37 → 16, w worku 9 → 6 (licznik zostaje zwykły; ocena przy porażce się nie pokazuje); `game.level-stone-cracked` — placed 21 → 10, w worku 25 → 12.
- Katalog (`component.level-goal`, `component.level-result`): przykłady „worek 60” → „worek 19”, „worek 10” → „worek 13”, karta wygranej poziomu 2 „Zostało w worku: 9” (wcześniej 14).
- Wersja plików `?v=r9915`; manifest `revision_id` `r9.9.15`.
- Kontrola: skrypt sprawdzający ziemię L10 (16 pól, 0 pod przeszkodą, cel 16, worek 13) i worki `LEVELS`; capture `game.level-10` na `iphone-standard` i `mac-wide` (obejrzane); pełna kontrola `tmp/r9/check.cjs`.

## r9.9.14 „Cała ziemia to cel, Rozkwit i zysk po wygranej” (2026-12-16)

- Rewizja bazowa: `r9.9.13`. Rewizja docelowa: `r9.9.14`.
- Wejście: uwaga Tomasza 2026-12-16 („ukonczylem poziom 1 choc nie ozywilem wszystkich pol ziemi”) i decyzja Reprezentanta produktu 2026-12-16 („Cel ziemi = cała ziemia”): na poziomie z celem ziemi liczba pól ziemi na planszy równa się liczbie w celu; cele i worki z BLG-136 zostają, usunięta jest ziemia ponad cel.
- **Teren poziomów** (`assets/bloomgrid-rules.js`, `LEVELS`, warstwa `ground`; rzędy i kolumny liczone od 0):

| poziom | cel | ziemia przed | ziemia po | układ po |
|---|---|---|---|---|
| 1 | 16 | 32 (rzędy 3–6) | 16 | dwa pełne rzędy 5–6 |
| 3 | 12 | 20 (blok 2–5 × 2–5 i 4 pojedyncze pola) | 12 | blok w kolumnach 2–5, rzędy 3–5 |
| 5 | 24 | 32 (rzędy 4–7) | 24 | rzędy 5–7 pod kaflami; kafle rzędu 4 na zwykłych polach |
| 10 | 16 | 38 | 16 | serce: `.ss..ss.`, `.ssssss.`, `..ssss..`, `...ss...` w rzędach 1–4 |

  Poziomy 2, 4, 7, 9 miały już ziemię równą celowi; 6 i 8 nie mają celu ziemi. Kamienie `x` i przeszkody `B` bez zmian; żadne pole ziemi nie leży pod przeszkodą.
- Kontrola danych: skrypt liczący `s` w `ground` poziomów z celem `green` — 8 poziomów, wszystkie równe celowi, 0 pól ziemi pod przeszkodą (`tmp/r9/r9914-soil-check.txt` produktu).
- Bez zmian w tej części: cele, worki, pierwsza trójka poziomu 1.
- Druga zmiana — **Rozkwit po wygranej**. Wejście: uwaga Tomasza, że gracz nie zrozumie, iż spada tyle kwiatów, ile zostało nasion; decyzja Reprezentanta 2026-12-16 („Rozkwit po wygranej”).
  - `BG.fx.seedBloom` (`assets/bloomgrid-levels.js`): kwiat wyrasta na **każdym polu kształtu planszy** (także zajętym, także na poziomie 1 bez worka), falą rząd po rzędzie od dołu ku górze; krok fali = min(280 ms, 2300 / (rzędy − 1)), wzrost kwiatu 700 ms, łącznie ≤ 3 s; stuknięcie przyspiesza ×3. Liczba kwiatów nie zależy od liczby nasion; bez lotu nasion z worka. Kolor kwiatu z położenia pola (ukośny wzór pięciu barw). Nowy parametr `onRow(k, rows)` (krok fali), `still` = liczba rzędów fali w stałej klatce; usunięte `n`, `from`, `onSeed`.
  - **Licznik worka** podczas Rozkwitu i po nim się nie zmienia (`index.html`: bez odliczania w `lvWin`, stała klatka `game.level-win` pokazuje nasiona, które zostały, zamiast 0).
  - **Karta wygranej** (`BG.levelResult`): `element.game.level-win.seeds` — „Zostało w worku: N nasion” z odmianą (`win_seeds_1` / `_few` / `_many`: nasiono / nasiona / nasion; en „Left in the bag: N seed(s)”), pod kwiatami oceny, gdy w worku zostały nasiona (warunek jak dotąd); dawne „Rozsiane nasiona: N” / „Seeds sown: N” usunięte. Nowy `element.game.level-win.seeds-hint` tylko na poziomie 2 (pierwszy z workiem): „Im więcej nasion zostanie, tym więcej kwiatów oceny.” / „The more seeds left, the more rating flowers.” (`win_seeds_hint`, styl `.bg-result-seeds.is-hint`).
  - **Dźwięk `seed-bloom`:** prototyp gry nie odtwarza dźwięków (gra je tylko pokaz `pokaz.html`, bez `seed-bloom`); zasada dla aplikacji zapisana w katalogu i `responsive-spec.md`: raz na krok fali (rząd), coraz wyżej, nie na każde pole.
  - **Stany:** `game.level-seed-bloom` zmienia znaczenie: stała klatka fali w połowie (4 rzędy od dołu, `bloomRows: 4`; wcześniej 5 kwiatów z 28 nasion i licznik worka 23); nowy `game.level-seed-bloom-end`: koniec fali, kwiat na każdym polu (`bloomRows: 8`). Progi oceny bez zmian.
  - Opisy: katalog (`component.level-result`), `responsive-spec.md` (Ruch: Rozkwit; capture).
- Trzecia część — **zysk wygranej, Konewka Pustej grządki, bez rekordu Wolnej grządki**. Wejście: decyzje zatwierdzone przez Tomasza i zapisane przez Reprezentanta 2026-12-16.
  - **Karta wygranej:** nowy wiersz `element.game.level-win.drops` pod „Zostało w worku” — ikony kropelek i „+k kropelek” / „+k drops” (k = ocena − 1 = 0–2, odmiana jak karta kropelek `card_drops_*`; przy k = 0 bez wiersza; poziom 1 z oceną 3 daje +2). Po kwiatach oceny (co 400 ms) i postoju 900 ms kropelki po kolei (co 300 ms) lecą łukiem 750 ms (`BG.fx.fly`, nowy efekt) do kropelek wskaźnika Podlewania (`component.combo-badge`); każda ląduje regułą ruchu (`game.addDrop`, nowe API `BG.play`): 3 kropelki = Pełne podlanie (rozkwit kwiatka 1400 ms, kropelki od zera) i +1 Konewka, najwyżej 3. Na czas karty z zyskiem wskaźnik stoi nad ściemnieniem (`.is-win-gain`: `.bg-screen` bez izolacji, pasek wskaźnika `z-index` 41 — ten sam zabieg co dom nad zasłoną); w układzie telefonu karta zaczyna się 10 px pod wskaźnikiem (wcześniej była wyśrodkowana i go zasłaniała), w układzie szerokim jest wyśrodkowana nad planszą (wcześniej nad całą powierzchnią i zachodziła na doniczkę).
  - Zdanie poziomu 2 (`element.game.level-win.seeds-hint`): „Im więcej nasion zostanie, tym więcej kropelek Podlewania.” / „The more seeds left, the more watering drops.” (zastępuje zdanie o kwiatach oceny z drugiej części tej rewizji).
  - **Pusta grządka** (`assets/bloomgrid-rules.js`, `play`): +1 Konewka we wszystkich trybach, gdy zapas < 3 (`move.points.emptyCan`), naliczana przed Konewką z Pełnego podlania tego samego ruchu (razem najwyżej 3). Karta Pustej grządki (`component.move-card`, wariant `empty-garden`) ma wiersz `element.game.empty-garden-can`: ikona Konewki i „+1 Konewka” / „+1 watering can” (istniejący tekst `card_can_gain`); po postoju 900 ms ikona leci do licznika Konewek (×n), który podskakuje (`fx-can-gain`). Przy 3 Konewkach bez wiersza i bez lotu. Stała klatka karty (`game.empty-garden`) pokazuje licznik sprzed lotu. Na poziomie Pusta grządka działa tą samą regułą (żaden poziom etapu 1 nie ma jej jako celu, więc osobnego stanu poziomu nie ma).
  - **Rekord Wolnej grządki:** prototyp go nie pokazywał (od r8.5, Q535), ale fixture'y trzymały `records.classic` (130 stanów), a `index.html` czytał go do nieużywanej zmiennej `classicBest`. Usunięte jedno i drugie; zostaje rekord dnia (`records.daily`).
  - **Nowy stan `game.level-win-drops`:** karta wygranej poziomu 2 z dwiema kropelkami w locie (`dropsFly: 0.6`; stała klatka rysowana w `layout()`).
  - **Nowe ID:** `element.game.level-win.drops`, `element.game.empty-garden-can`. Zmiana znaczenia: `element.game.level-win.seeds-hint` (tekst o kropelkach).
- Pamięć podręczna zasobów: `?v=r9914`.
- Rozstrzygnięty poziom nie wygrywa drugi raz: `lvCheck` po końcu poziomu nic nie zmienia, a punkt testowy `window.__bgGame.play` nie gra po końcu (przebieg na żywo pokazał, że ruch po wygranej przez punkt testowy dawał drugi Rozkwit i drugi zysk; dotyk gracza blokuje `busy` gry).
- Kontrola: capture prototypu `game.level-1`, `game.level-3`, `game.level-5`, `game.level-10`, `game.level-seed-bloom`, `game.level-seed-bloom-end`, `game.level-win`, `game.level-win-drops`, `game.level-win.en`, `game.level-win-1`, `game.empty-garden` na `iphone-standard` i `mac-wide`; przebiegi na żywo (`tmp/r9/r9914-live.cjs` produktu); pełna kontrola `tmp/r9/check.cjs`; czas fali w przeglądarce (`tmp/r9/r9914-bloom-timing.cjs` produktu): plansza 8×8 — 64 kwiaty, 8 kroków co ~283 ms, koniec 2961 ms; serce L10 — 48 kwiatów, koniec 2958 ms; 0 błędów strony.

## r9.9.13 „Nie udało się wczytać gry” (2026-12-16)

- Rewizja bazowa: `r9.9.12`. Rewizja docelowa: `r9.9.13`.
- Wejście: decyzja Reprezentanta produktu 2026-12-16 („BLG-128 fragment ekranu gry”, Q1): kod ekranu gry jest osobnym fragmentem pobieranym po pierwszym ekranie; gdy pobranie się nie uda, ekran startowy mówi o tym zamiast milczeć.
- **Komunikat `element.home.game-code-error`** (`component.alert`, nowy wariant `game-code-error`, wygląd `read-error`, bez akcji): „Nie udało się wczytać gry. Sprawdź połączenie i stuknij ponownie.” / „Couldn't load the game. Check your connection and tap again.”, w wierszu komunikatu nad „Graj” (`index.html`, `assets/bloomgrid-ui.js`, teksty w `assets/fixtures.json`, tło i obrys `read-error` w `assets/bloomgrid.css`).
- **Dwa wiersze na granicy zdań** (Reprezentant 2026-12-16, „r9.9.13 ODBIÓR”): tekst jest dłuższy od błędu odczytu, więc w jednym wierszu (reguła r9.9.4 dla `read-error`) wychodził poza komunikat na `iphone-standard`. Wariant `game-code-error` ma dwa wiersze: „Nie udało się wczytać gry.” / „Sprawdź połączenie i stuknij ponownie.” (en: „Couldn't load the game.” / „Check your connection and tap again.”). Tekst w `fixtures.json` zostaje jednym ciągiem; `BG.sentenceLines` (`assets/bloomgrid-ui.js`) dzieli go po pierwszym „. ” na dwa `span.bg-alert-line` (blok, bez łamania w środku zdania). Czcionka maleje od 14 px co 0,5 px jak w `read-error` (najmniej 11,5 px); gdy przy 11,5 px wiersz nadal się nie mieści (320 px), tekst traci prawy margines symetrii ikony (`is-snug`). W telefonie w poziomie (`.bg-land`) oba zdania stoją w jednym wierszu (`is-one-line`), żeby menu zaczynało się ≥ 64 px od góry (`index.html`, `fitAlert`). `read-error` bez zmian.
- Pomiar `home.game-code-failed` (`tmp/r9/s24/map.cjs`, progi r9.9.4: okno mapy ≥ 64 px z całym ogrodnikiem i znakiem ogrodu, bez przewijania, w poziomie menu ≥ 64 px od góry):

| stan | 375×548 | 360×548 | 320×568 | 852×340 menu |
|---|---|---|---|---|
| home.game-code-failed | okno 82, karta 121, bez nagłówka, ogrodnik 54; komunikat 2 wiersze, 13,5 px | okno 66, karta 105, ogrodnik 38; 2 wiersze, 12,5 px | okno 71, karta 110, ogrodnik 44; 2 wiersze, 11,5 px, `is-snug` | 65 px; 1 wiersz, 14 px |

  Ogrodnik i znak bieżącego ogrodu w całości w oknie mapy we wszystkich 6 oknach (także iphone-se 375×667: okno 161 z nagłówkiem, 852×393: menu 92 px); nic się nie przewija.
- **Nowy stan `home.game-code-failed`** (`assets/fixtures.json`, manifest, katalog): ekran startowy jak `home.with-records` z komunikatem.
- **Przycisk menu w czasie czekania:** `aria-busy="true"` ma istniejący wygląd wciśnięcia (`assets/bloomgrid.css`, selektor dopisany do reguły `:active`; katalog `component.menu-button`).
- Bez zmian: pozostałe ID, stany, obrazy. Pamięć podręczna zasobów: `?v=r9913`.
- Kontrola: capture prototypu `home.game-code-failed` na `iphone-standard` i `mac-wide`; capture `home.read-error` bez zmian względem r9.9.12.

## r9.9.12 „Wejście do poziomu 7” (2026-12-16)

- Rewizja bazowa: `r9.9.11`. Rewizja docelowa: `r9.9.12`.
- Wejście: przeszkoda Wykonawcy BLG-143 (pary `game.level-entry`). Stan `game.level-entry` (katalog: „wejście do poziomu 7, Kwietna ściana, krok 2”, R-8.6-g) renderował poziom 1 (Łąka o świcie), bo fixture w trybie `classic` nie miał pozycji podróży i `freeL` dawał 1.
- **Stan `game.level-entry`** (`assets/fixtures.json`): dopisane `"freeLevel": 7`; klatka postoju wejścia pokazuje Kwietną ścianę, krok 2 (łuk z glicynią, ogrodnik przy miejscu 2), zgodnie z katalogiem i R-8.6-g. Poprawka błędu danych rewizji, bez decyzji produktu.
- Bez zmian: ID, lista stanów, kod, teksty, obrazy, pamięć podręczna zasobów (`?v=r9910`).
- Kontrola: capture prototypu `game.level-entry` na `iphone-standard` i `mac-wide` po zmianie: Kwietna ściana, krok 2.

## r9.9.11 „Koniec ogrodu z etapu 1” (2026-12-15)

- Rewizja bazowa: `r9.9.10`. Rewizja docelowa: `r9.9.11`.
- Wejście: decyzja Reprezentanta produktu 2026-12-15 („BLG-125 sceny po Dalej”, Q2 = A). W etapie 1 (poziomy 1–10) scena końca ogrodu zdarza się tylko przy przejściu 5 → 6, bo „Dalej” po poziomie 10 prowadzi na mapę poziomów (R-2.12). Stan `game.garden-end` pokazuje więc to przejście, a nie 10 → 11.
- **Stan `game.garden-end`** (`assets/fixtures.json`): wynik przed ruchem 392 zamiast 792. Ten sam ruch (slot 0 → wiersz 7, kolumna 4) przekracza próg poziomu 6 (400), więc stała klatka napisu sceny to krok 6 Łąki o świcie: „Ogród ukończony · Łąka o świcie”, „Nowy ogród · Kwietna ściana”, „Wiosenna Łąka · drugi ogród krainy”, ogrodnik przed drzwiami Kwietnej ściany. Plansza, trójka i ziarno bez zmian.
- Bez zmian: ID, lista stanów, kod (`index.html`, `ogrod.html`, `assets/*.js`), teksty, obrazy. Pamięć podręczna zasobów bez zmian (`?v=r9910`), bo zmieniły się tylko dane stanu wczytywane bez pamięci podręcznej.
- Kontrola: capture prototypu stanu `game.garden-end` na `iphone-standard` i `mac-wide` przed zmianą i po niej oraz drugi, niezależny przebieg po zmianie (obraz identyczny); zrzuty w `tmp/tasks/BLG-125/garden-end/`.

## r9.9.10 „Pusta grządka w próbie ożywia ziemię” (2026-12-15)

- Rewizja bazowa: `r9.9.9`. Rewizja docelowa: `r9.9.10`.
- Wejście: decyzja Reprezentanta produktu 2026-12-15 („BLG-116 ożywienie ziemi”, Q4 = A): w próbie poziomu ruch z Pustą grządką ma tę samą sekwencję linii co każdy ruch próby (R-2.10, R-9.2, Q-N4-24).
- **Pusta grządka w próbie** (`assets/bloomgrid-ui.js`, `BG.play` gałąź Pustej grządki): w próbie poziomu (`o.onLevelCheck`) rozkwit robi `BG.fx.lineLevel` — płatki opadają na pole, ziemia ożywa (mech i kiełek), korzonki kruszą gruz; `BG.fx.emptyGarden` dostaje `noBloom` i nie rysuje zwykłego rozkwitu. Doliczanie, karta 4 i pauza trójki (1900 ms, stuknięcie od 600 ms) bez zmian. Wcześniej ziemia pod ostatnią linią zieleniała bez animacji. Gra klasyczna i wyzwanie bez zmian.
- Bez zmian: ID, stany, teksty, obrazy. Pamięć podręczna zasobów: `?v=r9910`.
- Kontrola: kopia robocza prototypu ze stanem `game.level-green-replay`, w którym plansza ma tylko rząd 4 (ruch daje Pustą grządkę na poziomie 2), w przeglądarce 393×852: karta „Pusta grządka!”, 24 płatki `fx-petal-land` (18 na ziemi), 6 kopii ziemi `fx-soil` i 6 kiełków `fx-sprout`, kopie kafli `fx-bloom` znikają po 450 ms, płatki znikają do ~1700 ms; trójka ukryta do końca pauzy.

## r9.9.9 „Tekst pauzy próby z wymagań” (2026-12-15)

- Rewizja bazowa: `r9.9.8`. Rewizja docelowa: `r9.9.9`.
- Wejście: decyzja Reprezentanta produktu 2026-12-15 („BLG-122 pauza próby”, Q1 = A): tekst panelu pauzy próby poziomu z R-9.14.
- **Tekst pauzy próby** (`pause_text_level`, stan `game.level-pause`): „Próba poziomu jest zapisana. Możesz do niej wrócić, kiedy chcesz.” / „Your level attempt is saved. Come back to it whenever you like.” (było „… zapisana — możesz do niej wrócić, kiedy chcesz.” / „Your level try is saved — come back whenever you like.”).
- **Pauza z restartem w kolumnie także w układzie szerokim** (`assets/bloomgrid.css`, stany `game.pause`, `game.level-pause` na mac-wide): trzy przyciski jeden pod drugim, jak w aplikacji od BLG-103 (`.bg-pause.has-restart`); wcześniej reguła `.bg-wide .bg-actions` stawiała je w rzędzie.
- Bez zmian: ID, stany, przyciski („Zacznij poziom od nowa” / „Restart level”). Pamięć podręczna zasobów: `?v=r999`.
- Kontrola: `game.level-pause` w przeglądarce (393×852 i 1440×900): nowy tekst w panelu, trzy przyciski w kolumnie.

## r9.9.8 „Teksty porażki z wymagań” (2026-12-15)

- Rewizja bazowa: `r9.9.7`. Rewizja docelowa: `r9.9.8`.
- Wejście: decyzja Reprezentanta produktu 2026-12-15 („BLG-121 »Porażka«”, Q1 = A): prototyp przyjmuje teksty panelu porażki z wymagań R-9.11 i R-9.12.
- **Dopisek Konewki** (`element.game.level-fail.can-note`): „Na start dostaniesz Konewkę” / „You'll start with a watering can” (było „Następna próba zacznie się z dodatkową Konewką.”).
- **Brak celu Pustej grządki** (`element.game.level-fail.missing`, `BG.missingText`): „Zostało 14 zajętych pól”, „Zostały 3 zajęte pola”, „Zostało 1 zajęte pole”; en „14 tiles left”, „1 tile left” (było „Na grządce zostało: 14 kafli”).
- **Liczba pojedyncza koloru:** „Do bukietu brakuje 1 maku”, en „1 poppy short of the bouquet” (`colors_gen_one`).
- **Krok końca po angielsku** (`element.game.no-moves`): „The seed bag is empty” (było „Out of seeds”; tytuł panelu „Out of seeds” bez zmian).
- **Czas Rozkwitu jak w aplikacji** (`BG.fx.seedBloom`): odstęp `min(260, (3000 − 380 − 700) / (n − 1))` ms, więc ostatnie nasiono ląduje (380 ms) i kwiat rośnie (700 ms) przed 3000 ms; w r9.9.7 ostatni kwiat rósł po 3000 ms (np. n = 28: 3045 ms).
- Bez zmian: ID, stany, wygląd poza tekstami. Pamięć podręczna zasobów: `?v=r998`.
- Kontrola: w przeglądarce (375×667) `game.level-fail-almost`, `-can` (dopisek w jednym wierszu), `-space` („Brak miejsca”, „Zostało 18 pól ziemi do ożywienia”), `-almost.en` („So close!”, „Out of seeds”), `game.level-step-bag` („Worek nasion pusty”); `BG.missingText` pl/en dla pustej grządki 14/3/1, koloru 1 maku i 3 chabrów, ziemi 1 — teksty jak wyżej.

## r9.9.7 „Rozkwit bez liczb” (2026-12-15)

- Rewizja bazowa: `r9.9.6`. Rewizja docelowa: `r9.9.7`.
- Wejście: decyzja Reprezentanta produktu 2026-12-15 („BLG-120 »Wygrana«”, Q4 = A). Prototyp idzie za R-9.9: ekran nie pokazuje liczby kwiatów ani punktów w żadnej chwili.
- **Rozkwit nasion bez liczb** (`BG.fx.seedBloom`, `assets/bloomgrid-levels.js`; stan `game.level-seed-bloom`): nad kwiatem nie ma już „+80” (reguła `.fx-seedplus` i animacja `seedPlus` usunięte z `assets/bloomgrid.css`), a stan stały Rozkwitu nie dolicza punktów do ukrytego wyniku (`index.html`).
- **Czas Rozkwitu ≤ 3000 ms:** odstęp nasion `min(260, 2300 / n)` ms (było `2600 / n`) plus 700 ms ogona. Przy worku 60 nominalnie 3000 ms (było 3300 ms), przy 6 nasionach 2260 ms.
- **Kwiaty oceny co 400 ms** (`BG.ratingRow`, `component.level-result`; było 450 ms).
- Bez zmian: ID, stany, wygląd zrzutów (zrzut ma zatrzymane animacje). Pamięć podręczna zasobów: `?v=r997`.
- Kontrola: w przeglądarce `BG.fx.seedBloom` na planszy testowej: n = 60 → 60 kwiatów, koniec po 3129 ms (nominalnie 3000 ms, reszta to opóźnienia `setTimeout`), n = 28 → 3045 ms, n = 6 → 2271 ms, n = 1 → 965 ms; 0 elementów `.fx-seedplus`, pusty tekst warstwy. `BG.ratingRow(3)`: opóźnienia 0, 400, 800 ms. `game.level-seed-bloom`: 5 kwiatów, bez „+80”; `game.level-win`: plansza `is-ended`, kwiaty oceny 0/400/800 ms.

## r9.9.6 „Worki aplikacji i dom nad kartą celu” (2026-12-15)

- Rewizja bazowa: `r9.9.5`. Rewizja docelowa: `r9.9.6`.
- Wejście: decyzja Reprezentanta produktu 2026-12-15 („BLG-119 »Karta celu«”, Q3 = A z poprawką, Q5 = A z warunkiem) i błąd prototypu znaleziony przy odbiorze BLG-117.
- **Worki poziomów równe aplikacji** (`assets/bloomgrid-rules.js`, `LEVELS`; R-9.18, BLG-135/136): poziom 2 — 60, 4 — 54, 7 — 47, 8 — 26, 9 — 46 (było 30, 40, 30, 32, 34). Karty celu nowej próby pokazują teraz worek gry: `game.level-goal-card-novelty` „W worku 47 nasion”, `game.level-goal-card-colors` „W worku 26 nasion”; nagłówek świeżego `game.level-2` — 60.
- **Stany w trakcie próby bez zmian widocznej liczby nasion** (`assets/fixtures.json`, `placed` zwiększone o przyrost worka): `game.level-progress`, `-greened`, `-grass-b`, `-grass-c` (16), `-green-replay`, `-praise` (18), `-bag-low` (4), `-7-resumed`, `-pause` (18), `-fail-almost`, `-fail-can`, `-step-bag` (0), `-fail-bag` (0), `-fail-space` (9), `-stone-cracked` (25), `-win-1` (3, ocena 1 jak dotąd), `-greened-wide` (28). Wyjątek: sekwencja wygranej poziomu 2 (`game.level-goal-done`, `-seed-bloom`, `-win`, pl i en) ma `placed` 32 (zostaje 28 z 60). Przy 14 z 60 ocena spadłaby z trzech na dwa kwiaty, a te stany pokazują wygraną z pełną oceną. W katalogu: wariant „worek ≤ 5” `placed` 43, opis poziomu 2 „worek 60”.
- **Dom w czasie karty celu** (`element.game.exit`, `index.html`, `assets/bloomgrid.css`; Q563, warunek Q5): przycisk domu leży nad zasłoną karty (`.bg-screen.is-goalcard`: ekran bez izolacji na czas karty, dom `z-index:41`) i działa przy karcie z „Dalej” i bez. Wyjście zapisuje próbę (`home.resume-available`, „Graj · Poziom 7 · Kontynuuj”). Pauza i trójka nadal czekają na zamknięcie karty.
- **Poziom 1 bez pigułki worka** (`component.level-goal`, `assets/bloomgrid.css`): `.bg-bag[hidden]{display:none}`. Wcześniej `display:flex` wygrywał z atrybutem `hidden`, więc obok celu stała pusta pigułka (`game.level-1`, `game.level-goal-card`).
- Zdania nowości poziomów 3 i 9 bez zmian; wymaganie R-9.8 przejmuje je z prototypu (Q1 = B).
- Bez zmian: ID, stany, teksty. Pamięć podręczna zasobów: `?v=r996`.
- Kontrola:
  - `tmp/r9/s13/quick2.cjs` na wszystkich stanach `game.level*` × `iphone-standard` i `mac-wide` (osobny przebieg na target): 80 par, 0 problemów;
  - `tmp/r9/s23/check996.cjs` (oba targety): worek ukryty na poziomie 1, liczby worka jak wyżej, `elementFromPoint` w środku domu trafia w dom we wszystkich trzech stanach karty;
  - `tmp/r9/s23/live996.cjs`: w podglądzie na żywo dom w czasie karty poziomu 7 prowadzi do `home.resume-available` z „Graj · Poziom 7 · Kontynuuj”.

## r9.9.5 „Etykieta planszy w kształcie” (2026-12-15)

- Rewizja bazowa: `r9.9.4`. Rewizja docelowa: `r9.9.5`.
- Wejście: decyzja Reprezentanta produktu 2026-12-15 („BLG-117 »Nagłówek próby«”, Q3 = A; R-9.3). Mianownik to liczba pól kształtu, a przeszkody liczą się jako zajęte.
- **Nazwa dostępna planszy** (`component.board`, `element.game.board`, tekst `board_sr_shape` w `assets/fixtures.json`, pl i en): plansza w kształcie (z polem `void`) ma etykietę „Plansza, zajęte pola: n z m” („Board, n of m cells filled”), gdzie m to liczba pól kształtu, a n to kafle, cegły i Kamienie. Plansza pełna bez zmian: „Plansza 8×8, zajęte pola: n z 64”. Odczyt w capture: `game.level-3` „Plansza, zajęte pola: 0 z 52”, `game.level-10` „Plansza, zajęte pola: 4 z 48”, `game.level-7` „Plansza 8×8, zajęte pola: 6 z 64”; po angielsku „Board, 0 of 52 cells filled”.
- Bez zmian: ID, stany, wygląd (tekst tylko dla czytnika, zrzuty bez zmian). Pamięć podręczna zasobów: `?v=r995`.
- Kontrola: `tmp/r9/s13/quick2.cjs` na `game.level-3`, `game.level-10`, `game.level-7` × `iphone-standard` i `mac-wide` (osobny przebieg na target): 6 par, 0 problemów.

## r9.9.4 „Mapa widoczna w niskim oknie” (2026-12-15)

- Rewizja bazowa: `r9.9.3`. Rewizja docelowa: `r9.9.4`.
- Wejście: decyzja Reprezentanta produktu 2026-12-15 („BLG-138 progi S-2”). Okno mapy (sam obraz) ma ≥ 60 px, a w kadrze widać ogrodnika i znak bieżącego ogrodu. Karta ≥ 119 px w stanach bez komunikatu (wyjątek 100 px przy 320×568). Menu w poziomie ≥ 64 px od góry. Bez przewijania.
- **Karta mapy podróży** (`component.journey-map`, `element.home.journey-map.head`): w oknie pionowym, w którym karta z nagłówkiem miałaby < 119 px albo okno mapy < 60 px, karta nie ma zielonego nagłówka „Odkrywaj 4 krainy i 16 ogrodów” (klasa `is-compact`, decyzja w `layout()`). Cała wysokość idzie wtedy na okno mapy. W poziomie nagłówka nie ma, jak dotąd.
- **Kadr okna mapy** (`component.journey-map`, `layout()`; zwrot Reprezentanta „r9.9.4 ODBIÓR”): kadr w pionie i poziomie ustawia się na prostokąt obejmujący całą postać ogrodnika (z kapeluszem) i znak bieżącego ogrodu, nie na środek między nimi. Gdy kadr wymagałby pomniejszenia ogrodnika, karta pionowa najpierw traci nagłówek (Reprezentant, „r9.9.4 po zwrocie”); dopiero gdy bez nagłówka nadal się nie mieści, ogrodnik maleje (zmienna `--gs`, od 0,85 do najmniej 0,4 skali sceny), aż ten prostokąt mieści się w oknie z 3 px marginesu; w oknie ≥ 120 px ogrodnik ma dotychczasowy rozmiar.
- **Komunikat błędu odczytu nad przyciskami** (`element.home.read-error` w `is-tight`): zawsze jeden wiersz, padding 6 px (w poziomie 4 px). Czcionka od 14 px maleje co 0,5 px, aż tekst się zmieści (najmniej 11,5 px; 320 px: 11,5 px, 360 px: 13,5 px, 375 px i więcej: 14 px). W poziomie przy `is-tight` odstęp między przyciskami 6 px.
- Pomiar (`tmp/r9/s22/map.cjs`; okna 360×548 i 320×568 jako targety pomiarowe poza manifestem):

| stan | 375×548 | 360×548 | 320×568 | 852×340 menu |
|---|---|---|---|---|
| home.read-error | okno 98, karta 136, bez nagłówka, ogrodnik 70 | okno 79, karta 117, ogrodnik 51 | okno 81, karta 119, ogrodnik 54 | 65 px |
| home.resume-available | 100 / 138, ogrodnik 78 | 81 / 119, ogrodnik 71 | 64 / 103, ogrodnik 54 | 64 px |
| home.daily-in-progress | 81 / 119, ogrodnik 53 | 81 / 119, ogrodnik 53 | 64 / 103, ogrodnik 37 | 64 px |
| home.first-run | 100 / 138, ogrodnik 72 | 100 / 138, ogrodnik 72 | 83 / 121, ogrodnik 56 | 64 px |
| home.levels-progress | 100 / 138, ogrodnik 78 | 81 / 119, ogrodnik 71 | 83 / 121, ogrodnik 73 | 64 px |

  Ogrodnik (cały prostokąt postaci z kapeluszem) i znak bieżącego ogrodu mieszczą się w całości w prostokącie okna mapy we wszystkich 30 kombinacjach (5 stanów × 6 okien). Wszystkie okna pionowe w tabeli są bez nagłówka; nagłówek ma iphone-se (375×667) i większe. Wysokość ogrodnika: 37–78 px w oknach 64–100 px, 78 px w oknach ≥ 159 px; górny margines 3–9 px. Nic się nie przewija.
- Bez zmian: ID, stany, teksty. Pamięć podręczna zasobów: `?v=r995`.
- Kontrola: `tmp/r9/s13/quick2.cjs` na 13 stanach `home.*` × 10 targetów (osobny przebieg na target): 130 par, 0 problemów.

## r9.9.3 „Przyciski bez ścisku, kropka na końcu wiersza” (2026-12-15)

- Rewizja bazowa: `r9.9.2`. Rewizja docelowa: `r9.9.3`.
- Wejście: uwagi Reprezentanta produktu przy odbiorze BLG-118 (2026-12-15, „BLG-118 ODBIÓR”): w `home.read-error` na mac-wide komunikat i trzy przyciski są ściśnięte; „Dzisiejsze podejście · kwiaty: 124” łamie się z „·” na początku drugiego wiersza.
- **Przyciski ekranu startowego z komunikatem błędu odczytu** (`element.home.actions` z `is-tight`): w układzie szerokim przy wysokości okna ≥ 880 px odstęp 10 px i przyciski o min. 64 px z paddingiem 9 px (było 8 px i 58 px w każdym układzie). Na mac-wide: mapa–komunikat 19 px, przyciski 65 px, dół 51 px, bez przewijania. Niższe okna i telefony bez zmian (ściśnięcie zostaje tam, gdzie brak miejsca).
- **Separator „·” w podpisach** (`assets/fixtures.json`: `meta_*`, `map_play*`, `journey_garden`, `over_*`, pl i en): przed „·” twarda spacja (U+00A0), więc wiersz łamie się po „·”, a nowy wiersz nie zaczyna się od kropki. Na iphone-standard: „Dzisiejsze podejście ·” / „kwiaty: 124”.
- Bez zmian: ID, stany, teksty (poza rodzajem spacji). Pamięć podręczna zasobów: `?v=r993`.
- Kontrola: `tmp/r9/s13/quick2.cjs` na 13 stanach `home.*` × 10 targetów (osobny przebieg na target): 130 par, 0 problemów (receipty 2758–2767). Pomiar w przeglądarce: `home.read-error` mac-wide i łamanie podpisu `home.daily-in-progress` iphone-standard.

## r9.9.2 „Pod mapą krainy tylko kraina” (2026-12-14)

- Rewizja bazowa: `r9.9.1`. Rewizja docelowa: `r9.9.2`.
- Wejście: zgłoszenie Tomasza 2026-12-14 („na ekranie startowym krainy po pierwszym uruchomieniu nie ma sensu dawac opisu ogrodu 1 bo to planasza calej gry”) i decyzja Reprezentanta produktu 2026-12-14 („Podpis mapy ekranu startowego R-8.5”, wariant c).
- **Mapa podróży ekranu startowego** (`component.journey-map`, `element.home.journey-map`): pod oknem z całą mapą krainy zostaje tytuł krainy i 4 kółka krain. Usunięty wiersz „Ogród k z 4 · <nazwa ogrodu>” i 5 kropek miejsc ogrodu, w każdym stanie. Gdzie jest gracz, pokazują znaki ogrodów i ogrodnik na mapie, a poziom — przycisk „Graj · Poziom n”; nazwa ogrodu i miejsca poziomów są na mapie poziomów (`journey.level-map`).
- Nazwa dostępna mapy: „Podróż: <tytuł krainy>. Mapa poziomów.” / „Journey: <land title>. Level map.” (`journey_sr` w `assets/fixtures.json`).
- **Usunięte ID:** `element.home.journey-map.garden` (wiersz ogrodu). Usunięte klasy `.bg-jmap-l2`, `.bg-jmap-places`, `.bg-jmap-place`.
- Bez zmian: pozostałe ID, stany, okno mapy, nagłówek „Odkrywaj 4 krainy i 16 ogrodów”, reguła krótkiej nazwy krainy. Pamięć podręczna zasobów: `?v=r992`.
- Fakt sprawdzony przy decyzji: obraz z domkiem w `home.first-run.en` (mac-wide) był chwilowy — w pierwszych ~2 s capture mapa stoi przed `layout()`; po ułożeniu okno pokazuje całą krainę (skala 0,4076, okno 560×312,6). Bez poprawki.
- Kontrola: `tmp/r9/s13/quick2.cjs` na 13 stanach `home.*` × 10 targetów: 130 par, 0 problemów (receipt 2751). `tmp/r9/s20/shots.cjs`: zrzuty `home.first-run`, `home.first-run.en`, `home.journey-level-7`, `home.journey-level-21` × mac-wide i iphone-standard, nazwa dostępna i brak wiersza ogrodu sprawdzone w każdym.

## r9.9.1 „Tabliczka pod całym licznikiem kwiatów” (2026-12-14)

- Rewizja bazowa: `r9.9`. Rewizja docelowa: `r9.9.1`.
- Wejście: zgłoszenie Tomasza 2026-12-14 („nie zakrywa napisu”) i decyzja Reprezentanta produktu 2026-12-14 („Błąd licznika kwiatów”).
- **Licznik kwiatów** (`component.score-display`, wariant `score`, układ szeroki): tabliczka leżała tylko pod cyframi i po zmianie etykiety na „Zakwitło kwiatów” / „Flowers bloomed” (r9.5) była węższa od etykiety (65 px wobec 114 px przy wyniku 0). Teraz wynik ma szerokość treści i jest wyśrodkowany w kolumnie, a tabliczka z reguły wspólnej (`inset: -4px -12px`) leży pod etykietą i cyframi z marginesem 12 px od szerszego z nich. Etykiety nie zmniejszamy, nie ucinamy i nie łamiemy.
- Bez zmian: ID, stany, wariant `record`, układy telefonu (tam tabliczka już obejmowała całość). Pamięć podręczna zasobów: `?v=r991`.
- Kontrola: `tmp/r9/s19/plaque.cjs` — stany `game.*` Wolnej grządki i wyzwania × mac-wide, iphone-standard i tablet-narrow, wynik ze stanu i 12 345: 254 pomiary, margines ≥ 12 px z obu stron (wynik w `tmp/r9/s19/plaque.txt`).

## r9.9 „Grywalne poziomy 1, 3, 5 i 10” (2026-12-14)

- Rewizja bazowa: `r9.8`. Rewizja docelowa: `r9.9`.
- Wejście: pomiar grywalności BLG-136 (poziomy 1, 3, 5 i 10 poza progami) i decyzje Reprezentanta produktu Q-BLG136-1…5 (`tmp/tasks/BLG-136/specification.md`).
- **Dane poziomów** (`LEVELS` w `assets/bloomgrid-rules.js`), te same co w aplikacji po BLG-136:
  - poziom 1: ziemia w rzędach 3–6 (32 pola), cel bez zmian „Ożyw 16 pól ziemi”, bez worka;
  - poziom 3: cel 12 z 20 pól ziemi, worek 22 (było 20 i 30);
  - poziom 5: ziemia pod kaflami w rzędach 4–7, cel „Ożyw 24 pola ziemi”, worek 10 (było: Pusta grządka, worek 20). Pusta grządka zostaje w Wolnej grządce i wyzwaniu dnia; w etapie 1 żaden poziom jej nie ma;
  - poziom 10: serce szersze o rząd (48 pól, 38 ziemi), cel 16, worek 13 (było 30 i 36).
- **Katalog** (`catalog.html`, component.level-goal): okaz Pustej grządki jako wariant celu na planszy poziomu 5 i okaz poziomu 5 z nowym celem.
- Bez zmian: ID, stany, komponenty i wygląd; zmieniają się tylko dane planszy, celu i worka. Pamięć podręczna zasobów: `?v=r99`.
- Zrzuty przed i po (iphone-standard, mac-wide): `tmp/tasks/BLG-136/prototype-r9.9/`.

## r9.8 „Sucha ziemia w dołku” (2026-12-12)

- Rewizja bazowa: `r9.7` (HEAD d125ba6). Rewizja docelowa: `r9.8`.
- Wejście: Tomasz 2026-12-12 wybrał wariant B ziemi (T-5, próbki `tmp/r9/s17/probki-ziemi.png`); darń ożywionego pola zostaje wariantem C (T-4).
- **Ziemia** (`assets/levels/soil.svg`): sucha szarobrązowa ziemia z siatką spękań (próbka B, skrypt z ziarnem 3) na dnie dołka pustego pola.
  - Dno 82×80, rx 16, ta sama obręcz z `img/cell-empty.webp` pod spodem (druga warstwa tła w CSS).
  - Cień wewnętrzny u góry i po bokach oraz cienki ciemny kontur: pole jest wklęsłe, nie wypukłe jak dawny kopczyk r9.2.
- **Ożywione pole** (`assets/levels/grass-c.svg`): darń i mech z kiełkiem pośrodku, wygląd bez zmian. Leży w tym samym dołku: obręcz, głębokość, cień wewnętrzny i kontur jak w polu ziemi. Warianty A i B trawy (tylko `probki.html`) bez zmian.
- **Przeszkody** (cegła, Kamień, pęknięty Kamień, `.bg-cell[data-variant=obstacle]`): cień rzucony jak pod klockiem (`filter: drop-shadow(...)`). Ten sam cień mają ilustracje cegły i Kamienia na karcie nowości (`.bg-goalcard-new img`).
- **Legendy i ilustracje:**
  - ikona celu „Ożyw pola ziemi” (`SPROUT`, karta celu i licznik): kopczyk w barwie nowej ziemi ze spękaniami;
  - ilustracja nowości „kształt planszy” (`BG.NOVELTY_ART.shape`): pole w barwie nowej ziemi;
  - opisy w `catalog.html` (component.board-ground) i `probki.html`.
- Bez zmian: ID, stany, manifest poza `revision_id`; `--soil` (listwa i szczeliny planszy) zostaje. Pamięć podręczna zasobów: `?v=r98`.
- Kontrola: `tmp/r9/s13/quick2.cjs` na wszystkich stanach `game.level-*` × 10 targetów: 400 par, 0 problemów (receipt 2719). Zrzuty fragmentów planszy poziomów 7 i 9 (1:1 i 2×): `tmp/r9/s18/poziom-{7,9}-{1,2}x.png`. Skrypt `tmp/r9/s18/fragmenty.mjs` dokłada w przeglądarce 2 pola ożywione i 2 klocki z makiem, a w poziomie 9 jeden pęknięty Kamień, żeby na jednym kadrze były wszystkie tereny.

## r9.7 „Wyjaśnienie czeka na Dalej, mapa do oglądania” (2026-12-12)

- Rewizja bazowa: `r9.6` (HEAD dc5e8ba). Rewizja docelowa: `r9.7`.
- Wejście: Tomasz 2026-12-12 (Q-N4-35): „ekran wyjaśniający coś nie może znikać jak ten z cegłą, nie przeczytałem, musi być button dalej”. Wymaganie: R-9.8 w `requirements/requirements.json`.
- **Karta celu z drugim wierszem** (`BG.levelGoalCard`, `assets/bloomgrid-levels.js`): poziom 1 (historia ogrodu, `data-variant="story"`) oraz poziomy 3 (kształt), 6 (kolor), 7 (cegła) i 9 (Kamień) (`data-variant="novelty"`).
  - Nie zamyka się sama ani stuknięciem w tło; wcześniej znikała po 3,5 s.
  - Ma przycisk główny „Dalej” / „Next” (`BG.button` primary, `element.game.level-goal-card.next`, `interaction.game.level-goal-card.next`, action „tap / Enter / spacja”, expected_effect w atrybutach). Fokus przechodzi na przycisk po pokazaniu karty.
  - Wskazówka „Stuknij, aby zacząć” znika z tych kart; zasłona nie ma interakcji (`.bg-goalcard-scrim.is-next`, bez kursora wskazującego).
  - Zamknięcie przyciskiem uruchamia ten sam przelot ikony celu do licznika w nagłówku (przy ograniczeniu ruchu znikanie przezroczystością).
  - Na telefonie w poziomie przycisk 40 px wysokości, karta mieści się na `phone-landscape-short` (852×340).
- **Zwykła karta celu** (poziomy 2, 4, 5, 8, 10): bez zmian — 2,5 s albo stuknięcie, wskazówka zostaje.
- **Capture:** `game.level-goal-card` (poziom 1) i `game.level-goal-card-novelty` (poziom 7) pokazują przycisk „Dalej”; `game.level-goal-card-colors` (poziom 8) zostaje zwykłą kartą.
- **Przegląd innych ekranów znikających same po czasie:**
  - Samouczek Konewki (`element.game.can-tutorial`): okno nie znika samo — zamyka je tylko „Graj” albo Escape, a „Pokaż jeszcze raz” odtwarza pokaz. Podpisy kroków zmieniają się co ok. 2 s razem z pokazem ręki; czasy podpisów ustala R-7.7, więc bez zmian w tej rewizji (do decyzji, jeśli i tu ma być „Dalej” na każdym kroku).
  - Karta ruchu „+1 Konewka” / „stuknij Konewkę, potem pola” i karta kropelek „3 kropelki = Konewka”: krótkie karty nagrody w kolejce ruchu, bez zmian (zasadę wyjaśnia samouczek).
  - Karty pochwał, kwiatów, Pustej grządki, Kolorowej rabaty i rekordu dnia: bez zmian.
  - Komunikat mapy „Najpierw ukończ poziom n” (2,4 s): krótka informacja o stanie, nie wyjaśnia zasady — bez zmian.
  - Krok końca („Brak ruchów”, „Worek nasion pusty”, 1,5 s) prowadzi do panelu z przyciskami — bez zmian.
  - Wskazówka podlewania („Stuknij pole — Konewka je podleje…”) stoi, dopóki trwa podlewanie — bez zmian.
- **Katalog:** opis czasu i interakcji karty celu w dwóch wariantach, nowy wzór zwykłej karty (poziom 2), wzory poziomów 1, 7 i 9 z „Dalej”.

### Mapa poziomów bez wybierania poziomów (Q-N4-36, Tomasz 2026-12-12)

- **Mapa (`BG.levelMapView`, `screen.level-map`)** pokazuje podróż jak przed r9, do oglądania:
  - Kółka-przyciski miejsc (`element.journey.level-1…10`) usunięte; na mapie nie ma żadnego przycisku.
  - Ukończone miejsce: ozdoba z 1–3 kwiatami oceny (te same malowane kwiaty co na karcie wygranej, bez liczby, bez pustych kwiatów; `element.journey.rating-N`, `role="img"`, nazwa „Poziom N: ocena r z 3”), nie przycisk.
  - Bieżące miejsce: ogrodnik na postoju (`element.journey.gardener`).
  - Dalsze miejsca i ogrody 3–4 „Wkrótce”: mgła nad miejscem (component.place-fog, jak w r8), bez kłódek i numerów.
  - Zakładki ogrodów i strzałki przewijania zostają do oglądania.
- **Przycisk główny mapy** `element.journey.play` (`BG.button` primary): „Graj · Poziom n” / „Play · Level n”, przy zapisanej próbie „Graj · Poziom n · Kontynuuj” / „Play · Level n · Continue” (teksty `map_play`, `map_play_saved`). Prowadzi jak „Graj” z ekranu startowego: wejście do poziomu, potem karta celu albo zapisana próba. Po poziomie 10 przycisku nie ma, zostaje karta „Kolejne ogrody wkrótce”.
  - Na telefonie w poziomie mapa zostawia miejsce na przycisk pod sobą (`bottomPad`), żeby miejsca nie chowały się pod nim.
- **Usunięte:** karta poziomu `element.journey.level-card` (z oceną, celem i „Graj”), komunikat „Najpierw ukończ poziom n” (`element.journey.locked`), dopisek o usuwaniu zapisanej próby (Q-N4-13), powtarzanie ukończonych poziomów.
- **Panel porażki:** „Mapa” zamienione na „Ekran startowy” / „Home” — `element.game.level-fail.home` (było `element.game.level-fail.map`; migracja ID elementu i interakcji); prowadzi do `home.levels-progress` (poziom 1: `home.first-run`).
- **Karta wygranej (Q-N4-37):** tylko „Dalej” — usunięty `element.game.level-win.again`. W panelu porażki „Jeszcze raz” zostaje.
- **Manifest:** usunięte stany `journey.level-map-card`, `journey.level-map-card-saved` i `journey.level-map-locked` (i ich scenariusze w fixtures), migracja każdego do `journey.level-map`. Manifest: 125 stanów.
- **Katalog:** sekcja mapy poziomów opisuje mapę do oglądania i `element.journey.play`; tabela interakcji karty wyniku bez „Jeszcze raz” wygranej i z „Ekran startowy” porażki.

- Wersja zasobów `?v=r97`; manifest: `revision_id` r9.7.

## r9.6 „Szybszy marsz na dłuższej drodze” (2026-12-11)

- Rewizja bazowa: `r9.5` (HEAD 03bdcc6). Rewizja docelowa: `r9.6`.
- Wejście: decyzja Tomasza Q-N4-34 — przejście po „Dalej” z karty wygranej trwało 13,5 s do karty celu; „skrócić można chodzenie po ogrodzie w sensie że jak jest dłuższa droga to ogrodnik może iść szybciej, reszty bym nie skracał”.
- **Pomiar przed zmianą** (`tmp/r9/s14/phases.mjs`, poziom 2 → 3, Łąka o świcie, krok 3, trasa 479 px, `iphone-standard`, zegar rzeczywisty):
  - 0–0,35 s: ładowanie ramki sceny (ekran przyciemniony, karta wygranej zamknięta);
  - 0,35–1,95 s: wejście sceny przed marszem (1,6 s: przyciemnienie gry i najazd kamery na ogród);
  - 1,95–8,64 s: marsz ogrodnika do miejsca (6,69 s);
  - 8,64–10,79 s: postój, obrót, ręka w górze, mgła się rozwiewa (2,15 s);
  - 10,79–12,89 s: pigułka i napis miejsca, powrót (2,1 s);
  - 12,89–13,43 s: wygaszenie sceny (0,5 s), karta celu poziomu 3 po **13,43 s**.
- **Zmiana (`ogrod.html`, `walkPlan`):** marsz do miejsca poziomu (trasy `GM.walk`) ma limit `PLACE_WALK_MS` = 3000 ms na sam ruch (z rozbiegiem i hamowaniem 300 ms).
  - Do ok. 200 px prędkość jak dotąd (75 px mapy na sekundę), więc krótka droga nie jest szybsza niż w r9.5 (np. 155 px: 2,37 s, 200 px: 2,96 s — bez zmian).
  - Dłuższa droga: stały czas 3 s, większa prędkość (479 px: 177 px/s zamiast 75; najdłuższa trasa 882 px: ok. 370 px/s). Krok wydłuża się jak dotąd (√ prędkości), żeby nogi nie migały.
  - Obroty przez klatkę „przodem” (640 ms każdy) dochodzą bez zmian: trasa z 1 obrotem trwa 3,64 s, z 2 obrotami 4,28 s.
  - Czasy marszów we wszystkich 16 ogrodach przed i po: `tmp/r9/s14/walks-0.txt` (r9.5) i `tmp/r9/s14/walks-r96.txt` (r9.6): dziś 2,37–7,0 s, po zmianie 2,37–4,28 s.
- **Bez zmian:** przyciemnienie i najazd przed marszem, postój z ręką i mgłą, napis, wygaszenie, karta celu, kolejność i wygląd scen. Wszystkie te czasy liczą się od chwili dojścia, więc przesuwają się w całości.
- **Pomiar po zmianie:** marsz 1,94–4,94 s (3,0 s), postój i mgła 4,94–7,09 s, napis 7,09–9,19 s, karta celu po **9,76 s** (nagranie `tmp/r9/s14/dalej-r96.mp4` tym samym skryptem `next-video.mjs`: karta celu po 9,8 s).
- **Inne sceny z tym samym marszem:**
  - Wejście do nowego ogrodu (pierwszy poziom ogrodu, scena po końcu poprzedniego ogrodu): marsz od furtki do pierwszego miejsca też ma limit 3 s (np. Kwietna ściana: 598 px, 7,0 s → 3,0 s, scena wejścia 16,2 s → 12,2 s). Zejście z mapy krainy do furtki bez zmian.
  - Koniec ogrodu i zmiana krainy: marsz do bramy wyjścia i marsze na mapie krainy bez zmian (fazy bramy i wejścia; scena końca Łąki 18,63 s jak w r9.5).
  - Wejście do poziomu z mapy podróży (`element.game.level-entry`) pokazuje tylko końcówkę sceny od postoju, bez marszu — bez zmian. Wolna grządka nie ma scen (r9.5).
  - `pokaz.html` liczy dźwięki sceny z `__ogC()`, więc idzie za nowymi czasami bez zmian w kodzie.
- Diagnostyka: `window.__ogWalkInfo(moveMs)` w `ogrod.html` podaje trasy, obroty i czasy marszów (0 = reguła r9.5).
- Manifest: `revision_id` r9.6, stany bez zmian (128).

## r9.5 „Kwiaty zamiast punktów” (2026-12-11)

- Rewizja bazowa: `r9.4`. Rewizja docelowa: `r9.5`.
- Wejście: Tomasz przyjął rezygnację z punktów (przekazane przez Lidera produktu).
- **Reguła (`assets/bloomgrid-rules.js`):** wynik to liczba kwiatów, które zakwitły.
  - 1 kwiat na każde pole wyczyszczonej linii; pole na skrzyżowaniu liczy się raz.
  - Bez mnożników i premii: Kolorowa rabata, Pusta grządka i Pełne podlanie nie dodają kwiatów. Przykłady: 1 linia = 8, 2 krzyżujące się = 15, 2 równoległe = 16.
  - Rozbicie z `score()` zostaje tylko do rozpoznania kart (`pts.points` = dawna suma).
  - Wolna grządka nie ma poziomów (poprawka przed publikacją, niżej).
- **Poziomy z celem:**
  - Nagłówek bez wiersza „Wynik”: cel, worek, Podlewanie.
  - Ruch z 1 linią nie pokazuje karty (sama animacja płatków).
  - Od 2 linii karta pochwały bez liczby: szczebel („Świetnie!”, „Wspaniale!”, „Cudownie!”, „Rajski ogród!”), duży wiersz „2 rabaty zakwitły” (3, 4, 5… — liczba linii) i mały wiersz „Ziemia pod nimi ożywa”, gdy ruch ożywił ziemię.
  - Kolorowa rabata i Pusta grządka — sam nagłówek z ilustracją.
  - Rozkwit nasion bez punktów.
- **Karta wygranej (założenie Lidera):**
  - Tytuł „Poziom n ukończony!” zostaje, bo jest spójny z mapą poziomów i z panelem „Prawie!”.
  - Podtytuł mówi, co gracz zrobił z ogrodem, zamiast nazwy ogrodu (ta jest w etykiecie poziomu nad planszą): „Ogród ożywiony!” przy celu ziemi, „Bukiet zebrany!” przy celu kolorów, „Grządka uprzątnięta!” przy Pustej grządce.
  - Dalej 1–3 kwiaty oceny i „Rozsiane nasiona: N” (gdy w worku zostały nasiona); bez wyniku.
- **Wolna grządka i wyzwanie dnia:**
  - W miejscu „Wynik” licznik „Zakwitło kwiatów”.
  - Karta: przy 1 linii „+8 kwiatów”; przy 2 liniach „Świetnie!”, „+15 kwiatów” i „2 rabaty zakwitły naraz” (itd.); przy Kolorowej rabacie i Pustej grządce ich nagłówek i liczba kwiatów bez premii.
  - Rekord dnia w kwiatach: „Najwięcej kwiatów dnia” w nagłówku, na ekranie startowym, w karcie i w panelu końca. Panel końca: „Zakwitło kwiatów” nad liczbą, „Do rekordu dnia zabrakło kwiatów: N”.
  - Zapisana gra na ekranie startowym: „· kwiaty: N”.
  - Plakietka Kolorowej rabaty w podglądzie przeciągania: mały bukiet zamiast „+720”.
- **Ilustracja karty pochwały:** zamiast złotej rozety bukiet w papierowym rożku z kokardą (ręczne SVG w stylu kafli: gradienty, połysk, ciemny obrys).
  - Bukiet rośnie z liczbą rabat: 1, 2, 3, 4, a od 5 rabat pełny bukiet z płatkami w powietrzu.
  - Obwódka karty rośnie ze szczeblem (`data-rung` 1–5).
  - Kolorowa rabata (ilustracja 3): bukiet pięciu kwiatów koloru linii, w poświacie tego koloru.
  - Pusta grządka (ilustracja 4): bez zmian — mini-grządka rozkwitająca płatkami pasuje do ogrodu.
  - Na żywo: rożek, łodygi rosną, główki rozkwitają kolejno.
- **Dane:**
  - `assets/fixtures.json` przeliczony skryptem `tmp/r9/s13/to-flowers.py` regułą kwiaty = round(punkty / 10), np. rekord dnia 2980 → 298 kwiatów. Przeliczone pola: `score`, `record`, `records.*` (stany i dane katalogu), 367 liczb.
  - 13 stanów, w których ruch przekraczał granicę poziomu, ma wynik sprzed ruchu tuż pod granicą (`tmp/r9/s13/milestones-check.cjs --fix`). Po poprawce „Wolna grządka bez poziomów” granica poziomu nic już nie zmienia; liczby zostały, bo nie szkodzą.
- **Nowy stan:** `game.level-praise` — poziom 2, ruch domyka rząd i kolumnę naraz, ziemia ożywa (`tmp/r9/s13/add-level-praise.cjs`).
- **Katalog:**
  - karty ruchu z bukietami 1–5, karta poziomu z celem, Kolorowa rabata w dwóch wariantach;
  - przykładowe liczby w kwiatach.
  - `ogrod.html`: licznik w kwiatach.
- **ID:**
  - `element.game.level-win.garden` → `element.game.level-win.subtitle` (migracja w manifeście);
  - usunięte `element.game.level-win.score` i wiersz `element.game.score` w poziomie z celem (w Wolnej grządce i wyzwaniu dnia `element.game.score` zostaje).
- Obrazy: bez wywołań generatora.
- Pliki: `assets/bloomgrid-rules.js`, `assets/bloomgrid-ui.js`, `assets/bloomgrid-levels.js`, `assets/bloomgrid.css`, `assets/fixtures.json`, `index.html`, `catalog.html`, `ogrod.html`, `prototype-manifest.json`, `README.md`, wersja zasobów `?v=r95`, `checksums.sha256`.


### Poprawka przed publikacją: Wolna grządka bez poziomów (Q-N4-14, R-2.11, R-9.17, R-9.19 w HEAD 1658dff)

- **Bez poziomów w Wolnej grządce:** brak awansu co 80 kwiatów, karty „Nowy poziom”, sceny przejścia poziomu i etykiety „Poziom n” (`milestones()` w `index.html` nie tworzy już kroku `level`).
- **Wiersz nad planszą:** „Wolna grządka · nazwa ogrodu” / „Free garden · garden” — `component.level-label` w nowym wariancie `data-variant="free"` (`element.game.level` bez zmiany ID).
  - Ogród, tło (`element.game.garden-backdrop`) i kafle krainy (`data-land`) pochodzą z pozycji podróży poziomu bieżącego (R-9.19): `sc.levels.current`, po poziomie 10 — 10, domyślnie poziom 1.
  - Pozycja jest stała przez całą grę.
- **Panel końca:** bez wiersza „Do poziomu n brakuje kwiatów” (usunięty `element.game.over.level-gap`). Wiersz `element.game.over.level` ma treść „Wolna grządka · ogród” (nowy tekst `over_free`), a pod nim zostaje kraina.
  - „Zagraj ponownie” prowadzi wprost do `game.classic-start`, bez sceny wejścia do poziomu.
- **Pauza i nagłówek:** bez zmian poza etykietą (pauza nie miała treści poziomu).
- **Stany nieaktualne po N-4** (ID zostają, bo odwołują się do nich projekty testów w `requirements/requirements.json`, m.in. R-2.14-l, R-2.14-q, R-5.4-z, R-8.4-f i S-2.1-a):
  - `game.level-up`, `game.level-up-praise`, `game.empty-garden-level-up`, `game.queue-level`: krok `level` już nie istnieje, więc pokazują pierwszą kartę ruchu (kwiaty albo pochwałę), bez awansu.
  - `game.level-entry`, `game.level-transition`, `game.garden-end`, `game.land-change` w trybie klasycznym: Wolna grządka nie ma scen wejścia ani przejścia; stałe klatki scen zostają tylko jako wzór scen podróży.
  - `game.journey-level-*` (4, 7, 21, 24, 35, 35.en, 48, 68, 75): „nowa gra od progu poziomu” (Q418) nie istnieje. Stany pokazują teraz Wolną grządkę w pozycji podróży L (nowe pole fixture `freeLevel`), czyli tło, kafle i najdłuższe nazwy ogrodów innych krain. Pozycja powyżej poziomu 10 jest dziś nieosiągalna (R-9.19). `pokaz.html` dalej używa 24, 48 i 68 jako ujęć pór roku.
- **Usunięty z manifestu:** `game.over-classic-near-level` (pokazywał tylko drogę do poziomu; nie odwołuje się do niego żadne wymaganie). Migracja `game.over-classic-near-level` → `game.over-classic`. Manifest: 128 stanów.
- **Katalog:** wariant free etykiety (pozycje 1, 6, 10), panel końca bez drogi do poziomu, opisy stanów zaktualizowane.
- Reguły: `levelOf()` nie wyznacza już awansu w grze; zostaje dla stałych klatek nieaktualnych stanów sceny. Komentarz w `ogrod.html` poprawiony.
## r9.4 „Ożywianie zaniedbanych ogrodów” (2026-12-11)

- Rewizja bazowa: `r9.3`. Rewizja docelowa: `r9.4`.
- Wejście: Tomasz przyjął narrację „Ożywianie zaniedbanych ogrodów” (Q-N4-23…27), przekazaną przez Lidera produktu.
- **Pełna linia na poziomie z celem (Q-N4-24)**, `BG.fx.lineLevel` w `assets/bloomgrid-ui.js` (gra klasyczna i pokaz bez zmian):
  - 0–450 ms: kwiaty linii zakwitają (rozkwit jak dotąd);
  - od 250 ms: z każdego kwiatu 3 płatki w jego kolorze opadają z kołysaniem na pole pod nim (600 ms) i leżą na nim;
  - postój 150 ms;
  - pole ziemi ożywa: ziemia rozstępuje się od środka, wyrastają kępki mchu i kiełek (500 ms), a płatki wsiąkają z zielonym poblaskiem;
  - na zwykłym pustym polu płatki po postoju znikają (250 ms);
  - cegła i Kamień w linii: najpierw wrastają korzonki (450 ms, a w Kamieniu dodatkowo rysa), postój 100 ms, potem kruszenie (cegła, pęknięty Kamień) albo pęknięcie (cały Kamień);
  - kolejne pola linii startują co 20 ms.
- **Czas (założenie):** opadanie płatków potrzebuje miejsca między rozkwitem (450 ms) a zielenieniem (500 ms). Cały ruch pełnej linii na poziomie trwa ok. 1,5 s, a z przesunięciem pól do 1,65 s (`BG.MOTION.lineLevel` = 1700 ms). Wcześniej trwał ok. 0,9 s. Panel wygranej i krok pustego worka czekają na koniec ożywiania (1700 ms zamiast 600 ms).
- **Ograniczenie ruchu:** reduced-motion zostaje tylko przy przezroczystości, tak jak dotąd: rozkwit i zielenienie przez zanik 150 ms, bez płatków i korzonków.
- Teksty (pl / en), wszędzie, gdzie gracz czytał „zazieleń”:
  - cel ziemi: „Ożyw N pól ziemi” / „Revive N soil tiles”;
  - cel koloru: „Zbierz bukiet: 12 maków” / „Pick a bouquet: 12 poppies” (liczba nie odrywa się od nazwy kwiatu);
  - panel porażki: „Zostały 3 pola ziemi do ożywienia” / „3 soil tiles left to revive”, „Do bukietu brakuje 5 maków” / „5 poppies short of the bouquet”;
  - nazwa dostępna licznika celu: „Cel: ożyw jeszcze N pól ziemi” / „Goal: revive N more soil tiles”, „Cel: do bukietu jeszcze N maków” / „Goal: N more poppies for the bouquet”;
  - nowość poziomu 6: „Kwiaty z kwitnących rabat trafiają do bukietu.” / „Flowers from blooming beds go into the bouquet.”;
  - nowość poziomu 7 (cegła): „Korzenie kwitnącej rabaty kruszą stary gruz.” / „Roots of a blooming bed break up old rubble.”;
  - nowość poziomu 9 (Kamień): to samo zdanie, a dalej „Kamień najpierw pęka.” / „A Stone cracks first.” (założenie Lidera: zostaje informacja, że Kamień kruszy się w dwóch krokach).
- Karta celu poziomu 1: nowy element `element.game.level-goal-card.story` ze zdaniem „Ten ogród jest zaniedbany. Posadź kwiaty, a ziemia ożyje.” / „This garden is neglected. Plant flowers and the soil will come back to life.” Karta zamyka się sama po 3,5 s (jak karta z nowością), bo jest więcej do przeczytania.
- Poprawka przy okazji: w poziomie „Stuknij, aby zacząć” chowało się pod dolną ramą karty celu — dolny odstęp karty 17 px.
- `probki.html`: wybór wariantów bez zmian, opis mówi o ożywianiu. Katalog: opisy celu i pola planszy.
- Migracje ID: brak. Nowe ID: `element.game.level-goal-card.story`. Stany bez zmian. Obrazy: bez wywołań generatora (kiełek, mech i korzonki to ręczne SVG).
- Pliki: `assets/bloomgrid-ui.js`, `assets/bloomgrid-levels.js`, `assets/bloomgrid.css`, `assets/fixtures.json`, `index.html`, `catalog.html`, `probki.html`, `prototype-manifest.json`, `README.md`, wersja zasobów `?v=r94`, `checksums.sha256`.

## r9.3 „Czerwona cegła” (2026-12-11)

- Rewizja bazowa: `r9.2`. Rewizja docelowa: `r9.3`.
- Wejście: ocena Tomasza 2026-12-11: „kamienie bardziej się odróżniają od ziemi, cegły się zlewają”.
- Cegła (`assets/levels/brick.svg`): ciemnoczerwone cegły (#D4463A → #6A120E) zamiast terakoty, jasnoszara fuga (#E9E4DA), obrys #2E0805 3,5 px. Kamień bez zmian.
- Migracje ID: brak. Stany bez zmian. Obrazy: bez wywołań generatora.
- Pliki: `assets/levels/brick.svg`, `assets/bloomgrid.css` i `assets/bloomgrid-levels.js` (adres z `?v=r93`), `prototype-manifest.json`, `README.md`, wersja zasobów `?v=r93`, `checksums.sha256`.

## r9.2 „Jasna ziemia i czytelne próbki” (2026-12-11)

- Rewizja bazowa: `r9.1`. Rewizja docelowa: `r9.2`.
- Wejście: uwaga Tomasza 2026-12-11 przy wyborze T-4: na `probki.html` trzy warianty wyglądały tak samo (po wczytaniu plansze miały tylko 2 zazielenione pola i dużo tej samej ziemi), a ziemia była podobna do pustego pola.
- Ziemia (`assets/levels/soil.svg`): jasna, ciepła, sypka ziemia — lekko wypukły kopczyk, gęste jasne i ciemne okruchy bez pasów, kamyczki; ok. 2× jaśniejsza niż puste pole. Adres obrazu z wersją `?v=r92b` w `assets/bloomgrid.css`.
- Nowy stan `game.level-greened-wide` (`default`): poziom 4, rzędy 1–4 i prawa połowa rzędów 5–6 zazielenione, kilka kafli na trawie i na ziemi.
- `probki.html`: po wczytaniu stan `game.level-greened-wide` (statycznie), „Odtwórz od zera” — `game.level-green-replay` (ruch); opis strony o poziomie 4.
- Migracje ID: brak. Obrazy: bez wywołań generatora.
- Pliki: `assets/levels/soil.svg`, `assets/bloomgrid.css`, `assets/fixtures.json`, `prototype-manifest.json`, `probki.html`, `README.md`, wersja zasobów `?v=r92`, `checksums.sha256`.

## r9.1 „Darń z kiełkiem” (2026-12-11)

- Rewizja bazowa: `r9` (przyjęta przez Reprezentanta produktu). Rewizja docelowa: `r9.1`.
- Wejście: decyzja Tomasza T-4 (2026-12-11, „C”): pole zazielenione to darń i mech z kiełkiem pośrodku pola.
- Zmiana: domyślny wariant powierzchni `data-grass` to `c` (było `a`); w `assets/bloomgrid.css` reguła domyślna wskazuje `levels/grass-c.svg`. Warianty A i B zostają na `probki.html` i w stanach z jawnym wariantem.
- Migracje ID: brak. Stany i targety bez zmian. Obrazy: bez wywołań generatora.
- Pliki: `assets/bloomgrid.css`, `index.html`, `prototype-manifest.json`, `README.md`, wersja zasobów `?v=r91`, `checksums.sha256`.

## r9 „Poziomy z celem” — etap 1, poziomy 1–10 (2026-12-11)

- Rewizja bazowa: `r8.7.4`. Rewizja docelowa: `r9` (manifest `revision_id` `r9`).
- Wejście: decyzje Reprezentanta produktu 2026-12-11 Q-N4-1…Q-N4-10 i tabela poziomów `tmp/product-representative/etap1-poziomy-1-10-2026-12-11.md`; decyzje Lidera: każde nasiono z worka w Rozkwicie = 1X (80), zapas Konewek (max 3) przechodzi między poziomami. Dopisane w trakcie (Reprezentant przez Lidera): karta poziomu na mapie z dopiskiem „Zapisana próba poziomu m zostanie usunięta”, bez potwierdzenia; pauza Wolnej grządki z „Zacznij od nowa” bez potwierdzenia; drugi kolor poziomu 8 to chaber; kwiat Rozkwitu może wyrosnąć także na zajętym polu.
- Migracje ID (`id_migrations`): `element.home.new-game` i `element.home.continue` → `element.home.free-garden`; `interaction.home.new-game` i `interaction.home.continue` → `interaction.home.free-garden`. Pozostałe ID bez zmian.
- Stany: 85 → 127 (42 nowe; scenariusze ekranu startowego dostały postęp poziomów, panel pauzy gry klasycznej ma przycisk „Zacznij od nowa”). Targety bez zmian (10). Obrazy: **bez wywołań generatora**; nowe grafiki to ręczne SVG w `assets/levels/` i istniejące rastry map ogrodów.

### Nowe ID

- Ekrany i komponenty: `screen.level-map`, `component.level-goal`, `component.level-goal-card`, `component.level-result`, `component.level-map`, `component.board-ground` (katalog).
- Ekran startowy: `element.home.play` / `interaction.home.play`, `element.home.free-garden` / `interaction.home.free-garden`.
- Gra:
  - cel i worek: `element.game.level-goal` (z `.counter`, `.item-<rodzaj|kolor>`, `.done`), `element.game.seed-bag`;
  - karta celu: `element.game.level-goal-card` (z `.level`, `.icon`, `.goal`, `.bag`, `.novelty`, `.backdrop`), `interaction.game.level-goal-card`;
  - wygrana: `element.game.level-win` (z `.garden`, `.rating`, `.score`, `.seeds`, `.next`, `.again`);
  - porażka: `element.game.level-fail` (z `.reason`, `.missing`, `.can-note`, `.again`, `.map`) z interakcjami `interaction.game.level-win.*` / `interaction.game.level-fail.*`;
  - pauza: `element.game.pause.restart` / `interaction.game.pause.restart`.
- Mapa poziomów:
  - `element.journey.map`, `.title`, `.home`, `.gardens`, `.garden-1…4`, `.level-1…10`, `.soon`, `.locked`;
  - `element.journey.level-card` (z `.rating`, `.goal`, `.saved-note`, `.play`, `.close`);
  - `element.journey.coming-soon` (z `.art`, `.text`, `.free`, `.close`);
  - interakcje `interaction.journey.*` odpowiadające przyciskom.

### Ekran startowy (Q-N4-1)

- `element.home.play` „Graj” z podpisem „Poziom n” (z zapisaną próbą „Poziom n · Kontynuuj”) — wejście do poziomu; `element.home.free-garden` „Wolna grządka” (z zapisem „Kontynuuj · wynik n”); `element.home.daily` bez zmian. Po poziomie 10 „Graj” znika, „Wolna grządka” jest przyciskiem głównym. Stuknięcie mapy podróży otwiera mapę poziomów.

### Mapa poziomów (Q-N4-9) — nowy ekran `screen.level-map`, `component.level-map`

- Mapa ogrodu (te same rastry co tło gry) z miejscami poziomów: ukończone złote z oceną kwiatami, bieżące zielone z ogrodnikiem, dalsze z kłódką i numerem (≥ 15 px). Zakładki `element.journey.garden-1…4`; ogrody 3–4 przygaszone, bez numerów, jedno „Wkrótce”. Ukończony poziom: karta `element.journey.level-card` (ocena, cel, „Graj”, z dopiskiem o zapisanej próbie innego poziomu); zamknięty: komunikat `element.journey.locked` „Najpierw ukończ poziom n”. Po poziomie 10: karta `element.journey.coming-soon` „Kolejne ogrody wkrótce”. Telefon w pionie: mapa na wysokość ekranu, przewijana w poziomie, kadr startowy na bieżącym miejscu.

### Gra w poziomie (Q-N4-2…Q-N4-5, Q-N4-7, Q-N4-8, Q-N4-10)

- Nagłówek: `component.level-goal` — licznik celu (zazielenienie, Pusta grządka, kolory) i worek nasion (`element.game.seed-bag`, ≤ 5 czerwony z pulsem; poziom 1 bez worka); wynik mniejszym wierszem. Etykieta „Poziom n · ogród”.
- Karta celu `component.level-goal-card` (2,5 s; z wierszem nowości 3,5 s w poziomach 3, 6, 7, 9; stuknięcie zamyka, ikona leci do licznika).
- Teren i przeszkody (`component.board-ground`): ziemia (zaorane grudki), zazielenienie po wyczyszczeniu linii (500 ms), cegła (terakota, 1 linia), Kamień (pęka po 1., kruszy się po 2. linii), plansza w kształcie (poziomy 3 i 10: pól poza kształtem nie ma, obrys w tej samej ramie).
- Koniec próby `component.level-result`: wygrana — „Gotowe!”, postój 800 ms, Rozkwit nasion (≤ 3 s, stuknięcie ×3, +80 za nasiono), karta z oceną kwiatami i „Dalej” (scena przejścia → karta celu następnego poziomu; po 10 → mapa z „Kolejne ogrody wkrótce”). Porażka — krok 1,5 s, panel „Prawie!” (≥ 50% celu) albo z przyczyną, brakująca część celu, „Jeszcze raz” i „Mapa”, dopisek o Konewce po 2. porażce z rzędu przy zapasie < 3.
- Pauza: `element.game.pause.restart` „Zacznij poziom od nowa” (nie liczy się jako porażka) i — decyzja dopisana — „Zacznij od nowa” w Wolnej grządce; bez potwierdzenia.

### Poprawki po odbiorze warunkowym Reprezentanta (B1–B5, N1–N5)

- **B1** (Q-N4-8): na planszy w kształcie (poziomy 3 i 10) rama idzie po obrysie kształtu, w tym samym pomarańczowym stylu. Prostokątnej ramy z obrazu tam nie ma (`[data-shape]`), a warstwa `BG.shapeLayer` składa obrys, listwę, wewnętrzną krawędź i ziemię skrzyni wokół istniejących pól. Listwa ma jeden gradient na całą planszę, bez szwów.
- **B2**: nowa ziemia jest wszędzie (jeden plik `soil.svg`). Strona próbek mówi spójnie „Poziom 2”, w opisie i na ekranach.
- **B3**: `stone.svg` i `stone-cracked.svg` przerysowane jako kamień polny na całe pole, jak cegła i kafel. Ma objętość (światło z lewej góry, cień z prawej dołu), ziarno i porost. Pęknięty ma rysę przez całe pole.
- **B4**: kwiaty oceny. Zdobyty: złoty i błyszczący (gradient jak na kaflach, połysk płatków, błysk). Niezdobyty: wyraźnie pusty, z przygaszonym przerywanym konturem bez wypełnienia. Ten sam wzór mają miejsca mapy.
- **B5**: tytuły kart końca mają 26 px (mac-wide 30 px, telefon w poziomie 24 px) i wagę tytułu. Działanie drugorzędne ma jeden styl: kremowy przycisk `secondary` („Jeszcze raz” na wygranej, „Mapa” na porażce).
- **N1**: numer zamkniętego miejsca na mapie ma 17 px, kwiaty pod ukończonym miejscem 24 px.
- **N2**: podtytuł mapy to „Poziomy 6–10”, bez nazwy ogrodu.
- **N3**: po poziomie 10 karta mapy podróży na ekranie startowym ma 5/5 kropek.
- **N4**: przyczyna porażki brzmi wszędzie „Worek nasion pusty” (krok końca, wiersz pod „Prawie!”, tytuł). Gdy przyczyna jest tytułem, wiersz się nie powtarza.
- **N5**: na iPhonie miejsca 6, 8 i 10 ogrodu 2 widać i da się je stuknąć po przewinięciu mapy (`tmp/r9/maptap.mjs`). Przy krawędziach mapy są wskazówki przewijania ‹ ›.

### Ziemia (poprawka przed odbiorem)

- `assets/levels/soil.svg` przerysowana: wilgotna, ciemna, sypka ziemia — drobne okruchy różnej wielkości po całym polu, bez pasów (dwa rzędy dużych grudek czytały się jak drewno), delikatne ukośne bruzdy jako cień, dwa kamyczki.
- `probki.html`: etykieta poziomu w ruchu „Odtwórz” pokazuje poziom 2 (wcześniej poziom liczony z wyniku gry klasycznej); worek 17 = worek poziomu 2 (30) minus 13 położonych klocków.

### Próbki T-4

- `probki.html`: ta sama chwila poziomu 2 w wariantach trawy A (trawa z kwiatkami), B (odsłonięty raster tła ogrodu), C (darń z kiełkiem), przełącznik A/B/C/wszystkie i „Odtwórz od zera” (ruch domykający rząd, pola zielenieją). Stany `game.level-greened`, `game.level-grass-b`, `game.level-grass-c`, `game.level-green-replay`.

### Założenia i ograniczenia

- Dźwięki nowych zdarzeń (zazielenienie, kruszenie, Rozkwit, wygrana poziomu) nie są w prototypie: synteza dźwięku istnieje tylko w pokazie (`showcase/`), którego ta rewizja nie zmienia.
- Wolna grządka używa dotychczasowych stanów gry klasycznej (z poziomami podróży co 800 punktów); ich uporządkowanie pod nowy podział — r9.1.
- Konewka podlewa tylko kafle kwiatów (nie przeszkody).
- Po poziomie 10 mapa podróży na ekranie startowym pokazuje ogród 2 z czterema złotymi i jedną białą kropką (pozycja poziomu 10), nie „wszystko ukończone” — do r9.1.
- Przejście „Dalej” i wejście do poziomu grają dotychczasowe sceny r8 (ogrodnik idzie, mgła się rozwiewa; ok. 14 s od „Dalej” do karty celu następnego poziomu w pomiarze `tmp/r9/play.mjs`) — tempo scen bez zmian w tej rewizji.
- Liczby worków to punkty startowe Reprezentanta; prosty bot (`tmp/r9/levels-check.cjs`) wygrywa poziomy 3, 4, 5, 9, 10 rzadko — strojenie worków symulacją należy do zadania aplikacji.

### Pliki

- Nowe: `assets/bloomgrid-levels.js`, `assets/levels/{soil,grass-a,grass-c,brick,stone,stone-cracked}.svg`, `probki.html`.
- Zmienione: `assets/bloomgrid-rules.js` (teren, przeszkody, kształt, worek, cel, poziomy 1–10), `assets/bloomgrid-ui.js` (pole z terenem, efekty zazielenienia i kruszenia, pauza z „Zacznij od nowa”), `assets/bloomgrid.css` (blok r9), `assets/fixtures.json`, `index.html`, `catalog.html`, `prototype-manifest.json`, `responsive-spec.md`, `README.md`, wersja zasobów `?v=r9`, `checksums.sha256`.

## r8.7.4 „Menu pod przełącznikami i krótka nazwa krainy” (2026-12-07)

- Rewizja bazowa: `r8.7.3` (przyjęta przez Reprezentanta produktu). Rewizja docelowa: `r8.7.4` (manifest `revision_id` `r8.7.4`).
- Wejście: decyzje Reprezentanta produktu 2026-12-07 (runda BLG-85): Q-1 A — na ekranie startowym w poziomie przy 852×340 przełączniki Muzyka i Efekty (y 12–56) zachodziły 3,9 px na „Kontynuuj” (od 52,1) w 5 stanach z „Kontynuuj”; warunek akceptacji — kropki krain wychodziły poza kartę mapy przy długiej nazwie krainy („Kraina Letniego Różanego Ogrodu”: wiersz 39,6 px poza kartą 300 px w poziomie i 11,6 px poza kartą 328 px na mobile-compact; pomiar `tmp/r874/overflow.mjs`, wynik `tmp/r874/overflow-r873.json`). Sposób poprawki kropek wybrał Lider (designer: internal).
- Migracje ID: brak (`id_migrations: []`). Stany i targety bez zmian (85 stanów, 10 targetów). Obrazy: **bez wywołań generatora**, bez nowych plików graficznych.

### Menu w poziomie nie wyżej niż 8 px pod przełącznikami

- `landscape`: kolumna menu ekranu startowego ma pełną wysokość treści, a menu stoi w niej wyśrodkowane, z górnym odstępem co najmniej 40 px (+ przerwa 12 px = 52 px od górnej krawędzi treści, czyli y ≥ 64 przy przełącznikach 12–56). 852×340 z „Kontynuuj”: menu 64–299,8 (było 52,1–287,9). Pozostałe stany i 852×393: przyciski bez zmian (pomiar `tmp/tasks/BLG-85/probe.mjs`, `tmp/r874/home-r873.json` → `home-r874.json`).

### Krótka nazwa krainy w karcie mapy

- `component.journey-map`: nazwa krainy w jednym wierszu z kropkami krain (czcionka maleje do 13 px, jak dotąd). O formie nazwy decyduje szerokość karty (poprawka Reprezentanta przy odbiorze, zasada „to samo wygląda tak samo”): gdy najdłuższy tytuł krainy w danym języku (`strings.land_titles`) nie mieści się nawet przy 13 px, karta pokazuje krótką nazwę (`strings.lands`, np. „Letni Różany Ogród”, „Wiosenna Łąka”, EN „Summer Rose Garden”) w każdej krainie i znów dopasowuje czcionkę. Dotyczy karty 300 px w poziomie i 328 px na mobile-compact; na szerszych kartach bez zmian. Po zmianie żaden wiersz karty nie wychodzi poza kartę na 110 pomiarach (10 targetów × 11 stanów `home.*`, `tmp/r874/overflow-r874.json`).
- Skutek: w Krainie Letniego Różanego Ogrodu w poziomie krótka nazwa ma 17 px zamiast 13 px, więc wiersz jest o 2,7 px wyższy; kolumna znaku i mapy 14,4–325,6 przy 852×340 (było 15,8–324,2), bez przewijania.

### Pliki

- `assets/bloomgrid.css` (kolumna menu `.bg-land`), `assets/bloomgrid-ui.js` (`BG.fitLine` zwraca, czy napis się mieści; karta mapy z krótką nazwą), `responsive-spec.md` (ekran startowy w poziomie), `catalog.html` (nagłówek, `component.journey-map` i `component.menu-button` — responsywność), `prototype-manifest.json` (`revision_id`), `README.md` (Raport kontroli r8.7.4), wersja zasobów `?v=r874` w `index.html`, `catalog.html`, `ogrod.html`, `podroz.html`, `checksums.sha256`.

## r8.7.3 „Szersza karta okna w poziomie” (2026-12-07)

- Rewizja bazowa: `r8.7.2` (przyjęta przez Reprezentanta produktu). Rewizja docelowa: `r8.7.3` (manifest `revision_id` `r8.7.3`).
- Wejście: decyzja Reprezentanta produktu 2026-12-07 (BLG-84, Q-1 wariant A): w poziomie po polsku przyciski panelu końca („Zagraj ponownie” 181,9 px + „Ekran startowy” 170,3 px + przerwa 10 px = 362,2 px) nie mieściły się w treści karty 380 px (344 px) — drugi przycisk dochodził do ramy (616,2 przy krawędzi 616). Etykiety przycisków nadal się nie łamią.
- Migracje ID: brak (`id_migrations: []`). Stany i targety bez zmian (85 stanów, 10 targetów). Obrazy: **bez wywołań generatora**, bez nowych plików graficznych.

### Karta okna w poziomie do 420 px

- `landscape` (`phone-landscape`, `phone-landscape-short`): karta `component.panel` (panel końca obu trybów, pauza, dialogi) do 420 px szerokości (było 380); samouczek Konewki bez zmian (680 px). Karta 216–636 px, treść 234–618 px, przyciski 234–421 i 431–618 px (równe, 187 px). Mniej łamań tekstu, więc część kart jest niższa (np. koniec gry klasycznej 852×340: 38,4–301,6, było 29,3–310,7); zasłona się nie przewija.
- Inne układy bez zmian (32 z 48 zmierzonych par okien i stanów paneli identyczne; `tmp/r873/probe-r872.json` → `probe-r873.json`).

### Pliki

- `assets/bloomgrid.css` (reguła r8.7.3 przy regułach r6 dla niskich okien), `responsive-spec.md` (panel końca i dialog), `catalog.html` (nagłówek, `component.panel` — responsywność), `prototype-manifest.json` (`revision_id`), `README.md` (Raport kontroli r8.7.3), wersja zasobów `?v=r873` w `index.html`, `catalog.html`, `ogrod.html`, `podroz.html`, `checksums.sha256`.

## r8.7.2 „Wynik i Konewka przy błędzie zapisu” (2026-12-04)

- Rewizja bazowa: `r8.7.1` (przyjęta przez Reprezentanta produktu, commit ab4b5ed). Rewizja docelowa: `r8.7.2` (manifest `revision_id` `r8.7.2`).
- Wejście: decyzje Reprezentanta produktu 2026-12-04 przekazane przez Lidera (powód: błąd zapisu może trwać całą grę na każdym oknie, Q201): (1) na każdym targecie, na którym komunikat błędu zapisu zasłania wynik, cyfry wyniku widoczne, pole dotyku „Spróbuj ponownie” ≥ 44 px, Q201 bez zmian; (2) stan łączony — błąd zapisu i brak ruchu z Konewkami (R-7.6) naraz: oba komunikaty widoczne, wynik widoczny, przyciski nagłówka wolne; nowy stan w manifeście.
- Migracje ID: brak (`id_migrations: []`). Nowe stany: `game.save-error-no-fit-with-cans` (`default`), `game.save-error-no-fit-with-cans.en` (`english`); 85 stanów, 10 targetów. Nowa wartość `data-place` komunikatu R-7.6: `can`, `can-below`. Obrazy: **bez wywołań generatora**, bez nowych plików graficznych.

### 1. Komunikat błędu zapisu na wszystkich 10 targetach

- Sprawdzone wszystkie targety (`tmp/r872/survey/`): komunikat zasłaniał wynik na `iphone-se`, `mobile-compact` i `phone-landscape` (wariant jednowierszowy na wierszu wyniku, r6). Na `mac-wide` (pod trójką), `iphone-standard`, `android-standard`, `mobile-large`, `tablet-narrow` (między planszą a trójką) wynik był widoczny — bez zmian.
- `iphone-se`, `mobile-compact`, `phone-landscape`: pas r8.7.1 w miejscu wiersza poziomu (iphone-se 59–95, cyfry 103–145; mobile-compact 107–143, cyfry 189,5–231,5; phone-landscape 96–132, cyfry 139,5–181,5); „Spróbuj ponownie” 32 px z polem dotyku 44 px od górnej krawędzi pasa w dół, przyciski nagłówka kończą się nad pasem.
- `BG.fitHeight`: `saveBand` = `saveOver` w każdym układzie telefonu w pionie (naturalny bez zapasu 76 px, ściśnięty, `phone-merged`) i `true` w każdym oknie w poziomie (było: tylko `phone-merged` i poziom niższy niż 352 px). Niskie okno szerokie bez zmian (poza targetami).

### 2. Stan łączony: błąd zapisu i brak ruchu z Konewkami

- Komunikat R-7.6 przy pigułce z Konewką, gdy na ekranie jest komunikat zapisu: `can` — po prawej od pigułki w pasku Podlewania, 13 px w 2 wierszach (telefony w pionie i w poziomie; było: nad trójką, gdzie na iphone-standard, android-standard, mobile-large, tablet-narrow trafiał na komunikat zapisu, albo w miejscu karty, gdzie zasłaniał wynik); `can-below` — w `phone-merged` 1 px pod pigułką i cyframi wyniku, na szerokość treści, 12 px w jednym wierszu (375×548: 138–154, pola od 156; było: wiersz poziomu pod pasem zapisu). mac-wide bez zmian (zapis pod trójką, R-7.6 nad trójką).
- Po udanym „Spróbuj ponownie” R-7.6 wraca na swoje zwykłe miejsce (`tray`, `card`, `level-row`). Konewka chowa i przywraca R-7.6 jak w r8.4.

### Pliki

- `assets/bloomgrid-ui.js` (`saveBand`), `index.html` (`placeStep`: `can`, `can-below`; ponowienie przelicza miejsce R-7.6), `assets/bloomgrid.css` (blok r8.7.2 w sekcji r8.7), `assets/fixtures.json` (scenariusz `game.save-error-no-fit-with-cans` w `default` i `english`), `prototype-manifest.json`, `responsive-spec.md` (sekcja „r8.7.2”), `catalog.html` (nagłówek, `component.alert`, `component.no-moves-step`, plan stanów), `README.md` (Raport kontroli r8.7.2, wynik capture r8.7.1), wersja zasobów `?v=r872` w `index.html`, `catalog.html`, `ogrod.html`, `podroz.html`, `checksums.sha256`.

## r8.7.1 „Wynik przy błędzie zapisu” (2026-12-04)

- Rewizja bazowa: `r8.7` (przyjęta przez Reprezentanta produktu z odstępstwem A — tabliczka R-7.6 w wierszu poziomu). Rewizja docelowa: `r8.7.1` (manifest `revision_id` `r8.7.1`).
- Wejście: decyzja Reprezentanta produktu 2026-12-04 przekazana przez Lidera — odstępstwo B r8.7 (komunikat błędu zapisu zasłaniał wynik w `phone-merged`) wraca, bo błąd zapisu potrafi trwać całą grę (tryb prywatny, Q201), więc gracz nie może grać bez wyniku. Rezultat: (1) cyfry wyniku widoczne w czasie błędu zapisu w `phone-merged` i `phone-landscape-short`; (2) „Spróbuj ponownie” z polem dotyku ≥ 44 px; (3) Q201 bez zmian — komunikat nigdy nie zasłania przycisków nagłówka, planszy ani trójki. Zakres: tylko stan błędu zapisu w tych dwóch układach.
- Migracje ID: brak (`id_migrations: []`). Stany i targety bez zmian (83 stany, 10 targetów). Obrazy: **bez wywołań generatora**, bez nowych plików graficznych.

### Komunikat błędu zapisu w `phone-merged` i `phone-landscape-short`

- Miejsce: pas 36 px **w miejscu wiersza poziomu** (kierunek Reprezentanta, jak tabliczka R-7.6), od górnej krawędzi wiersza, na jego szerokość — 375×548: 16–359 × 52–88 px (w r8.7 pas 46 px, 52–98, wynik ukryty); 852×340: 399,5–779,5 × 69–105 px (w r8.7 komunikat na wierszu wyniku zasłaniał wynik). Nad rośliną Podlewania (z-index 11).
- Wiersz poziomu i etykieta „Wynik” schowane na czas komunikatu; **cyfry wyniku widoczne** 8 px pod pasem (375×548: 96–138; 852×340: 113–155), tabliczka wyniku od 4 px nad cyframi. Dopasowanie cyfr `phone-merged` (40 → 28 px) bez zmian.
- „Spróbuj ponownie”: przycisk 32 px (tekst 14 px), **pole dotyku 44 px** od górnej krawędzi pasa w dół (2 px nad przyciskiem, 10 px pod nim, na szerokość przycisku). Nad pasem przyciski nagłówka (do 50 px / do 63 px) — pole dotyku na nie nie wchodzi; pod pasem tylko cyfry wyniku (bez akcji).
- Po udanym ponowieniu pas znika, wiersz poziomu i etykieta „Wynik” wracają.
- `BG.fitHeight`: nowe pole `saveBand` (`phone-merged`; `landscape` niższy niż 352 px). Inne okna z wariantem jednowierszowym bez zmian (`iphone-se`, `phone-landscape` 852×393: komunikat na wierszu wyniku, r6).
- Pliki: `index.html` (`placeSave`, `data-save-band`), `assets/bloomgrid-ui.js` (`saveBand`), `assets/bloomgrid.css` (blok r8.7.1 w sekcji r8.7), `responsive-spec.md` („Niskie okna (r8.7)”, komunikat błędu zapisu), `catalog.html` (`component.alert`, nagłówek), `README.md` (Raport kontroli r8.7.1 i wynik capture r8.7), `prototype-manifest.json` (`revision_id`), wersja zasobów `?v=r871` w `index.html`, `catalog.html`, `ogrod.html`, `podroz.html`, `checksums.sha256`.

## r8.7 „Niskie okna” (2026-12-04)

- Rewizja bazowa: `r8.6` (zaakceptowana). Rewizja docelowa: `r8.7` (manifest `revision_id` `r8.7`).
- Wejście: brief Lidera `BLG-DESIGNER-BRIEF-r8.7.md` (decyzja Reprezentanta produktu 2026-12-04, runda BLG-20 Q-A) i uzupełnienie Lidera po BLG-20 (commit 794383a: aplikacja ma `BG.fitHeight` r8.6 dla `phone`; komunikat R-7.6 na iphone-se w miejscu karty). Cel: każdy ekran mieści się bez przewijania do 375×548 w pionie i 852×340 w poziomie (Q177, Q181), bez wymyślania układów w aplikacji (Q349, Q542).
- Migracje ID: brak (`id_migrations: []`). Publiczne ID bez zmian znaczenia. Obrazy: **bez wywołań generatora**, bez nowych plików graficznych.
- Wygląd w oknach naturalnych bez zmian. Jedyna zmiana widoczna na dotychczasowym targecie: samouczek Konewki na `phone-landscape` 852×393 (w r8.6 wychodził poza ekran; punkt 6).

### 1. Nowe targety (10; było 8)

- `phone-short` 375×548 — telefon w pionie, dotyk, widoczny obszar iPhone SE w Safari z paskami; układ `phone-merged`.
- `phone-landscape-short` 852×340 — telefon w poziomie z paskami Safari; układ `landscape`. Osobny target, nie wariant okna stanu: standard paczki wiąże rozmiar `element.product-work-surface` z `targets[].width × height`, więc stan z innym oknem na `phone-landscape` miałby anchor innego rozmiaru niż target.
- Oba targety obejmują wszystkie stany paczki (bez `target_ids`), więc capture sprawdza każdy ekran na granicy Q181. Lider dopisuje je do `process/capture-targets.json` produktu.

### 2. `phone-merged`: pigułka Podlewania z przyciskiem Konewki w wierszu wyniku

- Wiersz wyniku na szerokość treści: po lewej `component.combo-badge` `with-can` w wariancie zwartym (roślina 38×42, krople w kolumnie, strzałka, przycisk Konewki `element.game.watering-can` w rozmiarze jak na innych targetach, 26 px × ok. 66 px), lewą krawędzią pod przyciskiem domu; po prawej `element.game.score` wyrównany do prawej (tabliczka do prawej krawędzi treści). W r8.6 pigułka z Konewką (138 px) zachodziła na wynik wyśrodkowany nad planszą.
- Cyfry wyniku 40 px maleją do najwyżej 28 px, gdy wynik nie mieści się po prawej od pigułki (zmierzone: do „59 200” 40 px; „9 999 999” 33 px, 166 px); wiersz ma stałą wysokość, plansza nie skacze.
- `BG.fitHeight`: arytmetyka bez zmian (375×548 mieści się dokładnie: 4 + 48 + 24 + 4 + 58 + 12 + 295 + 8 + 91 + 4); dopisany opis wiersza i granicy `phone-merged` (548–591 px przy 375 px) oraz pole `panelTight` dla telefonu w poziomie (punkt 7).
- Poprawka: reguły zwartego Podlewania `phone-merged` obejmują tylko pigułkę w grze (`.bg-play`) — w r8.6 pigułka samouczka i krople wiersza kropelek panelu końca też dostawały krople w kolumnie.

### 3. Karta ruchu w `phone-merged` i `landscape` — położenie obowiązujące (Q348, Q349)

- Zdania „tymczasowo, BLG-20” zastąpione treścią obowiązującą: `responsive-spec.md` (akapit r7.3, „Karta ruchu”), `catalog.html` (`component.combo-badge` „Wygląd” i „Responsywność”, `component.move-card` „Responsywność”), komentarz w `assets/bloomgrid.css`.
- `phone-merged`: linia odniesienia — górna krawędź wiersza wyniku; nad nią 70 px, więc karta zawsze stoi od górnej krawędzi nagłówka w dół (375×548: 4–108 px, najwyższa 4–120,7), zachodzi na górę pigułki, nie na planszę. `landscape`: linia — górna krawędź paska Podlewania w kolumnie (852×340: 49–153, najwyższa 36–153; pigułka od 166, trójka od 207).

### 4. Komunikat R-7.6 w `phone-merged` (`component.no-moves-step` `with-cans`)

- W miejscu karty nad linią odniesienia; to miejsce jest w `phone-merged` tylko wierszem poziomu, więc nowy wariant wąski (`data-place="level-row"` na `element.game.no-fit-cans.message`): 24 px dokładnie w wierszu poziomu (52–76 px), tekst 14 px w jednym wierszu, ikona 22×16; etykieta poziomu pod nim ukryta. Nie zasłania przycisków nagłówka, pigułki z Konewką, pól ani trójki; wynik widoczny. Czeka na koniec kolejki kart (r8.4). Telefon w poziomie przy 852×340: w miejscu karty jak w r8.4. Wartości `data-place`: `tray`, `card`, nowa `level-row`.

### 5. Komunikat błędu zapisu w `phone-merged` (Q201)

- Wiersz wyniku ma teraz przycisk Konewki (R-7.5), więc komunikat jednowierszowy leży w pasie 46 px od górnej krawędzi wiersza poziomu (375×548: 52–98 px) nad pigułką, na szerokość treści, z przyciskiem „Spróbuj ponownie” 40 px; wynik pod nim ukryty i wraca po ponowieniu. W r8.6 komunikat zasłaniał pigułkę, a roślina wystawała nad nim.
- Poprawka w `index.html`: „Spróbuj ponownie” w wariancie jednowierszowym usuwa komunikat (w r8.6 odwołanie do wyzerowanej zmiennej dawało błąd w `user_preview` na niskich oknach).

### 6. Samouczek Konewki w poziomie

- `landscape` (852×393 i 852×340): karta do 680 px w dwóch kolumnach — tytuł, podpis i przyciski w kolumnie po lewej, pigułka obok planszy 4×4 po prawej. W r8.6 karta jednokolumnowa miała 442 px wysokości i wychodziła poza ekran na `phone-landscape`.

### 7. Panele przy 852×340

- Powierzchnia ma `data-panel="tight"`, gdy telefon w poziomie jest niższy niż 352 px: przerwy 5 px, padding 10 / 18 px, wynik panelu 44 px. Koniec wyzwania z nowym rekordem dnia: 22–318 px (w r8.6 wychodził 4 px poza ekran). Wyższe okna bez zmian.

### 8. Ekrany poza grą przy 375×548 (bez zmian wyglądu, zmierzone)

- Ekran startowy: karta mapy kurczy się przed przyciskami menu, ostatni przycisk 4 px nad dolną krawędzią; panele końca, pauza i samouczek mieszczą się w ekranie (najwyższy panel 64–484 px). Dialog wyjścia nie istnieje od r8.5 (Q544) — jego miejsce zajmuje pauza.

### 9. Stany (83; było 79)

- Nowe (wszystkie targety): `game.move-card-longest` (karta punktów z najdłuższym rozbiciem: „Pusta grządka!” / „+21 600” / „5 linii naraz · Kolorowa rabata +720 · Pusta grządka +14 400”), `game.journey-level-35`, `game.journey-level-35.en` („Level 35 · Hydrangea fountain”), `game.journey-level-75` („Poziom 75 · Ostrokrzewowy dziedziniec”).
- Zmienione: każdy stan dostaje dwa nowe targety; w stanach `screen.game` na `phone-short` zmienia się położenie wyniku, a w `game.no-fit-with-cans*` i `game.save-error` położenie komunikatu (punkty 2, 4, 5). `game.can-tutorial*` na `phone-landscape` — punkt 6.
- Pary stan × target: 821 (82 stany × 10 targetów + `game.dragging-under-card` tylko na `iphone-se`).

### Pliki

- `prototype-manifest.json` (targety, stany, `revision_id`), `index.html` (wynik w `phone-merged`, komunikaty R-7.6 i zapisu, `data-panel`), `assets/bloomgrid-ui.js` (`BG.fitHeight`: opis i `panelTight`), `assets/bloomgrid.css` (blok r8.7, zawężenie reguł zwartego Podlewania), `assets/fixtures.json` (4 scenariusze), `catalog.html`, `responsive-spec.md` (sekcja r8.7), `README.md`; wersja `?v=r87` przy stylach i skryptach `index.html`, `catalog.html`, `ogrod.html`, `podroz.html`.

## r8.6 „Nieaktywna pauza” (2026-12-04)

- Rewizja bazowa: `r8.5` (zaakceptowana). Rewizja docelowa: `r8.6` (manifest `revision_id` `r8.6`).
- Wejście: brief Lidera `BLG-DESIGNER-BRIEF-r8.6.md`; decyzje Reprezentanta Q549, Q559, Q563. Powód: pauza nie może zasłonić chwil sukcesu (karty komunikatów, karta poziomu, „Nowy rekord dnia!” z fanfarą).
- Migracje ID: brak (`id_migrations: []`). Obrazy: **bez wywołań generatora**, bez nowych plików graficznych.

### 1. Stan „nieaktywny” `component.icon-button`, wariant `pause`

- Nowy stan interakcji (tylko wariant `pause`): atrybuty `disabled` i `aria-disabled="true"`; wygląd jak przycisk Konewki przy zapasie 0 — szarość 85%, krycie 55%, kursor zwykły; bez hover i pressed; stuknięcie nic nie robi i nie gra efektu. Bez podpisu „dlaczego” (świadomy wyjątek Reprezentanta). Powrót do aktywnej bez animacji. Rozmiar i położenie bez zmian.
- Katalog: sekcja `component.icon-button` — tytuł „Przycisk ikony — wyjście i pauza”, wariant `pause` w „Warianty”, tabela „Stany interakcji” (było „Brak disabled/busy”) z wierszem „nieaktywny” i jego użyciem tylko w wariancie `pause`; dwa nowe okazy: `pause` (aktywna) i `pause — nieaktywna` (`catalog.icon-button.pause`, `catalog.icon-button.pause-disabled`). `component.panel`: wiersz interakcji `element.game.pause` z dopiskiem o nieaktywnej pauzie, stan `game.pause-disabled`. Plan stanów: nowy wiersz.

### 2. Kiedy pauza jest nieaktywna (kontrakt `element.game.pause`)

- Nieaktywna (poprawka Reprezentanta Q565): od położenia klocka, po którym przychodzi karta komunikatu (punkty i pochwały, kropelki, Pełne podlanie, Nowy rekord dnia, Nowy poziom — także karta poziomu bez czyszczenia linii), pauza Pustej grządki albo koniec gry — do końca kolejki kart (razem ze sceną przejścia poziomu, która należy do kroku „Nowy poziom”) oraz w kroku końca i panelu końca (także gdy koniec gry daje ostatnie podlanie Konewką). Położenie klocka bez karty: pauza zostaje aktywna przez całe osiadanie, rozkwit i błysk (Q565: duża pigułka migająca na szaro przy każdym ruchu łamie zasadę „domyślne jest ciche”). Dom (`element.game.exit`) zawsze aktywny.
- Pierwsza wersja r8.6 (przed Q565) blokowała pauzę także w czasie animacji każdego ruchu bez karty; usunięte.
- Decyzja Designera przyjęta przez Lidera: podlanie pola Konewką, które nie kończy gry, pauzy nie blokuje (to nie ruch klockiem i nie ma karty); scena wejścia do poziomu (`game.level-entry`) też nie — brief jej nie wymienia (pauza była w niej i jest dalej bez skutku, jak przed r8.6).
- `data-expected-effect` `interaction.game.pause`: dopisany warunek nieaktywności i „stuknięcie nieaktywnej pauzy: brak skutku, brak efektu”.

### 3. Stany (79; było 78)

- Nowy: `game.pause-disabled` — gra klasyczna z kartą „Świetnie!” (ruch jak `game.praise-great`, stała klatka bez odtwarzania), pauza nieaktywna, dom aktywny; w user_preview karta znika po swoim czasie i pauza wraca do aktywnej (wtedy otwiera panel).
- Zmienione (pauza nieaktywna w stałej klatce): `game.line-clear`, `game.color-bonus`, `game.combo`, `game.combo-color`, `game.praise-great`, `game.praise-wonderful`, `game.praise-amazing`, `game.praise-paradise`, `game.flower-bed`, `game.level-up`, `game.level-up-praise`, `game.empty-garden`, `game.empty-garden-level-up`, `game.queue-points`, `game.queue-drops`, `game.queue-level`, `game.move-card-record`, `game.full-watering`, `game.full-watering.en`, `game.full-watering-max`, `game.dragging-under-card` (karta komunikatu); `game.no-moves-classic`, `game.no-moves-classic.en`, `game.no-moves-daily` (krok końca); `game.over-classic`, `game.over-classic.en`, `game.over-classic-near-level`, `game.over-daily`, `game.over-daily.en`, `game.over-daily-new-record`, `game.over-daily-new-record.en`, `game.over-daily-tied`, `game.over-daily-new-day` (panel końca); `game.level-transition`, `game.garden-end`, `game.land-change` (scena przejścia poziomu) — 36 stanów, z nowym 37 z nieaktywną pauzą.
- Pozostałe stany gry: pauza aktywna jak w r8.5.

### Pliki

- `index.html` (stan pauzy z gry, kroku i panelu końca), `assets/bloomgrid-ui.js` (`BG.iconButton` z `disabled`, `BG.iconButtonDisabled`, `game.locked` w `BG.play`), `assets/bloomgrid.css` (`.bg-icon-btn:disabled`), `assets/fixtures.json` (scenariusz `game.pause-disabled`), `prototype-manifest.json`, `catalog.html`, `responsive-spec.md` (sekcja r8.6), `README.md`, `pokaz.html` (pokaz czeka, aż pauza znów jest aktywna, zanim ją stuknie); wersja `?v=r86` przy stylach i skryptach `index.html`, `catalog.html`, `ogrod.html`, `podroz.html`.

## r8.5 „Rekord tylko w wyzwaniu dnia” (2026-12-04)

- Rewizja bazowa: `r8.4` (zaakceptowana). Rewizja docelowa: `r8.5` (manifest `revision_id` `r8.5`).
- Wejście: brief Lidera `BLG-DESIGNER-BRIEF-r8.5.md` i dopisek Lidera z 2026-12-04; decyzje Reprezentanta Q535 (a) i (b), Q542, Q544. Powód (Tomasz, 2026-12-02): nowa gra klasyczna zaczyna się od progu najwyższego poziomu, więc rekord liczony z wynikiem startowym pada prawie w każdej grze i dubluje postęp poziomów; rekord ma sens tylko w wyzwaniu dnia.
- Migracje ID: brak (`id_migrations: []`). `element.game.over.record-gap` zostaje w wyzwaniu dnia z tym samym znaczeniem, więc droga do poziomu dostała **nowe** ID (`element.game.over.level-gap`), a nie migrację.
- Obrazy: **bez wywołań generatora**, bez nowych plików graficznych. Usunięty `assets/img/btn-danger.webp` (wpis w `assets/img/derived.json` też; oryginał `assets/generated/ui-kit.png` zostaje).
- Do pokazania Tomaszowi przy odbiorze (warunek Q542): nagłówek gry klasycznej (punkt 1), panel końca gry klasycznej (punkt 2), wiersz „Nowa gra” na ekranie startowym (punkt 3), „Nowy rekord dnia!” na karcie i panelu (punkt 4), brak dialogu wyjścia z wyzwania (punkt 5).

### 1. Gra klasyczna bez rekordu w nagłówku (Q535 a)

- `element.game.record` (`component.score-display`, wariant `record`) występuje tylko w wyzwaniu dnia („Rekord dnia”, jak w r8.4). W stanach gry klasycznej go nie ma.
- Miejsce po rekordzie (decyzja układu Designera): para przełączników „Muzyka” / „Efekty” (`element.game.music`, `element.game.sound`) przechodzi z lewej grupy do prawego rogu nagłówka (nowy kontener `.bg-head-right`, prawa kolumna siatki nagłówka), prawą krawędzią na prawej krawędzi treści — na mac-wide na prawej krawędzi kolumny trójki, tam gdzie stał rekord (siatka Q112). To ten sam róg, w którym para stoi na ekranie startowym. Lewa grupa: dom i pauza. Wyzwanie dnia bez zmian (dom, pauza, dźwięk po lewej; rekord dnia po prawej). ID, rozmiary i kontrakty przełączników bez zmian; zmienia się tylko ich położenie w grze klasycznej.

### 2. Panel końca gry klasycznej: „Do poziomu n+1 brakuje N” (Q535 a)

- Usunięte z panelu gry klasycznej: wiersz rekordu (`element.game.over.record`), plakietka „Nowy rekord!” (`element.game.over.new-record`), „Rekord wyrównany” i „Do rekordu zabrakło N” (`element.game.over.record-gap`) oraz deszcz płatków na panelu.
- Nowy wiersz `element.game.over.level-gap` (`data-variant="level"`) w miejscu różnicy do rekordu, bezpośrednio pod wynikiem: „Do poziomu {n+1} brakuje {N}” / „{N} to level {n+1}”, gdzie n = poziom osiągnięty w tej grze (R-2.11), N = 800 × n − wynik (zawsze 80–800, bo wynik jest wielokrotnością 80), grupowanie cyfr jak R-2.5. Ten sam wiersz co różnica do rekordu dnia (klasa `.bg-over-gap`, 16 px / 800 `#2A1C10`) — jeden element, inny wariant i ID. Pod nim bez zmian „Poziom n · ogród”, kraina i kropelki, więc układ nie ma dziury (panel jest o jeden wiersz niższy niż w r8.4).
- Teksty fixture: nowy `over_level_gap` („Do poziomu {n} brakuje {d}” / „{d} to level {n}”).
- Stany: `game.over-classic` i `game.over-classic.en` pokazują duże N („Do poziomu 7 brakuje 720”); **usunięte** `game.over-classic-new-record` i `game.over-classic-tied` (tracą sens); **nowy** `game.over-classic-near-level` — małe N (wynik 4720, „Do poziomu 7 brakuje 80”). Decyzja Designera: jeden nowy stan zamiast dwóch, bo duże N pokazuje już `game.over-classic`.
- Dane: scenariusze gry klasycznej z panelem (`over`) nie mają pól `record` i `newRecord`; `records.classic` w scenariuszach zostaje jako niewidoczny zapis danych (brief: zapis rekordu klasycznego zostaje) — prototyp liczy z niego tylko poziom nowej gry po „Zagraj ponownie” (Q418), jak w r8.4.

### 3. Ekran startowy bez rekordu gry klasycznej (Q535 a)

- Wiersz informacji przycisku „Nowa gra” (`element.home.new-game`, `component.menu-button`) zamiast „Rekord 18 420” mówi, od którego poziomu zacznie się nowa gra: „Od poziomu {n}” / „From level {n}” (n = najwyższy osiągnięty poziom, Q418; `home.first-run` — „Od poziomu 1”). Decyzja układu Designera: przyciski menu zostają tej samej wysokości (dwa wiersze), a wiersz pokazuje przebytą drogę zamiast rekordu. Dotyczy wszystkich stanów `home.*`. Teksty fixture: usunięty `meta_record`, nowy `meta_new_level`. „Wyzwanie dnia” bez zmian („Rekord dnia 2980”).
- Kontrakt `interaction.home.new-game`: bez dopisku „rekord bez zmian”.

### 4. Wyzwanie dnia: „Nowy rekord dnia!” / „New daily best!” (Q535 b, Q115)

- Tekst `new_record`: „Nowy rekord dnia!” / „New daily best!” (było „Nowy rekord!” / „New best!”) — na karcie komunikatu (`element.game.new-record`, karta 7) i na plakietce panelu (`element.game.over.new-record`). Etykieta „Rekord dnia” / „Today's best”, „Do rekordu zabrakło N” i „Rekord wyrównany” bez zmian.
- Karta rekordu tylko w wyzwaniu dnia, przy rekordzie dnia sprzed podejścia > 0 (Q352, R-2.13); w grze klasycznej nie ma jej nigdy. `game.move-card-record` jest teraz wyzwaniem dnia (było: gra klasyczna): rekord dnia 4700, ruch 4640 → 4880, karta „Nowy rekord dnia!” / 4880; bez karty poziomu (wyzwanie nie ma poziomów).
- Czas karty 7 co najmniej 3000 ms, jak karty 4, 8 i 9 (R-2.13: karta rekordu dnia, Q536.2, Q537.3; w r8.4 2000 ms) — `BG.cardMs`, `data-duration-ms`.
- Nowe stany panelu wyzwania: `game.over-daily-new-record` i `game.over-daily-new-record.en` (wynik 3280 > rekord dnia 2980: plakietka, „Rekord dnia 3280”, na żywo deszcz płatków), `game.over-daily-tied` (wynik 2960 = rekord dnia 2960: „Rekord wyrównany”). Zachowanie wyzwania bez zmian.

### 5. Dialog „Zakończyć podejście?” usunięty (Q544, dopisek Lidera)

- Wyjście i „Ekran główny” w pauzie wyzwania dnia od r8.1 prowadzą na ekran startowy bez pytania (podejście zapisane); dialog nie był już osiągalny. Usunięte: stan `game.daily-exit-confirm`, komponent `component.dialog` (`BG.dialog`, sekcja katalogu), elementy `element.game.confirm`, `element.game.confirm.keep`, `element.game.confirm.end` (oraz atrybuty `id` tytułu i treści `element.game.confirm.title` / `.body`, które nie były publicznymi ID), interakcje `interaction.game.confirm.keep`, `interaction.game.confirm.end`, teksty `confirm_title`, `confirm_body`, `confirm_keep`, `confirm_end`.
- Wariant `danger` przycisku `component.button` (jedyne użycie: „Zakończ” w dialogu) usunięty razem z obrazem `btn-danger.webp` i regułami CSS.
- Poprawiony kontrakt `interaction.game.pause.home` w wyzwaniu dnia: „navigate home.daily-in-progress bez pytania” (był nieaktualny opis z r8 „open component.dialog”).

### 6. Katalog `component.piece-tray` (zaległość BLG-42)

- Sprawdzone: opis pustego slotu, okazy pustych slotów i `slot_empty_sr` usunięte w r8.4 (katalog i fixture bez `slot_empty_sr`). Zostały dwa resztkowe opisy poza sekcją trójki — poprawione: kontrakt „puszczenie tam, gdzie się mieści” w `component.piece` („slot pusty; po trzecim klocku nowa trójka” → na miejsce klocka od razu wjeżdża nowy, slot nigdy nie jest pusty; brak ruchu z Konewkami albo krok końca) i opis stanu `game.no-moves-daily` w planie stanów („jeden slot pusty” → trójka pełna).

### Katalog

- `component.score-display` (wariant `record` tylko w wyzwaniu dnia, okaz `catalog.record.classic` usunięty), `component.menu-button` („Od poziomu n”), `component.game-over-panel` (parametry classic/daily, nowa kolejność wierszy, okazy: classic duże i małe N, daily z różnicą, wyrównany, nowy rekord dnia z deszczem, new-available; usunięte okazy classic tied i classic new record), `component.move-card` (karta 7 tylko wyzwanie dnia, okaz 4880), `component.sound-toggle` (położenie w nagłówku gry klasycznej), `component.icon-button` (wyjście z wyzwania bez dialogu), `component.button` (bez `danger`), `component.panel`, mapa użycia (`#reuse`: score-display, sound-toggle, wiersz różnicy panelu), plan stanów. Sekcja `component.dialog` usunięta (34 sekcje).

- Poprawki tekstu katalogu przy okazji (kontrola znalazła „undefined” z r8): opis kart w `component.move-card` i stanu `game.full-watering` odwoływał się do usuniętego w r8 tekstu `card_full_sub`, a `component.level-label` do nieistniejącego `card_level` — teraz teksty karty 9 i „Nowy poziom! 3”.

### Stany (78; było 77)

- Nowe (4): `game.over-classic-near-level`, `game.over-daily-new-record`, `game.over-daily-new-record.en`, `game.over-daily-tied`.
- Usunięte (3): `game.over-classic-new-record`, `game.over-classic-tied`, `game.daily-exit-confirm`.
- Zmienione: wszystkie `game.*` gry klasycznej (nagłówek bez rekordu, dźwięk po prawej), `game.over-classic`, `game.over-classic.en` (panel bez rekordu, z drogą do poziomu), `home.*` (wiersz „Nowa gra”), `game.move-card-record` (wyzwanie dnia, „Nowy rekord dnia!”).
- ID: nowe `element.game.over.level-gap`; usunięte `element.game.confirm`, `element.game.confirm.keep`, `element.game.confirm.end`, `interaction.game.confirm.keep`, `interaction.game.confirm.end`, komponent `component.dialog`, wariant `component.button` `danger` (okaz katalogu `catalog.button.danger`); `element.game.record`, `element.game.over.record`, `.record-gap`, `.new-record`, `element.game.new-record` — tylko w wyzwaniu dnia (znaczenie: rekord dnia).

### Pliki

- `index.html`, `assets/bloomgrid-ui.js`, `assets/bloomgrid.css` (`.bg-head-right`, bez `danger`), `assets/fixtures.json`, `assets/img/derived.json`, `catalog.html`, `prototype-manifest.json`, `responsive-spec.md` (sekcja r8.5), `README.md`; wersja `?v=r85` przy stylach i skryptach `index.html`, `catalog.html`, `ogrod.html`, `podroz.html` (pamięć podręczna przeglądarki).
- Do aktualizacji przez Lidera poza prototypem (nie zmieniam): wymagania, które dalej mówią o rekordzie trybu klasycznego — R-3.1 (ekran startowy pokazuje rekord trybu klasycznego), R-3.4 (panel z rekordem trybu), R-3.5 (pytanie przy wyjściu z wyzwania), R-2.13/R-2.14 („Nowy rekord!” / „New best!”), test_design R-1.x z `element.game.record` w grze klasycznej.

## r8.4 „Konewka: brak ruchu z Konewkami” (2026-11-29)

- Rewizja bazowa: `r8.3` (zaakceptowana). Rewizja docelowa: `r8.4`; manifest ma teraz `revision_id` `r8.4` (r8.1–r8.3 zostawiały w manifeście `r8`).
- Wejście: brief Lidera `BLG-DESIGNER-BRIEF-r8.4.md`; decyzje Reprezentanta Q469 (gra mówi, co zrobić, gdy nic się nie mieści, a są Konewki), Q470 B (Konewki od 0 w każdej grze), Q477 (ten stan rozstrzyga prototyp).
- Migracje ID: brak (`id_migrations: []`). Obrazy: **bez wywołań generatora**, bez nowych plików graficznych (ikona Konewki to istniejący `component.watering-can-icon`).

### Nowy stan: brak ruchu z Konewkami

- `game.no-fit-with-cans` i `game.no-fit-with-cans.en`: gra klasyczna, żaden klocek trójki się nie mieści (kwadrat 2×2, linia 5, kwadrat 3×3), Konewki ×1. Plansza z jednym polem (wiersz 6, kolumna 4), którego podlanie daje miejsce kwadratowi 2×2 — w user_preview widać oba zakończenia: właściwe pole → gra dalej, inne pole → krok końca gry i panel.
- Komunikat w **tym samym komponencie** co krok końca: `component.no-moves-step`, nowy wariant `with-cans` (`data-variant`), nowe ID `element.game.no-fit-cans` (warstwa, bez interakcji) i `element.game.no-fit-cans.message` (`role="status"`, `aria-live="polite"`). Tekst: „Brak miejsca — użyj Konewki” / „No room — use a watering can” (nowy tekst `no_fit_cans`), z ikoną Konewki po ostatnim słowie; tabliczka z niebieską obwódką (pomoc pod ręką, nie koniec gry). Krótszy niż „Żaden klocek się nie mieści — użyj Konewki” z briefu, bo ten zawijał się w 2 wiersze na każdym telefonie i zasłaniał dolny rząd pól — teraz jeden wiersz na każdym targecie, w tonie kroku końca („Nie ma już miejsca na żaden klocek”).
- Położenie: nad trójką jak krok końca (mac-wide, tablet-narrow, telefony w pionie); gdzie tabliczka nie mieści się między polami a trójką (iphone-se) albo pasek z pigułką stoi tuż nad trójką (phone-landscape) — w miejscu karty komunikatu, wynik pod nią ukryty jak pod kartą. Komunikat nigdy nie zasłania pól planszy, pigułki z Konewką ani trójki; pasek zostaje widoczny.
- Trójka: klocki w wariancie `no-fit` jak w kroku końca (oznaczenie także poza końcem gry — drugi wyjątek od Q26), bez zasłony i bez panelu; plansza bez przygaszenia; gra trwa.
- Przycisk Konewki: nowy wariant `attention` (`data-variant` na `element.game.watering-can`) w `component.combo-badge` `with-can` — złota obwódka, pierścień i poświata; w grze puls 1,2 s (nowy wiersz 16 w tabeli „Ruch”), przy ograniczeniu ruchu i w capture stała poświata bez ruchu.
- Zachowanie: stuknięcie Konewki → podlewanie jak w `game.watering-can-aiming` (komunikat i wyróżnienie chowają się, mówi podpowiedź); wyłączenie podlewania → wracają; podlane pole, przez które klocek się mieści → komunikat, oznaczenie i wyróżnienie znikają; ostatnia Konewka zużyta, a nic się nie mieści → krok końca gry (`element.game.no-moves`), potem panel. Po ruchu, który zostawia trójkę bez miejsca przy zapasie Konewek, komunikat pojawia się po animacji ruchu (jak krok końca). Kontrakt `interaction.game.watering-can` (`data-expected-effect`) opisuje te przypadki.
- Katalog: `component.no-moves-step` — opis i okaz wariantu `with-cans`; `component.combo-badge.with-can` — stan i okaz `attention`, wiersz interakcji; lista stanów i mapa użycia.

### Poprawki tekstu

- Podpis karty kropelek (`card_drops_hint`, karta 5): „3 kropelki = Konewka” / „3 drops = a watering can” (było „3 kropelki = Pełne podlanie” / „3 drops = Full bloom”, które nie mówiło, co daje Pełne podlanie od r8). Zmienia się tekst w stanach z kartą kropelek (np. `game.queue-drops`).
- Katalog `component.piece-tray`: usunięty opis pustego slotu i „nowej trójki po położeniu wszystkich trzech” (sprzed r8.1), okazy „1 empty” i „2 empty” oraz tekst dla czytnika `slot_empty_sr` („Położony” / „Placed”, usunięty z fixture). Runtime: wariant slotu `empty` i jego styl usunięte (trójka jest zawsze pełna, R-1.1).
- Konewki bez przenoszenia (Q470 B): opis r8 („Konewka i trójka”, korekta wyżej), katalog `component.combo-badge.with-can` i kontrakt „Zagraj ponownie” (`interaction.game.over.play-again`: „kropelki przechodzą (Q364), Konewki od 0 (Q470 B)”; było „kropelki i Konewki przechodzą”). Zachowanie prototypu już było zgodne: „Nowa gra” i „Zagraj ponownie” otwierają stany bez Konewek (`game.classic-start`, `game.journey-level-*`).

### Styk rośliny Podlewania z kartą (uwaga Reprezentanta)

- Sprawdzone na iphone-standard (`game.queue-drops`): to nie było zamierzone „nachodzenie na kartę” z r7.3. Karta komunikatu stoi 6 px nad paskiem, a roślina pigułki z r8.2 wychodzi ok. 60 px ponad pigułkę — karta (warstwa nad paskiem) zasłaniała roślinę do łodygi, akurat wtedy, gdy kropelki ją ożywiają; widać było tylko łodygę dochodzącą do dolnej krawędzi karty.
- Poprawka: na telefonach roślina pigułki leży nad kartą (z-index 10 nad warstwą kart 9) i nachodzi na dolny lewy róg karty (jej ilustrację), tak jak kwiatek w kroku „Pełne podlanie!” (Q348). Tekst karty nie jest zasłonięty. Doniczka, rozmiar rośliny i położenie karty bez zmian; mac-wide bez zmian.

### Stany (77; było 75)

- Nowe: `game.no-fit-with-cans`, `game.no-fit-with-cans.en`.
- Nowe ID: `element.game.no-fit-cans`, `element.game.no-fit-cans.message`; nowe warianty: `component.no-moves-step` `with-cans`, przycisk Konewki `attention`. Nowy tekst fixture: `no_fit_cans`. Usunięte: tekst `slot_empty_sr`, wariant slotu `empty`.

## r8.3 (2026-11-28)

- Tylko dane: `home.resume-available` ma `classicLevel` 24 (było 4): pole oznacza najwyższy osiągnięty poziom gry klasycznej (rekord 18 420 → 24, Q457), a nie poziom zapisanej gry (jej wynik 2400 = poziom 4, „Kontynuuj” wraca do niej bez zmian, Q460). Wygląd, ID i komponenty bez zmian.

## r8.2 (2026-11-28)

- `responsive-spec.md`, tabela „Ruch”: wiersz 7 (r8.2) — wjazd jednego nowego klocka 420 ms (Q452) zamiast trójki 3 × 80 ms; wiersz 12 (korekta Q366): nowy klocek zamiast nowej trójki.
- Trójka uzupełniana od razu **bez gwarancji zmieszczenia** (Q451, Reprezentant po symulacji `tmp/sim/refill-sim.cjs`: z gwarancją ze szkicu r8.1 — 40 prób, potem 1×1 — gra klasyczna nie miała końca w 200/200 gier; bez gwarancji mediana 282 ruchy i koniec gry zostaje). Gwarancja ze szkicu r8.1 nie przechodzi do gry.

## r8.1 (2026-11-28, poprawki po przeglądzie Tomasza)

- **Napisy mieszczą się na ekranie:** w scenach (`ogrod.html`) nazwa miejsca, podpis i etykieta u góry szersze niż ekran minus 12 px z każdej strony dostają proporcjonalnie mniejszą czcionkę (najmniej 14 px), a gdy i tak się nie mieszczą — zawijają się (`fitTexts`, `__ogFit`); zmierzone 16 ogrodów × wszystkie kroki na telefonie: 330 napisów, żaden poza ekranem. Na mapie podróży nazwa krainy i wiersz ogrodu zostają w jednej linii (`BG.fitLine`, najmniej 13 i 11 px; „Kraina Letniego Różanego Ogrodu” na 360 px).
- **Pierwsze wejście do ogrodu** (pierwszy poziom ogrodu): pełna scena wejścia (`__ogScene(1)`); powrót do poziomu, w który gracz już grał — końcówka z ogrodnikiem jak dotąd.
- **Wyzwanie dnia nie kończy się wyjściem** (Tomasz: „wyjście nie kasuje wyzwania”): dom i „Ekran główny” w pauzie wracają do `home.daily-in-progress` bez pytania; podejście zapisane do powrotu tego samego dnia; przycisk „Wyzwanie dnia” na ekranie startowym ma podpis „Dzisiejsze podejście · wynik 1240” (`meta_daily_saved`). Tekst pauzy wyzwania: „Wyzwanie dnia jest zapisane. Możesz do niego wrócić dziś, kiedy chcesz.” Dialog „Zakończyć podejście?” (`game.daily-exit-confirm`) nie jest już osiągalny z gry — do usunięcia razem ze zmianą wymagania R-3.5 w etapie B.
- Nowy stan `home.daily-in-progress`.

## r8 „Podróż przez krainy” (2026-11-28)

- Rewizja bazowa: `r7.4` (zaakceptowana) plus zaakceptowane szkice poza rewizją (commity 6b4ea9c…bbb8cde; sekcje „Szkic …” niżej). Rewizja docelowa: `r8`.
- Wejście: brief Lidera `BLG-DESIGNER-BRIEF-r8.md` (jedna spójna rewizja, każdy ekran według podróży) i dodatkowe wymaganie Tomasza od Lidera: element pokazany na kilku ekranach to jeden komponent katalogu, nic nie jest rysowane dwa razy.
- Migracje ID: brak (`id_migrations: []`) — żadne publiczne ID nie zostało zastąpione innym. Zmiany znaczenia i usunięcia niżej.
- Obrazy: **bez wywołań generatora**; mapy, obrazy z generatora, ogrodnik i sposób chodzenia bez zmian.

### Co działa wszędzie (decyzje Tomasza ze szkiców)

- **Model podróży** (Q432–Q436): poziom gry klasycznej liczony w całej podróży (1–80), `BG.journeyPos`: kraina ⌊(L−1)/20⌋, ogród ⌊(L−1)/5⌋ mod 4, ukończone poziomy ogrodu (L−1) mod 5. Nowa gra od progu najwyższego osiągniętego poziomu (Q418–Q423): scenariusze ekranu startowego mają pole `classicLevel`.
- **Ekran startowy**: mapa podróży (`element.home.journey-map`, `component.journey-map`) zamiast obrazka `home-hero` na każdym stanie `home.*`; stuknięcie mapy, „Kontynuuj”, „Nowa gra” → wejście do poziomu.
- **Wejście do poziomu** (`element.game.level-entry`): końcówka przejścia z `ogrod.html` (`__ogPlayTail`: wyłonienie 0,8 s, postój 1 s, napis 1,4 s, wygaszenie) — z ekranu startowego i z „Zagraj ponownie” w grze klasycznej; potem stan gry.
- **Gra klasyczna**: tło z mapy ogrodu wokół ostatnio odsłoniętego miejsca z mgłą nad nieodkrytymi (`element.game.garden-backdrop`, `component.garden-backdrop`), etykieta „Poziom n · ogród”, kafle krainy (`data-land` powierzchni; wiosna — kafle r7, lato/jesień/zima — `assets/lands/tile-*`). Krąg motywów r6–r7.4 (`BG.CIRCLE`, `BG.motifOf`, pole `background` scenariuszy gry klasycznej, tła `bg-dawn-meadow-*`, `bg-lily-pond-*`, `bg-firefly-night-*`) usunięty.
- **Przejście poziomu w grze** (`element.game.level-scene`, `data-scene` level | garden-end | land-change): po karcie „Nowy poziom” plansza, trójka, wynik i etykieta odpływają, gra pokazuje całą scenę z `ogrod.html` (tryb osadzenia `board=0` — bez przykładowej planszy sceny; nowa funkcja `__ogScene`), kolejka kart czeka; potem gra wraca z nowym tłem, etykietą i kaflami (Q428). Na pierwszy poziom ogrodu: scena końca ogrodu albo zmiany krainy, a po niej wejście do nowego ogrodu (krok 1; tak jak `podroz.html`).
- **Konewka i trójka** (szkic Konewki): jedna pigułka kwiatek + kropelki → Konewka ×N (`component.combo-badge` wariant `with-can`, `element.game.watering-can`); Pełne podlanie daje Konewkę zamiast +480 (zapas najwyżej 3); jedna Konewka czyści jedno wybrane pole; podlewanie trwa do ponownego stuknięcia albo braku Konewek; podpowiedź `element.game.can-hint`; samouczek `element.game.can-tutorial` przy pierwszej Konewce; trójka uzupełniana od razu z gwarancją zmieszczenia, jeśli to możliwe (Q429); koniec gry dopiero bez ruchu i bez Konewek. Gra klasyczna i wyzwanie dnia (Konewki i kropelki wyzwania osobne, Q365). **Korekta r8.4 (Q470 B):** Konewki zaczynają się od 0 w każdej grze i nie przechodzą do następnej gry klasycznej (kropelki przechodzą, Q364); brak ruchu z Konewkami ma komunikat (stan `game.no-fit-with-cans`).
- **Pauza** (`element.game.pause`, panel `element.game.pause-panel`, `element.game.pause.resume`, `element.game.pause.home`, `element.game.pause.text`): w grze klasycznej i w wyzwaniu dnia. „Ekran główny” w wyzwaniu dnia otwiera dialog końca podejścia (jak wyjście, R-3.5) — tekst panelu wyzwania „Wyzwanie dnia czeka. Wyjście na ekran główny kończy to podejście.” (rozstrzygnięcie Designera, do potwierdzenia).
- **Koniec gry klasycznej**: panel pokazuje „Poziom n · ogród” (`element.game.over.level`, zmienione znaczenie: ogród zamiast motywu) i krainę (nowe `element.game.over.land`); „Zagraj ponownie” → wejście do poziomu → nowa gra od progu najwyższego poziomu.
- **Teksty**: nowe w `assets/fixtures.json` `strings` (pl i en): `journey_*`, `scene_*`, `pause_*`, `can_*`, `card_can_*`, `tut_*`, `lands`, `land_titles`, `gardens` (16 nazw ogrodów po angielsku). Usunięty `card_full_sub` (karta 6).

### Komponenty — połączone duplikaty (wymaganie Tomasza: jeden element = jeden komponent)

- **Konewka** narysowana 4 razy w szkicach (`canSVG` w `BG.play`, `CAN` w `BG.canTutorial`, `mcx-bigcan` w karcie 9) i raz w r7.3 (`mcx-can` w karcie 5) → `component.watering-can-icon` (`BG.canIcon`, parametr `plus`); przycisk Konewki `BG.canButton` wspólny dla gry i samouczka; konewka nad polem `BG.fx.pour` wspólna dla gry i samouczka.
- **Mgła** w 5 wersjach (`.lt-fog`, `.lt-fog-old`, `.lt-mfog` w `ogrod.html`, `.bg-gmap-fog` na tle gry, `.bg-jmap-fog` na mapie podróży) → `component.place-fog` (`BG.fog`, warianty `place` i `land`). Mapa podróży używa teraz obłoków krainy z `world.json` (te same co w scenach) zamiast osobnej plamy 64×42.
- **Okno**: panel pauzy pożyczał klasy samouczka (`.bg-tut-card`, `.bg-tut-btn`, `.bg-tut-btns.is-col`) → `component.panel` (`BG.panel`: zasłona, karta z ramą, tytuł, treść, przyciski `component.button`), z którego są zbudowane `component.dialog`, `component.game-over-panel` (DOM i ID bez zmian), panel pauzy (`BG.pausePanel`) i samouczek. Przyciski pauzy i samouczka to `component.button` (było: osobne style).
- **Ogrodnik**: `.lt-walker` w scenach i `.bg-jmap-gardener` (osobny wycinek arkusza) na mapie → `component.gardener` (`BG.gardener`, warianty `scene` i `still`).
- **Pigułka Podlewania**: `BG.comboBadge` ma parametr `can` (wariant `with-can`) — gra i samouczek budują ją tak samo (było: dopinanie strzałki i przycisku w dwóch miejscach).
- **Przycisk pauzy**: `component.icon-button` wariant `pause` z ikoną `pause` (było: ręcznie nadpisany `innerHTML` i dwie sprzeczne reguły CSS).
- **Tło ogrodu**: jeden `BG.gardenBackdrop` (było: kod w `index.html`).
- Katalog: sekcja „Mapa użycia komponentów” (`#reuse`) i opis miejsc użycia w każdej nowej sekcji.

### Usunięte

- Parametry `sketch` i `level` (`index.html` przyjmuje tylko `mode`, `state`, `target`, `capture_scenario`), przyciski testowe szkiców („+1 Konewka (test)”, „Samouczek Konewki”, poziom ±1/+5/+20), linki „(szkic)” w pasku podglądu — zostają „Katalog komponentów” i „Podróż (sceny)” → `podroz.html`.
- Strony `krainy.html`, `przejscie-poziomu.html`, `zmiana-krainy.html` i odwołania do nich w `ogrod.html`.
- Premia +480 (karta 6 „Pełne podlanie! +480”); w jej miejscu karta 9 „Pełne podlanie! +1 Konewka” (`data-art="9"`, wariant `can`) albo „Konewki: 3 z 3 · najpierw użyj jednej” przy pełnym zapasie (wariant `can-full`). Wynik `game.full-watering` po ruchu 6640 (było 7120).
- Obraz `assets/img/home-hero.webp` i tła kręgu motywów `assets/img/bg-dawn-meadow-*`, `bg-lily-pond-*`, `bg-firefly-night-*` (6 plików; oryginały z pochodzeniem zostają w `assets/generated/`). Nieużywane już `assets/lands/bg-summer|autumn|winter-desktop.webp` (szkic A1) zostają w paczce — do decyzji Lidera.

### Stany (74; było 51)

- Nowe (23): `home.journey-level-7`, `home.journey-level-21`, `home.journey-level-68`; `game.level-entry`; `game.journey-level-4`, `-7`, `-21`, `-24`, `-48`, `-68` (nowa gra od progu poziomu, każda kraina); `game.pause`, `game.pause.en`, `game.pause-daily`; `game.watering-can-1`, `game.watering-can-3`, `game.watering-can-aiming`, `game.can-tutorial`, `game.can-tutorial.en`; `game.full-watering.en`, `game.full-watering-max`; `game.level-transition` (7 → 8), `game.garden-end` (10 → 11), `game.land-change` (20 → 21).
- Zapas Konewek 0: każdy inny stan gry (np. `game.classic-resumed`).
- `mode=capture`: `game.level-entry` — klatka postoju wejścia; `game.level-transition`, `game.garden-end`, `game.land-change` — klatka napisu sceny; `game.can-tutorial` — klatka po pierwszym polu. `data-prototype-ready` dopiero po gotowości ramki sceny.
- Zmienione dane: pole `background` usunięte ze scenariuszy gry klasycznej (tło z poziomu); puste sloty trójki w 24 scenariuszach uzupełnione (r8: slot nigdy nie jest pusty) — `square2 drop` tam, gdzie gra trwa, `line5-v poppy` (nie mieści się) w stanach końca gry; `home.*` mają `classicLevel` (1, 4 dla `home.resume-available` = poziom zapisanej gry, 24 dla rekordu 18 420).
- Znana niespójność danych r7.4: stany gry z rekordem 18 420 (poziom 24) mają wyniki poziomów 2–9; po Q418 nowa gra zaczynałaby od poziomu 24. Stany zostały jako okazy ruchów; klikanie „Nowa gra” / „Zagraj ponownie” prowadzi do `game.journey-level-*` najbliższego najwyższemu poziomowi.

### Pliki

- `index.html` (przepisany render stanów), `assets/bloomgrid-ui.js` (komponenty r8), `assets/bloomgrid-rules.js` (komentarze), `assets/bloomgrid.css` (style r8, palety krain przeniesione z `krainy.html`, style szkiców usunięte), `ogrod.html` (BG.fog, BG.gardener, `board=0`, `__ogScene`, `__ogStill`), `podroz.html` (nazwy), `catalog.html` (11 nowych sekcji, karty 8 i 9, palety, poziomy), `assets/fixtures.json`, `prototype-manifest.json`, `responsive-spec.md` (sekcja r8), `README.md`.
- Otwarte: teksty scen `ogrod.html` (nazwy 80 miejsc, „Nowy ogród · …”, „Nowa kraina · …”) są tylko po polsku — stany `.en` nie pokazują scen; tłumaczenie scen to osobna decyzja.

- Poprawki Lidera po odbiorze (2026-11-28): `home.journey-level-7/-21/-68` mają zapisaną grę (5200, 16 400, 54 000 — „Kontynuuj” do stanu gry tego poziomu); ogrodnik na mapie podróży większy (×0,85) ze złotą poświatą pod stopami; wersja `?v=r8b` przy stylach i skryptach wszystkich stron (Chrome trzymał starą kopię `bloomgrid.css` w `ogrod.html` i ogrodnik w scenach był niewidoczny); tytuł katalogu r8.

## Szkic mapy podróży na ekranie startowym, wejścia do ogrodu i pauzy (2026-11-28, poza rewizją)

- `index.html?…&sketch=mapa&level=N` (link „Mapa podróży (szkic)”): ekran startowy z mapą podróży (`element.home.journey-map`, `component.journey-map`) zamiast obrazka: pasek „Odkrywaj 4 krainy i 16 ogrodów”, cała mapa bieżącej krainy, ogrody przebyte (złoty znak z kwiatem), bieżący (pulsujący znak, ogrodnik na postoju), przyszłe (mgła, „?”); pod mapą „Kraina Wiosennej Łąki” (nazwy krain z „Kraina”), „Ogród 2 z 4 · Kwietna ściana”, 5 kropek miejsc i 4 kółka krain. Pozycja z najwyższego poziomu: kraina ⌊(L−1)/20⌋, ogród ⌊(L−1)/5⌋ mod 4, miejsca (L−1) mod 5. Przyciski podglądu: poziom ±1, +5, +20.
- **Wejście z ekranu startowego** (Kontynuuj, Nowa gra, stuknięcie mapy) do poziomu, w który gracz już grał: końcówka przejścia tego poziomu z `ogrod.html` (`__ogPlayTail`): obraz z ogrodnikiem przy odsłoniętym miejscu wyłania się z czerni (0,8 s), postój (1 s), napis miejsca (1,4 s), wygaszenie, gra — razem ok. 4 s (Tomasz: mózg potrzebuje czasu na zauważenie). Całą scenę gra pokazuje przy przejściu poziomu.
- **Gra po wejściu:** etykieta „Poziom N · ogród”, tło z mapy bieżącego ogrodu wokół ostatnio odsłoniętego miejsca, mgła nad miejscami jeszcze nieodkrytymi.
- **Pauza** w grze (`element.game.pause`, pomarańczowa pigułka z napisem „Pauza”, inna niż przełączniki dźwięku): panel „Gra jest zapisana. Twój poziom i postęp w ogrodzie zostają…”, „Graj dalej” / „Ekran główny”.
- **Karta „Pełne podlanie! +1 Konewka”** z własną ilustracją (karta 9: konewka z „+1”, wpadające kropelki).
- `ogrod.html`: numery poziomów w napisach scen liczone w całej podróży (kraina 20, ogród 5), jak w grze.

## Szkic Konewki i trójki uzupełnianej (2026-11-28, poza rewizją)

- `index.html?…&sketch=konewka` (link „Konewka (szkic)” w pasku podglądu): gra klasyczna z Konewką i trójką uzupełnianą od razu; bez parametru prototyp r7.4 bez zmian. Manifest, stany, ID i fixtury bez zmian.
- **Konewka** (Q425 z korektą Tomasza 2026-11-28): Pełne podlanie daje Konewkę zamiast +480 (zapas najwyżej 3); jedna Konewka czyści jedno wybrane zajęte pole, bez punktów i kropelek; stuknięcie Konewki włącza podlewanie, każde stuknięcie zajętego pola zużywa jedną Konewkę (konewka nad polem, krople, kółko wody, rozkwit), ponowne stuknięcie Konewki albo brak Konewek kończy podlewanie; koniec gry dopiero, gdy żaden klocek się nie mieści i nie ma Konewek.
- **Jeden element:** kwiatek, kropelki, strzałka i Konewka ×N w jednej pigułce Podlewania (`element.game.combo`, przycisk `element.game.watering-can`); karta „Pełne podlanie!” mówi „+1 Konewka”.
- **Samouczek** (`element.game.can-tutorial`) przy pierwszej Konewce: przykładowa plansza 4×4, 3 Konewki, ręka stuka Konewkę, zbija 2 pola, wyłącza Konewkę; „Pokaż jeszcze raz” i „Graj”. W szkicu start z 3 Konewkami i samouczkiem; przyciski testowe „+1 Konewka (test)” i „Samouczek Konewki”.
- **Trójka uzupełniana od razu** (Q429): po położeniu klocka w jego miejsce wjeżdża nowy, losowany tak, żeby gdzieś się mieścił, jeśli to możliwe.

## Szkic świata: 4 krainy, 16 ogrodów (2026-11-28, poza rewizją)

- Zlecenie Lidera po akceptacji Kwietnej ściany (commit 2003a30): cała podróż, 4 krainy × 4 ogrody × 5 poziomów (Q432–Q436), do obejrzenia przez Tomasza. Sposób chodzenia ogrodnika bez zmian. Manifest, stany, ID i fixtury r7.4 bez zmian.
- Praca w trzech etapach: etap 1 (silnik świata, Designer wewnętrzny), etap 2 (14 ogrodów, czterech Designerów równolegle, po jednej krainie, według `tmp/tasks/BLG-22/work/r73/swiat/jak-dodac-ogrod.md`), etap 3 (zmiana krainy, strona podróży, domknięcie paczki).
- **Obrazy z generatora** (`google/gemini-3-pro-image`, `--size 2K`, 2752×1536; wygenerował Lider; prompty w `assets/prompts/`, pochodzenie w `assets/generated/<obraz>.json`):
  - mapy ogrodów: `garden-lily-pond-v3`, `garden-dusk-greenhouse`, `garden-rose-arch` (odrzucona, zostaje jako zapis) i `garden-rose-arch-v2`, `garden-lavender-field`, `garden-hydrangea-fountain`, `garden-chamomile-hill`, `garden-apple-orchard`, `garden-pumpkin-patch`, `garden-dahlia-garden`, `garden-maple-grove`, `garden-snowdrop-glade`, `garden-ice-pond`, `garden-holly-court`, `garden-aurora-garden`;
  - mapy krain: `map-golden-orchard`, `map-frost-garden`;
  - razem 17 obrazów, 2,4319 USD (z plików pochodzenia).
- **Etap 1 — silnik świata:**
  - `assets/lands/world.json`: 4 krainy (mapa, drogi, wejście i wyjście krainy, mgła miejsc, które nie są ogrodami) i 16 ogrodów (położenie, postój, mgła i droga od poprzedniego ogrodu na mapie krainy); po 4. ogrodzie krainy następny jest 1. ogród następnej krainy.
  - `ogrod.html?garden=<id>` działa dla każdego ogrodu ze świata (wcześniej stałe CFG Łąki i Kwietnej ściany); ogród bez `garden-<id>.json` pokazuje „Ogród w budowie”; lista wszystkich ogrodów nad sceną.
  - Mapy krain: Złoty Sad i Szronowy Ogród — nowe `map-golden-orchard.webp`/`.json` i `map-frost-garden.webp`/`.json` (droga z koloru piasku, 4 ogrody, wejście i wyjście krainy); lato — 4 z 6 punktów `map-summer-rose-garden` (Różana brama, Lawendowe pole, Fontanna hortensji, Rumiankowe wzgórze), drogi lata w `world.json`; wiosna — v8 z 4 ogrodami.
  - Narzędzia ogrodu dla Designerów w `tmp/tasks/BLG-22/work/r73/swiat/tools/` (maska drogi, wycinek, środek drogi, plan tras, wklejenie, nakładka, klatki).
- **Etap 2 — 14 ogrodów** (pliki `assets/lands/garden-<id>.webp` i `.json` Designerów krain; `garden-lily-pond.*` zastępuje stary szkic Stawu z modelu 3 elementów).
- **Etap 3:**
  - **Zmiana krainy** (ostatnie przejście 4. ogrodu krainy; wiosna→lato 28,55 s, lato→jesień 27,44 s, jesień→zima 26,19 s; marsz z ostatniego miejsca do bramy ogrodu z limitem 7 s jak inne marsze — wcześniej 4,5 s i ogrodnik biegł za szybko): plansza odpływa; ogrodnik wychodzi bramą ogrodu, kamera unosi się w mapę krainy; ogrodnik idzie drogą krainy do jej wyjścia i znika; kamera odjeżdża na całą krainę, napis „Kraina ukończona · …” („Wszystkie 4 ogrody rozkwitły · dalej: …”); kamera płynie w bok przez granicę pór roku (mapa następnej krainy leży obok, z miękkim brzegiem); ogrodnik wchodzi wejściem nowej krainy i idzie do pierwszego ogrodu, staje, obraca się przodem, podnosi rękę, mgła nad ogrodem się rozwiewa; napis „Nowa kraina · …”, pod nim „Ogród · …”. Etykieta: „Ogród ukończony” → „Kraina ukończona” → „Wejście do krainy” → „Ogród”. Jedna oś kamery, bez cięcia.
  - **Wejście do pierwszego ogrodu krainy** jak wejście do Kwietnej ściany; zaczyna się kadrem końca zmiany krainy (ten sam napis), więc nie ma podwójnego wejścia.
  - **Powtórka:** przycisk „Odtwórz jako powtórkę (stuknięcie ×3)” na `ogrod.html`: stuknięcie przyspiesza resztę sceny ×3, nic nie pomija.
  - **`podroz.html`** (link „Podróż (szkic)” na pasku narzędzi): lista 4 krain i 16 ogrodów z linkami, „Odtwórz podróż” gra kolejno wszystkie przejścia od wybranego ogrodu (wybór z listy albo „▶ stąd”), ×3 domyślnie (cała podróż ok. 9 min), widoki mac-wide i iphone-standard; ogród w budowie pomija z krótkim napisem. Sceny z `ogrod.html?garden=<id>&embed=1` w dwóch ramkach na zmianę (następny ogród ładuje się w tle).
  - Prośby Designera lata: postój Fontanny hortensji na drodze pod płytami (było w misie fontanny), postój Rumiankowego wzgórza przy drzwiach wiatraka i wyjście krainy łąką obok wiatraka (było na skrzydłach); occluder skrzydeł furty wyjścia w `garden-hydrangea-fountain.json`; legenda nakładki tras z nazw miejsc ogrodu.
  - Telefon, kadr przejścia na poziom 5: środek kadru najwyżej 100 px pola w bok i 150 px w pionie od postoju (wcześniej 40% drogi w stronę bramy wyjścia, przez co ogrodnik wypadał z kadru np. w Stawie z liliami i Kwietnej ścianie); ogrodnik przy obrocie, ręce i mgle jest cały w kadrze we wszystkich 80 przejściach poziomów na mac-wide i iphone-standard (sprawdzenie `tmp/tasks/BLG-22/work/r73/swiat/inframe.cjs`).
  - Nowa kolejność miejsc (zmiana Designerów krain po etapie 2): Szklarnia o zmroku — Klosze z rozsadą i świecami; Inspekt nocnych lewkonii; Stół ogrodnika z pelargoniami i latarnią; Paprocie i fiołki wokół poidełka ze świecami; Stara szklarnia pełna orchidei świecąca od środka. Dyniowe pole — Taczka pełna dyń i kabaczków; Płotek z pnącymi tykwami; Grządka dyń wśród liści; Bele słomy i snopki kukurydzy z chryzantemami; Olbrzymia złota dynia-domek świecąca oknami. Zorzowy ogród — Kamienna latarnia w jaśminie zimowym; Krąg świecących ciemierników; Lustro czarnego lodu z odbiciem zorzy; Srebrne drzewko z lodowymi lampionami; Kryształowa altana pełna zimowych kwiatów.
  - Telefon: napis końcowy zmiany ogrodu i krainy mniejszy (18 px), żeby „Nowa kraina · Szronowy Ogród” mieścił się w 393 px.
- Czasy scen Łąki o świcie i Kwietnej ściany bez zmian (9,71 / 13,42 / 13,44 / 10,80 / 12,18 / 18,63 s i 17,09 / 13,75 / 13,75 / 13,75 / 13,76 / 23,98 s).
- `derived.json`: wszystkie nowe `garden-*.webp` i mapy krain.
- Sprawdzenie: 16 ogrodów otwiera się z 6 przejściami bez błędów konsoli; trzy zmiany krainy grają do końca na mac-wide i iphone-standard bez błędów; „Odtwórz podróż” ×3 przechodzi ogrody i zmianę krainy bez błędów; powtórka ×3: 23,69 s sceny w 9,4 s po stuknięciu. Skrypty i klatki: `tmp/tasks/BLG-22/work/r73/swiat/` (`check.cjs`, `krainy.cjs`, `podroz.cjs`, `replay.cjs`, `krainy/`).

## Szkic ogrodu 2 „Kwietna ściana”: wejście z mapy krainy, 5 poziomów, wyjście do Stawu z liliami (2026-11-28, poza rewizją)

- Brief Lidera po akceptacji Łąki o świcie (commit 1413b56): drugi ogród krainy, 5 poziomów, w tym samym rytmie co Łąka. Miejsca uzgodnione z Tomaszem, od bliskich do dalekich: 1 stary mur z pnącymi różami, 2 kaskada glicynii nad bramą, 3 schody z donicami tulipanów, 4 furtka obrośnięta groszkiem pachnącym, 5 ławka pod różową magnolią. Manifest, stany, ID i fixtury r7.4 bez zmian.
- **Mapa z generatora** (`google/gemini-3-pro-image`, `--size 2K`, 2752×1536; wzorce: wycinek mapy krainy v8 z Kwietną ścianą i wycinek Łąki v3, oba w `tmp/tasks/BLG-22/work/r73/kwietna/`; obie próby wygenerował Lider za zgodą Tomasza):
  - `assets/generated/garden-blossom-wall.png` (prompt `garden-blossom-wall.txt`): 0,14177 USD — pętla, droga przez łuk z glicynią; odrzucona, zostaje jako zapis;
  - `assets/generated/garden-blossom-wall-v2.png` (prompt `garden-blossom-wall-v2.txt`): 0,14283 USD — przyjęta; WebP `assets/lands/garden-blossom-wall.webp`.
  - Razem 0,2846 USD; budżet ogrodu wyczerpany.
- **Układ v2 (sprawdzony na pikselach, maska piasku):** drzwi w murze z różami na dole, kuta furta u góry, droga główna od drzwi w górę i w lewo, schodami z tulipanami na górny taras i do furty. Dwie krótkie odnogi bez wyjścia (decyzja Lidera: dojścia do miejsc 2 i 4): przy wejściu w prawo pod łuk z glicynią, od środka w prawo do drzwi z groszkiem. Odstępstwo od reguły „miejsce nie leży na drodze”: schody (miejsce 3) są częścią drogi głównej; przed odsłonięciem schodów żadna trasa ich nie używa.
- **Nowy plik `assets/lands/garden-blossom-wall.json`** (ten sam format co Łąka): wejście, wyjście z krokami przez furtę (`exitThrough`), `maxStopDistance`, miejsca (`at`, `stop`, `branch`, `stopDistance2K`, ciasna `fog`), `occluders` (fragmenty mapy nad ogrodnikiem: łuk z glicynią, łuk drzwi wejścia z `feetAbove`), trasy `walk` i `exitWalk` z `bloom`. Graf dróg i trasy liczy `tmp/tasks/BLG-22/work/r73/kwietna/plan.cjs` (graf `graph.json`, środek drogi z koloru piasku `trace.cjs`).
- **Postoje** (najwyżej 80 px mapy 2K od krawędzi mgły; gdy droga leży przy miejscu — na drodze ok. 30 px 2K od mgły, inaczej po trawie jak Łąka v3): mur z różami 60 (trawa, zejście 231 px pola: najbliższa droga leży daleko), glicynia 29 (koniec odnogi), schody 30 (droga u stóp schodów), furtka z groszkiem 47 (koniec odnogi), ławka 60 (trawa, zejście 73 px) px mapy 2K. Trasy najkrótsze po grafie dróg (Dijkstra), z pominięciem mgły nieodkrytych miejsc; kwiaty tylko na odcinkach przechodzonych pierwszy raz; powrót odnogą i powtórny przemarsz bez kwiatów.
- **Tempo:** krok jak na Łące (75 px pola na sekundę), ale trasa dłuższa niż na 7 s idzie szybciej tak, by cały marsz z ruszaniem i obrotami trwał najwyżej ok. 7 s (trasy 521–863 px); krok dłuższy proporcjonalnie do √ prędkości. Łąka bez zmian (jej trasy mieszczą się w 7 s).
- **`ogrod.html?garden=blossom-wall`** (ta sama strona co Łąka, parametr; link „Kwietna ściana (szkic)” na pasku narzędzi i w opisie Łąki):
  - **Wejście z mapy krainy → poziom 1** (17,09 s): 0 s kadr, którym kończy się Łąka (ogrodnik przodem przed murem, „Nowy ogród · Kwietna ściana”); 0,2–0,9 s napis gaśnie; 0,8–1,99 s ogrodnik obraca się i idzie do drzwi w murze na mapie krainy, znika w nich; 1,74–4,74 s kamera zniża się, a mapa ogrodu (położona w polu mapy krainy tak, że jej drzwi wejścia leżą na drzwiach muru) rośnie z miękkimi brzegami i wyostrza się, bez cięcia; 3,74 s ogrodnik w progu drzwi ogrodu; 4,94–11,94 s marsz drogą i trawą do muru z różami; dalej jak przejście poziomu (przodem, ręka, mgła, napis, plansza).
  - **Poziomy 1 → 5** w rytmie Łąki: 13,75 / 13,75 / 13,75 / 13,76 s.
  - **Poziom 5 → ogród ukończony → Staw z liliami** (23,98 s): od ławki na drogę i do furty (1,6–8,22 s), ogrodnik znika w furcie, wzlot kamery w mapę krainy, marsz po odcinku 2-3 mapy v6 (11,22–18,23 s, dwa obroty przez klatkę przodem tam, gdzie droga zawraca), mgła nad Stawem się rozwiewa, napis „Nowy ogród · Staw z liliami”.
  - Ślad kwiatów odcinka 1-2 mapy krainy (z Łąki) widać w scenach na mapie krainy.
- `ogrod.html` (Łąka bez zmian w zachowaniu): parametry ogrodu (`CFG`), occluders z `feetAbove`, zakończenie i podglądy z mapą bieżącego ogrodu.
- Sprawdzenie: każde z 6 przejść gra do końca w „Odtwórz wszystkie po kolei” w czasie rzeczywistym na mac-wide i iphone-standard, bez błędów konsoli i odpowiedzi ≥ 400; skok kamery wejścia najwyżej 6 px, wyjścia 12 px ekranu na 20 ms; Łąka po zmianach: te same czasy scen, bez błędów. Skrypty: `tmp/tasks/BLG-22/work/r73/kwietna/shot.cjs`, `overlay.cjs`.

## Szkic ogrodu, przeróbka 3: postoje przy miejscach, spokojny krok, wyjście bramą na mapę krainy (2026-11-27, poza rewizją)

- Uwagi Tomasza do `ogrod.html` („bardzo ładnie, ale…”): ciągłość na końcu ogrodu, dłuższe marsze, mgła bez zmian; potem: „ogrodnik po dojściu do punktu w ogrodzie nie może stać dalej niż jakaś maksymalna odległość”; potem o trasach: zejście na trawę OK, ale ma iść „racjonalnie, możliwie najkrótszą drogą”, a wracając na drogę nie stawiać kwiatów; potem (Lider przed pokazem): postój przy studni ma być przy samej studni. Mapa bez zmian, bez nowych obrazów (koszt 0). Manifest, stany, ID i fixtury r7.4 bez zmian.
- **Reguła postoju `maxStopDistance`** (nowe pole w `assets/lands/garden-dawn-meadow.json`): postój ogrodnika leży najwyżej 80 px mapy 2K (40 px pola 1376) od krawędzi mgły odsłanianego miejsca.
  - Wymóg dla przyszłych map ogrodów: w prompcie mapy każde miejsce przylega do ścieżki.
  - **Mgła zaciśnięta do samych miejsc:** studnia z powojem `[512, 384, 92, 104]` i `[596, 462, 30, 26]` (było `[515, 385, 108, 122]`, `[600, 470, 45, 30]`); pole maków bez skrawka przy studni (usunięta elipsa `[455, 470, 85, 45]`, prawy brzeg `[492, 595, 45, 34]` zamiast `[500, 600, 60, 40]`); płatki wiśni `[445, 250, 45, 28]` zamiast `[470, 260, 60, 35]` (bez zapasu w stronę studni). Pagórek i pasieka już obejmowały samo miejsce.
  - **Postój względem samego miejsca:** po stronie miejsca bliższej ścieżce, w wycinku ±25° od poziomu ze środka miejsca, 60 px 2K za brzegiem mgły, nie bliżej niż 60 px 2K od mgły innych miejsc; z kandydatów najkrótsze zejście po trawie. `branch` to punkt ścieżki najbliższy postojowi.
  - Na mapie Łąki o świcie żaden punkt ścieżki nie spełnia reguły, więc ogrodnik w każdym miejscu schodzi na trawę. Postoje od krawędzi mgły: maki 61, pagórek 61, studnia 60, pasieka 60, wiśnia 60 px mapy 2K. Zejścia po trawie: 144, 39, 76, 29, 97 px pola.
  - Studnia: postój na trawie z prawej strony studni (przy daszku i korbie); zejście z zakrętu drogi na prawo od studni, za pasieką. Ogrodnik w przejściu 2 → 3 idzie drogą obok pasieki pod mgłą, a w 3 → 4 wraca drogą do pasieki.
- **Trasy v2 (najkrótsze):** przejście z postoju A do postoju B: najkrótszym odcinkiem po trawie z A na ścieżkę, ścieżką (także wstecz) do punktu najbliższego B, prosto po trawie do B. Po trawie wprost tylko, gdy B jest bliżej A niż ścieżka i odcinek nie przecina żadnego miejsca (na tej mapie nie zachodzi). Żadna trasa nie wchodzi w mgłę nieodkrytych miejsc.
  - Długości tras (px pola): wejście → 1: 199, 1 → 2: 477, 2 → 3: 477, 3 → 4: 280, 4 → 5: 383, wyjście do bramy: 205.
  - **Ślad kwiatów** tylko na odcinkach drogi i trawy przechodzonych pierwszy raz (`bloom` w każdej trasie: zakresy długości wzdłuż łamanej). Powrót z trawy tą samą linią i powtórny przemarsz drogą (3 → 4 i 4 → 5 między pasieką a wiśnią) są bez nowych kwiatów.
  - Obrót przez klatkę przodem tylko przy zawróceniu w poziomie (jak dotąd); na trasach v2 żadna zmiana kierunku nie przekracza progu 20 px, więc obrotów nie ma.
  - Nowe pola JSON: `walk` (punkty i `bloom` tras przejść), `exitWalk` (od wiśni do łuku wyjścia). `path` i `exitPath` (środek piasku) bez zmian. Trasy liczy `tmp/tasks/BLG-22/work/r73/stops/plan3.cjs`, nakładka `stops/trasy-v3.png`.
  - Kamera kadruje ogrodnika razem z miejscem (kadr między postojem a środkiem miejsca, jak dotąd).
- **Spokojny krok:** 75 px pola na sekundę (było 220), cykl 6 klatek chodu co 80 px drogi (było 125). Klatki nadal z przebytej drogi.
  - Po samej ścieżce między dawnymi postojami marsz trwałby 2,0–2,5 s. Z regułą postoju marsze trwają: wejście → 1: 2,96 s, 1 → 2: 6,67 s, 2 → 3: 6,69 s, 3 → 4: 4,05 s, 4 → 5: 5,43 s. Równe odstępy nie dają się utrzymać razem z regułą postoju na tej mapie.
  - Sceny: 9,71 / 13,42 / 13,44 / 10,80 / 12,18 s.
  - Kamera rusza za ogrodnikiem łagodnie (bez skoku w 0,7 s), we wszystkich przejściach.
- **Nowe przejście „Poziom 5 → ogród ukończony → Kwietna ściana”** (ostatni przycisk, także w „Odtwórz wszystkie po kolei”; `?step=6`), 18,63 s:
  - 0–1,1 s plansza odpływa w płatki i nie wraca; 1,3 s etykieta „Ogród ukończony · Łąka o świcie”; brama wyjścia mocniej świeci.
  - 1,6–5,1 s ogrodnik wraca od wiśni po trawie na drogę (bez kwiatów) i idzie drogą do łuku z róż, za nim rozkwitają kwiaty; 4,5–5,1 s znika pod łukiem w blasku bramy.
  - 4,8–7,8 s kamera unosi się: widać cały ogród w jasnej mgiełce, ogród (z miękkimi brzegami) maleje w swoje miejsce na mapie krainy v8 przy Łące o świcie i rozpływa się, mapa krainy wyostrza się, obłoki mijają kamerę. Jedna oś kamery w polu mapy krainy, bez cięcia.
  - 6,5 s ogrodnik pojawia się na drodze przed Łąką o świcie; 8,1–12,88 s idzie gęstą ścieżką 1-2 z `map-spring-meadow-v6.json` do Kwietnej ściany (droga nie zawraca, więc bez obrotu); ogrody 2–6 pod mgłą jak w A2.
  - 12,88 s staje; obraca się przodem przez klatkę, podnosi rękę; 13,53–15,03 s mgła nad Kwietną ścianą się rozwiewa; 15,23 s etykieta „Wejście do ogrodu · Kwietna ściana”.
  - 15,43 s do końca: napis „Nowy ogród · Kwietna ściana” (nad nim „Ogród ukończony · Łąka o świcie”, pod nim „Wiosenna Łąka · drugi ogród krainy”) zostaje.
- Wygląd mgły ogrodu bez zmian (Tomasz poprawi ją osobno); zmieniony tylko zasięg elips (wyżej). Mgła krainy w zakończeniu jak w A2.
- Sprawdzenie: każde z 6 przejść gra do końca w „Odtwórz wszystkie po kolei” w czasie rzeczywistym na mac-wide i iphone-standard, bez błędów konsoli i odpowiedzi ≥ 400; skok kamery w zakończeniu najwyżej 21 px ekranu na 20 ms. Skrypty: `tmp/tasks/BLG-22/work/r73/ogshot3.cjs`, `stops/plan3.cjs`, `stops/overlay3.cjs`, `stops/crop.cjs`.

## Szkic ogrodu, przeróbka 2: Łąka o świcie z bramami i równą drogą (2026-11-27, poza rewizją)

- Uwagi Tomasza: „jest ładnie, ale studnia coś nie działa, mgła jest ucięta tam; dodatkowo studnia jest pierwsza, a wizualnie wydaje się dalsza; nie ma jasnego wejścia do ogrodu i wyjścia; niektóre trasy są dużo dłuższe od innych, powinno być bardziej równo”. Zgoda na nową mapę, limit 0,30 USD.
- **Mapa:**
  - `assets/generated/garden-dawn-meadow-v2.png` (prompt `garden-dawn-meadow-v2.txt`, wzorzec: cała mapa v1): 0,141242 USD — model powtórzył układ v1 (pętla, studnia nad drogą), dodał tylko furtki; odrzucona.
  - Poprawka `assets/generated/garden-dawn-meadow-v3.png` (prompt `garden-dawn-meadow-v3.txt`, wzorzec: wycinek v1 z pasieką, wiśnią i studnią, tylko dla stylu — `tmp/tasks/BLG-22/work/r73/path/meadow-style-crop.png`): 0,141946 USD — furtka wejścia na dole, łuk z róż na górze, jedna droga bez pętli i rozgałęzień, 5 miejsc obok drogi.
  - Razem 0,283188 USD. `assets/lands/garden-dawn-meadow.webp` zawiera teraz v3.
- **Kolejność odsłaniania jak u Tomasza** (od bliskiego do dalekiego):

  | Przejście | Odsłania |
  |---|---|
  | wejście → poziom 1 | maki |
  | 1 → 2 | pagórek |
  | 2 → 3 | studnia |
  | 3 → 4 | pasieka |
  | 4 → 5 | wiśnia |

- **Postoje** w równych odstępach łuku: odcinki 165, 150, 130, 150, 160 px. Marsze 1,05 / 0,98 / 0,89 / 0,98 / 1,03 s (różnica 18%), bez zawracania.
- `assets/lands/garden-dawn-meadow.json`:
  - nowe współrzędne: wejście, wyjście, `exitPath` (droga od wiśni do łuku), miejsca, postoje, mgła nad całymi miejscami z dala od drogi, gęsta ścieżka z koloru piasku;
  - bez `occluders` (studnia stoi obok drogi).
- `ogrod.html`: start tuż za furtką; po odsłonięciu wiśni kamera kadruje ogrodnika, wiśnię i bramę wyjścia, brama rozbłyskuje, linia „Odkryte 5 z 5 miejsc ogrodu · dalej brama wyjścia”.

## Szkic ogrodu, przeróbka: ogród 1 „Łąka o świcie”, 5 poziomów (2026-11-27, poza rewizją)

- Tomasz: „ok, zrób najpierw podgląd pod pierwszą krainę i przejście poziomów”, potem „nie, przejście poziomów w jednym ogrodzie najpierw”.
  - Q436: ogród ma 5 poziomów, kraina 4 ogrody = 20 poziomów (zastępuje 3 poziomy z Q434).
  - Uwagi do Stawu: mgła słaba, nad mostkiem niewidoczna; odwiedzane miejsca mają kwitnąć.
  - Zakres tego kroku: tylko ogród 1, bez pozostałych ogrodów i bez przejścia między ogrodami.
- **Mapa** `assets/generated/garden-dawn-meadow.png` (`--size 2K`, 2752×1536; prompt `garden-dawn-meadow.txt`; wzorce: mapa Stawu `garden-lily-pond.webp`, mapa krainy v8, `tiles.png`): 0,143124 USD, bez poprawki. WebP `assets/lands/garden-dawn-meadow.webp`.
- **Miejsca i poziomy** (każde przejście odsłania jedno miejsce):

  | Przejście | Odsłania |
  |---|---|
  | wejście do ogrodu → poziom 1 | pole maków w porannej rosie |
  | 1 → 2 | pagórek dzwonków i stokrotek |
  | 2 → 3 | pasieka wśród kwitnącego wrzosu |
  | 3 → 4 | stara studnia oplątana powojem |
  | 4 → 5 | dzika wiśnia w pełnym rozkwicie |

  - Po poziomie 5 ogrodnik wyrusza na mapę krainy (osobna scena, poza tym krokiem).
  - Na mapie pasieka leży przy drodze przed studnią, więc kolejność 3 i 4 jest zamieniona względem listy Tomasza.
- **Ścieżka** na mapie tworzy pętlę (dolny odcinek wraca do wejścia). Droga ogrodnika idzie środkową odnogą wokół pagórka, górą obok pasieki, za daszkiem studni do wiśni i nie używa dolnego odcinka.
  - Gęste punkty z koloru piasku, wygładzone, sprawdzone nakładką ze stopami.
  - Daszek studni zasłania ogrodnika idącego za studnią: nowy element `occluders` (wycinek mapy nad postacią).
- **Mgła wyraźna:** gęstsza, z miękką poświatą, kilka plam nad każdym nieodkrytym miejscem (także pierwszym), z dala od drogi do miejsca.
- `ogrod.html`:
  - 5 przejść, „Odtwórz wszystkie po kolei”;
  - etykieta „Wejście do ogrodu” / „Poziom n” → „Poziom n+1”;
  - napis „Poziom n · Łąka o świcie” nad nazwą miejsca, „Odkryte n z 5 miejsc ogrodu”;
  - 5 podglądów tła gry (Q435);
  - współrzędne w `assets/lands/garden-dawn-meadow.json`.
- Mapa Stawu (`garden-lily-pond.*`) zostaje w paczce jako materiał szkicu (wzorzec stylu mapy Łąki); strona już jej nie używa.

## Szkic ogrodu „Staw z liliami”: nowy model postępu (2026-11-27, poza rewizją)

- Tomasz: „tak” na Q433–Q435, zgoda na mapę ogrodu do 0,30 USD. Nowy model:
  - kraina = 4 ogrody, 12 poziomów;
  - ogród = 3 poziomy i własna malowana mapa z 3 elementami do odsłonięcia;
  - poziom co 800 punktów.
  - Zasada „do połowy drogi” i 12 postojów na mapie krainy (przeróbka 4 A2) przestają obowiązywać. Strony A2 i A3 bez zmian w tym kroku.
- **Nowa strona `ogrod.html`** (link „Ogród (szkic)” w pasku narzędzi):
  - wybór przejścia „Poziom 1 → 2”, „Poziom 2 → 3”, „Poziom 3 → ogród ukończony” oraz „Odtwórz wszystkie po kolei”;
  - oś czasu i opis sekund przeliczane dla wybranego przejścia; `?step=k` otwiera przejście k.
- **Przejście poziomu:**
  - plansza odpływa w płatki, przygaszone tło gry rozjaśnia się w mapę ogrodu;
  - ogrodnik idzie środkiem ścieżki od wejścia albo od poprzedniego miejsca do kolejnego miejsca pod mgłą;
  - staje, obraca się przodem, podnosi rękę; dopiero wtedy mgła nad miejscem się rozwiewa; opuszcza rękę;
  - napis „Poziom n · Staw z liliami” nad nazwą miejsca i „Odkryte k z 3 miejsc ogrodu”;
  - kamera ustawia kadr wokół odkrytego miejsca, wraca przygaszenie, plansza wraca.
  - Czasy: 9,1 s (1 → 2), 11,6 s (2 → 3, jeden obrót na zakręcie), 11,7 s (3 → ukończony).
- **Ostatnie przejście** kończy się odjazdem kamery na cały ogród i zapowiedzią „Dalej: mapa krainy Wiosenna Łąka” (droga do kolejnego ogrodu, scena A2), bez powrotu planszy.
- **Tło gry (Q435):** fragment mapy ogrodu wokół ostatnio odsłoniętego miejsca, przygaszony i lekko rozmyty pod planszą (na poziomie 1: wejście do ogrodu). Na stronie są 3 podglądy tła po poziomach.
- **Mapa ogrodu** (`--size 2K`, 2752×1536):
  - `assets/generated/garden-lily-pond.png` (prompt `garden-lily-pond.txt`, wzorce: mapa krainy v8, `tiles.png`): 0,141996 USD — pomost był na środku stawu, przy końcu ścieżki (nierówne odstępy);
  - poprawka `garden-lily-pond-v2.png` (prompt `garden-lily-pond-v2.txt`, wzorce: v1, mapa v8): 0,14166 USD — pomost przeniesiony na górny lewy brzeg, w połowie drogi;
  - razem 0,283656 USD. WebP `assets/lands/garden-lily-pond.webp`.
- **Miejsca** (w kolejności ścieżki): 1 Mostek nad strumieniem, 2 Pomost z łódką, 3 Różana altana.
  - Współrzędne wejścia, miejsc, postojów, mgły i ścieżki są w `assets/lands/garden-lily-pond.json`.
  - Ścieżka: gęste punkty z koloru piasku, na mostku środkiem pomostu, sprawdzone nakładką ze stopami postaci.
  - Mgła leży tylko nad miejscami, z dala od drogi do nich.

## Szkic A2, przeróbka 4: każde przejście poziomu Wiosennej Łąki (2026-11-27, poza rewizją)

- Tomasz chce zobaczyć przejście każdego poziomu, żeby sprawdzić, że ogrodnik idzie drogą po kolei, a nie zawsze do tego samego miejsca.
- **Wybór przejścia** w `przejscie-poziomu.html`: przyciski 1 → 2 … 11 → 12 oraz „Odtwórz wszystkie po kolei” (przejścia jedno po drugim, przerwa 0,9 s na planszy). Oś czasu, opis sekund i suwak przeliczają się dla wybranego przejścia. Parametr `?lv=n` otwiera przejście n → n + 1.
- **Zasada drogi (Q427, ogród trwa 2 poziomy):**
  - poziom nieparzysty stoi w ogrodzie (punkt `stop`), parzysty w połowie długości łuku odcinka do następnego ogrodu;
  - przejście na poziom parzysty: z ogrodu przez pierwszą połowę odcinka; mgła nad następnym ogrodem zostaje; obrót przodem, ręka w górę, napis „Poziom n · ogród” bez „Nowy ogród”; krótsze (6,5–8,1 s);
  - przejście na poziom nieparzysty: od połowy drogi do nowego ogrodu, pełna sekwencja z A2 (staje, przodem, ręka, mgła się rozwiewa, napis „Nowy ogród · Poziom n · ogród”, nowe tło); 8,5–10,8 s;
  - na starcie mapa w stanie poziomu: ogrody do bieżącego odkryte, dalsze pod mgłą (dodana mgła nad Kwietną ścianą), ślad kwiatów na całej przebytej drodze.
- Dotychczasowy przykład 4 → 5 szedł z Kwietnej ściany do Stawu w jednym kroku; teraz 4 → 5 idzie od połowy odcinka 2 → 3 (przy nawrocie ścieżki) do Stawu z liliami.
- `assets/lands/map-spring-meadow-v6.json`:
  - nowy odcinek `6-7` (leśna ścieżka od polany świetlików w głąb lasu, granica krainy) — połowa tego odcinka to postój poziomu 12;
  - `levels`: punkty postoju poziomów 1–12, połowy liczone skryptem w połowie długości łuku krzywej Catmulla-Roma;
  - poziomy 6 i 10 stoją blisko siebie przy rozwidleniu nad stawem, bo droga do polany świetlików wraca przez to rozwidlenie (układ mapy).
- Linie nowości poziomów (akcent ramy przy nowym ogrodzie, dekoracja przy drugim poziomie) są treścią przykładową szkicu.
- Bez generowania obrazów. Zmiana krainy (A3) bez zmian.

## Szkic A3: zmiana krainy (2026-11-27, poza rewizją; baza r7.4 + szkice A1, A2)

- Brief Lidera A3 (Tomasz: „ok, rób A3”): klikalny szkic sceny zmiany krainy, awans z poziomu 12 (Noc świetlików, ostatni ogród Wiosennej Łąki) na poziom 13 (Różana brama, pierwszy ogród Letniego Różanego Ogrodu).
  - Nowa strona `zmiana-krainy.html`, link „Zmiana krainy (szkic)” w pasku narzędzi podglądu (`BG.previewToolbar`).
  - Manifest, stany, ID i fixtury r7.4 bez zmian.
- Decyzje: spektakularniej niż przejście poziomu, ok. 16 s (Q430); gra w całości przy każdej zmianie krainy, bez przyspieszania (Q431); plansza się nie czyści (Q428).
- **Przebieg (16,4 s):**
  - rozkwit planszy w płatki 0–3 s;
  - mapa wiosny 1,5 s; ogrodnik idzie do polany świetlików 2,0–3,5 s, przodem 3,65 s;
  - kamera wznosi się nad całą krainą 3,7–5,3 s, przebyta ścieżka rozbłyskuje złotem 3,9–5,3 s;
  - przejście pór roku 5,3–7,6 s: lato rozlewa się od złotej ścieżki (maska wzdłuż ścieżki), kwiaty lata wzdłuż ścieżki, złota godzina → słońce lata, płatki wiśni → płatki róż; mgła lata od 6,9 s;
  - kamera opada 7,6–8,7 s; ogrodnik wchodzi do Różanej bramy 8,5–10,3 s;
  - przodem 10,5 s, ręka w górę 10,82 s, mgła nad Różaną bramą rozwiewa się 11,0–12,5 s, ręka w dół 12,6 s;
  - etykieta 12,7 s, napis „Nowa kraina · Letni Różany Ogród · Poziom 13 · Różana brama” u dołu kadru 12,9–14,9 s, nowe kwiaty od 13,4 s;
  - mapa gaśnie 14,3 s, plansza wraca 14,6–15,4 s, klocki przebarwiają się falą od środka na letnie kafle 15,1–16,3 s (mak → róża, słonecznik → lilia tygrysia, stokrotka → rumianek, kropla → hortensja, wrzos → lawenda), także w trójce.
- **Mapa Letniego Różanego Ogrodu** (`--size 2K`, 2752×1536):
  - `assets/generated/map-summer-rose-garden.png` (prompt `map-summer-rose-garden.txt`, wzorce: mapa v8, `tiles-summer.png`, `bg-summer-desktop.webp`): 0,143194 USD — w prawym górnym rogu niebo i horyzont, ścieżka z rozgałęzieniami;
  - poprawka `map-summer-rose-garden-v2.png` (prompt `map-summer-rose-garden-v2.txt`, wzorce: v1, mapa v8, kafle lata): 0,1444502 USD — niebo zniknęło tylko częściowo (pas mgły i wzgórz u góry), rozgałęzienia zostały; użyta, bo lepsza od v1.
  - Razem 0,2876442 USD. WebP `assets/lands/map-summer-rose-garden.webp`.
  - Ogrody lata: Różana brama, Lawendowe pole, Fontanna hortensji, Staw lilii tygrysich, Rumiankowe wzgórze, Różana altana.
- **Ścieżka lata** w `assets/lands/map-summer-rose-garden.json`: odcinek od wejścia na mapę do Różanej bramy, gęste punkty (co ok. 15–25 px), sprawdzone nakładką ze stopami postaci; dalsze odcinki (krok A4) nieodczytane. Wiosna: ostatni kawałek odcinka 5 → 6 z `map-spring-meadow-v6.json`.
- Dźwięk tylko na osi czasu: fanfara krainy, muzyka wiosny → lata, dzwonki, akord krainy.

## Szkic A2, przeróbka 3: ogrodnik po ścieżce, ręka przed mgłą (2026-11-27, poza rewizją)

- Tomasz: „ogrodnik nie idzie po ścieżce, kwiaty nie trafiają na ścieżkę, robi jakieś skróty; jak dojdzie, to niech najpierw się obróci wprost, podniesie rękę, mgła się wtedy rozchodzi, a jak się rozejdzie, to wtedy pokazujemy opis poziomu”.
- **Ścieżka:** `assets/lands/map-spring-meadow-v6.json` ma teraz gęste punkty środka ścieżki (co ok. 15–25 px) dla wszystkich odcinków 1 → 6, a stopy przy ogrodach leżą na środku ścieżki.
  - Środek pasa piasku wykryty z koloru na obrazie 2K wzdłuż normalnych do prowadnicy (`tmp/tasks/BLG-22/work/r73/path/trace.cjs`), sprawdzony nakładkami.
  - Ręcznie poprawione: 1 → 2 (słoneczna trawa ma kolor piasku), fragment nad labiryntem i leśna ścieżka do polany (cień).
  - Odcinek 2 → 3: 40 punktów, z łukiem spod furtki, nawrotem i mostkiem; postać i kwiaty śladu są na piasku (`tmp/tasks/BLG-22/work/r73/sciezka-nakladka.png`).
- **Ruch:** krzywa Catmulla-Roma przez te punkty, stała prędkość wzdłuż długości łuku (prędkość z przeróbki 2), ruszanie i hamowanie po 0,3 s na odcinku.
  - Zakręty z obrotem bez zmian w zasadzie (zawrócenie w poziomie ≥ 20 px).
  - Marsz 2,7–4,73 s, obrót 4,73–5,37 s, marsz 5,37–6,21 s, obrót 6,21–6,85 s, mostek i brzeg stawu 6,85–8,3 s.
  - Kwiaty śladu na tej samej krzywej, 6 px od środka (było 9).
- **Koniec sceny (13,4 s):**
  - 8,3 s staje (mgła cała), oddech 0,2 s;
  - 8,5 s półobrót, 8,62 s przodem;
  - 8,82 s podnosi rękę;
  - 9,0–10,5 s mgła nad stawem rozwiewa się (ręka w górze cały czas);
  - 10,6 s opuszcza rękę;
  - 10,7–11,2 s etykieta, 10,9–12,9 s napis (nowość od 11,4 s);
  - mapa gaśnie 12,3–13,1 s, plansza wraca 12,6–13,4 s;
  - powtórka ×3 ok. 5,1 s.
- Czasy końca w kodzie liczone od dojścia (`ARR`, `TURN_AT`, `HAND_UP`, `LIFT`, `GONE`, `HAND_DOWN`, `PILL`, `TITLE`, `FADE`, `BACK`); oś czasu i opis na stronie przeliczone. Bez generowania.

## Szkic A2, przeróbka 3: mgła rozwiewa się po dojściu (2026-11-27, poza rewizją)

- Tomasz: „mgła się rozchodzi za szybko, powinna dopiero jak ogrodnik dojdzie, chwilę zaczeka, mgła się rozchodzi, a ogrodnik patrzy na wprost i podnosi rękę. Reszta ok.”
- **Nowy koniec sceny (12,5 s zamiast 11,9 s):**
  - dojście do stawu 7,32 s, mgła nad stawem jeszcze cała;
  - czekanie 7,32–8,22 s: ogrodnik stoi i lekko oddycha (bez obrotu do stawu);
  - mgła nad stawem rozwiewa się 8,22–9,72 s, staw rozbłyskuje od 8,22 s;
  - w tym czasie ogrodnik odwraca się przodem (półobrót 8,22 s, przodem 8,33 s) i od 8,5 s podnosi rękę, ręka w górze do 9,72 s, potem stoi przodem;
  - etykieta 9,8–10,3 s; napis u dołu 10,0–12,0 s, nowość od 10,5 s;
  - mapa gaśnie 11,4–12,2 s, plansza wraca 11,7–12,5 s;
  - powtórka ×3 ok. 4,2 s.
- Oś czasu i opis na stronie przeliczone; moment mgły i ręki w kodzie: `LIFT` = 8220 ms, `LIFT_MS` = 1500 ms.
- Mgła nad stawem nieco węższa przy mostku (plamy przesunięte w lewo), żeby ogrodnik na mostku i przy jego stopie nie wchodził w mgłę; sprawdzone na klatkach mostka (6,9 s) i czekania (7,8 s). Mgła dalej miękka. Bez generowania.

## Szkic A2, przeróbka 3: mapa 2K i miękka mgła (2026-11-27, poza rewizją)

- Uwagi Tomasza po teście v6:
  - „widzę chmury, a nie mgłę, które za dużo zasłaniają, lepsza była mgła”;
  - „mgła powinna zasłaniać mniej, żeby ogrodnik idący po drodze nie wchodził w chmury”;
  - kwiaty na deskach mostka zostają.
- **Mgła:** malowane chmury `fog-1…4.webp` zastąpione miękką, półprzezroczystą mgłą CSS w duchu wersji z v3, ale tylko nad samymi nieodkrytymi ogrodami.
  - Tabela `FOG` w scenie: elipsy w pikselach mapy. Staw 4 plamy, labirynt 3, Ogród o zmroku 1, polana 2.
  - Mgła trzyma się z dala od ścieżki i od postaci idącej ścieżką (postać sięga 92 px nad stopy).
  - Rozwiewa się nad stawem bliżej (przesunięcie 70 px, skala 1,4 zamiast 160 px i 1,7).
  - Kolorów mapy poza ogrodami nie gasi.
  - Sprawdzone na klatkach marszu, obu zakrętów, mostka i pauzy, na mac-wide i iphone-standard.
- **Mapa 2K** (`process image generate --size 2K`):
  - v7 (`map-spring-meadow-v7.txt`: prompt v6 z wzorcem układu v6, kafle i arkusz ogrodnika): 2752×1536, ale model wmalował w mapę dwie postacie ogrodnika (z wzorca postaci) — odrzucona.
  - Poprawka v8 (`map-spring-meadow-v8.txt`: wzorce mapa v6 i kafle, bez arkusza ogrodnika, „no people”): 2752×1536, bez postaci, układ jak v6 (siatka sprawdzona) → `assets/lands/map-spring-meadow-v8.webp`.
  - Rysowana w polu 1376×768, więc współrzędne z `map-spring-meadow-v6.json` obowiązują bez zmian. Przy przybliżeniu kamery obraz jest ostry.
- **Obrazy z generatora w tym kroku:**
  - `map-spring-meadow-v7.png`: 0,142916 USD;
  - `map-spring-meadow-v8.png`: 0,142374 USD;
  - razem 0,28529 USD.
- Usunięte nieużywane: `assets/lands/fog-1…4.webp`, `assets/lands/map-spring-meadow-v6.webp`. `assets/generated/fog-clouds.png` i `map-spring-meadow-v6.png` z pochodzeniem zostają.

## Szkic A2, przeróbka 3: mapa od zera i malowana mgła (2026-11-27, poza rewizją)

- Tomasz: „ok” na oba kroki — mapa od zera bez wzorca układu oraz malowana mgła zamiast białych plam CSS. Limit kroku 0,60 USD.
- **Mapa:**
  - `assets/prompts/map-spring-meadow-v4.txt`: opis 6 miejsc w tej samej kolejności, kręta ścieżka, złota godzina, długie cienie, głębokie nasycone kolory, połyski. Jedyny wzorzec: arkusz kafli `assets/generated/tiles.png`, bez map i teł.
  - v4: żywa, ale ścieżka rozlewa się w szerokie place, a staw jest podwójny.
  - Poprawka v5 (`map-spring-meadow-v5.txt`, wzorzec układu v4 + arkusz ogrodnika dla stylu): model oddał niemal ten sam obraz.
  - Poprawka v6 (`map-spring-meadow-v6.txt`, bez wzorca układu; wzorce: kafle i arkusz ogrodnika): jedna wąska ścieżka, jeden staw, głębokie światło, świecąca polana świetlików, malowana faktura.
  - Wybrana v6 (bije v3: kontrast, głębia, szczegóły) → `assets/lands/map-spring-meadow-v6.webp`.
- **Współrzędne v6** w nowym pliku `assets/lands/map-spring-meadow-v6.json`, odczytane z siatki 1,3–2×; `map-spring-meadow.json` dalej opisuje mapę v1.
  - Ścieżka 2 → 3 na v6 zawraca dwa razy: spod furtki w prawo, w górę do mostka, przez mostek w prawo i prawym brzegiem stawu.
  - `walkPlan` wyznacza zakręty sam: zawrócenie w poziomie o co najmniej 20 px.
  - Marsz 2,7–4,52 s, obrót 4,52–5,16 s, marsz 5,16–5,74 s, obrót 5,74–6,38 s, marsz przez mostek 6,38–7,32 s, obrót do stawu 7,32–7,96 s, stoi do 8,6 s, potem przodem i macha.
  - Prędkość i długość kroku jak w przeróbce 2. Reszta osi czasu bez zmian (napis 9,4 s, scena 11,9 s).
- **Malowana mgła:**
  - `assets/generated/fog-clouds.png`: 4 chmury na czarnym tle, prompt `assets/prompts/fog-clouds.txt`, wzorzec stylu: mapa v6.
  - Wycięte do `assets/lands/fog-1.webp` … `fog-4.webp` z przezroczystością z jasności (opis w `assets/lands/derived.json`).
  - Każdy nieodkryty ogród ma 4 chmury zamiast białych plam CSS. Nad stawem rozwiewają się (6,2–8,06 s), reszta dryfuje.
- Na iphone-standard kadr pauzy przesunięty bliżej ogrodnika (ogrodnik nie stoi przy krawędzi).
- **Obrazy z generatora w tym kroku:**
  - `map-spring-meadow-v4.png`: 0,140688 USD;
  - `map-spring-meadow-v5.png`: 0,141742 USD;
  - `map-spring-meadow-v6.png`: 0,143648 USD;
  - `fog-clouds.png`: 0,139266 USD;
  - razem 0,565344 USD.
- Usunięty `assets/lands/map-spring-meadow-v3.webp` (scena go już nie używa); `assets/generated/map-spring-meadow-v2/v3.png` z pochodzeniem zostają.

## Szkic A2, przeróbka 3: żywa mapa (2026-11-27, poza rewizją)

- Tomasz o mapie: „czemu mapa jest taka mdła, bez kontrastów i życia… mapa to nie tło, to ma być żywe: żywe kolory, barwy, ultra głębokie kolory i szczegóły, coś premium mega”.
  - Przyczyna: prompt v1 dopasowywał mapę do miękkiego gwaszu teł gry, a tła mają celowo spokojny środek pod planszę.
- **Nowy prompt** `assets/prompts/map-spring-meadow-v2.txt`. Bez teł jako wzorca.
  - Wzorce: obecna mapa wyłącznie dla układu („far too pale… repaint much more vivid”) oraz arkusz kafli `assets/generated/tiles.png` dla żywych kolorów gry.
  - Treść: nasycone kolory, kontrast światła i cienia, złota godzina, połyski na wodzie, bogate detale, mgła tylko przy łące.
- **Poprawka** `assets/prompts/map-spring-meadow-v3.txt`: wzorzec układu v2, mocniejsze światło złotej godziny, długie cienie, głębsze cienie, ostrzejsze krawędzie. v3 jest nieco głębsza od v2 i to ją używa scena.
- **Obrazy z generatora:**
  - `assets/generated/map-spring-meadow-v2.png`: 0,141796 USD;
  - `assets/generated/map-spring-meadow-v3.png`: 0,141708 USD;
  - razem 0,283504 USD, proporcja 16:9, ok. 1376×768 (opcji rozmiaru nadal brak).
- WebP sceny: `assets/lands/map-spring-meadow-v3.webp` (opis w `assets/lands/derived.json`).
  - Układ miejsc i ścieżek jest ten sam co w v1, więc `map-spring-meadow.json` nie zmienił współrzędnych, tylko opis.
  - `map-spring-meadow.webp` (v1) zostaje: jest wzorcem w pochodzeniu `gardener-walk` i `gardener-turn`.
- **Scena:**
  - mgła nad nieodkrytymi ogrodami szybciej zanika na brzegu i ma chłodniejszy odcień;
  - usunięta ogólna biała mgiełka na brzegach mapy (`.lt-haze`), która zmywała kolory odkrytych części;
  - ciepła poświata winiety zmniejszona z 0,22 do 0,1.

## Szkic A2, przeróbka 3: obrót, pauza przy stawie, napis u dołu (2026-11-27, poza rewizją)

- Uwagi Tomasza:
  1. Napis wchodził za wcześnie i zasłaniał miejsce, do którego doszedł ogrodnik.
  2. Na zakręcie ogrodnik skokowo odbijał się lustrzanie; zamiast tego ma najpierw spojrzeć na wprost, potem obrócić się i iść dalej.
  3. Mapa za miękka — czeka na opcję rozmiaru w `process image generate`, mapy nie generowano.
- Scena 11,9 s zamiast 9,3 s; oś czasu na stronie w sekundach rzeczywistych (funkcja `T` z przeróbki 2 to teraz tożsamość). 0–3,4 s bez zmian.
- **Marsz:** odcinek do zakrętu 2,7–5,44 s, obrót 5,44–6,08 s, odcinek do stawu 6,08–7,24 s. Czas ruchu nadal 3,9 s, dzielony według długości odcinków (600 i 256 px mapy). Każdy odcinek rusza i hamuje.
- **Obrót na zakręcie:** półobrót, stoi 3/4, przodem 180 ms, stoi 3/4 w lewo, półobrót w lewo. Lustro przełącza się dopiero po klatce „przodem”.
  - Zakręt jest jeden: nawrót w najdalej wysuniętym w prawo punkcie ścieżki 2 → 3.
  - Kierunek wynika z odcinka, nie z próbki ruchu, więc prawie pionowy fragment ścieżki nie daje już mignięcia w drugą stronę.
- **Krok:** klatka chodu i kołysanie zależą od przebytej drogi, więc stopy nie ślizgają się przy ruszaniu i hamowaniu. W bezruchu postać lekko oddycha.
- **Pauza przy stawie:**
  - Mgła nad stawem rozwiewa się 6,2–8,06 s. Kamera 6,9–8,2 s ustawia ogrodnika i staw razem w górnej części kadru, potem lekko dryfuje.
  - Od zniknięcia mgły do napisu jest ok. 1,3 s spokoju.
  - 8,4–8,9 s zmienia się etykieta na górze. 8,6 s ogrodnik odwraca się przodem, od 8,78 s macha.
- **Napis** 9,4–11,4 s u dołu kadru (wznosi się z dołu), iskry wokół napisu, nowość od 9,9 s; nie zasłania ogrodnika ani stawu.
- **Zakończenie:** mapa gaśnie 10,8–11,6 s, plansza wraca 11,1–11,9 s. Powtórka ×3 ok. 4,0 s.
- **Obraz z generatora:** `assets/generated/gardener-turn.png`.
  - Prompt `assets/prompts/gardener-turn.txt`, wzorce `assets/generated/gardener-walk.png` i `assets/lands/map-spring-meadow.webp`, proporcja 16:9.
  - Koszt 0,142212 USD, bez poprawki.
  - Arkusz ma 4 klatki: stoi 3/4, półobrót z krokiem, przodem, przodem macha.
  - Pasek `assets/lands/gardener-turn.webp` (opis w `assets/lands/derived.json`), postać tej samej wysokości co w chodzie.
- Manifest, stany, ID i fixtury r7.4 bez zmian.

## Szkic A2, malowany ogrodnik (2026-11-27, poza rewizją)

- Po doładowaniu konta: `assets/generated/gardener-walk.png` z generatora (prompt `assets/prompts/gardener-walk.txt`, wzorzec stylu `assets/lands/map-spring-meadow.webp`, 21:9), 0,139608 USD, bez poprawki. Arkusz ma 6 spójnych klatek chodu.
- Pasek klatek `assets/lands/gardener-walk.webp` (opis w `assets/lands/derived.json`). W `przejscie-poziomu.html` malowana postać zastępuje ogrodnika SVG: klatki zmieniają się skokowo (cykl 570 ms przy wydłużonym marszu), lekkie kołysanie, obrót w stronę marszu, cień; postać ok. 92 px mapy (na ekranie ok. 130–150 px) i idzie nad mgłą, więc jest czytelna przy kamerze.
- Mapa 2× czeka na opcję rozmiaru w `process image generate` (Lider procesu).

## Szkic A2, przeróbka 2 (2026-11-27, poza rewizją)

- Tomasz: „zrób premium, przejście ludzika po mapie trochę wolniejsze … o 50% dłuższe”. Marsz ogrodnika 2,7–6,6 s (3,9 s zamiast 2,6 s), spokojniejszy krok; wszystko po marszu przesunięte o +1,3 s, scena 9,3 s (zastępuje „ok. 8 s” z Q430; powtórka ze stuknięciem nadal ×3). Oś czasu na stronie przelicza warstwy funkcją `T`.
- Rozkwit na początku wzmocniony bez generowania: płatki wylatują z kafli planszy falą od środka (kolor pola), flara światła z poświatą, migoczące iskry unoszą się z dołu, duże rozmyte płatki na pierwszym planie (głębia), 7 kwiatów z malowanych płatków.
- Ogrodnik (SVG) większy o ok. 45% do czasu malowanej postaci.
- `assets/lands/map-spring-meadow.json`: wszystkie odcinki ścieżki odczytane z siatki w powiększeniu 2× (1 → 2, 2 → 3, 3 → 4, 4 → 5, 5 → 6), nowe punkty postoju przy ogrodach; uwaga, że mostek prowadzi na wodę, a polana świetlików jest osiągalna tylko północną ścieżką.
- **Nie zrobione (wymaga obrazów):** malowana postać ogrodnika — prompt `assets/prompts/gardener-walk.txt` (arkusz 6 klatek chodu w jednym rzędzie, 21:9, wzorzec stylu: mapa) gotowy, generator odmówił: OpenRouter 402 („requires at least $1.00 in balance for image output”), bez obrazu i bez kosztu. Mapa 2×: `process image generate` nie przekazuje rozdzielczości wyjścia (tylko `aspect`), więc obraz ma zawsze ok. 1376×768; 2× wymaga opcji rozmiaru w komendzie (zmiana procesu) albo kilku obrazów-kafli mapy (ok. 4 × 0,14 $).

## Szkic A2, przeróbka: przejście poziomu na mapie krainy (2026-11-27, poza rewizją)

- Uwagi Tomasza do szkicu A2: scena ma być premium, nie mechaniczna; zamiast kółek połączonych kreską — malowana mapa świata, po której ogrodnik faktycznie idzie, z mgłą nieodkrytych terenów. Q430 i Q431 bez zmian.
- `przejscie-poziomu.html` przerobiona: rozkwit z malowanych płatków w ciepłym, miękkim świetle (0,2–3,4 s), mapa Wiosennej Łąki wyłania się (2,2–2,9 s), ogrodnik z animacją kroku idzie ścieżką z Kwietnej ściany do Stawu z liliami, za nim rozkwitają kwiaty (2,7–5,3 s), kamera płynnie za nim podąża (wygładzenie, wyprzedzenie), mgła nad stawem rozwiewa się (4,9–6,3 s), kamera przybliża staw (5,2–6,4 s), etykieta poziomu zmienia się przed napisem (5,0–5,5 s), napis i nowość (5,6–7,5 s), mapa gaśnie, plansza wraca (6,9–8,0 s). Krzywe ruchu na każdym odcinku osobno (bez liniowych przejść). Usunięta zielona falista linia i stara mapa SVG.
- **Mapa krainy** (trwały element świata, także ekran podróży w kroku A4): `assets/generated/map-spring-meadow.png` z generatora (prompt `assets/prompts/map-spring-meadow.txt`, wzorce stylu `bg-dawn-meadow-desktop.webp`, `bg-lily-pond-desktop.webp`, `bg-hedge-desktop.webp`), WebP `assets/lands/map-spring-meadow.webp`; współrzędne 6 miejsc i ścieżki w `assets/lands/map-spring-meadow.json` (odcinek 2 → 3 dokładny, pozostałe przybliżone).
- **Kafle zimy** w `krainy.html` zamiast notki o braku: `assets/generated/tiles-winter.png` z generatora (prompt `tiles-winter.txt`), wycinki `assets/lands/tile-winter-*.webp` (gwiazda betlejemska, przebiśnieg, ciemiernik, krokus, jaśmin zimowy); opis w `assets/lands/derived.json`.
- Obrazy z generatora w tej przeróbce: 2 (mapa 0,143516 USD, kafle zimy 0,141896 USD; razem 0,285412 USD), bez ponowień.

## Szkic A2: przejście poziomu (2026-11-27, poza rewizją; baza r7.4 + szkic A1)

- Brief Lidera A2: klikalny szkic sceny przejścia poziomu (Q430: osobne, spektakularne wydarzenie zamiast karty, ok. 8 s, gra stoi; Q431: pierwsze przejście ogrodu w całości, od drugiego stuknięcie przyspiesza, nie pomija). Nowa strona `przejscie-poziomu.html` (link „Przejście poziomu (szkic)” w pasku narzędzi podglądu, `BG.previewToolbar`); manifest, stany, ID i fixtury r7.4 bez zmian.
- Scena „Poziom 5 · Staw z liliami” (kraina 1 ma 6 ogrodów po 2 poziomy, więc 4 → 5 to przejście z Kwietnej ściany do Stawu z liliami): plansza odpływa (0–0,8 s), rozkwit z promieniami, kwiatami, płatkami i motylami (0,5–3,6 s), mapa podróży z przelotem znacznika i zapalaniem ścieżki (2,4–5,2 s), napis i linia nowości (4,8–7,2 s), przenikanie tła (5,0–6,2 s), nowa etykieta poziomu (6,2–6,8 s), powrót planszy (7,0–8,0 s). Powtórka: stuknięcie przyspiesza całą scenę ×3. Strona ma przełącznik mac-wide / iphone-standard, suwak klatki i oś czasu warstw W1–W8 i dźwięku.
- Grafika: istniejące tła ogrodów (6 motywów), płatki i kafel; mapa, droga, znacznik ogrodnika, kwiaty, motyle i ikona nowości to własne SVG/CSS. **Bez wywołań generatora.** Dźwięku prototyp nie odtwarza — miejsca fanfary `level-up` i dzwonków opisuje oś czasu.

## Szkic A1: krainy (2026-11-27, poza rewizją; baza r7.4)

- Brief Lidera A1: szybki podgląd wyglądu 4 krain do oceny gustu przez Tomasza. Nowa strona `krainy.html` (link „Krainy (szkic)” w pasku narzędzi podglądu, `BG.previewToolbar`); manifest, stany, ID i fixtury r7.4 bez zmian.
- Krainy: 1 Wiosenna Łąka (obecna gra, kafle i tło Łąki o świcie), 2 Letni Różany Ogród (róża, lilia tygrysia, rumianek, lawenda, hortensja), 3 Złoty Sad (dalia, chryzantema, rudbekia, aster, zawilec), 4 Szronowy Ogród (tło; kafli brak).
- **Obrazy z generatora** (`process image generate`, model google/gemini-3-pro-image, pochodzenie w `assets/generated/<obraz>.json`, prompty w `assets/prompts/`): `tiles-summer.png`, `tiles-autumn.png` (wzorzec stylu `assets/generated/tiles.png`), `bg-summer-desktop.png`, `bg-autumn-desktop.png`, `bg-winter-desktop.png` (wzorce stylu `bg-dawn-meadow-desktop.webp`, `bg-lily-pond-desktop.webp`). Razem 5 obrazów, 0,706 USD. `tiles-winter` nie powstał: OpenRouter odpowiedział 402 (brak środków na koncie) przy pierwszym wsadzie i dwóch ponowieniach — bez obrazu i bez kosztu.
- Wycinki WebP w `assets/lands/` (opis i luminancje w `assets/lands/derived.json`). Arkusze kafli mają po 8 kafli; wybrane 5 z promptu.

## r7.4

- Rewizja bazowa: `r7.3` (w `prototype/` pod Gitem przed tą zmianą). Rewizja docelowa: `r7.4`.
- Wejście: brief Lidera — punktacja aplikacji od 2026-11-20 (decyzje Tomasza Q394–Q402); różnica S-2 `level-thresholds-q371` ma zniknąć. Zmiana liczb i danych stanów, **nie wyglądu**: ramki, kolory, ilustracje, układy i animacje kart bez zmian.
- Migracje ID: brak (`id_migrations: []`); publiczne ID elementów bez zmian.
- **Reguły** (`assets/bloomgrid-rules.js`, `BGRules.score`, `BGRules.play`, `BGRules.levelOf`, `BGRules.emptyBonus`, `BGRules.X`; źródło: R-2.1–R-2.4, R-2.10, R-2.11, R-2.13 i `source/app/game-engine/domain/scoring.ts`, `level.ts`): X = 80; położenie bez linii 0 punktów (było: liczba pól); k linii naraz X·3^(k−1) (było 80·k²); linia jednego koloru +9X = 720 (było +500); Pełne podlanie +6X = 480 (było +500); Pusta grządka liczona w `play` z reguły — klasyczna max(12X, 6X × poziom sprzed ruchu), wyzwanie dnia 25X (było: premia z danych stanu `move.emptyBonus`); poziom = 1 + ⌊wynik / 800⌋ (`BG.levelOf`, było: progi Q197/Q371 300, 800, 2000, 3500, 6000, 9000, potem co 4000). Motyw z kręgu od poziomu 1 bez zmian.
- **Karty** (`assets/bloomgrid-ui.js`): karta punktów tylko przy ruchu z linią (ruch bez linii nie ma karty „położony klocek”); karta 6 „+480” z reguły (`6 · X`); premia Pustej grządki w karcie 4 z `move.points.empty`. Plakietka podglądu linii jednego koloru i jej tekst dla czytnika: „+720” (`bonus_badge`, `bonus_sr`, pl i en).
- **Stany — wyniki i ruchy** (`assets/fixtures.json`; wartości z danych aplikacji `tests/support/prototype-state-data.ts`, wynik sprzed ruchu jako wielokrotność X):
  - bez ruchu: `game.classic-resumed`, `game.dragging-fits`, `game.save-error`, `game.crash`, `game.music-muted`, `game.watering-bud`, `game.watering-flower` 2400 (było 2340 / 2840), `home.resume-available` zapis 2400; `game.dragging-line-preview` 4240 (6210; także okaz katalogu); `game.level-5` 3920 (5940); `game.level-6` 4480 (6480); `game.over-classic`, `game.no-moves-classic` (pl i en) 4080 (6842); `game.over-classic-new-record` 22 000 (21 360); `game.over-classic-tied` bez zmian (18 420 = rekord fixture);
  - z ruchem (sprzed → po): `game.line-clear` 1680 → 1760; `game.color-bonus`, `game.combo-color`, `game.flower-bed` 1680 → 2480; `game.combo` 3280 → 3520; `game.level-up-praise` 1600 → 2560; `game.praise-great` 1680 → 1920; `game.praise-wonderful` 2480 → 3200; `game.praise-amazing` 3280 → 5920; `game.praise-paradise` 4080 → 11 040; `game.queue-points`, `game.queue-drops`, `game.queue-level` 1680 → 2400; `game.move-card-record` 4640 → 4880 (rekord 4700); `game.full-watering` 6400 → 7120; `game.empty-garden` 4560 → 7520 (premia 2880, awans 6 → 10); `game.empty-garden-level-up` 2320 → 3840 (premia 1440, awans 3 → 5); `game.dragging-under-card` 3280 → 4960;
  - `game.level-up`: plansza, trójka i ruch z danych aplikacji (`level-up-before`: rząd 8 domknięty klockiem single drop), 1520 → 1600, awans na poziom 3 (było: inna plansza, 780 → 864);
  - wyzwanie dnia (aplikacja nie ma tych wyników w danych; najbliższa wielokrotność X): `game.daily-exit-confirm` 880 (860), `game.over-daily`, `game.no-moves-daily` (pl i en) 2160 (2140), `game.over-daily-new-day` 3280 (3310);
  - usunięte pola `move.emptyBonus` i `emptyGarden` (premia z reguły).
- **Tła stanów** (pole `background` = motyw poziomu widocznego w stałej klatce; przed kartą „Nowy poziom” poziom sprzed ruchu, Q360): zmienione `game.color-bonus`, `game.combo-color`, `game.flower-bed` → `lily-pond` (było `hedge`); `game.empty-garden` → `firefly-night` (`dawn-meadow`); `game.move-card-record` → `firefly-night` (`garden-dusk`); `game.full-watering` → `lily-pond` (`firefly-night`); `game.over-classic-tied` → `firefly-night` (`lily-pond`; poziom 24); `game.dragging-under-card` → `garden-dusk` (`hedge`). Tabela „Tła stanów” w `README.md` przeliczona.
- **Usunięty stan:** `game.level-up-no-clear` (manifest, fixture, opis w katalogu) — w nowej grze położenie bez linii nie zmienia wyniku, więc nie ma awansu bez czyszczenia. Odwołania poza `prototype/` poprawia Lider. Manifest ma 51 stanów.
- **Rozbieżność z danymi aplikacji (do decyzji Lidera):** w `tests/support/prototype-state-data.ts` stany `game.praise-wonderful`, `-amazing`, `-paradise` używają tego samego ruchu co `game.praise-great` (2 linie), więc w aplikacji pokazałyby „Świetnie!”. Prototyp zostawia swoje plansze 3, 4 i 5 linii (szczebel pochwały to treść stanu) i bierze z aplikacji wynik sprzed ruchu (31X, 41X, 51X) oraz tło; wyniki po ruchu różnią się od aplikacji (prototyp 3200, 5920, 11 040). Druga: `STATE_BACKGROUNDS['game.color-bonus']` = `hedge` (poziom po ruchu), a prototyp w klatce karty 3 pokazuje poziom sprzed ruchu (`lily-pond`, Q360) — tak samo jak drugi wpis tego stanu w `tests/support/prototype-states.ts` (`lily-pond`).
- **Katalog:** przykładowe liczby kart, które przeczyły regułom, przeliczone: 1 „+80” (było „+243”), 2 „+720” (723), 3 „+800 / 1 linia · Kolorowa rabata +720” (743, +500), 4 „+1200 / 2 linie naraz · Pusta grządka +960” (1243, +1000), 6 „+480” (500), 7 „18 480” (18 421); drabina, karta z awansem, demo Pustej grządki i panele końca przeliczone; okaz „bez czyszczenia” usunięty. Wygląd kart bez zmian.
- **`responsive-spec.md`:** nowa sekcja „Punktacja i poziomy (r7.4)”; dopiski r7.4 przy progach poziomów, premii Pustej grządki, dopiskach i przykładach kart. **`README.md`:** tabela „Tła stanów”.
- Obrazy: bez wywołań generatora i bez zmian obrazów.

## r7.3

- Rewizja bazowa: `r7.2` (zaakceptowana, w `prototype/` pod Gitem przed tą zmianą).
- Rewizja docelowa: `r7.3`.
- Wejście: brief Lidera BLG-22 (zgłoszenie Tomasza: komunikaty niespójne, za krótkie, elementy przy wyniku za blisko, mały kwiatek, pełne podlanie bez efektu), decyzje Reprezentanta Q339–Q347 i odpowiedzi na pytania Designera Q348–Q354 (2026-11-16), spis `tmp/analysis/komunikaty-chwilowe-spis.md`. Rozstrzygnięcia Designera 1–7 z pytań przyjęte bez weta.
- Migracje ID: brak (`id_migrations: []`) — żadne publiczne ID nie zostało zastąpione innym. Zmiana znaczenia `element.game.level-up` i usunięte ID niżej.
- Obrazy: **bez wywołań generatora**. Nowe i zmienione WebP to wycinki z istniejących oryginałów r7 (`assets/generated/plant-*.png`, pochodzenie w ich `.json`), opis w `assets/img/derived.json` (klucz `r7_3_plant`, wpisy `plant-*.webp`):
  - `assets/img/plant-1…5.webp`, `plant-wilt.webp` — ponownie wycięte w 132×144 (2× ramki 66×72; było 88×96), bo roślina pigułki jest większa;
  - nowe `assets/img/plant-3-big.webp`, `plant-4-big.webp`, `plant-5-big.webp`, 352×384 (2× ramki 176×192) — ostre obrazy powiększonego kwiatka wskaźnika w święcie pełnego podlania (`plant-1-big`, `plant-2-big` z pierwszej wersji r7.3 usunięte, sekcja „Poprawka” niżej).

### Korekta Q366: osiem kart, każda inna (Tomasz, 2026-11-17)

Tomasz o kartach samego tekstu: „karty mają być piękne, każda inna”. Propozycję w sekcji katalogu „Komunikaty chwilowe” zaakceptował: „ładne, niech będą i użyjmy w grze”. Ta sekcja zastępuje „Ujednolicenie” niżej w wyglądzie, czasie i efektach poza kartą.

- **Wspólne:** jedno miejsce, jedna karta naraz w kolejce, czas na przeczytanie, kremowa ramka z obrysem i cieniem, fonty i rozmiary (nagłówek 22 / 26 px, liczba 32 / 42 px, podpis 13 / 15 px; telefony / mac-wide), ilustracja po lewej (76 / 100 px), tekst do lewej.
- **Własne dla każdej karty** (`data-art` 1–8, `data-sound`, `data-duration-ms`): 1 punkty — pięć kafli na pasie ziemi, zieleń, `line` (bez czyszczenia `place`); 2 pochwała — złota rozeta, gwiazdki według szczebla, `praise-*`; 3 Kolorowa rabata — łuk kwiatów wiśni, malina, `flower-bed`; 4 Pusta grządka — mini-plansza w płatkach, girlanda i opadające płatki, złoto, `empty-garden`; 5 kropelki — konewka i licznik kropelek, błękit, `watering-drop`; 6 Pełne podlanie — złoty kwiat na promieniach, rozbłysk płatków, girlanda, `watering-grow`; 7 nowy rekord — puchar w wieńcu, konfetti, `new-record`; 8 nowy poziom — okno z tłem nowego poziomu, zieleń, `level-up`. Szczegóły: `responsive-spec.md`, „Osiem kart”, i katalog `component.move-card`.
- **Karty punktów (doprecyzowanie Lidera):** karty 1–4 to warianty jednej karty punktów ruchu; ruch pokazuje dokładnie jedną (R-2.9: Pusta grządka, Kolorowa rabata, pochwała z liczby linii, zwykłe punkty). Kolejka ruchu ma najwyżej 4 karty.
- **Czas:** max(2000, 1200 + 40 ms × liczba znaków), zaokrąglony do 100 ms; karty 4, 6, 8 co najmniej 3000 ms (2–3,4 s; było 2000 ms dla każdej). Rozkwit kwiatka wskaźnika trwa tyle co karta 6 (3000 ms).
- **Pusta grządka (doprecyzowanie Lidera, Q241):** trójka pojawia się po 1900 ms (wyjątek od Q136, także przy reduced-motion); stała klatka `game.empty-garden` pokazuje puste miejsca trójki. Nowe: pominięcie stuknięciem albo klikiem w ekran gry po 600 ms (`interaction.game.empty-garden-skip` — karta 4 znika, trójka od razu, następna karta).
- **Usunięte efekty poza kartą:** płatki na polach planszy przy Pustej grządce (w stanie i na żywo; `BG.emptyBloomFrame`), builder napisu `BG.emptyGarden` i martwe reguły CSS święta pełnego podlania (`.bg-fullw*`, `fw-*` poza rozkwitem kwiatka) i Pustej grządki (`.bg-empty-*`, `fx-empty*`). Osobnego napisu „Pełne podlanie!” przy pigułce nie ma (usunięty w Q367; teraz także jego CSS). Zostaje rozkwit kwiatka wskaźnika przy karcie 6 i zwykłe efekty czyszczenia linii na planszy.
- **Runtime:** wygląd kart jest w `bloomgrid-ui.js` (`BG.CARD_ART`, `BG.cardArt`, `BG.cardMs`, `BG.moveCard`) i `bloomgrid.css` (blok „korekta Q366”); katalog używa tych samych funkcji. `BG.fx.card` bierze czas z karty i odtwarza jej efekt (klasa `is-play`).
- **Stany, fixtury, ID:** stany i scenariusze bez zmian (karta wynika z ruchu scenariusza; `game.queue-*`, `game.full-watering`, `game.empty-garden*`, `game.praise-*`, `game.flower-bed`, `game.move-card-record`, `game.level-up*` pokazują nowe karty); teksty fixtur bez zmian. Publiczne ID bez zmian, `id_migrations: []`; nowe ID interakcji `interaction.game.empty-garden-skip`.
- **Obrazy:** bez wywołań generatora; ilustracje to własne SVG i istniejące obrazy (`tile-*-s`, `petal-*`, `plant-3/4/5-big`, `bg-*-phone`).
- **Plakietka „+500” po ruchu (decyzja Lidera po korekcie):** usunięta z planszy przy linii jednego koloru (animacja `fx.sweep` i stała klatka czyszczenia), bo powtarza kartę 3 — komunikaty tylko w jednym miejscu (Q366). Złoty błysk linii i rozkwit czyszczenia zostają jako animacja planszy. Plakietka „+500” zostaje w podglądzie przeciągania nad linią jednego koloru (wymaganie R-1.4). Usunięte reguły CSS `fx-badge`.
- **`interaction.game.empty-garden-skip`:** przyjęte przez Lidera (wykonanie Q241 i Q370).
- **Karta na telefonach (poprawka Lidera po zrzutach r7.3):** spod karty prześwitywał wynik, a dolna krawędź tabliczki wyniku wystawała. Teraz karta jest nieprzezroczysta nad nagłówkiem i wynikiem, tabliczka wyniku, na którą karta zachodzi, na czas karty znika i wraca po kolejce. Półprzezroczystość (Q348) ma tylko część karty nad planszą (gradient tła od górnej krawędzi ramy, `--opaque-h` z `placeCard`); przygaszenie przy przeciąganiu bez zmian.

### Ujednolicenie: jedna karta, osiem treści (decyzje Tomasza Q366–Q368, 2026-11-17)

Tomasz: „powinno być tylko jedno miejsce komunikatów tymczasowych i powinny się one różnić tylko treścią”. Sekcja zastępuje opisy niżej tam, gdzie się różnią.

- **Karta (Q366):** wszystkie komunikaty chwilowe pokazuje `component.move-card` w jednym miejscu, z jednym wyglądem i układem trzech wierszy: nagłówek, duża liczba, podpis drobnym drukiem; pusty wiersz się nie pokazuje. Osiem treści: punkty („+243” / „1 linia”), punkty z pochwałą („Wspaniale!” / „+723” / „3 linie naraz”), Kolorowa rabata, Pusta grządka, kropelki, Pełne podlanie („Pełne podlanie!” / „+500” / „kwiatek zaczyna od nowa”), nowy rekord („Nowy rekord!” / wynik), nowy poziom („Nowy poziom!” / „4” / „Żywopłot”); EN odpowiednio. Każda karta 2000 ms, także Pełne podlanie (było 3000 ms) i Pusta grządka (kolejka od razu, było od 1500 ms). Jedyny akcent: mocniejsza obwódka przy wyższej pochwale.
- **Zmiana znaczenia ID:** `element.game.praise` — nagłówek karty (pochwała, „Kolorowa rabata!”, „Pusta grządka!”; wcześniej pigułka pochwały i napis na planszy); `element.game.move-points` (`component.move-points`) — duża liczba karty punktów, bez rozbicia (Q341 rozbicie usunięte); `element.game.full-watering` — nagłówek karty 6 (wcześniej warstwa święta); `element.game.drops-gain`, `element.game.new-record`, `element.game.level-up` — nagłówki kart 5, 7, 8. Liczba karty punktów nie zawiera premii Pełnego podlania (ma własną kartę „+500”).
- **Podpis (Q368):** bez rachunku pól — co gracz zrobił: „1 linia”, „3 linie naraz”, „położony klocek” (ruch bez linii z rekordem albo poziomem), z dopiskiem „· Kolorowa rabata +500” / „· Pusta grządka +1000”.
- **Usunięte (Q367):** `component.full-watering` (warstwy: złote promienie, poświata, płatki w tle, girlanda na ramie, osobny napis „Pełne podlanie!” przy pigułce, rozbłysk płatków) i `interaction.game.full-watering-skip` (pominięcie stuknięciem — karta jest zwykłą kartą, gra się nie zatrzymuje); przy Pustej grządce napis „Pusta grządka! +N” na planszy (`.bg-empty-garden`) i płatki przez cały ekran; rozbłysk płatków przy „Rajski ogród!”; osobne wyglądy pigułki pochwały, pigułek rekordu i poziomu w karcie. Teksty: `card_cells`, `card_full`, `card_level`, `card_lines_*` w starym brzmieniu (z liczbą punktów). Nowe: `card_place`, `card_empty_head`, `card_full_sub`, `card_level_head`; zmienione: `card_line_1` („1 linia”), `card_lines_few` / `card_lines_many` („{k} linie naraz” / „{k} linii naraz”). Stałe `BG.MOTION`: `fullWatering`, `fullGrow`, `skip`, `cardDelay`, `wither`.
- **Zostaje:** rozkwit kwiatka wskaźnika (`element.game.combo`) w czasie karty „Pełne podlanie!” — teraz 2000 ms; przy Pustej grządce rozkwit pól planszy, doliczanie wyniku i pauza nowej trójki (R-2.10). Logika kropelek bez zmian.
- **Katalog:** nowa pierwsza sekcja „Komunikaty chwilowe” (`data-element-id="specimen.move-cards"`) z 8 kartami w dwóch rozmiarach (telefon, mac-wide) obok siebie, karty `specimen.move-card.<nr>-phone` / `specimen.move-card.<nr>-mac-wide` (karta 2 „Wspaniale!”, karta 5 „+2 kropelki”); sekcje `component.move-card` i `component.move-points` przepisane, sekcja `component.full-watering` usunięta.
- **Stany:** bez nowych i usuniętych; zmieniona treść klatek: `game.full-watering` (karta 6 i kwiatek w szczycie zamiast warstw święta), `game.empty-garden` i `game.empty-garden-level-up` (bez napisu na planszy; karta 4 albo 8), wszystkie stany z kartą (nowy układ wierszy).

### Przeróbka: kropelki Podlewania i kolejka komunikatów (decyzje Tomasza Q355–Q362, 2026-11-17)

Ta sekcja zastępuje opisy niżej tam, gdzie się różnią (seria ×c, karta 2400 ms bez kolejki, drabina z siłą ruchu, wyzwalacz święta przy ×6).

- **Kropelki (Q355, Q357–Q359):** ruch, który czyści L linii naraz, daje L − 1 kropelek; kropelki zbierają się między ruchami i nie znikają; puste ruchy nic nie zabierają, kwiatek nie więdnie. 3 kropelki = święto „Pełne podlanie!” / „Full bloom!” z rozkwitem kwiatka wskaźnika i premią +500, potem od nowa; nadmiar przechodzi dalej. Model punktów prototypu (`bloomgrid-rules.js`): stan `drops` (0–2) zamiast `combo`/`dry`; punkty ruchu `full` (500 × liczba nagród), `dropsGain`, `dropsAfter`.
- **Wskaźnik `element.game.combo` (`component.combo-badge`) — zmiana znaczenia:** kwiatek i trzy kropelki (pełne = zebrane), zawsze widoczny w grze (także przy 0); stopnie 0 kiełek, 1 pąk, 2 kwiat; bez etykiety „×c”. Było: seria ×2…×6 i krople jako zapas do utraty serii.
- **Usunięte (Q362):** licznik ×2…×6, kropelki jako „życia”, więdnięcie po 3 pustych ruchach, premia serii 50·c i część „Podlewanie +N” w rozbiciu punktów; więdnięcie (`BG.fx.wither`, animacje `fx-wither`), obraz zwiędłej rośliny `assets/img/plant-wilt.webp` i stan `game.watering-wilt`; stan `game.watering-gold` (×7 nie istnieje); nieużywane obrazy `plant-2.webp` (listki) i `plant-5.webp` (mały złoty kwiat; złoty kwiat pokazuje święto obrazem `plant-5-big.webp`). Teksty `combo`, `combo_drops_sr`, `card_watering`. Oryginały z generatora i ich pochodzenie zostają w `assets/generated/`.
- **Kolejka komunikatów (Q356, Q360, Q361):** komunikaty ruchu po kolei, każdy osobno: (1) punkty — pochwała, „+N”, rozbicie (z „Pełne podlanie +500”, gdy ruch dał nagrodę); (2) „+1 kropelka” / „+2 kropelki” z podpowiedzią „3 kropelki = Pełne podlanie” albo święto (3000 ms); (3) „Nowy rekord!”; (4) nowy poziom, zawsze na końcu (z nim przenikanie tła i etykieta). Karta kroku 2000 ms (było 2400). Brakujące kroki pomijane; kroki następnego ruchu dołączają na koniec; gra się nie zatrzymuje; stuknięcie pomija tylko święto. Ruch z Pustą grządką: kolejka od 1500 ms po ruchu. Zastępuje Q340 i Q353 (zastępowanie bez kolejki).
- **`component.move-card` — zmiana znaczenia:** karta pokazuje jeden krok (`data-step`: points, drops, record, level) zamiast całego ruchu. Nowe ID `element.game.drops-gain` (krok kropelek). `element.game.new-record` i `element.game.level-up` są teraz osobnymi krokami (duże pigułki), nie wpisami pod punktami. Nowe teksty: `watering_sr`, `card_drops_1`, `card_drops_few`, `card_drops_many`, `card_drops_hint`, `card_full`.
- **Drabina pochwał (Q361; Q363 czeka na Reprezentanta):** tylko z liczby linii naraz: 1 bez pochwały, 2 „Świetnie!”, 3 „Wspaniale!”, 4 „Cudownie!”, ≥ 5 „Rajski ogród!”; Kolorowa rabata i Pusta grządka jak dotąd.
- **Święto pełnego podlania (`component.full-watering`):** wyzwalacz = 3 zebrane kropelki (było: seria ×5 → ×6, Q350); krok 2 kolejki; kwiatek wskaźnika i reszta jak w poprawce niżej. Kilka nagród w jednym ruchu: jedno święto, premia ×n w rozbiciu.
- **Kropelki między grami (Q364, Q365):** w grze klasycznej kropelki (0–2) zostają po końcu gry i są widoczne od pierwszego ruchu następnej (nowy stan `game.classic-start-drops`, start z 2 kropelkami; „Zagraj ponownie” przy kropelkach prowadzi do niego). Panel końca gry klasycznej przy kropelkach > 0: nowy wiersz `element.game.over.drops` — trzy krople i „2 z 3 kropelek — dokończ w następnej grze” / „2 of 3 drops — finish in your next game” (tekst `over_drops`); mieści się bez przebudowy panelu (kontrola niżej). `game.over-classic` (także EN) ma teraz 2 kropelki, więc pokazuje ten wiersz. Wyzwanie dnia: własny kwiatek od zera w każdym podejściu, bez przenoszenia i bez wiersza.
- **Stany:** nowe `game.classic-start-drops` (Q364), `game.watering-flower` (2 kropelki), `game.queue-points`, `game.queue-drops`, `game.queue-level` (ten sam ruch: 3 linie z awansem 3 → 4, kolejne kroki kolejki); usunięte `game.watering-wilt`, `game.watering-gold`. Zmienione znaczenie: `game.watering-bud` (1 kropelka, pąk; było ×4), `game.combo`, `game.combo-color` (ruch przy 1 kropelce, bez serii), `game.praise-wonderful`, `-amazing`, `-paradise` (nowe plansze: 3, 4, 5 linii naraz; amazing i paradise dają nagrodę, paradise zostawia 1 kropelkę nadmiaru), `game.full-watering` (2 linie przy 2 kropelkach; klatka kroku 2), `game.move-card-record` (klatka kroku „rekord”), `game.level-up`, `game.level-up-praise`, `game.empty-garden-level-up`, `game.level-up-no-clear` (klatka kroku „poziom”), `game.dragging-under-card` (karta punktów, tło poziomu sprzed awansu). Pole fixture `step` wybiera krok klatki capture; pola `combo` i `dry` zastąpione przez `drops`. Razem 52 stany.

### Poprawka: jeden kwiatek w święcie pełnego podlania (uwaga Tomasza do zrzutów `game.full-watering`)

- Tomasz: „nie rozumiem, czemu widzę i pełne podlanie i nad nim kwiatka, i mam 2 kwiatki na raz”. W pierwszej wersji r7.3 święto miało własne rośliny (mac-wide jedna 172×188 w lewym marginesie, telefony dwie 64×70 na końcach paska) obok kwiatka wskaźnika „×6”.
- Teraz jedynym kwiatkiem jest kwiatek wskaźnika Podlewania (roślina pigułki, `element.game.combo`): przez 3000 ms rośnie od dna doniczki (telefony do 2×, mac-wide do 1,35× — największe bez wejścia na tabliczkę wyniku), rozkwita (pąk → kwiat → złoty kwiat, obrazy `plant-3…5-big.webp`), świeci złotą poświatą, a potem wraca do zwykłego rozmiaru i obrazu. Na telefonach zachodzi na kartę ruchu, wynik i nagłówek (Q348). Napis „Pełne podlanie!” stoi tuż przy nim: mac-wide nad pigułką, od prawego brzegu kwiatka; telefony w pasku za pigułką. Promienie, poświata, płatki w tle i girlanda na ramie bez zmian. reduced-motion: kwiatek bez wzrostu, ze stałą poświatą.
- Usunięte: rośliny święta (dekoracje `.bg-fullw-plant` bez publicznych ID), obrazy `assets/img/plant-1-big.webp` i `plant-2-big.webp` (wpisy w `derived.json` też). **Publiczne ID bez zmian**: `component.full-watering`, `element.game.full-watering`, `interaction.game.full-watering-skip`, `element.game.combo` zostają; żadne publiczne ID nie zostało usunięte.
- Runtime: `BG.fwPill` (kwiatek wskaźnika w trybie animacji, stałej klatki i reduced-motion), `BG.FW_SCALE`, `BG.FW_STAGES`; `BG.fullWatering` bez roślin.

### Karta ruchu (Q339–Q343, Q347, Q348, Q352, Q353)

- Nowy komponent `component.move-card`, instancja `element.game.move-card` (`role="status"`, `aria-live="polite"`, bez interakcji). Wszystko z jednego ruchu w jednej karcie: pochwała (`element.game.praise`, największa; rośnie ze szczeblem: telefony 24 / 27 / 30 / 33 px, mac-wide 30 / 34 / 37 / 40 px, oprawa karty mocniejsza od szczebla 2), suma i pełne rozbicie (`element.game.move-points`), wpis awansu (`element.game.level-up`) i wpis „Nowy rekord!” (`element.game.new-record`, nowe ID).
- Czas 2400 ms (Q340); karta następnego ruchu zastępuje ją od razu; ruch bez karty jej nie zdejmuje (Q353). Ruch bez czyszczenia: karta tylko z awansem albo rekordem, „+N” i „pola +N” (Q347). „Nowy rekord!” raz na grę, w ruchu przekroczenia rekordu trybu sprzed gry; przy rekordzie 0 bez wpisu (Q352); w wyzwaniu dnia tylko, gdy podejście liczy się do rekordu dnia. Ruch z Pustą grządką: karta 1500 ms po ruchu, bez pochwały, z „Pusta grządka +N” w rozbiciu.
- Miejsce: mac-wide — gniazdo 216 px w kolumnie trójki pod Podlewaniem; telefony — warstwa nad ekranem, dolna krawędź 6 px nad paskiem Podlewania, zachodzi na wynik i nagłówek, a na planszę dopiero, gdy jest wyższa (wtedy półprzezroczysta; plansza nie maleje). Nad niesionym klockiem karta przygasa do 18% (Q348). `phone-merged` i `landscape`: ta sama reguła tymczasowo (Q349, BLG-20).
- Pierwszeństwo pochwały bez zmian (R-2.9): Pusta grządka (święto), Kolorowa rabata, drabina.

### Święto pełnego podlania (Q344, Q350, Q351, Q354)

- Nowy komponent `component.full-watering`, instancja `element.game.full-watering` (`role="status"`), interakcja `interaction.game.full-watering-skip` (tap / klik w dowolnym miejscu ekranu gry → święto znika w 150 ms, to samo stuknięcie działa dalej normalnie).
- Wyzwalacz: Podlewanie przechodzi z ×5 na ×6, w każdej serii raz. 3000 ms: złote promienie, poświata i płatki w tle (pod planszą i trójką), girlanda 28 kwiatków na ramie planszy, kwiatek wskaźnika Podlewania rośnie, rozkwita i świeci (po poprawce niżej; pierwsza wersja miała osobne rośliny), napis „Pełne podlanie!” / „Full bloom!”. Nie zasłania pól planszy ani trójki; gra się nie zatrzymuje. reduced-motion: klatka kluczowa, pojawienie i zanik po 150 ms, ten sam czas. Ruch z Pustą grządką i ×6: po święcie Pustej grządki.

### Podlewanie i odstępy (Q345)

- Roślina pigułki: telefony 56×61 (było 44×48; przy treści węższej niż 335 px szerokość = treść − 279 px, mobile-compact 49×53 — żeby przy wyniku 9 999 999 zostały ≥ 2 px do tabliczki wyniku), mac-wide 66×72 (było 50×56); pigułka 32 / 38 px (było 30 / 34). `phone-merged` bez zmian (38×42), `landscape` tymczasowo 44×48.
- Telefony: pasek Podlewania 54 px (było 44); w dopasowaniu wysokości 56 zamiast 46 px. mac-wide: kolumna wynik | 24 | pasek 76 | 24 | gniazdo karty 216 | 24 | trójka (było: wynik | 20 | pasek 96 z pigułką, 6 px, punktami | 20 | trójka); prześwit roślina–tabliczka wyniku 26 px (było ok. 0), pigułka–karta 24 px (było 6). Na niższym oknie szerokim gniazdo karty maleje (najmniej 150 px), a komunikat zapisu przy oknie niższym niż 767 px leży na wierszu wyniku (wariant Q201; wcześniej tylko na telefonach), bo inaczej `game.save-error` przy 1280×680 przewijał się.

### „+500” zamiast „×2” (Q346)

- Plakietka linii jednego koloru na planszy (podgląd przeciągania, klatka czyszczenia, ruch) ma tekst „+500”, moneta 24×18 px (mac-wide 30×18), w rzędzie wystaje do 16 px poza planszę (było 14). Tekst czytnika „linia jednego koloru, Kolorowa rabata +500” (było „…, punkty ×2”).

### Usunięte

- `component.level-up-badge` (plakietka „Poziom n!” na wyniku, 1500 ms) — awans jest wpisem karty. `element.game.level-up` zostaje, ale **zmienia znaczenie**: wiersz „Nowy poziom n · ogród” w karcie ruchu (było: plakietka na wyniku).
- Osobna pochwała nad środkiem planszy (800 ms) — pochwała jest w karcie; `component.praise` i `element.game.praise` zostają (warianty bez zmian; `empty-garden` dalej jako napis święta na planszy).
- Dopiski punktów „podlewanie +N” i „kolorowa rabata +N” w pasku, reguła Q203 (zostaje jeden dopisek) i zwarte Podlewanie na pasku telefonu (`is-tight`); `component.move-points` / `element.game.move-points` zostają jako część karty (suma i rozbicie). Punkty ruchu w r7.2 zostawały do następnego położenia; teraz trwają jak karta, 2400 ms.
- Animacje „Ruch” 5 (punkty ruchu) i 10 (plakietka awansu; zostaje wyskok etykiety poziomu), stałe `BG.MOTION.praise` i `BG.MOTION.levelUp`.
- Teksty fixture: `move_combo`, `move_mono`, `level_up`, `level_up_sr`. Nowe: `card_cells`, `card_line_1`, `card_lines_few`, `card_lines_many`, `card_watering`, `card_flowerbed`, `card_empty`, `card_level`, `full_watering`. Zmienione: `bonus_badge` („+500”), `bonus_sr`.
- Flagi scenariuszy `levelUp` i `showPraise` (klatkę stanu po ruchu wylicza teraz karta z ruchu scenariusza).

### Stany

- Nowe (5): `game.watering-bud` (×4, pąk, pełne krople), `game.move-card-record` (karta z „Nowy rekord!”), `game.level-up-no-clear` (ruch bez czyszczenia z awansem), `game.full-watering` (klatka kluczowa święta; w `user_preview` cały przebieg), `game.dragging-under-card` (tylko `iphone-se`: największa karta przygaszona nad niesionym klockiem). Razem 49 stanów, 8 targetów, 385 par.
- Zmienione: `game.level-up` — ma teraz ruch scenariusza (wynik 780 → 1014, „Świetnie!”, awans na 3) i odtwarzanie; wcześniej stała plakietka bez ruchu (wynik 860). Wszystkie stany z ruchem (`game.line-clear`, `game.color-bonus`, `game.combo`, `game.combo-color`, `game.level-up-praise`, `game.empty-garden*`, `game.praise-*`, `game.flower-bed`) pokazują w capture kartę ruchu zamiast pochwały nad planszą, punktów w pasku i plakietki awansu.
- Pokrycie briefu: karta dla każdego szczebla (`game.praise-great`, `-wonderful`, `-amazing`, `-paradise`), z awansem (`game.level-up`, `game.level-up-praise`), z rekordem (`game.move-card-record`), z Kolorową rabatą (`game.flower-bed`, `game.color-bonus`), ruch bez czyszczenia z awansem (`game.level-up-no-clear`), święto (`game.full-watering`, opis przebiegu: `responsive-spec.md` wiersz 15), pigułka na każdym stopniu (×2 `game.classic-resumed`, ×3 `game.combo`, ×4 `game.watering-bud` i `game.watering-wilt`, ×5 `game.praise-amazing`, ×6 `game.praise-paradise`, ×7 `game.watering-gold`; wszystkie stopnie w katalogu na każdym targecie), Pusta grządka bez zmian (`game.empty-garden`, `game.empty-garden-level-up`).

### Runtime i dokumenty

- `assets/bloomgrid-ui.js`: `BG.moveCard`, `BG.cardFor`, `BG.pointParts`, `BG.lineLabel`, nowe `BG.movePoints`, `BG.fullWatering`, `BG.fx.card`, `BG.fx.fullWatering`; w `BG.play` karta (`o.card`, `o.milestones`), przygaszenie nad klockiem, święto przy ×6; `BG.fitHeight` z paskiem 56 px; `d.carry` w statycznym przeciąganiu (klocek poza planszą). Usunięte `BG.levelUpBadge`, `BG.fx.praise`, `BG.fx.levelUp`, dopasowanie dopisków (`fitPoints`).
- `index.html`: miejsce karty (gniazdo mac-wide, warstwa telefonów), wpisy awansu i rekordu, klatka karty w stanach z ruchem, klatka święta; bez plakietki awansu.
- `catalog.html`: nowe sekcje `component.move-card`, `component.full-watering`; zmienione `component.move-points`, `component.combo-badge`, `component.level-label`, `foundation.motion` (wiersze 3, 5, 10, 12, —, nowe 14 i 15; dema z kartą), plan stanów; usunięta sekcja `component.level-up-badge`.
- `responsive-spec.md`: nowa sekcja „Karta ruchu i święto pełnego podlania (r7.3)”, zmiany oznaczone „r7.3” w sekcjach wysokości okna, geometrii, telefonów, mac-wide, poziomów, Pustej grządki, pochwał i „Ruch”.

## r7.2

- Rewizja bazowa: `r7.1` (commit d6d3481).
- Rewizja docelowa: `r7.2`.
- Migracje ID: brak (`id_migrations: []`). Publiczne ID, stany, wygląd i układ bez zmian; żadne publiczne ID nie zmieniło się.
- Wejście: decyzja Reprezentanta Q254. Wymaganie R-2.10 odsyła do wiersza 12 (r7) w „Ruch”, a kod i testy działają według Q254. Obrazy: bez wywołań generatora.

### Zmiana: trójka po święcie Pustej grządki przy ograniczeniu ruchu (Q254)

- `responsive-spec.md`, „Ruch”, wiersz 12 (r7), kolumna reduced-motion: było „trójka po 150 ms”, jest „trójka wjeżdża po 1900 ms także przy ograniczeniu ruchu (wjazd jak 7), bo pauza święta jest regułą produktu, a nie animacją; pominięcie działa po 600 ms (Q254)”. Reszta komórki (napis, płatki tylko przezroczystością, wynik od razu) bez zmian.
- `catalog.html`, `foundation.motion`, wiersz 12: ten sam opis przy reduced-motion (czas z `BG.MOTION.emptyDeal`).
- `assets/bloomgrid-ui.js`, `BG.fx.emptyGarden`: wjazd trójki (`o.after`) zawsze po `BG.MOTION.emptyDeal` (1900 ms), także przy reduced-motion (było 150 ms). Dotyczy demo w katalogu i odtwarzania stanów `game.empty-garden`, `game.empty-garden-level-up` w `index.html`. Sam wjazd przy reduced-motion jak w wierszu 7 (przezroczystość 150 ms).

## r7.1

- Rewizja bazowa: `r7` (commit 33b1276).
- Rewizja docelowa: `r7.1`.
- Migracje ID: brak (`id_migrations: []`). Publiczne ID, stany, wygląd i układ bez zmian.
- Wejście: decyzja Tomasza i Reprezentanta Q237 (2026-11-14), krąg „dzień w podróży”, oraz Q219: tło poziomu 1 inne niż tło ekranu startowego. Obrazy: bez wywołań generatora.

### Zmiana: krąg motywów poziomów (Q237)

- Poziom n gry klasycznej ma motyw numer (n − 1) mod 6 z kręgu:
  1. Łąka o świcie (`dawn-meadow`)
  2. Kwietna ściana (`blossom-wall`)
  3. Staw z liliami (`lily-pond`)
  4. Żywopłot (`hedge`)
  5. Ogród o zmroku (`garden-dusk`)
  6. Noc świetlików (`firefly-night`)

  Poziom 7 to znów Łąka o świcie. W r7 krąg zaczynał się od Kwietnej ściany, w kolejności R-5.4.
- Runtime: `BG.CIRCLE` ma nową kolejność. `index.html` liczy motyw wyłącznie z poziomu (start kręgu 0) i ustawia go jako tło gry klasycznej. Etykieta poziomu, plakietka awansu i przenikanie przy awansie na żywo idą za kręgiem.
- Pozostałe miejsca:
  - katalog: opis kręgu w `foundation`; okazy kręgu i awansu biorą kolejność z `BG.CIRCLE`;
  - `responsive-spec.md`: sekcja „Etykieta poziomu”;
  - `README.md`: tabela „Tła stanów”.
- Bez zmian: ekran startowy (zawsze `blossom-wall`) i wyzwanie dnia (tło z daty, modulo 3).

### Zmienione scenariusze (pole `background`, fixture `default`; „także EN” = również `english`)

- poziom 1 → `dawn-meadow`: `game.classic-start` (także EN), było `blossom-wall`;
- poziom 3 → `lily-pond`: `game.line-clear`, `game.level-up`, `game.praise-great`, było `garden-dusk`;
- poziom 4 → `hedge`, było `dawn-meadow`: `game.classic-resumed`, `game.dragging-fits`, `game.color-bonus`, `game.combo-color`, `game.save-error`, `game.crash`, `game.music-muted`, `game.level-up-praise`, `game.praise-wonderful`, `game.flower-bed`, `game.watering-wilt`;
- poziom 5 → `garden-dusk`, było `hedge`: `game.combo`, `game.level-5`, `game.praise-amazing`, `game.empty-garden-level-up`;
- poziom 7 → `dawn-meadow`: `game.empty-garden`, było `blossom-wall`;
- poziom 9 → `lily-pond`: `game.over-classic-tied`, było `garden-dusk`;
- poziom 10 → `hedge`: `game.over-classic-new-record`, było `dawn-meadow`.
- Bez zmian (poziom 6, `firefly-night` w obu kręgach): `game.dragging-line-preview`, `game.over-classic` (także EN), `game.no-moves-classic` (także EN), `game.level-6`, `game.praise-paradise`, `game.watering-gold`.
- Razem 23 zmienione scenariusze (22 w `default`, 1 w `english`).
- Odtworzenie i awans na żywo: `game.empty-garden-level-up` przechodzi z Żywopłotu (poziom 4) do Ogrodu o zmroku (poziom 5), `game.level-up-praise` ze Stawu z liliami (3) do Żywopłotu (4), `game.level-5` z Ogrodu o zmroku (5) do Nocy świetlików (6).

## r7

- Rewizja bazowa: `r6` (zaakceptowana, commit c57f4bf)
- Rewizja docelowa: `r7`
- Migracje ID: brak (`id_migrations: []`). Zachowane ID r6; `element.home.sound` i `element.game.sound` (z interakcjami) znaczą teraz „Efekty” — przełącznik efektów dźwiękowych (dawny jeden przełącznik dźwięku). Usunięty stan `home.sound-muted` (zastępują go `home.music-muted` i `home.all-muted`).
- Wejście: brief r7 i dodatek (decyzje Tomasza i Reprezentanta z 2026-11-14), odpowiedzi Q232–Q234. Zakres: tylko wygląd i ruch elementów; dźwięk i logikę gry robi aplikacja.
- Obrazy z generatora (`process image generate`, model `google/gemini-3-pro-image`, wsad 6 obrazów uruchomiony przez Lidera, koszt 0,839 USD): roślina Podlewania w 5 stopniach i wariant zwiędły.
  - Oryginały z pochodzeniem: `assets/generated/plant-1-sprout`, `plant-2-leaves`, `plant-3-bud`, `plant-4-flower`, `plant-5-gold`, `plant-wilt` (`.png` + `.json`).
  - Prompty: `assets/prompts/plant-*.txt`. Obraz wzorcowy: `assets/img/tile-leaf.webp`.
  - Obrazy w grze: `assets/img/plant-1…5.webp` i `plant-wilt.webp`, 88×96 px. Wycinek opisuje `assets/img/derived.json`: tło usunięte, doniczka tej samej szerokości, WebP z alfą.
  - Ikona nuty i krople to dalej własne rysunki SVG. Rysunek SVG rośliny (`BG.plantSVG`) zastąpiły obrazy.

### Dodane stany (11) i usunięty (1)

| Stan | Opis |
|---|---|
| `home.music-muted` | muzyka wyciszona, efekty włączone (zastępuje `home.sound-muted`) |
| `home.all-muted` | muzyka i efekty wyciszone |
| `game.music-muted` | gra z wyciszoną muzyką |
| `game.praise-great`, `game.praise-wonderful`, `game.praise-amazing`, `game.praise-paradise` | ruch 2 linie (bez linii jednego koloru) przy podlewaniu po ruchu 1 / 3 / 5 / 6 — siła ruchu S = 2 / 4 / 6 / 7: „Świetnie!” / „Wspaniale!” / „Cudownie!” / „Rajski ogród!” (Q233) |
| `game.flower-bed` | linia jednego koloru: „Kolorowa rabata!”, „kolorowa rabata +500” (Q234) |
| `game.watering-wilt` | podlewanie ×4 (pąk), jedna kropla — roślina lekko więdnie |
| `game.watering-gold` | podlewanie ×7 — złoty kwiat |
| `game.empty-garden-level-up` | święto Pustej grządki i awans w tym samym ruchu |

Razem 44 stany × 8 targetów = 352 pary. Stany z ruchem i pochwałą mają w `user_preview` odtwarzanie: start sprzed ruchu, po 0,7 s od gotowości prototyp sam wykonuje ruch ze scenariusza (widać pochwałę, Podlewanie, Kolorową rabatę, święto, awans); „▶ Odtwórz animację” w pasku narzędzi podglądu powtarza (Tomasz ogląda animacje na stronie prototypu). `capture` pokazuje stałą klatkę po ruchu.

### Dodane i zmienione komponenty, ID i teksty

- `component.sound-toggle`: warianty `music` i `effects` (`data-kind`). Nowe `element.home.music` + `interaction.home.music-toggle`, `element.game.music` + `interaction.game.music-toggle`. Para „Muzyka” (nuta; wyciszona — nuta przekreślona) i „Efekty” (głośnik; wyciszony — głośnik z krzyżykiem), obie z `aria-pressed`, domyślnie włączone. Teksty: `music` „Muzyka” / „Music”, `sound` „Efekty” / „Sound effects”. Pola fixture: `music: false`, `sound: false`.
- `component.combo-badge` (ID bez zmian; brief nazywa go `component.combo`): „Podlewanie” zamiast „Seria ×c” — roślina w doniczce w 5 stopniach (×2 kiełek, ×3 listki, ×4 pąk, ×5 kwiat, ×6+ złoty kwiat z blaskiem), „×c” i trzy krople zapasu (3 − ruchy bez czyszczenia); przy ostatniej kropli roślina lekko więdnie. Nowy stopień: skok i rozbłysk 300 ms; utrata: więdnięcie i opadnięcie 400 ms. Teksty `combo` „Podlewanie ×{c}”, `combo_drops_sr`. Wariant skrócony z r6 (Q199) zastępuje wariant zwarty: ta sama roślina, „×c” i krople, ale krople w kolumnie (niżej).
- `component.praise`: warianty `great`, `wonderful`, `amazing`, `paradise` (drabina, Q233), `flowerbed` (Kolorowa rabata, Q234), `empty-garden` (święto); poprzednie `two`/`three` zastąpione. Teksty `praise_4` „Cudownie!” / „Amazing!”, `praise_5` „Rajski ogród!” / „Paradise!”, `praise_flowerbed` „Kolorowa rabata!” / „Flower bed!”; `praise_empty` z premią 2500.
- `component.move-points`: dopiski „podlewanie +N” (zamiast „seria +N”) i „kolorowa rabata +500” (za każdą linię jednego koloru, zamiast „jeden kolor +…”); reguła braku miejsca bez zmian (zostaje dopisek o większej wartości).
- `component.level-label`, `component.mode-label`: na telefonach w wierszu 24 px pod nagłówkiem, jedna linia „Poziom n · ogród” / „Wyzwanie dnia · data” (Q232); kropka środkowa (`.bg-level-dot`, `.bg-mode-dot`) widoczna tylko w tym wierszu. mac-wide bez zmian.
- Model punktów prototypu (`bloomgrid-rules.js`): linia jednego koloru +500 zamiast ×2 (Q234) — tylko po to, żeby stany i podgląd pokazywały liczby zgodne z decyzją; punktację wdraża aplikacja. Premia Pustej grządki 2500 jest daną stanu (`move.emptyBonus`).
- Runtime: `BG.plantSVG`, `BG.dropSVG`, `BG.plantStage`, `BG.PRAISE`, `BG.praiseRung`, `BG.praiseFor`, `BG.petalBurst`, `BG.screenPetals`, `BG.fx.grow`, `BG.fx.wither`, `BG.fx.emptyGarden` (święto), `play().playMove` (odtwarzanie), `BG.MOTION` (emptyGarden 2500, emptyCount 1500, emptyDeal 1900, emptyLevelDelay 1500, grow 300, wither 400); pasek podglądu z „▶ Odtwórz animację”.

### Zmiana: nagłówek gry i ekran startowy (brief r7, Q232)

- Telefony (także w poziomie): w nagłówku dom, „Muzyka”, „Efekty” i rekord; etykieta poziomu albo wstęga wyzwania w wierszu 24 px pod nagłówkiem, w jednej linii, bez zawijania; gdy brak miejsca, nazwa ogrodu (albo data) skraca się wielokropkiem. Zmierzone (poziom 2504, najdłuższa nazwa ogrodu PL i EN, rekord 9 999 999, wstęga z datą): na każdym targecie i przy 375×548, 390×660, 852×340 jedna linia, bez przycięcia i bez wielokropka (Raport kontroli).
- Najmniejsze odstępy w pionie (Q232): góra i dół 4 px (było 8), wynik pod wierszem poziomu 4 px, trójka pod planszą 8 px (było 12).
  - Odstęp wyniku: proponowałem 0 px, ale wtedy tabliczka wyniku (wystaje 4 px w górę) nachodziła na tabliczkę wiersza poziomu, do 4,5 px na `iphone-se`, 390×660 i 375×548. Dlatego ma 4 px, a tabliczka wiersza ma 20 px i stoi 2 px od jego dołu. Między tabliczkami zostają co najmniej 2 px.
  - Dalej nic nie zmniejszałem. 375×548 nadal mieści się bez przewijania z polem 32 px: układ `phone-merged` potrzebuje dokładnie 548 px.
- Podlewanie w ciasnym miejscu, wariant zwarty: krople w kolumnie, roślina 38 px szerokości, pigułka ok. 78 px zamiast ok. 113 px.
  - Obowiązuje zawsze w wierszu wyniku `phone-merged`, z pigułką przy dolnej krawędzi wyniku, żeby roślina nie sięgała do wiersza poziomu.
  - Na pasku telefonu włącza się, gdy suma i oba dopiski nie mieszczą się obok pełnej pigułki. Dopiero potem działa reguła Q203 (jeden dopisek).
  - `phone-merged`: wiersz wyniku jest 12 px szerszy z każdej strony niż plansza. Dopisek w nim ma 11,5 px, nie ma ikony i zajmuje najwyżej 2 wiersze, bo „kolorowa rabata +500” w 3 wierszach wydłużała ekran 375×548 o 3 px.
- mac-wide: dom, „Muzyka”, „Efekty” po lewej, poziom albo wstęga w środku, rekord po prawej (jak r6, o jeden przycisk szerzej).
- Ekran startowy: para przełączników w prawym górnym rogu; na telefonach w pionie w osobnym rzędzie nad znakiem (znak 56 px niżej, obrazek zmniejsza się na niskich oknach).

### Zmiana: pochwały i święto (dodatek r7, Q233, Q234)

- Jedna pochwała na ruch, pierwszeństwo: Pusta grządka, Kolorowa rabata (linia jednego koloru), drabina według siły ruchu S = L + max(0, c − 1): S = 1 bez pochwały, 2–3 „Świetnie!”, 4–5 „Wspaniale!”, 6 „Cudownie!”, ≥ 7 „Rajski ogród!”. Zastępuje „2 linie Świetnie, 3+ Wspaniale”.
- Drabina: każdy szczebel większy (26 / 30 / 34 / 38 px, mac-wide 34 / 38 / 42 / 48 px) i z mocniejszym blaskiem; „Rajski ogród!” złoto-różowy z rozbłyskiem 16 płatków. Ok. 800 ms nad środkiem planszy, nigdy na trójce; reduced-motion: tylko przezroczystość.
- Kolorowa rabata: różowa pigułka „Kolorowa rabata!” ze złotym błyskiem wzdłuż linii (jak dotąd), dopisek „kolorowa rabata +500”.
- Święto Pustej grządki (ok. 2,5 s, największe w grze): rozkwit planszy falą od środka, płatki lecą przez cały ekran, „Pusta grządka! +N” (32 px, mac-wide 48 px; premia w grze klasycznej max(1000, 500 × poziom), w wyzwaniu dnia 2000 — korekta Lidera; w prototypie liczona z poziomu, na którym zagrano ruch) z doliczaniem wyniku (1,5 s), nowa trójka wjeżdża po napisie (1,9 s); przy awansie w tym samym ruchu plakietka awansu pojawia się 1,5 s później. reduced-motion: bez fali, lotu płatków i skali, tylko przezroczystość.

### Poprawka: poziom → motyw (Q219, tylko dane fixture)

- Poziom 1 to „Kwietna ściana” (Q219). Tło i nazwa ogrodu wynikają wyłącznie z poziomu: poziom n ma motyw kręgu R-5.4 o numerze (n − 1) mod 6.
- Krąg: 1 Kwietna ściana (`blossom-wall`), 2 Staw z liliami (`lily-pond`), 3 Ogród o zmroku (`garden-dusk`), 4 Łąka o świcie (`dawn-meadow`), 5 Żywopłot (`hedge`), 6 Noc świetlików (`firefly-night`), 7 znów Kwietna ściana i dalej co 6.
- Kolejność jest wzięta z R-5.4. W uzupełnieniu Lidera stały numery 4 Ogród o zmroku, 5 Łąka o świcie i 6 Żywopłot. Przy poziomie 1 = Kwietna ściana i kolejności R-5.4 te motywy wypadają na poziomach 3, 4 i 5. Stan na poziomie 6 ma więc „Noc świetlików”.
- Wcześniej prototyp brał początek kręgu z tła stanu, więc ten sam poziom miał różne motywy w różnych stanach (np. poziom 4: „Kwietna ściana” w `game.flower-bed`, „Ogród o zmroku” w `game.watering-wilt`; poziom 6: „Staw z liliami” w `game.praise-paradise`).
- Zmienione pole `background` w fixture, według poziomu stanu po ruchu:
  - poziom 1 → `blossom-wall`: `game.classic-start` (także EN);
  - poziom 3 → `garden-dusk`: `game.line-clear`, `game.level-up`;
  - poziom 4 → `dawn-meadow`: `game.classic-resumed`, `game.dragging-fits`, `game.color-bonus`, `game.combo-color`, `game.save-error`, `game.crash`, `game.music-muted`, `game.level-up-praise`, `game.flower-bed`, `game.watering-wilt`;
  - poziom 5 → `hedge`: `game.combo`, `game.level-5`, `game.empty-garden-level-up`;
  - poziom 6 → `firefly-night`: `game.dragging-line-preview`, `game.over-classic` (także EN), `game.no-moves-classic` (także EN), `game.praise-paradise`;
  - poziom 9 → `garden-dusk`: `game.over-classic-tied`;
  - poziom 10 → `dawn-meadow`: `game.over-classic-new-record`.
  - Bez zmian: `game.praise-great`, `game.praise-wonderful`, `game.praise-amazing`, `game.level-6`, `game.watering-gold`, `game.empty-garden`, stany wyzwania dnia (tło z daty) i ekranu startowego.
- Kontrola `tmp/r6-build/motif7.cjs` obejmuje wszystkie 31 stanów gry klasycznej (fixture `default` i `english`). Sprawdza dane, a w renderze capture na iphone-standard i mac-wide także `data-background`, etykietę poziomu i plakietkę awansu.

### Zmienione stany (bez zmiany ID)

- Wszystkie stany gry: dwa przełączniki w nagłówku; na telefonach wiersz poziomu (albo wstęgi) pod nagłówkiem. Wszystkie stany startowe: dwa przełączniki.
- Stany z serią ≥ 2: roślina Podlewania zamiast „Seria ×c”.
- `game.level-up-praise`: ruch z linią jednego koloru — przy Q234 pochwała to „Kolorowa rabata!” (było „Świetnie!”); wynik 1580 → 2402.
- `game.color-bonus`: wynik przed ruchem 2900 (było 3120), żeby ruch z premią +500 nie przekroczył progu 3500 bez pokazania awansu.
- `game.empty-garden`: poziom 7, premia +3500 (max(1000, 500 × 7)), wynik 9100 → 12 681, bez awansu; tło `blossom-wall` (motyw poziomu 7).
  - Poziom 7 jest jedynym, na którym ruch z premią mieści się w progu bez awansu. Ruch daje premię i 81 punktów za ruch, a zakres poziomu to: 5 — 2500 (premia 2500), 6 — 3000 (premia 3000), 7 — 4000 (premia 3500).
- `game.empty-garden-level-up`: ruch na poziomie 4, premia +2000 (było +2500), wynik 2100 → 4181, awans na poziom 5; tło `hedge` (motyw poziomu 5, poprawka Q219 niżej).

## r6

- Rewizja bazowa: `r5` (zaakceptowana, wdrożona w BLG-13, commit 0615a4f)
- Rewizja docelowa: `r6`
- Migracje ID: brak (`id_migrations: []`); wszystkie ID r5 zachowane, żadne nie zmienia znaczenia. Kontrakt `interaction.game.drag-piece-1…3` jak w r5.
- Wejście: decyzje Q147–Q153 (poziomy), Q175 (stany po ruchu), Q176 (deszcz płatków), Q184 (napis „Ekran startowy”), Q185 (stuknij-stuknij Q154–Q160 wycofane), Q177–Q181 i Q199–Q202 (mieszczenie się w oknie), Q188, Q189, Q197 (progi, plakietka awansu, pusta grządka), Q203 (pochwała pustej grządki, dopiski punktów). Q182, Q186, Q187 — poza zakresem prototypu (niżej).
- Nowy target `iphone-se` 375×667 (Q178): 8 targetów, 34 stany, 272 pary stan × target. Pomiary bez par: 390×660, 375×548, 1280×680, 852×340, 320×449 (README, Raport kontroli).
- Obrazy: bez nowych wywołań generatora w tej rewizji. Trzy nowe tła pochodzą z obrazów wygenerowanych wcześniej na zlecenie Lidera (`tmp/r6-backgrounds`, `process image generate`, model google/gemini-3-pro-image, 0,14 USD za obraz); do paczki weszło 6 z nich (oryginały i pliki pochodzenia w `assets/generated/`, prompty skopiowane do `assets/prompts/` — pole `prompt_file` w plikach pochodzenia wskazuje ich pierwotne miejsce w `tmp/r6-backgrounds/prompts/`):
  - `bg-lily-pond-desktop-v2` → `assets/img/bg-lily-pond-desktop.webp`: wycinek `[72, 92, 1274, 768]` (1202×676, 16:9), bo wariant v2 ma przy krawędziach brzeg papieru; brak brzegu w wycinku sprawdzony wzrokowo i wykrywaniem krawędzi (`tmp/r6-build/edges.cjs`, receipty 741, 756, 758). Prompt `bg-lily-pond-v2.txt`.
  - `bg-lily-pond-phone` → `bg-lily-pond-phone.webp` (pełny kadr). Prompt `bg-lily-pond.txt`.
  - `bg-dawn-meadow-desktop` → `bg-dawn-meadow-desktop.webp` (pełny kadr). Prompt `bg-dawn-meadow.txt`.
  - `bg-dawn-meadow-phone-v2` → `bg-dawn-meadow-phone.webp` (pełny kadr). Wybór v2, nie v1: wariant v1 ma namalowaną białą ramkę (u góry do 459 px, po bokach do 256 px), której wycinek 9:16 nie usuwa bez utraty łąki; v2 jest pełnym kadrem w tym samym stylu i porze dnia. Prompt `bg-dawn-meadow-v2.txt`.
  - `bg-firefly-night-desktop`, `bg-firefly-night-phone` → `bg-firefly-night-desktop.webp`, `bg-firefly-night-phone.webp` (pełne kadry). Prompt `bg-firefly-night.txt`.
  - Kopie oryginałów i promptów do paczki (receipty 742, 743), wycinki i WebP q90 (`slice.cjs`, `cwebp` przez `process command run`, receipty 744–759; 741 i 756–758 to wykrywanie brzegu); pochodzenie każdego pliku w `assets/img/derived.json`. Obrazy ładowane przez grę: 41 plików, 1,83 MB (limit 3 MB).

### Dodane stany (6)

| Stan | Fixture | Targety | Opis |
|---|---|---|---|
| `game.level-up` | default | wszystkie | chwila awansu na poziom 3 (wynik 860): nowe tło `dawn-meadow`, etykieta „Poziom 3 · Łąka o świcie”, plakietka „Poziom 3!” na wyniku (stała w capture; w user_preview znika po 1,5 s) |
| `game.level-5` | default | wszystkie | poziom 5, tło `lily-pond`, wynik 5940; w user_preview kwadrat 2×2 w lewym górnym rogu czyści kolumnę i daje awans na poziom 6 (`garden-dusk`, 6024) z plakietką i przenikaniem |
| `game.level-6` | default | wszystkie | poziom 6, tło `firefly-night`, wynik 6480 (inna gra, inny początek kręgu) |
| `game.level-up-praise` | default | wszystkie | Q188: stan po ruchu, który czyści 2 linie i daje awans na poziom 4 (1580 → 2062, tło `hedge`): plakietka „Poziom 4!” na wyniku i „Świetnie!” nad planszą — naraz, w różnych miejscach |
| `game.empty-garden` | default | wszystkie | Q189, Q203: stan po ruchu, który opróżnia planszę (2100 → 2481, w tym premia +300 z danych stanu; poziom 4 bez awansu): rozkwit na całej planszy, pochwała „Pusta grządka! +300”, punkty ruchu z sumą (bez dopisku premii) |
| `game.combo-color` | default | wszystkie | Q203: ruch w serii czyszczący linię jednego koloru (2240 → 2551): dopiski „seria +150” i „jeden kolor +…”; gdzie się nie mieszczą (mobile-compact, niskie okno w pionie) zostaje dopisek o większej wartości |

Razem 34 stany; z nowym targetem `iphone-se` 272 pary stan × target.

### Usunięte w trakcie r6 (Q185) — ID kandydata r6, nie r5

Stuknij-stuknij (Q154–Q160) było w kandydacie r6 i zostało wycofane decyzją Q185 przed przyjęciem rewizji. Żadne z tych ID nie istniało w r5, więc nie ma migracji:

- stany `game.tap-selected`, `game.tap-preview`, `game.tap-hint`;
- `component.tap-hint`, `element.game.tap-hint`, `element.game.tap-hint.close`, `interaction.game.tap-hint-close`;
- `interaction.game.board-tap` (kontrakt stuknięcia na `element.game.board`; element zostaje, bez interakcji jak w r5);
- wariant klocka `selected`, atrybut slotu `data-selected`, znacznik pola `data-tap="target"`;
- teksty fixture `tap_hint`, `tap_hint_close`, `piece_selected_sr`; pola scenariusza `tap`, `tapHint`;
- runtime: `BG.tapHint`, `BG.centerCell`, ikona `tap`, logika `TAP_PX` / `TAP_MS` (zaznaczanie, podgląd pod stukniętym polem, anulowanie zaznaczenia).
- Q203 (też kandydat r6): `component.empty-garden`, `element.game.empty-garden` (pusta grządka jest teraz wariantem pochwały `component.praise` / `element.game.praise`, `data-variant="empty-garden"`), dopisek punktów `data-note="empty"`, teksty `move_empty`, `empty_garden`, `empty_garden_sr` (zastępuje je `praise_empty` „Pusta grządka! +{n}”).

### Dodane komponenty i ID

- `component.level-label` (Q147, Q151): `element.game.level` — środek nagłówka gry klasycznej, „Poziom n” i nazwa motywu; zwykły tekst (bez `aria-live`).
- `component.level-up-badge` (Q150, Q188): `element.game.level-up` — plakietka awansu na wyniku (nie na planszy ani trójce), `role="status"`, 1,5 s.
- `component.praise`: nowy wariant `data-variant="empty-garden"` (Q189, Q203) — „Pusta grządka! +300” / „Clear garden! +300” nad środkiem pustej planszy, z rozkwitem na całej planszy (warstwa efektów, bez ID); tekst `praise_empty`; pola scenariusza `move.emptyBonus`, `emptyGarden`, `praise`.
- `component.combo-badge`: wariant skrócony w wierszu wyniku (Q199) — ikona i „×c”, pełny tekst dla czytnika (`.bg-combo-full`, `.bg-combo-short`, `.bg-sr`).
- `component.alert`: wariant jednowierszowy `is-line` błędu zapisu (Q201), tekst `save_error_short` „Nie zapisano” / „Not saved”, pełny tekst dla czytnika.
- Runtime: `BG.fitHeight` (dopasowanie do wysokości okna), `BG.MIN_CELL` (32), `data-layout` na powierzchni (`phone`, `phone-merged`, `landscape`, `wide`).
- `element.game.over.level` (Q152): w panelu końca gry klasycznej „Poziom n · nazwa motywu”; w wyzwaniu dnia brak.
- Teksty fixture (pl / en): `level`, `level_up`, `level_up_sr`, `over_level`, `motifs` (nazwy sześciu motywów). Pole scenariusza: `levelUp`.
- Runtime: `BG.CIRCLE`, `BG.levelThreshold`, `BG.levelOf`, `BG.motifOf`, `BG.fx.levelUp`, `BG.fx.crossfade`, `BG.MOTION.levelUp` (1500), `BG.MOTION.crossfade` (800).
- Katalog: sekcje `component.level-label`, `component.level-up-badge` (z „Odtwórz”); krąg sześciu motywów w `foundation.palette`; wiersze 10 i 11 z demo „Odtwórz awans” w `foundation.motion`; poziom w okazach panelu końca; zdanie o interakcji w `component.piece`; plan stanów r6.

### Zmienione stany (bez zmiany ID)

- `game.line-clear`, `game.color-bonus`, `game.combo` (Q175): stan po ruchu — plansza po czyszczeniu (bez bladej ramki i pomniejszonych pól czyszczenia), wynik po ruchu, punkty ruchu, seria. Rozkwit tylko w katalogu (`foundation.motion`) i na żywo.
- Wszystkie stany gry klasycznej: etykieta poziomu w środku nagłówka (był pusty). Poziom wynika z wyniku stanu (Q153), motyw = tło stanu.
- `game.over-classic`, `game.over-classic.en`, `game.over-classic-new-record`, `game.over-classic-tied`: linia poziomu w panelu (panel +28 px, elementy panelu przesunięte).
- Stany wyzwania dnia: bez zmian (bez poziomów, Q147).

### Zmiana: poziomy (Q147–Q153)

- Krąg sześciu motywów w kolejności `blossom-wall`, `lily-pond`, `garden-dusk`, `dawn-meadow`, `hedge`, `firefly-night` — tła dzienne i wieczorne na przemian, żeby kolejne awanse wyraźnie zmieniały scenę (decyzja Designera o kolejności; brief jej nie ustala). Gra klasyczna zaczyna na losowym motywie kręgu; poziom n ma motyw `CIRCLE[(start + n − 1) mod 6]`.
- Progi (Q197; zastępują 300/800/1500/2500/4000/6000/co 2500 z Q188 i 2000/5000/9000/14 000/20 000/co 8000 z Q149): 300, 800, 2000, 3500, 6000, 9000, dalej co 4000. Wyniki stanów poziomów dopasowane (`game.level-up` 860, `game.level-5` 5940, `game.level-6` 6480, `game.level-up-praise` 1580 → 2062); `levels.cjs` sprawdza, że żaden stan z ruchem nie przekracza progu bez pokazania awansu (`game.combo` 4210 → 4682 zostaje na poziomie 5, wynik jak w r5). Pozostałe stany gry klasycznej mają przy nowych progach wyższe poziomy (np. `game.over-classic` 6842 — poziom 6), motyw = tło stanu. Poziom = 1 + liczba osiągniętych progów; nie jest osobno zapisywany (Q153) — wznowiona gra liczy go z wyniku, a początek kręgu jest częścią zapisu gry jak tło w r5 (interpretacja Designera: zapis gry r5 już przechowuje tło, więc start kręgu nie jest nowym stanem).
- Awans: plakietka 1,5 s na wyniku (Q188: nie zasłania planszy ani trójki; telefony — w wierszu wyniku, mac-wide — na wyniku w kolumnie trójki; wysokość jak wynik), przenikanie tła 800 ms, etykieta wyskakuje. Pochwała z tego samego ruchu stoi jak dotąd nad planszą — oba elementy naraz, w różnych miejscach (wcześniej w kandydacie r6 pochwała była w ruchu z awansem tłumiona). Wynik na mac-wide dostał opakowanie `.bg-score-wrap` jak na telefonach (miejsce plakietki; geometria bez zmian). reduced-motion: tylko przezroczystość, przenikanie 150 ms, plakietka pojawia się i znika po 150 ms.
- Ekran startowy (`blossom-wall`) i tło wyzwania dnia (data modulo 3 z trzech pierwotnych teł, R-5.4) bez zmian — interpretacja Designera: brief zmienia tylko grę klasyczną, a zmiana reguły tła wyzwania zmieniłaby tło zapisanych podejść.
- Nazwy motywów mają najwyżej 14 znaków (PL), żeby etykieta mieściła się w nagłówku mobile-compact bez zawijania i bez zmiany wysokości nagłówka.

### Interakcja klocka (Q182, Q185, Q186, Q187 — poza zakresem prototypu)

Na polecenie Tomasza Designer projektuje wygląd, a logiki gestów nie wdraża. Kod przeciągania w prototypie jest taki jak w r5 (funkcje `start`, `move`, `up`, `cancel` i kontrakt `interaction.game.drag-piece-1…3` bez zmian względem r5; sprawdzone porównaniem z eksportem r5). Katalog (`component.piece`) opisuje interakcję jednym zdaniem: „dotknięcie lub wciśnięcie w slocie podnosi klocek; tylko przeciąganie (dotyk) albo przeciąganie i niesienie (mysz)”. Moment podniesienia (Q182), chwyt całym slotem i `touch-action` (Q186), niesienie myszą (R-1.10, R-1.11) i blokadę przewijania (Q187) wdraża Wykonawca w aplikacji według decyzji Reprezentanta. Robocze wdrożenie chwytu slotem i niesienia w trakcie r6 zostało cofnięte.

### Pusta grządka (Q189, Q203)

Ruch, po którym plansza jest pusta, daje premię +300 (punktację wdraża Wykonawca; w prototypie premia jest daną stanu `move.emptyBonus`). Wygląd: rozkwit na całej planszy — płatki pięciu kolorów na polach, falą od środka (pierścień co 60 ms, płatek 600 ms) — i pochwała „Pusta grządka! +300” nad środkiem pustej planszy, 1200 ms; ma pierwszeństwo przed „Świetnie!” i „Wspaniale!” (jedna pochwała na ruch). Tekst 26 px (mac-wide 40 px), zawija się wyśrodkowany w planszy. reduced-motion: bez fali i skali, płatki i pochwała tylko przezroczystość 150 ms. W `mode=capture` stała klatka (płatki na 24 polach, pochwała). Tabliczka punktów ruchu pokazuje sumę (z premią) bez dopisku „pusta grządka”. Animacja (12) w `foundation.motion` z „Odtwórz”; wiersz 12 w tabeli „Ruch” w `responsive-spec.md`.

### Dopiski punktów ruchu (Q203)

Tabliczka punktów pokazuje sumę oraz dopiski serii i koloru, gdy się mieszczą. Gdy nie (tabliczka wychodzi poza pasek albo wiersz wyniku, wchodzi na wskaźnik serii albo wynik), zostaje jeden dopisek — ten o większej wartości (przy równych: seria). Na szerszych ekranach oba. Stan `game.combo-color`: iphone-standard i szersze — oba dopiski; mobile-compact i 375×548 — „seria +150”.

### Wysokość okna (Q177–Q181, Q199–Q202)

- Zasada r2 „ekran telefonu ma co najmniej 800 px, niższe okno przewija” usunięta. Ekran ma wysokość okna (w aplikacji `100dvh`); każdy ekran — start, gra, krok końca, panel końca, dialog, komunikaty — mieści się bez przewijania do 375×548 w pionie i 852×340 w poziomie (Q181). Mniejsze okna przewijają się, pole planszy nigdy < 32 px.
- Pion: najpierw odstępy (góra 59 → 8, dół 34 → 8, wynik 8 → 4, trójka 16 → 12 px), potem plansza i trójka proporcjonalnie do pola 32 px, potem (Q199) seria i punkty w wierszu wyniku (`phone-merged`; przy szerokości 375 px okno < 578 px). Margines boczny 12 px, gdy przy 16 px pole byłoby < 32 px (okno < 344 px).
- Poziom (Q180, Q200): plansza po lewej na całą wysokość okna, po prawej kolumna 380 px z nagłówkiem (dom, dźwięk, poziom/nazwa trybu, rekord), wynikiem, paskiem i trójką. Ekran startowy w dwóch kolumnach (Q202). Panel końca i dialog z przyciskami obok siebie i mniejszymi odstępami.
- Laptop i mac-wide: plansza od wysokości okna (1280×680: pole 59 px), nagłówek = plansza + 72 + 380 px (siatka Q112); 1440×900 bez zmian.
- Komunikat błędu zapisu (Q201): gdy jego 76 px nie mieści się w kolumnie, leży na wierszu wyniku w wariancie jednowierszowym (ikona, „Nie zapisano”, „Spróbuj ponownie”, 56 px); zasłania wynik, serię i punkty, nigdy przycisków nagłówka, planszy ani trójki.
- Ekran startowy: te same odstępy, potem zmniejsza się obrazek (do 48 px).
- Zmierzone pola planszy: `iphone-se` 38 px (odstępy zmniejszone), 390×660 39 px, 375×548 32 px (`phone-merged`), 852×393 39 px i 852×340 32 px (`landscape`), 1280×680 59 px; 320×449 32 px, ekran przewija się o 87 px (poniżej granicy). Pozostałe targety bez zmian.

### Napis „Ekran startowy” (Q184)

Przycisk `element.game.over.to-home` po polsku: „Ekran startowy” (było „Do startu”); angielski bez zmian („Home”). Mieści się w jednym wierszu, wyśrodkowany, bez przycięcia na każdym targecie i przy 375×667 (pomiar w Raporcie kontroli).

### Poprawka: deszcz płatków (Q176)

Droga spadku płatka = wysokość karty + 48 px (było stałe 520 px). Na mac-wide karta ma 325 px, więc w r5 płatki opuszczały kartę po ok. 60% sekundy; teraz w 250 / 500 / 750 ms na karcie jest 14 / 18 / 18 z 18 płatków na mac-wide i iphone-standard.

### Zmienione geometrie względem r5 (zmierzone, 196 par stanów r5)

2187 różnic. `phone-landscape` (1713): nowy układ obok siebie (Q180, Q200) — zmienione położenia wszystkich elementów ekranu gry i startowego. Pozostałe 6 targetów po 79 (474), wszystkie z tej listy: nowy `element.game.level`; nowy `element.game.over.level` i przesunięte elementy panelu końca gry klasycznej; pola planszy w `game.line-clear`, `game.color-bonus`, `game.combo` (stan po ruchu bez pomniejszenia pól czyszczenia). Na tych targetach nagłówek, przycisk wyjścia, przełącznik dźwięku, rekord, wynik, plansza, trójka, panel wyzwania dnia i ekran startowy bez zmian — dopasowanie do wysokości (Q177) ich nie zmienia, bo mieszczą się w układzie naturalnym.

## r5

- Rewizja bazowa: `r4` (zaakceptowana, wdrożona w BLG-11, commit 1fcf7ab)
- Rewizja docelowa: `r5`
- Migracje ID: brak (`id_migrations: []`); żadne istniejące ID nie zmienia znaczenia
- Wejście: decyzje Reprezentanta Q128–Q139 (koniec gry, animacje), Q143 (przełącznik dźwięku), Q162 (komunikat bez przycisku); poprawka z odbioru BLG-11 (przycięty dopisek punktów)
- Nowy obraz z generatora: `petals` (1 wywołanie, 0,14 USD) → 5 płatków `assets/img/petal-<kolor>.webp`

### Dodane stany (5)

| Stan | Fixture | Opis |
|---|---|---|
| `home.sound-muted` | default | ekran startowy z wyciszonym dźwiękiem (Q143) |
| `game.no-moves-classic` | default | krok końca gry klasycznej: przygaszona plansza, oznaczona trójka, „Nie ma już miejsca na żaden klocek” (Q128, Q129) |
| `game.no-moves-classic.en` | english | jw. po angielsku („No room for any piece”) |
| `game.no-moves-daily` | default | krok końca wyzwania dnia (jeden slot pusty) |
| `game.over-classic-tied` | default | panel końca z „Rekord wyrównany” (wynik = rekord, Q130) |

W `user_preview` stany `game.no-moves-*` po 1,5 s (albo po stuknięciu, kliknięciu, Esc) przechodzą w panel końca; w `mode=capture` zostają na kroku.

### Dodane komponenty i ID

- `component.sound-toggle` (Q143): `element.home.sound` + `interaction.home.sound-toggle`, `element.game.sound` + `interaction.game.sound-toggle`; trwały przełącznik `aria-pressed`, nazwa „Dźwięk” / „Sound”, warianty `on`, `muted`.
- `component.no-moves-step` (Q128, Q131): `element.game.no-moves` + `interaction.game.no-moves-skip` (tap / klik / Escape → panel końca od razu, bez uruchomienia przycisku panelu), `element.game.no-moves.message`.
- `component.praise` (Q139): `element.game.praise` — chwilowa pochwała „Świetnie!” (2 linie) / „Wspaniale!” (3+), tylko na żywo, nie występuje w stanach capture.
- `component.game-over-panel`: nowe elementy `element.game.over.reason` (powód końca, zawsze) i `element.game.over.record-gap` (`data-variant` `gap` — „Do rekordu zabrakło N” — albo `tied` — „Rekord wyrównany”; brak przy nowym rekordzie i po podejściu innego dnia, R-3.6). Nowy parametr szablonu `recordBefore`.
- `component.piece`: nowy wariant `no-fit` (Q129) — tylko w chwili końca gry; slot ze znakiem przekreślonego koła i kreskowaniem. Nazwa dostępna klocka z dopiskiem „ — nie mieści się”.
- Teksty fixture (pl / en): `no_moves`, `no_fit_sr`, `over_reason`, `record_gap`, `record_tied`, `sound`, `praise_2`, `praise_3`. Fixture: `noMoves` w scenariuszu (krok końca), `sound: false` (wyciszony).
- Katalog: sekcje `component.sound-toggle`, `component.no-moves-step`, `foundation.motion` (animacje z przyciskami „Odtwórz”); wariant `no-fit` w `component.piece`; nowe warianty panelu końca.

### Zmienione stany (bez zmiany ID)

- `game.over-classic`, `game.over-classic.en`, `game.over-classic-new-record`, `game.over-daily`, `game.over-daily.en`, `game.over-daily-new-day`: panel ma linię powodu „Brak ruchów — żaden klocek się nie mieści”; gdy wynik < rekord sprzed gry — „Do rekordu zabrakło …” (over-classic: 11 578, over-daily: 840, EN „11,578 short of your best”); pod panelem plansza przygaszona, klocki trójki oznaczone `no-fit`. Panel jest wyższy (mac-wide +59 px, telefony do +80 px), elementy panelu przesunięte.
- Wszystkie stany gry: przełącznik dźwięku w nagłówku obok przycisku wyjścia. Wszystkie stany startowe: przełącznik w prawym górnym rogu.

### Zmiana: animacje (Q135–Q139)

Dziewięć animacji i pochwała, opis, czasy i krzywe w `responsive-spec.md`, sekcja „Ruch”. Stan po ruchu jest od razu końcowy, a efekty grają na warstwie nad planszą, więc gra nie jest blokowana (r4: przez 340 ms czyszczenia nowe chwycenie nie startowało). Punkty ruchu zostają do następnego położenia (r4: znikały po 1,4 s). reduced-motion: tylko przezroczystość ≤ 150 ms (krok końca nadal 1,5 s). `mode=capture`: bez animacji.

### Poprawki po przeglądzie Reprezentanta

- Tytuł panelu końca w grze klasycznej: „Koniec gry” / „Game over” bez „· Gra klasyczna” / „· Classic” (Q107: tryb domyślny nie ma nazwy). Dotyczy `game.over-classic`, `game.over-classic.en`, `game.over-classic-new-record`, `game.over-classic-tied` i panelu po grze klasycznej na żywo. W wyzwaniu dnia bez zmian: „Koniec gry · Wyzwanie dnia”. Zmiana tekstu, bez zmiany ID; nieużywany tekst `mode_classic` usunięty z fixture (nie ma go już w żadnym widoku).
- Przełącznik dźwięku na ekranie startowym na telefonach: prawa krawędź na prawej krawędzi treści (przycisków menu), było 4 px dalej w prawo (12 zamiast 16 px od krawędzi kolumny). Tabliczka znaku na telefonach wystaje 6 px w bok (było 10), żeby nie sięgała pod przełącznik. Na mac-wide oś już się zgadzała (x 1228 = prawa krawędź rekordu i trójki ekranu gry).

### Poprawki

- Q162: `component.alert` bez przycisku (`read-error`) — tekst wyśrodkowany w całym komunikacie, ikona przy lewej krawędzi. Na mobile-compact tekst zawija się w 2 wiersze, komunikat ma 59 px (był 40), kolumna menu rośnie w górę.
- Telefony: dopisek punktów ruchu („seria +150” w `game.combo`) był przycięty ramą planszy — punkty ruchu w jednym wierszu (suma, dopiski), zawartość paska wyśrodkowana w górnych 36 px paska 44 px. Zmienione geometrie: `element.game.combo` 4 px wyżej, `element.game.move-points` (telefony, stany z punktami).
- Katalog: okazy trójki na wąskim katalogu (mobile-compact) wychodziły poza ramkę okazu (było już w r4) — teraz w rozmiarze, który się mieści.

### Zmienione geometrie względem r4 (zmierzone, 161 par stanów r4)

Nowe elementy: `element.game.sound` (18 stanów gry × 7), `element.home.sound` (5 × 7), `element.game.over.reason` (6 × 7), `element.game.over.record-gap` (4 × 7). Przesunięte: elementy panelu końca (`element.game.over*`) w stanach końca; `element.game.combo` i `element.game.move-points` na telefonach; `element.home.read-error` na mobile-compact (Q162); `element.home.wordmark` w `home.first-run.en` na mobile-compact (hasło w 2 wierszach, żeby znak nie sięgał pod przełącznik dźwięku). Plansza, trójka, wynik, rekord, przycisk wyjścia i menu bez zmian.

## r4

- Rewizja bazowa: `r3` (zaakceptowana i opublikowana, commit 7166ef6)
- Rewizja docelowa: `r4` (Q114)
- Migracje ID: brak (`id_migrations: []`); stany, komponenty, elementy i interakcje bez zmian
- Wejście: uwagi Tomasza do r3 i decyzje Reprezentanta Q111–Q115
- Nowe obrazy: brak (r4 używa obrazów r3)

### Zmiana: tekst wyśrodkowany w poziomie (Q111)

Wszystkie teksty są wyśrodkowane w poziomie, także wielowierszowe:
- przyciski menu (`component.menu-button`): ikona przy lewej krawędzi, blok tekstu (etykieta i wiersz informacji) wyśrodkowany w całym przycisku; prawy margines bloku równy ikonie z odstępem (46 px po Q115), więc tekst nie nachodzi na ikonę; długie wiersze zawijają się w wyrównane wiersze (`text-wrap: balance`);
- karty dialogu i panelu końca (tytuł, treść, „Wynik nie trafi do rekordu”), ramka informacji wyzwania („Ten sam ciąg klocków obowiązuje do północy.”, wyśrodkowana względem całej ramki mimo ikony po lewej), komunikaty `component.alert`;
- tabliczka rekordu (etykieta i liczba wyśrodkowane w tabliczce), punkty ruchu (suma i dopiski).

### Zmiana: wspólna siatka mac-wide (Q112) i większe elementy nagłówka (Q113)

Tylko mac-wide; telefony bez zmian (siatka nie dotyczy `tablet-narrow` ani `phone-landscape`, bo mają układ telefonu z trójką pod planszą):
- nagłówek ma szerokość 1016 px (plansza 564 + odstęp 72 + kolumna trójki 380): przycisk domu na lewej krawędzi planszy, rekord na prawej krawędzi kolumny trójki, środki na jednej linii;
- przycisk domu 56×56 px (był 44×44) z proporcjonalnie większą ikoną; rekord: etykieta 14 px (była 12), liczba 22 px (była 17);
- wynik, seria i punkty ruchu jeden pod drugim na osi środkowego slotu trójki; pasek serii i punktów ma układ kolumnowy i stałą wysokość 96 px (był 52 px, seria po lewej, punkty po prawej).

Zmienione geometrie względem r3 (mac-wide, wszystkie stany gry): `element.game.exit` 200,34 44×44 → 212,32 56×56; `element.game.record` prawa krawędź 1240 → 1228, wysokość 32,8 → 40,1; `element.game.board` i pola 192 → 196 px od góry (nagłówek wyższy o 8 px); `element.game.score` 330,5 → 312,5; `element.game.combo` x 848 → 982 i y 439,5 → 411,5; `element.game.move-points` x 1144,6 → 996,3 i y 436,5 → 449,5; `element.game.tray` 501,5 → 527,5; klocki w trójce przesunięte razem z trójką; w `game.save-error` komunikat 595,5 → 621,5. W wyzwaniu dnia `element.game.mode` przesunięty razem z nagłówkiem.

### Zmiana: sloty trójki bez szwów (wada z r3)

Przyczyna: slot w r3 był 9-slice (`border-image` z `slot.webp`, slice 40 → szerokość 20 px) na ułamkowych szerokościach i pozycjach slotów (np. 112,33 px na iphone-standard, 118,67 px na mac-wide). Przy skalowaniu wycinków na granicach powstawały szwy, a każdy slot leżał na innym ułamku piksela, więc dostawał inne kreski i inną ramkę (także przy DPR > 1). Naprawa:
- slot to jeden obraz rozciągnięty na cały slot (bez 9-slice);
- sloty mają całkowitą, równą szerokość i stoją na całkowitych pozycjach (iphone 111 px / odstęp 14, mobile-compact 100 / 14, android i mac-wide 118 / 13, mobile-large, tablet-narrow i phone-landscape 128 / 12); pole klocka w trójce i wysokość slotu bez zmian.
Zmienione geometrie: klocki w skrajnych slotach trójki przesunięte o ≤ 0,7 px w poziomie (iphone-standard, mobile-compact; na pozostałych targetach ≤ 0,5 px).

Przy przeglądzie innych elementów 9-slice: ramy z fakturą (rama planszy, karty) w r3 miały `border-image-repeat: round`, który zostawiał widoczne złącza powtórzeń na środku boków (te same drobne kreski) — w r4 `stretch`. Pigułki przycisków i plakietka serii (`stretch`) bez szwów na wycinkach DPR 3.

### Zmiana: wysokości po wyśrodkowaniu tekstu (Q111)

Ramka informacji wyzwania w panelu końca ma symetryczne marginesy (ikona po lewej, tekst wyśrodkowany względem całej ramki), więc na android-standard, mobile-large, tablet-narrow i phone-landscape tekst zawija się na 2 wiersze i panel końca wyzwania (`game.over-daily`, `.en`, `-new-day`) jest wyższy o ok. 18 px; zmienione geometrie `element.game.over` i jego elementów (przesunięcie ≤ 10 px w pionie, ramka informacji pełnej szerokości karty).

### Zmiana: wiersz informacji przycisków menu (Q115)

- „Wyzwanie dnia” ma wiersz informacji tylko z rekordem dnia: pl „Rekord dnia 2980” (było „10 listopada · rekord dnia 2980”), en „Today's best 2,980” (było „November 10 · today's best 2,980”) — `meta_daily` w fixture bez `{date}`. Data zostaje na wstędze w grze (data rozpoczęcia podejścia, R-3.6, Q108).
- Wiersze informacji wszystkich trzech przycisków („Rekord 18 420”, „Rekord dnia 2980”, „Zapisana gra · wynik 2340”) mają 15 px (było 14 px z przezroczystością 0,88) i pełne krycie.
- Odstęp ikona–tekst 10 px (był 14), prawy margines bloku tekstu 46 px, żeby „Zapisana gra · wynik 2340” mieścił się w jednym wierszu na mobile-compact; między „gra” a „·” twarda spacja (pl i en), więc ewentualne zawinięcie nie zaczyna wiersza od kropki.
- Zmienione geometrie: każdy przycisk menu ma 70,6 px wysokości (r3: 69,3) na wszystkich 7 targetach; kolumna menu rośnie w górę o ok. 1,3 px na przycisk (`element.home.continue`, `element.home.new-game`, `element.home.daily`, `element.home.read-error`, 12 różnic na target). Na mobile-compact żaden wiersz informacji się nie zawija (wcześniejsza wersja r4 przed Q115 miała tam 3 wiersze w „Wyzwanie dnia”).

## r3

- Rewizja bazowa: `r2` (zatwierdzona, commit a6ec2ba)
- Rewizja docelowa: `r3`
- Migracje ID: brak (`id_migrations: []`); publiczne ID ekranów, stanów, komponentów, elementów i interakcji bez zmian
- Wejście: decyzje Reprezentanta Q96–Q106 (zakres tylko wygląd; kierunek rastrowy z generatora; kwiaty zamiast symboli; tła sceny; WebP; prompty w repo)

### Zmiana: wygląd

- Pola zajęte: błyszczące kafle z kwiatami (Q103) zamiast koloru z symbolem SVG; mapowanie kluczy (bez zmian w kodzie i DOM): `poppy` → mak, `sun` → słonecznik, `leaf` → koniczyna, `drop` → chaber, `berry` → kwiat wiśni. W trójce (pole 15–20 px) uproszczone kafle małego rozmiaru (Q102 warunek 1).
- Pole puste: wgłębienie w ziemi z obrazu, przyciemnione do 62%; ziemia między polami `#5E321B`.
- Plansza: drewniana skrzynia z obrazu (border-image wysunięty 8 / 10 px poza planszę, bez wpływu na układ).
- Podgląd położenia, linia do wyczyszczenia i linia ×2: te same znaki poza kolorem co w r2 (biała obwódka; zasłona z obwódką ciągłą; paski z obwódką przerywaną i plakietką), obwódki linii podwójne (jasna + ciemna), żeby były widoczne na każdym kaflu. Plakietka „×2” to złota moneta.
- Przyciski (`component.menu-button`, `component.button` primary / secondary / danger), przycisk wyjścia, sloty trójki, karta dialogu i panelu końca, plakietka serii: obrazy z jednego zestawu UI. Tekst przycisku głównego ciemnozielony `#123F14` zamiast białego.
- Tło sceny (Q98, Q104): trzy ilustracje (`blossom-wall`, `garden-dusk`, `hedge`) w kadrach 9:16 i 16:9 zamiast gradientu nieba i pasa ogrodu. Ekran startowy: `blossom-wall`; gra klasyczna: losowane przy nowej grze (w prototypie wynik losowania w scenariuszu stanu, pole `background` w fixture); wyzwanie dnia: z daty ciągu (`daily_date_iso` w fixture; numer dnia od 1970-01-01 modulo 3). Tła stanów: README.md.
- Tekst na tle sceny (rekord, wynik, punkty ruchu, znak z hasłem) na kremowej tabliczce (pseudo-element, bez wpływu na układ).
- Ekran startowy: ilustracja skrzyni z kwiatami (`assets/img/home-hero.webp`) zamiast `home-hero.svg`; znak w kolorach kafli r3.
- Ładowanie (Q105, Q110): wszystkie obrazy ładowane przez grę (30 plików WebP, plus znak SVG; rozmiar w Raporcie kontroli; limit 3 MB dotyczy tych plików, nie oryginałów PNG w `assets/generated/`) wczytywane przed gotowością renderu (`BG.preload`), potem bez sieci.

### Zmiana: teksty nazw kolorów (Q109)

Nazwy kolorów w fixture (`strings.colors`, używane w nazwie dostępnej klocka „Klocek: n pól, <kolor>” i w katalogu) to nazwy kwiatów (Q103, Q109): pl `słońce`, `liść`, `kropla`, `jagoda` → `słonecznik`, `koniczyna`, `chaber`, `kwiat wiśni` (`mak` bez zmian); en `sun`, `leaf`, `drop`, `berry` → `sunflower`, `clover`, `cornflower`, `cherry blossom`. Nazwa dostępna opisuje to, co widać na polu.

### Zmiana: nagłówek gry klasycznej bez nazwy trybu (Q107) — świadomy wyjątek

Gra klasyczna jest trybem domyślnym, więc jej nagłówek nie ma nazwy trybu: `element.game.mode` nie jest renderowany w stanach gry klasycznej (`game.classic-start`, `game.classic-start.en`, `game.classic-resumed`, `game.dragging-fits`, `game.dragging-line-preview`, `game.line-clear`, `game.color-bonus`, `game.combo`, `game.save-error`, `game.crash`, `game.over-classic`, `game.over-classic.en`, `game.over-classic-new-record`). Nagłówek ma przycisk wyjścia po lewej i rekord klasyczny po prawej (R-3.4); środek jest pusty. `component.mode-label` traci wariant `classic` i zostaje tylko z wariantem `daily`. To wyjątek od „bez zmiany stanów i ID”: usunięcie wariantu i jego instancji w trybie klasycznym, nie migracja ID (`id_migrations: []`); w wyzwaniu dnia `element.game.mode` bez zmian. Pozostałe elementy nagłówka zostają na tych samych miejscach (zmierzone).

### Zmiana: oprawa wyzwania dnia (Q108)

Wariant `daily` istniejących komponentów, bez nowych stanów i bez zmiany układu:
- `component.mode-label` `daily`: „Wyzwanie dnia” i data rozpoczęcia na śliwkowej wstędze ze złotymi lamówkami (`assets/img/daily-ribbon.webp`), tekst kremowy, data złota;
- `component.board` w wyzwaniu: złota listwa na ramie i złote słońca w narożnikach (`assets/img/daily-sun-cap.webp`), tylko na ramie, z dala od pól; podgląd, linie do wyczyszczenia i plakietka „×2” bez zmian i rozróżnialne (pomiar w Raporcie kontroli);
- `component.dialog` (tylko w wyzwaniu) i `component.game-over-panel` `daily`: karta ze złotą listwą i słońcami (`assets/img/daily-card.webp`), treść bez zmian.
Tryb wyzwania jest oznaczony na powierzchni atrybutem `data-game-mode="daily"` (atrybut prototypu, nie publiczne ID).

### Zmiana techniczna po przeglądzie

- Rama planszy i ramy kart powtarzają boki obrazu (`border-image-repeat: round`) zamiast rozciągać fakturę drewna; gładkie pigułki zostają rozciągane. (Cofnięte w r4: złącza powtórzeń były widoczne.)
- Etykieta „Wynik” na mac-wide była zakryta tabliczką cyfr (tabliczka leżała nad etykietą); teraz tabliczka leży pod etykietą i cyframi, kontrast etykiety ≥ 4,5:1 na wszystkich targetach (Raport kontroli).

### Obrazy z generatora (Q862, Q106)

Model `google/gemini-3-pro-image` przez `process image generate`; prompt w `assets/prompts/`, pochodzenie (model, prompt, wzorce, proporcja, koszt) w `assets/generated/<obraz>.json`, oryginał PNG w `assets/generated/<obraz>.png`:

| Obraz | Prompt | Wzorce | Proporcja | Koszt USD |
|---|---|---|---|---|
| `tiles` | `tiles.txt` | — | 16:9 | 0,1388 |
| `ui-kit` | `ui-kit.txt` | `tiles.png` | 16:9 | 0,1401 |
| `bg-blossom-wall-desktop`, `-phone` | `bg-blossom-wall.txt` | `tiles.png`, `ui-kit.png` | 16:9, 9:16 | 0,1404 + 0,1406 |
| `bg-garden-dusk-desktop`, `-phone` | `bg-garden-dusk.txt` | `tiles.png`, `ui-kit.png` | 16:9, 9:16 | 0,1407 + 0,1413 |
| `bg-hedge-desktop`, `-phone` | `bg-hedge.txt` | `tiles.png`, `ui-kit.png` | 16:9, 9:16 | 0,1408 + 0,1404 |
| `home-hero` | `home-hero.txt` | `tiles.png`, `ui-kit.png` | 16:9 | 0,1408 |
| `tiles-small` | `tiles-small.txt` | `tiles.png` | 21:9 | 0,1395 |
| `daily-ribbon` | `daily-ribbon.txt` | `ui-kit.png` | 21:9 | 0,1394 |
| `daily-card` | `daily-card.txt` | `ui-kit.png` | 4:3 | 0,1389 |
| `daily-sun-cap` | `daily-sun-cap.txt` | `ui-kit.png` | 1:1 | 0,1390 |
| `daily-board-frame` (nieużyty) | `daily-board-frame.txt` | `ui-kit.png` | 1:1 | 0,1395 |

Razem 14 wywołań, 1,96 USD. `daily-board-frame` (cała rama ze złotymi słońcami) nie nadawał się na border-image — słońca wystawały poza ramę na pola — więc akcent ramy powstał z osobnego słońca `daily-sun-cap` i listwy CSS; obraz i jego pochodzenie zostają jako ślad wywołania. Prompty klocków, zestawu UI i teł wychodzą z wzorców zaakceptowanych przez Tomasza (`tmp/image-gen/prompts/03`–`07`); w promptach teł dopisany zakaz rysowania kafli i kwadratowych ikon (wersje telefonowe wzorca miały dorysowane kwiaty-klocki). Pliki WebP ładowane przez prototyp (`assets/img/*.webp`) to wycinki tych obrazów; wycinek, usunięcie białego tła, filtr (tylko kafel koniczyny: przesunięcie odcienia do szmaragdu, Q99) i kodowanie opisuje `assets/img/derived.json`.

### Usunięte zasoby

`assets/symbol-poppy|sun|leaf|drop|berry.svg`, `assets/garden-border.svg`, `assets/home-hero.svg` (zastąpione obrazami r3). Nie były publicznymi ID.

### Bez zmian

Zachowanie, stany (23), targety (7), komponenty (15), publiczne ID (poza nierenderowanym `element.game.mode` w grze klasycznej, Q107), interakcje i ich kontrakty, układ: położenia i rozmiary pozostałych elementów z `data-element-id` w 161 parach stan × target jak w r2 (pomiar w Raporcie kontroli).

## r2

- Rewizja bazowa: `r1` (zatwierdzona, commit 1aae26a)
- Rewizja docelowa: `r2`
- Migracje ID: brak (`id_migrations: []`)
- Wejście: decyzja Reprezentanta Q65, wariant A

### Zmiana

Reguła układu dla szerokości okna spoza targetów (`responsive-spec.md`, sekcja „Reguła układu”; działa w prototypie):
- okno < 1024 px — układ telefonu w kolumnie do 440 px, wyśrodkowanej, tło ogrodu na całą szerokość;
- okno ≥ 1024 px — układ mac-wide (wcześniej próg 1000 px, bez wpływu na targety r1);
- niskie okno (telefon w poziomie) — układ telefonu z przewijaniem strony; ekran telefonu ma co najmniej 800 px wysokości.

Technicznie: ekran leży w przewijanym obszarze na całą powierzchnię; nakładki zostają na powierzchni; przeciągany klocek leży na ekranie i przewija się z planszą; karta na zasłonie przewija się, gdy jest wyższa niż okno.

### Dodane

Targety: `tablet-narrow` 820×1180 (okno < 1024 px, wysokie), `phone-landscape` 852×393 (telefon w poziomie, przewijanie). Wszystkie 23 stany działają na nowych targetach.

### Bez zmian

Stany, komponenty, teksty, fixture i publiczne ID z r1. Układ na 5 targetach r1 jest identyczny (zmierzone położenia planszy, trójki, komunikatu zapisu i menu takie same jak w r1).

## r1

- Rewizja bazowa: `r1-katalog` (zaakceptowana przez Reprezentanta, commit 497956f, Q57–Q61)
- Rewizja docelowa: `r1`
- Migracje ID: brak (`id_migrations: []`); żadne publiczne ID z `r1-katalog` nie zmieniło nazwy ani znaczenia
- Wejście: decyzje Q57–Q61, polecenie Lidera po akceptacji, wymagania R-2.5 (Q54), R-4.5, R-4.6, R-5.3

### Zmiany po akceptacji katalogu

1. Q59: plakietka „×2” nie zasłania żadnego pola. Rząd: od prawej ramki na wysokości rzędu; kolumna: nad górną ramką nad kolumną. 22×18 px, bez ikony gwiazdki; tekst „×2” oraz paski i przerywana obwódka pól linii pozostają rozróżnieniem nie tylko kolorem.
2. Klucze kolorów (decyzja Lidera): `poppy`, `sun`, `leaf`, `drop`, `berry`, w tej kolejności, w regułach (`BGRules.COLORS`), fixture i wartościach `data-color`. `petal` → `poppy`; plik `assets/symbol-petal.svg` → `assets/symbol-poppy.svg` (ta sama grafika). To nie są ID elementów, więc bez migracji.
3. Sloty trójki mają prawie nieprzezroczyste tło (90%; puste 60%), więc łodygi pasa ogrodu nie prześwitują przez klocki.
4. Panel końca gry: przyciski na pełną szerokość karty (zgodnie z katalogiem); w okazach katalogu nagłówki nie przejmują stylu katalogu.
5. Formatowanie liczb według R-2.5 (Q54): równoważne `Intl.NumberFormat` — pl od 10 000, en od 1 000.
6. R-3.6 (Q44), po pierwszym odbiorze r1: `game.over-daily-new-day` i szablon `component.game-over-panel` przy `dailyInfo=new-available` nie pokazują wiersza rekordu (`element.game.over.record`) ani „Nowy rekord!” (`element.game.over.new-record`). Panel ma wynik, „Nowe wyzwanie dnia jest już dostępne”, „Zagraj ponownie” i „Do startu”. Nagłówek gry zostaje: „Rekord dnia 2980” to rekord daty rozpoczęcia podejścia. Fixture: `over.record` `null`, `over.newRecord` `false`.
7. Nagłówek ekranu gry pod panelem końca (uwagi Reprezentanta 4a, 4b): w `game.over-daily-new-day` nagłówek nie ma rekordu dnia (`element.game.record` nie występuje; tytuł „Wyzwanie dnia · 10 listopada” zostaje, R-3.6). Przy nowym rekordzie nagłówek pokazuje ten sam nowy rekord co panel (R-4.1, R-3.4): `game.over-classic-new-record` „Rekord 21 360”. Reguła działa w obu trybach i w grze na żywo; `game.over-daily` nie ma nowego rekordu, więc bez zmian.
8. Karta dialogu i panelu końca na `mac-wide` ma do 460 px, a etykiety przycisków się nie łamią („Zagraj ponownie” w jednym wierszu).

### Dodane ID

Komponent: `component.alert` (warianty `save-error`, `read-error`, `crash`; R-4.5, R-4.6, R-5.3). Nowy fragment katalogu do akceptacji razem z r1.

Ekran: `screen.home`

Stany (22 nowe, razem 23): `home.first-run`, `home.first-run.en`, `home.with-records`, `home.resume-available`, `home.read-error`, `game.classic-start.en`, `game.classic-resumed`, `game.daily-start`, `game.dragging-fits`, `game.dragging-line-preview`, `game.line-clear`, `game.color-bonus`, `game.combo`, `game.daily-exit-confirm`, `game.save-error`, `game.crash`, `game.over-classic`, `game.over-classic.en`, `game.over-classic-new-record`, `game.over-daily`, `game.over-daily.en`, `game.over-daily-new-day`

Elementy (`screen.home`): `element.home.wordmark`, `element.home.read-error`, `element.home.continue`, `element.home.new-game`, `element.home.daily`

Elementy (`screen.game`): `element.game.save-error`, `element.game.save-error.retry`, `element.app.crash`, `element.app.crash.restart`, `element.game.confirm`, `element.game.confirm.keep`, `element.game.confirm.end`, `element.game.over`, `element.game.over.score`, `element.game.over.record`, `element.game.over.new-record`, `element.game.over.daily-info`, `element.game.over.play-again`, `element.game.over.to-home`

Interakcje: `interaction.home.continue`, `interaction.home.new-game`, `interaction.home.daily`, `interaction.game.save-retry`, `interaction.app.crash-restart`, `interaction.game.confirm.keep`, `interaction.game.confirm.end`, `interaction.game.over.play-again`, `interaction.game.over.to-home`

Fixture: `default` i `english` mają rejestr `scenarios` (klucz = `state_id` bez `.en`); `records` z poziomu fixture przeniesione do scenariuszy i `catalog.records`.

Grafika: `assets/home-hero.svg` (ilustracja ekranu startowego).

### Zmienione

- `game.classic-start`: bez zmian układu; dane z `scenarios["game.classic-start"]`.

### Usunięte

- Brak publicznych ID. Usunięty plik `assets/symbol-petal.svg` (zastąpiony `symbol-poppy.svg`).

## r1-katalog

- Rewizja bazowa: brak (greenfield)
- Rewizja docelowa: `r1-katalog`
- Migracje ID: brak (`id_migrations: []`)
- Wejście: BLOOMGRID-DESIGNER-BRIEF-001, decyzje Q19–Q32, wymagania R-1–R-5 (w tym R-1.8, R-1.9, R-2.6, R-2.7, R-3.5, R-3.6, R-4.4).

### Dodane ID

Komponenty (14): `component.board`, `component.board-cell`, `component.piece`, `component.piece-tray`, `component.score-display`, `component.combo-badge`, `component.move-points`, `component.mode-label`, `component.icon-button`, `component.menu-button`, `component.button`, `component.wordmark`, `component.dialog`, `component.game-over-panel`

Ekran i stan: `screen.game`, `game.classic-start`

Elementy (`screen.game`): `element.game.exit`, `element.game.mode`, `element.game.record`, `element.game.score`, `element.game.combo` (tylko przy serii ≥ 2), `element.game.move-points` (tylko po ruchu z czyszczeniem), `element.game.board`, `element.game.board.cell-r1-c1`…`element.game.board.cell-r8-c8`, `element.game.tray`, `element.game.piece-1`…`element.game.piece-3`

Interakcje: `interaction.game.exit`, `interaction.game.drag-piece-1`…`interaction.game.drag-piece-3`

Zarezerwowane w katalogu dla ekranów r1 (jeszcze bez stanu): `element.game.confirm.keep`, `element.game.confirm.end`, `interaction.game.confirm.keep`, `interaction.game.confirm.end`, `element.game.over.play-again`, `element.game.over.to-home`, `interaction.game.over.play-again`, `interaction.game.over.to-home`

Fixture: `default` (pl), `english` (en)

Targety: `mac-wide`, `iphone-standard`, `android-standard`, `mobile-compact`, `mobile-large`

Narzędzia prototypu (poza powierzchnią): `data-prototype-tool="preview-toolbar"`, `"preview-toast"`, `"catalog-fixture"`, `"catalog-demo-reset"`

### Zmiany względem hipotezy stanów z briefu

- Usunięty `game.dragging-blocked` (Q24: nad miejscem bez zmieszczenia nic nie jest podświetlone).
- Planowane dodatkowo: `game.classic-resumed`, `game.daily-start`, `game.dragging-line-preview`, `game.daily-exit-confirm`, `game.over-classic-new-record`, `game.over-daily-new-day`. Pełny plan: `catalog.html#states-plan`.

### Poprawka W1 — trójka po wygranej

- Po wygranej (`game.level-win`, `game.level-win-1` i przebieg na żywo) trójka pod kartą nie ma już znaków ⊘ „nie mieści się” (R-3.7 dotyczy braku miejsca, nie wygranej). Jest tylko przygaszona (`is-dim`); ewentualne wcześniejsze oznaczenia zdejmuje `markTray(false)`.
- `game.level-goal-done` i `game.level-seed-bloom` bez ⊘ (sprawdzone zrzutem). Kontrola 5 stanów × 10 targetów: 50 par, 0 problemów.
