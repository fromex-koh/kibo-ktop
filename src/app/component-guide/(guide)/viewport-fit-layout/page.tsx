// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import {ViewportFitLayout} from '@/components/composite/viewport-fit-layout'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Button} from '@/components/ui/button'
import LayoutChoiceTable from '../sub-page-layout/layout-choice-table'

export const metadata: Metadata = {title: 'ViewportFitLayout'}

const USAGE_CODE = `import Header from '@/components/composite/header'
import SkipNav from '@/components/composite/skip-nav'
import {StepNavigation} from '@/components/composite/step-navigation'
import {PageTitleBar} from '@/components/composite/page-title-bar'
import {ViewportFitLayout} from '@/components/composite/viewport-fit-layout'

<ViewportFitLayout
  header={
    <>
      <SkipNav links={[{href: '#main', label: '본문 바로가기'}]} />
      <Header overlay={false} />
    </>
  }
  footer={
    <StepNavigation
      prev={{children: '메인으로 이동'}}
      next={{children: '결과조회'}}
    />
  }
  mainProps={{id: 'main', tabIndex: -1}}
>
  <PageTitleBar title="제출 완료" />
  <CompletionHero />
  <InfoBox />
  <CompletionActions />
</ViewportFitLayout>`

const PROPS_ITEMS = [
    [
        'ViewportFitLayout',
        'header',
        '본문 위에 둘 Header 입니다. SkipNav 도 여기에 함께 넣습니다.',
        'undefined',
        'ReactNode',
    ],
    [
        'ViewportFitLayout',
        'footer',
        '본문 아래에 둘 하단 액션 영역(StepNavigation 등)입니다.',
        'undefined',
        'ReactNode',
    ],
    [
        'ViewportFitLayout',
        'contentAs',
        '본문 요소입니다. 이미 main 안에 넣을 때만 div 를 씁니다.',
        "'main'",
        "'main' | 'div'",
    ],
    [
        'ViewportFitLayout',
        'mainProps',
        '본문 요소에 넘길 id · tabIndex · aria-* · className 입니다. className 은 기본 간격 클래스 뒤에 합칩니다.',
        'undefined',
        "ComponentPropsWithoutRef<'main'>",
    ],
    ['ViewportFitLayout', 'children', '본문에 세로로 쌓을 제목 · 상태 · 안내 · 액션입니다.', 'undefined', 'ReactNode'],
    [
        'ViewportFitLayout',
        'className · div 속성',
        '최상위 div 에 그대로 전달합니다.',
        'undefined',
        "ComponentPropsWithoutRef<'div'>",
    ],
] as const

const BEHAVIOR_COLUMNS = [
    {key: 'condition', header: '조건', align: 'start', rowHeader: true},
    {key: 'result', header: '동작', align: 'start', wrap: true},
] as const

const BEHAVIORS = [
    {
        condition: '콘텐츠가 화면 높이 안에 들어옴',
        result: 'Header · 본문 · 하단 액션을 스크롤 없이 한 화면에 배치합니다.',
    },
    {
        condition: '화면 높이가 낮아짐',
        result: '본문 간격 · 패딩과 장식 크기가 아래 범위 안에서 줄어듭니다.',
    },
    {
        condition: '콘텐츠가 화면 높이를 넘음',
        result: '콘텐츠를 자르거나 축소하지 않고 문서 스크롤로 바뀝니다.',
    },
] as const

const DENSITY_COLUMNS = [
    {key: 'target', header: '대상', align: 'start', rowHeader: true},
    {key: 'min', header: '최소', align: 'start'},
    {key: 'fluid', header: '중간값', align: 'start'},
    {key: 'max', header: '최대', align: 'start'},
] as const

const DENSITY_ROWS = [
    {key: 'gap', cells: ['본문 요소 사이 간격', '24px', '3dvh', '60px']},
    {key: 'pt', cells: ['본문 위 패딩', '16px', '2dvh', '40px']},
    {key: 'pb', cells: ['본문 아래 패딩', '24px', '3.5dvh', '100px']},
    {
        key: 'decorative',
        cells: [<code key="target">--viewport-fit-decorative-size</code>, '96px', '14dvh', '150px'],
    },
] as const

const A11Y_ITEMS = [
    <>
        SubPageLayout 과 달리 SkipNav 를 그리지 않습니다.
        <br />
        <code>header</code> 슬롯 앞쪽에 SkipNav 를 두고, <code>mainProps</code> 로 <code>id=&quot;main&quot;</code> ·{' '}
        <code>tabIndex=&#123;-1&#125;</code> 을 줍니다[6.4.1].
    </>,
    <>
        <code>h1</code> 은 <code>PageTitleBar</code> 로 하나만 두고 <code>metadata.title</code> 을 지정합니다[6.4.2].
    </>,
    <>콘텐츠가 넘치면 잘리지 않고 문서 스크롤로 바뀌므로, 낮은 화면에서도 모든 내용에 닿을 수 있습니다.</>,
]

const ViewportFitLayoutGuidePage = () => (
    <GuidePageShell
        title="ViewportFitLayout"
        description="완료 · 결과 · 안내처럼 한 화면에서 끝나는 페이지의 Header · 본문 · 하단 액션을 화면 높이에 맞춰 배치합니다."
        related={[
            '/component-guide/sub-page-layout',
            '/component-guide/action-check',
            '/component-guide/step-navigation',
            '/component-guide/page-title-bar',
            '/component-guide/skip-nav',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>header</code> · <code>footer</code> 에 위 · 아래 영역을 넘기고 본문은 children 으로 넣습니다.
                    <br />
                    본문 요소는 기본 <code>main</code> 이며 <code>mainProps</code> 로 <code>id</code> ·{' '}
                    <code>tabIndex</code> 를 줍니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="미리보기"
                    description={
                        <>
                            가이드 화면 안에 넣으려고 높이를 고정하고 <code>contentAs=&quot;div&quot;</code> 를
                            썼습니다.
                            <br />
                            실제 화면은 높이 고정 없이 화면 높이를 채웁니다.
                        </>
                    }
                >
                    <ViewportFitLayout
                        className="border-border h-96 min-h-0 overflow-auto rounded-md border"
                        contentAs="div"
                        header={
                            <div className="bg-card border-border flex items-center border-b px-6 py-3">
                                <span className="typo-body-l-medium">Header slot</span>
                            </div>
                        }
                        footer={
                            <div className="bg-cta-surface border-border flex justify-between border-t px-6 py-3">
                                <Button variant="tertiary" size="sm">
                                    이전
                                </Button>
                                <Button size="sm">결과 확인</Button>
                            </div>
                        }
                        mainProps={{className: 'px-6'}}
                    >
                        <div>
                            <p className="typo-title-l-bold">Page title</p>
                            <p className="typo-body-l-regular text-foreground-subtle">완료 화면의 제목 영역</p>
                        </div>
                        <div className="flex flex-col items-center gap-3 text-center">
                            <span
                                aria-hidden="true"
                                className="bg-primary outline-primary-subtle size-12 rounded-full outline-8"
                            />
                            <p className="typo-title-l-bold">작업이 완료되었습니다.</p>
                        </div>
                        <div className="bg-card border-border rounded-md border px-4 py-3">
                            <p className="typo-body-l-regular text-foreground-subtle">
                                안내 콘텐츠와 후속 행동을 본문 슬롯에 배치합니다.
                            </p>
                        </div>
                    </ViewportFitLayout>
                    <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="ViewportFitLayout 사용 코드 복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="높이에 따른 동작"
                    description={
                        <>
                            최소 높이가 화면 높이(<code>min-h-dvh</code>)입니다. 콘텐츠가 그보다 길면 스크롤됩니다.
                        </>
                    }
                >
                    <Table
                        caption="ViewportFitLayout 높이 조건별 동작"
                        columns={BEHAVIOR_COLUMNS}
                        rows={BEHAVIORS.map((row) => ({key: row.condition, cells: [row.condition, row.result]}))}
                        size="md"
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title="간격과 장식 크기"
                    description={
                        <>
                            화면 높이에 비례해 최소 ~ 최대 사이에서 정해집니다.
                            <br />
                            레이아웃 안의 <code>ActionCheck</code> 는 <code>--viewport-fit-decorative-size</code> 를
                            따라 크기가 정해집니다.
                        </>
                    }
                >
                    <Table
                        caption="ViewportFitLayout 간격과 장식 크기 범위"
                        columns={DENSITY_COLUMNS}
                        rows={DENSITY_ROWS}
                        size="md"
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="컴포넌트 선택"
            description={
                <>
                    정보량이 정해져 있고 한 화면에서 끝나는 화면에만 씁니다.
                    <br />긴 폼 · 목록 · 검색 결과처럼 본문 길이가 달라지는 화면은 SubPageLayout 을 씁니다.
                </>
            }
        >
            <LayoutChoiceTable />
            <GuideBulletList
                items={[
                    <>
                        <code>overflow-hidden</code> 이나 <code>scale()</code> 로 콘텐츠를 한 화면에 억지로 맞추지
                        않습니다.
                    </>,
                    <>
                        본문 요소가 <code>main</code> 이므로 children 안에 <code>main</code> 을 다시 넣지 않습니다. 이미{' '}
                        <code>main</code> 안이면 <code>contentAs=&quot;div&quot;</code> 를 씁니다.
                    </>,
                ]}
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="ViewportFitLayout Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ViewportFitLayoutGuidePage
