import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import { I18nProvider } from '@/lib/i18n';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Grupo Aurea',
  description: 'Senior Educational Platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} font-sans bg-background text-foreground antialiased`}>
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
