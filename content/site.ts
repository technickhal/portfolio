/**
 * Every word on the site lives in this file. Edit copy here only.
 * Rule: no em dashes anywhere.
 */

export const site = {
  name: "Nikhil Sonawane",
  title: "Nikhil Sonawane · Brand and growth marketing leader",
  description:
    "Brand and growth marketing leader across B2B and B2C. I take brands to market and build the demand behind them: positioning, launch, go-to-market, lead and demand generation. Currently leading four B2B technology brands in the Ziff Davis group.",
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
    headline: "I build brands and the demand behind them.",
    credentials: [
      "Marketing and Brand Strategy Lead, Ziff Davis group",
      "Editor-in-Chief, ReadITQuik",
      "Previously TechDogs, Ondot Media, Votre Bespoke",
    ],
    brandTypes: ["SaaS help desk", "Premium events", "Enterprise tech media", "Performance marketing", "Fashion retail"],
    footnote: "Ten years building brands and pipeline, B2B and B2C.",
  },
  figures: [
    { value: "4", label: "B2B technology brands led at once" },
    { value: "150K+", label: "YouTube subscribers built at TechDogs" },
    { value: "10", label: "years building brands, B2B and B2C" },
  ] as Figure[],
  whatIDo: {
    heading: "Where I move the needle",
    items: [
      {
        title: "Launch.",
        text: "Positioning, brand, go-to-market plan and website for a business entering its market for the first time.",
      },
      {
        title: "Relaunch.",
        text: "Repositioning, rebrands, site rebuilds and lifecycle redesigns for brands that have outgrown their first version.",
      },
      {
        title: "Build demand.",
        text: "Lead and demand generation, earned media, SEO and AEO, and content that build pipeline for sales.",
      },
    ],
  },
  featured: {
    heading: "Featured work",
    intro: "Three brands, three growth problems: a launch from zero, a repositioning and an audience at scale.",
    items: [
      { title: "Summit Key", meta: "Events · Brand and go-to-market", slug: "summit-key" },
      { title: "ReadITQuik", meta: "Media · Relaunch, Editor-in-Chief", slug: "readitquik" },
      { title: "TechDogs", meta: "Media · Interview series, new division", slug: "techdogs" },
    ] as WorkItem[],
    link: { label: "All work", href: "/work/" },
  },
  podcasts: {
    heading: "Discover Dialogues",
    intro: "The interview series I co-hosted, produced and sold at TechDogs, with leaders who buy and build enterprise technology.",
    link: { label: "All interviews", href: "/interviews/" },
    label: "Selected episodes",
    previous: "Previous episode",
    next: "Next episode",
    pause: "Pause rotation",
    play: "Play rotation",
    goTo: "Show episode",
  },
  editor: {
    heading: "Why buyers listen",
    statement: "I have sold to consumers at an exhibition stand and to enterprise vendors on a sales call.",
    text: "I started by building a fashion brand from scratch, then spent four years in B2B tech media as a journalist, a media seller and a podcast host. I know what makes a buyer act, and every brand I build starts from that.",
    link: { label: "More about me", href: "/about/" },
  },
  cta: { heading: "Hiring for brand and growth?", link: { label: "Let's talk", href: "/contact/" } } as Cta,
};

export const work = {
  title: "Work",
  headline: "Brands built from the brief up.",
  intro:
    "Ten years, one thread: building brands and the pipeline behind them, in B2B and B2C. The first four are the brands I lead today. The rest are the roles that built the playbook.",
  current: {
    heading: "Brands I lead (2026 to present)",
    intro: "Four B2B technology brands. I own positioning, go-to-market, content, SEO and PR, from first brief to launch.",
    items: [
      { title: "Summit Key", meta: "Events · Brand and go-to-market", slug: "summit-key" },
      { title: "Spiceworks Cloud Help Desk", meta: "SaaS · Earned media and lifecycle", slug: "spiceworks-cloud-help-desk" },
      { title: "ReadITQuik", meta: "Media · Relaunch, Editor-in-Chief", slug: "readitquik" },
      { title: "Ziff Davis Performance Marketing", meta: "Performance marketing · Brand and website", slug: "zdpm" },
    ] as WorkItem[],
  },
  earlier: {
    heading: "Earlier work (2016 to 2026)",
    intro: "Four years in B2B tech media on the editorial and sales side, and before that, a consumer fashion brand I built from scratch.",
    items: [
      { title: "TechDogs", meta: "Media · Interview series, new division", slug: "techdogs" },
      { title: "Ondot Media", meta: "Journalism, then media sales", slug: "ondot-media" },
      { title: "Kings Research", meta: "Senior Content Writer · 2024" },
      { title: "Technology Counter", meta: "Content Writer · 2020 to 2022" },
      { title: "Votre Bespoke, Black & White, Neha Mhaske Couture", meta: "B2C fashion · Built the brand from scratch · 2016 to 2020" },
    ] as WorkItem[],
  },
  cta: { heading: "Want the strategy behind one of these?", link: { label: "Let's talk", href: "/contact/" } } as Cta,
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
  situation: "The challenge",
  myRole: "My remit",
  whatIDid: "The strategy",
  result: "The impact",
  tookFromIt: "The edge it gave me",
  status: "Where it stands",
  getInTouch: { label: "Get in touch", href: "/contact/" },
  next: "Next:",
};

/** Order here sets the "Next" link order (the last one wraps to the first). */
export const caseStudies: CaseStudy[] = [
  {
    slug: "summit-key",
    brand: "Summit Key",
    headline: "Taking a premium B2B events brand from zero to market",
    role: "Marketing and Brand Strategy Lead",
    years: "2026 to present",
    situation:
      "A new premium B2B technology events business had to win attention in its market. It had no brand, no proposition, no website and no marketing function.",
    myRole: "The entire marketing function. No designer, no developer, one external design vendor.",
    whatIDid: [
      "Positioned the business and built the brand and proposition around it.",
      "Wrote the go-to-market and launch plan.",
      "Wrote every page of the website and ran the build with the design vendor.",
      "Set the search strategy across SEO, AEO and GEO: keywords, topic clusters and the content plan behind them.",
      "Set up martech, cleared compliance for go-live, and kept leadership moving with short decision decks.",
    ],
    status: "In progress.",
  },
  {
    slug: "spiceworks-cloud-help-desk",
    brand: "Spiceworks Cloud Help Desk",
    headline: "Building third-party proof for a help desk product",
    role: "Marketing lead",
    years: "2026 to present",
    situation:
      "Spiceworks Cloud Help Desk is help desk software with free and Premium tiers. The challenge: make buyers trust it before they try it, then turn sign-ups into regular users.",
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
    headline: "Repositioning an enterprise tech publication for executive readers",
    role: "Editor-in-Chief",
    years: "2026 to present",
    situation:
      "ReadITQuik covers enterprise tech, cybersecurity, AI, FinTech, MarTech and HR tech for executive readers. It needed a new identity and a new site to compete for that audience.",
    myRole: "Editor-in-Chief. I led the relaunch and I run the editorial operation.",
    whatIDid: [
      "Led the brand refresh and the website relaunch, including the site migration.",
      "Repositioned the publication around three lines: News, Featured Articles and Thought Leadership.",
      "Opened the publication to contributed bylines and Q&As from senior practitioners.",
      "Own SEO and internal linking, social creative and the media kit that sells the audience to advertisers and partners.",
      "Manage relationships with PR agencies, with a promise of fast turnaround and quotes published exactly as given.",
    ],
    result: ["Relaunched with a new identity and a new site."],
  },
  {
    slug: "zdpm",
    brand: "Ziff Davis Performance Marketing",
    headline: "Defining the brand of a performance marketing business",
    role: "Marketing and Brand Strategy Lead",
    years: "2026 to present",
    situation: "Ziff Davis Performance Marketing is a B2B performance marketing business that needed a brand and a website to match.",
    myRole: "Lead on brand and website work.",
    whatIDid: ["Leading the brand and website work.", "Wrote the company page content."],
    status: "In progress.",
  },
  {
    slug: "techdogs",
    brand: "TechDogs",
    headline: "Building a video division from scratch and scaling it past 150K subscribers",
    role: "Lead, Media Relations and Partnerships",
    years: "2024 to 2026",
    situation: "TechDogs is a B2B technology media company. It had no video production department and no thought leadership business to sell.",
    myRole:
      "Lead, Media Relations and Partnerships. Co-host and producer of the Discover Dialogues interview series.",
    whatIDid: [
      "Started the video production department and ran it end to end: identifying the ICP, coordinating production and delivering every finished piece.",
      "Launched the Thought Leadership and Video Marketing division.",
      "Co-hosted, produced and sold Discover Dialogues, with guests from SAP, Juniper Networks, Intuit, Finastra and Miro.",
      "Built relationships with PR agencies and in-house communications teams to book guests.",
      "Built and owned the sales process that took the division to market.",
      "Trained and mentored the team.",
    ],
    result: [
      "Built a sales pipeline of USD 12K to 15K per quarter for the division.",
      "Scaled the YouTube channel past 150K subscribers. It earned the Silver Play Button along the way.",
      "One interview passed 100,000 views.",
    ],
  },
  {
    slug: "ondot-media",
    brand: "Ondot Media",
    headline: "Learning the B2B buyer from both sides of the table",
    role: "Tech Journalist, then Media Sales Specialist",
    years: "2022 to 2024",
    situation:
      "Two jobs at one publisher, across six B2B technology publications including EnterpriseTalk and TalkCMO.",
    myRole: "Tech Journalist first, then Media Sales Specialist.",
    whatIDid: [
      "As a journalist: set the content strategy for all six publications and ran executive Q&As, video and audio interviews.",
      "In sales: sold content syndication, thought leadership and advertising packages to B2B technology vendors, through a sales process I started and owned.",
    ],
    result: ["Generated a sales pipeline of USD 10K to 12K per quarter."],
    tookFromIt:
      "I have been the editor who receives the pitch and the seller who has to close. My marketing is built to land with both.",
  },
];

export const interviews = {
  title: "Interviews",
  headline: "Conversations with the people who run enterprise technology.",
  intro:
    "At TechDogs I co-hosted and produced Discover Dialogues, an interview series with senior technology leaders. These are the episodes I would start with.",
  figures: [
    { value: "150K+", label: "subscribers on the channel" },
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
    heading: "Buyer insight, on the record",
    statement: "Every interview was market research with the record button on.",
    text: "Every episode put me in a room with a buyer of enterprise technology. I heard what they worry about and how they decide. I build brands for those same people now.",
  },
  cta: { heading: "Booking a host or a guest?", link: { label: "Say hello", href: "/contact/" } } as Cta,
};

export const about = {
  title: "About",
  headline: "A brand builder across B2B and B2C.",
  story: {
    heading: "The story",
    paragraphs: [
      "I started in B2C, building a fashion brand from scratch: menswear, womenswear, bespoke corporate and retail clothing. I made the lookbooks, worked with models, ran social media, showcased at exhibitions, generated the sales leads and managed a pipeline of INR 3 to 5 lakh a month. Then I moved into B2B technology as a writer, and into tech media as a journalist, a media seller, and a podcast host and producer.",
      "Through agency partners, I have also worked on lead and demand generation for enterprise SaaS vendors including SAP, Microsoft and Google.",
      "That mix is my edge. I have sold to consumers and to enterprise vendors, written the story, sold the space and interviewed the buyer. Now I build the brand and the demand behind it.",
      "Today I lead marketing for four B2B technology brands. I report to a Senior Vice President, present to the Managing Director, and work with external vendors for design and build.",
    ],
  },
  howIWork: {
    heading: "How I work",
    items: [
      {
        title: "Positioning before channel.",
        text: "If I cannot say why a buyer should care in one sentence, the channel plan can wait.",
      },
      {
        title: "Claims that hold up.",
        text: "Every quote, figure and claim I put out can be checked. Credibility is a brand asset.",
      },
      {
        title: "Fit the process, then improve it.",
        text: "I have worked alongside product teams, sales teams, design vendors and leadership across six companies. I learn how a team ships before I change anything.",
      },
      {
        title: "Close to revenue.",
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
          ["Votre Bespoke, Black & White, Neha Mhaske Couture", "Studio and Marketing Manager", "2016 to 2020"],
        ],
      },
      {
        heading: "Education",
        rows: [
          ["DY Patil University", "Executive MBA, Marketing", "2026 to 2028"],
          ["Sikkim Manipal University", "BA, Journalism & Mass Communication", "2016"],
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
  headline: "Let's talk brand and growth.",
  intro: "The fastest way to reach me is LinkedIn.",
  link: { label: "Message me on LinkedIn", href: site.linkedin },
  line: "Based in Pune, India. Working on brands with a North America focus.",
  reasons: {
    heading: "Good reasons to write",
    items: [
      { title: "You are hiring", text: "A brand and growth leader who can slot into your team and your process, B2B or B2C" },
      { title: "You are booking", text: "A panel, a podcast or a conference session" },
      { title: "You have a launch coming", text: "And need a senior marketer for a launch or a relaunch, full-time or on contract" },
      { title: "You are pitching", text: "A contributed article or an executive Q&A" },
    ],
  },
};

export const notFound = {
  label: "404",
  headline: "This page did not make the launch.",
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
