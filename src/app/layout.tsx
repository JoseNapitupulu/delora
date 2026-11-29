import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import './globals.css';

const description =
  'Delora adalah Platform Cerdas untuk Layanan Kemahasiswaan: pengelolaan Sanksos, Jamkar, jadwal, penugasan, dan verifikasi bukti kegiatan.';

export const metadata: Metadata = {
  title: 'Delora — Platform Layanan Kemahasiswaan',
  description,
  openGraph: {
    title: 'Delora — Platform Layanan Kemahasiswaan',
    description,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({children}: Readonly<{children: ReactNode}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F5F8FC] text-[#1D2939] antialiased selection:bg-[#EAF2FA] selection:text-[#17324D]">
        {children}
      </body>
    </html>
  );
}
