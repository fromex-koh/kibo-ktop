// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'

export const metadata: Metadata = {title: 'ScrollToTopButton'}

const USAGE_CODE = `import {ScrollToTopButton} from '@/components/composite/scroll-to-top-button'

{/* 레이아웃에 한 번만 둔다 — 컴포넌트 가이드는 component-guide/(guide)/layout.tsx 에 있다 */}
<ScrollToTopButton />`

const CUSTOM_LABEL_CODE = `<ScrollToTopButton label="맨 위로 스크롤" />`

const POSITION_CODE = `{/* K-BIGx 보고서(custom/innovation-growth-report-document.tsx) — 모바일은 가장자리 16, PC 는 24. 인쇄에는 안 찍힌다. */}
<ScrollToTopButton className="right-4 bottom-4 md:right-6 md:bottom-6 print:hidden" />`

const BEHAVIOR_ITEMS = [
    <>
        문서(<code>window</code>) 스크롤이 600px(<code>SCROLL_THRESHOLD_PX</code>)를 넘으면 나타납니다.
        <br />
        별도 스크롤 컨테이너 안의 스크롤에는 반응하지 않습니다.
    </>,
    <>
        오른쪽 아래에 고정되는 원형 아이콘 버튼입니다(<code>Button</code> <code>size=&quot;icon&quot;</code>).
        <br />
        누르면 문서 맨 위로 스크롤합니다(0.4~0.9초, 거리에 비례).
        <br />
        올라가는 중에 휠 · 터치 · 키로 스크롤하면 멈춥니다.
    </>,
    <>
        나타날 때 아래에서 살짝 떠오르고(<code>animate-in</code>), 보이지 않을 때는 DOM 에서 빠집니다.
    </>,
    <>페이지의 마지막 푸터가 화면에 들어오면 사라지고, 위로 올리면 다시 나타납니다.</>,
    <>
        컴포넌트 가이드 레이아웃 · 메인 홈(<code>custom/main-home-screen.tsx</code>) · 서비스 소개 4화면(
        <code>platform/layout.tsx</code>) · 기업혁신성장 보고서(
        <code>custom/innovation-growth-report-document.tsx</code>)에 들어 있습니다.
        <br />이 화면도 아래로 스크롤하면 오른쪽 아래에 나타납니다.
    </>,
]

const A11Y_ITEMS = [
    <>
        아이콘만 있는 버튼이라 <code>label</code> 이 <code>aria-label</code> 로 들어가고 아이콘은{' '}
        <code>aria-hidden</code> 입니다[5.1.1].
    </>,
    <>보이지 않을 때는 렌더링되지 않아 화면 밖 버튼이 Tab 순서에 남지 않습니다[6.1.2].</>,
    <>동작 줄이기 설정에서는 나타나는 효과가 꺼지고 맨 위로 즉시 이동합니다[6.3.1].</>,
]

const PROPS_ITEMS = [
    ['ScrollToTopButton', 'label', '스크린리더가 읽는 버튼 이름입니다.', '"맨 위로 이동"', 'string'],
    [
        'ScrollToTopButton',
        'className',
        '버튼에 덧붙일 클래스입니다. 가장자리 간격(right-* · bottom-*)이나 print:hidden 을 줄 때 씁니다.',
        'undefined',
        'string',
    ],
] as const

const ScrollToTopButtonGuidePage = () => (
    <GuidePageShell
        title="ScrollToTopButton"
        description="일정 높이 이상 스크롤하면 오른쪽 아래에 나타나는 플로팅 버튼입니다. 누르면 문서 맨 위로 스크롤합니다."
        related={['/component-guide/button']}
    >
        <GuideSection
            name="기본 사용"
            description="화면마다 넣지 않고 레이아웃에 한 번만 둡니다. props 없이 그대로 씁니다."
        >
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlock title="동작">
                <GuideBulletList items={BEHAVIOR_ITEMS} />
            </GuideSubBlock>
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="위치 바꾸기 · 긴 화면에 두기"
                    description={
                        <>
                            기본 위치는 오른쪽 · 아래 24(<code>right-6 bottom-6</code>)이고 <code>className</code> 으로
                            덮어씁니다.
                            <br />
                            레이아웃에 없고 한 화면만 길면 그 화면 맨 아래에 한 번 둡니다.
                            <br />
                            인쇄에 찍히지 않도록 <code>print:hidden</code> 을 함께 줍니다.
                        </>
                    }
                >
                    <CodeBlock code={POSITION_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="라벨 바꾸기"
                    description={
                        <>
                            버튼 이름의 기본값은 &quot;맨 위로 이동&quot;입니다. 다른 이름은 <code>label</code> 로
                            줍니다.
                        </>
                    }
                >
                    <CodeBlock code={CUSTOM_LABEL_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="ScrollToTopButton Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ScrollToTopButtonGuidePage
