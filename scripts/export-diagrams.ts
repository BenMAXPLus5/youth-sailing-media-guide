/**
 * Export Mermaid diagrams to SVG and PNG using @mermaid-js/mermaid-cli.
 * Run: npx tsx scripts/export-diagrams.ts
 *
 * Requires: @mermaid-js/mermaid-cli (installed as dev dependency or via npx)
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const OUTPUT_DIR = path.resolve('public/diagrams');
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const diagrams: Record<string, string> = {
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

async function main() {
  console.log('Exporting Mermaid diagrams...');

  for (const [name, definition] of Object.entries(diagrams)) {
    const inputPath = path.join(OUTPUT_DIR, `${name}.mmd`);
    const svgPath = path.join(OUTPUT_DIR, `${name}.svg`);
    const pngPath = path.join(OUTPUT_DIR, `${name}.png`);

    // Write the mermaid definition to a temp file
    fs.writeFileSync(inputPath, definition);

    try {
      // Export SVG
      execSync(`npx -y @mermaid-js/mermaid-cli mmdc -i "${inputPath}" -o "${svgPath}" -t default`, {
        stdio: 'inherit',
      });
      console.log(`  Created: ${svgPath}`);

      // Export PNG
      execSync(`npx -y @mermaid-js/mermaid-cli mmdc -i "${inputPath}" -o "${pngPath}" -t default`, {
        stdio: 'inherit',
      });
      console.log(`  Created: ${pngPath}`);
    } catch (err) {
      console.warn(`  Warning: Could not export ${name}. Install @mermaid-js/mermaid-cli for diagram export.`);
    }

    // Clean up temp file
    fs.unlinkSync(inputPath);
  }

  console.log('Done!');
}

main();
