// Generated from the previous site's guides (scratchpad extract script). Edit freely.
// Order matches the Field Guide library. `updated`/`priority` come from the previous sitemap.xml.
export type GuideTopic = 'web' | 'ai' | 'biz' | 'creative' | 'family' | 'career';

export interface GuideSummary {
  slug: string;
  /** Root-relative URL, e.g. /affiliate/hosting-checklist.html */
  href: string;
  /** Short card title used in the library. */
  title: string;
  /** Full <title> of the guide page. */
  seoTitle: string;
  /** Meta description. */
  description: string;
  /** One-line library blurb. */
  blurb: string;
  /** Breadcrumb category, e.g. "Websites & hosting". */
  category: string;
  /** Short library label, e.g. "Hosting". */
  label: string;
  topic: GuideTopic;
  /** Library filter topics. */
  cats: GuideTopic[];
  icon: string;
  format: string;
  readTime: string;
  /** ISO date (sitemap lastmod). */
  updated: string;
  /** Sitemap priority. */
  priority: number;
  isNew: boolean;
  /** Has an interactive calculator. */
  interactive: boolean;
  /** Affiliate program on the page, if any. */
  partner: string | null;
}

export const hub = {
  href: '/affiliate/',
  title: 'The Field Guide',
  updated: '2026-09-29',
  priority: 0.9,
} as const;

export const guides: GuideSummary[] = [
  {
    slug: "verpex-hosting-review",
    href: "/affiliate/verpex-hosting-review.html",
    title: "Verpex hosting review: plans, renewal prices & who it fits",
    seoTitle: "Verpex Hosting Review 2026: Plans, Renewal Prices & Who It Fits | Giorgi Codes",
    description: "An honest Verpex hosting review: Bronze, Silver and Gold plans compared, prices after year one, what is included, who it fits and who should skip it. Includes a plan picker and 3-year cost calculator.",
    blurb: "Plan picker and a 3-year cost calculator using real renewal prices, not intro deals.",
    category: "Websites & hosting",
    label: "Hosting",
    topic: "web",
    cats: [
      "web"
    ],
    icon: "🖥️",
    format: "In-depth review",
    readTime: "4 min read",
    updated: "2026-09-29",
    priority: 0.9,
    isNew: true,
    interactive: true,
    partner: "verpex"
  },
  {
    slug: "onehomeschool-review",
    href: "/affiliate/onehomeschool-review.html",
    title: "OneHomeschool: a planner for the books you already own",
    seoTitle: "OneHomeschool Review: Homeschool Planner for Your Own Curriculum (Plans & Prices) | Giorgi Codes",
    description: "What OneHomeschool does, what each plan costs by number of kids, and how to check if your books are supported. Daily lesson plans, attendance and report records, plus a plan picker.",
    blurb: "What it does, plan prices by number of kids, and how to check if your books are supported.",
    category: "Families",
    label: "Homeschool",
    topic: "family",
    cats: [
      "family"
    ],
    icon: "📚",
    format: "Guide + plan picker",
    readTime: "4 min read",
    updated: "2026-09-29",
    priority: 0.9,
    isNew: true,
    interactive: true,
    partner: "onehomeschool"
  },
  {
    slug: "sitemind-cost-calculator",
    href: "/affiliate/sitemind-cost-calculator.html",
    title: "SiteMind cost calculator: which plan fits your visitors?",
    seoTitle: "SiteMind Cost Calculator: Which Plan Fits Your Website Visitors? | Giorgi Codes",
    description: "Estimate how many AI chats your website may get, which SiteMind plan fits (Starter, Growth, Pro), what it costs monthly or yearly, and how many inquiries cover the cost.",
    blurb: "Turn monthly visitors into estimated chats, the right plan, and how many inquiries pay for it.",
    category: "AI assistants",
    label: "AI · Calculator",
    topic: "ai",
    cats: [
      "ai",
      "biz"
    ],
    icon: "🧮",
    format: "Interactive calculator",
    readTime: "3 min read",
    updated: "2026-09-29",
    priority: 0.9,
    isNew: true,
    interactive: true,
    partner: "sitemind"
  },
  {
    slug: "hosting-checklist",
    href: "/affiliate/hosting-checklist.html",
    title: "Compare web hosting without missing year-two prices",
    seoTitle: "Web hosting comparison checklist | Giorgi Codes",
    description: "A simple hosting checklist covering setup, backups, support, moving your site later, and the real price after year one.",
    blurb: "Setup, backups, support, moving later, and the second-year price.",
    category: "Websites & hosting",
    label: "Hosting",
    topic: "web",
    cats: [
      "web"
    ],
    icon: "🧾",
    format: "Checklist · 5 steps",
    readTime: "3 min read",
    updated: "2026-09-29",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: "verpex"
  },
  {
    slug: "sitemind-review",
    href: "/affiliate/sitemind-review.html",
    title: "An honest SiteMind review before you subscribe",
    seoTitle: "SiteMind review for small business | Giorgi Codes",
    description: "An honest SiteMind review for small businesses: what it does, current pricing, who it fits, and what to check before starting the trial.",
    blurb: "What it does, current pricing, who it fits and what to check before the trial.",
    category: "AI assistants",
    label: "AI",
    topic: "ai",
    cats: [
      "ai"
    ],
    icon: "⭐",
    format: "In-depth review",
    readTime: "3 min read",
    updated: "2026-09-29",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: "sitemind"
  },
  {
    slug: "sitemind-pricing-plans-checklist",
    href: "/affiliate/sitemind-pricing-plans-checklist.html",
    title: "Compare SiteMind plans before you subscribe",
    seoTitle: "SiteMind pricing and plans | Giorgi Codes",
    description: "A practical SiteMind pricing comparison covering plans, trial terms, usage limits, setup, and the questions to check before subscribing.",
    blurb: "Plans, trial terms and usage limits side by side.",
    category: "AI assistants",
    label: "AI",
    topic: "ai",
    cats: [
      "ai"
    ],
    icon: "💳",
    format: "Checklist · 5 steps",
    readTime: "3 min read",
    updated: "2026-09-29",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: "sitemind"
  },
  {
    slug: "assistant-fit-calculator",
    href: "/affiliate/assistant-fit-calculator.html",
    title: "Estimate which AI website chat plan you need",
    seoTitle: "AI website chat fit calculator | Giorgi Codes",
    description: "Estimate which SiteMind plan might fit your monthly visitor questions and number of websites.",
    blurb: "Match your monthly questions and website count to a plan.",
    category: "AI assistants",
    label: "AI · Calculator",
    topic: "ai",
    cats: [
      "ai"
    ],
    icon: "📐",
    format: "Interactive calculator",
    readTime: "3 min read",
    updated: "2026-09-29",
    priority: 0.6,
    isNew: false,
    interactive: true,
    partner: "sitemind"
  },
  {
    slug: "ai-website-assistant-checklist",
    href: "/affiliate/ai-website-assistant-checklist.html",
    title: "Choose an AI chat helper safely",
    seoTitle: "AI website chat checklist | Giorgi Codes",
    description: "A simple checklist for picking an AI website chat helper without missing what it can read, privacy, review, price, or who owns it.",
    blurb: "What it reads, privacy, human help, price, and ownership.",
    category: "AI assistants",
    label: "AI",
    topic: "ai",
    cats: [
      "ai"
    ],
    icon: "✅",
    format: "Checklist · 6 steps",
    readTime: "3 min read",
    updated: "2026-09-10",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: "sitemind"
  },
  {
    slug: "ai-website-assistant-vs-live-chat-checklist",
    href: "/affiliate/ai-website-assistant-vs-live-chat-checklist.html",
    title: "AI chat helper vs real-person live chat",
    seoTitle: "AI chat helper vs live chat | Giorgi Codes",
    description: "A simple checklist comparing an AI chat helper and real-person live chat: answers, passing tricky questions to a person, privacy, and cost.",
    blurb: "When AI is enough, when a person is better, privacy, and cost.",
    category: "AI assistants",
    label: "AI",
    topic: "ai",
    cats: [
      "ai"
    ],
    icon: "💬",
    format: "Checklist · 6 steps",
    readTime: "3 min read",
    updated: "2026-09-10",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: "sitemind"
  },
  {
    slug: "ai-receptionist-vs-website-assistant",
    href: "/affiliate/ai-receptionist-vs-website-assistant.html",
    title: "Phone receptionist or website assistant?",
    seoTitle: "AI receptionist vs website assistant | Giorgi Codes",
    description: "A practical comparison of AI receptionists for phone calls and AI website assistants for visitor questions, with a transparent SiteMind fit path.",
    blurb: "Which kind of AI help fits where your customers actually ask.",
    category: "AI assistants",
    label: "AI",
    topic: "ai",
    cats: [
      "ai",
      "biz"
    ],
    icon: "📞",
    format: "Comparison",
    readTime: "3 min read",
    updated: "2026-09-10",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: "sitemind"
  },
  {
    slug: "sitemind-website-ai-audit",
    href: "/affiliate/sitemind-website-ai-audit.html",
    title: "Run a 10-step check before adding AI chat",
    seoTitle: "10-step AI website chat check | Giorgi Codes",
    description: "Ten quick checks before adding an AI chat helper: accuracy of your pages, privacy, passing to a person, plan fit, and owning your account.",
    blurb: "Page quality, privacy, reaching a person, and plan fit before a trial.",
    category: "AI assistants",
    label: "AI",
    topic: "ai",
    cats: [
      "ai"
    ],
    icon: "🔍",
    format: "Checklist · 10 steps",
    readTime: "3 min read",
    updated: "2026-09-10",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: "sitemind"
  },
  {
    slug: "ai-website-assistant-for-small-business",
    href: "/affiliate/ai-website-assistant-for-small-business.html",
    title: "Choose an AI assistant for a small business",
    seoTitle: "AI website assistant for small business | Giorgi Codes",
    description: "A practical checklist for choosing an AI website assistant for a small business, including source quality, privacy, handoff, ownership, and cost.",
    blurb: "A practical checklist for owners with no tech team.",
    category: "Small business",
    label: "Small business",
    topic: "biz",
    cats: [
      "ai",
      "biz"
    ],
    icon: "🏪",
    format: "Checklist · 7 steps",
    readTime: "3 min read",
    updated: "2026-09-10",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: "sitemind"
  },
  {
    slug: "sitemind-for-web-agencies",
    href: "/affiliate/sitemind-for-web-agencies.html",
    title: "Add an AI chat helper to client websites",
    seoTitle: "SiteMind for web designers and agencies | Giorgi Codes",
    description: "A plain guide for web designers and agencies deciding whether to recommend or set up an AI chat helper for clients.",
    blurb: "For designers and agencies deciding whether to recommend or manage it.",
    category: "Small business",
    label: "Agency",
    topic: "biz",
    cats: [
      "ai",
      "biz"
    ],
    icon: "🏢",
    format: "Checklist · 5 steps",
    readTime: "3 min read",
    updated: "2026-09-10",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: "sitemind"
  },
  {
    slug: "sitemind-agency-reseller-pilot",
    href: "/affiliate/sitemind-agency-reseller-pilot.html",
    title: "Test an AI chat helper on one client site first",
    seoTitle: "One-site AI chat test plan for agencies | Giorgi Codes",
    description: "A careful test plan for offering a website AI chat helper as part of ongoing website care.",
    blurb: "How to safely include an AI chat helper in monthly site care.",
    category: "Small business",
    label: "Agency",
    topic: "biz",
    cats: [
      "ai",
      "biz"
    ],
    icon: "🧪",
    format: "Checklist · 5 steps",
    readTime: "3 min read",
    updated: "2026-09-10",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: "sitemind"
  },
  {
    slug: "ai-website-builder-checklist",
    href: "/affiliate/ai-website-builder-checklist.html",
    title: "Compare AI website builders (and who owns your site)",
    seoTitle: "AI website builder checklist | Giorgi Codes",
    description: "A simple checklist for comparing AI website builders: who owns the site, contact forms, Google search, moving away later, and real yearly cost.",
    blurb: "Forms, Google search, moving away, ease of use, and real yearly cost.",
    category: "Websites & hosting",
    label: "Websites",
    topic: "web",
    cats: [
      "web",
      "ai"
    ],
    icon: "🪄",
    format: "Checklist · 6 steps",
    readTime: "3 min read",
    updated: "2026-09-29",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: "sitemind"
  },
  {
    slug: "ai-website-builder-for-small-business",
    href: "/affiliate/ai-website-builder-for-small-business.html",
    title: "Choose an AI website builder for a small business",
    seoTitle: "AI website builder for small business | Giorgi Codes",
    description: "A plain guide to picking an AI website builder for a small business: ownership, forms, Google search, support, connecting tools, and total cost.",
    blurb: "Ownership, support, connecting tools, and total cost.",
    category: "Small business",
    label: "Small business",
    topic: "biz",
    cats: [
      "web",
      "biz"
    ],
    icon: "🧱",
    format: "Checklist · 6 steps",
    readTime: "3 min read",
    updated: "2026-09-29",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: null
  },
  {
    slug: "webflow-vs-custom-react-checklist",
    href: "/affiliate/webflow-vs-custom-react-checklist.html",
    title: "Webflow vs a custom-built website",
    seoTitle: "Webflow vs custom-built website checklist | Giorgi Codes",
    description: "A simple checklist comparing Webflow with a custom-coded React website: who edits it, hosting, Google search, moving away, and total cost.",
    blurb: "Editing, hosting, Google search, and who owns what.",
    category: "Websites & hosting",
    label: "Websites",
    topic: "web",
    cats: [
      "web"
    ],
    icon: "⚖️",
    format: "Checklist · 8 steps",
    readTime: "3 min read",
    updated: "2026-09-29",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: null
  },
  {
    slug: "no-code-landing-page-checklist",
    href: "/affiliate/no-code-landing-page-checklist.html",
    title: "Plan a simple one-page site before you build",
    seoTitle: "Simple landing page checklist | Giorgi Codes",
    description: "A plain checklist for planning a one-page website without forgetting the offer, real proof, working forms, tracking, or account ownership.",
    blurb: "Your offer, proof, forms, tracking, and ownership.",
    category: "Websites & hosting",
    label: "Websites",
    topic: "web",
    cats: [
      "web"
    ],
    icon: "🚀",
    format: "Checklist · 5 steps",
    readTime: "3 min read",
    updated: "2026-09-29",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: "sitemind"
  },
  {
    slug: "wordpress-woocommerce-checklist",
    href: "/affiliate/wordpress-woocommerce-checklist.html",
    title: "Plan a WordPress or WooCommerce launch",
    seoTitle: "WordPress and WooCommerce launch checklist | Giorgi Codes",
    description: "A practical pre-launch checklist for choosing and operating WordPress or WooCommerce tools.",
    blurb: "Pre-launch checks for choosing and running your store.",
    category: "Websites & hosting",
    label: "Commerce",
    topic: "web",
    cats: [
      "web",
      "biz"
    ],
    icon: "🛒",
    format: "Checklist · 5 steps",
    readTime: "3 min read",
    updated: "2026-09-29",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: null
  },
  {
    slug: "website-maintenance-support-small-business",
    href: "/affiliate/website-maintenance-support-small-business.html",
    title: "Keep a small-business website healthy after launch",
    seoTitle: "Website care and support for small business | Giorgi Codes",
    description: "Simple website care for small businesses: fixes, moving hosts, speed, Google search, visitor tracking, text updates, and owning your accounts.",
    blurb: "Fixes, moving hosts, speed, Google search, and text updates.",
    category: "Small business",
    label: "Services",
    topic: "biz",
    cats: [
      "web",
      "biz"
    ],
    icon: "🛠️",
    format: "Checklist · 6 steps",
    readTime: "3 min read",
    updated: "2026-09-09",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: null
  },
  {
    slug: "hubspot-free-vs-starter-small-business",
    href: "/affiliate/hubspot-free-vs-starter-small-business.html",
    title: "HubSpot free vs paid plans",
    seoTitle: "HubSpot free vs paid plans for small business | Giorgi Codes",
    description: "A simple checklist comparing HubSpot's free tools and paid plans: how many staff need logins, limits, owning your contacts, and when paying makes sense.",
    blurb: "Team logins, limits, and when paying is actually worth it.",
    category: "Small business",
    label: "Small business",
    topic: "biz",
    cats: [
      "biz"
    ],
    icon: "📇",
    format: "Checklist · 7 steps",
    readTime: "3 min read",
    updated: "2026-09-29",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: null
  },
  {
    slug: "creator-video-workflow",
    href: "/affiliate/creator-video-workflow.html",
    title: "Build a repeatable short-video routine",
    seoTitle: "Short-video routine checklist | Giorgi Codes",
    description: "A simple routine for recording, adding captions, checking, saving, and posting short videos every week.",
    blurb: "Record, caption, check, save, and post.",
    category: "Creators",
    label: "Creator",
    topic: "creative",
    cats: [
      "creative"
    ],
    icon: "🎬",
    format: "Checklist · 5 steps",
    readTime: "3 min read",
    updated: "2026-09-29",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: null
  },
  {
    slug: "mubert-music-licensing-checklist",
    href: "/affiliate/mubert-music-licensing-checklist.html",
    title: "Check music rights before posting videos that earn money",
    seoTitle: "Music rights checklist for videos | Giorgi Codes",
    description: "A simple checklist for picking safe background music for YouTube videos, podcasts, ads, and client work.",
    blurb: "Pick safe background music for videos, podcasts, and client work.",
    category: "Creators",
    label: "Rights",
    topic: "creative",
    cats: [
      "creative"
    ],
    icon: "🎵",
    format: "Checklist · 6 steps",
    readTime: "3 min read",
    updated: "2026-09-10",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: null
  },
  {
    slug: "envato-elements-affiliate-guide",
    href: "/affiliate/envato-elements-affiliate-guide.html",
    title: "Decide if a creative asset subscription is worth it",
    seoTitle: "Envato Elements guide | Giorgi Codes",
    description: "A plain guide to deciding if an Envato Elements templates, photos, and music subscription pays off for your work.",
    blurb: "When an Envato Elements subscription is actually worth paying for.",
    category: "Creators",
    label: "Creative",
    topic: "creative",
    cats: [
      "creative"
    ],
    icon: "🎨",
    format: "Checklist · 5 steps",
    readTime: "3 min read",
    updated: "2026-09-29",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: null
  },
  {
    slug: "family-reading-resource-checklist",
    href: "/affiliate/family-reading-resource-checklist.html",
    title: "Choose family reading resources thoughtfully",
    seoTitle: "Family reading resource checklist | Giorgi Codes",
    description: "A calm checklist for comparing personalized and early-learning reading resources for families, caregivers, and educators.",
    blurb: "Personalized and early-learning books for families and teachers.",
    category: "Families",
    label: "Reading",
    topic: "family",
    cats: [
      "family",
      "creative"
    ],
    icon: "📖",
    format: "Checklist · 5 steps",
    readTime: "3 min read",
    updated: "2026-09-29",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: null
  },
  {
    slug: "resumeats-concierge-checklist",
    href: "/affiliate/resumeats-concierge-checklist.html",
    title: "Choose the right level of resume help",
    seoTitle: "Resume help checklist | Giorgi Codes",
    description: "A simple checklist for picking between editing your own resume with ResumeATS, a $99 one-job cleanup, or broader professional resume help.",
    blurb: "Do it yourself, a $99 one-job cleanup, or a full rewrite.",
    category: "Job seekers",
    label: "Career",
    topic: "career",
    cats: [
      "career"
    ],
    icon: "📄",
    format: "Checklist · 5 steps",
    readTime: "3 min read",
    updated: "2026-09-09",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: null
  },
  {
    slug: "resumeble-vs-resumeats-checklist",
    href: "/affiliate/resumeble-vs-resumeats-checklist.html",
    title: "One-job resume cleanup vs full resume writing",
    seoTitle: "One-job resume cleanup vs full resume writing | Giorgi Codes",
    description: "A plain comparison of a focused $99 one-job resume cleanup and broader professional resume-writing help.",
    blurb: "One-job cleanup compared with full professional writing.",
    category: "Job seekers",
    label: "Career",
    topic: "career",
    cats: [
      "career"
    ],
    icon: "🎯",
    format: "Checklist · 6 steps",
    readTime: "3 min read",
    updated: "2026-09-10",
    priority: 0.6,
    isNew: false,
    interactive: false,
    partner: null
  }
];

export const topics: { id: GuideTopic; label: string; icon: string }[] = [
  { id: 'web', label: 'Websites', icon: '🌐' },
  { id: 'ai', label: 'AI', icon: '🤖' },
  { id: 'biz', label: 'Small business', icon: '🏪' },
  { id: 'creative', label: 'Creative', icon: '🎬' },
  { id: 'family', label: 'Family', icon: '📚' },
  { id: 'career', label: 'Career', icon: '💼' },
];

/** Guides featured on the hub / home page (sitemap priority 0.9). */
export const featuredGuides = guides.filter((g) => g.priority >= 0.9);
