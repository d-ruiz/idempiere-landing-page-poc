// Profiles for the organizations in TRUST_ORGANIZATIONS (trustProof.ts), shown
// on /community/organizations. Name, country, flag and logo stay in
// trustProof.ts; this file adds only what the profile page needs, keyed by the
// same name. The page fails the build if an organization has no profile.
//
// Source: the old idempiere.org /organizations page (wp-export/pages.json,
// captured 2026-12-11). Roles are as listed there; text is condensed from it.
// `hero` is a blog post slug, resolved like the ones in community.ts.

export interface OrgProfile {
  url: string;
  roles: string[];
  about: string;
  hero?: string;
}

/** Anchor id of an organization on /community/organizations. */
export const orgId = (name: string) =>
  `org-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`;

export const ORG_PROFILES: Record<string, OrgProfile> = {
  'Trek Global': {
    url: 'https://www.trekglobal.com/',
    roles: ['Implementor', 'Cloud provider', 'Development sponsor', 'Service provider'],
    about: 'A top contributor from the start, through Joel Stangeland and Heng Sin Low. Trek Global sponsored the first iDempiere summit in the USA, where the core team and a functional team designed the application together, and then sponsored more than 100 tickets over more than a year, with functional, development and testing teams around the world.',
  },
  JPiere: {
    url: 'https://www.oss-erp.co.jp/en/jpiere/',
    roles: ['Educator', 'Active donor', 'Core contributor', 'Plugin contributor'],
    about: 'A steady donor. Hideaki Hagiwara is also an iDempiere educator in Japan, and maintains the distribution and localization that support implementations there.',
    hero: 'julyhero2020',
  },
  'BX Service GmbH': {
    url: 'https://www.bx-service.com/',
    roles: ['Implementor', 'Plugin contributor', 'Development sponsor', 'Service provider', 'Core contributor'],
    about: 'Led by Thomas Bayen and Carlos Ruiz, both members of the project since the beginning. Thomas has sponsored two world conferences, and is the main sponsor of the community plugins and core work developed by Diego Ruiz.',
    hero: 'idempiere-hero-of-the-month-june-2021',
  },
  'Chuck Boecking Academy': {
    url: 'https://www.chuckboecking.com/',
    roles: ['Educator', 'Implementor', 'Development sponsor'],
    about: 'Chuck seeded the project funding initiative and is one of its top donors, as well as one of the most used education resources in the community. He has worked with the code base since 2002 and supports implementations for medium-sized companies in professional services, distribution and outsourced manufacturing.',
    hero: 'idempiere-hero-of-the-month-february-2022',
  },
  Adaxa: {
    url: 'https://www.adaxa.com/',
    roles: ['Implementor', 'Development sponsor', 'Core contributor'],
    about: 'Implementing iDempiere and its predecessors since 2004. Adaxa contributes functional knowledge, core code and developer sponsorship, with much of its input going into accounting and financial reporting.',
  },
  'dev&Co': {
    url: 'https://devco.com.br/',
    roles: ['Implementor', 'Cloud provider', 'Development sponsor', 'Service provider'],
    about: 'Since 2008, dev&Co has offered BrERP, a cloud ERP for the Brazilian market built on iDempiere. It contributes development, infrastructure and sponsorship to the community.',
  },
  Cloudempiere: {
    url: 'https://www.cloudempiere.com/',
    roles: ['Implementor', 'Cloud provider', 'Development sponsor'],
    about: 'Through Norbert Bede, Cloudempiere has pushed iDempiere’s ease of use forward, and contributes ideas and code that connect iDempiere to other systems.',
    hero: 'augusthero2020',
  },
  Logilite: {
    url: 'https://logilite.com/',
    roles: ['Implementor', 'End-user company', 'Plugin contributor', 'Development sponsor', 'Service provider'],
    about: 'Led by Deepak Pansheriya, a contributor since iDempiere’s first release, who helps organizations extend iDempiere for their own needs. Logilite has rescued and maintained failed implementations and built complete business systems on iDempiere, replacing or integrating legacy software.',
    hero: 'hero-of-february-2020',
  },
  'U Palicha': {
    url: 'https://palich.ru/',
    roles: ['Top donor', 'End-user company', 'Plugin contributor'],
    about: 'Through Eugene Barg and other team members, longtime sponsors and advocates of iDempiere. One of the largest implementations known to the project, with more than 500 users and 100 to 400 million database calls a day.',
    hero: 'hero-of-april-2020',
  },
  'Zuellig Industrial': {
    url: 'https://www.zuelligindustrial.com/',
    roles: ['Implementor', 'End-user company', 'Development sponsor'],
    about: 'Through Michael Powacht, an iDempiere advocate and sponsor since 2016, when he implemented it for Zuellig Industrial’s multi-country, multi-currency business. His team helps organizations in Thailand evaluate and implement iDempiere, including local accounting and tax requirements.',
    hero: 'idempiere-hero-of-the-month-july-2022',
  },
  'Quality Systems and Solutions': {
    url: 'https://www.globalqss.com/',
    roles: ['Implementor', 'Cloud provider', 'Development sponsor', 'Service provider'],
    about: 'Through Carlos Ruiz, co-founder of both ADempiere and iDempiere, GlobalQSS is one of the top core contributors. It maintains the Colombian localization, whose withholdings module is used worldwide, and implements, extends and trains on iDempiere in Colombia and abroad.',
  },
  'TGI – Techniques Gestion Informatique': {
    url: 'https://www.tgi.fr/',
    roles: ['Implementor', 'End-user company', 'Core contributor', 'Plugin contributor', 'Service provider'],
    about: 'TGI builds ready-to-use business software on iDempiere for insurance claims adjusters, law firms and other businesses. Nicolas Micoud has led its contributions since iDempiere launched.',
    hero: 'mayhero2020',
  },
  'Reka Estu Digital': {
    url: 'https://rekaestudigital.id/',
    roles: ['Implementor', 'Core contributor', 'Plugin contributor'],
    about: 'Through core team member Zuhri Utama, Reka Estu Digital contributes consistently to iDempiere’s core and supports the community, alongside its implementation work in Indonesia.',
    hero: 'idempiere-hero-of-the-month-august-2023',
  },
};
