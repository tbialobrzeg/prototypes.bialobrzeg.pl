# Układ — `mac-wide` 1440×900

Jedyny target (decyzja D-1: aplikacja na Macu w Claude Desktop). Bez profili telefonów.

- **Rama (`component.app-shell`):** kolumna nawigacji 232 px stała; obszar główny: pasek górny 56 px, pod nim treść z własnym przewijaniem pionowym (padding 24 px).
- **Panel szczegółów (`component.detail-panel`):** po wyborze odcinka, zdarzenia albo przypadku testu treść dzieli się na kolumnę przewijaną (1fr) i panel 360 px z własnym przewijaniem; zamknięcie przywraca pełną szerokość.
- **Przegląd:** karty produktów w siatce 2 kolumn, odstęp 16 px; więcej produktów dodaje wiersze (przewijanie treści).
- **Zadania produktu:** pasek filtrów w jednym wierszu (zawija się przy braku miejsca), wyszukiwarka 240 px na końcu; tabela na całą szerokość, liczby wyrównane do prawej.
- **Zadanie:** nagłówek: tytuł (min. 380 px) i fakty w jednym wierszu, przy panelu fakty przechodzą pod tytuł; panel „Przebieg” na całą szerokość — oś stanów i oś pracy dzielą jedną skalę czasu (etykiety wierszy 96 px), skala dopasowana do szerokości (odcinek min. 3 px), znaczniki osi co 15/30/60/180 min zależnie od długości; pod nim zdarzenia (1fr) i podział czasu (340 px).
- **Wymagania:** lista wierszy na całą szerokość; rozwinięty wiersz pokazuje kryteria z wcięciem 48 px.
- **Wymaganie:** panel na kryterium; przypadki w siatce kolumn 76/140/1fr/150/92 px, bez łamania.
- **Skala:** zadanie z setkami odcinków mieści się w jednej osi (odcinki min. 3 px, szczegóły po najechaniu i w panelu); długa lista zdarzeń przewija się razem z treścią.
