# Component Map

| Component | Purpose | Sections |
| --- | --- | --- |
| `PresentationShell` | State, input handling, fullscreen, active view | all |
| `ProgressRail` | 20-step progress/navigation | all |
| `SectionFrame` | Heading, index, supporting copy | all |
| `ChoiceCard` | Accessible selectable interaction | 2, 4, 8 |
| `EventGallery` / `PosterCard` | Poster-only carousel/focus viewer | 9 |
| `TeamGrid` / `TeamCard` | Initial-led no-photo team presentation | 14 |
| `FlowStage` / `Timeline` | Sequential visual storytelling | 12, 13, 15, 19 |
| `QRCard` | QR and official registration destination | 19 |

## Implemented data modules

`src/data.ts` centralizes the 20-section metadata, imported asset registry, conducted-event gallery, awards, team roster, and official links. `src/App.tsx` composes presentation state and the 20 scoped section bodies around that data.
