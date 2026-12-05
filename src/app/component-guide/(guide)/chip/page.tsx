// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ChevronRight} from 'lucide-react'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {ChipCheckbox, ChipCheckboxGroup, ChipRadio, ChipRadioGroup} from '@/components/composite/chip'
import {QuestionItem, QuestionList} from '@/components/composite/question-list'
import {ListMarker} from '@/components/custom/list-marker'
import {Badge} from '@/components/ui/badge'
import {Button} from '@/components/ui/button'
import ChipFormDemo from './chip-form-demo'

export const metadata: Metadata = {title: 'Chip'}

const KINDS_CODE = `import {ChipCheckbox, ChipCheckboxGroup, ChipRadio, ChipRadioGroup} from '@/components/composite/chip'

{/* 라디오 칩 — 그룹에서 하나만 선택(단일). 라벨 가운데, 아이콘 없음 */}
<ChipRadioGroup name="plan" defaultValue="basic" aria-label="요금제">
  <ChipRadio value="basic">기본형</ChipRadio>
  <ChipRadio value="premium">프리미엄형</ChipRadio>
  <ChipRadio value="custom">맞춤형</ChipRadio>
</ChipRadioGroup>

{/* 체크박스 칩 — 각자 독립 토글(다중). 선택 시 우측 체크 아이콘 */}
<ChipCheckboxGroup aria-label="관심 분야">
  <ChipCheckbox name="interest" value="ai" defaultChecked>AI</ChipCheckbox>
  <ChipCheckbox name="interest" value="cloud">클라우드</ChipCheckbox>
  <ChipCheckbox name="interest" value="security" defaultChecked>보안</ChipCheckbox>
</ChipCheckboxGroup>`

const SIZE_COMPARISON_CODE = `{/* size 는 높이만 바꾼다 — lg(기본, 48px) / md(40px). 두 종류 공통 */}
<ChipRadioGroup name="a-lg" defaultValue="a" aria-label="lg 라디오 칩">
  <ChipRadio size="lg" value="a">동의함</ChipRadio>
  <ChipRadio size="lg" value="b">동의하지 않음</ChipRadio>
</ChipRadioGroup>
<ChipCheckboxGroup aria-label="lg 체크박스">
  <ChipCheckbox size="lg" value="a" defaultChecked>기본형</ChipCheckbox>
  <ChipCheckbox size="lg" value="b">프리미엄형</ChipCheckbox>
</ChipCheckboxGroup>

<ChipRadioGroup name="a-md" defaultValue="a" aria-label="md 라디오 칩">
  <ChipRadio size="md" value="a">동의함</ChipRadio>
  <ChipRadio size="md" value="b">동의하지 않음</ChipRadio>
</ChipRadioGroup>
<ChipCheckboxGroup aria-label="md 체크박스">
  <ChipCheckbox size="md" value="a" defaultChecked>기본형</ChipCheckbox>
  <ChipCheckbox size="md" value="b">프리미엄형</ChipCheckbox>
</ChipCheckboxGroup>`

const DISABLED_CODE = `{/* 칩마다 disabled — 라디오는 그룹에 주면 전체가 잠긴다 */}
<ChipRadioGroup name="disabled-radio" defaultValue="agree" aria-label="비활성 라디오 칩">
  <ChipRadio value="agree" disabled>동의함</ChipRadio>
  <ChipRadio value="disagree" disabled>동의하지 않음</ChipRadio>
</ChipRadioGroup>

<ChipCheckboxGroup aria-label="비활성 체크박스 칩">
  <ChipCheckbox name="disabled-chip" value="ai" defaultChecked disabled>AI</ChipCheckbox>
  <ChipCheckbox name="disabled-chip" value="cloud" disabled>클라우드</ChipCheckbox>
</ChipCheckboxGroup>`

const CONSENT_USAGE_CODE = `{/* 동의 항목처럼 하나만 고르는 자리 — 질문이 라디오 그룹의 레이블 */}
<p id="consent-1-label">위 고유식별정보 수집·이용에 동의하십니까?</p>

<ChipRadioGroup name="consent-1" defaultValue="agree" aria-labelledby="consent-1-label" className="w-full">
  <ChipRadio value="agree" className="flex-1">동의함</ChipRadio>
  <ChipRadio value="disagree" className="flex-1">동의하지 않음</ChipRadio>
</ChipRadioGroup>`

const CHECKBOX_USAGE_CODE = `{/* 문장 + 칩을 ChipCheckboxGroup 하나로 감싼다. 번호 · 배지 정렬은 QuestionList 가 맡고,
    align="control" 이면 번호 · 배지가 40px 칩 줄 가운데에 맞는다. */}
<QuestionList>
  <QuestionItem
    align="control"
    badge={<Badge variant="solid-pastel" color="secondary-green" shape="round">제조</Badge>}
  >
    <ChipCheckboxGroup aria-label="생산과정 방식 선택" className="flex-1 items-center">
      신청기술이 적용된 제품 생산 시, 생산과정이
      <ChipCheckbox size="md" name="prod-1" value="outsourced" defaultChecked>외주가공</ChipCheckbox>
      또는
      <ChipCheckbox size="md" name="prod-1" value="inhouse">자체제작</ChipCheckbox>
      을 통해 이루어진다.
    </ChipCheckboxGroup>
  </QuestionItem>
  <QuestionItem
    align="control"
    badge={<Badge variant="solid-pastel" color="secondary-purple" shape="round">서비스</Badge>}
  >
    <ChipCheckboxGroup aria-label="제작과정 방식 선택" className="flex-1 items-center">
      신청기술이 적용된 제품/서비스 제작 시, 제작과정이
      <ChipCheckbox size="md" name="prod-2" value="outsourced">외주인력</ChipCheckbox>
      또는
      <ChipCheckbox size="md" name="prod-2" value="inhouse">자체인력</ChipCheckbox>
      을 통해 이루어진다.
    </ChipCheckboxGroup>
  </QuestionItem>
</QuestionList>`

const FORM_SUBMIT_CODE = `<form onSubmit={handleSubmit}>
  {/* 라디오: 그룹에 name, 각 항목에 고유한 value를 지정합니다. */}
  <ChipRadioGroup name="plan" defaultValue="basic" aria-label="요금제">
    <ChipRadio value="basic">기본형</ChipRadio>
    <ChipRadio value="premium">프리미엄형</ChipRadio>
  </ChipRadioGroup>

  {/* 체크박스: 함께 제출할 항목에 같은 name과 각 value를 지정합니다. */}
  <ChipCheckboxGroup aria-label="관심 분야">
    <ChipCheckbox name="interest" value="ai">AI</ChipCheckbox>
    <ChipCheckbox name="interest" value="cloud">클라우드</ChipCheckbox>
  </ChipCheckboxGroup>

  <Button type="submit">제출</Button>
</form>

const formData = new FormData(form)
formData.get('plan') // "basic"
formData.getAll('interest') // 선택된 값 배열: ["ai", "cloud"]`

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'chip',
        cells: [
            '짧은 값을 칩으로 하나 또는 여러 개 고름',
            <code key="component">ChipRadio · ChipCheckbox</code>,
            '한 줄짜리 라벨입니다. 동의 여부, 관심 분야, 문장 안 선택에 씁니다.',
        ],
    },
    {
        key: 'radio-chip',
        cells: [
            '제목 + 설명 한두 줄 중 하나를 고름',
            <Link key="component" href="/component-guide/radio-chip" className={LINK_CLASS}>
                RadioChip
            </Link>,
            '글만 담는 낮은 상자입니다. 단일 선택만 됩니다.',
        ],
    },
    {
        key: 'radio-checkbox',
        cells: [
            '폼 안의 일반 선택 항목',
            <span key="component">
                <Link href="/component-guide/radio" className={LINK_CLASS}>
                    Radio
                </Link>
                {' · '}
                <Link href="/component-guide/checkbox" className={LINK_CLASS}>
                    Checkbox
                </Link>
            </span>,
            '동그라미·체크 표시가 있는 기본 컨트롤입니다. 칩 모양이 필요 없으면 이쪽을 씁니다.',
        ],
    },
    {
        key: 'radio-card',
        cells: [
            '카드 형태의 큰 선택지',
            <span key="component">
                <Link href="/component-guide/radio-card" className={LINK_CLASS}>
                    RadioCard
                </Link>
                {' · '}
                <Link href="/component-guide/option-card" className={LINK_CLASS}>
                    OptionCard
                </Link>
            </span>,
            '배지나 부가 정보가 함께 놓이는 선택지입니다.',
        ],
    },
    {
        key: 'segmented',
        cells: [
            '같은 영역의 보기 전환',
            <Link key="component" href="/component-guide/segmented-control" className={LINK_CLASS}>
                SegmentedControl
            </Link>,
            '붙어 있는 세그먼트로 하나를 고르거나 화면을 이동합니다.',
        ],
    },
] as const

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'look', header: '모양', align: 'start', wrap: true},
    {key: 'prop', header: '지정 방법', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {key: 'unchecked', cells: ['미선택', '회색 테두리 1px · 흰 면 · 회색 글자', '기본']},
    {
        key: 'checked',
        cells: [
            '선택',
            '파란 테두리 2px · 파란 글자(Bold). ChipCheckbox 는 오른쪽에 체크 아이콘이 붙습니다.',
            <code key="prop">ChipRadioGroup 의 value · ChipCheckbox 의 checked</code>,
        ],
    },
    {
        key: 'disabled',
        cells: [
            '비활성',
            '회색 면 · 회색 테두리 · 흐린 글자. 고를 수 없고 폼 제출에서 빠집니다.',
            <code key="prop">disabled</code>,
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        동작은 Radix RadioGroup · Checkbox 가 맡습니다[8.2.1].
        <br />
        ChipRadio 는 묶음에 <kbd>Tab</kbd> 한 번으로 들어가 방향키로 옮기고, ChipCheckbox 는 칩마다 <kbd>Tab</kbd> 으로
        옮겨 <kbd>Space</kbd> 로 토글합니다[6.1.1].
    </>,
    <>
        묶음 이름은 필수입니다[7.4.1].
        <br />
        <code>ChipRadioGroup</code> 은 <code>aria-label</code> · <code>aria-labelledby</code> 로 줍니다.
        <br />
        <code>ChipCheckboxGroup</code> 은 <code>fieldset</code> 이고, <code>legend</code> 또는 <code>aria-label</code>{' '}
        값이 화면에 안 보이는 <code>legend</code> 로 들어갑니다.
    </>,
    <>선택은 색 외에 굵은 글자 · 두꺼운 테두리로, ChipCheckbox 는 체크 아이콘으로도 표시합니다[5.3.1].</>,
    <>
        포커스는 <code>focus-visible</code> 외곽선으로 표시됩니다[6.1.2].
    </>,
]

const PROPS = [
    ['ChipRadioGroup', 'value', '선택된 칩의 value 입니다. 제어 방식에 씁니다.', 'undefined', 'string'],
    ['ChipRadioGroup', 'defaultValue', '비제어 초기 선택값입니다.', 'undefined', 'string'],
    ['ChipRadioGroup', 'onValueChange', '선택이 바뀔 때 호출됩니다.', 'undefined', '(value: string) => void'],
    ['ChipRadioGroup', 'name', '폼 필드 이름입니다. 선택된 value 하나가 제출됩니다.', 'undefined', 'string'],
    ['ChipRadioGroup', 'required', '필수 여부입니다.', 'false', 'boolean'],
    ['ChipRadioGroup', 'aria-label / aria-labelledby', '묶음 이름입니다.', 'undefined', 'string'],
    ['ChipRadio', 'value', '칩의 값입니다. 묶음 안에서 고유해야 합니다.', '필수', 'string'],
    ['ChipRadio · ChipCheckbox', 'size', '최소 높이입니다. lg 48px · md 40px.', "'lg'", "'lg' | 'md'"],
    [
        'ChipCheckboxGroup',
        'legend / aria-label',
        '묶음 이름입니다. 화면에 안 보이는 legend 로 들어가며, legend 가 우선합니다.',
        "'항목 선택'",
        'ReactNode / string',
    ],
    ['ChipCheckbox', 'checked', '선택 상태입니다. 제어 방식에 씁니다.', 'undefined', "boolean | 'indeterminate'"],
    [
        'ChipCheckbox',
        'defaultChecked',
        '비제어 초기 선택 상태입니다.',
        'undefined (미선택)',
        "boolean | 'indeterminate'",
    ],
    [
        'ChipCheckbox',
        'onCheckedChange',
        '선택 상태가 바뀔 때 호출됩니다.',
        'undefined',
        "(checked: boolean | 'indeterminate') => void",
    ],
    ['ChipCheckbox', 'name / value', '체크됐을 때 제출되는 필드 이름과 값입니다.', "undefined / 'on'", 'string'],
    [
        'ChipRadioGroup · ChipRadio · ChipCheckbox',
        'disabled',
        '그룹 전체 또는 칩 하나를 잠급니다. ChipCheckboxGroup 에는 없습니다.',
        'false',
        'boolean',
    ],
    ['모든 구성요소', 'className', '폭 · 배치 등 사용처 스타일입니다.', 'undefined', 'string'],
] as const

const ChipGuidePage = () => (
    <GuidePageShell
        title="Chip"
        description="눌러서 고르는 칩 모양 선택 컨트롤입니다. 하나만 고르는 ChipRadio 와 여러 개를 고르는 ChipCheckbox 가 있습니다."
        related={[
            '/component-guide/radio-chip',
            '/component-guide/radio',
            '/component-guide/checkbox',
            '/component-guide/question-list',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    모양은 같고 기능이 다릅니다.
                    <br />
                    그룹(<code>ChipRadioGroup</code> · <code>ChipCheckboxGroup</code>) 안에 칩을 넣고 묶음 이름을
                    줍니다.
                    <br />
                    칩은 한 줄에 놓이고 넘치면 다음 줄로 넘어갑니다.
                </>
            }
        >
            <div className="grid gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                    <h3 className="typo-title-m-bold text-foreground">ChipRadio · 단일 선택</h3>
                    <ChipRadioGroup name="kind-radio-demo" defaultValue="basic" aria-label="요금제(단일 선택)">
                        <ChipRadio value="basic">기본형</ChipRadio>
                        <ChipRadio value="premium">프리미엄형</ChipRadio>
                        <ChipRadio value="custom">맞춤형</ChipRadio>
                    </ChipRadioGroup>
                </div>
                <div className="flex flex-col gap-2">
                    <h3 className="typo-title-m-bold text-foreground">ChipCheckbox · 다중 선택</h3>
                    <ChipCheckboxGroup aria-label="관심 분야(다중 선택)">
                        <ChipCheckbox name="interest" value="ai" defaultChecked>
                            AI
                        </ChipCheckbox>
                        <ChipCheckbox name="interest" value="cloud">
                            클라우드
                        </ChipCheckbox>
                        <ChipCheckbox name="interest" value="security" defaultChecked>
                            보안
                        </ChipCheckbox>
                    </ChipCheckboxGroup>
                </div>
            </div>
            <CodeBlock code={KINDS_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>size</code> 는 최소 높이만 바꿉니다. <code>lg</code>(기본) 48px, <code>md</code> 40px 입니다.
                    <br />
                    글이 두 줄 이상이면 칩이 그만큼 높아집니다.
                </>
            }
        >
            <div className="grid gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-3">
                    <ChipRadioGroup name="size-lg-radio" defaultValue="agree" aria-label="lg 라디오 칩">
                        <ChipRadio size="lg" value="agree">
                            동의함
                        </ChipRadio>
                        <ChipRadio size="lg" value="disagree">
                            동의하지 않음
                        </ChipRadio>
                    </ChipRadioGroup>
                    <ChipCheckboxGroup aria-label="lg 체크박스 칩">
                        <ChipCheckbox size="lg" value="basic" defaultChecked>
                            기본형
                        </ChipCheckbox>
                        <ChipCheckbox size="lg" value="premium">
                            프리미엄형
                        </ChipCheckbox>
                    </ChipCheckboxGroup>
                </div>
                <div className="flex flex-col gap-3">
                    <ChipRadioGroup name="size-md-radio" defaultValue="agree" aria-label="md 라디오 칩">
                        <ChipRadio size="md" value="agree">
                            동의함
                        </ChipRadio>
                        <ChipRadio size="md" value="disagree">
                            동의하지 않음
                        </ChipRadio>
                    </ChipRadioGroup>
                    <ChipCheckboxGroup aria-label="md 체크박스 칩">
                        <ChipCheckbox size="md" value="basic" defaultChecked>
                            기본형
                        </ChipCheckbox>
                        <ChipCheckbox size="md" value="premium">
                            프리미엄형
                        </ChipCheckbox>
                    </ChipCheckboxGroup>
                </div>
            </div>
            <CodeBlock code={SIZE_COMPARISON_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    미선택 · 선택 · 비활성 세 가지입니다.
                    <br />
                    <code>disabled</code> 는 칩 하나에, ChipRadio 는 그룹 전체에도 줄 수 있습니다.
                </>
            }
        >
            <Table caption="Chip 상태별 모양과 지정 방법" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
            <div className="grid gap-6 md:grid-cols-2">
                <ChipRadioGroup name="disabled-radio-demo" defaultValue="agree" aria-label="비활성 라디오 칩">
                    <ChipRadio value="agree" disabled>
                        동의함
                    </ChipRadio>
                    <ChipRadio value="disagree" disabled>
                        동의하지 않음
                    </ChipRadio>
                </ChipRadioGroup>
                <ChipCheckboxGroup aria-label="비활성 체크박스 칩">
                    <ChipCheckbox name="disabled-chip-demo" value="ai" defaultChecked disabled>
                        AI
                    </ChipCheckbox>
                    <ChipCheckbox name="disabled-chip-demo" value="cloud" disabled>
                        클라우드
                    </ChipCheckbox>
                </ChipCheckboxGroup>
            </div>
            <CodeBlock code={DISABLED_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="동의 항목 (ChipRadio)"
                    description={
                        <>
                            질문을 <code>aria-labelledby</code> 로 그룹 이름에 연결합니다.
                            <br />
                            칩에 <code>flex-1</code> 을 주어 폭을 나눕니다.
                        </>
                    }
                >
                    <div className="border-border rounded-xl border p-6">
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2">
                                    <Badge variant="outline" color="info" shape="round">
                                        필수
                                    </Badge>
                                    <h4 className="typo-title-m-bold text-foreground">1. 수집·이용에 관한 사항</h4>
                                </div>
                                <Button type="button" variant="text" size="md">
                                    내용보기
                                    <ChevronRight aria-hidden="true" />
                                </Button>
                            </div>
                            <p
                                id="consent-1-label"
                                className="typo-body-xl-regular text-foreground-subtle flex items-start"
                            >
                                <ListMarker type="unordered" level={2} />위 고유식별정보 수집·이용에 동의하십니까?
                            </p>
                            <ChipRadioGroup
                                name="consent-1"
                                defaultValue="agree"
                                aria-labelledby="consent-1-label"
                                className="w-full"
                            >
                                <ChipRadio value="agree" className="flex-1">
                                    동의함
                                </ChipRadio>
                                <ChipRadio value="disagree" className="flex-1">
                                    동의하지 않음
                                </ChipRadio>
                            </ChipRadioGroup>
                        </div>
                    </div>
                    <CodeBlock code={CONSENT_USAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="문장 안의 선택 (ChipCheckbox)"
                    description={
                        <>
                            문장과 칩을 <code>ChipCheckboxGroup</code> 하나로 감쌉니다.
                            <br />
                            번호 · 배지 · 본문 정렬은 <code>QuestionList</code> 가 맡습니다.
                        </>
                    }
                >
                    <div className="border-border rounded-xl border p-6">
                        <QuestionList>
                            <QuestionItem
                                align="control"
                                badge={
                                    <Badge variant="solid-pastel" color="secondary-green" shape="round">
                                        제조
                                    </Badge>
                                }
                            >
                                <ChipCheckboxGroup aria-label="생산과정 방식 선택" className="flex-1 items-center">
                                    신청기술이 적용된 제품 생산 시, 생산과정이
                                    <ChipCheckbox size="md" name="prod-1" value="outsourced" defaultChecked>
                                        외주가공
                                    </ChipCheckbox>
                                    또는
                                    <ChipCheckbox size="md" name="prod-1" value="inhouse">
                                        자체제작
                                    </ChipCheckbox>
                                    을 통해 이루어진다.
                                </ChipCheckboxGroup>
                            </QuestionItem>
                            <QuestionItem
                                align="control"
                                badge={
                                    <Badge variant="solid-pastel" color="secondary-purple" shape="round">
                                        서비스
                                    </Badge>
                                }
                            >
                                <ChipCheckboxGroup aria-label="제작과정 방식 선택" className="flex-1 items-center">
                                    신청기술이 적용된 제품/서비스 제작 시, 제작과정이
                                    <ChipCheckbox size="md" name="prod-2" value="outsourced">
                                        외주인력
                                    </ChipCheckbox>
                                    또는
                                    <ChipCheckbox size="md" name="prod-2" value="inhouse">
                                        자체인력
                                    </ChipCheckbox>
                                    을 통해 이루어진다.
                                </ChipCheckboxGroup>
                            </QuestionItem>
                        </QuestionList>
                    </div>
                    <CodeBlock code={CHECKBOX_USAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    ChipRadio 는 그룹에 <code>name</code>, 칩에 <code>value</code> 를 주면 값 하나가 제출됩니다.
                    <br />
                    ChipCheckbox 는 칩마다 같은 <code>name</code> 과 각자의 <code>value</code> 를 주고{' '}
                    <code>FormData.getAll()</code> 로 읽습니다.
                </>
            }
        >
            <ChipFormDemo />
            <CodeBlock code={FORM_SUBMIT_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="선택 컨트롤은 담는 내용과 크기로 고릅니다.">
            <Table caption="선택 컨트롤 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="그 밖의 속성은 Radix RadioGroup · Checkbox 와 같습니다.">
            <PropsTable items={PROPS} caption="Chip Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ChipGuidePage
