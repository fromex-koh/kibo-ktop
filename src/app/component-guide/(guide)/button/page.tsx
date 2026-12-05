// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ChevronRight, Download, LoaderCircle, Search, X} from 'lucide-react'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {cn} from '@/lib/utils'
import {Button} from '@/components/ui/button'
import MainCtaLink from '@/components/composite/main-cta-link'
import RoundArrowLink from '@/components/composite/round-arrow-link'

export const metadata: Metadata = {title: 'Button'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const BASIC_CODE = `import {Button} from '@/components/ui/button'

<Button type="submit" variant="default" size="md">저장</Button>
<Button type="button" variant="secondary" size="md">취소</Button>
<Button type="button" variant="tertiary" size="md">더보기</Button>`

const ICON_CODE = `<Button type="button" size="md">
  <Download aria-hidden="true" />
  다운로드
</Button>

<Button type="button" size="icon-md" aria-label="검색">
  <Search aria-hidden="true" />
</Button>

<Button type="button" variant="plain" size="icon-md" aria-label="닫기">
  <X aria-hidden="true" />
</Button>`

const LINK_CODE = `import Link from 'next/link'

{/* 동작 실행 */}
<Button type="button" variant="text" size="md" onClick={openDialog}>
  내용보기
</Button>

{/* 주소 이동 */}
<Button variant="text-underline" size="md" asChild>
  <Link href="/result">
    결과 보기
    <ChevronRight aria-hidden="true" />
  </Link>
</Button>`

const STATE_CODE = `<Button type="button" size="md" disabled>
  저장
</Button>

<Button type="button" size="md" disabled aria-busy="true">
  <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" />
  저장 중
</Button>`

const VARIANTS = [
    {key: 'default', use: '화면의 주요 액션', label: 'Primary'},
    {key: 'secondary', use: '주요 액션 옆의 보조 액션', label: 'Secondary'},
    {key: 'tertiary', use: '취소 · 더보기처럼 강조가 낮은 액션', label: 'Tertiary'},
    {key: 'text', use: '밑줄 없는 인라인 동작', label: 'Text'},
    {key: 'text-underline', use: '밑줄 있는 인라인 동작 · 링크', label: 'Text underline'},
    {key: 'plain', use: '배경 · 여백 없는 아이콘 액션', label: 'Plain'},
    {key: 'destructive', use: '삭제처럼 되돌리기 어려운 액션', label: 'Destructive'},
    {key: 'outline', use: '다이얼로그 · 시트 내부', label: 'Outline'},
    {key: 'ghost', use: '사이드바 내부', label: 'Ghost'},
] as const

const SIZES = [
    {key: 'xl', height: 60, iconKey: 'icon-xl'},
    {key: 'lg', height: 52, iconKey: 'icon-lg'},
    {key: 'md', height: 48, iconKey: 'icon-md'},
    {key: 'sm', height: 40, iconKey: 'icon-sm'},
    {key: 'xs', height: 32, iconKey: 'icon-xs'},
] as const

const TEXT_BUTTON_SIZES = [
    {key: 'lg', font: 18, lineHeight: 27, use: '강조가 필요한 독립형 인라인 액션'},
    {key: 'md', font: 16, lineHeight: 24, use: '본문의 기본 인라인 액션'},
    {key: 'sm', font: 14, lineHeight: 21, use: '보조 설명과 밀도 높은 UI의 액션'},
    {key: 'xs', font: 12, lineHeight: 18, use: '캡션 영역의 짧은 보조 액션'},
] as const

const VARIANT_COLUMNS = [
    {key: 'variant', header: 'Variant', align: 'start', rowHeader: true},
    {key: 'use', header: '사용 기준', align: 'start', wrap: true},
    {key: 'preview', header: '미리보기', align: 'start'},
] as const

const VARIANT_ROWS = VARIANTS.map((variant) => ({
    key: variant.key,
    cells: [
        <code key="variant">{variant.key}</code>,
        variant.use,
        variant.key === 'plain' ? (
            <Button key="preview" type="button" variant="plain" size="icon-md" aria-label={`${variant.label} 미리보기`}>
                <Search aria-hidden="true" />
            </Button>
        ) : (
            <Button key="preview" type="button" variant={variant.key} size="md">
                {variant.label}
            </Button>
        ),
    ],
}))

// 비활성(disabled) 스타일 — 잠긴 모습은 variant 마다 정해져 있어 사용처에서는 disabled 속성만 켠다.
// 색 토큰은 theme/button.variants.ts 가 원본이므로 여기에는 눈으로 구분할 만큼만 적는다.
const DISABLED_VARIANTS = [
    {key: 'default', label: 'Primary', summary: '회색 면 · 테두리 안 보임'},
    {key: 'secondary', label: 'Secondary', summary: '회색 면 · 옅은 테두리'},
    {key: 'tertiary', label: 'Tertiary', summary: '흰 면 그대로 · 글자를 한 단계 더 옅게'},
    {key: 'text-underline', label: 'Text underline', summary: '글자와 밑줄만 옅게'},
    {key: 'text', label: 'Text', summary: '글자만 옅게'},
    {key: 'destructive', label: 'Destructive', summary: '회색 면 · 옅은 테두리'},
    {key: 'outline', label: 'Outline', summary: '회색 면 · 옅은 테두리'},
    {key: 'ghost', label: 'Ghost', summary: '회색 면 · 테두리 없음'},
] as const

const DISABLED_COLUMNS = [
    {key: 'variant', header: 'Variant', align: 'start', rowHeader: true},
    {key: 'default', header: '기본', align: 'start'},
    {key: 'disabled', header: '비활성', align: 'start'},
    {key: 'summary', header: '잠긴 모습', align: 'start', wrap: true},
] as const

const DISABLED_ROWS = DISABLED_VARIANTS.map((variant) => ({
    key: variant.key,
    cells: [
        <code key="variant">{variant.key}</code>,
        <Button key="default" type="button" variant={variant.key} size="md">
            {variant.label}
        </Button>,
        <Button key="disabled" type="button" variant={variant.key} size="md" disabled>
            {variant.label}
        </Button>,
        variant.summary,
    ],
}))

const SIZE_COLUMNS = [
    {key: 'size', header: '텍스트 버튼', align: 'start', rowHeader: true},
    {key: 'height', header: '높이', align: 'start'},
    {key: 'preview', header: '미리보기', align: 'start'},
    {key: 'mixed-preview', header: 'text + 아이콘 미리보기', align: 'start'},
    {key: 'icon-size', header: '아이콘 버튼', align: 'start'},
    {key: 'icon-preview', header: '미리보기', align: 'start'},
] as const

const SIZE_ROWS = SIZES.map((size) => ({
    key: size.key,
    cells: [
        <code key="size">{size.key}</code>,
        `${size.height}px`,
        <Button key="preview" type="button" size={size.key}>
            버튼
        </Button>,
        <Button key="mixed-preview" type="button" size={size.key}>
            <Search aria-hidden="true" />
            검색
        </Button>,
        <code key="icon-size">{size.iconKey}</code>,
        <Button key="icon-preview" type="button" size={size.iconKey} aria-label={`${size.height}px 검색`}>
            <Search aria-hidden="true" />
        </Button>,
    ],
}))

const TEXT_BUTTON_COLUMNS = [
    {key: 'size', header: 'Size', align: 'start', rowHeader: true},
    {key: 'spec', header: '폰트 / 행간', align: 'start'},
    {key: 'use', header: '용도', align: 'start', wrap: true},
    {key: 'text', header: 'text', align: 'start'},
    {key: 'text-mixed', header: 'text + 아이콘', align: 'start'},
    {key: 'underline', header: 'text-underline', align: 'start'},
    {key: 'underline-mixed', header: 'text-underline + 아이콘', align: 'start'},
] as const

const TEXT_BUTTON_ROWS = TEXT_BUTTON_SIZES.map((size) => ({
    key: size.key,
    cells: [
        <code key="size">{size.key}</code>,
        `${size.font}px / ${size.lineHeight}px`,
        size.use,
        <Button key="text" type="button" variant="text" size={size.key}>
            내용보기
        </Button>,
        <Button key="text-mixed" type="button" variant="text" size={size.key}>
            내용보기
            <ChevronRight aria-hidden="true" />
        </Button>,
        <Button key="underline" type="button" variant="text-underline" size={size.key}>
            내용보기
        </Button>,
        <Button key="underline-mixed" type="button" variant="text-underline" size={size.key}>
            내용보기
            <ChevronRight aria-hidden="true" />
        </Button>,
    ],
}))

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'button',
        cells: ['화면 안에서 실행하는 동작', <code key="component">Button</code>, '저장 · 취소 · 다이얼로그 열기 등'],
    },
    {
        key: 'link',
        cells: [
            '버튼 모양의 주소 이동',
            <code key="component">Button asChild + Link</code>,
            '스타일은 Button, 요소는 a 로 그립니다.',
        ],
    },
    {
        key: 'main-cta',
        cells: [
            '메인 홈의 알약형 이동 버튼',
            <code key="component">MainCtaLink</code>,
            '메인 홈 시작하기 · 소개 서비스 목록',
        ],
    },
    {
        key: 'round-arrow',
        cells: [
            '글자 없이 화살표만 있는 이동',
            <code key="component">RoundArrowLink</code>,
            '메인 홈 ② 평가 · 보고서 카드',
        ],
    },
    {
        key: 'print',
        cells: [
            '문서 인쇄',
            <Link key="component" href="/component-guide/print-button" className={LINK_CLASS}>
                PrintButton
            </Link>,
            '평가결과 리포트 머리',
        ],
    },
    {
        key: 'scroll-top',
        cells: [
            '맨 위로 이동',
            <Link key="component" href="/component-guide/scroll-to-top-button" className={LINK_CLASS}>
                ScrollToTopButton
            </Link>,
            '레이아웃에 한 번',
        ],
    },
    {
        key: 'theme',
        cells: [
            '라이트 · 다크 전환',
            <Link key="component" href="/component-guide/theme-toggle" className={LINK_CLASS}>
                ThemeToggle
            </Link>,
            '가이드 앱바',
        ],
    },
] as const

const DISABLED_NOTES = [
    <>잠긴 버튼은 클릭과 키보드 포커스를 모두 받지 않습니다.</>,
    <>
        링크를 잠가야 하면 <code>asChild</code> 대신 <code>button</code> 으로 그립니다.
    </>,
]

const ROUND_ARROW_NOTES = [
    <>
        보이는 글자가 없으므로 <code>aria-label</code> 로 이동할 곳을 밝힙니다(필수 prop)[5.1.1][6.4.3].
    </>,
    <>
        크기를 바꿀 때는 <code>className</code> 에 <code>size-*</code> 만 줍니다(화살표는 가운데 20 고정).
    </>,
    <>동작 줄이기 설정이면 화살표가 움직이지 않습니다[6.3.1].</>,
]

const A11Y_ITEMS = [
    <>
        동작은 <code>button</code>, 이동은 <code>asChild</code> + <code>next/link</code> 로 만들어
        <br />
        키보드(<kbd>Enter</kbd> · <kbd>Space</kbd>)로 실행됩니다[6.1.1][8.1.1].
    </>,
    <>
        포커스는 <code>focus-visible</code> 외곽선으로 표시됩니다.
        <br />
        평상시에도 <code>outline-ring</code> 이 지정되어 포커스 순간 색이 번지지 않습니다[6.1.2].
    </>,
    <>
        아이콘만 있는 버튼은 <code>aria-label</code>, 내부 아이콘은 <code>aria-hidden</code> 을 둡니다[5.1.1].
        <br />
        링크 텍스트는 목적을 알 수 있게 씁니다[6.4.3].
    </>,
    <>
        인접한 버튼은 간격을 두어 겹치지 않게 합니다[6.1.3].
        <br />
        상태는 색뿐 아니라 글자로도 전합니다[5.3.1].
    </>,
]

const PROPS_ITEMS = [
    [
        'Button',
        'variant',
        '강조 단계와 표현 방식입니다(변형 표 참고).',
        '"default"',
        '"default" | "secondary" | "tertiary" | "text" | "text-underline" | "plain" | "destructive" | "outline" | "ghost"',
    ],
    [
        'Button',
        'size',
        '크기입니다. default · icon 은 높이 40 에 min-h-11 이 걸려 실제 44px 입니다.',
        '"default"',
        '"default" | "xl" | "lg" | "md" | "sm" | "xs" | "icon" | "icon-xl" | "icon-lg" | "icon-md" | "icon-sm" | "icon-xs"',
    ],
    ['Button', 'asChild', '자식 요소(Link 등)를 그대로 그리고 Button 스타일을 씌웁니다.', 'false', 'boolean'],
    [
        'Button',
        'type',
        '폼 안의 의도치 않은 제출을 막도록 항상 적습니다.',
        'undefined (HTML 기본 submit)',
        '"button" | "submit" | "reset"',
    ],
    ['Button', 'disabled', '클릭 · 키보드 실행 · 포커스를 막습니다.', 'undefined', 'boolean'],
    ['Button', 'className 등', 'button 요소의 속성을 그대로 받습니다.', 'undefined', "ComponentProps<'button'>"],
    ['MainCtaLink', 'href', '이동할 주소입니다.', '필수', "ComponentProps<typeof Link>['href']"],
    ['MainCtaLink', 'tone', '색 종류입니다(어두운 면 위는 line).', '"primary"', '"primary" | "line" | "float"'],
    ['MainCtaLink', 'size', '높이 48 · 40 입니다.', '"md"', '"md" | "sm"'],
    ['MainCtaLink', 'hasArrow', '글자 뒤에 화살표를 둡니다.', 'undefined', 'boolean'],
    ['MainCtaLink', 'isExternal', '새 창으로 열고 화면 읽기에만 "(새 창)" 을 덧붙입니다.', 'undefined', 'boolean'],
    ['RoundArrowLink', 'href', '이동할 주소입니다.', '필수', "ComponentProps<typeof Link>['href']"],
    ['RoundArrowLink', 'aria-label', '이동할 곳을 밝히는 이름입니다.', '필수', 'string'],
    ['RoundArrowLink', 'className', '크기를 바꿀 때 size-* 를 줍니다.', 'undefined', 'string'],
    ['RoundArrowMark', 'className', '위치 · 크기를 덧붙입니다. 꾸밈 원이라 읽지 않습니다.', 'undefined', 'string'],
] as const

const ButtonGuidePage = () => (
    <GuidePageShell
        title="Button"
        description="강조 단계(variant)와 크기(size)를 고르는 공통 버튼입니다."
        related={[
            '/component-guide/print-button',
            '/component-guide/scroll-to-top-button',
            '/component-guide/theme-toggle',
            '/component-guide/icon',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>variant</code> 로 강조 단계를, <code>size</code> 로 크기를 정합니다.
                    <br />폼 액션은 <code>md</code> 이상을 쓰고 <code>type</code> 을 항상 적습니다.
                </>
            }
        >
            <div className="flex flex-wrap items-center gap-3">
                <Button type="button" variant="default" size="md">
                    저장
                </Button>
                <Button type="button" variant="secondary" size="md">
                    취소
                </Button>
                <Button type="button" variant="tertiary" size="md">
                    더보기
                </Button>
            </div>
            <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="variant"
                    description={
                        <>
                            일반 액션은 <code>default</code> · <code>secondary</code> · <code>tertiary</code> 를 먼저
                            씁니다.
                        </>
                    }
                >
                    <Table
                        caption="Button variant와 사용 기준"
                        columns={VARIANT_COLUMNS}
                        rows={VARIANT_ROWS}
                        size="md"
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title="size"
                    description={
                        <>
                            높이는 5단계입니다. 아이콘만 있는 버튼은 같은 단계의 <code>icon-*</code> 를 씁니다.
                            <br />
                            기본값 <code>default</code> · <code>icon</code> 은 높이 40 에 최소 44(<code>min-h-11</code>
                            )가 걸립니다.
                        </>
                    }
                >
                    <Table caption="Button size와 높이" columns={SIZE_COLUMNS} rows={SIZE_ROWS} size="md" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="Text Button size"
                    description={
                        <>
                            <code>text</code> · <code>text-underline</code> 은 높이 없이 글자 크기와 행간만 바뀝니다.
                            <br />
                            <code>xl</code> 은 <code>lg</code> 와 같고, <code>default</code> 는 <code>md</code> 와
                            같습니다.
                        </>
                    }
                >
                    <Table
                        caption="Text Button size와 사용 기준"
                        columns={TEXT_BUTTON_COLUMNS}
                        rows={TEXT_BUTTON_ROWS}
                        size="md"
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="비활성 (disabled)"
                    description={
                        <>
                            잠긴 모습은 variant 마다 정해져 있습니다. 사용처에서는 <code>disabled</code> 속성만 켭니다.
                        </>
                    }
                >
                    <Table
                        caption="Button variant별 비활성 스타일"
                        columns={DISABLED_COLUMNS}
                        rows={DISABLED_ROWS}
                        size="md"
                    />
                    <GuideBulletList items={DISABLED_NOTES} />
                </GuideSubBlock>
                <GuideSubBlock
                    title="진행 중"
                    description={
                        <>
                            진행 중이면 <code>disabled</code> 에 <code>aria-busy</code> 를 더해 중복 실행을 막습니다.
                        </>
                    }
                >
                    <div className="flex flex-wrap items-center gap-3">
                        <Button type="button" size="md" disabled>
                            저장
                        </Button>
                        <Button type="button" size="md" disabled aria-busy="true">
                            <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" />
                            저장 중
                        </Button>
                    </div>
                    <CodeBlock code={STATE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="아이콘"
                    description={
                        <>
                            아이콘에는 <code>aria-hidden</code> 을, 아이콘만 있는 버튼에는 <code>aria-label</code> 을
                            줍니다.
                        </>
                    }
                >
                    <div className="flex flex-wrap items-center gap-4">
                        <Button type="button" size="md">
                            <Download aria-hidden="true" />
                            다운로드
                        </Button>
                        <Button type="button" size="icon-md" aria-label="검색">
                            <Search aria-hidden="true" />
                        </Button>
                        <Button type="button" variant="plain" size="icon-md" aria-label="닫기">
                            <X aria-hidden="true" />
                        </Button>
                    </div>
                    <CodeBlock code={ICON_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="동작과 링크"
                    description={
                        <>
                            화면 안에서 실행하는 동작은 <code>button</code>, 주소 이동은 <code>asChild</code> +{' '}
                            <code>next/link</code> 로 만듭니다.
                        </>
                    }
                >
                    <div className="flex flex-wrap items-center gap-6">
                        <Button type="button" variant="text" size="md">
                            내용보기
                        </Button>
                        <Button variant="text-underline" size="md" asChild>
                            <Link href="#s-props">
                                Props 보기
                                <ChevronRight aria-hidden="true" />
                            </Link>
                        </Button>
                    </div>
                    <CodeBlock code={LINK_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="버튼 모양이라도 쓰는 자리에 따라 전용 컴포넌트를 고릅니다.">
            <Table caption="버튼 계열 컴포넌트 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="MainCtaLink"
                    description={
                        <>
                            메인 홈의 이동 버튼(링크)입니다. <code>tone</code> 3종 × <code>size</code> md(48) · sm(40)
                            입니다.
                            <br />
                            스타일은 <code>theme/main-cta.variants.ts</code>, 색은 <code>styles/main-cta.css</code> 의{' '}
                            <code>main-cta-*</code> 입니다.
                        </>
                    }
                >
                    <div className={MAIN_CTA_STAGE_CLASS}>
                        <p className={MAIN_CTA_STAGE_LABEL_CLASS}>float — 페이지 바탕(테마를 따른다)</p>
                        <MainCtaLink href="#" tone="float" size="sm" hasArrow>
                            시작하기
                        </MainCtaLink>
                        <MainCtaLink href="#" tone="float" hasArrow>
                            조회하기
                        </MainCtaLink>
                    </div>
                    <div className={MAIN_CTA_NIGHT_STAGE_CLASS}>
                        <p className={cn(MAIN_CTA_STAGE_LABEL_CLASS, 'text-main-intro-foreground')}>
                            primary · line — 어두운 면(메인 홈 시작하기)
                        </p>
                        <MainCtaLink href="#" tone="primary">
                            기술평가 시작하기
                        </MainCtaLink>
                        <MainCtaLink href="#" tone="line">
                            K-BIGx 시작하기
                        </MainCtaLink>
                    </div>
                    <Table
                        caption="MainCtaLink 종류 · 상태"
                        columns={MAIN_CTA_COLUMNS}
                        rows={MAIN_CTA_ROWS}
                        size="md"
                    />
                    <CodeBlock code={MAIN_CTA_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="RoundArrowLink"
                    description={
                        <>
                            글자 없이 화살표만 있는 원형 이동 링크입니다.
                            <br />
                            hover · 키보드 포커스 때 면이 짙어지고, 화살표가 오른쪽으로 빠지며 새 화살표가 들어옵니다.
                            <br />
                            카드 전체가 링크면 꾸밈 원 <code>RoundArrowMark</code> 를 넣고, 감싼 링크에{' '}
                            <code>group/round-arrow</code> 를 줍니다.
                        </>
                    }
                >
                    <div className={ROUND_ARROW_STAGE_CLASS}>
                        <RoundArrowLink href="#" aria-label="기술평가 바로가기" />
                        <RoundArrowLink href="#" tabIndex={-1} aria-label="hover 상태 예시" data-preview="on" />
                    </div>
                    <p className="typo-body-m-regular text-label-foreground">
                        두 번째는 hover · 포커스 면을 고정한 가이드 전용 미리보기입니다.
                    </p>
                    <Table
                        caption="원형 화살표 링크 값"
                        columns={ROUND_ARROW_COLUMNS}
                        rows={ROUND_ARROW_ROWS}
                        size="md"
                    />
                    <CodeBlock code={ROUND_ARROW_CODE} language="tsx" copyLabel="복사" />
                    <GuideBulletList items={ROUND_ARROW_NOTES} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="Button 은 기본 HTML button 속성도 함께 받습니다.">
            <PropsTable items={PROPS_ITEMS} caption="Button · MainCtaLink · RoundArrowLink Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

// ── 원형 화살표 링크(RoundArrowLink) ──
const ROUND_ARROW_STAGE_CLASS = 'bg-card border-border flex flex-wrap items-center gap-5 rounded-lg border p-8'

const ROUND_ARROW_COLUMNS = [
    {key: 'item', header: '항목', align: 'start', rowHeader: true},
    {key: 'value', header: '값', align: 'start', wrap: true},
] as const

const ROUND_ARROW_ROWS = [
    {key: 'size', cells: ['크기', '48 원(size-12) · 화살표 20(size-icon-md) · 두께 2']},
    {
        key: 'surface',
        cells: [
            '면 · 안쪽 테두리 1px',
            <code key="v">
                main-feature-tint 섞기 — 라이트 남색(midnight-blue) 5% · 다크 white 11% (styles/round-arrow.css)
            </code>,
        ],
    },
    {
        key: 'hover',
        cells: [
            'hover · 포커스 · pressed',
            <code key="v">라이트 남색 12% · 다크 white 22% (0.2초) · pressed 는 94% 축소</code>,
        ],
    },
    {key: 'blur', cells: ['뒤 흐림', <code key="v">backdrop-blur-md</code>]},
    {key: 'motion', cells: ['화살표 교체', '오른쪽으로 36 빠지고 왼쪽 36 밖에서 들어옴 · 0.5초 ease-roll']},
    {key: 'focus', cells: ['포커스 링', '2px · 바깥 2px(outline-ring)']},
]

const ROUND_ARROW_CODE = `import RoundArrowLink from '@/components/composite/round-arrow-link'

<RoundArrowLink href="/corp/platform/technology-evaluation" aria-label="기술평가 바로가기" />

// 크기만 바꿀 때 — className 에 size-* 를 준다.
<RoundArrowLink href="/corp/platform/k-bigx-report" aria-label="K-BIGx 보고서 바로가기" className="size-11 md:size-12" />

// 카드 전체가 링크일 때 — 원은 꾸밈(RoundArrowMark). 감싼 링크에 group/round-arrow 를 준다.
import {RoundArrowMark} from '@/components/composite/round-arrow-link'

<Link href="/corp/home/technology-evaluation-model-selection" className="group/round-arrow relative …">
    …
    <RoundArrowMark className="absolute right-7 bottom-7" />
</Link>`

// ── 메인 홈 CTA(MainCtaLink) 항목 ──
const MAIN_CTA_STAGE_CLASS = 'bg-page border-border flex flex-wrap items-center gap-5 rounded-lg border p-8'
// [가이드 전용] 선 · 파란 버튼은 늘 어두운 면 위에 놓이므로 메인 홈 시작하기와 같은 밤색 무대에 둔다(dark 범위).
const MAIN_CTA_NIGHT_STAGE_CLASS = 'dark bg-main-night flex flex-wrap items-center gap-5 rounded-lg p-8'
const MAIN_CTA_STAGE_LABEL_CLASS = 'typo-body-m-bold text-label-foreground w-full'

const MAIN_CTA_COLUMNS = [
    {key: 'tone', header: 'tone', align: 'start', rowHeader: true},
    {key: 'base', header: '기본', align: 'start', wrap: true},
    {key: 'hover', header: 'hover · 포커스', align: 'start', wrap: true},
    {key: 'pressed', header: 'pressed', align: 'start', wrap: true},
    {key: 'use', header: '쓰는 곳', align: 'start', wrap: true},
] as const

const MAIN_CTA_ROWS = [
    {
        key: 'primary',
        cells: [
            <code key="t">primary</code>,
            '바탕 blue.500 · 흰 글자',
            '바탕 blue.600',
            '바탕 blue.700 · 0.97 배',
            '시작하기 첫 버튼(기술평가 시작하기)',
        ],
    },
    {
        key: 'line',
        cells: [
            <code key="t">line</code>,
            '투명 · 흰 글자 · 흰 55% 안쪽 선 1.5',
            '흰 8% 바탕 · 흰 선',
            '흰 16% 바탕 · 흰 선 · 0.97 배',
            '시작하기 둘째 버튼(K-BIGx 시작하기) — 어두운 면 위',
        ],
    },
    {
        key: 'float',
        cells: [
            <code key="t">float</code>,
            '면 main-cta-float(라이트 흰색 · 다크 짙은 회색) · 글자 main-strong · 그림자 0 4 12',
            '그림자 0 6 16 으로 짙어짐',
            '그림자 0 1 4 로 내려앉음 · 0.97 배',
            '소개 서비스 목록(시작하기 · 조회하기 · 진단하기, sm · 화살표)',
        ],
    },
    {
        key: 'common',
        cells: [
            '공통',
            '알약 · 굵게 600 · md 높이 48 · 좌우 22 · 16 / sm 높이 40 · 좌우 16 · 14',
            '화살표가 오른쪽으로 3 · 포커스는 링 2px(바깥 3)이 더해짐',
            '0.97 배로 줄어듦 · 동작 줄이기면 크기 그대로(색 · 그림자만)',
            '—',
        ],
    },
]

const MAIN_CTA_CODE = `import MainCtaLink from '@/components/composite/main-cta-link'

// 시작하기 — 어두운 면 위 파란 · 선 버튼(md)
<MainCtaLink href="/corp/home/technology-evaluation-model-selection" tone="primary">기술평가 시작하기</MainCtaLink>
<MainCtaLink href="/corp/k-bigx-report/innovation-growth-report" tone="line">K-BIGx 시작하기</MainCtaLink>

// 소개 서비스 목록 — 떠 있는 흰 버튼(sm · 화살표)
<MainCtaLink href="/corp/k-bigx-report/innovation-growth-report" tone="float" size="sm" hasArrow>조회하기</MainCtaLink>

// 외부 링크 — 새 창 + 화면 읽기에 '(새 창)'
<MainCtaLink href="https://www.kibo.or.kr/carbon/home" tone="float" size="sm" hasArrow isExternal>진단하기</MainCtaLink>`

export default ButtonGuidePage
