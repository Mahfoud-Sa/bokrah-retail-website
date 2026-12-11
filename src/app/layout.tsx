import type { Metadata, Viewport } from 'next';
import { LanguageProvider } from '@/context/LanguageContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'بكرة للمتاجر — نظام متكامل لنقاط البيع، المخزون، والمحاسبة | Bokrah Retail',
  description:
    'منصة عربية أصيلة (عربي / إنجليزي) تعمل على أجهزة ويندوز وأندرويد لإدارة نقاط البيع، المخزون والمستودعات، المشتريات، المحاسبة، وتصميم الفواتير في مكان واحد.',
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  openGraph: {
    title: 'بكرة للمتاجر — نظام متكامل لنقاط البيع، المخزون، والمحاسبة',
    description:
      'منصة عربية أصيلة (عربي / إنجليزي) تعمل على أجهزة ويندوز وأندرويد لإدارة متاجر التجزئة، الإلكترونيات، والسوبرماركت.',
    images: ['/icon.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#102b26',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
