'use client';

import React, { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import {
  fetchLiveReleasesFromGitHub,
  formatReleaseDate,
  REPO_RELEASES_URL,
  type NormalizedAsset,
  type NormalizedRelease,
} from '@/lib/github';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { AlertCircleIcon, CalendarIcon, DownloadIcon } from './Icons';

interface ReleasesClientProps {
  releases: NormalizedRelease[];
  latestRelease: NormalizedRelease;
  fromFallback: boolean;
}

function getAssetLabel(kind: NormalizedAsset['kind'], t: (en: string, ar: string) => string) {
  switch (kind) {
    case 'windows-exe':
      return t('Windows 64-bit Installer', 'مثبت ويندوز 64-بت');
    case 'android-apk':
      return t('Android APK', 'تطبيق أندرويد (APK)');
    case 'portable-zip':
      return t('Windows Portable (.zip)', 'نسخة ويندوز المحمولة (.zip)');
    default:
      return t('Release Package', 'ملف الإصدار');
  }
}

export function ReleasesClient({
  releases: initialReleases,
  latestRelease: initialLatest,
  fromFallback: initialFromFallback,
}: ReleasesClientProps) {
  const { lang, isAr, t } = useLanguage();
  const [releases, setReleases] = useState<NormalizedRelease[]>(initialReleases);
  const [latestRelease, setLatestRelease] = useState<NormalizedRelease>(initialLatest);
  const [fromFallback, setFromFallback] = useState<boolean>(initialFromFallback);
  const [isSyncing, setIsSyncing] = useState<boolean>(true);

  useEffect(() => {
    let active = true;

    fetchLiveReleasesFromGitHub()
      .then((live) => {
        if (!active) return;
        if (live) {
          setReleases(live.releases);
          setLatestRelease(live.latest);
          setFromFallback(false);
        }
      })
      .finally(() => {
        if (active) setIsSyncing(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <SiteHeader
        latestVersion={latestRelease.version}
        downloadUrl={latestRelease.installerUrl}
        bannerVariant="releases"
      />

      <main>
        {/* Releases Hero */}
        <section className="releases-hero">
          <div className="container">
            <div className="releases-hero-content">
              <div className="hero-pill">
                <span className="pulse-dot" aria-hidden="true" />
                <span>
                  {t(
                    'LIVE FROM GITHUB RELEASES • MAHFOUD-SA/BOKRAHRETAIL',
                    'محدّث مباشرة من GitHub Releases • Mahfoud-Sa/bokrahRetail'
                  )}
                </span>
              </div>

              <h1>
                {isAr ? (
                  <>
                    سجل إصدارات بكرة للمتاجر{' '}
                    <span className="gradient-text">وتحميل كافة النسخ</span>
                  </>
                ) : (
                  <>
                    Bokrah Retail <span className="gradient-text">Version History</span> &amp;
                    Downloads
                  </>
                )}
              </h1>

              <p className="hero-lead">
                {t(
                  'Browse all current and previous releases read directly from the official GitHub repository.',
                  'تصفح جميع الإصدارات الحالية والسابقة المقروءة مباشرة من مستودع GitHub الرسمي، وحمّل النسخة المناسبة لجهازك.'
                )}
              </p>

              <div style={{ marginBottom: '12px' }}>
                <a
                  href={REPO_RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="all-releases-pill"
                >
                  {t(
                    'Open Mahfoud-Sa/bokrahRetail on GitHub Releases ↗',
                    'عرض صفحة الإصدارات الرسمية على GitHub ↗'
                  )}
                </a>
              </div>

              {/* Stats Bar */}
              <div className="releases-stats-bar">
                <div className="release-stat-item">
                  <small>{t('Latest Version', 'أحدث إصدار')}</small>
                  <strong>{latestRelease.version}</strong>
                </div>
                <div className="release-stat-item">
                  <small>{t('Total Releases', 'عدد الإصدارات')}</small>
                  <strong>{releases.length}</strong>
                </div>
                <div className="release-stat-item">
                  <small>{t('Installer Size', 'حجم التثبيت')}</small>
                  <strong>{latestRelease.installerSize}</strong>
                </div>
                <div className="release-stat-item">
                  <small>{t('Source', 'المصدر')}</small>
                  <span>
                    {isSyncing
                      ? t('Syncing GitHub...', 'جاري التحديث...')
                      : fromFallback
                        ? t('Verified Archive', 'أرشيف مؤكد')
                        : t('Live GitHub API', 'مباشر من GitHub')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Releases Main Section */}
        <section className="releases-section">
          <div className="container">
            {fromFallback && !isSyncing && (
              <div className="releases-error-banner">
                <AlertCircleIcon size={20} />
                <span>
                  {t(
                    'Could not reach GitHub API live right now — showing verified release archive.',
                    'تعذر الاتصال المباشر بـ GitHub حالياً — يتم عرض النسخ المؤكدة من أرشيف الإصدارات.'
                  )}
                </span>
              </div>
            )}

            <div className="releases-cards-container">
              {releases.map((release, index) => {
                const isLatest = release.version === latestRelease.version && index === 0;
                const publishedDate = formatReleaseDate(release.publishedAt, lang);
                const notes = isAr
                  ? release.bodyAr ||
                    release.body ||
                    'إصدار رسمي مستقر لنظام بكرة للمتاجر مع تحسينات الأداء والاستقرار.'
                  : release.body ||
                    'Official production release of Bokrah Retail with performance enhancements and stability improvements.';

                return (
                  <article
                    key={release.id}
                    className={`release-card${isLatest ? ' is-latest' : ''}`}
                  >
                    <div className="release-card-header">
                      <div className="release-version-group">
                        <span className="release-version-tag">{release.version}</span>
                        {isLatest && (
                          <span className="release-badge-latest">
                            {t('Latest Release', 'الأحدث • مستقر')}
                          </span>
                        )}
                        {release.prerelease && (
                          <span className="release-badge-pre">
                            {t('Pre-release', 'نسخة تجريبية')}
                          </span>
                        )}
                      </div>
                      <div className="release-date">
                        <CalendarIcon size={15} />
                        <span>{publishedDate}</span>
                      </div>
                    </div>

                    <div className="release-title-row">
                      <h3>{release.name}</h3>
                    </div>

                    <div className="release-notes-box">
                      <p style={{ whiteSpace: 'pre-line' }}>{notes}</p>
                    </div>

                    <div className="release-downloads-section">
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                          flexWrap: 'wrap',
                          marginBottom: '12px',
                        }}
                      >
                        <h4 className="download-heading" style={{ marginBottom: 0 }}>
                          {t('Download Packages:', 'ملفات التحميل المتوفرة:')}
                        </h4>
                        <a
                          href={release.releaseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="all-releases-pill"
                          style={{ marginTop: 0 }}
                        >
                          {t('View release on GitHub ↗', 'عرض الإصدار على GitHub ↗')}
                        </a>
                      </div>

                      <div className="release-assets-grid">
                        {release.assets.map((asset, assetIdx) => (
                          <a
                            key={`${release.id}-${asset.name}`}
                            className={`btn ${assetIdx === 0 ? 'btn-emerald' : 'btn-outline'} release-download-btn`}
                            href={asset.url}
                          >
                            <DownloadIcon size={18} />
                            <div className="btn-text-block">
                              <strong>{asset.name}</strong>
                              <small>
                                {getAssetLabel(asset.kind, t)} • {asset.size}
                              </small>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
