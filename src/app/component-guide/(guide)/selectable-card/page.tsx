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
import {
    CheckboxBadgeDemo,
    CheckboxBasicDemo,
    CheckboxDisabledDemo,
    RadioBadgeDemo,
    RadioBasicDemo,
    RadioDisabledDemo,
    SelectableCardFormDemo,
} from './selectable-card-demo'

export const metadata: Metadata = {title: 'SelectableCard'}

const USAGE_CODE = `import {SelectableCard, SelectableCardGroup} from '@/components/composite/selectable-card'

{/* 단일 선택 — 그룹 안에서 하나만 */}
<SelectableCardGroup name="agreement" aria-label="동의 범위" defaultValue="required">
  <SelectableCard control="radio" value="required">필수항목만 동의</SelectableCard>
  <SelectableCard control="radio" value="all">전체 항목 동의</SelectableCard>
</SelectableCardGroup>

{/* 독립 선택 — 카드마다 따로 (control 기본값) */}
<SelectableCard checked={agreed} onCheckedChange={setAgreed}>내용을 확인하였습니다.</SelectableCard>`

const RADIO_BASIC_CODE = `import {SelectableCard, SelectableCardGroup} from '@/components/composite/selectable-card'

{/* Controlled — 부모 상태로 선택값 관리 */}
<SelectableCardGroup
  name="agreement"
  aria-label="동의 범위"
  value={value}
  onValueChange={setValue}
  className="gap-4 xl:grid-cols-2"
>
  <SelectableCard control="radio" value="required">필수항목만 동의</SelectableCard>
  <SelectableCard control="radio" value="all">전체 항목 동의</SelectableCard>
</SelectableCardGroup>

{/* Uncontrolled — 초기값만 주고 그룹 내부에서 선택값 관리 */}
<SelectableCardGroup
  name="agreement"
  aria-label="동의 범위"
  defaultValue="required"
  className="gap-4 xl:grid-cols-2"
>
  <SelectableCard control="radio" value="required">필수항목만 동의</SelectableCard>
  <SelectableCard control="radio" value="all">전체 항목 동의</SelectableCard>
</SelectableCardGroup>`

const RADIO_BADGE_CODE = `import {Badge} from '@/components/ui/badge'

<SelectableCardGroup
  name="agreement"
  aria-label="동의 범위"
  value={value}
  onValueChange={setValue}
  className="gap-4 xl:grid-cols-2"
>
  {/* 뱃지 1개 */}
  <SelectableCard
    control="radio"
    value="required"
    badges={<Badge variant="outline" color="info" shape="round">필수</Badge>}
  >
    필수항목만 동의
  </SelectableCard>

  {/* 뱃지 2개 — badges 슬롯에 여러 개를 넘기면 4px 간격으로 나열된다 */}
  <SelectableCard
    control="radio"
    value="all"
    badges={
      <>
        <Badge variant="outline" color="info" shape="round">필수</Badge>
        <Badge variant="outline" color="neutral" shape="round">선택</Badge>
      </>
    }
  >
    전체 항목 동의
  </SelectableCard>
</SelectableCardGroup>`

const RADIO_DISABLED_CODE = `<SelectableCardGroup
  name="agreement"
  aria-label="비활성 라디오 상태"
  value="disabled-checked"
  className="gap-4 xl:grid-cols-2"
>
  <SelectableCard control="radio" value="disabled-default" disabled>비활성 미선택</SelectableCard>
  <SelectableCard control="radio" value="disabled-checked" disabled>비활성 선택</SelectableCard>
</SelectableCardGroup>`

const CHECKBOX_BASIC_CODE = `import {SelectableCard} from '@/components/composite/selectable-card'

{/* 카드마다 독립적인 checked 상태를 가진다 — 그룹으로 감싸지 않는다 */}
<div className="flex flex-col gap-4">
  <SelectableCard control="checkbox" checked={first} onCheckedChange={setFirst}>
    본인은 기술보증기금과 동의서를 작성함에 … 확인합니다.
  </SelectableCard>
  <SelectableCard control="checkbox" checked={second} onCheckedChange={setSecond}>
    본인은 회원정보(마이페이지)상 이메일정보를 확인하였으며 … 동의합니다.
  </SelectableCard>
</div>`

const CHECKBOX_BADGE_CODE = `<SelectableCard
  control="checkbox"
  checked={required}
  onCheckedChange={setRequired}
  badges={<Badge variant="outline" color="info" shape="round">필수</Badge>}
>
  개인정보 수집·이용에 동의합니다.
</SelectableCard>

<SelectableCard
  control="checkbox"
  checked={optional}
  onCheckedChange={setOptional}
  badges={<Badge variant="outline" color="neutral" shape="round">선택</Badge>}
>
  마케팅 정보 수신에 동의합니다.
</SelectableCard>`

const CHECKBOX_DISABLED_CODE = `<SelectableCard control="checkbox" checked={false} disabled>비활성 미선택</SelectableCard>
<SelectableCard control="checkbox" checked disabled>비활성 선택</SelectableCard>`

const FORM_CODE = `<form onSubmit={handleSubmit}>
  <fieldset>
    <legend id="applicant-type-label">신청 주체</legend>
    <SelectableCardGroup
      name="applicantType"
      aria-labelledby="applicant-type-label"
      defaultValue="corporation"
      className="gap-4 xl:grid-cols-2"
      required
    >
      <SelectableCard control="radio" value="corporation">법인사업자</SelectableCard>
      <SelectableCard control="radio" value="sole-proprietor">개인사업자</SelectableCard>
    </SelectableCardGroup>
  </fieldset>

  <fieldset>
    <legend>필수 동의</legend>
    <SelectableCard
      control="checkbox"
      name="privacyConsent"
      value="agreed"
      checked={consent}
      onCheckedChange={setConsent}
      required
    >
      개인정보 수집·이용에 동의합니다.
    </SelectableCard>
  </fieldset>

  <Button type="submit" variant="default" size="sm">신청 내용 확인</Button>
</form>`

const INSET_CODE = `{/* 동의서 카드처럼 상하좌우 여백을 같게 둘 때 */}
<SelectableCard control="checkbox" inset="compact" checked={agreed} onCheckedChange={setAgreed}>
  고객정보 활용에 동의합니다.
</SelectableCard>`

const PROPS_ITEMS = [
    ['SelectableCardGroup', 'name', '폼 제출 필드 이름입니다.', 'undefined', 'string'],
    ['SelectableCardGroup', 'aria-label · aria-labelledby', '그룹 이름입니다. 둘 중 하나를 줍니다.', '—', 'string'],
    [
        'SelectableCardGroup',
        'value · onValueChange',
        '선택값을 바깥에서 관리할 때 씁니다.',
        'undefined',
        'string · (value: string) => void',
    ],
    ['SelectableCardGroup', 'defaultValue', '비제어 초기 선택값입니다.', 'undefined', 'string'],
    [
        'SelectableCardGroup',
        'required · form',
        '필수 선택 여부 · 연결할 form 의 id 입니다.',
        'false · undefined',
        'boolean · string',
    ],
    ['SelectableCardGroup', 'disabled', '그룹 안의 카드를 모두 비활성으로 둡니다.', 'false', 'boolean'],
    [
        'SelectableCardGroup',
        'className',
        '열 수 · 간격을 줍니다. 기본 배치 grid w-full gap-2 뒤에 덧붙습니다.',
        'undefined',
        'string',
    ],
    [
        'SelectableCard',
        'control',
        '선택 방식입니다. radio 는 SelectableCardGroup 안에서만 씁니다.',
        "'checkbox'",
        "'radio' | 'checkbox'",
    ],
    ['SelectableCard', 'children', '카드 라벨입니다(필수).', '—', 'ReactNode'],
    [
        'SelectableCard',
        'value',
        'radio 는 필수이며 항목을 구분하는 값입니다. checkbox 는 폼 제출값입니다(생략하면 on).',
        '—',
        'string',
    ],
    [
        'SelectableCard',
        'checked · onCheckedChange',
        'checkbox 선택 상태를 바깥에서 관리할 때 씁니다.',
        'undefined',
        'boolean · (checked: boolean) => void',
    ],
    ['SelectableCard', 'defaultChecked', 'checkbox 비제어 초기 상태입니다.', 'undefined', 'boolean'],
    ['SelectableCard', 'name', 'checkbox 폼 제출 필드 이름입니다.', 'undefined', 'string'],
    [
        'SelectableCard',
        'required · form',
        'checkbox 필수 여부 · 연결할 form 의 id 입니다.',
        'undefined',
        'boolean · string',
    ],
    ['SelectableCard', 'disabled', '선택할 수 없고 폼 제출에서 빠집니다.', 'undefined', 'boolean'],
    [
        'SelectableCard',
        'badges',
        '카드 오른쪽 끝 Badge 입니다. 여러 개면 4px 간격으로 나열됩니다.',
        'undefined',
        'ReactNode',
    ],
    [
        'SelectableCard',
        'onClick',
        '카드를 누를 때마다 호출됩니다. 이미 선택된 카드를 다시 눌러도 호출됩니다.',
        'undefined',
        '() => void',
    ],
    ['SelectableCard', 'id', '내부 컨트롤의 id 입니다.', '자동 생성', 'string'],
    [
        'SelectableCard',
        'inset',
        '768px 이상 안쪽 여백입니다. 768px 미만은 둘 다 좌우 16 · 상하 24px.',
        "'default'",
        "'default' | 'compact'",
    ],
    ['SelectableCard', 'labelClassName', '라벨에 덧붙일 클래스입니다.', 'undefined', 'string'],
    [
        'SelectableCard',
        'className',
        '카드에 덧붙일 클래스입니다. 공통 스타일은 theme/selectable-card.variants.ts 에서 바꿉니다.',
        'undefined',
        'string',
    ],
] as const

// control 별 차이 — 어느 쪽을 쓸지와 넘길 값을 먼저 보여 준다.
const CONTROL_COLUMNS = [
    {key: 'control', header: 'control', align: 'start', rowHeader: true},
    {key: 'use', header: '쓰는 곳', align: 'start', wrap: true},
    {key: 'state', header: '선택 상태', align: 'start', wrap: true},
    {key: 'label', header: '라벨', align: 'start', wrap: true},
] as const

const CONTROL_ROWS = [
    {
        key: 'radio',
        cells: [
            <code key="control">radio</code>,
            '여러 카드 중 하나만 고름',
            <span key="state">
                <code>SelectableCardGroup</code> 의 <code>value</code> · <code>onValueChange</code>
            </span>,
            <span key="label">
                <code>typo-title-l-bold</code> 고정
            </span>,
        ],
    },
    {
        key: 'checkbox',
        cells: [
            <span key="control">
                <code>checkbox</code> (기본값)
            </span>,
            '카드마다 따로 켜고 끔',
            <span key="state">
                카드의 <code>checked</code> · <code>onCheckedChange</code>
            </span>,
            <span key="label">
                <code>typo-body-xl-regular</code>, 선택하면 Bold
            </span>,
        ],
    },
] as const

const INSET_COLUMNS = [
    {key: 'inset', header: 'inset', align: 'start', rowHeader: true},
    {key: 'padding', header: '768px 이상 여백', align: 'start'},
    {key: 'use', header: '쓰는 곳', align: 'start', wrap: true},
] as const

const INSET_ROWS = [
    {
        key: 'default',
        cells: [
            <span key="inset">
                <code>default</code> (기본값)
            </span>,
            '좌우 40 · 상하 24px',
            '일반 선택 카드',
        ],
    },
    {key: 'compact', cells: [<code key="inset">compact</code>, '상하좌우 32px', '동의서 카드와 여백을 맞출 때']},
] as const

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'look', header: '모습', align: 'start', wrap: true},
    {key: 'how', header: '지정 방법', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {key: 'default', cells: ['미선택', '면 bg-surface, 테두리 없음', '기본']},
    {
        key: 'checked',
        cells: [
            '선택',
            '테두리 border-primary · 면 bg-primary-subtle + 컨트롤 표시',
            <span key="how">
                radio 는 그룹 <code>value</code>, checkbox 는 <code>checked</code>
            </span>,
        ],
    },
    {
        key: 'disabled',
        cells: [
            '비활성',
            '면 bg-control-disabled · 글자 text-disabled. 선택돼 있으면 테두리 border-disabled-subtle',
            <code key="how">disabled</code>,
        ],
    },
    {key: 'focus', cells: ['포커스', '카드 바깥 2px 외곽선(outline-ring)', '키보드로 컨트롤에 포커스']},
] as const

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'selectable-card',
        cells: [
            '한 줄 라벨(+ 배지)을 카드째 눌러 선택',
            <code key="component">SelectableCard</code>,
            '하나(radio) 또는 여러 개(checkbox). 컨트롤 표시가 있습니다.',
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
    {
        key: 'chip',
        cells: [
            '짧은 값을 작게 선택',
            <span key="component">
                <Link href="/component-guide/chip" className={LINK_CLASS}>
                    Chip
                </Link>
                {' · '}
                <Link href="/component-guide/radio-chip" className={LINK_CLASS}>
                    RadioChip
                </Link>
            </span>,
            '카드보다 작은 칩 모양입니다.',
        ],
    },
    {
        key: 'radio-checkbox',
        cells: [
            '카드 모양이 필요 없는 일반 폼 항목',
            <span key="component">
                <Link href="/component-guide/radio" className={LINK_CLASS}>
                    Radio
                </Link>
                {' · '}
                <Link href="/component-guide/checkbox" className={LINK_CLASS}>
                    Checkbox
                </Link>
            </span>,
            '기본 컨트롤입니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        라벨 · 배지 글자가 <code>aria-labelledby</code> 로 컨트롤 이름이 됩니다[7.4.1].
        <br />
        <code>aria-label</code> 을 따로 넣지 않습니다.
    </>,
    <>
        <code>SelectableCardGroup</code> 에는 <code>aria-label</code> 또는 <code>aria-labelledby</code> 로 그룹 이름을
        줍니다[7.4.1].
        <br />
        checkbox 카드 여러 장은 <code>fieldset</code> · <code>legend</code> 로 묶습니다.
    </>,
    <>선택 상태는 테두리 · 면 색과 함께 컨트롤 표시로도 전합니다[5.3.1].</>,
    <>
        카드의 빈 영역을 눌러도 컨트롤이 눌립니다[6.1.3].
        <br />
        카드 안의 링크 · 버튼은 자기 동작만 합니다.
    </>,
    <>
        radio 는 방향키, checkbox 는 <kbd>Space</kbd> 로 고릅니다[6.1.1].
        <br />
        포커스는 카드 외곽선으로 표시됩니다[6.1.2].
    </>,
]

const SelectableCardGuidePage = () => (
    <GuidePageShell
        title="SelectableCard"
        description="카드 전체를 눌러 고르는 선택 컨트롤입니다. control 로 단일 선택(radio)과 독립 선택(checkbox)을 정합니다."
        related={[
            '/component-guide/selectable-list-card',
            '/component-guide/selectable-info-card',
            '/component-guide/radio',
            '/component-guide/checkbox',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    라벨은 <code>children</code>, 오른쪽 끝 배지는 <code>badges</code> 로 넘깁니다.
                    <br />
                    radio 는 <code>SelectableCardGroup</code> 으로 감싸고, checkbox 는 카드 하나씩 씁니다.
                </>
            }
        >
            <Table caption="control 별 사용 기준" columns={CONTROL_COLUMNS} rows={CONTROL_ROWS} size="md" />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="단일 선택 (radio)"
                    description={
                        <>
                            제어(<code>value</code> · <code>onValueChange</code>) · 비제어(<code>defaultValue</code>)
                            모두 됩니다.
                            <br />열 수와 간격은 그룹 <code>className</code> 에 줍니다(예:{' '}
                            <code>gap-4 xl:grid-cols-2</code>
                            ).
                        </>
                    }
                >
                    <RadioBasicDemo />
                    <CodeBlock code={RADIO_BASIC_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="독립 선택 (checkbox)"
                    description={
                        <>
                            그룹으로 감싸지 않고 카드마다 상태를 관리합니다.
                            <br />
                            여러 장은 <code>flex flex-col gap-4</code> 로 쌓습니다.
                        </>
                    }
                >
                    <CheckboxBasicDemo />
                    <CodeBlock code={CHECKBOX_BASIC_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="배지"
                    description={
                        <>
                            <code>badges</code> 에 Badge 를 하나 또는 여러 개 넘깁니다. radio · checkbox 모두 같습니다.
                        </>
                    }
                >
                    <RadioBadgeDemo />
                    <CodeBlock code={RADIO_BADGE_CODE} language="tsx" copyLabel="복사" />
                    <CheckboxBadgeDemo />
                    <CodeBlock code={CHECKBOX_BADGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock title="안쪽 여백 (inset)" description="768px 이상에서만 달라집니다.">
                    <Table caption="inset 별 안쪽 여백" columns={INSET_COLUMNS} rows={INSET_ROWS} size="md" />
                    <CodeBlock code={INSET_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태">
            <GuideSubBlockGroup>
                <GuideSubBlock title="상태 표">
                    <Table caption="SelectableCard 상태" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="비활성"
                    description={
                        <>
                            <code>disabled</code> 카드는 선택할 수 없고 폼 제출에서 빠집니다.
                        </>
                    }
                >
                    <RadioDisabledDemo />
                    <CodeBlock code={RADIO_DISABLED_CODE} language="tsx" copyLabel="복사" />
                    <CheckboxDisabledDemo />
                    <CodeBlock code={CHECKBOX_DISABLED_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    radio 는 그룹에 <code>name</code>, 카드에 <code>value</code> 를 줍니다.
                    <br />
                    checkbox 는 카드에 <code>name</code> · <code>value</code> 를 줍니다. 선택된 카드만 제출됩니다.
                </>
            }
        >
            <SelectableCardFormDemo />
            <CodeBlock code={FORM_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="담는 내용과 고르는 개수로 나눕니다.">
            <Table caption="선택 컴포넌트 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection
            name="접근성"
            description={
                <>
                    radio · checkbox 역할과 상태는 Radix 가 처리합니다.
                    <br />
                    사용처는 그룹 이름을 맡습니다.
                </>
            }
        >
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description="SelectableCardGroup 의 그 밖의 속성은 Radix RadioGroup 과 같습니다."
        >
            <PropsTable items={PROPS_ITEMS} caption="SelectableCard Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default SelectableCardGuidePage
