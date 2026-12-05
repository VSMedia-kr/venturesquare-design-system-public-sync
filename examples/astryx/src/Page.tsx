// 원본 배색과 실제 Astryx 컴포넌트로 네 가지 구성 레시피를 보여주는 갤러리
import {useState} from 'react';
import {Theme, defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';
import {Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {VStack} from '@astryxdesign/core/VStack';
import {HStack} from '@astryxdesign/core/HStack';
import {Grid} from '@astryxdesign/core/Grid';
import {Section} from '@astryxdesign/core/Section';
import {Card} from '@astryxdesign/core/Card';
import {Button} from '@astryxdesign/core/Button';
import {Banner} from '@astryxdesign/core/Banner';
import {Text} from '@astryxdesign/core/Text';
import {Heading} from '@astryxdesign/core/Heading';
import {Selector} from '@astryxdesign/core/Selector';
import palettes from '../../../tokens/color-packages.json';
import logoLight from '../../../assets/venturesquare-logo/variants/korean-one-line-color-light.png';
import logoDark from '../../../assets/venturesquare-logo/variants/korean-one-line-white-dark.png';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';

export const recipes = [
  {slug: 'editorial', name: '에디토리얼 스플릿', radius: 'var(--radius-none)', container: 'var(--radius-none)', note: '큰 제목과 읽기 열을 나눈 평면 편집형 · 각진 버튼 · 분할 배너'},
  {slug: 'operations', name: '컴팩트 오퍼레이션', radius: 'var(--radius-inner)', container: 'var(--radius-inner)', note: '촘촘한 세로 작업 흐름 · 소프트 사각 버튼 · 고정 의미 안내 배너'},
  {slug: 'community', name: '라운드 커뮤니티', radius: 'var(--radius-full)', container: 'var(--radius-page)', note: '중앙 헤드라인과 넓은 여백 · 필 버튼 · 부드러운 초대 면'},
  {slug: 'campaign', name: '볼드 캠페인', radius: 'var(--radius-element)', container: 'var(--radius-container)', note: '어두운 대형 캠페인 면과 하단 요약 · 큰 버튼 · 대비 강조 배너'},
] as const;

// 팔레트 목록은 복제하지 않고 공유 JSON에서 읽는다. 상태는 별도 고정 의미 축이다.
const themes = Object.fromEntries(palettes.packages.flatMap(p => recipes.map(r => {
  const t = {...palettes.shared, ...p.tokens};
  const statusTokens = Object.fromEntries(Object.entries(palettes.status).flatMap(([key, s]) => [
    [`--color-${key}`, s.color], [`--color-on-${key}`, palettes.shared.surface],
    [`--color-${key}-muted`, s.background], [`--color-on-${key}-muted`, s.color],
    [`--color-text-${key}`, s.color], [`--color-icon-${key}`, s.color], [`--color-border-${key}`, s.color],
  ]));
  const tokens: NonNullable<Parameters<typeof defineTheme>[0]['tokens']> = {
    '--color-accent': [t.primary, t.darkAccent], '--color-on-accent': [t.onPrimary, t.onDarkAccent],
    '--color-accent-muted': [t.accent, t.darkBackground], '--color-text-accent': [t.primary, t.darkAccent],
    '--color-icon-accent': [t.primary, t.darkAccent], '--color-background-body': [t.background, t.darkBackground],
    '--color-background-surface': [t.surface, t.darkBackground], '--color-background-card': [t.surface, t.darkBackground],
    '--color-background-muted': [t.accent, t.darkBackground], '--color-text-primary': [t.text, t.darkText],
    '--color-text-secondary': [t.textMuted, t.darkTextMuted], '--color-border': [t.border, t.darkBorder],
    '--color-border-control': [t.border, t.darkBorder], '--color-border-emphasized': [t.border, t.darkBorder],
    '--focus-outline-color': [t.focus, t.darkFocus], '--focus-outline-width': '3px', '--focus-outline-offset': '4px',
    '--font-family-body': 'Pretendard, "Noto Sans KR", system-ui, sans-serif',
    '--font-family-heading': 'Pretendard, "Noto Sans KR", system-ui, sans-serif',
    '--text-body-leading': '1.6', '--size-element-md': '44px', '--size-element-lg': '52px',
    ...statusTokens,
  };
  return [`${p.slug}-${r.slug}`, defineTheme({name: `vs-${p.slug}-${r.slug}`, extends: neutralTheme,
    tokens, components: {
      button: {base: {borderRadius: r.radius}, 'variant:secondary': {borderColor: 'var(--color-border-control)', borderWidth: '1px', borderStyle: 'solid'}},
      card: {base: {borderRadius: r.container}},
    }})];
})));

export default function Page() {
  const [palette, setPalette] = useState(palettes.packages[0].slug);
  const [recipe, setRecipe] = useState<string>('editorial');
  const [message, setMessage] = useState('아직 실행하지 않았습니다. 저장·발송·신청은 하지 않는 데모입니다.');
  const p = palettes.packages.find(p => p.slug === palette)!;
  const r = recipes.find(r => r.slug === recipe)!;
  const theme = themes[`${palette}-${recipe}`];
  const demo = () => setMessage('미리보기 버튼을 실행했습니다. 저장·발송·신청된 내용은 없습니다.');
  const action = <Button label="미리보기 실행" size="lg" variant="primary" onClick={demo} />;
  const copy = <VStack gap={3}>
    <Text type="label" color="accent">Connect, Build, Grow</Text>
    <Heading level={2} type={recipe === 'operations' ? 'display-3' : 'display-2'} textWrap="balance">연결에서 시작하는<br />다음 이야기</Heading>
    <Text as="p" type="large" weight="normal">정보를 연결하고, 관점을 쌓고, 신뢰할 수 있는 성장을 함께 만듭니다.</Text>
  </VStack>;
  const feature = <Card padding={recipe === 'community' ? 8 : 4} variant={recipe === 'community' ? 'muted' : 'default'}>
    <VStack gap={4}>
      <Text type="label" color="accent">콘텐츠 예시 · 실제 모집 아님</Text>
      <Heading level={3}>다음 대화의 출발점</Heading>
      <Text as="p">창업 생태계를 이해하는 세 가지 질문. 어떤 정보를 연결할까요? 무엇을 축적할까요? 어떻게 신뢰를 만들까요?</Text>
      <HStack gap={2} wrap="wrap">{action}<Button label="데모 초기화" size="lg" onClick={() => setMessage('아직 실행하지 않았습니다. 저장·발송·신청은 하지 않는 데모입니다.')} /></HStack>
    </VStack>
  </Card>;
  const notice = <Banner status="info" title="i 안내 · 디자인 미리보기" description="모든 내용은 디자인 사용 예시입니다. 실제 행사·실적·운영 상태가 아닙니다." container={recipe === 'operations' ? 'section' : 'card'} />;
  return <Theme theme={theme} mode="light">
    <VStack as="main" gap={0} data-vs-palette={palette} data-recipe={recipe} style={{minHeight:'100vh', background:'var(--color-background-body)', color:'var(--color-text-primary)', wordBreak:'keep-all', overflowWrap:'anywhere'}}>
      <Layout height="auto" contentWidth={1200} content={<LayoutContent padding={6} role="region" label="디자인 선택" isScrollable={false}>
        <VStack gap={6}>
          <HStack justify="between" vAlign="center" gap={4} wrap="wrap">
            <img src={logoLight} alt="벤처스퀘어" style={{width:'10rem',height:'auto'}} />
            <Text color="secondary">Astryx 0.7.19 · 구성 × 배색</Text>
          </HStack>
          <VStack gap={2}>
            <Heading level={1}>같은 정체성, 다른 구성.</Heading>
            <Text as="p">배색과 구성을 독립적으로 골라 비교하세요. 8가지 배색 × 4가지 구성. 이 페이지는 저장하지 않는 컴포넌트 데모입니다.</Text>
          </VStack>
          <Grid columns={{minWidth:240,max:2}} gap={4}>
            <Selector label="배색 패키지" size="lg" value={palette} options={palettes.packages.map(p => ({value:p.slug,label:p.name}))} onChange={v => {if(v) setPalette(v);}} />
            <Selector label="구성 레시피" size="lg" value={recipe} options={recipes.map(r => ({value:r.slug,label:r.name}))} onChange={v => {if(v) setRecipe(v);}} />
          </Grid>
          <Text as="p" id="recipe-description">{r.note}</Text>
        </VStack>
      </LayoutContent>} />
      <Layout height="auto" contentWidth={1200} content={<LayoutContent padding={6} role="region" label="선택한 구성 미리보기" isScrollable={false}>
        {recipe === 'editorial' && <VStack gap={10}>
          <Grid columns={{minWidth:300,max:2}} gap={10}>{copy}{feature}</Grid>
          <Section variant="muted" padding={6}><Grid columns={{minWidth:240,max:2}} gap={6}><Heading level={3}>관점을 연결하는 편집.</Heading><Text as="p">본문은 밝게, 요약은 선택한 배색의 강조 면으로. 경계보다 글의 위계와 열의 리듬을 앞세웁니다.</Text></Grid></Section>
          {notice}
        </VStack>}
        {recipe === 'operations' && <VStack gap={4}>
          {notice}
          <Section dividers={['top','bottom']} padding={4}><HStack justify="between" gap={4} wrap="wrap"><Heading level={2}>편집 흐름 미리보기</Heading><Text color="secondary">가상 작업 예시 · 저장 안 함</Text></HStack></Section>
          {['연결할 정보 확인','내용과 출처 검토','읽기 경험 점검'].map((label,i) => <Section key={label} padding={4} dividers={['bottom']}><HStack justify="between" gap={3} wrap="wrap"><VStack gap={1}><Heading level={3}>{label}</Heading><Text color="secondary">{['핵심 주제와 독자를 먼저 정합니다.','확인 가능한 설명만 남깁니다.','모바일과 키보드에서도 읽어봅니다.'][i]}</Text></VStack><Button label={`${label} 데모`} size="lg" onClick={demo}/></HStack></Section>)}
          {feature}
        </VStack>}
        {recipe === 'community' && <VStack gap={10}>
          <VStack hAlign="center" gap={6} paddingBlock={8} style={{textAlign:'center'}}>{copy}<Text as="p">서로의 질문이 다음 기회가 되는 광장.</Text></VStack>
          {feature}
          <Section variant="muted" padding={8}><VStack gap={4} hAlign="center"><Heading level={3} justify="center">함께 나눌 이야기가 있나요?</Heading><Text as="p" justify="center">부드러운 초대 면과 충분한 간격으로 대화의 시작을 엽니다. 실제 신청 기능은 없습니다.</Text><Button label="대화 미리보기" size="lg" onClick={demo}/></VStack></Section>
          {notice}
        </VStack>}
        {recipe === 'campaign' && <VStack gap={8}>
          <Theme theme={theme} mode="dark"><Section padding={8}><VStack gap={8} style={{background:'var(--color-background-body)'}}>
            <img src={logoDark} alt="벤처스퀘어" style={{width:'10rem',height:'auto'}} />
            {copy}<HStack wrap="wrap" gap={3}>{action}<Button label="캠페인 안내 데모" size="lg" onClick={demo}/></HStack>
            <Text as="p" color="secondary">콘텐츠 예시 · 실제 캠페인 또는 모집 공고가 아닙니다.</Text>
          </VStack></Section></Theme>
          <Grid columns={{minWidth:280,max:2}} gap={8}><VStack gap={3}><Heading level={3}>메시지는 크게.<br/>근거는 또렷하게.</Heading><Text as="p">어두운 강조 면 뒤에는 읽기 쉬운 밝은 요약 면을 연결합니다. 행동은 하나의 주요 버튼으로 모읍니다.</Text></VStack>{feature}</Grid>
          {notice}
        </VStack>}
        <VStack gap={4} paddingBlock={6}>
          <Text as="p" role="status" aria-live="polite" id="demo-result">{message}</Text>
          <HStack gap={3} wrap="wrap">{Object.entries(palettes.status).map(([key,s]) => <Text key={key} style={{color:s.color,background:s.background,padding:'var(--spacing-2)',borderRadius:'var(--radius-inner)'}}>{s.marker} {s.label} · 예시</Text>)}</HStack>
          <Text as="p" color="secondary">{p.name} / {r.name} · 글꼴은 로컬 Pretendard → Noto Sans KR → system-ui. 글꼴 파일이나 외부 API는 불러오지 않습니다.</Text>
        </VStack>
      </LayoutContent>} />
    </VStack>
  </Theme>;
}
