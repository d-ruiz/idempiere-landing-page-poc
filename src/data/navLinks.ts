export interface NavLink {
  label: string;
  href: string;
  desc?: string;
}

export const aboutWhy: NavLink[] = [
  {
    label: 'Community Governed',
    href: '/about/why-idempiere#community',
    desc: 'Decisions stay with the community, not a corporation.',
  },
  {
    label: 'No Vendor Lock-in',
    href: '/about/why-idempiere#freedom',
    desc: 'Your data, your code, your timeline. Always.',
  },
  {
    label: 'OSGi Platform',
    href: '/about/why-idempiere#platform',
    desc: 'Modular, extensible architecture built for longevity.',
  },
  {
    label: 'Proven and Audited',
    href: '/about/why-idempiere#quality',
    desc: 'Compliance-ready in regulated industries worldwide.',
  },
];

export const aboutExplore: NavLink[] = [
  {
    label: 'Solutions',
    href: '/about/solutions',
    desc: 'How organizations of all sizes run on iDempiere.',
  },
  {
    label: 'Showcase',
    href: '/about/showcase',
    desc: 'ERP deployments and custom enterprise apps built on the platform.',
  },
];

export const communityLinks: NavLink[] = [
  { label: 'Get Involved', href: '/community/get-involved' },
  { label: 'Mattermost Chat', href: '/community/mattermost' },
  { label: 'Community Forum', href: '/community/forum' },
  { label: 'Contributors', href: '/community/contributors' },
  { label: 'Organizations', href: '/community/organizations' },
  { label: 'Events', href: '/community/events' },
  { label: 'Code of Conduct', href: '/community/code-of-conduct' },
  { label: 'Governance', href: '/community/governance' },
];

export const developLinks: NavLink[] = [
  { label: 'Developer Guide', href: '/develop/guide' },
  { label: 'Plugin Development', href: '/develop/plugins' },
  { label: 'Contributing', href: '/develop/contributing' },
];

export const supportLinks: NavLink[] = [
  { label: 'Documentation', href: '/support/docs' },
  { label: 'Bug Tracker', href: '/support/bugs' },
  { label: 'Professional Support', href: '/support/professional' },
];

export type SocialIcon = 'github' | 'youtube' | 'linkedin' | 'facebook' | 'mattermost' | 'forum';

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
}

// Official channels, as linked from the current idempiere.org footer (checked
// 2026-11-28; all confirmed active). Rendered as an icon row in Footer.astro.
export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/idempiere/idempiere', icon: 'github' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCRdFTCB3yc_ni8EBXyhVqfQ', icon: 'youtube' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/groups/5146317/', icon: 'linkedin' },
  { label: 'Facebook', href: 'https://www.facebook.com/groups/idempiere/', icon: 'facebook' },
  { label: 'Mattermost', href: 'https://mattermost.idempiere.org', icon: 'mattermost' },
  { label: 'Google Groups', href: 'https://groups.google.com/g/idempiere', icon: 'forum' },
];
