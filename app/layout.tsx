import type { Metadata } from 'next';
import {
  Plus_Jakarta_Sans,
  Manrope,
  Noto_Sans_Bengali,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const notoBengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-bengali',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://bistar.digital'),
  title: 'Live Travel Booking Portal — Interactive White-Label Demo | bistar.digital',
  description:
    'Interactive white-label travel agency booking portal demo — live flight & hotel search, instant branded e-ticket vouchers, B2B markup preview, Hajj & Umrah, holiday packages, visa directory, and live PNR tracking. Built by bistar.digital.',
  openGraph: {
    title: 'Live Travel Booking Portal — Interactive White-Label Demo',
    description:
      'Explore live flight & hotel search, branded demo e-ticket vouchers, B2B markup simulator, Hajj & Umrah packages, holiday tours, visa fee directory, and live PNR tracking. Built by bistar.digital.',
    type: 'website',
    images: [
      {
        url: '/assets/showcase/hero-aviation.jpg',
        width: 1600,
        height: 900,
        alt: 'Live Travel Booking Portal Interactive Demo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Live Travel Booking Portal — Interactive White-Label Demo',
    description:
      'White-label travel agency booking portal showcase built by bistar.digital.',
    images: ['/assets/showcase/hero-aviation.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="bn"
      className={`${plusJakarta.variable} ${manrope.variable} ${notoBengali.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-white text-[var(--foreground)] antialiased selection:bg-[var(--teal)] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
