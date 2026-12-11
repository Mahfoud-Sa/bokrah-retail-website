'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { fetchLiveReleasesFromGitHub, type NormalizedRelease } from '@/lib/github';
import {
  FAQ_ITEMS,
  FEATURE_MODULES,
  LIFECYCLE_STEPS,
  TARGET_SECTORS,
  WHY_CHOOSE_ITEMS,
  type ModuleIconKey,
  type TargetSector,
} from '@/data/features';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import {
  AccountingIcon,
  AndroidIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  DocumentDesignerIcon,
  DownloadIcon,
  InventoryIcon,
  LayersIcon,
  MessageCircleIcon,
  PlayIcon,
  PosIcon,
  PurchasesIcon,
  ShieldIcon,
  ShoppingCartIcon,
  SmartphoneIcon,
  SparklesIcon,
  StoreIcon,
  UsersShieldIcon,
  WindowsIcon,
} from './Icons';

interface HomeClientProps {
  latestRelease: NormalizedRelease;
}

type PreviewTab = 'pos' | 'accounting' | 'designer';

interface AppScreenshot {
  id: PreviewTab;
  src: string;
  tabAr: string;
  tabEn: string;
  titleAr: string;
  titleEn: string;
  captionAr: string;
  captionEn: string;
  badgeAr: string;
  badgeEn: string;
}

const APP_SCREENSHOTS: AppScreenshot[] = [
  {
    id: 'pos',
    src: '/screenshots/pos-screen.jpg',
    tabAr: 'نقطة البيع (POS)',
    tabEn: 'Point of Sale (POS)',
    titleAr: 'واجهة نقطة البيع السريعة وسلة المشتريات',
    titleEn: 'Fast Point of Sale & Live Cart Interface',
    captionAr:
      'شاشة مقسّمة بذكاء تجمع البحث الفوري ومسح الباركود بجانب سلة البيع وحساب الضريبة والمجموع بالريال اليمني وغيرها.',
    captionEn:
      'Smart split-screen pairing instant search and barcode scanning with a live checkout cart, VAT calculation, and multi-currency totals.',
    badgeAr: 'لقطة حقيقية • نقطة البيع',
    badgeEn: 'Real Screen • POS',
  },
  {
    id: 'accounting',
    src: '/screenshots/chart-of-accounts.jpg',
    tabAr: 'شجرة الحسابات',
    tabEn: 'Chart of Accounts',
    titleAr: 'شجرة الحسابات الهرمية ثنائية اللغة',
    titleEn: 'Bilingual Hierarchical Chart of Accounts',
    captionAr:
      'دليل حسابات تفاعلي يضم الأصول والالتزامات وحقوق الملكية والإيرادات والمصروفات مع أرصدة لحظية وحسابات رئيسية وفرعية.',
    captionEn:
      'Interactive bilingual account tree covering Assets, Liabilities, Equity, Revenue, and Expenses with live balances and postable accounts.',
    badgeAr: 'لقطة حقيقية • المحاسبة',
    badgeEn: 'Real Screen • Accounting',
  },
  {
    id: 'designer',
    src: '/screenshots/document-designer.jpg',
    tabAr: 'مصمّم المستندات',
    tabEn: 'Document Designer',
    titleAr: 'مصمّم المستندات وقوالب الطباعة الحية',
    titleEn: 'Live Document Designer & Print Templates',
    captionAr:
      'تحكّم كامل بأقسام الإيصال الحراري 80mm وفواتير A4 مع معاينة حية فورية، وتخصيص اسم الصنف، وتصدير PDF والطباعة المباشرة.',
    captionEn:
      'Full control over 80mm thermal receipt and A4 invoice sections with live preview, smart item naming, PDF export, and direct printing.',
    badgeAr: 'لقطة حقيقية • مصمّم القوالب',
    badgeEn: 'Real Screen • Templates',
  },
];

function renderModuleIcon(icon: ModuleIconKey, size = 22) {
  switch (icon) {
    case 'pos':
      return <PosIcon size={size} />;
    case 'inventory':
      return <InventoryIcon size={size} />;
    case 'purchases':
      return <PurchasesIcon size={size} />;
    case 'accounting':
      return <AccountingIcon size={size} />;
    case 'document':
      return <DocumentDesignerIcon size={size} />;
    case 'rbac':
      return <UsersShieldIcon size={size} />;
    case 'experience':
      return <SparklesIcon size={size} />;
  }
}

function renderSectorIcon(icon: TargetSector['icon']) {
  switch (icon) {
    case 'electronics':
      return <SmartphoneIcon size={24} />;
    case 'retail':
      return <StoreIcon size={24} />;
    case 'supermarket':
      return <ShoppingCartIcon size={24} />;
    case 'warehouse':
      return <LayersIcon size={24} />;
  }
}

export function HomeClient({ latestRelease: initialRelease }: HomeClientProps) {
  const { isAr, t } = useLanguage();
  const [latestRelease, setLatestRelease] = useState<NormalizedRelease>(initialRelease);
  const [activePreviewTab, setActivePreviewTab] = useState<PreviewTab>('pos');
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeShot =
    APP_SCREENSHOTS.find((shot) => shot.id === activePreviewTab) ?? APP_SCREENSHOTS[0];

  useEffect(() => {
    let active = true;
    fetchLiveReleasesFromGitHub().then((live) => {
      if (active && live) {
        setLatestRelease(live.latest);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const visibleModules =
    selectedModule === 'all'
      ? FEATURE_MODULES
      : FEATURE_MODULES.filter((mod) => mod.id === selectedModule);

  return (
    <>
      <SiteHeader
        latestVersion={latestRelease.version}
        downloadUrl={latestRelease.installerUrl}
        bannerVariant="home"
      />

      <main id="top">
        {/* 1. Hero Section */}
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="container hero-content">
            <div className="hero-pill">
              <span className="pulse-dot" aria-hidden="true" />
              <span>
                {t(
                  'ARABIC-FIRST RETAIL PLATFORM • WINDOWS & ANDROID • FLUTTER',
                  'منصة عربية أصيلة (عربي / إنجليزي) • ويندوز وأندرويد • Flutter'
                )}
              </span>
            </div>

            <h1>
              {isAr ? (
                <>
                  بكرة للمتاجر — نظام متكامل لنقاط البيع، المخزون، والمحاسبة{' '}
                  <span className="gradient-text">لإدارة متجرك بكل احترافية</span>
                </>
              ) : (
                <>
                  Bokrah Retail — Integrated POS, Inventory & Accounting{' '}
                  <span className="gradient-text">to Run Your Store Professionally</span>
                </>
              )}
            </h1>

            <p className="hero-lead">
              {t(
                'A native bilingual (Arabic / English) platform for Windows and Android, built specifically for retail stores, electronics shops, and supermarkets—uniting fast checkout, warehouse control, purchasing, accounting, and invoice design in one place.',
                'منصة عربية أصيلة (عربي / إنجليزي) تعمل على أجهزة ويندوز وأندرويد، صُممت خصيصاً لمتاجر التجزئة، الإلكترونيات، والسوبرماركت؛ لتجمع لك البيع السريع، ضبط المستودعات، المشتريات، المحاسبة، وتصميم الفواتير في مكان واحد.'
              )}
            </p>

            {/* Primary Hero CTA Buttons */}
            <div className="hero-cta-group">
              <a className="btn btn-emerald btn-lg" href="#preview">
                <PlayIcon size={18} />
                <span>{t('Try the System Now', 'جرّب النظام الآن')}</span>
              </a>

              <a className="btn btn-primary btn-lg" href={latestRelease.installerUrl}>
                <WindowsIcon size={18} />
                <span>{t('Download for Windows', 'تحميل لنظام ويندوز')}</span>
                <span className="btn-version-pill">{latestRelease.version}</span>
              </a>

              <a className="btn btn-outline btn-lg" href="#download-android">
                <AndroidIcon size={18} />
                <span>{t('Android App', 'تطبيق أندرويد')}</span>
              </a>
            </div>

            <div className="hero-meta">
              <span className="meta-item">
                <WindowsIcon size={14} />
                <span>
                  {t(
                    `Windows 64-bit (${latestRelease.installerSize})`,
                    `ويندوز 64-بت (${latestRelease.installerSize})`
                  )}
                </span>
              </span>
              <span className="meta-item">
                <AndroidIcon size={14} />
                <span>
                  {t('Android Mobile + Camera Scanner', 'أندرويد + ماسح باركود بالكاميرا')}
                </span>
              </span>
              <span className="meta-item">
                <ShieldIcon size={15} />
                <span>
                  {t('Read-Only Guest Exploration Mode', 'وضع استكشاف (ضيف) قبل التسجيل')}
                </span>
              </span>
              <span className="meta-item">
                <ClockIcon size={15} />
                <span>{t('Automatic System Updates', 'تحديثات تلقائية للنظام')}</span>
              </span>
            </div>

            {/* Real Application Screenshots Showcase */}
            <div className="preview-wrapper" id="preview">
              <div className="preview-toolbar">
                <span className="preview-toolbar-hint">
                  {t(
                    'Real screenshots from Bokrah Retail — select a screen or click to enlarge:',
                    'لقطات حقيقية من داخل «بكرة للمتاجر» — اختر شاشة أو انقر عليها للتكبير:'
                  )}
                </span>
                <div className="preview-mobile-tabs" role="tablist">
                  {APP_SCREENSHOTS.map((shot) => (
                    <button
                      key={shot.id}
                      type="button"
                      role="tab"
                      aria-selected={activePreviewTab === shot.id}
                      className={`preview-tab-pill${activePreviewTab === shot.id ? ' active' : ''}`}
                      onClick={() => setActivePreviewTab(shot.id)}
                    >
                      {t(shot.tabEn, shot.tabAr)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="preview-window" aria-label="Bokrah Retail Real Application Preview">
                <div className="window-header">
                  <div className="window-controls">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="window-title">
                    {t(
                      `Bokrah Retail ${latestRelease.version} — ${activeShot.tabEn}`,
                      `بكرة للمتاجر ${latestRelease.version} — ${activeShot.tabAr}`
                    )}
                  </div>
                </div>

                <div className="screenshot-stage">
                  <button
                    type="button"
                    className="screenshot-stage-btn"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={t('Enlarge screenshot', 'تكبير اللقطة')}
                  >
                    <img
                      src={activeShot.src}
                      alt={t(activeShot.titleEn, activeShot.titleAr)}
                      className="screenshot-main-img"
                      width={1024}
                      height={591}
                    />
                    <span className="screenshot-zoom-hint">
                      {t('Click to view full screen ⤢', 'انقر لعرض الصورة بالحجم الكامل ⤢')}
                    </span>
                  </button>

                  <div className="screenshot-caption-bar">
                    <div>
                      <span className="screenshot-caption-badge">
                        {t(activeShot.badgeEn, activeShot.badgeAr)}
                      </span>
                      <strong>{t(activeShot.titleEn, activeShot.titleAr)}</strong>
                      <p>{t(activeShot.captionEn, activeShot.captionAr)}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3 Real Screenshot Thumbnails Strip */}
              <div className="screenshot-thumbs-grid">
                {APP_SCREENSHOTS.map((shot) => {
                  const isActive = activePreviewTab === shot.id;
                  return (
                    <button
                      key={shot.id}
                      type="button"
                      className={`screenshot-thumb-card${isActive ? ' active' : ''}`}
                      onClick={() => setActivePreviewTab(shot.id)}
                    >
                      <div className="screenshot-thumb-frame">
                        <img
                          src={shot.src}
                          alt={t(shot.titleEn, shot.titleAr)}
                          loading="lazy"
                          width={1024}
                          height={591}
                        />
                      </div>
                      <div className="screenshot-thumb-meta">
                        <strong>{t(shot.tabEn, shot.tabAr)}</strong>
                        <span>{t(shot.titleEn, shot.titleAr)}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Full-Screen Lightbox Modal */}
            {lightboxOpen && (
              <div
                className="screenshot-lightbox"
                role="dialog"
                aria-modal="true"
                aria-label={t(activeShot.titleEn, activeShot.titleAr)}
                onClick={() => setLightboxOpen(false)}
              >
                <div
                  className="screenshot-lightbox-content"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="screenshot-lightbox-header">
                    <div>
                      <strong>{t(activeShot.titleEn, activeShot.titleAr)}</strong>
                      <span>{t(activeShot.captionEn, activeShot.captionAr)}</span>
                    </div>
                    <button
                      type="button"
                      className="lightbox-close-btn"
                      onClick={() => setLightboxOpen(false)}
                      aria-label={t('Close preview', 'إغلاق المعاينة')}
                    >
                      ✕
                    </button>
                  </div>
                  <img
                    src={activeShot.src}
                    alt={t(activeShot.titleEn, activeShot.titleAr)}
                    className="screenshot-lightbox-img"
                  />
                  <div className="screenshot-lightbox-switcher">
                    {APP_SCREENSHOTS.map((shot) => (
                      <button
                        key={shot.id}
                        type="button"
                        className={`preview-tab-pill${activePreviewTab === shot.id ? ' active' : ''}`}
                        onClick={() => setActivePreviewTab(shot.id)}
                      >
                        {t(shot.tabEn, shot.tabAr)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 2. Overview Section (نبذة عن النظام) */}
        <section className="overview-section" id="overview">
          <div className="container">
            <div className="overview-grid">
              <div className="overview-copy">
                <p className="section-eyebrow">{t('SYSTEM OVERVIEW', 'نبذة عن النظام')}</p>
                <h2 className="section-title">
                  {t(
                    'One Flutter-powered platform for your entire store lifecycle.',
                    'منظومة واحدة مبنية بـ Flutter تضبط دورة عمل متجرك بالكامل.'
                  )}
                </h2>
                <p className="overview-text">
                  {t(
                    'Bokrah Retail is a modern retail management and POS system built with Flutter to guarantee native speed and rock-solid stability across desktop computers and smartphones. It gives you real-time visibility into your store performance via an interactive dashboard and streamlines the entire workflow—from procuring goods into warehouses, through barcode sales and simplified tax invoicing, all the way to your chart of accounts, multi-currency rates, and team permissions.',
                    '«بكرة للمتاجر» هو نظام إدارة تجزئة ونقاط بيع (POS) حديث مبني بتقنية Flutter لضمان السرعة والاستقرار على أجهزة الكمبيوتر المكتبية والهواتف الذكية. يمنحك النظام رؤية لحظية لأداء متجرك عبر لوحة تحكم تفاعلية، ويضبط دورة العمل بالكامل بدءاً من توريد البضائع وإدخالها للمستودعات، مروراً بالبيع عبر الباركود وإصدار الفواتير الضريبية المبسطة، وصولاً إلى شجرة الحسابات والعملات المتعددة وصلاحيات فريق العمل.'
                  )}
                </p>

                <div className="platform-cards">
                  <div className="platform-mini-card">
                    <div className="platform-icon">
                      <WindowsIcon size={20} />
                    </div>
                    <div>
                      <strong>{t('Windows Desktop', 'أجهزة الكمبيوتر (ويندوز)')}</strong>
                      <span>
                        {t(
                          'Cashier counters, accounting, thermal & A4 printing',
                          'الكاشير، المحاسبة، تصميم الفواتير والطباعة'
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="platform-mini-card">
                    <div className="platform-icon">
                      <AndroidIcon size={20} />
                    </div>
                    <div>
                      <strong>{t('Android Smartphones', 'الهواتف الذكية (أندرويد)')}</strong>
                      <span>
                        {t(
                          'Built-in camera barcode scanner for sales & stocktakes',
                          'ماسح باركود مدمج بالكاميرا للبيع والجرد والمتابعة'
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lifecycle-panel">
                <div className="lifecycle-header">
                  <span>{t('END-TO-END WORKFLOW', 'دورة العمل المتكاملة')}</span>
                  <strong>{t('5 Connected Stages', '5 مراحل مترابطة')}</strong>
                </div>
                <div className="lifecycle-list">
                  {LIFECYCLE_STEPS.map((item) => (
                    <div key={item.step} className="lifecycle-item">
                      <div className="lifecycle-num">{item.step}</div>
                      <div>
                        <h4>{t(item.titleEn, item.titleAr)}</h4>
                        <p>{t(item.descEn, item.descAr)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Comprehensive System Features (جميع ميزات النظام - 7 محاور) */}
        <section className="features-section" id="features">
          <div className="container">
            <div className="section-header">
              <p className="section-eyebrow">
                {t('ALL SYSTEM FEATURES • 7 CORE MODULES', 'جميع ميزات النظام • 7 محاور متكاملة')}
              </p>
              <h2 className="section-title">
                {t(
                  'Every tool your retail business needs—in one cohesive system.',
                  'كل ما يحتاجه متجرك لإدارة البيع والمخزون والمحاسبة بدقة.'
                )}
              </h2>
              <p className="section-desc">
                {t(
                  'Explore all 7 modules of Bokrah Retail or filter by category to inspect every capability in detail.',
                  'استعرض جميع المحاور السبعة لنظام «بكرة للمتاجر»، أو اختر محوراً محدداً للتعرّف على تفاصيله.'
                )}
              </p>
            </div>

            {/* Interactive Module Filter Bar */}
            <div className="module-filter-bar" role="tablist" aria-label="Feature Modules Filter">
              <button
                type="button"
                role="tab"
                aria-selected={selectedModule === 'all'}
                className={`module-filter-pill${selectedModule === 'all' ? ' active' : ''}`}
                onClick={() => setSelectedModule('all')}
              >
                <span>{t('All Modules (7)', 'عرض الكل (7 محاور)')}</span>
              </button>

              {FEATURE_MODULES.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedModule === mod.id}
                  className={`module-filter-pill${selectedModule === mod.id ? ' active' : ''}`}
                  onClick={() => setSelectedModule(mod.id)}
                >
                  {renderModuleIcon(mod.icon, 16)}
                  <span>{t(mod.shortEn, mod.shortAr)}</span>
                </button>
              ))}
            </div>

            {/* Feature Modules Stack */}
            <div className="modules-stack">
              {visibleModules.map((mod) => (
                <article key={mod.id} id={`module-${mod.id}`} className="module-showcase-card">
                  <div className="module-showcase-header">
                    <div className="module-title-group">
                      <div className="feature-icon-wrapper" aria-hidden="true">
                        {renderModuleIcon(mod.icon, 24)}
                      </div>
                      <div>
                        <div className="module-eyebrow-row">
                          <span className="module-order-badge">{t(mod.orderEn, mod.orderAr)}</span>
                          <span className="module-capability-badge">
                            {t(mod.badgeEn, mod.badgeAr)}
                          </span>
                        </div>
                        <h3>{t(mod.titleEn, mod.titleAr)}</h3>
                        <p>{t(mod.subtitleEn, mod.subtitleAr)}</p>
                      </div>
                    </div>
                  </div>

                  <div className="module-bullets-grid">
                    {mod.items.map((bullet, idx) => (
                      <div key={idx} className="module-bullet-card">
                        <div className="bullet-check" aria-hidden="true">
                          <CheckIcon size={15} strokeWidth={2.8} />
                        </div>
                        <div>
                          <h4>{t(bullet.titleEn, bullet.titleAr)}</h4>
                          <p>{t(bullet.descEn, bullet.descAr)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Target Sectors (لمن صُمم بكرة للمتاجر؟) */}
        <section className="sectors-section" id="sectors">
          <div className="container">
            <div className="section-header">
              <p className="section-eyebrow">{t('TARGET SECTORS', 'القطاعات المستهدفة')}</p>
              <h2 className="section-title">
                {t('Who is Bokrah Retail designed for?', 'لمن صُمم «بكرة للمتاجر»؟')}
              </h2>
              <p className="section-desc">
                {t(
                  'Tailored for diverse retail workflows—from electronics and fashion to high-volume supermarkets and multi-warehouse operations.',
                  'مرونة عالية تلبي متطلبات مختلف الأنشطة التجارية، من متاجر الإلكترونيات والملابس إلى السوبرماركت والمتاجر متعددة المستودعات.'
                )}
              </p>
            </div>

            <div className="sectors-grid">
              {TARGET_SECTORS.map((sector) => (
                <article key={sector.id} className="sector-card">
                  <div className="sector-icon" aria-hidden="true">
                    {renderSectorIcon(sector.icon)}
                  </div>
                  <h3>{t(sector.titleEn, sector.titleAr)}</h3>
                  <p>{t(sector.descEn, sector.descAr)}</p>
                  <div className="sector-tags">
                    {(isAr ? sector.tagsAr : sector.tagsEn).map((tag) => (
                      <span key={tag} className="sector-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Why Choose Bokrah (لماذا تختار بكرة للمتاجر؟) */}
        <section className="why-section" id="why-bokrah">
          <div className="container">
            <div className="why-banner">
              <div className="why-header">
                <p className="section-eyebrow" style={{ color: 'var(--emerald-400)' }}>
                  {t('KEY DIFFERENTIATORS', 'نقاط التميّز')}
                </p>
                <h2>
                  {t('Why choose Bokrah Retail?', 'لماذا تختار «بكرة للمتاجر»؟')}
                </h2>
                <p>
                  {t(
                    'Built from the ground up for Arabic retail realities—combining desktop power, mobile agility, accounting rigor, and complete print freedom.',
                    'بُني بعناية ليناسب واقع العمل التجاري العربي؛ يجمع قوة الحاسوب ومرونة الجوال ودقة المحاسبة وحرية تصميم الفواتير.'
                  )}
                </p>
              </div>

              <div className="why-grid">
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <div key={item.number} className="why-card">
                    <span className="why-number">{item.number}</span>
                    <h3>{t(item.titleEn, item.titleAr)}</h3>
                    <p>{t(item.descEn, item.descAr)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Dedicated Download Center Section */}
        <section className="download-section" id="download">
          <div className="container">
            <div className="section-header">
              <p className="section-eyebrow">{t('OFFICIAL DOWNLOADS', 'التحميل الرسمي')}</p>
              <h2 className="section-title">
                {t(
                  'Download Bokrah Retail for Windows & Android.',
                  'حمّل «بكرة للمتاجر» لأجهزة ويندوز وأندرويد.'
                )}
              </h2>
              <p className="section-desc">
                {t(
                  'Start on Windows for full cashier, accounting, and printing power—and pair with Android for mobile barcode scanning and stocktakes.',
                  'ابدأ على ويندوز لإدارة المبيعات والمحاسبة والطباعة الكاملة، واستخدم تطبيق أندرويد للجرد ومسح الباركود والمتابعة السريعة.'
                )}
              </p>
            </div>

            <div className="download-grid">
              {/* Primary Windows Download Card */}
              <div className="download-primary-card">
                <span className="recommended-tag">{t('RECOMMENDED', 'موصى به')}</span>
                <div className="download-primary-header">
                  <h3>
                    {t('Windows 64-bit Installer', 'نسخة ويندوز المكتبية (64-بت)')}
                  </h3>
                  <p>
                    {t(
                      'Complete desktop installation with Document Designer, custom app icon support, and automatic update notifications.',
                      'تثبيت مكتبي كامل مع مصمّم المستندات، تخصيص أيقونة التطبيق، وتنبيهات التحديث التلقائي.'
                    )}
                  </p>
                </div>

                <ul className="spec-list">
                  <li>
                    <CheckIcon size={18} />
                    <span>{t('Version: ', 'الإصدار: ')}</span>
                    <strong>{latestRelease.version}</strong>
                  </li>
                  <li>
                    <CheckIcon size={18} />
                    <span>{t('File Size: ', 'حجم الملف: ')}</span>
                    <strong>{latestRelease.installerSize}</strong>
                  </li>
                  <li>
                    <CheckIcon size={18} />
                    <span>
                      {t(
                        'System: Windows 10 / Windows 11 (64-bit)',
                        'النظام: ويندوز 10 / ويندوز 11 (64-بت)'
                      )}
                    </span>
                  </li>
                  <li>
                    <CheckIcon size={18} />
                    <span>
                      {t(
                        'Includes Guest Exploration Mode & Auto-Updates',
                        'يتضمن وضع الاستكشاف (الضيف) والتحديثات التلقائية'
                      )}
                    </span>
                  </li>
                </ul>

                <div style={{ marginTop: '24px' }}>
                  <a
                    className="btn btn-emerald btn-lg"
                    style={{ width: '100%', justifyContent: 'center' }}
                    href={latestRelease.installerUrl}
                  >
                    <DownloadIcon size={20} />
                    <span>
                      {isAr
                        ? `تحميل لنظام ويندوز (${latestRelease.installerFileName})`
                        : `Download ${latestRelease.installerFileName}`}
                    </span>
                  </a>
                  <div className="download-sub-links">
                    <Link href="/releases" className="all-releases-link">
                      {t('All Releases & Version History →', 'جميع الإصدارات وسجل التحديثات ←')}
                    </Link>
                  </div>
                </div>
              </div>

              {/* Secondary Downloads Column */}
              <div className="download-secondary-column">
                {/* Android Mobile Edition */}
                <div
                  id="download-android"
                  className="secondary-card secondary-card-featured"
                >
                  <div className="secondary-info">
                    <div className="secondary-title-row">
                      <AndroidIcon size={18} />
                      <h4>
                        {t('Android App (Smartphones & Tablets)', 'تطبيق أندرويد (الهواتف والأجهزة اللوحية)')}
                      </h4>
                    </div>
                    <p>
                      {t(
                        'Built with Flutter featuring an integrated camera barcode scanner for fast mobile sales, stocktakes, and store monitoring.',
                        'مبني بـ Flutter مع ماسح باركود مدمج بالكاميرا للبيع السريع والجرد ومتابعة المتجر من جوالك.'
                      )}
                    </p>
                  </div>
                  {latestRelease.androidApkUrl ? (
                    <a className="btn btn-emerald" href={latestRelease.androidApkUrl}>
                      {t('Download APK', 'تحميل أندرويد (.apk)')}
                    </a>
                  ) : (
                    <Link className="btn btn-emerald" href="/releases">
                      {t('Get Android', 'تحميل أندرويد')}
                    </Link>
                  )}
                </div>

                {/* Version Archive Card */}
                <div className="secondary-card">
                  <div className="secondary-info">
                    <h4>{t('All App Versions Archive', 'أرشيف كافة إصدارات التطبيق')}</h4>
                    <p>
                      {t(
                        'Browse all releases, download previous versions, or review full changelogs.',
                        'تصفح جميع الإصدارات، حمّل أي نسخة سابقة، واطّلع على سجل التحديثات الكامل.'
                      )}
                    </p>
                  </div>
                  <Link className="btn btn-outline" href="/releases">
                    {t('All Releases', 'جميع الإصدارات')}
                  </Link>
                </div>

                {/* Portable Edition */}
                <div className="secondary-card">
                  <div className="secondary-info">
                    <h4>
                      {t('Windows Portable Edition (.zip)', 'نسخة ويندوز المحمولة (.zip)')}
                    </h4>
                    <p>
                      {t(
                        'Run directly without installation from a USB drive or local folder.',
                        'تشغيل مباشر دون تثبيت من فلاش ميموري أو مجلد محلي.'
                      )}
                    </p>
                  </div>
                  {latestRelease.portableZipUrl ? (
                    <a className="btn btn-outline" href={latestRelease.portableZipUrl}>
                      {t('Download .zip', 'تحميل .zip')}
                    </a>
                  ) : (
                    <Link className="btn btn-outline" href="/releases">
                      {t('Download .zip', 'تحميل .zip')}
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* Requirements Card */}
            <div className="requirements-card">
              <h4>{t('System Requirements', 'متطلبات التشغيل')}</h4>
              <div className="req-grid">
                <div className="req-item">
                  <small>{t('Desktop OS', 'نظام الكمبيوتر')}</small>
                  <span>Windows 10 / 11 (64-bit)</span>
                </div>
                <div className="req-item">
                  <small>{t('Mobile OS', 'نظام الجوال')}</small>
                  <span>Android 8.0+ (Camera Scanner)</span>
                </div>
                <div className="req-item">
                  <small>{t('Memory (RAM)', 'الذاكرة العشوائية')}</small>
                  <span>{t('4 GB minimum (8 GB recommended)', '4 جيجابايت كحد أدنى (8 جيجابايت موصى به)')}</span>
                </div>
                <div className="req-item">
                  <small>{t('Printers & Scanners', 'الطابعات والباركود')}</small>
                  <span>{t('80mm Thermal, A4 & USB/BT Scanners', 'طابعات حرارية 80mm و A4 وقارئ باركود')}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="faq-section" id="faq">
          <div className="container">
            <div className="section-header">
              <p className="section-eyebrow">
                {t('FREQUENTLY ASKED QUESTIONS', 'الأسئلة الشائعة')}
              </p>
              <h2 className="section-title">
                {t("Got questions? We've got answers.", 'هل لديك استفسارات؟ إليك الإجابات.')}
              </h2>
            </div>

            <div className="faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} className={`faq-item${isOpen ? ' active' : ''}`}>
                    <button
                      type="button"
                      className="faq-question"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{t(item.qEn, item.qAr)}</span>
                      <ChevronDownIcon size={20} />
                    </button>
                    <div className="faq-answer">
                      <p>{t(item.aEn, item.aAr)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Closing CTA Section */}
        <section className="bottom-cta" id="contact">
          <div className="container">
            <h2>
              {t(
                'Start organizing your sales and inventory today with Bokrah Retail',
                'ابدأ تنظيم مبيعاتك ومخزونك اليوم مع «بكرة للمتاجر»'
              )}
            </h2>
            <p>
              {t(
                'Save time, keep your stock accurate, and deliver a professional checkout experience with clean, well-structured invoices from day one.',
                'وفّر وقتك، اضبط مخزونك، وقدّم لعملائك تجربة شراء احترافية وفواتير منظمة من اليوم الأول.'
              )}
            </p>
            <div className="bottom-cta-actions">
              <a className="btn btn-emerald btn-lg" href={latestRelease.installerUrl}>
                <WindowsIcon size={18} />
                <span>{t('Download Windows Version', 'تحميل نسخة ويندوز')}</span>
              </a>
              <Link className="btn btn-light-outline btn-lg" href="/releases">
                <AndroidIcon size={18} />
                <span>{t('Download Android Version', 'تحميل نسخة أندرويد')}</span>
              </Link>
              <a
                className="btn btn-light-outline btn-lg"
                href="mailto:support@bokrah.com?subject=Bokrah%20Retail%20Demo%20Request"
              >
                <MessageCircleIcon size={18} />
                <span>{t('Contact Us for a Demo', 'تواصل معنا لطلب عرض تجريبي')}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
