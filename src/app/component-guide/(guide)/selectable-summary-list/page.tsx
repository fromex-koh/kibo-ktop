// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {
    SelectableSummaryListDisabledDemo,
    SelectableSummaryListFormCardDemo,
    SelectableSummaryListUsageDemo,
} from './selectable-summary-list-demo'

export const metadata: Metadata = {title: 'SelectableSummaryList'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {SummaryListItem} from '@/components/composite/summary-list'
import {SelectableSummaryList, SelectableSummaryListGroup} from '@/components/composite/selectable-summary-list'

const [value, setValue] = useState('promx')

<SelectableSummaryListGroup value={value} onValueChange={setValue} aria-label="기업 선택">
  <SelectableSummaryList value="promx">
    <SummaryListItem term="기업명">프롬엑스테크</SummaryListItem>
    <SummaryListItem term="법인번호">110111-1234567</SummaryListItem>
  </SelectableSummaryList>
  <SelectableSummaryList value="neo-energy">
    <SummaryListItem term="기업명">네오에너지솔루션</SummaryListItem>
    <SummaryListItem term="법인번호">220222-9876543</SummaryListItem>
  </SelectableSummaryList>
</SelectableSummaryListGroup>`

const DISABLED_CODE = `<SelectableSummaryListGroup value={value} onValueChange={setValue} aria-label="기업 선택">
  <SelectableSummaryList value="promx">
    <SummaryListItem term="기업명">프롬엑스테크</SummaryListItem>
    <SummaryListItem term="법인번호">110111-1234567</SummaryListItem>
  </SelectableSummaryList>
  <SelectableSummaryList value="neo-energy" disabled>
    <SummaryListItem term="기업명">네오에너지솔루션</SummaryListItem>
    <SummaryListItem term="법인번호">220222-9876543</SummaryListItem>
  </SelectableSummaryList>
</SelectableSummaryListGroup>`

const FORM_CARD_CODE = `<FormCard title="기업 선택">
  <SelectableSummaryListGroup value={value} onValueChange={setValue} aria-label="기업 선택">
    <SelectableSummaryList value="promx">{/* … */}</SelectableSummaryList>
    <SelectableSummaryList value="neo-energy">{/* … */}</SelectableSummaryList>
  </SelectableSummaryListGroup>
</FormCard>`

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'selectable-summary-list',
        cells: [
            '라벨·값 요약을 보고 여럿 중 하나를 고름',
            <code key="component">SelectableSummaryList</code>,
            '라디오 한 개와 라벨·값 목록이 한 카드에 담깁니다. 카드 전체가 라벨이라 어디를 눌러도 선택됩니다.',
        ],
    },
    {
        key: 'summary-list',
        cells: [
            '선택 없이 요약 정보만 보여 줌',
            <Link key="component" href="/component-guide/summary-list" className={LINK_CLASS}>
                SummaryList
            </Link>,
            '읽기 전용 <dl> 목록입니다. 카드 모양은 같고 라디오가 없습니다.',
        ],
    },
    {
        key: 'selectable-card',
        cells: [
            '제목·설명이 있는 카드 중 하나를 고름',
            <Link key="component" href="/component-guide/selectable-card" className={LINK_CLASS}>
                SelectableCard
            </Link>,
            '선택 강조는 같고, 카드 안 내용이 라벨·값 목록이 아닐 때 씁니다.',
        ],
    },
] as const

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'look', header: '모양', align: 'start', wrap: true},
    {key: 'prop', header: '지정 방법', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {key: 'unselected', cells: ['미선택', '흰 면 · 1px 회색 테두리', '기본']},
    {
        key: 'selected',
        cells: [
            '선택',
            '연한 파란 면 · 2px 파란 테두리 · 라디오 선택 표시',
            <code key="prop">그룹 value 와 카드 value 가 같을 때</code>,
        ],
    },
    {
        key: 'disabled',
        cells: [
            '비활성',
            '비활성 면 · 비활성 테두리. 고를 수 없고 포커스되지 않습니다.',
            <code key="prop">disabled</code>,
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        ui <code>RadioGroup</code> · <code>RadioGroupItem</code> 을 써서 라디오 역할과 방향키 이동이
        제공됩니다[6.1.1][8.2.1].
        <br />
        그룹 제목이 화면에 없으면 <code>aria-label</code> 을 줍니다[7.4.1].
    </>,
    <>
        카드가 <code>label</code> 이라 카드 전체가 눌립니다.
        <br />
        라디오는 <code>dl</code> 의 직계 자식이 될 수 없어 <code>label</code> 안에 <code>dl</code> 과 형제로
        둡니다[8.1.1].
    </>,
    <>선택은 색 외에 테두리 두께(1px → 2px)와 라디오 표시로도 구분됩니다[5.3.1].</>,
    <>키보드 포커스는 카드 외곽선으로 표시됩니다[6.1.2].</>,
]

const PROPS_ITEMS = [
    [
        'SelectableSummaryListGroup',
        'value',
        '선택된 카드의 value 입니다. 카드 강조가 이 값을 따르므로 제어 방식으로 씁니다.',
        'undefined',
        'string',
    ],
    [
        'SelectableSummaryListGroup',
        'onValueChange',
        '선택이 바뀔 때 호출됩니다.',
        'undefined',
        '(value: string) => void',
    ],
    ['SelectableSummaryListGroup', 'aria-label', '화면에 그룹 제목이 없을 때 그룹 이름입니다.', 'undefined', 'string'],
    [
        'SelectableSummaryListGroup',
        'className · 나머지',
        'ui RadioGroup 속성을 그대로 받습니다. 기본은 1열, md 부터 2열 격자입니다.',
        'undefined',
        'ComponentProps<typeof RadioGroup>',
    ],
    ['SelectableSummaryList', 'value', '그룹 안에서 카드를 구분하는 값입니다.', '필수', 'string'],
    ['SelectableSummaryList', 'children', '카드 안에 놓을 SummaryListItem 들입니다.', '필수', 'ReactNode'],
    ['SelectableSummaryList', 'disabled', '선택과 포커스를 막고 비활성 스타일로 그립니다.', 'undefined', 'boolean'],
    ['SelectableSummaryList', 'id', '안쪽 라디오에 줄 id 입니다.', 'undefined', 'string'],
    ['SelectableSummaryList', 'className', '카드(label)에 덧붙일 클래스입니다.', 'undefined', 'string'],
] as const

const SelectableSummaryListGuidePage = () => (
    <GuidePageShell
        title="SelectableSummaryList"
        description="라벨 · 값 요약 카드 여럿 중 하나를 라디오로 고르는 목록입니다."
        related={[
            '/component-guide/summary-list',
            '/component-guide/selected-item-summary',
            '/component-guide/selectable-card',
            '/component-guide/radio',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>SelectableSummaryListGroup</code> 에 <code>value</code> · <code>onValueChange</code> 를
                    넘기고, 카드마다 <code>SelectableSummaryList</code> 안에 <code>SummaryListItem</code> 을 둡니다.
                    <br />
                    카드 강조는 <code>value</code> 로만 바뀌므로 <code>defaultValue</code> 대신 제어 방식으로 씁니다.
                    <br />
                    카드 어디를 눌러도 선택되며 하나만 선택됩니다.
                </>
            }
        >
            <SelectableSummaryListUsageDemo />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="상태" description="미선택 · 선택 · 비활성 세 가지입니다.">
            <Table
                caption="SelectableSummaryList 상태별 모양과 지정 방법"
                columns={STATE_COLUMNS}
                rows={STATE_ROWS}
                size="md"
            />
            <SelectableSummaryListDisabledDemo />
            <CodeBlock code={DISABLED_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    제목이 있는 <code>FormCard</code> 본문에 넣어 씁니다.
                </>
            }
        >
            <SelectableSummaryListFormCardDemo />
            <CodeBlock code={FORM_CARD_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="카드 안 내용과 선택 여부로 고릅니다.">
            <Table
                caption="SelectableSummaryList · SummaryList · SelectableCard 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="SelectableSummaryList Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default SelectableSummaryListGuidePage
