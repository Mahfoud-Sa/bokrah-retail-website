'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { DownloadIcon, MenuIcon } from './Icons';

interface SiteHeaderProps {
  latestVersion?: string;
  downloadUrl?: string;
  bannerVariant?: 'home' | 'releases' | 'privacy';
}

export function SiteHeader({
  latestVersion = 'v1.0.6',
  downloadUrl = 'https://github.com/Mahfoud-Sa/bokrahRetail/releases/download/v1.0.6/bokrah-retailer-setup-v1.0.6.exe',
  bannerVariant = 'home',
}: SiteHeaderProps) {
  const { isAr, toggleLang, t } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isHome = pathname === '/';
  const isReleases = pathname === '/releases';
  const isPrivacy = pathname === '/privacy-policy';

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      {/* Top Announcement Banner */}
      <aside className="top-banner" aria-label="Announcement">
        {bannerVariant === 'home' && (
          <>
            <span className="banner-badge">{t('NEW', 'جديد')}</span>
            <span>{t('Bokrah Retail ', 'بكرة للمتاجر إصدار ')}</span>
            <strong>{latestVersion}</strong>
            <span>
              {t(
                ' — Built with Flutter for Windows & Android with Document Designer & Multi-Currency.',
                ' — متاح لويندوز وأندرويد مع مصمّم المستندات، تعدد العملات، والتحديثات التلقائية.'
              )}
            </span>
            <Link href="/releases">{t('View all versions →', 'عرض جميع الإصدارات ←')}</Link>
          </>
        )}

        {bannerVariant === 'releases' && (
          <>
            <span className="banner-badge">{t('LATEST', 'الأحدث')}</span>
            <span>
              {t('Looking for the latest stable release? ', 'هل تبحث عن أحدث إصدار مستقر؟ ')}
            </span>
            <strong>{latestVersion}</strong>
            <span>
              {t(
                ' is recommended for all production stores.',
                ' موصى به لكافة المتاجر ونقاط البيع.'
              )}
            </span>
            <Link href="/">{t('← Back to Home', '← العودة للرئيسية')}</Link>
          </>
        )}

        {bannerVariant === 'privacy' && (
          <>
            <span className="banner-badge">{t('PRIVACY', 'الخصوصية')}</span>
            <span>
              {t(
                'Bokrah Retail is designed offline-first with full transparency over your store and device data.',
                'تم تصميم بكرة ريتيل للعمل دون إنترنت مع شفافية كاملة حول بيانات متجرك وجهازك.'
              )}
            </span>
            <Link href="/">{t('← Back to Home', '← العودة للرئيسية')}</Link>
          </>
        )}
      </aside>

      {/* Navigation Header */}
      <header className={`header${scrolled ? ' scrolled' : ''}`}>
        <div className="container nav-inner">
          <Link className="brand" href={isHome ? '#top' : '/'} aria-label="Bokrah Retail Home">
            <img
              className="brand-mark"
              src="/icon.png"
              alt="Bokrah Retail Logo"
              width={40}
              height={40}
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
          </Link>

          <nav aria-label="Primary Navigation">
            <ul className={`nav-links${mobileMenuOpen ? ' mobile-open' : ''}`}>
              {!isPrivacy && (
                <li>
                  <Link
                    className="nav-link"
                    href={isHome ? '#overview' : '/#overview'}
                    onClick={closeMenu}
                  >
                    {t('Overview', 'نبذة عن النظام')}
                  </Link>
                </li>
              )}
              <li>
                <Link
                  className="nav-link"
                  href={isHome ? '#features' : '/#features'}
                  onClick={closeMenu}
                >
                  {t('Features', 'ميزات النظام')}
                </Link>
              </li>
              {!isPrivacy && (
                <>
                  <li>
                    <Link
                      className="nav-link"
                      href={isHome ? '#sectors' : '/#sectors'}
                      onClick={closeMenu}
                    >
                      {t('Sectors', 'القطاعات')}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="nav-link"
                      href={isHome ? '#why-bokrah' : '/#why-bokrah'}
                      onClick={closeMenu}
                    >
                      {t('Why Bokrah', 'لماذا بكرة')}
                    </Link>
                  </li>
                </>
              )}
              <li>
                <Link
                  className="nav-link"
                  href={isHome ? '#download' : '/#download'}
                  onClick={closeMenu}
                >
                  {t('Download', 'التحميل')}
                </Link>
              </li>
              <li>
                <Link
                  className={`nav-link${isReleases ? ' active' : ''}`}
                  href="/releases"
                  onClick={closeMenu}
                >
                  {t('All Releases', 'جميع الإصدارات')}
                </Link>
              </li>
              <li>
                <Link
                  className="nav-link"
                  href={isHome ? '#faq' : '/#faq'}
                  onClick={closeMenu}
                >
                  {t('FAQ', 'الأسئلة الشائعة')}
                </Link>
              </li>
              {isPrivacy && (
                <li>
                  <Link className="nav-link active" href="/privacy-policy" onClick={closeMenu}>
                    {t('Privacy Policy', 'سياسة الخصوصية')}
                  </Link>
                </li>
              )}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="lang-btn"
              onClick={toggleLang}
              aria-label="Switch Language"
            >
              {isAr ? 'English' : 'العربية'}
            </button>

            {isPrivacy ? (
              <Link className="btn btn-emerald" href="/#download">
                {t('Download App', 'تحميل التطبيق')}
              </Link>
            ) : (
              <a className="btn btn-emerald" href={downloadUrl}>
                <DownloadIcon size={16} />
                <span>
                  {isReleases
                    ? t('Download Latest', 'تحميل أحدث إصدار')
                    : t('Download App', 'تحميل التطبيق')}
                </span>
              </a>
            )}

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Open mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              <MenuIcon size={24} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
