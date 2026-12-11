'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

export function PrivacyPolicyClient() {
  const { t } = useLanguage();

  return (
    <>
      <SiteHeader bannerVariant="privacy" />

      <main>
        {/* Privacy Hero */}
        <section className="policy-hero">
          <div className="container">
            <div className="policy-hero-content">
              <div className="hero-pill">
                <span className="pulse-dot" aria-hidden="true" />
                <span>
                  {t(
                    'GOOGLE PLAY & GLOBAL PRIVACY COMPLIANCE',
                    'متوافق مع سياسات جوجل بلاي والخصوصية العالمية'
                  )}
                </span>
              </div>

              <h1>
                {t('Privacy Policy for Bokrah Retail', 'سياسة الخصوصية لتطبيق بكرة ريتيل')}
              </h1>

              <p className="hero-lead">
                {t(
                  'This Privacy Policy explains how Bokrah Retail (the Android mobile/tablet application and Windows desktop application) collects, uses, stores, shares, and protects user and device data.',
                  'توضح سياسة الخصوصية هذه كيف يقوم تطبيق بكرة ريتيل (تطبيق أندرويد للهواتف والأجهزة اللوحية وتطبيق سطح المكتب لنظام ويندوز) بجمع بيانات المستخدم والجهاز واستخدامها وتخزينها ومشاركتها وحمايتها.'
                )}
              </p>

              {/* Policy Metadata Bar */}
              <div className="policy-meta-bar">
                <div className="policy-meta-item">
                  <small>{t('Application', 'التطبيق')}</small>
                  <strong>Bokrah Retail</strong>
                </div>
                <div className="policy-meta-item">
                  <small>{t('Platforms Covered', 'المنصات المشمولة')}</small>
                  <span>
                    {t('Android (Google Play) & Windows', 'أندرويد (جوجل بلاي) وويندوز')}
                  </span>
                </div>
                <div className="policy-meta-item">
                  <small>{t('Effective Date', 'تاريخ السريان')}</small>
                  <span>{t('December 1, 2026', '1 ديسمبر 2026')}</span>
                </div>
                <div className="policy-meta-item">
                  <small>{t('Last Updated', 'آخر تحديث')}</small>
                  <span>{t('December 1, 2026', '1 ديسمبر 2026')}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Policy Content */}
        <section className="policy-section">
          <div className="container">
            <div className="policy-layout">
              {/* Quick Navigation Sidebar */}
              <aside className="policy-toc" aria-label="Privacy Policy Sections">
                <h2>{t('On This Page', 'محتويات الصفحة')}</h2>
                <ul>
                  <li>
                    <a href="#overview">{t('1. Overview & Scope', '1. نظرة عامة والنطاق')}</a>
                  </li>
                  <li>
                    <a href="#data-collected">
                      {t('2. Data We Collect', '2. البيانات التي نجمعها')}
                    </a>
                  </li>
                  <li>
                    <a href="#permissions">{t('3. Device Permissions', '3. أذونات الجهاز')}</a>
                  </li>
                  <li>
                    <a href="#how-we-use">
                      {t('4. How We Use Data', '4. كيفية استخدام البيانات')}
                    </a>
                  </li>
                  <li>
                    <a href="#data-sharing">
                      {t('5. Data Sharing & Third Parties', '5. مشاركة البيانات والأطراف الثالثة')}
                    </a>
                  </li>
                  <li>
                    <a href="#data-security">
                      {t('6. Data Storage & Security', '6. تخزين البيانات وأمنها')}
                    </a>
                  </li>
                  <li>
                    <a href="#retention-deletion">
                      {t('7. Data Retention & Deletion', '7. الاحتفاظ بالبيانات وحذفها')}
                    </a>
                  </li>
                  <li>
                    <a href="#children">{t("8. Children's Privacy", '8. خصوصية الأطفال')}</a>
                  </li>
                  <li>
                    <a href="#your-rights">
                      {t('9. Your Privacy Rights', '9. حقوق الخصوصية الخاصة بك')}
                    </a>
                  </li>
                  <li>
                    <a href="#changes">
                      {t('10. Changes to This Policy', '10. التعديلات على هذه السياسة')}
                    </a>
                  </li>
                  <li>
                    <a href="#contact">{t('11. Contact Us', '11. تواصل معنا')}</a>
                  </li>
                </ul>
              </aside>

              {/* Policy Body */}
              <div className="policy-content">
                {/* Key Highlights Summary */}
                <div className="policy-highlights">
                  <div className="policy-highlight-card">
                    <strong>{t('Offline-First Storage', 'تخزين محلي أولاً')}</strong>
                    <p>
                      {t(
                        'Your store catalog, inventory, and invoices are stored locally on your device by default.',
                        'يتم تخزين كتالوج متجرك ومخزونك وفواتيرك محلياً على جهازك بشكل افتراضي.'
                      )}
                    </p>
                  </div>
                  <div className="policy-highlight-card">
                    <strong>{t('No Data Selling & No Ads', 'لا بيع للبيانات ولا إعلانات')}</strong>
                    <p>
                      {t(
                        'We never sell, rent, or trade your personal or business data, and we do not use third-party ad SDKs.',
                        'نحن لا نبيع أو نؤجر أو نتاجر ببياناتك الشخصية أو التجارية أبداً، ولا نستخدم حزم إعلانات خارجية.'
                      )}
                    </p>
                  </div>
                  <div className="policy-highlight-card">
                    <strong>{t('Full User Control', 'تحكم كامل للمستخدم')}</strong>
                    <p>
                      {t(
                        'You can export, modify, or permanently delete your local and synced data at any time.',
                        'يمكنك تصدير بياناتك المحلية أو المتزامنة أو تعديلها أو حذفها نهائياً في أي وقت.'
                      )}
                    </p>
                  </div>
                </div>

                {/* Section 1 */}
                <article className="policy-card" id="overview">
                  <h2>{t('1. Overview & Scope', '1. نظرة عامة والنطاق')}</h2>
                  <p>
                    {t(
                      'This Privacy Policy applies specifically to the Bokrah Retail application (“Bokrah Retail”, “the App”, “we”, “us”, or “our”), developed and maintained by Bokrah Retail (Mahfoud-Sa), including our Android application distributed via Google Play and our Windows desktop application.',
                      'تنطبق سياسة الخصوصية هذه تحديداً على تطبيق بكرة ريتيل («بكرة ريتيل» أو «التطبيق» أو «نحن»)، الذي تم تطويره وصيانته بواسطة فريق بكرة ريتيل (Mahfoud-Sa)، بما في ذلك تطبيق أندرويد الموزع عبر متجر جوجل بلاي وتطبيق سطح المكتب لنظام ويندوز.'
                    )}
                  </p>
                  <p>
                    {t(
                      'Bokrah Retail is a point-of-sale (POS), inventory management, barcode auditing, and retail accounting tool built for merchants, store managers, and retail staff. We are committed to protecting your privacy and handling all personal, business, and device data transparently in accordance with the Google Play User Data Policy and applicable data protection laws.',
                      'بكرة ريتيل هو نظام لنقاط البيع (POS) وإدارة المخزون وجرد الباركود والمحاسبة التجارية مصمم للتجار ومديري المتاجر وموظفي التجزئة. نحن ملتزمون بحماية خصوصيتك ومعالجة جميع البيانات الشخصية والتجارية وبيانات الأجهزة بشفافية تامة وفقاً لسياسة بيانات المستخدم في جوجل بلاي وقوانين حماية البيانات المعمول بها.'
                    )}
                  </p>
                </article>

                {/* Section 2 */}
                <article className="policy-card" id="data-collected">
                  <h2>{t('2. Data We Collect', '2. البيانات التي نجمعها')}</h2>
                  <p>
                    {t(
                      'Depending on how you configure and use Bokrah Retail, the App may process the following categories of data:',
                      'اعتماداً على كيفية إعدادك واستخدامك لتطبيق بكرة ريتيل، قد يعالج التطبيق الفئات التالية من البيانات:'
                    )}
                  </p>

                  <div className="policy-table-wrap">
                    <table className="policy-table">
                      <thead>
                        <tr>
                          <th>{t('Data Category', 'فئة البيانات')}</th>
                          <th>{t('Examples of Data', 'أمثلة على البيانات')}</th>
                          <th>{t('Purpose & Collection', 'الغرض وآلية الجمع')}</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <strong>
                              {t('Business & Store Information', 'معلومات المتجر والنشاط التجاري')}
                            </strong>
                          </td>
                          <td>
                            {t(
                              'Store name, branch address, VAT/tax registration number, currency, receipt headers/footers.',
                              'اسم المتجر، عنوان الفرع، الرقم الضريبي، العملة، وترويسة وتذييل الإيصالات.'
                            )}
                          </td>
                          <td>
                            {t(
                              'Entered by you to generate invoices, tax QR codes, and store reports.',
                              'يتم إدخالها بواسطتك لإصدار الفواتير ورموز الاستجابة السريعة الضريبية وتقارير المتجر.'
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              {t('Staff & Account Information', 'بيانات الموظفين والحساب')}
                            </strong>
                          </td>
                          <td>
                            {t(
                              'Cashier/manager names, usernames, role permissions, and optional email address if cloud sync or authentication is enabled.',
                              'أسماء الكاشير والمديرين، أسماء المستخدمين، صلاحيات الأدوار، وعنوان البريد الإلكتروني الاختياري في حال تفعيل المزامنة السحابية أو تسجيل الدخول.'
                            )}
                          </td>
                          <td>
                            {t(
                              'Used for shift tracking, role-based access control, and optional account authentication.',
                              'تُستخدم لتتبع الورديات والتحكم في الصلاحيات والمصادقة الاختيارية للحساب.'
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              {t('Inventory & Transaction Records', 'سجلات المخزون والمعاملات')}
                            </strong>
                          </td>
                          <td>
                            {t(
                              'Products, barcodes, prices, stock counts, purchase orders, sales invoices, returns, and optional customer/supplier names or phone numbers you choose to record.',
                              'المنتجات، الباركود، الأسعار، كميات المخزون، أوامر الشراء، فواتير المبيعات، المرتجعات، وأسماء أو أرقام هواتف العملاء أو الموردين التي تختار تسجيلها.'
                            )}
                          </td>
                          <td>
                            {t(
                              'Stored locally on your device to operate POS, inventory, and accounting features.',
                              'تُخزن محلياً على جهازك لتشغيل نقاط البيع وإدارة المخزون والمحاسبة.'
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              {t('Basic Technical & Update Data', 'البيانات التقنية وبيانات التحديث')}
                            </strong>
                          </td>
                          <td>
                            {t(
                              'App version number, operating system type, and basic network request metadata (such as IP address) when checking for official updates or syncing.',
                              'رقم إصدار التطبيق، نوع نظام التشغيل، وبيانات الشبكة الأساسية (مثل عنوان IP) عند التحقق من التحديثات الرسمية أو المزامنة.'
                            )}
                          </td>
                          <td>
                            {t(
                              'Used strictly to deliver software updates, maintain connectivity, and keep the service reliable.',
                              'تُستخدم حصرياً لتوفير تحديثات التطبيق والحفاظ على استقرار الاتصال والخدمة.'
                            )}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <p>
                    {t(
                      'Bokrah Retail does NOT collect sensitive personal data such as precise GPS location, contacts list, SMS/call logs, health data, biometric templates, or advertising identifiers (AAID/IDFA).',
                      'لا يجمع تطبيق بكرة ريتيل أي بيانات شخصية حساسة مثل الموقع الجغرافي الدقيق (GPS)، أو قائمة جهات الاتصال، أو سجل المكالمات والرسائل النصية، أو البيانات الصحية، أو البصمات الحيوية، أو معرفات الإعلانات (AAID/IDFA).'
                    )}
                  </p>
                </article>

                {/* Section 3 */}
                <article className="policy-card" id="permissions">
                  <h2>
                    {t(
                      '3. Device Permissions (Android & Desktop)',
                      '3. أذونات الجهاز (أندرويد وسطح المكتب)'
                    )}
                  </h2>
                  <p>
                    {t(
                      'To support retail hardware and store workflows, Bokrah Retail may request specific device permissions only when needed for the corresponding feature:',
                      'لدعم أجهزة التجزئة وسير العمل في المتجر، قد يطلب تطبيق بكرة ريتيل أذونات محددة على الجهاز فقط عند الحاجة إليها للميزة المقابلة:'
                    )}
                  </p>
                  <ul className="policy-list">
                    <li>
                      <strong>{t('Camera Permission: ', 'إذن الكاميرا: ')}</strong>
                      <span>
                        {t(
                          'Used strictly for scanning 1D/2D product barcodes and QR codes during checkout or stock auditing. Camera frames are processed locally on your device in real time and are never recorded, stored as video, or transmitted to third parties.',
                          'يُستخدم حصرياً لمسح باركود المنتجات ورموز الاستجابة السريعة (QR) أثناء البيع أو الجرد. تتم معالجة إطارات الكاميرا محلياً على جهازك بشكل فوري ولا يتم تسجيلها أو تخزينها كفيديو أو إرسالها لأي طرف ثالث.'
                        )}
                      </span>
                    </li>
                    <li>
                      <strong>
                        {t(
                          'Bluetooth / Nearby Devices & USB Access: ',
                          'البلوتوث / الأجهزة القريبة ومنفذ USB: '
                        )}
                      </strong>
                      <span>
                        {t(
                          'Used solely to discover and communicate with paired retail peripherals such as 58mm/80mm ESC/POS thermal receipt printers, handheld barcode scanners, and cash drawers. We do not use Bluetooth scanning to track your physical location.',
                          'يُستخدم فقط للاتصال بالأجهزة الطرفية المقترنة مثل طابعات الإيصالات الحرارية (58 مم / 80 مم) وأجهزة مسح الباركود وأدراج النقدية. نحن لا نستخدم مسح البلوتوث لتتبع موقعك الجغرافي.'
                        )}
                      </span>
                    </li>
                    <li>
                      <strong>{t('Storage / Files Access: ', 'الوصول إلى التخزين والملفات: ')}</strong>
                      <span>
                        {t(
                          'Used only when you explicitly choose to import/export Excel or CSV product catalogs, save PDF invoices, or create/restore local database backups.',
                          'يُستخدم فقط عندما تختار صراحةً استيراد أو تصدير كتالوج المنتجات بصيغة Excel/CSV، أو حفظ الفواتير بصيغة PDF، أو إنشاء واستعادة النسخ الاحتياطية المحلية.'
                        )}
                      </span>
                    </li>
                    <li>
                      <strong>
                        {t('Network / Internet Access: ', 'الوصول إلى الشبكة والإنترنت: ')}
                      </strong>
                      <span>
                        {t(
                          'Used for optional store synchronization across your own authorized devices, LAN printer communication, and checking for official software updates.',
                          'يُستخدم للمزامنة الاختيارية لبيانات متجرك بين أجهزتك المصرح بها، والاتصال بطابعات الشبكة المحلية، والتحقق من تحديثات التطبيق الرسمية.'
                        )}
                      </span>
                    </li>
                  </ul>
                  <p>
                    {t(
                      'You can revoke any optional permission at any time through your Android device Settings without losing access to unrelated offline features.',
                      'يمكنك إلغاء أي إذن اختياري في أي وقت من خلال إعدادات جهاز أندرويد الخاص بك دون فقدان الوصول إلى الميزات الأخرى التي لا تعتمد عليه.'
                    )}
                  </p>
                </article>

                {/* Section 4 */}
                <article className="policy-card" id="how-we-use">
                  <h2>{t('4. How We Use Data', '4. كيفية استخدام البيانات')}</h2>
                  <p>
                    {t(
                      'We use the data processed by Bokrah Retail strictly for the following purposes:',
                      'نستخدم البيانات التي يعالجها تطبيق بكرة ريتيل حصرياً للأغراض التالية:'
                    )}
                  </p>
                  <ul className="policy-list">
                    <li>
                      {t(
                        'Providing core Point of Sale (POS), barcode checkout, inventory tracking, and multi-warehouse management functionality.',
                        'تقديم وظائف نقاط البيع الأساسية ومسح الباركود وتتبع المخزون وإدارة المستودعات المتعددة.'
                      )}
                    </li>
                    <li>
                      {t(
                        'Generating receipts, double-entry accounting reports, VAT calculations, and ZATCA-compliant QR codes.',
                        'إصدار الإيصالات وتقارير المحاسبة وحساب ضريبة القيمة المضافة وتوليد رموز الاستجابة السريعة المتوافقة مع هيئة الزكاة والضريبة والجمارك (ZATCA).'
                      )}
                    </li>
                    <li>
                      {t(
                        'Synchronizing store data between your authorized desktop and mobile devices when you choose to enable sync.',
                        'مزامنة بيانات متجرك بين أجهزتك المكتبية والمحمولة المصرح بها عند اختيارك تفعيل المزامنة.'
                      )}
                    </li>
                    <li>
                      {t(
                        'Checking for and delivering official security patches and feature updates.',
                        'التحقق من التحديثات الأمنية والميزات الجديدة الرسمية وتوفيرها.'
                      )}
                    </li>
                    <li>
                      {t(
                        'Responding to technical support or privacy inquiries initiated by you.',
                        'الرد على استفسارات الدعم الفني أو طلبات الخصوصية التي ترسلها إلينا.'
                      )}
                    </li>
                  </ul>
                </article>

                {/* Section 5 */}
                <article className="policy-card" id="data-sharing">
                  <h2>
                    {t('5. Data Sharing & Third Parties', '5. مشاركة البيانات والأطراف الثالثة')}
                  </h2>
                  <p>
                    {t(
                      'We do not sell, rent, or monetize your personal or store data. We do not share user data with advertising networks, data brokers, or marketing agencies.',
                      'نحن لا نبيع أو نؤجر أو نستغل بياناتك الشخصية أو بيانات متجرك تجارياً. ولا نشارك بيانات المستخدم مع شبكات الإعلانات أو وسطاء البيانات أو وكالات التسويق.'
                    )}
                  </p>
                  <p>
                    {t(
                      'Data may only be transmitted to or shared with the following limited categories of parties when necessary:',
                      'قد يتم نقل البيانات أو مشاركتها فقط مع الفئات المحدودة التالية من الأطراف عند الضرورة:'
                    )}
                  </p>
                  <ul className="policy-list">
                    <li>
                      <strong>
                        {t(
                          'Cloud Infrastructure & Sync Providers (Optional): ',
                          'مزودو البنية السحابية والمزامنة (اختياري): '
                        )}
                      </strong>
                      <span>
                        {t(
                          'If you explicitly enable cloud synchronization or multi-branch sync, your store data is transmitted securely to your configured sync backend or our managed cloud database hosting provider solely to keep your devices in sync.',
                          'إذا قمت بتفعيل المزامنة السحابية أو مزامنة الفروع صراحةً، يتم نقل بيانات متجرك بشكل آمن إلى خادم المزامنة المحدد لديك أو مزود الاستضافة السحابية المدار لدينا فقط لإبقاء أجهزتك متزامنة.'
                        )}
                      </span>
                    </li>
                    <li>
                      <strong>
                        {t(
                          'Software Update Distribution (GitHub Releases / Google Play): ',
                          'توزيع تحديثات التطبيق (GitHub Releases / Google Play): '
                        )}
                      </strong>
                      <span>
                        {t(
                          'App updates on Android are distributed through Google Play, and desktop release checks connect to GitHub Releases. Only standard HTTP request metadata required to fetch release information is sent.',
                          'يتم توزيع تحديثات أندرويد عبر متجر جوجل بلاي، بينما تتصل فحوصات تحديث سطح المكتب بـ GitHub Releases. يتم إرسال بيانات طلب HTTP القياسية اللازمة فقط لجلب معلومات الإصدار.'
                        )}
                      </span>
                    </li>
                    <li>
                      <strong>
                        {t('Legal & Regulatory Authorities: ', 'الجهات القانونية والتنظيمية: ')}
                      </strong>
                      <span>
                        {t(
                          'Only if required to comply with applicable law, valid legal process, or when you explicitly initiate e-invoicing submission to a tax authority (such as ZATCA).',
                          'فقط عند الضرورة للامتثال للقوانين المعمول بها أو الإجراءات القانونية الملزمة، أو عندما تقوم بنفسك بإرسال الفواتير الإلكترونية إلى الجهة الضريبية (مثل هيئة الزكاة والضريبة والجمارك).'
                        )}
                      </span>
                    </li>
                  </ul>
                </article>

                {/* Section 6 */}
                <article className="policy-card" id="data-security">
                  <h2>{t('6. Data Storage & Security', '6. تخزين البيانات وأمنها')}</h2>
                  <p>
                    {t(
                      'We apply technical and organizational safeguards designed to protect your data against unauthorized access, loss, or alteration:',
                      'نطبق إجراءات تقنية وتنظيمية لحماية بياناتك من الوصول غير المصرح به أو الفقدان أو التعديل:'
                    )}
                  </p>
                  <ul className="policy-list">
                    <li>
                      {t(
                        'Offline-First Local Database: By default, store data resides in an embedded local database on your device under your direct physical and administrative control.',
                        'قاعدة بيانات محلية أولاً: بشكل افتراضي، تُحفظ بيانات متجرك في قاعدة بيانات محلية مدمجة على جهازك تحت سيطرتك المباشرة.'
                      )}
                    </li>
                    <li>
                      {t(
                        'Encryption in Transit: All network communications (including optional cloud sync and update checks) use industry-standard HTTPS/TLS encryption.',
                        'التشفير أثناء النقل: تستخدم جميع الاتصالات الشبكية (بما في ذلك المزامنة السحابية الاختيارية والتحقق من التحديثات) تشفير HTTPS/TLS القياسي.'
                      )}
                    </li>
                    <li>
                      {t(
                        'Role-Based Access Control: Store owners can assign separate cashier and manager accounts with restricted permissions inside the App.',
                        'التحكم بالصلاحيات حسب الدور: يمكن لأصحاب المتاجر إنشاء حسابات منفصلة للكاشير والمديرين بصلاحيات محددة داخل التطبيق.'
                      )}
                    </li>
                  </ul>
                </article>

                {/* Section 7 */}
                <article className="policy-card" id="retention-deletion">
                  <h2>{t('7. Data Retention & Deletion', '7. الاحتفاظ بالبيانات وحذفها')}</h2>
                  <p>
                    {t(
                      'We retain data only for as long as necessary to provide the App’s functionality or as required by your store’s accounting obligations.',
                      'نحتفظ بالبيانات فقط للمدة اللازمة لتقديم وظائف التطبيق أو وفقاً لالتزامات متجرك المحاسبية.'
                    )}
                  </p>
                  <ul className="policy-list">
                    <li>
                      <strong>{t('Local On-Device Data: ', 'البيانات المحلية على الجهاز: ')}</strong>
                      <span>
                        {t(
                          'Remains on your device until you edit or delete records inside Bokrah Retail, clear the App’s storage in your device settings, or uninstall the App.',
                          'تبقى على جهازك حتى تقوم بتعديل أو حذف السجلات داخل بكرة ريتيل، أو مسح بيانات التطبيق من إعدادات جهازك، أو إلغاء تثبيت التطبيق.'
                        )}
                      </span>
                    </li>
                    <li>
                      <strong>
                        {t(
                          'Account & Cloud Sync Data Deletion Request: ',
                          'طلب حذف الحساب والبيانات المتزامنة سحابياً: '
                        )}
                      </strong>
                      <span>
                        {t(
                          'If you have created a cloud sync account or stored synced business data on our servers, you may request permanent deletion of your account and all associated synced data at any time by emailing us at ',
                          'إذا كنت قد أنشأت حساب مزامنة سحابية أو قمت بتخزين بيانات متزامنة على خوادمنا، يمكنك طلب الحذف الدائم لحسابك وجميع البيانات المتزامنة المرتبطة به في أي وقت عبر مراسلتنا على '
                        )}
                      </span>
                      <a href="mailto:privacy@bokrahretail.com">privacy@bokrahretail.com</a>
                      <span>
                        {t(
                          ' with the subject line “Data Deletion Request”. We will verify your request and permanently delete your cloud account and associated data within 30 days, unless a longer retention period is legally required.',
                          ' بعنوان «طلب حذف البيانات». سنقوم بالتحقق من طلبك وحذف حسابك السحابي وجميع البيانات المرتبطة به نهائياً خلال 30 يوماً، ما لم يتطلب القانون فترة احتفاظ أطول.'
                        )}
                      </span>
                    </li>
                  </ul>
                </article>

                {/* Section 8 */}
                <article className="policy-card" id="children">
                  <h2>{t("8. Children's Privacy", '8. خصوصية الأطفال')}</h2>
                  <p>
                    {t(
                      'Bokrah Retail is a commercial retail and point-of-sale application intended for business owners and store personnel. It is not directed to children under the age of 13 (or the minimum age of digital consent in your jurisdiction), and we do not knowingly collect personal information from children. If you believe a child has provided personal data through the App, please contact us immediately and we will promptly delete it.',
                      'بكرة ريتيل هو تطبيق تجاري لنقاط البيع وإدارة المتاجر مخصص لأصحاب الأعمال وموظفي المتاجر. وهو غير موجه للأطفال دون سن 13 عاماً (أو الحد الأدنى لسن الموافقة الرقمية في بلدك)، ولا نجمع عن قصد أي معلومات شخصية من الأطفال. إذا كنت تعتقد أن طفلاً قد قدم بيانات شخصية عبر التطبيق، يرجى التواصل معنا فوراً وسنقوم بحذفها على الفور.'
                    )}
                  </p>
                </article>

                {/* Section 9 */}
                <article className="policy-card" id="your-rights">
                  <h2>{t('9. Your Privacy Rights', '9. حقوق الخصوصية الخاصة بك')}</h2>
                  <p>
                    {t(
                      'Depending on your jurisdiction, you have the right to:',
                      'وفقاً للقوانين المعمول بها في بلدك، يحق لك:'
                    )}
                  </p>
                  <ul className="policy-list">
                    <li>
                      {t(
                        'Access and export a copy of your store and account data (for example, via built-in CSV/Excel export or backup tools).',
                        'الوصول إلى نسخة من بيانات متجرك وحسابك وتصديرها (على سبيل المثال، عبر أدوات التصدير بصيغة CSV/Excel أو النسخ الاحتياطي المدمجة).'
                      )}
                    </li>
                    <li>
                      {t(
                        'Correct or update inaccurate personal or business information.',
                        'تصحيح أو تحديث أي معلومات شخصية أو تجارية غير دقيقة.'
                      )}
                    </li>
                    <li>
                      {t(
                        'Request deletion of your account and associated data.',
                        'طلب حذف حسابك والبيانات المرتبطة به.'
                      )}
                    </li>
                    <li>
                      {t(
                        'Withdraw consent for optional permissions (such as Camera, Bluetooth, or Storage) at any time in your device settings.',
                        'سحب الموافقة على الأذونات الاختيارية (مثل الكاميرا أو البلوتوث أو التخزين) في أي وقت من إعدادات جهازك.'
                      )}
                    </li>
                  </ul>
                </article>

                {/* Section 10 */}
                <article className="policy-card" id="changes">
                  <h2>
                    {t('10. Changes to This Privacy Policy', '10. التعديلات على هذه السياسة')}
                  </h2>
                  <p>
                    {t(
                      'We may update this Privacy Policy from time to time to reflect changes in our app features, legal obligations, or Google Play requirements. Any updates will be posted directly on this publicly accessible webpage with a revised “Last Updated” date. Continued use of Bokrah Retail after updates are posted constitutes acceptance of the revised policy.',
                      'قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر لتعكس التغييرات في ميزات التطبيق أو الالتزامات القانونية أو متطلبات جوجل بلاي. سيتم نشر أي تحديثات مباشرة على هذه الصفحة العامة مع تحديث تاريخ «آخر تحديث». يُعد استمرارك في استخدام بكرة ريتيل بعد نشر التحديثات قبولاً للسياسة المعدلة.'
                    )}
                  </p>
                </article>

                {/* Section 11 */}
                <article className="policy-card policy-contact-card" id="contact">
                  <h2>{t('11. Contact Us', '11. تواصل معنا')}</h2>
                  <p>
                    {t(
                      'If you have any questions, concerns, or requests regarding this Privacy Policy or how Bokrah Retail handles your data, please contact the developer:',
                      'إذا كانت لديك أي أسئلة أو استفسارات أو طلبات تتعلق بسياسة الخصوصية هذه أو كيفية تعامل بكرة ريتيل مع بياناتك، يرجى التواصل مع المطور:'
                    )}
                  </p>
                  <div className="contact-details-grid">
                    <div className="contact-detail-box">
                      <small>{t('Developer / Entity', 'المطور / الجهة')}</small>
                      <strong>Bokrah Retail (Mahfoud-Sa)</strong>
                    </div>
                    <div className="contact-detail-box">
                      <small>
                        {t(
                          'Privacy & Data Deletion Email',
                          'البريد الإلكتروني للخصوصية وحذف البيانات'
                        )}
                      </small>
                      <a href="mailto:privacy@bokrahretail.com">privacy@bokrahretail.com</a>
                    </div>
                    <div className="contact-detail-box">
                      <small>
                        {t('Official Repository & Support', 'المستودع الرسمي والدعم')}
                      </small>
                      <a
                        href="https://github.com/Mahfoud-Sa/bokrahRetail"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        github.com/Mahfoud-Sa/bokrahRetail
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        subtitleEn="Bilingual English & Arabic • Android & Windows Retail Application"
        subtitleAr="ثنائي اللغة • تطبيق نقاط بيع لأندرويد وويندوز"
      />
    </>
  );
}
