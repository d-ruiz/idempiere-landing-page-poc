// Frequently asked questions, for /about/faq, its FAQPage structured data and
// /llms-full.txt. Written for people and for the search engines and AI models
// that answer "what is iDempiere?" on the project's behalf, so every answer is
// plain, self-contained and checkable.
//
// Sources: facts already published on this site (each answer links the page
// it comes from) and, behind those, the old idempiere.org pages, the
// docs.idempiere.org install prerequisites and the GitHub repo. Never add a
// claim that is not on one of them. Versions and years come from data files,
// never literals.

import { FOUNDING_YEAR, LICENSE_URL } from './project';
import { STABLE, ARCHIVE } from './releases';

export interface Faq {
  /** Anchor id on /about/faq. Keep stable: AI answers and other sites link to it. */
  id: string;
  question: string;
  /**
   * One or more paragraphs of plain text. Links are written `[text](href)`
   * (internal hrefs end in `/`): rendered as links on the page, as `<a>` in the
   * FAQPage answer text and as Markdown links in /llms-full.txt, so search
   * engines and AI crawlers see them too. Use the helpers below, never the raw
   * strings.
   */
  answer: string[];
  source: { label: string; href: string };
}

const released = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
  .format(new Date(STABLE.released));
const firstRelease = Math.min(
  ...ARCHIVE.map((r) => (r.date ? Number(r.date.slice(0, 4)) : Infinity)),
);

const DOCS_URL = 'https://docs.idempiere.org/';
const WIKI_URL = 'https://wiki.idempiere.org/';

const PREREQUISITES_URL =
  'https://docs.idempiere.org/docs/basic-installation/installing-for-execution/install-prerequisites';

export const FAQS: Faq[] = [
  {
    id: 'what-is-idempiere',
    question: 'What is iDempiere?',
    answer: [
      'iDempiere is a free, open source ERP, CRM and SCM system. It covers accounting, sales, purchasing, inventory, manufacturing and customer management in one application, and works out of the box.',
      'It is also an OSGi platform for building your own enterprise applications. Some companies use it as the foundation for software that has nothing to do with ERP.',
      `A worldwide community of developers, implementors and users has maintained it since ${FOUNDING_YEAR}.`,
    ],
    source: { label: 'Why iDempiere', href: '/about/why-idempiere/' },
  },
  {
    id: 'is-it-free',
    question: 'Is iDempiere really free?',
    answer: [
      'Yes. iDempiere is free and open source software (FOSS), licensed under the GNU General Public License version 2 (GPL v2). There are no license fees, no paid edition with features held back, and no per-user pricing. You can give access to as many users as you need.',
      'You can self-host it on your own servers or run it in any cloud, and your data stays in your own database. Companies around it earn their living from services such as implementation, hosting and training, not from selling the software.',
    ],
    source: { label: 'The license (GPL v2)', href: LICENSE_URL },
  },
  {
    id: 'one-edition',
    question: 'Is there a paid or enterprise edition of iDempiere?',
    answer: [
      'No. Some open source ERP systems are open core: a free community edition, plus a paid edition that keeps some features back. iDempiere has one edition, and all of it is released under GPL v2. There are no license fees and no per-user fees, and every feature the project builds is available to everyone. Running an ERP still takes setup, training and support, which you can do yourself or get from an experienced implementor (see below).',
    ],
    source: { label: 'The license (GPL v2)', href: LICENSE_URL },
  },
  {
    id: 'running-costs',
    question: 'Does "no license fees" mean iDempiere costs nothing to run?',
    answer: [
      'Not quite. The software is free to use, change and share. Hosting, configuration, data migration, training and ongoing support cost either your own time or money paid to someone else. Many companies do part of it themselves and hire help for the rest.',
    ],
    source: { label: 'The license (GPL v2)', href: LICENSE_URL },
  },
  {
    id: 'professional-support',
    question: 'Can I get professional support?',
    answer: [
      'Yes. Many companies around the world offer iDempiere services. We recommend starting with our [top makers](/support/professional/), the companies that contribute most to the project.',
    ],
    source: { label: 'Professional support', href: '/support/professional/' },
  },
  {
    id: 'selling-products',
    question: 'Can companies sell their own products built on iDempiere?',
    answer: [
      "Yes. GPL v2 allows it. Implementors often add their own extensions, support and maintenance (backported fixes, for example) and sell that under their own brand. These are the implementor's products. They are not editions of iDempiere, and the iDempiere project itself has no paid edition.",
    ],
    source: { label: 'The license (GPL v2)', href: LICENSE_URL },
  },
  {
    id: 'compiere-adempiere',
    question: 'How is iDempiere related to Compiere and ADempiere?',
    answer: [
      'They share a code base. Compiere was an open source ERP first released in 2001. When Compiere moved toward closing its source in 2006, its community continued the code as ADempiere.',
      `In ${FOUNDING_YEAR}, Carlos Ruiz and Heng Sin Low founded iDempiere from ADempiere to make deep architectural changes. The defining one was moving it onto OSGi, which made plugins possible. iDempiere has been developed as its own project ever since.`,
    ],
    source: { label: 'The founders', href: '/community/contributors/' },
  },
  {
    id: 'technology',
    question: 'What technology is iDempiere built on?',
    answer: [
      'iDempiere is written in Java and runs on the OSGi module system. Its web interface is built with ZK, it runs on Jetty, and it is built with Maven. A REST API is available.',
      'Screens, tables and processes are defined in its Application Dictionary instead of being written by hand, and new functionality is added as OSGi plugins without changing the core.',
    ],
    source: { label: 'Developer guide', href: '/develop/guide/' },
  },
  {
    id: 'requirements',
    question: 'Which databases and operating systems does iDempiere support?',
    answer: [
      'iDempiere runs on PostgreSQL 14 or later and on Oracle 23ai or later. The server runs on Linux, Windows and macOS with a JDK 17 or later. There is also an official Docker image.',
    ],
    source: { label: 'Install prerequisites', href: PREREQUISITES_URL },
  },
  {
    id: 'current-version',
    question: 'What is the current version of iDempiere?',
    answer: [
      `The current stable release is iDempiere ${STABLE.version.replace(/^v/, '')} (${STABLE.name}), released in ${released}. Installers are rebuilt daily from its release branch, so they include the latest fixes.`,
      `Every version has its own release branch on GitHub, and the master branch is the next version in development. A new major version has come out about once a year since the first release in ${firstRelease}. Before each release only bug fixes are merged, and the community runs Testing Days against the release candidate.`,
    ],
    source: { label: 'Releases and installers', href: '/download/releases/' },
  },
  {
    id: 'features',
    question: 'What does iDempiere cover out of the box?',
    answer: [
      'ERP: accounting with multiple sets of books, sales, purchasing, inventory, manufacturing and projects. CRM: customers, opportunities, the sales pipeline and service requests, in the same database as the orders and invoices they relate to. SCM: purchasing, warehouses and replenishment across organizations and locations.',
      'One instance can run several companies (multi-tenant), several organizations and several currencies. More than 100 community plugins add more, such as payroll, localizations for specific countries, and themes.',
    ],
    source: { label: 'What it covers', href: '/about/solutions/' },
  },
  {
    id: 'platform',
    question: 'Can I build applications that are not ERP on iDempiere?',
    answer: [
      'Yes. iDempiere is also a low-code platform for enterprise applications. Windows defined in its Application Dictionary come with the non-functional requirements already handled, so you build them in minutes instead of writing them from scratch. Your own business logic goes into OSGi plugins.',
    ],
    source: { label: 'Showcase', href: '/about/showcase/' },
  },
  {
    id: 'who-maintains-it',
    question: 'Who develops and maintains iDempiere?',
    answer: [
      'A worldwide community. No single company owns iDempiere. Its two founders, Carlos Ruiz and Heng Sin Low, lead the project and can veto decisions that go against its values.',
      'A core team reviews and merges code. Membership is earned by contributing good code and being a good member of the community over time. Anyone can open a pull request, and anyone can review one.',
    ],
    source: { label: 'Governance', href: '/community/governance/' },
  },
  {
    id: 'help',
    question: 'Where can I get help with iDempiere?',
    answer: [
      `Free help from the community is available in the forums, in English, Spanish and German, and in the Mattermost chat. The official documentation is at [docs.idempiere.org](${DOCS_URL}), and the community wiki is at [wiki.idempiere.org](${WIKI_URL}).`,
      'For paid implementation, hosting or training, see [professional support](/support/professional/).',
    ],
    source: { label: 'Support', href: '/support/' },
  },
  {
    id: 'try-it',
    question: 'How can I try iDempiere?',
    answer: [
      'Public demo servers run the latest stable release and the development build in your browser, with nothing to install. To install it yourself, the official Docker image is the simplest way. Installers for Linux, Windows and macOS and the full source code are also available.',
    ],
    source: { label: 'Try iDempiere', href: '/download/try/' },
  },
  {
    id: 'funding',
    question: 'How is iDempiere funded?',
    answer: [
      'Through sponsorship. Sponsors fund continued development, with a share going to the core team each month, as well as hosting and test servers, and presence at conferences and events. The project publishes its financial reports.',
    ],
    source: { label: 'Become a sponsor', href: '/sponsor/' },
  },
];

// Answer paragraphs, split into text and links. The site URL makes internal
// links absolute where the output leaves the site (JSON-LD, llms-full.txt).
export type AnswerPart = { text: string; href?: string };
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function answerParts(paragraph: string): AnswerPart[] {
  const parts: AnswerPart[] = [];
  let last = 0;
  for (const m of paragraph.matchAll(LINK)) {
    if (m.index > last) parts.push({ text: paragraph.slice(last, m.index) });
    parts.push({ text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < paragraph.length) parts.push({ text: paragraph.slice(last) });
  if (parts.some((p) => !p.href && /\]\(/.test(p.text))) {
    throw new Error(`Malformed link in FAQ answer: ${paragraph}`);
  }
  return parts;
}

const absolute = (href: string, site: string) => (href.startsWith('http') ? href : `${site}${href}`);
const escapeHtml = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** FAQPage answer text: paragraphs as `<p>`, links as `<a>` (Google allows both). */
export function answerHtml(answer: string[], site: string): string {
  return answer
    .map((p) => `<p>${answerParts(p)
      .map((x) => (x.href ? `<a href="${escapeHtml(absolute(x.href, site))}">${escapeHtml(x.text)}</a>` : escapeHtml(x.text)))
      .join('')}</p>`)
    .join('');
}

/** Markdown for /llms-full.txt, with absolute link URLs. */
export function answerMarkdown(answer: string[], site: string): string {
  return answer
    .map((p) => answerParts(p).map((x) => (x.href ? `[${x.text}](${absolute(x.href, site)})` : x.text)).join(''))
    .join('\n\n');
}
