export interface QuizQuestion {
  id: string;
  epochSlug: string;
  epochLabel: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  sourceLabel: string;
  sourceHref: string;
}

export const HISTORY_TECH_QUIZ: QuizQuestion[] = [
  {
    id: "q-kolo",
    epochSlug: "kamien-i-ogien",
    epochLabel: "Epoka 01 · Kamień i Ogień",
    question: "Do czego służyły najstarsze znane koła w Mezopotamii ok. 3500 r. p.n.e., zanim zastosowano je w transporcie?",
    options: [
      "Były poziomymi kołami garncarskimi do formowania naczyń glinianych",
      "Służyły jako koła czerpakowe do nawadniania pól nad Eufratem",
      "Były elementem bojowych rydwanów dwukołowych ze szprychami",
      "Wchodziły w skład wielokrążków budowlanych przy wznoszeniu zigguratów",
    ],
    correctIndex: 0,
    explanation:
      "Pierwsze tarcze obrotowe służyły garncarzom do symetrycznego toczenia ceramiki. Dopiero kilkaset lat później połączono pełne koło tarczowe z osią wozów ciągnionych przez woły — czego jednym z najstarszych świadectw na świecie jest rysunek na wazie z Bronocic w Małopolsce (ok. 3500–3350 p.n.e.).",
    sourceLabel: "Zobacz Epokę 01: Kamień i Ogień",
    sourceHref: "/historia-technologii/kamien-i-ogien",
  },
  {
    id: "q-aleksandria",
    epochSlug: "starozytne-cywilizacje",
    epochLabel: "Epoka 02 · Starożytność",
    question: "Co współczesna historiografia mówi o losie Biblioteki Aleksandryjskiej w 48 r. p.n.e.?",
    options: [
      "Spłonęła całkowicie w jedną noc, cofając naukę świata o tysiąc lat",
      "Pożar w czasie walk Cezara objął głównie składy portowe, natomiast zmierzch Muzeum i księgozbioru rozciągnął się na kilka stuleci",
      "Została w całości wywieziona przez Rzymian na Kapitol przed wybuchem pożaru",
      "Nigdy nie istniała jako fizyczna instytucja, będąc jedynie metaforą literacką",
    ],
    correctIndex: 1,
    explanation:
      "Badania m.in. Rogera Bagnalla i Luciana Canfory pokazują, że mimo strat w magazynach portowych w 48 r. p.n.e. uczeni epoki rzymskiej (jak Strabon) nadal pracowali w aleksandryjskim Muzeum. Zanik zbiorów wynikał z wielowiekowego cofania mecenatu, zniszczenia dzielnicy Bruchejon w III w. n.e. i braku przepisywania nietrwałych zwojów papirusowych.",
    sourceLabel: "Zobacz Epokę 02: Starożytne Cywilizacje",
    sourceHref: "/historia-technologii/starozytne-cywilizacje",
  },
  {
    id: "q-biskupin",
    epochSlug: "starozytne-cywilizacje",
    epochLabel: "Epoka 02 · Polski ślad",
    question: "Dzięki jakiej metodzie badawczej udało się ustalić, że dęby na budowę osady w Biskupinie ścinano zimą 738/737 r. p.n.e.?",
    options: [
      "Na podstawie rzymskich kronik kupców szlaku bursztynowego",
      "Wyłącznie za pomocą wczesnego datowania radiowęglowego ceramiki",
      "Dzięki dendrochronologii — analizie szerokości rocznych przyrostów słojów drewna dębowego",
      "Na podstawie inskrypcji runicznych wyrytych na bramie wjazdowej grodu",
    ],
    correctIndex: 2,
    explanation:
      "Badania dendrochronologiczne prowadzone w latach 90. XX w. przez prof. Tomasza Ważnego pozwoliły z roczną dokładnością określić czas ścięcia dębów użytych do wzniesienia wału i domostw osady kultury łużyckiej w Biskupinie.",
    sourceLabel: "Przeczytaj esej źródłowy o Biskupinie",
    sourceHref: "/artykuly-historyczne/biskupin-nie-byl-praslowianska-stolica",
  },
  {
    id: "q-lippershey",
    epochSlug: "sredniowiecze-i-renesans",
    epochLabel: "Epoka 03 · Średniowiecze i Renesans",
    question: "Dlaczego w październiku 1608 roku Stany Generalne Niderlandów odmówiły Hansowi Lippersheyowi patentu na lunetę?",
    options: [
      "Ponieważ uznano przyrząd za sprzeczny z filozofią Arystotelesa",
      "Bo niemal równocześnie podobne lunety zgłosili inni rzemieślnicy, a konstrukcja dwóch soczewek w rurze była zbyt prosta do zachowania w tajemnicy",
      "Gdyż pierwszeństwo patentowe posiadał już Galileusz z Padwy",
      "Ponieważ ówczesne szkło weneckie nie przepuszczało światła gwiazd",
    ],
    correctIndex: 1,
    explanation:
      "Urząd zamówił u Lippersheya lornetki dla wojska, ale odrzucił wyłączność patentową, gdyż konkurencyjne wnioski złożyli m.in. Jacob Metius i wytwórcy z Middelburga. Brak monopolu sprawił, że już w 1609 r. Galileusz mógł udoskonalić przyrząd i skierować go w niebo.",
    sourceLabel: "Zobacz Epokę 03: Średniowiecze i Renesans",
    sourceHref: "/historia-technologii/sredniowiecze-i-renesans",
  },
  {
    id: "q-lukasiewicz",
    epochSlug: "rewolucja-przemyslowa",
    epochLabel: "Epoka 04 · Polski ślad",
    question: "Jaki kluczowy problem chemiczny musieli rozwiązać we Lwowie w 1853 roku Ignacy Łukasiewicz i Jan Zeh, zanim lampa naftowa mogła bezpiecznie zaświecić?",
    options: [
      "Musieli zastąpić knot bawełniany żarnikiem z drutu platynowego",
      "Oddzielili w destylacji frakcyjnej wybuchowe lekkie benzyny i ciężkie smary, uzyskując stabilną naftę świetlną (200–250°C)",
      "Sprowadzili syntetyczną ropę z kopalń w Pensylwanii",
      "Zmieszali surową ropę z pyłem węglowym w otwartych lampach olejnych",
    ],
    correctIndex: 1,
    explanation:
      "Surowa ropa naftowa zawiera lotne węglowodory grożące eksplozją w zwykłej lampie olejnej. Dopiero destylacja frakcyjna i specjalna konstrukcja palnika z cylindrem blacharza Adama Bratkowskiego pozwoliły oświetlić lwowską salę operacyjną 31 lipca 1853 r. — sześć lat przed odwiertem Drake’a w USA.",
    sourceLabel: "Zobacz Epokę 04: Rewolucja Przemysłowa",
    sourceHref: "/historia-technologii/rewolucja-przemyslowa",
  },
  {
    id: "q-topsy",
    epochSlug: "era-elektrycznosci",
    epochLabel: "Epoka 05 · Era Elektryczności",
    question: "Dlaczego opowieść, jakoby Thomas Edison zabił słonicę Topsy prądem przemiennym podczas „wojny prądów” z Nikolą Teslą, jest mitem historycznym?",
    options: [
      "Topsy zginęła w 1903 r. z decyzji właścicieli parku Luna Park na Coney Island — całą dekadę po zakończeniu „wojny prądów”",
      "W rzeczywistości użyto wyłącznie baterii niskonapięciowego prądu stałego",
      "Zdarzenie to miało miejsce w Paryżu podczas Wystawy Światowej w 1889 roku",
      "Nikola Tesla nigdy nie zajmował się prądem przemiennym, pracując wyłącznie nad prądem stałym",
    ],
    correctIndex: 0,
    explanation:
      "„Wojna prądów” zakończyła się na początku lat 90. XIX wieku zwycięstwem standardu AC. Egzekucję słonicy Topsy w styczniu 1903 r. zorganizowała dyrekcja Luna Parku, natomiast operatorzy wytwórni filmowej Edisona zarejestrowali ją na taśmie filmowej, co dekady później zlało się w popularnej pamięci z pokazami Harolda Browna z lat 1888–1890.",
    sourceLabel: "Zobacz Epokę 05: Era Elektryczności",
    sourceHref: "/historia-technologii/era-elektrycznosci",
  },
  {
    id: "q-enigma",
    epochSlug: "era-atomowa-i-kosmiczna",
    epochLabel: "Epoka 06 · Polski ślad",
    question: "Co przesądziło o sukcesie Mariana Rejewskiego, Jerzego Różyckiego i Henryka Zygalskiego w złamaniu wojskowej Enigmy w grudniu 1932 roku?",
    options: [
      "Zdobycie kompletnej niemieckiej maszyny z zatopionego okrętu podwodnego U-Boot na Bałtyku",
      "Zastąpienie tradycyjnej kryptoanalizy językowej czysto matematyczną teorią grup permutacji oraz materiałami wywiadowczymi",
      "Zastosowanie lampowego komputera Colossus przekazanego z Londynu",
      "Przypadkowe podsłuchanie rozmowy telefonicznej konstruktora Artura Scherbiusa",
    ],
    correctIndex: 1,
    explanation:
      "Polskie Biuro Szyfrów jako pierwsze na świecie powierzyło kryptoanalizę zawodowym matematykom. Równania permutacyjne Rejewskiego pozwoliły odtworzyć wewnętrzne połączenia wirników bez widzenia wojskowej maszyny na oczy, a w lipcu 1939 r. w Pyrach Polacy przekazali gotowe repliki i metody sojusznikom z Wielkiej Brytanii i Francji.",
    sourceLabel: "Przeczytaj esej o polskich pogromcach Enigmy",
    sourceHref:
      "/artykuly-historyczne/zapomniani-pogromcy-enigmy-jak-trzej-polacy-zamali-szyfr-ktory-mia-byc-nie-do-zamania",
  },
  {
    id: "q-czochralski",
    epochSlug: "era-atomowa-i-kosmiczna",
    epochLabel: "Epoka 06 · Polski ślad",
    question: "Jakie odkrycie polskiego chemika Jana Czochralskiego z 1916 roku leży u podstaw produkcji niemal wszystkich współczesnych mikroprocesorów?",
    options: [
      "Synteza ciekłych kryształów do wyświetlaczy LCD",
      "Metoda kontrolowanego wyciągania pojedynczych monokryształów z roztopionego półprzewodnika",
      "Opracowanie kodu binarnego dla przekaźników telefonicznych",
      "Wynalezienie światłowodu z domieszkowanego szkła kwarcowego",
    ],
    correctIndex: 1,
    explanation:
      "Z jednorodnych walców monokrystalicznego krzemu otrzymywanych metodą Czochralskiego (CZ) wycina się dziś lustrzane wafle półprzewodnikowe, na których naświetlane są miliardy tranzystorów w układach CPU, GPU i pamięci.",
    sourceLabel: "Zobacz Epokę 06: Era Atomowa i Kosmiczna",
    sourceHref: "/historia-technologii/era-atomowa-i-kosmiczna",
  },
  {
    id: "q-www",
    epochSlug: "rewolucja-komputerowa",
    epochLabel: "Epoka 07 · Komputery i Sieć",
    question: "Która decyzja z kwietnia 1993 roku przesądziła o tym, że World Wide Web Tima Bernersa-Lee zdominował globalną wymianę informacji?",
    options: [
      "Wprowadzenie obowiązkowej subskrypcji za rejestrację każdego hiperłącza HTML",
      "Zrzeczenie się przez ośrodek CERN opłat licencyjnych i oddanie protokołów WWW do domeny publicznej",
      "Wykupienie praw do protokołu HTTP przez konsorcjum operatorów telekomunikacyjnych",
      "Zastąpienie protokołu TCP/IP łącznością wyłącznie satelitarną",
    ],
    correctIndex: 1,
    explanation:
      "Konkurencyjne systemy (jak Gopher po zapowiedzi opłat licencyjnych Uniwersytetu Minnesoty w 1993 r.) przegrały z WWW właśnie dlatego, że CERN opublikował kod serwera, przeglądarki i specyfikację HTTP/HTML jako otwarte dobro wspólne.",
    sourceLabel: "Zobacz Epokę 07: Rewolucja Komputerowa",
    sourceHref: "/historia-technologii/rewolucja-komputerowa",
  },
  {
    id: "q-falcon9",
    epochSlug: "era-mobilna-i-chmury",
    epochLabel: "Epoka 09 · Kosmos i Chmura",
    question: "Gdzie 21 grudnia 2015 roku po raz pierwszy w dziejach z powodzeniem wylądował pionowo pierwszy stopień rakiety orbitalnej Falcon 9?",
    options: [
      "Na autonomicznej barce oceanicznej ASDS na Pacyfiku",
      "Na lądowym stanowisku Landing Zone 1 na Przylądku Canaveral (pierwsze udane lądowanie na barce morskiej nastąpiło dopiero w kwietniu 2016 r.)",
      "Na zawieszonym pod spadochronami pontonie u wybrzeży Teksasu",
      "Na pasie startowym dawnych wahadłowców w bazie Vandenberg",
    ],
    correctIndex: 1,
    explanation:
      "W grudniu 2015 r. (misja Orbcomm-2) stopień wylądował na lądzie w LZ-1, natomiast wszystkie próby lądowania na barce oceanicznej w 2015 r. kończyły się rozbiciem rakiety — pierwsze udane posadzenie na barce ASDS osiągnięto 8 kwietnia 2016 r. w misji CRS-8.",
    sourceLabel: "Zobacz Epokę 09: Era Mobilna i Chmury",
    sourceHref: "/historia-technologii/era-mobilna-i-chmury",
  },
];
