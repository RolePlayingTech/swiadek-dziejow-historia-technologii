import type { EpochData } from "./types";

export const EPOCHS_PART_1: EpochData[] = [
  {
    id: "stone",
    slug: "kamien-i-ogien",
    index: 1,
    numLabel: "01",
    title: "Kamień i Ogień",
    shortTitle: "Kamień i Ogień",
    yearRange: "3 300 000 – 3000 p.n.e.",
    subtitle: "Pierwsze iskry technicznej wyobraźni i narodziny osiadłego świata",
    seoTitle: "Kamień i Ogień (3,3 mln – 3000 p.n.e.) — Pierwsze narzędzia, rolnictwo i Krzemionki | Świadek Dziejów",
    seoDescription:
      "Od narzędzi z Lomekwi 3 sprzed 3,3 mln lat i opanowania ognia, przez sztukę naskalną Sulawesi i Lascaux, po rewolucję neolityczną, Krzemionki Opatowskie i koło garncarskie.",
    ambientEffect: "fire",
    imageWebp: "/historia-technologii/images/epochs/stone.webp",
    imageAlt: "Wytwórca narzędzi krzemiennych przy ognisku na tle malowideł naskalnych epoki kamienia",
    ogImage: "/historia-technologii/images/og/kamien-i-ogien.jpg",
    description:
      "Przez ponad trzy miliony lat hominidy uczyły się łupać kamień, podtrzymywać żar ogniska i przekształcać krajobraz. Technika nie narodziła się w laboratoriach, lecz w dłoniach istot, które dostrzegły w surowej bryle krzemienia ukryte ostrze.",
    pullQuote: {
      text: "Zanim człowiek zbudował pierwsze miasto, musiał dokonać najtrudniejszego skoku poznawczego: zobaczyć w bezkształtnym otoczaku przyszłe narzędzie i przekazać tę wiedzę kolejnemu pokoleniu.",
      attribution: "Archeologia poznawcza paleolitu",
    },
    content: [
      "Dzieje techniki nie zaczynają się od kół zębatych ani nawet od rolnictwa. Ich punktem wyjścia była chwila, w której praprzodek człowieka uderzył jednym kamieniem o drugi pod kontrolowanym kątem, uzyskując ostrą krawędź tnącą. Ten akt celowego przeobrażenia materii oddzielił ewolucję czysto biologiczną od ewolucji kulturowej.",
      "Najstarsze znane wyroby kamienne — odkryte w 2011 i opisane w 2015 roku na stanowisku Lomekwi 3 nad jeziorem Turkana w Kenii — liczą około 3,3 miliona lat i poprzedzają pojawienie się rodzaju Homo. Późniejsza kultura olduwajska i pięściaki aszelskie dowodzą, że obróbka surowca wymagała planowania wieloetapowego oraz społecznego uczenia się rzemiosła.",
      "Drugi fundamentalny przełom przyniosło opanowanie ognia między 1,5 miliona a 790 tysiącami lat temu (stanowiska Wonderwerk w RPA i Geszer Benot Ja’akow w Lewancie). Termiczna obróbka mięsa i bulw radykalnie zwiększyła przyswajalność kalorii, co według hipotezy „kosztownej tkanki” umożliwiło skrócenie układu pokarmowego i energetyczne utrzymanie znacznie większego mózgu.",
      "Między około 45 000 a 40 000 p.n.e. rozwinęła się wczesna sztuka naskalna — od figuratywnych malowideł na wyspie Sulawesi i szablonów dłoni w El Castillo, przez jaskinię Chauvet (ok. 32 000 p.n.e.), aż po późnomagdaleńskie polichromie Lascaux (ok. 17 000–15 000 p.n.e.) i Altamiry (ok. 14 000 p.n.e.). Kościane igły z uszkiem, harpuny, miotacze oszczepów (atlatl) oraz flety z kości ptaków pokazują splot techniki przetrwania ze światem symbolicznym.",
      "Około 10 000 p.n.e. w Żyznym Półksiężycu — a niezależnie także w dolinach Jangcy i Żółtej Rzeki, Mezoameryce oraz Nowej Gwinei — rozpoczęła się rewolucja neolityczna. Udomowienie pszenicy, jęczmienia, kóz i owiec zastąpiło gospodarkę łowiecko-zbieracką stałym osadnictwem. W anatolijskim Çatalhöyük (ok. 7400–6200 p.n.e.) tysiące ludzi mieszkało w zwartej zabudowie ceglanej, obrabiając obsydian, len i glinę.",
      "Na ziemiach polskich znakomitym pomnikiem neolitycznej inżynierii są kopalnie krzemienia pasiastego w Krzemionkach Opatowskich (ok. 3900–1600 p.n.e., lista UNESCO). Górnicy schodzili tam szybami na głębokość dziewięciu metrów, drążyli podziemne komory eksploatacyjne z filarami oporowymi i wymuszoną wentylacją kominową, a wygładzone siekiery rozprowadzali w promieniu ponad sześciuset kilometrów.",
    ],
    events: [
      {
        year: "3 300 000 p.n.e.",
        sortYear: -3300000,
        title: "Pierwsze narzędzia kamienne w Lomekwi 3",
        description:
          "Nad jeziorem Turkana w Kenii powstają najstarsze znane rdzenie i odłupki kamienne wytworzone techniką kowadłową jeszcze przed narodzinami rodzaju Homo.",
        type: "success",
      },
      {
        year: "ok. 1 500 000 – 790 000 p.n.e.",
        sortYear: -1500000,
        title: "Kontrolowane użycie ognia",
        description:
          "Ślady palenisk w jaskini Wonderwerk i Geszer Benot Ja’akow potwierdzają podtrzymywanie żaru, pieczenie pożywienia i organizację przestrzeni wokół ogniska.",
        type: "success",
      },
      {
        year: "ok. 72 000 p.n.e.",
        sortYear: -72000,
        title: "Supererupcja wulkanu Toba na Sumatrze",
        description:
          "Najpotężniejsza erupcja czwartorzędu. Dawna hipoteza „wąskiego gardła genetycznego” (~10 000 ocalałych ludzi) jest dziś kwestionowana przez znaleziska ciągłości narzędzi kamiennych w Indiach i Afryce.",
        type: "neutral",
      },
      {
        year: "ok. 43 500 – 14 000 p.n.e.",
        sortYear: -43500,
        title: "Techniki barwnikowe i sztuka jaskiniowa",
        description:
          "Od najstarszych wizerunków na Sulawesi (~43 500 p.n.e.) po Chauvet (~32 000 p.n.e.) oraz magdaleńskie Lascaux (~17 000–15 000 p.n.e.) — opracowanie spoiw mineralnych, rusztowań i lampek tłuszczowych.",
        type: "success",
      },
      {
        year: "ok. 10 000 p.n.e.",
        sortYear: -10000,
        title: "Rewolucja neolityczna w Żyznym Półksiężycu",
        description:
          "Domestykacja zbóż i zwierząt hodowlanych prowadzi do nadwyżek żywności, trwałej architektury, specjalizacji rzemiosł, ale i nowych chorób odzwierzęcych.",
        type: "success",
      },
      {
        year: "ok. 3900 p.n.e.",
        sortYear: -3900,
        title: "Górnictwo głębinowe w Krzemionkach Opatowskich",
        description:
          "Ponad 4000 szybów kopalnianych na Przedgórzu Iłżeckim: komorowa eksploatacja krzemienia pasiastego, filary ochronne i dalekosiężna dystrybucja siekier w Europie Środkowej.",
        type: "success",
        polishTrace: true,
      },
      {
        year: "ok. 3500 p.n.e.",
        sortYear: -3500,
        title: "Koło garncarskie i pierwsze wozy na osiach",
        description:
          "W Mezopotamii i Europie Środkowo-Wschodniej (m.in. wizerunek wozu na wazie z Bronocic ok. 3500–3350 p.n.e.) koło rewolucjonizuje ceramikę oraz transport lądowy.",
        type: "success",
        polishTrace: true,
      },
    ],
    stats: [
      { number: "3,3 mln", label: "lat udokumentowanej obróbki kamienia" },
      { number: "~790 tys.", label: "lat pewnych palenisk (Geszer Benot Ja’akow)" },
      { number: "4000+", label: "szybów neolitycznych w Krzemionkach" },
      { number: "~3500 p.n.e.", label: "waza z Bronocic — najstarszy rysunek wozu" },
    ],
    inventions: [
      {
        id: "narzedzia-kamienne",
        name: "Narzędzia kamienne i technika odłupkowa",
        date: "ok. 3 300 000 p.n.e.",
        desc: "Od prostych otoczaków z Lomekwi 3 i wąwozu Olduvai, przez symetryczne pięściaki aszelskie, aż po wyrafinowaną metodę lewaluaską i mikrolity osadzane w drzewcach za pomocą dziegciu brzozowego — pierwszego syntetycznego kleju w dziejach.",
        impact:
          "Zastąpiły kły i pazury wyspecjalizowanym zestawem ostrzy, skrobaczy i wierteł, otwierając hominidom nowe nisze ekologiczne od sawanny po strefę subarktyczną.",
      },
      {
        id: "ogien",
        name: "Kontrola ognia i obróbka cieplna",
        date: "ok. 1 500 000 – 790 000 p.n.e.",
        desc: "Homo erectus nauczył się podtrzymywać i przenosić płomień, a późniejsze gatunki — niecić iskrę krzemieniem z pirytem oraz tarciem drewna. Ogień służył nie tylko do pieczenia żywności, lecz także do hartowania drewnianych włóczni i kontrolowanego wygrzewania krzemienia.",
        impact:
          "Wydłużył aktywną dobę człowieka poza zachód słońca, zapewnił ochronę przed drapieżnikami i stworzył wieczorne ognisko jako przestrzeń rozwoju języka oraz przekazu ustnego.",
      },
      {
        id: "ceramika",
        name: "Ceramika naczyniowa",
        date: "ok. 18 000 p.n.e.",
        desc: "Najstarsze znane naczynia gliniane pochodzą z jaskini Xianrendong w południowych Chinach (~20 000 lat temu), jeszcze sprzed narodzin rolnictwa. Wypał w temperaturze 600–900°C powodował nieodwracalną przemianę chemiczną plastycznego iłu w twardy czerep.",
        impact:
          "Umożliwiła gotowanie zup i kasz, fermentację napojów oraz szczelne przechowywanie ziarna z dala od gryzoni i wilgoci.",
      },
      {
        id: "rolnictwo",
        name: "Rolnictwo i irygacja wczesnoneolityczna",
        date: "ok. 10 000 p.n.e.",
        desc: "Świadoma selekcja nieosypujących się kłosów pszenicy płaskurki i samopszy w Lewancie, a następnie uprawa ryżu w Chinach i kukurydzy w Meksyku. Towarzyszyły jej sierpy z wkładkami krzemiennymi, żarna kamienne oraz spichlerze.",
        impact:
          "Zwiększyła gęstość zaludnienia o rząd wielkości i umożliwiła utrzymanie warstw nieprodukujących bezpośrednio żywności: rzemieślników, administratorów i uczonych.",
      },
      {
        id: "tkactwo",
        name: "Przędzalnictwo i krosno pionowe",
        date: "ok. 8000 p.n.e.",
        desc: "Skręcanie włókien lnu, konopi, a później wełny owczej za pomocą wrzeciona z glinianym przęślikiem oraz przeplatanie osnowy i wątku na krośnie ciężarkowym (potwierdzone m.in. w Çatalhöyük i osadach kultury pucharów lejkowatych).",
        impact:
          "Zastąpiło ciężkie skóry lekką, warstwową odzieżą tkaną, przyspieszyło ekspansję ludzkości w chłodnych strefach klimatycznych i stworzyło jeden z najstarszych towarów handlowych.",
      },
      {
        id: "kolo-i-bronocice",
        name: "Koło, oś i wóz czterokołowy (Bronocice)",
        date: "ok. 3500 p.n.e.",
        desc: "Po zastosowaniu tarczy obrotowej w garncarstwie mezopotamskim pojawiło się połączenie koła tarczowego z osią pod skrzynią ładunkową. Na glinianej wazie z Bronocic pod Pińczowem (ok. 3500–3350 p.n.e.) zachował się jeden z najstarszych na świecie rysunków wozu czterokołowego z dyszlem dla zaprzęgu wołów.",
        impact:
          "Zredukowało tarcie toczne, wielokrotnie zwiększając masę ładunków przewożonych drogą lądową, i stało się geometryczną podstawą całej późniejszej mechaniki obrotowej.",
        polishTrace: true,
      },
      {
        id: "gornictwo-krzemionki",
        name: "Podziemne górnictwo krzemienia (Krzemionki)",
        date: "ok. 3900–1600 p.n.e.",
        desc: "Kompleks kopalń na Przedgórzu Iłżeckim obejmował szyby jamowe, niszowe i filarowo-komorowe kute kilofami z poroża jelenia i kamienia. Górnicy wykorzystywali naturalny ciąg termiczny między szybami do przewietrzania przodków roboczych.",
        impact:
          "Dowodzi istnienia wyspecjalizowanej inżynierii górniczej i dalekosiężnych sieci wymiany surowcowej na ziemiach polskich tysiące lat przed epoką żelaza.",
        polishTrace: true,
      },
    ],
    editorialNotes: [
      {
        id: "cave-art",
        badge: "Przypis redakcji Świadka Dziejów · Chronologia sztuki naskalnej",
        body: "Łączenie daty ~40 000 p.n.e. bezpośrednio z Lascaux i Altamirą to częsty skrót popularnonaukowy: między najstarszą sztuką figuratywną Sulawesi (~45 500 lat temu) oraz szablonami z El Castillo (>40 800 lat temu) a magdaleńskimi malowidłami Lascaux (~17 000–15 000 p.n.e.) i Altamiry (~14 000 p.n.e.) upłynęło ponad dwadzieścia pięć tysiącleci doskonalenia pigmentów i spoiw.",
        sources: "M. Aubert et al., Science Advances (2021); A. W. G. Pike et al., Science (2012); A. Quiles et al., PNAS (2016).",
      },
      {
        id: "toba",
        badge: "Przypis redakcji Świadka Dziejów · Sporna hipoteza naukowa",
        body: "Hipoteza wąskiego gardła genetycznego sformułowana przez S. H. Ambrose’a w 1998 r. (spadek populacji Homo sapiens do kilku–kilkunastu tysięcy osobników po zimie wulkanicznej Toba ok. 74 000 lat temu) jest współcześnie silnie podważana. Zespoły narzędzi kamiennych sprzed i znad warstwy popiołów Toba w Indiach (Dhaba, Jwalapuram) oraz w RPA (Pinnacle Point) wskazują na ciągłość osadniczą i elastyczność adaptacyjną ludzi.",
        sources: "S. H. Ambrose, Journal of Human Evolution (1998); M. Petraglia et al., Science (2007); C. Clarkson et al., Nature Communications (2020).",
      },
    ],
    bibliography: [
      {
        citation: "Harmand, S. et al. (2015). 3.3-million-year-old stone tools from Lomekwi 3, West Turkana, Kenya. Nature, 521, 310–315.",
        url: "https://www.nature.com/articles/nature14464",
      },
      {
        citation: "Wrangham, R. (2009). Catching Fire: How Cooking Made Us Human. Basic Books.",
      },
      {
        citation: "Kruk, J., Milisauskas, S. (1999). Rozkwit i upadek społeczeństw rolniczych neolitu. Instytut Archeologii i Etnologii PAN (badania wazy z Bronocic).",
      },
      {
        citation: "Bąbel, J. T. (2015). Krzemionki Opatowskie. Monument prahistorii Europy. Muzeum Historyczno-Archeologiczne w Ostrowcu Świętokrzyskim.",
      },
    ],
    videos: [],
    crossLinks: [
      {
        href: "/artykuly-historyczne/biskupin-nie-byl-praslowianska-stolica",
        title: "Biskupin nie był prasłowiańską stolicą. Co naprawdę mówią słoje drewna?",
        kind: "article",
        badge: "Artykuł źródłowy",
      },
      {
        href: "/warsztat-historyczny",
        title: "Warsztat historyczny — jak archeologia oddziela dowód od hipotezy",
        kind: "workshop",
        badge: "Ćwiczenie ze źródłami",
      },
    ],
    faq: [
      {
        question: "Gdzie i kiedy powstały najstarsze znane narzędzia kamienne?",
        answer:
          "Najstarsze znane narzędzia odkryto na stanowisku Lomekwi 3 nad jeziorem Turkana w Kenii i wydatowano na ok. 3,3 miliona lat p.n.e. Powstały jeszcze przed wyodrębnieniem się rodzaju Homo.",
      },
      {
        question: "Dlaczego waza z Bronocic i Krzemionki Opatowskie są ważne w historii techniki?",
        answer:
          "Waza z Bronocic (ok. 3500–3350 p.n.e.) zawiera jeden z najstarszych na świecie rysunków wozu czterokołowego, a neolityczne kopalnie w Krzemionkach Opatowskich (ok. 3900–1600 p.n.e.) dokumentują zaawansowane górnictwo filarowo-komorowe z przewietrzaniem szybów.",
      },
      {
        question: "Czy malowidła w Lascaux mają 40 tysięcy lat?",
        answer:
          "Nie. Na ok. 45 000–40 000 p.n.e. datuje się wczesną sztukę naskalną na wyspie Sulawesi i w jaskini El Castillo, natomiast polichromie z Lascaux pochodzą z kultury magdaleńskiej ok. 17 000–15 000 p.n.e.",
      },
    ],
  },
  {
    id: "ancient",
    slug: "starozytne-cywilizacje",
    index: 2,
    numLabel: "02",
    title: "Starożytne Cywilizacje",
    shortTitle: "Starożytność",
    yearRange: "3000 p.n.e. – 500 n.e.",
    subtitle: "Pismo, brąz, żelazo i monumentalna inżynieria wielkich imperiów",
    seoTitle: "Starożytne Cywilizacje (3000 p.n.e. – 500 n.e.) — Pismo, akwedukty, Antikythera i Biskupin | Świadek Dziejów",
    seoDescription:
      "Pismo klinowe Sumerów, Wielka Piramida, inżynieria grodu w Biskupinie (738 p.n.e.), akwedukty i beton rzymski, Mechanizm z Antykithery oraz prawda o Bibliotece Aleksandryjskiej.",
    ambientEffect: null,
    imageWebp: "/historia-technologii/images/epochs/ancient.webp",
    imageAlt: "Starożytna architektura kamienna i przyrządy pomiarowe świata śródziemnomorskiego",
    ogImage: "/historia-technologii/images/og/starozytne-cywilizacje.jpg",
    description:
      "Od tabliczek księgowych z Uruk i piramid Starego Państwa po samonaprawiający się beton Rzymu i przekładnie z Antykithery — starożytność przekształciła rzemiosło w skodyfikowaną wiedzę matematyczną, hydrauliczną i metalurgiczną.",
    pullQuote: {
      text: "Wynalezienie pisma uwolniło technikę z uwięzi ludzkiej pamięci: odtąd receptura wytopu brązu, pomiar wylewów Nilu i dowód geometryczny mogły przetrwać śmierć swojego twórcy.",
      attribution: "Dzieje piśmiennictwa i nauki starożytnej",
    },
    content: [
      "Przełom między IV a III tysiącleciem p.n.e. w Mezopotamii i Egipcie przyniósł instytucję, bez której złożona inżynieria byłaby niemożliwa: pismo. Sumeryjski zapis klinowy w Uruk (ok. 3400–3200 p.n.e.) narodził się z rachunkowości świątynnej i magazynowej, nie z poezji. Pozwolił rejestrować przydziały zboża, wymiary kanałów irygacyjnych i tablice astronomiczne ponad pokoleniami.",
      "W Egipcie okresu IV dynastii organizacja logistyczna państwa osiągnęła skalę widoczną w Wielkiej Piramidzie Cheopsa w Gizie (ok. 2560 p.n.e.). Papirusy z Wadi al-Dżarf (dziennik inspektora Merera, odkryty w 2013 r.) potwierdziły, że dziesiątki tysięcy wykwalifikowanych robotników spławiały wapienne bloki z kamieniołomów w Tura siecią sztucznych kanałów i portów rzecznych z dokładnością geometryczną ułamka stopnia.",
      "Świat grecko-hellenistyczny połączył obserwację z dowodem dedukcyjnym. Archimedes z Syrakuz (III w. p.n.e.) sformułował prawa dźwigni i hydrostatyki, Ktesibios i Filon z Bizancjum rozwijali pneumatykę, a datowany na II–I w. p.n.e. Mechanizm z Antykithery — wyposażony w co najmniej 37 brązowych kół zębatych z przekładnią epicykliczną — obliczał cykle Metona i Sarosa, fazy Księżyca oraz terminy igrzysk panhelleńskich.",
      "Rzymianie uczynili z inżynierii fundament spójności terytorialnej: ponad 80 000 kilometrów bitych dróg kamiennych, jedenaście akweduktów stolicy o precyzyjnym spadku grawitacyjnym oraz opus caementicium — beton wiążący pod wodą dzięki pucolanie wulkanicznej i reaktywnym grudkom wapna, z którego wzniesiono port w Cezarei oraz niezbrojoną kopułę Panteonu o średnicy 43,3 metra.",
      "Równolegle w Azji kształtowały się filary przyszłej cywilizacji globalnej: w Chinach dynastii Han udoskonalono wytop żeliwa w piecach dmuchowych i wytwarzanie papieru czerpanego (Cai Lun, ok. 105 n.e.), w Persji budowano podziemne kanały nawadniające (kanaty) minimalizujące parowanie wody na pustyni, a uczeni indyjscy stworzyli dziesiętny system pozycyjny z symbolem zera.",
      "Także poza światem śródziemnomorskim powstawały zaawansowane założenia inżynieryjne epoki żelaza. Zimą 738/737 r. p.n.e. — co z roczną precyzją ustaliła dendrochronologia drewna dębowego — społeczność kultury łużyckiej wzniosła na wyspie Jeziora Biskupińskiego regularną osadę obronną ze 106 jednakowymi domostwami w trzynastu równoległych rzędach, moszczonymi drewnem ulicami i falochronem z ukośnie wbitych pali.",
    ],
    events: [
      {
        year: "ok. 3400–3200 p.n.e.",
        sortYear: -3400,
        title: "Narodziny pisma klinowego w Sumerze",
        description:
          "Tabliczki z Uruk utrwalają rachunki gospodarcze, miary powierzchni i spisy zawodów — początek zewnętrznej pamięci informacyjnej ludzkości.",
        type: "success",
      },
      {
        year: "ok. 2560 p.n.e.",
        sortYear: -2560,
        title: "Budowa Wielkiej Piramidy w Gizie",
        description:
          "Około 2,3 mln bloków wapiennych i granitowych (pierwotna wysokość 146,6 m) przetransportowanych drogą wodną i rampami przy użyciu miedzianych dłut, dolerytu i niwelacji wodnej.",
        type: "success",
      },
      {
        year: "738/737 p.n.e.",
        sortYear: -738,
        title: "Budowa ufortyfikowanej osady w Biskupinie",
        description:
          "Planowe założenie urbanistyczne epoki żelaza na Pałukach: wał skrzyniowy z dębu i ziemi, falochron przeciwlodowy oraz powtarzalna zabudowa sumikowo-łątkowa.",
        type: "success",
        polishTrace: true,
        relatedHref: "/artykuly-historyczne/biskupin-nie-byl-praslowianska-stolica",
        relatedLabel: "Przeczytaj analizę dendrochronologiczną Biskupina",
      },
      {
        year: "312 p.n.e.",
        sortYear: -312,
        title: "Aqua Appia — pierwszy akwedukt Rzymu",
        description:
          "Cenzor Appiusz Klaudiusz Ślepy inicjuje budowę 16-kilometrowego wodociągu podziemnego oraz drogi Via Appia, otwierając złoty wiek rzymskiej infrastruktury publicznej.",
        type: "success",
      },
      {
        year: "ok. 250 p.n.e.",
        sortYear: -250,
        title: "Archimedes z Syrakuz i matematyczne podstawy statyki",
        description:
          "Sformułowanie prawa wyporu, teorii dźwigni, wielokrążków oraz zastosowanie podnośnika ślimakowego (śruby wodnej) w nawadnianiu i odwadnianiu kopalń.",
        type: "success",
      },
      {
        year: "ok. 150–100 p.n.e.",
        sortYear: -150,
        title: "Mechanizm z Antykithery",
        description:
          "Hellenistyczny kalkulator astronomiczny z brązu modelujący nierównomierny ruch Księżyca i cykle zaćmień za pomocą precyzyjnych przekładni zębatych.",
        type: "success",
      },
      {
        year: "48 p.n.e. – IV w. n.e.",
        sortYear: -48,
        title: "Pożar portu w Aleksandrii i stopniowy zmierzch Biblioteki",
        description:
          "Wbrew legendzie o jednorazowej zagładzie zwojów w 48 r. p.n.e. utrata księgozbioru aleksandryjskiego była wielowiekowym procesem wojen, cięć mecenatu i rozpadu kopiowania rękopisów.",
        type: "failure",
      },
    ],
    stats: [
      { number: "~2,3 mln", label: "bloków kamiennych Wielkiej Piramidy" },
      { number: "80 000+", label: "km utwardzonych dróg rzymskich" },
      { number: "37", label: "zachowanych kół zębatych z Antykithery" },
      { number: "738 p.n.e.", label: "roczna data ścięcia dębów w Biskupinie" },
    ],
    inventions: [
      {
        id: "pismo-i-rachuba",
        name: "Pismo klinowe i systemy miar",
        date: "ok. 3400 p.n.e.",
        desc: "Od glinianych liczmanów (tokenów) zamykanych w bullach po odciski trzcinowego rylca w mokrej glinie Sumeru oraz pismo hieroglificzne i alfabety fenicko-greckie. Równolegle Babilończycy rozwinęli sześćdziesiątkowy system pozycyjny, po którym dziedziczymy podział godziny i kąta pełnego.",
        impact:
          "Stworzyło administrację państwową, skodyfikowane prawo (Kodeks Ur-Nammu i Hammurabiego) oraz kumulatywną astronomię i matematykę.",
      },
      {
        id: "papirus",
        name: "Papirus i organizacja archiwów",
        date: "ok. 3000 p.n.e.",
        desc: "Egipcjanie rozcinali rdzeń cibory papirusowej (Cyperus papyrus) na cienkie paski, układali je w dwie prostopadłe warstwy, moczyli w wodzie nilowej, prasowali i gładzili. Najdłuższy zachowany zwój — Wielki Papirus Harrisa I z czasów Ramzesa IV (obecnie w British Museum) — mierzy 41 metrów długości.",
        impact:
          "Lekki, elastyczny nośnik zastąpił ciężkie tabliczki gliniane w całym basenie Morza Śródziemnego na ponad trzy tysiąclecia, aż po upowszechnienie pergaminowych kodeksów i papieru.",
      },
      {
        id: "szklo",
        name: "Wytop i wydmuchiwanie szkła",
        date: "ok. 2500 / 50 p.n.e.",
        desc: "Początkowo wytwarzane w Mezopotamii i Egipcie jako barwne paciorki i naczynia formowane na rdzeniu z piasku kwarcowego, sody i wapna. Przełom przyniosło wynalezienie piszczeli szklarskiej w Syrii i Palestynie ok. połowy I w. p.n.e., pozwalające wydmuchiwać cienkościenne naczynia w kilka minut.",
        impact:
          "Przekształciło szkło z dobra luksusowego w powszechny materiał laboratoryjny, okienny i optyczny — daleki przodek średniowiecznych soczewek, mikroskopów i teleskopów.",
      },
      {
        id: "inzynieria-biskupina",
        name: "Konstrukcja sumikowo-łątkowa i falochron (Biskupin)",
        date: "738/737 p.n.e.",
        desc: "Budowniczowie grodu kultury łużyckiej zastosowali znormalizowane moduły ciesielskie bez użycia ani jednego gwoździa: pionowe słupy dębowe z wyżłobionymi pazami (łątki), w które wsuwano poziome bierwiona (sumiki), otoczone 460-metrowym wałem skrzyniowym i falochronem z tysięcy ukośnych pali chroniących brzeg przed naporem kry.",
        impact:
          "Pokazuje wysoki poziom standaryzacji ciesielskiej, hydrotechniki i planowania przestrzennego w Europie Środkowej we wczesnej epoce żelaza.",
        polishTrace: true,
      },
      {
        id: "akwedukty-rzymskie",
        name: "Akwedukty i syfony ciśnieniowe",
        date: "312 p.n.e. – III w. n.e.",
        desc: "Rzymscy inżynierowie (opisani przez Witruwiusza i Sekstusa Juliusza Frontinusa w traktacie De aquaeductu) prowadzili wodę na dystansach dziesiątek kilometrów ze średnim spadkiem rzędu 15–30 cm na kilometr, pokonując głębokie doliny arkadami lub ołowiano-ceramicznymi syfonami odwróconymi.",
        impact:
          "Zapewniły milionowej metropolii stały dopływ czystej wody pitnej, zasilanie łaźni publicznych, szaletów spłukiwanych i młynów wodnych (jak wielki zespół 16 kół w Barbegal w Galii).",
      },
      {
        id: "beton-rzymski",
        name: "Beton rzymski (opus caementicium)",
        date: "ok. III w. p.n.e.",
        desc: "Mieszanina popiołu wulkanicznego z okolic Pozzuoli, kruszywa oraz wapna palonego mieszanego „na gorąco” (hot mixing). Analizy spektroskopowe MIT z 2023 r. wykazały, że niedogaszone wtrącenia wapienne w kontakcie z wodą deszczową rozpuszczają się i krystalizują w pęknięciach, zabliźniając uszkodzenia.",
        impact:
          "Pozwolił wznosić falochrony twardniejące w wodzie morskiej oraz gigantyczne sklepienia monolityczne z Panteonem (ok. 125 n.e.) na czele, które przetrwały prawie dwa tysiące lat.",
      },
      {
        id: "mechanizm-z-antykithery",
        name: "Mechanizm z Antykithery",
        date: "ok. 150–100 p.n.e.",
        desc: "Wydobyty w 1901 r. z wraku rzymskiego statku handlowego u wybrzeży wyspy Antykithera i zbadany tomografią rentgenowską w XXI w. Złożony układ co najmniej 37 trójkątnie uzębionych kół z brązu z tarczami kalendarzowymi i wskazówkami astronomicznymi.",
        impact:
          "Udowodnił, że greccy mechanicy epoki hellenistycznej opanowali przekładnie różnicowe i modelowanie mechaniczne zjawisk okresowych na poziomie nieosiągalnym ponownie aż do zegarów astronomicznych XIV wieku.",
      },
    ],
    editorialNotes: [
      {
        id: "alexandria",
        badge: "Przypis redakcji Świadka Dziejów · Weryfikacja mitu historiograficznego",
        body: "Przekazy Plutarcha, Seneki i Kasjusza Diona potwierdzają pożar magazynów portowych podczas wojny aleksandryjskiej Cezara w 48 r. p.n.e., jednak aleksandryjskie Muzeum i księgozbiór działały nadal w epoce rzymskiej (korzystał z nich m.in. geograf Strabon). Rzeczywisty zanik zbiorów wynikał z utraty mecenatu państwowego, zniszczenia dzielnicy Bruchejon za Aureliana w III w. n.e. oraz przemian końca IV w. n.e.",
        sources: "R. S. Bagnall, Alexandria: Library of Dreams, Proc. Amer. Phil. Soc. 146/4 (2002); L. Canfora, Zaginiona biblioteka (1986).",
      },
    ],
    bibliography: [
      {
        citation: "Freeth, T. et al. (2006). Decoding the ancient Greek astronomical calculator known as the Antikythera Mechanism. Nature, 444, 587–591.",
        url: "https://www.nature.com/articles/nature05357",
      },
      {
        citation: "Seymour, L. M. et al. (2023). Hot mixing: Mechanistic insights into the durability of ancient Roman concrete. Science Advances, 9(1).",
        url: "https://www.science.org/doi/10.1126/sciadv.add1602",
      },
      {
        citation: "Bagnall, R. S. (2002). Alexandria: Library of Dreams. Proceedings of the American Philosophical Society, 146(4), 348–362.",
      },
      {
        citation: "Ważny, T. (2009). Dendrochronologia drewna biskupińskiego. W: Biskupin… i co dalej?, Muzeum Archeologiczne w Biskupinie.",
      },
    ],
    videos: [
      {
        youtubeId: "ezR46U5X3jA",
        title: "Jak wyglądało życie w Polsce 2700 lat temu? (Biskupin)",
        caption: "Film Świadka Dziejów: osada obronna kultury łużyckiej w Biskupinie i metody datowania drewna (738 p.n.e.).",
        durationIso: "PT2M21S",
      },
    ],
    crossLinks: [
      {
        href: "/artykuly-historyczne/biskupin-nie-byl-praslowianska-stolica",
        title: "Biskupin nie był prasłowiańską stolicą — artykuł źródłowy",
        kind: "article",
        badge: "Esej historyczny",
      },
      {
        href: "/historia-polski/przed-chrztem/",
        title: "Ziemie polskie przed chrztem — Rozdział 01 Historii Polski",
        kind: "chapter",
        badge: "Historia Polski",
      },
      {
        href: "/warsztat-historyczny",
        title: "Warsztat historyczny: analiza dowodów na przykładzie Biskupina",
        kind: "workshop",
        badge: "Warsztat",
      },
    ],
    faq: [
      {
        question: "Czym był Mechanizm z Antykithery i ile miał kół zębatych?",
        answer:
          "Mechanizm z Antykithery (ok. 150–100 p.n.e.) to hellenistyczny przyrząd astronomiczny z brązu zawierający co najmniej 37 precyzyjnych kół zębatych, służący do wyznaczania pozycji Słońca i Księżyca, przewidywania zaćmień oraz odliczania czteroletnich cykli igrzysk.",
      },
      {
        question: "Czy Juliusz Cezar doszczętnie spalił Bibliotekę Aleksandryjską w 48 r. p.n.e.?",
        answer:
          "Nie. Ogień wzniecony w porcie aleksandryjskim w 48 r. p.n.e. strawił składy nadbrzeżne ze zwojami, natomiast samo Muzeum i Biblioteka funkcjonowały jeszcze w pierwszych wiekach cesarstwa rzymskiego, ulegając stopniowej degradacji aż po III–IV w. n.e.",
      },
      {
        question: "Dlaczego beton rzymski przetrwał dłużej niż współczesny żelbet?",
        answer:
          "Brak stalowego zbrojenia eliminuje korozję rozsadzającą beton od środka, a dodatek pucolany wulkanicznej i mieszanie z niegaszonym wapnem (hot mixing) sprawiają, że woda wnikająca w mikropęknięcia wytrąca wtórny węglan wapnia i zasklepia rysy.",
      },
    ],
  },
  {
    id: "medieval",
    slug: "sredniowiecze-i-renesans",
    index: 3,
    numLabel: "03",
    title: "Średniowiecze i Renesans",
    shortTitle: "Średniowiecze",
    yearRange: "500 – 1700",
    subtitle: "Ciągłość innowacji — od młynów, zegarów i uniwersytetów po prasę Gutenberga i rewolucję naukową",
    seoTitle: "Średniowiecze i Renesans (500–1700) — Druk Gutenberga, młyny, Kopernik i Poczta Królewska | Świadek Dziejów",
    seoDescription:
      "Prawdziwa historia techniki średniowiecza i renesansu: Złoty Wiek Islamu, chiński proch i kompas, młyny wodne, zegar mechaniczny, prasa Gutenberga, Kopernik, Poczta 1558 i teleskop.",
    ambientEffect: "ink",
    imageWebp: "/historia-technologii/images/epochs/medieval.webp",
    imageAlt: "Warsztat drukarski epoki Jana Gutenberga z drewnianą prasą śrubową i kasetami czcionek",
    ogImage: "/historia-technologii/images/og/sredniowiecze-i-renesans.jpg",
    description:
      "Wbrew renesansowemu stereotypowi „wieków ciemnych” średniowiecze dokonało przełomu energetycznego i instytucjonalnego, a druk ruchomą czcionką, nawigacja oceaniczna oraz heliocentryzm Kopernika otworzyły nowożytną naukę.",
    pullQuote: {
      text: "Prasa z Moguncji nie była tylko nowym narzędziem rzemieślnika — była pierwszym w dziejach Europy wzmacniaczem informacji, którego żaden cenzor ani monarcha nie zdołał już zatrzymać.",
      attribution: "Rewolucja typograficzna XV wieku",
    },
    content: [
      "Określenie średniowiecza mianem „wieków ciemnych” powstało jako polemiczne hasło humanistów XIV–XVIII stulecia, nie zaś opis dziejów techniki. W rzeczywistości między VI a XIV wiekiem łacińska Europa pokryła rzeki dziesiątkami tysięcy młynów wodnych z wałem krzywkowym (w samym angielskim Domesday Book z 1086 r. spisano ich 5624), wprowadziła pług koleśny z odkładnicą, chomąto końskie, wiatraki, okulary (~1286) i mechaniczny zegar wieżowy z wychwytem (~1280).",
      "Decydującym pomostem cywilizacyjnym był Złoty Wiek świata arabsko-muzułmańskiego (VIII–XIV w.) oraz innowacje Chin dynastii Tang i Song. W Bagdadzie, Kairze i Kordobie uczeni tacy jak Al-Chwarizmi (algebra i cyfry indyjsko-arabskie), Ibn al-Hajsam (optyka eksperymentalna w Księdze optyki z ok. 1021 r.) czy Al-Dżazari (automaty wodne i mechanizmy korbowe) krytycznie rozwinęli dziedzictwo greckie, przekazywane następnie łacińskiej Europie przez ośrodki tłumaczeniowe w Toledo i na Sycylii. Z Chin napłynęły zaś papier, proch dymny, druk czcionkowy Bi Shenga (~1040) oraz kompas magnetyczny.",
      "Około 1440–1450 roku w Moguncji Jan Gutenberg połączył w jeden spójny system procesowy metalurgiczny aparat do odlewania czcionek ze stopu ołowiu, cyny i antymonu, gęstą farbę pokostową oraz zmodyfikowaną prasę śrubową. Do 1500 roku europejskie oficyny wytłoczyły miliony inkunabułów — w tym pierwsze druki krakowskie Kaspera Straubego z lat 1473–1477 — radykalnie obniżając koszt książki.",
      "Nowe przyrządy nawigacyjne (busola, astrolabium morskie, laska Jakuba) i poszycie karawel pozwoliły żeglarzom portugalskim i hiszpańskim opłynąć Afrykę (Vasco da Gama, 1497–1498) i dotrzeć do Ameryki (Krzysztof Kolumb, 1492). Sieć handlu oceanicznego scaliła gospodarkę globu, przynosząc równocześnie kolonialną przemoc, transatlantycki handel niewolnikami i katastrofę epidemiczną rdzennych społeczeństw.",
      "Równolegle Rzeczpospolita XVI wieku budowała nowoczesną infrastrukturę informacyjną i naukową. W 1543 roku norymberskie wydanie „De revolutionibus orbium coelestium” kanonika warmińskiego Mikołaja Kopernika zburzyło ptolemejski geocentryzm, a 18 października 1558 roku król Zygmunt II August ustanowił stałą Pocztę Królewską na trasie Kraków–Wiedeń–Wenecja z rozstawnymi końmi, skracającą obieg listów dyplomatycznych i kupieckich do niespełna dziesięciu dni.",
      "Gdy w październiku 1608 roku holenderski optyk Hans Lippershey wystąpił w Hadze o przywilej na lunetę (odrzucony przez Stany Generalne z uwagi na łatwość skopiowania przyrządu), wieść dotarła w ciągu miesięcy do Padwy. W 1609 roku Galileusz zbudował własny teleskop o dwudziestokrotnym powiększeniu, dostrzegając góry na Księżycu, fazy Wenus i cztery księżyce Jowisza — eksperymentalny fundament rewolucji naukowej.",
    ],
    events: [
      {
        year: "ok. 850",
        sortYear: 850,
        title: "Pierwsze receptury prochu dymnego w Chinach",
        description:
          "Taoistyczne traktaty epoki Tang opisują palną mieszaninę saletry potasowej, siarki i węgla drzewnego (huǒyào), wykorzystaną wkrótce w lancach ogniowych, rakietach i artylerii.",
        type: "neutral",
      },
      {
        year: "ok. 1040",
        sortYear: 1040,
        title: "Ruchoma czcionka ceramiczna Bi Shenga",
        description:
          "Chiński rzemieślnik Bi Sheng składa teksty z wypalanych glinianych znaków osadzanych w żywicy (opisanych przez Shen Kuo w 1088 r.) cztery stulecia przed Gutenbergiem.",
        type: "success",
      },
      {
        year: "1346–1353",
        sortYear: 1346,
        title: "Pandemia Czarnej Śmierci w Eurazji",
        description:
          "Dżuma pochłania od 30 do 50% ludności Europy; dotkliwy niedobór rąk do pracy wymusza mechanizację rzemiosł, wyższe płace realne i wzrost popytu na techniki oszczędzające pracę.",
        type: "failure",
      },
      {
        year: "ok. 1440–1455",
        sortYear: 1440,
        title: "Prasa drukarska i 42-wierszowa Biblia Gutenberga",
        description:
          "Jan Gutenberg tworzy powtarzalną matrycę odlewniczą czcionek metalowych i farby olejne, uruchamiając masową produkcję druku w Europie.",
        type: "success",
        relatedHref: "https://atlas.swiadek-dziejow.pl/?event=printing-press",
        relatedLabel: "Zobacz Moguncję w Atlasie Świata",
      },
      {
        year: "1492–1498",
        sortYear: 1492,
        title: "Oceaniczna nawigacja: Kolumb i Vasco da Gama",
        description:
          "Połączenie żagli rejowych i łacińskich, steru zawiasowego oraz tablic deklinacji słonecznej otwiera stałe szlaki transoceaniczne — wraz z ekspansją kolonialną.",
        type: "neutral",
      },
      {
        year: "1543",
        sortYear: 1543,
        title: "Mikołaj Kopernik publikuje „De revolutionibus”",
        description:
          "Obserwacje prowadzone we Fromborku za pomocą trikwetrum i astrolabium prowadzą polskiego astronoma do matematycznego modelu układu heliocentrycznego.",
        type: "success",
        polishTrace: true,
        relatedHref: "/historia-polski/zloty-wiek/",
        relatedLabel: "Rozdział Złoty Wiek w Historii Polski",
      },
      {
        year: "1558",
        sortYear: 1558,
        title: "Poczta Królewska Zygmunta II Augusta (Kraków–Wenecja)",
        description:
          "Prospero Provana i Sebastian Montelupi organizują regularną sztafetę kurierską z rozstawnymi końmi łączącą Wawel z Wiedniem i Italią w stałym rytmie tygodniowym.",
        type: "success",
        polishTrace: true,
        relatedHref: "/artykuly-historyczne/pierwsza-stala-poczta-w-polsce-krakow-wieden-wenecja-1558-1562",
        relatedLabel: "Przeczytaj esej o Poczcie Królewskiej 1558",
      },
      {
        year: "1608–1610",
        sortYear: 1609,
        title: "Luneta niderlandzka i odkrycia teleskopowe Galileusza",
        description:
          "Po wniosku Hansa Lippersheya (1608) Galileusz szlifuje własne soczewki i publikuje w Sidereus Nuncius (1610) dowody obalające kosmologię arystotelesowską.",
        type: "success",
      },
    ],
    stats: [
      { number: "5624", label: "młyny wodne w samej Anglii już w 1086 r." },
      { number: "~180", label: "egzemplarzy 42-wierszowej Biblii Gutenberga" },
      { number: "~10 dni", label: "czas kuriera Poczty Królewskiej z Krakowa do Wenecji" },
      { number: "20×", label: "powiększenie lunety astronomicznej Galileusza (1609)" },
    ],
    inventions: [
      {
        id: "proch-i-artyleria",
        name: "Proch strzelniczy i machiny oblężnicze",
        date: "ok. 850 – XV w.",
        desc: "Zanim działa prochowe skruszyły średniowieczne mury (jak pod Konstantynopolem w 1453 r.), szczyt inżynierii mechanicznej stanowił trebusz przeciwwagowy wyrzucający stutonowe głazy dzięki energii potencjalnej skrzyni balastowej. Proch dymny z saletry, siarki i węgla stopniowo wyparł machiny neurobalistyczne i grawitacyjne.",
        impact:
          "Wymusił przebudowę zamków w nowożytne twierdze bastionowe (trace italienne), podniósł koszty prowadzenia wojny i wzmocnił scentralizowane monarchie kosztem rycerstwa feudalnego.",
      },
      {
        id: "kompas-morski",
        name: "Kompas magnetyczny i kartografia portolanowa",
        date: "XI–XIII w.",
        desc: "Zastosowanie namagnesowanej igły pływającej w wodzie opisane przez chińskiego uczonego Shen Kuo w 1088 r., udoskonalone w basenie Morza Śródziemnego (Amalfi, XIII w.) poprzez zamknięcie igły w suchej puszce z różą wiatrów i zawieszeniem Cardana.",
        impact:
          "Pozwolił prowadzić żeglugę w miesiącach zimowych i przy całkowitym zachmurzeniu, kładąc podwaliny pod precyzyjne mapy portolanowe i wyprawy transoceaniczne.",
      },
      {
        id: "zegar-mechaniczny",
        name: "Zegar mechaniczny z wychwytem szpindlowym",
        date: "ok. 1280",
        desc: "Zastąpienie zawodnych klepsydr wodnych (zamarzających zimą) ciężarem napędowym regulowanym rytmicznym wychwytem wrzecionowym z kolebnikiem (foliot). W XIV wieku zegary wieżowe — od Mediolanu i Salisbury po Wrocław i Kraków — wybiły świeckie, równe godziny przez cały rok.",
        impact:
          "Lewis Mumford uznał zegar, a nie maszynę parową, za kluczowy wynalazek nowoczesnej cywilizacji przemysłowej: zsynchronizował pracę miejską, handel i pomiary fizyczne.",
      },
      {
        id: "okulary",
        name: "Okulary korekcyjne",
        date: "ok. 1286",
        desc: "Wypracowane w północnych Włoszech (Piza, Wenecja/Murano) szlifowane soczewki wypukłe dla dalekowidzów, wzmiankowane w kazaniu Giordana da Pisy w 1306 r.; około połowy XV wieku uzupełnione o soczewki wklęsłe dla krótkowidzów (zamawiane masowo przez dwór Medyceuszy).",
        impact:
          "Wydłużyły aktywność zawodową uczonych, skrybów, zegarmistrzów i zecerów o kilkanaście–kilkadziesiąt lat oraz napędzały rzemiosło szlifierskie niezbędne do stworzenia mikroskopu i teleskopu.",
      },
      {
        id: "prasa-drukarska",
        name: "System drukarski Jana Gutenberga",
        date: "ok. 1440–1450",
        desc: "Istotą wynalazku z Moguncji był ręczny przyrząd odlewniczy (maszynka odlewnicza) pozwalający błyskawicznie odlewać tysiące identycznych czcionek o stałej wysokości ze stopu ołowiu, cyny i antymonu, w połączeniu z tłustą farbą drukarską i prasą śrubową.",
        impact:
          "Umożliwił standaryzację tekstów naukowych, map i tablic astronomicznych, przyspieszył Reformację oraz ukształtowanie literackich języków narodowych, w tym renesansowej polszczyzny.",
      },
      {
        id: "poczta-i-logistyka-informacji",
        name: "Sztafetowe sieci pocztowe (Poczta Królewska 1558)",
        date: "XVI w.",
        desc: "System stałych stacji przeprzęgowych organizowany w Europie przez ród Taxisów, a w Polsce od 18 X 1558 r. przez Prospera Provanę z polecenia Zygmunta II Augusta. Posłańcy zmieniali konie na wyznaczonych postojach, przewożąc zapieczętowane worki (wazy) z cedułami godzinowymi potwierdzającymi czas przejazdu.",
        impact:
          "Stworzył pierwszą publicznie dostępną, regularną sieć przesyłu informacji w Rzeczypospolitej, umożliwiając narodziny prasy drukowanej (jak krakowski „Merkuriusz Polski Ordynaryjny” z 1661 r.).",
        polishTrace: true,
      },
      {
        id: "teleskop",
        name: "Teleskop refrakcyjny i mikroskop złożony",
        date: "1590–1611",
        desc: "Zestawienie soczewki obiektywowej i okularowej w Niderlandach (Lippershey, Metius, Janssen), rozwinięte przez Galileusza (układ z soczewką rozpraszającą, 1609) i Jana Keplera (układ z dwiema soczewkami skupiającymi, 1611; w Gdańsku monumentalne teleskopy bezrurowe budował Jan Heweliusz).",
        impact:
          "Poszerzył ludzkie zmysły ku makrokosmosowi planet i mikrokosmosowi komórek (Robert Hooke, Antoni van Leeuwenhoek), czyniąc przyrząd pomiarowy sędzią teorii naukowych.",
        polishTrace: true,
      },
    ],
    editorialNotes: [
      {
        id: "medieval-continuity",
        badge: "Przypis redakcji Świadka Dziejów · Przeciw mitowi „wieków ciemnych”",
        body: "Ujmowanie lat 500–1500 jako technicznej próżni między antykiem a renesansem jest dziś odrzucane przez historyków techniki. Średniowieczna Europa dokonała mechanizacji pracy za pomocą kół wodnych i wiatraków, wykształciła korporację uniwersytecką (Bolonia, Paryż, Oksford, Kraków 1364), zegar mechaniczny oraz metalurgię wielkopiecową.",
        sources: "J. Gimpel, Rewolucja przemysłowa w średniowieczu (1975); L. White Jr., Medieval Technology and Social Change (1962).",
      },
      {
        id: "lippershey-patent",
        badge: "Przypis źródłowy · Dlaczego Lippershey nie dostał patentu w 1608 roku?",
        body: "Wbrew częstym uproszczeniom Hans Lippershey nie uzyskał patentu na teleskop: 2 października 1608 r. złożył wniosek do Stanów Generalnych Niderlandów, lecz urząd odmówił wyłączności, ponieważ niemal równocześnie podobne lunety zgłosili Jacob Metius i wytwórcy z Middelburga, a zasada dwóch soczewek w tubusie była zbyt łatwa do odtworzenia.",
        sources: "A. Van Helden, The Invention of the Telescope, Transactions of the American Philosophical Society 67/4 (1977).",
      },
    ],
    bibliography: [
      {
        citation: "Eisenstein, E. L. (1979). The Printing Press as an Agent of Change. Cambridge University Press.",
      },
      {
        citation: "White Jr., L. (1962). Medieval Technology and Social Change. Oxford University Press.",
      },
      {
        citation: "Kopernik, M. (1543). De revolutionibus orbium coelestium libri VI. Norymberga: Johannes Petreius.",
      },
      {
        citation: "Banaszak, M., Pańków, S. / Muzeum Poczty i Telekomunikacji we Wrocławiu — dokumenty fundacyjne Poczty Królewskiej Zygmunta II Augusta (1558).",
      },
    ],
    videos: [
      {
        youtubeId: "FWnjVuw6uuk",
        title: "Jedna maszyna zmieniła świat. Gutenberg uruchomił rewolucję, której nie dało się zatrzymać",
        caption: "Film Świadka Dziejów: jak ruchoma czcionka Jana Gutenberga przełamała monopol na kopiowanie ksiąg.",
        durationIso: "PT4M44S",
      },
    ],
    crossLinks: [
      {
        href: "/wielki-trebusz",
        title: "Wielki Trebusz 3D — przetestuj fizykę średniowiecznej machiny oblężniczej",
        kind: "app",
        badge: "Symulator 3D",
      },
      {
        href: "/artykuly-historyczne/pierwsza-stala-poczta-w-polsce-krakow-wieden-wenecja-1558-1562",
        title: "Jak powstała pierwsza stała poczta w Polsce? Trasa Kraków–Wiedeń–Wenecja (1558–1562)",
        kind: "article",
        badge: "Esej o infrastrukturze",
      },
      {
        href: "/historia-polski/zloty-wiek/",
        title: "Złoty Wiek i renesans kopernikański — Rozdział Historii Polski",
        kind: "chapter",
        badge: "Historia Polski",
      },
      {
        href: "https://atlas.swiadek-dziejow.pl/?event=printing-press",
        title: "Moguncja ~1450: Prasa Gutenberga w interaktywnym Atlasie Świata",
        kind: "atlas",
        badge: "Atlas 3D",
        external: true,
      },
    ],
    faq: [
      {
        question: "Czym różnił się wynalazek Gutenberga od wcześniejszego druku w Chinach i Korei?",
        answer:
          "W Chinach (Bi Sheng, ok. 1040) i Korei (metalowa czcionka Jikji, 1377) stosowano ruchome znaki wcześniej niż w Europie, jednak alfabet łaciński liczący kilkadziesiąt liter — w połączeniu z ręczną maszynką odlewniczą Gutenberga, farbą olejną i prasą śrubową — pozwolił na bezprecedensowo szybkie i tanie składanie całych ksiąg.",
      },
      {
        question: "Kiedy powstała pierwsza stała poczta w Polsce?",
        answer:
          "18 października 1558 roku król Zygmunt II August powierzył Prosperowi Provanie zorganizowanie stałego połączenia pocztowego z Krakowa przez Wiedeń do Wenecji z użyciem koni rozstawnych.",
      },
      {
        question: "Czy średniowiecze było okresem zastoju technicznego?",
        answer:
          "Nie. W średniowieczu upowszechniono młyny wodne i wietrzne, wynaleziono zegar mechaniczny z wychwytem, okulary korekcyjne, piec wielkopiecowy do wytopu surówki oraz założono pierwsze uniwersytety.",
      },
    ],
  },
  {
    id: "industrial",
    slug: "rewolucja-przemyslowa",
    index: 4,
    numLabel: "04",
    title: "Rewolucja Przemysłowa",
    shortTitle: "Przemysł",
    yearRange: "1700 – 1855",
    subtitle: "Węgiel, para, stal i ropa — przejście od mięśni i wiatru ku epoce paliw kopalnych",
    seoTitle: "Rewolucja Przemysłowa (1700–1855) — Maszyna parowa Watta, kolej, telegraf i Łukasiewicz | Świadek Dziejów",
    seoDescription:
      "Jak koks, silnik parowy Newcomena i Watta, mechaniczne krosna, kolej Stephensona, telegraf Morse’a oraz lampa naftowa Ignacego Łukasiewicza (1853) przekształciły świat.",
    ambientEffect: "steam",
    imageWebp: "/historia-technologii/images/epochs/industrial.webp",
    imageAlt: "Hala fabryczna epoki przemysłowej z żeliwną maszyną parową i kołem zamachowym w kłębach pary",
    ogImage: "/historia-technologii/images/og/rewolucja-przemyslowa.jpg",
    description:
      "Przez tysiąclecia gospodarka podlegała organicznemu limitowi siły mięśni, drewna, wiatru i spadku rzek. Ujarzmienie energii cieplnej węgla kamiennego w cylindrze parowym zerwało tę granicę, rodząc fabryki, kolej, nowoczesne miasta i głębokie napięcia społeczne.",
    pullQuote: {
      text: "James Watt nie wymyślił pary wodnej — oddzielił gorący cylinder od zimnego skraplacza, zmniejszając zużycie węgla na tyle, że maszyna mogła opuścić podszybie kopalni i napędzić cały świat.",
      attribution: "Termodynamika i ekonomia rewolucji przemysłowej",
    },
    content: [
      "Przez niemal wszystkie epoki przednowoczesne człowiek czerpał energię z bieżącego strumienia słonecznego: plonów pól, drewna opałowego, wiatru na żaglach i nurtu rzek. Przełom w XVIII-wiecznej Wielkiej Brytanii rozpoczął się od wytopu surówki żelaza na koksie (Abraham Darby w Coalbrookdale, 1709) oraz atmosferycznej maszyny parowej Thomasa Newcomena (1712) wypompowującej wodę z zalewanych kopalń węgla.",
      "Gdy w 1769 roku szkocki konstruktor przyrządów naukowych James Watt opatentował oddzielny kondensator pary — a wraz z przedsiębiorcą Matthew Boultonem dodał przekładnię planetarną zamieniającą ruch posuwisto-zwrotny tłoka w płynny ruch obrotowy — sprawność cieplna wzrosła kilkukrotnie. Od tej chwili przędzalnie bawełny w Lancashire nie musiały już stać nad górskimi potokami; mogły wyrastać w sercu miast przemysłowych.",
      "Mechanizacja przędzenia i tkania zwiększyła wydajność pracy dziesięciokrotnie, lecz jej koszty społeczne w pierwszych dekadach były dramatyczne. Praca dzieci w kopalniach i przędzalniach, czternasto- i szesnastogodzinne dniówki, zadymione dzielnice robotnicze Manchesteru tak gęste od sadzy, że w południe ledwo było widać słońce, wywołały w latach 1811–1816 ruch luddystów — wykwalifikowanych tkaczy niszczących ramy dziewiarskie i krosna, które odbierały im rzemieślniczą godność i zarobek.",
      "Kolej parowa — od otwarcia publicznej linii Stockton–Darlington (1825) i triumfu lokomotywy „Rocket” George’a i Roberta Stephensonów między Liverpoolem a Manchesterem (1829–1830) — radykalnie skurczyła przestrzeń geograficzną. Wymusiła też ujednolicenie „czasu kolejowego” w miejsce lokalnych czasów słonecznych każdego miasta.",
      "W 1844 roku telegraf elektromagnetyczny Samuela Morse’a przesłał impulsami kodu między Waszyngtonem a Baltimore zdanie „What hath God wrought”. Po raz pierwszy w dziejach złożony komunikat tekstowy oddzielił się od fizycznego przemieszczania gońca, konia czy pociągu — otwierając epokę sieci telekomunikacyjnych.",
      "U progu drugiej fazy industrializacji decydujący impuls wyszedł z Galicji. W 1853 roku we Lwowie farmaceuci Ignacy Łukasiewicz i Jan Zeh wyodrębnili w drodze frakcyjnej destylacji ropy bezpieczną naftę oświetleniową, a 31 lipca 1853 roku skonstruowane przez blacharza Adama Bratkowskiego lampy naftowe oświetliły nocną operację w lwowskim szpitalu na Łyczakowie. Rok później w Bóbrce pod Krosnem Łukasiewicz założył pierwszą na świecie przemysłową kopalnię ropy naftowej — dając początek globalnemu przemysłowi petrochemicznemu.",
    ],
    events: [
      {
        year: "1712 / 1769",
        sortYear: 1769,
        title: "Silnik Newcomena i patent kondensatora Jamesa Watta",
        description:
          "Oddzielny skraplacz Watta (1769) radykalnie obniża straty ciepła, czyniąc maszynę parową uniwersalnym napędem fabryk, hut i żeglugi.",
        type: "success",
      },
      {
        year: "1811–1816",
        sortYear: 1811,
        title: "Wystąpienia luddystów w Anglii",
        description:
          "Rzemieślnicy tekstylni niszczą zmechanizowane warsztaty w proteście przeciw obniżaniu stawek i bezrobociu technologicznemu; parlament brytyjski odpowiada represjami karnymi.",
        type: "failure",
      },
      {
        year: "1825",
        sortYear: 1825,
        title: "Otwarcie kolei Stockton–Darlington",
        description:
          "Parowóz George’a Stephensona prowadzi pierwszy publiczny pociąg towarowo-osobowy po żelaznych szynach, zapoczątkowując gorączkę kolejową w Europie i Ameryce.",
        type: "success",
      },
      {
        year: "1830–1833",
        sortYear: 1830,
        title: "Kryzys pracy dzieci i pierwsza ustawa fabryczna (Factory Act)",
        description:
          "Komisje parlamentarne ujawniają pracę kilkuletnich dzieci w kopalniach i przędzalniach, wymuszając w 1833 r. pierwsze inspekcje pracy i ograniczenia godzinowe.",
        type: "failure",
      },
      {
        year: "1844",
        sortYear: 1844,
        title: "Linia telegrafu elektrycznego Waszyngton–Baltimore",
        description:
          "Samuel Morse i Alfred Vail uruchamiają dalekosiężny przekaz telegraficzny — informacja zaczyna krążyć z prędkością sygnału elektrycznego.",
        type: "success",
      },
      {
        year: "1851",
        sortYear: 1851,
        title: "Wielka Wystawa w londyńskim Crystal Palace",
        description:
          "Prefabrykowany pałac z żeliwa i tafli szkła projektu Josepha Paxtona gromadzi 6 milionów gości oglądających szczyt wczesnej techniki przemysłowej.",
        type: "success",
      },
      {
        year: "1853–1854",
        sortYear: 1853,
        title: "Ignacy Łukasiewicz: lampa naftowa we Lwowie i szyb w Bóbrce",
        description:
          "Destylacja frakcyjna ropy naftowej, pierwsze oświetlenie operacji chirurgicznej (31 VII 1853) i otwarcie najstarszej czynnej kopalni ropy na świecie w Bóbrce (1854).",
        type: "success",
        polishTrace: true,
      },
    ],
    stats: [
      { number: "10×+", label: "wzrost wydajności przędzenia i tkania" },
      { number: "~100 tys.", label: "km linii kolejowych na świecie do 1860 r." },
      { number: "14–16 h", label: "typowa zmiana fabryczna przed reformami" },
      { number: "31 VII 1853", label: "nocna operacja przy lampie Łukasiewicza we Lwowie" },
    ],
    inventions: [
      {
        id: "maszyna-parowa",
        name: "Maszyna parowa z oddzielnym kondensatorem",
        date: "1769–1784",
        desc: "Udoskonalenie atmosferycznego silnika Newcomena przez Jamesa Watta: para skraplała się w osobnej komorze chłodzonej wodą, dzięki czemu główny cylinder pozostawał stale gorący. Dodanie regulatora odśrodkowego (jednego z pierwszych układów sprzężenia zwrotnego) zapewniło stałą prędkość obrotową.",
        impact:
          "Uruchomiła samonapędzający się cykl węgiel–stal–transport; na cześć szkockiego konstruktora jednostkę mocy w układzie SI nazwano watem (W).",
      },
      {
        id: "mechaniczne-krosno",
        name: "Przędzarka mechaniczna i krosno parowe",
        date: "1764–1785",
        desc: "Od „Spinning Jenny” Jamesa Hargreavesa i ramy wodnej Richarda Arkwrighta po mechaniczne krosno Edmunda Cartwrighta (1785) oraz programowane kartami dziurkowanymi krosno Josepha Marie Jacquarda (1804).",
        impact:
          "Obniżyło cenę tkanin bawełnianych o ponad 80%, a perforowane karty Jacquarda zainspirowały Charlesa Babbage’a i Adę Lovelace przy projektowaniu maszyny analitycznej — koncepcyjnego przodka komputera.",
      },
      {
        id: "cement-portlandzki",
        name: "Cement portlandzki",
        date: "1824",
        desc: "Angielski murarz Joseph Aspdin z Leeds opatentował spoiwo hydrauliczne uzyskiwane przez wypał drobno zmielonego wapienia z gliną, udoskonalone w latach 40. XIX w. przez jego syna Williama poprzez spiek klinkierowy w temperaturze ok. 1450°C.",
        impact:
          "Połączony w drugiej połowie XIX w. ze stalowym zbrojeniem (żelbet) stał się podstawowym tworzywem współczesnych miast, mostów i zapór — odpowiadając dziś zarazem za ok. 7–8% globalnych emisji CO₂.",
      },
      {
        id: "kolej-zelazna",
        name: "Lokomotywa parowa i transport szynowy",
        date: "1804–1830",
        desc: "Po pierwszych próbach Richarda Trevithicka (1804) przełom przyniosła lokomotywa „Rocket” Stephensonów (1829) z płomieniówkowym kotłem wielorurowym. Na ziemiach polskich już w 1842 r. ruszyła Kolej Górnośląska z Wrocławia do Oławy, a w 1845 r. pierwszy odcinek Kolei Warszawsko-Wiedeńskiej.",
        impact:
          "Zintegrowała rynki kontynentalne, potaniła przewóz węgla i zboża, wymusiła strefy czasowe i przekształciła mobilność milionów ludzi.",
        polishTrace: true,
      },
      {
        id: "fotografia",
        name: "Fotografia (heliografia i dagerotypia)",
        date: "1826 / 1839",
        desc: "Joseph Nicéphore Niépce utrwalił w 1826 lub 1827 r. na płytce cynowej pokrytej asfaltem syryjskim najstarszy zachowany obraz z natury („Widok z okna w Le Gras”), a w 1839 r. Louis Daguerre i William Henry Fox Talbot ogłosili praktyczne procesy dagerotypii oraz negatywowo-pozytywowej kalotypii.",
        impact:
          "Zrewolucjonizowała dokumentację naukową (astronomia, medycyna, kryminalistyka), reportaż wojenny i pamięć wizualną rodzin.",
      },
      {
        id: "telegraf-elektryczny",
        name: "Telegraf elektromagnetyczny i kod Morse’a",
        date: "1837–1844",
        desc: "Niezależne prace Williama Cooke’a i Charlesa Wheatstone’a w Wielkiej Brytanii oraz Samuela Morse’a i Alfreda Vaila w USA pozwoliły kodować znaki alfabetu kombinacją krótkich i długich impulsów prądu. W 1866 r. trwały kabel podmorski połączył Europę z Ameryką Północną.",
        impact:
          "Zredukował czas przesyłu depesz transatlantyckich z dziesięciu dni żeglugi do kilku minut, tworząc globalny rynek giełdowy i agencyjne dziennikarstwo informacyjne.",
      },
      {
        id: "lampa-naftowa-lukasiewicz",
        name: "Destylacja ropy i lampa naftowa (Ignacy Łukasiewicz)",
        date: "1853–1854",
        desc: "We lwowskiej aptece „Pod Złotą Gwiazdą” Ignacy Łukasiewicz wraz z Janem Zehem oddzielił w temperaturze 200–250°C frakcję nafty świetlnej pozbawioną wybuchowych lekkich benzyn, po czym skonstruował cylindryczną lampę z dolnym dopływem powietrza i otworzył w Bóbrce (1854) pierwszą kopalnię ropy.",
        impact:
          "Bezpieczne i tanie światło naftowe wydłużyło czas nauki i czytania milionom gospodarstw domowych na sześć lat przed odwiertem Edwina Drake’a w Pensylwanii (1859).",
        polishTrace: true,
      },
    ],
    editorialNotes: [
      {
        id: "centralia-coal",
        badge: "Kontekst historyczno-środowiskowy · Długi cień węgla",
        body: "Uzależnienie cywilizacji od węgla kamiennego pozostawiło trwałe ślady krajobrazowe i katastrofy górnicze — symbolem tej ceny stało się m.in. amerykańskie miasteczko Centralia w Pensylwanii, gdzie podziemny pożar pokładów antracytu płonie nieprzerwanie od maja 1962 roku.",
        sources: "D. DeKok, Fire Underground: The Ongoing Tragedy of the Centralia Mine Fire (2009); materiał filmowy Świadka Dziejów.",
      },
    ],
    bibliography: [
      {
        citation: "Allen, R. C. (2009). The British Industrial Revolution in Global Perspective. Cambridge University Press.",
      },
      {
        citation: "Hobsbawm, E. J. (1962). The Age of Revolution: 1789–1848. Weidenfeld & Nicolson.",
      },
      {
        citation: "Standage, T. (1998). The Victorian Internet: The Remarkable Story of the Telegraph. Walker & Co.",
      },
      {
        citation: "Franaszek, P., Grata, P., Majewski, A., Zamojski, G. (2021). Ignacy Łukasiewicz — nafciarz, wynalazca, filantrop. Muzeum Przemysłu Naftowego i Gazowniczego im. I. Łukasiewicza w Bóbrce.",
      },
    ],
    videos: [
      {
        youtubeId: "Zh_awH4L4Y8",
        title: "Ten jeden polski wynalazek wydłużył ludzki dzień o 4 godziny! Od lampy naftowej do rewolucji przemysłowej",
        caption: "Materiał Świadka Dziejów o lwowskim przełomie Ignacego Łukasiewicza z 1853 r. i narodzinach przemysłu naftowego.",
      },
    ],
    crossLinks: [
      {
        href: "/artykuly-historyczne/5-najbardziej-pechowych-miejsc-na-swiecie",
        title: "5 najbardziej pechowych miejsc na świecie (m.in. pożar kopalni węgla w Centralii)",
        kind: "article",
        badge: "Esej i mapy",
      },
      {
        href: "/historia-polski/romantyzm/",
        title: "Ziemie polskie w dobie zaborów i początków industrializacji — Historia Polski",
        kind: "chapter",
        badge: "Historia Polski",
      },
    ],
    faq: [
      {
        question: "Czy James Watt był pierwszym wynalazcą maszyny parowej?",
        answer:
          "Nie. Pierwszy praktycznie działający tłokowy silnik parowy zbudował w 1712 roku Thomas Newcomen do odwadniania kopalń. Przełomem Jamesa Watta z 1769 roku było dodanie oddzielnego kondensatora, co wielokrotnie zmniejszyło zużycie węgla.",
      },
      {
        question: "Dlaczego Ignacy Łukasiewicz jest uznawany za pioniera światowego przemysłu naftowego?",
        answer:
          "W 1853 roku we Lwowie Łukasiewicz i Jan Zeh wyodrębnili metodą destylacji bezpieczną naftę oświetleniową i skonstruowali pierwszą lampę naftową, a w 1854 roku Łukasiewicz założył w Bóbrce pod Krosnem najstarszą na świecie przemysłową kopalnię ropy — pięć lat przed odwiertem Drake’a w USA.",
      },
      {
        question: "Kim byli luddyści i dlaczego niszczyli maszyny?",
        answer:
          "Luddyści (1811–1816) byli wykwalifikowanymi angielskimi tkaczami i pończosznikami, którzy nie sprzeciwiali się technice jako takiej, lecz wykorzystywaniu zmechanizowanych krosien przez właścicieli manufaktur do drastycznego obniżania płac i likwidacji standardów cechowych.",
      },
    ],
  },
  {
    id: "electric",
    slug: "era-elektrycznosci",
    index: 5,
    numLabel: "05",
    title: "Era Elektryczności",
    shortTitle: "Elektryczność",
    yearRange: "1855 – 1920",
    subtitle: "Sieci energetyczne, fale radiowe, stal, lotnictwo i odkrycie promieniotwórczości",
    seoTitle: "Era Elektryczności (1855–1920) — Edison, Tesla, Skłodowska-Curie, Prószyński i lot Wrightów | Świadek Dziejów",
    seoDescription:
      "Druga rewolucja przemysłowa: telefon Bella, elektrownie Edisona, prąd przemienny Tesli (i mity „wojny prądów”), pleograf Prószyńskiego, odkrycia Marii Skłodowskiej-Curie, Cuszima i Titanic.",
    ambientEffect: "electric",
    imageWebp: "/historia-technologii/images/epochs/electric.webp",
    imageAlt: "Wysokonapięciowe wyładowania elektryczne w laboratorium z przełomu XIX i XX wieku",
    ogImage: "/historia-technologii/images/og/era-elektrycznosci.jpg",
    description:
      "Druga rewolucja przemysłowa połączyła laboratorium badawcze z wielkim kapitałem. Elektryczność oświetliła metropolie, fale elektromagnetyczne zerwały uwięź kabli, silnik spalinowy uniósł człowieka w powietrze, a w paryskiej szopie Maria Skłodowska-Curie otworzyła drzwi do wnętrza atomu.",
    pullQuote: {
      text: "Największym wynalazkiem końca XIX wieku nie była pojedyncza żarówka ani prądnica, lecz przemysłowe laboratorium badawcze — instytucja zamieniająca odkrycia fizyki w masową infrastrukturę.",
      attribution: "Druga rewolucja przemysłowa",
    },
    content: [
      "Druga połowa XIX stulecia przyniosła jakościowo nową relację między nauką teoretyczną a inżynierią. Równania elektromagnetyzmu Jamesa Clerka Maxwella (1865) i doświadczenia Heinricha Hertza z falami radiowymi (1887–1888) wyprzedziły wynalazki praktyczne, zamiast — jak w epoce maszyny parowej — tłumaczyć je po fakcie. Równocześnie grusza Bessemera (1856) i piece martenowskie obniżyły koszt wytopu stali o ponad 80%, umożliwiając budowę mostów kratownicowych, transatlantyków i szkieletów wieżowców obsługiwanych windami z hamulcem bezpieczeństwa Elishy Otisa.",
      "W 1879 roku w Menlo Park Thomas Alva Edison udoskonalił żarówkę z wysokooporowym żarnikiem węglowym, ale jego prawdziwym dziełem była otwarta w 1882 roku na Manhattanie elektrownia Pearl Street — kompletny system wytwarzania, rozdziału i opomiarowania prądu stałego (DC). Ponieważ niskonapięciowy prąd stały tracił energię już po niespełna dwóch kilometrach przesyłu, przewagę zdobył wielofazowy system prądu przemiennego (AC) opatentowany przez Nikolę Teslę (1887–1888), wdrożony przez George’a Westinghouse’a w elektrowni wodnej na wodospadzie Niagara (1895) oraz rozwinięty w trójfazowy przesył dalekosiężny przez Michała Doliwo-Dobrowolskiego (1891).",
      "Komunikacja i kultura wkroczyły w erę dźwięku oraz ruchomego obrazu. Po opatentowaniu telefonu przez Alexandra Grahama Bella w 1876 r. (poprzedzonego konstrukcjami Antonia Meucciego i równoczesnym zgłoszeniem Elishy Graya) oraz transmisjach radiowych Guglielma Marconiego (1895–1901) narodziła się kinematografia. Jeszcze przed paryskim pokazem braci Lumière z grudnia 1895 r. polski wynalazca Kazimierz Prószyński skonstruował w 1894 r. w Warszawie pleograf (aparat zdjęciowo-projekcyjny), a później ręczną kamerę reporterską aeroskop (1909), podczas gdy Jan Szczepanik rozwijał barwną fotografię, tkactwo fotoelektryczne i kamizelkę kuloodporną z tkaniny jedwabnej.",
      "W grudniu 1898 roku w Paryżu Maria Skłodowska-Curie wraz z mężem Pierre’em Curie ogłosiła odkrycie dwóch nieznanych pierwiastków — polonu (nazwanego na cześć zniewolonej ojczyzny uczonej) oraz radu — wprowadzając samo pojęcie promieniotwórczości. Przetworzenie ton blendy smolistej z Jáchymova udowodniło, że atom nie jest niepodzielną kulką materii, lecz kryje gigantyczne pokłady energii wewnętrznej.",
      "17 grudnia 1903 roku na wydmach Kitty Hawk bracia Orville i Wilbur Wright wykonali pierwszy sterowany lot silnikowy samolotem cięższym od powietrza (12 sekund, 36,5 metra). Zaledwie dekadę później samoloty prowadziły już rozpoznanie i walki powietrzne nad okopami I wojny światowej.",
      "Nowa technika morska — stalowe pancerniki, dalmierze optyczne, kotły wysokociśnieniowe i radiotelegrafia — ujawniła zarówno swą niszczycielską precyzję podczas bitwy pod Cuszimą (27–28 maja 1905 r.), gdzie japońska flota admirała Tōgō rozgromiła rosyjską II Eskadrę Pacyfiku po 33 000 km rejsu węglowego wokół Afryki, jak i kruchą pychę konstruktorów w nocy z 14 na 15 kwietnia 1912 r., gdy po zderzeniu z górą lodową zatonął RMS „Titanic” — choć nadawany drogą radiową sygnał wzywający pomocy uratował 710 rozbitków na pokładzie „Carpathii”.",
    ],
    events: [
      {
        year: "1876",
        sortYear: 1876,
        title: "Patent telefoniczny Alexandra Grahama Bella",
        description:
          "Przetwarzanie drgań akustycznych mowy ludzkiej na zmienny prąd elektryczny otwiera epokę natychmiastowej rozmowy na odległość.",
        type: "success",
      },
      {
        year: "1879–1882",
        sortYear: 1879,
        title: "Żarówka węglowa i elektrownia Pearl Street Edisona",
        description:
          "Thomas Edison uruchamia w Nowym Jorku pierwszą miejską sieć elektroenergetyczną z równoległym zasilaniem odbiorników.",
        type: "success",
      },
      {
        year: "1888–1895",
        sortYear: 1888,
        title: "Silnik indukcyjny Tesli i zwycięstwo prądu przemiennego",
        description:
          "Patenty Nikoli Tesli, inwestycje Westinghouse’a oraz trójfazowy transformator Doliwo-Dobrowolskiego umożliwiają przesył energii elektrycznej na setki kilometrów.",
        type: "success",
      },
      {
        year: "1894–1895",
        sortYear: 1895,
        title: "Pleograf Prószyńskiego i kinematograf braci Lumière",
        description:
          "Kazimierz Prószyński buduje w Warszawie pleograf (1894), a 28 XII 1895 r. Auguste i Louis Lumière organizują pierwszy biletowany pokaz filmowy w Paryżu.",
        type: "success",
        polishTrace: true,
      },
      {
        year: "1898",
        sortYear: 1898,
        title: "Maria Skłodowska-Curie odkrywa polon i rad",
        description:
          "Badania nad promieniowaniem uranu prowadzą polską uczoną (jedyną dwukrotną laureatkę Nobla w dwóch naukach przyrodniczych: 1903 i 1911) do odkrycia promieniotwórczości.",
        type: "success",
        polishTrace: true,
        relatedHref: "https://atlas.swiadek-dziejow.pl/?event=marie-curie",
        relatedLabel: "Zobacz odkrycie Skłodowskiej-Curie w Atlasie",
      },
      {
        year: "1903",
        sortYear: 1903,
        title: "Pierwszy sterowany lot silnikowy braci Wright",
        description:
          "Maszyna „Flyer I” z własnoręcznie zbudowanym aluminiowym silnikiem spalinowym i sterowaniem przechyleniem płatów pokonuje 36,5 m w Kitty Hawk.",
        type: "success",
      },
      {
        year: "1905",
        sortYear: 1905,
        title: "Technika morska i radiotelegrafia pod Cuszimą",
        description:
          "Japońskie okręty wyposażone w radiostacje, dalmierze Barr & Stroud i pociski z szimozy niszczą rosyjską II Eskadrę Pacyfiku po jej 224-dniowym rejsie węglowym.",
        type: "neutral",
        relatedHref: "/artykuly-historyczne/ii-eskadra-pacyfiku-bitwa-pod-cuszima-1904-1905",
        relatedLabel: "Przeczytaj esej o rejsie pod Cuszimę",
      },
      {
        year: "1912",
        sortYear: 1912,
        title: "Katastrofa transatlantyku RMS „Titanic”",
        description:
          "Śmierć ok. 1500 osób obnaża niewystarczającą liczbę szalup i brak całodobowych dyżurów radiowych na statkach, prowadząc do uchwalenia konwencji SOLAS (1914).",
        type: "failure",
      },
    ],
    stats: [
      { number: "1093", label: "amerykańskie patenty Thomasa Edisona" },
      { number: "2× Nobel", label: "Maria Skłodowska-Curie (fizyka 1903, chemia 1911)" },
      { number: "12 s", label: "pierwszy lot silnikowy Orville’a Wrighta (1903)" },
      { number: "710", label: "rozbitków „Titanica” ocalonych dzięki radiotelegrafii" },
    ],
    inventions: [
      {
        id: "telefon",
        name: "Telefon i centrale komutacyjne",
        date: "1876",
        desc: "Przetwornik elektromagnetyczny przekształcający falę akustyczną w modulowany prąd w przewodzie miedzianym (poprzedzony eksperymentami Antonia Meucciego z „teletrofono”, uhonorowanymi przez Izbę Reprezentantów USA w 2002 r., oraz patentem Bella z 14 II 1876 r.).",
        impact:
          "Zapoczątkował symetryczną komunikację głosową w czasie rzeczywistym i wykształcił rozległe sieci komutacji, z których w XX wieku wyrosły Bell Labs — kolebka tranzystora, teorii informacji Shannona i systemu Unix.",
      },
      {
        id: "zarowka-i-siec",
        name: "Żarówka żarowa i miejska sieć energetyczna",
        date: "1879–1882",
        desc: "Po wcześniejszych próbach Humphry’ego Davy’ego i Josepha Swana zespół Edisona połączył wysoką próżnię w bańce szklanej, zwęglone włókno bambusowe (później zastąpione wolframem) oraz równoległą sieć kabli podziemnych, bezpieczników i liczników zużycia.",
        impact:
          "Wyeliminował dym i zagrożenie pożarowe otwartego płomienia gazowego we wnętrzach, umożliwił pracę zmianową oraz przekształcił nocne życie miast.",
      },
      {
        id: "prad-przemienny",
        name: "Prąd przemienny (AC) i przesył trójfazowy",
        date: "1888–1891",
        desc: "Silnik indukcyjny wirującego pola magnetycznego Nikoli Tesli (1888) oraz trójfazowa linia przesyłowa Lauffen–Frankfurt (175 km ze sprawnością 75%) skonstruowana w 1891 r. przez Michała Doliwo-Dobrowolskiego pokazały, jak za pomocą transformatorów przesyłać prąd wysokiego napięcia na wielkie dystanse i bezpiecznie obniżać go w domach.",
        impact:
          "Stał się uniwersalnym krwobiegiem energetycznym współczesnej cywilizacji — od oświetlenia i kolei elektrycznej po zasilanie serwerowni.",
        polishTrace: true,
      },
      {
        id: "rad-i-promieniotworczosc",
        name: "Wyodrębnienie polonu i radu (Maria Skłodowska-Curie)",
        date: "1898–1910",
        desc: "Stosując niezwykle czuły elektrometr piezoelektryczny i wielostopniową krystalizację frakcyjną ton rudy uranowej, Maria Skłodowska-Curie odkryła w 1898 r. polon i rad, a w 1910 r. wydzieliła czysty, metaliczny rad. Podczas I wojny światowej zorganizowała też flotę mobilnych ambulansów rentgenowskich („małe Curie”) ratujących rannych żołnierzy.",
        impact:
          "Zapoczątkowała fizykę jądrową, radiochemię oraz brachyterapię i radioterapię onkologiczną (w tym założony z jej inicjatywy Instytut Radowy w Warszawie, 1932).",
        polishTrace: true,
      },
      {
        id: "radio",
        name: "Radiotelegrafia i komunikacja bezprzewodowa",
        date: "1895–1906",
        desc: "Wykorzystanie fal elektromagnetycznych do przekazu bez kabli przez Aleksandra Popowa, Nikolę Teslę i Guglielma Marconiego (pierwszy sygnał transatlantycki 1901), uzupełnione w 1906 r. o triodę Lee De Foresta pozwalającą wzmacniać sygnał i przesyłać głos oraz muzykę.",
        impact:
          "Zakończyło izolację statków na oceanach i stworzyło pierwsze elektroniczne medium masowe docierające jednocześnie do milionów odbiorców.",
      },
      {
        id: "kinematografia-i-proszynski",
        name: "Kinematografia: od pleografu Prószyńskiego po aeroskop",
        date: "1894–1909",
        desc: "Kazimierz Prószyński zbudował w 1894 r. w Warszawie pleograf z celuloidową taśmą perforowaną między klatkami, w grudniu 1895 r. bracia Lumière zaprezentowali lekki kinematograf w Grand Café, a w 1909 r. Prószyński opatentował aeroskop — pierwszą na świecie ręczną kamerę filmową napędzaną sprężonym powietrzem ze stabilizacją żyroskopową.",
        impact:
          "Uczynił ruchomy obraz masową sztuką XX wieku oraz narzędziem nowoczesnego reportażu dokumentalnego (aeroskopem sfilmowano m.in. koronację Jerzego V w 1911 r. i fronty I wojny światowej).",
        polishTrace: true,
      },
      {
        id: "samolot",
        name: "Samolot silnikowy ze sterowaniem trójosiowym",
        date: "1903",
        desc: "Kluczem do sukcesu braci Wright nie była sama moc silnika, lecz badanie profili skrzydeł we własnym tunelu aerodynamicznym oraz zintegrowane sterowanie w trzech osiach (pochylenie, odchylenie i przechylenie poprzez skręcanie końcówek płatów).",
        impact:
          "Otworzyło przestrzeń powietrzną dla komunikacji pasażerskiej, poczty lotniczej i fotografii lotniczej — ale także dla strategicznych bombardowań miast XX wieku.",
      },
    ],
    editorialNotes: [
      {
        id: "topsy-myth",
        badge: "Przypis redakcji Świadka Dziejów · Korekta mitu o słonicy Topsy",
        body: "Popularna opowieść głosząca, że Thomas Edison osobiście zabił słonicę Topsy prądem przemiennym w ramach „wojny prądów” z Teslą, jest anachronizmem. „Wojna prądów” zakończyła się około 1892–1893 r. powstaniem General Electric i oświetleniem wystawy w Chicago prądem AC. Słonica Topsy zginęła 4 stycznia 1903 r. w parku rozrywki Luna Park na Coney Island na zlecenie jego właścicieli; wytwórnia filmowa Edisona jedynie sfilmowała egzekucję (podczas gdy w latach 1888–1890 pokazy na psach i koniach organizował niezależny inżynier Harold P. Brown przy cichym wsparciu laboratorium Edisona).",
        sources: "M. Daly, Topsy: The Startling Story of the Crooked-Tailed Elephant, P.T. Barnum, and the American Wizard, Thomas Edison (2013); Rutgers University Thomas A. Edison Papers.",
      },
    ],
    bibliography: [
      {
        citation: "Hughes, T. P. (1983). Networks of Power: Electrification in Western Society, 1880–1930. Johns Hopkins University Press.",
      },
      {
        citation: "Quinn, S. (1995). Marie Curie: A Life. Simon & Schuster.",
      },
      {
        citation: "Jewsiewicki, W. (1974). Kazimierz Prószyński. Wydawnictwa Artystyczne i Filmowe, Warszawa.",
      },
      {
        citation: "Pleshakov, C. (2002). The Tsar's Last Armada: The Epic Journey to the Battle of Tsushima. Basic Books.",
      },
    ],
    videos: [
      {
        youtubeId: "nGLbg8MyPuI",
        title: "Edison chciał ZNISZCZYĆ Teslę? Wojna o prąd była brutalniejsza, niż myślisz",
        caption: "Film Świadka Dziejów o starciu systemów prądu stałego (DC) i przemiennego (AC) u schyłku XIX wieku.",
        durationIso: "PT5M13S",
      },
      {
        youtubeId: "nZbq2g8LZVE",
        title: "Maria Skłodowska-Curie ryzykowała życie dla nauki. Nie znała ceny swojego odkrycia",
        caption: "Opowieść Świadka Dziejów o badaniach nad polonem i radem w Paryżu oraz narodzinach fizyki jądrowej.",
        durationIso: "PT4M14S",
      },
      {
        youtubeId: "Bd5HwWzBNY0",
        title: "33 000 km do zagłady w 24h: Szalona podróż rosyjskiej floty pod Cuszimę (1904–1905)",
        caption: "Dokument kartograficzny Świadka Dziejów: logistyka węglowa, radiotelegrafia i starcie stalowych flot pod Cuszimą.",
        durationIso: "PT6M6S",
        uploadDate: "2026-12-01T10:26:43+00:00",
      },
    ],
    crossLinks: [
      {
        href: "/artykuly-historyczne/ii-eskadra-pacyfiku-bitwa-pod-cuszima-1904-1905",
        title: "33 000 km do zagłady: rejs II Eskadry Pacyfiku i bitwa pod Cuszimą (1904–1905)",
        kind: "article",
        badge: "Artykuł i mapy",
      },
      {
        href: "/milionerzy-1923",
        title: "Milionerzy bez chleba (1923) — symulator gospodarki i prasy banknotowej II RP",
        kind: "app",
        badge: "Gra historyczna",
      },
      {
        href: "/historia-polski/niepodleglosc/",
        title: "Odzyskanie niepodległości i scalanie sieci kolejowych trzech zaborów — Historia Polski",
        kind: "chapter",
        badge: "Historia Polski",
      },
      {
        href: "https://atlas.swiadek-dziejow.pl/?event=marie-curie",
        title: "Paryż 1898: Odkrycie polonu i radu w Atlasie Historycznym Świata",
        kind: "atlas",
        badge: "Atlas 3D",
        external: true,
      },
    ],
    faq: [
      {
        question: "Dlaczego prąd przemienny (AC) wygrał z prądem stałym (DC) Edisona?",
        answer:
          "Prąd przemienny można łatwo podwyższać do bardzo wysokich napięć za pomocą transformatorów, co drastycznie zmniejsza straty cieplne w przewodach podczas przesyłu na setki kilometrów, a następnie bezpiecznie obniżać do napięcia domowego.",
      },
      {
        question: "Czym był pleograf i aeroskop Kazimierza Prószyńskiego?",
        answer:
          "Pleograf (1894) był jednym z pierwszych na świecie aparatów do rejestracji i projekcji ruchomych obrazów zbudowanym w Warszawie przed pokazem braci Lumière, natomiast aeroskop (1909) był pierwszą ręczną kamerą reporterską napędzaną sprężonym powietrzem ze stabilizacją żyroskopową.",
      },
      {
        question: "Jaki wpływ na technikę morską miała katastrofa „Titanica” w 1912 roku?",
        answer:
          "Doprowadziła do uchwalenia w 1914 roku międzynarodowej konwencji SOLAS (Safety of Life at Sea), wprowadzającej obowiązek miejsc w szalupach dla 100% osób na pokładzie, całodobowy nasłuch radiotelegraficzny oraz Międzynarodowy Patrol Lodowy.",
      },
    ],
  },
];
