// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {NoticeAccordion, NoticeAccordionItem} from '@/components/composite/notice-accordion'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'NoticeAccordion'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {NoticeAccordion, NoticeAccordionItem} from '@/components/composite/notice-accordion'

{/* 처음 상태를 주지 않으면 PC(1280 이상)는 펼치고 태블릿·모바일은 접는다 */}
<NoticeAccordion>
  <NoticeAccordionItem>품목을 고른 뒤 [선택] 버튼을 누르면 빈 기술분류 칸에 입력됩니다. (최대 4개)</NoticeAccordionItem>
  <NoticeAccordionItem>선택한 품목을 다시 누르면 해제되며, 검색은 품목명·분야·품목분류에서 찾습니다.</NoticeAccordionItem>
</NoticeAccordion>`

const STATE_CODE = `{/* 화면 폭과 무관하게 처음 상태를 고정 */}
<NoticeAccordion title="알려드려요" defaultOpen={false}>…</NoticeAccordion>
<NoticeAccordion title="알려드려요" defaultOpen>…</NoticeAccordion>

{/* 바깥에서 제어 */}
const [isOpen, setIsOpen] = useState(true)
<NoticeAccordion open={isOpen} onOpenChange={setIsOpen}>…</NoticeAccordion>`

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'notice-accordion',
        cells: [
            '모달 · 화면 위쪽에서 접어 둘 수 있는 안내 목록',
            <code key="component">NoticeAccordion</code>,
            '제목 줄을 눌러 목록을 여닫습니다. 처음 상태는 화면 폭을 따릅니다.',
        ],
    },
    {
        key: 'info-box',
        cells: [
            '화면 하단의 안내 · 유의사항 목록',
            <Link key="component" href="/component-guide/info-box" className={LINK_CLASS}>
                InfoBox
            </Link>,
            '제목과 불릿 목록을 늘 펼쳐 둡니다.',
        ],
    },
    {
        key: 'accordion',
        cells: [
            '질문마다 답변을 접어 두는 목록',
            <Link key="component" href="/component-guide/accordion" className={LINK_CLASS}>
                Accordion
            </Link>,
            'FAQ 처럼 항목마다 따로 여닫습니다.',
        ],
    },
    {
        key: 'alert',
        cells: [
            '상태를 알리는 한두 줄 메시지',
            <Link key="component" href="/component-guide/alert" className={LINK_CLASS}>
                Alert
            </Link>,
            '정보 · 성공 · 주의 · 오류를 색과 아이콘으로 구분합니다. 접지 않습니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    ['NoticeAccordion', 'title', '제목 줄 글자입니다.', '"꼭 알아두세요"', 'ReactNode'],
    [
        'NoticeAccordion',
        'defaultOpen',
        '처음에 펼칠지 정합니다. 주지 않으면 PC(1280 이상)는 펼치고 태블릿 · 모바일은 접습니다. 한 번 누른 뒤에는 누른 상태를 따릅니다.',
        'undefined',
        'boolean',
    ],
    ['NoticeAccordion', 'open', '여닫기 상태를 바깥에서 제어할 때 씁니다.', 'undefined', 'boolean'],
    ['NoticeAccordion', 'onOpenChange', '여닫을 때 호출됩니다.', 'undefined', '(open: boolean) => void'],
    ['NoticeAccordion', 'children', 'NoticeAccordionItem 목록입니다. 필수입니다.', 'undefined', 'ReactNode'],
    [
        'NoticeAccordion',
        'className · div 속성',
        '패널에 전달합니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'div'>, 'title' | 'defaultValue' | 'dir'>",
    ],
    ['NoticeAccordionItem', 'children', '불릿 항목 본문입니다.', 'undefined', 'ReactNode'],
    ['NoticeAccordionItem', 'className · li 속성', '항목에 전달합니다.', 'undefined', "ComponentPropsWithoutRef<'li'>"],
] as const

const A11Y_ITEMS = [
    <>
        제목 줄 전체가 버튼입니다.
        <br />
        <code>aria-expanded</code> · <code>aria-controls</code> 는 Radix Collapsible 이 붙입니다[8.2.1].
    </>,
    <>
        <kbd>Tab</kbd> 으로 포커스하고 <kbd>Enter</kbd> · <kbd>Space</kbd> 로 여닫습니다.
        <br />
        포커스는 외곽선으로 표시됩니다[6.1.1][6.1.2].
    </>,
    <>
        알림 아이콘 · 화살표는 <code>aria-hidden=&quot;true&quot;</code> 입니다.
        <br />
        화살표 회전은 동작 줄이기 설정에서 꺼집니다[6.3.1].
    </>,
    <>
        목록은 <code>ul · li</code> 이고 점은 꾸밈(<code>ListMarker</code>)입니다.
    </>,
]

// 알림 아코디언 — 제목 줄을 눌러 안내 목록을 여닫는 회색 패널.
const NoticeAccordionGuidePage = () => (
    <GuidePageShell
        title="NoticeAccordion"
        description="모달 · 화면 위쪽의 안내 목록을 제목 줄로 여닫는 패널입니다."
        related={['/component-guide/accordion', '/component-guide/info-box', '/component-guide/alert']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    알림 아이콘 · 제목 · 화살표가 한 줄로 서고, 펼치면 아래에 불릿 목록이 나옵니다.
                    <br />
                    <code>defaultOpen</code> 을 주지 않으면 PC(1280 이상)는 펼치고, 그보다 좁으면 접힌 채로 시작합니다.
                </>
            }
        >
            <NoticeAccordion>
                <NoticeAccordionItem>
                    품목을 고른 뒤 [선택] 버튼을 누르면 빈 기술분류 칸에 입력됩니다. (최대 4개)
                </NoticeAccordionItem>
                <NoticeAccordionItem>
                    선택한 품목을 다시 누르면 해제되며, 검색은 품목명·분야·품목분류에서 찾습니다.
                </NoticeAccordionItem>
            </NoticeAccordion>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    <code>defaultOpen</code> 을 주면 화면 폭과 무관하게 처음 상태가 고정됩니다.
                    <br />
                    서버 렌더 직후에는 접혀 있다가, PC 면 하이드레이션 뒤에 펼쳐집니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="접힌 채로 시작"
                    description={
                        <>
                            <code>defaultOpen={'{false}'}</code>
                        </>
                    }
                >
                    <NoticeAccordion title="접힌 채로 시작" defaultOpen={false}>
                        <NoticeAccordionItem>제목 줄을 누르면 펼쳐집니다.</NoticeAccordionItem>
                    </NoticeAccordion>
                </GuideSubBlock>
                <GuideSubBlock
                    title="펼친 채로 시작"
                    description={
                        <>
                            <code>defaultOpen</code>
                        </>
                    }
                >
                    <NoticeAccordion title="펼친 채로 시작" defaultOpen>
                        <NoticeAccordionItem>항목은 한 개부터 여러 개까지 쌓입니다.</NoticeAccordionItem>
                        <NoticeAccordionItem>
                            긴 문장은 낱말 단위로 줄이 바뀌고, 둘째 줄부터는 점 뒤 글자 시작선에 맞춰 들여 씁니다.
                        </NoticeAccordionItem>
                    </NoticeAccordion>
                </GuideSubBlock>
            </GuideSubBlockGroup>
            <CodeBlock code={STATE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택">
            <Table caption="안내 계열 컴포넌트 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="NoticeAccordion Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default NoticeAccordionGuidePage
