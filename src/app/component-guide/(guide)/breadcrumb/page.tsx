// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
} from '@/components/composite/breadcrumb'
import {BreadcrumbDotSeparator} from '@/components/composite/breadcrumb-dot-separator'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {breadcrumbPillClassName} from '@/components/theme/breadcrumb.variants'

export const metadata: Metadata = {title: 'Breadcrumb'}

const USAGE_CODE = `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from '@/components/composite/breadcrumb'
import {BreadcrumbDotSeparator} from '@/components/composite/breadcrumb-dot-separator'
import {PageTitleBar} from '@/components/composite/page-title-bar'

<PageTitleBar
  title="신속표준모형"
  breadcrumb={
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/corp/home">홈</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbDotSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/corp/technology-evaluation/ktrs-fm/customer-consent">
            기술평가
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbDotSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>KTRS-FM</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  }
/>`

const STANDALONE_CODE = `import {breadcrumbPillClassName} from '@/components/theme/breadcrumb.variants'

<div className={breadcrumbPillClassName}>
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="/">홈</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbDotSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>기술평가</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
</div>`

const COMPOSITION_COLUMNS = [
    {key: 'name', header: '이름', align: 'start', rowHeader: true},
    {key: 'desc', header: '설명', align: 'start', wrap: true},
] as const

const COMPOSITION = [
    ['Breadcrumb', '전체를 감싸는 nav 입니다.'],
    ['BreadcrumbList', '경로 항목과 구분자를 순서대로 담는 ol 입니다.'],
    ['BreadcrumbItem', '링크 또는 현재 위치 하나를 감싸는 li 입니다.'],
    [
        'BreadcrumbLink',
        '이동할 수 있는 상위 경로입니다. href="/" 이면 Header · Sidebar 의 홈 링크와 겹치지 않게 링크 없이 span 으로 렌더링됩니다.',
    ],
    ['BreadcrumbPage', '마지막 항목(현재 위치)입니다. 굵은 글자로 표시되고 이동하지 않습니다.'],
    ['BreadcrumbDotSeparator', '항목 사이에 넣는 점 구분자입니다.'],
    ['BreadcrumbSeparator · BreadcrumbEllipsis', 'composite 가 함께 내보내지만 표준 구성에서는 쓰지 않습니다.'],
] as const

const PROPS_ITEMS = [
    [
        'Breadcrumb',
        'nav 속성',
        'className · aria-* 등 nav 속성을 전달합니다.',
        'aria-label="breadcrumb"',
        "ComponentProps<'nav'>",
    ],
    ['BreadcrumbList', 'ol 속성', 'className 등 ol 속성을 전달합니다.', 'undefined', "ComponentProps<'ol'>"],
    ['BreadcrumbItem', 'li 속성', 'className 등 li 속성을 전달합니다.', 'undefined', "ComponentProps<'li'>"],
    ['BreadcrumbLink', 'href', '이동할 경로입니다. "/" 이면 링크를 만들지 않습니다.', 'undefined', 'string'],
    [
        'BreadcrumbLink',
        'asChild',
        'Next Link 등 자식 요소를 링크로 씁니다. href="/" 일 때는 적용되지 않습니다.',
        'undefined',
        'boolean',
    ],
    ['BreadcrumbLink', 'a 속성', 'target · className 등 a 속성을 전달합니다.', 'undefined', "ComponentProps<'a'>"],
    [
        'BreadcrumbPage',
        'span 속성',
        'className 등 span 속성을 전달합니다.',
        'role="link" · aria-disabled="true" · aria-current="page"',
        "ComponentProps<'span'>",
    ],
    [
        'BreadcrumbDotSeparator',
        'li 속성',
        '구분자 li 에 속성을 전달합니다.',
        'aria-hidden="true"',
        "ComponentProps<'li'>",
    ],
] as const

const A11Y_ITEMS = [
    <>
        <code>nav</code>(<code>aria-label=&quot;breadcrumb&quot;</code>) 안의 <code>ol</code> 로 렌더링되어 위치 안내
        랜드마크가 됩니다[6.4.2].
    </>,
    <>
        현재 위치(<code>BreadcrumbPage</code>)에 <code>aria-current=&quot;page&quot;</code> 와{' '}
        <code>aria-disabled=&quot;true&quot;</code> 가 붙습니다.
        <br />
        구분자는 <code>aria-hidden</code> 이라 스크린리더가 읽지 않습니다[8.2.1].
    </>,
    <>
        링크 텍스트는 이동할 화면의 이름(&quot;기술평가&quot;)을 그대로 씁니다[6.4.3].
        <br />
        현재 위치는 굵은 글자로도 구분해 색에만 의존하지 않습니다[5.3.1].
    </>,
    <>마지막 항목은 링크로 만들지 않고, 링크의 포커스 표시를 지우지 않습니다[6.1.2].</>,
]

const TWO_DEPTH = (
    <div>
        <div className={breadcrumbPillClassName}>
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/corp/home">홈</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbDotSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage>기술평가</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
        </div>
    </div>
)

const BreadcrumbGuidePage = () => (
    <GuidePageShell
        title="Breadcrumb"
        description="현재 위치와 상위 경로를 최대 3뎁스로 보여주는 위치 내비게이션입니다."
        related={['/component-guide/page-title-bar', '/component-guide/header', '/component-guide/sub-page-layout']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    보통 <code>PageTitleBar</code> 의 <code>breadcrumb</code> 에 넘깁니다.
                    <br />
                    상위 경로는 <code>BreadcrumbLink</code>, 마지막 항목은 <code>BreadcrumbPage</code> 로 넣고 사이에{' '}
                    <code>BreadcrumbDotSeparator</code> 를 둡니다.
                </>
            }
        >
            <div>
                <div className={breadcrumbPillClassName}>
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem>
                                <BreadcrumbLink href="/corp/home">홈</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbDotSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbLink href="/corp/technology-evaluation/ktrs-fm/customer-consent">
                                    기술평가
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbDotSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbPage>KTRS-FM</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </div>
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    크기 · 색 변형은 없습니다. 외형은 <code>theme/breadcrumb.variants.ts</code> 한 곳에서 정합니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="2뎁스"
                    description={
                        <>
                            경로는 2뎁스 또는 3뎁스로 구성합니다.
                            <br />
                            4뎁스 이상은 줄임 표시 대신 항목을 3개 이내로 정리합니다.
                        </>
                    }
                >
                    {TWO_DEPTH}
                </GuideSubBlock>
                <GuideSubBlock
                    title="단독 배치"
                    description={
                        <>
                            <code>PageTitleBar</code> 밖에 둘 때만 <code>breadcrumbPillClassName</code> 으로 직접
                            감쌉니다.
                        </>
                    }
                >
                    <CodeBlock code={STANDALONE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    첫 항목은 홈, 중간은 이동할 수 있는 상위 경로, 마지막은 현재 위치입니다.
                    <br />
                    항목 사이에는 점 구분자만 넣고 현재 위치 뒤에는 아이콘을 붙이지 않습니다.
                </>
            }
        >
            <Table
                caption="브레드크럼 구성 요소 목록"
                columns={COMPOSITION_COLUMNS}
                rows={COMPOSITION.map(([name, description]) => ({
                    key: name,
                    cells: [<code key="name">{name}</code>, description],
                }))}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성" description="구조와 상태 속성은 컴포넌트가 처리합니다.">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="모든 컴포넌트는 해당 HTML 요소의 속성을 그대로 받습니다.">
            <PropsTable items={PROPS_ITEMS} caption="Breadcrumb 컴포넌트 Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default BreadcrumbGuidePage
