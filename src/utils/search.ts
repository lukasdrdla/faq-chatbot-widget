import type { FAQEntry, SearchResult } from '../types';

/**
 * Tokenizuje text - převede na lowercase, odstraní interpunkci, rozdělí na slova
 */
export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Odstranění diakritiky pro lepší matching
    .replace(/[^\w\s]/g, '') // Odstranění interpunkce
    .split(/\s+/)
    .filter((word) => word.length > 1); // Pouze slova delší než 1 znak
}

/**
 * Spočítá skóre shody mezi dotazem a FAQ položkou
 */
export function calculateScore(query: string, faq: FAQEntry): number {
  const queryTokens = tokenize(query);

  if (queryTokens.length === 0) return 0;

  let score = 0;
  const keywordsLower = faq.keywords.map((k) => k.toLowerCase());
  const questionTokens = tokenize(faq.question);
  const patternsTokens = (faq.patterns || []).flatMap((p) => tokenize(p));

  for (const token of queryTokens) {
    // Přesná shoda s keyword = nejvyšší skóre
    if (keywordsLower.includes(token)) {
      score += 1.0;
      continue;
    }

    // Částečná shoda s keyword (token je součástí keyword nebo naopak)
    const partialKeywordMatch = keywordsLower.some(
      (k) => k.includes(token) || token.includes(k)
    );
    if (partialKeywordMatch) {
      score += 0.5;
      continue;
    }

    // Shoda s patterns
    if (patternsTokens.includes(token)) {
      score += 0.4;
      continue;
    }

    // Shoda s textem otázky
    if (questionTokens.includes(token)) {
      score += 0.3;
      continue;
    }

    // Částečná shoda s textem otázky
    const partialQuestionMatch = questionTokens.some(
      (q) => q.includes(token) || token.includes(q)
    );
    if (partialQuestionMatch) {
      score += 0.2;
    }
  }

  // Normalizace skóre podle počtu tokenů
  return score / queryTokens.length;
}

/**
 * Najde nejlepší shodu pro dotaz
 * @returns FAQ položka nebo null pokud žádná nedosáhne minimálního skóre
 */
export function findBestMatch(
  query: string,
  faqs: FAQEntry[],
  minScore: number = 0.3
): SearchResult | null {
  if (!query.trim() || faqs.length === 0) return null;

  let bestResult: SearchResult | null = null;

  for (const faq of faqs) {
    const score = calculateScore(query, faq);

    if (score >= minScore && (!bestResult || score > bestResult.score)) {
      bestResult = { faq, score };
    }
  }

  return bestResult;
}

/**
 * Vrátí náhodné návrhy z FAQ položek
 */
export function getRandomSuggestions(
  faqs: FAQEntry[],
  limit: number = 3,
  exclude: string[] = []
): string[] {
  const availableFaqs = faqs.filter((faq) => !exclude.includes(faq.id));

  // Zamíchání pole (Fisher-Yates shuffle)
  const shuffled = [...availableFaqs];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, limit).map((faq) => faq.question);
}

/**
 * Vrátí kategorizované FAQ položky
 */
export function groupByCategory(faqs: FAQEntry[]): Record<string, FAQEntry[]> {
  return faqs.reduce((groups, faq) => {
    const category = faq.category || 'Ostatní';
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(faq);
    return groups;
  }, {} as Record<string, FAQEntry[]>);
}
