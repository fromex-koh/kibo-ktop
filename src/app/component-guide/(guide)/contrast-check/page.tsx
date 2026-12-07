// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.
// 명도 대비 검사 도구(WAVE · axe 등)를 이 화면에 돌려 컴포넌트 상태별 대비를 한 번에 본다.
// 컴포넌트에 variant · 상태가 늘면 '목록'에도 더한다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {
    ChevronRight,
    CircleAlert,
    CircleCheck,
    Download,
    Info,
    LoaderCircle,
    Lock,
    Search,
    TriangleAlert,
    X,
} from 'lucide-react'
import {Icon} from '@/components/custom/icon'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Table} from '@/components/custom/table'
import {ChipCheckbox, ChipCheckboxGroup, ChipRadio, ChipRadioGroup} from '@/components/composite/chip'
import {Combobox} from '@/components/composite/combobox'
import {Switch} from '@/components/composite/control-switch'
import {DatePicker} from '@/components/composite/date-picker'
import {SearchBar} from '@/components/composite/search-bar'
import {SegmentedControl, SegmentedControlItem} from '@/components/composite/segmented-control'
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/composite/select-field'
import {TextareaCounter} from '@/components/composite/textarea-counter'
import {FIELD_FOCUS_RING} from '@/constants/form'
import {Alert, AlertDescription} from '@/components/ui/alert'
import {Badge} from '@/components/ui/badge'
import {Button} from '@/components/ui/button'
import {Checkbox} from '@/components/ui/checkbox'
import {Field, FieldError, FieldLabel} from '@/components/ui/field'
import {Input} from '@/components/ui/input'
import {InputGroup, InputGroupAddon, InputGroupInput} from '@/components/ui/input-group'
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group'
import {cn} from '@/lib/utils'

export const metadata: Metadata = {title: '명도 대비 확인'}

const BADGE_COLORS = [
    'info',
    'success',
    'warning',
    'error',
    'neutral',
    'navy',
    'secondary-green',
    'secondary-orange',
    'secondary-purple',
] as const

const BUTTON_VARIANTS = [
    'default',
    'secondary',
    'tertiary',
    'outline',
    'ghost',
    'destructive',
    'text',
    'text-underline',
] as const

const INLINE_BUTTON_VARIANTS: readonly string[] = ['text', 'text-underline']

const BUTTON_SIZES = ['xl', 'lg', 'md', 'sm', 'xs'] as const
// 인라인 버튼은 lg~xs 4단만 본다 — xl 은 lg 와 같은 값이라 뺀다.
const INLINE_BUTTON_SIZES = ['lg', 'md', 'sm', 'xs'] as const
const ICON_BUTTON_VARIANTS = ['default', 'secondary', 'tertiary', 'ghost', 'plain'] as const
const ICON_BUTTON_SIZES = ['icon-xl', 'icon-lg', 'icon-md', 'icon-sm', 'icon-xs'] as const
const ICON_SIZES = [
    {key: 'icon-xs', className: 'size-icon-xs'},
    {key: 'icon-sm', className: 'size-icon-sm'},
    {key: 'icon-md', className: 'size-icon-md'},
    {key: 'icon-lg', className: 'size-icon-lg'},
    {key: 'icon-xl', className: 'size-icon-xl'},
    {key: 'icon-2xl', className: 'size-icon-2xl'},
] as const

const INPUT_FIELD_CLASS = 'max-w-90 flex w-full flex-col gap-2'
const COMBOBOX_OPTIONS = [
    {value: 'corp', label: '주식회사'},
    {value: 'llc', label: '유한회사'},
    {value: 'lp', label: '합자회사'},
]
const SAMPLE_DATE = new Date(2026, 6, 13)
const ALERT_VARIANTS = [
    {
        color: 'info',
        Icon: Info,
        message: '기업명, 사업자번호, 법인번호는 회원정보 기준으로 자동 입력되며 수정할 수 없습니다.',
    },
    {color: 'success', Icon: CircleCheck, message: '제출이 정상적으로 완료되었습니다.'},
    {
        color: 'warning',
        Icon: TriangleAlert,
        message: '입력한 정보가 저장되지 않았습니다. 저장 후 다음 단계로 이동하세요.',
    },
    {color: 'error', Icon: CircleAlert, message: '사업자번호 형식이 올바르지 않습니다. 다시 확인해 주세요.'},
] as const

const ALERT_STYLES = ['outline', 'solid'] as const

const FruitOptions = () => (
    <>
        <SelectItem value="apple">사과</SelectItem>
        <SelectItem value="banana">바나나</SelectItem>
        <SelectItem value="cherry">체리</SelectItem>
    </>
)

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const CRITERIA_COLUMNS = [
    {key: 'target', header: '대상', align: 'start', rowHeader: true},
    {key: 'ratio', header: '최소 대비', align: 'start'},
    {key: 'example', header: '예', align: 'start', wrap: true},
] as const

const CRITERIA_ROWS = [
    {key: 'text', cells: ['일반 텍스트', '4.5:1', '본문 · 버튼 글자 · placeholder · 비선택 상태 글자']},
    {key: 'large', cells: ['큰 텍스트', '3:1', '24px 이상, 또는 18.66px 이상 굵은 글자']},
    {key: 'ui', cells: ['UI · 의미 있는 그래픽', '3:1', '입력 테두리 · 체크박스 · 포커스 표시 · 아이콘']},
    {key: 'exempt', cells: ['예외', '-', '비활성(disabled) 요소 · 장식용 요소']},
] as const

const RULE_ITEMS = [
    <>
        조작하거나 입력에 필요한 요소는 상태와 관계없이 기준을 지킵니다.
        <br />
        비선택 상태 · placeholder 도 4.5:1 입니다.
    </>,
    <>색은 시맨틱 토큰으로만 씁니다. 대비를 맞추려고 사용처에서 색을 덮어쓰지 않습니다.</>,
    <>라이트 · 다크 둘 다 봅니다. 다크는 토큰 값이 따로라 대비가 다릅니다.</>,
    <>
        목록은 카드 면(<code>bg-card</code>) 위에 둡니다. 실제 화면도 대부분 카드 위에 놓입니다.
    </>,
] as const

const CHANGE_ITEMS = [
    <>
        색은 <code>tokens.json</code> 의 semantic 값을 고치고 <code>yarn tokens</code> 를 실행합니다.
    </>,
    <>
        <code>yarn tokens</code> 는 다크의 핵심 조합(본문 · 링크 · 버튼 · 상태색 · 경계 · 포커스)을 검사합니다.
        <br />
        기준 미달이면 빌드가 멈춥니다.
    </>,
    <>라이트 · 화면별 조합(차트 · 배지 등)은 자동 검사가 없습니다. 이 화면에서 직접 확인합니다.</>,
    <>
        고객사 요청 등으로 기준을 못 맞추면{' '}
        <Link href="/component-guide/accessibility-exceptions" className={LINK_CLASS}>
            접근성 검사 예외사항
        </Link>
        에 적습니다.
    </>,
] as const

const CHECK_ITEMS = [
    <>WAVE · axe DevTools · Lighthouse 로 이 화면을 검사합니다.</>,
    <>라이트 · 다크를 바꿔 한 번씩 검사합니다(오른쪽 위 테마 버튼).</>,
    <>셀렉트 목록 · 달력처럼 열어야 보이는 것은 열어 둔 채 검사합니다.</>,
    <>호버 · 포커스 상태는 도구가 못 잡으므로 키보드 · 마우스로 직접 봅니다.</>,
] as const

const ContrastCheckPage = () => (
    <GuidePageShell
        title="명도 대비 확인"
        description="컴포넌트 상태별 명도 대비를 검사 도구로 한 번에 확인하는 화면입니다."
        related={['/component-guide/semantic-color', '/component-guide/accessibility-exceptions']}
    >
        <GuideSection name="요약" description="KWCAG 2.1 [5.3.3] · [5.3.5] 기준입니다.">
            <Table caption="명도 대비 기준" columns={CRITERIA_COLUMNS} rows={CRITERIA_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="규칙">
            <GuideBulletList items={RULE_ITEMS} />
        </GuideSection>

        <GuideSection name="목록" description="이 섹션에 검사 도구를 돌립니다. 컴포넌트별 상태를 모두 펼쳐 두었습니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock title="Badge">
                    <div className="flex flex-wrap items-center gap-4">
                        {(['solid-pastel', 'outline', 'solid'] as const).flatMap((variant) =>
                            BADGE_COLORS.map((color) => (
                                <Badge key={`${variant}-${color}`} variant={variant} color={color}>
                                    상태
                                </Badge>
                            )),
                        )}
                        <Badge variant="outline" color="primary">
                            선택됨
                        </Badge>
                        <Badge type="number" color="primary">
                            2
                        </Badge>
                        <Badge type="number" color="new">
                            5
                        </Badge>
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="Icon">
                    <div className="flex flex-wrap items-center gap-4">
                        {ICON_SIZES.flatMap((size) => [
                            <Icon
                                key={`${size.key}-outline`}
                                icon={X}
                                className={`${size.className} text-foreground`}
                            />,
                            <Icon key={`${size.key}-solid`} icon={X} variant="solid" className={size.className} />,
                        ])}
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="Button">
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-wrap items-center gap-4">
                            {BUTTON_VARIANTS.map((variant) => (
                                <Button
                                    key={variant}
                                    variant={variant}
                                    size={INLINE_BUTTON_VARIANTS.includes(variant) ? 'lg' : 'md'}
                                >
                                    {variant}
                                </Button>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                            {BUTTON_VARIANTS.map((variant) => (
                                <Button
                                    key={`${variant}-left-icon`}
                                    variant={variant}
                                    size={INLINE_BUTTON_VARIANTS.includes(variant) ? 'lg' : 'md'}
                                >
                                    <Download aria-hidden="true" />
                                    {variant}
                                </Button>
                            ))}
                            {BUTTON_VARIANTS.map((variant) => (
                                <Button
                                    key={`${variant}-right-icon`}
                                    variant={variant}
                                    size={INLINE_BUTTON_VARIANTS.includes(variant) ? 'lg' : 'md'}
                                >
                                    {variant}
                                    <ChevronRight aria-hidden="true" />
                                </Button>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                            {BUTTON_SIZES.flatMap((size) =>
                                (['default', 'secondary', 'tertiary'] as const).map((variant) => (
                                    <Button key={`${variant}-${size}`} variant={variant} size={size}>
                                        {variant}
                                    </Button>
                                )),
                            )}
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                            {(['text', 'text-underline'] as const).flatMap((variant) =>
                                INLINE_BUTTON_SIZES.map((size) => (
                                    <Button key={`${variant}-${size}`} variant={variant} size={size}>
                                        <Download aria-hidden="true" />
                                        {variant}
                                    </Button>
                                )),
                            )}
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                            {ICON_BUTTON_VARIANTS.flatMap((variant) =>
                                ICON_BUTTON_SIZES.map((size) => (
                                    <Button
                                        key={`${variant}-${size}`}
                                        variant={variant}
                                        size={size}
                                        aria-label={`${variant} ${size} 아이콘 버튼`}
                                    >
                                        <Search aria-hidden="true" />
                                    </Button>
                                )),
                            )}
                            {ICON_BUTTON_VARIANTS.map((variant) => (
                                <Button
                                    key={`${variant}-round-icon`}
                                    variant={variant}
                                    size="icon"
                                    className="rounded-full"
                                    aria-label={`${variant} 원형 아이콘 버튼`}
                                >
                                    <Search aria-hidden="true" />
                                </Button>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                            <Button variant="default" size="md" aria-busy="true" className="pointer-events-none">
                                <LoaderCircle aria-hidden="true" className="animate-spin" />
                                처리 중
                            </Button>
                        </div>
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="Input">
                    <div className="grid grid-cols-1 justify-items-start gap-6 xl:grid-cols-2">
                        <Field className={cn(INPUT_FIELD_CLASS, FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-input-default" className="text-foreground font-bold">
                                기본 (default)
                            </FieldLabel>
                            <Input id="contrast-input-default" placeholder="내용을 입력하세요" />
                        </Field>
                        <Field className={cn(INPUT_FIELD_CLASS, FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-input-completed" className="text-foreground font-bold">
                                값 입력됨 (completed)
                            </FieldLabel>
                            <Input id="contrast-input-completed" defaultValue="홍길동" />
                        </Field>
                        <Field data-invalid className={cn(INPUT_FIELD_CLASS, FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-input-error" className="text-foreground font-bold">
                                오류 (error)
                            </FieldLabel>
                            <Input
                                id="contrast-input-error"
                                placeholder="내용을 입력하세요"
                                aria-invalid="true"
                                aria-describedby="contrast-input-error-message"
                            />
                            <FieldError id="contrast-input-error-message">에러메시지가 노출됩니다.</FieldError>
                        </Field>
                        <Field className={cn(INPUT_FIELD_CLASS, FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-input-view" className="text-foreground font-bold">
                                읽기전용 (view)
                            </FieldLabel>
                            <Input id="contrast-input-view" defaultValue="수정 불가한 값" readOnly />
                        </Field>
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="InputGroup">
                    <div className="grid grid-cols-1 justify-items-start gap-6 xl:grid-cols-2">
                        <Field className={cn(INPUT_FIELD_CLASS, FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-addon-default" className="text-foreground font-bold">
                                기본 (default)
                            </FieldLabel>
                            <InputGroup>
                                <InputGroupInput id="contrast-addon-default" placeholder="내용을 입력하세요" />
                                <InputGroupAddon align="inline-end" className="text-foreground">
                                    <Lock aria-hidden="true" className="size-5" />
                                </InputGroupAddon>
                            </InputGroup>
                        </Field>
                        <Field className={cn(INPUT_FIELD_CLASS, FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-addon-completed" className="text-foreground font-bold">
                                값 입력됨 (completed)
                            </FieldLabel>
                            <InputGroup>
                                <InputGroupInput id="contrast-addon-completed" defaultValue="110111-1234567" />
                                <InputGroupAddon align="inline-end" className="text-foreground">
                                    <Lock aria-hidden="true" className="size-5" />
                                </InputGroupAddon>
                            </InputGroup>
                        </Field>
                        <Field data-invalid className={cn(INPUT_FIELD_CLASS, FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-addon-error" className="text-foreground font-bold">
                                오류 (error)
                            </FieldLabel>
                            <InputGroup>
                                <InputGroupInput
                                    id="contrast-addon-error"
                                    placeholder="내용을 입력하세요"
                                    aria-invalid="true"
                                    aria-describedby="contrast-addon-error-message"
                                />
                                <InputGroupAddon align="inline-end" className="text-foreground">
                                    <Lock aria-hidden="true" className="size-5" />
                                </InputGroupAddon>
                            </InputGroup>
                            <FieldError id="contrast-addon-error-message">에러메시지가 노출됩니다.</FieldError>
                        </Field>
                        <Field className={cn(INPUT_FIELD_CLASS, FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-addon-view" className="text-foreground font-bold">
                                읽기전용 (view)
                            </FieldLabel>
                            <InputGroup>
                                <InputGroupInput id="contrast-addon-view" defaultValue="수정 불가한 값" readOnly />
                                <InputGroupAddon align="inline-end" className="text-foreground">
                                    <Lock aria-hidden="true" className="size-5" />
                                </InputGroupAddon>
                            </InputGroup>
                        </Field>
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="Select">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <Field className={cn('max-w-90', FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-select-default" className="text-foreground font-bold">
                                기본 (default)
                            </FieldLabel>
                            <Select>
                                <SelectTrigger id="contrast-select-default" className="w-full">
                                    <SelectValue placeholder="선택해 주세요" />
                                </SelectTrigger>
                                <SelectContent>
                                    <FruitOptions />
                                </SelectContent>
                            </Select>
                        </Field>
                        <Field className={cn('max-w-90', FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-select-completed" className="text-foreground font-bold">
                                값 선택됨 (completed)
                            </FieldLabel>
                            <Select defaultValue="apple">
                                <SelectTrigger id="contrast-select-completed" className="w-full">
                                    <SelectValue placeholder="선택해 주세요" />
                                </SelectTrigger>
                                <SelectContent>
                                    <FruitOptions />
                                </SelectContent>
                            </Select>
                        </Field>
                        <Field data-invalid className={cn('max-w-90', FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-select-error" className="text-foreground font-bold">
                                오류 (error)
                            </FieldLabel>
                            <Select>
                                <SelectTrigger
                                    id="contrast-select-error"
                                    aria-invalid="true"
                                    aria-describedby="contrast-select-error-message"
                                    className="w-full"
                                >
                                    <SelectValue placeholder="선택해 주세요" />
                                </SelectTrigger>
                                <SelectContent>
                                    <FruitOptions />
                                </SelectContent>
                            </Select>
                            <FieldError id="contrast-select-error-message">필수 항목입니다.</FieldError>
                        </Field>
                        <Field className={cn('max-w-90', FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-select-readonly" className="text-foreground font-bold">
                                읽기전용 (readOnly)
                            </FieldLabel>
                            <Select defaultValue="apple" readOnly>
                                <SelectTrigger id="contrast-select-readonly" className="w-full">
                                    <SelectValue placeholder="선택해 주세요" />
                                </SelectTrigger>
                                <SelectContent>
                                    <FruitOptions />
                                </SelectContent>
                            </Select>
                        </Field>
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="Combobox">
                    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                        <Field className={cn('max-w-90', FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-combobox-default" className="text-foreground font-bold">
                                기본 (placeholder)
                            </FieldLabel>
                            <Combobox
                                id="contrast-combobox-default"
                                options={COMBOBOX_OPTIONS}
                                value=""
                                placeholder="선택하세요"
                            />
                        </Field>
                        <Field className={cn('max-w-90', FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-combobox-completed" className="text-foreground font-bold">
                                값 선택됨
                            </FieldLabel>
                            <Combobox id="contrast-combobox-completed" options={COMBOBOX_OPTIONS} value="corp" />
                        </Field>
                        <Field data-invalid className={cn('max-w-90', FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-combobox-error" className="text-foreground font-bold">
                                오류 (error)
                            </FieldLabel>
                            <Combobox
                                id="contrast-combobox-error"
                                options={COMBOBOX_OPTIONS}
                                value=""
                                placeholder="선택하세요"
                                aria-invalid="true"
                                aria-describedby="contrast-combobox-error-message"
                            />
                            <FieldError id="contrast-combobox-error-message">필수 항목입니다.</FieldError>
                        </Field>
                        <Field className={cn('max-w-90', FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-combobox-readonly" className="text-foreground font-bold">
                                읽기전용 (readOnly)
                            </FieldLabel>
                            <Combobox
                                id="contrast-combobox-readonly"
                                options={COMBOBOX_OPTIONS}
                                value="corp"
                                readOnly
                            />
                        </Field>
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="DatePicker">
                    <div className="grid grid-cols-1 justify-items-start gap-6 xl:grid-cols-2">
                        <Field className={cn('max-w-90', FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-date-default" className="text-foreground font-bold">
                                기본 (placeholder)
                            </FieldLabel>
                            <DatePicker id="contrast-date-default" />
                        </Field>
                        <Field className={cn('max-w-90', FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-date-completed" className="text-foreground font-bold">
                                값 입력됨
                            </FieldLabel>
                            <DatePicker id="contrast-date-completed" value={SAMPLE_DATE} />
                        </Field>
                        <Field data-invalid className={cn('max-w-90', FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-date-error" className="text-foreground font-bold">
                                오류 (error)
                            </FieldLabel>
                            <DatePicker
                                id="contrast-date-error"
                                aria-invalid
                                aria-describedby="contrast-date-error-message"
                            />
                            <FieldError id="contrast-date-error-message">날짜를 선택해 주세요.</FieldError>
                        </Field>
                        <Field className={cn('max-w-90', FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-date-readonly" className="text-foreground font-bold">
                                읽기전용 (readOnly)
                            </FieldLabel>
                            <DatePicker id="contrast-date-readonly" value={SAMPLE_DATE} readOnly />
                        </Field>
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="TextareaCounter">
                    <div className="grid grid-cols-1 justify-items-start gap-6 xl:grid-cols-2">
                        <Field className={cn(INPUT_FIELD_CLASS, FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-textarea-default" className="text-foreground font-bold">
                                기본 (default)
                            </FieldLabel>
                            <TextareaCounter
                                id="contrast-textarea-default"
                                maxLength={100}
                                placeholder="내용을 입력하세요"
                            />
                        </Field>
                        <Field className={cn(INPUT_FIELD_CLASS, FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-textarea-completed" className="text-foreground font-bold">
                                값 입력됨 (completed)
                            </FieldLabel>
                            <TextareaCounter
                                id="contrast-textarea-completed"
                                maxLength={100}
                                defaultValue="입력된 내용입니다."
                            />
                        </Field>
                        <Field data-invalid className={cn(INPUT_FIELD_CLASS, FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-textarea-error" className="text-foreground font-bold">
                                오류 (error)
                            </FieldLabel>
                            <TextareaCounter
                                id="contrast-textarea-error"
                                maxLength={100}
                                placeholder="내용을 입력하세요"
                                aria-invalid
                                aria-describedby="contrast-textarea-error-message"
                                footer={<FieldError id="contrast-textarea-error-message">필수 항목입니다.</FieldError>}
                            />
                        </Field>
                        <Field className={cn(INPUT_FIELD_CLASS, FIELD_FOCUS_RING)}>
                            <FieldLabel htmlFor="contrast-textarea-readonly" className="text-foreground font-bold">
                                읽기전용 (readOnly)
                            </FieldLabel>
                            <TextareaCounter
                                id="contrast-textarea-readonly"
                                maxLength={100}
                                defaultValue="수정 불가한 내용입니다."
                                readOnly
                            />
                        </Field>
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="Checkbox">
                    <div className="flex flex-wrap items-center gap-8">
                        {([false, true, 'indeterminate'] as const).map((checked) => {
                            const state = checked === 'indeterminate' ? 'indeterminate' : checked ? 'on' : 'off'
                            const id = `contrast-checkbox-${state}`
                            return (
                                <Field
                                    key={id}
                                    orientation="horizontal"
                                    className={cn('w-fit max-w-90', FIELD_FOCUS_RING)}
                                >
                                    <Checkbox id={id} defaultChecked={checked} aria-labelledby={`${id}-label`} />
                                    <FieldLabel id={`${id}-label`} htmlFor={id}>
                                        {state}
                                    </FieldLabel>
                                </Field>
                            )
                        })}
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="Radio">
                    <div className="flex flex-wrap items-center gap-8">
                        {([false, true] as const).map((checked) => {
                            const state = checked ? 'on' : 'off'
                            const id = `contrast-radio-${state}`
                            return (
                                <RadioGroup key={id} defaultValue={checked ? 'on' : 'off'} className="w-auto">
                                    <Field orientation="horizontal" className={cn('w-fit max-w-90', FIELD_FOCUS_RING)}>
                                        <RadioGroupItem value="on" id={id} aria-labelledby={`${id}-label`} />
                                        <FieldLabel id={`${id}-label`} htmlFor={id}>
                                            {state}
                                        </FieldLabel>
                                    </Field>
                                </RadioGroup>
                            )
                        })}
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="Switch">
                    <div className="flex flex-wrap items-center gap-8">
                        {([false, true] as const).map((checked) => {
                            const state = checked ? 'on' : 'off'
                            const id = `contrast-switch-${state}`
                            return (
                                <Field
                                    key={id}
                                    orientation="horizontal"
                                    className={cn('w-fit gap-2', FIELD_FOCUS_RING)}
                                >
                                    <Switch
                                        id={id}
                                        size="lg"
                                        defaultChecked={checked}
                                        aria-labelledby={`${id}-label`}
                                    />
                                    <FieldLabel id={`${id}-label`} htmlFor={id}>
                                        {state}
                                    </FieldLabel>
                                </Field>
                            )
                        })}
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="Chip">
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-wrap items-center gap-6">
                            <ChipRadioGroup
                                name="contrast-chip-radio-lg"
                                defaultValue="selected"
                                aria-label="lg 라디오 칩"
                            >
                                <ChipRadio size="lg" value="selected">
                                    선택
                                </ChipRadio>
                                <ChipRadio size="lg" value="default">
                                    미선택
                                </ChipRadio>
                            </ChipRadioGroup>
                            <ChipCheckboxGroup aria-label="lg 체크박스 칩">
                                <ChipCheckbox size="lg" value="selected" defaultChecked>
                                    선택
                                </ChipCheckbox>
                                <ChipCheckbox size="lg" value="default">
                                    미선택
                                </ChipCheckbox>
                            </ChipCheckboxGroup>
                        </div>

                        <div className="flex flex-wrap items-center gap-6">
                            <ChipRadioGroup
                                name="contrast-chip-radio-md"
                                defaultValue="selected"
                                aria-label="md 라디오 칩"
                            >
                                <ChipRadio size="md" value="selected">
                                    선택
                                </ChipRadio>
                                <ChipRadio size="md" value="default">
                                    미선택
                                </ChipRadio>
                            </ChipRadioGroup>
                            <ChipCheckboxGroup aria-label="md 체크박스 칩">
                                <ChipCheckbox size="md" value="selected" defaultChecked>
                                    선택
                                </ChipCheckbox>
                                <ChipCheckbox size="md" value="default">
                                    미선택
                                </ChipCheckbox>
                            </ChipCheckboxGroup>
                        </div>
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="SegmentedControl">
                    <div className="flex flex-wrap items-center gap-6">
                        <SegmentedControl type="link" aria-label="화면 유형">
                            <SegmentedControlItem
                                href="/component-guide/contrast-check?userType=corp"
                                aria-current="page"
                            >
                                기업
                            </SegmentedControlItem>
                            <SegmentedControlItem href="/component-guide/contrast-check?userType=org">
                                기관
                            </SegmentedControlItem>
                        </SegmentedControl>
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="SearchBar">
                    <div className="grid grid-cols-1 gap-6">
                        <SearchBar label="기본 검색" placeholder="검색어를 입력하세요" />
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="Alert">
                    <div className="flex flex-col gap-3">
                        {ALERT_STYLES.flatMap((variant) =>
                            ALERT_VARIANTS.map(({color, Icon: AlertIcon, message}) => (
                                <Alert key={`${variant}-${color}`} variant={variant} color={color}>
                                    <AlertIcon aria-hidden="true" />
                                    <AlertDescription>{message}</AlertDescription>
                                </Alert>
                            )),
                        )}
                    </div>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="바꾸는 법">
            <GuideBulletList items={CHANGE_ITEMS} />
        </GuideSection>

        <GuideSection name="바꾼 뒤 확인">
            <GuideBulletList items={CHECK_ITEMS} />
        </GuideSection>
    </GuidePageShell>
)

export default ContrastCheckPage
