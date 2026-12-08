import { notFound } from 'next/navigation';
import allSchemesData from '@/data/all-schemes.json';
import { Scheme } from '@/types/scheme';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  ExternalLink,
  Calendar,
  MapPin,
  IndianRupee,
  ShieldAlert,
  Share2,
} from 'lucide-react';
import type { Metadata } from 'next';

const schemes = allSchemesData as unknown as Scheme[];

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return schemes
    .filter((s) => Boolean(s?.slug && typeof s.slug === 'string'))
    .map((s) => ({
      slug: s.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const scheme = schemes.find((s) => s?.slug === slug);
  if (!scheme) return { title: 'Scheme Not Found | Jan Kalyan Seva' };

  const title = scheme.titleHindi || scheme.titleEnglish;
  return {
    title: `${title} 2026: Patrata, Documents & Online Apply`,
    description: `${scheme.titleEnglish} eligibility criteria, required documents checklist, benefits (${scheme.benefitsSummary}) and direct official application link.`,
  };
}

export default async function SchemeDetailPage({ params }: Props) {
  const { slug } = await params;
  const scheme = schemes.find((s) => s?.slug === slug);

  if (!scheme) {
    notFound();
  }

  // Safe Fallbacks
  const categories = Array.isArray(scheme.category)
    ? scheme.category
    : scheme.category
    ? [scheme.category]
    : ['General'];

  const documents = Array.isArray(scheme.requiredDocuments)
    ? scheme.requiredDocuments
    : [
        'Aadhaar Card (आधार कार्ड)',
        'Bank Passbook (बैंक खाता विवरण)',
        'Passport Size Photograph',
        'Mobile Number linked with Aadhaar',
      ];

  const applyUrl = scheme.officialApplyUrl || 'https://www.myscheme.gov.in';

  // WhatsApp Share Message
  const shareText = encodeURIComponent(
    `*${scheme.titleHindi || scheme.titleEnglish}*\n\n` +
      `Fayda: ${scheme.benefitsSummary}\n` +
      `Eligibility aur apply link yahan dekhein: https://jankalyanseva.in/scheme/${scheme.slug}`
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-950 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Sabhi Yojnaayein Dekhein
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full border border-blue-200">
              {scheme.state === 'all'
                ? 'Kendra Sarkar (Central)'
                : `${scheme.state.toUpperCase()} State`}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
          {/* Tags & Badges */}
          <div className="mb-6">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {categories.map((cat, idx) => (
                <span
                  key={idx}
                  className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200"
                >
                  {cat}
                </span>
              ))}
              {scheme.gender !== 'all' && (
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-200">
                  {scheme.gender === 'female'
                    ? 'Kewal Mahilaon Ke Liye'
                    : 'Kewal Purushon Ke Liye'}
                </span>
              )}
            </div>

            {/* Scheme Title */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 leading-tight mb-2">
              {scheme.titleHindi || scheme.titleEnglish}
            </h1>
            {scheme.titleEnglish && scheme.titleEnglish !== scheme.titleHindi && (
              <p className="text-sm sm:text-base font-medium text-slate-500">
                {scheme.titleEnglish}
              </p>
            )}
          </div>

          {/* Direct Benefit Highlight Card */}
          <div className="bg-emerald-50 border border-emerald-200/90 rounded-2xl p-5 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 mb-1">
                <IndianRupee className="w-4 h-4" /> Khas Fayda (Direct Benefit)
              </span>
              <p className="text-lg sm:text-xl font-black text-emerald-950 leading-snug">
                {scheme.benefitsSummary}
              </p>
            </div>
            <a
              href={applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm px-5 py-3 rounded-xl transition-colors shadow-sm"
            >
              Direct Apply Link
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Quick Eligibility Overview Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <span className="text-xs text-slate-500 font-bold mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Umra Seema (Age)
              </span>
              <p className="text-base font-extrabold text-slate-900">
                {scheme.minAge ? `${scheme.minAge} se ${scheme.maxAge || 60} Saal` : 'Sabhi Ke Liye'}
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <span className="text-xs text-slate-500 font-bold mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> Kshetradhikar (State)
              </span>
              <p className="text-base font-extrabold text-slate-900">
                {scheme.state === 'all'
                  ? 'Sabhi Rajya (All India)'
                  : scheme.state.toUpperCase()}
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <span className="text-xs text-slate-500 font-bold mb-1 flex items-center gap-1">
                <IndianRupee className="w-3.5 h-3.5" /> Aamdani Seema (Income)
              </span>
              <p className="text-base font-extrabold text-slate-900">
                {scheme.maxIncomeLakhsPerYear
                  ? `Max ₹${scheme.maxIncomeLakhsPerYear} Lakh/Year`
                  : 'Niyamit Shartein Lagu'}
              </p>
            </div>
          </div>

          {/* Scheme Description */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-slate-900 mb-2">Yojana Ki Puri Jankari</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {scheme.shortDescription}
            </p>
          </div>

          {/* In-Content Ad Placeholder (AdSense Ready) */}
          <div className="w-full my-8 py-5 bg-slate-100 border border-dashed border-slate-300 rounded-2xl flex items-center justify-center text-xs text-slate-400 font-medium tracking-wider uppercase">
            Sponsored Placement / Advertisement
          </div>

          {/* Required Documents Checklist */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Aavedan Ke Liye Zaroori Documents Checklist
            </h2>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5">
              <ul className="space-y-3">
                {documents.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="font-medium">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Viral WhatsApp Share Option */}
          <div className="mb-8 p-4 bg-emerald-50/50 border border-emerald-200/80 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-emerald-950 font-medium text-center sm:text-left">
              Kya aapke kisi dost ya parivar ko is yojana ki zaroorat hai? Jankari share karein:
            </div>
            <a
              href={`https://api.whatsapp.com/send?text=${shareText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-xs shrink-0"
            >
              <Share2 className="w-3.5 h-3.5" /> WhatsApp Par Bhejein
            </a>
          </div>

          {/* Legal Compliance & Disclaimer Box */}
          <div className="mb-8 p-4 bg-amber-50/80 border border-amber-200 rounded-2xl flex items-start gap-3 text-xs text-amber-900 leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold mb-0.5">Zaroori Soochana:</p>
              <p>
                Jan Kalyan Seva ek niji educational guide hai aur kisi bhi sarkari agency se
                affiliated nahi hai. Aavedan karne se pehle kripya official sarkari portal par niyam
                aur shartein zaroor jaanch lein.
              </p>
            </div>
          </div>

          {/* Bottom Action CTA */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-400">
              Data Updated: 2026 • Official Government Portal Source
            </p>
            <a
              href={applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-800 text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors shadow-sm"
            >
              Official Portal Par Aavedan Karein
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}