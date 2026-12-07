// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {PageTitleBar} from '@/components/composite/page-title-bar'
import {Badge} from '@/components/ui/badge'
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
} from '@/components/composite/breadcrumb'
import {BreadcrumbDotSeparator} from '@/components/composite/breadcrumb-dot-separator'

export const metadata: Metadata = {title: 'PageTitleBar'}

const USAGE_CODE = `import {PageTitleBar} from '@/components/composite/page-title-bar'
import {Badge} from '@/components/ui/badge'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from '@/components/composite/breadcrumb'
import {BreadcrumbDotSeparator} from '@/components/composite/breadcrumb-dot-separator'

<PageTitleBar
  title="자가진단"
  badge={
    <Badge variant="solid" color="navy" shape="round" size="lg">
      KTRS-FM 평가
    </Badge>
  }
  breadcrumb={
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/corp/home">홈</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbDotSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/corp/technology-evaluation/ktrs-fm/customer-consent">
            자가진단
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbDotSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>제출 완료</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  }
/>`

const PROPS_ITEMS = [
    ['PageTitleBar', 'title', '페이지 제목입니다(필수). h1 으로 렌더링됩니다.', '-', 'ReactNode'],
    ['PageTitleBar', 'badge', '제목 옆에 붙는 배지 자리입니다. 보통 Badge 를 넣습니다.', 'undefined', 'ReactNode'],
    [
        'PageTitleBar',
        'breadcrumb',
        '알약 컨테이너(theme/breadcrumb.variants.ts 의 breadcrumbPillClassName) 안에 놓이는 자리입니다. Breadcrumb 를 넣습니다.',
        'undefined',
        'ReactNode',
    ],
    ['PageTitleBar', 'className', '최상위 header 요소에 덧붙일 클래스입니다.', 'undefined', 'string'],
    [
        'PageTitleBar',
        'header 속성',
        'id · aria-label 등 네이티브 header 속성을 전달합니다(title 제외).',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'header'>, 'title'>",
    ],
] as const

type DemoBreadcrumbProps = {
    current: string
    parent?: {
        href: string
        label: string
    }
}

const DemoBreadcrumb = ({current, parent}: DemoBreadcrumbProps) => (
    <Breadcrumb>
        <BreadcrumbList>
            <BreadcrumbItem>
                <BreadcrumbLink href="/corp/home">홈</BreadcrumbLink>
            </BreadcrumbItem>
            {parent ? (
                <>
                    <BreadcrumbDotSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink href={parent.href}>{parent.label}</BreadcrumbLink>
                    </BreadcrumbItem>
                </>
            ) : null}
            <BreadcrumbDotSeparator />
            <BreadcrumbItem>
                <BreadcrumbPage>{current}</BreadcrumbPage>
            </BreadcrumbItem>
        </BreadcrumbList>
    </Breadcrumb>
)

const BASIC_ITEMS = [
    <>
        <code>title</code> 에 제목, <code>badge</code> 에 <code>Badge</code>, <code>breadcrumb</code> 에{' '}
        <code>Breadcrumb</code> 를 넘깁니다. 브레드크럼의 알약 컨테이너는 자동으로 감싸집니다.
    </>,
    <>
        <code>md</code>(768) 이상은 제목 · 배지가 왼쪽, 브레드크럼이 오른쪽입니다.
        <br />
        미만은 배지 · 제목 · 브레드크럼 순서로 세로로 쌓입니다.
    </>,
    '긴 제목은 낱말 사이에서만 줄이 바뀌고, md 이상에서는 배지가 제목 마지막 글자 뒤에 붙습니다.',
]

const A11Y_ITEMS = [
    <>
        <code>title</code> 은 <code>h1</code>, 전체는 <code>header</code> 요소입니다[6.4.2].
        <br />한 페이지에 하나만 두어 <code>h1</code> 이 겹치지 않게 합니다.
    </>,
    '좁은 화면에서 배지가 제목 위에 보여도 DOM 순서는 제목 → 배지라 읽는 순서가 유지됩니다[7.3.1].',
    <>
        브레드크럼의 <code>nav</code> 이름 · 현재 페이지 표시는 Breadcrumb 가 처리합니다.
        <br />
        배지에는 색만으로 뜻을 전하지 않도록 글자를 넣습니다[5.3.1].
    </>,
]

const PageTitleBarGuidePage = () => (
    <GuidePageShell
        title="PageTitleBar"
        description="서비스 페이지 맨 위에 페이지 제목 · 분류 배지 · 브레드크럼을 한 줄로 놓는 컴포넌트입니다."
        related={[
            '/component-guide/breadcrumb',
            '/component-guide/badge',
            '/component-guide/header',
            '/component-guide/mypage-shell',
        ]}
    >
        <GuideSection name="기본 사용">
            <GuideBulletList items={BASIC_ITEMS} />
            <div className="border-border rounded-md border p-6">
                <PageTitleBar
                    title="자가진단"
                    badge={
                        <Badge variant="solid" color="navy" shape="round" size="lg">
                            KTRS-FM 평가
                        </Badge>
                    }
                    breadcrumb={
                        <DemoBreadcrumb
                            current="제출 완료"
                            parent={{
                                href: '/corp/technology-evaluation/ktrs-fm/customer-consent',
                                label: '자가진단',
                            }}
                        />
                    }
                />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    <code>badge</code> 와 <code>breadcrumb</code> 는 선택입니다. 넘기지 않으면 그 자리는 그리지
                    않습니다.
                </>
            }
        >
            <div className="border-border rounded-md border p-6">
                <PageTitleBar title="마이 페이지" breadcrumb={<DemoBreadcrumb current="마이 페이지" />} />
            </div>
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="PageTitleBar Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default PageTitleBarGuidePage
