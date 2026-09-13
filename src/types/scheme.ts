export type Category = 'farmer' | 'woman' | 'student' | 'youth' | 'senior' | 'business' | 'general';
export type Gender = 'all' | 'female' | 'male';

export interface Scheme {
  id: string;
  slug: string;
  titleHindi: string;
  titleEnglish: string;
  shortDescription: string;
  state: string;
  category: Category[];
  gender: Gender;
  minAge: number;
  maxAge: number;
  maxIncomeLakhsPerYear: number;
  benefitsSummary: string;
  requiredDocuments: string[];
  officialApplyUrl: string;
  lastUpdated: string;
}