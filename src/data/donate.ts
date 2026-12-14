// Donation facts shared by the homepage (ContributeDonate.astro) and /donate.
//
// Source: https://idempiere.org/donate/ (checked 2026-11-28). Every item here
// must match what that page states. Do not add uses of funds it does not list:
// donors are told where their money goes, so this is not a place for copy.
//
// /donate also states two facts from wiki.idempiere.org/en/Sponsorship,
// confirmed by the project on 2026-12-11: donations by bank transfer, SEPA or
// Western Union are arranged in the Mattermost marketing channel, and sponsors
// can suggest what work their donation supports.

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

export const FINANCIAL_REPORTS_URL = '/donate/financial-reports/';
export const SPONSORS_URL = '/donate/sponsors/';

export interface FinancialReport {
  /** Period the report closes, as the old site labelled it. */
  label: string;
  /** Served from public/, at the same path as on the old WordPress site. */
  href: string;
}

// Source: idempiere.org/financial-reports (wp-export, 2026-12-11). Newest first.
// To add one: put the PDF under public/wp-content/uploads/YYYY/MM/ and list it here.
const report = (label: string, path: string): FinancialReport => ({
  label,
  href: `/wp-content/uploads/${path}`,
});

export const FINANCIAL_REPORTS: FinancialReport[] = [
  report('June 2026', '2026/07/Public_Report_Jun_2026.pdf'),
  report('March 2026', '2026/04/Public_Report_Mar_2026.pdf'),
  report('December 2025', '2026/04/Public_Report_Dec_2025.pdf'),
  report('September 2025', '2025/10/Public_Report_Sep_2025.pdf'),
  report('June 2025', '2025/08/Public_Report_Jun_2025.pdf.pdf'),
  report('March 2025', '2025/04/Public_Report_Mar_2025.pdf'),
  report('December 2024', '2025/01/Public_Report_Dec_2024.pdf'),
  report('September 2024', '2024/10/Public_Report_Oct_04_2024-1.pdf'),
  report('June 2024', '2024/07/Public_Report_Jul_12_2024.pdf'),
  report('February 2024', '2024/03/Public_Report_Feb_29_2024.pdf'),
];
