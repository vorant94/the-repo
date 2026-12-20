# Seatree

Static Vite + React + TypeScript website showing Knesset election results and electoral-list lineage. D3's official `d3-sankey` module computes the layout; React renders SVG.

- Keep the initial interface focused on the diagram: no filters, party selection, or coalition/opposition classification. Open at the latest election; horizontal scrolling travels back through earlier elections.
- Put component styles in colocated `.module.css` files. Keep only document defaults, shared tokens, and resets in `src/index.css`.
- Use Vitest for tests, with automatic test discovery. Add a DOM or browser environment when tests need one.
- Support English, Russian, and Hebrew UI text based on browser language preferences. Mirror the timeline, headings, ribbons, and label placement for Hebrew: chronology runs right to left, with the latest election at the left edge. English and Russian run left to right. Always use romanized original party names or familiar abbreviations: Beyahad, HaAvoda, Kahol Lavan, and Mafdal.
- Follow device color-scheme preferences automatically. Support debug overrides `?theme=light|dark|system` and `?lang=en|ru|he|auto`; unsupported values fall back to automatic preferences.
- One column per Knesset election, one node per seat-winning electoral list, including joint lists. Do not add a column for the 2001 prime-minister-only election.
- Node heights must remain proportional to election seats, with every election totaling 120. Connections represent organizational lineage, never inferred voter movement.
- Ribbons may widen or narrow between elections. Branch proportions are a visual convention, not measured seat transfers.
- Keep data and source references checked in under `src/history`. Record sources for historical changes and election badges; do not infer early elections from elapsed Gregorian years.
- No backend, automatic fetching at runtime, or deployment scripts until requested.

Run `pnpm --filter seatree run ts:check` and `pnpm --filter seatree run build`. Run Biome from the repository root.
