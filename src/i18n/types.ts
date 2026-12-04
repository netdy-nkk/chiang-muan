export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface EraItem {
  id: string;
  period: string;
  name: string;
  ageTag: string;
  badge: string;
  quote: string;
  description: string;
  placeholderCaption: string;
}

export interface FieldNoteItem {
  id: string;
  date: string;
  title: string;
  specimenCode: string;
  specimenLabel: string;
  location: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  hasPreview?: boolean;
}

export interface FooterColumn {
  heading: string;
  links: NavItem[];
}

export interface MilestoneItem {
  year: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export interface MissionItem {
  number: string;
  title: string;
  description: string;
}

export interface PersonItem {
  name: string;
  role: string;
  photoCaption: string;
}

export interface AboutDictionary {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    imageCaption: string;
  };
  story: {
    index: string;
    title: string;
    paragraphs: string[];
    quote: string;
  };
  milestones: {
    index: string;
    title: string;
    items: MilestoneItem[];
  };
  mission: {
    index: string;
    title: string;
    items: MissionItem[];
  };
  people: {
    index: string;
    title: string;
    members: PersonItem[];
    partnerCaption: string;
    partnerCount: number;
  };
}

export interface NewsArticleItem {
  id: string;
  index: string;
  title: string;
  categoryKey: string;
  categoryLabel: string;
  date: string;
  hasPreview?: boolean;
}

export interface NewsCategoryOption {
  key: string;
  label: string;
}

export interface NewsPageDictionary {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
  };
  searchPlaceholder: string;
  emptyState: string;
  categories: NewsCategoryOption[];
  featured: {
    badge: string;
    date: string;
    title: string;
    excerpt: string;
    cta: string;
    imageCaption: string;
  };
  articles: NewsArticleItem[];
  newsletter: {
    kicker: string;
    title: string;
    subtitle: string;
    placeholder: string;
    cta: string;
    successMessage: string;
  };
}

export interface ContactInfoItem {
  label: string;
  value: string;
  subValue?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactPageDictionary {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    responseTime: string;
  };
  form: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    messagePlaceholder: string;
    pdpaLabel: string;
    submitCta: string;
    successTitle: string;
    successBody: string;
  };
  infoStrip: ContactInfoItem[];
  map: {
    buttonLabel: string;
    caption: string;
  };
  faq: {
    kicker: string;
    title: string;
    items: FaqItem[];
  };
}

export interface BoneHotspotItem {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
  scientificName: string;
  code: string;
  count: string;
  status: string;
  xPercent: number;
  yPercent: number;
}

export interface ScienceSpecRow {
  label: string;
  value: string;
}

export interface DigStepItem {
  year: string;
  title: string;
  description: string;
  photoCaption: string;
}

export interface DinosaurPageDictionary {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    breadcrumbs: string[];
    badges: string[];
    titleLine1: string;
    titleLine2: string;
    scientificName: string;
    description: string;
    stats: StatItem[];
    scaleNote: string;
    subNav: NavItem[];
  };
  skeleton: {
    index: string;
    title: string;
    instruction: string;
    viewModes: string[];
    toggleFoundOnly: string;
    toggleGrid: string;
    togglePins: string;
    photoCaption: string;
    countLabel: string;
    codeLabel: string;
    statusLabel: string;
    cta3d: string;
    ctaNext: string;
    filterLabel: string;
    filterAll: string;
    bones: BoneHotspotItem[];
  };
  science: {
    tableHeader: string;
    specs: ScienceSpecRow[];
    index: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    quote: string;
    scaleTitle: string;
  };
  archive: {
    index: string;
    title: string;
    note: string;
  };
  digProcess: {
    index: string;
    title: string;
    steps: DigStepItem[];
  };
  references: {
    index: string;
    items: string[];
    downloadCta: string;
  };
}

export interface HomeDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brandSub: string;
    brand: string;
    items: NavItem[];
    cta: string;
  };
  hero: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    descriptionLine1: string;
    descriptionLine2: string;
    primaryCta: string;
    secondaryCta: string;
    specimenHeaderLeft: string;
    specimenHeaderRight: string;
    specimenCode: string;
    specimenLabel: string;
    specimenMeta: string;
    scaleNote: string;
    rulerTop: string;
    rulerBottom: string;
    scrollCue: string;
  };
  stats: {
    ariaLabel: string;
    items: StatItem[];
  };
  marquee: string[];
  timeline: {
    index: string;
    title: string;
    subtitle: string;
    tabListLabel: string;
    eras: EraItem[];
  };
  explore: {
    index: string;
    title: string;
    jumpLink: string;
    anatomyTitle: string;
    anatomySubtitle: string;
    specimenCount: string;
    specimenSubtitle: string;
    siteCaption: string;
    siteTitle: string;
    siteTag: string;
    visitKicker: string;
    visitTitleLine1: string;
    visitTitleLine2: string;
    visitLink: string;
    storyKicker: string;
    storyTitle: string;
    storyDescription: string;
    storyLink: string;
  };
  fieldNotes: {
    index: string;
    title: string;
    accentText: string;
    items: FieldNoteItem[];
  };
  news: {
    index: string;
    title: string;
    viewAll: string;
    items: NewsItem[];
  };
  visit: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    museumName: string;
    hours: string;
    note: string;
    cta: string;
  };
  footer: {
    columns: FooterColumn[];
    copyright: string;
    location: string;
  };
  about: AboutDictionary;
  newsPage: NewsPageDictionary;
  contactPage: ContactPageDictionary;
  dinosaurPage: DinosaurPageDictionary;
}
