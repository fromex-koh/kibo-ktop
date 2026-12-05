// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {cn} from '@/lib/utils'
import {FIELD_FOCUS_RING} from '@/constants/form'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Checkbox} from '@/components/ui/checkbox'
import {Field, FieldDescription, FieldError, FieldLabel} from '@/components/ui/field'
import {Input} from '@/components/ui/input'

export const metadata: Metadata = {title: 'FieldLabel'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const BASIC_CODE = `import {Field, FieldDescription, FieldLabel} from '@/components/ui/field'

<Field className="max-w-90">
  <FieldLabel htmlFor="company-name" className="font-bold text-foreground">
    기업명
  </FieldLabel>
  <Input
    id="company-name"
    name="companyName"
    placeholder="기업명을 입력하세요"
    aria-describedby="company-name-description"
  />
  <FieldDescription id="company-name-description">
    사업자등록증에 표시된 기업명을 입력해 주세요.
  </FieldDescription>
</Field>`

const INVALID_CODE = `<Field data-invalid className="max-w-90">
  <FieldLabel htmlFor="manager-name" className="gap-1 font-bold text-foreground">
    담당자명
    <span aria-hidden="true" className="text-error-500">*</span>
    <span className="sr-only"> (필수)</span>
  </FieldLabel>
  <Input
    id="manager-name"
    name="managerName"
    required
    aria-invalid="true"
    aria-describedby="manager-name-error"
    placeholder="담당자명을 입력하세요"
  />
  <FieldError id="manager-name-error">담당자명을 입력해 주세요.</FieldError>
</Field>`

const DISABLED_CODE = `<Field data-disabled="true" className="max-w-90">
  <FieldLabel htmlFor="reception-agency" className="font-bold text-foreground">
    접수 기관
  </FieldLabel>
  <Input
    id="reception-agency"
    name="receptionAgency"
    value="기술보증기금"
    disabled
    readOnly
  />
</Field>`

const HORIZONTAL_CODE = `<Field orientation="horizontal" className={cn('w-fit max-w-90', FIELD_FOCUS_RING)}>
  <Checkbox id="terms" name="terms" aria-labelledby="terms-label" />
  <FieldLabel id="terms-label" htmlFor="terms">
    이용약관에 동의합니다
  </FieldLabel>
</Field>`

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'how', header: '지정 방법', align: 'start', wrap: true},
    {key: 'result', header: '라벨 표시', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {
        key: 'invalid',
        cells: [
            '오류',
            'Field 에 data-invalid, 컨트롤에 aria-invalid',
            '라벨 색은 그대로입니다. 칸 테두리 · 면과 FieldError 문구로 알립니다.',
        ],
    },
    {
        key: 'disabled',
        cells: ['비활성', 'Field 에 data-disabled="true", 컨트롤에 disabled', '라벨이 50% 불투명도로 흐려집니다.'],
    },
] as const

const LAYOUT_COLUMNS = [
    {key: 'control', header: '컨트롤', align: 'start', rowHeader: true},
    {key: 'orientation', header: 'Field 배치', align: 'start'},
    {key: 'focus', header: '포커스링', align: 'start', wrap: true},
] as const

const LAYOUT_ROWS = [
    {
        key: 'text-field',
        cells: [
            'Input · Select · Combobox · Textarea',
            <code key="orientation">vertical (기본)</code>,
            '라벨을 뺀 입력 영역에만 표시합니다. 라벨 아래 8px 이 더해집니다.',
        ],
    },
    {
        key: 'choice',
        cells: [
            'Checkbox · Radio · Switch',
            <code key="orientation">horizontal</code>,
            'FIELD_FOCUS_RING 으로 컨트롤과 라벨을 함께 감쌉니다.',
        ],
    },
] as const

const USAGE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const USAGE_ROWS = [
    {
        key: 'form-field',
        cells: [
            '서비스 화면의 일반 폼 필드',
            <Link key="component" href="/component-guide/form-fields" className={LINK_CLASS}>
                Field (form-fields)
            </Link>,
            'label · required 를 넘기면 라벨 · 필수 표시가 함께 그려집니다.',
        ],
    },
    {
        key: 'field-label',
        cells: [
            '설명 · 오류를 직접 조합하는 필드',
            <code key="component">FieldLabel</code>,
            'ui/field 의 Field 안에서 FieldDescription · FieldError 와 함께 씁니다.',
        ],
    },
    {
        key: 'label',
        cells: [
            'Field 틀 없이 라벨만',
            <Link key="component" href="/component-guide/label" className={LINK_CLASS}>
                Label
            </Link>,
            '묶음 제목 · 단독 라벨처럼 Field 레이아웃이 필요 없을 때 씁니다.',
        ],
    },
    {
        key: 'selectable-card',
        cells: [
            '카드 모양의 선택 항목',
            <Link key="component" href="/component-guide/selectable-card" className={LINK_CLASS}>
                SelectableCard
            </Link>,
            'FieldLabel 로 카드를 직접 만들지 않고 이 컴포넌트를 씁니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    ['FieldLabel', 'htmlFor', '연결할 컨트롤의 id', '-', 'string'],
    ['FieldLabel', 'asChild', 'label 대신 자식 요소에 라벨 스타일을 입힌다', 'false', 'boolean'],
    ['FieldLabel', 'children', '라벨 문구 · 필수 표시 등 인라인 콘텐츠', '-', 'ReactNode'],
    ['FieldLabel', 'className', '굵기 · 색 · 간격 덧붙임', 'undefined', 'string'],
] as const

const FieldLabelGuidePage = () => (
    <GuidePageShell
        title="FieldLabel"
        description="Field 안에서 설명 · 오류 · 비활성 상태와 함께 쓰는 Label 확장 컴포넌트입니다."
        related={[
            '/component-guide/label',
            '/component-guide/form-fields',
            '/component-guide/input',
            '/component-guide/checkbox',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>htmlFor</code> 와 컨트롤의 <code>id</code> 를 같게 두고, 설명은 컨트롤의{' '}
                    <code>aria-describedby</code> 로 잇습니다.
                    <br />
                    기본은 보통 굵기라 입력 필드 제목에는 <code>font-bold text-foreground</code> 를 더합니다.
                </>
            }
        >
            <Field className="max-w-90">
                <FieldLabel htmlFor="field-label-company" className="text-foreground font-bold">
                    기업명
                </FieldLabel>
                <Input
                    id="field-label-company"
                    name="companyName"
                    placeholder="기업명을 입력하세요"
                    aria-describedby="field-label-company-description"
                />
                <FieldDescription id="field-label-company-description">
                    사업자등록증에 표시된 기업명을 입력해 주세요.
                </FieldDescription>
            </Field>
            <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    상태는 Field 와 컨트롤에 함께 지정합니다.
                    <br />
                    한쪽만 주면 시각 표현과 접근성 정보가 어긋납니다.
                </>
            }
        >
            <Table caption="FieldLabel 상태 처리 기준" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="오류"
                    description={
                        <>
                            <code>FieldError</code> 의 <code>id</code> 를 컨트롤의 <code>aria-describedby</code> 로
                            잇습니다.
                            <br />
                            필수 표시(<code>*</code>)는 자동으로 그려지지 않아 직접 넣습니다.
                        </>
                    }
                >
                    <Field data-invalid className="max-w-90">
                        <FieldLabel htmlFor="field-label-manager" className="text-foreground gap-1 font-bold">
                            담당자명
                            <span aria-hidden="true" className="text-error-500">
                                *
                            </span>
                            <span className="sr-only"> (필수)</span>
                        </FieldLabel>
                        <Input
                            id="field-label-manager"
                            name="managerName"
                            required
                            aria-invalid="true"
                            aria-describedby="field-label-manager-error"
                            placeholder="담당자명을 입력하세요"
                        />
                        <FieldError id="field-label-manager-error">담당자명을 입력해 주세요.</FieldError>
                    </Field>
                    <CodeBlock code={INVALID_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock title="비활성">
                    <Field data-disabled="true" className="max-w-90">
                        <FieldLabel htmlFor="field-label-disabled" className="text-foreground font-bold">
                            접수 기관
                        </FieldLabel>
                        <Input
                            id="field-label-disabled"
                            name="receptionAgency"
                            value="기술보증기금"
                            disabled
                            readOnly
                        />
                    </Field>
                    <CodeBlock code={DISABLED_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    컨트롤 유형에 따라 Field 의 <code>orientation</code> 과 포커스링 범위를 고릅니다.
                </>
            }
        >
            <Table
                caption="컨트롤 유형별 Field 배치와 포커스링"
                columns={LAYOUT_COLUMNS}
                rows={LAYOUT_ROWS}
                size="md"
            />
            <GuideSubBlockGroup>
                <GuideSubBlock title="선택형 컨트롤 (가로 배치)">
                    <Field orientation="horizontal" className={cn('w-fit max-w-90', FIELD_FOCUS_RING)}>
                        <Checkbox
                            id="field-label-terms"
                            name="terms"
                            defaultChecked
                            aria-labelledby="field-label-terms-label"
                        />
                        <FieldLabel id="field-label-terms-label" htmlFor="field-label-terms">
                            이용약관에 동의합니다
                        </FieldLabel>
                    </Field>
                    <CodeBlock code={HORIZONTAL_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="대부분의 폼 필드는 Field(form-fields)로 먼저 표현합니다.">
            <Table
                caption="Field · FieldLabel · Label · SelectableCard 사용 기준"
                columns={USAGE_COLUMNS}
                rows={USAGE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList
                items={[
                    <>
                        모든 입력은 <code>htmlFor</code>↔<code>id</code> 로 라벨을 잇습니다. 체크박스처럼 라벨을 따로
                        읽혀야 하면 <code>aria-labelledby</code> 를 함께 둡니다[7.4.1].
                    </>,
                    <>
                        오류는 <code>aria-invalid</code> + <code>aria-describedby</code> 로 잇습니다.{' '}
                        <code>FieldError</code> 는 <code>role=&quot;alert&quot;</code> 로 바로 읽힙니다[7.4.2].
                    </>,
                    <>
                        필수 별표는 <code>aria-hidden</code> 으로 숨기고 <code>sr-only</code> “(필수)” 를 함께 둡니다.
                        오류는 색 외에 메시지로도 알립니다[5.3.1].
                    </>,
                    <>
                        가로 배치는 <code>FIELD_FOCUS_RING</code> 으로 컨트롤과 라벨을 함께 감싸 포커스를
                        표시합니다[6.1.2].
                    </>,
                ]}
            />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <Link href="/component-guide/label" className={LINK_CLASS}>
                        Label
                    </Link>{' '}
                    props 를 그대로 받습니다.
                    <br />
                    세로 Field 안에서는 아래 여백 8px, 비활성 Field 안에서는 흐림이 자동으로 더해집니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="FieldLabel Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default FieldLabelGuidePage
