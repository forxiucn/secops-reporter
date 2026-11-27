# @forxiucn/secops-reporter — security incident report

## Where the plugin appears

| Seat | Default | What controls it |
| --- | --- | --- |
| Settings → 安全事件报告 | **on** | the "在「设置」中显示" switch |
| Left sidebar icon rail | off | the "在左侧菜单中显示" switch |

Both switches and the logo live in one page, reachable from Settings (the default
entry) and, when enabled, from the sidebar entry.

## Custom logo

The settings page accepts a PNG / JPEG / WebP / SVG up to 200 KB, either uploaded
from disk or given as an `https:` URL, a relative path, or a `data:` URI. The value
is stored in this browser and drives:

* the report's top-left brand mark, and
* the left-sidebar entry icon.

Generated reports pick it up through the second argument:

```js
import { renderSecurityReport, DEFAULT_DATA } from '@forxiucn/secops-reporter/template';

const html = renderSecurityReport({ en, zh }, { logo: 'https://example.com/logo.svg' });
```

`logo` accepts the same forms the settings page does; `brandName` sets the image's
alt text. Omit both to keep the built-in shield.


Renders one self-contained HTML file: inline CSS, inline JS, embedded SVG sprite,
no network access at all.

## Bilingual output

```js
import { renderSecurityReport, DEFAULT_DATA } from '@forxiucn/secops-reporter/template';

// One language
const en = renderSecurityReport(DEFAULT_DATA);

// Two languages, one page, switchable in the top bar
const html = renderSecurityReport({ en: EN_LEDGER, zh: ZH_LEDGER });
```

`renderSecurityReport(data, opts)`:

| `data` | Output |
| --- | --- |
| a ledger object | single-language page, no switch |
| `{ en, zh }` | one page; `EN / 中文` in the top bar swaps every string |

## How the switch works

The builders are pure string functions, so rendering the same ledger twice yields
two documents with identical tag structure and different text. At build time the two
are walked in lockstep:

* text that differs becomes `<span class="i18n" data-en-html="…" data-zh-html="…">`
  (a `<tspan>` inside SVG, so map labels switch too) — the run is stored as HTML, so
  inline `code` and `**bold**` survive even when the two languages mark up different words;
* an attribute that differs (`title`, `aria-label`, `alt`, `placeholder`) keeps the
  English value and gains `data-en-<name>` / `data-zh-<name>` twins;
* anything structural that differs is a build error, not a silent mismatch.

At runtime `90-lang.js` swaps those runs, re-fills `IR.L` in place (the modules hold
references to it, so the stage, the rail and the indicator search all follow), redraws
the stage, and repaints the labels the modules render themselves through `IR.T()`.
The choice persists in `localStorage`; `?lang=zh` overrides it.

## Translatable surface

Everything prose lives in the ledger:

* `meta`, `intro`, `kpis`, `summary`, `chapters`, `steps`, `legend`, `glossary`,
  `impact`, `response`, `lessons`, `artex`, `limits`, `infrastructure`, `iocs`,
  `map_nodes[].label`, `map_groups[].label`, `stage_legend`, `menu_sections`,
  `return_nov18`
* `ui` holds the chrome labels (buttons, table headers, filter chips, placeholders)
* `meta.actors` holds the two actor chips

Deliberately *not* translated: `evidence.lines` (raw log excerpts), indicator
`value`s, ids, timestamps and HTTP status codes.

Missing keys fall back to the `en` ledger, so a partially translated ledger still
renders correctly — an untranslated paragraph simply stays in English.

## Fonts and layout

The CSS stack is `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto,
"Helvetica Neue", Arial, sans-serif` for body text and `"Iowan Old Style",
"Palatino Linotype", Palatino, Georgia, "Noto Serif", "Liberation Serif",
"Times New Roman", serif` for display type, so Chinese falls through to the system
CJK face (`PingFang SC` / `Noto Sans CJK` / `Microsoft YaHei`) without a webfont.
