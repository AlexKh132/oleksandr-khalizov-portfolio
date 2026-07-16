export const languages = [
  { code: 'en', label: 'EN', name: 'English', href: '/en' },
  { code: 'de', label: 'DE', name: 'Deutsch', href: '/de' },
  { code: 'ru', label: 'RU', name: 'Русский', href: '/ru' },
] as const;

export type LanguageCode = (typeof languages)[number]['code'];

type LinkItem = {
  label: string;
  href: string;
};

type WorkCard = {
  title: string;
  role: string;
  description: string;
  cta: LinkItem;
  secondaryCta?: LinkItem;
  image?: string;
  imageAlt?: string;
  tags: string[];
};

export type SiteContent = {
  nav: {
    brand: string;
    links: LinkItem[];
    languageLabel: string;
  };
  hero: {
    badge: string;
    titlePrefix: string;
    highlighted: string;
    titleSuffix: string;
    subtitle: string;
    tags: string[];
    primaryCta: LinkItem;
    secondaryCta: LinkItem;
    visualLabel: string;
  };
  stats: Array<{
    icon: 'map-pin' | 'clock' | 'briefcase';
    title: string;
    description: string;
  }>;
  about: {
    label: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    imageAlt: string;
    codeWindow: string[];
  };
  work: {
    label: string;
    heading: string;
    cards: WorkCard[];
  };
  process: {
    label: string;
    heading: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  contact: {
    eyebrow: string;
    heading: string;
    body: string;
    primaryCta: LinkItem;
    secondaryCta: LinkItem;
  };
  footer: {
    left: string;
    links: LinkItem[];
  };
};

const sharedLinks = {
  github: 'https://github.com/AlexKh132',
  linkedin: 'https://www.linkedin.com/in/oleksandr-khalizov-75b3bb256/',
  email: 'mailto:khalizov.alex@gmail.com',
  mindFriend: 'https://mindfriend.com',
  nwfLinkedIn: 'https://www.linkedin.com/company/newwaveforge/',
  nwfGitHub: 'https://github.com/DaftCodes-corporate',
};

export const assets = {
  heroVideo: '/bg_Video.mp4',
  heroMockup: '/digital-device-mockup.png',
  aboutImage: '/Block2.jpg',
};

const english: SiteContent = {
  nav: {
    brand: 'Oleksandr.',
    links: [
      { label: 'Work', href: '#work' },
      { label: 'Process', href: '#process' },
      { label: 'Contact', href: '#contact' },
    ],
    languageLabel: 'Language',
  },
  hero: {
    badge: 'Available for remote work - B2B contractor',
    titlePrefix: 'Frontend &',
    highlighted: 'React Native',
    titleSuffix: 'Engineer',
    subtitle:
      'I build cross-platform products end to end - from architecture and API integration to CI/CD and production deployment. Based in Vienna, working with teams across the US.',
    tags: ['React', 'Next.js', 'TypeScript', 'React Native', 'Expo', 'GraphQL'],
    primaryCta: { label: 'Get in touch', href: '#contact' },
    secondaryCta: { label: 'View GitHub', href: sharedLinks.github },
    visualLabel: 'Mobile and web product preview',
  },
  stats: [
    {
      icon: 'map-pin',
      title: 'Vienna, Austria',
      description: 'Remote - US time-zone overlap',
    },
    {
      icon: 'clock',
      title: 'Available now',
      description: 'Full-time, immediate start',
    },
    {
      icon: 'briefcase',
      title: 'B2B Contractor',
      description: 'International, invoice-based',
    },
  ],
  about: {
    label: 'Profile',
    heading: 'Frontend-focused engineer with real production mileage.',
    paragraph1:
      "I focus on React, Next.js, and TypeScript, with production experience in React Native and Expo for cross-platform mobile delivery. I've shipped features for a mental health platform used on iOS, Android, and web, and led frontend development for startup and client web products end to end.",
    paragraph2:
      "I'm comfortable owning the full delivery cycle - architecture, API integration, CI/CD, and production deployment - and coordinating distributed teams across frontend, backend, design, and QA.",
    imageAlt: 'Abstract portfolio visual',
    codeWindow: [
      'const engineer = {',
      "  name: 'Oleksandr Khalizov',",
      "  role: 'Frontend & React Native',",
      "  stack: ['React', 'Next.js', 'Expo'],",
      "  location: 'Vienna, AT',",
      '  available: true,',
      '}',
      '// building cross-platform products since 2023',
    ],
  },
  work: {
    label: 'Selected Work',
    heading: "Products I've built and shipped.",
    cards: [
      {
        title: 'MindFriend - Mental Health Platform',
        role: 'Frontend & Mobile Engineer · Jul 2025 - Present',
        description:
          'Cross-platform mental health app for iOS, Android, and web. Built therapist discovery, availability calendars, session scheduling, native Google Sign-In, and Stripe payments, working closely with backend, design, and QA.',
        cta: { label: 'Live product', href: sharedLinks.mindFriend },
        image: '/Rectangle8352.png',
        imageAlt: 'MindFriend product interface',
        tags: ['React Native', 'Expo', 'TypeScript', 'GraphQL', 'REST APIs', 'Stripe'],
      },
      {
        title: 'B2B Commerce Platform - New Wave Forge',
        role: 'Frontend Engineer & Technical Project Coordinator · Jan 2025 - Present',
        description:
          'Product catalog with filtering, product detail pages, and a profile area, integrated with a NestJS/Prisma/PostgreSQL backend via GraphQL/Apollo. Set up CI/CD with GitHub Actions and Vercel, and coordinated a distributed delivery team.',
        cta: { label: 'Company LinkedIn', href: sharedLinks.nwfLinkedIn },
        secondaryCta: { label: 'GitHub org', href: sharedLinks.nwfGitHub },
        tags: ['Next.js', 'TypeScript', 'GraphQL', 'NestJS', 'Prisma', 'PostgreSQL'],
      },
    ],
  },
  process: {
    label: 'How I Work',
    heading: 'From architecture to production, without the guesswork.',
    steps: [
      {
        number: '01',
        title: 'Understand & Architect',
        description:
          'Clarify requirements, decompose features, and plan the technical approach before writing code.',
      },
      {
        number: '02',
        title: 'Build & Integrate',
        description:
          'Ship UI and API integration together - GraphQL, REST, auth, and payments included.',
      },
      {
        number: '03',
        title: 'Ship & Iterate',
        description:
          'CI/CD, code review, and production deployment, with room to refine post-launch.',
      },
    ],
  },
  contact: {
    eyebrow: "Let's work together",
    heading: 'Open to full-time remote roles and contract work.',
    body:
      'Based in Vienna, available immediately as an international B2B contractor with overlap across US working hours.',
    primaryCta: { label: 'Email me', href: sharedLinks.email },
    secondaryCta: { label: 'LinkedIn', href: sharedLinks.linkedin },
  },
  footer: {
    left: 'Oleksandr Khalizov - Vienna, Austria',
    links: [
      { label: 'GitHub', href: sharedLinks.github },
      { label: 'LinkedIn', href: sharedLinks.linkedin },
      { label: 'Email', href: sharedLinks.email },
    ],
  },
};

export const content: Record<LanguageCode, SiteContent> = {
  en: english,
  de: {
    ...english,
    nav: {
      brand: 'Oleksandr.',
      links: [
        { label: 'Projekte', href: '#work' },
        { label: 'Prozess', href: '#process' },
        { label: 'Kontakt', href: '#contact' },
      ],
      languageLabel: 'Sprache',
    },
    hero: {
      ...english.hero,
      badge: 'Verfügbar für Remote-Arbeit - B2B Contractor',
      subtitle:
        'Ich entwickle plattformübergreifende Produkte von Anfang bis Ende - von Architektur und API-Integration bis CI/CD und Production Deployment. Ich lebe in Wien und arbeite mit Teams in den USA.',
      primaryCta: { label: 'Kontakt aufnehmen', href: '#contact' },
      secondaryCta: { label: 'GitHub ansehen', href: sharedLinks.github },
      visualLabel: 'Vorschau eines Mobile- und Webprodukts',
    },
    stats: [
      { icon: 'map-pin', title: 'Wien, Österreich', description: 'Remote - Überschneidung mit US-Zeitzonen' },
      { icon: 'clock', title: 'Sofort verfügbar', description: 'Vollzeit, kurzfristiger Start' },
      { icon: 'briefcase', title: 'B2B Contractor', description: 'International, auf Rechnungsbasis' },
    ],
    about: {
      ...english.about,
      label: 'Profil',
      heading: 'Frontend-orientierter Engineer mit echter Produktionserfahrung.',
      paragraph1:
        'Mein Schwerpunkt liegt auf React, Next.js und TypeScript, mit Produktionserfahrung in React Native und Expo für plattformübergreifende Mobile Apps. Ich habe Features für eine Mental-Health-Plattform auf iOS, Android und Web umgesetzt und Frontend-Entwicklung für Startup- und Kundenprodukte verantwortet.',
      paragraph2:
        'Ich übernehme den gesamten Delivery-Prozess - Architektur, API-Integration, CI/CD und Production Deployment - und koordiniere verteilte Teams aus Frontend, Backend, Design und QA.',
      imageAlt: 'Abstrakte Portfolio-Grafik',
      codeWindow: [
        'const engineer = {',
        "  name: 'Oleksandr Khalizov',",
        "  rolle: 'Frontend & React Native',",
        "  stack: ['React', 'Next.js', 'Expo'],",
        "  standort: 'Wien, AT',",
        '  verfuegbar: true,',
        '}',
        '// plattformuebergreifende Produkte seit 2023',
      ],
    },
    work: {
      label: 'Ausgewählte Projekte',
      heading: 'Produkte, die ich gebaut und ausgeliefert habe.',
      cards: [
        {
          ...english.work.cards[0],
          role: 'Frontend & Mobile Engineer · Jul 2025 - heute',
          description:
            'Plattformübergreifende Mental-Health-App für iOS, Android und Web. Umsetzung von Therapeutensuche, Verfügbarkeitskalendern, Terminbuchung, nativem Google Sign-In und Stripe-Zahlungen in enger Zusammenarbeit mit Backend, Design und QA.',
          cta: { label: 'Live-Produkt', href: sharedLinks.mindFriend },
          imageAlt: 'MindFriend Produktoberfläche',
        },
        {
          ...english.work.cards[1],
          role: 'Frontend Engineer & Technical Project Coordinator · Jan 2025 - heute',
          description:
            'Produktkatalog mit Filtern, Detailseiten und Profilbereich, integriert mit einem NestJS/Prisma/PostgreSQL Backend über GraphQL/Apollo. Aufbau von CI/CD mit GitHub Actions und Vercel sowie Koordination eines verteilten Delivery-Teams.',
        },
      ],
    },
    process: {
      label: 'Arbeitsweise',
      heading: 'Von Architektur bis Produktion, klar und verlässlich.',
      steps: [
        { number: '01', title: 'Verstehen & Architektur', description: 'Anforderungen klären, Features sinnvoll schneiden und den technischen Ansatz planen.' },
        { number: '02', title: 'Bauen & Integrieren', description: 'UI und API-Integration gemeinsam liefern - inklusive GraphQL, REST, Auth und Payments.' },
        { number: '03', title: 'Deployen & Iterieren', description: 'CI/CD, Code Review und Production Deployment, mit Raum für Verbesserungen nach dem Launch.' },
      ],
    },
    contact: {
      eyebrow: 'Lass uns zusammenarbeiten',
      heading: 'Offen für Remote-Vollzeitrollen und Contract Work.',
      body:
        'Ich lebe in Wien, bin sofort als internationaler B2B Contractor verfügbar und habe Überschneidung mit US-Arbeitszeiten.',
      primaryCta: { label: 'E-Mail schreiben', href: sharedLinks.email },
      secondaryCta: { label: 'LinkedIn', href: sharedLinks.linkedin },
    },
    footer: {
      left: 'Oleksandr Khalizov - Wien, Österreich',
      links: [
        { label: 'GitHub', href: sharedLinks.github },
        { label: 'LinkedIn', href: sharedLinks.linkedin },
        { label: 'E-Mail', href: sharedLinks.email },
      ],
    },
  },
  ru: {
    ...english,
    nav: {
      brand: 'Oleksandr.',
      links: [
        { label: 'Работы', href: '#work' },
        { label: 'Процесс', href: '#process' },
        { label: 'Контакты', href: '#contact' },
      ],
      languageLabel: 'Язык',
    },
    hero: {
      ...english.hero,
      badge: 'Открыт к удаленной работе - B2B contractor',
      subtitle:
        'Я создаю кроссплатформенные продукты end to end - от архитектуры и API-интеграции до CI/CD и production deployment. Живу в Вене и работаю с командами из США.',
      primaryCta: { label: 'Связаться', href: '#contact' },
      secondaryCta: { label: 'Открыть GitHub', href: sharedLinks.github },
      visualLabel: 'Превью mobile и web продукта',
    },
    stats: [
      { icon: 'map-pin', title: 'Вена, Австрия', description: 'Удаленно - пересечение с часовыми поясами США' },
      { icon: 'clock', title: 'Доступен сейчас', description: 'Full-time, быстрый старт' },
      { icon: 'briefcase', title: 'B2B Contractor', description: 'Международно, работа по инвойсу' },
    ],
    about: {
      ...english.about,
      label: 'Профиль',
      heading: 'Frontend-инженер с реальным production опытом.',
      paragraph1:
        'Мой фокус - React, Next.js и TypeScript, плюс production опыт в React Native и Expo для кроссплатформенной мобильной разработки. Я выпускал функции для mental health платформы на iOS, Android и web, а также вел frontend-разработку startup и client web продуктов end to end.',
      paragraph2:
        'Мне комфортно брать полный цикл delivery - архитектуру, API-интеграцию, CI/CD и production deployment - и координировать распределенные команды frontend, backend, design и QA.',
      imageAlt: 'Абстрактный визуал портфолио',
      codeWindow: [
        'const engineer = {',
        "  name: 'Oleksandr Khalizov',",
        "  role: 'Frontend & React Native',",
        "  stack: ['React', 'Next.js', 'Expo'],",
        "  location: 'Vienna, AT',",
        '  available: true,',
        '}',
        '// создаю кроссплатформенные продукты с 2023',
      ],
    },
    work: {
      label: 'Избранные работы',
      heading: 'Продукты, которые я создавал и запускал.',
      cards: [
        {
          ...english.work.cards[0],
          role: 'Frontend & Mobile Engineer · Июль 2025 - сейчас',
          description:
            'Кроссплатформенное mental health приложение для iOS, Android и web. Реализовал поиск терапевтов, календари доступности, запись на сессии, native Google Sign-In и Stripe payments, работая вместе с backend, design и QA.',
          cta: { label: 'Открыть продукт', href: sharedLinks.mindFriend },
          imageAlt: 'Интерфейс MindFriend',
        },
        {
          ...english.work.cards[1],
          role: 'Frontend Engineer & Technical Project Coordinator · Январь 2025 - сейчас',
          description:
            'Каталог продуктов с фильтрами, страницами товара и профилем, интегрированный с NestJS/Prisma/PostgreSQL backend через GraphQL/Apollo. Настроил CI/CD на GitHub Actions и Vercel, координировал распределенную delivery-команду.',
        },
      ],
    },
    process: {
      label: 'Как я работаю',
      heading: 'От архитектуры до production без лишней неопределенности.',
      steps: [
        { number: '01', title: 'Понять & спроектировать', description: 'Уточнить требования, разложить features на понятные части и спланировать технический подход.' },
        { number: '02', title: 'Собрать & интегрировать', description: 'Доставить UI и API-интеграцию вместе - GraphQL, REST, auth и payments включительно.' },
        { number: '03', title: 'Запустить & улучшать', description: 'CI/CD, code review и production deployment, с возможностью доработок после релиза.' },
      ],
    },
    contact: {
      eyebrow: 'Давайте работать вместе',
      heading: 'Открыт к remote full-time ролям и contract work.',
      body:
        'Живу в Вене, доступен сразу как международный B2B contractor и могу пересекаться с рабочими часами США.',
      primaryCta: { label: 'Написать email', href: sharedLinks.email },
      secondaryCta: { label: 'LinkedIn', href: sharedLinks.linkedin },
    },
    footer: {
      left: 'Oleksandr Khalizov - Вена, Австрия',
      links: [
        { label: 'GitHub', href: sharedLinks.github },
        { label: 'LinkedIn', href: sharedLinks.linkedin },
        { label: 'Email', href: sharedLinks.email },
      ],
    },
  },
};
