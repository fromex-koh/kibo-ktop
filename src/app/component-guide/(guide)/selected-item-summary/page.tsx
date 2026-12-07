// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import {SelectedItemSummary} from '@/components/composite/selected-item-summary'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {Button} from '@/components/ui/button'

export const metadata: Metadata = {title: 'SelectedItemSummary'}

const USAGE_CODE = `import {SelectedItemSummary} from '@/components/composite/selected-item-summary'

// 번호는 가린 값을 넣는다 — getInnovationGrowthCompanyNumber(company) → {label: '법인번호', value: '110111-*******'}
const companyNumber = getInnovationGrowthCompanyNumber(company)

<SelectedItemSummary
  label="선택한 기업"
  title="프롬엑스테크"
  meta={\`\${companyNumber.label} \${companyNumber.value} · 특허수 23건\`}
  action={<Button type="button" variant="tertiary" size="sm">기업 목록 보기</Button>}
/>`

const MINIMAL_CODE = `{/* meta · action 은 없어도 된다 */}
<SelectedItemSummary label="선택한 기업" title="한결정밀테크" />`

const A11Y_ITEMS = [
    <>
        <code>section</code> 에 <code>aria-label={'{label}'}</code> 을 달아 구역 이름으로 읽힙니다[8.2.1].
    </>,
    <>
        <code>title</code> 은 고른 값이라 제목 요소로 그리지 않습니다.
        <br />이 띠 위에 제목이 필요하면 사용처에서 따로 둡니다[6.4.2].
    </>,
    <>고른 상태는 면 색뿐 아니라 체크 아이콘과 글자(label)로도 전합니다[5.3.1].</>,
]

const PROPS_ITEMS = [
    ['SelectedItemSummary', 'label', '무엇을 골랐는지입니다. 구역 이름(aria-label)으로도 읽힙니다.', '필수', 'string'],
    [
        'SelectedItemSummary',
        'title',
        '고른 항목 이름입니다. 띄어쓰기가 없으면 글자 사이에서 줄을 바꿉니다.',
        '필수',
        'ReactNode',
    ],
    ['SelectedItemSummary', 'meta', '이름 아래 부가 정보 한 줄입니다.', 'undefined', 'ReactNode'],
    ['SelectedItemSummary', 'action', '오른쪽 동작입니다.', 'undefined', 'ReactNode'],
    [
        'SelectedItemSummary',
        'ref · className · section 속성',
        'section 에 그대로 전달합니다. 스크롤 대상 ref 등에 씁니다.',
        'undefined',
        "Omit<ComponentPropsWithRef<'section'>, 'title'>",
    ],
] as const

const SelectedItemSummaryGuidePage = () => (
    <GuidePageShell
        title="SelectedItemSummary"
        description="목록에서 고른 항목을 다음 단계 위에 한 번 더 보여 주는 띠입니다."
        related={[
            '/component-guide/selectable-list-card',
            '/component-guide/selectable-summary-list',
            '/component-guide/summary-list',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    왼쪽에 표시(<code>label</code>) · 이름(<code>title</code>) · 부가 정보(<code>meta</code>), 오른쪽에
                    동작(<code>action</code>)을 둡니다.
                    <br />
                    좁은 화면(md 미만)에서는 내용과 동작이 위아래로 쌓입니다.
                    <br />
                    <code>meta</code> 의 기업 번호는 가린 값을 넣습니다(법인번호 끝 7자리 · 사업자번호 끝 4자리,{' '}
                    <code>src/lib/mask.ts</code>).
                </>
            }
        >
            <SelectedItemSummary
                label="선택한 기업"
                title="프롬엑스테크"
                meta="법인번호 110111-******* · 특허수 23건"
                action={
                    <Button type="button" variant="tertiary" size="sm">
                        기업 목록 보기
                    </Button>
                }
            />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>meta</code> · <code>action</code> 은 넣지 않아도 됩니다.
                </>
            }
        >
            <SelectedItemSummary label="선택한 기업" title="한결정밀테크" />
            <CodeBlock code={MINIMAL_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="SelectedItemSummary Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default SelectedItemSummaryGuidePage
