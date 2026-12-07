/**
 * Every word on the site lives in this file. Edit copy here only.
 * Rule: no em dashes anywhere.
 */

export const site = {
  name: "Nikhil Sonawane",
  title: "Nikhil Sonawane · B2B marketing leader",
  description:
    "Marketing and Brand Strategy Lead running marketing for four B2B technology brands. I launch and relaunch technology brands end to end.",
  titleSuffix: " · Nikhil Sonawane",
  linkedin: "https://www.linkedin.com/in/nikhil-sonawane-91857b196/",
  copyright: "© 2026 Nikhil Sonawane",
  nav: [
    { label: "Work", href: "/work/" },
    { label: "Interviews", href: "/interviews/" },
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
  ],
  linkedinLabel: "LinkedIn",
};

export type Figure = { value: string; label: string };
export type Cta = { heading: string; link: { label: string; href: string } };
export type WorkItem = { title: string; meta: string; slug?: string };

export const home = {
  hero: {
    kicker: "Est. 2016 · Pune, India",
    headline: "I launch and relaunch B2B technology brands.",
    credentials: [
      "Marketing and Brand Strategy Lead, Ziff Davis group",
      "Editor-in-Chief, ReadITQuik",
      "Previously TechDogs, Ondot Media",
    ],
    brandTypes: ["SaaS help desk", "Premium events", "Enterprise tech media", "Performance marketing"],
    footnote: "Ten years in marketing, media and content.",
  },
  figures: [
    { value: "4", label: "B2B technology brands, one marketing lead" },
    { value: "100K+", label: "YouTube subscribers built at TechDogs" },
    { value: "10", label: "years across marketing, media and content" },
  ] as Figure[],
  whatIDo: {
    heading: "What I do",
    items: [
      {
        title: "Launch.",
        text: "Brand, proposition, go-to-market plan and website for a business that has none of them yet.",
      },
      {
        title: "Relaunch.",
        text: "Rebrands, site rebuilds and lifecycle redesigns for brands that have outgrown their first version.",
      },
      {
        title: "Build the audience.",
        text: "Earned media, SEO and AEO, customer advocacy and editorial that give sales something to sell with.",
      },
    ],
  },
  featured: {
    heading: "Featured work",
    intro: "Three projects, three kinds of brand: an events launch, a media relaunch and a video channel.",
    items: [
      { title: "Summit Key", meta: "Events · Brand and go-to-market", slug: "summit-key" },
      { title: "ReadITQuik", meta: "Media · Relaunch, Editor-in-Chief", slug: "readitquik" },
      { title: "TechDogs", meta: "Media · Interview series, new division", slug: "techdogs" },
    ] as WorkItem[],
    link: { label: "All work", href: "/work/" },
  },
  editor: {
    heading: "Why an editor runs marketing",
    statement: "Find the story. Keep the facts straight. Ship on deadline.",
    text: "I spent four years in B2B tech media as a journalist, a media seller and a podcast host. I still run marketing the way a newsroom runs a front page.",
    link: { label: "More about me", href: "/about/" },
  },
  cta: { heading: "Hiring a marketing leader?", link: { label: "Say hello", href: "/contact/" } } as Cta,
};

export const work = {
  title: "Work",
  headline: "The work.",
  intro:
    "Ten years, one thread: building brands and the audiences they sell to. The first four are the brands I run today. The rest are the roles that got me here.",
  current: {
    heading: "Brands I run (2026 to present)",
    intro: "Four B2B technology brands: brand, go-to-market, content, SEO and PR, from first brief to launch.",
    items: [
      { title: "Summit Key", meta: "Events · Brand and go-to-market", slug: "summit-key" },
      { title: "Spiceworks Cloud Help Desk", meta: "SaaS · Earned media and lifecycle", slug: "spiceworks-cloud-help-desk" },
      { title: "ReadITQuik", meta: "Media · Relaunch, Editor-in-Chief", slug: "readitquik" },
      { title: "Ziff Davis Performance Marketing", meta: "Performance marketing · Brand and website", slug: "zdpm" },
    ] as WorkItem[],
  },
  earlier: {
    heading: "Earlier work (2016 to 2026)",
    intro: "Four years in B2B tech media, and the writing and marketing roles before that.",
    items: [
      { title: "TechDogs", meta: "Media · Interview series, new division", slug: "techdogs" },
      { title: "Ondot Media", meta: "Journalism, then media sales", slug: "ondot-media" },
      { title: "Kings Research", meta: "Senior Content Writer · 2024" },
      { title: "Technology Counter", meta: "Content Writer · 2020 to 2022" },
      { title: "Votre Bespoke", meta: "Marketing, content and social · 2016 to 2020" },
    ] as WorkItem[],
  },
  cta: { heading: "Want the story behind one of these?", link: { label: "Get in touch", href: "/contact/" } } as Cta,
};

export type CaseStudy = {
  slug: string;
  brand: string;
  headline: string;
  role: string;
  years: string;
  situation?: string;
  myRole?: string;
  whatIDid?: string[];
  result?: string[];
  tookFromIt?: string;
  status?: string;
};

/** Labels and links shared by every case study page. */
export const caseStudyLabels = {
  back: "All work",
  situation: "The situation",
  myRole: "My role",
  whatIDid: "What I did",
  result: "The result",
  tookFromIt: "What I took from it",
  status: "Status",
  getInTouch: { label: "Get in touch", href: "/contact/" },
  next: "Next:",
};

/** Order here sets the "Next" link order (the last one wraps to the first). */
export const caseStudies: CaseStudy[] = [
  {
    slug: "summit-key",
    brand: "Summit Key",
    headline: "Launching a B2B events brand from zero",
    role: "Marketing and Brand Strategy Lead",
    years: "2026 to present",
    situation:
      "A new premium B2B technology events business needed a brand, a proposition and a route to market. It had no website and no marketing function.",
    myRole: "The entire marketing function. No designer, no developer, one external design vendor.",
    whatIDid: [
      "Built the brand and the proposition.",
      "Wrote the go-to-market and launch plan.",
      "Wrote every page of the website and ran the build with the design vendor.",
      "Set the SEO, AEO and GEO strategy: keywords, topic clusters and the content plan behind them.",
      "Set up martech, cleared compliance for go-live, and took decisions to leadership as short decision decks.",
    ],
    status: "In progress.",
  },
  {
    slug: "spiceworks-cloud-help-desk",
    brand: "Spiceworks Cloud Help Desk",
    headline: "Earning attention for a help desk product",
    role: "Marketing lead",
    years: "2026 to present",
    situation:
      "Spiceworks Cloud Help Desk is help desk software with free and Premium tiers. My brief: build third-party proof for the product and improve the journey from sign-up to regular use.",
    myRole: "Marketing lead, working with the product team.",
    whatIDid: [
      "Earned media: a programme of editorial reviews, contributed bylines, expert Q&As and podcast guest pitches for product leaders.",
      "Customer advocacy: review-site and video testimonial programmes.",
      "Lifecycle email: a redesign of the onboarding and lifecycle sequences with the product team, plus feature launch emails.",
      "Reach: creator and partnership outreach, paid social testing, and speaker promotion for the SpiceWorld conference.",
    ],
    status: "In progress.",
  },
  {
    slug: "readitquik",
    brand: "ReadITQuik",
    headline: "Relaunching an enterprise tech publication",
    role: "Editor-in-Chief",
    years: "2026 to present",
    situation:
      "ReadITQuik covers enterprise tech, cybersecurity, AI, FinTech, MarTech and HR tech for executive readers. It needed a new identity and a new site.",
    myRole: "Editor-in-Chief. I led the relaunch and I run the editorial operation.",
    whatIDid: [
      "Led the brand refresh and the website relaunch, including the site migration.",
      "Rebuilt the publication around three lines: News, Featured Articles and Thought Leadership.",
      "Opened the publication to contributed bylines and Q&As from senior practitioners.",
      "Own SEO and internal linking, social creative and the media kit for advertisers and partners.",
      "Manage relationships with PR agencies. My rule for them: fast turnaround, facts and quotes left exactly as given.",
    ],
    result: ["Relaunched with a new identity and a new site."],
  },
  {
    slug: "zdpm",
    brand: "Ziff Davis Performance Marketing",
    headline: "Brand and website for a performance marketing business",
    role: "Marketing and Brand Strategy Lead",
    years: "2026 to present",
    situation: "Ziff Davis Performance Marketing is a B2B performance marketing business.",
    myRole: "Lead on brand and website work.",
    whatIDid: ["Leading the brand and website work.", "Wrote the company page content."],
    status: "In progress.",
  },
  {
    slug: "techdogs",
    brand: "TechDogs",
    headline: "A 100K-subscriber interview channel and a new division",
    role: "Lead, Media Relations and Partnerships",
    years: "2024 to 2026",
    situation: "TechDogs is a B2B technology media company.",
    myRole:
      "Lead, Media Relations and Partnerships. Co-host and producer of the Discover Dialogues interview series.",
    whatIDid: [
      "Launched the Thought Leadership and Video Marketing division.",
      "Co-hosted and produced Discover Dialogues, with guests from SAP, Juniper Networks, Intuit, Finastra and Miro.",
      "Built relationships with PR agencies and in-house communications teams to book guests.",
      "Started and owned the sales process for the division.",
      "Trained and mentored the team.",
    ],
    result: [
      "The YouTube channel passed 100K subscribers and earned the Silver Play Button.",
      "One interview passed 100,000 views.",
    ],
  },
  {
    slug: "ondot-media",
    brand: "Ondot Media",
    headline: "Both sides of the table at a B2B tech publisher",
    role: "Tech Journalist, then Media Sales Specialist",
    years: "2022 to 2024",
    situation:
      "Two jobs at one publisher, across six B2B technology publications including EnterpriseTalk and TalkCMO.",
    myRole: "Tech Journalist first, then Media Sales Specialist.",
    whatIDid: [
      "As a journalist: set the content strategy for all six publications and ran executive Q&As, video and audio interviews.",
      "In sales: sold content syndication, thought leadership and advertising packages to B2B technology vendors, through a sales process I started and owned.",
    ],
    tookFromIt:
      "I have been the editor who receives the pitch and the seller who has to close. I write marketing for both.",
  },
];

export const interviews = {
  title: "Interviews",
  headline: "Conversations with the people who run enterprise technology.",
  intro:
    "At TechDogs I co-hosted and produced Discover Dialogues, an interview series with senior technology leaders. These are the episodes I would start with.",
  figures: [
    { value: "100K+", label: "subscribers on the channel" },
    { value: "100,000+", label: "views on a single interview" },
    { value: "5", label: "episodes to start with" },
  ] as Figure[],
  episodes: {
    heading: "Selected episodes",
    intro: "Leaders from Miro, Juniper Networks, SAP, Intuit and Finastra on AI, networks and banking.",
    items: [
      { name: "Tomás Dostal Freire", meta: ["CIO, Miro", "AI-first operating models", "100,000+ views"] },
      { name: "Bob Friday", meta: ["Chief AI Officer, Juniper Networks", "Agentic AI and AIOps"] },
      { name: "Alexandra Begue", meta: ["Global Customer Incubation, SAP", "Innovation before the product exists"] },
      { name: "Justin Stottlemyer", meta: ["Intuit", "Building AI-first organisations"] },
      { name: "Mike Stawchansky", meta: ["Finastra", "Modernising core banking"] },
    ],
  },
  taught: {
    heading: "What hosting taught me",
    statement: "An interview is market research with the record button on.",
    text: "Every episode put me in a room with a buyer of enterprise technology. I heard what they worry about and how they decide. I market to those same people now.",
  },
  cta: { heading: "Booking a host or a guest?", link: { label: "Say hello", href: "/contact/" } } as Cta,
};

export const about = {
  title: "About",
  headline: "Marketer, editor, interviewer.",
  story: {
    heading: "The story",
    paragraphs: [
      "I started in marketing at a menswear label in Pune. I moved into B2B technology as a writer, then into tech media as a journalist, a media seller, and a podcast host and producer.",
      "That mix is why I run marketing the way I do. I have written the story, sold the space and interviewed the buyer. Now I build the brand.",
      "Today I run marketing for four B2B technology brands. I report to a Senior Vice President, present to the Managing Director, and work with external vendors for design and build.",
    ],
  },
  howIWork: {
    heading: "How I work",
    items: [
      {
        title: "Story before channel.",
        text: "If I cannot say why a buyer should care in one sentence, the channel plan can wait.",
      },
      {
        title: "Facts as given.",
        text: "An editor's habit. Quotes, figures and claims go out exactly as they came in.",
      },
      {
        title: "Fewer things, finished.",
        text: "One marketer across four brands has to choose. I pick what matters and ship it.",
      },
      {
        title: "Close to the money.",
        text: "I have owned a marketing budget in every role, and I have built sales processes from scratch.",
      },
    ],
  },
  record: {
    heading: "The record",
    groups: [
      {
        heading: "Experience",
        rows: [
          ["Ziff Davis group", "Marketing and Brand Strategy Lead", "2026 to present"],
          ["ReadITQuik", "Editor-in-Chief", "2026 to present"],
          ["TechDogs", "Lead, Media Relations and Partnerships", "2024 to 2026"],
          ["Kings Research", "Senior Content Writer", "2024"],
          ["Ondot Media", "Tech Journalist, then Media Sales Specialist", "2022 to 2024"],
          ["Technology Counter", "Content Writer", "2020 to 2022"],
          ["Votre Bespoke", "Marketing", "2016 to 2020"],
        ],
      },
      {
        heading: "Education",
        rows: [
          ["DY Patil University", "Executive MBA, Marketing", "2026 to 2028"],
          ["Indira School of Communication", "BA, Communication and Media Studies", "2016"],
        ],
      },
      {
        heading: "Recognition",
        rows: [["YouTube Silver Play Button, with the TechDogs team"]],
      },
    ],
  },
  cta: { heading: "See what that looks like in practice.", link: { label: "The work", href: "/work/" } } as Cta,
};

export const contact = {
  title: "Contact",
  headline: "Say hello.",
  intro: "The fastest way to reach me is LinkedIn.",
  link: { label: "Message me on LinkedIn", href: site.linkedin },
  line: "Based in Pune, India. Working on brands with a North America focus.",
  reasons: {
    heading: "Good reasons to write",
    items: [
      { title: "You are hiring", text: "A marketing leader for a B2B technology brand" },
      { title: "You are booking", text: "A panel, a podcast or a conference session" },
      { title: "You are comparing notes", text: "On running several brands with a small team" },
      { title: "You are pitching", text: "A contributed article or an executive Q&A" },
    ],
  },
};

export const notFound = {
  label: "404",
  headline: "This page missed its deadline.",
  link: { label: "Back to the work", href: "/" },
};

/** Small interface words that are not page copy. */
export const ui = {
  scroll: "Scroll",
  hudPlace: "Pune, India",
  hudCoords: "18.52° N · 73.86° E",
  hudYearLabel: "Est. 2016",
  skip: "Skip to content",
  newTab: "(opens in a new tab)",
};
