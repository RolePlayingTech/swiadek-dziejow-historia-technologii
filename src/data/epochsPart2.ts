import type { EpochData } from "./types";

export const EPOCHS_PART_2: EpochData[] = [
  {
    id: "atomic",
    slug: "era-atomowa-i-kosmiczna",
    index: 6,
    numLabel: "06",
    title: "Era Atomowa i Kosmiczna",
    shortTitle: "Atom i Kosmos",
    yearRange: "1916 – 1970",
    subtitle: "Od monokryształów Czochralskiego i złamania Enigmy po rozszczepienie jądra, tranzystor i Księżyc",
    seoTitle: "Era Atomowa i Kosmiczna (1916–1970) — Enigma Rejewskiego, Czochralski, tranzystor i Apollo 11 | Świadek Dziejów",
    seoDescription:
      "Metoda Czochralskiego (1916), penicylina, złamanie Enigmy przez Rejewskiego, Różyckiego i Zygalskiego (1932–1939), Projekt Manhattan, tranzystor, DNA, Sputnik i Apollo 11.",
    ambientEffect: "electric",
    imageWebp: "/historia-technologii/images/epochs/atomic.webp",
    imageAlt: "Laboratorium i instalacja badawcza epoki atomowej oraz wyścigu kosmicznego połowy XX wieku",
    ogImage: "/historia-technologii/images/og/era-atomowa-i-kosmiczna.jpg",
    description:
      "XX wiek nadał technice wymiar planetarny i egzystencjalny: ci sami fizycy, matematycy i chemicy dali ludzkości antybiotyki, podstawy kryptologii komputerowej, kryształy półprzewodnikowe i lot na Księżyc — ale też głowice termojądrowe zdolne unicestwić cywilizację w pół godziny.",
    pullQuote: {
      text: "Zanim w Bletchley Park ruszyły brytyjskie bomby elektromechaniczne, w grudniu 1932 roku w Warszawie Marian Rejewski przekształcił kryptoanalizę z rzemiosła lingwistów w czystą algebrę permutacji.",
      attribution: "Przełom kryptologiczny XX wieku",
    },
    content: [
      "U samego progu tej epoki, w sierpniu 1916 roku w laboratorium koncernu AEG w Berlinie, polski chemik i metalurg Jan Czochralski odkrył metodę wyciągania pojedynczych monokryształów z roztopionego tygla. Dekady później, gdy fizycy ciała stałego poszukiwali idealnie czystego krzemu dla elektroniki półprzewodnikowej, właśnie metoda Czochralskiego stała się przemysłowym fundamentem każdego tranzystora planarnego i mikroprocesora na Ziemi.",
      "Drugi, długo przemilczany w zachodniej literaturze przełom dokonał się w polskim Biurze Szyfrów Sztabu Głównego WP. W grudniu 1932 roku poznańscy matematycy Marian Rejewski, Jerzy Różycki i Henryk Zygalski — stosując teorię grup permutacji zamiast tradycyjnych metod językowych — złamali uznawany za nieczytelny szyfr niemieckiej maszyny wirnikowej Enigma. Skonstruowali polskie repliki Enigmy, cyklometr, płachty Zygalskiego oraz zmechanizowaną „bombę kryptologiczną” (1938), a 25–26 lipca 1939 roku w ośrodku w Pyrach pod Warszawą przekazali swoją dokumentację i repliki sojusznikom brytyjskim i francuskim. Na tym fundamencie Alan Turing i Gordon Welchman rozwinęli w Bletchley Park brytyjską Bombe, podczas gdy sam Turing (autor koncepcji uniwersalnej maszyny obliczeniowej z 1936 r. i testu inteligencji maszyn z 1950 r.) po wojnie padł ofiarą okrutnego prześladowania prawnego za orientację homoseksualną.",
      "II wojna światowa sprzęgła badania podstawowe z machiną militarną na niespotykaną dotąd skalę. Amerykański Projekt Manhattan (1942–1945), zatrudniający ponad 125 000 ludzi pod kierunkiem naukowym J. Roberta Oppenheimera (z kluczowym wkładem polskiego matematyka Stanisława Ulama w późniejszy projekt broni termojądrowej Teller–Ulam oraz metody Monte Carlo), doprowadził do próbnej eksplozji Trinity (16 VII 1945) oraz zrzucenia bomb atomowych na Hiroszimę i Nagasaki. Następstwem zimnowojennych prób jądrowych — jak skażenie Atolu Bikini podczas operacji Crossroads i Castle Bravo — stała się doktryna wzajemnego gwarantowanego zniszczenia (MAD), choć kontrolowana reakcja łańcuchowa dała też energetykę jądrową.",
      "Medycyna tej samej epoki ocaliła setki milionów istnień: po odkryciu penicyliny przez Alexandra Fleminga w 1928 r. zespół Howarda Floreya i Ernsta Chaina uruchomił w latach 1941–1944 jej przemysłową fermentację głębinową (w Polsce technologię tę wdrażał po wojnie m.in. współtwórca Tarchomińskich Zakładów Farmaceutycznych). Z kolei w 1953 r. w Cambridge Francis Crick i James Watson — opierając się w decydującym stopniu na dyfrakcyjnej fotografii rentgenowskiej „Photo 51” wykonanej przez Rosalind Franklin i Raymonda Goslinga — opisali strukturę podwójnej helisy DNA.",
      "Najcichsza, a zarazem najtrwalsza rewolucja zaszła w grudniu 1947 roku w laboratoriach Bell Labs, gdzie John Bardeen, Walter Brattain i William Shockley zaprezentowali pierwszy tranzystor ostrzowy z germanu. Zastępując żarzące się, kruche lampy próżniowe miniaturowym przełącznikiem półprzewodnikowym (i układem scalonym Jacka Kilby’ego oraz Roberta Noyce’a z lat 1958–1959), otworzyli drogę do miniaturyzacji komputerów.",
      "Zimnowojenna rywalizacja mocarstw przeniosła ten potencjał poza atmosferę ziemską: od radzieckiego Sputnika 1 (4 X 1957) i orbitalnego lotu Jurija Gagarina (12 IV 1961) aż po 20 lipca 1969 roku, gdy komputer pokładowy AGC o pamięci 72 kilobajtów bezpiecznie posadził lądownik misji Apollo 11 z Neilem Armstrongiem i Buzzem Aldrinem na Morzu Spokoju.",
    ],
    events: [
      {
        year: "1916",
        sortYear: 1916,
        title: "Jan Czochralski odkrywa metodę wyciągania monokryształów",
        description:
          "Polski chemik opracowuje proces kontrolowanej krystalizacji z roztopu — dziś podstawową metodę wytwarzania wafli krzemowych dla światowego przemysłu półprzewodników.",
        type: "success",
        polishTrace: true,
      },
      {
        year: "1928 / 1942",
        sortYear: 1928,
        title: "Odkrycie i oczyszczenie penicyliny",
        description:
          "Alexander Fleming obserwuje bakteriobójcze działanie pleśni Penicillium notatum (1928), a Florey i Chain przekształcają je w pierwszy masowy antybiotyk.",
        type: "success",
      },
      {
        year: "1932–1939",
        sortYear: 1932,
        title: "Rejewski, Różycki i Zygalski łamią szyfr Enigmy",
        description:
          "Polscy matematycy z Biura Szyfrów rekonstruują okablowanie wojskowej Enigmy, budują bomby kryptologiczne i w lipcu 1939 r. w Pyrach przekazują wyniki aliantom.",
        type: "success",
        polishTrace: true,
        relatedHref:
          "/artykuly-historyczne/zapomniani-pogromcy-enigmy-jak-trzej-polacy-zamali-szyfr-ktory-mia-byc-nie-do-zamania",
        relatedLabel: "Przeczytaj pełną historię złamania Enigmy",
      },
      {
        year: "1945",
        sortYear: 1945,
        title: "Projekt Manhattan, Hiroszima i początek ery jądrowej",
        description:
          "Pierwsza detonacja jądrowa Trinity w Nowym Meksyku (16 VII) oraz zrzucenie bomb na Hiroszimę i Nagasaki (6 i 9 VIII 1945) ujawniają niszczycielską potęgę rozszczepienia atomu.",
        type: "failure",
        relatedHref: "/artykuly-historyczne/5-najbardziej-pechowych-miejsc-na-swiecie",
        relatedLabel: "Zobacz skutki prób jądrowych na Atolu Bikini",
      },
      {
        year: "1947",
        sortYear: 1947,
        title: "Wynalezienie tranzystora w Bell Labs",
        description:
          "Bardeen, Brattain i Shockley budują półprzewodnikowy wzmacniacz i przełącznik sygnału, który zastąpi lampy elektronowe we wszystkich komputerach.",
        type: "success",
      },
      {
        year: "1953",
        sortYear: 1953,
        title: "Rozszyfrowanie struktury podwójnej helisy DNA",
        description:
          "Rentgenogramy Rosalind Franklin oraz model Watsona i Cricka wyjaśniają chemiczny mechanizm zapisu i kopiowania informacji dziedzicznej.",
        type: "success",
      },
      {
        year: "1957 / 1961",
        sortYear: 1957,
        title: "Sputnik 1 i lot orbitalny Jurija Gagarina",
        description:
          "ZSRR umieszcza na orbicie pierwszego sztucznego satelitę Ziemi (4 X 1957), a następnie pierwszego człowieka w przestrzeni kosmicznej (12 IV 1961).",
        type: "success",
      },
      {
        year: "1969",
        sortYear: 1969,
        title: "Lądowanie misji Apollo 11 na Księżycu",
        description:
          "Rakieta Saturn V wynosi załogę NASA ku Srebrnemu Globowi; 20 lipca 1969 r. ludzie po raz pierwszy stawiają stopę na innym ciele niebieskim.",
        type: "success",
      },
    ],
    stats: [
      { number: "XII 1932", label: "pierwsze odczytanie depesz Enigmy w Warszawie" },
      { number: "1947", label: "narodziny tranzystora półprzewodnikowego" },
      { number: "384 400", label: "km dzielące Ziemię od lądowiska Apollo 11" },
      { number: "~2000+", label: "próbnych eksplozji jądrowych w latach 1945–1996" },
    ],
    inventions: [
      {
        id: "metoda-czochralskiego",
        name: "Metoda wzrostu monokryształów (Jan Czochralski)",
        date: "1916 (publikacja 1918)",
        desc: "Zanurzenie zarodka krystalicznego w roztopionym metalu lub półprzewodniku i powolne wyciąganie go ku górze z jednoczesnym obrotem, dające jednorodny walec monokrystaliczny o średnicy dziś sięgającej 300 mm.",
        impact:
          "Najczęściej cytowane w literaturze światowej osiągnięcie polskiego uczonego: ponad 95% krzemu stosowanego w procesorach komputerów, smartfonów i serwerów AI powstaje w procesie Czochralskiego (CZ).",
        polishTrace: true,
      },
      {
        id: "bomba-rewjewskiego-i-kryptologia",
        name: "Bomba kryptologiczna i płachty Zygalskiego",
        date: "1932–1938",
        desc: "Po matematycznym odtworzeniu połączeń wirników Enigmy zespół Mariana Rejewskiego, Jerzego Różyckiego i Henryka Zygalskiego skonstruował jesienią 1938 r. sześć sprzężonych elektrycznie agregatów („bomb kryptologicznych”) automatycznie przeszukujących kombinacje ustawień wirników w ciągu niespełna dwóch godzin oraz perforowane płachty eliminujące fałszywe układy.",
        impact:
          "Zapoczątkowało zmechanizowaną kryptoanalizę algebraiczną i umożliwiło brytyjskiemu ośrodkowi w Bletchley Park (Turing, Welchman; później lampowy komputer Colossus Tommy’ego Flowersa) odczytywanie depesz Osi przez całą wojnę.",
        polishTrace: true,
      },
      {
        id: "energetyka-i-bron-jadrowa",
        name: "Reaktor rozszczepieniowy i broń jądrowa",
        date: "1942–1954",
        desc: "Od pierwszego samopodtrzymującego się stosu atomowego Chicago Pile-1 Enrica Fermiego (2 XII 1942) i Projektu Manhattan, po podłączenie pierwszych elektrowni jądrowych do sieci energetycznej w latach 50. XX wieku.",
        impact:
          "Stworzyło niskoemisyjne źródło energii podstawowej pokrywające ok. 9–10% światowego zapotrzebowania na prąd, pozostając jednocześnie najgroźniejszym arsenałem militarnym w dziejach.",
      },
      {
        id: "tranzystor",
        name: "Tranzystor i układ scalony",
        date: "1947 / 1958–1959",
        desc: "Przejście od germanowego tranzystora ostrzowego (Bell Labs, 1947), przez tranzystor bipolarny i polowy MOSFET (Kahng i Atalla, 1959), aż po monolityczny krzemowy układ scalony (Robert Noyce w Fairchild Semiconductor i Jack Kilby w Texas Instruments).",
        impact:
          "Najliczniej wytwarzany przedmiot w historii ludzkości (tryliony sztuk): umożliwił miniaturyzację elektroniki od aparatów słuchowych po superkomputery.",
      },
      {
        id: "podwojna-helisa-dna",
        name: "Struktura DNA i biologia molekularna",
        date: "1953",
        desc: "Ustalenie komplementarnego parowania zasad azotowych (A–T, C–G) w podwójnej helisie kwasu deoksyrybonukleinowego dzięki krystalografii rentgenowskiej Rosalind Franklin i modelowaniu stereochemicznemu Cricka oraz Watsona.",
        impact:
          "Przekształciło biologię w naukę informacyjną, otwierając drogę do sekwencjonowania genomu, biotechnologii insuliny rekombinowanej, kryminalistyki genetycznej i terapii celowanych.",
      },
      {
        id: "rakiety-i-satelity",
        name: "Rakiety nośne i satelity okołoziemskie",
        date: "1957–1969",
        desc: "Od teoretycznych równań Konstantina Ciołkowskiego (syna polskiego zesłańca Edwarda Ciołkowskiego) i Kazimierza Siemienowicza (wielostopniowe rakiety w Artis Magnae Artilleriae z 1650 r.), przez mroczną genezę pocisków V-2 budowanych pracą więźniów obozu Mittelbau-Dora, aż po radziecką rakietę R-7 Siergieja Korolowa i amerykańskiego Saturna V (w programie Apollo pracowali m.in. polscy inżynierowie Mieczysław Bekker — twórca kół i napędu pojazdu księżycowego LRV — oraz Werner R. Brzezinski i Stanley Staniewski).",
        impact:
          "Dało współczesnemu światu nawigację satelitarną (GPS/Galileo), globalną meteorologię, obserwację klimatu i łączność satelitarną.",
        polishTrace: true,
      },
      {
        id: "laser",
        name: "Laser rubinowy i optoelektronika",
        date: "1960",
        desc: "16 maja 1960 roku Theodore Maiman uruchomił w Malibu pierwszy działający laser optyczny oparty na zjawisku emisji wymuszonej przewidzianym przez Alberta Einsteina (1917) i rozwiniętym w maserach przez Charlesa Townesa, Nikołaja Basowa i Aleksandra Prochorowa.",
        impact:
          "Początkowo żartobliwie nazywany „rozwiązaniem szukającym problemu”, dziś stanowi serce telekomunikacji światłowodowej, mikrochirurgii oka, obróbki przemysłowej i litografii półprzewodnikowej.",
      },
    ],
    editorialNotes: [
      {
        id: "enigma-historiography",
        badge: "Przypis redakcji Świadka Dziejów · Prawdziwa chronologia złamania Enigmy",
        body: "W anglosaskiej kulturze popularnej złamanie Enigmy bywa niesłusznie przypisywane wyłącznie zespołowi Alana Turinga z lat 1940–1942. W rzeczywistości brytyjscy i francuscy kryptolodzy bezskutecznie zmagali się z wojskową Enigmą aż do konferencji w Pyrach pod Warszawą (25–26 VII 1939), gdzie Marian Rejewski, Jerzy Różycki i Henryk Zygalski pod kierunkiem płk. Gwido Langera i mjr. Maksymiliana Ciężkiego przekazali sojusznikom gotowe polskie repliki maszyny oraz dokumentację metod matematycznych wypracowanych od grudnia 1932 r. Jak przyznał szef matematyków z Bletchley Park Gordon Welchman, bez polskiego daru z Pyr brytyjskie prace utknęłyby na wiele krytycznych miesięcy wojny.",
        sources: "M. Rejewski, Wspomnienia z mej pracy w Biurze Szyfrów Oddziału II Sztabu Głównego w latach 1930–1945 (2011); W. Kozaczuk, W kręgu Enigmy (1979); D. Kahn, Seizing the Enigma (1991).",
      },
    ],
    bibliography: [
      {
        citation: "Rejewski, M. (1981). How Polish Mathematicians Deciphered the Enigma. Annals of the History of Computing, 3(3), 213–234.",
      },
      {
        citation: "Tomaszewski, P. E. (2012). Powrót. Rzecz o Janie Czochralskim. Oficyna Wydawnicza Atut, Wrocław.",
      },
      {
        citation: "Rhodes, R. (1986). The Making of the Atomic Bomb. Simon & Schuster.",
      },
      {
        citation: "Riordan, M., Hoddeson, L. (1997). Crystal Fire: The Birth of the Information Age (historia tranzystora). W. W. Norton.",
      },
    ],
    videos: [
      {
        youtubeId: "DEkShMN4F-A",
        title: "Historia o złamaniu Enigmy — genialni polscy matematycy! | Świadek Dziejów",
        caption: "Film dokumentalny Świadka Dziejów: jak Marian Rejewski, Jerzy Różycki i Henryk Zygalski złamali niemiecki szyfr przed wybuchem wojny.",
      },
      {
        youtubeId: "YEE7k9hQVOI",
        title: "5 NAJBARDZIEJ PECHOWYCH miejsc na świecie (Atol Bikini, Centralia, Morze Aralskie)",
        caption: "Dokument Świadka Dziejów pokazujący m.in. skażenie promieniotwórcze Atolu Bikini i katastrofę ekologiczną Morza Aralskiego.",
        durationIso: "PT9M28S",
        uploadDate: "2026-11-30T21:58:36+00:00",
      },
    ],
    crossLinks: [
      {
        href: "/artykuly-historyczne/zapomniani-pogromcy-enigmy-jak-trzej-polacy-zamali-szyfr-ktory-mia-byc-nie-do-zamania",
        title: "Zapomniani pogromcy Enigmy. Jak trzej Polacy złamali szyfr uznawany za nie do złamania",
        kind: "article",
        badge: "Flagowy esej",
      },
      {
        href: "/historia-polski/enigma/",
        title: "Polscy kryptolodzy i II wojna światowa — Rozdział Historii Polski",
        kind: "chapter",
        badge: "Historia Polski",
      },
      {
        href: "https://atlas.swiadek-dziejow.pl/?event=enigma",
        title: "Warszawa i Pyry (1932–1939): Złamanie Enigmy na kuli ziemskiej Atlasu",
        kind: "atlas",
        badge: "Atlas 3D",
        external: true,
      },
    ],
    faq: [
      {
        question: "Kto naprawdę złamał szyfr Enigmy — Polacy czy Alan Turing?",
        answer:
          "Pierwszego matematycznego złamania wojskowej Enigmy dokonali polscy kryptolodzy Marian Rejewski, Jerzy Różycki i Henryk Zygalski w grudniu 1932 r., budując repliki maszyny, płachty Zygalskiego i bomby kryptologiczne. Po przekazaniu polskich wyników Brytyjczykom w Pyrach w lipcu 1939 r. Alan Turing i Gordon Welchman zaprojektowali w Bletchley Park szybszą brytyjską Bombe zdolną łamać wojenne modyfikacje szyfru.",
      },
      {
        question: "Na czym polega metoda Jana Czochralskiego i dlaczego jest tak ważna?",
        answer:
          "Odkryta w 1916 roku przez polskiego chemika Jana Czochralskiego metoda polega na wyciąganiu pojedynczego, bezdefektowego monokryształu z roztopionego półprzewodnika. Z takich cylindrów tnie się dziś wafle krzemowe do produkcji niemal wszystkich mikroprocesorów i układów pamięci na świecie.",
      },
      {
        question: "Jaki był polski udział w lądowaniu i eksploracji Księżyca w programie Apollo?",
        answer:
          "Polski inżynier Mieczysław Grzegorz Bekker, profesor Uniwersytetu Michigan i twórca dziedziny terramechaniki, zaprojektował układ jezdny oraz siatkowe koła księżycowego pojazdu Lunar Roving Vehicle (LRV) używanego w misjach Apollo 15, 16 i 17.",
      },
    ],
  },
  {
    id: "computer",
    slug: "rewolucja-komputerowa",
    index: 7,
    numLabel: "07",
    title: "Rewolucja Komputerowa",
    shortTitle: "Komputery",
    yearRange: "1970 – 1995",
    subtitle: "Mikroprocesor, komputer osobisty, interfejs graficzny i narodziny sieci WWW",
    seoTitle: "Rewolucja Komputerowa (1970–1995) — Intel 4004, K-202 Karpińskiego, PC, GUI i WWW | Świadek Dziejów",
    seoDescription:
      "Od mikroprocesora Intel 4004 i polskiego minikomputera K-202 Jacka Karpińskiego (1971), przez Apple II, IBM PC i katastrofę Challengera, po narodziny World Wide Web i Linuksa.",
    ambientEffect: "neural",
    imageWebp: "/historia-technologii/images/epochs/computer.webp",
    imageAlt: "Wczesny komputer osobisty i układy scalone na płytce drukowanej z lat 70. i 80. XX wieku",
    ogImage: "/historia-technologii/images/og/rewolucja-komputerowa.jpg",
    description:
      "Maszyny liczące opuściły klimatyzowane hale wojska i wielkich banków, trafiając na biurka inżynierów, szkół i domów. Połączenie krzemowego mikroprocesora, graficznego interfejsu użytkownika i otwartych protokołów sieciowych przeobraziło komputer w uniwersalne medium pracy twórczej.",
    pullQuote: {
      text: "Najbardziej rewolucyjną decyzją Tima Bernersa-Lee i CERN-u w 1993 roku nie był sam kod HTML, lecz oddanie protokołów sieci Web do domeny publicznej bez opłat licencyjnych.",
      attribution: "Narodziny otwartego Webu",
    },
    content: [
      "W listopadzie 1971 roku zespół Federica Faggina, Teda Hoffa, Stanleya Mazora i Masatoshiego Shimy w firmie Intel zaprezentował układ 4004: 2300 tranzystorów umieszczonych na płytce krzemu o powierzchni 12 mm². Obserwacja sformułowana wcześniej przez Gordona Moore’a (1965, zrewidowana w 1975 r.), zgodnie z którą gęstość upakowania tranzystorów w układzie scalonym podwaja się w przybliżeniu co dwa lata, wyznaczała rytm postępu półprzewodnikowego przez następne pół wieku.",
      "W tym samym okresie 1970–1971 w Warszawie genialny konstruktor i były żołnierz batalionu „Zośka” Jacek Karpiński zaprojektował modularny, 16-bitowy minikomputer K-202 oparty na układach scalonych średniej skali integracji. Dzięki nowatorskiemu adresowaniu stronicowemu K-202 obsługiwał aż do 8 megabajtów pamięci operacyjnej — wielokrotnie więcej niż porównywalne zachodnie minikomputery tamtych lat — lecz z przyczyn polityczno-biurokratycznych w PRL i reguł RWPG produkcję przerwano po wytworzeniu zaledwie trzydziestu egzemplarzy (równolegle wrocławskie zakłady Elwro seryjnie wytwarzały komputery serii Odra).",
      "Druga połowa lat 70. i początek lat 80. przeniosły informatykę pod strzechy. Po zestawach Altair 8800 (1975) oraz komputerach domowych z 1977 roku (Apple II Steve’a Wozniaka i Steve’a Jobsa, Commodore PET, TRS-80) rynek zdefiniował wprowadzony w 1981 roku IBM PC z otwartą architekturą sprzętową i systemem MS-DOS firmy Microsoft. W 8-bitowej codzienności lat 80. — również w polskich domach i klubach komputerowych wyposażonych w ZX Spectrum, Atari XL/XE oraz Commodore 64 — wyrosło całe pokolenie programistów.",
      "Prawdziwa demokratyzacja obsługi nastąpiła wtedy, gdy koncepcje wypracowane w ośrodku badawczym Xerox PARC w Palo Alto (komputer Xerox Alto z 1973 r.: okna, ikony, mysz komputerowa wymyślona wcześniej przez Douglasa Engelbarta i drukarka laserowa) trafiły do masowych produktów: najpierw Apple Macintosh (1984), Amigi i Atari ST, a następnie systemów Microsoft Windows (szczególnie Windows 3.0 i Windows 95). Arkusze kalkulacyjne (od VisiCalc z 1979 r.) i edytory tekstu zrewolucjonizowały pracę biurową.",
      "Dekada ta przyniosła także bolesną lekcję inżynierskiej pokory. 28 stycznia 1986 roku prom kosmiczny „Challenger” uległ zniszczeniu 73 sekundy po starcie wskutek utraty elastyczności gumowych uszczelek (O-ringów) rakiety pomocniczej na mrozie, a 26 kwietnia 1986 roku katastrofa reaktora RBMK-1000 w Czarnobylu obnażyła śmiertelne skutki połączenia wad konstrukcyjnych z kulturą tajemnicy i ignorowania ostrzeżeń inżynierów — co precyzyjnie przeanalizował m.in. fizyk Richard Feynman w raporcie Komisji Rogersa.",
      "Na przełomie lat 80. i 90. dwa otwarte projekty położyły fundament pod współczesną infrastrukturę cyfrową: w marcu 1989 roku Tim Berners-Lee przedstawił w genewskim CERN-ie propozycję hipertekstowego systemu World Wide Web (pierwszy serwer info.cern.ch ruszył w 1990/1991 r., a w sierpniu 1991 r. pierwsze łącze internetowe w Polsce zestawiono między Wydziałem Fizyki UW a Kopenhagą), natomiast jesienią 1991 roku student z Helsinek Linus Torvalds opublikował jądro systemu Linux, łącząc je z narzędziami projektu GNU Richarda Stallmana.",
    ],
    events: [
      {
        year: "1971",
        sortYear: 1971,
        title: "Premiera mikroprocesora Intel 4004",
        description:
          "Federico Faggin, Ted Hoff i Masatoshi Shima integrują jednostkę centralną komputera w pojedynczym krzemowym układzie scalonym.",
        type: "success",
      },
      {
        year: "1971–1973",
        sortYear: 1972,
        title: "Jacek Karpiński konstruuje minikomputer K-202",
        description:
          "Polski minikomputer z adresowaniem stronicowym (do 8 MB pamięci) wyprzedza rozwiązania epoki, lecz zostaje administracyjnie zatrzymany w realiach gospodarki centralnie planowanej PRL.",
        type: "neutral",
        polishTrace: true,
      },
      {
        year: "1976–1981",
        sortYear: 1977,
        title: "Narodziny komputerów osobistych: Apple II i IBM PC",
        description:
          "Otwarta architektura IBM PC (1981) umożliwia powstanie globalnego rynku kompatybilnych podzespołów i oprogramowania użytkowego.",
        type: "success",
      },
      {
        year: "1984",
        sortYear: 1984,
        title: "Apple Macintosh upowszechnia graficzny interfejs (GUI)",
        description:
          "Koncepcje okien, ikon i myszy wywodzące się z Xerox PARC trafiają na rynek konsumencki, znosząc barierę wiersza poleceń.",
        type: "success",
      },
      {
        year: "1986",
        sortYear: 1986,
        title: "Katastrofy promu „Challenger” i elektrowni w Czarnobylu",
        description:
          "Dwie tragedie technologiczne 1986 roku obnażają ryzyko lekceważenia reżimów bezpieczeństwa i ostrzeżeń inżynierów przez biurokrację.",
        type: "failure",
      },
      {
        year: "1989–1991",
        sortYear: 1989,
        title: "World Wide Web w CERN-ie i podłączenie Polski do Internetu",
        description:
          "Tim Berners-Lee tworzy protokół HTTP i język HTML; 17 sierpnia 1991 r. z Uniwersytetu Warszawskiego rusza pierwsza w Polsce łączność w protokole IP.",
        type: "success",
        polishTrace: true,
      },
      {
        year: "1991",
        sortYear: 1991,
        title: "Linus Torvalds publikuje jądro Linux",
        description:
          "Współpraca programistów przez sieć rodzi otwarty system operacyjny GNU/Linux, który zdominuje później serwery, superkomputery i urządzenia mobilne.",
        type: "success",
      },
    ],
    stats: [
      { number: "2300", label: "tranzystorów w pierwszym układzie Intel 4004 (1971)" },
      { number: "8 MB", label: "przestrzeń adresowa polskiego K-202 Karpińskiego" },
      { number: "~2 lata", label: "historyczne tempo podwajania prawa Moore’a" },
      { number: "VIII 1991", label: "pierwszy serwer WWW oraz start sieci IP w Polsce" },
    ],
    inventions: [
      {
        id: "mikroprocesor",
        name: "Mikroprocesor jednoukładowy",
        date: "1971",
        desc: "Zaprojektowany dla japońskiego producenta kalkulatorów Busicom układ Intel 4004 wykonywał ok. 92 000 instrukcji na sekundę, dorównując lampowemu komputerowi ENIAC ważącemu 27 ton. Zastosowanie bramki krzemowej przez Federica Faggina pozwoliło na gwałtowny wzrost taktowania w kolejnych generacjach (8008, 8080, x86, ARM).",
        impact:
          "Umieścił programowalną jednostkę obliczeniową nie tylko w komputerach, ale też w sterownikach przemysłowych, aparaturze medycznej, samochodach i sprzęcie domowym.",
      },
      {
        id: "minikomputer-k202",
        name: "Minikomputer K-202 i polska myśl komputerowa",
        date: "1970–1973",
        desc: "Dzieło zespołu Jacka Karpińskiego (wcześniej twórcy analizatora równań różniczkowych AKAT-1 i sieci neuronowej Perceptron do rozpoznawania obrazów w 1960 r.). K-202 mieścił się w walizkowej obudowie, wykonywał milion operacji zmiennoprzecinkowych lub logicznych w modułach współpracujących i korzystał z 64 rejestrów stronicowania pamięci.",
        impact:
          "Pokazał światowy potencjał polskich architektów sprzętu mimo barier embarga technologicznego CoCom i centralnego sterowania przemysłem.",
        polishTrace: true,
      },
      {
        id: "poczta-elektroniczna-i-tcpip",
        name: "Protokoły TCP/IP i poczta elektroniczna",
        date: "1971–1983",
        desc: "W 1971 r. Ray Tomlinson przesłał pierwszą wiadomość sieciową między dwoma komputerami ARPANET-u, wprowadzając znak „@” oddzielający nazwę użytkownika od nazwy hosta, natomiast Vint Cerf i Bob Kahn opracowali pakiet protokołów TCP/IP (1974, wdrożony jako standard ARPANET 1 I 1983).",
        impact:
          "Rozproszona komutacja pakietów pozwoliła łączyć zupełnie różne sieci komputerowe w jedną globalną „sieć sieci” odporną na awarie pojedynczych węzłów.",
      },
      {
        id: "komputer-osobisty",
        name: "Komputer osobisty (PC) i mikrokomputery domowe",
        date: "1977–1981",
        desc: "Przejście od zestawów lutowanych przez hobbystów do gotowych komputerów biurkowych. Opublikowanie przez IBM specyfikacji złącza ISA i BIOS-u (szybko odtworzonego metodą czystego pokoju przez Compaq i Phoenix) uruchomiło ostrą konkurencję producentów sprzętu i gwałtowny spadek cen.",
        impact:
          "Przekazało narzędzia przetwarzania tekstu, księgowości, projektowania CAD i programowania w ręce małych firm, szkół oraz użytkowników indywidualnych.",
      },
      {
        id: "interfejs-graficzny-gui",
        name: "Graficzny interfejs użytkownika (GUI) i mysz",
        date: "1968 / 1973 / 1984",
        desc: "Od „Matki Wszystkich Prezentacji” Douglasa Engelbarta z 1968 r. (mysz, hipertekst, wideokonferencja) i stacji roboczej Xerox Alto (1973, Alan Kay i zespół PARC), po komercyjny przełom Macintosha (1984) z metaforą biurka, kosza i rozwijanych menu.",
        impact:
          "Sprawił, że obsługa komputera przestała wymagać znajomości składni komend systemowych, otwierając erę składu publikacji (DTP) i grafiki cyfrowej.",
      },
      {
        id: "gry-wideo-i-gpu",
        name: "Gry komputerowe i akceleracja grafiki",
        date: "1972–1995",
        desc: "Od automatowego „Ponga” (Atari, 1972) i rewolucji konsolowej po trójwymiarowe silniki „Wolfenstein 3D” i „Doom” Johna Carmacka (1992–1993). Rosnący apetyt graczy na równoległe przeliczanie milionów pikseli i wielokątów na sekundę wymusił pod koniec lat 90. narodziny wyspecjalizowanych procesorów graficznych (GPU).",
        impact:
          "Masowo równoległa architektura układów graficznych projektowanych dla gier stała się trzy dekady później sprzętowym motorem uczenia głębokiego i sztucznej inteligencji.",
      },
      {
        id: "world-wide-web",
        name: "World Wide Web (HTTP, URL, HTML)",
        date: "1989–1993",
        desc: "Tim Berners-Lee i Robert Cailliau w ośrodku CERN połączyli ideę hipertekstu z protokołami internetowymi TCP/IP, tworząc adresy URL, protokół przesyłania dokumentów HTTP i język znaczników HTML. W kwietniu 1993 r. dyrekcja CERN zrzekła się praw własności do kodu WWW.",
        impact:
          "Przekształcił akademicką sieć badawczą w otwartą, ogólnoświatową bibliotekę i przestrzeń publikacji dostępną z dowolnej przeglądarki.",
      },
    ],
    editorialNotes: [
      {
        id: "challenger-feynman",
        badge: "Lekcja historii inżynierii · Raport Komisji Rogersa (1986)",
        body: "Śledztwo po katastrofie promu „Challenger” wykazało, że inżynierowie firmy Morton Thiokol (m.in. Roger Boisjoly) wieczorem przed startem błagali o odwołanie misji z powodu ujemnej temperatury usztywniającej uszczelki O-ring. Kierownictwo odrzuciło ich dane pod presją harmonogramu. Fizyk Richard Feynman zamknął raport słynnym zdaniem: „Rzeczywistość musi mieć pierwszeństwo przed wizerunkiem, ponieważ Natury nie da się oszukać”.",
        sources: "Report of the Presidential Commission on the Space Shuttle Challenger Accident, Appendix F — R. P. Feynman (1986).",
      },
    ],
    bibliography: [
      {
        citation: "Ceruzzi, P. E. (2003). A History of Modern Computing (2nd ed.). MIT Press.",
      },
      {
        citation: "Berners-Lee, T. (1999). Weaving the Web: The Original Design and Ultimate Destiny of the World Wide Web. HarperSanFrancisco.",
      },
      {
        citation: "Lipiński, P. (2014). Geniusz i świnie. Rzecz o Jacku Karpińskim. Wydawnictwo JanKa.",
      },
      {
        citation: "Isaacson, W. (2014). The Innovators: How a Group of Hackers, Geniuses, and Geeks Created the Digital Revolution. Simon & Schuster.",
      },
    ],
    videos: [
      {
        youtubeId: "bOz6I_eSZhk",
        title: "Od polskich matematyków do AI. Historia rewolucji, która zmienia świat | Świadek Dziejów",
        caption: "Film Świadka Dziejów łączący polską szkołę matematyczno-kryptologiczną z rozwojem współczesnych komputerów i algorytmów.",
        durationIso: "PT4M41S",
      },
    ],
    crossLinks: [
      {
        href: "/historia-polski/prl/",
        title: "Polska Rzeczpospolita Ludowa — realia gospodarcze epoki Odr i K-202",
        kind: "chapter",
        badge: "Historia Polski",
      },
      {
        href: "/historia-polski/iii-rp/",
        title: "Narodziny III RP, zniesienie barier CoCom i informatyzacja lat 90.",
        kind: "chapter",
        badge: "Historia Polski",
      },
    ],
    faq: [
      {
        question: "Czym wyróżniał się polski minikomputer K-202 Jacka Karpińskiego?",
        answer:
          "Zaprojektowany w latach 1970–1971 minikomputer K-202 wykorzystywał układy scalone TTL oraz nowatorskie adresowanie stronicowe pozwalające na obsługę aż do 8 MB pamięci operacyjnej, podczas gdy typowe minikomputery 16-bitowe na świecie były ograniczone do 64 KB bezpośredniej przestrzeni adresowej.",
      },
      {
        question: "Jaka jest różnica między powstaniem Internetu a powstaniem sieci WWW?",
        answer:
          "Internet (jako sieć połączonych komputerów korzystających z komutacji pakietów i protokołów TCP/IP wywodzących się z projektu ARPANET z 1969 r.) jest infrastrukturą transportową, natomiast World Wide Web (stworzony przez Tima Bernersa-Lee w latach 1989–1991) to działająca na tej infrastrukturze usługa powiązanych hiperłączami stron HTML.",
      },
      {
        question: "Kiedy Polska została połączona z globalnym Internetem?",
        answer:
          "Pierwszą transmisję w protokole IP z terytorium Polski nawiązano 17 sierpnia 1991 roku pomiędzy Wydziałem Fizyki Uniwersytetu Warszawskiego (zespół Rafała Pietraka i NASK) a Uniwersytetem w Kopenhadze, wkrótce po zniesieniu zachodnich restrykcji eksportowych CoCom.",
      },
    ],
  },
  {
    id: "internet",
    slug: "era-internetu",
    index: 8,
    numLabel: "08",
    title: "Era Internetu",
    shortTitle: "Internet",
    yearRange: "1995 – 2010",
    subtitle: "Wyszukiwarki, gorączka dot-comów, encyklopedia społeczna i kieszonkowy komputer",
    seoTitle: "Era Internetu (1995–2010) — Google, bańka dot-com, Wikipedia, Web 2.0 i iPhone | Świadek Dziejów",
    seoDescription:
      "Jak globalna sieć urosła z 16 milionów do niemal 2 miliardów użytkowników: wyszukiwarki, krach bańki dot-com (2000–2002), Wikipedia, polskie portale i Gadu-Gadu, YouTube oraz premiera iPhone’a.",
    ambientEffect: "neural",
    imageWebp: "/historia-technologii/images/epochs/internet.webp",
    imageAlt: "Wizualizacja globalnej sieci połączeń światłowodowych i węzłów wymiany danych ery Internetu",
    ogImage: "/historia-technologii/images/og/era-internetu.jpg",
    description:
      "W ciągu piętnastu lat sieć urosła z akademickiej ciekawostki używanej przez ułamek procenta ludzkości do głównego układu nerwowego gospodarki, handlu i kultury — przechodząc po drodze przez pierwszą wielką spekulacyjną gorączkę epoki cyfrowej.",
    pullQuote: {
      text: "Pęknięcie bańki dot-comowej wymiotło z giełdy setki spółek bez modelu biznesowego, ale położyło pod dnem oceanów tysiące kilometrów światłowodów, po których popłynął internet kolejnej dekady.",
      attribution: "Paradoks infrastruktury cyfrowej (2000–2002)",
    },
    content: [
      "W 1995 roku z Internetu korzystało niespełna 16 milionów ludzi na świecie — około 0,3% populacji Ziemi — łączących się głównie przez trzeszczące modemy telefoniczne (w Polsce przez pamiętny numer dostępowy 0202122 Telekomunikacji Polskiej, podczas gdy w Gdańsku ruszała Wirtualna Polska). Do 2010 roku liczba internautów przekroczyła 1,9 miliarda, a szerokopasmowe łącza stałe oraz Wi-Fi uczyniły dostęp do sieci codziennym medium domowym.",
      "Euforia inwestycyjna końca lat 90. wywołała jednak spekulacyjną bańkę dot-comów (1997–2000). Spółki dopisujące końcówkę „.com” do nazwy pozyskiwały na giełdzie NASDAQ setki milionów dolarów bez rentownego produktu czy logistyki (symbolem stał się sklep Pets.com, który zbankrutował niespełna dziewięć miesięcy po debiucie giełdowym). Między marcem 2000 a październikiem 2002 roku indeks NASDAQ Composite stracił 78% wartości, zmiatając biliony dolarów wyceny papierowej — choć wybudowane w czasie boomu szkieletowe sieci światłowodowe drastycznie obniżyły koszt transmisji danych na lata.",
      "Z kryzysu wyszły obronną ręką platformy rozwiązujące realny problem nadmiaru informacji. Założona w 1998 roku przez doktorantów Uniwersytetu Stanforda Larry’ego Page’a i Sergeya Brina wyszukiwarka Google zastosowała algorytm PageRank, traktujący linki między stronami podobnie jak cytowania w literaturze naukowej. Równolegle handel elektroniczny (Amazon założony w 1994 r., eBay 1995 r., a w Polsce uruchomione w grudniu 1999 r. w Poznaniu Allegro) zmienił nawyki konsumenckie milionów ludzi.",
      "W styczniu 2001 roku Jimmy Wales i Larry Sanger uruchomili Wikipedię — otwartą encyklopedię współtworzoną przez wolontariuszy (polskojęzyczna edycja wystartowała już we wrześniu 2001 r. i należy do największych na świecie). Mimo początkowego sceptycyzmu środowisk akademickich mechanizm jawnej historii edycji i obowiązku przypisów źródłowych sprawił, że wielotomowe encyklopedie papierowe — z drukowaną od 1768 r. Encyclopaedia Britannica (ostatnie wydanie papierowe w 2010 r.) — ustąpiły pola żywemu kompendium sieciowemu.",
      "Połowa pierwszej dekady XXI wieku przyniosła falę tzw. Web 2.0: użytkownicy przestali być wyłącznie biernymi czytelnikami statycznych witryn. W Polsce symbolem komunikacji początku stulecia stał się komunikator Gadu-Gadu Łukasza Foltyna (2000), a globalnie wyrosły serwisy społecznościowe (Facebook, 2004) oraz uruchomiony w lutym 2005 roku YouTube, który oddał możliwość nadawania wideo w ręce niezależnych twórców i popularyzatorów nauki.",
      "9 stycznia 2007 roku Steve Jobs zaprezentował pierwszego iPhone’a z pojemnościowym ekranem wielodotykowym i pełną przeglądarką stron WWW, a rok później ruszyły system Android oraz sklepy z aplikacjami. Choć w 2010 roku roczna sprzedaż smartfonów na świecie wynosiła dopiero około 300 milionów sztuk (stanowiąc mniej niż jedną piątą sprzedawanych telefonów komórkowych), kierunek przemiany był już przesądzony: komputer opuszczał biurko i trafiał na stałe do kieszeni.",
    ],
    events: [
      {
        year: "1994–1995",
        sortYear: 1995,
        title: "Komercjalizacja sieci, e-commerce i start Wirtualnej Polski",
        description:
          "Zniesienie zakazu działalności komercyjnej w sieci szkieletowej, debiut przeglądarki Netscape, start Amazona (1994) oraz pierwszego polskiego katalogu stron Wirtualna Polska (1995).",
        type: "success",
        polishTrace: true,
      },
      {
        year: "1998",
        sortYear: 1998,
        title: "Uruchomienie wyszukiwarki Google i algorytmu PageRank",
        description:
          "Analiza grafu linków hipertekstowych pozwala błyskawicznie porządkować miliony stron według ich autorytetu w sieci.",
        type: "success",
      },
      {
        year: "2000–2002",
        sortYear: 2000,
        title: "Pęknięcie bańki internetowej (dot-com crash)",
        description:
          "Spadek indeksu NASDAQ o 78% kończy erę spekulacji na nierentownych spółkach internetowych i weryfikuje modele biznesowe sieci.",
        type: "failure",
      },
      {
        year: "2000–2001",
        sortYear: 2001,
        title: "Gadu-Gadu w Polsce (2000) oraz narodziny Wikipedii (2001)",
        description:
          "Komunikatory internetowe zmieniają codzienny język młodego pokolenia, a wolna encyklopedia Wikipedia (w tym polska edycja od IX 2001 r.) demokratyzuje obieg wiedzy.",
        type: "success",
        polishTrace: true,
      },
      {
        year: "2004–2005",
        sortYear: 2005,
        title: "Web 2.0: Facebook (2004) i demokratyzacja wideo na YouTube (2005)",
        description:
          "Treści tworzone przez użytkowników, strumieniowe wideo i sieci społecznościowe przejmują rolę tradycyjnych nadawców medialnych.",
        type: "neutral",
      },
      {
        year: "2007–2008",
        sortYear: 2007,
        title: "Premiera iPhone’a, systemu Android i sklepów z aplikacjami",
        description:
          "Pojemnościowy interfejs wielodotykowy bez fizycznej klawiatury wyznacza architekturę współczesnego smartfona.",
        type: "success",
      },
    ],
    stats: [
      { number: "16 mln → 1,9 mld", label: "liczba użytkowników Internetu (1995 → 2010)" },
      { number: "−78%", label: "spadek indeksu NASDAQ po pęknięciu bańki dot-com" },
      { number: "60 mln+", label: "haseł Wikipedii we wszystkich wersjach językowych" },
      { number: "~305 mln", label: "roczna sprzedaż smartfonów na świecie w 2010 r." },
    ],
    inventions: [
      {
        id: "wyszukiwarki-pagerank",
        name: "Wyszukiwarki indeksujące i algorytm PageRank",
        date: "1998",
        desc: "Zastąpienie ręcznie układanych katalogów stron (wczesne Yahoo!) oraz prostego zliczania słów kluczowych (AltaVista) analizą macierzową odnośników między witrynami opracowaną na Uniwersytecie Stanforda.",
        impact:
          "Uczyniło natychmiastowe przeszukiwanie miliardów dokumentów podstawowym odruchem poznawczym współczesnego człowieka — rodząc zarazem ekonomię reklamy kontekstowej i SEO.",
      },
      {
        id: "handel-elektroniczny-i-kryptografia-tls",
        name: "E-commerce i szyfrowanie SSL/TLS (kryptografia klucza publicznego)",
        date: "1994–1999",
        desc: "Bezpieczne płatności sieciowe nie istniałyby bez kryptografii asymetrycznej (Diffie–Hellman 1976, algorytm RSA Rivesta, Shamira i Adlemana z 1977 r.) wdrożonej w protokole SSL/TLS z ikoną kłódki w przeglądarce.",
        impact:
          "Pozwoliło na globalny handel detaliczny, bankowość elektroniczną oraz bezpieczną komunikację miliardów użytkowników przez niezaufane łącza publiczne.",
      },
      {
        id: "wikipedia-i-wspoltworzenie",
        name: "Wikipedia i otwarte repozytoria wiedzy",
        date: "2001",
        desc: "Oprogramowanie MediaWiki łączące natychmiastową publikację z pełnym rejestrem zmian, stronami dyskusji redaktorów oraz wymogiem weryfikowalnych przypisów bibliograficznych.",
        impact:
          "Stworzyło największe w historii kompendium encyklopedyczne dostępne nieodpłatnie na wolnej licencji — m.in. z ponad 1,6 miliona haseł w języku polskim.",
        polishTrace: true,
      },
      {
        id: "streaming-i-wideo-sieciowe",
        name: "Strumieniowanie multimediów i platformy wideo",
        date: "1999–2007",
        desc: "Po burzliwej erze sieci wymiany plików P2P (Napster, 1999) upowszechnienie wydajnych kodeków kompresji dźwięku i obrazu (MP3, H.264/AVC) oraz sieci dostarczania treści (CDN) umożliwiło płynne oglądanie filmów w przeglądarce (YouTube 2005, streaming Netflix 2007, Spotify 2008).",
        impact:
          "Zakończyło dominację fizycznych nośników optycznych (CD/DVD) i stworzyło ekosystem niezależnych kanałów edukacyjnych, dokumentalnych i popularnonaukowych.",
      },
      {
        id: "media-spolecznosciowe",
        name: "Platformy społecznościowe i algorytmiczny kanał aktualności",
        date: "2004–2009",
        desc: "Przejście od chronologicznych forów dyskusyjnych i komunikatorów (IRC, ICQ, polskie Gadu-Gadu) do scentralizowanych grafów znajomości (Facebook 2004, Twitter 2006) wyposażonych we wprowadzony w 2006 r. algorytmiczny strumień treści i przycisk „Lubię to” (2009).",
        impact:
          "Obniżyło barierę organizacji społecznej i kontaktu ponad granicami, lecz z czasem uzależniło debatę publiczną od algorytmów maksymalizujących czas uwagi i emocjonalną polaryzację.",
      },
      {
        id: "smartfon-wielodotykowy",
        name: "Smartfon z ekranem pojemnościowym",
        date: "2007",
        desc: "Zintegrowanie energooszczędnego procesora o architekturze ARM, pojemnościowego panelu dotykowego chronionego hartowanym szkłem glinokrzemianowym, akcelerometru, modułu GPS, aparatu fotograficznego i łączności komórkowej w jednej tafli.",
        impact:
          "Zastąpiło kilkanaście osobnych urządzeń (aparat kompaktowy, odtwarzacz muzyczny, nawigację samochodową, budzik, dyktafon i terminal płatniczy) jednym osobistym komputerem noszonym stale przy sobie.",
      },
    ],
    editorialNotes: [
      {
        id: "smartphones-2010-stat",
        badge: "Przypis redakcji Świadka Dziejów · Weryfikacja danych statystycznych",
        body: "W popularnych opracowaniach spotyka się czasem błędną liczbę „1,8 miliarda smartfonów już w 2010 roku”. Dane rynkowe Gartnera i IDC wykazują, że w całym 2010 roku producenci dostarczyli na rynek ok. 297–305 milionów smartfonów (ok. 19% wszystkich telefonów komórkowych), a łączna baza aktywnych smartfonów na świecie przekroczyła próg miliarda dopiero w latach 2012–2013.",
        sources: "Gartner Market Share Analysis: Mobile Devices Worldwide 2010 (II 2011); IDC Worldwide Quarterly Mobile Phone Tracker.",
      },
    ],
    bibliography: [
      {
        citation: "Abbate, J. (1999). Inventing the Internet. MIT Press.",
      },
      {
        citation: "Cassidy, J. (2002). Dot.con: How America Lost Its Mind and Money in the Internet Era. HarperCollins.",
      },
      {
        citation: "Battelle, J. (2005). The Search: How Google and Its Rivals Rewrote the Rules of Business and Transformed Our Culture. Portfolio.",
      },
      {
        citation: "Jemielniak, D. (2013). Życie wirtualnych dzikich: netnografia Wikipedii, największego projektu współtworzonego przez ludzi. Poltext, Warszawa.",
      },
    ],
    videos: [
      {
        youtubeId: "B8xbY03NsbQ",
        title: "Największe szaleństwo w historii internetu. Jak pękła bańka dotcom?",
        caption: "Film Świadka Dziejów o gorączce giełdowej przełomu wieków, upadku spółek .com i narodzinach współczesnej sieci.",
        durationIso: "PT5M15S",
      },
    ],
    crossLinks: [
      {
        href: "/historia-polski/iii-rp/",
        title: "Transformacja ustrojowa i gospodarcza III Rzeczypospolitej — Historia Polski",
        kind: "chapter",
        badge: "Historia Polski",
      },
      {
        href: "/milionerzy-1923",
        title: "Milionerzy bez chleba (1923) — porównaj gorączkę spekulacyjną z kryzysem walutowym",
        kind: "app",
        badge: "Symulator ekonomiczny",
      },
    ],
    faq: [
      {
        question: "Dlaczego w latach 2000–2002 pękła bańka internetowa (dot-com)?",
        answer:
          "W drugiej połowie lat 90. fundusze i inwestorzy giełdowi masowo wyceniali spółki internetowe na podstawie obietnic wzrostu ruchu, mimo braku przychodów, zbyt drogiej logistyki i jeszcze zbyt wolnych łączy domowych. Podwyżki stóp procentowych Fed w 2000 r. zakończyły dopływ taniego kapitału, wywołując spadek indeksu NASDAQ o 78%.",
      },
      {
        question: "Jak działał pierwotny algorytm PageRank wyszukiwarki Google?",
        answer:
          "Zamiast oceniać stronę wyłącznie po liczbie powtórzonych na niej słów kluczowych (łatwej do manipulacji), PageRank analizował strukturę odnośników w całej sieci: strona zyskiwała wyższą rangę, gdy prowadziły do niej linki z innych wiarygodnych i często linkowanych witryn.",
      },
      {
        question: "Kiedy ruszyła polskojęzyczna Wikipedia?",
        answer:
          "Polskojęzyczna edycja Wikipedii została założona 26 września 2001 roku przez Krzysztofa Jasiutowicza i Pawła Jochyma — zaledwie osiem miesięcy po starcie wersji angielskiej.",
      },
    ],
  },
  {
    id: "mobile",
    slug: "era-mobilna-i-chmury",
    index: 9,
    numLabel: "09",
    title: "Era Mobilna i Chmury",
    shortTitle: "Mobile i Chmura",
    yearRange: "2010 – 2020",
    subtitle: "Chmura obliczeniowa, edycja genomu CRISPR, rakiety wielokrotnego użytku i gospodarka uwagi",
    seoTitle: "Era Mobilna i Chmury (2010–2020) — Chmura, CRISPR-Cas9, Falcon 9 i szczepionki mRNA | Świadek Dziejów",
    seoDescription:
      "Dekada wszechobecnych smartfonów i chmury: Fukushima (2011), nożyczki genetyczne CRISPR-Cas9 (2012), lądowania Falcona 9 (2015/2016), AlphaGo, Cambridge Analytica i przełom mRNA.",
    ambientEffect: "neural",
    imageWebp: "/historia-technologii/images/epochs/mobile.webp",
    imageAlt: "Nowoczesna serwerownia chmury obliczeniowej i mobilna łączność bezprzewodowa",
    ogImage: "/historia-technologii/images/og/era-mobilna-i-chmury.jpg",
    description:
      "W drugiej dekadzie XXI wieku łączność LTE, elastyczne centra danych i miliardy czujników wtopiły infrastrukturę cyfrową w codzienność. Równolegle nauka otworzyła trzy nowe fronty: precyzyjną edycję DNA, odzyskiwanie stopni rakiet orbitalnych i terapie oparte na mRNA.",
    pullQuote: {
      text: "Słowo „chmura” brzmi ulotnie jak para wodna, lecz w rzeczywistości oznacza stalowe hale pełne krzemu, światłowodów i transformatorów pochłaniające setki terawatogodzin energii elektrycznej.",
      attribution: "Materialny wymiar infrastruktury cyfrowej",
    },
    content: [
      "Między 2010 a 2020 rokiem dostęp do sieci przesunął się z biurkowych przeglądarek ku aplikacjom mobilnym działającym nieprzerwanie w tle. Upowszechnienie sieci 4G/LTE, płatności zbliżeniowych (w tym stworzonego w Polsce w 2015 r. systemu płatności mobilnych BLIK) oraz nawigacji satelitarnej w czasie rzeczywistym przeobraziło handel, transport miejski, bankowość i obieg informacji.",
      "Zapleczem tej rewolucji stała się chmura obliczeniowa (AWS uruchomione w 2006 r., Microsoft Azure i Google Cloud rozwijane w kolejnej dekadzie) oraz konteneryzacja (Docker 2013, Kubernetes 2014). Wynajem mocy obliczeniowej na minuty zniósł konieczność kupowania własnych serwerowni przez młode przedsiębiorstwa technologiczne, równocześnie koncentrując jednak kluczową infrastrukturę świata w rękach kilku globalnych operatorów.",
      "W 2012 roku biochemiczki Emmanuelle Charpentier i Jennifer Doudna wykazały, że bakteryjny system odpornościowy CRISPR-Cas9 można zaprogramować do przecinania nici DNA w ściśle wybranym miejscu genomu (Nagroda Nobla z chemii w 2020 r.). Potężne narzędzie terapii chorób dziedzicznych natychmiast zrodziło też pytania etyczne — szczególnie w 2018 roku, gdy chiński badacz He Jiankui z naruszeniem norm międzynarodowych zmodyfikował zarodki ludzkie.",
      "W inżynierii kosmicznej przełamano dogmat jednorazowości rakiet nośnych. 21 grudnia 2015 roku podczas misji Orbcomm-OG2 pierwszy stopień orbitalnej rakiety Falcon 9 firmy SpaceX po raz pierwszy w historii wylądował pionowo na lądowisku lądowym LZ-1 na Przylądku Canaveral, a 8 kwietnia 2016 roku w misji CRS-8 powtórzył ten manewr na autonomicznej barce oceanicznej ASDS — obniżając koszt wynoszenia ładunków na niską orbitę okołoziemską o rząd wielkości.",
      "Dekada ujawniła także kruchość złożonych systemów: w marcu 2011 roku trzęsienie ziemi o magnitudzie 9,0 i fala tsunami wysokości 14–15 metrów zalały awaryjne generatory dieslowskie w japońskiej elektrowni jądrowej Fukushima Daiichi, wywołując stopienie rdzeni trzech reaktorów. Z kolei w sferze cyfrowej wybuch afery Cambridge Analytica w 2018 roku obnażył skalę mikrotargetowania politycznego i handlu profilami psychometrycznymi użytkowników (w tym samym roku w Unii Europejskiej weszło w życie rozporządzenie RODO/GDPR).",
      "Rok 2020 wystawił globalną infrastrukturę na bezprecedensową próbę pandemii COVID-19. Podczas gdy praca i edukacja przeniosły się na platformy wideokonferencyjne, przełomem biotechnologicznym okazały się szczepionki oparte na informacyjnym kwasie rybonukleinowym (mRNA), rozwijane od dekad przez Katalin Karikó i Drew Weissmana (Nobel 2023). Istotny wkład w trwałość i wydajność translacji terapeutycznego mRNA wniósł również polski zespół chemików i biofizyków z Uniwersytetu Warszawskiego (prof. Jacek Jemielity, dr hab. Joanna Kowalska, dr Edward Darżynkiewicz) — twórcy syntetycznych analogów czapeczki (kapu) końca 5’ nici mRNA zastosowanych w badaniach klinicznych m.in. nad szczepionkami przeciwnowotworowymi.",
    ],
    events: [
      {
        year: "2010–2014",
        sortYear: 2010,
        title: "Ekspansja chmury obliczeniowej, sieci 4G LTE i konteneryzacji",
        description:
          "Upowszechnienie smartfonów, mobilnej fotografii (Instagram 2010) oraz orkiestracji kontenerowej (Kubernetes 2014) zmienia architekturę oprogramowania.",
        type: "success",
      },
      {
        year: "2011",
        sortYear: 2011,
        title: "Trzęsienie ziemi, tsunami i awaria w Fukushimie Daiichi",
        description:
          "Utrata chłodzenia reaktorów po zalaniu generatorów zapasowych prowadzi do ewakuacji ponad 150 tys. mieszkańców i rewizji norm bezpieczeństwa jądrowego na świecie.",
        type: "failure",
      },
      {
        year: "2012",
        sortYear: 2012,
        title: "Opracowanie metody edycji genomu CRISPR-Cas9",
        description:
          "Jennifer Doudna i Emmanuelle Charpentier publikują przełomową pracę o programowalnym cięciu DNA przy użyciu przewodnikowego RNA.",
        type: "success",
      },
      {
        year: "XII 2015 / IV 2016",
        sortYear: 2015,
        title: "Pionowe lądowanie pierwszego stopnia rakiety orbitalnej Falcon 9",
        description:
          "SpaceX odzyskuje stopień orbitalny najpierw na lądowisku LZ-1 (21 XII 2015), a następnie na oceanicznej barce autonomicznej ASDS (8 IV 2016).",
        type: "success",
      },
      {
        year: "2016",
        sortYear: 2016,
        title: "Program AlphaGo pokonuje arcymistrza Lee Sedola (4:1)",
        description:
          "Głębokie sieci neuronowe połączone z uczeniem ze wzmocnieniem triumfują w starożytnej grze Go o liczbie pozycji przewyższającej liczbę atomów w obserwowalnym Wszechświecie.",
        type: "success",
      },
      {
        year: "2018",
        sortYear: 2018,
        title: "Skandal Cambridge Analytica i wdrożenie unijnego RODO",
        description:
          "Ujawnienie nieuprawnionego pozyskania danych 87 mln kont Facebooka do profilowania wyborców wywołuje globalną debatę o prywatności i kapitalizmie nadzoru.",
        type: "failure",
      },
      {
        year: "2020",
        sortYear: 2020,
        title: "Pandemia COVID-19 i kliniczny debiut technologii mRNA",
        description:
          "Opracowane w niespełna 11 miesięcy szczepionki mRNA (na bazie wieloletnich badań podstawowych nad modyfikacją nukleozydów i strukturą kapu mRNA) przechodzą globalny chrzest bojowy.",
        type: "success",
        polishTrace: true,
      },
    ],
    stats: [
      { number: "6+ mld", label: "aktywnych subskrypcji smartfonowych pod koniec dekady" },
      { number: "~20×", label: "redukcja kosztu wyniesienia 1 kg na LEO (Wahadłowiec → Falcon 9)" },
      { number: "2012", label: "publikacja metody CRISPR-Cas9 w czasopiśmie Science" },
      { number: "11 mies.", label: "od sekwencji genomu SARS-CoV-2 do autoryzacji szczepionki mRNA" },
    ],
    inventions: [
      {
        id: "chmura-obliczeniowa",
        name: "Chmura obliczeniowa i architektura rozproszona",
        date: "2006–2015",
        desc: "Wirtualizacja serwerów, pamięci obiektowej i sieci pozwalająca elastycznie skalować usługi dla milionów równoczesnych użytkowników przy rozliczaniu za faktycznie zużyte zasoby (IaaS, PaaS, bezserwerowe funkcje FaaS).",
        impact:
          "Obniżyła kapitałowy próg wejścia dla twórców oprogramowania na całym świecie, czyniąc centra danych strategiczną infrastrukturą krytyczną XXI wieku.",
      },
      {
        id: "crispr-cas9",
        name: "Edycja genomu metodą CRISPR-Cas9",
        date: "2012",
        desc: "Wykorzystanie enzymu Cas9 kierowanego krótką cząsteczką RNA komplementarną do wybranego odcinka DNA, co pozwala wycinać, naprawiać lub zastępować wadliwe geny szybciej i wielokrotnie taniej niż wcześniejsze techniki ZFN czy TALEN.",
        impact:
          "Doprowadziło już w 2023 roku do zatwierdzenia pierwszej terapii genowej opartej na CRISPR (Casgevy) leczącej anemię sierpowatą i beta-talasemię, a w rolnictwie przyspieszyło hodowlę odmian odpornych na suszę.",
      },
      {
        id: "rakiety-wielokrotnego-uzytku",
        name: "Rakiety orbitalne wielokrotnego użytku",
        date: "2015–2016",
        desc: "Zastosowanie ponownego zapłonu silników ciekłopaliwowych Merlin w atmosferze, aerodynamicznych sterów kratownicowych i algorytmów sterowania wypukłego do precyzyjnego wyhamowania kilkudziesięciometrowego pierwszego stopnia rakiety.",
        impact:
          "Pojedyncze egzemplarze pierwszego stopnia Falcona 9 wykonują dziś ponad dwadzieścia lotów orbitalnych, umożliwiając budowę megakonstelacji satelitarnych i częste misje naukowe.",
      },
      {
        id: "technologia-mrna-i-analogi-kapu",
        name: "Terapeutyczne mRNA i syntetyczne analogi kapu (UW)",
        date: "2005–2020",
        desc: "Połączenie modyfikacji pseudourydynowej tłumiącej nadmierną reakcję zapalną (Karikó i Weissman, 2005), nanocząstek lipidowych (LNP) oraz odpornych na degradację enzymatyczną analogów czapeczki beta-S-ARCA opracowanych na Uniwersytecie Warszawskim przez zespół prof. Jacka Jemielitego, dr hab. Joanny Kowalskiej i prof. Edwarda Darżynkiewicza (licencjonowanych m.in. przez BioNTech do badań onkologicznych).",
        impact:
          "Otworzyło nową klasę programowalnych leków i szczepionek, w których komórki pacjenta otrzymują tymczasową instrukcję syntezy pożądanego białka antygenowego.",
        polishTrace: true,
      },
      {
        id: "internet-rzeczy-i-platnosci-mobilne",
        name: "Czujniki IoT i natychmiastowe płatności mobilne (BLIK)",
        date: "2010–2015",
        desc: "Miniaturowe układy radiowe niskiej mocy (Bluetooth Low Energy, LoRaWAN, NB-IoT) w przemyśle i telemedycynie oraz tokenizowane systemy płatności natychmiastowych — w tym uruchomiony w lutym 2015 r. przez sześć polskich banków standard BLIK, który stał się jednym z najpowszechniejszych bezkartowych systemów rozliczeń w Europie.",
        impact:
          "Zintegrowało świat fizyczny z telemetrią cyfrową, stawiając jednocześnie nowe wyzwania przed cyberbezpieczeństwem urządzeń domowych i przemysłowych.",
        polishTrace: true,
      },
      {
        id: "kryptografia-rozproszonych-rejestrów",
        name: "Łańcuch bloków (blockchain) i rejestry kryptograficzne",
        date: "2008–2015",
        desc: "Opublikowany 31 października 2008 r. pod pseudonimem Satoshi Nakamoto dokument techniczny Bitcoina połączył drzewa skrótów kryptograficznych Merkle’a (1979), dowód wykonania pracy (Proof-of-Work Adama Backa i Cynthii Dwork) oraz kryptografię krzywych eliptycznych w rozproszoną księgę transakcji bez centralnego banku.",
        impact:
          "Zapoczątkował eksperymenty z programowalnymi rejestrami i podpisami kryptograficznymi, obnażając zarazem wysoką energochłonność kopania Proof-of-Work i podatność rynków kryptoaktywów na bańki spekulacyjne.",
      },
    ],
    editorialNotes: [
      {
        id: "falcon9-dates",
        badge: "Przypis redakcji Świadka Dziejów · Precyzja datowania lotów kosmicznych",
        body: "W zestawieniach popularnych często myli się dwa odrębne kamienie milowe firmy SpaceX: historyczne pierwsze lądowanie stopnia rakiety orbitalnej z 21 grudnia 2015 r. (misja Orbcomm-OG2) odbyło się na lądowisku lądowym LZ-1 na Przylądku Canaveral (miesiąc wcześniej suborbitalny skok wykonała rakieta New Shepard firmy Blue Origin). Natomiast próby morskie w 2015 r. kończyły się rozbiciem stopnia — pierwsze udane posadzenie Falcona 9 na oceanicznej barce ASDS „Of Course I Still Love You” nastąpiło 8 kwietnia 2016 r. w misji zaopatrzeniowej CRS-8.",
        sources: "SpaceX Orbcomm-2 Mission Press Kit (XII 2015); NASA / SpaceX CRS-8 Mission Overview (IV 2016).",
      },
    ],
    bibliography: [
      {
        citation: "Jinek, M., Chylinski, K., Fonfara, I., Hauer, M., Doudna, J. A., Charpentier, E. (2012). A Programmable Dual-RNA–Guided DNA Endonuclease in Adaptive Bacterial Immunity. Science, 337(6096), 816–821.",
        url: "https://www.science.org/doi/10.1126/science.1225829",
      },
      {
        citation: "Karikó, K. (2023). Breaking Through: My Life in Science. Crown Publishing.",
      },
      {
        citation: "Kowalska, J., Lewdorowicz, M., Zuberek, J., Grudzien-Nogalska, E., Bojarska, E., Stepinski, J., Rhoads, R. E., Darzynkiewicz, E., Davis, R. E., Jemielity, J. (2008). Synthesis and characterization of mRNA cap analogs containing phosphorothioate substitutions that bind tightly to eIF4E and are resistant to the decapping pyrophosphatase DcpS. RNA, 14(6), 1119–1131.",
      },
      {
        citation: "Zuboff, S. (2019). The Age of Surveillance Capitalism. PublicAffairs.",
      },
    ],
    videos: [],
    crossLinks: [
      {
        href: "/artykuly-historyczne/5-najbardziej-pechowych-miejsc-na-swiecie",
        title: "5 najbardziej pechowych miejsc na świecie — lekcje kryzysów przemysłowych i środowiskowych",
        kind: "article",
        badge: "Esej historyczny",
      },
      {
        href: "https://atlas.swiadek-dziejow.pl/?event=aral-sea",
        title: "Morze Aralskie w Atlasie Świata — przestroga przed niekontrolowaną inżynierią środowiska",
        kind: "atlas",
        badge: "Atlas 3D",
        external: true,
      },
    ],
    faq: [
      {
        question: "Kiedy SpaceX po raz pierwszy wylądował rakietą Falcon 9 na barce oceanicznej?",
        answer:
          "Pierwsze udane pionowe lądowanie stopnia orbitalnego Falcona 9 odbyło się na lądzie (Landing Zone 1) 21 grudnia 2015 roku, natomiast pierwsze udane lądowanie na autonomicznej barce oceanicznej ASDS nastąpiło kilka miesięcy później — 8 kwietnia 2016 roku podczas misji CRS-8.",
      },
      {
        question: "Na czym polegał polski wkład zespołu z Uniwersytetu Warszawskiego w badania nad mRNA?",
        answer:
          "Zespół prof. Jacka Jemielitego, dr hab. Joanny Kowalskiej i prof. Edwarda Darżynkiewicza z UW opracował modyfikowane chemicznie analogi czapeczki (kapu) na końcu 5’ cząsteczki mRNA, które chronią terapeutyczne mRNA przed przedwczesnym rozkładem w komórce i kilkukrotnie zwiększają wydajność produkcji białka.",
      },
      {
        question: "Czym jest technika CRISPR-Cas9?",
        answer:
          "To metoda inżynierii genetycznej zaadaptowana z naturalnego mechanizmu obronnego bakterii przed wirusami (bakteriofagami, z ważnym wkładem m.in. Krzysztofa Chylińskiego jako współautora przełomowej publikacji z 2012 r.), umożliwiająca precyzyjne przecięcie dwuniciowego DNA w wybranym miejscu za pomocą przewodnikowej cząsteczki RNA.",
      },
    ],
  },
  {
    id: "ai",
    slug: "era-ai",
    index: 10,
    numLabel: "10",
    title: "Era Sztucznej Inteligencji",
    shortTitle: "Era AI",
    yearRange: "2020 – 2026",
    subtitle: "Architektura Transformer, zwijanie białek, obliczenia kwantowe i pytanie o granice automatyzacji",
    seoTitle: "Era Sztucznej Inteligencji (2020–2026) — AlphaFold, modele LLM, fuzja i etyka techniki | Świadek Dziejów",
    seoDescription:
      "Współczesny przełom technologiczny oczami historyka: od architektury Transformer i AlphaFold 2, przez duże modele językowe, zapłon fuzji w NIF i komputery kwantowe, po kryzys weryfikacji źródeł.",
    ambientEffect: "neural",
    imageWebp: "/historia-technologii/images/epochs/ai.webp",
    imageAlt: "Symboliczna wizualizacja sieci neuronowych i obliczeń wysokiej wydajności ery sztucznej inteligencji",
    ogImage: "/historia-technologii/images/og/era-ai.jpg",
    description:
      "Po dekadach „zim sztucznej inteligencji” połączenie architektury Transformer, ogromnych zbiorów tekstowych i specjalistycznych akceleratorów krzemowych dało maszynom zdolność przetwarzania języka, kodu i struktur biologicznych — stawiając przed historykami i obywatelami najpoważniejszy od czasów Gutenberga test krytycyzmu wobec źródeł.",
    pullQuote: {
      text: "Żadna technologia w dziejach — od pisma klinowego po duże modele językowe — nie zdjęła z człowieka odpowiedzialności za odróżnienie prawdy od zgrabnie brzmiącego pozoru.",
      attribution: "Warsztat historyka w XXI wieku",
    },
    content: [
      "Korzenie obecnego przełomu sięgają opublikowanej w 2017 roku przez badaczy Google (Ashish Vaswani i współpracownicy, w tym Łukasz Kaiser) architektury sieci neuronowej Transformer opartej na mechanizmie uwagi (self-attention). Zamiast analizować zdanie słowo po słowie, układy te mogły być trenowane masowo równolegle na tysiącach procesorów graficznych GPU wytwarzanych w litografii dalekiego ultrafioletu (EUV) na maszynach niderlandzkiego ASML — najbardziej złożonych urządzeniach optyczno-mechanicznych w dziejach przemysłu.",
      "Pierwszym wielkim dowodem naukowej użyteczności głębokich sieci neuronowych stał się system AlphaFold 2 zespołu Demisa Hassabisa i Johna Jumpera w DeepMind (2020–2021, Nagroda Nobla z chemii w 2024 r.). Wyznaczenie trójwymiarowej struktury ponad 200 milionów białek na podstawie samej sekwencji aminokwasów rozwiązało pięćdziesięcioletnie wyzwanie biologii strukturalnej, przyspieszając projektowanie enzymów i leków.",
      "W listopadzie 2022 roku udostępnienie interfejsu konwersacyjnego ChatGPT (a w kolejnych latach rozwój wielomodalnych rodzin modeli GPT, Claude, Gemini oraz otwartych wagowo modeli Llama, Mistral czy polskich modeli językowych PLLuM i Bielik) przeniosło duże modele językowe z laboratoriów badawczych do codziennej pracy programistów, tłumaczy, analityków i uczniów. Istotną rolę w budowie i kierowaniu badaniami nad współczesnymi modelami odegrali polscy informatycy i matematycy — m.in. współzałożyciel OpenAI Wojciech Zaremba oraz główny naukowiec tej instytucji Jakub Pachocki, wywodzący się ze środowiska polskich olimpiad informatycznych i Uniwersytetu Warszawskiego.",
      "Równolegle na styku fizyki i inżynierii trwają prace nad technologiami długiego horyzontu: 5 grudnia 2022 roku w amerykańskim National Ignition Facility (NIF) 192 wiązki laserowe po raz pierwszy uzyskały dodatni bilans zapłonu w kapsułce deuterowo-trytowej (3,15 MJ energii fuzji wobec 2,05 MJ energii wiązki laserowej, choć pobór z sieci elektrycznej całej hali przekraczał 300 MJ). Z kolei układy kwantowe z nadprzewodzącymi i jonowymi kubitami testują progi korekcji błędów kwantowych, a pojazdy autonomiczne (jak floty taksówek Waymo wyposażone w lidary i radary) mierzą się w ruchu miejskim z przypadkami brzegowymi i prawną odpowiedzialnością za bezpieczeństwo.",
      "Z perspektywy historyka techniki połowa lat 20. XXI wieku przypomina jednak nie gotową utopię, lecz klasyczny moment przesilenia instytucjonalnego. Generatywne obrazy, klonowanie głosu i syntetyczne teksty obniżyły koszt masowej dezinformacji oraz zalewu sieci niskiej jakości powielanymi treściami; jednocześnie gwałtownie rośnie zapotrzebowanie centrów danych AI na moc elektryczną i wodę chłodzącą, a prawodawcy (jak uchwalony w 2024 r. unijny AI Act) próbują wyznaczyć granice nadzoru biometrycznego i praw autorskich.",
      "Trzy miliony trzysta tysięcy lat po uderzeniu pierwszego kamienia nad jeziorem Turkana dysponujemy narzędziami zdolnymi symulować białka, pisać kod i tłumaczyć setki języków w ułamku sekundy. Mimo to podstawowe prawo dziejów techniki pozostaje niezmienne: narzędzie mnoży ludzkie możliwości, lecz nigdy nie wybiera za nas celu. Od kamiennego pięściaka po sztuczną inteligencję historia technologii pozostaje historią ludzkiego wyboru i odpowiedzialności.",
    ],
    events: [
      {
        year: "2020–2021",
        sortYear: 2020,
        title: "AlphaFold 2 przewiduje trójwymiarową budowę białek",
        description:
          "System DeepMind osiąga dokładność zbliżoną do metod krystalograficznych, udostępniając nauce otwartą bazę ponad 200 mln struktur białkowych.",
        type: "success",
      },
      {
        year: "XI–XII 2022",
        sortYear: 2022,
        title: "Premiera ChatGPT oraz eksperymentalny zapłon fuzji w NIF",
        description:
          "Konwersacyjne modele językowe trafiają do setek milionów użytkowników, a lasery w Lawrence Livermore po raz pierwszy przekraczają próg zapłonu fuzji w samej tarczy paliwowej.",
        type: "success",
      },
      {
        year: "2023",
        sortYear: 2023,
        title: "Modele wielomodalne i polski wkład w architekturę badań AI",
        description:
          "Rozwój modeli łączących tekst, kod, obraz i dźwięk (z udziałem polskich badaczy: Łukasza Kaisera, Wojciecha Zaremby, Jakuba Pachockiego) oraz otwartych modeli polskojęzycznych.",
        type: "success",
        polishTrace: true,
      },
      {
        year: "2024",
        sortYear: 2024,
        title: "Fala deepfake’ów wyborczych i uchwalenie unijnego AI Act",
        description:
          "Syntetyczne nagrania audio-wideo podważają wiarygodność przekazu cyfrowego, a Unia Europejska przyjmuje pierwsze kompleksowe ramy regulacji ryzyka systemów AI.",
        type: "failure",
      },
      {
        year: "2024–2025",
        sortYear: 2025,
        title: "Postępy korekcji błędów kwantowych i systemów wspomagających kodowanie",
        description:
          "Procesory kwantowe demonstrują spadek stopy błędów wraz ze wzrostem liczby kubitów fizycznych, a narzędzia programistyczne AI zmieniają warsztat inżynierii oprogramowania.",
        type: "success",
      },
      {
        year: "2025–2026",
        sortYear: 2026,
        title: "Debata o energetyce centrów danych, halucynacjach modeli i weryfikacji źródeł",
        description:
          "Gwałtowny pobór mocy przez klastry obliczeniowe oraz problem konfabulacji statystycznych przypominają o fizycznych i poznawczych granicach automatyzacji.",
        type: "neutral",
      },
    ],
    stats: [
      { number: "200 mln+", label: "struktur białek w otwartej bazie AlphaFold" },
      { number: "13,5 nm", label: "długość fali światła w litografii EUV (ASML)" },
      { number: "3,15 MJ", label: "energia zapłonu fuzji w eksperymencie NIF (XII 2022)" },
      { number: "3,3 mln lat", label: "ciągłości ludzkiej techniki od Lomekwi do dziś" },
    ],
    inventions: [
      {
        id: "architektura-transformer-i-llm",
        name: "Architektura Transformer i duże modele językowe (LLM)",
        date: "2017–2026",
        desc: "Oparty na mechanizmie uwagi model sieci neuronowej (współtworzony w 2017 r. m.in. przez polskiego informatyka Łukasza Kaisera, a rozwijany w skali wielkoskalowej m.in. pod kierunkiem Jakuba Pachockiego i Wojciecha Zaremby) przewidujący kolejne tokeny na podstawie kontekstu statystycznego miliardów tekstów i wierszy kodu.",
        impact:
          "Przeobraził wyszukiwanie informacji, tłumaczenia maszynowe i tworzenie oprogramowania — lecz ze względu na probabilistyczną naturę modeli wymaga rygorystycznej weryfikacji faktów u źródeł.",
        polishTrace: true,
      },
      {
        id: "litografia-euv",
        name: "Fotolitografia ekstremalnego ultrafioletu (EUV)",
        date: "2019–2026",
        desc: "Maszyny niderlandzkiego ASML naświetlają wafle krzemowe (wytwarzane metodą Czochralskiego) światłem o długości fali 13,5 nm generowanym przez uderzanie impulsem lasera CO₂ w spadające krople roztopionej cyny pięćdziesiąt tysięcy razy na sekundę i odbijanym od wielowarstwowych luster Zeissa w próżni.",
        impact:
          "Umożliwia produkcję układów scalonych w węzłach 3 nm i 2 nm mieszczących dziesiątki miliardów tranzystorów w jednym procesorze.",
      },
      {
        id: "alphafold-biologia-obliczeniowa",
        name: "Obliczeniowe modelowanie białek (AlphaFold)",
        date: "2020–2024",
        desc: "Zastosowanie sieci geometryczno-uwagowych do przewidywania przestrzennego zwijania łańcuchów aminokwasowych oraz ich oddziaływań z DNA, RNA i małymi cząsteczkami leków.",
        impact:
          "Skróciło pracę zajmującą dawniej miesiące lub lata krystalografii rentgenowskiej do minut obliczeń, wspierając badania nad opornością na antybiotyki i chorobami rzadkimi.",
      },
      {
        id: "pojazdy-autonomiczne",
        name: "Systemy jazdy autonomicznej i fuzja czujników",
        date: "2018–2026",
        desc: "Integracja laserowych skanerów przestrzeni (lidarów), radarów fal milimetrowych, kamer i map wysokiej rozdzielczości w miejskich taksówkach bez kierowcy. Dyskusje prawne i filozoficzne nad algorytmami bezpieczeństwa nawiązują do klasycznego w etyce „dylematu wagonika” (ang. trolley problem, sformułowanego przez Philippę Foot w 1967 r.).",
        impact:
          "Obiecuje ograniczenie wypadków wynikających ze zmęczenia czy nietrzeźwości kierowców, lecz napotyka trudne przypadki nietypowych warunków pogodowych i odpowiedzialności cywilnej.",
      },
      {
        id: "obliczenia-kwantowe",
        name: "Procesory kwantowe i kryptografia postkwantowa",
        date: "2019–2026",
        desc: "Układy wykorzystujące superpozycję i splątanie kwantowe (z fundamentalnym wkładem teoretycznym gdańskiej szkoły informacji kwantowej Ryszarda, Pawła i Michała Horodeckich w teorię splątania). W 2024 r. instytut NIST zatwierdził pierwsze standardy kryptografii postkwantowej odpornej na algorytm Shora.",
        impact:
          "Choć uniwersalny komputer kwantowy z pełną korekcją błędów wciąż wymaga przełomów inżynieryjnych w kriogenice, już dziś wymusza globalną modernizację protokołów szyfrowania.",
        polishTrace: true,
      },
      {
        id: "fuzja-jadrowa",
        name: "Badania nad kontrolowaną syntezą termojądrową",
        date: "2022–2026",
        desc: "Dwie równoległe ścieżki badawcze: magnetyczne utrzymanie plazmy o temperaturze 150 mln °C w tokamakach i stellaratorach (międzynarodowy projekt ITER we Francji, niemiecki Wendelstein 7-X) oraz fuzja inercyjna ściskająca paliwo impulsami laserowymi (NIF).",
        impact:
          "Pozostaje jednym z najambitniejszych celów inżynierii energetycznej XXI wieku, choć droga od laboratoryjnego zapłonu tarczy do ekonomicznie opłacalnej elektrowni sieciowej wciąż wymaga dekad pracy nad materiałami osłonowymi.",
      },
    ],
    editorialNotes: [
      {
        id: "ai-sober-historiography",
        badge: "Przypis redakcji Świadka Dziejów · Dystans historyka wobec współczesności",
        body: "Każda wielka fala technologiczna — od kolei żelaznej w latach 40. XIX w. po Internet w 1999 r. — rodziła zarówno katastroficzne wizje natychmiastowego końca ludzkiej pracy, jak i bezkrytyczne obietnice obfitości. Rzetelny warsztat historyczny nakazuje oddzielać mierzalne osiągnięcia inżynieryjne (jak litografia EUV czy baza AlphaFold) od prognoz marketingowych, których weryfikację przyniesie dopiero kolejne pokolenie.",
        sources: "C. Perez, Technological Revolutions and Financial Capital (2002); D. Acemoglu, S. Johnson, Power and Progress: Our Thousand-Year Struggle Over Technology and Prosperity (2023).",
      },
    ],
    bibliography: [
      {
        citation: "Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, Ł., Polosukhin, I. (2017). Attention Is All You Need. Advances in Neural Information Processing Systems (NeurIPS), 30.",
        url: "https://arxiv.org/abs/1706.03762",
      },
      {
        citation: "Jumper, J. et al. (2021). Highly accurate protein structure prediction with AlphaFold. Nature, 596, 583–589.",
        url: "https://www.nature.com/articles/s41586-021-03819-2",
      },
      {
        citation: "Miller, C. (2022). Chip War: The Fight for the World's Most Critical Technology. Scribner.",
      },
      {
        citation: "Acemoglu, D., Johnson, S. (2023). Power and Progress: Our Thousand-Year Struggle Over Technology and Prosperity. PublicAffairs.",
      },
    ],
    videos: [
      {
        youtubeId: "bOz6I_eSZhk",
        title: "Od polskich matematyków do AI. Historia rewolucji, która zmienia świat | Świadek Dziejów",
        caption: "Materiał Świadka Dziejów pokazujący ciągłość od polskiej szkoły matematycznej XX wieku po współczesnych badaczy sztucznej inteligencji.",
        durationIso: "PT4M41S",
      },
    ],
    crossLinks: [
      {
        href: "/artykuly-historyczne/zapomniani-pogromcy-enigmy-jak-trzej-polacy-zamali-szyfr-ktory-mia-byc-nie-do-zamania",
        title: "Od algebry permutacji Rejewskiego do współczesnej informatyki — esej o Enigmie",
        kind: "article",
        badge: "Korzenie obliczeń",
      },
      {
        href: "/warsztat-historyczny",
        title: "Warsztat historyczny — jak weryfikować źródła w dobie syntetycznych treści i deepfake’ów",
        kind: "workshop",
        badge: "Krytyka źródeł",
      },
    ],
    faq: [
      {
        question: "Czym była publikacja „Attention Is All You Need” z 2017 roku?",
        answer:
          "To artykuł zespołu badaczy Google (w tym polskiego informatyka Łukasza Kaisera) wprowadzający architekturę sieci neuronowej Transformer, która zastąpiła powolne sieci rekurencyjne równoległym mechanizmem uwagi i stała się fundamentem wszystkich współczesnych dużych modeli językowych.",
      },
      {
        question: "Dlaczego grudniowy eksperyment fuzji w NIF (2022) był przełomem, ale jeszcze nie gotową elektrownią?",
        answer:
          "5 grudnia 2022 r. kapsułka paliwowa oddała 3,15 MJ energii wobec 2,05 MJ dostarczonych bezpośrednio przez promienie laserowe (zapłon naukowy), jednak samo naładowanie kondensatorów zasilających 192 lasery pochłonęło ponad 300 MJ energii elektrycznej z sieci.",
      },
      {
        question: "Na czym polega „dylemat wagonika” w etyce pojazdów autonomicznych?",
        answer:
          "Sformułowany przez filozofkę Philippę Foot w 1967 r. eksperyment myślowy (ang. trolley problem) pyta o dopuszczalność wyboru mniejszego zła w sytuacji nieuniknionej kolizji — dziś stanowi punkt odniesienia w dyskusjach o programowaniu zachowań awaryjnych i odpowiedzialności prawnej producentów systemów autonomicznych.",
      },
    ],
  },
];
