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
import {SelectableInfoCardDemo} from './selectable-info-card-demo'

export const metadata: Metadata = {title: 'SelectableInfoCard'}

const USAGE_CODE = `import {SelectableInfoCard, SelectableInfoCardGroup} from '@/components/composite/selectable-info-card'

<SelectableInfoCardGroup value={companyId} onValueChange={setCompanyId} aria-labelledby="company-list-title">
  {companies.map((company) => (
    <SelectableInfoCard
      key={company.id}
      value={company.id}
      fields={[
        {label: '기업명', value: company.name},
        {label: '법인번호', value: company.corporateNumber},
        {label: '특허수', value: \`\${company.patentCount}건\`},
      ]}
    />
  ))}
</SelectableInfoCardGroup>`

const LOAD_CODE = `const [companyId, setCompanyId] = useState('')
const [patents, setPatents] = useState<Patent[] | null>(null)

// 기업을 고르면 그 기업의 특허를 불러온다.
const handleCompanyChange = async (id: string) => {
  setCompanyId(id)
  setPatents(null) // 그동안 LoadingState
  setPatents(await getInnovationGrowthPatents(id)) // 빈 배열이면 EmptyState
}

<SelectableInfoCardGroup value={companyId} onValueChange={handleCompanyChange} aria-labelledby="company-list-title">
  {/* 카드 목록 */}
</SelectableInfoCardGroup>`

const LAYOUT_COLUMNS = [
    {key: 'target', header: '대상', align: 'start', rowHeader: true},
    {key: 'rule', header: '기준', align: 'start', wrap: true},
] as const

const LAYOUT_ROWS = [
    {
        key: 'grid',
        cells: [
            '목록',
            <span key="rule">
                768px 미만 1열, 이상 2열 · 카드 사이 24px. 그룹 <code>className</code> 으로 바꿀 수 있습니다.
            </span>,
        ],
    },
    {key: 'card', cells: ['카드', '반경 12 · 안쪽 여백 24 · 줄 사이 12px.']},
    {
        key: 'row',
        cells: [
            '줄',
            '왼쪽 항목 이름은 줄바꿈하지 않습니다. 오른쪽 값은 오른쪽 정렬로 낱말 단위로 줄바꿈하고, 띄어쓰기 없는 긴 값만 칸 끝에서 끊습니다.',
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
            '테두리 border-primary (면 색 · 동그라미 표시 없음)',
            <span key="how">
                그룹 <code>value</code>
            </span>,
        ],
    },
    {
        key: 'disabled',
        cells: [
            '비활성',
            '카드 50% 불투명도, 누를 수 없음',
            <span key="how">
                카드 또는 그룹 <code>disabled</code>
            </span>,
        ],
    },
    {key: 'focus', cells: ['포커스', '카드 바깥 2px 외곽선(outline-ring)', '키보드로 카드에 포커스']},
] as const

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'info-card',
        cells: [
            '이름 · 값 여러 줄을 나란히 비교해 선택',
            <code key="component">SelectableInfoCard</code>,
            '하나만. 2열 카드이고 컨트롤 표시 없이 테두리로 선택을 보입니다.',
        ],
    },
    {
        key: 'list-card',
        cells: [
            '건수가 많은 검색 결과에서 한 건 선택',
            <Link key="component" href="/component-guide/selectable-list-card" className={LINK_CLASS}>
                SelectableListCard
            </Link>,
            '하나만. 1열 한 줄 카드에 라디오 표시가 있습니다.',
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
        'SelectableInfoCardGroup',
        'value · onValueChange',
        '고른 카드의 value 와 바뀔 때 호출입니다.',
        'undefined',
        'string · (value: string) => void',
    ],
    ['SelectableInfoCardGroup', 'defaultValue', '비제어 초기 선택값입니다.', 'undefined', 'string'],
    [
        'SelectableInfoCardGroup',
        'aria-label · aria-labelledby',
        '목록 이름입니다(필수). 보이는 제목이 있으면 aria-labelledby 로 잇습니다.',
        '—',
        'string',
    ],
    [
        'SelectableInfoCardGroup',
        'name · required',
        '폼 제출 키 · 필수 선택 여부입니다.',
        'undefined · false',
        'string · boolean',
    ],
    ['SelectableInfoCardGroup', 'disabled', '모든 카드를 고를 수 없게 합니다.', 'false', 'boolean'],
    [
        'SelectableInfoCardGroup',
        'className',
        '기본 배치 grid grid-cols-1 gap-6 md:grid-cols-2 뒤에 덧붙습니다.',
        'undefined',
        'string',
    ],
    ['SelectableInfoCard', 'value', '카드 값입니다(필수).', '—', 'string'],
    [
        'SelectableInfoCard',
        'fields',
        '카드의 줄입니다(필수). label 은 한 카드 안에서 겹치지 않아야 합니다.',
        '—',
        'readonly {label: string; value: string}[]',
    ],
    ['SelectableInfoCard', 'disabled', '고를 수 없게 합니다.', 'undefined', 'boolean'],
    ['SelectableInfoCard', 'id', '카드(라디오)의 id 입니다.', 'undefined', 'string'],
    ['SelectableInfoCard', 'className', '카드에 덧붙일 클래스입니다.', 'undefined', 'string'],
] as const

const A11Y_ITEMS = [
    <>
        목록은 라디오 그룹, 카드는 라디오 하나입니다.
        <br />
        방향키로 카드 사이를 옮깁니다[6.1.1][8.2.1].
    </>,
    <>카드 안 글 전체가 그 라디오의 이름으로 읽힙니다[7.4.1].</>,
    <>
        그룹 이름은 필수입니다.
        <br />
        <code>aria-labelledby</code>(보이는 목록 제목) 또는 <code>aria-label</code> 을 줍니다.
    </>,
    <>
        선택은 화면에서 테두리 색으로만 보이고, 스크린리더에는 <code>aria-checked</code> 로 전달됩니다[5.3.1].
        <br />
        고른 결과를 글로 보여 줘야 하면 사용처가 별도 텍스트를 둡니다.
    </>,
    <>포커스는 카드 외곽선으로 표시됩니다[6.1.2].</>,
]

const SelectableInfoCardGuidePage = () => (
    <GuidePageShell
        title="SelectableInfoCard"
        description="항목 이름 · 값 몇 줄로 된 카드 중 하나를 고르는 목록입니다."
        related={[
            '/component-guide/selectable-list-card',
            '/component-guide/selectable-card',
            '/component-guide/loading-state',
            '/component-guide/empty-state',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>SelectableInfoCardGroup</code> 안에 카드를 넣고, 카드마다 <code>value</code> 와{' '}
                    <code>fields</code> 를 넘깁니다.
                    <br />
                    배치와 줄바꿈은 컴포넌트가 정합니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="예시">
                    <SelectableInfoCardDemo />
                    <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="배치">
                    <Table caption="SelectableInfoCard 배치" columns={LAYOUT_COLUMNS} rows={LAYOUT_ROWS} size="md" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태">
            <Table caption="SelectableInfoCard 상태" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    카드를 고른 뒤 다음 목록을 불러오는 화면은 <code>onValueChange</code> 에서 조회합니다.
                    <br />
                    불러오는 동안은 LoadingState, 결과가 없으면 EmptyState 를 보입니다.
                </>
            }
        >
            <CodeBlock code={LOAD_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="담는 내용과 고르는 개수로 나눕니다.">
            <Table caption="선택 카드 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="그 밖의 속성은 Radix RadioGroup(Root · Item)과 같습니다.">
            <PropsTable items={PROPS_ITEMS} caption="SelectableInfoCard Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default SelectableInfoCardGuidePage
