# Decisions

## D-01 — CSS-first animation
The reference shows polished, restrained transitions. CSS transforms, opacity changes, and `prefers-reduced-motion` handling achieve that result with lower dependency and runtime cost than a dedicated motion library.

## D-02 — Latest team list wins
`Panel-Members-Updated.txt` is the source used for the team section because it adds Photography and is named as an update. Text is transcribed exactly, including the `Principle` and `Jaswant N` source spellings.

## D-03 — NCTCT media exception
NCTCT supplied images can be used even when they include people because the master brief explicitly makes NCTCT the sole photography exception. No other event or team photography is rendered.

## D-04 — No inferred pricing or dates
Poster details and implied workshop information are not transferred into membership/upcoming sections. Only official supplied registration URL, links, event names, awards, and team data are relied upon.

## D-05 — Explicit Vite asset imports
Initial visual QA showed that a parameterised `new URL()` helper did not package external project assets in Vite. The presentation now uses explicit static imports in `src/data.ts`, ensuring every rendered brand, poster, award, NCTCT, and QR asset is copied into production output and checked by the browser.
