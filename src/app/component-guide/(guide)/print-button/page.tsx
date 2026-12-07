// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import {PrintButton} from '@/components/composite/print-button'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'

export const metadata: Metadata = {title: 'PrintButton'}

const USAGE_CODE = `import {PrintButton} from '@/components/composite/print-button'

<ReportDocument label={report.label} title="자가진단 평가결과" action={<PrintButton />}>
  ...
</ReportDocument>`

const BEHAVIOR_ITEMS = [
    <>
        누르면 브라우저 인쇄 대화상자가 열립니다(<code>window.print()</code>).
    </>,
    <>
        <code>Button</code> <code>variant=&quot;tertiary&quot;</code> · <code>size=&quot;xs&quot;</code> 입니다.
    </>,
    <>
        인쇄물에는 버튼이 나오지 않습니다(<code>print:hidden</code>).
    </>,
    <>
        인쇄하는 동안 차트(<code>data-slot=&quot;chart&quot;</code>) 크기를 고정해 쪽 나눔이 바뀌지 않게 하고,
        <br />
        끝나면 되돌립니다.
    </>,
]

const A11Y_ITEMS = [
    <>
        보이는 글자 &quot;인쇄&quot;가 버튼 이름이고 아이콘은 <code>aria-hidden</code> 입니다[5.1.1].
    </>,
    <>
        <code>button</code> 이라 <kbd>Enter</kbd> · <kbd>Space</kbd> 로 실행하고, 포커스는 외곽선으로
        표시됩니다[6.1.1][6.1.2].
    </>,
]

const PROPS_ITEMS = [['PrintButton', 'className', '버튼에 덧붙일 클래스입니다.', 'undefined', 'string']] as const

const PrintButtonGuidePage = () => (
    <GuidePageShell
        title="PrintButton"
        description="보고 있는 문서를 그대로 인쇄하는 버튼입니다. 새 창으로 여는 평가결과 리포트의 머리에 둡니다."
        related={['/component-guide/button', '/component-guide/new-window-link']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    props 없이 그대로 둡니다.
                    <br />
                    리포트에서는 <code>ReportDocument</code> 의 <code>action</code> 자리에 넣습니다.
                </>
            }
        >
            <div className="flex">
                <PrintButton />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlock title="동작">
                <GuideBulletList items={BEHAVIOR_ITEMS} />
            </GuideSubBlock>
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="PrintButton Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default PrintButtonGuidePage
