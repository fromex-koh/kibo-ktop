// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ChevronRight} from 'lucide-react'
import {ChipCheckbox, ChipCheckboxGroup, ChipRadio, ChipRadioGroup} from '@/components/composite/chip'
import {
    QuestionGroupHeader,
    QuestionGroupHeaderDescription,
    QuestionGroupHeaderTitle,
} from '@/components/composite/question-group-header'
import {QuestionItem, QuestionList, QuestionOption, QuestionOptionList} from '@/components/composite/question-list'
import {QuestionSelect} from '@/components/composite/question-select'
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/composite/select-field'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Button} from '@/components/ui/button'
import {Checkbox} from '@/components/ui/checkbox'
import {Badge} from '@/components/ui/badge'
import QuestionListFormDemo from './question-list-form-demo'

export const metadata: Metadata = {title: 'QuestionList'}

const BADGE_CODE = `{/* 문장과 칩을 ChipCheckboxGroup 하나로 감싼다 */}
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

const BASIC_CODE = `import {QuestionItem, QuestionList} from '@/components/composite/question-list'
import {Select, SelectContent, SelectTrigger, SelectValue} from '@/components/composite/select-field'
import {Checkbox} from '@/components/ui/checkbox'

<QuestionList>
  <QuestionItem align="control">
    신청기술은
    <Select>
      <SelectTrigger size="md" aria-label="기술 유형"><SelectValue placeholder="선택" /></SelectTrigger>
      <SelectContent>{/* SelectItem */}</SelectContent>
    </Select>
    기술이다.
  </QuestionItem>
  <QuestionItem
    description="타 분야의 제품·서비스·산업에 적용 또는 글로벌 시장으로의 확장"
    control={<Checkbox aria-label="12번 문항 선택" />}
  >
    신청기술은 확장성이 구체적으로 존재한다.
  </QuestionItem>
</QuestionList>`

const SELECT_ANSWER_CODE = `import {QuestionSelect} from '@/components/composite/question-select'

{/* 문장 안 [ ] 에 현재 선택값이 primary 색으로 표시되고, 값이 바뀌면 함께 바뀐다 */}
<QuestionList>
  <QuestionItem helper={<Button variant="text-underline" size="md">TRL 확인 <ChevronRight aria-hidden="true" /></Button>}>
    <QuestionSelect
      name="trl"
      label="기술성숙도(TRL) 단계"
      before="신청기술의 기술성숙도(TRL)는"
      after="단계에 해당한다"
      defaultValue="3"
      options={[{value: '3', label: '3단계', token: '3'} /* … */]}
    />
  </QuestionItem>
</QuestionList>

{/* 미선택이면 placeholder(기본 "선택")가 [ ] 안에 들어간다 */}
<QuestionSelect
  name="technologyType"
  label="신청기술 유형"
  before="신청기술은"
  after="기술이다."
  options={[{value: 'product', label: '제품'}, {value: 'service', label: '서비스'}]}
/>`

const OPTION_CODE = `<QuestionList>
  <QuestionItem align="control" helper={<Button variant="text-underline" size="md">TRL 확인 <ChevronRight aria-hidden="true" /></Button>}>
    신청기술의 기술성숙도(TRL)는 <Select>{/* ... */}</Select> 단계에 해당한다.
  </QuestionItem>
  <QuestionItem>
    <QuestionOptionList>
      <QuestionOption control={<Checkbox aria-label="9번 첫 번째 항목 선택" />}>
        신청기술은 동사가 지식재산권을 등록한 기술
      </QuestionOption>
      <QuestionOption control={<Checkbox aria-label="9번 두 번째 항목 선택" />}>
        또는 정부 R&amp;D 과제를 수행한(중인) 기술에 해당한다.
      </QuestionOption>
    </QuestionOptionList>
  </QuestionItem>
</QuestionList>`

const BRANCH_CODE = `<div className="flex flex-col gap-6">
  <QuestionGroupHeader>
    <QuestionGroupHeaderTitle id="tech-category-title">신청기술의 기술 구분을 선택해 주세요.</QuestionGroupHeaderTitle>
    <QuestionGroupHeaderDescription>선택에 따라 아래 기술의 차별성 문항이 분기 노출됩니다</QuestionGroupHeaderDescription>
  </QuestionGroupHeader>
  <ChipRadioGroup aria-labelledby="tech-category-title" defaultValue="expert">
    <ChipRadio size="md" value="expert">전문기술 (R&D·지식재산권·기술성숙도(TRL) 기반)</ChipRadio>
    <ChipRadio size="md" value="skilled">숙련기술 (생산·품질 등 숙련 노하우 기반)</ChipRadio>
  </ChipRadioGroup>
  <QuestionList>
    <QuestionItem align="control">
      신청기술의 기술성숙도(TRL)는 <Select>{/* ... */}</Select> 단계에 해당한다.
    </QuestionItem>
  </QuestionList>
</div>`

const FORM_CODE = `<form onSubmit={handleSubmit}>
  <QuestionList>
    <QuestionItem align="control">
      신청기술은
      <Select name="technologyType" defaultValue="product">{/* ... */}</Select>
      기술이다.
    </QuestionItem>
    <QuestionItem
      control={
        <Checkbox
          name="hasScalability"
          value="yes"
          aria-label="12번 문항 선택"
        />
      }
    >
      신청기술은 확장성이 구체적으로 존재한다.
    </QuestionItem>
  </QuestionList>

  <ChipRadioGroup
    name="technologyCategory"
    aria-label="신청기술 기술 구분"
    defaultValue="expert"
  >
    <ChipRadio value="expert">전문기술</ChipRadio>
    <ChipRadio value="skilled">숙련기술</ChipRadio>
  </ChipRadioGroup>

  <Button type="submit" variant="default" size="sm">선택 내용 확인</Button>
</form>`

// 문장 속 선택값 데모 — 목록 문구(label)와 문장 표기(token)가 다른 경우와 같은 경우를 함께 보여준다.
const GUIDE_TRL_OPTIONS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((level) => ({
    value: level,
    label: `${level}단계`,
    token: level,
}))

const GUIDE_TECHNOLOGY_TYPE_OPTIONS = [
    {value: 'product', label: '제품'},
    {value: 'service', label: '서비스'},
    {value: 'process', label: '공정'},
] as const

const PROPS_ITEMS = [
    ['QuestionList', 'children', 'QuestionItem 목록.', '-', 'ReactNode'],
    ['QuestionList', 'className · ol 속성', '목록 ol 에 그대로 전달됩니다.', 'undefined', "ComponentProps<'ol'>"],
    ['QuestionItem', 'children', '문항 본문. 문장과 인라인 입력을 함께 넣을 수 있습니다.', '-', 'ReactNode'],
    ['QuestionItem', 'control', '문항 맨 앞에 놓을 Checkbox 등의 컨트롤.', 'undefined', 'ReactNode'],
    ['QuestionItem', 'badge', '컨트롤 다음, 본문 앞에 놓을 분류 Badge.', 'undefined', 'ReactNode'],
    ['QuestionItem', 'description', '본문 아래 부가 설명.', 'undefined', 'ReactNode'],
    ['QuestionItem', 'helper', '설명 아래 도움말 링크나 보조 버튼.', 'undefined', 'ReactNode'],
    [
        'QuestionItem',
        'below',
        '컨트롤 · 본문 아래에서 문항 전체 너비를 쓰는 추가 영역(조건부 선택 칩 등). 지정하면 줄바꿈을 허용합니다.',
        'undefined',
        'ReactNode',
    ],
    [
        'QuestionItem',
        'align',
        "본문 첫 줄이 Select · Chip 이면 'control' 로 컨트롤 · 배지를 그 줄에 맞춥니다.",
        "'start'",
        "'start' | 'control'",
    ],
    [
        'QuestionItem',
        'contentClassName',
        '본문 열에 덧붙일 클래스. 본문에 입력만 둘 때 w-full 로 너비를 채웁니다.',
        'undefined',
        'string',
    ],
    ['QuestionItem', 'className · li 속성', '문항 li 에 그대로 전달됩니다.', 'undefined', "ComponentProps<'li'>"],
    ['QuestionOptionList', 'children', 'QuestionOption 목록.', '-', 'ReactNode'],
    [
        'QuestionOptionList',
        'className · ol 속성',
        '하위 목록 ol 에 그대로 전달됩니다.',
        'undefined',
        "ComponentProps<'ol'>",
    ],
    ['QuestionOption', 'children', '하위 항목 내용.', '-', 'ReactNode'],
    ['QuestionOption', 'control', '항목 맨 앞에 놓을 Checkbox 등의 컨트롤.', 'undefined', 'ReactNode'],
    ['QuestionOption', 'badge', '컨트롤 다음, 본문 앞에 놓을 분류 Badge.', 'undefined', 'ReactNode'],
    ['QuestionOption', 'align', 'QuestionItem 의 align 과 같습니다.', "'start'", "'start' | 'control'"],
    [
        'QuestionOption',
        'className · li 속성',
        '하위 항목 li 에 그대로 전달됩니다.',
        'undefined',
        "ComponentProps<'li'>",
    ],
    [
        'QuestionSelect',
        'options',
        '선택 목록. token 을 주면 문장 속 [ ] 에 label 대신 표시됩니다.',
        '-',
        '{value, label, token?}[]',
    ],
    ['QuestionSelect', 'label', '선택 컨트롤의 접근 가능한 이름.', '-', 'string'],
    ['QuestionSelect', 'before · after', '문장에서 선택값 앞 · 뒤에 오는 문구.', '-', 'string'],
    ['QuestionSelect', 'name', '폼 제출 시 필드 이름.', 'undefined', 'string'],
    [
        'QuestionSelect',
        'value · onValueChange',
        '선택값을 바깥에서 관리할 때 씁니다.',
        'undefined',
        'string · (value: string) => void',
    ],
    ['QuestionSelect', 'defaultValue', '초기 선택값.', "''", 'string'],
    ['QuestionSelect', 'placeholder', '미선택일 때 문장 속 [ ] 와 선택 컨트롤에 보이는 문구.', "'선택'", 'string'],
    ['QuestionSelect', 'action', '문장 끝 같은 줄에 붙는 버튼 등의 요소.', 'undefined', 'ReactNode'],
    ['QuestionSelect', 'error', '오류 문구. 선택 컨트롤 아래에 표시됩니다.', 'undefined', 'string'],
    [
        'QuestionSelect',
        'className · triggerClassName',
        '바깥 요소 · 선택 컨트롤에 덧붙일 클래스.',
        'undefined',
        'string',
    ],
] as const

const ERROR_CODE = `{/* 검사에 걸리면 error 를 넘긴다 — 선택 컨트롤 아래에 문구가 붙고 aria 로 이어진다 */}
<QuestionSelect
  name="trl"
  label="기술성숙도(TRL) 단계"
  before="신청기술의 기술성숙도(TRL)는"
  after="단계에 해당한다"
  options={TRL_OPTIONS}
  error="기술성숙도(TRL) 단계를 선택해 주세요."
/>`

const BELOW_CODE = `{/* below — 본문 아래에서 문항 전체 너비를 쓰는 영역(조건부 선택 칩 등) */}
<QuestionItem
  control={<Checkbox aria-label="15번 문항 선택" />}
  below={
    <ChipRadioGroup aria-label="인증 종류" className="pl-8">
      <ChipRadio size="md" value="iso">ISO</ChipRadio>
      <ChipRadio size="md" value="kc">KC</ChipRadio>
    </ChipRadioGroup>
  }
>
  신청기술 관련 품질 인증을 보유하고 있다.
</QuestionItem>`

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'question-list',
        cells: [
            '체크리스트 · 자가진단처럼 문장으로 된 문항',
            <code key="component">QuestionList</code>,
            '문장 속에 Select · Chip 을 넣거나 배지 · 도움말을 붙일 수 있습니다.',
        ],
    },
    {
        key: 'consent-list',
        cells: [
            '약관 동의 항목',
            <Link key="component" href="/component-guide/consent-list" className={LINK_CLASS}>
                ConsentList
            </Link>,
            '필수 · 선택 배지와 내용보기가 붙는 동의 목록입니다.',
        ],
    },
    {
        key: 'checkbox',
        cells: [
            '라벨이 짧은 일반 선택',
            <Link key="component" href="/component-guide/checkbox" className={LINK_CLASS}>
                Checkbox
            </Link>,
            'FieldLabel 로 이름이 붙는 기본 체크박스 목록입니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        목록은 <code>ol</code> · <code>li</code> 로 그려져 문항 수와 순서가 읽힙니다. 화면에 번호 표식은 없습니다.
    </>,
    <>
        <code>control</code> 의 Checkbox, 문장 속 SelectTrigger 에는 <code>aria-label</code> 을 줍니다. 본문 문장은
        입력의 이름으로 연결되지 않습니다[7.4.1].
    </>,
    <>
        문장 속 칩 묶음(ChipCheckboxGroup · ChipRadioGroup)에도 이름을 붙입니다. 위에 QuestionGroupHeader 가 있으면 제목{' '}
        <code>id</code> 를 <code>aria-labelledby</code> 로 잇습니다[7.4.1].
    </>,
    <>
        QuestionSelect 는 <code>label</code> 이 선택 컨트롤의 이름입니다. <code>error</code> 를 주면{' '}
        <code>aria-invalid</code> · <code>aria-describedby</code> 로 문구와 이어집니다[7.4.2].
    </>,
    '여러 문항을 한 폼에 둘 때는 묶음마다 fieldset 과 legend 로 이름을 붙입니다.',
]

const QuestionListGuidePage = () => (
    <GuidePageShell
        title="QuestionList"
        description="체크박스 · 분류 배지 · 본문 · 설명 · 도움말을 정렬하는 문항 목록입니다."
        related={[
            '/component-guide/question-group-header',
            '/component-guide/chip',
            '/component-guide/select',
            '/component-guide/checkbox',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>QuestionList</code> 안에 <code>QuestionItem</code> 을 나열합니다.
                    <br />
                    본문은 children, 앞 체크박스는 <code>control</code>, 본문 아래 설명은 <code>description</code>{' '}
                    입니다.
                    <br />
                    본문 첫 줄에 Select · Chip 이 오면 <code>align=&quot;control&quot;</code> 로 체크박스 · 배지를 그
                    줄에 맞춥니다.
                </>
            }
        >
            <QuestionList>
                <QuestionItem align="control">
                    신청기술은
                    <Select>
                        <SelectTrigger size="md" aria-label="기술 유형" className="w-36">
                            <SelectValue placeholder="선택" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="product">제품 기술</SelectItem>
                            <SelectItem value="service">서비스 기술</SelectItem>
                        </SelectContent>
                    </Select>
                    기술이다.
                </QuestionItem>
                <QuestionItem
                    description="타 분야의 제품·서비스·산업에 적용 또는 글로벌 시장으로의 확장"
                    control={<Checkbox aria-label="12번 문항 선택" />}
                >
                    신청기술은 확장성이 구체적으로 존재한다.
                </QuestionItem>
                <QuestionItem control={<Checkbox aria-label="13번 문항 선택" />}>
                    동사의 매출·매입채권 및 현금수지를 한눈에 파악할 수 있는 자금일보를 체계적으로 관리하고 있다.
                </QuestionItem>
            </QuestionList>
            <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    QuestionList 자체에는 상태가 없습니다. 안에 넣은 입력이 각자 상태를 가집니다.
                    <br />
                    QuestionSelect 는 <code>error</code> 를 주면 선택 컨트롤 아래에 오류 문구가 붙습니다.
                </>
            }
        >
            <QuestionList>
                <QuestionItem>
                    <QuestionSelect
                        name="guide-trl-error"
                        label="기술성숙도(TRL) 단계"
                        before="신청기술의 기술성숙도(TRL)는"
                        after="단계에 해당한다"
                        options={GUIDE_TRL_OPTIONS}
                        error="기술성숙도(TRL) 단계를 선택해 주세요."
                    />
                </QuestionItem>
            </QuestionList>
            <CodeBlock code={ERROR_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="분류 배지와 문장 속 칩"
                    description={
                        <>
                            분류는 <code>badge</code> 로 넘깁니다.
                            <br />
                            문장 전체를 <code>ChipCheckboxGroup</code> 하나로 감싸야 줄이 바뀌어도 둘째 줄이 배지 뒤에서
                            시작합니다.
                        </>
                    }
                >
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
                    <CodeBlock code={BADGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="문장 속 선택값"
                    description={
                        <>
                            <code>QuestionSelect</code> 는 문장 안 <code>[ ]</code> 에 현재 선택값을 보여 주고, 아래
                            줄에 선택 컨트롤을 둡니다.
                            <br />
                            목록 문구와 문장 표기가 다르면 옵션에 <code>token</code> 을 줍니다(<code>3단계</code> →{' '}
                            <code>[3]</code>).
                        </>
                    }
                >
                    <QuestionList>
                        <QuestionItem
                            helper={
                                <Button variant="text-underline" size="md" className="gap-1">
                                    TRL 확인
                                    <ChevronRight aria-hidden="true" />
                                </Button>
                            }
                        >
                            <QuestionSelect
                                name="guide-trl"
                                label="기술성숙도(TRL) 단계"
                                before="신청기술의 기술성숙도(TRL)는"
                                after="단계에 해당한다"
                                defaultValue="3"
                                options={GUIDE_TRL_OPTIONS}
                            />
                        </QuestionItem>
                        <QuestionItem>
                            <QuestionSelect
                                name="guide-technology-type"
                                label="신청기술 유형"
                                before="신청기술은"
                                after="기술이다."
                                options={GUIDE_TECHNOLOGY_TYPE_OPTIONS}
                            />
                        </QuestionItem>
                    </QuestionList>
                    <CodeBlock code={SELECT_ANSWER_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="도움말과 하위 항목"
                    description={
                        <>
                            안내 버튼은 <code>helper</code> 로 넘깁니다.
                            <br />한 문항이 여러 문장으로 갈라지면 <code>QuestionOptionList</code> ·{' '}
                            <code>QuestionOption</code> 으로 묶습니다.
                        </>
                    }
                >
                    <QuestionList>
                        <QuestionItem
                            align="control"
                            helper={
                                <Button variant="text-underline" size="md" className="gap-1">
                                    TRL 확인
                                    <ChevronRight aria-hidden="true" />
                                </Button>
                            }
                        >
                            신청기술의 기술성숙도(TRL)는
                            <Select>
                                <SelectTrigger size="md" aria-label="TRL 단계" className="w-36">
                                    <SelectValue placeholder="선택" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="early">초기 단계</SelectItem>
                                    <SelectItem value="growth">성장 단계</SelectItem>
                                    <SelectItem value="mature">성숙 단계</SelectItem>
                                </SelectContent>
                            </Select>
                            단계에 해당한다.
                        </QuestionItem>
                        <QuestionItem>
                            <QuestionOptionList>
                                <QuestionOption control={<Checkbox aria-label="9번 첫 번째 항목 선택" />}>
                                    신청기술은 동사가 지식재산권을 등록한 기술
                                </QuestionOption>
                                <QuestionOption control={<Checkbox aria-label="9번 두 번째 항목 선택" />}>
                                    또는 정부 R&amp;D 과제를 수행한(중인) 기술에 해당한다.
                                </QuestionOption>
                            </QuestionOptionList>
                        </QuestionItem>
                    </QuestionList>
                    <CodeBlock code={OPTION_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="문항 아래 추가 영역"
                    description={
                        <>
                            <code>below</code> 는 체크박스 · 본문 아래에서 문항 전체 너비를 씁니다.
                            <br />
                            조건에 따라 나타나는 선택 칩 등을 둘 때 씁니다.
                        </>
                    }
                >
                    <CodeBlock code={BELOW_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="그룹 헤더와 분기 문항"
                    description={
                        <>
                            문항 묶음의 안내는 목록 위에{' '}
                            <Link href="/component-guide/question-group-header" className={LINK_CLASS}>
                                QuestionGroupHeader
                            </Link>{' '}
                            로 둡니다.
                            <br />
                            안내 아래 ChipRadio 선택을 두고, 선택에 따라 보여 줄 문항을 QuestionList 로 잇습니다.
                        </>
                    }
                >
                    <div className="flex flex-col gap-6">
                        <QuestionGroupHeader>
                            <QuestionGroupHeaderTitle id="guide-question-branch-title">
                                신청기술의 기술 구분을 선택해 주세요.
                            </QuestionGroupHeaderTitle>
                            <QuestionGroupHeaderDescription>
                                선택에 따라 아래 기술의 차별성 문항이 분기 노출됩니다
                            </QuestionGroupHeaderDescription>
                        </QuestionGroupHeader>
                        <ChipRadioGroup aria-labelledby="guide-question-branch-title" defaultValue="expert">
                            <ChipRadio size="md" value="expert">
                                전문기술 (R&amp;D·지식재산권·기술성숙도(TRL) 기반)
                            </ChipRadio>
                            <ChipRadio size="md" value="skilled">
                                숙련기술 (생산·품질 등 숙련 노하우 기반)
                            </ChipRadio>
                        </ChipRadioGroup>
                        <QuestionList>
                            <QuestionItem align="control">
                                신청기술의 기술성숙도(TRL)는
                                <Select>
                                    <SelectTrigger size="md" aria-label="TRL 단계 선택" className="w-36">
                                        <SelectValue placeholder="선택" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="early">초기 단계</SelectItem>
                                        <SelectItem value="growth">성장 단계</SelectItem>
                                        <SelectItem value="mature">성숙 단계</SelectItem>
                                    </SelectContent>
                                </Select>
                                단계에 해당한다.
                            </QuestionItem>
                        </QuestionList>
                    </div>
                    <CodeBlock code={BRANCH_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    QuestionList 는 값을 갖지 않습니다.
                    <br />
                    안에 넣은 각 입력에 <code>name</code> · <code>value</code> 를 주면 그 값이 제출됩니다.
                </>
            }
        >
            <QuestionListFormDemo />
            <CodeBlock code={FORM_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="문항이 문장으로 되어 있는지로 구분합니다.">
            <Table
                caption="QuestionList · ConsentList · Checkbox 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    QuestionSelect 는 <code>@/components/composite/question-select</code> 에서 가져옵니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="QuestionList · QuestionSelect Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default QuestionListGuidePage
