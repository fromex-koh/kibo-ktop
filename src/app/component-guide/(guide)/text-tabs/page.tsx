// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import TextTabsDemo from './text-tabs-demo'

export const metadata: Metadata = {title: 'TextTabs'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {TextTabs} from '@/components/composite/text-tabs'

const MODEL_TABS = [
  {value: 'ktrs-fm', label: 'KTRS-FM'},
  {value: 'tech-index', label: 'Tech-Index'},
] as const

const [model, setModel] = useState<string>(MODEL_TABS[0].value)
const panelId = useId()

<TextTabs items={MODEL_TABS} value={model} onValueChange={setModel} label="평가 모형" panelId={panelId} />

{/* 고른 탭에 따라 내용이 바뀌는 영역 — id 와 role 을 함께 둔다 */}
<div id={panelId} role="tabpanel">…</div>`

const SPEC_ITEMS = [
    <>
        글자는 <code>typo-title-l-bold</code>(20px Bold)로 고정이라 탭을 옮겨도 폭이 변하지 않습니다.
    </>,
    <>
        항목 간격은 24(<code>gap-x-6</code>)입니다.
        <br />한 줄에 들어가지 않으면 다음 줄로 넘어가고, 줄 사이는 12(<code>gap-y-3</code>)입니다.
    </>,
]

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'text', header: '글자', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {key: 'idle', cells: ['고르지 않음', <code key="text">text-foreground-subtle</code>]},
    {key: 'active', cells: ['고름', <code key="text">text-label-foreground</code>]},
    {
        key: 'focus',
        cells: [
            '키보드 포커스',
            <span key="text">
                글자 둘레 2px <code>outline-ring</code>(간격 2)
            </span>,
        ],
    },
] as const

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'text-tabs',
        cells: [
            '밑줄 없는 글자 탭으로 영역 하나의 내용을 바꿈',
            <code key="component">TextTabs</code>,
            '패널은 하나이고 값만 달라집니다. 선택값은 사용처가 state 로 관리합니다.',
        ],
    },
    {
        key: 'tabs-underline',
        cells: [
            '페이지의 1뎁스 탭(선택한 탭에 밑줄)',
            <Link key="component" href="/component-guide/tabs" className={LINK_CLASS}>
                Tabs variant=&quot;underline&quot;
            </Link>,
            '평가결과 조회 · 이용약관 · 개인정보 처리방침이 씁니다. 패널이 하나여도 고른 값의 TabsContent 하나만 두면 됩니다.',
        ],
    },
    {
        key: 'form-tabs',
        cells: [
            '긴 입력 폼을 섹션으로 나눔',
            <Link key="component" href="/component-guide/form-tabs" className={LINK_CLASS}>
                FormTabs
            </Link>,
            '섹션별 작성 상태를 보여 주고 화면 폭에 따라 모양이 바뀝니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        <code>role=&quot;tablist&quot;</code> · <code>tab</code>, 선택 여부(<code>aria-selected</code>), 패널 연결(
        <code>aria-controls</code>)이 붙습니다.
        <br />
        색만으로 선택을 전하지 않습니다[5.3.1 · 8.2.1].
    </>,
    <>
        <kbd>←</kbd> <kbd>→</kbd> 로 옆 탭을, <kbd>Home</kbd> <kbd>End</kbd> 로 처음 · 끝 탭을 바로 고릅니다.
        <br />
        <kbd>Tab</kbd> 키로는 고른 탭에만 포커스가 들어갑니다(roving tabindex)[6.1.1].
    </>,
    <>
        사용처는 <code>label</code> 과 <code>panelId</code> 를 넘기고, 패널에 같은 <code>id</code> 와{' '}
        <code>role=&quot;tabpanel&quot;</code> 을 둡니다.
    </>,
    <>키보드 포커스는 외곽선으로 표시됩니다[6.1.2].</>,
]

const PROPS_ITEMS = [
    ['TextTabs', 'items', '탭 목록입니다(필수).', '-', 'readonly TextTabItem[]'],
    ['TextTabs', 'value', '지금 고른 탭의 value 입니다(필수).', '-', 'string'],
    ['TextTabs', 'onValueChange', '탭을 누르거나 방향키로 옮겼을 때 호출됩니다(필수).', '-', '(value: string) => void'],
    ['TextTabs', 'label', '탭 묶음의 이름입니다(필수). tablist 의 aria-label 이 됩니다.', '-', 'string'],
    ['TextTabs', 'panelId', '탭이 바꾸는 영역의 id 입니다(필수). 각 탭의 aria-controls 가 됩니다.', '-', 'string'],
    ['TextTabs', 'className', '탭 묶음에 덧붙일 클래스입니다.', 'undefined', 'string'],
    ['TextTabItem', 'value', '탭을 구분하는 값입니다(필수).', '-', 'string'],
    ['TextTabItem', 'label', '화면에 보이는 글자입니다(필수).', '-', 'string'],
] as const

const TextTabsGuidePage = () => (
    <GuidePageShell
        title="TextTabs"
        description="면이나 밑줄 없이 글자만으로 고르는 탭입니다. 고른 값으로 아래 영역 하나의 내용이 바뀝니다."
        related={['/component-guide/tabs', '/component-guide/form-tabs']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    선택값은 사용처가 <code>value</code> · <code>onValueChange</code> 로 관리합니다.
                    <br />
                    탭이 바꾸는 영역에는 <code>panelId</code> 와 같은 <code>id</code> 와{' '}
                    <code>role=&quot;tabpanel&quot;</code> 을 줍니다.
                </>
            }
        >
            <TextTabsDemo />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideBulletList items={SPEC_ITEMS} />
        </GuideSection>

        <GuideSection name="상태" description="고른 탭은 진한 글자, 나머지는 옅은 글자입니다.">
            <Table caption="TextTabs 탭 상태" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
        </GuideSection>

        <GuideSection
            name="컴포넌트 선택"
            description="Tabs 의 text 변형과 생김새가 같습니다. 본문 패널이 하나인지 여러 개인지로 고릅니다."
        >
            <Table
                caption="TextTabs · Tabs · FormTabs 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="className 을 뺀 모든 속성이 필수입니다.">
            <PropsTable items={PROPS_ITEMS} caption="TextTabs Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default TextTabsGuidePage
