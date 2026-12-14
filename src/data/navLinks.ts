export interface NavLink {
  label: string;
  href: string;
  desc?: string;
}

export const aboutWhy: NavLink[] = [
  {
    label: 'Community Governed',
    href: '/about/why-idempiere/#community',
    desc: 'Decisions stay with the community, not a corporation.',
  },
  {
    label: 'No Vendor Lock-in',
    href: '/about/why-idempiere/#freedom',
    desc: 'Your data, your code, your timeline. Always.',
  },
  {
    label: 'OSGi Platform',
    href: '/about/why-idempiere/#platform',
    desc: 'Modular, extensible architecture built for longevity.',
  },
  {
    label: 'Proven and Audited',
    href: '/about/why-idempiere/#quality',
    desc: 'Compliance-ready in regulated industries worldwide.',
  },
];

export const aboutExplore: NavLink[] = [
  {
    label: 'Solutions',
    href: '/about/solutions/',
    desc: 'How organizations of all sizes run on iDempiere.',
  },
  {
    label: 'Showcase',
    href: '/about/showcase/',
    desc: 'ERP deployments and custom enterprise apps built on the platform.',
  },
  {
    label: 'FAQ',
    href: '/about/faq/',
    desc: 'Plain answers: what iDempiere is, its license, history and technology.',
  },
];

export const communityLinks: NavLink[] = [
  { label: 'Get Involved', href: '/community/get-involved/' },
  { label: 'Chat and Forums', href: '/community/channels/' },
  { label: 'Contributors', href: '/community/contributors/' },
  { label: 'Organizations', href: '/community/organizations/' },
  { label: 'Sponsors', href: '/donate/sponsors/' },
  { label: 'Events', href: '/community/events/' },
  { label: 'Code of Conduct', href: '/community/code-of-conduct/' },
  { label: 'Governance', href: '/community/governance/' },
];

export const developLinks: NavLink[] = [
  { label: 'Developer Guide', href: '/develop/guide/' },
  { label: 'Plugin Development', href: '/develop/plugins/' },
  { label: 'Contributing', href: '/develop/contributing/' },
];

export const supportLinks: NavLink[] = [
  { label: 'Documentation', href: '/support/docs/' },
  { label: 'Bug Tracker', href: '/support/bugs/' },
  { label: 'Professional Support', href: '/support/professional/' },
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

// 24x24 single-color paths, shared by Footer.astro and /community/channels. Brand marks are from Simple Icons v16 (CC0); the
// forum bubble is our own, since Google Groups has no recognizable mark.
export const SOCIAL_ICON_PATHS: Record<SocialIcon, string> = {
  github: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  facebook: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  mattermost: 'M12.081 0C7.048-.034 2.339 3.125.637 8.153c-2.125 6.276 1.24 13.086 7.516 15.21 6.276 2.125 13.086-1.24 15.21-7.516 1.727-5.1-.172-10.552-4.311-13.557l.126 2.547c2.065 2.282 2.88 5.512 1.852 8.549-1.534 4.532-6.594 6.915-11.3 5.321-4.708-1.593-7.28-6.559-5.745-11.092 1.031-3.046 3.655-5.121 6.694-5.67l1.642-1.94A4.87 4.87 0 0 0 12.08 0zm3.528 1.094a.284.284 0 0 0-.123.024l-.004.001a.33.33 0 0 0-.109.071c-.145.142-.657.828-.657.828L13.6 3.4l-1.3 1.585-2.232 2.776s-1.024 1.278-.798 2.851c.226 1.574 1.396 2.34 2.304 2.648.907.307 2.302.408 3.438-.704 1.135-1.112 1.098-2.75 1.098-2.75l-.087-3.56-.07-2.05-.047-1.775s.01-.856-.02-1.057a.33.33 0 0 0-.035-.107l-.006-.012-.007-.011a.277.277 0 0 0-.229-.14z',
  forum: 'M3.5 2h12A2.5 2.5 0 0 1 18 4.5v7a2.5 2.5 0 0 1-2.5 2.5H9l-4.2 3.4A.5.5 0 0 1 4 17v-3h-.5A2.5 2.5 0 0 1 1 11.5v-7A2.5 2.5 0 0 1 3.5 2zM20 7.5h.5A2.5 2.5 0 0 1 23 10v7a2.5 2.5 0 0 1-2.5 2.5H20v3a.5.5 0 0 1-.8.4L15 19.5H10a2.5 2.5 0 0 1-2.5-2.5v-1.5h8A4.5 4.5 0 0 0 20 11z',
};
