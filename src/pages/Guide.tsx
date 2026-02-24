import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import SearchBox from '../components/SearchBox';
import ReadAloudButton from '../components/ReadAloudButton';
import MermaidDiagram from '../components/MermaidDiagram';
import SectionAnchor from '../components/SectionAnchor';
import Accordion from '../components/Accordion';
import { getGuideStructure, loadGuideMarkdown, splitIntoSections, searchGuide } from '../lib/content';

export default function Guide() {
  const [version, setVersion] = useState<'web' | 'verbatim'>('web');
  const [markdown, setMarkdown] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const guide = getGuideStructure();

  useEffect(() => {
    setLoading(true);
    loadGuideMarkdown(version)
      .then(setMarkdown)
      .catch(() => setMarkdown('Failed to load guide content.'))
      .finally(() => setLoading(false));
  }, [version]);

  // Scroll to hash anchor on load
  useEffect(() => {
    if (location.hash && !loading) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      }
    }
  }, [location.hash, loading]);

  const sections = useMemo(() => splitIntoSections(markdown), [markdown]);
  const matchingSections = useMemo(
    () => (searchQuery ? new Set(searchGuide(markdown, searchQuery)) : null),
    [markdown, searchQuery]
  );

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const accordionItems = useMemo(() => {
    return guide.sections
      .map((section) => {
        const content = sections.get(section.id) || sections.get(
          // Try to match by iterating
          Array.from(sections.keys()).find(k => k.includes(section.id.split('-')[0])) || ''
        ) || '';

        if (matchingSections && !matchingSections.has(section.id)) {
          // Check if content matches search
          if (!content.toLowerCase().includes(searchQuery.toLowerCase())) {
            return null;
          }
        }

        return {
          id: section.id,
          title: section.title,
          children: (
            <SectionAnchor id={section.id}>
              {/* Special handling for mermaid diagrams */}
              {section.id === 'interview-flow' && (
                <MermaidDiagram diagramId="interview-flow" title="Interview flowchart" />
              )}
              {section.id === 'social-flow' && (
                <MermaidDiagram diagramId="social-post-flow" title="Social media posting flowchart" />
              )}
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  // Override table to add horizontal scroll
                  table: ({ children }) => (
                    <div className="overflow-x-auto -mx-2">
                      <table className="min-w-full text-sm">{children}</table>
                    </div>
                  ),
                  th: ({ children }) => (
                    <th className="px-3 py-2 text-left text-xs font-semibold text-sea-800 dark:text-sea-200 bg-sea-50 dark:bg-sea-900/50 border-b border-gray-200 dark:border-sea-700">
                      {children}
                    </th>
                  ),
                  td: ({ children }) => (
                    <td className="px-3 py-2 text-xs border-b border-gray-100 dark:border-sea-800">
                      {children}
                    </td>
                  ),
                  // Skip rendering mermaid code blocks (we render them separately)
                  code: ({ className, children, ...props }) => {
                    if (className === 'language-mermaid') return null;
                    return <code className={className} {...props}>{children}</code>;
                  },
                  pre: ({ children }) => {
                    const child = React.Children.toArray(children)[0];
                    if (React.isValidElement(child) && child.props?.className === 'language-mermaid') {
                      return null;
                    }
                    return <pre>{children}</pre>;
                  },
                }}
              >
                {content}
              </ReactMarkdown>
              <div className="mt-3">
                <ReadAloudButton
                  text={content.replace(/[#*`|]/g, '').replace(/\n+/g, ' ').slice(0, 2000)}
                />
              </div>
            </SectionAnchor>
          ),
        };
      })
      .filter(Boolean) as { id: string; title: string; children: React.ReactNode }[];
  }, [guide.sections, sections, matchingSections, searchQuery]);

  return (
    <div className="space-y-4 py-4">
      <h1 className="text-2xl sm:text-3xl font-display font-bold text-sea-900 dark:text-sea-100">
        {guide.title}
      </h1>

      {/* Controls bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <SearchBox onSearch={handleSearch} />
        </div>
        <div className="flex gap-2">
          {/* Version toggle */}
          <div className="flex rounded-xl border border-gray-200 dark:border-sea-700 overflow-hidden text-sm">
            <button
              onClick={() => setVersion('web')}
              className={`px-3 py-2 font-medium transition-colors ${
                version === 'web'
                  ? 'bg-sea-600 text-white'
                  : 'bg-white dark:bg-sea-900 text-gray-600 dark:text-gray-400'
              }`}
            >
              Web
            </button>
            <button
              onClick={() => setVersion('verbatim')}
              className={`px-3 py-2 font-medium transition-colors ${
                version === 'verbatim'
                  ? 'bg-sea-600 text-white'
                  : 'bg-white dark:bg-sea-900 text-gray-600 dark:text-gray-400'
              }`}
            >
              Verbatim
            </button>
          </div>
        </div>
      </div>

      {version === 'web' && (
        <p className="text-xs text-gray-500 dark:text-gray-400 italic">
          Web-formatted version — simplified for easy reading (Grade 6–8). Switch to "Verbatim" for the original source text.
        </p>
      )}

      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading guide content...</div>
      ) : (
        <Accordion
          items={accordionItems}
          defaultOpen={location.hash ? location.hash.slice(1) : 'executive-summary'}
        />
      )}
    </div>
  );
}
