// Ways to contribute. Shared by the homepage (ContributeDonate.astro shows the
// short HOMEPAGE_PATHS) and /community/get-involved (the full AREAS list).
//
// Source: https://idempiere.org/makeidempiere/ (checked 2026-11-28). Links are
// the ones that page uses; prefer docs.idempiere.org where it covers the same
// topic. Only link Mattermost channels the official site names (support,
// documentation, marketing): the Mattermost app answers any path, so an
// unnamed channel cannot be verified.

export interface Link {
  label: string;
  href: string;
}

export const MATTERMOST = 'https://mattermost.idempiere.org/idempiere/';
export const MM_SUPPORT = 'https://mattermost.idempiere.org/idempiere/channels/support';
export const MM_DOCS = 'https://mattermost.idempiere.org/idempiere/channels/documentation';
export const MM_MARKETING = 'https://mattermost.idempiere.org/idempiere/channels/marketing';
export const FORUM = 'https://groups.google.com/g/idempiere';
export const MARKETING_FORUM = 'https://groups.google.com/g/idempiere-marketing';
export const JIRA = 'https://idempiere.atlassian.net/secure/Dashboard.jspa?selectPageId=10000';
export const BUG_GUIDE = 'https://wiki.idempiere.org/en/Bug_Reporting_Guidelines';
export const PLUGIN_GUIDELINES = 'https://wiki.idempiere.org/en/Plugin_Guidelines';
export const TRANSLATIONS = 'https://wiki.idempiere.org/w-en/index.php?title=Translations';
export const CONTRIBUTING_MD = 'https://github.com/idempiere/idempiere/blob/master/CONTRIBUTING.md';
export const DOCS_CONTRIBUTING_CORE = 'https://docs.idempiere.org/docs/basic-development/contributing-to-core';
export const DOCS_PLUGIN_DEV = 'https://docs.idempiere.org/docs/basic-development/plugin-development';
export const DOCS_AVAILABLE_PLUGINS = 'https://docs.idempiere.org/docs/available-plugins';

// ─── Homepage: five routes in, one link each ─────────────────────────
export interface ContributionPath {
  title: string;
  desc: string;
  ctaLabel: string;
  href: string;
}

export const HOMEPAGE_PATHS: ContributionPath[] = [
  {
    title: 'Code and plugins',
    desc: 'Fix bugs, build plugins, or ship new features in Java. All experience levels are welcome, from a first pull request to a shipped plugin.',
    ctaLabel: 'Browse open issues',
    href: JIRA,
  },
  {
    title: 'Documentation',
    desc: 'Keep the wiki and developer docs accurate for the next person who needs them. No code required.',
    ctaLabel: 'Join the docs channel',
    href: MM_DOCS,
  },
  {
    title: 'Testing and bug triage',
    desc: 'Try new features before release, confirm bugs, and help maintainers reproduce issues faster.',
    ctaLabel: 'Read the bug reporting guide',
    href: BUG_GUIDE,
  },
  {
    title: 'Community support',
    desc: 'Answer a question in the forum or chat. It is one of the easiest ways to start contributing today.',
    ctaLabel: 'Visit the support forum',
    href: FORUM,
  },
  {
    title: 'Translation, design, and events',
    desc: 'Translate the interface into your language, improve the UI, or organize a local meetup.',
    ctaLabel: 'See all the ways to help',
    href: '/community/get-involved',
  },
];

// ─── /community/get-involved: every area, with its real links ────────
export interface Area {
  id: string;
  title: string;
  who: string;
  desc: string;
  links: Link[];
}

export const AREAS: Area[] = [
  {
    id: 'code',
    title: 'Code',
    who: 'Java developers, any level',
    desc: 'Fix bugs, build features, and review changes with the core team. A good first step is to pick a ticket in JIRA and say hello in the support channel before you start.',
    links: [
      { label: 'Open tickets in JIRA', href: JIRA },
      { label: 'How to contribute to the core', href: DOCS_CONTRIBUTING_CORE },
      { label: 'Contributing guide on GitHub', href: CONTRIBUTING_MD },
    ],
  },
  {
    id: 'plugins',
    title: 'Plugins',
    who: 'Developers who build on iDempiere',
    desc: 'Most extensions live in plugins, not in the core. Follow the plugin guidelines, and once your plugin works, list it so others can find and reuse it.',
    links: [
      { label: 'Plugin guidelines', href: PLUGIN_GUIDELINES },
      { label: 'Developing plugins', href: DOCS_PLUGIN_DEV },
      { label: 'Available plugins', href: DOCS_AVAILABLE_PLUGINS },
    ],
  },
  {
    id: 'support',
    title: 'Support',
    who: 'Anyone who has used iDempiere',
    desc: 'Answer a question in the forum or the support channel. It is one of the easiest ways to start, and every answer saves the next person time.',
    links: [
      { label: 'Community forum', href: FORUM },
      { label: 'Support channel on Mattermost', href: MM_SUPPORT },
    ],
  },
  {
    id: 'documentation',
    title: 'Documentation',
    who: 'Writers and careful readers, no code required',
    desc: 'The docs team is always looking for people who can explain things clearly. Fix what is out of date, fill a gap, or turn a forum answer into a page.',
    links: [{ label: 'Documentation channel on Mattermost', href: MM_DOCS }],
  },
  {
    id: 'testing',
    title: 'Testing',
    who: 'Users and implementors',
    desc: 'Test contributed features waiting in the queue, confirm bugs, and report problems you find. Good reports are what let maintainers fix things quickly.',
    links: [
      { label: 'Bug reporting guidelines', href: BUG_GUIDE },
      { label: 'Tickets in JIRA', href: JIRA },
    ],
  },
  {
    id: 'translation',
    title: 'Translation',
    who: 'Anyone who speaks another language',
    desc: 'iDempiere is used in dozens of countries. Translate it into your language so the next company there can use it in theirs.',
    links: [{ label: 'Translations on the wiki', href: TRANSLATIONS }],
  },
  {
    id: 'design',
    title: 'Design',
    who: 'Designers and UX people',
    desc: 'Suggest improvements to the user interface. Share ideas and mockups in the forum or on Mattermost, where the people who build it can pick them up.',
    links: [
      { label: 'Mattermost', href: MATTERMOST },
      { label: 'Community forum', href: FORUM },
    ],
  },
  {
    id: 'events',
    title: 'Events and outreach',
    who: 'Organizers and communicators',
    desc: 'Organize a meetup, help at a conference, or help more people discover iDempiere. The marketing group coordinates events, outreach, and training.',
    links: [
      { label: 'Marketing forum', href: MARKETING_FORUM },
      { label: 'Marketing channel on Mattermost', href: MM_MARKETING },
    ],
  },
];
