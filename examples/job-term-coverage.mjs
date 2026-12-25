/**
 * Independent educational example (not production PaperRiot code).
 * Counts explicitly supplied job phrases found in a document.
 */
const normalize = (value) =>
  String(value ?? '').normalize('NFKC').toLocaleLowerCase('en-US').trim().replace(/\s+/gu, ' ');

const escapeRegExp = (value) => value.replace(/[.*+?^$${}()|[\]\\]/gu, '\\$&');

export function jobTermCoverage(document, terms) {
  const text = normalize(document);
  if (!Array.isArray(terms)) throw new TypeError('Expected a list of required terms');
  const unique = [...new Set(terms.map(normalize).filter(Boolean))];
  const matched = [];
  const missing = [];

  for (const term of unique) {
    const phrase = escapeRegExp(term);
    // Unicode letter/number boundaries avoid matching SQL within NoSQL.
    const pattern = new RegExp(`(?:^|[^\\p{L}\\p{N}])${phrase}(?=$|[^\\p{L}\\p{N}])`, 'u');
    (pattern.test(text) ? matched : missing).push(term);
  }

  return {
    matched,
    missing,
    coveragePercent: unique.length ? Math.round(matched.length * 100 / unique.length) : null,
  };
}
