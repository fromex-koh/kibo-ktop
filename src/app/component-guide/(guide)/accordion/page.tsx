// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {QaMark} from '@/components/custom/qa-mark'
import {Table} from '@/components/custom/table'
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from '@/components/ui/accordion'

export const metadata: Metadata = {title: 'Accordion'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {QaMark} from '@/components/custom/qa-mark'
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from '@/components/ui/accordion'

<Accordion type="single" collapsible>
  <AccordionItem value="fee">
    <AccordionTrigger>
      {/* FAQ 화면은 질문 앞에 'Q.' 그림(QaMark)을 둔다. */}
      <span className="flex min-w-0 items-center gap-2">
        <QaMark type="question" />
        <span className="min-w-0 break-keep">평가 수수료는 어떻게 되나요?</span>
      </span>
    </AccordionTrigger>
    <AccordionContent>평가모형과 기업 규모에 따라 달라집니다.</AccordionContent>
  </AccordionItem>
</Accordion>`

const MULTIPLE_CODE = `{/* 여러 항목을 동시에 펼친다. collapsible 은 필요 없다. */}
<Accordion type="multiple" defaultValue={['apply']}>
  …
</Accordion>`

const DISABLED_CODE = `{/* 항목 하나만 막는다. Accordion 에 disabled 를 주면 전체가 막힌다. */}
<AccordionItem value="closed" disabled>
  …
</AccordionItem>`

// FAQ 예시 문항 — 실제 문구는 화면에서 데이터로 넘긴다.
const FAQ_ITEMS = [
    {
        value: 'apply',
        question: '기술평가는 어떻게 신청하나요?',
        answer: '로그인 후 기술평가 메뉴에서 평가모형을 고르고 기업·기술정보를 입력하면 신청이 완료됩니다.',
    },
    {
        value: 'fee',
        question: '평가 수수료는 어떻게 되나요?',
        answer: '평가모형과 기업 규모에 따라 다릅니다. 자세한 금액은 가격 정책에서 확인할 수 있습니다.',
    },
    {
        value: 'result',
        question: '평가 결과는 언제 확인할 수 있나요?',
        answer: '신청 자료가 모두 접수되면 영업일 기준 약 2주 뒤 마이페이지 평가결과 조회에서 확인할 수 있습니다.',
    },
] as const

type FaqItem = (typeof FAQ_ITEMS)[number]

const FaqQuestion = ({item}: {item: FaqItem}) => (
    <span className="flex min-w-0 items-center gap-2">
        <QaMark type="question" />
        <span className="min-w-0 break-keep">{item.question}</span>
    </span>
)

const STYLE_COLUMNS = [
    {key: 'name', header: '구분', align: 'start', rowHeader: true},
    {key: 'desc', header: '설명', align: 'start', wrap: true},
] as const

const STYLE_ROWS = [
    {
        key: 'item',
        cells: [
            '항목 카드',
            <>
                <code>bg-card</code> · <code>rounded-lg</code>(16px) · 여백 위아래 32px · 좌우 24px 입니다.
                <br />
                카드 사이 간격은 16px 입니다.
            </>,
        ],
    },
    {
        key: 'trigger',
        cells: [
            '질문',
            <>
                <code>typo-title-m-medium</code> 입니다.
                <br />
                화살표는 <code>size-icon-lg</code>(24px) · <code>text-foreground-subtle</code> 이고, 펼치면 위쪽
                화살표로 바뀝니다.
            </>,
        ],
    },
    {
        key: 'content',
        cells: [
            '답변',
            <>
                <code>typo-body-xl-regular</code> · <code>text-label-foreground</code> 입니다.
                <br />
                질문 아래 24px 에 <code>border-subtle-3</code> 구분선이 있고, 그 아래 24px 에서 본문이 시작합니다.
            </>,
        ],
    },
    {
        key: 'disabled',
        cells: [
            '비활성',
            <>
                질문 글자가 <code>text-disabled</code> 로 바뀌고 눌리지 않습니다.
            </>,
        ],
    },
]

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'accordion',
        cells: [
            '질문마다 답변을 접어 두는 목록',
            <code key="component">Accordion</code>,
            '항목마다 카드 하나입니다. FAQ 처럼 항목이 많고 본문이 길 때 씁니다.',
        ],
    },
    {
        key: 'notice-accordion',
        cells: [
            '안내 목록 하나를 통째로 여닫음',
            <Link key="component" href="/component-guide/notice-accordion" className={LINK_CLASS}>
                NoticeAccordion
            </Link>,
            '제목 줄 하나 아래 불릿 목록이 펼쳐지는 회색 패널입니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    [
        'Accordion',
        'type',
        '한 번에 하나만(single) 펼칠지, 여러 개(multiple)를 펼칠지 정합니다. 필수입니다.',
        'undefined',
        '"single" | "multiple"',
    ],
    ['Accordion', 'collapsible', 'type="single" 일 때 열린 항목을 다시 눌러 닫을 수 있게 합니다.', 'false', 'boolean'],
    [
        'Accordion',
        'defaultValue',
        '처음에 펼쳐 둘 항목의 value 입니다. single 은 문자열, multiple 은 배열입니다.',
        'undefined',
        'string | string[]',
    ],
    [
        'Accordion',
        'value / onValueChange',
        '펼침 상태를 밖에서 제어할 때 씁니다.',
        'undefined',
        'string | string[] / (value) => void',
    ],
    ['Accordion', 'disabled', '모든 항목을 펼칠 수 없게 합니다.', 'false', 'boolean'],
    ['Accordion', 'className', '목록에 덧붙일 클래스입니다.', 'undefined', 'string'],
    ['AccordionItem', 'value', '항목을 구분하는 값입니다. 필수입니다.', 'undefined', 'string'],
    ['AccordionItem', 'disabled', '이 항목만 펼칠 수 없게 합니다.', 'false', 'boolean'],
    ['AccordionItem', 'className', '항목 카드에 덧붙일 클래스입니다.', 'undefined', 'string'],
    ['AccordionTrigger', 'children', '눌러서 펼치는 질문입니다. 화살표는 자동으로 붙습니다.', 'undefined', 'ReactNode'],
    ['AccordionTrigger', 'className', '질문 버튼에 덧붙일 클래스입니다.', 'undefined', 'string'],
    ['AccordionContent', 'children', '펼쳐지는 본문입니다.', 'undefined', 'ReactNode'],
    [
        'AccordionContent',
        'className',
        '본문 안쪽 상자(구분선 · 글자가 있는 곳)에 덧붙일 클래스입니다.',
        'undefined',
        'string',
    ],
] as const

const A11Y_ITEMS = [
    <>
        Radix Accordion 이 <code>aria-expanded</code> · <code>aria-controls</code> 를 붙입니다[8.2.1].
        <br />
        <kbd>Enter</kbd> · <kbd>Space</kbd> 로 여닫고, <kbd>↑</kbd> · <kbd>↓</kbd> 로 질문 사이를 옮깁니다[6.1.1].
    </>,
    <>
        <code>AccordionTrigger</code> 는 <code>h3</code> 안에 그려집니다.
        <br />
        사용처에서 heading 으로 다시 감싸지 않고, 바로 위 제목이 <code>h2</code> 인지 확인합니다[6.4.2][8.1.1].
    </>,
    <>키보드 포커스는 질문 줄 안쪽 외곽선으로 표시됩니다[6.1.2].</>,
    <>
        <code>QaMark</code> 그림은 꾸밈이라 <code>alt=&quot;&quot;</code> 입니다[5.1.1].
    </>,
]

const AccordionGuidePage = () => (
    <GuidePageShell
        title="Accordion"
        description="질문을 눌러 답변을 펼치는 목록입니다. FAQ 처럼 항목이 많고 본문이 긴 정보를 접어 둘 때 씁니다."
        related={['/component-guide/notice-accordion']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>type=&quot;single&quot;</code> 과 <code>collapsible</code> 을 함께 주면 한 번에 하나만
                    펼쳐집니다.
                    <br />
                    열린 항목을 다시 누르면 닫힙니다. 스타일은 <code>theme/accordion.variants.ts</code> 에서 바꿉니다.
                </>
            }
        >
            <Accordion type="single" collapsible>
                {FAQ_ITEMS.map((item) => (
                    <AccordionItem key={item.value} value={item.value}>
                        <AccordionTrigger>
                            <FaqQuestion item={item} />
                        </AccordionTrigger>
                        <AccordionContent>{item.answer}</AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <Table caption="Accordion 기본 스타일" columns={STYLE_COLUMNS} rows={STYLE_ROWS} size="md" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    비교하며 읽어야 하는 내용은 <code>type=&quot;multiple&quot;</code> 로 여러 항목을 동시에 펼칩니다.
                    <br />
                    <code>defaultValue</code> 는 배열로 줍니다.
                </>
            }
        >
            <Accordion type="multiple" defaultValue={['apply']}>
                {FAQ_ITEMS.map((item) => (
                    <AccordionItem key={item.value} value={item.value}>
                        <AccordionTrigger>
                            <FaqQuestion item={item} />
                        </AccordionTrigger>
                        <AccordionContent>{item.answer}</AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
            <CodeBlock code={MULTIPLE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    <code>AccordionItem</code> 에 <code>disabled</code> 를 주면 그 항목은 펼쳐지지 않고 포커스도 받지
                    않습니다.
                </>
            }
        >
            <Accordion type="single" collapsible>
                <AccordionItem value="open">
                    <AccordionTrigger>
                        <FaqQuestion item={FAQ_ITEMS[0]} />
                    </AccordionTrigger>
                    <AccordionContent>{FAQ_ITEMS[0].answer}</AccordionContent>
                </AccordionItem>
                <AccordionItem value="closed" disabled>
                    <AccordionTrigger>
                        <FaqQuestion item={FAQ_ITEMS[1]} />
                    </AccordionTrigger>
                    <AccordionContent>{FAQ_ITEMS[1].answer}</AccordionContent>
                </AccordionItem>
            </Accordion>
            <CodeBlock code={DISABLED_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택">
            <Table
                caption="Accordion · NoticeAccordion 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="주요 속성입니다. 나머지는 Radix Accordion 속성을 그대로 받습니다.">
            <PropsTable items={PROPS_ITEMS} caption="Accordion Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default AccordionGuidePage
