# 레이아웃 배색 패키지 8종

공식 브랜드 정체성은 유지하고 콘텐츠에 맞는 배색을 선택합니다. Main Blue `#0032CD`, Deep Navy `#001E96`, Brand Black `#212121`, Mint `#55FFF0`는 그대로입니다. 아래 색은 **레이아웃용 선택 패키지**이며 새 공식 브랜드색·로고색이 아닙니다. 클래식 블루를 모든 화면에 강제하지 않습니다.

[실제 갤러리](./color-packages.html) · [JSON 정본](./tokens/color-packages.json) · [생성 CSS](./tokens/color-packages.css) · [기본 가이드](./VS_DESIGN_SYSTEM.md)

배색은 독립 축입니다. 구성·버튼·박스·배너는 [실제 Astryx 4가지 레시피](./ASTRYX_VARIATIONS.md)와 조합해 32가지로 비교할 수 있습니다. [오프라인 React 앱](./astryx-variations.html) / [예제 실행 방법](./examples/astryx/README.md). 아래의 간단한 HTML/CSS 코드는 배색 역할 설명용이며 Astryx 컴포넌트 구현을 대신하지 않습니다.

## 선택과 조합

| 패키지 / slug | 추천 용도·인상 | primary / accent | 어두운 섹션 background / accent | 매체에 적용하는 예 |
|---|---|---|---|---|
| 브랜드 블루 / `brand-blue` | 공식 소개·제안, 선명한 기준 | `#0032CD` / `#DCE8FF` | `#001E96` / `#B7D4FF` | 덱의 제목 띠·웹 주요 버튼·보고서 헤딩 |
| 포레스트 그린 / `forest` | 교육·지속가능성, 축적 | `#24563D` / `#DCE9CA` | `#173B2C` / `#C3DEA5` | 교육 덱 챕터·워크북 표·카드뉴스 큰 면 |
| 테라코타 / `terracotta` | 인터뷰·지역·행사, 온기 | `#963F29` / `#F5D7B7` | `#44281F` / `#FFC99F` | 인터뷰 표지·기사 인용·행사 웹 CTA |
| 딥 플럼 / `plum` | 문화·기획·인사이트, 깊이 | `#743864` / `#EBD6E8` | `#352337` / `#EAC4E3` | 기획 덱 표지·에디토리얼 카드·보고서 소제목 |
| 오션 틸 / `ocean-teal` | 기술·리서치, 연결 | `#12625F` / `#C8E9E0` | `#123C3B` / `#A7DDD2` | 리서치 덱·기술 웹 버튼·분석표 헤더 |
| 웜 앰버 / `amber` | 워크숍·모집·안내, 환대 | `#80500B` / `#F8D78E` | `#3F301C` / `#F3D087` | 모집 카드뉴스·워크숍 덱·안내 페이지 버튼 |
| 에디토리얼 슬레이트 / `slate` | 보고서·정책·데이터, 정돈 | `#3F5367` / `#DCE2E8` | `#242F3B` / `#C3D4E4` | 정책 보고서 표·편집 웹·정제된 제안 덱 |
| 더스티 로즈 / `rose` | 커뮤니티·대화, 부드러움 | `#943C53` / `#F1D6DC` | `#412731` / `#F0C1D0` | 대화 카드뉴스·커뮤니티 웹·스토리 보고서 |

모든 패키지는 밝은 바탕 60%, surface 20%, primary 15%, accent 5%를 시작점으로 권장합니다. 이는 대략적인 레이아웃 면적이며 글자 픽셀 비율이 아닙니다. 주제에 맞게 조절하되 한 장에 여러 패키지 primary를 섞지 않습니다. 어두운 표지는 darkBackground를 큰 면으로 사용하고 darkText와 darkAccent만 짝지어 읽기 대비를 보장합니다. 별도의 다크모드 제품이나 토글을 뜻하지 않습니다.

- **덱** — 표지/챕터는 darkBackground + darkText, 한 곳 강조는 darkAccent. 본문은 background 또는 surface, 제목은 primary. 로고는 해당 밝기용 승인 원본을 직접 배치합니다.
- **웹** — 배경은 background, 읽기 영역은 surface, 주요 버튼은 primary + onPrimary, 입력·보조 버튼 경계는 border, 포커스는 focus. 큰 강조면은 accent + onAccent.
- **카드뉴스** — 표지는 primary + onPrimary 또는 darkBackground + darkText, 본문은 background + text. 인용/요약 한 면은 accent + onAccent. 같은 원고·같은 위계에서 패키지만 바꿉니다.
- **보고서** — 인쇄 본문은 surface + text, 소제목은 primary, 표 헤더는 accent + onAccent, 푸터·설명은 textMuted. 인쇄 전 회색조·교정쇄에서 선과 라벨을 확인합니다. RGB 토큰은 CMYK 인증색이 아닙니다.

## Semantic 역할과 안전한 짝

JSON의 `shared`와 선택 패키지의 `tokens`를 합쳐 최종 역할 집합을 만듭니다. 공유값을 복사해 8번 관리하지 않습니다. CSS에는 합쳐진 완전한 패키지가 생성됩니다.

| 역할 | 용도 / 함께 쓰는 색 |
|---|---|
| background / surface | 페이지 바탕 / 본문 표면 |
| text / textMuted | 두 밝은 바탕 위 본문 / 작은 캡션. 둘 다 4.5:1 이상 |
| primary / onPrimary | 주요 버튼 배경 / 라벨. primary는 밝은 면의 제목·링크에도 가능 |
| accent / onAccent | 부드러운 강조 면 / 그 위 글자. accent 자체를 흰 바탕의 작은 글자로 쓰지 않음 |
| border | 밝은 바탕과 surface 위 컨트롤 경계. 3:1 이상. 장식 구분선과 의미 경계를 혼동하지 않음 |
| focus | 밝은 면의 3px 외곽선. 4px offset으로 버튼 채움과 분리 |
| darkBackground / darkText / darkTextMuted | 어두운 표지·섹션의 바탕 / 본문 / 설명 |
| darkAccent / onDarkAccent | 어두운 면 강조 / 밝은 강조 버튼의 라벨 |
| darkBorder / darkFocus | 어두운 면 컨트롤 경계 / 포커스. darkAccent와 같은 검증된 밝은 값 |

밝은 면의 focus를 darkBackground에 그대로 쓰지 않습니다. 다크 UI에서는 `darkFocus`와 `darkBorder`를 쓰고 버튼은 `darkAccent` + `onDarkAccent`로 만드세요. 갤러리의 어두운 섹션은 정적 표지라 다크 컨트롤을 추가하지 않습니다.

```html
<link rel="stylesheet" href="tokens/color-packages.css">
<section data-vs-palette="forest" class="story">
  <h2>연결에서 시작하는 다음 이야기</h2>
  <button type="button">주요 행동</button>
</section>
```

```css
.story { background: var(--vs-background); color: var(--vs-text); }
.story h2 { color: var(--vs-primary); }
.story button { background: var(--vs-primary); color: var(--vs-onPrimary); }
.story button:focus-visible { outline: 3px solid var(--vs-focus); outline-offset: 4px; }
```

상위 컨테이너의 `data-vs-palette`만 바꾸면 됩니다. 폰트는 로컬 Pretendard → Noto Sans KR → system-ui 순서이며 다운로드·외부 요청은 없습니다. 설치되지 않은 글꼴을 번들했다고 주장하지 않습니다.

## 상태는 배색과 독립적

success(✓ 완료), warning(△ 확인 필요), error(× 오류), info(i 안내)는 JSON의 `status`에서 관리합니다. CSS `--vs-status-success-color` / `--vs-status-success-background` 등의 짝을 사용하세요. 상태색을 패키지 primary로 덮지 않습니다. 녹색 배색 안에서도 완료는 **기호+완료 라벨+경계선**으로 구분합니다. 상태의 color/background는 4.5:1 이상이며 갤러리에 네 역할을 모두 표시합니다. 예시 상태는 실제 시스템 관측이 아닙니다.

## 여섯 범주 차트

`chart.colors`는 독립적인 범주 6색이며 순위·좋고 나쁨을 뜻하지 않습니다. `--vs-chart-1`부터 `--vs-chart-6`까지 제공합니다. 갤러리는 가상의 편집 흐름을 막대로 표시하고 각 행에 **직접 라벨 + 서로 다른 마커 + 수치**를 함께 붙입니다. 색을 못 구별해도 읽을 수 있습니다. 값은 디자인 예시라고 명시하며 회사 실적으로 사용하지 않습니다. 추가 시리즈는 임의 색을 끼우지 말고 차트 분할 또는 별도 검증을 합니다. 다크 차트는 이 흰 surface 영역을 넓은 콘텐츠 섹션으로 유지하거나 별도 대비 검증합니다.

## 금지와 예외 없는 기준

- 로고를 primary로 재색칠하거나 필터·반전·트레이싱·마스크·그림자·뒤 박스로 보정하지 않습니다. 밝은 자연 섹션에는 color-light, 어두운 자연 섹션에는 white-dark 원본 PNG를 직접 사용합니다. 기존 이미지 파일 바이트를 바꾸지 않습니다.
- TIPS `#D71C56`은 파트너 로고 전용입니다. 로즈 패키지 primary `#943C53`과 구분하고 TIPS색을 차용하지 않습니다.
- 플럼 단색 패키지는 허용하지만 AI풍 보라/파랑 그라데이션·네온은 여전히 금지입니다. primary끼리 섞어 무지개 버튼을 만들지 않습니다.
- Mint는 고정 브랜드 강조색이며 패키지마다 반드시 넣을 필요가 없습니다. 사용하면 1–2회 이내이며 작은 글자나 읽기 어려운 밝은 바탕 위 강조로 쓰지 않습니다.
- `#7F7F7F`를 작은 캡션·푸터에 무비판 복사하지 않습니다. 기존 블루 예시의 Mid Gray 라벨보다 이 가이드의 접근성 기준이 우선합니다.
- 배경 위 임의 투명도, 이미지 위 작은 글자, accent를 primary 글자로 교차 사용하는 것은 검증 범위 밖입니다. 실제 쌍을 다시 계산합니다.

## 변경·검증

정본은 `tokens/color-packages.json` 하나입니다. HTML/CSS의 색 값을 직접 편집하지 않습니다. 갤러리 구조/동작은 `scripts/color-packages.template.html`, 생성 로직은 stdlib Python입니다.

```sh
python3 scripts/build_color_packages.py
python3 scripts/build_color_packages.py --check
python3 -m unittest discover -s tests -v
git diff --check
```

테스트는 정확히 8종·고유 slug·고정 브랜드 4색·HEX·텍스트/버튼 라벨 4.5:1·focus/인터랙티브 경계 3:1·독립 상태·6범주·예시 토큰 사용·JSON/CSS parity·생성물 drift를 확인합니다. WCAG 쌍 검증은 전체 접근성 인증을 뜻하지 않습니다. 브라우저에서 키보드 선택·실제 포커스·375px/1440px 가독성·overflow·콘솔 오류·원본 로고를 별도 확인하세요.
