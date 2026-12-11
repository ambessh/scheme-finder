import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Footer from '@/components/Footer';
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://jankalyanseva.in'),
  title: {
    default: 'Jan Kalyan Seva | Sarkari Yojana Eligibility & Apply Guide',
    template: '%s | Jan Kalyan Seva',
  },
  description:
    'Indian central and state government welfare scheme eligibility checker, required documents list, and direct apply links for citizens.',
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased`}>
        {/* Top Scroll Target Anchor */}
        <div id="top" />

        {/* Main Content Area */}
        <div className="flex-1">
          {children}
        </div>

        {/* Global Footer */}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
