import Link from 'next/link';
import schemesData from '@/data/all-schemes.json';
import EligibilityWizard from '@/components/EligibilityWizard';
import { Scheme } from '@/types/scheme';

export default function HomePage() {
  const schemes = Array.isArray(schemesData) ? (schemesData as Scheme[]) : [];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900">
      {/* Sober Top Header */}
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <Link href="/" className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
              <span className="text-sm sm:text-lg font-semibold tracking-tight text-stone-900">
                Jan Kalyan Seva
              </span>
              <span className="hidden sm:inline-block text-[11px] font-medium px-2 py-0.5 rounded bg-stone-100 text-stone-600 border border-stone-200">
                Portal
              </span>
            </Link>
            <p className="text-xs text-stone-500 hidden sm:block">
              Government Welfare Schemes Directory
            </p>
          </div>

          <nav className="flex items-center gap-3 sm:gap-5 text-xs sm:text-sm text-stone-600 shrink-0">
            <Link href="/" className="text-stone-900 font-medium whitespace-nowrap">
              <span className="sm:hidden">Schemes ({schemes.length})</span>
              <span className="hidden sm:inline">All Schemes ({schemes.length})</span>
            </Link>
            <a
              href="#schemes-list"
              className="hover:text-stone-900 transition-colors whitespace-nowrap"
            >
              Browse
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main id="schemes-list" className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-8">
        <EligibilityWizard allSchemes={schemes} />
      </main>
    </div>
  );
}