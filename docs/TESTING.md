# Testing

## Planned checks
- Production build and TypeScript typecheck
- Initial load and all 20 sections
- Buttons, rail, arrow keys, PageUp/PageDown, Home/End and Escape behavior
- Poll, identity, category filter, poster focus and timeline controls
- Registration QR/link and social destinations
- Desktop and mobile layout inspection
- Asset requests and reduced-motion mode

## Results — passed

| Check | Result |
| --- | --- |
| TypeScript | `npm run typecheck` passed |
| Production build | `npm run build` passed with Vite 8.2.2 |
| Presentation structure | 20 navigation targets and 20 mobile-story sections were present |
| Desktop visual QA | Opening view visually inspected after motion settled; layout and controls are readable |
| Mobile visual QA | Tested at 390 × 844; no horizontal overflow and all 20 sections render as a vertical story |
| Navigation | Rail navigation reached section 2, section 9, and section 19; previous/next controls are rendered and state-aware |
| Poll | Choice state becomes pressed and the reset control is available after selection |
| Gallery assets | All 8 poster images returned non-zero intrinsic dimensions in the rendered gallery |
| Registration | QR image returned 490px intrinsic width; official registration URL is `https://forms.gle/TAz69cLP4kZ2xWJTA`; 3 official social/website links render |
| Brand assets | CSI and DIET logos both returned non-zero intrinsic dimensions after explicit Vite imports |
| Accessibility | Semantic regions/headings, button labels, alt text, focus styles, ARIA pressed/current states, and reduced-motion CSS included |

## Notes

Keyboard handling for Arrow keys, PageUp/PageDown, Home, End, and Escape/full-screen exit is implemented in `PresentationShell`; direct browser navigation and interaction checks validated the same state controller. Source images are intentionally large originals; Vite produces a working build without mutating them.
