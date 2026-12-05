# VentureSquare Design System

Public AgentSkill for applying VentureSquare official brand/design rules.

벤처스퀘어 공식 디자인 시스템 공개 문서입니다.

- AgentSkill: [SKILL.md](./SKILL.md)
- Design guide: [VS_DESIGN_SYSTEM.md](./VS_DESIGN_SYSTEM.md)
- Layout color packages: [8종 배색 사용 가이드](./COLOR_PACKAGES.md) · [로컬 인터랙티브 갤러리](./color-packages.html)
- Astryx component variations: [4종 구성·버튼·박스·배너 가이드](./ASTRYX_VARIATIONS.md) · [실제 오프라인 앱](./astryx-variations.html) · [React example](./examples/astryx/README.md)
- Reusable tokens: [JSON source](./tokens/color-packages.json) · [generated CSS](./tokens/color-packages.css)
- Official logo assets: [`assets/venturesquare-logo/`](./assets/venturesquare-logo/)

## Logo usage

벤처스퀘어 로고는 고정 브랜드 자산입니다. 원본 비율을 유지해 사용해야 하며, 색상 변경·재구성·왜곡·효과 추가·크롭을 금지합니다.

## Public repository

Canonical public URL: https://github.com/VScommonBot/venturesquare-design-system

This extension applies to the user-selected `VSMedia-kr/venturesquare-design-system-public-sync` repository. Historical upstream links here and in SKILL.md are retained as references, not reassigned by this update.

## Extended layout palettes

The four official brand colors and all logo assets remain fixed. Eight optional semantic layout packages let slides, web pages, editorial cards, and reports use green, terracotta, plum, teal, amber, slate, or rose instead of always blue. These are not new official logo colors. Existing blue templates are the **classic default**, not a restriction on the packages. See [COLOR_PACKAGES.md](./COLOR_PACKAGES.md) for role pairings, dark sections, accessibility, status/chart colors, and misuse rules.

Open `color-packages.html` directly from a local clone; no server, package install, or network is needed. Change `tokens/color-packages.json`, then run `python3 scripts/build_color_packages.py`. Verify with `python3 scripts/build_color_packages.py --check` and `python3 -m unittest discover -s tests -v`.

Internal VentureSquare design materials may be reflected here only after removing private, operational, or non-design information.


## Logo asset rule

Use VentureSquare logos only as SVG or transparent-background PNG. JPG logo files are intentionally excluded from final/public application because backgrounds and compression artifacts can be introduced.

Approved current assets:

- `assets/venturesquare-logo/[벤처스퀘어]Logo.ai` — original multi-variant source
- `assets/venturesquare-logo/벤처스퀘어_Logo.svg` — vector source
- `assets/venturesquare-logo/variants/*.png` — exported transparent PNG variants by context:
  - English two-line / one-line: color-light, white-dark, black-mono
  - Korean one-line / stacked: color-light, white-dark, black-mono
  - Symbol only: color-light, white-dark, black-mono

## Template screenshots

These GPT-image2-generated public-safe mock screenshots show recommended layout direction. Official logo assets are added after generation using SVG or transparent-background PNG only, without a backing box; image models must not redraw logos.

![Presentation cover template](./assets/template-screenshots/slide-cover-template.png)

![Presentation content template](./assets/template-screenshots/slide-content-template.png)

![Website landing template](./assets/template-screenshots/website-landing-template.png)

![Report document template](./assets/template-screenshots/report-document-template.png)
