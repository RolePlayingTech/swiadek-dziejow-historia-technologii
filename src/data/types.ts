export type AmbientEffectType = "fire" | "ink" | "steam" | "electric" | "neural" | null;

export type EventCategory = "success" | "failure" | "neutral";

export interface TimelineEvent {
  /** Rok lub przedział lat wyświetlany na osi czasu (np. „3 300 000 p.n.e.”, „1932–1939”). */
  year: string;
  /** Wartość liczbowa do ścisłej weryfikacji chronologii (lata p.n.e. ujemne). */
  sortYear: number;
  title: string;
  description: string;
  type: EventCategory;
  /** Czy wydarzenie stanowi część wątku „Polski ślad w historii techniki”. */
  polishTrace?: boolean;
  /** Opcjonalny link wewnętrzny lub źródłowy w ekosystemie Świadek Dziejów. */
  relatedHref?: string;
  relatedLabel?: string;
}

export interface EpochStat {
  number: string;
  label: string;
}

export interface InventionCard {
  id: string;
  name: string;
  date: string;
  desc: string;
  impact: string;
  polishTrace?: boolean;
}

export interface EditorialNote {
  id: string;
  badge: string;
  body: string;
  sources: string;
}

export interface BibliographyEntry {
  citation: string;
  url?: string;
}

export interface EpochVideo {
  youtubeId: string;
  title: string;
  caption: string;
  durationIso?: string;
  /** Zweryfikowana data publikacji ISO 8601 (tylko gdy potwierdzona z feedu / CMS). */
  uploadDate?: string;
}

export interface EcosystemCrossLink {
  href: string;
  title: string;
  kind: "article" | "chapter" | "app" | "atlas" | "workshop";
  badge: string;
  external?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PullQuote {
  text: string;
  attribution: string;
}

export interface EpochData {
  /** Oryginalny identyfikator kotwicy (`#epoch-<id>`, np. `stone`). */
  id: string;
  /** Indeksowany polski slug podstrony (`/historia-technologii/<slug>`). */
  slug: string;
  index: number;
  numLabel: string;
  title: string;
  shortTitle: string;
  yearRange: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  ambientEffect: AmbientEffectType;
  imageWebp: string;
  imageAlt: string;
  ogImage: string;
  description: string;
  pullQuote: PullQuote;
  content: string[];
  events: TimelineEvent[];
  stats: EpochStat[];
  inventions: InventionCard[];
  editorialNotes: EditorialNote[];
  bibliography: BibliographyEntry[];
  videos: EpochVideo[];
  crossLinks: EcosystemCrossLink[];
  faq: FaqItem[];
}

export interface HorizontalMilestone {
  symbol: string;
  year: string;
  label: string;
  epochSlug: string;
  epochAnchor: string;
}

export interface InterstitialQuote {
  afterEpochIndex: number; // 0 = przed epoką 1
  cite: string;
  text: string;
}
