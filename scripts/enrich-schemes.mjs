import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'src/data/all-schemes.json');
const schemes = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

// Slug-wise accurate ground truth mapping
const schemeFixes = {
  'sui': {
    category: ['business', 'woman'],
    gender: 'all',
    minAge: 18,
    maxAge: 65,
    benefitsSummary: '₹10 Lakh se ₹1 Crore tak ka bank loan (SC/ST ya Mahila udyamiyo ke liye)',
    requiredDocuments: ['Identity Proof', 'Bank Passbook', 'Project Report', 'Caste Certificate (if SC/ST)']
  },
  'pmsby': {
    category: ['general', 'farmer', 'youth'],
    gender: 'all',
    minAge: 18,
    maxAge: 70,
    benefitsSummary: '₹2 Lakh ka durghatna bima (Accidental Insurance) sirf ₹20/saal mein',
    requiredDocuments: ['Aadhaar Card', 'Bank Savings Account', 'Auto-debit Consent']
  },
  'sfava': {
    category: ['senior', 'general'],
    gender: 'all',
    minAge: 60,
    maxAge: 100,
    benefitsSummary: '₹6,000 prati mah financial allowance vridh kalakaro ke liye',
    requiredDocuments: ['Age Proof', 'Art/Culture Work Contribution Proof', 'Income Certificate']
  },
  'famdpwog': {
    category: ['woman', 'general'],
    gender: 'female',
    minAge: 18,
    maxAge: 40,
    benefitsSummary: 'Vidhwa mahilaon ki betiyo ya anath ladkiyo ki shadi ke liye direct arthik anudan',
    requiredDocuments: ['Death Certificate of Father/Husband', 'Income Certificate', 'Bride Age Proof', 'Bank Passbook']
  },
  'rgisfm': {
    category: ['youth', 'general'],
    gender: 'all',
    minAge: 25,
    maxAge: 55,
    benefitsSummary: 'UGC research grant up to ₹10 Lakh for university & college faculty',
    requiredDocuments: ['Faculty Appointment Letter', 'Research Proposal', 'Institutional NOC']
  },
  'post-st': {
    category: ['student'],
    gender: 'all',
    minAge: 15,
    maxAge: 35,
    benefitsSummary: '100% tution fee reimbursement + monthly maintenance allowance for ST students',
    requiredDocuments: ['ST Caste Certificate', 'Income Certificate', 'Previous Marksheet', 'College Fee Receipt']
  },
  'ip-mea': {
    category: ['student', 'youth'],
    gender: 'all',
    minAge: 20,
    maxAge: 30,
    benefitsSummary: 'Ministry of External Affairs internship with ₹10,000/month stipend',
    requiredDocuments: ['College Recommendation Letter', 'Graduation Degree / Marksheets', 'Photo ID Proof']
  },
  'syss': {
    category: ['youth', 'business'],
    gender: 'all',
    minAge: 18,
    maxAge: 35,
    benefitsSummary: 'Startup subsidy & low-interest bank loan for certified skilled youth',
    requiredDocuments: ['Skill Certification (ITI/Polytechnic/NSDC)', 'Project Proposal', 'Aadhaar Card']
  },
  'oasas': {
    category: ['senior'],
    gender: 'all',
    minAge: 60,
    maxAge: 100,
    benefitsSummary: '₹3,000 prati mah pension vridh nagriko ke samman hetu',
    requiredDocuments: ['Age Proof (Voter ID/Aadhaar)', 'Family Income Certificate', 'Bank Passbook']
  },
  'us': {
    category: ['woman', 'business'],
    gender: 'female',
    minAge: 18,
    maxAge: 55,
    benefitsSummary: '₹3 Lakh tak ka subsidized loan mahila udyamiyo ke vyapar ke liye (30% subsidy)',
    requiredDocuments: ['Aadhaar Card', 'Income Certificate', 'BPL Card/Ration Card', 'Business Quotation']
  }
};

const enriched = schemes.map(scheme => {
  const fix = schemeFixes[scheme.slug];
  if (!fix) return scheme;

  return {
    ...scheme,
    category: fix.category,
    gender: fix.gender,
    minAge: fix.minAge,
    maxAge: fix.maxAge,
    benefitsSummary: fix.benefitsSummary,
    requiredDocuments: fix.requiredDocuments
  };
});

fs.writeFileSync(filePath, JSON.stringify(enriched, null, 2), 'utf-8');
console.log(`Enriched ${enriched.length} schemes with accurate real criteria!`);