// Deployment stories, shared by the homepage Showcase section and
// /about/showcase. Sourced from the old idempiere.org /showcase page and the
// blog posts it links to. Keep at least one platform (non-ERP) story.
//
// Media is real project material only, never stock: the Palich testimonial
// video (official iDempiere YouTube channel; the poster is its own thumbnail,
// served from here so YouTube is not contacted until someone presses play)
// and the photos the old showcase page used, copied from the blog posts'
// covers into src/assets/showcase. The anonymous platform story gets an
// illustration of what was built rather than a photo.
//
// The homepage shows only the stories marked `homepage`: the first leads with
// the video, the other two sit side by side as photo cards. Everything is
// shown on /about/showcase.

import palichPoster from '../assets/showcase/palich-video.jpg';
import uPalichaPhoto from '../assets/showcase/u-palicha.jpg';
import iso22000Photo from '../assets/showcase/iso-22000.jpg';

export type StoryMedia =
  | { kind: 'video'; youtubeId: string; title: string; poster: ImageMetadata }
  | { kind: 'image'; src: ImageMetadata }
  /** Inline SVG of the platform build, drawn by StoryDiagram.astro. */
  | { kind: 'diagram' };

export interface Story {
  title: string;
  country: string | null;
  label: string;
  summary: string;
  outcome: string;
  quote?: string;
  media?: StoryMedia;
  /** Shown in the homepage section. Only stories with a video or photo. */
  homepage?: boolean;
  /** Where the full story lives. Shown on /about/showcase, not the homepage. */
  link?: { label: string; href: string };
}

export const STORIES: Story[] = [
  {
    title: 'Palich Ru',
    homepage: true,
    country: 'Russia',
    label: 'Retail',
    summary:
      'A retail and food business in Russia has run its day to day operations on iDempiere for more than two decades.',
    outcome: '20+ years in continuous production use, without licensing fees.',
    quote: 'A serious software package with no licensing cost.',
    link: { label: 'Visit Palich', href: 'https://palich.ru/' },
    media: {
      kind: 'video',
      youtubeId: 'Ae5S66CwWKs',
      title: 'Palich - iDempiere testimonials',
      poster: palichPoster,
    },
  },
  {
    title: 'U Palicha',
    homepage: true,
    country: 'Russia',
    label: 'Loyalty',
    summary:
      'A Moscow-based food retail brand runs its ERP, CRM, and loyalty program on iDempiere across 300 branded stores.',
    outcome: 'Serves roughly 500,000 retail customers through the loyalty program.',
    link: { label: 'Read the full story', href: '/blog/2021/01/08/how-to-power-loyalty-of-500k-retail-customers-by-free-open-source-crm/' },
    media: { kind: 'image', src: uPalichaPhoto },
  },
  {
    title: 'ISO 22000 certification',
    homepage: true,
    country: null,
    label: 'Manufacturing',
    summary:
      "A food producer used iDempiere's ERP and supply chain modules to support its ISO 22000 food safety certification.",
    outcome: 'Certification requirements met using iDempiere\'s ERP and SCM tooling.',
    link: { label: 'Read the full story', href: '/blog/2021/01/02/iso-22000-with-idempiere-erp/' },
    media: { kind: 'image', src: iso22000Photo },
  },
  {
    // Platform use case, built by BX Service. Deliberately anonymous: do not
    // name the club or link the ticker.
    title: 'Basketball live ticker',
    country: 'Germany',
    label: 'Platform',
    summary:
      'BX Service built a live ticker for a basketball club in Germany. Whoever is at the game, often a parent, enters the score, quarter, and game clock in a React app, and fans follow every youth and senior team live. iDempiere is the backend for all of it: teams, fixtures, and results.',
    outcome:
      'No ERP in sight. The people using it never see an ERP screen. iDempiere runs behind a public React app as its data platform.',
    media: { kind: 'diagram' },
  },
  {
    title: 'Triniti',
    country: null,
    label: 'Multi-industry',
    summary:
      'Triniti evaluated several open source ERPs, including Odoo, Dolibarr, and Zoho Books, before building its platform on iDempiere.',
    outcome: 'Live since October 2017, with no disruption to customers.',
    quote: 'Since then, our customers have faced no disruption.',
    link: { label: 'Read the case study (PDF)', href: '/wp-content/uploads/2023/03/iDempiere_Triniti-1.pdf' },
  },
];


/** Third-party recognition, from the old /showcase page. */
export const RECOGNITION = [
  {
    title: 'Bossie Awards 2016: The best open source applications',
    source: 'InfoWorld',
    href: 'https://www.infoworld.com/article/3122000/bossie-awards-2016-the-best-open-source-applications.html',
    quote: '…The recent switch to a modular, OSGi plugin architecture combined with iDempiere’s strong developer community has spawned innovation in features and solutions that continue to distinguish this competing fork of ADempiere…',
    by: 'James R. Borck',
  },
  {
    title: 'Bossie Awards 2015: The best open source applications',
    source: 'InfoWorld',
    href: 'https://www.infoworld.com/article/2982622/bossie-awards-2015-the-best-open-source-applications.html',
    quote: '…iDempiere is perfectly suited to managing complex business scenarios involving multiple partners, requiring dynamic reporting, or employing point-of-sale and warehouse services.',
    by: 'James R. Borck',
  },
  {
    title: 'Community Choice Project of the Month, February 2018',
    source: 'SourceForge',
    href: 'https://sourceforge.net/blog/february-2018-community-choice-project-month-idempiere/',
  },
  {
    title: 'Community Choice Project of the Month, July 2016',
    source: 'SourceForge',
    href: 'https://sourceforge.net/blog/july-2016-community-choice-project-of-the-month-idempiere/',
  },
];

/** A user's own words, from the old /showcase page (public forum post). */
export const TESTIMONIAL = {
  quote: 'From the very beginning I got the impression that iDempiere would prove to be mature, community driven and real open source… I cannot say enough how happy I am with iDempiere so far. Not in the least because everything seems to be possible, everything works or can be made to work. In short, a relief, after years of living in a straitjacket.',
  by: 'Pieter van der Reijden',
  href: 'https://groups.google.com/g/idempiere/c/CVxTMj3HrNA/m/zx3c8dj6CAAJ',
};

export const TESTIMONIALS_GUIDE = 'https://wiki.idempiere.org/en/Testimonials_Guidelines';
export const MARKETING_CHANNEL = 'https://mattermost.idempiere.org/idempiere/channels/marketing';
