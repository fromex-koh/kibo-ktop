// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {Info} from 'lucide-react'
import {InfoBox, InfoBoxItem} from '@/components/composite/info-box'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'InfoBox'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {InfoBox, InfoBoxItem} from '@/components/composite/info-box'

<InfoBox title="알려드려요">
  <InfoBoxItem>기업의 자가진단용 기술사업평가는 기업회원에 한해 월 1회 무료로 제공됩니다.</InfoBoxItem>
  <InfoBoxItem>평가 신청 시 정보를 사실에 기반하여 작성해주셔야 정확한 평가가 가능합니다.</InfoBoxItem>
</InfoBox>`

const OUTLINE_CODE = `<InfoBox variant="outline" title="꼭 확인해 주세요">
  <InfoBoxItem>제출 이후에는 수정할 수 없습니다. 입력하신 내용을 다시 확인해 주세요.</InfoBoxItem>
</InfoBox>`

const ICON_CODE = `import {Info} from 'lucide-react'

<InfoBox title="알려드려요" icon={<Info className="text-foreground" />}>
  <InfoBoxItem>…</InfoBoxItem>
</InfoBox>`

const HEADING_CODE = `{/* 앞 제목이 h3 인 자리 */}
<InfoBox title="알려드려요" headingLevel={4}>
  <InfoBoxItem>…</InfoBoxItem>
</InfoBox>`

const VARIANT_COLUMNS = [
    {key: 'variant', header: 'variant', align: 'start', rowHeader: true},
    {key: 'surface', header: '면', align: 'start', wrap: true},
    {key: 'use', header: '사용 기준', align: 'start', wrap: true},
] as const

const VARIANT_ROWS = [
    {
        key: 'filled',
        cells: [
            <code key="v">filled (기본)</code>,
            <>
                <code>bg-background</code> 채움, 테두리 없음
            </>,
            '화면 하단 안내',
        ],
    },
    {
        key: 'outline',
        cells: [
            <code key="v">outline</code>,
            <>
                <code>bg-card</code> + <code>border-subtle-3</code> 테두리
            </>,
            '제출 전 유의사항처럼 테두리로 구획을 나눌 때',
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
        key: 'alert',
        cells: [
            '폼 · 화면 안에서 상태를 알리는 한두 줄 메시지',
            <Link key="component" href="/component-guide/alert" className={LINK_CLASS}>
                Alert
            </Link>,
            '색 · 아이콘으로 정보 · 성공 · 주의 · 오류를 구분합니다. 닫거나 접지 않습니다.',
        ],
    },
    {
        key: 'info-box',
        cells: [
            '화면 하단의 안내 · 유의사항 목록',
            <code key="component">InfoBox</code>,
            '제목과 불릿 목록을 늘 펼쳐 둡니다. 상태 색이 없는 중립 패널입니다.',
        ],
    },
    {
        key: 'notice-accordion',
        cells: [
            '모달 · 화면 위쪽에서 접어 둘 수 있는 안내 목록',
            <Link key="component" href="/component-guide/notice-accordion" className={LINK_CLASS}>
                NoticeAccordion
            </Link>,
            '제목 줄을 눌러 목록을 여닫습니다.',
        ],
    },
    {
        key: 'toast',
        cells: [
            '저장 · 등록처럼 끝난 일을 잠깐 알림',
            <Link key="component" href="/component-guide/toast" className={LINK_CLASS}>
                Toast · CheckToast
            </Link>,
            '떴다가 스스로 사라집니다. 반드시 읽어야 할 내용에는 쓰지 않습니다.',
        ],
    },
    {
        key: 'dialog',
        cells: [
            '사용자가 확인 · 결정해야 하는 알림',
            <Link key="component" href="/component-guide/dialog" className={LINK_CLASS}>
                Dialog
            </Link>,
            '흐름을 멈추고 응답을 받습니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        제목은 실제 헤딩이고 항목은 <code>ul</code> &gt; <code>li</code> 라 스크린리더가 항목 수를 알립니다[6.4.2 ·
        7.3.1].
    </>,
    <>
        헤딩 단계를 건너뛰지 않도록 앞 제목에 맞춰 <code>headingLevel</code> 을 정합니다[6.4.2].
        <br />
        단계가 바뀌어도 글자 크기는 같습니다.
    </>,
    <>
        <code>icon</code> 은 래퍼가 <code>aria-hidden</code> 으로 감싸므로 아이콘에 따로 주지 않습니다.
    </>,
    <>
        본문은 <code>text-foreground-subtle</code> 입니다. 배경과의 대비는 수동으로 검수합니다[5.3.3].
    </>,
]

const PROPS_ITEMS = [
    [
        'InfoBox',
        'variant',
        'filled 는 회색 채움(테두리 없음), outline 은 흰 배경 + 옅은 테두리입니다.',
        '"filled"',
        '"filled" | "outline"',
    ],
    ['InfoBox', 'title', '상단 제목입니다. 생략하면 목록만 그립니다.', 'undefined', 'ReactNode'],
    ['InfoBox', 'headingLevel', '제목의 헤딩 단계입니다. 앞 제목보다 한 단계 낮게 줍니다.', '3', '2 | 3 | 4'],
    [
        'InfoBox',
        'icon',
        '제목 앞 아이콘입니다. 24px 로 맞추고 aria-hidden 으로 감춥니다. title 이 있을 때만 그립니다.',
        'undefined',
        'ReactNode',
    ],
    ['InfoBox', 'children', 'InfoBoxItem 목록입니다(필수).', '-', 'ReactNode'],
    [
        'InfoBox',
        'className · div props',
        '컨테이너에 전달합니다(title 속성 제외).',
        'undefined',
        "ComponentPropsWithoutRef<'div'>",
    ],
    ['InfoBoxItem', 'children', '불릿 항목 본문입니다. 불릿은 ListMarker 를 씁니다.', 'undefined', 'ReactNode'],
    ['InfoBoxItem', 'className · li props', '항목에 전달합니다.', 'undefined', "ComponentPropsWithoutRef<'li'>"],
] as const

// 인포박스 — 기존 ListMarker 를 재사용한 "제목 + 불릿 목록" 안내 패널.
const InfoBoxGuidePage = () => (
    <GuidePageShell
        title="InfoBox"
        description="화면 하단의 안내 · 유의사항을 담는 제목 + 불릿 목록 패널입니다."
        related={['/component-guide/alert', '/component-guide/notice-accordion', '/component-guide/list-marker']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    제목은 <code>title</code>, 항목은 <code>InfoBoxItem</code> 으로 넣습니다.
                    <br />
                    제목은 기본 <code>h3</code> 헤딩입니다.
                </>
            }
        >
            <InfoBox title="알려드려요">
                <InfoBoxItem>
                    기업의 자가진단용 기술사업평가는 기술ONE플랫폼 기업회원에 한해 월 1회 무료로 제공됩니다.
                </InfoBoxItem>
                <InfoBoxItem>
                    기술사업평가를 신청하시면 국내최초 개방형 평가모형인 KTRS-FM을 통한 기술사업성 평가가 자동으로
                    진행됩니다.
                </InfoBoxItem>
                <InfoBoxItem>
                    평가 신청 시 기업·기술 정보 및 체크리스트를 사실에 기반하여 작성해주셔야 정확한 평가가 가능합니다.
                </InfoBoxItem>
            </InfoBox>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>variant</code> 로 면을 고릅니다. 기본은 <code>filled</code> 입니다.
                </>
            }
        >
            <Table caption="InfoBox variant 사용 기준" columns={VARIANT_COLUMNS} rows={VARIANT_ROWS} size="md" />
            <InfoBox variant="outline" title="꼭 확인해 주세요">
                <InfoBoxItem>
                    제출 이후에는 수정할 수 없습니다. 입력하신 내용을 다시 한번 확인해 주시고, 이상이 없을 경우
                    [제출하기]를 클릭해 주세요.
                </InfoBoxItem>
                <InfoBoxItem>진단 결과발송은 &lsquo;진행현황&rsquo; 화면을 통해 진행하실 수 있습니다.</InfoBoxItem>
            </InfoBox>
            <CodeBlock code={OUTLINE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock title="아이콘" description="제목 앞 icon 슬롯에 아이콘을 넘기면 24px 로 맞춥니다.">
                    <InfoBox title="알려드려요" icon={<Info className="text-foreground" />} headingLevel={4}>
                        <InfoBoxItem>제목이 있을 때만 아이콘이 그려집니다.</InfoBoxItem>
                    </InfoBox>
                    <CodeBlock code={ICON_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="헤딩 단계"
                    description="앞 제목이 h3 인 자리에서는 headingLevel 을 4 로 낮춥니다."
                >
                    <InfoBox variant="outline" title="알려드려요" headingLevel={4}>
                        <InfoBoxItem>이 상자의 제목은 h4 입니다.</InfoBoxItem>
                    </InfoBox>
                    <CodeBlock code={HEADING_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="같은 안내라도 목적에 따라 컴포넌트가 다릅니다.">
            <Table caption="알림 계열 컴포넌트 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="InfoBox Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default InfoBoxGuidePage
