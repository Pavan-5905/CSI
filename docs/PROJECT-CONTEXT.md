# Project Context

## Objective
Create a 20-section, presenter-controlled awareness experience for the DIET CSI Student Chapter. It is a responsive interactive keynote—not a conventional site or a static slideshow.

## Audience and purpose
Primary audience: DIET students, especially freshers. The presentation helps attendees see a concrete place for themselves in the chapter and provides an immediate registration route.

## Design direction
Premium, dark, editorial technology aesthetic: near-black navy base, CSI/DIET blues, restrained cyan accents, and gold used only for recognition. Supplied posters and award artwork are evidence; event or team photographs are excluded. NCTCT media is the sole intentional photographic exception.

## Architecture
React + TypeScript + Vite. A single presentation controller keeps the active section in state, offers keyboard/touch/click navigation, and renders structured content data through reusable section layouts. CSS handles transitions and reduced-motion fallbacks without a heavyweight animation dependency.

## Constraints
- No invented statistics, fees, dates, roles, people, awards, or claims.
- Event and team photographs are not used.
- Membership fees and upcoming-event dates are deliberately absent because no authoritative source was supplied.
- Original supplied assets remain untouched.

## Asset inventory
- 2 brand marks in `01-branding/`
- 8 event posters in `02-event-posters/`
- 2 recognition visuals in `03-achievements/`
- Registration QR and four official destinations in `04-registration-and-social/`
- Conducted events, upcoming events, and team list in `05-content/`
- 8 user-supplied NCTCT images in `07-nctct/` (one is used in the NCTCT feature; photography is allowed for that exception)

## Current state
Implementation and QA are complete. The deployable Vite build is in `08-web-output/`, with a generated `dist/` directory created by the production build.
