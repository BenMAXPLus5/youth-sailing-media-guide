import { describe, it, expect } from 'vitest';
import { getDiagramDefinition, getAvailableDiagrams } from '../../src/lib/mermaid';

describe('mermaid safety', () => {
  it('returns trusted diagram definitions', () => {
    const def = getDiagramDefinition('interview-flow');
    expect(def).toBeTruthy();
    expect(def).toContain('flowchart');
  });

  it('returns null for unknown diagrams', () => {
    expect(getDiagramDefinition('unknown-diagram')).toBeNull();
    expect(getDiagramDefinition('<script>alert(1)</script>')).toBeNull();
  });

  it('lists available diagrams', () => {
    const diagrams = getAvailableDiagrams();
    expect(diagrams).toContain('interview-flow');
    expect(diagrams).toContain('social-post-flow');
    expect(diagrams.length).toBe(2);
  });
});
