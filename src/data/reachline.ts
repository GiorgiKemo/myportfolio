// Facts and articles for the public Reachline pages (/reachline/).
// The numbers here must match the App Store listing and Reachline's Terms. Change them in this one place.
export const reachline = {
  name: 'Reachline',
  href: '/reachline/',
  appStoreId: '6832631661',
  appStoreUrl: 'https://apps.apple.com/us/app/reachline/id6832631661',
  price: '4.99',
  minutes: '1,000',
  minIos: '16.4',
  supportUrl: 'https://reachline-api.reachline.workers.dev/support',
  privacyUrl: 'https://reachline-api.reachline.workers.dev/privacy',
  termsUrl: 'https://reachline-api.reachline.workers.dev/terms',
  linkedinUrl: 'https://www.linkedin.com/company/reachline-app/',
  /** Day the competitor prices below were last read from the linked pages. */
  pricesChecked: '22 December 2026',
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
    slug: 'cheaper-quo-alternative',
    title: 'A cheaper Quo alternative if it’s only you',
    seoTitle: 'Cheaper Quo (OpenPhone) Alternative for One Person | Reachline',
    description: 'Quo costs $19 a month, or $15 a month paid yearly. Reachline gives one person a US number and US and Canada calls for $4.99 a month. See what you give up.',
    published: '2026-12-22',
    updated: '2026-12-22',
    readTime: '4 min read',
  }),
  article({
    slug: 'call-us-from-abroad',
    title: 'How to call US numbers from abroad with an iPhone',
    seoTitle: 'How to Call US Numbers From Abroad on iPhone | Reachline',
    description: 'Four ways to call a US phone number from another country, what each one costs, how to dial it, and how people in the US can call you back on a US number.',
    published: '2026-12-22',
    updated: '2026-12-22',
    readTime: '4 min read',
  }),
  article({
    slug: 'second-phone-number-iphone-cost',
    title: 'What a second phone number on iPhone really costs',
    seoTitle: 'Second Phone Number Apps for iPhone: 2026 Prices | Reachline',
    description: 'Monthly prices for Reachline, Hushed, Burner, Quo and Google Voice, checked in December 2026, with the limits that matter before you pay.',
    published: '2026-12-22',
    updated: '2026-12-22',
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
  { q: 'What is Reachline?', a: 'Reachline is an iPhone app that gives you your own US phone number. You use it to call numbers in the US and Canada, answer calls and receive texts, next to the number you already have.' },
  { q: 'How much does it cost?', a: 'The app is free to download. The number and calls come with Reachline Monthly, which is $4.99 a month in the US App Store. Apple shows the price for your country before you buy.' },
  { q: 'Is there a limit on calls?', a: 'Yes. You get up to 1,000 minutes a month, counting incoming and outgoing calls together. If you reach the limit, calling stops until the 1st of the next month. You are never charged extra.' },
  { q: 'Can I send texts?', a: 'Not yet. Your number receives texts today. Sending texts is planned once phone-company approval is finished.' },
  { q: 'Can I use it outside the US?', a: 'Yes, over Wi-Fi or mobile data, in the countries where the App Store offers it. It is not offered in Belarus, China, France, Oman, Qatar, Russia or the United Arab Emirates.' },
  { q: 'Which countries can I call?', a: 'The United States and Canada. Other countries, premium numbers and short codes are not supported.' },
  { q: 'Can I pick my area code?', a: 'You can ask for one. If a number is free there, you get it. If not, you get a number nearby or somewhere else in the US.' },
  { q: 'What happens to my number if I cancel?', a: 'We hold it for 30 days. Subscribe again in that time and you keep the same number. After that it is released.' },
  { q: 'Can I call 911?', a: 'No. Reachline can’t call 911 or any other emergency number. Use your iPhone’s own Phone app for that.' },
  { q: 'Is there an Android app?', a: 'Not today. Reachline is an iPhone app and needs iOS 16.4 or later.' },
];
