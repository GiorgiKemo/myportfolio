// Facts and articles for the public Reachline pages (/reachline/).
// The numbers here must match the App Store listing and Reachline's Terms. Change them in this one place.
const appStoreId = '6832631661';
const listingUrl = `https://apps.apple.com/us/app/reachline/id${appStoreId}`;

export const reachline = {
  name: 'Reachline',
  href: '/reachline/',
  updated: '2026-12-31',
  founderUpdated: '2026-12-31',
  appStoreId,
  listingUrl,
  // Group website traffic for Apple's reporting thresholds. The site tracks each button separately.
  appStoreUrl: `${listingUrl}?pt=129769595&ct=ReachlineWeb&mt=8`,
  price: '4.99',
  minutes: '1,000',
  minIos: '16.4',
  supportUrl: 'https://reachline-api.reachline.workers.dev/support',
  privacyUrl: 'https://reachline-api.reachline.workers.dev/privacy',
  termsUrl: 'https://reachline-api.reachline.workers.dev/terms',
  linkedinUrl: 'https://www.linkedin.com/company/reachline-app/',
  /** Day the competitor prices below were last read from the linked pages. */
  pricesChecked: '31 December 2026',
} as const;

export interface ReachlineArticle {
  slug: string;
  href: string;
  title: string;
  seoTitle: string;
  description: string;
  published: string;
  updated: string;
  readTime: string;
}

const article = (a: Omit<ReachlineArticle, 'href'>): ReachlineArticle => ({ ...a, href: `/reachline/blog/${a.slug}/` });

export const articles: ReachlineArticle[] = [
  article({
    slug: 'skype-alternative-us-calls',
    title: 'How to call US phones after Skype',
    seoTitle: 'Skype Alternatives for Calling US Numbers From Abroad | Reachline',
    description: 'Use any remaining Skype Credit, check what happened to your Skype Number and compare pay-per-minute calls with a monthly US number on iPhone.',
    published: '2026-12-31',
    updated: '2026-12-31',
    readTime: '3 min read',
  }),
  article({
    slug: 'cheaper-quo-alternative',
    title: 'A cheaper Quo alternative if it’s only you',
    seoTitle: 'Cheaper Quo (OpenPhone) Alternative for One Person | Reachline',
    description: 'Compare Quo Starter at $19 per user monthly with Reachline at $4.99 a month in the US. See which fits your calls, texting needs and team size.',
    published: '2026-12-22',
    updated: '2026-12-31',
    readTime: '4 min read',
  }),
  article({
    slug: 'call-us-from-abroad',
    title: 'How to call US numbers from abroad with an iPhone',
    seoTitle: 'How to Call US Numbers From Abroad on iPhone | Reachline',
    description: 'Four ways to call a US phone number from another country, what each one costs, how to dial it, and how people in the US can call you back on a US number.',
    published: '2026-12-22',
    updated: '2026-12-31',
    readTime: '4 min read',
  }),
  article({
    slug: 'second-phone-number-iphone-cost',
    title: 'What a second phone number on iPhone really costs',
    seoTitle: 'Second Phone Number Apps for iPhone: 2026 Prices | Reachline',
    description: 'Monthly prices for Reachline, Hushed, Burner, Quo and Google Voice, checked in December 2026, with the limits that matter before you pay.',
    published: '2026-12-22',
    updated: '2026-12-31',
    readTime: '4 min read',
  }),
];

export const articleBySlug = (slug: string) => {
  const found = articles.find((a) => a.slug === slug);
  if (!found) throw new Error(`No Reachline article called ${slug}`);
  return found;
};

export interface Faq { q: string; a: string }

export const faqs: Faq[] = [
  { q: 'What is Reachline?', a: 'Reachline is an iPhone app that gives you a second US phone number without changing your SIM. You can call the US and Canada over Wi-Fi or mobile data and receive calls and texts on your US number.' },
  { q: 'How much does Reachline cost?', a: `The app is free to download. Your number and calls require Reachline Monthly, which costs $${reachline.price} a month in the US App Store. Apple shows your local price before you subscribe.` },
  { q: 'Do the people I call need Reachline?', a: 'No. You dial their regular US or Canadian phone number. They answer on their usual phone and can call your US number back.' },
  { q: 'Can I answer calls when the app is closed?', a: 'No. Keep Reachline open on your iPhone and connected to the internet to answer incoming calls.' },
  { q: 'How many calling minutes are included?', a: `Incoming and outgoing calls share up to ${reachline.minutes} minutes per calendar month. If you use them all, calling pauses until the first day of the next month (UTC). Reachline charges no overage fees.` },
  { q: 'Can I send texts or receive verification codes?', a: 'Reachline receives texts but can’t send them. Some services don’t send verification codes to internet phone numbers. Delivery of those codes isn’t guaranteed.' },
  { q: 'Can I use it outside the US?', a: 'Yes, over Wi-Fi or mobile data, in the countries where the App Store offers it. It is not offered in Belarus, China, France, Oman, Qatar, Russia or the United Arab Emirates.' },
  { q: 'Which countries can I call?', a: 'The United States and Canada. Other countries, premium numbers and short codes are not supported.' },
  { q: 'Can I choose my number or bring an existing one?', a: 'Reachline assigns a new US number. You can request an area code, but availability varies. You can’t transfer an existing number to Reachline. To ask about moving your Reachline number to another provider, contact support before the number is released.' },
  { q: 'How do I cancel Reachline Monthly?', a: 'Open Settings on your iPhone, tap your name, then Subscriptions. Select Reachline and tap Cancel Subscription at least 24 hours before renewal. Deleting the app or your Reachline account does not cancel Apple billing.' },
  { q: 'What happens to my number if I cancel?', a: 'Reachline holds your number for 30 days after your subscription ends. Subscribe again within that time to keep it. Deleting your account releases the number immediately.' },
  { q: 'Can I call 911?', a: 'No. Reachline can’t call 911 or any other emergency number. Use your iPhone’s own Phone app for that.' },
  { q: 'Is there an Android app?', a: `Not today. Reachline requires an iPhone with iOS ${reachline.minIos} or later.` },
];
