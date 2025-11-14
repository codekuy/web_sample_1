import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from '@vercel/analytics/react';
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "EcoWaste - Solusi Pengelolaan Sampah Terpadu",
    template: "%s | EcoWaste Indonesia"
  },
  description: "EcoWaste adalah perusahaan terkemuka dalam pengelolaan sampah dan recycling di Indonesia. Kami menyediakan layanan pickup sampah, tips recycling, dan solusi lingkungan berkelanjutan.",
  keywords: [
    "pengelolaan sampah",
    "recycling Indonesia",
    "pengelolaan limbah",
    "sampah organik",
    "sampah anorganik",
    "daur ulang",
    "lingkungan bersih",
    "waste management",
    "eco-friendly",
    "berkelanjutan"
  ],
  authors: [{ name: "EcoWaste Indonesia" }],
  creator: "EcoWaste Indonesia",
  publisher: "EcoWaste Indonesia",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://ecowaste-indonesia.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://ecowaste-indonesia.com',
    title: 'EcoWaste - Solusi Pengelolaan Sampah Terpadu',
    description: 'EcoWaste adalah perusahaan terkemuka dalam pengelolaan sampah dan recycling di Indonesia. Kami menyediakan layanan pickup sampah, tips recycling, dan solusi lingkungan berkelanjutan.',
    siteName: 'EcoWaste Indonesia',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'EcoWaste - Pengelolaan Sampah Indonesia',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EcoWaste - Solusi Pengelolaan Sampah Terpadu',
    description: 'EcoWaste adalah perusahaan terkemuka dalam pengelolaan sampah dan recycling di Indonesia.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
