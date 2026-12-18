// /llms-full.txt: everything an AI agent needs to describe iDempiere
// correctly, in one fetch: the key facts, every FAQ answer with its source,
// and the most recent blog posts.
import { FAQS, answerMarkdown } from '../data/faq';
import { getPosts, isoDate, postHref } from '../lib/blog';
import { header, linkLine, markdown, SECTIONS, SITE } from '../lib/llms';

const RECENT_POSTS = 25;
const abs = (href: string) => (href.startsWith('http') ? href : `${SITE}${href}`);

export async function GET() {
  const faqs = FAQS.map(
    (f) => `### ${f.question}\n\n${answerMarkdown(f.answer, SITE)}\n\nSource: [${f.source.label}](${abs(f.source.href)})`,
  ).join('\n\n');

  const posts = (await getPosts())
    .slice(0, RECENT_POSTS)
    .map((p) => `- [${p.data.title}](${SITE}${postHref(p)}) (${isoDate(p.data.date)}): ${p.data.excerpt}`)
    .join('\n');

  const pages = SECTIONS.flatMap((s) => s.links).map(linkLine).join('\n');

  return markdown(`${header()}
## Frequently asked questions

${faqs}

## Recent blog posts

${posts}

All posts: ${SITE}/blog/ (RSS: ${SITE}/rss.xml)

## Pages

${pages}
`);
}
