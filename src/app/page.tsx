import EligibilityWizard from '@/components/EligibilityWizard';
import { getTotalSchemesCount } from '@/utils/matcher';
import { ShieldCheck, Zap, Users } from 'lucide-react';

export default function Home() {
  const totalCount = getTotalSchemesCount();

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-blue-600 text-white font-black text-sm px-2.5 py-1 rounded-xl">
              YojanaMitra
            </span>
            <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
              Sarkari Yojana Eligibility Checker
            </span>
          </div>
          <span className="text-xs bg-emerald-50 text-emerald-700 font-medium px-2.5 py-1 rounded-full border border-emerald-200">
            Live 2026 Database
          </span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-4 pt-8 pb-4 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-2">
          Kendra Aur Rajya Sarkar Ki Sabhi Yojnaayein
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto mb-6">
          Kisan, Mahila, Chhatra aur Vyapariyon ke liye direct sarkari subsidy aur sahayata.
        </p>

        {/* Feature Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600 mb-6">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            100% Free & Direct Links
          </span>
          <span className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-amber-500" />
            Instant 30-Sec Check
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-blue-600" />
            Central + State Schemes
          </span>
        </div>
      </section>

      {/* Main Wizard Form & Results */}
      <section className="max-w-5xl mx-auto px-4">
        <EligibilityWizard totalCount={totalCount} />
      </section>
    </main>
  );
}