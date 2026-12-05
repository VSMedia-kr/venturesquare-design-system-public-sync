# VentureSquare Astryx example

실제 React 19 + Astryx 0.7.19 / prebuilt StyleX gallery. 루트 프로젝트를 framework로 바꾸지 않는 독립 예제입니다. [구성 사용 가이드](../../ASTRYX_VARIATIONS.md).

```sh
cd examples/astryx
npm ci --ignore-scripts
npm run typecheck
npm run build
npm run dev
# http://127.0.0.1:5173 — 로컬에서만
npm run export
# preview.html을 더블클릭하면 오프라인에서도 동작
```

`node_modules`, `dist`, `preview.html`은 commit하지 않습니다. 저장소 루트의 `astryx-variations.html`은 CLI 생성 공유용 미리보기입니다. 소스/JSON을 수정하면 `npm run export`로 다시 생성합니다. 구조를 손으로 편집하지 않습니다.

대용량 설치·빌드·export에 외장 디스크 실행 정책이 있는 환경에서는 위 명령을 승인된 bulk 실행기로 실행하고, node_modules/cache/dist를 외장에 둡니다. 소스는 로컬 worktree에 유지합니다. 빌드는 `npm run build -- --outDir <external-output>`으로 출력 경로를 지정할 수 있습니다. `npm run astryx -- experimental export src/Page.tsx --out <absolute-output.html>`도 지원됩니다.

두 Selector를 클릭하거나 키보드로 열어 8배색/4구성을 독립 선택합니다. 버튼은 화면의 데모 안내 문구만 바꾸며 저장/발송/신청 API는 없습니다. 새로고침하면 기본값으로 돌아갑니다. 외부 글꼴·이미지·분석 요청을 하지 않습니다.

`Theme`/`defineTheme`는 비교용 동적 테마입니다. 정적 production SSR에서는 `astryx theme build`로 선택한 테마를 빌드하세요. 이 예제를 production 배포했다고 해석하지 마세요.
