// Sponsors of the iDempiere project.
//
// Source: idempiere.org/sponsors (wp-export, 2026-12-11). Every name here is
// on that page. Do not add a sponsor it does not list, and do not move a
// PayPal sponsor between ACTIVE and INACTIVE without the project's records.

/** Companies that sponsor developers. Names match TRUST_ORGANIZATIONS, for logos. */
export const DEVELOPER_SPONSORS = [
  'BX Service GmbH',
  'Cloudempiere',
  'dev&Co',
  'Logilite',
  'Trek Global',
  'Quality Systems and Solutions',
];

export interface PaypalSponsor {
  /** Person, or empty when the source names only the company or team. */
  person?: string;
  org: string;
  url: string;
  /** Left out when the sponsor asked not to show it. */
  country?: string;
}

/** PayPal sponsors who gave within the last three months. */
export const ACTIVE_PAYPAL_SPONSORS: PaypalSponsor[] = [
  // No country: he asked for it not to be public (2026-12-11).
  { person: 'Evgeny Barg', org: 'Palich LLC', url: 'https://palich.ru/' },
  { person: 'Hideaki Hagiwara', org: 'OSS ERP Solutions', url: 'https://www.oss-erp.co.jp/', country: 'Japan' },
  { org: 'Chuck Boecking', url: 'https://www.chuck-stack.org/', country: 'USA' },
  { org: 'Cap Barthodia team', url: 'https://www.capbarthodia.com', country: 'France' },
  { person: 'Bret Stern', org: 'Machine Management', url: 'http://www.machinemanagement.com/', country: 'USA' },
  { person: 'Gaurav Sontakke', org: 'S-Pieretech', url: 'https://www.spieretech.com/', country: 'Bahrain' },
  { org: 'T.G.I. – Techniques Gestion Informatique', url: 'https://www.tgi.fr/', country: 'France' },
  { person: 'Marco Longo', org: 'iDempiere consulting srl', url: 'http://www.idempiere.consulting/', country: 'Italy' },
  { person: 'Fernando Saavedra', org: 'Comus', url: 'http://www.comus.com.ec/', country: 'Ecuador' },
  { person: 'Carlo Morizio', org: 'ERP Open Source Italia', url: 'https://www.erp-opensource.it', country: 'Italy' },
  { person: 'Henry Manas', org: 'rampiere.com', url: 'https://rampiere.com/', country: 'Philippines' },
  { person: 'Eduardo Gil', org: 'AO Energy SA', url: 'http://www.aoenergy.net/', country: 'Panama' },
  { person: 'Mohamed Dernoun', org: 'iTBridge', url: 'https://itbridge.dz/', country: 'Algeria / Canada' },
];

/** PayPal sponsors who gave within the last year, but not the last three months. */
export const INACTIVE_PAYPAL_SPONSORS: PaypalSponsor[] = [
  { person: 'Murilo H. Torquato', org: 'devCoffee', url: 'https://devcoffee.com.br/', country: 'Brazil' },
  { person: 'Jose Orlando', org: 'IT Servicios y Consultoría SA', url: 'https://www.itsc.ec/', country: 'Ecuador' },
  { person: 'Adam Sawtell', org: 'Flamingo Logic', url: 'https://flamingologic.com.au/', country: 'Australia' },
];

export interface InfraSponsor {
  what: string;
  name: string;
  url: string;
}

/** Who provides each piece of the project's infrastructure. */
export const INFRA_SPONSORS: InfraSponsor[] = [
  { what: 'Oracle test server', name: 'Action 42', url: 'http://www.action42.de' },
  { what: 'Test and Jenkins servers', name: 'INGEINT', url: 'https://www.ingeint.com/' },
  { what: 'Mattermost and wiki servers', name: 'DevCoffee', url: 'https://devcoffee.com.br/' },
  { what: 'Website server', name: 'iDempiere consulting srl', url: 'https://www.idempiere.consulting/' },
  { what: 'Finances server', name: 'Chuck Boecking', url: 'https://www.chuck-stack.org/' },
  { what: 'Automated AI reviews of pull requests', name: 'CodeRabbit', url: 'https://www.coderabbit.ai' },
  { what: 'JIRA OnDemand', name: 'Atlassian', url: 'https://www.atlassian.com/' },
  { what: 'Git repository', name: 'GitHub', url: 'https://github.com/' },
  { what: 'Forums', name: 'Google Groups', url: 'https://groups.google.com/' },
];

/** DigitalOcean open source credits come through the project's referral link. */
export const DIGITALOCEAN_REFERRAL =
  'https://www.digitalocean.com/?refcode=316115387226&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge';

/**
 * Counts for the "people who keep this going" lines on the homepage and /sponsor.
 * Derived from ACTIVE_PAYPAL_SPONSORS, so they can never disagree with /sponsors.
 * A sponsor listed in two countries ("Algeria / Canada") counts in both; one
 * without a country counts as a sponsor but adds no country.
 */
export const ACTIVE_SPONSOR_COUNT = ACTIVE_PAYPAL_SPONSORS.length;
export const ACTIVE_SPONSOR_COUNTRIES = new Set(
  ACTIVE_PAYPAL_SPONSORS.flatMap((d) => d.country?.split('/').map((c) => c.trim()) ?? []),
).size;
