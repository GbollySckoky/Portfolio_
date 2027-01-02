export const siteUrl = 'https://iamgbolahan.netlify.app'

// Used by vite.config.ts to build each page's HTML and the sitemap,
// and by PageMeta to update the tags when visitors move between pages.
export const pages = [
  {
    path: '/',
    title: 'Gbolahan Coker - Full-Stack Developer',
    description:
      'Full-stack developer in Lagos, Nigeria, building web products with React, Next.js, TypeScript, and Node.js. See my work on Healthmate, Shaaré, and more.',
  },
  {
    path: '/projects',
    title: 'Projects | Gbolahan Coker, Full-Stack Developer',
    description:
      'Websites and web apps Gbolahan Coker has helped build, including the Healthmate telemedicine platform, Shaaré’s cleaning service booking, and MI86.',
  },
  {
    path: '/about',
    title: 'About | Gbolahan Coker, Full-Stack Developer',
    description:
      'Meet Gbolahan Coker, a software developer in Lagos, Nigeria, who builds web and mobile apps with React, Next.js, React Native, Node.js, and NestJS.',
  },
  {
    path: '/experience',
    title: 'Experience | Gbolahan Coker, Full-Stack Developer',
    description:
      'Gbolahan Coker’s work at Shaaré and Intrapair, from online payments and multi-step booking forms to reusable React components.',
  },
  {
    path: '/blog',
    title: 'Blog | Gbolahan Coker, Full-Stack Developer',
    description: 'Articles by Gbolahan Coker, including the story behind the Healthmate telemedicine platform.',
  },
]

export type Page = (typeof pages)[number]

// The tags that differ from page to page, as [selector, attribute, value].
export const pageTags = ({ path, title, description }: Page): [string, string, string][] => [
  ['link[rel="canonical"]', 'href', siteUrl + path],
  ['meta[name="title"]', 'content', title],
  ['meta[name="description"]', 'content', description],
  ['meta[property="og:url"]', 'content', siteUrl + path],
  ['meta[property="og:title"]', 'content', title],
  ['meta[property="og:description"]', 'content', description],
  ['meta[name="twitter:url"]', 'content', siteUrl + path],
  ['meta[name="twitter:title"]', 'content', title],
  ['meta[name="twitter:description"]', 'content', description],
]
