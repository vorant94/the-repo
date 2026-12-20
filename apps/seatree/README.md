# Seatree

Israel's parties, election by election. A static Vite + React + TypeScript site using the official `d3-sankey` layout module.

## Development

From the repository root:

```sh
pnpm --filter seatree run start:dev
pnpm --filter seatree run test
pnpm --filter seatree run test:watch
pnpm --filter seatree run ts:check
pnpm --filter seatree run build
pnpm --filter seatree run start:prod
```

The production site is emitted to `apps/seatree/dist` and uses relative asset paths for static hosting. There is no backend or runtime data fetching. Font styling uses Google Fonts with local fallbacks.

Tests use Vitest with automatic test discovery and the existing Vite configuration. The current data and layout tests use the default Node environment; component tests can introduce a DOM or browser environment when needed.

## Scope

- Every Knesset election from 1949 through 2026; seat-winning electoral lists only.
- Exact seat-sized nodes, identity colors, and tapering ribbons for continuity, splits, mergers, and joint lists.
- Opens at the latest election, with horizontal scrolling back through history, seat details on hover/focus/tap, election badges, and accessible result tables with sources.
- English, Russian, and Hebrew interfaces, with the whole timeline mirrored for Hebrew and romanized party names or established abbreviations in every language. Hebrew chronology runs right to left and opens at the latest election on the left; English and Russian run left to right and open on the right.
- Automatic light/dark theme based on device preferences.
- No range controls, party selection, or coalition/opposition classification.

## Preferences and debugging

Theme follows `prefers-color-scheme`, including changes while the page is open. Language uses the first supported entry in the browser's preferred languages, recognizing regional variants and legacy Hebrew `iw` locales, and falls back to English. Language changes reported by the browser update the page. Party names stay romanized in every language.

Use query parameters to override preferences for debugging:

```text
/?theme=dark&lang=he
/?theme=light&lang=ru
/?theme=system&lang=auto
```

Supported theme overrides are `light` and `dark`; `system`, missing values, and invalid values follow the device. Supported language overrides are `en`, `ru`, and `he`; `auto`, missing values, and unsupported values use browser preferences. Overrides are independent and aren't persisted in storage. Reload after editing the query string.

See [dataset notes and references](src/history/README.md) for provenance, lineage conventions, and badge definitions. Tests check seat totals, valid adjacent-election connections, and the unequal split/merger geometry. Historical interpretations remain a separate editorial review concern.
