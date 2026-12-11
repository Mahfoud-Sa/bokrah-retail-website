export type ModuleIconKey =
  | 'pos'
  | 'inventory'
  | 'purchases'
  | 'accounting'
  | 'document'
  | 'rbac'
  | 'experience';

export interface FeatureBullet {
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
}

export interface FeatureModule {
  id: string;
  orderAr: string;
  orderEn: string;
  shortAr: string;
  shortEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  badgeAr: string;
  badgeEn: string;
  icon: ModuleIconKey;
  items: FeatureBullet[];
}

export const FEATURE_MODULES: FeatureModule[] = [
  {
    id: 'pos',
    orderAr: 'أولاً',
    orderEn: '01',
    shortAr: 'نقطة البيع (POS)',
    shortEn: 'Point of Sale',
    titleAr: 'نقطة البيع السريعة (POS) وإدارة المبيعات',
    titleEn: 'Fast Point of Sale (POS) & Sales Management',
    subtitleAr:
      'واجهة كاشير فائقة السرعة مصممة لأوقات الذروة، تجمع البحث الفوري، حماية المخزون، الدفع الذكي، والفواتير الضريبية المبسطة.',
    subtitleEn:
      'An ultra-fast cashier interface built for peak hours, combining instant search, automatic stock protection, smart cash checkout, and simplified tax invoicing.',
    badgeAr: '7 ميزات أساسية',
    badgeEn: '7 Core Capabilities',
    icon: 'pos',
    items: [
      {
        titleAr: 'واجهة بيع احترافية ومتجاوبة',
        titleEn: 'Professional Responsive POS Layout',
        descAr:
          'شاشة مقسّمة بذكاء (كتالوج المنتجات بجانب سلة المشتريات والحسابات) لتسريع خدمة العملاء.',
        descEn:
          'Smart split-screen workspace placing the product catalog side-by-side with the live cart and totals for faster checkout.',
      },
      {
        titleAr: 'بحث فوري ومسح باركود',
        titleEn: 'Instant Search & Barcode/QR Scanning',
        descAr:
          'ابحث عن الأصناف بالاسم أو العلامة التجارية أو الشركة، أو امسح الباركود/QR لإضافة المنتج مباشرة إلى السلة.',
        descEn:
          'Search items by name, brand, or manufacturer, or scan 1D/2D QR barcodes to add products directly to the cart.',
      },
      {
        titleAr: 'حماية تلقائية للمخزون',
        titleEn: 'Automatic Stock Protection',
        descAr:
          'عرض حالة التوفر (متوفر، مخزون منخفض، نفد المخزون) ومنع بيع الأصناف غير المتوفرة أو تجاوز الكمية الفعلية في المخزون.',
        descEn:
          'Live stock badges (In Stock, Low Stock, Out of Stock) that block selling unavailable items or exceeding actual warehouse quantities.',
      },
      {
        titleAr: 'خصومات وضرائب مرنة',
        titleEn: 'Flexible Discounts & Automated VAT',
        descAr:
          'تطبيق الخصومات وحساب ضريبة القيمة المضافة (VAT) تلقائياً وفق إعدادات ملف المتجر.',
        descEn:
          'Apply discounts effortlessly with automated Value Added Tax (VAT) calculation aligned to your store profile settings.',
      },
      {
        titleAr: 'شاشة دفع نقدي ذكية',
        titleEn: 'Smart Cash Checkout Screen',
        descAr:
          'أزرار فئات نقدية سريعة، حساب المبلغ المتبقي (الباقي) لحظياً، وإمكانية تسجيل اسم العميل والملاحظات.',
        descEn:
          'Quick denomination buttons, instant change calculation, and optional customer name and invoice notes.',
      },
      {
        titleAr: 'فواتير مبيعات التجزئة المبسطة',
        titleEn: 'Simplified Retail Tax Invoices',
        descAr:
          'إصدار فوري لفاتورة برقم تسلسلي تتضمن بيانات المتجر، الرقم الضريبي، السجل التجاري، تفاصيل الأصناف، وسياسات الضمان والاسترجاع.',
        descEn:
          'Instant sequential invoicing including store identity, tax number, commercial registration, itemized lines, and warranty/return policies.',
      },
      {
        titleAr: 'سجل المبيعات ومؤشرات الأداء',
        titleEn: 'Sales History & KPI Insights',
        descAr:
          'متابعة عدد المبيعات، إجمالي الإيرادات، والوحدات المباعة، مع البحث السريع وإعادة عرض أو طباعة أي فاتورة سابقة.',
        descEn:
          'Monitor sales count, total revenue, and units sold, with fast search and one-click reprint or preview of any historical invoice.',
      },
    ],
  },
  {
    id: 'inventory',
    orderAr: 'ثانياً',
    orderEn: '02',
    shortAr: 'المخزون والمستودعات',
    shortEn: 'Inventory & Warehouses',
    titleAr: 'إدارة المخزون والكتالوج والمستودعات',
    titleEn: 'Inventory, Product Catalog & Multi-Warehouse Control',
    subtitleAr:
      'تحكم كامل بتفاصيل منتجاتك ومستودعاتك المتعددة عبر حركات مستندية موثّقة وقابلة للتدقيق دون أي تعديل عشوائي.',
    subtitleEn:
      'Complete control over rich product attributes and multiple warehouses powered by auditable document-based stock movements.',
    badgeAr: 'مخزون قابل للتدقيق',
    badgeEn: 'Audit-Ready Stock',
    icon: 'inventory',
    items: [
      {
        titleAr: 'كتالوج منتجات غني بالتفاصيل',
        titleEn: 'Rich Product Catalog',
        descAr:
          'تسجيل الاسم، الاسم الفرعي والشائع، الشركة المصنّعة، العلامة التجارية، سنة الصنع، الألوان، المقاسات، الأوصاف، والصور.',
        descEn:
          'Record primary, secondary, and common names, manufacturer, brand, model year, colors, sizes, descriptions, and product images.',
      },
      {
        titleAr: 'تنظيم هرمي متكامل',
        titleEn: 'Hierarchical Organization',
        descAr:
          'إدارة الأقسام، التصنيفات، الشركات والعلامات التجارية، ووحدات القياس لسهولة التنظيم والجرد.',
        descEn:
          'Structure departments, categories, manufacturers, brands, and units of measure for clean cataloging and stocktakes.',
      },
      {
        titleAr: 'إدارة المستودعات المتعددة',
        titleEn: 'Multi-Warehouse Management',
        descAr:
          'إنشاء وإدارة أكثر من مستودع، تعيين مستودع افتراضي للمتجر، ومتابعة تفاصيل ومخزون كل مستودع على حدة.',
        descEn:
          'Create and manage multiple warehouses, assign a default store warehouse, and track stock levels per location.',
      },
      {
        titleAr: 'إدارة الباركود والماسح المدمج',
        titleEn: 'Multi-Barcode & Built-in Camera Scanner',
        descAr:
          'ربط باركودات متعددة بكل منتج، مع ماسح باركود مدمج بالكاميرا للاستخدام السريع على الجوال في البيع والجرد.',
        descEn:
          'Link multiple barcodes to each product, paired with a built-in mobile camera scanner for rapid sales and stocktakes.',
      },
      {
        titleAr: 'مخزون موثّق وقابل للتدقيق',
        titleEn: 'Document-Backed Auditable Stock',
        descAr:
          'تعتمد كميات المخزون على حركات مستندية رسمية (فواتير شراء ومبيعات) بدلاً من التعديل العشوائي، مع بنية جاهزة للرصيد الافتتاحي، المرتجعات، التسويات الجردية، والتحويل بين المستودعات.',
        descEn:
          'Stock quantities derive strictly from official documents (purchases and sales) rather than arbitrary edits—ready for opening balances, returns, stock adjustments, and inter-warehouse transfers.',
      },
    ],
  },
  {
    id: 'purchases',
    orderAr: 'ثالثاً',
    orderEn: '03',
    shortAr: 'المشتريات والموردون',
    shortEn: 'Purchases & Suppliers',
    titleAr: 'المشتريات وإدارة الموردين',
    titleEn: 'Purchasing & Supplier Management',
    subtitleAr:
      'اربط دورة التوريد مباشرة بالمستودعات والتسعير، وتابع حالات السداد والضرائب ومؤشرات المشتريات بدقة.',
    subtitleEn:
      'Connect procurement directly to warehouse stock and pricing, while tracking payment statuses, taxes, and purchasing KPIs.',
    badgeAr: 'تحديث آلي للتكلفة والمخزون',
    badgeEn: 'Auto Cost & Stock Sync',
    icon: 'purchases',
    items: [
      {
        titleAr: 'دليل الموردين',
        titleEn: 'Supplier Directory',
        descAr:
          'حفظ وإدارة بيانات الموردين والبحث السريع فيها مع ضبط صلاحيات الإضافة والتعديل.',
        descEn:
          'Store and search supplier profiles quickly with role-based permissions for creating and updating records.',
      },
      {
        titleAr: 'فواتير الشراء',
        titleEn: 'Purchase Invoices',
        descAr:
          'إنشاء فواتير شراء موجهة لمستودع محدد، مع تحديث تلقائي لكمية المخزون، تكلفة الشراء، وسعر البيع فور حفظ الفاتورة.',
        descEn:
          'Issue warehouse-targeted purchase invoices that automatically update stock quantity, purchase cost, and selling price upon saving.',
      },
      {
        titleAr: 'متابعة المدفوعات والضرائب',
        titleEn: 'Payments, Discounts & Tax Tracking',
        descAr:
          'دعم حالات الدفع (مدفوعة، غير مدفوعة، جزئية)، الخصومات، والضريبة، مع لوحة مؤشرات لإجمالي المشتريات والوحدات المورّدة.',
        descEn:
          'Track paid, unpaid, and partial payment statuses, discounts, and VAT alongside KPI dashboards for total purchases and units supplied.',
      },
    ],
  },
  {
    id: 'accounting',
    orderAr: 'رابعاً',
    orderEn: '04',
    shortAr: 'المحاسبة والعملات',
    shortEn: 'Accounting & Currencies',
    titleAr: 'المحاسبة والعملات المتعددة',
    titleEn: 'Accounting & Multi-Currency Engine',
    subtitleAr:
      'أساس مالي متين بدليل حسابات هرمي ثنائي اللغة وإدارة مرنة للعملات الإقليمية وأسعار الصرف.',
    subtitleEn:
      'A solid financial foundation featuring a bilingual hierarchical chart of accounts and flexible regional multi-currency exchange management.',
    badgeAr: 'YER • SAR • عملات متعددة',
    badgeEn: 'YER • SAR • Multi-Currency',
    icon: 'accounting',
    items: [
      {
        titleAr: 'شجرة الحسابات (Chart of Accounts)',
        titleEn: 'Interactive Chart of Accounts',
        descAr:
          'دليل حسابات هرمي تفاعلي ثنائي اللغة (عربي/إنجليزي)، مع اقتراح تلقائي لأكواد الحسابات، وإدارة الحسابات الرئيسية والفرعية القابلة للترحيل وإعادة ترتيبها.',
        descEn:
          'Bilingual hierarchical account tree (Arabic/English) with smart account-code suggestions, parent/postable child management, and reordering.',
      },
      {
        titleAr: 'إدارة العملات وأسعار الصرف',
        titleEn: 'Currencies & Live Exchange Converter',
        descAr:
          'دعم العملات المتعددة (مثل الريال اليمني YER والريال السعودي SAR مع إمكانية إضافة عملات أخرى)، تحديد العملة الأساسية للمتجر، تعديل أسعار الصرف، ومحول عملات فوري مدمج.',
        descEn:
          'Support multiple currencies (including YER, SAR, and custom currencies), define your store base currency, update exchange rates, and use the built-in instant converter.',
      },
    ],
  },
  {
    id: 'document-designer',
    orderAr: 'خامساً',
    orderEn: '05',
    shortAr: 'مصمّم المستندات',
    shortEn: 'Document Designer',
    titleAr: 'مصمّم المستندات وقوالب الطباعة (Document Designer)',
    titleEn: 'Document Designer & Print Templates',
    subtitleAr:
      'صمّم فواتيرك وإيصالاتك بدقة لكل طابعة ومحطة عمل، مع الحفاظ الكامل على الدقة التاريخية لكل فاتورة صادرة.',
    subtitleEn:
      'Design tailored receipts and invoices per workstation and printer while preserving immutable historical accuracy for every issued document.',
    badgeAr: 'حراري 80mm و A4',
    badgeEn: '80mm Thermal & A4',
    icon: 'document',
    items: [
      {
        titleAr: 'تخصيص كامل لقوالب الفواتير',
        titleEn: 'Full Invoice Template Customization',
        descAr:
          'إنشاء وإدارة أكثر من قالب لكل نوع مستند (مثل إيصال حراري 80mm وفاتورة ضريبية A4).',
        descEn:
          'Create and manage multiple templates per document type—such as 80mm thermal receipts and full A4 tax invoices.',
      },
      {
        titleAr: 'تحكم مرن في الأقسام والأعمدة',
        titleEn: 'Flexible Sections & Columns Control',
        descAr:
          'إظهار وإخفاء وإعادة ترتيب أقسام المستند (الترويسة، بيانات المتجر والأطراف، جدول الأصناف، الملخص المالي، التذييل) وتخصيص عناوين الأعمدة ومحاذاتها.',
        descEn:
          'Show, hide, and reorder document sections (header, store/party details, items table, financial summary, footer) and customize column labels and alignment.',
      },
      {
        titleAr: 'تركيب ذكي لاسم الصنف في الفاتورة',
        titleEn: 'Smart Item Name Composition',
        descAr:
          'اختيار الحقول التي تظهر في اسم المنتج عند الطباعة (مثل الاسم + العلامة التجارية + اللون + المقاس) بفاصل مخصص.',
        descEn:
          'Compose printed product titles dynamically from fields like Name + Brand + Color + Size using your preferred separator.',
      },
      {
        titleAr: 'حفظ الدقة التاريخية للفواتير',
        titleEn: 'Immutable Historical Invoice Snapshots',
        descAr:
          'حفظ لقطة ثابتة لبيانات الأصناف وقت إصدار الفاتورة، بحيث لا تتغير الفواتير القديمة عند تعديل بيانات المنتج لاحقاً.',
        descEn:
          'Stores a permanent snapshot of item details at issuance time so past invoices never change if products are edited later.',
      },
      {
        titleAr: 'إعدادات طابعة لكل جهاز',
        titleEn: 'Per-Device Printer Profiles',
        descAr:
          'ربط كل نوع مستند بقالب محدد وإعدادات طابعة ومقاس ورق وهوامش مستقلة لكل محطة عمل.',
        descEn:
          'Bind each document type to a specific template, printer, paper size, and custom margins independently on every workstation.',
      },
    ],
  },
  {
    id: 'rbac',
    orderAr: 'سادساً',
    orderEn: '06',
    shortAr: 'المتجر والصلاحيات',
    shortEn: 'Store & RBAC',
    titleAr: 'إدارة المتجر، الفريق، والصلاحيات (RBAC)',
    titleEn: 'Store Profile, Team & Role-Based Access (RBAC)',
    subtitleAr:
      'هيّئ متجرك القانوني في دقائق، وزّع الصلاحيات على فريقك بدقة، واستكشف النظام بأمان عبر وضع الضيف.',
    subtitleEn:
      'Configure legal store settings in minutes, assign granular team roles, isolate store data, and explore safely with Guest Mode.',
    badgeAr: 'صلاحيات دقيقة وعزل تام',
    badgeEn: 'Granular Roles & Isolation',
    icon: 'rbac',
    items: [
      {
        titleAr: 'ملف متجر متكامل وتهيئة سريعة',
        titleEn: 'Complete Store Profile & Fast Setup',
        descAr:
          'تسجيل بيانات المتجر القانونية (السجل التجاري، الرقم الضريبي، نوع النشاط، العنوان، إعدادات الضريبة، وسياسات الضمان والاسترجاع والاستبدال).',
        descEn:
          'Configure legal store info including CR number, VAT ID, business activity, address, tax rules, and warranty/return/exchange policies.',
      },
      {
        titleAr: 'إدارة المستخدمين والأدوار',
        titleEn: 'Users & Role-Based Permissions',
        descAr:
          'توزيع الصلاحيات بدقة حسب الدور الوظيفي (مثل المدير، الكاشير، المحاسب) لضمان وصول كل موظف للشاشات والعمليات المصرح له بها فقط.',
        descEn:
          'Assign fine-grained permissions by role (Manager, Cashier, Accountant) so each team member accesses only authorized screens and actions.',
      },
      {
        titleAr: 'عزل بيانات المتاجر',
        titleEn: 'Strict Multi-Store Data Isolation',
        descAr:
          'بنية تدعم تعدد المتاجر مع عزل تام لبيانات كل متجر ومنع تداخلها.',
        descEn:
          'Multi-store architecture ensuring complete data separation between stores with zero cross-store leakage.',
      },
      {
        titleAr: 'وضع الاستكشاف (وضع الضيف)',
        titleEn: 'Exploration Mode (Guest Mode)',
        descAr:
          'إمكانية تصفح واجهات النظام والكتالوج بوضع القراءة فقط قبل التسجيل دون التأثير على البيانات الفعلية.',
        descEn:
          'Browse the interface and catalog in read-only mode before signing up without modifying real store records.',
      },
    ],
  },
  {
    id: 'experience',
    orderAr: 'سابعاً',
    orderEn: '07',
    shortAr: 'التجربة والتقنية',
    shortEn: 'UX & Reliability',
    titleAr: 'تجربة استخدام متقدمة وتقنيات تشغيل موثوقة',
    titleEn: 'Advanced UX & Reliable Engineering',
    subtitleAr:
      'واجهة عربية أولاً، سمات بصرية مريحة، عمل محلي سريع مع مزامنة سحابية، وتحديثات تلقائية تحافظ على استقرار متجرك.',
    subtitleEn:
      'Arabic-first RTL polish, comfortable visual themes, fast local operation with cloud sync readiness, and effortless auto-updates.',
    badgeAr: 'Flutter • ويندوز وأندرويد',
    badgeEn: 'Flutter • Windows & Android',
    icon: 'experience',
    items: [
      {
        titleAr: 'عربي أولاً (RTL) وثنائي اللغة',
        titleEn: 'Arabic-First (RTL) & Bilingual',
        descAr:
          'واجهة مصممة بعناية للغة العربية من اليمين إلى اليسار، مع تبديل فوري بين العربية والإنجليزية.',
        descEn:
          'Crafted natively for right-to-left Arabic typography with instant one-click switching between Arabic and English.',
      },
      {
        titleAr: 'سمات متعددة للراحة البصرية',
        titleEn: 'Multiple Visual Themes',
        descAr: 'دعم الوضع الفاتح، الوضع الداكن، ووضع التباين العالي.',
        descEn: 'Includes Light Mode, Dark Mode, and High-Contrast Mode for all-day counter comfort.',
      },
      {
        titleAr: 'عمل محلي ومزامنة سحابية',
        titleEn: 'Local Speed & Cloud Sync Architecture',
        descAr:
          'تجربة سريعة للعمل مع بنية مصممة للمزامنة السحابية لبيانات المتجر بين الأجهزة.',
        descEn:
          'Responsive local-first operation paired with an architecture built to synchronize store data across your devices.',
      },
      {
        titleAr: 'تحديثات تلقائية للنظام',
        titleEn: 'Automatic System Updates',
        descAr:
          'تنبيه فوري عند توفر إصدار جديد مع عرض سجل التحديثات وتحميل النسخة الأحدث بسهولة.',
        descEn:
          'Instant notification when a new release arrives, displaying release notes and letting you download the latest build effortlessly.',
      },
      {
        titleAr: 'تخصيص أيقونة التطبيق (ويندوز)',
        titleEn: 'Custom App Icon (Windows)',
        descAr:
          'إمكانية تغيير أيقونة البرنامج على جهاز الكمبيوتر لتناسب هوية متجرك.',
        descEn:
          'Customize the desktop application icon on Windows to match your store’s own visual identity.',
      },
    ],
  },
];

export interface TargetSector {
  id: string;
  icon: 'electronics' | 'retail' | 'supermarket' | 'warehouse';
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  tagsAr: string[];
  tagsEn: string[];
}

export const TARGET_SECTORS: TargetSector[] = [
  {
    id: 'electronics',
    icon: 'electronics',
    titleAr: 'متاجر الإلكترونيات والهواتف والأجهزة الذكية',
    titleEn: 'Electronics, Smartphones & Smart Devices',
    descAr:
      'إدارة دقيقة للمواصفات والأوصاف التفصيلية، الباركود، وسنة الصنع، مع إدراج سياسات الضمان والاسترجاع تلقائياً في الفواتير.',
    descEn:
      'Manage rich device specifications, barcodes, and model years while embedding warranty and return policies automatically on invoices.',
    tagsAr: ['سياسات الضمان', 'أوصاف تفصيلية', 'باركود متعدد'],
    tagsEn: ['Warranty Policies', 'Detailed Specs', 'Multi-Barcode'],
  },
  {
    id: 'retail',
    icon: 'retail',
    titleAr: 'محلات التجزئة العامة والأدوات المنزلية والملابس',
    titleEn: 'General Retail, Homeware & Apparel',
    descAr:
      'دعم متكامل للألوان والمقاسات والعلامات التجارية والخصومات المرنة، مع تركيب ذكي لاسم الصنف عند طباعة الفاتورة.',
    descEn:
      'Full support for colors, sizes, brands, and flexible discounts with smart printed product name composition.',
    tagsAr: ['ألوان ومقاسات', 'علامات تجارية', 'خصومات مرنة'],
    tagsEn: ['Colors & Sizes', 'Brands', 'Flexible Discounts'],
  },
  {
    id: 'supermarket',
    icon: 'supermarket',
    titleAr: 'السوبرماركت ومراكز التسوق',
    titleEn: 'Supermarkets & Mini-Markets',
    descAr:
      'نقطة بيع فائقة السرعة لأوقات الذروة، مسح فوري للباركود، أزرار فئات نقدية سريعة، ودعم وحدات القياس المتعددة.',
    descEn:
      'High-speed POS built for rush hours with rapid barcode scanning, quick cash denominations, and multiple units of measure.',
    tagsAr: ['بيع سريع', 'ماسح باركود', 'وحدات قياس متعددة'],
    tagsEn: ['Fast POS', 'Barcode Scanner', 'Multi-Units'],
  },
  {
    id: 'multi-warehouse',
    icon: 'warehouse',
    titleAr: 'المتاجر متعددة المستودعات وفرق العمل',
    titleEn: 'Multi-Warehouse & Multi-Role Teams',
    descAr:
      'إدارة أكثر من مستودع وتحديد مستودع افتراضي للمتجر، مع توزيع صلاحيات المدير والكاشير والمحاسب وعزل تام لبيانات المتاجر.',
    descEn:
      'Operate multiple warehouses with default store routing, granular Manager/Cashier/Accountant roles, and strict multi-store isolation.',
    tagsAr: ['مستودعات متعددة', 'صلاحيات RBAC', 'عزل المتاجر'],
    tagsEn: ['Multi-Warehouse', 'RBAC Roles', 'Store Isolation'],
  },
];

export interface WhyChooseItem {
  number: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    titleAr: 'مصمم لبيئة العمل العربية',
    titleEn: 'Built for Arabic Commerce',
    descAr:
      'دعم أصيل للغة العربية من اليمين إلى اليسار، الفواتير الضريبية المبسطة، والعملات المحلية والإقليمية (YER، SAR وغيرها).',
    descEn:
      'Native right-to-left Arabic design, simplified tax invoices, and regional currency support (YER, SAR, and custom currencies).',
  },
  {
    number: '02',
    titleAr: 'منصة موحّدة للحاسوب والجوال',
    titleEn: 'Unified Desktop & Mobile Platform',
    descAr:
      'أدر عمليات البيع والمحاسبة من ويندوز، واستخدم أندرويد للجرد ومسح الباركود بالكاميرا والمتابعة السريعة.',
    descEn:
      'Run full sales and accounting on Windows, and use Android with the built-in camera scanner for stocktakes and mobile operations.',
  },
  {
    number: '03',
    titleAr: 'دقة محاسبية ومخزنية',
    titleEn: 'Accounting & Inventory Precision',
    descAr:
      'لا تعديلات عشوائية على المخزون، مع حركات مستندية موثّقة، شجرة حسابات هرمية، وحفظ تاريخي ثابت للفواتير.',
    descEn:
      'No arbitrary stock edits—every quantity is backed by official documents, a hierarchical chart of accounts, and immutable invoice snapshots.',
  },
  {
    number: '04',
    titleAr: 'مرونة عالية في الطباعة',
    titleEn: 'Unmatched Printing Flexibility',
    descAr:
      'صمّم فواتيرك كما تريد سواء للطابعات الحرارية 80mm أو طابعات A4 مع إعدادات طابعة مستقلة لكل جهاز.',
    descEn:
      'Customize templates for both 80mm thermal receipt printers and A4 tax invoices with independent printer profiles per workstation.',
  },
];

export interface LifecycleStep {
  step: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
}

export const LIFECYCLE_STEPS: LifecycleStep[] = [
  {
    step: '01',
    titleAr: 'توريد البضائع والمشتريات',
    titleEn: 'Procurement & Suppliers',
    descAr: 'إصدار فواتير الشراء وتوجيهها للمستودع مع تحديث التكلفة وسعر البيع.',
    descEn: 'Create warehouse-targeted purchase invoices with automatic cost & price updates.',
  },
  {
    step: '02',
    titleAr: 'ضبط المستودعات والكتالوج',
    titleEn: 'Warehouses & Catalog',
    descAr: 'تنظيم الأقسام والألوان والمقاسات وربط الباركودات المتعددة بدقة.',
    descEn: 'Organize categories, colors, sizes, and multi-barcodes with auditable stock.',
  },
  {
    step: '03',
    titleAr: 'البيع السريع بالباركود',
    titleEn: 'Fast Barcode POS',
    descAr: 'بيع لحظي بحماية تلقائية للمخزون، خصومات، وضريبة قيمة مضافة.',
    descEn: 'Instant checkout with stock protection, discounts, and automated VAT.',
  },
  {
    step: '04',
    titleAr: 'تصميم وطباعة الفواتير',
    titleEn: 'Invoice Design & Print',
    descAr: 'قوالب حرارية 80mm أو A4 مع حفظ لقطة تاريخية ثابتة لكل فاتورة.',
    descEn: 'Custom 80mm thermal or A4 templates with immutable historical snapshots.',
  },
  {
    step: '05',
    titleAr: 'المحاسبة والعملات والصلاحيات',
    titleEn: 'Accounting, FX & RBAC',
    descAr: 'شجرة حسابات، عملات متعددة وأسعار صرف، وصلاحيات دقيقة لفريق العمل.',
    descEn: 'Chart of accounts, multi-currency FX rates, and role-based team access.',
  },
];

export const FAQ_ITEMS = [
  {
    qEn: 'Which devices and operating systems does Bokrah Retail support?',
    qAr: 'ما هي الأجهزة وأنظمة التشغيل التي يعمل عليها «بكرة للمتاجر»؟',
    aEn: 'Bokrah Retail is built with Flutter to run natively on Windows desktop computers (64-bit) for cashier counters, accounting, and printing, as well as Android smartphones and tablets for mobile barcode scanning, stocktakes, and on-the-go management.',
    aAr: '«بكرة للمتاجر» مبني بتقنية Flutter ليعمل بكفاءة عالية على أجهزة الكمبيوتر المكتبية بنظام ويندوز (64-بت) لإدارة الكاشير والمحاسبة والطباعة، وكذلك على هواتف وأجهزة أندرويد للجرد ومسح الباركود بالكاميرا والمتابعة السريعة.',
  },
  {
    qEn: 'Can I customize invoice layouts for thermal and A4 printers?',
    qAr: 'هل يمكنني تخصيص شكل الفواتير للطابعات الحرارية وطابعات A4؟',
    aEn: 'Yes! The built-in Document Designer lets you create multiple templates per document type (such as 80mm thermal receipts and A4 tax invoices), reorder sections, customize columns and alignment, compose item names (e.g., Name + Brand + Color + Size), and assign independent printer settings per workstation.',
    aAr: 'نعم! يتيح لك مصمّم المستندات المدمج إنشاء عدة قوالب لكل نوع مستند (مثل الإيصال الحراري 80mm وفاتورة A4 الضريبية)، والتحكم في إظهار وترتيب الأقسام والأعمدة، وتركيب اسم الصنف بذكاء، وتحديد إعدادات طابعة مستقلة لكل جهاز.',
  },
  {
    qEn: 'How does Bokrah protect inventory accuracy?',
    qAr: 'كيف يضمن النظام دقة المخزون ويمنع الأخطاء العشوائية؟',
    aEn: 'Inventory quantities are driven strictly by official documents (purchase and sales invoices) instead of arbitrary manual overrides. At checkout, automatic stock protection displays live availability and prevents selling out-of-stock items or exceeding available quantities.',
    aAr: 'تعتمد كميات المخزون في النظام على الحركات المستندية الرسمية (فواتير الشراء والمبيعات) بدلاً من التعديل العشوائي. كما تعرض نقطة البيع حالة التوفر لحظياً وتمنع بيع الأصناف غير المتوفرة أو تجاوز الكمية الفعلية في المخزون.',
  },
  {
    qEn: 'Does it support multiple currencies and Arabic/English switching?',
    qAr: 'هل يدعم النظام تعدد العملات والتبديل بين العربية والإنجليزية؟',
    aEn: 'Yes. You can configure your store base currency, manage multiple currencies such as YER and SAR (or add custom currencies), update exchange rates, and use the built-in instant currency converter. The interface is Arabic-first (RTL) with instant switching to English.',
    aAr: 'نعم، يدعم النظام العملات المتعددة مثل الريال اليمني (YER) والريال السعودي (SAR) مع إمكانية إضافة عملات أخرى، وتحديد العملة الأساسية وتعديل أسعار الصرف واستخدام محول العملات المدمج. كما يدعم التبديل الفوري بين العربية والإنجليزية.',
  },
  {
    qEn: 'Can I explore the system before registering my store?',
    qAr: 'هل يمكنني تجربة واستكشاف النظام قبل تسجيل متجري؟',
    aEn: 'Absolutely. Bokrah Retail includes a dedicated Exploration Mode (Guest Mode) that lets you browse the interface and product catalog in read-only mode before signing up, without affecting any real store data.',
    aAr: 'بكل تأكيد. يوفّر «بكرة للمتاجر» وضع الاستكشاف (وضع الضيف) الذي يتيح لك تصفح واجهات النظام والكتالوج بوضع القراءة فقط قبل التسجيل، دون أي تأثير على البيانات الفعلية.',
  },
  {
    qEn: 'How do automatic updates work?',
    qAr: 'كيف تعمل ميزة التحديثات التلقائية في النظام؟',
    aEn: 'When a newer release is published, Bokrah notifies you immediately with the changelog so you can download and install the latest version without interrupting your workflow.',
    aAr: 'عند توفر إصدار جديد، يصلك تنبيه فوري داخل التطبيق مع عرض سجل التحديثات لإمكانية تحميل النسخة الأحدث وتثبيتها بكل سهولة دون تعطيل عملك.',
  },
];
