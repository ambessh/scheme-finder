'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();

  const handleScrollTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 py-10 mt-auto border-t border-slate-800 text-sm">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <h3 className="text-white text-base font-semibold mb-3">Jan Kalyan Seva</h3>
          <p className="text-xs leading-relaxed text-slate-400">
            A free public information desk simplifying welfare eligibility, document criteria, and application links for citizens and CSC centers across India.
          </p>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link 
                href="/#top" 
                onClick={handleScrollTop}
                className="hover:text-white transition"
              >
                All Schemes
              </Link>
            </li>
            <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-3">Legal & Compliance</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/disclaimer" className="hover:text-white transition">Disclaimer</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Jan Kalyan Seva. All rights reserved.</p>
        <p className="mt-1 text-[11px] text-slate-600">Not affiliated with any official government authority.</p>
      </div>
    </footer>
  );
}