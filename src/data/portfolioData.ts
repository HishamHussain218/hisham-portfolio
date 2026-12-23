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
  whatsapp: '201006594267',
  whatsappDisplay: '+20 100 659 4267',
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
      en: 'Hisham Hussien Mohamed',
      ar: 'هشام حسين محمد',
    },
    heroSub: {
      en: 'Senior UI/UX & Product Designer',
      ar: 'مصمم واجهات وتجربة مستخدم أول',
    },
    heroBadge: {
      en: 'Available for Select Projects & Product Roles',
      ar: 'متاح لمشاريع مختارة وأدوار تصميم المنتجات',
    },
    heroTagline: {
      en: 'Crafting end-to-end mobile & web products in Arabic (RTL) and English, validated with real users.',
      ar: 'تصميم تطبيقات الموبايل ومنصات الويب من الفكرة للإطلاق باللغتين العربية (RTL) والإنجليزية باختبارات حقيقية.',
    },
    heroPrimaryCta: {
      en: 'View Projects',
      ar: 'استعراض المشاريع',
    },
    heroSecondaryCta: {
      en: "Let's Talk",
      ar: 'تواصل معي',
    },
    heroMetaLeft: {
      en: 'CAIRO, EGYPT · REMOTE',
      ar: 'القاهرة، مصر · عمل عن بُعد',
    },
    heroMetaRight: {
      en: 'MOBILE · WEB · RTL / LTR',
      ar: 'موبايل · ويب · عربي / إنجليزي',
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
      value: 'A to Z',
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
      en: 'End-to-end mobile and web design in Arabic (RTL) and English.',
      ar: 'تصميم متكامل لتطبيقات الموبايل والويب باللغتين العربية (RTL) والإنجليزية.',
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
      en: 'From the first brief to wireframes, flows, and final UI.',
      ar: 'من الفكرة الأولى إلى التخطيطات ومسارات الاستخدام والواجهات النهائية.',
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
      en: 'Testing designs with real users and improving them from feedback.',
      ar: 'اختبار التصاميم مع مستخدمين حقيقيين وتحسينها بناءً على ملاحظاتهم.',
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
    slug: 'fi-el-sekka',
    indexLabel: '01',
    name: { en: 'Fi El Sekka', ar: 'في السِكّة — Fi El Sekka' },
    shortTagline: {
      en: "Egypt's Predictable Daily Commute & Booking App",
      ar: 'تطبيق حجز المواصلات اليومية والاشتراكات في مصر',
    },
    category: { en: 'Mobility & Public Transit', ar: 'النقل الذكي والمواصلات العامة' },
    platform: { en: 'Mobile, Web Landing & Admin Dashboards', ar: 'تطبيق موبايل وموقع ولوحات تحكم' },
    uiLanguage: { en: 'Bilingual (AR & EN)', ar: 'ثنائي اللغة (عربي وإنجليزي)' },
    description: {
      en: "A public-transport booking app for Egypt's daily commuters. Riders book round trips at fixed times, set up recurring bookings through a monthly calendar, and choose from subscription packages.",
      ar: 'تطبيق لحجز المواصلات اليومية للركاب في مصر. يتيح حجز رحلات الذهاب والعودة بمواعيد ثابتة، وجدولة الرحلات المتكررة عبر تقويم شهري، والاختيار من باقات الاشتراك المتنوعة.',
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
    slug: 'foubee',
    indexLabel: '02',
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
    indexLabel: '03',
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
    slug: 'tamayyoz',
    indexLabel: '04',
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
  {
    slug: 'b2-souq',
    indexLabel: '05',
    name: { en: 'B2 SOUQ', ar: 'B2 SOUQ — مركز المساعدة' },
    shortTagline: {
      en: 'Arabic RTL E-Commerce Self-Service Help Center',
      ar: 'مركز مساعدة عربي متكامل لمتجر إلكتروني',
    },
    category: { en: 'E-Commerce Knowledge Base', ar: 'تجربة خدمة العملاء والتجارة الإلكترونية' },
    platform: { en: 'Desktop Web Prototype', ar: 'نموذج ويب تفاعلي لسطح المكتب' },
    uiLanguage: { en: 'Arabic (RTL)', ar: 'العربية (RTL)' },
    description: {
      en: 'An Arabic, right-to-left help center prototype for an e-commerce store. Customers search or browse clear sections (account, payment, shipping, returns, offers, products) and find answers by themselves.',
      ar: 'نموذج أولي عربي (RTL) لمركز مساعدة متجر إلكتروني. يبحث العملاء أو يتصفحون أقساماً واضحة (الحساب، الدفع، الشحن، الاسترجاع، العروض، المنتجات) للوصول للإجابات بأنفسهم.',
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
          en: 'STRUCTURED CATEGORIES FOR FAST ANSWERS',
          ar: 'تصنيفات واضحة للوصول السريع للإجابات',
        },
        paragraphs: [
          {
            en: 'Account management, payment methods, shipping, returns, offers, and product questions are grouped cleanly with scannable icons and popular article shortcuts.',
            ar: 'تنظيم دقيق لأقسام الحساب والدفع والشحن والاسترجاع والعروض والمنتجات مع أيقونات واضحة وروابط سريعة للأسئلة المتكررة.',
          },
        ],
        visualType: 'flow',
      },
    ],
  },
  {
    slug: 'solutions-castle',
    indexLabel: '06',
    name: { en: 'Solutions Castle', ar: 'سوليوشنز كاسل — Solutions Castle' },
    shortTagline: {
      en: 'Corporate Training & IT/AI Consultancy Platform',
      ar: 'منصة التدريب المؤسسي واستشارات الـ IT والذكاء الاصطناعي',
    },
    category: {
      en: 'Corporate Training & IT/AI Consultancy',
      ar: 'التدريب المؤسسي واستشارات الـ IT والذكاء الاصطناعي',
    },
    platform: { en: 'Web Platform', ar: 'منصة وموقع ويب' },
    uiLanguage: { en: 'Bilingual (AR & EN)', ar: 'ثنائي اللغة (عربي RTL وإنجليزي)' },
    description: {
      en: 'Solutions Castle is a corporate training and IT/AI consultancy platform serving enterprises and individuals across the UAE, KSA, and Egypt. The website pairs institutional authority with a modern digital structure to showcase specialized AI consulting domains alongside accredited training tracks. Its experience streamlines service discovery for both B2B organizations and B2C learners, reinforced by regional and global certifications.',
      ar: 'منصة وموقع شركة للتدريب المؤسسي واستشارات تكنولوجيا المعلومات والذكاء الاصطناعي، تخدم الشركات والأفراد في الإمارات والسعودية ومصر. يجمع الموقع بين الطابع المؤسسي الموثوق والهيكلة الرقمية الحديثة لعرض مجالات الاستشارات التقنية ومسارات التدريب المعتمدة، مع تجربة تصفح واضحة تسهل الوصول للخدمات لقطاع الأعمال (B2B) والأفراد (B2C) مدعومة بالاعتمادات الإقليمية والدولية.',
    },
    accentHex: '#0ea5e9',
    secondaryHex: '#f59e0b',
    surfaceMode: 'light',
    highlights: [
      {
        en: 'Dual B2B & B2C Routing Cards on Home',
        ar: 'مسار مزدوج (B2B & B2C) ببطاقات توجيه واضحة في الرئيسية',
      },
      {
        en: '5 Specialized IT & AI Consulting Domains',
        ar: 'صفحة حلول الـ IT والذكاء الاصطناعي بـ 5 مجالات استشارية منظمة',
      },
      {
        en: 'Accreditations: KHDA, CPD, ICV & Certified Oracle Partner',
        ar: 'قسم الاعتمادات والموثوقية (KHDA، CPD، ICV، Certified Oracle Partner)',
      },
      {
        en: 'Accredited Training Tracks & Company Timeline',
        ar: 'صفحة البرامج التدريبية مع خط زمني (Timeline) لقصة الشركة في About',
      },
    ],
    flows: [
      { en: 'B2B Enterprise & B2C Learner Discovery', ar: 'توجيه الشركات (B2B) والأفراد (B2C)' },
      { en: 'IT & AI Solutions (5 Domains Showcase)', ar: 'عرض 5 مجالات لاستشارات الـ IT والذكاء الاصطناعي' },
      { en: 'Accreditations & Partner Trust Section', ar: 'استعراض الشراكات والاعتمادات الرسمية' },
      { en: 'Training Catalog & Company Timeline (About)', ar: 'البرامج التدريبية والخط الزمني في صفحة About' },
    ],
    editorial: [
      {
        id: 'sc-overview',
        layout: 'statement-left',
        heading: {
          en: 'INSTITUTIONAL AUTHORITY MEETS MODERN STRUCTURE',
          ar: 'طابع مؤسسي موثوق بهيكلة رقمية حديثة',
        },
        paragraphs: [
          {
            en: 'Designed for enterprises and learners across the UAE, KSA, and Egypt, Solutions Castle separates B2B consulting and B2C training right from the homepage so every visitor reaches the right track immediately.',
            ar: 'صُمم الموقع ليخدم الشركات والمتعلمين في الإمارات والسعودية ومصر، مع فصل واضح بين مسار استشارات الشركات وبرامج الأفراد منذ الصفحة الرئيسية.',
          },
        ],
        visualType: 'overview',
      },
      {
        id: 'sc-flow',
        layout: 'centered',
        heading: {
          en: 'FIVE AI DOMAINS & GLOBAL ACCREDITATIONS',
          ar: 'خمسة مجالات تقنية واعتمادات دولية',
        },
        paragraphs: [
          {
            en: 'Specialized IT and AI consulting domains are presented with dedicated visual structure and custom iconography, reinforced by KHDA, CPD, ICV, and Certified Oracle Partner accreditations alongside the company growth timeline.',
            ar: 'عرض منظم لـ 5 مجالات استشارية في تكنولوجيا المعلومات والذكاء الاصطناعي بأيقونات مخصصة، مدعوم باعتمادات KHDA وCPD وICV وCertified Oracle Partner مع خط زمني لتطور الشركة.',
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
