/**
 * Mermaid diagram rendering — TRUSTED INTERNAL DIAGRAMS ONLY.
 * Never render user-provided mermaid strings (XSS risk).
 */

import mermaid from 'mermaid';

// Initialize mermaid with safe defaults
mermaid.initialize({
  startOnLoad: false,
  theme: 'default',
  securityLevel: 'strict',
  fontFamily: 'Inter, system-ui, sans-serif',
});

/** Trusted internal diagram definitions — only these are rendered */
const TRUSTED_DIAGRAMS: Record<string, string> = {
  'interview-flow': `flowchart TD
  A[Media or adult asks for interview] --> B{Is this approved by your coach/parent/event media lead?}
  B -- No --> C["Say: Please ask my coach/event media desk.\\nWalk away politely."]
  B -- Yes --> D["Take 5 seconds to breathe\\nDecide your 2-3 key messages"]
  D --> E[Answer the question in 1-2 sentences]
  E --> F[Bridge back to a key message]
  F --> G{Is the question about safety, an accident, or blaming someone?}
  G -- Yes --> H["Do not guess.\\nShow care.\\nShare only confirmed facts.\\nPoint to official updates."]
  G -- No --> I["Close with thanks\\n(team, volunteers, organizers)"]
  H --> J["Stop.\\nTell your coach/parent what was asked."]
  I --> J["Stop.\\nReview: Did you stay kind, clear, and safe?"]`,

  'social-post-flow': `flowchart TD
  A[You want to post] --> B[Pause 30 seconds]
  B --> C{Are you upset, embarrassed, or angry?}
  C -- Yes --> D["Do not post now.\\nWait 1 hour or ask a trusted adult."]
  C -- No --> E{"Does this include a minor's face/name,\\ninjury, or private location?"}
  E -- Yes --> F["Get permission OR remove details.\\nUse safer photo/words."]
  E -- No --> G{"Is it true and fair?\\n(No rumors, no blame)"}
  G -- No --> H[Fix it or don't post.]
  G -- Yes --> I["Write: 1 fact + 1 feeling + 1 lesson + 1 thank you"]
  I --> J{"Would you be OK if a coach/parent\\nread it out loud tomorrow?"}
  J -- No --> D
  J -- Yes --> K["Post.\\nThen: don't argue in comments."]
  K --> L["If harassment happens:\\nscreenshot, report, tell a trusted adult"]`,
};

export async function renderDiagram(diagramId: string, container: HTMLElement): Promise<void> {
  const definition = TRUSTED_DIAGRAMS[diagramId];
  if (!definition) {
    throw new Error(`Unknown diagram: ${diagramId}. Only trusted internal diagrams are allowed.`);
  }

  const uniqueId = `mermaid-${diagramId}-${Date.now()}`;
  const { svg } = await mermaid.render(uniqueId, definition);
  container.innerHTML = svg;
}

export function getDiagramDefinition(diagramId: string): string | null {
  return TRUSTED_DIAGRAMS[diagramId] ?? null;
}

export function getAvailableDiagrams(): string[] {
  return Object.keys(TRUSTED_DIAGRAMS);
}
