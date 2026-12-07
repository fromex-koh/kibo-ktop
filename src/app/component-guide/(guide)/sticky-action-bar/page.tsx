// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ArrowRight} from 'lucide-react'
import {StickyActionBar} from '@/components/composite/sticky-action-bar'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Button} from '@/components/ui/button'

export const metadata: Metadata = {title: 'StickyActionBar'}

const USAGE_CODE = `import {StickyActionBar} from '@/components/composite/sticky-action-bar'

{/* 결과 목록 등을 담은 세로 묶음의 마지막 자식으로 둔다 */}
<div className="flex flex-col gap-10">
  …
  <StickyActionBar
    selection={[
      {label: '기업', value: '프롬엑스테크'},
      {label: '특허', value: '에너지 최적화 예측 플랫폼'},
    ]}
    message="보고서를 생성하실 경우 이용횟수 1회가 차감됩니다."
    action={<Button size="lg">보고서 생성</Button>}
  />
</div>`

const TONE_CODE = `{/* tone — default(굵게) · muted(아직 고르지 않음) · error(진행 불가, 아이콘 포함) */}
<StickyActionBar
  tone="error"
  message="재무정보와 특허 정보가 모두 확인되지 않아 보고서를 생성할 수 없습니다."
  action={<Button size="lg" disabled>보고서 생성</Button>}
/>`

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

// 상태 예시는 고정과 전체 폭을 풀어 문서 안에 나란히 보인다.
const STATIC_DEMO = 'static ms-0 w-full translate-x-0'

const USAGE_RULES = [
    <>
        바가 필요한 내용(결과 목록 등)을 담은 세로 묶음의 마지막 자식으로 둡니다.
        <br />
        <code>sticky</code> 라 부모 상자가 끝나면 함께 올라가 푸터를 가리지 않습니다. 그리드 칸 안에서는 따라오지
        못합니다.
    </>,
    <>
        쓰는 화면의 <code>main</code> 에 <code>overflow-x-clip</code> 을 둡니다. 띠가 <code>w-screen</code> 이라
        스크롤바 폭만큼 넘칠 수 있습니다.
    </>,
    <>
        떠 있을 때는 반투명 · 배경 흐림 · 그림자 · 위 테두리이고, 내용 끝에 닿으면 모두 빠져 푸터 위에 놓인 면이 됩니다.
        <br />
        끝에 닿았는지는 바 아래 끝의 기준점을 <code>IntersectionObserver</code> 로 재며, <code>data-stuck</code> 속성에
        담깁니다.
    </>,
    <>
        모바일에서는 버튼을 <code>size=&quot;md&quot;</code> 로 둡니다.
    </>,
]

const LAYOUT_COLUMNS = [
    {key: 'case', header: '경우', align: 'start', rowHeader: true},
    {key: 'mobile', header: 'md 미만', align: 'start', wrap: true},
    {key: 'desktop', header: 'md 이상', align: 'start', wrap: true},
] as const

const LAYOUT_ROWS = [
    {key: 'none', cells: ['selection 없음', '안내 | 버튼', '안내 | 버튼']},
    {
        key: 'some',
        cells: [
            'selection 있음',
            '고른 항목(항목마다 한 줄) | 버튼 → 아래 줄에 안내(전체 폭 · 가운데)',
            '왼쪽에 고른 항목(한 줄) → 안내, 오른쪽에 버튼(두 줄 높이의 가운데)',
        ],
    },
] as const

const TONE_COLUMNS = [
    {key: 'tone', header: 'tone', align: 'start', rowHeader: true},
    {key: 'use', header: '쓰는 때', align: 'start', wrap: true},
    {key: 'look', header: '모양', align: 'start', wrap: true},
] as const

const TONE_ROWS = [
    {key: 'default', cells: [<code key="t">default</code>, '진행할 수 있는 상태', '굵은 본문색']},
    {key: 'muted', cells: [<code key="t">muted</code>, '아직 고르지 않은 상태', '보통 굵기 · 보조 글자색']},
    {
        key: 'error',
        cells: [<code key="t">error</code>, '진행할 수 없는 상태', '굵은 오류색 + 경고 아이콘(CircleAlert)'],
    },
] as const

const A11Y_ITEMS = [
    <>
        안내와 고른 항목은 <code>aria-live=&quot;polite&quot;</code> 라 바뀔 때 읽힙니다[8.2.1].
    </>,
    <>진행 불가는 색뿐 아니라 아이콘과 문구로 전합니다[5.3.1].</>,
    <>
        고른 값이 칩 폭을 넘으면 말줄임되고, 전체 값은 툴팁(<code>TruncatedText</code>)으로 볼 수 있습니다.
    </>,
    <>DOM 순서상 내용 뒤에 있어, 읽기 · Tab 순서가 화면 흐름과 같습니다[7.3.1].</>,
]

const PROPS_ITEMS = [
    [
        'StickyActionBar',
        'selection',
        '고른 항목입니다. 값은 칩(Badge outline · primary)으로 보이고, 넘치면 칩 안에서 말줄임 + 툴팁입니다. md 미만은 항목마다 한 줄, md 이상은 한 줄에 나란히(앞 항목 최대 40%) 놓입니다. label 은 key 로 쓰이므로 겹치지 않게 넘깁니다.',
        'undefined',
        'readonly {label: string; value: string}[]',
    ],
    [
        'StickyActionBar',
        'message',
        '지금 상태 안내입니다. selection 이 있으면 고른 항목 아래 줄에 한 단계 작게 놓입니다.',
        '필수',
        'ReactNode',
    ],
    ['StickyActionBar', 'description', '안내 아래 보조 한 줄입니다.', 'undefined', 'ReactNode'],
    [
        'StickyActionBar',
        'tone',
        '안내의 강조 단계입니다. error 는 경고 아이콘이 함께 나옵니다.',
        "'default'",
        "'default' | 'muted' | 'error'",
    ],
    ['StickyActionBar', 'action', '오른쪽 동작(버튼)입니다.', '필수', 'ReactNode'],
    ['StickyActionBar', 'className', '사용처 스타일입니다. 기본 클래스와 합쳐집니다.', 'undefined', 'string'],
    [
        'StickyActionBar',
        '그 밖의 div 속성',
        'id · aria-* 등을 바에 그대로 전달합니다. children 은 받지 않습니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'div'>, 'children'>",
    ],
] as const

const StickyActionBarGuidePage = () => (
    <GuidePageShell
        title="StickyActionBar"
        description="긴 목록을 내려도 화면 아래에 남아, 고른 항목 · 상태 안내 · 다음 동작을 보여 주는 바입니다."
        related={['/component-guide/action-bar', '/component-guide/card-action-bar', '/component-guide/badge']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    화면 전체 폭의 띠이고, 내용은 <code>grid-layout</code> 본문 폭에 맞춥니다.
                    <br />
                    <code>message</code> 와 <code>action</code> 은 필수입니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="놓는 법">
                    <GuideBulletList items={USAGE_RULES} />
                    <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="배치">
                    <Table caption="StickyActionBar 배치" columns={LAYOUT_COLUMNS} rows={LAYOUT_ROWS} size="md" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    <code>tone</code> 으로 안내의 강조 단계를 고릅니다.
                    <br />
                    아래 예시는 고정과 전체 폭을 풀고(<code>{STATIC_DEMO}</code>) 나란히 보여 줍니다.
                </>
            }
        >
            <Table caption="StickyActionBar tone" columns={TONE_COLUMNS} rows={TONE_ROWS} size="md" />
            <div className="flex flex-col gap-4">
                <StickyActionBar
                    className={STATIC_DEMO}
                    tone="muted"
                    message="기업과 특허를 선택하면 보고서를 생성할 수 있습니다."
                    action={
                        <Button size="lg" disabled>
                            보고서 생성
                            <ArrowRight aria-hidden="true" />
                        </Button>
                    }
                />
                <StickyActionBar
                    className={STATIC_DEMO}
                    selection={[
                        {label: '기업', value: '프롬엑스테크'},
                        {label: '특허', value: '에너지 최적화 예측 플랫폼'},
                    ]}
                    message="보고서를 생성하실 경우 이용횟수 1회가 차감됩니다."
                    action={
                        <Button size="lg">
                            보고서 생성
                            <ArrowRight aria-hidden="true" />
                        </Button>
                    }
                />
                {/* 긴 이름 — 칩이 자리를 넘으면 칩 안에서 말줄임 + 툴팁. 좁은 화면에서는 두 칩이 8 띄워 쌓인다. */}
                <StickyActionBar
                    className={STATIC_DEMO}
                    selection={[
                        {label: '기업', value: '주식회사글로벌인공지능에너지솔루션테크놀로지스인터내셔널'},
                        {
                            label: '특허',
                            value: '인공지능 기반 분산형 에너지 자원의 통합 관리 플랫폼을 이용한 실시간 산업 데이터 분석',
                        },
                    ]}
                    message="기관회원은 이용권 차감 없이 보고서가 생성됩니다."
                    action={
                        <Button size="lg">
                            보고서 생성
                            <ArrowRight aria-hidden="true" />
                        </Button>
                    }
                />
                <StickyActionBar
                    className={STATIC_DEMO}
                    tone="error"
                    message="재무정보와 특허 정보가 모두 확인되지 않아 보고서를 생성할 수 없습니다."
                    action={
                        <Button size="lg" disabled>
                            보고서 생성
                            <ArrowRight aria-hidden="true" />
                        </Button>
                    }
                />
            </div>
            <CodeBlock code={TONE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택">
            <p className="typo-body-l-regular text-label-foreground">
                고정되지 않는 버튼 줄은{' '}
                <Link href="/component-guide/action-bar" className={LINK_CLASS}>
                    ActionBar
                </Link>
                , 목록 카드 아래 버튼은{' '}
                <Link href="/component-guide/card-action-bar" className={LINK_CLASS}>
                    CardActionBar
                </Link>{' '}
                를 씁니다.
            </p>
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="StickyActionBar Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default StickyActionBarGuidePage
