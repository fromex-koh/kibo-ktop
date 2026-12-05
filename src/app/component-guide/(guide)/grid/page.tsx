// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import ActiveBreakpointTag from '@/components/custom/active-breakpoint-tag'
import CodeBlock from '@/components/custom/code-block'
import CopyChip from '@/components/custom/copy-chip'
import {GuideBulletList, GuideStepList} from '@/components/custom/guide-lists'
import GuideGridColumnsDemo from '@/components/custom/guide-grid-columns-demo'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuidePreviewWindowLink from '@/components/custom/guide-preview-window-link'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Table} from '@/components/custom/table'
import tokens from '@tokens'

export const metadata: Metadata = {title: '레이아웃 그리드 (Grid)'}

// 새 창 미리보기 — 카드 폭에 갇히지 않고 창 크기를 바꿔 가며 본다.
const GRID_PREVIEW_HREF = '/component-guide/preview/grid'

// container 감을 잡기 위한 기준 뷰포트. 모바일은 고정 상한 없이 유동('100%')이므로
// 360px 예시값을 계산하고, md·xl은 프로젝트 검수 기준 뷰포트를 함께 표기한다.
// 키 타입이 tokens.grid 라, grid 티어를 추가하고 여기 빠뜨리면 typecheck 가 실패한다.
const REFERENCE_VIEWPORT: Record<keyof typeof tokens.grid, number> = {mobile: 360, md: 1200, xl: 1920}
const REFERENCE_VIEWPORT_BY_KEY = new Map<string, number>(Object.entries(REFERENCE_VIEWPORT))

const GRID_RANGE_LABELS: Record<keyof typeof tokens.grid, string> = {
    mobile: 'Mobile',
    md: 'Tablet (md)',
    xl: 'PC (xl)',
}
const GRID_RANGE_LABELS_BY_KEY = new Map<string, string>(Object.entries(GRID_RANGE_LABELS))

// grid.container 가 container 토큰 키(예: "content")면 실제 px 로 되찾아 표에 보여준다(값 단일 소스).
const CONTAINER_PX: Record<string, number> = tokens.container

const GRID_COLUMNS = [
    {key: 'range', header: '구간', align: 'start', rowHeader: true},
    {key: 'columns', header: 'columns', align: 'start'},
    {key: 'gutter', header: 'gutter', align: 'start'},
    {key: 'container', header: 'container', align: 'start'},
    {key: 'margin', header: 'margin (최소)', align: 'start'},
] as const

const BASIC_CODE = `<main className="grid-layout">
  <section className="col-span-4 md:col-span-4 xl:col-span-6">…</section>
  <aside className="col-span-4 md:col-span-4 xl:col-span-6">…</aside>
</main>

<header className="content-layout">컬럼 없이 최대 폭만 필요한 요소</header>`

const UTILITY_COLUMNS = [
    {key: 'class', header: '클래스', align: 'start', rowHeader: true},
    {key: 'role', header: '역할', align: 'start', wrap: true},
    {key: 'width', header: '폭', align: 'start', wrap: true},
] as const

const UTILITY_ROWS = [
    {
        key: 'grid-layout',
        cells: [
            <CopyChip key="class" value="grid-layout" />,
            '구간별 컬럼 수·거터가 적용된 CSS Grid 입니다. 자식에 col-span-* 를 지정합니다.',
            '구간별 container 와 최소 여백 중 작은 값. 가운데 정렬',
        ],
    },
    {
        key: 'content-layout',
        cells: [
            <CopyChip key="class" value="content-layout" />,
            '컬럼 없이 폭 상한과 가장자리 여백만 적용합니다. 헤더처럼 그리드보다 넓게 유지할 요소에 씁니다.',
            `항상 콘텐츠 최대 폭(${tokens.container.content}px)과 최소 여백 중 작은 값. 가운데 정렬`,
        ],
    },
] as const

// 구간별 설정 표 — mobile 다음 breakpoint 순서로 그린다.
const GRID_ROW_ORDER = ['mobile', ...Object.keys(tokens.breakpoint)]
const GRID_ROWS = Object.entries(tokens.grid)
    .sort(([a], [b]) => GRID_ROW_ORDER.indexOf(a) - GRID_ROW_ORDER.indexOf(b))
    .map(([key, g]) => ({
        key,
        cells: [
            <span key="range" className="inline-flex items-center gap-2">
                {GRID_RANGE_LABELS_BY_KEY.get(key) ?? key}
                <ActiveBreakpointTag targetKey={key} />
            </span>,
            <span key="columns" className="text-foreground-subtle font-mono">
                {g.columns}
            </span>,
            <span key="gutter" className="text-foreground-subtle font-mono">
                {g.gutter}px
            </span>,
            <span key="container" className="text-foreground-subtle font-mono whitespace-nowrap">
                {key === 'mobile'
                    ? `${REFERENCE_VIEWPORT.mobile - 2 * g.margin}px (${REFERENCE_VIEWPORT.mobile}px 기준)`
                    : `${typeof g.container === 'number' ? g.container : CONTAINER_PX[g.container]}px (${REFERENCE_VIEWPORT_BY_KEY.get(key)}px 기준)`}
            </span>,
            <span key="margin" className="text-foreground-subtle font-mono">
                {g.margin}px
            </span>,
        ],
    }))

const RULE_ITEMS = [
    <>
        페이지 컬럼은 <code>grid-cols-*</code> · <code>gap-*</code> · <code>px-*</code> 를 조합하지 않고{' '}
        <code>grid-layout</code> 으로 만듭니다. [PB-15]
    </>,
    <>
        자식에는 <code>col-span-*</code> 를 구간마다 지정합니다. 모바일 {tokens.grid.mobile.columns}열 · md{' '}
        {tokens.grid.md.columns}열 · xl {tokens.grid.xl.columns}열입니다.
    </>,
    <>
        컬럼 없이 폭만 맞출 요소는 <code>content-layout</code>, 그 밖의 폭 상한은 <code>max-w-content mx-auto</code> 를
        씁니다. 고정 px 폭은 쓰지 않습니다.
    </>,
    <>컨테이너 폭은 화면이 넓어져도 고정이고, 좁아지면 최소 여백만 남기고 줄어듭니다. 모바일은 상한 없이 유동입니다.</>,
    <>
        <code>src/app/tokens.css</code> 는 생성 파일이라 직접 고치지 않습니다.
    </>,
] as const

const CHANGE_STEPS = [
    {
        command: 'tokens.json',
        description: (
            <>
                <code>grid</code> 의 columns · gutter · margin · container 를 고칩니다. 키는 <code>mobile</code> 과{' '}
                <code>breakpoint</code> 키({Object.keys(tokens.breakpoint).join(' · ')})에 1:1 로 맞춥니다.
            </>
        ),
    },
    {command: 'yarn tokens', description: <>CSS 를 다시 만듭니다. 키가 어긋나면 여기서 멈춥니다.</>},
    {command: 'yarn verify', description: <>전체 검사를 통과시킵니다. 이 문서의 표는 tokens.json 에서 갱신됩니다.</>},
] as const

const GridGuidePage = () => (
    <GuidePageShell
        title="레이아웃 그리드 (Grid)"
        description="페이지의 컬럼 · 거터 · 가장자리 여백을 구간별로 맞추는 grid-layout 클래스입니다."
        related={['/component-guide/breakpoint', '/component-guide/spacing']}
    >
        <GuideSection
            name="적용 방식"
            description={
                <>
                    페이지에 <code>grid-layout</code> 을 붙이고 자식에 <code>col-span-*</code> 를 지정합니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="기본 사용">
                    <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="레이아웃 클래스">
                    <Table
                        size="md"
                        caption="레이아웃 유틸리티의 역할과 폭"
                        columns={UTILITY_COLUMNS}
                        rows={UTILITY_ROWS}
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="단계 (서비스 화면 공용)"
            description={
                <>
                    <code>tokens.json</code> 의 <code>grid</code> 값입니다. 지금 보고 있는 구간에는 표시가 붙습니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="구간별 설정">
                    <Table
                        size="md"
                        caption="브레이크포인트별 그리드 columns·gutter·container·margin"
                        columns={GRID_COLUMNS}
                        rows={GRID_ROWS}
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title="미리보기"
                    description="지금 화면 폭의 컬럼 수와 거터를 그립니다. 이 카드 안은 실제 페이지보다 좁으니 새 창에서 창 크기를 바꿔 가며 확인하세요."
                >
                    <GuidePreviewWindowLink href={GRID_PREVIEW_HREF} windowName="grid-preview" />
                    <GuideGridColumnsDemo />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="사용 규칙">
            <GuideBulletList items={RULE_ITEMS} />
        </GuideSection>

        <GuideSection name="바꾸는 법">
            <GuideStepList steps={CHANGE_STEPS} />
        </GuideSection>
    </GuidePageShell>
)

export default GridGuidePage
