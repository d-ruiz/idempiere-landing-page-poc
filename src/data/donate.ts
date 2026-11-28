// Donation facts shared by the homepage (ContributeDonate.astro) and /donate.
//
// Source: https://idempiere.org/donate/ (checked 2026-11-28). Every item here
// must match what that page states. Do not add uses of funds it does not list:
// donors are told where their money goes, so this is not a place for copy.

export interface FundUse {
  label: string;
  desc: string;
}

export const FUNDS: FundUse[] = [
  {
    label: 'Development',
    desc: 'Continued work on iDempiere itself. A share of each month\'s donations goes to the core team.',
  },
  {
    label: 'Infrastructure',
    desc: 'Hosting, server backups, and dedicated test servers.',
  },
  {
    label: 'Promotion and events',
    desc: 'Presence at conferences and events, and work that helps more organizations adopt iDempiere.',
  },
];

export interface DonationOption {
  label: string;
  href: string;
  recurring: boolean;
  /** The tier the project suggests. Highlighted on /donate; mark at most one. */
  recommended?: boolean;
}

// PayPal is the only channel the project uses. The four fixed tiers are monthly.
// $100 is the tier the existing idempiere.org donate page highlights.
export const DONATION_OPTIONS: DonationOption[] = [
  { label: '$25 a month', href: 'https://www.paypal.com/donate/?hosted_button_id=WLKR6VMM65T6E', recurring: true },
  { label: '$50 a month', href: 'https://www.paypal.com/donate/?hosted_button_id=EDUL3VE8K4JWY', recurring: true },
  { label: '$100 a month', href: 'https://www.paypal.com/donate?hosted_button_id=NBBS33QXCZD4J', recurring: true, recommended: true },
  { label: '$500 a month', href: 'https://www.paypal.com/donate?hosted_button_id=MJKG4J886AYVN', recurring: true },
];

export const ONE_TIME_DONATION: DonationOption = {
  label: 'Give any amount',
  href: 'https://www.paypal.com/donate?hosted_button_id=FXM384QDKSTLN',
  recurring: false,
};

export const FINANCIAL_REPORTS_URL = 'https://www.idempiere.org/financial-reports/';
export const SPONSORS_URL = 'https://www.idempiere.org/sponsors/';
