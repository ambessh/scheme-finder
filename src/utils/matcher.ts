import allSchemesData from '@/data/all-schemes.json';
import { Scheme, Gender, Category } from '@/types/scheme';

const SCHEMES: Scheme[] = allSchemesData as unknown as Scheme[];

export interface UserInput {
  age: number;
  gender: Gender;
  state: string;
  incomeLakhs: number;
  category: Category | 'all';
}

export function findEligibleSchemes(input: UserInput): Scheme[] {
  return SCHEMES.filter((scheme) => {
    // 1. Age check
    if (input.age < scheme.minAge || input.age > scheme.maxAge) return false;

    // 2. Gender check
    if (scheme.gender !== 'all' && scheme.gender !== input.gender) return false;

    // 3. State check
    if (scheme.state !== 'all' && scheme.state.toLowerCase() !== input.state.toLowerCase()) return false;

    // 4. Income check
    if (input.incomeLakhs > scheme.maxIncomeLakhsPerYear) return false;

    // 5. Category check
    if (input.category && input.category !== 'all') {
      const cats = Array.isArray(scheme.category) ? scheme.category : [scheme.category];
      if (!cats.includes(input.category as Category) && !cats.includes('general')) {
        return false;
      }
    }

    return true;
  });
}

export function getTotalSchemesCount(): number {
  return SCHEMES.length;
}
