/** Content loading utilities */

import sectionsData from '@content/guide/sections.json';

export interface Section {
  id: string;
  title: string;
}

export interface GuideContent {
  title: string;
  versions: string[];
  sections: Section[];
}

export function getGuideStructure(): GuideContent {
  return sectionsData as GuideContent;
}

export async function loadGuideMarkdown(version: 'web' | 'verbatim'): Promise<string> {
  const file =
    version === 'web'
      ? '/content/guide/guide_web_grade6_8.md'
      : '/content/guide/guide_source_verbatim.md';

  // In Vite, we can import markdown files as raw text
  if (version === 'web') {
    const mod = await import('@content/guide/guide_web_grade6_8.md?raw');
    return mod.default;
  } else {
    const mod = await import('@content/guide/guide_source_verbatim.md?raw');
    return mod.default;
  }
}

/** Split markdown into sections based on ## headings */
export function splitIntoSections(markdown: string): Map<string, string> {
  const sections = new Map<string, string>();
  const lines = markdown.split('\n');
  let currentId = 'intro';
  let currentContent: string[] = [];

  for (const line of lines) {
    const h2Match = line.match(/^## (.+)/);
    if (h2Match) {
      if (currentContent.length > 0) {
        sections.set(currentId, currentContent.join('\n'));
      }
      currentId = slugify(h2Match[1]);
      currentContent = [line];
    } else {
      currentContent.push(line);
    }
  }

  if (currentContent.length > 0) {
    sections.set(currentId, currentContent.join('\n'));
  }

  return sections;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Search guide content for a query, returns matching section IDs */
export function searchGuide(markdown: string, query: string): string[] {
  if (!query.trim()) return [];
  const sections = splitIntoSections(markdown);
  const q = query.toLowerCase();
  const matches: string[] = [];

  sections.forEach((content, id) => {
    if (content.toLowerCase().includes(q)) {
      matches.push(id);
    }
  });

  return matches;
}
