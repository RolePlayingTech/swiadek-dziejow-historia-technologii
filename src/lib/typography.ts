/**
 * Wiąże jednoliterowe spójniki i przyimki języka polskiego (w, i, z, o, a, u – również po nawiasie lub cudzysłowie)
 * oraz popularne skróty historyczne twardą spacją (\u00A0), zapobiegając wiszącym sierotom na końcu wiersza.
 */
export function bindPolishOrphans(input: string): string {
  if (!input) return "";
  return input
    .replace(/(^|[\s(„«—–])([wizoauWIZOAU])\s+(?=\S)/g, "$1$2\u00A0")
    .replace(/\b(ok\.|m\.in\.|np\.|prof\.|dr|ppłk\.|płk\.|mjr\.|nr|tys\.|mln|mld)\s+(?=\S)/g, "$1\u00A0")
    .replace(/(\d)\s+(r\.|w\.|p\.n\.e\.|n\.e\.|km|kg|mm|nm|MJ|MB|KB)\b/g, "$1\u00A0$2");
}
