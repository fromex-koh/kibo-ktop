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
    Field,
    FieldGrid,
    FieldRow3,
    LockedField,
    LookupField,
    RequiredFieldsNotice,
} from '@/components/composite/form-fields'
import {Input} from '@/components/ui/input'

export const metadata: Metadata = {title: 'Field'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {Field, FieldGrid, RequiredFieldsNotice} from '@/components/composite/form-fields'
import {Input} from '@/components/ui/input'

{/* 카드 제목 아래 안내 — FormCard 의 subtitle 에 둔다 */}
<FormCard title="기업 정보" subtitle={<RequiredFieldsNotice />}>
  {/* Field 의 id 와 컨트롤의 id 를 같게 준다 */}
  <Field id="companyName" label="기업명" required>
    <Input id="companyName" name="companyName" required placeholder="기업명을 입력해 주세요" />
  </Field>

  <FieldGrid>
    <Field id="ceoName" label="대표자명" helper="법인등기부상 이름을 적어 주세요.">
      <Input id="ceoName" name="ceoName" aria-describedby="ceoName-helper" />
    </Field>
    <Field id="foundedAt" label="설립일">…</Field>
  </FieldGrid>
</FormCard>`

const LAYOUT_CODE = `{/* 두 칸씩 — md 이상 2열 */}
<FieldGrid>
  <Field id="ceoName" label="대표자명">…</Field>
  <Field id="foundedAt" label="설립일">…</Field>
</FieldGrid>

{/* 세 칸씩 — md 이상 3열 */}
<FieldRow3>
  <Field id="sameIndustry" label="동업종 여부">…</Field>
  <Field id="task" label="담당업무">…</Field>
  <Field id="position" label="최종직급">…</Field>
</FieldRow3>

{/* 라벨이 긴 칸이 섞여 태블릿에서 줄이 어긋나면 칸 수만 조정한다 */}
<FieldRow3 className="md:grid-cols-2 xl:grid-cols-3">…</FieldRow3>`

const LOCKED_CODE = `{/* 회원정보에서 채워지는 값 — readOnly 지만 FormData 에는 담긴다 */}
<LockedField id="businessNumber" label="사업자번호" value="123-45-67890" />`

const LOOKUP_CODE = `{/* 모달로 값을 받아오는 칸 — 버튼을 모달 트리거로 감싼다 */}
<LookupField
  id="industryCode"
  label="업종코드"
  placeholder="업종코드를 조회해 주세요"
  action="업종코드 조회"
  readOnly
  wrapAction={(button) => <IndustryCodeDialog>{button}</IndustryCodeDialog>}
/>

{/* 그 자리에서 확인하는 칸(중복확인 등) + 형식 검사 */}
<LookupField
  id="loginId"
  label="아이디"
  placeholder="아이디를 입력해 주세요"
  action="중복확인"
  pattern="[a-z0-9]{4,12}"
  patternMessage="영문 소문자 · 숫자 4~12자로 입력해 주세요."
  onAction={checkDuplicate}
  actionPending={isChecking}
  actionPendingLabel="확인 중"
/>`

const ERROR_CODE = `{/* 입력하는 순간 아는 오류 — error 를 넘기고, 컨트롤에 aria-* 를 직접 단다 */}
<Field id="foundedAt" label="설립일" error={isFuture ? '오늘 이후 날짜는 고를 수 없습니다.' : undefined}>
  <DatePicker
    id="foundedAt"
    name="foundedAt"
    aria-invalid={isFuture || undefined}
    aria-describedby={isFuture ? 'foundedAt-error' : undefined}
  />
</Field>`

const DATA_CODE = `import {FormValuesProvider, Input} from '@/components/composite/form-values'
import {Field} from '@/components/composite/form-fields'

{/* 제출 검사 메시지는 FormValues 가 id 별로 담는다.
    Field 는 error 가 없으면 그 메시지를 id 로 찾아 칸 밑에 그린다. */}
<FormValuesProvider>
  <Field id="email" label="이메일" required>
    {/* form-values 의 입력은 메시지가 있으면 aria-invalid · aria-describedby 를 스스로 단다 */}
    <Input id="email" name="email" type="email" required />
  </Field>
</FormValuesProvider>`

const PART_COLUMNS = [
    {key: 'part', header: '조각', align: 'start', rowHeader: true},
    {key: 'use', header: '쓰는 곳', align: 'start', wrap: true},
] as const

const PART_ROWS = [
    {
        key: 'field',
        cells: [<code key="part">Field</code>, '라벨 + 컨트롤 한 칸. 도움말 · 오류 메시지 자리를 갖습니다.'],
    },
    {key: 'grid', cells: [<code key="part">FieldGrid</code>, '한 줄에 두 칸(md 이상).']},
    {key: 'row3', cells: [<code key="part">FieldRow3</code>, '한 줄에 세 칸(md 이상).']},
    {key: 'locked', cells: [<code key="part">LockedField</code>, '회원정보 등에서 자동으로 채워지는 읽기전용 칸.']},
    {key: 'lookup', cells: [<code key="part">LookupField</code>, '조회 · 검색 · 중복확인 버튼이 붙는 칸.']},
    {
        key: 'label',
        cells: [<code key="part">FieldLabel</code>, 'Field 로 감쌀 수 없는 칸에 라벨만 따로 둘 때(필수 표시 포함).'],
    },
    {
        key: 'notice',
        cells: [<code key="part">RequiredFieldsNotice</code>, '카드 제목 아래에 두는 "* 표시 항목은 필수" 안내.'],
    },
] as const

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'prop', header: '지정 방법', align: 'start'},
    {key: 'behavior', header: '동작', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {
        key: 'required',
        cells: [
            '필수',
            <code key="prop">required</code>,
            'Field 는 라벨에 * 만 붙입니다. 컨트롤의 required 는 따로 줍니다. LockedField · LookupField 는 둘 다 켭니다.',
        ],
    },
    {
        key: 'helper',
        cells: [
            '도움말',
            <code key="prop">helper</code>,
            <>
                칸 아래에 <code>{'{id}-helper'}</code> 로 나옵니다. 컨트롤의 <code>aria-describedby</code> 는 사용처에서
                겁니다(LookupField 는 스스로 겁니다).
            </>,
        ],
    },
    {
        key: 'error',
        cells: [
            '오류(직접)',
            <code key="prop">error</code>,
            <>
                칸 아래에 <code>{'{id}-error'}</code> 로 나옵니다. 컨트롤의 <code>aria-invalid</code> ·{' '}
                <code>aria-describedby</code> 는 사용처에서 겁니다.
            </>,
        ],
    },
    {
        key: 'submit-error',
        cells: [
            '오류(제출 검사)',
            'FormValues 메시지',
            <>
                <code>error</code> 가 없으면 FormValues 가 담은 메시지를 id 로 찾아 씁니다. form-values 입력이{' '}
                <code>aria-*</code> 를 스스로 겁니다.
            </>,
        ],
    },
    {
        key: 'pending',
        cells: [
            '확인 중(LookupField)',
            <code key="prop">actionPending</code>,
            '버튼에 회전 아이콘이 붙고 비활성이 됩니다. 글자는 actionPendingLabel 로 바꿀 수 있습니다.',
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
        key: 'field',
        cells: ['폼 카드 안의 입력 한 칸', <code key="c">Field</code>, '라벨 · 메시지 · 간격을 한 번에 맞춥니다.'],
    },
    {
        key: 'locked',
        cells: ['자동으로 채워져 고칠 수 없는 값', <code key="c">LockedField</code>, '값은 제출에 포함됩니다.'],
    },
    {
        key: 'lookup',
        cells: ['버튼으로 값을 받거나 확인하는 칸', <code key="c">LookupField</code>, '조회 · 검색 · 중복확인.'],
    },
    {
        key: 'email',
        cells: [
            '이메일 주소',
            <Link key="c" href="/component-guide/email-field" className={LINK_CLASS}>
                EmailField
            </Link>,
            '아이디 · 도메인을 나눠 받고 합친 주소 하나를 보냅니다. Field 로 감싸지 않습니다.',
        ],
    },
    {
        key: 'field-label',
        cells: [
            'Field 밖의 단독 컨트롤',
            <Link key="c" href="/component-guide/field-label" className={LINK_CLASS}>
                FieldLabel(ui)
            </Link>,
            '라벨 · 메시지를 직접 조립합니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    ['Field', 'id', '라벨 · 메시지와 컨트롤을 잇는 id. 자식 컨트롤에 같은 id 를 줍니다.', '-', 'string'],
    ['Field', 'label', '칸 위 라벨.', '-', 'string'],
    ['Field', 'required', '라벨에 필수 표시(*)를 붙입니다. 컨트롤의 required 는 따로 줍니다.', 'undefined', 'boolean'],
    ['Field', 'helper', '칸 아래 도움말. id 는 {id}-helper.', 'undefined', 'string'],
    [
        'Field',
        'error',
        '직접 넘기는 오류 문구. 없으면 FormValues 의 제출 메시지를 id 로 찾아 씁니다. id 는 {id}-error.',
        'undefined',
        'string',
    ],
    ['Field', 'className', '이 칸에만 주는 배치 조정.', 'undefined', 'string'],
    ['Field', 'children', '감쌀 컨트롤(Input · Select · DatePicker 등).', '-', 'ReactNode'],
    ['LockedField', 'id', 'id 이자 name. 읽기전용이지만 제출에는 포함됩니다.', '-', 'string'],
    ['LockedField', 'label', '라벨.', '-', 'string'],
    ['LockedField', 'value', '채워 넣을 값(defaultValue 로 들어갑니다).', '-', 'string'],
    ['LockedField', 'required', '필수 표시와 컨트롤의 required 를 함께 켭니다.', 'undefined', 'boolean'],
    ['LockedField', 'autoComplete', '브라우저 자동완성 힌트.', "'off'", 'string'],
    ['LookupField', 'id', 'id 이자 기본 name.', '-', 'string'],
    ['LookupField', 'name', 'id 와 다른 이름으로 제출할 때만 줍니다.', 'id', 'string'],
    ['LookupField', 'label', '라벨.', '-', 'string'],
    ['LookupField', 'placeholder', '입력 안내 문구.', '-', 'string'],
    ['LookupField', 'action', '오른쪽 버튼 글자(조회 · 검색 · 중복확인 등).', '-', 'string'],
    ['LookupField', 'required', '필수 표시와 컨트롤의 required 를 함께 켭니다.', 'undefined', 'boolean'],
    ['LookupField', 'readOnly', '버튼으로만 채우는 칸이면 켭니다.', 'undefined', 'boolean'],
    ['LookupField', 'helper', '칸 아래 도움말. 입력과 aria-describedby 로 이어집니다.', 'undefined', 'string'],
    ['LookupField', 'pattern', '값의 형식(HTML pattern).', 'undefined', 'string'],
    [
        'LookupField',
        'patternMessage',
        '형식이 어긋났을 때 칸 밑에 띄울 안내. 칸을 벗어날 때 검사하고, FormTabs 제출 검사도 이 문구를 씁니다.',
        'undefined',
        'string',
    ],
    [
        'LookupField',
        'wrapAction',
        '버튼을 감싸 모달 트리거로 만들 때 씁니다. 감싼 결과를 돌려줍니다.',
        'undefined',
        '(button: ReactNode) => ReactNode',
    ],
    ['LookupField', 'onAction', '모달 없이 그 자리에서 확인할 때의 버튼 동작(중복확인 등).', 'undefined', '() => void'],
    [
        'LookupField',
        'actionPending',
        '확인 중 표시. 버튼이 진행 표시로 바뀌고 다시 눌리지 않습니다.',
        'undefined',
        'boolean',
    ],
    ['LookupField', 'actionPendingLabel', '확인 중에 버튼에 보일 글자.', 'action 과 같음', 'string'],
    ['LookupField', 'className', '이 칸에만 주는 배치 조정.', 'undefined', 'string'],
    ['FieldLabel', 'htmlFor', '연결할 컨트롤의 id 입니다.', '-', 'string'],
    ['FieldLabel', 'required', '필수 표시(*)와 스크린리더용 "(필수)" 문구를 붙입니다.', 'undefined', 'boolean'],
    ['FieldLabel', 'children', '라벨 글자입니다.', '-', 'string'],
    ['FieldGrid', 'children', '한 줄에 두 칸(md 이상). 칸 사이 · 줄 사이 간격은 24px.', '-', 'ReactNode'],
    ['FieldRow3', 'children', '한 줄에 세 칸(md 이상). 간격은 24px.', '-', 'ReactNode'],
    ['FieldRow3', 'className', '라벨이 긴 칸이 섞여 줄이 어긋날 때만 칸 수를 조정합니다.', 'undefined', 'string'],
] as const

const FormFieldsGuidePage = () => (
    <GuidePageShell
        title="Field"
        description="라벨 · 컨트롤 · 메시지를 한 칸으로 묶는 폼의 기본 조각입니다."
        related={[
            '/component-guide/form-card',
            '/component-guide/field-label',
            '/component-guide/input',
            '/component-guide/email-field',
            '/component-guide/form-tabs',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>Field</code> 의 <code>id</code> 와 자식 컨트롤의 <code>id</code> 를 같게 줍니다.
                    <br />
                    라벨 아래 · 입력 아래 간격과 메시지 표시는 Field 가 맡습니다.
                </>
            }
        >
            <div className="flex flex-col gap-6">
                {/* 안내는 별표와 문장이 한 줄이어야 한다 — 세로 묶음의 자식으로 바로 두면 둘이 다른 줄로 갈라진다. */}
                <p className="typo-body-l-regular text-label-foreground">
                    <RequiredFieldsNotice />
                </p>
                <Field id="guide-company-name" label="기업명" required>
                    <Input
                        id="guide-company-name"
                        name="guide-company-name"
                        required
                        placeholder="기업명을 입력해 주세요"
                    />
                </Field>
                <FieldGrid>
                    <Field id="guide-ceo" label="대표자명" helper="법인등기부상 이름을 적어 주세요.">
                        <Input
                            id="guide-ceo"
                            name="guide-ceo"
                            placeholder="대표자명"
                            aria-describedby="guide-ceo-helper"
                        />
                    </Field>
                    <Field id="guide-email" label="이메일" error="올바른 이메일을 입력해 주세요.">
                        <Input
                            id="guide-email"
                            name="guide-email"
                            placeholder="example@email.com"
                            aria-invalid
                            aria-describedby="guide-email-error"
                        />
                    </Field>
                </FieldGrid>
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <Table caption="Field 조각과 쓰는 곳" columns={PART_COLUMNS} rows={PART_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="변형" description="칸을 놓는 배치와, 값을 채우는 방식에 따라 조각을 고릅니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="배치 — FieldGrid · FieldRow3"
                    description="모바일은 한 줄에 한 칸, md 이상에서 두 칸 · 세 칸이 됩니다. 칸 사이 · 줄 사이는 24px 입니다."
                >
                    <FieldRow3>
                        <Field id="guide-task" label="담당업무">
                            <Input id="guide-task" name="guide-task" placeholder="담당업무" />
                        </Field>
                        <Field id="guide-position" label="최종직급">
                            <Input id="guide-position" name="guide-position" placeholder="최종직급" />
                        </Field>
                        <Field id="guide-period" label="근무기간">
                            <Input id="guide-period" name="guide-period" placeholder="근무기간" />
                        </Field>
                    </FieldRow3>
                    <CodeBlock code={LAYOUT_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="잠긴 칸 — LockedField"
                    description="자동으로 채워지는 값을 읽기전용으로 보여 줍니다. disabled 가 아니라 값이 제출됩니다."
                >
                    <LockedField id="guide-business-number" label="사업자번호" value="123-45-67890" />
                    <CodeBlock code={LOCKED_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="조회 칸 — LookupField"
                    description={
                        <>
                            버튼이 모달을 열면 <code>wrapAction</code>, 그 자리에서 확인하면 <code>onAction</code> 을
                            씁니다.
                        </>
                    }
                >
                    <LookupField
                        id="guide-industry-code"
                        label="업종코드"
                        placeholder="업종코드를 조회해 주세요"
                        action="업종코드 조회"
                        readOnly
                    />
                    <CodeBlock code={LOOKUP_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    메시지는 오류가 먼저, 도움말이 그 아래에 놓입니다.
                    <br />
                    <code>error</code> 를 직접 넘기면 제출 검사 메시지보다 우선합니다.
                </>
            }
        >
            <Table caption="Field 상태와 지정 방법" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
            <CodeBlock code={ERROR_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    제출 검사는 <code>FormValuesProvider</code> 가 맡습니다. 컨트롤은 form-values 의 입력을 쓰면 오류
                    연결까지 끝납니다.
                    <br />
                    LockedField 는 <code>id</code>, LookupField 는 <code>name ?? id</code> 로 제출됩니다.
                </>
            }
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="칸의 값을 어떻게 채우는지로 고릅니다.">
            <Table caption="Field 계열 선택 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList
                items={[
                    <>
                        라벨은 <code>htmlFor</code> 로 컨트롤의 <code>id</code> 와 이어집니다. 자식 컨트롤에 같은 id 를
                        반드시 줍니다[7.4.1].
                    </>,
                    <>
                        도움말 · 직접 넘긴 오류는 Field 가 연결해 주지 않습니다. 컨트롤에 <code>aria-describedby</code>(
                        <code>{'{id}-helper'}</code> · <code>{'{id}-error'}</code>)와 <code>aria-invalid</code> 를 직접
                        겁니다[7.4.2].
                    </>,
                    <>
                        제출 검사 메시지는 form-values 입력이 <code>aria-invalid</code> · <code>aria-describedby</code>{' '}
                        를 스스로 겁니다. 오류 문구는 <code>FieldError</code>(<code>role=&quot;alert&quot;</code>)로
                        알립니다.
                    </>,
                    <>
                        필수 표시 <code>*</code> 는 장식(<code>aria-hidden</code>)이고 스크린리더에는 &quot;(필수)&quot;
                        를 읽어 줍니다. 색만으로 전하지 않도록 <code>RequiredFieldsNotice</code> 를 함께 둡니다[5.3.1].
                    </>,
                    <>
                        <code>LookupField</code> 는 확인 중에 버튼을 비활성으로 두고 <code>aria-busy</code> 를
                        붙입니다[8.2.1].
                    </>,
                ]}
            />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    모두 <code>@/components/composite/form-fields</code> 에서 가져옵니다.
                    <br />
                    <code>RequiredFieldsNotice</code> 는 props 가 없습니다.
                </>
            }
        >
            <PropsTable
                items={PROPS_ITEMS}
                caption="Field · LockedField · LookupField · FieldLabel · FieldGrid · FieldRow3 Props 목록"
            />
        </GuideSection>
    </GuidePageShell>
)

export default FormFieldsGuidePage
