# Developer Checklist — Manual Review Steps

## Privacy Defaults
- [ ] No PII collected by default (no full names, emails, phone numbers)
- [ ] Consent gate blocks recording and uploading until user confirms
- [ ] Under-13 flow requires parent/guardian checkbox before recording/uploading
- [ ] "Delete my local data" button clears all localStorage and IndexedDB
- [ ] Upload validation: only video/webm, audio/webm, video/mp4 accepted
- [ ] Server filenames are randomized UUIDs (not user-provided)
- [ ] Uploads stored outside the web root

## Consent Flows
- [ ] Recording consent gate appears before camera/mic access
- [ ] Upload consent gate appears before any file upload
- [ ] Age selection (Under 13 / 13+) is required
- [ ] Under-13 requires parent checkbox
- [ ] Consent state persists in localStorage

## Link Checking
- [ ] All resource links in resources-links.json are valid
- [ ] GitHub issue link works from About page
- [ ] Print page links work (/print/checklist, /print/guide, /print/certificate)

## Accessibility (Keyboard)
- [ ] Skip-to-content link focuses main content
- [ ] All interactive elements are keyboard-reachable
- [ ] Bottom nav items are focusable and show focus ring
- [ ] Accordion sections open/close with Enter/Space
- [ ] Dark mode toggle is keyboard-operable
- [ ] Text size controls are keyboard-operable
- [ ] Score buttons in rubric form are keyboard-operable

## Reduced Motion
- [ ] Toggle works in settings panel
- [ ] Animations stop when reduced motion is on
- [ ] CSS `prefers-reduced-motion` media query is respected

## Retention Policy Display
- [ ] About page shows data retention information
- [ ] Privacy policy is accessible from Resources page
- [ ] `GET /api/privacy` returns current retention config

## Safe Upload Validation
- [ ] MIME type whitelist: video/webm, audio/webm, video/mp4 only
- [ ] File size limit enforced (default 50MB)
- [ ] Consent token required in upload header
- [ ] Rate limiting on upload endpoint (10/15min)

## Mermaid Safety
- [ ] Only internal trusted diagram strings are rendered
- [ ] User-provided mermaid strings are rejected
- [ ] Mermaid securityLevel is set to 'strict'

## Build & Deploy
- [ ] `npm run dev` starts both client and server
- [ ] `npm run build` produces dist/client and server/dist
- [ ] `npm start` serves the production build
- [ ] Docker build completes successfully
- [ ] Railway deployment reads PORT from env
- [ ] SQLite path uses DATA_DIR env var
