import { notFound } from 'next/navigation';
import allSchemesData from '@/data/all-schemes.json';
import { Scheme } from '@/types/scheme';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, FileText, ExternalLink, Calendar, MapPin, IndianRupee } from 'lucide-react';
import type { Metadata } from 'next';

const schemes = allSchemesData as unknown as Scheme[];

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return schemes
    .filter((s) => Boolean(s.slug))
    .map((s) => ({
      slug: s.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const scheme = schemes.find((s) => s?.slug === slug);
  if (!scheme) return { title: 'Scheme Not Found' };

  return {
    title: `${scheme.titleHindi || scheme.titleEnglish} 2026: Eligibility, Documents & Apply`,
    description: `${scheme.shortDescription} Fayda: ${scheme.benefitsSummary}.`,
  };
}

export default async function SchemeDetailPage({ params }: Props) {
  const { slug } = await params;
  const scheme = schemes.find((s) => s?.slug === slug);

  if (!scheme) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-950"
          >
            <ArrowLeft className="w-4 h-4" /> Sabhi Yojnaayein Dekhein
          </Link>
          <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full border border-blue-200">
            {scheme.state === 'all' ? 'Kendra Sarkar (Central)' : `${scheme.state.toUpperCase()} State`}
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
          <div className="mb-6">
            <h1 className="text-2xl sm:text-4xl font-black text-slate-950 leading-tight mb-2">
              {scheme.titleHindi}
            </h1>
            <p className="text-sm font-medium text-slate-500">{scheme.titleEnglish}</p>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 mb-1">
                <IndianRupee className="w-4 h-4" /> Khas Fayda (Direct Benefit)
              </span>
              <p className="text-lg sm:text-xl font-black text-emerald-950">
                {scheme.benefitsSummary}
              </p>
            </div>
            <a
              href={scheme.officialApplyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm px-5 py-3 rounded-xl transition-colors shadow-sm"
            >
              Direct Apply Link
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <span className="text-xs text-slate-500 font-bold mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Umra Seema (Age)
              </span>
              <p className="text-base font-extrabold text-slate-900">
                {scheme.minAge} se {scheme.maxAge} Saal
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <span className="text-xs text-slate-500 font-bold mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> Rajya (State)
              </span>
              <p className="text-base font-extrabold text-slate-900">
                {scheme.state === 'all' ? 'Sabhi Rajya (All India)' : scheme.state.toUpperCase()}
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <span className="text-xs text-slate-500 font-bold mb-1 flex items-center gap-1">
                <IndianRupee className="w-3.5 h-3.5" /> Aamdani Seema (Income)
              </span>
              <p className="text-base font-extrabold text-slate-900">
                Max ₹{scheme.maxIncomeLakhsPerYear} Lakh / Year
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-bold text-slate-900 mb-2">Yojana Ki Puri Jankari</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {scheme.shortDescription}
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Aavedan Ke Liye Zaroori Documents
            </h2>
            <ul className="space-y-2">
              {scheme.requiredDocuments.map((doc, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-400">
              Data Updated: 2026 • Official Government Portal Source
            </p>
            <a
              href={scheme.officialApplyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-800 text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              Official Website Par Jayein
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}