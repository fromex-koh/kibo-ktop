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
import {Field, FieldLabel} from '@/components/ui/field'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'

export const metadata: Metadata = {title: 'Label'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const BASIC_CODE = `import {Label} from '@/components/ui/label'

<div className="flex max-w-90 flex-col gap-2">
  <Label htmlFor="email" className="font-bold text-foreground">
    이메일
  </Label>
  <Input id="email" name="email" type="email" placeholder="이메일을 입력하세요" />
</div>`

const DISABLED_CODE = `{/* 컨트롤이 앞에 오고 peer 를 가져야 한다 */}
<div className="flex items-center gap-2">
  <Checkbox id="marketing" disabled className="peer" />
  <Label htmlFor="marketing">마케팅 정보 수신</Label>
</div>`

const CHECKBOX_CODE = `<Field orientation="horizontal" className={cn('w-fit max-w-90', FIELD_FOCUS_RING)}>
  <Checkbox id="terms" name="terms" aria-labelledby="terms-label" />
  <FieldLabel id="terms-label" htmlFor="terms">이용약관에 동의합니다</FieldLabel>
</Field>`

const REQUIRED_CODE = `<Label htmlFor="name" className="gap-1 font-bold text-foreground">
  이름
  <span aria-hidden="true" className="text-error-500">*</span>
  <span className="sr-only"> (필수)</span>
</Label>
<Input id="name" name="name" required placeholder="이름을 입력하세요" />`

const GROUP_TITLE_CODE = `<Label asChild className="text-foreground cursor-auto font-bold">
  <span id="own-workplace-label">자가사업장 보유</span>
</Label>
<RadioGroup aria-labelledby="own-workplace-label">…</RadioGroup>`

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'how', header: '지정 방법', align: 'start', wrap: true},
    {key: 'result', header: '표시', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {
        key: 'default',
        cells: [
            '기본',
            '-',
            '라벨 글자색(text-label-foreground) · 보통 굵기 · 16px. 누르면 연결된 컨트롤로 이어집니다.',
        ],
    },
    {
        key: 'peer-disabled',
        cells: ['비활성(형제)', '바로 앞 컨트롤에 disabled + peer', '글자색 text-disabled, 커서 not-allowed'],
    },
    {
        key: 'group-disabled',
        cells: [
            '비활성(부모)',
            '부모에 group + data-disabled="true"',
            '글자색 text-disabled, 클릭 막힘(pointer-events-none)',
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
            'label · required 를 넘기면 라벨과 필수 표시가 함께 그려집니다. 대부분의 입력은 이것을 씁니다.',
        ],
    },
    {
        key: 'field',
        cells: [
            '설명 · 오류를 직접 조합하는 필드',
            <Link key="component" href="/component-guide/field-label" className={LINK_CLASS}>
                FieldLabel
            </Link>,
            'ui/field 의 Field 안에서 FieldDescription · FieldError 와 함께 씁니다.',
        ],
    },
    {
        key: 'standalone',
        cells: [
            '라벨만 따로 필요한 자리',
            <code key="component">Label</code>,
            '라디오 옵션 글자, 묶음 제목처럼 Field 틀 없이 라벨만 둘 때 씁니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    ['Label', 'htmlFor', '연결할 컨트롤의 id. 라벨 클릭 · 접근 가능한 이름을 잇는다', '-', 'string'],
    ['Label', 'asChild', 'label 대신 자식 요소에 라벨 스타일을 입힌다', 'false', 'boolean'],
    ['Label', 'children', '라벨 문구 · 필수 표시 등 인라인 콘텐츠', '-', 'ReactNode'],
    ['Label', 'className', '굵기 · 색 · 간격 덧붙임', 'undefined', 'string'],
] as const

const LabelGuidePage = () => (
    <GuidePageShell
        title="Label"
        description="폼 컨트롤의 이름을 보여 주고, 누르면 그 컨트롤로 이어 주는 라벨입니다."
        related={[
            '/component-guide/field-label',
            '/component-guide/form-fields',
            '/component-guide/checkbox',
            '/component-guide/radio',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>htmlFor</code> 와 컨트롤의 <code>id</code> 를 같은 값으로 둡니다.
                    <br />
                    기본은 보통 굵기 · 라벨 글자색입니다. 입력 필드 제목은 <code>font-bold text-foreground</code> 를
                    더합니다.
                </>
            }
        >
            <div className="flex max-w-90 flex-col gap-2">
                <Label htmlFor="label-email" className="text-foreground font-bold">
                    이메일
                </Label>
                <Input id="label-email" name="email" type="email" placeholder="이메일을 입력하세요" />
            </div>
            <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    Label 은 스스로 상태를 받지 않습니다.
                    <br />
                    컨트롤(<code>peer</code>)이나 부모(<code>group</code>)의 비활성을 따라 흐려집니다.
                </>
            }
        >
            <Table caption="Label 상태 처리 기준" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="비활성"
                    description={
                        <>
                            컨트롤에 <code>disabled</code> 와 <code>peer</code> 를 주고, Label 을 그 뒤에 둡니다.
                        </>
                    }
                >
                    <div className="flex items-center gap-2">
                        <Checkbox id="label-marketing" disabled className="peer" />
                        <Label htmlFor="label-marketing">마케팅 정보 수신</Label>
                    </div>
                    <CodeBlock code={DISABLED_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="조합 예시" description="체크박스 · 라디오 옆의 라벨은 기본 굵기를 유지합니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="선택형 컨트롤"
                    description={
                        <>
                            Field 안에서는 <code>FieldLabel</code> 을 씁니다.
                            <br />
                            가로 배치는 <code>FIELD_FOCUS_RING</code> 으로 컨트롤과 라벨을 함께 감쌉니다.
                        </>
                    }
                >
                    <Field orientation="horizontal" className={cn('w-fit max-w-90', FIELD_FOCUS_RING)}>
                        <Checkbox id="label-terms" name="terms" defaultChecked aria-labelledby="label-terms-label" />
                        <FieldLabel id="label-terms-label" htmlFor="label-terms">
                            이용약관에 동의합니다
                        </FieldLabel>
                    </Field>
                    <CodeBlock code={CHECKBOX_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="필수 입력"
                    description={
                        <>
                            별표는 숨기고 스크린리더용 “(필수)” 를 함께 둡니다.
                            <br />
                            Field(form-fields)를 쓰면 <code>required</code> 하나로 같은 표시가 그려집니다.
                        </>
                    }
                >
                    <div className="flex max-w-90 flex-col gap-2">
                        <Label htmlFor="label-name" className="text-foreground gap-1 font-bold">
                            이름
                            <span aria-hidden="true" className="text-error-500">
                                *
                            </span>
                            <span className="sr-only"> (필수)</span>
                        </Label>
                        <Input id="label-name" name="name" required placeholder="이름을 입력하세요" />
                    </div>
                    <CodeBlock code={REQUIRED_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="묶음 제목"
                    description={
                        <>
                            라디오 묶음처럼 연결할 컨트롤이 하나가 아니면 <code>asChild</code> 로 <code>span</code> 에
                            라벨 스타일만 입힙니다.
                            <br />
                            묶음은 <code>aria-labelledby</code> 로 그 <code>id</code> 를 가리킵니다.
                        </>
                    }
                >
                    <CodeBlock code={GROUP_TITLE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="컴포넌트 선택"
            description={
                <>
                    Label 을 직접 쓰는 자리는 많지 않습니다.
                    <br />
                    입력 필드는 먼저 Field(form-fields)로 표현할 수 있는지 봅니다.
                </>
            }
        >
            <Table caption="Field · FieldLabel · Label 사용 기준" columns={USAGE_COLUMNS} rows={USAGE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList
                items={[
                    <>
                        실제 <code>label</code> 요소를 그립니다. <code>htmlFor</code> 를 컨트롤 <code>id</code> 와
                        맞추면 이름으로 읽히고, 라벨을 눌러도 컨트롤로 이어집니다[7.4.1].
                    </>,
                    <>
                        <code>placeholder</code> 는 라벨을 대신하지 못합니다. 입력 칸마다 보이는 라벨을 둡니다[7.4.1].
                    </>,
                    <>
                        필수 별표는 <code>aria-hidden=&quot;true&quot;</code> 로 숨기고 <code>sr-only</code>{' '}
                        &quot;(필수)&quot; 를 함께 둡니다. 색만으로 필수를 알리지 않습니다[5.3.1].
                    </>,
                    <>
                        묶음 제목은 묶음(<code>RadioGroup</code> 등)이 <code>aria-labelledby</code> 로 가리켜야 이름으로
                        읽힙니다[7.4.1].
                    </>,
                ]}
            />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    Radix Label 의 props 와 표준 <code>label</code> 속성을 그대로 받습니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="Label Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default LabelGuidePage
