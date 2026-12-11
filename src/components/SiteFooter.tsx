'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

interface SiteFooterProps {
  subtitleEn?: string;
  subtitleAr?: string;
}

export function SiteFooter({
  subtitleEn = 'Arabic-First & Bilingual • Windows Desktop & Android App (Flutter)',
  subtitleAr = 'عربي أولاً وثنائي اللغة • ويندوز وأندرويد (Flutter)',
}: SiteFooterProps) {
  const { isAr, t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <img
              className="brand-mark brand-mark-sm"
              src="/icon.png"
              alt="Bokrah Retail Logo"
              width={32}
              height={32}
            />
            <span>
              {isAr ? (
                <>
                  بكرة <strong>للمتاجر</strong>
                </>
              ) : (
                <>
                  Bokrah <strong>Retail</strong>
                </>
              )}
            </span>
          </div>

          <ul className="footer-links">
            <li>
              <Link href="/#overview">{t('Overview', 'نبذة عن النظام')}</Link>
            </li>
            <li>
              <Link href="/#features">{t('Features', 'ميزات النظام')}</Link>
            </li>
            <li>
              <Link href="/#sectors">{t('Sectors', 'القطاعات')}</Link>
            </li>
            <li>
              <Link href="/#download">{t('Download', 'التحميل')}</Link>
            </li>
            <li>
              <Link href="/releases">{t('All Releases', 'جميع الإصدارات')}</Link>
            </li>
            <li>
              <Link href="/#faq">{t('FAQ', 'الأسئلة الشائعة')}</Link>
            </li>
            <li>
              <Link href="/privacy-policy">{t('Privacy Policy', 'سياسة الخصوصية')}</Link>
            </li>
          </ul>
        </div>

        <div className="footer-bottom">
          <p>
            {t(
              '© 2026 Bokrah Retail. Built with precision for modern commerce.',
              '© 2026 بكرة للمتاجر (Bokrah Retail). صُمم بدقة لتجارة التجزئة الحديثة.'
            )}
          </p>
          <p>{t(subtitleEn, subtitleAr)}</p>
        </div>
      </div>
    </footer>
  );
}
