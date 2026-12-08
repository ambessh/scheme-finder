'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Scheme } from '@/types/scheme';
import {
  Search,
  ChevronRight,
  RotateCcw,
  Loader2,
  SlidersHorizontal,
} from 'lucide-react';

const ITEMS_PER_PAGE = 24;

const QUICK_CATEGORIES = [
  { label: 'Sabhi', value: 'all' },
  { label: 'Kisan / Farmers', value: 'farmer' },
  { label: 'Student / Education', value: 'student' },
  { label: 'Women / Mahila', value: 'woman' },
  { label: 'Senior Citizens', value: 'senior' },
  { label: 'Labour / Worker', value: 'labour' },
  { label: 'Business & MSME', value: 'business' },
  { label: 'Youth / Rojgar', value: 'youth' },
];

const STATE_OPTIONS = [
  { label: 'All India / Central', value: 'all' },
  { label: 'Uttar Pradesh', value: 'uttar-pradesh' },
  { label: 'Madhya Pradesh', value: 'madhya-pradesh' },
  { label: 'Bihar', value: 'bihar' },
  { label: 'Rajasthan', value: 'rajasthan' },
  { label: 'Delhi', value: 'delhi' },
  { label: 'Haryana', value: 'haryana' },
  { label: 'Maharashtra', value: 'maharashtra' },
];

const GENDER_OPTIONS = [
  { label: 'All Genders', value: 'all' },
  { label: 'Male (Purush)', value: 'male' },
  { label: 'Female (Mahila)', value: 'female' },
];

const AGE_OPTIONS = [
  { label: 'Any Age', value: 'all', min: 0, max: 120 },
  { label: 'Below 18 Yrs', value: 'below-18', min: 0, max: 17 },
  { label: '18 – 35 Yrs', value: 'youth', min: 18, max: 35 },
  { label: '36 – 59 Yrs', value: 'adult', min: 36, max: 59 },
  { label: '60+ Yrs (Senior)', value: 'senior', min: 60, max: 120 },
];

export default function EligibilityWizard({ allSchemes = [] }: { allSchemes: Scheme[] }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Scheme[] | null>(null);
  const [loadingSearch, setLoadingSearch] = useState(false);

  const [selectedState, setSelectedState] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGender, setSelectedGender] = useState('all');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState('all');
  const [showExtraFilters, setShowExtraFilters] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 whenever filters or search change
  useEffect(() => {
    setCurrentPage(1);
  }, [submittedQuery, selectedState, selectedCategory, selectedGender, selectedAgeGroup]);

  // API Search Hook (debounced)
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setSubmittedQuery('');
      setSearchResults(null);
      setLoadingSearch(false);
      return;
    }

    setLoadingSearch(true);
    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('Search failed');
        const data = await res.json();
        setSubmittedQuery(trimmed);
        setSearchResults(Array.isArray(data?.schemes) ? data.schemes : []);
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== 'AbortError') {
          console.error(err);
          setSearchResults([]);
        }
      } finally {
        setLoadingSearch(false);
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery]);

  const activeAgeMeta =
    AGE_OPTIONS.find((a) => a.value === selectedAgeGroup) || AGE_OPTIONS[0];

  const basePool = searchResults !== null ? searchResults : allSchemes;

  const filteredSchemes = basePool.filter((s) => {
    if (
      selectedGender !== 'all' &&
      s.gender !== 'all' &&
      s.gender !== selectedGender
    ) {
      return false;
    }
    if (
      selectedAgeGroup !== 'all' &&
      typeof s.minAge === 'number' &&
      activeAgeMeta.max < s.minAge
    ) {
      return false;
    }
    if (
      selectedAgeGroup !== 'all' &&
      typeof s.maxAge === 'number' &&
      activeAgeMeta.min > s.maxAge
    ) {
      return false;
    }
    if (
      selectedState !== 'all' &&
      s.state !== 'all' &&
      s.state !== selectedState
    ) {
      return false;
    }
    if (selectedCategory !== 'all') {
      const cats = Array.isArray(s.category) ? s.category : [s.category];
      if (!cats.includes(selectedCategory as never) && !cats.includes('general')) {
        return false;
      }
    }
    return true;
  });

  const hasActiveFilters =
    Boolean(submittedQuery) ||
    selectedState !== 'all' ||
    selectedCategory !== 'all' ||
    selectedGender !== 'all' ||
    selectedAgeGroup !== 'all';

  const handleResetAll = () => {
    setSearchQuery('');
    setSubmittedQuery('');
    setSearchResults(null);
    setSelectedState('all');
    setSelectedCategory('all');
    setSelectedGender('all');
    setSelectedAgeGroup('all');
    setCurrentPage(1);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedQuery(searchQuery.trim());
  };

  const totalPages = Math.max(1, Math.ceil(filteredSchemes.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, filteredSchemes.length);
  const pageSchemes = filteredSchemes.slice(startIndex, endIndex);

  const getPageNumbers = () => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: (number | 'ellipsis')[] = [1];
    if (safePage > 3) pages.push('ellipsis');
    const start = Math.max(2, safePage - 1);
    const end = Math.min(totalPages - 1, safePage + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (safePage < totalPages - 2) pages.push('ellipsis');
    pages.push(totalPages);
    return pages;
  };

  return (
    <div className="space-y-6">
      {/* Heading & Summary */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-stone-900">
            {submittedQuery
              ? `Search Results (${filteredSchemes.length})`
              : hasActiveFilters
              ? `Filtered Schemes (${filteredSchemes.length})`
              : `Sabhi Sarkari Yojnaayein (${allSchemes.length})`}
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Kisi bhi scheme ka naam likhein ya state aur category se filter karein.
          </p>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 hover:text-stone-900 bg-white border border-stone-300 px-3 py-1.5 rounded-md transition-colors self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        )}
      </div>

      {/* Single-Row Search + State & Category Dropdowns */}
      <form
        onSubmit={handleFormSubmit}
        className="bg-white border border-stone-200 rounded-lg p-3.5 space-y-3"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Scheme ka naam ya keyword search karein (e.g. kisan, majdoor, ladli, pension)..."
              className="w-full pl-10 pr-16 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:bg-white focus:border-stone-700"
            />
            {loadingSearch && (
              <Loader2 className="w-4 h-4 animate-spin text-stone-500 absolute right-3 top-1/2 -translate-y-1/2" />
            )}
            {searchQuery && !loadingSearch && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs text-stone-500 hover:text-stone-900 absolute right-3 top-1/2 -translate-y-1/2"
              >
                Clear
              </button>
            )}
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="State / Rajya"
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full py-2.5 px-3 text-sm text-stone-800 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:bg-white focus:border-stone-700"
            >
              {STATE_OPTIONS.map((st) => (
                <option key={st.value} value={st.value}>
                  {st.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full py-2.5 px-3 text-sm text-stone-800 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:bg-white focus:border-stone-700"
            >
              {QUICK_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.value === 'all' ? 'All Categories' : cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 flex gap-2">
            <button
              type="submit"
              className="flex-1 py-2.5 px-4 text-sm font-medium text-white bg-[#3F4E46] hover:bg-[#323E38] rounded-md transition-colors cursor-pointer"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setShowExtraFilters((v) => !v)}
              title="Gender & Age Filters"
              className={`py-2.5 px-3 text-sm border rounded-md transition-colors cursor-pointer ${
                showExtraFilters || selectedGender !== 'all' || selectedAgeGroup !== 'all'
                  ? 'bg-stone-100 border-stone-500 text-stone-900'
                  : 'bg-white border-stone-300 text-stone-600 hover:text-stone-900'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Optional Sober Gender & Age Row */}
        {showExtraFilters && (
          <div className="pt-2.5 border-t border-stone-100 flex flex-wrap items-center gap-3 text-xs">
            <span className="text-stone-500 font-medium">Eligibility:</span>
            <select
              aria-label="Gender"
              value={selectedGender}
              onChange={(e) => setSelectedGender(e.target.value)}
              className="py-1.5 px-2.5 bg-stone-50 border border-stone-300 rounded text-stone-800"
            >
              {GENDER_OPTIONS.map((g) => (
                <option key={g.value} value={g.value}>
                  {g.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Age Group"
              value={selectedAgeGroup}
              onChange={(e) => setSelectedAgeGroup(e.target.value)}
              className="py-1.5 px-2.5 bg-stone-50 border border-stone-300 rounded text-stone-800"
            >
              {AGE_OPTIONS.map((a) => (
                <option key={a.value} value={a.value}>
                  {a.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </form>

      {/* Quick Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {QUICK_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.value;
          return (
            <button
              key={cat.value}
              type="button"
              onClick={() => setSelectedCategory(cat.value)}
              className={`shrink-0 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#3F4E46] text-white border-[#3F4E46]'
                  : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400 hover:text-stone-900'
              }`}
            >
              {cat.value === 'all' ? `Sabhi (${allSchemes.length})` : cat.label}
            </button>
          );
        })}
      </div>

      {/* Results Count Bar */}
      <div className="flex items-center justify-between text-xs text-stone-500 border-b border-stone-200 pb-2.5">
        <span>
          {filteredSchemes.length === 0
            ? 'Showing 0 schemes'
            : `Showing ${startIndex + 1}–${endIndex} of ${filteredSchemes.length} schemes`}
        </span>
        <span>
          Page {safePage} of {totalPages}
        </span>
      </div>

      {/* Schemes Grid or Empty State */}
      {pageSchemes.length === 0 ? (
        <div className="bg-white border border-stone-200 rounded-lg py-14 px-6 text-center">
          <p className="text-sm font-medium text-stone-900 mb-1">
            Koi scheme match nahi hui
          </p>
          <p className="text-xs text-stone-500 mb-4">
            Apna keyword ya filter badal kar dobara try karein.
          </p>
          <button
            type="button"
            onClick={handleResetAll}
            className="text-xs font-medium text-white bg-[#3F4E46] hover:bg-[#323E38] px-4 py-2 rounded-md transition-colors cursor-pointer"
          >
            Sabhi Yojnaayein Dekhein
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pageSchemes.map((scheme) => {
            const primaryCat = Array.isArray(scheme.category)
              ? scheme.category[0]
              : scheme.category || 'welfare';
            const displayTitle = scheme.titleEnglish || scheme.titleHindi;
            const stateLabel =
              scheme.state === 'all' || !scheme.state
                ? 'All India'
                : scheme.state.replace(/-/g, ' ');

            return (
              <article
                key={scheme.slug || scheme.id}
                className="bg-white border border-stone-200 hover:border-stone-400 rounded-lg p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5 text-[11px]">
                    <span className="uppercase tracking-wider font-medium px-2 py-0.5 rounded bg-stone-100 text-stone-700 border border-stone-200">
                      {primaryCat}
                    </span>
                    <span className="text-stone-500 capitalize">{stateLabel}</span>
                  </div>

                  <h2 className="text-base font-semibold text-stone-900 leading-snug mb-1.5">
                    <Link
                      href={`/scheme/${scheme.slug}`}
                      className="hover:text-[#3F4E46] transition-colors"
                    >
                      {displayTitle}
                    </Link>
                  </h2>

                  {scheme.titleHindi &&
                    scheme.titleEnglish &&
                    scheme.titleHindi !== scheme.titleEnglish && (
                      <p className="text-xs text-stone-500 mb-2 line-clamp-1">
                        {scheme.titleHindi}
                      </p>
                    )}

                  <p className="text-xs text-stone-600 leading-relaxed line-clamp-2 mb-3">
                    {scheme.benefitsSummary || scheme.shortDescription}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                  <span className="text-stone-500">
                    {scheme.minAge ? `${scheme.minAge}–${scheme.maxAge || 70} yrs` : 'All ages'}
                  </span>
                  <Link
                    href={`/scheme/${scheme.slug}`}
                    className="inline-flex items-center gap-0.5 font-medium text-stone-800 hover:text-[#3F4E46]"
                  >
                    View Details
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Bottom Numbered Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="pt-4 flex flex-wrap items-center justify-center gap-1.5 text-xs"
        >
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1.5 rounded border border-stone-300 bg-white text-stone-700 disabled:opacity-40 hover:bg-stone-50 cursor-pointer"
          >
            Prev
          </button>

          {getPageNumbers().map((item, idx) =>
            item === 'ellipsis' ? (
              <span key={`e-${idx}`} className="px-2 py-1.5 text-stone-400">
                ...
              </span>
            ) : (
              <button
                key={item}
                type="button"
                onClick={() => setCurrentPage(item)}
                className={`min-w-[34px] px-2.5 py-1.5 rounded border font-medium transition-colors cursor-pointer ${
                  safePage === item
                    ? 'bg-[#3F4E46] text-white border-[#3F4E46]'
                    : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                }`}
              >
                {item}
              </button>
            )
          )}

          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-stone-300 bg-white text-stone-700 disabled:opacity-40 hover:bg-stone-50 cursor-pointer"
          >
            Next
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </nav>
      )}
    </div>
  );
}