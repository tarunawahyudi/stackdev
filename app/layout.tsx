import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import NextTopLoader from 'nextjs-toploader';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'StackDev - Developer Documentation Platform',
  description: 'Comprehensive developer documentation and knowledge management platform with modern search and user dashboard.',
  keywords: 'developer, documentation, API, guides, tutorials, best practices',
  authors: [{ name: 'Stacklab Team' }],
  openGraph: {
    title: 'StackDev - Developer Documentation Platform',
    description: 'Comprehensive developer documentation and knowledge management platform.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StackDev - Developer Documentation Platform',
    description: 'Comprehensive developer documentation and knowledge management platform.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-white dark:bg-gray-900`}>
        <NextTopLoader />
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
