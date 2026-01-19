import { useCallback, useMemo } from 'react';
import type { FAQEntry, SearchResult } from '../types';
import {
  findBestMatch,
  getRandomSuggestions,
  groupByCategory,
} from '../utils/search';

/**
 * Props pro useFAQSearch hook
 */
interface UseFAQSearchProps {
  faqs: FAQEntry[];
  minScore?: number;
}

/**
 * Návratový typ useFAQSearch hooku
 */
interface UseFAQSearchReturn {
  /** Vyhledání nejlepší shody */
  search: (query: string) => SearchResult | null;
  /** Získání náhodných návrhů */
  getSuggestions: (limit?: number, exclude?: string[]) => string[];
  /** FAQ seskupené podle kategorie */
  categorizedFaqs: Record<string, FAQEntry[]>;
  /** Všechny FAQ položky */
  allFaqs: FAQEntry[];
}

/**
 * Hook pro práci s FAQ vyhledáváním
 */
export function useFAQSearch({
  faqs,
  minScore = 0.3,
}: UseFAQSearchProps): UseFAQSearchReturn {
  /**
   * Vyhledá nejlepší shodu pro dotaz
   */
  const search = useCallback(
    (query: string): SearchResult | null => {
      return findBestMatch(query, faqs, minScore);
    },
    [faqs, minScore]
  );

  /**
   * Vrátí náhodné návrhy
   */
  const getSuggestions = useCallback(
    (limit: number = 3, exclude: string[] = []): string[] => {
      return getRandomSuggestions(faqs, limit, exclude);
    },
    [faqs]
  );

  /**
   * FAQ seskupené podle kategorie
   */
  const categorizedFaqs = useMemo(() => groupByCategory(faqs), [faqs]);

  return {
    search,
    getSuggestions,
    categorizedFaqs,
    allFaqs: faqs,
  };
}
