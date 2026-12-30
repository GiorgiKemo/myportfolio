export const site = {
  name: 'Giorgi Kemoklidze',
  short: 'Giorgi',
  url: 'https://giorgi.codes',
  role: 'Web, Mobile & AI Developer',
  location: 'Tbilisi, Georgia',
  timezone: 'Asia/Tbilisi',
  gaId: 'G-5EEHYS9R9T',
  email: 'contact@giorgi.codes',
  phone: '+1 (866) 419-2451',
  links: {
    github: 'https://github.com/GiorgiKemo',
    linkedin: 'https://www.linkedin.com/in/giorgi-kemoklidze-53383b263/',
    upwork: 'https://www.upwork.com/freelancers/giorgikemo',
    x: 'https://x.com/GiorgiKem',
    telegram: 'https://t.me/giorgicodes',
    facebook: 'https://www.facebook.com/61598214929328',
    youtube: 'https://www.youtube.com/@GiorgiCodes',
    whatsapp: 'https://wa.me/18664192451',
  },
  // Kept identical to the previous site so analytics campaigns keep working.
  resourcesHref: '/affiliate/?utm_source=portfolio&utm_medium=owned&utm_campaign=affiliate_hub',
} as const;

export type ServiceGroup = 'review' | 'web' | 'apps' | 'ai3d' | 'care';

export interface ServicePackage {
  /** Stable English name used in analytics (`data-offer`). */
  id: string;
  name: string;
  group: ServiceGroup;
  groupLabel: string;
  price: string;
  priceNote: string;
  bestFor: string;
  description: string;
  deliverables: string[];
  notIncluded: string[];
  priceDrivers: string;
  timeline: string;
  revisions: string;
  clientNeeds: string[];
  nextSteps: string[];
  scopeHref?: string;
}

export const serviceGroups: { id: 'all' | ServiceGroup; label: string }[] = [
  { id: 'all', label: 'All services' },
  { id: 'review', label: 'Page review' },
  { id: 'web', label: 'Websites & stores' },
  { id: 'apps', label: 'Apps & software' },
  { id: 'ai3d', label: 'AI & 3D' },
  { id: 'care', label: 'Care & fixes' },
];

export const services: ServicePackage[] = [
  {
    id: 'Website Review & Fix List',
    name: 'Website Review & Fix List',
    group: 'review',
    groupLabel: 'Review',
    price: '$149',
    priceNote: 'Fixed price · 1 public page',
    bestFor: 'Owners who get visitors but not enough calls, bookings, or inquiries.',
    description: 'I review one page of your website and send a clear list of what is confusing visitors and what to fix first.',
    deliverables: [
      'Notes directly on screenshots of your page (phone and computer)',
      'A ranked list of fixes, starting with the biggest wins',
      'Simple wording and layout suggestions you can hand to anyone',
      'An honest recommendation on the next step (even if that is doing nothing yet)',
    ],
    notIncluded: [
      'Making the code or design changes on your site',
      'Reviewing multiple pages, private member areas, or ad accounts',
      'Any guarantee of more sales, calls, or Google rankings',
      'Legal, privacy, or security certification',
    ],
    priceDrivers: 'Fixed at $149 for one public page or signup flow. Extra pages can be added if quoted first.',
    timeline: '2–3 business days',
    revisions: '1 follow-up Q&A',
    clientNeeds: [
      'The link to the page you want reviewed',
      'One sentence on what you want visitors to do there (call, book, buy, or message)',
      'Any questions or worries you already have',
    ],
    nextSteps: [
      'Send the page link using the form below.',
      'I confirm the page fits and send a simple payment link.',
      'You receive your screenshot notes and fix list in 2–3 business days.',
    ],
    scopeHref: '/offers/conversion-snapshot.html',
  },
  {
    id: 'One-Page Sales Website',
    name: 'One-Page Sales Website',
    group: 'web',
    groupLabel: 'Websites',
    price: '$1,500',
    priceNote: 'Fixed price · standard single page',
    bestFor: 'A single service, product launch, event, or ad campaign that needs one focused page.',
    description: 'A custom-designed, fast single page built to explain your offer clearly and turn visitors into messages or bookings.',
    deliverables: [
      'Custom design built to look sharp on phones, tablets, and computers',
      'Clear sections, strong buttons, and a working contact or booking form',
      'Basic Google search setup and visitor tracking',
      'Full testing and publishing to your domain',
    ],
    notIncluded: [
      'Writing all your text from scratch or paid stock photos',
      'Extra pages, online payments, user logins, or a blog',
      'Domain name and hosting fees (you pay those directly and own them)',
      'Ongoing monthly edits after launch',
    ],
    priceDrivers: 'Extra languages, custom illustrations or 3D, full copywriting, or connecting booking and CRM tools raise the price.',
    timeline: '1–2 weeks',
    revisions: '2 rounds of changes',
    clientNeeds: [
      'What you sell, who it is for, and the main action visitors should take',
      'Your logo, brand colors, photos, and rough text (or bullet points)',
      'Access to your domain when we are ready to go live',
    ],
    nextSteps: [
      'You send a short message about your offer and timeline.',
      'I confirm the exact price and start date, then share a simple layout preview first.',
      'After two rounds of edits and final checks, I put the page live on your domain.',
    ],
  },
  {
    id: 'Business Website',
    name: 'Business Website',
    group: 'web',
    groupLabel: 'Websites',
    price: 'From $2,500',
    priceNote: 'Most 5-page sites: $2,500–$4,500',
    bestFor: 'Local businesses, studios, clinics, contractors, and brands that need several clear pages.',
    description: 'A complete multi-page website that builds trust, explains your services clearly, and makes it easy to contact you.',
    deliverables: [
      'Up to 5 custom pages (for example: Home, About, Services, Work/Gallery, Contact)',
      'Mobile-friendly design, fast loading, and working contact forms',
      'Basic Google search setup (titles, descriptions, map details, sitemap)',
      'Publishing to your domain plus a short handover guide',
    ],
    notIncluded: [
      'More than 5 pages, online store checkout, or private customer accounts',
      'Professional photography, video shoots, or logo design',
      'Writing every page from scratch (I can polish your draft)',
      'Domain, hosting, or paid third-party subscriptions',
    ],
    priceDrivers: 'More pages, extra languages (like Georgian and Russian), booking systems, custom animations, or an easy-to-edit blog raise the price.',
    timeline: '2–4 weeks',
    revisions: '2 rounds of changes',
    clientNeeds: [
      'Your list of pages and services (with prices if you show them)',
      'Your logo, photos, contact details, and any existing text',
      'A quick answer on how you want customers to reach you (call, WhatsApp, form)',
    ],
    nextSteps: [
      'We agree on the exact pages, price, and schedule in writing.',
      'I share a live preview link so you can click through on your own phone.',
      'After your edits and final checks, I launch the site and hand over all accounts.',
    ],
  },
  {
    id: 'Online Store',
    name: 'Online Store',
    group: 'web',
    groupLabel: 'Websites',
    price: 'From $3,000',
    priceNote: 'Starter stores: $3,000–$5,500',
    bestFor: 'Businesses ready to sell physical or digital products online with card payments.',
    description: 'A clean, trustworthy online shop where customers can browse, pay safely by card, and get automatic order emails.',
    deliverables: [
      'Store setup (Shopify, WooCommerce, or custom checkout depending on your needs)',
      'Home, shop, product, cart, and checkout pages styled to match your brand',
      'Setup for up to 25 products, card payments, shipping, and tax settings',
      'Test order from start to finish plus a short guide to add more products',
    ],
    notIncluded: [
      'Product photography, descriptions, or uploading hundreds of products',
      'Paid store apps, monthly platform plans, or payment card fees',
      'Accounting software setup, warehouse syncing, or legal tax advice',
      'Paid ads or ongoing marketing after launch',
    ],
    priceDrivers: 'Large catalogs, product filters, multiple currencies, custom product builders, subscriptions, or connecting stock software raise the price.',
    timeline: '3–5 weeks',
    revisions: '2 rounds of changes',
    clientNeeds: [
      'A list of your products with prices, photos, and options (size, color, etc.)',
      'Your shipping areas, return policy, and tax rules',
      'Your Stripe or store account ready to connect payments',
    ],
    nextSteps: [
      'We pick the simplest store platform for your budget and product count.',
      'I build the shop, add your first products, and run a test order with you.',
      'You get a walkthrough showing how to edit products and process orders.',
    ],
  },
  {
    id: 'Custom Web App or Dashboard',
    name: 'Custom Web App or Dashboard',
    group: 'apps',
    groupLabel: 'Apps & software',
    price: 'From $3,500',
    priceNote: 'Full products with logins & billing: $8,000–$15,000+',
    bestFor: 'Teams replacing messy spreadsheets, or founders launching a new online tool or service.',
    description: 'Custom browser software built around how your business actually works — like a booking tool, client tracker, or team dashboard.',
    deliverables: [
      'Simple plan covering the screens, user actions, and how your data is saved',
      'One focused working workflow or dashboard built for desktop and phone',
      'Login protection and basic admin controls where needed',
      'Testing, launch, and a plain-English handover checklist',
    ],
    notIncluded: [
      'Multiple separate apps or native iPhone/Android apps (see Mobile App below)',
      'Monthly server, database, or email-sending fees paid to providers',
      'Cleaning up messy old spreadsheets or moving thousands of legacy records',
      '24/7 on-call support after handover',
    ],
    priceDrivers: 'User roles and permissions, online subscriptions, connecting outside services (like Stripe or email), AI features, and extra screens push the price up.',
    timeline: '3–8 weeks (bigger products: 2–3 months)',
    revisions: '2 rounds per milestone',
    clientNeeds: [
      'A simple description of the problem you want to solve (or screenshots of today’s sheet)',
      'Who will use it (just you, your staff, or paying customers)',
      'Weekly check-ins to test progress on a private preview link',
    ],
    nextSteps: [
      'We break the idea into a clear first version so you do not overpay on day one.',
      'You get a written plan with fixed milestones, timeline, and cost.',
      'I build in weekly steps you can click and test until launch day.',
    ],
  },
  {
    id: 'Mobile App (iPhone & Android)',
    name: 'Mobile App (iPhone & Android)',
    group: 'apps',
    groupLabel: 'Apps & software',
    price: 'From $6,500',
    priceNote: 'Complex apps: $12,000–$25,000+',
    bestFor: 'Founders and businesses ready to launch an app on the App Store and Google Play.',
    description: 'One shared app built for both iPhone and Android, taken all the way from screen design to store submission.',
    deliverables: [
      'One app codebase that works on both iPhone and Android (React Native or Flutter)',
      '4–6 main screens for your first launch version, designed cleanly for phones',
      'User accounts, saving data online, and basic phone notifications',
      'Help preparing and submitting the app to Apple and Google',
    ],
    notIncluded: [
      'Apple Developer ($99/year) and Google Play ($25 once) account fees',
      'Guarantee of Apple or Google approval timing (they review every app)',
      'A brand-new separate website or full admin panel (can be added)',
      'Ongoing updates after new iPhone or Android versions come out',
    ],
    priceDrivers: 'In-app purchases, live chat, maps, phone calling, offline mode, 3D views, or building a custom back-office dashboard raise the price.',
    timeline: '6–10 weeks',
    revisions: '2 rounds per milestone',
    clientNeeds: [
      'The main job the app must do on day one (skip the nice-to-haves for version 2)',
      'Your app name, logo/icon idea, and text for the store listing',
      'Your own Apple Developer and Google Play accounts (I guide you through setup)',
    ],
    nextSteps: [
      'We narrow down your must-have screens and lock in a clear price.',
      'You test real working builds directly on your own phone as I build.',
      'When ready, I handle the store uploads and guide you through review.',
    ],
  },
  {
    id: 'AI Automation & Chat Assistant',
    name: 'AI Automation & Chat Assistant',
    group: 'ai3d',
    groupLabel: 'AI & 3D',
    price: 'From $1,200',
    priceNote: 'Multi-step systems: $2,500–$6,000+',
    bestFor: 'Small businesses tired of answering the same questions or copying info between apps by hand.',
    description: 'Practical AI helpers and automatic workflows — like a website chat assistant, instant replies, Telegram alerts, or document summaries.',
    deliverables: [
      'One working automation or website chat assistant trained on your own info',
      'Clear rules for what it can answer and when it hands the person to you',
      'Connections to up to 2 tools you already use (email, sheets, CRM, or Telegram)',
      'Testing on real examples plus a plain guide showing how to update its info',
    ],
    notIncluded: [
      'Monthly AI usage fees or automation-tool plans (usually $20–$100/month, paid by you)',
      'Fixing messy or outdated business documents before we start',
      'Replacing human staff for legal, medical, refund, or sensitive decisions',
      'Ongoing monthly tuning after launch (available under Care & Fixes)',
    ],
    priceDrivers: 'Custom PDF/document readers, connecting 3+ apps, WhatsApp or phone systems, or building custom AI features inside your own app raise the price.',
    timeline: '1–3 weeks',
    revisions: '2 rounds of tuning',
    clientNeeds: [
      'The 10–20 questions customers ask most, or the repetitive task you want gone',
      'Up-to-date prices, hours, policies, or sample documents',
      'Access to the accounts/tools we are connecting',
    ],
    nextSteps: [
      'You describe the time-wasting task in plain words.',
      'I confirm what can be automated safely and what it will cost to run each month.',
      'I build it, test tricky questions with you, and turn it on when you are happy.',
    ],
  },
  {
    id: 'Interactive 3D Website or Viewer',
    name: 'Interactive 3D Website or Viewer',
    group: 'ai3d',
    groupLabel: 'AI & 3D',
    price: 'From $3,000',
    priceNote: 'Full customizers or 3D worlds: $6,000–$15,000+',
    bestFor: 'Real estate, architecture, products, and creative brands that want visitors to explore in 3D.',
    description: 'A smooth, interactive 3D scene or product viewer that runs right inside the browser on computers and phones.',
    deliverables: [
      'One interactive 3D hero scene or spin-and-zoom model viewer added to your page',
      'Simple controls (rotate, zoom, clickable spots, or material/color switches)',
      'Speed tuning so phones stay smooth, plus a backup image for older devices',
      'Testing on real screens before going live',
    ],
    notIncluded: [
      'Creating detailed 3D models from scratch (if you do not have them yet)',
      'Building a full multi-page website around the viewer (can be combined)',
      'Virtual reality headsets or downloadable video-game builds',
      'Hosting or large file storage costs if traffic is very high',
    ],
    priceDrivers: 'If you need 3D models made or cleaned up, multiple rooms/scenes, live unit availability, color/part switchers, or a full scrollable 3D site, the price goes up.',
    timeline: '2–5 weeks',
    revisions: '2 rounds of changes',
    clientNeeds: [
      'Your existing 3D model files (or photos/plans if we need to quote modeling)',
      'Examples of the look, mood, or colors you like',
      'The website page where the 3D scene will live',
    ],
    nextSteps: [
      'You share your model (or idea) and where it should appear.',
      'I check file quality and mobile speed, then quote the exact build.',
      'I send a live browser preview you can drag and test before launch.',
    ],
  },
  {
    id: 'Website Care & Small Fixes',
    name: 'Website Care & Small Fixes',
    group: 'care',
    groupLabel: 'Care',
    price: 'From $190/mo',
    priceNote: 'Cancel anytime · one-off fixes quoted first',
    bestFor: 'Business owners who want one reliable person keeping their site safe, fast, and updated.',
    description: 'Monthly peace of mind: backups, updates, speed checks, and small text or layout edits handled for you.',
    deliverables: [
      'Regular updates, backups, and uptime checks (plus broken-form checks)',
      'Up to 2 hours each month for small edits, new text, or minor bug fixes',
      'Speed and basic Google search health check once a month',
      'A short monthly email showing what was checked and updated',
    ],
    notIncluded: [
      'Building big new pages, stores, or features (quoted separately first)',
      'Paid plugins, hosting renewals, or domain bills',
      '24/7 emergency phone support',
      'Unused monthly hours do not carry over to the next month',
    ],
    priceDrivers: 'Online stores, custom apps, AI assistants, urgent same-day fixes, or needing more than 2 hours of edits per month raise the monthly price.',
    timeline: 'Ongoing (start within 3 days)',
    revisions: 'Included within monthly hours',
    clientNeeds: [
      'Your website address and login access (stored securely)',
      'A quick list of any current problems or edits waiting to be done',
      'One person on your side to approve bigger changes',
    ],
    nextSteps: [
      'Send your website link and what kind of help you need.',
      'I do a quick first check and confirm if the $190/mo plan fits (or quote a one-off fix).',
      'Work starts right away with no long-term contract.',
    ],
  },
];
