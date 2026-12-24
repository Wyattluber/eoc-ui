# eoc-ui

The shared look of the dashboards (SorinScripts admin, GuildOtter, the server panel and whatever comes next).
One place for the theme and the pieces, so a change reaches every project by a version bump instead of by hand.
The design is the one of the SorinScripts admin dashboard, taken from there on 12.12.2026.

## What is in it

| Import | What |
|---|---|
| `@wyattluber/eoc-ui/theme.css` | Tailwind v4 theme: tokens, neutrals, base rules, the tab animation |
| `@wyattluber/eoc-ui/fonts.css` | Instrument Sans, Bricolage Grotesque, JetBrains Mono |
| `@wyattluber/eoc-ui/tokens.css` | The same colours and type as plain custom properties (`--eoc-...`), for pages without Tailwind |
| `@wyattluber/eoc-ui` | React pieces, see below |

React pieces:

- `AppShell`: the whole frame (bar on top, areas as pills, pages of the area as tabs, title, page). Parts on their own:
  `TopBar`, `Brand`, `AreaNav`, `PageTabs`, `ProfileMenu`, `StatusPill`, `StatusDot`.
- `PageTabs` and the page links in `AppShell` open a menu when the links no longer fit. The compact view keeps the host router's links.
- `Segmented` takes `options` (value and label), `value`, `onChange`, an optional accessible `label` and `disabled`. Use `variant="tabs"` for underlined buttons. Both styles switch to a dropdown when the row outgrows its container. Use `Choice` for a permanent dropdown.
- `ListTable` includes search, sorting, paging and CSV export. Overflowing tables stack automatically. Pass `cards={{ below: 900, columns: 2 }}` to show compact cards below 900 pixels of available width. The first column is the heading. Unlabelled action columns stay at the bottom.
- Give flex and grid parents `min-w-0` so they can shrink to the available space.
  Texts come from `labels` (`LIST_TABLE_EN`, `LIST_TABLE_DE`).
- `CardRows`, `Masonry`, `Wide`: cards side by side. In `CardRows` two cards in a row share one height and keep
  their place, and a card left alone at the end spans the row (pages where things are set). In `Masonry` cards of
  unequal height are dealt into columns that end on one line (pages that only show things). `Wide` spans the row
  in both. The columns and the gap come from `className` (default `gap-6 xl:grid-cols-2`).
- `StatTile`, `ToneText`, `CopyButton`.
- The base components: `Button`, `Card`, `Badge`, `Input`, `Textarea`, `Label`, `Checkbox`, `Switch`, `Select`, `Tabs`,
  `Dialog`, `AlertDialog`, `Sheet`, `Tooltip`, `Table`, `Progress`, `Separator`, `Skeleton`, `Alert`, and `cn`.

## Use in a project

    npm install github:Wyattluber/eoc-ui#v0.1.0

```css
@import "tailwindcss";
@import "@wyattluber/eoc-ui/fonts.css";
@import "@wyattluber/eoc-ui/theme.css";
@source "../node_modules/@wyattluber/eoc-ui/dist";
```

```tsx
import { AppShell, Brand, ListTable } from "@wyattluber/eoc-ui";

<AppShell brand={<Brand name="Sorin" accent="Scripts" badge="Admin" />} areas={areas} pathname={pathname} link={RouterLink} title="People">
  ...
</AppShell>
```

The shell knows no router. `pathname` is the current path, `link` is the component it renders links with
(`{ to, className, children, onMouseEnter }`); without it links are plain anchors.

## A project with its own colour

The accent is Tailwind's violet scale. After the imports:

```css
:root { --primary: #22c55e; --ring: #22c55e; }
@theme { --color-violet-300: #86efac; --color-violet-400: #4ade80; --color-violet-500: #22c55e; --color-violet-600: #16a34a; --color-violet-700: #15803d; }
```

Name, mark and label come through `Brand`.

## Work on it

    npm install
    npm run typecheck
    npm run bundle        # writes dist/, which is committed

A tag `vX.Y.Z` is a release. Projects pin a tag and move to a newer one on purpose.
