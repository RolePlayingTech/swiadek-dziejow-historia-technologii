import type { HorizontalMilestone, InterstitialQuote } from "./types";

export const SITE_ORIGIN = "https://swiadek-dziejow.pl";
export const BASE_PATH = "/historia-technologii";

export interface NavItem {
  href: string;
  label: string;
  shortLabel?: string;
  external?: boolean;
  cta?: boolean;
  current?: boolean;
}

export const PORTAL_NAV_LINKS: NavItem[] = [
  { href: "/artykuly-historyczne", label: "Artykuły historyczne", shortLabel: "Artykuły" },
  { href: "/historia-polski/", label: "Historia Polski" },
  { href: "https://atlas.swiadek-dziejow.pl", label: "Atlas świata", shortLabel: "Atlas", external: true },
  { href: "/historia-technologii", label: "Historia technologii", shortLabel: "Technologia", current: true },
  { href: "/milionerzy-1923", label: "Milionerzy 1923" },
  { href: "/wielki-trebusz", label: "Wielki Trebusz" },
  { href: "/warsztat-historyczny", label: "Warsztat historyczny", shortLabel: "Warsztat" },
  { href: "/o-projekcie", label: "O projekcie" },
  {
    href: "https://www.youtube.com/@swiadek_dziejow",
    label: "YouTube @swiadek_dziejow",
    shortLabel: "YouTube",
    external: true,
    cta: true,
  },
];

export const HORIZONTAL_MILESTONES: HorizontalMilestone[] = [
  {
    symbol: "I",
    year: "3 300 000 p.n.e.",
    label: "Pierwsze narzędzia kamienne (Lomekwi 3)",
    epochSlug: "kamien-i-ogien",
    epochAnchor: "#epoch-stone",
  },
  {
    symbol: "II",
    year: "3500–3400 p.n.e.",
    label: "Koło garncarskie i pismo klinowe",
    epochSlug: "starozytne-cywilizacje",
    epochAnchor: "#epoch-ancient",
  },
  {
    symbol: "III",
    year: "ok. 1440–1450",
    label: "Prasa drukarska Jana Gutenberga",
    epochSlug: "sredniowiecze-i-renesans",
    epochAnchor: "#epoch-medieval",
  },
  {
    symbol: "IV",
    year: "1769",
    label: "Maszyna parowa z kondensatorem Watta",
    epochSlug: "rewolucja-przemyslowa",
    epochAnchor: "#epoch-industrial",
  },
  {
    symbol: "V",
    year: "1879 / 1888",
    label: "Sieć elektryczna Edisona i prąd przemienny Tesli",
    epochSlug: "era-elektrycznosci",
    epochAnchor: "#epoch-electric",
  },
  {
    symbol: "VI",
    year: "1932 / 1945",
    label: "Złamanie Enigmy i era atomowa",
    epochSlug: "era-atomowa-i-kosmiczna",
    epochAnchor: "#epoch-atomic",
  },
  {
    symbol: "VII",
    year: "1971",
    label: "Mikroprocesor Intel 4004 i minikomputer K-202",
    epochSlug: "rewolucja-komputerowa",
    epochAnchor: "#epoch-computer",
  },
  {
    symbol: "VIII",
    year: "1989–1991",
    label: "World Wide Web w CERN-ie",
    epochSlug: "era-internetu",
    epochAnchor: "#epoch-internet",
  },
  {
    symbol: "IX",
    year: "2007–2012",
    label: "Smartfon, chmura i edycja genów CRISPR",
    epochSlug: "era-mobilna-i-chmury",
    epochAnchor: "#epoch-mobile",
  },
  {
    symbol: "X",
    year: "2020–2026",
    label: "AlphaFold i duże modele językowe",
    epochSlug: "era-ai",
    epochAnchor: "#epoch-ai",
  },
];

export const SUMMARY_COUNTERS = [
  { targetNumber: 3300000, suffix: "", label: "lat udokumentowanych narzędzi" },
  { targetNumber: 10, suffix: "", label: "epok przełomów i kryzysów" },
  { targetNumber: 65, suffix: "+", label: "wynalazków i polskich śladów" },
] as const;

export const INTERSTITIAL_QUOTES: InterstitialQuote[] = [
  {
    afterEpochIndex: 0,
    cite: "Wstęp redakcyjny",
    text: "Historia technologii nie jest kroniką samych maszyn. To opowieść o ludziach, którzy odmówili przyjęcia ograniczeń natury za ostateczne — i o cenie, jaką każde pokolenie płaci za własną potęgę.",
  },
  {
    afterEpochIndex: 3,
    cite: "Próg nowoczesności",
    text: "Od krzemiennego odłupka przez tabliczkę glinianą aż po prasę Moguncji ludzkość uczyła się utrwalać i przekazywać doświadczenie. Dopiero sprzężenie nauki z energią kopalną zmieniło rytm biologiczny w rytm fabryczny.",
  },
  {
    afterEpochIndex: 6,
    cite: "Stulecie fizyki i szyfrów",
    text: "W ciągu jednego ludzkiego życia rozbito jądro atomu, złamano zmechanizowane szyfry, zbudowano tranzystor i postawiono stopę na Księżycu. Każde z tych odkryć niosło jednocześnie obietnicę ocalenia i widmo zagłady.",
  },
  {
    afterEpochIndex: 9,
    cite: "Epoka krzemu i sieci",
    text: "Nosimy w kieszeni wielokrotnie większą moc obliczeniową niż ta, która prowadziła lądownik Apollo 11 nad Morzem Spokoju. Prawdziwe pytanie historyka brzmi jednak: czy nasza roztropność urosła równie szybko?",
  },
];
