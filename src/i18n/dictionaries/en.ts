import type { HomeDictionary } from "../types";

export const enDictionary: HomeDictionary = {
  meta: {
    title: "CHIANG MUAN — The Long-Necked Giant of Chiang Muan",
    description:
      "Discover the Jurassic sauropod fossil site and dinosaur museum in Chiang Muan, Phayao, Thailand.",
  },
  nav: {
    brandSub: "PHAYAO · THAILAND",
    brand: "CHIANG MUAN",
    items: [
      { label: "Home", href: "" },
      { label: "About", href: "/about" },
      { label: "News", href: "/news" },
      { label: "Dinosaurs", href: "/dinosaur" },
      { label: "Contact", href: "/contact" },
    ],
    cta: "Plan Your Visit",
  },
  hero: {
    kicker: "PY01  ·  SAUROPODA  ·  CHIANG MUAN, PHAYAO",
    titleLine1: "The Long-Necked",
    titleLine2: "Giant of Chiang Muan",
    descriptionLine1: "A Jurassic sauropod unearthed in Chiang Muan, Phayao.",
    descriptionLine2: "Explore real fossil bones one by one, from dig site to lab.",
    primaryCta: "Explore Skeleton",
    secondaryCta: "Watch 20-min Film",
    specimenHeaderLeft: "SPECIMEN",
    specimenHeaderRight: "PY01",
    specimenCode: "PY01-[XX]",
    specimenLabel: "Dorsal Vertebra",
    specimenMeta: "BAN MANG · CHIANG MUAN · PHAYAO",
    scaleNote: "1.7 m · Provisional Scale",
    rulerTop: "0 M",
    rulerBottom: "-[XXX] MA",
    scrollCue: "SCROLL TO DIG ↓",
  },
  stats: {
    ariaLabel: "Key Fossil Statistics",
    items: [
      { value: "104", label: "Cataloged fossil specimens" },
      { value: "[XX] m", label: "Estimated body length" },
      { value: "[XX] t", label: "Estimated body weight" },
      { value: "[XXX]", label: "Million years ago (Jurassic)" },
    ],
  },
  marquee: ["EXCAVATE", "RESEARCH", "PRESERVE", "SHARE"],
  timeline: {
    index: "01 / TIMELINE",
    title: "Scroll Down = Go Back in Time",
    subtitle:
      "Journey hundreds of millions of years into the past to witness the era when the giant of Chiang Muan roamed.",
    tabListLabel: "Geological Eras",
    eras: [
      {
        id: "triassic",
        period: "252 – 201 MYA",
        name: "Triassic",
        ageTag: "230 MYA • Late Triassic",
        badge: "The Dawn",
        quote: "“The dawn of the dinosaur era, before the rise of the gentle giants.”",
        description:
          "Ancient river basins began forming across northern Thailand, creating the sedimentary environments essential for fossil preservation.",
        placeholderCaption: "Triassic rock formation illustration (Placeholder)",
      },
      {
        id: "jurassic",
        period: "201 – 145 MYA",
        name: "Jurassic",
        ageTag: "170 MYA • Middle Jurassic",
        badge: "Chiang Muan Highlight",
        quote: "“Among the oldest long-necked sauropod remains in Southeast Asia.”",
        description:
          "Massive sauropod bones discovered in the Chiang Muan Formation reveal a lush prehistoric ecosystem in what is now Phayao Province.",
        placeholderCaption:
          "Jurassic paleoenvironment & excavation site (Placeholder)",
      },
      {
        id: "cretaceous",
        period: "145 – 66 MYA",
        name: "Cretaceous",
        ageTag: "130 MYA • Early Cretaceous",
        badge: "Continuing Evolution",
        quote: "“A golden age of dinosaur diversity across ancient Thailand.”",
        description:
          "Geological evidence from the Chiang Muan basin connects with major fossil sites across the region to trace sauropod evolution.",
        placeholderCaption: "Cretaceous species comparison (Placeholder)",
      },
    ],
  },
  explore: {
    index: "02 / EXPLORE",
    title: "Explore Chiang Muan",
    jumpLink: "Choose a zone to explore ↓",
    anatomyTitle: "Inspect Bone by Bone",
    anatomySubtitle:
      "Examine the cervical vertebrae, ribs, and limbs of the Chiang Muan sauropod.",
    specimenCount: "104 Bones",
    specimenSubtitle: "Registered fossil collection",
    siteCaption: "Excavation site photo",
    siteTitle: "Chiang Muan Dig Site",
    siteTag: "PHAYAO",
    visitKicker: "VISIT MUSEUM",
    visitTitleLine1: "Meet the",
    visitTitleLine2: "Real Giant",
    visitLink: "Visitor information",
    storyKicker: "BEHIND THE DIG",
    storyTitle: "Behind the Scenes with Our Paleontologists",
    storyDescription:
      "From geological surveys and delicate fossil preparation to public museum exhibitions.",
    storyLink: "Read field notes →",
  },
  fieldNotes: {
    index: "03 / FIELD NOTES",
    title: "Field Notes",
    accentText: "Field Journal...",
    items: [
      {
        id: "note-1",
        date: "FIELD LOG 01",
        title: "First Day of Discovery — Unearthing the Initial Bones",
        specimenCode: "FY81-[01]",
        specimenLabel: "Cervical Vertebra",
        location: "Chiang Muan Excavation Pit • Zone A",
      },
      {
        id: "note-2",
        date: "FIELD LOG 02",
        title: "Plaster Jacketing and Fossil Conservation Workflow",
        specimenCode: "FY81-[02]",
        specimenLabel: "Femur Specimen",
        location: "Conservation Lab • Zone B",
      },
      {
        id: "note-3",
        date: "FIELD LOG 03",
        title: "Reconstructing the Full-Scale Skeleton for Exhibition",
        specimenCode: "FY81-[03]",
        specimenLabel: "Dorsal Rib",
        location: "Main Exhibition Hall • Chiang Muan",
      },
    ],
  },
  news: {
    index: "04 / NEWS & EVENTS",
    title: "News & Events",
    viewAll: "View all →",
    items: [
      {
        id: "news-1",
        title: "New Full-Scale Sauropod Skeleton Exhibition Now Open",
        date: "14 Nov 2026",
        category: "Exhibition",
      },
      {
        id: "news-2",
        title: "Youth Geology Camp: Exploring Ancient Fossils & Rock Layers",
        date: "02 Nov 2026",
        category: "Workshop",
        hasPreview: true,
      },
      {
        id: "news-3",
        title: "Research Update on Newly Cataloged Chiang Muan Specimens",
        date: "18 Oct 2026",
        category: "Research",
      },
    ],
  },
  visit: {
    kicker: "PLAN YOUR VISIT",
    titleLine1: "Meet the Real Giant",
    titleLine2: "in Chiang Muan",
    museumName: "Chiang Muan Dinosaur Museum, Phayao",
    hours: "Open Wednesday – Sunday • 09:00 – 16:30",
    note: "Free admission • School groups and guided field trips welcome",
    cta: "Plan Your Trip →",
  },
  footer: {
    columns: [
      {
        heading: "Explore",
        links: [
          { label: "The Giant of Chiang Muan", href: "#hero" },
          { label: "Geological Timeline", href: "#timeline" },
          { label: "Inspect Bone by Bone", href: "#explore" },
          { label: "Field Notes", href: "#field-notes" },
        ],
      },
      {
        heading: "Visit",
        links: [
          { label: "Opening Hours", href: "#visit" },
          { label: "Directions & Map", href: "#visit" },
          { label: "Group Bookings", href: "#visit" },
          { label: "News & Events", href: "#news" },
        ],
      },
      {
        heading: "Contact",
        links: [
          { label: "Chiang Muan, Phayao, Thailand", href: "#visit" },
          { label: "Tel. +66 54-XXX-XXX", href: "#visit" },
          { label: "info@chiangmuan.example", href: "#visit" },
        ],
      },
    ],
    copyright: "© 2026 CHIANG MUAN Dinosaur Museum & Fossil Site.",
    location: "Phayao, Thailand",
  },
  about: {
    meta: {
      title: "About Us — CHIANG MUAN",
      description:
        "The story, milestones, mission, and team behind the Chiang Muan Dinosaur Museum and Fossil Site in Phayao, Thailand.",
    },
    hero: {
      kicker: "ABOUT US",
      titleLine1: "We Tell the Story",
      titleLine2: "of 104 Bones",
      subtitle:
        "Phayao's dedicated paleontology learning center — turning laboratory research into accessible stories for everyone.",
      imageCaption: "Excavation Site / Field Team Photo",
    },
    story: {
      index: "01 / STORY",
      title: "Our Story",
      paragraphs: [
        "Paragraph 1: The discovery of giant sauropod fossil remains at Kaeng Luang Forest Park, Ban Mang, Chiang Muan District, Phayao — who found them, when, and how.",
        "Paragraph 2: Collaboration across geological institutions for excavation, research, and preservation, alongside the vital role of the local community.",
      ],
      quote: "“Local villagers gave these ancient bones their own name.” — [Oral History Pending Confirmation]",
    },
    milestones: {
      index: "02 / TIMELINE",
      title: "Key Milestones",
      items: [
        {
          year: "20XX",
          title: "Initial Discovery",
          description: "Fossilized bone fragments unearthed near Kaeng Luang.",
        },
        {
          year: "20XX",
          title: "Survey & Excavation",
          description: "Systematic dig led with the Department of Mineral Resources.",
        },
        {
          year: "20XX",
          title: "Paleontological Study",
          description: "Comparative anatomical research and specimen cataloging.",
        },
        {
          year: "20XX",
          title: "Public Exhibition",
          description: "Dedicated museum hall opened to welcome visitors.",
        },
        {
          year: "2026",
          title: "Digital Archive Launch",
          description: "Online archive • Explore all 104 bones interactively.",
          highlight: true,
        },
      ],
    },
    mission: {
      index: "03 / MISSION",
      title: "What We Do",
      items: [
        {
          number: "01",
          title: "Preserve",
          description:
            "Protect the fossil specimens and excavation site for future generations.",
        },
        {
          number: "02",
          title: "Educate",
          description:
            "Translate scientific findings into engaging learning experiences for students and visitors.",
        },
        {
          number: "03",
          title: "Empower Community",
          description:
            "Promote geo-tourism and sustainable local heritage in Chiang Muan.",
        },
      ],
    },
    people: {
      index: "04 / PEOPLE",
      title: "People Behind the Project",
      members: [
        {
          name: "Full Name",
          role: "Role / Organization",
          photoCaption: "Portrait",
        },
        {
          name: "Full Name",
          role: "Role / Organization",
          photoCaption: "Portrait",
        },
        {
          name: "Full Name",
          role: "Role / Organization",
          photoCaption: "Portrait",
        },
        {
          name: "Full Name",
          role: "Role / Organization",
          photoCaption: "Portrait",
        },
      ],
      partnerCaption: "Partner Logo",
      partnerCount: 5,
    },
  },
  newsPage: {
    meta: {
      title: "News & Events — CHIANG MUAN",
      description:
        "Press releases, workshops, exhibitions, and paleontological research updates from Chiang Muan.",
    },
    hero: {
      kicker: "NEWS & EVENTS",
      titleLine1: "News &",
      titleLine2: "Events",
      subtitle:
        "Announcements, public programs, and ongoing fossil research updates from Chiang Muan Station.",
    },
    searchPlaceholder: "Search news...",
    emptyState: "No news articles match your search or selected category.",
    categories: [
      { key: "all", label: "All" },
      { key: "pr", label: "Press" },
      { key: "event", label: "Events" },
      { key: "research", label: "Research" },
      { key: "notice", label: "Notices" },
    ],
    featured: {
      badge: "Featured",
      date: "12.11.26",
      title: "Special Preview of the Full-Scale Skeleton Exhibition",
      excerpt:
        "A brief 2–3 line summary introducing the special exhibition schedule, highlights of the fossil display, and visitor information.",
      cta: "Read more →",
      imageCaption: "Featured News Photo",
    },
    articles: [
      {
        id: "art-1",
        index: "01",
        title: "Junior Paleontologist Camp for Phayao Students",
        categoryKey: "event",
        categoryLabel: "Events",
        date: "08.11.26",
      },
      {
        id: "art-2",
        index: "02",
        title: "Research Progress on Fossil Specimens from Ban Mang",
        categoryKey: "research",
        categoryLabel: "Research",
        date: "29.10.26",
        hasPreview: true,
      },
      {
        id: "art-3",
        index: "03",
        title: "Holiday Season Opening Hours Announcement",
        categoryKey: "notice",
        categoryLabel: "Notices",
        date: "18.10.26",
      },
      {
        id: "art-4",
        index: "04",
        title: "Sample Press Release Headline for Layout Preview",
        categoryKey: "pr",
        categoryLabel: "Press",
        date: "09.10.26",
      },
      {
        id: "art-5",
        index: "05",
        title: "Hands-On Fossil Excavation Workshop for Families",
        categoryKey: "event",
        categoryLabel: "Events",
        date: "01.10.26",
      },
      {
        id: "art-6",
        index: "06",
        title: "New Academic Publication on Chiang Muan Sauropod Anatomy",
        categoryKey: "research",
        categoryLabel: "Research",
        date: "22.09.26",
      },
    ],
    newsletter: {
      kicker: "NEWSLETTER",
      title: "Stay Updated",
      subtitle: "New exhibitions and events — no more than 2 emails per month.",
      placeholder: "Your email address...",
      cta: "Subscribe",
      successMessage: "You're subscribed! Thank you for following Chiang Muan.",
    },
  },
  contactPage: {
    meta: {
      title: "Contact Us — CHIANG MUAN",
      description:
        "Get in touch for group bookings, academic collaboration, directions, and FAQs at Chiang Muan Dinosaur Museum.",
    },
    hero: {
      kicker: "CONTACT",
      titleLine1: "Talk to",
      titleLine2: "Us",
      subtitle:
        "Ask a question, schedule a group visit, or reach out for academic and research collaboration.",
      responseTime: "Typical response within [X] business days",
    },
    form: {
      nameLabel: "Full Name *",
      namePlaceholder: "Your name",
      emailLabel: "Email *",
      emailPlaceholder: "name@email.com",
      phoneLabel: "Phone Number",
      phonePlaceholder: "+66 8X-XXX-XXXX",
      topicLabel: "Topic *",
      topics: ["Group Visit", "Research Collaboration", "Press & Media", "Other"],
      messageLabel: "Message *",
      messagePlaceholder: "Write your message...",
      pdpaLabel: "I agree to the PDPA privacy policy",
      submitCta: "Send Message →",
      successTitle: "Thank you — your message has been received",
      successBody:
        "Our Chiang Muan team will get back to you via email during business hours.",
    },
    infoStrip: [
      {
        label: "Address",
        value: "Kaeng Luang Forest Park, Ban Mang",
        subValue: "Chiang Muan, Phayao, Thailand",
      },
      {
        label: "Phone",
        value: "+66 XX-XXX-XXXX",
      },
      {
        label: "Email",
        value: "info@xxxx.go.th",
      },
      {
        label: "Hours",
        value: "Wed – Sun, 09:00 – 16:30",
      },
    ],
    map: {
      buttonLabel: "Kaeng Luang Forest Park • Open Map →",
      caption: "Map (Google Maps embed)",
    },
    faq: {
      kicker: "FAQ",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "Do group visits require advance booking?",
          answer:
            "For groups of 10 or more visitors, please book at least 7 days in advance via the contact form above or by phone so we can arrange a dedicated guide.",
        },
        {
          question: "Is there an admission fee?",
          answer:
            "General admission is free for students and the public. Any special workshop fees will be announced in advance on our News & Events page.",
        },
        {
          question: "May I use images from this website for educational purposes?",
          answer:
            "Non-commercial educational and academic use is welcome with proper attribution. Please contact our team if you need high-resolution specimen photos.",
        },
        {
          question: "Are guided tours or speakers available?",
          answer:
            "Yes, guided tours and talks by museum staff are available for school field trips and university groups. Simply include your preferred date and group size in the form above.",
        },
      ],
    },
  },
  dinosaurPage: {
    meta: {
      title: "Chiang Muan Sauropod — CHIANG MUAN",
      description:
        "Interactive skeleton explorer, scientific data, bone archive, and field-to-museum history of the Chiang Muan Sauropod.",
    },
    hero: {
      breadcrumbs: ["Home", "Dinosaurs", "Chiang Muan Sauropod"],
      badges: ["SAUROPODA", "PY01", "JURASSIC • CHIANG MUAN"],
      titleLine1: "Chiang Muan",
      titleLine2: "Sauropod",
      scientificName: "Sauropoda gen. et sp. indet. (Pending formal naming)",
      description:
        "A massive long-necked herbivorous dinosaur unearthed from the Chiang Muan Formation in Ban Mang, Phayao — key evidence of Jurassic sauropod evolution in Asia.",
      stats: [
        { value: "104", label: "Bones found" },
        { value: "[XX] m", label: "Length" },
        { value: "[XX] t", label: "Weight" },
        { value: "[XXX]", label: "Million yrs ago" },
      ],
      scaleNote: "1.7 m · Provisional Scale",
      subNav: [
        { label: "01 Overview", href: "#overview" },
        { label: "02 Skeleton", href: "#skeleton" },
        { label: "03 Science", href: "#science" },
        { label: "04 Bone Archive", href: "#archive" },
        { label: "05 Field to Lab", href: "#dig-process" },
        { label: "06 References", href: "#references" },
      ],
    },
    skeleton: {
      index: "02 / SKELETON",
      title: "Explore the Skeleton",
      instruction:
        "Click any hotspot on the dinosaur or choose a bone group below to inspect real specimens.",
      viewModes: ["Skeleton", "Life Model", "Overlay"],
      toggleFoundOnly: "Discovered only",
      toggleGrid: "Reference grid",
      togglePins: "Hotspot pins",
      photoCaption: "Real Fossil Photo",
      countLabel: "Specimens",
      codeLabel: "Catalog ID",
      statusLabel: "Status",
      cta3d: "View 3D",
      ctaNext: "Next →",
      filterLabel: "Jump to:",
      filterAll: "All",
      bones: [
        {
          id: "skull",
          number: "01",
          shortLabel: "Skull",
          title: "Teeth & Jaw",
          scientificName: "TEETH & JAW",
          code: "PY01-01",
          count: "[XX] pcs",
          status: "Excavated",
          xPercent: 7,
          yPercent: 12,
        },
        {
          id: "neck",
          number: "02",
          shortLabel: "Neck",
          title: "Cervical Vertebra",
          scientificName: "CERVICAL VERTEBRA",
          code: "PY01-02",
          count: "[XX] pcs",
          status: "Excavated",
          xPercent: 22,
          yPercent: 30,
        },
        {
          id: "back",
          number: "03",
          shortLabel: "Back",
          title: "Dorsal Vertebra",
          scientificName: "DORSAL VERTEBRA",
          code: "PY01-03",
          count: "[XX] pcs",
          status: "Excavated",
          xPercent: 41,
          yPercent: 43,
        },
        {
          id: "ribs",
          number: "04",
          shortLabel: "Ribs",
          title: "Dorsal Ribs",
          scientificName: "DORSAL RIBS",
          code: "PY01-04",
          count: "[XX] pcs",
          status: "Excavated",
          xPercent: 39,
          yPercent: 56,
        },
        {
          id: "pelvis",
          number: "05",
          shortLabel: "Pelvis",
          title: "Pelvic Girdle",
          scientificName: "PELVIS",
          code: "PY01-05",
          count: "[XX] pcs",
          status: "Excavated",
          xPercent: 52,
          yPercent: 50,
        },
        {
          id: "tail",
          number: "06",
          shortLabel: "Tail",
          title: "Caudal Vertebra",
          scientificName: "CAUDAL VERTEBRA",
          code: "PY01-06",
          count: "[XX] pcs",
          status: "Excavated",
          xPercent: 72,
          yPercent: 62,
        },
        {
          id: "forelimb",
          number: "07",
          shortLabel: "Forelimb",
          title: "Humerus",
          scientificName: "HUMERUS",
          code: "PY01-07",
          count: "[XX] pcs",
          status: "Excavated",
          xPercent: 30,
          yPercent: 74,
        },
        {
          id: "hindlimb",
          number: "08",
          shortLabel: "Hindlimb",
          title: "Femur",
          scientificName: "FEMUR",
          code: "PY01-08",
          count: "[XX] pcs",
          status: "Excavated",
          xPercent: 48,
          yPercent: 75,
        },
      ],
    },
    science: {
      tableHeader: "SPECIMEN DATA • PY01",
      specs: [
        { label: "Clade", value: "Sauropoda" },
        { label: "Site Code", value: "PY01" },
        { label: "Age", value: "~[XXX] MYA" },
        { label: "Period", value: "Jurassic" },
        { label: "Locality", value: "Ban Mang, Chiang Muan, Phayao" },
        { label: "Specimens", value: "104 bones" },
        { label: "Size", value: "[XX] m / [XX] t" },
        { label: "Exhibition", value: "Chiang Muan Museum" },
      ],
      index: "03 / SCIENCE",
      titleLine1: "Scientific",
      titleLine2: "Overview",
      description:
        "The Chiang Muan sauropod exhibits pneumatic vertebral cavities that reduced skeletal mass alongside columnar limbs built to support immense body weight in lush Jurassic floodplains.",
      quote: "“Required [X] kg of vegetation daily to sustain its massive frame.”",
      scaleTitle: "Human scale comparison • Provisional",
    },
    archive: {
      index: "04 / BONE ARCHIVE",
      title: "Bone Photo Archive",
      note: "Real fossil photographs sorted by anatomy • Full PY01 catalog",
    },
    digProcess: {
      index: "05 / FIELD TO LAB",
      title: "From Dig Site to Museum",
      steps: [
        {
          year: "20XX",
          title: "Discovery",
          description: "Initial fossil bones spotted eroding from ancient rock beds.",
          photoCaption: "Stage 1 Photo",
        },
        {
          year: "20XX",
          title: "Excavation",
          description: "Field trenching and plaster jacketing for safe transport.",
          photoCaption: "Stage 2 Photo",
        },
        {
          year: "20XX",
          title: "Lab Research",
          description: "Matrix preparation and detailed anatomical analysis.",
          photoCaption: "Stage 3 Photo",
        },
        {
          year: "20XX",
          title: "Exhibition",
          description: "Conserved and mounted for public education in Chiang Muan.",
          photoCaption: "Stage 4 Photo",
        },
      ],
    },
    references: {
      index: "06 / REFERENCES",
      items: [
        "[1] Reference (1) : Publication title • Journal & Year",
        "[2] Reference (2) : Publication title • Journal & Year",
        "[3] Excavation Report : Department of Mineral Resources • Archive",
      ],
      downloadCta: "Download Document (PDF)",
    },
  },
};
