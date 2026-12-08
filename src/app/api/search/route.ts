import { NextResponse } from 'next/server';
import localSchemes from '@/data/all-schemes.json';
import { Scheme } from '@/types/scheme';

const SYNONYMS: Record<string, string[]> = {
  // Mazdoor / Labour / BOCW / Unorganized Worker
  majdoor: [
    'mazdoor', 'shramik', 'labour', 'labor', 'worker', 'construction', 
    'asangathit', 'e-shram', 'eshram', 'karmkar', 'karmchari', 'bocw', 
    'nrega', 'mgnrega', 'dihadi', 'unorganized', 'employment', 'kalyan board'
  ],
  mazdoor: [
    'majdoor', 'shramik', 'labour', 'labor', 'worker', 'construction', 
    'asangathit', 'e-shram', 'eshram', 'karmkar', 'bocw', 'nrega', 'mgnrega', 'dihadi'
  ],
  shramik: [
    'majdoor', 'mazdoor', 'labour', 'labor', 'worker', 'e-shram', 'eshram', 
    'karmkar', 'bocw', 'construction', 'asangathit'
  ],
  labour: [
    'majdoor', 'mazdoor', 'shramik', 'worker', 'employment', 'bocw', 'construction', 'labor'
  ],
  labor: [
    'majdoor', 'mazdoor', 'shramik', 'worker', 'employment', 'bocw', 'construction', 'labour'
  ],
  worker: [
    'majdoor', 'mazdoor', 'shramik', 'labour', 'construction', 'e-shram', 'karmkar'
  ],

  // Ladli / Women / Girl Child / Widow
  ladli: [
    'ladki', 'behna', 'kanya', 'beti', 'balika', 'women', 'mahila', 
    'lakshmi', 'sukanya', 'matritva', 'janani'
  ],
  behna: ['ladli', 'ladki', 'sister', 'women', 'mahila', 'lakshmi'],
  mahila: [
    'woman', 'women', 'girl', 'widow', 'vidhwa', 'female', 'beti', 
    'ladli', 'kanya', 'balika', 'nari', 'matru'
  ],
  vidhwa: ['widow', 'mahila', 'women', 'destitute', 'pension'],
  beti: ['ladli', 'kanya', 'balika', 'girl', 'daughter', 'sukanya', 'shiksha'],

  // Farmer / Kheti / Agriculture
  kisan: [
    'farmer', 'krishi', 'crop', 'agriculture', 'kheti', 'fasal', 
    'bima', 'pm-kisan', 'kcc', 'sinchai', 'dhan', 'gehu', 'khad', 'tractor'
  ],
  farmer: ['kisan', 'krishi', 'crop', 'agriculture', 'kheti', 'fasal', 'kcc', 'sinchai'],
  kheti: ['kisan', 'farmer', 'krishi', 'agriculture', 'fasal', 'sinchai', 'tractor'],

  // Housing / Ghar
  awas: ['aawas', 'house', 'housing', 'home', 'ghar', 'pmay', 'shelter', 'makan', 'indiramma'],
  ghar: ['awas', 'aawas', 'house', 'housing', 'home', 'pmay', 'makan'],

  // Pension & Senior Citizens
  pension: ['samman', 'allowance', 'vridh', 'senior', 'vriddha', 'old age', 'social security', 'eps'],
  vridh: ['senior', 'vriddha', 'pension', 'old age', 'samman'],

  // Loans / Business / Mudra / Subsidy
  loan: [
    'rin', 'credit', 'subsidy', 'mudra', 'stand-up', 'udyogini', 
    'business', 'vyapar', 'swarojgar', 'finance', 'dhan'
  ],
  vyapar: ['business', 'msme', 'loan', 'mudra', 'udyog', 'startup', 'dukan'],

  // Students / Education / Scholarships
  student: ['scholarship', 'shiksha', 'matric', 'college', 'tuition', 'chhatravritti', 'padhai', 'school', 'vidyarthi'],
  scholarship: ['student', 'shiksha', 'matric', 'college', 'allowance', 'tuition', 'chhatravritti', 'vidyarthi'],
  chhatravritti: ['scholarship', 'student', 'shiksha', 'matric', 'vidyarthi'],

  // Health / Hospital / Bima
  bima: ['insurance', 'suraksha', 'cover', 'accidental', 'ayushman', 'aarogya', 'health', 'swasthya', 'medical', 'hospital', 'ilaj'],
  ayushman: ['health', 'hospital', 'bima', 'insurance', 'ilaj', 'swasthya', 'golden card', 'pmjay'],
  ilaj: ['health', 'hospital', 'swasthya', 'medical', 'ayushman', 'bima'],

  // Ration / Food
  ration: ['rashan', 'khadya', 'anna', 'food', 'grain', 'pds', 'quota'],
  rashan: ['ration', 'khadya', 'anna', 'food', 'grain', 'pds', 'quota'],
};

function normalize(str: string): string {
  return str
    .toLowerCase()
    .replace(/z/g, 'j')
    .replace(/w/g, 'v')
    .replace(/sh/g, 's')
    .replace(/aa/g, 'a')
    .replace(/ee/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/[^a-z0-9\s]/g, ' ')
    .trim();
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q')?.trim() || '';

  const allSchemes = (localSchemes as unknown as Scheme[]) || [];

  if (!q) {
    return NextResponse.json({ query: '', total: allSchemes.length, schemes: allSchemes });
  }

  const queryTokens = q.toLowerCase().split(/\s+/).filter(Boolean);

  const matched = allSchemes.filter((scheme) => {
    const rawContent = [
      scheme.titleEnglish || '',
      scheme.titleHindi || '',
      scheme.shortDescription || '',
      scheme.benefitsSummary || '',
      scheme.state || '',
      scheme.gender || '',
      ...(Array.isArray(scheme.category) ? scheme.category : [scheme.category || '']),
      ...(Array.isArray(scheme.requiredDocuments) ? scheme.requiredDocuments : []),
    ].join(' ');

    const lowerContent = rawContent.toLowerCase();
    const normContent = normalize(rawContent);

    return queryTokens.every((token) => {
      const normToken = normalize(token);

      // 1. Direct raw and normalized match
      if (lowerContent.includes(token) || normContent.includes(normToken)) {
        return true;
      }

      // 2. Synonyms expansion match
      const synList = [
        ...(SYNONYMS[token] || []),
        ...(SYNONYMS[normToken] || []),
      ];

      for (const syn of synList) {
        if (lowerContent.includes(syn) || normContent.includes(normalize(syn))) {
          return true;
        }
      }

      return false;
    });
  });

  return NextResponse.json({
    query: q,
    total: matched.length,
    schemes: matched,
  });
}