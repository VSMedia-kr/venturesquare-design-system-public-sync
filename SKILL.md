---
name: venturesquare-design-system
description: Public VentureSquare brand/design system skill for creating VentureSquare-branded presentations, web pages, documents, reports, and visual assets. Use when applying VentureSquare official colors, typography, logo rules, PPT/HTML/document layout patterns, or when checking whether a design follows the public VentureSquare design guide.
---

# VentureSquare Design System

Public AgentSkill for applying VentureSquare's official visual identity to presentations, web pages, documents, reports, and other public-safe design artifacts.

Use this skill when:
- creating or reviewing VentureSquare-branded PPT/Slides, HTML pages, reports, one-pagers, PDFs, or visual assets
- applying VentureSquare official colors, typography, logo usage, and layout rules
- checking whether a design follows the public VentureSquare design guide
- generating public-facing brand materials that must avoid internal/private VentureSquare context

Do **not** use this skill for internal operations, credentials, private memos, HR/finance/legal details, unreleased business data, or Google Workspace permission policy. Those belong in private/internal skills.

## Canonical reference

Read `VS_DESIGN_SYSTEM.md` when you need detailed brand rules, PPT template structure, HWP/document patterns, color ratios, or typography scale.

Public repository:
`https://github.com/mse-lang/venturesquare-design-system`

## Official identity

- Brand: VentureSquare / 벤처스퀘어
- Tagline: `Connect, Build, Grow`
- Positioning: `Venture Square, Korea's Startup Hub` / `대한민국 스타트업 허브`
- Core pillars: connection, accumulation, trust

## Color tokens

Use the official palette first:

- Main Blue: `#0032CD` — primary accent, logo slash, headers, key messages
- Deep Navy: `#001E96` — dark primary backgrounds and serious emphasis
- Brand Black: `#212121` — text, dark sections, cover backgrounds
- Mint Accent: `#55FFF0` — sparse highlight only, usually 1–2 uses per page/slide
- White: `#FFFFFF` — primary canvas
- Light Gray: `#F2F2F2` — table headers, disabled boxes, section separation
- Border Gray: `#D9D9D9` — borders and dividers
- Mid Gray: `#7F7F7F` — captions, footer, secondary text

Avoid generic AI purple/blue gradients, neon glows, random decorative colors, and pure black `#000`.

## Typography

- Primary family: Pretendard
- Korean headlines: Pretendard Bold
- Body: Pretendard Regular/Medium
- Fallback: Noto Sans KR
- Korean body line height: 150–160%
- Korean headline line height: 120–130%
- Use tabular figures or bold numeric emphasis for KPIs.

## Logo lock and variant selection: mandatory

The VentureSquare logo is a fixed brand asset. It must not be recreated, approximated, or modified. Select the correct approved logo variant for the background and production context.

Use only approved assets in `assets/venturesquare-logo/`:

- `official-logo-full-color.jpg` — primary full-color lockup for white/light backgrounds. Use this by default on white, light gray, or very pale neutral backgrounds.
- `official-logo-full-black.jpg` — monochrome black lockup for black-and-white printing, fax/scans, low-color documents, or when color output is not guaranteed. Use on white/light backgrounds only.
- `official-logo-full-main-alt.jpg` — owner-supplied alternate full lockup. Use only when the layout specifically needs that approved alternate; do not treat it as a source for cropping or recoloring.
- `official-symbol-main.jpg` — primary color symbol-only mark for compact spaces on white/light backgrounds. Use when the full wordmark would be too small, but the brand context is already clear.
- `official-symbol-black.jpg` — monochrome symbol-only mark for black-and-white or one-color use on white/light backgrounds.
- if available, vector originals such as `[벤처스퀘어]Logo.ai` and `벤처스퀘어_Logo.svg` — preferred for production artwork when exact rendering is required.

Variant selection rules:
- **White/light background**: use `official-logo-full-color.jpg`; use `official-symbol-main.jpg` only for compact UI/icon placement.
- **Dark background** such as Brand Black `#212121`, Deep Navy `#001E96`, Main Blue `#0032CD`, or dark photo overlays: use an approved white/reversed logo asset if it exists. If no approved white/reversed asset is bundled, ask for it; do **not** create one by recoloring.
- **Black-and-white / grayscale / low-color output**: use `official-logo-full-black.jpg` or `official-symbol-black.jpg` on white/light backgrounds.
- **Photo or busy image background**: do not place the logo directly. Put it on a solid brand-safe backing panel first: White for full-color/black variants, or Brand Black/Deep Navy only with an approved white/reversed variant.
- **Small sizes**: prefer the symbol-only approved asset when the full wordmark would fall below the minimum readable size.

Hard rules:
- Do **not** recolor, gradient-map, trace, redraw, crop, mask, or approximate the logo with text/CSS/vector shapes.
- Do **not** distort aspect ratio. Scale proportionally only.
- Do **not** alter internal whitespace, symbol-wordmark spacing, or the blue slash.
- Do **not** add shadows, outlines, glow, tilt, patterns, or watermark effects.
- Do **not** use the logo as a decorative background or repeated motif.
- Keep clear space around the logo at least 1/2 of the symbol width.
- If the correct variant for the background is missing, ask for an approved asset instead of generating one.

## PPT / slide pattern

For VentureSquare presentations:

- Cover: Brand Black `#212121` background with Main Blue `#0032CD` lower band; white logo on dark background.
- Chapter divider: left photo or visual area plus Main Blue chapter index block; right Brand Black content area.
- Content slide: White background with Main Blue header band, clear footer, two-digit page number.
- Diagram/chart: White background; Main Blue/Deep Navy primary nodes; Light Gray secondary boxes; Mint used sparingly for highlights.
- Closing/contact: Brand Black top + Main Blue bottom split.

Prefer tables, diagrams, process boxes, and clear sectioning over generic SaaS card spam.

## Web / HTML pattern

For public web pages:

- Prefer editorial left-aligned layout over generic centered hero.
- Use one primary accent: Main Blue. Mint is a sparse highlight, not a background theme.
- Keep Korean text readable: balanced line breaks, sane max-width, sufficient contrast.
- Include visible focus states, hover/active states, loading/empty/error states where applicable.
- Do not use decorative motion that harms readability or performance.

## Document/report pattern

For public reports and documents:

- White canvas, Brand Black body text, Main Blue headings or section bars.
- Tables: Light Gray header, Border Gray grid, Brand Black cell text.
- Footers: Mid Gray, page number, document title.
- Keep public-safe copy; exclude private operations, internal systems, credentials, personal data, or unreleased business details.

## Template screenshot examples

GPT-image2-generated virtual template screenshots are included under `assets/template-screenshots/` as public-safe visual references. They are mockups, not production templates. Use them to understand layout density, palette balance, and logo placement rules.

- Presentation cover: `assets/template-screenshots/slide-cover-template.png`
- Presentation content slide: `assets/template-screenshots/slide-content-template.png`
- Public website landing page: `assets/template-screenshots/website-landing-template.png`
- Report/document page: `assets/template-screenshots/report-document-template.png`

Important: screenshots use official logo assets pasted after layout generation. Do not ask image models to redraw or approximate the logo.

## Review checklist

Before finalizing a VentureSquare-branded artifact:

1. Logo uses an approved original asset with proportional scaling only.
2. Official colors are used; Mint is sparse.
3. Pretendard/Noto Sans KR typography and Korean readability are preserved.
4. Layout follows the appropriate PPT/web/document pattern.
5. No fake placeholder data, generic SaaS clichés, or internal/private information appears.
6. Accessibility basics are covered: contrast, focus, states, readable type.
7. If publishing publicly, only public-safe information is included.
