// Sponsorship facts shared by the homepage (ContributeSponsor.astro), /sponsor
// and the /short-donate widget. The project calls giving money "sponsorship"
// (team decision, 2026-12-18); PayPal's own URLs still say "donate".
//
// Source: the old idempiere.org/donate/ page (checked 2026-11-28). Every item
// here must match what that page states. Do not add uses of funds it does not
// list: sponsors are told where their money goes, so this is not a place for copy.
//
// /sponsor also states two facts from wiki.idempiere.org/en/Sponsorship,
// confirmed by the project on 2026-12-11: sponsorship by bank transfer, SEPA or
// Western Union is arranged in the Mattermost marketing channel, and sponsors
// can suggest what work their money supports.

export interface FundUse {
  label: string;
  desc: string;
}

export const FUNDS: FundUse[] = [
  {
    label: 'Development',
    desc: 'Continued work on iDempiere itself. A share of each month\'s sponsorship goes to the core team.',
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

export interface SponsorshipOption {
  label: string;
  href: string;
  recurring: boolean;
  /** The tier the project suggests. Highlighted on /sponsor; mark at most one. */
  recommended?: boolean;
}

// PayPal is the only channel the project uses. The four fixed tiers are monthly.
// $100 is the tier the old idempiere.org donate page highlighted.
export const SPONSORSHIP_OPTIONS: SponsorshipOption[] = [
  { label: '$25 a month', href: 'https://www.paypal.com/donate/?hosted_button_id=WLKR6VMM65T6E', recurring: true },
  { label: '$50 a month', href: 'https://www.paypal.com/donate/?hosted_button_id=EDUL3VE8K4JWY', recurring: true },
  { label: '$100 a month', href: 'https://www.paypal.com/donate?hosted_button_id=NBBS33QXCZD4J', recurring: true, recommended: true },
  { label: '$500 a month', href: 'https://www.paypal.com/donate?hosted_button_id=MJKG4J886AYVN', recurring: true },
];

export const ONE_TIME_SPONSORSHIP: SponsorshipOption = {
  label: 'Give any amount',
  href: 'https://www.paypal.com/donate?hosted_button_id=FXM384QDKSTLN',
  recurring: false,
};

export const SPONSOR_URL = '/sponsor/';
export const FINANCIAL_REPORTS_URL = '/financial-reports/';
export const SPONSORS_URL = '/sponsors/';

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
