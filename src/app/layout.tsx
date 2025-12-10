import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import { Providers } from '@/components/Providers';

const benguiat = localFont({
  src: './fonts/benguiat/ITC Benguiat Condensed Bold.otf',
  variable: '--font-benguiat',
  display: 'swap',
  weight: '700',
});

const franklinGothic = localFont({
  src: './fonts/franklin/ITC Franklin Gothic LT Book Regular.otf',
  variable: '--font-franklin-gothic',
  display: 'swap',
  weight: '400',
});

const montserrat = Montserrat({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Matilde - Amar Assim',
  description:
    'O amor que fica, na dissonância e harmonia. Nova canção de Matilde, disponível dia 9 de janeiro de 2026.',
  openGraph: {
    title: 'Matilde - Amar Assim',
    description: 'O amor que fica, na dissonância e harmonia.',
    images: [
      {
        url: '/matilde-amar-assim-cover-art-optimized.jpg',
        width: 1200,
        height: 1200,
        alt: 'Matilde - Amar Assim Cover Art',
      },
    ],
    locale: 'pt_PT',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt"
      className={`${montserrat.variable} ${benguiat.variable} ${franklinGothic.variable}`}
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
