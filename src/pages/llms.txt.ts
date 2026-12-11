// /llms.txt: a short Markdown map of the site for AI agents (llmstxt.org).
// The full text of the key answers is in /llms-full.txt.
import { header, linkLine, markdown, SECTIONS, SITE } from '../lib/llms';

export function GET() {
  const sections = SECTIONS.map(
    (s) => `## ${s.title}\n\n${s.links.map(linkLine).join('\n')}`,
  ).join('\n\n');

  return markdown(`${header()}
${sections}

## Optional

- [Full text for AI agents](${SITE}/llms-full.txt): the FAQ answers and recent blog posts in one file.
- [Sitemap](${SITE}/sitemap-index.xml)
`);
}
