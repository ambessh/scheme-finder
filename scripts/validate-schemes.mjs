import fs from 'fs';
import path from 'path';

const filePath = path.resolve('src/data/all-schemes.json');
const rawData = fs.readFileSync(filePath, 'utf-8');

let schemes;
try {
  schemes = JSON.parse(rawData);
} catch (err) {
  console.error('❌ JSON Syntax Error:', err.message);
  process.exit(1);
}

if (!Array.isArray(schemes)) {
  console.error('❌ Root of all-schemes.json must be an Array.');
  process.exit(1);
}

const errors = [];
const seenSlugs = new Set();
const seenIds = new Set();
const ALLOWED_GENDERS = new Set(['all', 'male', 'female']);

schemes.forEach((item, index) => {
  const prefix = `Scheme #${index + 1} (${item.slug || 'MISSING_SLUG'}):`;

  if (!item.id || typeof item.id !== 'string') errors.push(`${prefix} missing or invalid 'id'`);
  if (!item.slug || typeof item.slug !== 'string') {
    errors.push(`${prefix} missing or invalid 'slug'`);
  } else {
    if (seenSlugs.has(item.slug)) errors.push(`${prefix} DUPLICATE slug '${item.slug}'`);
    seenSlugs.add(item.slug);
  }
  if (seenIds.has(item.id)) errors.push(`${prefix} DUPLICATE id '${item.id}'`);
  seenIds.add(item.id);

  if (!item.titleEnglish) errors.push(`${prefix} missing 'titleEnglish'`);
  if (!item.titleHindi) errors.push(`${prefix} missing 'titleHindi'`);
  if (!item.benefitsSummary) errors.push(`${prefix} missing 'benefitsSummary'`);

  if (!Array.isArray(item.category) || item.category.length === 0) {
    errors.push(`${prefix} 'category' must be a non-empty array of strings`);
  }
  if (!Array.isArray(item.requiredDocuments) || item.requiredDocuments.length === 0) {
    errors.push(`${prefix} 'requiredDocuments' must be a non-empty array of strings`);
  }

  if (typeof item.minAge !== 'number' || typeof item.maxAge !== 'number' || item.minAge > item.maxAge) {
    errors.push(`${prefix} invalid age criteria (min: ${item.minAge}, max: ${item.maxAge})`);
  }

  if (!ALLOWED_GENDERS.has(item.gender)) {
    errors.push(`${prefix} invalid gender '${item.gender}'. Must be 'all', 'male', or 'female'`);
  }

  if (!item.officialApplyUrl || !item.officialApplyUrl.startsWith('http')) {
    errors.push(`${prefix} invalid 'officialApplyUrl': must start with http/https`);
  }
});

if (errors.length > 0) {
  console.error(`\n❌ Found ${errors.length} validation issues:`);
  errors.forEach((e) => console.error(` - ${e}`));
  process.exit(1);
} else {
  console.log(`\n✅ Perfect! All ${schemes.length} schemes passed validation.`);
}
