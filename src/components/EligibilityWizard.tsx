'use client';

import { useState } from 'react';
import { UserInput, findEligibleSchemes } from '@/utils/matcher';
import { Scheme, Category, Gender } from '@/types/scheme';
import SchemeCard from './SchemeCard';
import { Search, RotateCcw, Sparkles } from 'lucide-react';

export default function EligibilityWizard({ totalCount }: { totalCount: number }) {
  const [age, setAge] = useState<number>(24);
  const [gender, setGender] = useState<Gender>('male');
  const [state, setState] = useState<string>('up');
  const [category, setCategory] = useState<Category>('farmer');
  const [incomeLakhs, setIncomeLakhs] = useState<number>(2);

  const [results, setResults] = useState<Scheme[] | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const input: UserInput = { age, gender, state, category, incomeLakhs };
    const matched = findEligibleSchemes(input);
    setResults(matched);
    setHasSearched(true);
  };

  const handleReset = () => {
    setResults(null);
    setHasSearched(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Search Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg shadow-slate-100 mb-8">
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            {totalCount}+ Sarkari Yojanaen Live
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Apni Patrata (Eligibility) Check Karein
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Bas apni 4-5 details bharein aur dekhein aapko kis scheme se fayda milega
          </p>
        </div>

        <form onSubmit={handleSearch} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Age */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Umra (Age): <span className="text-blue-600 font-black text-sm">{age} Saal</span>
              </label>
              <input
                type="range"
                min="14"
                max="80"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Ling (Gender)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all ${
                    gender === 'male'
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Purush (Male)
                </button>
                <button
                  type="button"
                  onClick={() => setGender('female')}
                  className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all ${
                    gender === 'female'
                      ? 'bg-pink-600 text-white border-pink-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Mahila (Female)
                </button>
              </div>
            </div>

            {/* State */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Rajya (State)
              </label>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm font-medium rounded-xl p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="up">Uttar Pradesh</option>
                <option value="mp">Madhya Pradesh</option>
                <option value="bihar">Bihar</option>
                <option value="rajasthan">Rajasthan</option>
                <option value="maharashtra">Maharashtra</option>
                <option value="all">Any / Other State</option>
              </select>
            </div>

            {/* Category / Profession */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Aap Kaun Hain? (Category)
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm font-medium rounded-xl p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="farmer">Kisan (Farmer)</option>
                <option value="student">Student / Chhatra</option>
                <option value="woman">Mahila / Grihini</option>
                <option value="business">Chhota Vyapari (Shopkeeper/Vendor)</option>
                <option value="youth">Berozgar / Yuva (Job Seeker)</option>
                <option value="senior">Varishtha Nagrik (Senior Citizen)</option>
              </select>
            </div>
          </div>

          {/* Income */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Parivar ki Salana Aamdani (Family Income):{' '}
              <span className="text-emerald-700 font-black text-sm">
                {incomeLakhs >= 10 ? '₹10 Lakh+ / Any' : `Up to ₹${incomeLakhs} Lakh / Year`}
              </span>
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={incomeLakhs}
              onChange={(e) => setIncomeLakhs(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-base py-3.5 px-6 rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Search className="w-5 h-5" />
              Yojana Dekhein (Check Eligible Schemes)
            </button>
          </div>
        </form>
      </div>

      {/* Results Section */}
      {hasSearched && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">
              Aapke Liye Milin Schemes ({results?.length || 0})
            </h3>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Dobara Check Karein
            </button>
          </div>

          {results && results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map((scheme) => (
                <SchemeCard key={scheme.id} scheme={scheme} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center border border-slate-200">
              <p className="text-base font-bold text-slate-800 mb-1">
                Is criteria ke hisab se koi seedhi scheme nahi mili.
              </p>
              <p className="text-xs text-slate-500">
                Thoda aamdani ya rajya change karke check karein.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}