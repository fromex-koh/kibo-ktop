// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {
    PricingCard,
    PricingCardAction,
    PricingCardHeader,
    PricingCardHighlight,
    PricingCardMeta,
    PricingCardPrice,
} from '@/components/composite/pricing-card'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {pricingCardButtonClassName} from '@/components/theme/pricing-card.variants'
import {Badge} from '@/components/ui/badge'
import {Button} from '@/components/ui/button'

export const metadata: Metadata = {title: 'PricingCard'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const PLAN_CODE = `import {
  PricingCard, PricingCardAction, PricingCardHeader, PricingCardHighlight, PricingCardPrice,
} from '@/components/composite/pricing-card'
import {pricingCardButtonClassName} from '@/components/theme/pricing-card.variants'

<PricingCard interactive>
  <PricingCardHeader
    title="베이직"
    iconSrc="/images/ticket-grade/ticket-grade-basic.webp"
    badge={<Badge variant="solid-pastel" color="secondary-purple" shape="round" size="sm">유료</Badge>}
  />
  <PricingCardPrice amount={330000} note="1개월 · 부가세 포함" />
  <PricingCardHighlight title="조회 20건" description="이용 기간 1개월" />
  <PricingCardAction>
    <Button variant="secondary" size="md" className={pricingCardButtonClassName}>구매하기</Button>
  </PricingCardAction>
</PricingCard>`

const SERVICE_CODE = `<PricingCard size="lg" elevated>
  <PricingCardHeader title="기술평가(자가진단)" badge={…} size="lg" />
  <div className="flex flex-col gap-3">
    <PricingCardHighlight layout="inline" title="평가모형별 월 1회" description="자사 무료 조회" />
    <PricingCardMeta label="평가모형">
      <Badge variant="solid-pastel" color="info" shape="round" size="sm">KTRS-FM</Badge>
      …
    </PricingCardMeta>
  </div>
</PricingCard>`

const SUBGRID_CODE = `{/* 한 줄에 놓인 카드끼리 금액 · 안내 · 버튼 높이를 맞춘다 — 카드 네 구역을 목록의 행에 얹는다(한 줄에 한 장인 모바일은 끈다). */}
<ul className="grid gap-x-4 gap-y-6 md:grid-cols-3 xl:grid-cols-5">
  <PricingCard asChild className="md:row-span-4 md:grid md:grid-rows-subgrid">
    <li>…머리 · 금액 · 안내 · 버튼…</li>
  </PricingCard>
</ul>`

const EMPHASIS_CODE = `<PricingCard size="lg" elevated className="gap-4 md:gap-4">
  <PricingCardHeader title="K-BIGx 보고서" badge={…} size="lg" />
  <PricingCardHighlight layout="emphasis" label="이용 조건" title="협약 체결 후 이용" />
</PricingCard>`

const SCREEN_COLUMNS = [
    {key: 'tab', header: '탭 · 회원유형', align: 'start', rowHeader: true},
    {key: 'card', header: '카드 구성', align: 'start', wrap: true},
] as const

const SCREEN_ROWS = [
    {
        key: 'tech-corp',
        cells: [
            '기술평가 · 기업회원',
            'size lg · elevated 한 장(가운데 폭 588) — Header(lg) · Highlight(inline) · Meta(평가모형)',
        ],
    },
    {
        key: 'tech-org',
        cells: [
            '기술평가 · 기관회원',
            'size lg 두 장(태블릿부터 2열) — Header(md) · Highlight(inline) · Meta(평가모형)',
        ],
    },
    {
        key: 'kbigx-corp',
        cells: [
            'K-BIGx 보고서 · 기업회원',
            '이용권 카드 size md — 자사조회(버튼 없음) + 유료 이용권(interactive · [구매하기]). PC 5열 · 태블릿 3열 · 모바일 1열, subgrid 로 높이 맞춤.',
        ],
    },
    {
        key: 'kbigx-org',
        cells: ['K-BIGx 보고서 · 기관회원', 'size lg · elevated 한 장 — Header(lg) · Highlight(inline). 금액 없음.'],
    },
] as const

const LAYOUT_COLUMNS = [
    {key: 'layout', header: 'layout', align: 'start', rowHeader: true},
    {key: 'look', header: '모양', align: 'start', wrap: true},
    {key: 'use', header: '쓰는 곳', align: 'start', wrap: true},
] as const

const LAYOUT_ROWS = [
    {key: 'stack', cells: [<code key="l">stack</code>, '굵은 제목 아래 설명 줄', '이용권 카드']},
    {
        key: 'inline',
        cells: [<code key="l">inline</code>, '굵은 제목 뒤에 설명이 이어짐', '기술평가 카드 · 기관회원 K-BIGx 카드'],
    },
    {
        key: 'emphasis',
        cells: [
            <code key="l">emphasis</code>,
            '작은 이름표(label) 아래 큰 글자(28 Bold)',
            '서비스 화면에서는 쓰지 않음',
        ],
    },
] as const

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'look', header: '모양', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {key: 'default', cells: ['기본', '흰 면 · 옅은 테두리. 안내 상자는 옅은 파란 면, 버튼은 secondary.']},
    {
        key: 'active',
        cells: [
            'hover · 안의 버튼에 키보드 포커스',
            '파란 테두리 · 옅은 파란 면. 안내 상자는 흰 면, 버튼은 채운 파란 버튼이 됩니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    [
        'PricingCard',
        'size',
        'md 는 여러 장이 한 줄에 놓이는 좁은 카드(여백 20), lg 는 넓은 카드(여백 32, 모바일 24).',
        "'md'",
        "'md' | 'lg'",
    ],
    [
        'PricingCard',
        'elevated',
        '한 장만 가운데 놓일 때 옅은 그림자(shadow-1)를 줍니다. 다크에서는 그림자 대신 카드 면 · 테두리로 구분됩니다.',
        'false',
        'boolean',
    ],
    [
        'PricingCard',
        'interactive',
        '구매 버튼이 있는 카드입니다. hover · 안의 버튼 포커스 때 카드 · 안내 상자 · 버튼이 함께 강조됩니다.',
        'false',
        'boolean',
    ],
    ['PricingCard', 'asChild', '자식 요소(예: li)에 카드 스타일을 씌웁니다.', 'false', 'boolean'],
    ['PricingCardHeader', 'title', '카드 이름입니다. 헤딩으로 그립니다.', '필수', 'ReactNode'],
    ['PricingCardHeader', 'titleId', '이름의 id 입니다. 카드에 aria-labelledby 로 잇습니다.', 'undefined', 'string'],
    ['PricingCardHeader', 'detail', '이름 옆 보조 설명(14 · 회색)입니다.', 'undefined', 'ReactNode'],
    ['PricingCardHeader', 'iconSrc', '이름 앞 그림(24, 꾸밈)입니다.', 'undefined', 'string'],
    ['PricingCardHeader', 'badge', '오른쪽 끝 배지입니다.', 'undefined', 'ReactNode'],
    ['PricingCardHeader', 'size', '이름 크기 — md 18 · lg 20.', "'md'", "'md' | 'lg'"],
    ['PricingCardHeader', 'headingLevel', '이름의 헤딩 단계입니다.', '3', '2 | 3 | 4'],
    [
        'PricingCardPrice',
        'amount',
        '숫자면 원화 표시 + 천 단위 쉼표, 글자면 그대로 보입니다.',
        '필수',
        'number | string',
    ],
    ['PricingCardPrice', 'label · note', '금액 위 · 아래 설명입니다.', 'undefined', 'ReactNode'],
    [
        'PricingCardHighlight',
        'layout',
        'stack(제목 아래 설명) · inline(제목 뒤 설명) · emphasis(작은 이름표 아래 큰 글자).',
        "'stack'",
        "'stack' | 'inline' | 'emphasis'",
    ],
    ['PricingCardHighlight', 'title', '굵은 안내입니다. emphasis 에서는 큰 글자가 됩니다.', '필수', 'ReactNode'],
    [
        'PricingCardHighlight',
        'description',
        '보조 설명입니다. stack · inline 에서만 보입니다.',
        'undefined',
        'ReactNode',
    ],
    ['PricingCardHighlight', 'label', '큰 글자 위 이름표입니다. emphasis 에서만 보입니다.', 'undefined', 'ReactNode'],
    ['PricingCardMeta', 'label · children', '이름표와 값(배지 등)입니다. dl/dt/dd 로 그립니다.', '필수', 'ReactNode'],
    [
        'PricingCardAction',
        'children',
        '아래 버튼입니다. 버튼에 pricingCardButtonClassName 을 줍니다. div props 를 그대로 받습니다.',
        'undefined',
        'ReactNode',
    ],
    ['모든 구성요소', 'className', '사용처 스타일입니다.', 'undefined', 'string'],
] as const

const PlanCardDemo = () => (
    <PricingCard interactive className="max-w-xs">
        <PricingCardHeader
            title="베이직"
            iconSrc="/images/ticket-grade/ticket-grade-basic.webp"
            badge={
                <Badge variant="solid-pastel" color="secondary-purple" shape="round" size="sm">
                    유료
                </Badge>
            }
        />
        <PricingCardPrice amount={330000} note="1개월 · 부가세 포함" />
        <PricingCardHighlight title="조회 20건" description="이용 기간 1개월" />
        <PricingCardAction>
            <Button type="button" variant="secondary" size="md" className={pricingCardButtonClassName}>
                구매하기
            </Button>
        </PricingCardAction>
    </PricingCard>
)

const PricingCardGuidePage = () => (
    <GuidePageShell
        title="PricingCard"
        description={
            <>
                서비스 · 이용권 하나를 소개하는 카드입니다.
                <br />
                머리 · 금액 · 핵심 안내 · 이름표 줄 · 버튼 구역을 골라 쌓습니다.
            </>
        }
        related={['/component-guide/evaluation-card', '/component-guide/evaluation-model-card']}
    >
        <GuideSection
            name="화면 구성"
            description={
                <>
                    <Link href="/corp/pricing" className={LINK_CLASS}>
                        가격정책
                    </Link>
                    (<code>/corp/pricing</code> · <code>/org/pricing</code>)의 PricingPolicy(custom)가 탭 · 회원유형별로
                    카드를 놓습니다.
                    <br />
                    문구 · 이용권은 <code>content/service/pricing.ts</code> 에 있습니다.
                </>
            }
        >
            <Table caption="가격정책 화면의 PricingCard 구성" columns={SCREEN_COLUMNS} rows={SCREEN_ROWS} size="md" />
        </GuideSection>

        <GuideSection
            name="기본 사용"
            description={
                <>
                    이용권 카드(size md)입니다. 버튼은 프로젝트 버튼 규격(secondary · md)에{' '}
                    <code>pricingCardButtonClassName</code> 을 줍니다.
                    <br />
                    카드에 마우스를 올리면 강조(interactive)가 보입니다.
                </>
            }
        >
            <PlanCardDemo />
            <CodeBlock code={PLAN_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="서비스 카드 (size lg)"
                    description={
                        <>
                            가격 없이 이용 조건과 평가모형을 보여 줍니다. 한 장만 가운데 놓일 때는 <code>elevated</code>{' '}
                            로 그림자를 줍니다.
                            <br />
                            모바일에서는 여백이 24 로 줄고 이름표가 배지 위로 올라갑니다.
                        </>
                    }
                >
                    <PricingCard size="lg" elevated className="max-w-modal">
                        <PricingCardHeader
                            title="기술평가(자가진단)"
                            size="lg"
                            headingLevel={4}
                            badge={
                                <Badge variant="solid-pastel" color="info" shape="round" size="sm">
                                    무료
                                </Badge>
                            }
                        />
                        <div className="flex flex-col gap-3">
                            <PricingCardHighlight
                                layout="inline"
                                title="평가모형별 월 1회"
                                description="자사 무료 조회"
                            />
                            <PricingCardMeta label="평가모형">
                                {['KTRS-FM', 'Tech-Index(일반)', 'Tech-Index(창업)', '투자모형'].map((model) => (
                                    <Badge key={model} variant="solid-pastel" color="info" shape="round" size="sm">
                                        {model}
                                    </Badge>
                                ))}
                            </PricingCardMeta>
                        </div>
                    </PricingCard>
                    <CodeBlock code={SERVICE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="핵심 안내 (Highlight layout)">
                    <Table
                        caption="PricingCardHighlight layout 별 모양"
                        columns={LAYOUT_COLUMNS}
                        rows={LAYOUT_ROWS}
                        size="md"
                    />
                    <PricingCard size="lg" elevated className="max-w-modal gap-4 md:gap-4">
                        <PricingCardHeader
                            title="K-BIGx 보고서"
                            size="lg"
                            headingLevel={4}
                            badge={
                                <Badge variant="solid-pastel" color="secondary-purple" shape="round" size="sm">
                                    유료
                                </Badge>
                            }
                        />
                        <PricingCardHighlight layout="emphasis" label="이용 조건" title="협약 체결 후 이용" />
                    </PricingCard>
                    <CodeBlock code={EMPHASIS_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    <code>interactive</code> 카드만 상태가 바뀝니다. 특정 카드를 늘 강조하지 않습니다.
                    <br />
                    동작 줄이기 설정에서는 색 전환을 생략합니다.
                </>
            }
        >
            <Table caption="interactive 카드 상태별 모양" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    여러 장을 나란히 놓을 때는 목록에서 <code>grid-rows-subgrid</code> 를 씁니다.
                    <br />
                    카드마다 금액 · 안내 줄 수가 달라도 같은 줄의 구역 높이가 맞고, 버튼이 없는 카드도 안내 상자가 같은
                    높이에 놓입니다.
                </>
            }
        >
            <CodeBlock code={SUBGRID_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList
                items={[
                    <>
                        이름은 실제 헤딩(기본 h3)입니다. 놓인 자리에 맞춰 <code>headingLevel</code> 을 고릅니다[6.4.2].
                        <br />
                        목록에 놓을 때는 카드(li)에 <code>aria-labelledby</code> 로 이름을 잇습니다.
                    </>,
                    <>
                        원화 표시 · 등급 그림은 꾸밈이라 alt 를 비우고, 금액 뒤 &ldquo;원&rdquo;을 <code>sr-only</code>{' '}
                        로 읽힙니다[5.1.1].
                    </>,
                    <>
                        같은 이름의 버튼이 여러 개면 버튼 안에 이용권 이름을 <code>sr-only</code> 로 붙입니다(예:
                        구매하기 (베이직))[6.4.3].
                    </>,
                    '강조는 색 외에 테두리 · 버튼 면 변화로도 보이고, 키보드 포커스에도 같은 강조가 걸립니다[5.3.1 · 6.1.2].',
                ]}
            />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="PricingCard 컴포넌트 Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default PricingCardGuidePage
