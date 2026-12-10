/* jezyk.js – przełącznik języka PL / EN (tłumaczy wyłącznie interfejs; dane z dane.js zostają bez zmian) */
(function () {
    "use strict";
    var KEY = "tuteja_lang";
    var lang = "pl";
    try { if (localStorage.getItem(KEY) === "en") lang = "en"; } catch (e) {}

    /* ====== SŁOWNIK: dokładne dopasowania (po zwinięciu białych znaków) ====== */
    var D = {};
    function add(o) { for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) D[k.replace(/\s+/g, " ").trim()] = o[k]; }

    add({
/* --- nagłówek, menu, stopka --- */
"Tutejowie": "Tutejowie",
"Archiwum Genealogiczne, Biografie i Historia Rodu": "Genealogical Archive, Biographies and Family History",
"Odblokuj dane rodziny": "Unlock family data",
"Odblokuj dane rodziny (hasło)": "Unlock family data (password)",
"Strona główna": "Home",
"Drzewo genealogiczne": "Family tree",
"Biografie": "Biographies",
"Galeria": "Gallery",
"Groby": "Graves",
"O projekcie": "About the project",
"Kontakt": "Contact",
"Tutejowie © 2026. Cyfrowe Archiwum Domowe.": "Tutejowie © 2026. Digital Family Archive.",
"Włącz tryb nocny": "Switch to night mode",
"Wyłącz tryb nocny": "Switch to day mode",
"Administrator": "Administrator",

/* --- instrukcja drzewa --- */
"Jak korzystać z drzewa?": "How to use the tree",
"Na dole drzewa stoi Igor, a nad nim jego rodzice, dziadkowie i pradziadkowie. Oto jak z niego korzystać:": "Igor stands at the bottom of the tree, with his parents, grandparents and great-grandparents above him. Here is how to use it:",
"Po jednej stronie stoi Igor, a obok niego – w kolejnych kolumnach – jego rodzice, dziadkowie i pradziadkowie. Oto jak z drzewa korzystać:": "Igor stands on one side, with his parents, grandparents and great-grandparents in the following columns. Here is how to use the tree:",
"Zobacz osobę:": "View a person:",
"kliknij jej kafelek. Po prawej otworzy się opis (daty, miejsca, biografia), a drzewo zostaje, jak było.": "click their tile. A description (dates, places, biography) opens on the right, and the tree stays as it was.",
"Rodzina i potomkowie:": "Family and descendants:",
"kliknij szary znaczek przy kafelku (np. „+9” albo „▼ 2”) – drzewo pokaże gałąź tej rodziny: dzieci, wnuki i kolejne pokolenia.": "click the grey badge next to a tile (e.g. “+9” or “▼ 2”) – the tree will show that family branch: children, grandchildren and further generations.",
"Starsze pokolenia:": "Older generations:",
"kliknij małe kółko z plusem": "click the small circle with a plus",
"nad kafelkiem – pojawią się rodzice tej osoby. Możesz też wybrać liczbę pokoleń z listy „Pokolenia”.": "above a tile – that person's parents will appear. You can also choose the number of generations from the “Generations” list.",
"przy kafelku – pojawią się rodzice tej osoby. Możesz też wybrać liczbę pokoleń z listy „Pokolenia”.": "next to a tile – that person's parents will appear. You can also choose the number of generations from the “Generations” list.",
"Rodzina męża lub żony:": "Husband's or wife's family:",
"w widoku gałęzi przy osobie, której rodzice nie są pokazani (np. przy małżonku), jest kółko z plusem": "in the branch view, a person whose parents are not shown (e.g. a spouse) has a circle with a plus",
". Kliknij je, a drzewo płynnie przejdzie do rodziny tej osoby – jej rodziców, rodzeństwa i wszystkich potomków. Przycisk „↶ Wróć” cofa do poprzedniego widoku.": ". Click it and the tree will smoothly move to that person's family – their parents, siblings and all descendants. The “↶ Back” button returns to the previous view.",
"Szukanie:": "Searching:",
"wpisz imię lub nazwisko w polu „Szukaj osoby w drzewie” i wybierz osobę z listy.": "type a first name or surname in the “Search for a person in the tree” box and pick a person from the list.",
"Ustaw siebie:": "Set yourself:",
"po odblokowaniu danych rodziny możesz wybrać osobę (siebie), od której zaczyna się drzewo – przyciskiem „Ustaw siebie w drzewie”. W panelu osoby kliknięcie stopnia pokrewieństwa (np. „Praprababcia ze strony matki ›”) pokazuje schemat pokrewieństwa z Tobą. Przy wejściu na stronę zobaczysz jej przodków, a ją samą w centrum. Wybór zapisuje się tylko w Twojej przeglądarce.": "after unlocking the family data you can choose a person (yourself) from whom the tree starts – with the “Set yourself in the tree” button. In a person's panel, clicking the degree of kinship (e.g. “Maternal great-great-grandmother ›”) shows the kinship diagram between you and them. When you enter the site you will see their ancestors, with the person in the centre. The choice is saved only in your browser.",
"Wyśrodkowanie:": "Centring:",
"wyszukana lub kliknięta osoba płynnie przesuwa się na środek widoku.": "a searched-for or clicked person smoothly moves to the centre of the view.",
"Nazwiska:": "Surnames:",
"kliknij kolorowy przycisk (np. „Marszałek”) – zobaczysz najstarszego znanego przodka z tym nazwiskiem i całą jego rodzinę (dzieci, wnuki…). Przycisk „Całe drzewo” wraca do widoku początkowego.": "click a coloured button (e.g. “Marszałek”) – you will see the oldest known ancestor with that surname and his whole family (children, grandchildren…). The “Whole tree” button returns to the initial view.",
"Przesuwanie i powiększanie:": "Panning and zooming:",
"przeciągnij drzewo myszą (na telefonie – palcem). Przyciski „−” i „+” zmieniają wielkość, „Całość” pokazuje całe drzewo, a „Igor” wraca do widoku początkowego.": "drag the tree with the mouse (or your finger on a phone). The “−” and “+” buttons change the size, “Fit all” shows the whole tree and “Igor” returns to the initial view.",
"Tryb administratora": "Administrator mode",
"Pokolenia": "Generations",
"1 – rodzice": "1 – parents",
"2 – dziadkowie": "2 – grandparents",
"3 – pradziadkowie": "3 – great-grandparents",
"4 – prapradziadkowie": "4 – great-great-grandparents",
"10 – wszyscy": "10 – everyone",
"Całość": "Fit all",
"⇄ Odwróć strony": "⇄ Swap sides",
"👤 Ustaw siebie w drzewie": "👤 Set yourself in the tree",
"↶ Wróć": "↶ Back",
"← Całe drzewo": "← Whole tree",
"↑ Rodzice": "↑ Parents",
"→ Rodzice": "→ Parents",
"↕ Układ pionowy": "↕ Vertical layout",
"↔ Układ poziomy": "↔ Horizontal layout",
"Pokaż kolejne pokolenie": "Show next generation",
"Najstarsze pokolenia są u góry, Igor na dole. Kółko myszy przybliża i oddala widok w miejscu kursora (na stronie głównej najpierw kliknij w drzewo), a przeciągnięcie przesuwa drzewo.": "The oldest generations are at the top, Igor at the bottom. The mouse wheel zooms in and out at the cursor (on the home page, click the tree first), and dragging moves the tree.",
"Igor stoi po lewej stronie, jego przodkowie – coraz starsi – po prawej. Kółko myszy przybliża i oddala widok w miejscu kursora (na stronie głównej najpierw kliknij w drzewo), a przeciągnięcie przesuwa drzewo.": "Igor stands on the left, his ancestors – ever older – on the right. The mouse wheel zooms in and out at the cursor (on the home page, click the tree first), and dragging moves the tree.",
"Drzewo genealogiczne – Tutejowie": "Family tree – Tutejowie",

/* --- tytuły atrybutów drzewa --- */
"Pokazuje, co masz w panelu administratora, a czego brakuje w opublikowanym pliku dane.js": "Shows what you have in the admin panel and what is missing from the published dane.js file",
"Nazwiska – kliknij, aby pokazać najstarszego przodka": "Surnames – click to show the oldest ancestor",
"Pokaż najstarszego Tutejego w drzewie": "Show the oldest Tuteja in the tree",
"Pokaż najstarszego Rzepę w drzewie": "Show the oldest Rzepa in the tree",
"Pokaż najstarszego Hujdusa (dawna forma nazwiska Hajdus) w drzewie": "Show the oldest Hujdus (old form of the surname Hajdus) in the tree",
"Pokaż najstarszego Szeląga w drzewie": "Show the oldest Szeląg in the tree",
"Pokaż najstarszego Góreckiego w drzewie": "Show the oldest Górecki in the tree",
"Pokaż najstarszego Walczaka w drzewie": "Show the oldest Walczak in the tree",
"Pokaż najstarszego Bala w drzewie": "Show the oldest Bal in the tree",
"Pokaż najstarszego Marszałka w drzewie": "Show the oldest Marszałek in the tree",
"Ile pokoleń wstecz pokazać": "How many generations back to show",
"Szukaj osoby w drzewie…": "Search for a person in the tree…",
"Szukaj osoby w drzewie": "Search for a person in the tree",
"Wyczyść wyszukiwanie": "Clear search",
"Wyniki wyszukiwania": "Search results",
"Pomniejsz": "Zoom out",
"Powiększ": "Zoom in",
"Przełącz między układem poziomym a pionowym": "Switch between horizontal and vertical layout",
"Zamień strony: przodkowie po prawej albo po lewej": "Swap sides: ancestors on the right or on the left",
"Wybierz osobę, od której zaczyna się drzewo (zapisywane tylko w tej przeglądarce)": "Choose the person the tree starts from (saved only in this browser)",
"Pełny ekran": "Full screen",
"Pokaż rodziców": "Show parents",
"Przewiń w lewo": "Scroll left",
"Przewiń w prawo": "Scroll right",
"Biografie członków rodziny": "Biographies of family members",
"Zdjęcia z galerii rodzinnej": "Photos from the family gallery",
"Groby rodzinne": "Family graves",
"Podgląd zdjęcia": "Photo preview",
"Poprzednie zdjęcie": "Previous photo",
"Następne zdjęcie": "Next photo",
"Opis zdjęcia": "Photo description",
"Zamknij podgląd": "Close preview",
"Zamknij profil": "Close profile",
"Zamknij": "Close",
"Skopiuj link do tego profilu": "Copy a link to this profile",
"Biografia w formacie PDF": "Biography in PDF format",
"Powiększenie zdjęcia": "Photo zoom",
"Wpisz imię lub nazwisko…": "Type a first name or surname…",
"Całe drzewo": "Whole tree",

/* --- sekcje strony głównej --- */
"Przeglądaj biografie członków rodziny. Najedź kursorem na osobę, aby wyświetlić jej biografię (PDF).": "Browse the biographies of family members. Hover over a person to see their biography (PDF).",
"Wszystkie biografie →": "All biographies →",
"Nie dodano jeszcze żadnej biografii. Dodaj plik PDF osobie w panelu administratora (pole „Plik PDF z biografią”), a pojawi się tutaj.": "No biography has been added yet.",
"Nie dodano jeszcze żadnej biografii. Dodaj plik PDF osobie w panelu administratora na stronie głównej (pole „Plik PDF z biografią”), a pojawi się tutaj.": "No biography has been added yet.",
"Galeria rodzinna": "Family gallery",
"Archiwalne fotografie przodków, spotkań rodzinnych oraz pamiątek historycznych. Kliknij zdjęcie, aby je powiększyć.": "Archive photographs of ancestors, family gatherings and historical keepsakes. Click a photo to enlarge it.",
"Pełna galeria →": "Full gallery →",
"Pełna galeria": "Full gallery",
"W galerii nie ma jeszcze zdjęć.": "There are no photos in the gallery yet.",
"Zdjęcia rodzinne znajdziesz w folderze na Dysku Google ↗": "Family photos can be found in the Google Drive folder ↗",
"Miejsca spoczynku przodków – zdjęcia grobów, lokalizacja na cmentarzu i mapa dojścia. Kliknij grób, aby zobaczyć jego profil.": "Ancestors' resting places – photos of graves, location in the cemetery and a map for finding them. Click a grave to see its profile.",
"Wszystkie groby →": "All graves →",
"Metryki / Źródła": "Records / Sources",
"Metryki / Źródła →": "Records / Sources →",
"Urodziny w rodzinie": "Family birthdays",
"Ostatnie, dzisiejsze i najbliższe urodziny osób z rodziny. Pasek zaczyna się od dzisiaj – przewiń w lewo, aby zobaczyć urodziny, które były niedawno, a w prawo – te, które dopiero będą. Kliknij osobę, aby otworzyć jej profil.": "Recent, today's and upcoming birthdays of family members. The strip starts at today – scroll left to see birthdays that were recently, and right to see those still to come. Click a person to open their profile.",
"Wróć do dzisiaj": "Back to today",
"Dziś": "Today",
"nikt nie ma urodzin": "no birthdays",
"Nie ma jeszcze osób żyjących z pełną datą urodzenia (dzień, miesiąc i rok). Administrator może ją uzupełnić w edycji osoby.": "There are no living people with a full date of birth (day, month and year) yet.",

/* --- okienko hasła --- */
"Dane żyjących członków rodziny są zaszyfrowane. Wpisz hasło otrzymane od rodziny – dane odszyfrują się wyłącznie w Twojej przeglądarce i nie są nigdzie wysyłane.": "The data of living family members is encrypted. Enter the password you received from the family – the data is decrypted only in your browser and is not sent anywhere.",
"Hasło": "Password",
"Zapamiętaj na tym urządzeniu przez 30 dni (tylko na własnym komputerze lub telefonie). Bez zaznaczenia dane pozostają odblokowane do zamknięcia przeglądarki.": "Remember on this device for 30 days (only on your own computer or phone). If unchecked, the data stays unlocked until the browser is closed.",
"Odblokuj": "Unlock",
"Zablokuj": "Lock",
"Zablokuj dane rodziny": "Lock family data",
"Anuluj": "Cancel",

/* --- profil osoby --- */
"Opis": "Description",
"Osoby na zdjęciu": "People in the photo",
"Kliknij osobę, aby zobaczyć ją na zdjęciu.": "Click a person to see them in the photo.",
"Tej osoby nie zaznaczono jeszcze na zdjęciu.": "This person has not been marked in the photo yet.",
"Pokaż osobę w drzewie": "Show person in the tree",
"🔗 Udostępnij": "🔗 Share",
"🔗 Udostępnij zdjęcie": "🔗 Share photo",
"Jeśli podgląd się nie wyświetla, użyj przycisku „Otwórz PDF”.": "If the preview does not display, use the “Open PDF” button.",
"Pokrewieństwo": "Kinship",
"Ustaw siebie w drzewie": "Set yourself in the tree",
"Wybierz osobę z drzewa. Po wejściu na stronę (po odblokowaniu danych) zobaczysz jej przodków, a ona sama będzie w centrum. Wybór jest zapisywany": "Choose a person from the tree. When you enter the site (after unlocking the data) you will see their ancestors, with the person in the centre. The choice is saved",
"wyłącznie w Twojej przeglądarce": "only in your browser",
"– nie trafia na serwer ani do pliku dane.js.": "– it is not sent to the server or to the dane.js file.",
"Zapamiętaj w tej przeglądarce": "Remember in this browser",
"Ustaw": "Set",
"Przywróć domyślną osobę": "Restore default person",
"Szukaj na liście…": "Search the list…",
"Szukaj na liście osób": "Search the list of people",
"Biografia tej osoby nie została jeszcze dodana.": "This person's biography has not been added yet.",
"Wyświetl biografię": "View biography",
"Otwórz PDF": "Open PDF",
"Małżonek": "Spouse",
"Dzieci": "Children",
"brak danych": "no data",
"poza widokiem": "outside the view",
"Członek rodziny": "Family member",
"Osoba główna drzewa": "Main person of the tree",
"Ojciec": "Father", "Matka": "Mother", "Syn": "Son", "Córka": "Daughter",
"Brat": "Brother", "Siostra": "Sister", "Wnuk": "Grandson", "Wnuczka": "Granddaughter",
"Bratanek": "Nephew (brother's son)", "Bratanica": "Niece (brother's daughter)",
"Siostrzeniec": "Nephew (sister's son)", "Siostrzenica": "Niece (sister's daughter)",
"Wujek": "Uncle", "Ciocia": "Aunt", "Kuzyn": "Cousin", "Kuzynka": "Cousin",
"Mąż": "Husband", "Żona": "Wife", "Teść": "Father-in-law", "Teściowa": "Mother-in-law",
"Szwagier": "Brother-in-law", "Szwagierka": "Sister-in-law", "Zięć": "Son-in-law", "Synowa": "Daughter-in-law",
"Swat": "Co-father-in-law", "Swatka": "Co-mother-in-law",
"Krewny": "Relative", "Krewna": "Relative",
"Dalszy krewny (potomek rodzeństwa przodka)": "Distant relative (descendant of an ancestor's sibling)",
"Dalsza krewna (potomkini rodzeństwa przodka)": "Distant relative (descendant of an ancestor's sibling)",
"Syn kuzyna lub kuzynki": "Son of a cousin", "Córka kuzyna lub kuzynki": "Daughter of a cousin",
"Brat przyrodni": "Half-brother", "Siostra przyrodnia": "Half-sister",
"Dwie linie rodziny wychodzące od wspólnego przodka: jedna do wybranej osoby, druga do ciebie. Kliknij osobę, aby zobaczyć jej profil.": "Two family lines descending from a common ancestor: one to the selected person, the other to you. Click a person to see their profile.",
"Linia przodków: od wybranej osoby, przez kolejne pokolenia, do ciebie. Kliknij osobę, aby zobaczyć jej profil.": "Line of ancestors: from the selected person, through successive generations, to you. Click a person to see their profile.",
"Galeria zdjęć": "Photo gallery",
"Pokaż wszystkie zdjęcia z tą osobą w pełnej galerii": "Show all photos with this person in the full gallery",
"Pokaż wszystkie metryki i źródła tej osoby": "Show all records and sources of this person",
"Biografia": "Biography",
"Pochowani": "Buried",
"Grób i cmentarz": "Grave and cemetery",
"Brak osób pasujących do filtra.": "No people match the filter.",
"Brak zdjęć pasujących do filtra.": "No photos match the filter.",
"Brak pasujących osób.": "No matching people.",
"Wszystkie zdjęcia": "All photos",
"Bez nazwy": "Untitled",
"Bez opisu": "No description"
});

add({
/* --- Galeria --- */
"Archiwalne fotografie przodków, spotkań rodzinnych oraz pamiątek historycznych. Kliknij zdjęcie, aby je powiększyć i przeczytać opis; strzałkami lub klawiszami ← → przełączasz zdjęcia.": "Archive photographs of ancestors, family gatherings and historical keepsakes. Click a photo to enlarge it and read its description; switch photos with the arrows or the ← → keys.",
"Tryb administratora: wyświetlane są Twoje lokalne zmiany (jeszcze nieopublikowane).": "Administrator mode: your local (not yet published) changes are shown.",
"Rodziny": "Families",
"Filtr: rodzina": "Filter: family",
"Albumy": "Albums",
"Możesz zaznaczyć kilka rodzin naraz – pokażemy zdjęcia osób z którejkolwiek z nich.": "You can select several families at once – we will show photos of people from any of them.",
"Otwórz folder na Dysku Google ↗": "Open the Google Drive folder ↗",
"Sortuj": "Sort",
"Sortowanie": "Sorting",
"wg daty – od najstarszych": "by date – oldest first",
"wg daty – od najnowszych": "by date – newest first",
"wg nazwy A–Z": "by name A–Z",
"wg albumu": "by album",
"Żadne zdjęcie nie pasuje do wybranych filtrów.": "No photo matches the selected filters.",
"Lista zdjęć nie została jeszcze zapisana w serwisie, dlatego poniżej widać podgląd folderu z Dysku Google. Administrator może go zamienić na tę galerię w panelu („Galeria” → „Synchronizuj z folderem”).": "The photo list has not been saved on the site yet, so a preview of the Google Drive folder is shown below.",
"Szukaj osoby lub zdjęcia…": "Search for a person or photo…",
"Szukaj osoby lub zdjęcia": "Search for a person or photo",
"Folder ze zdjęciami na Dysku Google": "Photo folder on Google Drive",
"Pełna galeria – Tutejowie": "Full gallery – Tutejowie",
"Fotografie": "Photographs",
"Filtr zdjęć": "Photo filter",
"Szukaj w galerii": "Search the gallery",
"Szukaj zdjęcia, osoby, albumu…": "Search for a photo, person or album…",
"Wszystkie biografie": "All biographies",
"Wszystkie biografie – Tutejowie": "All biographies – Tutejowie",
"Wybierz osobę z listy, aby przeczytać jej biografię. Dokumenty są w formacie PDF – można je też otworzyć w nowej karcie lub pobrać.": "Choose a person from the list to read their biography. The documents are in PDF format – you can also open them in a new tab or download them.",
"Wskaż osobę w drzewie": "Show the person in the tree",
"Pobierz": "Download",
"Szukaj osoby…": "Search for a person…",
"Szukaj osoby": "Search for a person",
"Przejdź do drzewa genealogicznego i wskaż tę osobę": "Go to the family tree and show this person",
"Tryb administratora: widzisz wersję roboczą z tej przeglądarki.": "Administrator mode: you are seeing the draft version from this browser.",
"Szukaj grobu lub cmentarza": "Search for a grave or cemetery",
"Wszystkie cmentarze": "All cemeteries",
"Nie dodano jeszcze żadnych grobów.": "No graves have been added yet.",
"Nazwa grobu, cmentarz…": "Grave name, cemetery…",
"Cmentarz": "Cemetery",
"Groby – Tutejowie": "Graves – Tutejowie",
"Masz pytania, zdjęcia lub chcesz uzupełnić historię?": "Do you have questions or photos, or want to add to the story?",
"Jeśli posiadasz stare fotografie, dokumenty, pamiątki rodzinne lub chcesz podzielić się wspomnieniami o naszych przodkach – napisz do mnie. Każda, nawet najmniejsza informacja czy zakurzone zdjęcie z domowego archiwum pomaga przywrócić pamięć o kolejnych osobach.": "If you have old photographs, documents, family keepsakes or would like to share memories of our ancestors – write to me. Every piece of information, however small, or dusty photo from a home archive helps restore the memory of more people.",
"Adres email:": "Email address:",
"Szanuję Twoją prywatność": "I respect your privacy",
"Szanuję swoją prywatność, dlatego tym bardziej szanuję prywatność innych. Jeżeli nie chcesz, by Twoje dane lub dane Twojej najbliższej rodziny (partnera/partnerki oraz dzieci) znajdowały się w drzewie – nawet w formie zaszyfrowanej – po prostu skontaktuj się ze mną.": "I value my own privacy, so I respect the privacy of others all the more. If you do not want your data or the data of your closest family (partner and children) to appear in the tree – even in encrypted form – simply contact me.",
"Usunę wskazane wpisy tak szybko, jak to możliwe, a nawet przeproszę i posypie głowę popiołem.": "I will remove the indicated entries as soon as possible, and I will even apologise and sprinkle ashes on my head.",
"Kontakt – Tutejowie": "Contact – Tutejowie"
});

add({
"Rozwiń wszystkie": "Expand all",
"Zwiń wszystkie": "Collapse all",
"O projekcie – Tutejowie": "About the project – Tutejowie",
"Dlaczego to robię?": "Why am I doing this?",
"Genealogia jest jedną z moich największych pasji. Tematem zacząłem interesować się w listopadzie 2024, kiedy w trakcie święta zmarłych, chodziłem z bratem po cmentarzu komunalnym w Wieliczce i szukaliśmy nagrobków innych Tutejów - jak się później okazało, większość trafiła do mojego drzewa. Gdy zlokalizowałem grób moich prapradziadków, Ignacego i Julii Tutei – pomnika, o którym nigdy nic nie słyszałem, zacząłem zadawać sobie pytania \"No dobra ale kto był przed nim? Ile jeszcze rodzinnych grobów jest na tym cmentarzu, o których nic nie wiem?\".": "Genealogy is one of my greatest passions. I became interested in the subject in November 2024, when, during All Saints' Day, I was walking around the municipal cemetery in Wieliczka with my brother and we were looking for the gravestones of other Tutejas – as it later turned out, most of them ended up in my tree. When I located the grave of my great-great-grandparents, Ignacy and Julia Tuteja – a monument I had never heard anything about – I began asking myself: “Okay, but who came before him? How many more family graves are there in this cemetery that I know nothing about?”",
"Zacząłem, od przeglądania istniejących już opracowań genealogicznych, drzewa rodzinne, który opracował inny badacz, a znajdowała się w nich moja rodzina. Natomiast szybko wyczerpałem źródło, przerzuciłem się więc na internetowe bazy, zawierające zindeksowane akta narodzin, małżeństw i zgonów. Cyfrowy format pozwolił szybko znajdować informację - wybierać parafię, sortować dokumentację przez imię czy nazwisko, czy wybrać sobie dogodny zakres lat – moje drzewo szybko rosło a przodkowie piętrzyli się nade mną. Natomiast bazy – nie były kompletne, odkryłem, więc, że można znaleźć skany ksiąg metrykalnych, i samemu szukać informacji. Tak mijały miesiące, a temat nigdy mi się nie nudził - zawsze było coś do opracowania a im dalej w las – tym projekt był dalej od skończenia. W końcu sam dołączyłem do grona osób indeksujących - godzinami wprowadzałem informację z księgi metrykalnej z Łoniowej do tabelki w excelu. Chociaż czynność może się wydawać do oporu żmudna i nudna, koszmar urzędnika w dodatku charytatywnie - dla mnie taka nie była. Interesowała mnie każda strona, a coraz większa ilość indeksów, mnie tylko napędzała.": "I started by looking through existing genealogical studies – family trees compiled by another researcher that included my family. However, I quickly exhausted that source and switched to online databases containing indexed records of births, marriages and deaths. The digital format let me find information quickly – choose a parish, sort the records by first name or surname, or pick a convenient range of years – my tree grew fast and my ancestors piled up above me. But the databases were not complete, so I discovered that I could find scans of parish registers and search for information myself. Months went by and the subject never bored me – there was always something to work on, and the further into the woods I went, the further the project was from being finished. In the end I joined the ranks of indexers myself – for hours I entered information from the parish register of Łoniowa into an Excel sheet. Although the activity may seem painfully tedious and dull – a clerk's nightmare, and unpaid on top of that – for me it was not. Every page interested me, and the growing number of indexes only spurred me on.",
"Przeglądając księgi metrykalne, poczułem się jak Hernán Cortés przeczesujące dzikie, nieodkryte lądy ameryki północnej - z każdą kartką odkrywałem historię, której nikt nigdy nie spisał, o której każdy zdążył już zapomnieć - a czułem, że ta historia jest w jakiś sposób ze mną związana. Po naszych przodkach, którzy kiedyś chodzili po tej ziemi – rodzili się, dorastali, poznawali znajomych, z którymi się śmiali i kłócili, prowadzili życie - każde różne od innego - pozostał tylko okradziony z emocji – pusty metrykalny wpis. Ich domów już tutaj nie ma – nie został nawet kamień, ziemia nawet jak należała do nich - trafiła w obce ręce lub do osób, które nie mają pojęcia o ich istnieniu. Nie została żadna fotografia, pamiątka a miejsce, w którym mieszkali, jest już pewnie nie do poznania. Jedyne realne świadectwo ich egzystencji, namacalny dowód, że kiedyś tutaj byli – to MY – ich potomkowie.": "Browsing the parish registers, I felt like Hernán Cortés combing through the wild, undiscovered lands of North America – with every page I uncovered a story that no one had ever written down, that everyone had already forgotten – and I felt that this story was somehow connected with me. Of our ancestors, who once walked this land – were born, grew up, met friends with whom they laughed and quarrelled, lived their lives, each different from the other – only an empty register entry, stripped of emotion, remains. Their homes are gone – not even a stone is left, and the land, even if it belonged to them, passed into foreign hands or to people who have no idea they existed. No photograph or keepsake is left, and the place where they lived is probably unrecognisable by now. The only real testimony to their existence, tangible proof that they were once here – is US – their descendants.",
"Początkowo nie umiałem odpowiedzieć, dlaczego temat mnie interesował do tego stopnia, że spędzałem cały wolny dzień na gapieniu się w ekran i przeglądaniu pożółkłych stron ksiąg metrykalnych. Ten bodziec to nie zwykła ciekawość, kto nosił takie samo nazwisko jak ja – ten brakujący element układanki - ta rzecz, przez która spędziłem setki godzin nad tym projektem, powodem, dlaczego pasja przyjęła wręcz wymiar obsesji – to KREW.": "At first I could not answer why the subject interested me so much that I spent whole free days staring at a screen and browsing the yellowed pages of parish registers. This stimulus is not mere curiosity about who bore the same surname as me – that missing piece of the puzzle – the thing for which I spent hundreds of hours on this project, the reason why the passion took on the dimension of an obsession – is BLOOD.",
"Prywatność strony – ochrona danych osób żyjących": "Site privacy – protecting the data of living people",
"Dane osób żyjących (imiona, nazwiska, daty urodzenia, relacje rodzinne) są w pełni ukryte i zabezpieczone.": "The data of living people (first names, surnames, dates of birth, family relations) is fully hidden and protected.",
"Brak widoczności w wyszukiwarkach (Google, Bing itp.):": "Not visible in search engines (Google, Bing, etc.):",
"Żadna postronna osoba nie trafi na tę stronę, wpisując w wyszukiwarkę Twoje imię i nazwisko. Dane osób żyjących są zaszyfrowane i nie występują na serwerze w formie jawnego tekstu, więc roboty indeksujące Google po prostu ich nie widzą i nie podpowiadają w wynikach wyszukiwania.": "No outsider will find this site by typing your name into a search engine. The data of living people is encrypted and does not exist on the server as plain text, so Google's indexing robots simply do not see it and do not suggest it in search results.",
"Szyfrowanie po stronie przeglądarki (AES-256):": "Browser-side encryption (AES-256):",
"Wszystkie wrażliwe dane dotyczące żyjących członków rodziny są zaszyfrowane silnym algorytmem (klasy wojskowej AES-256). Oznacza to, że pliki znajdujące się na serwerze zawierają jedynie losowy ciąg znaków, niemożliwy do odczytania bez odpowiedniego klucza.": "All sensitive data about living family members is encrypted with a strong algorithm (military-grade AES-256). This means that the files on the server contain only a random string of characters that cannot be read without the proper key.",
"Dostęp tylko dla rodziny:": "Access for family only:",
"Odszyfrowanie danych następuje lokalnie, na Twoim urządzeniu (w przeglądarce), dopiero po wpisaniu prawidłowego hasła dostępowego, które przekazuję wyłącznie członkom rodziny. Bez tego hasła dane są bezużyteczną mozaiką znaków.": "The data is decrypted locally, on your device (in the browser), only after entering the correct access password, which I give only to family members. Without this password the data is a useless mosaic of characters.",
"Wykorzystanie AI w projekcie": "Use of AI in the project",
"Oczywiście sama strona (kodowanie w HTML i JavaScript) powstała przy wsparciu sztucznej inteligencji. AI wykorzystywałem również do transkrypcji trudnych, rękopiśmiennych tekstów – szczególnie tych pisanych cyrylicą – a także do szlifowania stylistyki biografii, wspomagania researchu czy po prostu do... negowania moich własnych hipotez badawczych, by ostatecznie upewnić się, czy mają one sens.": "Of course, the site itself (coding in HTML and JavaScript) was created with the help of artificial intelligence. I also used AI to transcribe difficult handwritten texts – especially those written in Cyrillic – as well as to polish the style of the biographies, support research, or simply to... challenge my own research hypotheses, to make sure in the end that they make sense.",
"Osobiście uważam, że w mądrym korzystaniu z technologii nie ma nic złego. Oczywiście sztucznej inteligencji trzeba stale patrzeć na ręce i samemu weryfikować źródła, ale z jej pomocą praca idzie znacznie szybciej i po prostu skuteczniej. Osoby chełpiące się, że zrealizowały podobny projekt całkowicie bez użycia AI, są w moich oczach jak pańszczyźniany chłop, który chwali się, że skosił całe pole sierpem, a nie kosą.": "Personally, I think there is nothing wrong with using technology wisely. Of course, you must constantly keep an eye on artificial intelligence and verify the sources yourself, but with its help the work goes much faster and is simply more effective. People who boast of having completed a similar project entirely without AI are, in my eyes, like a serf who brags that he mowed a whole field with a sickle rather than a scythe.",
"Z drugiej strony – używanie AI do bezmyślnego „ulepszania” archiwalnych zdjęć (co często niszczy ich historyczną autentyczność) albo ślepe ufanie wygenerowanym informacjom bez sprawdzania metryk to druga strona medalu i po prostu skrajna nieodpowiedzialność. Technologia ma wspierać genealoga, a nie go zastępować.": "On the other hand – using AI to mindlessly “enhance” archive photographs (which often destroys their historical authenticity) or blindly trusting generated information without checking the records is the other side of the coin and simply extreme irresponsibility. Technology is meant to support the genealogist, not replace them.",
"Z jakich narzędzi korzystałem przy pracach?": "Which tools did I use?",
"Claude (Anthropic)": "Claude (Anthropic)",
"– niezastąpiony przy tworzeniu logicznych struktur, pisaniu zaawansowanych skryptów (m.in. bezkompromisowego szyfrowania danych osób żyjących AES-256-GCM) oraz przy wymagającym kodowaniu i układaniu mechanizmów strony.": "– indispensable for creating logical structures, writing advanced scripts (including the uncompromising AES-256-GCM encryption of living people's data) and for demanding coding and building the site's mechanisms.",
"Gemini (Google)": "Gemini (Google)",
"– mój stały „myślowy partner” do analizy i transkrypcji trudnych materiałów archiwalnych, podważania teorii badawczych, szlifowania narracji w biografiach oraz codziennej pracy nad tekstem i zawartością projektu.": "– my regular “thinking partner” for analysing and transcribing difficult archive materials, challenging research theories, polishing the narrative in biographies and day-to-day work on the text and content of the project.",
"Zasady pisania biografii": "Principles of writing biographies",
"Jestem autorem wszystkich tekstów biograficznych zamieszczonych na stronie. Tworząc je, starałem się uważnie wysłuchać relacji każdego z członków rodziny, ale to na mnie spoczywała ostateczna odpowiedzialność za to, co znajdzie się w końcowej treści.": "I am the author of all the biographical texts published on the site. In writing them I tried to listen carefully to the accounts of each family member, but the final responsibility for what ends up in the final text rested with me.",
"Przyjąłem przy tym bezkompromisową zasadę: do każdego życiorysu podchodzę z krytycyzmem i szacunkiem do prawdy. Z drugiej strony – opisuję własną rodzinę. Musiałem więc umieć postawić się w sytuacjach moich krewnych i w trudnych lub kontrowersyjnych momentach zawsze dodawać odpowiedni kontekst historyczny. To, co z dzisiejszej perspektywy może wydawać się nieodpowiednie, kilkadziesiąt czy sto lat temu mogło być po prostu normą społeczną. Kierowałem się myślą, by opisać wszystko, co udało się ustalić – łącznie z trudnymi fragmentami. Być może za kilkadziesiąt lat okaże się, że nie ma w nich już nic szokującego.": "I adopted an uncompromising principle: I approach every life story with criticism and respect for the truth. On the other hand, I am describing my own family. So I had to be able to put myself in my relatives' situations and, in difficult or controversial moments, always add the appropriate historical context. What may seem inappropriate from today's perspective might simply have been a social norm several decades or a hundred years ago. I was guided by the thought of describing everything that could be established – including the difficult parts. Perhaps in several decades it will turn out that there is nothing shocking in them any more.",
"Cenzurowanie biografii przodków z obawy, że „coś jest nieodpowiednie” albo że „o tym lepiej nie wspominać na stronie”, uważam za błąd. Przemilczając ich potknięcia i wypaczając ich obraz w naszej pamięci – jak mamy nauczyć się nie popełniać tych samych błędów?": "I consider censoring ancestors' biographies out of fear that “something is inappropriate” or that “it is better not to mention it on the site” a mistake. If we gloss over their missteps and distort their image in our memory – how are we to learn not to repeat the same mistakes?",
"Moim celem nie jest ani tworzenie podniosłych hagiografii, ani szukanie sensacji na siłę. Chodzi o wyważony kompromis i odpowiedź na jedno proste pytanie: „Jak było naprawdę?”.": "My aim is neither to create lofty hagiographies nor to hunt for sensation at all costs. It is about a balanced compromise and an answer to one simple question: “How was it really?”",
"Wielokrotnie wsłuchiwałem się w rodzinne legendy, ubarwiane z każdym kolejnym dziesięcioleciem. Przesadne opowieści o przedwojennych generałach, szlacheckich herbach czy ucieczkach z transportów w stylu amerykańskiego westernu bywają chwytliwe, ale rzadko mają cokolwiek wspólnego z faktami. Prawda jest dla mnie najważniejsza – dlatego po wysłuchaniu najbardziej barwnych przekazów ustnych często musiałem wylać na własną głowę kubeł zimnej wody i zderzyć je z dokumentami. Nie każdy życiorys był idealny, nie każdy był niezwykle barwny – ale nie taki jest cel historii.": "I have listened many times to family legends, embellished with each successive decade. Exaggerated stories about pre-war generals, noble coats of arms or escapes from transports in the style of an American western can be catchy, but they rarely have anything to do with the facts. The truth is the most important thing to me – so after hearing the most colourful oral accounts I often had to pour a bucket of cold water over my own head and confront them with documents. Not every life story was perfect, not every one was remarkably colourful – but that is not the purpose of history.",
"Skąd pochodzą dane archiwalne?": "Where does the archive data come from?",
"Udokumentowana linia przodków sięga w niektórych gałęziach do 10. pokolenia wstecz – czyli obejmuje niemal 300 lat historii. Żadna z tych informacji nie powstała z domysłów.": "The documented line of ancestors reaches back to the 10th generation in some branches – covering almost 300 years of history. None of this information is based on guesswork.",
"Dane pochodzą z ksiąg metrykalnych – dawnych odpowiedników Urzędu Stanu Cywilnego – rejestrujących akta urodzeń, małżeństw i zgonów. Prowadzone przez parafialnych proboszczów spisy spisywano najczęściej po łacinie, po polsku oraz po rosyjsku lub niemiecku (w zależności od zaboru i epoki).": "The data comes from parish registers – the former equivalents of the Civil Registry Office – recording births, marriages and deaths. Kept by parish priests, the entries were most often written in Latin, Polish, and Russian or German (depending on the partition and the era).",
"Praca nad drzewem nie wymagała stałych podróży po parafiach. Korzystałem głównie ze zdigitalizowanych skanów oraz ogólnodostępnych baz indeksów genealogicznych, takich jak Geneteka, Poznań Project czy BaSIA. Odnajdywanie kolejnych ogniw często wymagało sporej dozy kreatywności i detektywistycznego zacięcia – zwłaszcza gdy przodkowie zmieniali parafie lub gdy ciągłość ksiąg była przerwana.": "Working on the tree did not require constant trips to parishes. I mainly used digitised scans and publicly available genealogical index databases such as Geneteka, the Poznań Project or BaSIA. Finding successive links often required a good dose of creativity and a detective's flair – especially when ancestors changed parishes or when the continuity of the registers was broken.",
"Zdjęcia, biografie i archiwalia": "Photos, biographies and archives",
"Przy tworzeniu biografii oraz rekonstrukcji historii poszczególnych postaci sięgałem do państwowych zasobów archiwalnych, m.in. z archiwów IPN czy Centralnego Archiwum Wojskowego (CAW).": "When creating biographies and reconstructing the histories of individual people, I drew on state archive resources, including the archives of the IPN (Institute of National Remembrance) and the Central Military Archive (CAW).",
"Przede wszystkim jednak składam regularne wizyty najbliższej rodzinie, przeczesując strychy i szuflady w poszukiwaniu starych dokumentów, aby zabezpieczyć je w wersji cyfrowej. Pytałem o zdjęcia, wspomnienia i rodzinne pamiątki.": "Above all, however, I regularly visit my closest family, combing through attics and drawers in search of old documents in order to preserve them in digital form. I asked about photos, memories and family keepsakes.",
"Podziękowania": "Acknowledgements",
"Powstanie tego projektu nie byłoby możliwe bez pomocy i życzliwości wielu osób. Szczególne podziękowania kieruję do:": "This project would not have been possible without the help and kindness of many people. I would like to give special thanks to:",
"Janusza Hajdusa": "Janusz Hajdus",
"– za udostępnienie obszernego zbioru „KRONIKA”, zawierającego cenne informacje i zdjęcia rodzin Hajdusów, Szelągów, Krzysiców i innych. Na szczególną uwagę zasługują poruszające listy z wczesnych lat 2000. z nieżyjącą już Marią Hajdus – to dzięki tym wywiadom unikalne relacje przetrwały do dziś i mogą żyć w kolejnych opracowaniach.": "– for sharing the extensive “KRONIKA” collection, containing valuable information and photographs of the Hajdus, Szeląg, Krzysica and other families. Especially noteworthy are the moving letters from the early 2000s with the late Maria Hajdus – thanks to these interviews unique accounts have survived to this day and can live on in further studies.",
"Zofii i Aleksandry Radziemskich": "Zofia and Aleksandra Radziemska",
"– za udostępnienie pracy „Dzieje rodu Walczaków”. Ten bezcenny dokument zawiera nie tylko szczegółowy wykaz potomków Stanisława i Stanisławy Walczaków, ale też barwny zapis prozaicznego, chłopskiego życia w dwudziestoleciu międzywojennym, relacje z lat II wojny światowej oraz czasów powojennych.": "– for sharing the work “The History of the Walczak Family”. This priceless document contains not only a detailed list of the descendants of Stanisław and Stanisława Walczak, but also a vivid account of prosaic peasant life in the interwar period, and accounts from the years of the Second World War and the post-war era.",
"Marii Cisło": "Maria Cisło",
"– za udostępnienie bogatych albumów rodzinnych. To absolutnie imponujący zbiór archiwalnych, czarno-białych fotografii, które bez jej troski zaginęłyby z czasem.": "– for sharing rich family albums. This is an absolutely impressive collection of archival black-and-white photographs which, without her care, would have been lost over time.",
"Marii Pawlik": "Maria Pawlik",
"– za cenny wkład informacyjny, udostępnione zdjęcia oraz nieocenioną pomoc przy identyfikacji anonimowych twarzy na zakurzonych kadrach.": "– for her valuable informational contribution, the photos she shared and invaluable help in identifying anonymous faces in dusty frames.",
"Moich Rodziców": "My Parents",
"– za nieustanne zainteresowanie, cierpliwość, podsuwanie kolejnych tropów i stałe wspieranie mojej pasji.": "– for their constant interest, patience, suggesting further leads and steady support of my passion."
});

add({
/* --- źródła / metryki --- */
"Akt urodzenia": "Birth record", "Akt ślubu": "Marriage record", "Akt zgonu": "Death record", "Inne": "Other", "Dokument": "Document",
"Akty urodzenia": "Birth records", "Akty ślubu": "Marriage records", "Akty zgonu": "Death records",
"Wszystkie rodzaje": "All types",
"Rodzaj zbiorów": "Collection type", "Rodzaj skanu": "Scan type",
"Sortowanie folderów": "Sorting of folders", "wg nazwiska A–Z": "by surname A–Z", "wg liczby skanów": "by number of scans",
"Osoba, której dotyczy akt": "Person the record concerns", "Rodzice": "Parents", "Dziadkowie": "Grandparents",
"Inne osoby w akcie": "Other people in the record", "Pan Młody": "Groom", "Pani Młoda": "Bride",
"Rodzice Pana Młodego": "Groom's parents", "Rodzice Pani Młodej": "Bride's parents",
"Osoba zmarła": "Deceased person", "Żona / mąż": "Wife / husband", "Osoby": "People",
"Osoby, których dotyczy (np. wycinek z gazety)": "People concerned (e.g. newspaper clipping)",
"Miejsce": "Place", "Język aktu": "Language of the record", "Sygnatura": "Reference no.",
"polski": "Polish", "rosyjski": "Russian", "łaciński": "Latin", "niemiecki": "German", "inny": "other",
"Źródło": "Source", "Transkrypcja / tłumaczenie": "Transcription / translation", "Komentarz": "Comment",
"Skany ksiąg metrykalnych, wycinki z gazet i inne dokumenty źródłowe, na których opiera się to drzewo. Kliknij skan, aby zobaczyć go w powiększeniu razem ze źródłem i transkrypcją.": "Scans of parish registers, newspaper clippings and other source documents on which this tree is based. Click a scan to view it enlarged together with its source and transcription.",
"Skany ksiąg metrykalnych (akty urodzenia, ślubu i zgonu), wycinki z gazet i inne dokumenty źródłowe. Wybierz osobę (lub wpisz ją w wyszukiwarce), aby zobaczyć jej folder: skany, źródło i transkrypcję. Wybrana osoba zostaje po przełączeniu na „Fotografie”.": "Scans of parish registers (birth, marriage and death records), newspaper clippings and other source documents. Choose a person (or type their name in the search box) to see their folder: scans, source and transcription. The selected person stays selected when you switch to “Photographs”.",
"Możesz zaznaczyć kilka rodzin naraz – pokażemy zdjęcia i źródła osób z którejkolwiek z nich. Wybrana osoba lub rodzina zostaje po przełączeniu między „Fotografie” a „Metryki / Źródła”.": "You can select several families at once – we will show photos and sources of people from any of them. The selected person or family stays selected when you switch between “Photographs” and “Records / Sources”.",
"Wszystkie źródła →": "All sources →",
"Metryki i źródła": "Records and sources",
"Zobacz skan": "View scan", "Zobacz grób": "View grave", "Zobacz grób →": "View grave →",
"Szukaj osoby lub dokumentu…": "Search for a person or document…", "Szukaj osoby lub dokumentu": "Search for a person or document",
"Nie dodano jeszcze żadnych metryk ani źródeł.": "No records or sources have been added yet.",
"Żadna osoba nie pasuje do wybranych filtrów.": "No person matches the selected filters.",
"Brak skanów pasujących do wybranych filtrów.": "No scans match the selected filters.",
"← Wszystkie osoby": "← All people", "Pokaż w drzewie": "Show in the tree",
"Wszystkie": "All", "Wyczyść filtry": "Clear filters",
"🔗 Udostępnij dokument": "🔗 Share document", "🔗 Udostępnij grób": "🔗 Share grave",
"Kliknij osobę, aby ją pokazać w drzewie.": "Click a person to show them in the tree.",
"Kliknij osobę, aby zobaczyć ją w drzewie.": "Click a person to see them in the tree.",
"Zdjęcie": "Photo", "Zdjęcie bez nazwy": "Untitled photo",
"Otwórz w Dysku Google ↗": "Open in Google Drive ↗", "Otwórz oryginał ↗": "Open original ↗",
"Pokaż osobę na zdjęciu": "Show the person in the photo",
"Powiększ (+) – albo przewiń kółkiem myszy / ściśnij palcami": "Zoom in (+) – or scroll the mouse wheel / pinch with your fingers",
"Dopasuj do okna (0)": "Fit to window (0)", "Dopasuj do okna": "Fit to window",
"Zaznaczanie osób na dużym zdjęciu": "Marking people on the large photo",
"Powiększenie": "Zoom", "Pomniejsz (−)": "Zoom out (−)",
"Zamknij pełny ekran": "Exit full screen",
"Osoba żyjąca – kliknij, aby odblokować dane rodziny": "Living person – click to unlock the family data",
"Pokaż schemat pokrewieństwa": "Show kinship diagram",
"← Wróć do profilu": "← Back to profile",
"Pokaż wszystkich w drzewie": "Show all in the tree",
"zmień": "change",
"wybrana osoba": "selected person",
"· brak potomków w drzewie": "· no descendants in the tree",
"Pokrewieństwo:": "Kinship:",
/* profil */
"Nazwisko panieńskie": "Maiden name", "Data urodzenia": "Date of birth", "Data ślubu": "Date of marriage",
"Data śmierci": "Date of death", "Przyczyna śmierci": "Cause of death",
"Małżonkowie": "Spouses",
"dziś": "today", "jutro": "tomorrow", "wczoraj": "yesterday",
/* groby */
"SEKTOR": "SECTOR", "RZĄD": "ROW", "NUMER": "NUMBER",
"Większa mapa (OpenStreetMap)": "Larger map (OpenStreetMap)",
"Brak grobów pasujących do wyszukiwania.": "No graves match the search.",
"Grób": "Grave",
"Nawiguj do grobu": "Navigate to the grave",
"Zobacz w Grobonet": "View in Grobonet",
"Zobacz w eCmentarze": "View in eCmentarze",
"Nowa osoba": "New person"
});
add({
"brak dat": "no dates",
"Dane rodziny odblokowane": "Family data unlocked",
"zablokuj": "lock",
"Dane rodziny odblokowane · zablokuj": "Family data unlocked · lock"
});
add({ "Foldery": "Folders", "← Wszystkie skany": "← All scans" });
add({ "wg rodzaju aktu": "by record type", "Sortowanie skanów": "Sorting of scans" });


    /* ====== REGUŁY: wzorce zakotwiczone (całe napisy złożone z części interfejsu i danych) ====== */
    var R = [];
    function rule(re, fn) { R.push([re, fn]); }
    var MON_GEN = { "stycznia": "January", "lutego": "February", "marca": "March", "kwietnia": "April", "maja": "May", "czerwca": "June", "lipca": "July", "sierpnia": "August", "września": "September", "października": "October", "listopada": "November", "grudnia": "December" };
    var MON_ABB = { "sty": "Jan", "lut": "Feb", "mar": "Mar", "kwi": "Apr", "maj": "May", "cze": "Jun", "lip": "Jul", "sie": "Aug", "wrz": "Sep", "paź": "Oct", "lis": "Nov", "gru": "Dec" };
    function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
    function n1(n, one, many) { return (+n === 1) ? one : many; }
    var UNIT = {
        "zdjęcie": ["photo", "photos"], "zdjęcia": ["photo", "photos"], "zdjęć": ["photo", "photos"],
        "skan": ["scan", "scans"], "skany": ["scan", "scans"], "skanów": ["scan", "scans"],
        "akt": ["record", "records"], "akty": ["record", "records"], "aktów": ["record", "records"],
        "osoba": ["person", "people"], "osoby": ["person", "people"], "osób": ["person", "people"],
        "grób": ["grave", "graves"], "groby": ["grave", "graves"], "grobów": ["grave", "graves"],
        "rok": ["year", "years"], "lata": ["years", "years"], "lat": ["years", "years"],
        "dzień": ["day", "days"], "dni": ["days", "days"],
        "biografia": ["biography", "biographies"], "biografie": ["biography", "biographies"], "biografii": ["biography", "biographies"],
        "dziecko": ["child", "children"], "dzieci": ["child", "children"],
        "pokolenie": ["generation", "generations"], "pokolenia": ["generations", "generations"], "pokoleń": ["generations", "generations"],
        "album": ["album", "albums"], "albumy": ["albums", "albums"], "albumów": ["albums", "albums"],
        "wynik": ["result", "results"], "wyniki": ["results", "results"], "wyników": ["results", "results"],
        "cmentarz": ["cemetery", "cemeteries"], "cmentarze": ["cemeteries", "cemeteries"], "cmentarzy": ["cemeteries", "cemeteries"]
    };
    var UW = "zdjęcie|zdjęcia|zdjęć|skan|skany|skanów|akt|akty|aktów|osoba|osoby|osób|grób|groby|grobów|rok|lata|lat|dzień|dni|biografia|biografie|biografii|dziecko|dzieci|pokolenie|pokolenia|pokoleń|album|albumy|albumów|wynik|wyniki|wyników|cmentarz|cmentarze|cmentarzy";
    function unit(n, w) { var u = UNIT[w]; return u ? n + " " + n1(n, u[0], u[1]) : n + " " + w; }
    var RX_UNIT = new RegExp("(\\d+) (" + UW + ")(?![A-Za-zĄ-ž])", "g");
    function units(s) { return s.replace(RX_UNIT, function (m, n, w) { return unit(n, w); }); }

    /* pokrewieństwo */
rule(/^((?:[Pp]ra)*)([Dd]ziadek|[Bb]abcia)(?: ze strony (ojca|matki))?$/, function (m) {
    var n = m[1].length / 3, s = (n ? new Array(n + 1).join("great-") : "") + (/^[Dd]/.test(m[2]) ? "grandfather" : "grandmother");
    if (m[3]) s = (m[3] === "ojca" ? "paternal " : "maternal ") + s;
    return cap(s);
});
rule(/^((?:[Pp]ra)+)(wnuk|wnuczka)$/, function (m) { return cap(new Array(m[1].length / 3 + 1).join("great-") + (m[2] === "wnuk" ? "grandson" : "granddaughter")); });
rule(/^(Syn|Córka|Mąż|Żona): ([^·]+)$/, function (m) { return { "Syn": "Son", "Córka": "Daughter", "Mąż": "Husband", "Żona": "Wife" }[m[1]] + ": " + m[2]; });
rule(/^(Kuzyn|Kuzynka) (\d+) st\.$/, function (m) { return "Cousin (degree " + m[2] + ")"; });
rule(/^(Kuzyn|Kuzynka) (taty|mamy|rodzica)$/, function (m) { return "Cousin of " + { "taty": "dad", "mamy": "mum", "rodzica": "a parent" }[m[2]]; });
rule(/^(Brat|Siostra) (dziadka|babci|dziadka lub babci)$/, function (m) { return (m[1] === "Brat" ? "Brother" : "Sister") + " of " + { "dziadka": "grandfather", "babci": "grandmother", "dziadka lub babci": "a grandparent" }[m[2]]; });
rule(/^(ja|tata|mama)$/, function (m) { return { "ja": "me", "tata": "dad", "mama": "mum" }[m[1]]; });

/* daty */
rule(/^(\d{1,2}) (stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|września|października|listopada|grudnia)$/, function (m) { return MON_GEN[m[2]] + " " + m[1]; });
rule(/^(sty|lut|mar|kwi|maj|cze|lip|sie|wrz|paź|lis|gru) (\d{4})$/, function (m) { return MON_ABB[m[1]] + " " + m[2]; });
rule(/^ur\. ([^·]+)$/, function (m) { return "b. " + m[1]; });
rule(/^zmarł\(a\), data nieznana$/, function () { return "died, date unknown"; });
rule(/^zmarł(a?) \(brak dat\)$/, function () { return "died (no dates)"; });
rule(/^(kończy|skończył|skończyła) (\d+) (?:lat|lata|rok)$/, function (m) { return (m[1] === "kończy" ? "turns " : "turned ") + m[2]; });
rule(/^(\d+) (dzień|dni) temu$/, function (m) { return unit(m[1], m[2]) + " ago"; });
rule(/^za (\d+) (dzień|dni)$/, function (m) { return "in " + unit(m[1], m[2]); });
rule(/^(.+) \(szacowane lata\)$/, function (m) { return m[1] + " (estimated years)"; });
rule(/^(.+) \(z d\. (.+)\)$/, function (m) { return m[1] + " (née " + m[2] + ")"; });
rule(/^z: (.+)$/, function (m) { return "with: " + m[1]; });

/* małżeństwa */
rule(/^Małżeństwo: (.+) i (.+?)( \(.+\))?$/, function (m) { return "Marriage: " + m[1] + " and " + m[2] + (m[3] || ""); });

/* liczniki */
rule(/^Pozostałe dzieci tej pary: (\d+) – kliknij, aby zobaczyć gałąź$/, function (m) { return "Other children of this couple: " + m[1] + " – click to see the branch"; });
rule(/^Osób żyjących z pełną datą urodzenia: (\d+)$/, function (m) { return "Living people with a full date of birth: " + m[1]; });
rule(/^Znaleziono: (\d+) (\S+)$/, function (m) { return "Found: " + unit(m[1], m[2]); });
rule(/^w widoku: (\d+)$/, function (m) { return "in view: " + m[1]; });
rule(/^zaznaczone w drzewie$/, function () { return "highlighted in the tree"; });
rule(/^Pokazano: (\d+) z (\d+)(.*)$/, function (m) { return "Showing: " + m[1] + " of " + m[2] + units(m[3] ? m[3].replace(/^ /, " ").replace(/^\s+/, " ").replace(/^ (\S+)/, function (x, w) { return " " + w; }) : ""); });
rule(/^(wszystkie|Wszystkie) \((\d+)\)$/, function (m) { return (m[1] === "wszystkie" ? "all" : "All") + " (" + m[2] + ")"; });
rule(/^Pokaż rodzinę osoby: (.+)$/, function (m) { return "Show the family of: " + m[1]; });
rule(/^Brak osób pasujących do „(.*)”.?$/, function (m) { return "No people match “" + m[1] + "”."; });
rule(/^Szukaj osoby w drzewie$/, function () { return "Search for a person in the tree"; });

/* dodatkowe */
rule(/^Pokrewieństwo: (.+)$/, function (m) { return "Kinship: " + m[1]; });
rule(/^(.+) – względem: (.+)$/, function (m) { return trCore(m[1]) + " – relative to: " + m[2]; });
rule(/^(.+) – wspólny przodek: (.+) \(względem: (.+)\)$/, function (m) { return trCore(m[1]) + " – common ancestor: " + m[2] + " (relative to: " + m[3] + ")"; });
rule(/^Linia: (.+)$/, function (m) { return "Line: " + trCore(m[1]); });
rule(/^Gałąź: (.+)$/, function (m) { return "Branch: " + m[1].replace(/ i /g, " and "); });
rule(/^· potomków: (\d+)$/, function (m) { return "· descendants: " + m[1]; });
rule(/^Dzieci: (\d+) – kliknij, aby zobaczyć gałąź$/, function (m) { return "Children: " + m[1] + " – click to see the branch"; });
rule(/^Pokaż rodzinę: (.+)$/, function (m) { return "Show family: " + m[1]; });
rule(/^Pokaż rodzinę osoby: (.+?) \(rodzice, rodzeństwo i wszyscy potomkowie\)$/, function (m) { return "Show the family of: " + m[1] + " (parents, siblings and all descendants)"; });
rule(/^👤 Punkt wyjścia: ([^·]+)$/, function (m) { return "👤 Starting point: " + m[1]; });
rule(/^Dostępne: (\d+) (\S+)$/, function (m) { return "Available: " + unit(m[1], m[2]); });
rule(/^Pokazano: (\d+) z (\d+)(?: (\S+))?$/, function (m) { var u = m[3] && UNIT[m[3]]; return "Showing: " + m[1] + " of " + m[2] + (m[3] ? " " + (u ? u[1] : m[3]) : ""); });
rule(/^Wyświetlono: (\d+) z (\d+)$/, function (m) { return "Showing: " + m[1] + " of " + m[2]; });
rule(/^kończy dziś (\d+) .+$/, function (m) { return "turns " + m[1] + " today"; });
rule(/^Grób: (.+)$/, function (m) { return "Grave: " + m[1]; });
rule(/^sektor (.+?)(?:, rząd (.+?))?(?:, nr (.+))?$/, function (m) { return "sector " + m[1] + (m[2] ? ", row " + m[2] : "") + (m[3] ? ", no. " + m[3] : ""); });
rule(/^rząd (.+?)(?:, nr (.+))?$/, function (m) { return "row " + m[1] + (m[2] ? ", no. " + m[2] : ""); });
rule(/^nr (.+)$/, function (m) { return "no. " + m[1]; });
rule(/^Skany z udziałem: (.+)$/, function (m) { return "Scans involving: " + m[1]; });
rule(/^Usuń filtr: (.+)$/, function (m) { return "Remove filter: " + m[1]; });
rule(/^Zobacz w: (.+) ↗$/, function (m) { return "View in: " + (m[1] === "serwisie źródłowym" ? "the source site" : m[1]) + " ↗"; });
rule(/^Źródło: (.+)$/, function (m) { return "Source: " + m[1]; });
rule(/^Akt ślubu – ([^·]+?) i ([^·]+)$/, function (m) { return "Marriage record – " + m[1] + " and " + m[2]; });
rule(/^(\d+) (zdjęcie|zdjęcia|zdjęć|skan|skany|skanów|akt|akty|aktów|osoba|osoby|osób|grób|groby|grobów)$/, function (m) { return unit(m[1], m[2]); });
rule(/^Brak osób ze zdjęć i źródeł pasujących do „(.*)”\. Wpisany tekst nadal filtruje tytuły i opisy\.$/, function (m) { return "No people from photos and sources match “" + m[1] + "”. The text you typed still filters titles and descriptions."; });
rule(/^Brak pochowanych osób pasujących do „(.*)”\.$/, function (m) { return "No buried people match “" + m[1] + "”."; });
rule(/^Znaleziono: (\d+) (\S+) \(pokazano (\d+)\)$/, function (m) { return "Found: " + unit(m[1], m[2]) + " (showing " + m[3] + ")"; });
rule(/^Widok gałęzi: wybrana osoba po (prawej|lewej), jej dzieci i kolejne pokolenia po (prawej|lewej)\. Kliknij inną osobę, aby zobaczyć jej profil\.$/, function (m) { return "Branch view: the selected person on the " + (m[1] === "prawej" ? "right" : "left") + ", their children and later generations on the " + (m[2] === "prawej" ? "right" : "left") + ". Click another person to see their profile."; });
rule(/^Igor stoi po (prawej|lewej) stronie, jego przodkowie – coraz starsi – po (prawej|lewej)\. (Kółko myszy .+)$/, function (m) { return "Igor stands on the " + (m[1] === "prawej" ? "right" : "left") + ", his ancestors – ever older – on the " + (m[2] === "prawej" ? "right" : "left") + ". " + trCore(m[3]); });
rule(/^Kółko myszy przybliża i oddala widok w miejscu kursora \(na stronie głównej najpierw kliknij w drzewo\), a przeciągnięcie przesuwa drzewo\.$/, function () { return "The mouse wheel zooms in and out at the cursor (on the home page, click the tree first), and dragging moves the tree."; });
rule(/^Widok gałęzi: wybrana osoba na górze, jej dzieci, wnuki i kolejne pokolenia niżej\. Kliknij inną osobę, aby zobaczyć jej profil\.$/, function () { return "Branch view: the selected person at the top, their children, grandchildren and later generations below. Click another person to see their profile."; });
rule(/^Najkrótsza ścieżka rodzinna łącząca wybraną osobę z tobą\. Kliknij osobę, aby zobaczyć jej profil\.$/, function () { return "The shortest family path connecting the selected person with you. Click a person to see their profile."; });
rule(/^← Rodzice$/, function () { return "← Parents"; });
rule(/^(.+) ›$/, function (m) { var t = trCore(m[1]); return t !== m[1] ? t + " ›" : null; });
rule(/^(.+) \((\d+)\)$/, function (m) { var t = trCore(m[1]); return t !== m[1] ? t + " (" + m[2] + ")" : null; });
rule(/^(\p{Extended_Pictographic}️?) (.+)$/u, function (m) { var t = trCore(m[2]); return t !== m[2] ? m[1] + " " + t : null; });
rule(/^(\d+) (osoba|osoby|osób) z folderem źródeł$/, function (m) { return unit(m[1], m[2]) + " with a source folder"; });
rule(/^(\d+) (skan|skany|skanów) \(z (\d+)\)$/, function (m) { return unit(m[1], m[2]) + " (of " + m[3] + ")"; });


    function trCore(c) {
        if (D.hasOwnProperty(c)) return D[c];
        var i, m;
        for (i = 0; i < R.length; i++) {
            m = R[i][0].exec(c);
            if (m) { var r = R[i][1](m, c); if (r != null) return r; }
        }
        // części oddzielone „ · ” lub „ – ” (np. „ur. 1943 · Babcia ze strony matki”)
        var seps = [" · ", " – "];
        for (i = 0; i < seps.length; i++) {
            if (c.indexOf(seps[i]) > 0) {
                var parts = c.split(seps[i]), ch = false;
                for (var j = 0; j < parts.length; j++) { var t = trCore(parts[j]); if (t !== parts[j]) { parts[j] = t; ch = true; } }
                if (ch) return parts.join(seps[i]);
            }
        }
        if (c.indexOf(", ") > 0) {          // „Jan Tuteja, ur. 01.02.2005”
            var q = c.split(", "), ch2 = false;
            for (var k = 1; k < q.length; k++) { var t2 = trCore(q[k]); if (t2 !== q[k]) { q[k] = t2; ch2 = true; } }
            if (ch2) return q.join(", ");
        }
        return c;
    }
    function tr(s) {
        if (!s) return s;
        var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s);
        if (!m[2]) return s;
        var core = m[2].replace(/\s+/g, " ");
        var t = trCore(core);
        return t === core ? s : m[1] + t + m[3];
    }
    window.TutejaLang = { tr: tr, lang: function () { return lang; }, set: setLang, dict: D };

    /* ====== PRZECHODZENIE PO DOM ====== */
    var SKIP = "#adminModal,#cropModal,#adminBar,.admin-only,#peBig,script,style,textarea,noscript,[data-nolang],.lang-sw,svg text.keep";
    var origT = new WeakMap(), lastT = new WeakMap();
    var origA = new WeakMap();
    var ATTRS = ["title", "aria-label", "placeholder", "alt"];
    var ATTR_SEL = "[title],[aria-label],[placeholder],[alt]";
    var obs = null, busy = false;

    function skipped(el) { return !!(el && el.closest && el.closest(SKIP)); }

    function doText(node) {
        var cur = node.nodeValue;
        var o = origT.get(node);
        if (o !== undefined && cur === lastT.get(node)) {            // nasz własny zapis
            if (lang === "pl") { node.nodeValue = o; origT.delete(node); lastT.delete(node); }
            return;
        }
        if (lang !== "en") { origT.delete(node); lastT.delete(node); return; }
        if (skipped(node.parentNode)) return;
        var t = tr(cur);
        if (t !== cur) { origT.set(node, cur); lastT.set(node, t); node.nodeValue = t; }
        else { origT.delete(node); lastT.delete(node); }
    }
    function doAttrs(el) {
        if (!el.getAttribute) return;
        var st = origA.get(el);
        for (var i = 0; i < ATTRS.length; i++) {
            var a = ATTRS[i];
            if (!el.hasAttribute(a)) { if (st) delete st[a]; continue; }
            var cur = el.getAttribute(a), rec = st && st[a];
            if (rec && cur === rec[1]) {
                if (lang === "pl") { el.setAttribute(a, rec[0]); delete st[a]; }
                continue;
            }
            if (rec) delete st[a];
            if (lang !== "en" || skipped(el)) continue;
            var t = tr(cur);
            if (t !== cur) {
                if (!st) { st = {}; origA.set(el, st); }
                st[a] = [cur, t];
                el.setAttribute(a, t);
            }
        }
    }
    function walk(root) {
        if (!root) return;
        if (root.nodeType === 3) { doText(root); return; }
        if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
        if (root.nodeType === 1) { if (/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(root.tagName)) return; doAttrs(root); }
        var tw = document.createTreeWalker(root, 5, null, false), n;      // 1 = element, 4 = text → 5
        while ((n = tw.nextNode())) {
            if (n.nodeType === 3) doText(n);
            else if (!/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(n.tagName)) doAttrs(n);
        }
    }
    var metaOrig = {};
    function doHead() {
        var t = document.querySelector("title");
        if (t) {
            if (!("title" in metaOrig)) metaOrig.title = t.textContent;
            var base = metaOrig.title;
            if (document.title !== base && document.title !== metaOrig.titleEn) metaOrig.title = base = document.title;
            var e = lang === "en" ? tr(base) : base;
            if (document.title !== e) document.title = e;
            metaOrig.titleEn = e;
        }
        var ms = document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[property="og:title"]');
        for (var i = 0; i < ms.length; i++) {
            var k = "m" + i, c = ms[i].getAttribute("content") || "";
            if (!(k in metaOrig)) metaOrig[k] = c;
            var v = lang === "en" ? tr(metaOrig[k]) : metaOrig[k];
            if (c !== v) ms[i].setAttribute("content", v);
        }
        document.documentElement.setAttribute("lang", lang);
    }
    function run(nodes) {
        busy = true;
        try { if (nodes) nodes.forEach(walk); else { walk(document.body); } doHead(); }
        finally { if (obs) obs.takeRecords(); busy = false; }
    }

    var pending = null, timer = 0;
    function queue(n) {
        if (!pending) pending = [];
        pending.push(n);
        if (timer) return;
        timer = setTimeout(function () {
            timer = 0;
            var p = pending; pending = null;
            if (lang === "pl" && !hasEn) return;
            run(p);
        }, 0);
    }
    var hasEn = false;          // czy coś kiedykolwiek przetłumaczono (żeby w trybie PL nie robić nic zbędnego)

    function startObserver() {
        if (obs || !window.MutationObserver) return;
        obs = new MutationObserver(function (recs) {
            if (busy) return;
            for (var i = 0; i < recs.length; i++) {
                var r = recs[i];
                if (r.type === "childList") { for (var j = 0; j < r.addedNodes.length; j++) queue(r.addedNodes[j]); }
                else if (r.type === "characterData") queue(r.target);
                else if (r.type === "attributes") queue(r.target);
            }
        });
        obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    }

    /* ====== FLAGI ====== */
    var FLAG_PL = '<svg viewBox="0 0 28 20" width="28" height="20" aria-hidden="true"><rect width="28" height="10" fill="#fff"/><rect y="10" width="28" height="10" fill="#dc143c"/></svg>';
    var FLAG_EN = '<svg viewBox="0 0 60 40" width="28" height="19" aria-hidden="true"><clipPath id="lgS"><path d="M0 0v40h60V0z"/></clipPath><clipPath id="lgT"><path d="M30 20h30v20zv20H0zH0V0zV0h30z"/></clipPath><g clip-path="url(#lgS)"><path d="M0 0v40h60V0z" fill="#012169"/><path d="M0 0l60 40m0-40L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0l60 40m0-40L0 40" clip-path="url(#lgT)" stroke="#C8102E" stroke-width="5"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="13"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="8"/></g></svg>';
    var swEl = null;
    function buildSwitch() {
        var hdr = document.querySelector("header");
        if (!hdr || swEl) return;
        var css = document.createElement("style");
        css.textContent = ".lang-sw{position:absolute;top:.9rem;left:1rem;z-index:3;display:flex;gap:.45rem}" +
            ".lang-sw button{padding:0;border:2px solid transparent;border-radius:4px;background:none;cursor:pointer;line-height:0;opacity:.72;transition:opacity .15s,border-color .15s,transform .15s}" +
            ".lang-sw button svg{display:block;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,.25)}" +
            ".lang-sw button:hover{opacity:.9;transform:translateY(-1px)}" +
            ".lang-sw button[aria-pressed=true]{opacity:1;border-color:rgba(255,255,255,.9)}" +
            ".lang-sw button:focus-visible{outline:2px solid #fff;outline-offset:2px}" +
            "@media (max-width:560px){.lang-sw{top:.6rem;left:.6rem}}";
        document.head.appendChild(css);
        swEl = document.createElement("div");
        swEl.className = "lang-sw"; swEl.setAttribute("role", "group"); swEl.setAttribute("aria-label", "Language / Język");
        swEl.innerHTML = '<button type="button" data-l="pl" title="Polski" aria-label="Polski">' + FLAG_PL + '</button>' +
                         '<button type="button" data-l="en" title="English" aria-label="English">' + FLAG_EN + '</button>';
        swEl.addEventListener("click", function (ev) {
            var b = ev.target.closest && ev.target.closest("button[data-l]");
            if (b) setLang(b.getAttribute("data-l"));
        });
        hdr.appendChild(swEl);
        syncSwitch();
    }
    function syncSwitch() {
        if (!swEl) return;
        var bs = swEl.querySelectorAll("button");
        for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", bs[i].getAttribute("data-l") === lang ? "true" : "false");
    }
    function setLang(l) {
        l = l === "en" ? "en" : "pl";
        if (l === lang) return;
        lang = l;
        try { localStorage.setItem(KEY, l); } catch (e) {}
        if (l === "en") hasEn = true;
        syncSwitch();
        run();
        try { window.dispatchEvent(new CustomEvent("tuteja-lang", { detail: l })); } catch (e) {}
    }
    window.addEventListener("storage", function (e) { if (e.key === KEY) { var l = e.newValue === "en" ? "en" : "pl"; if (l !== lang) setLang(l); } });

    function init() {
        buildSwitch();
        if (lang === "en") hasEn = true;
        startObserver();
        run();
        if (lang === "en") { window.addEventListener("load", function () { run(); }); }
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
