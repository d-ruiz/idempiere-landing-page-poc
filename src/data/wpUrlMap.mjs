// Where every page of the old WordPress site lives now. Single source of truth
// for old → new URLs: the blog importer rewrites in-post links with it, and the
// redirects in astro.config.mjs are generated from it.
//
// Keys are old paths without a trailing slash. Some targets are not built yet
// (see the migration plan); they resolve once their page exists.

/** Anchor id of an implementor on /about/solutions (mirrors slug() there). */
const solutionsAnchor = (name) =>
  `/about/solutions#sol-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`;

/** @type {Record<string, string>} */
export const WP_PAGE_MAP = {
  // The WordPress feed, so existing subscriptions and aggregators keep working.
  '/feed': '/rss.xml',
  '/comments/feed': '/rss.xml',

  // About
  '/about': '/about/why-idempiere',
  '/faq': '/about/faq',
  '/for-companies': '/about/why-idempiere',
  '/for-implementers': '/about/why-idempiere',
  '/features': '/about/solutions', // scope, platforms, requirements live there
  '/solutions': '/about/solutions',
  '/showcase': '/about/showcase',
  '/logilite-technologies-top-maker-in-idempiere': solutionsAnchor('Logilite'),
  '/s-piere-solutions-major-maker-in-idempiere': solutionsAnchor('S-Piere Technology Consultancy WLL'),
  '/tgi-solutions-top-maker-in-idempiere': solutionsAnchor('TGI – Techniques Gestion Informatique'),
  '/zuelling-idempiere': solutionsAnchor('Zuellig Industrial'),

  // Community
  '/community': '/community',
  '/social': '/community/channels',
  '/forums': '/community/channels',
  '/contributors': '/community/contributors',
  '/founders': '/community/contributors',
  '/hall-of-fame': '/community/contributors',
  '/organizations': '/community/organizations',
  '/makeidempiere': '/community/get-involved',
  '/contribute-to-idempiere': '/community/get-involved',

  // Develop
  '/for-developers': '/develop/guide',
  '/plugins': '/develop/plugins',
  '/source-code': '/develop/contributing',

  // Download
  '/download': '/download',
  '/get-idempiere': '/download',
  '/downloadold': '/download',
  '/releases': '/download/releases',
  '/test-sites': '/download/try',

  // Support
  '/documentation': '/support/docs',
  '/support': '/support/bugs',

  // Sponsorship. The project says "sponsor", not "donate" (2026-12-18).
  // /sponsors and /financial-reports are real pages again, at their old paths.
  '/donate': '/sponsor',
  // '/short-donate' is a real page (the iDempiere dashboard widget): never redirect it.
  // Not WordPress paths: where this site had them before the rename. Already
  // linked from outside, so they keep redirecting.
  '/donate/sponsors': '/sponsors',
  '/donate/financial-reports': '/financial-reports',

  // Blog
  '/blog': '/blog/',
  '/news': '/blog/',
};
