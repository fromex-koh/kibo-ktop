// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {SelectableListCardDemo} from './selectable-list-card-demo'

export const metadata: Metadata = {title: 'SelectableListCard'}

const USAGE_CODE = `import {SelectableListCard, SelectableListCardGroup} from '@/components/composite/selectable-list-card'

<SelectableListCardGroup value={companyId} onValueChange={setCompanyId} aria-labelledby="company-list-title">
  {companies.map((company) => (
    <SelectableListCard
      key={company.id}
      value={company.id}
      title={company.name}
      // 대표자명 · 번호는 가린 값(maskPersonName · getInnovationGrowthCompanyNumber)
      fieldRows={[[{label: '대표자명', value: maskPersonName(company.representativeName)}, getInnovationGrowthCompanyNumber(company)]]}
      trailing={<>특허 {company.patentCount}건</>}
      hasChevron
    />
  ))}
</SelectableListCardGroup>`

const EDGE_COLUMNS = [
    {key: 'case', header: '경우', align: 'start', rowHeader: true},
    {key: 'how', header: '처리', align: 'start', wrap: true},
    {key: 'where', header: '조회 화면에서 보는 법', align: 'start', wrap: true},
] as const

const EDGE_ROWS = [
    {
        key: 'short-name',
        cells: [
            '긴 회사명 · 띄어쓰기 있음',
            '띄어쓰기가 있으면 낱말 단위로, 없으면 줄을 채운 뒤 글자 사이에서 줄을 바꿉니다. 말줄임 없이 카드가 높아집니다.',
            "'테크' 검색 첫 쪽 — 주식회사 글로벌 인공지능…",
        ],
    },
    {
        key: 'long-name',
        cells: [
            '긴 회사명 · 띄어쓰기 없음',
            '칸 끝에서 글자 단위로 끊어 카드 밖으로 나가지 않습니다.',
            "'테크' 검색 첫 쪽 — 주식회사글로벌…",
        ],
    },
    {
        key: 'english',
        cells: ['긴 영문 대문자', '위와 같이 칸 안에서 끊습니다.', "'테크' 검색 첫 쪽 — GLOBALARTIFICIAL…"],
    },
    {
        key: 'count',
        cells: [
            '특허 수 3자리',
            '오른쪽 값은 줄지 않습니다. 375 폭은 같은 줄, 320 폭은 아래 줄로 내려갑니다.',
            "'테크' 검색 첫 쪽 — 특허 999건",
        ],
    },
    {
        key: 'long-patent',
        cells: [
            '긴 특허명 · 보유 기업명',
            '항목 이름은 한 줄을 지키고, 값은 값 칸 안에서 줄을 바꿉니다(둘째 줄도 값 첫 글자에 맞춰 섭니다).',
            "특허 999건 기업을 고른 뒤 목록 안 검색 '분산형', 또는 특허 검색 '분산형'",
        ],
    },
    {
        key: 'long-representative',
        cells: [
            '긴 대표자명',
            "값 줄바꿈은 제목과 같은 규칙입니다 — 띄어쓰기가 있으면 낱말 단위, 없으면 줄을 채운 뒤 글자 사이. 가린 이름('알*산더…')이 '*' 뒤에서 갈리지 않습니다.",
            "'테크' 검색 첫 쪽 — 남*민수 · 김*수 외 2명 · 알*산더크리스토퍼존슨 · C*ristopher Alexander Johnson",
        ],
    },
    {
        key: 'pages',
        cells: [
            '페이지가 아주 많음',
            '번호 · … 합쳐 최대 5개로 한 줄을 지킵니다(Pagination 가이드 참고).',
            "기업 검색 '페이징100'(129쪽) · '페이징1000'(1,281쪽), 특허는 999건 기업(100쪽)",
        ],
    },
] as const

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'look', header: '모습', align: 'start', wrap: true},
    {key: 'how', header: '지정 방법', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {key: 'default', cells: ['기본', '면 bg-card · 테두리 border-subtle-3', '기본']},
    {key: 'hover', cells: ['마우스 올림', '테두리 border-primary', '마우스를 올린 카드']},
    {
        key: 'checked',
        cells: [
            '선택',
            '테두리 border-primary · 면 bg-primary-subtle + 라디오 표시',
            <span key="how">
                그룹 <code>value</code>
            </span>,
        ],
    },
    {
        key: 'disabled',
        cells: ['비활성', '카드 전체 50% 불투명도, 누를 수 없음', <code key="how">disabled</code>],
    },
    {key: 'focus', cells: ['포커스', '카드 바깥 2px 외곽선(outline-ring)', '키보드로 라디오에 포커스']},
] as const

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'list-card',
        cells: [
            '건수가 많은 검색 결과에서 한 건 선택',
            <code key="component">SelectableListCard</code>,
            '하나만. 1열 한 줄 카드에 라디오 표시가 있습니다.',
        ],
    },
    {
        key: 'info-card',
        cells: [
            '이름 · 값 여러 줄을 나란히 비교해 선택',
            <Link key="component" href="/component-guide/selectable-info-card" className={LINK_CLASS}>
                SelectableInfoCard
            </Link>,
            '하나만. 2열 카드이고 컨트롤 표시 없이 테두리로 선택을 보입니다.',
        ],
    },
    {
        key: 'selectable-card',
        cells: [
            '한 줄 라벨(+ 배지)을 카드째 눌러 선택',
            <Link key="component" href="/component-guide/selectable-card" className={LINK_CLASS}>
                SelectableCard
            </Link>,
            '하나(radio) 또는 여러 개(checkbox). 컨트롤 표시가 있습니다.',
        ],
    },
    {
        key: 'radio-card',
        cells: [
            '일러스트 · 부가 정보가 있는 큰 선택지',
            <span key="component">
                <Link href="/component-guide/radio-card" className={LINK_CLASS}>
                    RadioCard
                </Link>
                {' · '}
                <Link href="/component-guide/option-card" className={LINK_CLASS}>
                    OptionCard
                </Link>
            </span>,
            '라벨 한 줄보다 많은 내용을 담습니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    [
        'SelectableListCardGroup',
        'value · onValueChange',
        '고른 카드의 value 와 바뀔 때 호출입니다.',
        'undefined',
        'string · (value: string) => void',
    ],
    ['SelectableListCardGroup', 'defaultValue', '비제어 초기 선택값입니다.', 'undefined', 'string'],
    ['SelectableListCardGroup', 'aria-label · aria-labelledby', '목록 이름입니다. 둘 중 하나를 줍니다.', '—', 'string'],
    [
        'SelectableListCardGroup',
        'className',
        '기본 배치 grid w-full gap-2 뒤에 덧붙습니다. 목록은 늘 1열로 씁니다.',
        'undefined',
        'string',
    ],
    ['SelectableListCard', 'value', '카드 값입니다(필수).', '—', 'string'],
    ['SelectableListCard', 'title', '제목입니다(필수). 띄어쓰기가 없으면 글자 사이에서 줄을 바꿉니다.', '—', 'string'],
    ['SelectableListCard', 'badge', '제목 옆 표시(자사 등)입니다.', 'undefined', 'ReactNode'],
    [
        'SelectableListCard',
        'fieldRows',
        '제목 아래 줄입니다. 한 줄에 항목 여러 개를 잇고, 한 줄 안의 label 은 겹치지 않아야 합니다.',
        'undefined',
        'readonly (readonly {label: string; value: string}[])[]',
    ],
    ['SelectableListCard', 'trailing', '오른쪽 값(건수 등)입니다. 줄어들지 않습니다.', 'undefined', 'ReactNode'],
    [
        'SelectableListCard',
        'hasChevron',
        '오른쪽 끝 화살표입니다. 768px 미만에서는 보이지 않습니다.',
        'false',
        'boolean',
    ],
    ['SelectableListCard', 'disabled', '고를 수 없게 합니다.', 'undefined', 'boolean'],
    ['SelectableListCard', 'id', '라디오의 id 입니다.', 'undefined', 'string'],
    ['SelectableListCard', 'className', '카드에 덧붙일 클래스입니다.', 'undefined', 'string'],
] as const

const A11Y_ITEMS = [
    <>
        방향키로 카드를 옮기고 고릅니다[6.1.1].
        <br />
        역할과 상태는 Radix RadioGroup 이 처리합니다[8.2.1].
    </>,
    <>
        카드 안 글 전체가 라디오 이름입니다(<code>aria-labelledby</code>)[7.4.1].
        <br />
        그룹에는 <code>aria-label</code> 또는 <code>aria-labelledby</code> 를 줍니다.
    </>,
    <>고른 상태는 면 · 테두리 색과 함께 라디오 표시로도 전합니다[5.3.1].</>,
    <>
        포커스는 카드 외곽선으로 표시됩니다[6.1.2].
        <br />
        화살표는 꾸밈이라 <code>aria-hidden</code> 입니다.
    </>,
]

const SelectableListCardGuidePage = () => (
    <GuidePageShell
        title="SelectableListCard"
        description="건수가 많은 검색 결과에서 한 건을 고르는 한 줄 카드입니다."
        related={[
            '/component-guide/selectable-info-card',
            '/component-guide/selectable-card',
            '/component-guide/pagination',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>SelectableListCardGroup</code> 안에 카드를 넣고 카드마다 <code>value</code> ·{' '}
                    <code>title</code> 을 넘깁니다.
                    <br />
                    카드 어디를 눌러도 고를 수 있습니다. 항목이 많으면 <code>fieldRows</code> 에 줄을 나눠 넘깁니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="예시">
                    <SelectableListCardDemo />
                    <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="긴 글 · 많은 건수"
                    description={
                        <>
                            말줄임 없이 줄을 바꿔 카드가 높아집니다.
                            <br />위 예시의 긴 글 카드와 K-BIGx 기업혁신성장 조회 화면 목업에서 볼 수 있습니다.
                        </>
                    }
                >
                    <Table caption="선택 목록 카드 긴 글 처리" columns={EDGE_COLUMNS} rows={EDGE_ROWS} size="md" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태">
            <Table caption="SelectableListCard 상태" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="담는 내용과 고르는 개수로 나눕니다.">
            <Table caption="선택 카드 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description="SelectableListCardGroup 의 그 밖의 속성은 Radix RadioGroup 과 같습니다."
        >
            <PropsTable items={PROPS_ITEMS} caption="SelectableListCard Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default SelectableListCardGuidePage
