// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import CopyChip from '@/components/custom/copy-chip'
import {GuideBulletList, GuideStepList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import {Table} from '@/components/custom/table'
import tokens from '@tokens'

export const metadata: Metadata = {title: '쌓임 순서 (Z-index)'}

// 각 z 토큰의 용도 큐레이션 — 값(순서)만으로는 의미가 안 드러나므로 어디에 쓰는지 함께 적는다.
// 키 타입이 tokens.z 라, 토큰을 추가하고 설명을 빠뜨리면 typecheck 가 실패한다(표에 빈칸으로 나가지 않게).
const Z_USAGE: Record<keyof typeof tokens.z, string> = {
    base: '기본 흐름(0). 올려 둔 레이어를 다시 기본으로 되돌릴 때.',
    dropdown: '고정 요소 · 헤더보다 아래에 떠야 하는 목록. Select · DatePicker 목록은 popover 를 씁니다.',
    sticky: '스크롤해도 남는 고정 요소: 맨 위로 버튼 · 마이페이지 사이드바 · 폼 탭 · 하단 고정 액션 바 · 표 머리 줄.',
    header: '상단 헤더: 서비스 헤더와 컴포넌트 가이드 상단 바.',
    'drawer-backdrop': '드로어 뒤의 반투명 막: Sheet · 가이드 사이드바(모바일).',
    drawer: '옆에서 나오는 드로어: Sheet · 가이드 사이드바(모바일).',
    modal: '모달: Dialog 의 막과 내용 · 홈 공지 팝업 · 보고서 출력 준비 화면.',
    popover: '화면 위에 뜨는 목록: Select · DatePicker · 헤더 메뉴.',
    toast: '토스트 알림.',
    tooltip: '툴팁: 말줄임 툴팁(TruncatedText) 등.',
    skiplink: '본문 바로가기. 초점을 받으면 모든 것 위에 나옵니다.',
    grain: '메인 홈 화면 전체 노이즈(꾸밈 · 클릭 통과). 모든 것 위에 얇게 덮입니다.',
}
// 표는 tokens.z 순서로 그리므로 조회는 문자열 키로 한다(위 객체가 누락 검사를 맡는다).
const Z_USAGE_BY_NAME = new Map<string, string>(Object.entries(Z_USAGE))

const Z_ENTRIES = Object.entries(tokens.z)
const zRows = (entries: typeof Z_ENTRIES) =>
    entries.map(([name, value]) => ({
        key: name,
        cells: [
            <CopyChip key="class" value={`z-${name}`} />,
            <span key="value" className="text-foreground-subtle font-mono">
                {value}
            </span>,
            Z_USAGE_BY_NAME.get(name) ?? '—',
        ],
    }))

// 겹침 시연용 큐레이션 subset(값 오름차순). 클래스명은 리터럴로 둬야 Tailwind 가 z-* 유틸을 생성한다.
const STACK_DEMO = [
    {z: 'z-dropdown', label: '드롭다운', value: tokens.z.dropdown, pos: 'top-0 left-0'},
    {z: 'z-sticky', label: '고정 요소', value: tokens.z.sticky, pos: 'top-5 left-8'},
    {z: 'z-drawer', label: '드로어', value: tokens.z.drawer, pos: 'top-10 left-16'},
    {z: 'z-modal', label: '모달', value: tokens.z.modal, pos: 'top-15 left-24'},
    {z: 'z-toast', label: '토스트', value: tokens.z.toast, pos: 'top-20 left-32'},
]

const Z_COLUMNS = [
    {key: 'class', header: '클래스', align: 'start', rowHeader: true},
    {key: 'value', header: '값', align: 'start'},
    {key: 'usage', header: '용도', align: 'start', wrap: true},
] as const

const RULE_ITEMS = [
    <>
        헤더 · 드로어 · 모달처럼 화면 전체에서 겹치는 레이어는 용도에 맞는 <code>z-*</code> 토큰을 씁니다.
    </>,
    <>
        컴포넌트 안에서 앞뒤만 정할 때는 <code>z-10</code> 같은 작은 숫자를 씁니다. 레이어 토큰은 {tokens.z.dropdown}
        부터라 항상 그 아래에 놓입니다.
    </>,
    <>대괄호로 숫자를 직접 적는 임의 값은 쓰지 않습니다. 검사(check:conventions)에서 막힙니다. [CD-002]</>,
    <>z-index 보다 DOM 순서와 Portal(Dialog · Popover 등)을 먼저 씁니다.</>,
    <>
        <code>src/app/tokens.css</code> 는 생성 파일이라 직접 고치지 않습니다.
    </>,
] as const

const CHANGE_STEPS = [
    {
        command: 'tokens.json',
        description: (
            <>
                <code>z</code> 에 이름과 값을 추가하거나 고칩니다. 순서가 바뀌지 않게 기존 값 사이에 넣습니다.
            </>
        ),
    },
    {command: 'yarn tokens', description: <>z-* 유틸리티를 다시 만듭니다.</>},
    {
        command: 'yarn verify',
        description: (
            <>전체 검사를 통과시킵니다. 새 이름이면 이 문서의 Z_USAGE 에 쓰는 곳을 적습니다(빠지면 typecheck 실패).</>
        ),
    },
] as const

const ZIndexGuidePage = () => (
    <GuidePageShell
        title="쌓임 순서 (Z-index)"
        description="겹치는 UI의 앞뒤 순서를 정하는 z-* 레이어 클래스입니다."
        related={['/component-guide/overlay']}
    >
        <GuideSection
            name="적용 방식"
            description={
                <>
                    용도에 맞는 <code>z-*</code> 클래스를 붙입니다. 값이 큰 레이어가 위에 나옵니다.
                </>
            }
        >
            {/* 겹침을 보이려면 positioned 요소가 필요해 데모에 한해 absolute 를 쓴다(ST-005 예외). */}
            <div className="border-foreground-subtle/30 bg-pastel-neutral/40 relative h-52 overflow-hidden rounded-sm border">
                {STACK_DEMO.map((card) => (
                    <div
                        key={card.z}
                        className={`${card.z} ${card.pos} border-border bg-card shadow-1 absolute flex w-36 flex-col gap-1 rounded-lg border p-3`}
                    >
                        <span className="typo-body-l-medium">{card.label}</span>
                        <span className="typo-body-l-regular text-muted-foreground font-mono">
                            {card.z} · {card.value}
                        </span>
                    </div>
                ))}
            </div>
        </GuideSection>

        <GuideSection
            name="단계 (서비스 화면 공용)"
            description={
                <>
                    <code>tokens.json</code> 의 <code>z</code> 값 {Z_ENTRIES.length}개입니다. 아래로 갈수록 위에
                    놓입니다.
                </>
            }
        >
            <Table size="md" caption="공용 z-* 레이어 토큰의 값과 용도" columns={Z_COLUMNS} rows={zRows(Z_ENTRIES)} />
        </GuideSection>

        <GuideSection name="사용 규칙">
            <GuideBulletList items={RULE_ITEMS} />
        </GuideSection>

        <GuideSection name="바꾸는 법">
            <GuideStepList steps={CHANGE_STEPS} />
        </GuideSection>
    </GuidePageShell>
)

export default ZIndexGuidePage
