// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import {InlineSeparator} from '@/components/composite/inline-separator'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Separator} from '@/components/ui/separator'

export const metadata: Metadata = {title: 'Separator'}

const STYLE_COLUMNS = [
    {key: 'name', header: 'orientation', align: 'start', rowHeader: true},
    {key: 'desc', header: '모양', align: 'start', wrap: true},
] as const

const STYLE_ROWS = [
    {
        key: 'horizontal',
        cells: [<code key="name">horizontal</code>, '전체 폭의 1px 가로선입니다(기본값).'],
    },
    {
        key: 'vertical',
        cells: [<code key="name">vertical</code>, '부모 높이만큼 늘어나는 1px 세로선입니다(self-stretch).'],
    },
] as const

const USAGE_CODE = `import {Separator} from '@/components/ui/separator'

<p>위 콘텐츠</p>
<Separator className="my-10" />
<p>아래 콘텐츠</p>`

const VERTICAL_CODE = `<div className="flex h-6 items-center gap-4">
  <span>이용약관</span>
  <Separator orientation="vertical" />
  <span>개인정보처리방침</span>
</div>`

const INLINE_CODE = `import {InlineSeparator} from '@/components/composite/inline-separator'

{/* 한 줄 안에서 값과 값을 가르는 세로선 */}
<div className="flex items-center">
  <span>2026-05-15 14:30:12</span>
  <InlineSeparator />
  <span className="text-primary-strong font-bold">평가완료</span>
  <InlineSeparator />
  <span className="text-foreground font-bold">AA</span>
</div>

{/* 제목(h3)처럼 글자만 담을 수 있는 자리에는 inline 을 켠다 — div 대신 span 으로 그린다 */}
<h3 className="typo-title-m-medium">
  평가<InlineSeparator inline />평가 신청 오류 문의
</h3>`

const A11Y_ITEMS = [
    <>
        <code>decorative</code> 기본값이 <code>true</code> 라 <code>role=&quot;none&quot;</code> 이 되어 스크린리더가
        읽지 않습니다.
        <br />
        구조적 구분이 필요하면 <code>decorative={'{false}'}</code> 를 줍니다[8.2.1].
    </>,
    <>
        선 색 <code>border-subtle-3</code> 는 영역 구분용이며 정보 전달에 쓰지 않습니다[5.3.5].
        <br />
        의미가 있는 구분은 제목 · 목록 구조로 전달합니다.
    </>,
    <>
        <code>InlineSeparator</code> 는 <code>div</code> 라 <code>flex items-center</code> 줄 안에 둡니다.
        <br />
        제목 안에서는 <code>inline</code> 을 켜 <code>span</code> 으로 그립니다[8.1.1].
    </>,
]

const PROPS_ITEMS = [
    ['Separator', 'orientation', '구분선 방향입니다.', '"horizontal"', '"horizontal" | "vertical"'],
    ['Separator', 'decorative', 'true 이면 장식으로 처리해 스크린리더가 읽지 않습니다.', 'true', 'boolean'],
    ['Separator', 'asChild', '자식 요소에 구분선 스타일 · 속성을 씌웁니다.', 'undefined', 'boolean'],
    ['Separator', 'className', '간격 등 덧붙일 클래스입니다.', 'undefined', 'string'],
    [
        'InlineSeparator',
        'inline',
        'true 이면 div 대신 span 으로 그려 글 흐름 안에 놓습니다. 좌우 여백이 12px 에서 16px 로 바뀝니다.',
        'undefined',
        'boolean',
    ],
    [
        'InlineSeparator',
        'className 등',
        'div 속성을 그대로 전달합니다. 방향은 vertical 로 고정입니다.',
        'undefined',
        "ComponentPropsWithoutRef<'div'>",
    ],
] as const

const SeparatorGuidePage = () => (
    <GuidePageShell title="Separator" description="콘텐츠와 콘텐츠 사이를 가르는 1px 선입니다.">
        <GuideSection
            name="기본 사용"
            description={
                <>
                    두께 1px 과 색 <code>border-subtle-3</code> 은 기본값입니다(<code>theme/separator.variants.ts</code>
                    ).
                    <br />
                    사용처에서는 위아래 간격만 <code>className</code> 으로 줍니다(예: <code>my-10</code> = 40px).
                </>
            }
        >
            <div className="border-border rounded-xl border p-6">
                <p className="typo-body-l-regular text-foreground">위 콘텐츠</p>
                <Separator className="my-10" />
                <p className="typo-body-l-regular text-foreground">아래 콘텐츠</p>
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="방향 (orientation)"
                    description={
                        <>
                            세로선은 부모 높이를 따라가므로 줄 높이를 정한 <code>flex</code> 안에 둡니다.
                        </>
                    }
                >
                    <Table caption="Separator 방향별 모양" columns={STYLE_COLUMNS} rows={STYLE_ROWS} size="md" />
                    <div className="border-border rounded-xl border p-6">
                        <div className="typo-body-l-regular text-foreground flex h-6 items-center gap-4">
                            <span>이용약관</span>
                            <Separator orientation="vertical" />
                            <span>개인정보처리방침</span>
                        </div>
                    </div>
                    <CodeBlock code={VERTICAL_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="인라인 구분선 (InlineSeparator)"
                    description={
                        <>
                            [일시│상태│등급], [분류│제목]처럼 한 줄 안에서 값을 가르는 높이 12px 세로선입니다.
                            <br />
                            좌우 여백은 12px(<code>mx-3</code>)이고 글자 가운데에 맞춥니다.
                        </>
                    }
                >
                    <div className="border-border flex flex-col gap-4 rounded-md border p-6">
                        <div className="typo-body-l-regular flex items-center">
                            <span className="text-foreground-subtle">2026-05-15 14:30:12</span>
                            <InlineSeparator />
                            <span className="text-primary-strong font-bold">평가완료</span>
                            <InlineSeparator />
                            <span className="text-foreground font-bold">AA</span>
                        </div>
                        <h4 className="typo-title-m-medium text-foreground">
                            <span className="typo-body-xl-regular text-label-foreground align-middle">평가</span>
                            <InlineSeparator inline />
                            평가 신청 오류 문의
                        </h4>
                    </div>
                    <CodeBlock code={INLINE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="Separator 는 Radix Separator 의 props 를 그대로 받습니다.">
            <PropsTable items={PROPS_ITEMS} caption="Separator · InlineSeparator Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default SeparatorGuidePage
