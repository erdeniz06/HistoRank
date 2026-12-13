import { BookRecommendation, Leader } from '../types';
import { CURATED_BOOKS_PART_1 } from './books/curatedPart1';
import { CURATED_BOOKS_PART_2 } from './books/curatedPart2';
import { CURATED_BOOKS_PART_3 } from './books/curatedPart3';
import {
  COUNTRY_BOOK_POOLS,
  ERA_FALLBACK_BOOKS,
  SUBCATEGORY_BOOK_POOLS,
  selectThreeBooksFromPool,
} from './books/eraCountryBooks';

export const CURATED_LEADER_BOOKS: Record<string, BookRecommendation[]> = {
  ...CURATED_BOOKS_PART_1,
  ...CURATED_BOOKS_PART_2,
  ...CURATED_BOOKS_PART_3,
};

export function getRecommendedBooks(leader: Leader): BookRecommendation[] {
  if (leader.recommendedBooks && leader.recommendedBooks.length >= 3) {
    return leader.recommendedBooks.slice(0, 3);
  }

  const curated = CURATED_LEADER_BOOKS[leader.id];
  if (curated && curated.length >= 3) {
    return curated.slice(0, 3);
  }

  const subPool = leader.subCategory ? SUBCATEGORY_BOOK_POOLS[leader.subCategory] : undefined;
  const countryPool = COUNTRY_BOOK_POOLS[leader.category];
  const eraPool = ERA_FALLBACK_BOOKS[leader.era] || ERA_FALLBACK_BOOKS['20th'];

  const basePool = subPool || countryPool || eraPool;

  // Guarantee exactly 3 distinct, real books even if a specific pool has fewer than 3
  const combined: BookRecommendation[] = [];
  const seen = new Set<string>();
  const addFrom = (items?: BookRecommendation[]) => {
    if (!items) return;
    for (const item of items) {
      if (!seen.has(item.title)) {
        seen.add(item.title);
        combined.push(item);
      }
    }
  };

  addFrom(selectThreeBooksFromPool(basePool, leader));
  if (combined.length < 3) addFrom(countryPool);
  if (combined.length < 3) addFrom(eraPool);
  if (combined.length < 3) addFrom(ERA_FALLBACK_BOOKS.all);

  return combined.slice(0, 3);
}
