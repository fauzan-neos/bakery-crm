import type { Metadata } from 'next';
import { Instrument_Sans, Red_Hat_Mono, Red_Hat_Text } from 'next/font/google';
import './globals.css';

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const redHatText = Red_Hat_Text({
  subsets: ['latin'],
  variable: '--font-red-hat-text',
  display: 'swap',
});

const redHatMono = Red_Hat_Mono({
  subsets: ['latin'],
  variable: '--font-red-hat-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | Bakery CRM',
    default: 'Bakery CRM',
  },
  description:
    'Artisan bakery operations, customer relationship management, catalog, and invoicing dashboard.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${instrumentSans.variable} ${redHatText.variable} ${redHatMono.variable}`}
    >
      <body className="min-h-screen bg-[#FAF6F0] text-[#1C1410] antialiased">
        {children}
      </body>
    </html>
  );
}
