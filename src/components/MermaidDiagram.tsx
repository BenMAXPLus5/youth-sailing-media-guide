import React, { useEffect, useRef, useState } from 'react';
import { renderDiagram } from '../lib/mermaid';

interface MermaidDiagramProps {
  diagramId: 'interview-flow' | 'social-post-flow';
  title: string;
}

export default function MermaidDiagram({ diagramId, title }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    renderDiagram(diagramId, containerRef.current)
      .then(() => setError(null))
      .catch((err) => setError(err.message));
  }, [diagramId]);

  return (
    <div className="my-4">
      <h4 className="sr-only">{title}</h4>
      {error ? (
        <div className="p-4 bg-coral-50 dark:bg-coral-900/20 rounded-lg text-sm text-coral-700 dark:text-coral-300">
          Could not render diagram: {error}
        </div>
      ) : null}
      <div
        ref={containerRef}
        className="overflow-x-auto p-4 bg-white dark:bg-sea-900 rounded-xl border border-gray-200 dark:border-sea-700"
        role="img"
        aria-label={title}
      />
    </div>
  );
}
