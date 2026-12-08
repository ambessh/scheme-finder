import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

const EXISTING_JSON_PATH = path.resolve('src/data/all-schemes.json');
const CSV_INPUT_PATH = path.resolve('data/myscheme-dataset.csv');

if (!fs.existsSync(CSV_INPUT_PATH)) {
  console.error(`❌ CSV file nahi mili: ${CSV_INPUT_PATH}`);
  console.log('Kripya Kaggle se downloaded valid CSV ko "data/myscheme-dataset.csv" par save karein.');
  process.exit(1);
}

const existingSchemes = JSON.parse(fs.readFileSync(EXISTING_JSON_PATH, 'utf-8'));
const seenSlugs = new Set(existingSchemes.map((s) => s.slug));

const csvContent = fs.readFileSync(CSV_INPUT_PATH, 'utf-8');
if (csvContent.trim().startsWith('404:')) {
  console.error('❌ Uploaded CSV file 404 error page hai (valid data nahi hai). Kaggle se fresh CSV download karein.');
  process.exit(1);
}

const records = parse(csvContent, {
  columns: true,
  skip_empty_lines: true,
  trim: true,
});

function createSlug(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function mapCategory(rawCat = '') {
  const c = rawCat.toLowerCase();
  const cats = [];
  if (c.includes('agri') || c.includes('farm') || c.includes('kisan')) cats.push('farmer');
  if (c.includes('edu') || c.includes('scholar') || c.includes('student')) cats.push('student');
  if (c.includes('women') || c.includes('girl') || c.includes('child') || c.includes('mahila')) cats.push('woman');
  if (c.includes('busi') || c.includes('msme') || c.includes('skill') || c.includes('employ')) cats.push('business', 'youth');
  if (c.includes('senior') || c.includes('pension') || c.includes('social')) cats.push('senior');
  if (c.includes('labour') || c.includes('worker') || c.includes('construct')) cats.push('labour', 'majdoor');
  return cats.length > 0 ? [...new Set(cats)] : ['general'];
}

function mapState(rawState = '') {
  const s = rawState.toLowerCase().trim();
  if (!s || s === 'all' || s.includes('central') || s.includes('india') || s.includes('ministry')) {
    return 'all';
  }
  return createSlug(s);
}

let addedCount = 0;

records.forEach((row) => {
  const titleEnglish = row.scheme_name || row.title || row.Scheme_Name || '';
  if (!titleEnglish) return;

  const rawSlug = row.slug || createSlug(titleEnglish);
  if (!rawSlug || seenSlugs.has(rawSlug)) return;

  const rawDocs = row.documents || row.required_documents || 'Aadhaar Card, Bank Passbook, Residence Proof';
  const docsArray = rawDocs
    .split(/[\n,;|]+/)
    .map((d) => d.trim())
    .filter((d) => d.length > 2);

  const newScheme = {
    id: `scheme-${existingSchemes.length + addedCount + 1}`,
    slug: rawSlug,
    titleHindi: row.title_hindi || titleEnglish,
    titleEnglish: titleEnglish,
    shortDescription: (row.details || row.description || titleEnglish).slice(0, 220),
    state: mapState(row.state || row.level),
    category: mapCategory(row.category || row.schemeCategory),
    gender: (row.details || '').toLowerCase().includes('only for women') ? 'female' : 'all',
    minAge: 18,
    maxAge: 70,
    maxIncomeLakhsPerYear: 5,
    benefitsSummary: (row.benefits || 'Direct financial & welfare assistance under government guidelines').slice(0, 180),
    requiredDocuments: docsArray.length > 0 ? docsArray : ['Aadhaar Card', 'Bank Account Passbook'],
    officialApplyUrl: row.url || row.link || `https://www.myscheme.gov.in/schemes/${rawSlug}`,
    lastUpdated: '2026',
  };

  existingSchemes.push(newScheme);
  seenSlugs.add(rawSlug);
  addedCount++;
});

fs.writeFileSync(EXISTING_JSON_PATH, JSON.stringify(existingSchemes, null, 2), 'utf-8');
console.log(`✅ Success! ${addedCount} nayi schemes add hui. Total schemes: ${existingSchemes.length}`);
