# Astryx 구성 배리에이션

배색만 바꾸지 않고 실제 Meta Astryx 컴포넌트의 배치·버튼·콘텐츠 박스·배너 구성을 바꿉니다. 기존 8종 배색과 공식 브랜드 4색·로고 원본은 그대로 유지합니다.

- [실행 가능한 React 예제](./examples/astryx/README.md)
- [소스](./examples/astryx/src/Page.tsx)
- [오프라인 미리보기](./astryx-variations.html) — CLI가 실제 React/Astryx 앱을 단일 HTML로 내보낸 파일. 다운로드한 뒤 브라우저에서 열면 선택과 버튼 데모가 동작합니다. 네트워크·저장·발송 없음.

## 4가지 구성 × 8가지 배색

| 레시피 | 구성과 콘텐츠 박스 | 버튼 형태 | 배너 |
|---|---|---|---|
| `editorial` 에디토리얼 스플릿 | 제목/본문 2열, 평면 사각 Card, 모바일에서 순차 배치 | 각진 사각 (`--radius-none`) | accent + text 역할의 분할 Section |
| `operations` 컴팩트 오퍼레이션 | 안내 → 구분선 있는 세로 작업행 → 독립 콘텐츠 Card | 작은 라운드 사각 (`--radius-inner`) | 상태 의미를 유지하는 전체 폭 Banner |
| `community` 라운드 커뮤니티 | 중앙 헤드라인, 넓은 간격, muted Card와 초대 Section | 필 (`--radius-full`) | accent + text 역할의 중앙 CTA 면 |
| `campaign` 볼드 캠페인 | 어두운 큰 메시지 면 → 밝은 2열 요약 | 기본 소프트 사각 (`--radius-element`), 큰 크기 | 중첩 dark Theme의 darkBackground + darkText, darkAccent + onDarkAccent |

같은 반경만 이름을 바꾼 네 카드가 아닙니다. 레이아웃의 읽기 순서와 열·행·센터링·강조 면이 달라집니다. 별도의 shape prop을 꾸며내지 않으며, 버튼·Card 모양은 지원되는 `defineTheme.components.button/card.base.borderRadius` API로 지정합니다. 컴포넌트를 포크하거나 재구현하지 않습니다.

두 Selector는 독립 축입니다. 팔레트 목록/이름/역할은 `tokens/color-packages.json`을 직접 import하므로 8개 목록을 다시 유지하지 않습니다. JSON의 `shared` + 패키지 `tokens`를 Astryx의 semantic tokens로 매핑합니다. primary/onPrimary, accent/text, darkAccent/onDarkAccent를 분리하며 info/success/warning/error는 JSON의 고정 상태색과 기호/라벨로 유지합니다. 고정 브랜드 4색은 새 레시피의 의무 배색이 아닙니다.

## 실제 API와 재사용 방법

`src/Page.tsx`의 `recipes`와 `themes`가 레시피 설정과 의미 토큰 연결의 전부입니다. 자체 framework나 가짜 Astryx wrapper는 없습니다. 필요한 분기의 JSX를 옮기고 해당 Theme로 감싸 사용합니다. 페이지 region은 Section/Layout, 독립 콘텐츠는 Card, 입력은 Selector, 행동은 Button, 읽기 콘텐츠는 Heading/Text, 상태 안내는 Banner입니다. 로고는 원본 PNG 직접 import 예외입니다. gallery-hero 템플릿의 Layout → LayoutContent(padding 6) → VStack(gap 10), 중앙 VStack(gap 6/3), paired HStack, 반응형 Grid 구성을 기반으로 내용을 교체하고 다른 레시피는 작업 목적에 맞게 행/분할/강조 면으로 확장했습니다. 원본 placeholder 이미지는 복사하지 않았습니다.

이 예제는 **동적 테마를 비교하는 클라이언트 갤러리**라 `defineTheme()` 런타임 테마를 사용합니다. 정적 서비스/SSR 배포에서는 선택한 테마를 `astryx theme build`로 먼저 빌드하고 생성 CSS/모듈을 연결하세요. 갤러리 전체를 기존 서비스 shell 교체 명령으로 해석하지 않습니다. 기존 서비스에는 필요한 컴포넌트부터 일부 적용합니다.

## 버전·출처·라이선스

2026-12-05 확인. Astryx core/cli/theme-neutral **0.7.19** 고정, React 19.2.1, StyleX 0.19.0. `package-lock.json`에 전이 의존성까지 기록합니다. beta/main 최신 버전으로 자동 이동하지 않습니다.

- upstream: https://github.com/meta/astryx (Meta Platforms, Inc., MIT)
- CLI 문서: `astryx build`, `template gallery-hero`, `component Button Card Section VStack HStack Grid Text Heading Banner Selector Theme Layout LayoutContent`, `docs getting-started`, `docs styling-overview`, `docs author-a-theme`, `docs tokens/tokens-color`, `experimental export --help`
- [Third-party notice / MIT](./examples/astryx/THIRD_PARTY_NOTICES.md)

Astryx가 사전 컴파일한 StyleX CSS를 공식 reset/astryx.css entry에서 읽습니다. 자체 `stylex.create`를 쓰지 않아 별도 StyleX compiler는 필요하지 않습니다. HTML export도 실제 React/Astryx 코드를 포함하며 CSS-only 모사나 스크린샷을 앱이라고 부르지 않습니다. 로컬 Pretendard/Noto Sans KR/system-ui fallback만 사용하며 폰트가 번들됐다고 주장하지 않습니다.

## 확인 기준

`npm run typecheck`, `npm run build`, 기존 Python 9개 테스트, JSON/CSS 갱신 검사, 자산 git diff, 브라우저에서 1440/768/375별 전체 32조합의 실제 선택·색·반경·이미지·넘침을 확인합니다. 키보드로 Selector를 열고 선택하고 버튼을 실행해 저장하지 않는 결과 문구를 확인합니다. 정적 문서나 import 문자열만으로 Astryx 적용 완료를 판정하지 않습니다.
