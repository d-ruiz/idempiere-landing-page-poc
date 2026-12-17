// People and channels of the iDempiere community.
//
// Source: the old idempiere.org /contributors, /founders, /social and /forums
// pages (wp-export/pages.json, captured 2026-12-11). Roles are as listed
// there. `hero` is the slug of the person's "Hero of the month" blog post;
// /community/contributors resolves it against the blog collection and fails
// the build if the post is missing.
//
// This is the project's curated recognition list. The GitHub-derived list
// (getTopContributors in src/lib/github.ts) is a separate, automatic view.

import carlosPhoto from '../assets/people/carlos-ruiz.jpg';
import hengSinPhoto from '../assets/people/heng-sin-low.jpg';
import {
  FORUM,
  MM_LANG_DE,
  MM_LANG_ES,
  MM_LANG_FR,
  MM_LANG_PT,
  MM_MARKETING,
  MM_SUPPORT,
} from './contribute';

export interface Person {
  name: string;
  roles: string[];
  hero?: string;
}

export const CORE_TEAM: Person[] = [
  { name: 'Carlos Ruiz', roles: ['Founder', 'Core developer', 'Plugin contributor', 'Localization maintainer', 'DevOps', 'Marketing committee'] },
  { name: 'Heng Sin Low', roles: ['Founder', 'Core developer', 'Plugin contributor'] },
  { name: 'Deepak Pansheriya', roles: ['Core developer', 'Plugin contributor', 'Distro owner'], hero: 'hero-of-february-2020' },
  { name: 'Diego Ruiz', roles: ['Core developer', 'Plugin contributor', 'Marketing committee', 'Website maintainer', 'Content creator'], hero: 'marchhero2020' },
  { name: 'Nicolas Micoud', roles: ['Core developer', 'Plugin contributor', 'Localization maintainer'], hero: 'mayhero2020' },
  { name: 'Zuhri Utama', roles: ['Core developer', 'Plugin contributor', 'UX contributor'], hero: 'idempiere-hero-of-the-month-august-2023' },
  { name: 'Hiep LeQuy', roles: ['Core developer'], hero: 'novemberhero2020' },
  // Not on the old WordPress page; confirmed as core team by the project (2026-12-11).
  { name: 'Markus Bozem', roles: ['Core developer'] },
];

export const MAJOR_CONTRIBUTORS: Person[] = [
  { name: 'Chuck Boecking', roles: ['Active donor', 'Educator', 'Marketing committee'], hero: 'idempiere-hero-of-the-month-february-2022' },
  { name: 'Evgeny Barg', roles: ['Active donor', 'Marketing committee'], hero: 'hero-of-april-2020' },
  { name: 'Gaurav Sontakke', roles: ['Active donor', 'Conference sponsor'], hero: 'idempiere-hero-of-the-month-january-february-2023' },
  { name: 'Hideaki Hagiwara', roles: ['Active donor', 'Distro owner', 'Core and plugin contributor'], hero: 'julyhero2020' },
  { name: 'Joel Stangeland', roles: ['Initial seeder', 'Plugin contributor', 'Distro owner', 'Developer sponsor'] },
  { name: 'Michael Powacht', roles: ['Tester', 'Developer sponsor'], hero: 'idempiere-hero-of-the-month-july-2022' },
  { name: 'Murilo H Torquato', roles: ['Plugin and core contributor', 'Mattermost server maintainer', 'Infrastructure contributor', 'DevOps', 'Active donor'], hero: 'idempiere-hero-of-the-month-september-2020' },
  { name: 'Norbert Bede', roles: ['UX/UI advisor', 'Active donor', 'Distro owner'], hero: 'augusthero2020' },
  { name: 'Steven Sackett', roles: ['Distro owner', 'Core and plugin contributor', 'Developer sponsor'], hero: 'idempiere-hero-of-the-month-october-2022' },
  { name: 'Thomas Bayen', roles: ['Conference sponsor', 'Developer sponsor', 'Core and plugin contributor', 'Localization maintainer', 'Infrastructure contributor'], hero: 'idempiere-hero-of-the-month-june-2021' },
];

export const CONTRIBUTORS: string[] = [
  'Alain Ranvier', 'Phil Barnett', 'Elaine Tan', 'Soo Fang Lee', 'Ricardo Santana',
  'Saúl Piña', 'Orlando Curieles', 'Patric Massing', 'Fernando Saavedra', 'Alan Lescano',
  'Yogan Naidoo', 'Dirk Niemeyer', 'Andres Lopez', 'Igor Pojzl', 'Henry Manas',
  'Anozi Mada', 'Frank Wolff', 'Martin Schönbeck', 'Peter Shepetko', 'Flemming Birch',
  'Luis Amesty', 'Ji Dong Joo', 'Alejandro Guerra', 'Ken Longnan', 'Nikita Polkovnikov',
  'Marco Longo', 'Mohamed Dernoun', 'Andreas Sumerauer', 'Ray Lee', 'Vanessa Castro',
];

export const FORMER_CONTRIBUTORS: Person[] = [
  { name: 'Jorg Janke', roles: ['Creator of Compiere'] },
  { name: 'Redhuan Daniel Oon', roles: ['Plugin and core contributor'] },
  { name: 'Yang Yu', roles: [] },
  { name: 'Jan Thielemann', roles: ['Documentation specialist', 'Former donor'] },
];

/** Form linked from the old page for suggesting additions to these lists. */
export const SUGGEST_FORM = 'https://forms.gle/FxSsVBEXJyFhHvTKA';

export const FOUNDERS = [
  {
    id: 'carlos-ruiz',
    name: 'Carlos Ruiz',
    photo: carlosPhoto,
    place: 'Colombia',
    bio: [
      'Carlos has written enterprise code since 1989 and founded GlobalQSS in 2001. In 2005 he left a job at a telecommunications company to grow his own, then set aside its in-house product to study the open source ERP Compiere, starting as a newcomer asking questions in the forums and contributing patches.',
      'When Compiere moved toward closing its source in 2006, he co-founded ADempiere and was its technical leader until 2011. That year he co-founded iDempiere with Heng Sin Low to make deep architectural changes. He received the ACIS award for free software development in 2011.',
      'He is one of the two project leaders, and has trained iDempiere users and developers in more than a dozen countries across the Americas, Europe and Asia.',
    ],
  },
  {
    id: 'heng-sin-low',
    name: 'Heng Sin Low',
    photo: hengSinPhoto,
    place: 'Malaysia',
    bio: [
      'Heng Sin has developed business applications for small and large enterprises since 1997. In 2011 he co-founded iDempiere, bringing its defining contribution: integrating OSGi into what had been ADempiere. That change is what made plugins, and the way the community contributes today, possible.',
      'He also ported ADempiere to PostgreSQL and is the primary maintainer of the ZK web client. He is one of the two project leaders.',
    ],
  },
];

// ─── Channels ────────────────────────────────────────────────────────────────

export const SUPPORT_GUIDE = 'https://wiki.idempiere.org/en/Asking_for_Support';
export const CODE_OF_CONDUCT_MD = 'https://github.com/idempiere/idempiere/blob/master/CODE_OF_CONDUCT.md';

export interface Channel {
  name: string;
  href: string;
  desc: string;
}

export const SUPPORT_CHANNELS: Channel[] = [
  {
    name: 'Mattermost support channel',
    href: MM_SUPPORT,
    desc: 'Live chat with the community. Answers come quickly when people are around, but are not guaranteed.',
  },
  {
    name: 'General support forum',
    href: FORUM,
    desc: 'The main place for support questions, in English. You usually get an answer, as long as you prepare your question well.',
  },
];

export interface LanguageChannel {
  kind: 'Chat' | 'Forum';
  href: string;
  /** Written in the channel's language. */
  desc: string;
}

export interface Language {
  /** Language name, in that language. */
  name: string;
  /** BCP 47 code, for the lang attribute. */
  code: string;
  channels: LanguageChannel[];
}

export const LANGUAGE_CHANNELS: Language[] = [
  {
    name: 'Español',
    code: 'es',
    channels: [
      { kind: 'Chat', href: MM_LANG_ES, desc: 'Chat en español en Mattermost.' },
      { kind: 'Forum', href: 'https://groups.google.com/g/idempiere-es', desc: 'Foro de soporte en español.' },
    ],
  },
  {
    name: 'Português',
    code: 'pt',
    channels: [{ kind: 'Chat', href: MM_LANG_PT, desc: 'Chat em português no Mattermost.' }],
  },
  {
    name: 'Deutsch',
    code: 'de',
    channels: [
      { kind: 'Chat', href: MM_LANG_DE, desc: 'Deutschsprachiger Chat auf Mattermost.' },
      { kind: 'Forum', href: 'https://groups.google.com/g/idempiere-de', desc: 'Deutschsprachiges Support-Forum.' },
    ],
  },
  {
    name: 'Français',
    code: 'fr',
    channels: [{ kind: 'Chat', href: MM_LANG_FR, desc: 'Discussion en français sur Mattermost.' }],
  },
];

export const OTHER_CHANNELS: Channel[] = [
  {
    name: 'Marketing on Mattermost',
    href: MM_MARKETING,
    desc: 'Where the marketing committee works on the website, events and outreach.',
  },
  {
    name: 'Marketing forum',
    href: 'https://groups.google.com/g/idempiere-marketing',
    desc: 'Marketing discussions by email.',
  },
  {
    name: 'Commit announcements',
    href: 'https://groups.google.com/g/idempiere-dev',
    desc: 'Follow changes to the code as they land.',
  },
];

export const HISTORY_LINKS: Channel[] = [
  {
    name: 'IRC logs',
    href: 'https://www.globalqss.com/idempiere/irclog/index.html',
    desc: 'The project chatted on IRC before Mattermost. The recorded logs are still online.',
  },
  {
    name: 'Marketing committee meetings',
    href: 'https://wiki.idempiere.org/en/Category:Marketing_Committee_Meetings',
    desc: 'Minutes of past marketing committee meetings, on the wiki.',
  },
];
