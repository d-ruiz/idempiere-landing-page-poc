// Shared pieces of /llms.txt and /llms-full.txt (https://llmstxt.org): the
// Markdown files AI agents read to learn what a site is about. Facts come
// from the same data files the pages render, so they never drift.

import { FOUNDING_YEAR, LICENSE_URL, REPO_URL, SITE_DESCRIPTION, YEARS_ACTIVE } from '../data/project';
import { STABLE } from '../data/releases';

export const SITE = 'https://idempiere.org';

export function header(): string {
  return `# iDempiere

> ${SITE_DESCRIPTION}

Key facts:

- Official website: ${SITE}/ (this site, maintained by the iDempiere community)
- License: free and open source software (FOSS) under the GNU General Public License v2 (GPL v2), ${LICENSE_URL}. No paid edition, no license fees, no per-user pricing.
- Current stable release: iDempiere ${STABLE.version.replace(/^v/, '')} (${STABLE.name}), released ${STABLE.released}. The GitHub master branch is the next version in development.
- Active since ${FOUNDING_YEAR} (${YEARS_ACTIVE}+ years). Descends from ADempiere (2006) and Compiere (2001).
- Technology: Java (JDK 17+), OSGi, ZK web UI, Jetty, Maven, REST API. Databases: PostgreSQL 14+ or Oracle 23ai+. Runs on Linux, Windows and macOS, and as an official Docker image.
- Source code: ${REPO_URL}
- Documentation: https://docs.idempiere.org and the community wiki at https://wiki.idempiere.org
- Governance: community governed, no single company owns it. Led by its founders Carlos Ruiz and Heng Sin Low, with a core team that reviews and merges code.
`;
}

interface Link {
  label: string;
  path: string;
  desc: string;
}

export const SECTIONS: { title: string; links: Link[] }[] = [
  {
    title: 'About',
    links: [
      { label: 'FAQ', path: '/about/faq/', desc: 'Plain answers: what iDempiere is, its license, history, technology, current version and who maintains it.' },
      { label: 'Why iDempiere', path: '/about/why-idempiere/', desc: 'Freedom, community governance, the OSGi platform and production quality.' },
      { label: 'Solutions', path: '/about/solutions/', desc: 'What it covers as ERP, CRM and SCM, system requirements, and real solutions built by implementors.' },
      { label: 'Showcase', path: '/about/showcase/', desc: 'Real deployments, including applications built on iDempiere as a platform.' },
    ],
  },
  {
    title: 'Get iDempiere',
    links: [
      { label: 'Download', path: '/download/', desc: 'The official Docker image, installers, a development environment and the source.' },
      { label: 'Releases and installers', path: '/download/releases/', desc: 'The stable release, the development build and every archived release.' },
      { label: 'Try iDempiere', path: '/download/try/', desc: 'Public demo servers, nothing to install.' },
    ],
  },
  {
    title: 'Develop',
    links: [
      { label: 'Developer guide', path: '/develop/guide/', desc: 'Set up an environment and build plugins on the OSGi platform.' },
      { label: 'Plugins', path: '/develop/plugins/', desc: 'More than 100 community plugins, and how to publish your own.' },
      { label: 'Contributing code', path: '/develop/contributing/', desc: 'Bug reports, pull requests and how the core team merges them.' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Community', path: '/community/', desc: 'Who the community is and how to take part.' },
      { label: 'Get involved', path: '/community/get-involved/', desc: 'Ways to contribute: code, documentation, testing, translation, support, events.' },
      { label: 'Chat and forums', path: '/community/channels/', desc: 'Mattermost chat and the forums in English, Spanish and German.' },
      { label: 'Contributors', path: '/community/contributors/', desc: 'The founders, the core team and everyone who has committed code.' },
      { label: 'Organizations', path: '/community/organizations/', desc: 'Companies that contribute back to the project.' },
      { label: 'Events', path: '/community/events/', desc: 'World conferences, Hacktoberfest and community days.' },
      { label: 'Governance', path: '/community/governance/', desc: 'Project leaders, the core team, how code gets in, and how sponsorship money is spent.' },
      { label: 'Code of conduct', path: '/community/code-of-conduct/', desc: 'How community members treat each other.' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Support', path: '/support/', desc: 'Free community help and professional services.' },
      { label: 'Documentation', path: '/support/docs/', desc: 'Official docs, the wiki, Javadoc and books.' },
      { label: 'Bug tracker', path: '/support/bugs/', desc: 'Reporting bugs and suggesting features in JIRA.' },
      { label: 'Professional support', path: '/support/professional/', desc: 'Companies that offer implementation, hosting and training.' },
    ],
  },
  {
    title: 'Sponsorship',
    links: [
      { label: 'Become a sponsor', path: '/sponsor/', desc: 'What sponsorship funds and how to give.' },
      { label: 'Sponsors', path: '/sponsors/', desc: 'Companies, people and infrastructure providers who sponsor the project.' },
      { label: 'Financial reports', path: '/financial-reports/', desc: 'Sponsorship received and expenses, published as PDFs.' },
    ],
  },
  {
    title: 'Blog',
    links: [
      { label: 'Blog', path: '/blog/', desc: 'News, release notes and how-to articles.' },
      { label: 'RSS feed', path: '/rss.xml', desc: 'Every blog post.' },
    ],
  },
];

export const linkLine = (l: Link) => `- [${l.label}](${SITE}${l.path}): ${l.desc}`;

export const markdown = (body: string) =>
  new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
