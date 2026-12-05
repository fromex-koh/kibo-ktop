// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {Suspense} from 'react'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {HorizontalScrollArea} from '@/components/composite/horizontal-scroll-area'
import {SegmentedControl, SegmentedControlItem} from '@/components/composite/segmented-control'
import UserTypeSwitchDemo from './user-type-switch-demo'
import SegmentedControlFormDemo from './segmented-control-form-demo'

export const metadata: Metadata = {title: 'SegmentedControl'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'
const STAGE_CLASS = 'border-border flex flex-wrap items-center gap-6 rounded-md border p-6'
const MUTED_STAGE_CLASS = 'bg-muted flex flex-wrap items-center gap-6 rounded-md p-6'

// ── 기본 사용 ──
const USAGE_RADIO = `import {SegmentedControl, SegmentedControlItem} from '@/components/composite/segmented-control'

<SegmentedControl type="radio" defaultValue="corp" aria-label="회원 유형">
  <SegmentedControlItem value="corp">기업</SegmentedControlItem>
  <SegmentedControlItem value="org">기관</SegmentedControlItem>
</SegmentedControl>`

const USAGE_LINK = `<SegmentedControl type="link" aria-label="화면 유형">
  <SegmentedControlItem
    href="/service?userType=corp"
    aria-current={userType === 'corp' ? 'page' : undefined}
  >
    기업
  </SegmentedControlItem>
  <SegmentedControlItem
    href="/service?userType=org"
    aria-current={userType === 'org' ? 'page' : undefined}
  >
    기관
  </SegmentedControlItem>
</SegmentedControl>`

const TYPE_COLUMNS = [
    {key: 'type', header: 'type', align: 'start', rowHeader: true},
    {key: 'use', header: '쓰는 곳', align: 'start', wrap: true},
    {key: 'item', header: '항목에 넘기는 것', align: 'start', wrap: true},
] as const

const TYPE_ROWS = [
    {
        key: 'radio',
        cells: [
            <code key="type">radio</code>,
            '현재 화면 안에서 값 하나를 고를 때',
            <span key="item">
                <code>value</code>. 선택값은 그룹의 <code>value</code> · <code>defaultValue</code>로 정합니다.
            </span>,
        ],
    },
    {
        key: 'link',
        cells: [
            <code key="type">link</code>,
            '항목마다 다른 주소로 이동할 때',
            <span key="item">
                <code>href</code>. 현재 항목에 <code>aria-current=&quot;page&quot;</code>를 줍니다.
            </span>,
        ],
    },
] as const

// ── 변형 ──
const USAGE_VARIANTS = `{/* subtle(기본): 회색 트랙 */}
<SegmentedControl type="radio" variant="subtle" defaultValue="corp" aria-label="회원 유형">…</SegmentedControl>

{/* solid: 트랙 없이 폭이 같은 상자 — link 타입에도 같게 쓴다 */}
<SegmentedControl type="radio" variant="solid" size="md" defaultValue="3months" aria-label="조회 기간">
  <SegmentedControlItem value="today">오늘</SegmentedControlItem>
  <SegmentedControlItem value="1month">1개월</SegmentedControlItem>
  <SegmentedControlItem value="3months">3개월</SegmentedControlItem>
  <SegmentedControlItem value="all">전체</SegmentedControlItem>
</SegmentedControl>`

const USAGE_MATTE = `{/* 칸 폭은 균등. 글자 길이만큼 두려면 className="auto-cols-auto" */}
<SegmentedControl type="radio" variant="matte" defaultValue="corp" aria-label="회원 유형">
  <SegmentedControlItem value="corp">기업</SegmentedControlItem>
  <SegmentedControlItem value="org">기관</SegmentedControlItem>
</SegmentedControl>`

const USAGE_SIZES = `<SegmentedControl type="radio" size="sm" …>…</SegmentedControl>
<SegmentedControl type="radio" size="md" …>…</SegmentedControl>
<SegmentedControl type="radio" size="lg" …>…</SegmentedControl>`

const VARIANT_COLUMNS = [
    {key: 'variant', header: 'variant', align: 'start', rowHeader: true},
    {key: 'shape', header: '모양', align: 'start', wrap: true},
    {key: 'width', header: '항목 폭', align: 'start', wrap: true},
    {key: 'use', header: '쓰는 곳', align: 'start', wrap: true},
] as const

const VARIANT_ROWS = [
    {
        key: 'subtle',
        cells: [
            <code key="variant">subtle</code>,
            '회색 트랙 안에 항목이 붙어 놓이고, 고른 항목이 흰 면으로 올라옵니다. (기본값)',
            '글자 길이 + 좌우 여백',
            '회원 유형 같은 짧은 전환',
        ],
    },
    {
        key: 'solid',
        cells: [
            <code key="variant">solid</code>,
            '트랙 없이 테두리 상자가 4px 간격으로 놓이고, 고른 항목은 진하게 채워지며 Bold 입니다.',
            'size 별 고정 폭',
            '조회 기간처럼 카드 위에 바로 놓이는 필터',
        ],
    },
    {
        key: 'matte',
        cells: [
            <code key="variant">matte</code>,
            '옅은 트랙 위로 알약이 고른 칸까지 미끄러집니다. 고른 칸은 Bold 입니다.',
            <span key="width">
                균등. <code>className=&quot;auto-cols-auto&quot;</code>면 글자 길이
            </span>,
            '헤더 기업/기관 전환',
        ],
    },
] as const

// 치수 근거: theme/segmented-control.variants.ts 의 compoundVariants + tokens.json size.control-h-*.
const SIZE_COLUMNS = [
    {key: 'size', header: 'size', align: 'start', rowHeader: true},
    {key: 'subtle', header: 'subtle (높이 · 좌우 여백 · 글자)', align: 'start'},
    {key: 'solid', header: 'solid (높이 · 폭 · 글자)', align: 'start'},
] as const

const SIZE_ROWS = [
    {key: 'sm', cells: [<code key="size">sm (기본)</code>, '24px · 8px · 14px', '32px · 64px · 14px']},
    {key: 'md', cells: [<code key="size">md</code>, '40px · 12px · 14px', '40px · 72px · 14px']},
    {key: 'lg', cells: [<code key="size">lg</code>, '48px · 16px · 16px', '48px · 80px · 16px']},
] as const

const SIZES = ['sm', 'md', 'lg'] as const

const MATTE_AUTO_SEGMENTS = [
    {value: 'tech', label: '기술평가'},
    {value: 'patent', label: '특허평가'},
    {value: 'kbigx', label: 'K-BIGx 보고서'},
    {value: 'carbon', label: '탄소중립'},
] as const

// ── 상태 ──
const USAGE_DISABLED = `{/* 그룹 전체 비활성 */}
<SegmentedControl type="radio" defaultValue="corp" disabled aria-label="회원 유형">…</SegmentedControl>

{/* 항목 하나만 비활성 */}
<SegmentedControl type="radio" defaultValue="corp" aria-label="회원 유형">
  <SegmentedControlItem value="corp">기업</SegmentedControlItem>
  <SegmentedControlItem value="org" disabled>기관</SegmentedControlItem>
</SegmentedControl>`

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'how', header: '지정 방법', align: 'start', wrap: true},
    {key: 'look', header: '모양', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {
        key: 'selected',
        cells: [
            '선택',
            <span key="how">
                radio: <code>value</code> · <code>defaultValue</code> / link: <code>aria-current=&quot;page&quot;</code>
            </span>,
            'subtle 흰 면 · solid 진한 면 + Bold · matte 알약 + Bold',
        ],
    },
    {
        key: 'disabled',
        cells: [
            '비활성',
            <span key="how">
                radio 전용. 그룹 또는 항목에 <code>disabled</code>
            </span>,
            '글자가 흐려집니다. 선택된 채 비활성이면 흐린 면 · 테두리로 바뀝니다. matte 는 50% 불투명도.',
        ],
    },
] as const

// ── 조합 예시 ──
const USAGE_SCROLL = `import {HorizontalScrollArea} from '@/components/composite/horizontal-scroll-area'

{/* 컨트롤은 w-max 로 자기 내용 폭을 갖게 한다(부모 폭에 맞춰 줄면 스크롤이 생기지 않는다). */}
<HorizontalScrollArea itemSelector='[data-slot="segmented-control-item"]' scrollLabel="이용권 상태 필터">
  <SegmentedControl type="radio" variant="solid" size="md" value={filter} onValueChange={setFilter}
    aria-label="이용권 상태 필터" className="w-max">
    <SegmentedControlItem value="all">전체</SegmentedControlItem>
    …
  </SegmentedControl>
</HorizontalScrollArea>`

const SCROLL_FILTERS = [
    {value: 'all', label: '전체'},
    {value: 'using', label: '사용중'},
    {value: 'waiting', label: '대기중'},
    {value: 'expired', label: '만료'},
    {value: 'refunded', label: '환불'},
] as const

// ── 데이터 연결 ──
const USAGE_FORM = `<form onSubmit={handleSubmit}>
  <Field className="items-start">
    <FieldLabel id="period-label" htmlFor="period-today">조회 기간</FieldLabel>
    {/* Field 가 자식 폭을 늘리지 않도록 w-fit 로 감싼다 */}
    <div className="w-fit">
      <SegmentedControl
        type="radio"
        variant="solid"
        size="md"
        name="period"
        value={period}
        onValueChange={setPeriod}
        aria-labelledby="period-label"
      >
        <SegmentedControlItem id="period-today" value="today">오늘</SegmentedControlItem>
        <SegmentedControlItem value="1month">1개월</SegmentedControlItem>
        <SegmentedControlItem value="3months">3개월</SegmentedControlItem>
        <SegmentedControlItem value="all">전체</SegmentedControlItem>
      </SegmentedControl>
    </div>
  </Field>

  <Button type="submit" size="sm">선택 내용 확인</Button>
</form>

new FormData(form).get('period') // 'today' | '1month' | …`

// ── 컴포넌트 선택 ──
const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'segmented',
        cells: [
            '짧은 선택지 2~5개를 한 줄에 붙여 놓고 하나 선택, 또는 화면 유형 전환',
            <code key="component">SegmentedControl</code>,
            '회원 유형 · 조회 기간처럼 값이 늘 보이는 필터입니다.',
        ],
    },
    {
        key: 'chip',
        cells: [
            '떨어져 있는 칩으로 하나 또는 여러 개 선택',
            <Link key="component" href="/component-guide/chip" className={LINK_CLASS}>
                Chip
            </Link>,
            '다중 선택이 필요하거나 선택지가 여러 줄로 넘칠 때 씁니다.',
        ],
    },
    {
        key: 'radio',
        cells: [
            '폼 항목으로 하나 선택',
            <Link key="component" href="/component-guide/radio" className={LINK_CLASS}>
                Radio
            </Link>,
            '선택지가 많거나 설명 문구가 길 때 씁니다.',
        ],
    },
    {
        key: 'card',
        cells: [
            '카드째 눌러 선택',
            <span key="component">
                <Link href="/component-guide/selectable-card" className={LINK_CLASS}>
                    SelectableCard
                </Link>
                {' · '}
                <Link href="/component-guide/radio-card" className={LINK_CLASS}>
                    RadioCard
                </Link>
            </span>,
            '라벨 이상의 내용을 담는 큰 선택지입니다.',
        ],
    },
    {
        key: 'tabs',
        cells: [
            '탭마다 다른 본문 패널',
            <span key="component">
                <Link href="/component-guide/tabs" className={LINK_CLASS}>
                    Tabs
                </Link>
                {' · '}
                <Link href="/component-guide/segmented-tabs" className={LINK_CLASS}>
                    SegmentedTabs
                </Link>
            </span>,
            '패널을 전환하는 탭(tablist)입니다. SegmentedTabs 는 모양만 세그먼트입니다.',
        ],
    },
] as const

// ── 접근성 ──
const A11Y_ITEMS = [
    <>
        radio 타입은 Radix RadioGroup 이라 방향키로 항목을 옮깁니다. link 타입은 <code>nav</code> 와 링크로
        읽힙니다[6.1.1][8.2.1].
    </>,
    <>
        그룹 이름은 필수입니다. <code>aria-label</code> 또는 <code>aria-labelledby</code>로 줍니다.
    </>,
    'radio 항목의 이름은 항목 글자로 자동 연결됩니다[7.4.1].',
    <>
        link 타입은 현재 항목에 <code>aria-current=&quot;page&quot;</code>를 줍니다. 선택 표시도 이 값으로 바뀝니다.
    </>,
    '선택은 면 · 글자 굵기로도 표시해 색만으로 전달하지 않습니다[5.3.1].',
    '포커스는 항목 외곽선으로 표시됩니다[6.1.2].',
    'matte 알약 이동은 동작 줄이기 설정(prefers-reduced-motion)에서 꺼집니다[6.3.1].',
    <>
        WAVE 가 Radix 의 폼 제출용 숨은 <code>input</code>을 <em>Missing form label</em>로 잡을 수 있습니다.{' '}
        <code>aria-hidden=&quot;true&quot;</code> · <code>tabindex=&quot;-1&quot;</code>이라 보조기기 · 키보드에서
        빠지므로 예외로 둡니다.
    </>,
]

// ── Props API ──
const PROPS_ITEMS = [
    ['SegmentedControl', 'type', '필수. 값 선택은 radio, 화면 이동은 link 입니다.', '—', "'radio' | 'link'"],
    ['SegmentedControl', 'variant', '외형입니다.', "'subtle'", "'subtle' | 'solid' | 'matte'"],
    [
        'SegmentedControl',
        'size',
        '항목 높이 · 폭(여백) · 글자 크기입니다. matte 에는 적용되지 않습니다.',
        "'sm'",
        "'sm' | 'md' | 'lg'",
    ],
    ['SegmentedControl', 'aria-label / aria-labelledby', '그룹(radio) · 내비게이션(link)의 이름입니다.', '—', 'string'],
    ['SegmentedControl', 'className', '바깥 요소에 덧붙일 클래스입니다.', 'undefined', 'string'],
    ['SegmentedControl', 'value / defaultValue', 'radio 전용. 제어 · 비제어 선택값입니다.', 'undefined', 'string'],
    ['SegmentedControl', 'onValueChange', 'radio 전용. 선택값이 바뀔 때 호출됩니다.', '—', '(value: string) => void'],
    ['SegmentedControl', 'name', 'radio 전용. 폼 제출 때 쓰는 필드 이름입니다.', 'undefined', 'string'],
    ['SegmentedControl', 'disabled', 'radio 전용. 그룹 전체를 비활성화합니다.', 'false', 'boolean'],
    ['SegmentedControl', 'required', 'radio 전용. 필수 선택으로 표시합니다.', 'false', 'boolean'],
    [
        'SegmentedControl',
        'orientation',
        'radio 전용. 방향키 이동 방향이고, vertical 이면 세로로 쌓입니다(matte 제외).',
        "'horizontal'",
        "'horizontal' | 'vertical'",
    ],
    ['SegmentedControl', 'loop', 'radio 전용. 끝에서 방향키를 누르면 처음으로 돌아갑니다.', 'true', 'boolean'],
    ['SegmentedControlItem', 'value', 'radio 항목의 선택값입니다. 필수입니다.', '—', 'string'],
    ['SegmentedControlItem', 'disabled', 'radio 항목 하나를 비활성화합니다.', 'false', 'boolean'],
    ['SegmentedControlItem', 'id', 'radio 항목의 id. FieldLabel 의 htmlFor 와 연결합니다.', 'undefined', 'string'],
    [
        'SegmentedControlItem',
        'href',
        'link 항목의 이동 주소입니다. href 가 있으면 링크로 그립니다.',
        '—',
        "LinkProps['href']",
    ],
    ['SegmentedControlItem', 'aria-current', 'link 항목 중 현재 항목에 page 를 줍니다.', 'undefined', "'page'"],
    [
        'SegmentedControlItem',
        'replace / scroll 등',
        'link 항목은 next/link 의 나머지 props 를 그대로 받습니다.',
        '—',
        'LinkProps',
    ],
    ['SegmentedControlItem', 'className', '항목에 덧붙일 클래스입니다.', 'undefined', 'string'],
] as const

const SegmentedControlGuidePage = () => (
    <GuidePageShell
        title="SegmentedControl"
        description="나란히 놓인 항목 중 하나를 고르는 컨트롤입니다. 동작은 type, 외형은 variant, 크기는 size 로 정하며 자유롭게 조합됩니다."
        related={[
            '/component-guide/segmented-tabs',
            '/component-guide/chip',
            '/component-guide/horizontal-scroll-area',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>type</code>은 필수입니다. 그룹에는 <code>aria-label</code> 또는 <code>aria-labelledby</code>로
                    이름을 줍니다.
                </>
            }
        >
            <Table caption="type 별 사용 기준" columns={TYPE_COLUMNS} rows={TYPE_ROWS} size="md" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="radio">
                    <div className={STAGE_CLASS}>
                        <SegmentedControl type="radio" defaultValue="corp" aria-label="회원 유형 (2개)">
                            <SegmentedControlItem value="corp">기업</SegmentedControlItem>
                            <SegmentedControlItem value="org">기관</SegmentedControlItem>
                        </SegmentedControl>
                        <SegmentedControl type="radio" defaultValue="corp" aria-label="회원 유형 (3개)">
                            <SegmentedControlItem value="corp">기업</SegmentedControlItem>
                            <SegmentedControlItem value="org">기관</SegmentedControlItem>
                            <SegmentedControlItem value="person">개인</SegmentedControlItem>
                        </SegmentedControl>
                    </div>
                    <CodeBlock code={USAGE_RADIO} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="link" description="이 예시는 주소의 userType 쿼리를 바꿉니다.">
                    <Suspense fallback={null}>
                        <UserTypeSwitchDemo ariaLabel="사용자 유형 — link 예시" />
                    </Suspense>
                    <CodeBlock code={USAGE_LINK} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>variant</code>는 radio · link 타입 모두에 쓸 수 있습니다.
                </>
            }
        >
            <Table caption="variant 별 모양" columns={VARIANT_COLUMNS} rows={VARIANT_ROWS} size="md" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="subtle · solid">
                    <div className={STAGE_CLASS}>
                        <SegmentedControl type="radio" variant="subtle" defaultValue="corp" aria-label="subtle 예시">
                            <SegmentedControlItem value="corp">기업</SegmentedControlItem>
                            <SegmentedControlItem value="org">기관</SegmentedControlItem>
                        </SegmentedControl>
                    </div>
                    <div className={MUTED_STAGE_CLASS}>
                        <SegmentedControl
                            type="radio"
                            variant="solid"
                            size="md"
                            defaultValue="3months"
                            aria-label="solid 예시"
                        >
                            <SegmentedControlItem value="today">오늘</SegmentedControlItem>
                            <SegmentedControlItem value="1month">1개월</SegmentedControlItem>
                            <SegmentedControlItem value="3months">3개월</SegmentedControlItem>
                            <SegmentedControlItem value="all">전체</SegmentedControlItem>
                        </SegmentedControl>
                    </div>
                    <Suspense fallback={null}>
                        <UserTypeSwitchDemo
                            variant="solid"
                            size="md"
                            ariaLabel="화면 유형 — solid link 예시"
                            wrapperClassName="bg-muted border-0"
                            showContent={false}
                        />
                    </Suspense>
                    <CodeBlock code={USAGE_VARIANTS} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="matte"
                    description="알약은 고른 칸의 위치 · 폭으로 0.32초에 이동합니다. 크기는 size 와 관계없이 높이 32 · 좌우 14 · 글자 14px 한 벌입니다."
                >
                    <div className={STAGE_CLASS}>
                        <SegmentedControl
                            type="radio"
                            variant="matte"
                            defaultValue="corp"
                            aria-label="회원 유형(matte)"
                        >
                            <SegmentedControlItem value="corp">기업</SegmentedControlItem>
                            <SegmentedControlItem value="org">기관</SegmentedControlItem>
                        </SegmentedControl>
                        <SegmentedControl
                            type="radio"
                            variant="matte"
                            defaultValue="tech"
                            aria-label="평가 종류(matte, 글자 길이 폭)"
                            className="auto-cols-auto"
                        >
                            {MATTE_AUTO_SEGMENTS.map((segment) => (
                                <SegmentedControlItem key={segment.value} value={segment.value}>
                                    {segment.label}
                                </SegmentedControlItem>
                            ))}
                        </SegmentedControl>
                    </div>
                    <CodeBlock code={USAGE_MATTE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="크기" description="같은 size 라도 variant 에 따라 치수가 다릅니다.">
                    <Table caption="size · variant 별 항목 치수" columns={SIZE_COLUMNS} rows={SIZE_ROWS} size="md" />
                    {SIZES.map((size) => (
                        <div key={size} className={STAGE_CLASS}>
                            <code className="typo-body-l-medium text-foreground font-mono">{size}</code>
                            <SegmentedControl
                                type="radio"
                                variant="subtle"
                                size={size}
                                defaultValue="corp"
                                aria-label={`subtle ${size} 크기 예시`}
                            >
                                <SegmentedControlItem value="corp">기업</SegmentedControlItem>
                                <SegmentedControlItem value="org">기관</SegmentedControlItem>
                            </SegmentedControl>
                            <SegmentedControl
                                type="radio"
                                variant="solid"
                                size={size}
                                defaultValue="3months"
                                aria-label={`solid ${size} 크기 예시`}
                            >
                                <SegmentedControlItem value="today">오늘</SegmentedControlItem>
                                <SegmentedControlItem value="1month">1개월</SegmentedControlItem>
                                <SegmentedControlItem value="3months">3개월</SegmentedControlItem>
                            </SegmentedControl>
                        </div>
                    ))}
                    <CodeBlock code={USAGE_SIZES} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    <code>disabled</code>를 그룹에 주면 전체가, 항목에 주면 그 항목만 꺼집니다. link 타입에는 비활성이
                    없습니다.
                </>
            }
        >
            <Table caption="상태별 지정 방법과 모양" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
            <div className={STAGE_CLASS}>
                <SegmentedControl type="radio" defaultValue="corp" disabled aria-label="비활성 회원 유형">
                    <SegmentedControlItem value="corp">기업</SegmentedControlItem>
                    <SegmentedControlItem value="org">기관</SegmentedControlItem>
                </SegmentedControl>
                <SegmentedControl type="radio" defaultValue="corp" aria-label="일부 비활성 회원 유형">
                    <SegmentedControlItem value="corp">기업</SegmentedControlItem>
                    <SegmentedControlItem value="org" disabled>
                        기관
                    </SegmentedControlItem>
                </SegmentedControl>
            </div>
            <div className={MUTED_STAGE_CLASS}>
                <SegmentedControl
                    type="radio"
                    variant="solid"
                    size="md"
                    defaultValue="3months"
                    disabled
                    aria-label="비활성 조회 기간"
                >
                    <SegmentedControlItem value="today">오늘</SegmentedControlItem>
                    <SegmentedControlItem value="1month">1개월</SegmentedControlItem>
                    <SegmentedControlItem value="3months">3개월</SegmentedControlItem>
                    <SegmentedControlItem value="all">전체</SegmentedControlItem>
                </SegmentedControl>
                <SegmentedControl
                    type="radio"
                    variant="solid"
                    size="md"
                    defaultValue="3months"
                    aria-label="일부 비활성 조회 기간"
                >
                    <SegmentedControlItem value="today">오늘</SegmentedControlItem>
                    <SegmentedControlItem value="1month" disabled>
                        1개월
                    </SegmentedControlItem>
                    <SegmentedControlItem value="3months">3개월</SegmentedControlItem>
                    <SegmentedControlItem value="all">전체</SegmentedControlItem>
                </SegmentedControl>
            </div>
            <CodeBlock code={USAGE_DISABLED} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlock
                title="넘칠 때 가로 스크롤"
                description={
                    <>
                        칸이 많아 좁은 화면에서 넘칠 수 있으면{' '}
                        <Link href="/component-guide/horizontal-scroll-area" className={LINK_CLASS}>
                            HorizontalScrollArea
                        </Link>
                        로 감쌉니다. 넘칠 때만 좌우 화살표가 생기고 이 영역만 가로로 스크롤됩니다. 실제 화면:{' '}
                        <Link href="/corp/mypage/paid-services/payment-history" className={LINK_CLASS}>
                            마이페이지 &gt; 이용권 관리
                        </Link>
                        의 상태 필터.
                    </>
                }
            >
                <div className="bg-muted rounded-md p-6">
                    <div className="max-w-xs">
                        <HorizontalScrollArea
                            itemSelector='[data-slot="segmented-control-item"]'
                            scrollLabel="가로 스크롤 예시 필터"
                        >
                            <SegmentedControl
                                type="radio"
                                variant="solid"
                                size="md"
                                defaultValue="all"
                                aria-label="가로 스크롤 예시 필터"
                                className="w-max"
                            >
                                {SCROLL_FILTERS.map((item) => (
                                    <SegmentedControlItem key={item.value} value={item.value}>
                                        {item.label}
                                    </SegmentedControlItem>
                                ))}
                            </SegmentedControl>
                        </HorizontalScrollArea>
                    </div>
                </div>
                <CodeBlock code={USAGE_SCROLL} language="tsx" copyLabel="복사" />
            </GuideSubBlock>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    radio 타입에 <code>name</code>을 주면 선택값이 그 이름으로 제출됩니다. <code>Field</code> 안에서는
                    컨트롤을 <code>w-fit</code>로 감싸 폭이 늘어나지 않게 합니다.
                </>
            }
        >
            <SegmentedControlFormDemo />
            <CodeBlock code={USAGE_FORM} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="선택지의 개수와 담는 내용으로 고릅니다.">
            <Table caption="선택 컴포넌트 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description="radio 타입은 RadioGroup, link 타입은 nav 의 나머지 속성도 그대로 받습니다."
        >
            <PropsTable items={PROPS_ITEMS} caption="SegmentedControl Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default SegmentedControlGuidePage
