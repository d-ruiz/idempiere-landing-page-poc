// Past community events for /community/events.
//
// Conferences carry their own photos (src/assets/events/<edition id>/), talk
// playlists and blog posts. The other groups are blog post ids only; the page
// reads title, date, excerpt and cover from the post. The build fails if a post
// id or a photo file is missing.
//
// Photos are real conference material, resized to 2400px and stripped of all
// metadata (EXIF, GPS) before they were committed. Do the same for new ones.
// Alt text describes the scene and never names people a blog post does not.
//
// Blog posts are hand-picked on purpose: the WordPress "Community events"
// category also holds release announcements, which are not events.

export interface EventPhoto {
  /** File name inside src/assets/events/<edition id>/. */
  file: string;
  alt: string;
}

export interface EventVideo {
  youtubeId: string;
  /** The video's title on YouTube. */
  title: string;
  /** Visible label on the poster. */
  label: string;
  /** File name inside src/assets/events/posters/: the video's own thumbnail. */
  poster: string;
  aspect?: '16/9' | '9/16';
}

export interface ConferenceEdition {
  /** Anchor id and photo folder name. */
  id: string;
  year: number;
  place?: string;
  dates?: string;
  posts: string[];
  /** YouTube playlist id with the recorded talks. */
  playlist?: string;
  /**
   * Mosaic order: the first is the large tile, the next four the small ones.
   * Any further photos show only in the lightbox.
   */
  photos: EventPhoto[];
}

export const playlistUrl = (id: string) => `https://www.youtube.com/playlist?list=${id}`;

/** Newest first. Editions with one photo render in the compact "earlier" row. */
export const CONFERENCES: ConferenceEdition[] = [
  {
    id: 'venice-2026',
    year: 2026,
    place: 'Venice',
    dates: 'September 14 to 19',
    posts: [],
    photos: [
      { file: 'group-canal.jpg', alt: 'Conference attendees gathered for a group photo on a canal-side terrace in Venice' },
      { file: 'talk-upgrades.jpg', alt: 'A speaker at the lectern under the title slide on practical version upgrade strategies for iDempiere distributions' },
      { file: 'talk-case-study.jpg', alt: 'A speaker presenting an end-user case study on an intercompany, multi-currency project' },
      { file: 'canal-table.jpg', alt: 'Two attendees smiling at a lunch table beside the Grand Canal' },
      { file: 'talk-graphql.jpg', alt: 'A speaker presenting a GraphQL API layer for iDempiere' },
      { file: 'talk-migration.jpg', alt: 'A speaker walking through a nine-phase migration runbook' },
      { file: 'talk-workflow.jpg', alt: 'A speaker presenting a workflow decomposition diagram' },
      { file: 'talk-analytics.jpg', alt: 'A speaker presenting analytics views organized by business domain' },
      { file: 'talk-failover.jpg', alt: 'A speaker at the lectern asking whether iDempiere can do seamless failover' },
    ],
  },
  {
    id: 'budapest-2025',
    year: 2025,
    place: 'Budapest',
    posts: ['2025/06/27/recap-idempiere-conference-workshop-in-budapest'],
    playlist: 'PLrzRLhDUGf-jlr_8H1ic0BeRCqkOwqRJR',
    photos: [
      { file: 'group-danube.jpg', alt: 'Conference attendees on the Danube embankment, the Hungarian Parliament across the river behind them' },
      { file: 'welcome-screen.jpg', alt: 'A screen at the venue welcoming guests to the iDempiere World Conference 2025' },
      { file: 'organizers.jpg', alt: 'Three organizers next to the iDempiere World Conference Budapest 2025 banner' },
      { file: 'group-parliament.jpg', alt: 'A group of attendees in front of the Hungarian Parliament building' },
      { file: 'bridge.jpg', alt: 'Two attendees taking a selfie by the Danube, a bridge behind them' },
      { file: 'group-hotel.jpg', alt: 'Attendees lined up for a group photo outside the conference hotel' },
      { file: 'badge.jpg', alt: 'An attendee holding up a conference badge' },
    ],
  },
  {
    id: 'manama-2023',
    year: 2023,
    place: 'Manama, Bahrain',
    dates: 'February 22 and 23',
    posts: [
      '2023/03/02/idempiere-conference-2023',
      '2023/01/06/idempiere-world-conference-2023',
    ],
    playlist: 'PLrzRLhDUGf-gbrKPTG2ndQGIpLw1F18Z6',
    photos: [
      { file: 'group.jpg', alt: 'Conference attendees posing for a group photo in front of the projection screen' },
      { file: 'talk-1.jpg', alt: 'A speaker presenting from the lectern' },
      { file: 'whiteboard.jpg', alt: 'An attendee working through numbers on a flip chart' },
      { file: 'discussion.jpg', alt: 'Two attendees in conversation at a workshop table' },
      { file: 'outing.jpg', alt: 'Attendees in flight suits at an indoor skydiving center during a team outing' },
      { file: 'talk-2.jpg', alt: 'A speaker pointing at a slide on detailed accounting support' },
      { file: 'talk-3.jpg', alt: 'A speaker pointing at an accounting report projected on the wall' },
      { file: 'talk-4.jpg', alt: 'A speaker gesturing while presenting from the lectern' },
      { file: 'listening.jpg', alt: 'Two attendees listening to a talk at their table' },
      { file: 'talk-5.jpg', alt: 'A speaker presenting with a microphone' },
      { file: 'talk-6.jpg', alt: 'A speaker presenting in front of a slide' },
      { file: 'audience.jpg', alt: 'An attendee listening with arms crossed' },
      { file: 'conversation.jpg', alt: 'Two attendees talking at a workshop table' },
      { file: 'organizers.jpg', alt: 'Two organizers in front of the conference welcome screen' },
    ],
  },
  {
    id: 'lyon-2019',
    year: 2019,
    place: 'Lyon',
    posts: [],
    playlist: 'PLrzRLhDUGf-h3C88OA4dYcWP59Fk3uZsV',
    photos: [
      { file: 'group.jpg', alt: 'Conference attendees posing for a group photo in the venue hall' },
      { file: 'talk-1.jpg', alt: 'A speaker explaining a document hierarchy diagram' },
      { file: 'talk-2.jpg', alt: 'A speaker presenting from the lectern' },
      { file: 'talk-3.jpg', alt: 'A speaker presenting in front of a large projected image' },
      { file: 'talk-4.jpg', alt: 'A speaker presenting a plugin topic with a microphone' },
      { file: 'talk-5.jpg', alt: 'A speaker presenting the web UI' },
      { file: 'talk-6.jpg', alt: 'A speaker demonstrating an iDempiere window' },
      { file: 'talk-7.jpg', alt: 'A speaker presenting with a microphone at the lectern' },
    ],
  },
  {
    id: 'krefeld-2015',
    year: 2015,
    place: 'Krefeld',
    posts: [],
    playlist: 'PLrzRLhDUGf-jBZxdookF9oINVuNKy6Ofe',
    photos: [{ file: 'group.jpg', alt: 'Group photo of the 2015 world conference attendees outside the venue' }],
  },
  {
    id: 'krefeld-2013',
    year: 2013,
    place: 'Krefeld',
    posts: [],
    photos: [{ file: 'group.jpg', alt: 'Group photo of the 2013 world conference attendees on the steps outside the venue' }],
  },
];

/** The "Watch" strip on /community/events. */
export const CONFERENCE_VIDEOS: EventVideo[] = [
  {
    youtubeId: 'RJTirjoCdpQ',
    title: 'iDempiere World Conference 2025 highlights',
    label: 'Budapest 2025 highlights',
    poster: 'budapest-2025-highlights.jpg',
    aspect: '9/16',
  },
  {
    youtubeId: 'CEVKxmAvf8M',
    title: 'iDempiere World Conference 2019 recap',
    label: 'Lyon 2019 recap',
    poster: 'lyon-2019-recap.jpg',
  },
];

export interface EventGroup {
  id: string;
  title: string;
  intro: string;
  posts: string[];
  /** Optional photos, in src/assets/events/<photoDir>/. */
  photoDir?: string;
  photos?: EventPhoto[];
  photoCaption?: string;
}

export const EVENT_GROUPS: EventGroup[] = [
  {
    id: 'hacktoberfest',
    title: 'Hacktoberfest',
    intro: 'iDempiere repositories have joined Hacktoberfest in October, with issues ready for new contributors.',
    posts: [
      '2025/10/06/join-idempiere-in-hacktoberfest-2025-four-repositories-ready-for-your-contributions',
      '2024/10/01/hacktoberfest-2024-and-idempiere',
    ],
  },
  {
    id: 'community-days',
    title: 'Testing days and documentation month',
    intro: 'Focused community efforts to test a release together or improve the documentation.',
    posts: [
      '2025/11/22/testing-day-kick-off-guide',
      '2022/11/28/idempieres-community-test-day-2022',
      '2022/06/27/idempieres-documentation-month',
      '2021/11/28/idempieres-community-test-day-2021',
    ],
    photoDir: 'testing-day-2020',
    photos: [
      { file: 'desk-1.jpg', alt: 'A home desk with iDempiere open on two screens, breakfast on the side' },
      { file: 'desk-2.jpg', alt: 'A home desk with iDempiere open on two monitors and a bottle with an iDempiere label' },
    ],
    photoCaption: 'Testing from home, August 2020.',
  },
];
