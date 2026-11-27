import type { LocalizedText, ProjectData, ServiceItem } from '../types/portfolio';

export const DESIGNER_PROFILE = {
  name: {
    en: 'Hisham Hussien Mohamed',
    ar: 'هشام حسين محمد',
  } satisfies LocalizedText,
  shortMark: {
    en: 'HISHAM',
    ar: 'هشام',
  } satisfies LocalizedText,
  title: {
    en: 'Senior UI/UX & Product Designer',
    ar: 'مصمم واجهات وتجربة مستخدم ومنتجات رقمية أول',
  } satisfies LocalizedText,
  bio: {
    en: 'I design mobile and web products end to end in Arabic (RTL) and English, and test them with real users.',
    ar: 'أصمم تطبيقات الموبايل ومنصات الويب من البداية للنهاية باللغتين العربية (RTL) والإنجليزية، وأختبرها مع مستخدمين حقيقيين.',
  } satisfies LocalizedText,
  email: 'hishamhussain744@gmail.com',
  copyrightYear: '2026',
};

export const UI_COPY = {
  nav: {
    about: { en: 'About', ar: 'نبذة' },
    projects: { en: 'Projects', ar: 'المشاريع' },
    services: { en: 'Services', ar: 'الخدمات' },
    contact: { en: 'Contact', ar: 'تواصل' },
    switchLang: { en: 'عربي', ar: 'EN' },
  },
  home: {
    heroTitle: {
      en: 'EXPERIENCE THE CRAFT',
      ar: 'تجربة تصميم متكاملة',
    },
    heroSub: {
      en: 'SENIOR UI/UX & PRODUCT DESIGNER — ARABIC (RTL) & ENGLISH PRODUCTS',
      ar: 'مصمم واجهات وتجربة مستخدم أول — منتجات رقمية بالعربية والإنجليزية',
    },
    scrollDown: {
      en: 'SCROLL DOWN',
      ar: 'مرر للأسفل',
    },
    reelEyebrow: {
      en: 'END-TO-END PRODUCT DESIGN',
      ar: 'تصميم المنتجات من الفكرة للإطلاق',
    },
    reelStatement: {
      en: 'I design mobile and web products end to end in Arabic (RTL) and English, and test them with real users.',
      ar: 'أصمم تطبيقات الموبايل ومنصات الويب من البداية للنهاية باللغتين العربية (RTL) والإنجليزية، وأختبرها مع مستخدمين حقيقيين.',
    },
    featuredHeading: {
      en: 'SELECTED WORKS',
      ar: 'أعمال مختارة',
    },
    featuredSub: {
      en: 'Five mobile apps, web platforms, and interactive systems crafted for clarity.',
      ar: 'خمسة منتجات رقمية تجمع بين تطبيقات الموبايل ومنصات الويب والأنظمة التفاعلية.',
    },
    exploreAll: {
      en: 'EXPLORE ALL PROJECTS',
      ar: 'استكشف جميع المشاريع',
    },
    pillarsHeading: {
      en: 'DESIGN PILLARS',
      ar: 'ركائز العمل',
    },
    servicesHeading: {
      en: 'CAPABILITIES',
      ar: 'الخدمات والتخصصات',
    },
    contactHeading: {
      en: "LET'S BUILD TOGETHER",
      ar: 'لنصمم منتجك القادم معاً',
    },
    contactSub: {
      en: 'Have a product in mind or want to request access to full design files?',
      ar: 'هل لديك مشروع قادم أو ترغب في طلب معاينة ملفات التصميم الكاملة؟',
    },
  },
  pillars: [
    {
      value: 'RTL + LTR',
      label: { en: 'Native Bilingual Craft', ar: 'تصميم ثنائي اللغة أصيل' },
      desc: {
        en: 'Mirrored layouts, Egyptian & standard Arabic copy hierarchy, and clean English systems.',
        ar: 'تخطيطات معكوسة بدقة للعربية (RTL) والإنجليزية مع هيكلة محتوى واضحة.',
      },
    },
    {
      value: '0 → 1',
      label: { en: 'Concept to Final UI', ar: 'من الفكرة للتصميم النهائي' },
      desc: {
        en: 'User flows, architecture, design systems, and high-fidelity interactive prototypes.',
        ar: 'تدفقات المستخدم، هندسة المعلومات، أنظمة التصميم، والنماذج التفاعلية.',
      },
    },
    {
      value: 'REAL USERS',
      label: { en: 'Validated Usability', ar: 'اختبار مع مستخدمين حقيقيين' },
      desc: {
        en: 'Testing assumptions directly with real people to remove friction before handoff.',
        ar: 'اختبار الفرضيات والنماذج مع مستخدمين حقيقيين لإزالة أي تعقيد قبل التطوير.',
      },
    },
    {
      value: '5 SYSTEMS',
      label: { en: 'Mobile & Web Products', ar: 'تطبيقات موبايل ومنصات ويب' },
      desc: {
        en: 'EdTech, transit, classifieds, parenting, and e-commerce self-service experiences.',
        ar: 'التعليم الإلكتروني، المواصلات، الإعلانات المبوبة، رعاية الأطفال، والتجارة الإلكترونية.',
      },
    },
  ],
  actions: {
    viewCaseStudy: { en: 'View Case Study', ar: 'عرض دراسة الحالة' },
    requestToView: { en: 'Request to view', ar: 'اطلب المعاينة' },
    seeAllProjects: { en: 'SEE ALL PROJECTS', ar: 'عرض كل المشاريع' },
    sendMessage: { en: 'Send a message', ar: 'إرسال الرسالة' },
    copyEmail: { en: 'Copy email', ar: 'نسخ البريد' },
    copied: { en: 'Copied!', ar: 'تم النسخ!' },
    backToProjects: { en: 'Back to Projects', ar: 'العودة للمشاريع' },
  },
  requestModal: {
    badge: { en: 'PRIVATE DESIGN FILE', ar: 'ملف تصميم خاص' },
    title: { en: 'Request to View Project', ar: 'طلب معاينة المشروع' },
    subtitle: {
      en: 'Full Figma design files are shared privately upon request. Send a quick request directly to Hisham.',
      ar: 'تتم مشاركة ملفات Figma الكاملة بشكل خاص عند الطلب. أرسل طلباً سريعاً إلى هشام مباشرة.',
    },
    yourName: { en: 'Your Name', ar: 'الاسم' },
    yourEmail: { en: 'Your Email', ar: 'البريد الإلكتروني' },
    note: { en: 'Company or Context (Optional)', ar: 'الشركة أو الغرض من المعاينة (اختياري)' },
    sendViaEmail: { en: 'Send Request via Email', ar: 'إرسال الطلب عبر البريد' },
    copyRequest: { en: 'Copy Request Details', ar: 'نسخ تفاصيل الطلب' },
    sentHint: {
      en: 'Your email draft has been prepared for hishamhussain744@gmail.com. You can also copy the message below.',
      ar: 'تم تجهيز رسالة البريد إلى hishamhussain744@gmail.com، ويمكنك أيضاً نسخ نص الطلب بالأسفل.',
    },
  },
  form: {
    namePlaceholder: { en: 'Your Name', ar: 'الاسم' },
    emailPlaceholder: { en: 'Your Email', ar: 'البريد الإلكتروني' },
    messagePlaceholder: { en: 'Your Message', ar: 'رسالتك' },
    readyMessage: {
      en: 'Email draft opened for hishamhussain744@gmail.com — or copy the email directly.',
      ar: 'تم فتح مسودة البريد إلى hishamhussain744@gmail.com — أو يمكنك نسخ البريد مباشرة.',
    },
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'ui-ux-apps',
    number: '01',
    title: {
      en: 'UI/UX Design for Apps',
      ar: 'تصميم واجهات وتجربة المستخدم للتطبيقات',
    },
    subtitle: {
      en: 'MOBILE & WEB INTERFACES',
      ar: 'واجهات الموبايل والويب',
    },
    description: {
      en: 'Crafting intuitive mobile and web interfaces tailored for both Arabic (RTL) and English users, balancing visual clarity with everyday usability.',
      ar: 'تصميم واجهات تطبيقات موبايل ومواقع ويب بديهية تدعم العربية (RTL) والإنجليزية بسلاسة وتجمع بين الجمال البصري وسهولة الاستخدام.',
    },
    deliverables: [
      { en: 'Bilingual RTL & LTR Design Systems', ar: 'أنظمة تصميم ثنائية اللغة (RTL & LTR)' },
      { en: 'iOS, Android & Responsive Web UI', ar: 'واجهات iOS و Android والويب المتجاوب' },
      { en: 'Interactive Micro-Flows & Prototypes', ar: 'مسارات وتفاعلات نماذج أولية' },
    ],
    accentHex: '#f69f33',
  },
  {
    id: 'product-design',
    number: '02',
    title: {
      en: 'End-to-End Product Design',
      ar: 'تصميم المنتجات من الفكرة للتصميم النهائي',
    },
    subtitle: {
      en: 'CONCEPT TO FINAL PRODUCT',
      ar: 'من الفكرة إلى التصميم النهائي',
    },
    description: {
      en: 'Taking digital products from raw concept and information architecture all the way through structured flows, visual identity alignment, and developer-ready screens.',
      ar: 'قيادة تصميم المنتج الرقمي بدايةً من بلورة الفكرة وهيكلة المعلومات ومسارات الاستخدام، وصولاً إلى شاشات نهائية جاهزة للتطوير.',
    },
    deliverables: [
      { en: 'Product Architecture & User Flows', ar: 'هيكلة المنتج ومسارات الاستخدام' },
      { en: 'Wireframing & High-Fidelity Screens', ar: 'تخطيط الشاشات والتصميم عالي الدقة' },
      { en: 'Multi-Role Dashboards & Components', ar: 'لوحات تحكم متعددة الأدوار ومكتبات مكونات' },
    ],
    accentHex: '#7875ff',
  },
  {
    id: 'user-testing',
    number: '03',
    title: {
      en: 'User Testing',
      ar: 'اختبار المستخدمين',
    },
    subtitle: {
      en: 'REAL-USER VALIDATION',
      ar: 'الاختبار مع مستخدمين حقيقيين',
    },
    description: {
      en: 'Testing interactive prototypes and live flows with real users to surface friction, validate mental models, and iterate with confidence.',
      ar: 'اختبار النماذج التفاعلية والمسارات مع مستخدمين حقيقيين لاكتشاف نقاط التعثر والتحقق من وضوح التجربة قبل الإطلاق.',
    },
    deliverables: [
      { en: 'Moderated Usability Sessions', ar: 'جلسات اختبار قابلية الاستخدام' },
      { en: 'Task Completion & Friction Audits', ar: 'تحليل إتمام المهام ونقاط التعثر' },
      { en: 'Actionable Iteration Recommendations', ar: 'توصيات تحسين عملية وقابلة للتنفيذ' },
    ],
    accentHex: '#f2af71',
  },
];

export const PROJECTS: ProjectData[] = [
  {
    slug: 'foubee',
    indexLabel: '01',
    name: { en: 'FOUBEE', ar: 'فوبي — FOUBEE' },
    shortTagline: {
      en: 'Child Development & Daily Routine Companion',
      ar: 'تطبيق متابعة نمو الطفل والروتين اليومي',
    },
    category: { en: 'Parenting & EdTech App', ar: 'تطبيق رعاية وتنمية الأطفال' },
    platform: { en: 'Mobile App (iOS & Android)', ar: 'تطبيق موبايل (iOS و Android)' },
    uiLanguage: { en: 'Arabic (RTL)', ar: 'العربية (RTL)' },
    description: {
      en: "A mobile app that helps parents understand their child's level and needs, then follow their development through a structured daily routine. It starts with an assessment, then builds a daily plan of tasks and interactive games. Points and rewards keep the child motivated, a progress section shows growth over time, and parents can access books and consultations with specialists through a subscription.",
      ar: 'تطبيق موبايل يساعد الأهل على فهم مستوى طفلهم واحتياجاته، ثم متابعة تطوره عبر روتين يومي منظم. يبدأ بتقييم أولي، ثم يبني خطة يومية من المهام والألعاب التفاعلية. تحفز النقاط والمكافآت الطفل، ويعرض قسم التقدم تطوره بمرور الوقت، مع إتاحة كتب واستشارات مع متخصصين عبر اشتراك.',
    },
    accentHex: '#2563eb',
    secondaryHex: '#10b981',
    surfaceMode: 'light',
    highlights: [
      { en: 'Initial Child Assessment Flow', ar: 'مسار تقييم مستوى الطفل الأولي' },
      { en: 'Daily Tasks & Interactive Games Plan', ar: 'خطة مهام يومية وألعاب تفاعلية' },
      { en: 'Points, Rewards & Progress Tracking', ar: 'نظام نقاط ومكافآت وتتبع التقدم' },
      { en: 'Books Library & Specialist Consultations', ar: 'مكتبة كتب واستشارات متخصصين بالاشتراك' },
    ],
    flows: [
      { en: 'Onboarding & Child Profile Setup', ar: 'تهيئة حساب الوالدين وملف الطفل' },
      { en: 'Assessment & Daily Routine Builder', ar: 'التقييم وبناء الخطة اليومية' },
      { en: 'Rewards Log & Growth Insights', ar: 'سجل المكافآت ومؤشرات النمو' },
      { en: 'Specialist Consultations & Subscriptions', ar: 'حجز الاستشارات وإدارة الاشتراكات' },
    ],
    editorial: [
      {
        id: 'foubee-overview',
        layout: 'statement-left',
        heading: {
          en: 'CLARITY FOR PARENTS, MOTIVATION FOR KIDS',
          ar: 'وضوح للأهل وتحفيز مستمر للطفل',
        },
        paragraphs: [
          {
            en: 'FOUBEE translates developmental tracking into a calm, approachable daily ritual. Soft light surfaces paired with deep royal blue actions keep parents focused while warm amber, green, and purple accents bring warmth to child milestones.',
            ar: 'يحول تطبيق FOUBEE متابعة تطور الطفل إلى روتين يومي بسيط ومريح، بخلفيات فاتحة ناعمة وأزرار زرقاء واضحة تساعد الأهل على التركيز مع لمسات لونية دافئة للمكافآت.',
          },
        ],
        visualType: 'overview',
      },
      {
        id: 'foubee-flow',
        layout: 'centered',
        heading: {
          en: 'FROM ASSESSMENT TO DAILY HABITS',
          ar: 'من التقييم الأولي إلى روتين يومي منظم',
        },
        paragraphs: [
          {
            en: 'Every journey opens with a guided assessment that turns observations into a personalized daily checklist of activities, games, and reward milestones—backed by specialist books and consultations.',
            ar: 'تبدأ الرحلة بتقييم موجه يترجم ملاحظات الأهل إلى قائمة مهام وألعاب يومية مخصصة، مع سجل مكافآت وتقارير نمو وكتب واستشارات متخصصة.',
          },
        ],
        visualType: 'flow',
      },
    ],
  },
  {
    slug: 'foxus',
    indexLabel: '02',
    name: { en: 'Foxus', ar: 'فوكسس — Foxus' },
    shortTagline: {
      en: 'Unified Jobs, Products & Services Marketplace',
      ar: 'منصة موحدة للوظائف والمنتجات والخدمات',
    },
    category: { en: 'Multi-Category Marketplace', ar: 'سوق إعلانات مبوبة وخدمات' },
    platform: { en: 'Mobile App & Web Platform', ar: 'تطبيق موبايل ومنصة ويب' },
    uiLanguage: { en: 'Bilingual (EN & AR)', ar: 'ثنائي اللغة (إنجليزي وعربي)' },
    description: {
      en: 'A one-stop app that brings jobs, products and services together in one place. Users can post their own listings, browse by category, and chat directly with the other side inside the app. It removes the need to search across scattered groups and platforms.',
      ar: 'تطبيق متكامل يجمع الوظائف والمنتجات والخدمات في مكان واحد. يمكن للمستخدمين نشر إعلاناتهم، والتصفح حسب الفئة، والتواصل مباشرة عبر شات داخلي مع الطرف الآخر، مما يغني عن البحث في المجموعات والمنصات المتفرقة.',
    },
    accentHex: '#f97316',
    secondaryHex: '#3b82f6',
    surfaceMode: 'light',
    highlights: [
      { en: 'Unified Jobs, Products & Services Feed', ar: 'تغذية موحدة للوظائف والمنتجات والخدمات' },
      { en: 'Fast Ad Posting & Category Filtering', ar: 'إضافة إعلانات سريعة وفلاتر متقدمة' },
      { en: 'Built-in Direct Buyer/Seller Chat', ar: 'محادثات مباشرة داخل التطبيق' },
      { en: 'Complete Bilingual Mobile & Web System', ar: 'نظام تصميم ثنائي اللغة للموبايل والويب' },
    ],
    flows: [
      { en: 'Bilingual Auth & Onboarding (EN / AR)', ar: 'تسجيل الدخول والتهيئة بالعربية والإنجليزية' },
      { en: 'Search, Category Filter & Ad Preview', ar: 'البحث والتصفية ومعاينة الإعلان' },
      { en: 'Multi-Step Add Listing Flow', ar: 'مسار نشر إعلان جديد' },
      { en: 'Real-Time In-App Chat & Account', ar: 'المحادثات المباشرة وإدارة الحساب' },
    ],
    editorial: [
      {
        id: 'foxus-overview',
        layout: 'statement-left',
        heading: {
          en: 'ONE PLACE INSTEAD OF SCATTERED GROUPS',
          ar: 'مكان واحد يغني عن تشتت المنصات',
        },
        paragraphs: [
          {
            en: 'Foxus organizes three distinct marketplace verticals—jobs, products, and services—into one energetic orange-led visual language across both mobile apps and desktop web.',
            ar: 'ينظم Foxus ثلاثة قطاعات مختلفة—الوظائف والمنتجات والخدمات—داخل هوية بصرية موحدة باللون البرتقالي الحيوي على الموبايل والويب.',
          },
        ],
        visualType: 'overview',
      },
      {
        id: 'foxus-flow',
        layout: 'split-right-heading',
        heading: {
          en: 'BROWSE, POST & CHAT SEAMLESSLY',
          ar: 'تصفح، انشر، وتواصل بسلاسة',
        },
        paragraphs: [
          {
            en: 'Structured search, crisp category filters, frictionless ad publishing, and direct in-app messaging work seamlessly in both English (LTR) and Arabic (RTL).',
            ar: 'بحث منظم، فلاتر دقيقة، نشر إعلان بخطوات واضحة، وشات داخلي مباشر يعمل بسلاسة باللغتين الإنجليزية والعربية.',
          },
        ],
        visualType: 'flow',
      },
    ],
  },
  {
    slug: 'fi-el-sekka',
    indexLabel: '03',
    name: { en: 'Fi El Sekka', ar: 'في السِكّة — Fi El Sekka' },
    shortTagline: {
      en: "Egypt's Predictable Daily Commute & Booking App",
      ar: 'تطبيق حجز المواصلات اليومية والاشتراكات في مصر',
    },
    category: { en: 'Mobility & Public Transit', ar: 'النقل الذكي والمواصلات العامة' },
    platform: { en: 'Mobile, Web Landing & Admin Dashboards', ar: 'تطبيق موبايل وموقع ولوحات تحكم' },
    uiLanguage: { en: 'Bilingual (AR & EN)', ar: 'ثنائي اللغة (عربي وإنجليزي)' },
    description: {
      en: "A public-transport booking app for Egypt's daily commuters. Riders book round trips at fixed times, set up recurring bookings through a monthly calendar, and choose from subscription packages. It makes a daily commute predictable instead of last-minute.",
      ar: 'تطبيق لحجز المواصلات اليومية للركاب في مصر. يتيح حجز رحلات الذهاب والعودة بمواعيد ثابتة، وجدولة الرحلات المتكررة عبر تقويم شهري، والاختيار من باقات الاشتراك المتنوعة لجعل التنقل اليومي منتظماً ومضموناً.',
    },
    accentHex: '#d9f92b',
    secondaryHex: '#18181b',
    surfaceMode: 'mixed',
    highlights: [
      { en: 'Round-Trip Fixed-Schedule Booking', ar: 'حجز رحلات ذهاب وعودة بمواعيد ثابتة' },
      { en: 'Monthly Recurring Trip Calendar', ar: 'تقويم شهري لجدولة الرحلات المتكررة' },
      { en: 'Commuter & Student Subscription Packages', ar: 'باقات اشتراك متنوعة للركاب والطلاب' },
      { en: 'Local E-Wallets, Wallet & Operations Dashboard', ar: 'المحافظ الإلكترونية المحلية ولوحة الإدارة' },
    ],
    flows: [
      { en: 'Station, University & Route Selection', ar: 'اختيار المحطات والجامعات ومسار الرحلة' },
      { en: 'Monthly Calendar & Recurring Booking', ar: 'التقويم الشهري وتثبيت المواعيد' },
      { en: 'Packages, Wallet & Local Payments', ar: 'الباقات والمحفظة والدفع الإلكتروني' },
      { en: 'Ticket Pass, Trip Log & Admin Panel', ar: 'التذكرة وسجل الرحلات ولوحة الإدارة' },
    ],
    editorial: [
      {
        id: 'sekka-overview',
        layout: 'statement-left',
        heading: {
          en: 'MAKING THE DAILY COMMUTE PREDICTABLE',
          ar: 'تحويل المشوار اليومي إلى تجربة مضمونة',
        },
        paragraphs: [
          {
            en: 'Built with high-contrast jet black and electric lime yellow, Fi El Sekka cuts through visual noise so commuters can lock in pickup stations, return times, and monthly passes in seconds.',
            ar: 'بهوية جريئة تجمع بين الأسود الداكن والأصفر الليموني عالي التباين، يمكّن التطبيق الركاب من تحديد المحطات ومواعيد العودة والاشتراكات الشهرية في ثوانٍ.',
          },
        ],
        visualType: 'overview',
      },
      {
        id: 'sekka-flow',
        layout: 'centered',
        heading: {
          en: 'CALENDAR SCHEDULING & LOCAL PAYMENTS',
          ar: 'جدولة شهرية ووسائل دفع محلية',
        },
        paragraphs: [
          {
            en: 'The ecosystem spans rider mobile flows, a promotional landing page, and operations dashboards—integrating recurring calendar bookings alongside familiar Egyptian payment channels.',
            ar: 'تمتد المنظومة لتشمل تطبيق الركاب، صفحة الهبوط، ولوحات الإدارة، مع ربط الجدولة الشهرية بوسائل الدفع المحلية المألوفة.',
          },
        ],
        visualType: 'flow',
      },
    ],
  },
  {
    slug: 'b2-souq',
    indexLabel: '04',
    name: { en: 'B2 SOUQ', ar: 'B2 SOUQ — مركز المساعدة' },
    shortTagline: {
      en: 'Arabic RTL E-Commerce Self-Service Help Center',
      ar: 'مركز مساعدة عربي متكامل لمتجر إلكتروني',
    },
    category: { en: 'E-Commerce Knowledge Base', ar: 'تجربة خدمة العملاء والتجارة الإلكترونية' },
    platform: { en: 'Desktop Web Prototype', ar: 'نموذج ويب تفاعلي لسطح المكتب' },
    uiLanguage: { en: 'Arabic (RTL)', ar: 'العربية (RTL)' },
    description: {
      en: 'An Arabic, right-to-left help center prototype for an e-commerce store. Customers can search or browse clear sections (account, payment, shipping and delivery, returns and refunds, offers, products) and find answers by themselves, which cuts the load on customer support.',
      ar: 'نموذج أولي عربي (RTL) لمركز مساعدة متجر إلكتروني. يمكّن العملاء من البحث أو تصفح أقسام واضحة (الحساب، الدفع، الشحن والتوصيل، الاسترجاع والاسترداد، العروض، المنتجات) للوصول للإجابات بأنفسهم وتقليل الضغط على خدمة العملاء.',
    },
    accentHex: '#1d4ed8',
    secondaryHex: '#facc15',
    surfaceMode: 'light',
    highlights: [
      { en: 'Search-First Help Center Hero', ar: 'واجهة رئيسية تركز على البحث السريع' },
      { en: '6 Clear Self-Service Categories', ar: '6 أقسام منظمة للخدمة الذاتية' },
      { en: 'Egyptian Arabic Friendly Microcopy', ar: 'صياغة محتوى عربية واضحة وودودة' },
      { en: 'Popular Articles & Order/Seller FAQs', ar: 'المقالات الشائعة وأسئلة الطلبات والبائعين' },
    ],
    flows: [
      { en: 'Help Center Home & Search Bar', ar: 'الرئيسية وشريط البحث المباشر' },
      { en: 'Category Directory (Account, Payment, Shipping)', ar: 'دليل الأقسام (الحساب، الدفع، الشحن)' },
      { en: 'Returns, Refunds, Offers & Products', ar: 'الاسترجاع، الاسترداد، العروض والمنتجات' },
      { en: 'Article View & Popular Questions', ar: 'صفحة المقال والأسئلة الأكثر شيوعاً' },
    ],
    editorial: [
      {
        id: 'b2-overview',
        layout: 'statement-left',
        heading: {
          en: 'SELF-SERVICE BUILT FOR REAL ARABIC SHOPPERS',
          ar: 'خدمة ذاتية مصممة لمتسوقي التجارة الإلكترونية',
        },
        paragraphs: [
          {
            en: 'Anchored by a bright cobalt blue header bar and crisp white category cards, B2 SOUQ welcomes shoppers in natural Egyptian Arabic and guides them straight to answers without ticket delays.',
            ar: 'بشريط علوي أزرق واضح وبطاقات بيضاء مرتبة، يستقبل مركز مساعدة B2 SOUQ العملاء بلغة عربية قريبة ويوجههم مباشرة للإجابة دون انتظار الدعم.',
          },
        ],
        visualType: 'overview',
      },
      {
        id: 'b2-flow',
        layout: 'split-right-heading',
        heading: {
          en: 'STRUCTURED CATEGORIES THAT CUT SUPPORT LOAD',
          ar: 'تصنيفات واضحة تخفف الضغط عن خدمة العملاء',
        },
        paragraphs: [
          {
            en: 'Account management, payment methods, shipping & delivery, returns & refunds, offers, and product questions are grouped cleanly with scannable icons and popular article shortcuts.',
            ar: 'تنظيم دقيق لأقسام الحساب والدفع والشحن والاسترجاع والعروض والمنتجات مع أيقونات واضحة وروابط سريعة للأسئلة المتكررة.',
          },
        ],
        visualType: 'flow',
      },
    ],
  },
  {
    slug: 'tamayyoz',
    indexLabel: '05',
    name: { en: 'Tamayyoz', ar: 'منصة تميز — Tamayyoz' },
    shortTagline: {
      en: 'Neo-Brutalist Arabic Online Learning Ecosystem',
      ar: 'منصة تعليم إلكتروني عربية بتصميم Neo-Brutalism',
    },
    category: { en: 'EdTech Learning Platform', ar: 'منصة تعليم إلكتروني' },
    platform: { en: 'Web Platform (Student, Teacher & Center)', ar: 'منصة ويب (الطالب، المعلم، والمركز)' },
    uiLanguage: { en: 'Arabic (RTL)', ar: 'العربية (RTL)' },
    description: {
      en: 'An Arabic online learning platform with structured video courses. Learners follow their progress lesson by lesson, ask questions and take notes on each lesson, sit a final exam, and earn certificates. A dashboard adds a library, goals and a community.',
      ar: 'منصة تعليم إلكتروني عربية تقدم دورات فيديو منظمة. يتابع المتعلمون تقدمهم درساً بدرس، ويطرحون الأسئلة ويدونون الملاحظات على كل درس، ويخوضون اختباراً نهائياً للحصول على الشهادات، مع لوحة تحكم تضم المكتبة والأهداف والمجتمع.',
    },
    accentHex: '#facc15',
    secondaryHex: '#09090b',
    surfaceMode: 'neo-brutal',
    highlights: [
      { en: 'Neo-Brutalist Arabic Design System', ar: 'نظام تصميم Neo-Brutalism عربي متكامل' },
      { en: 'Lesson-by-Lesson Video, Notes & Q&A', ar: 'فيديوهات منظمة مع ملاحظات وأسئلة لكل درس' },
      { en: 'Final Exams & Verified Certificates', ar: 'اختبارات نهائية وإصدار شهادات' },
      { en: 'Library, Goals, Community & Multi-Role Panels', ar: 'مكتبة، أهداف، مجتمع ولوحات الطالب والمعلم والمركز' },
    ],
    flows: [
      { en: 'Student Dashboard, Goals & My Books', ar: 'لوحة الطالب والأهداف والمكتبة' },
      { en: 'Course Player, Lesson Notes & Q&A', ar: 'مشغل الدروس والملاحظات والأسئلة' },
      { en: 'Final Exam & Certificate Issuance', ar: 'الاختبار النهائي والشهادات' },
      { en: 'Community Discussions & Teacher/Center Views', ar: 'المجتمع التفاعلي ولوحات المعلم والمركز' },
    ],
    editorial: [
      {
        id: 'tamayyoz-overview',
        layout: 'statement-left',
        heading: {
          en: 'BOLD NEO-BRUTALISM FOR ENGAGED LEARNING',
          ar: 'جرأة بصرية تجعل التعلم أكثر تفاعلاً',
        },
        paragraphs: [
          {
            en: 'Tamayyoz stands apart from conventional EdTech with crisp black outlines, tactile offset shadows, bright yellow actions, and pastel status tags—giving Arabic students an energetic space to study and interact.',
            ar: 'تتميز منصة تميز بأسلوب Neo-Brutalism ذي حدود سوداء واضحة وظلال بارزة وأزرار صفراء نشطة ووسوم باستيل، مما يمنح الطلاب مساحة حيوية للتعلم والمناقشة.',
          },
        ],
        visualType: 'overview',
      },
      {
        id: 'tamayyoz-flow',
        layout: 'centered',
        heading: {
          en: 'COURSES, COMMUNITY, GOALS & CERTIFICATES',
          ar: 'دورات منظمة، مجتمع تفاعلي، أهداف وشهادات',
        },
        paragraphs: [
          {
            en: 'From watching structured video lessons and pinning lesson notes to discussing solutions in the community, tracking study goals, and earning final certificates—every learner milestone lives in one cohesive workspace.',
            ar: 'من متابعة الدروس وتدوين الملاحظات إلى طرح الأسئلة في المجتمع ومتابعة الأهداف واجتياز الاختبار النهائي لنيل الشهادة—كل رحلة التعلم في مكان واحد.',
          },
        ],
        visualType: 'flow',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
