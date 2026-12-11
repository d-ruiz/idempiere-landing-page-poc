// Past community events, curated from the blog. Each entry is a blog post id
// (YYYY/MM/DD/slug); /community/events reads title, date and excerpt from the
// post and fails the build if one is missing.
//
// Hand-picked on purpose: the WordPress "Community events" category also holds
// release announcements, which are not events. To add an event, write the blog
// post first, then add its id to the right group here.

export interface EventGroup {
  id: string;
  title: string;
  intro: string;
  posts: string[];
}

export const EVENT_GROUPS: EventGroup[] = [
  {
    id: 'conferences',
    title: 'Conferences',
    intro: 'Community members meeting in person to present their work and collaborate.',
    posts: [
      '2025/06/27/recap-idempiere-conference-workshop-in-budapest',
      '2023/03/02/idempiere-conference-2023',
      '2023/01/06/idempiere-world-conference-2023',
    ],
  },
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
  },
];
