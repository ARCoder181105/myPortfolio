import './globals.css';
import type { Metadata } from 'next';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import { SmoothScroll } from '@/components/portfolio/redesign/SmoothScroll';
import { Toaster } from '@/components/ui/toaster';

// Next 13.5 lacks capsize metrics for these two Google Fonts; disable fallback override lookup to avoid error logs.
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: 'variable',
  axes: ['opsz', 'wdth'],
  variable: '--font-name',
  display: 'swap',
  adjustFontFallback: false,
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: 'Aditya Rana | Software Engineer',
  description:
    'Software engineer and competitive programmer in Pune. Distributed systems and backend services in Go, developer tools, and AI products end to end.',
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${bricolage.variable} ${instrumentSans.variable} font-sans`} suppressHydrationWarning>
        <SmoothScroll>{children}</SmoothScroll>
        <Toaster />
      </body>
    </html>
  );
}
