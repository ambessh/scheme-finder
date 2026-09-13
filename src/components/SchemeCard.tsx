import { Scheme } from '@/types/scheme';
import { CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function SchemeCard({ scheme }: { scheme: Scheme }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            {scheme.state === 'all' ? 'All India' : scheme.state.toUpperCase()}
          </span>
          <span className="text-xs text-slate-400 font-medium">Age: {scheme.minAge}-{scheme.maxAge} yrs</span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 leading-snug mb-1">
          {scheme.titleHindi || scheme.titleEnglish}
        </h3>
        {scheme.titleHindi && scheme.titleEnglish && (
          <p className="text-xs text-slate-500 mb-3">{scheme.titleEnglish}</p>
        )}

        <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 mb-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-800 mb-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            Fayda (Benefit):
          </div>
          <p className="text-sm font-semibold text-blue-950 leading-relaxed">
            {scheme.benefitsSummary}
          </p>
        </div>

        <p className="text-xs text-slate-600 line-clamp-2 mb-4">
          {scheme.shortDescription}
        </p>

        <div className="mb-4">
          <div className="flex items-center gap-1 text-xs font-semibold text-slate-700 mb-1.5">
            <FileText className="w-3.5 h-3.5 text-slate-500" />
            Zaroori Documents:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {scheme.requiredDocuments.slice(0, 3).map((doc, idx) => (
              <span key={idx} className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                {doc}
              </span>
            ))}
            {scheme.requiredDocuments.length > 3 && (
              <span className="text-[11px] text-slate-500 px-1 py-0.5">
                +{scheme.requiredDocuments.length - 3} aur
              </span>
            )}
          </div>
        </div>
      </div>

      <Link
        href={`/scheme/${scheme.slug}`}
        className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold py-2.5 px-4 rounded-xl transition-colors shadow-sm"
      >
        Puri Jankari & Apply Karein
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}