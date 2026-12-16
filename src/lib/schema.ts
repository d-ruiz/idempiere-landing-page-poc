// schema.org structured data (JSON-LD). Search engines and AI crawlers read
// it to tell what the site is about: that iDempiere is free software, under
// which license, which version is current, and who publishes it. Every value
// comes from the same data the visible pages render, so the two never drift.

import { socialLinks } from '../data/navLinks';
import { STABLE } from '../data/releases';
import { REPO_URL, LICENSE_URL, SITE_DESCRIPTION } from '../data/project';
import { ERP_FEATURES } from '../data/features';

export type JsonLd = Record<string, unknown>;

const SITE = 'https://idempiere.org';
const abs = (path: string) => new URL(path, SITE).toString();

export const ORG_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;
export const SOFTWARE_ID = `${SITE}/#software`;

/** The project and the site. Emitted on every page by Base.astro. */
export function siteGraph(): JsonLd[] {
  return [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'iDempiere',
      url: `${SITE}/`,
      logo: { '@type': 'ImageObject', url: abs('/icon-512.png'), width: 512, height: 512 },
      description: 'The worldwide open source community that develops and maintains iDempiere.',
      sameAs: socialLinks.map((s) => s.href),
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: 'iDempiere',
      url: `${SITE}/`,
      inLanguage: 'en',
      publisher: { '@id': ORG_ID },
    },
  ];
}

/** iDempiere itself, as an application and as source code. For the homepage. */
export function softwareGraph(): JsonLd[] {
  return [
    {
      '@type': 'SoftwareApplication',
      '@id': SOFTWARE_ID,
      name: 'iDempiere',
      description: SITE_DESCRIPTION,
      url: `${SITE}/`,
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'ERP, CRM and SCM',
      keywords:
        'free ERP, open source ERP, FOSS ERP, open source CRM, open source SCM, open source accounting, MRP, low-code platform, OSGi',
      featureList: ERP_FEATURES,
      operatingSystem: 'Linux, Windows, macOS',
      softwareVersion: `${STABLE.version.replace(/^v/, '')} ${STABLE.name}`,
      datePublished: STABLE.released,
      downloadUrl: abs('/download/'),
      installUrl: abs('/download/releases/'),
      license: LICENSE_URL,
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': ORG_ID },
      softwareHelp: { '@type': 'CreativeWork', url: 'https://docs.idempiere.org' },
    },
    {
      '@type': 'SoftwareSourceCode',
      name: 'iDempiere source code',
      codeRepository: REPO_URL,
      programmingLanguage: 'Java',
      runtimePlatform: 'Java 17+, OSGi (Eclipse Equinox)',
      license: LICENSE_URL,
      targetProduct: { '@id': SOFTWARE_ID },
    },
  ];
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbs(crumbs: Crumb[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

// Section landing pages that exist, so a breadcrumb never links to a 404.
// /about and /develop have no index page and are left out of the trail.
const SECTIONS: Record<string, string> = {
  blog: 'Blog',
  community: 'Community',
  donate: 'Donate',
  download: 'Get iDempiere',
  support: 'Support',
};

/** Home > section (when it has its own page) > this page. */
export function pageCrumbs(pathname: string, name: string): Crumb[] {
  const crumbs: Crumb[] = [{ name: 'Home', path: '/' }];
  const section = pathname.split('/').filter(Boolean)[0];
  const sectionPath = `/${section}/`;
  if (section && SECTIONS[section] && pathname !== sectionPath && pathname !== `/${section}`) {
    crumbs.push({ name: SECTIONS[section], path: sectionPath });
  }
  crumbs.push({ name, path: pathname });
  return crumbs;
}

export interface ArticleInfo {
  headline: string;
  description: string;
  path: string;
  published: Date;
  modified?: Date;
  author?: string;
  image?: string;
  section?: string;
  tags?: string[];
}

export function blogPosting(a: ArticleInfo): JsonLd {
  return {
    '@type': 'BlogPosting',
    headline: a.headline,
    description: a.description,
    url: abs(a.path),
    mainEntityOfPage: abs(a.path),
    datePublished: a.published.toISOString(),
    dateModified: (a.modified ?? a.published).toISOString(),
    ...(a.author && { author: { '@type': 'Person', name: a.author } }),
    ...(a.image && { image: abs(a.image) }),
    ...(a.section && { articleSection: a.section }),
    ...(a.tags?.length && { keywords: a.tags.join(', ') }),
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': WEBSITE_ID },
  };
}

export function faqPage(items: { question: string; answer: string }[]): JsonLd {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.answer },
    })),
  };
}
