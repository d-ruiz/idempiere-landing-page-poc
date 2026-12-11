// Project-level facts used in more than one place on the site.

// iDempiere started with the 2011 OSGi rewrite.
export const FOUNDING_YEAR = 2011;

// Resolved at BUILD time, not in the browser. This is a static site, so the
// number is frozen into the HTML when the site is built and stays correct as
// long as the site is rebuilt at least once a year. Deliberately not computed
// client-side: that would leave the value missing for visitors without JS, and
// would break the server-rendered value the Trust & Community count-up reads
// its target from.
export const YEARS_ACTIVE = new Date().getFullYear() - FOUNDING_YEAR;

export const REPO_URL = 'https://github.com/idempiere/idempiere';
export const LICENSE_URL = `${REPO_URL}/blob/master/LICENSE.md`;

// The one-sentence definition of iDempiere. Used as the default meta
// description, in structured data and in /llms.txt, so that search engines
// and AI models read the same answer to "what is iDempiere?" everywhere.
export const SITE_DESCRIPTION =
  'iDempiere is a free, open source ERP, CRM and SCM system, and an OSGi platform for building your own enterprise applications. GPL v2 licensed and maintained by a worldwide community.';
