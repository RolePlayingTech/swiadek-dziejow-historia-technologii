# Świadek Dziejów — Historia Technologii (`/historia-technologii`)

Statyczna aplikacja edukacyjna ekosystemu **[Świadek Dziejów](https://swiadek-dziejow.pl/)** prezentująca 3,3 miliona lat rozwoju ludzkiej techniki — od pierwszych narzędzi kamiennych z Lomekwi 3 i neolitycznych kopalń w Krzemionkach Opatowskich, przez prasę drukarską Jana Gutenberga, lampę naftową Ignacego Łukasiewicza i złamanie Enigmy przez polskich matematyków (Mariana Rejewskiego, Jerzego Różyckiego i Henryka Zygalskiego), aż po litografię EUV oraz współczesne systemy sztucznej inteligencji.

## Architektura i założenia jakościowe
- **100% statyczny eksport SSG (`Astro 5`, `TypeScript strict`)** — zero procesu serwera Node.js w środowisku produkcyjnym (`0 MB` narzutu RAM, serwowane bezpośrednio z dysku przez Nginx pod `/historia-technologii`).
- **Budżet wydajnościowy**: `< 10 KB` skompresowanego kodu JavaScript (`gzip`), lokalnie hostowane podzbiory fontów polskich (`Fraunces` i `Inter` na licencji SIL OFL), ilustracje `.webp` oraz dedykowane karty OpenGraph `1200×630` `.jpg` dla strony głównej i wszystkich 10 epok.
- **Pełna indeksowalność SEO (100% SSR HTML)**:
  - Oś główna `/historia-technologii` z zachowaniem wszystkich 10 kotwic `#epoch-stone` .. `#epoch-ai`,
  - **10 dedykowanych podstron monograficznych epok** (`/historia-technologii/kamien-i-ogien` .. `/historia-technologii/era-ai`) z danymi strukturalnymi `Article`, `LearningResource`, `BreadcrumbList` i `FAQPage`,
  - Wszystkie karty wynalazków (`66` haseł) osadzone w semantycznym HTML `<details>/<summary>`, w pełni dostępne dla wyszukiwarek, czytników ekranu oraz przeglądarek z wyłączonym JavaScriptem.
- **Interaktywność merytoryczna**:
  - **Drzewo Zależności Wynalazków** (5 wielowiekowych ścieżek przyczynowo-skutkowych),
  - Filtrowanie osi czasu (*Wszystkie / Polski ślad / Przełomy / Kryzysy i lekcje*) i wyszukiwarka pełnotekstowa,
  - **Quiz Inżyniera Dziejów** (10 pytań źródłowych z wyjaśnieniami obalającymi popularne mity),
  - Prywatnościowe fasady wideo `.yt-embed` (`youtube-nocookie.com`) połączone z filmami kanału `@swiadek_dziejow` oraz bezciasteczkową analityką konwersji Mumro (`GET /collect.gif?et=conversion`).

## Komendy deweloperskie i weryfikacyjne

```bash
npm install
npm test            # skan sekretów + tsc --noEmit + testy jednostkowe chronologii + walidacja binariów WebP/OG
npm run build       # budowa statycznego eksportu do dist/ + weryfikacja budżetu JS i kontraktów HTML/SEO
npm run test:e2e    # testy przeglądarkowe Playwright + skan WCAG 2.1 A/AA (axe-core) na 1440x900 i 390x844
npm run export:portal -- --dest /var/tmp/historia-technologii-export-ready
```
