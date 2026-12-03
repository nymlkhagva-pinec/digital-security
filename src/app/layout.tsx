import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Кибер Аюулгүй Байдал — 7-8-р ангийн сурагчдад зориулсан',
  description: 'Монгол хэлний, нууцлал хамгаалалттай, интерактив кибер аюулгүй байдлын сургалт. Викторин, сургалт, хэрэгсэл, товчоон, эрдэмтэн.',
  keywords: ['кибер аюулгүй байдал', 'нууцлал', 'викторин', 'сургалт', '7-р анги', '8-р анги', 'монгол'],
  authors: [{ name: 'Digital Security Education' }],
  openGraph: {
    title: 'Кибер Аюулгүй Байдал',
    description: '7-8-р ангийн сурагчдад зориулсан дижитал нууцлал ба кибер аюулгүй байдлын сургалт',
    type: 'website',
    locale: 'mn_MN',
  },
};

export const viewport: Viewport = {
  themeColor: '#0d9488',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="mn" className={`${inter.variable} h-full`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 pb-20 md:pb-0">
        <Header />
        <main className="flex-1 w-full max-w-7xl mx-auto px-3 py-5 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>
        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}