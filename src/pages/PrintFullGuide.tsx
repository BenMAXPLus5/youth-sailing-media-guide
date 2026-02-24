import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { loadGuideMarkdown } from '../lib/content';

export default function PrintFullGuide() {
  const [markdown, setMarkdown] = useState('');

  useEffect(() => {
    loadGuideMarkdown('web').then(setMarkdown);
  }, []);

  return (
    <div className="max-w-3xl mx-auto py-8 print:py-0">
      <div className="prose prose-sm dark:prose-invert max-w-none print:text-black">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            // Skip mermaid blocks for print
            code: ({ className, children, ...props }) => {
              if (className === 'language-mermaid') {
                return <p className="italic text-gray-500">[See flowchart in the web version]</p>;
              }
              return <code className={className} {...props}>{children}</code>;
            },
            table: ({ children }) => (
              <div className="overflow-x-auto">
                <table className="min-w-full text-xs border border-gray-300">{children}</table>
              </div>
            ),
            th: ({ children }) => (
              <th className="px-2 py-1 text-left text-xs font-semibold bg-gray-100 border border-gray-300">
                {children}
              </th>
            ),
            td: ({ children }) => (
              <td className="px-2 py-1 text-xs border border-gray-300">{children}</td>
            ),
          }}
        >
          {markdown}
        </ReactMarkdown>
      </div>

      <div className="mt-8 text-center text-xs text-gray-400 border-t pt-4">
        Youth Sailing Media Guide — Full Guide Print Version
      </div>

      <div className="mt-6 text-center no-print">
        <button onClick={() => window.print()} className="btn-primary">
          Print full guide
        </button>
      </div>
    </div>
  );
}
