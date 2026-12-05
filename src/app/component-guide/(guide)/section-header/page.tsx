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
import {Button} from '@/components/ui/button'
import {
    SectionHeader,
    SectionHeaderAction,
    SectionHeaderDescription,
    SectionHeaderTitle,
} from '@/components/composite/section-header'
import {ListMarker} from '@/components/custom/list-marker'

export const metadata: Metadata = {title: 'SectionHeader'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'
const DEMO_FRAME = 'border-border rounded-xl border p-6'

const USAGE_CODE = `import {
  SectionHeader,
  SectionHeaderAction,
  SectionHeaderDescription,
  SectionHeaderTitle,
} from '@/components/composite/section-header'

<SectionHeader>
  <SectionHeaderTitle>부분발송 이메일등록</SectionHeaderTitle>
  <SectionHeaderDescription>
    안내문을 추가로 받으실 이메일 주소를 입력해 주세요.
  </SectionHeaderDescription>
</SectionHeader>`

const USAGE_CODE_SIZE = `<SectionHeader>
  <SectionHeaderTitle size="lg">대표자 이력</SectionHeaderTitle>
  <SectionHeaderDescription size="lg">
    등록된 대표자 이력을 확인해 주세요.
  </SectionHeaderDescription>
</SectionHeader>`

const USAGE_CODE_ACTION = `<SectionHeader>
  <SectionHeaderTitle>기업정보</SectionHeaderTitle>
  <SectionHeaderDescription>
    <span aria-hidden="true" className="text-error-500">*</span> 표시 항목은 필수 입력 항목입니다.
  </SectionHeaderDescription>
  <SectionHeaderAction>
    <Button variant="tertiary" size="sm">
      최근 입력 정보 불러오기
    </Button>
  </SectionHeaderAction>
</SectionHeader>`

const USAGE_CODE_LIST = `<SectionHeader>
  <SectionHeaderTitle>대표자 경력사항</SectionHeaderTitle>
  <SectionHeaderDescription asChild>
    <ul className="flex list-none flex-col gap-2">
      <li className="flex">
        <ListMarker />
        <span>대표자 경력사항의 모든 정보는 필수 입력정보입니다.</span>
      </li>
      <li className="flex">
        <ListMarker />
        <span>대표자의 경력사항을 현 직장 근무경력을 포함하여 최근 경력부터 과거순으로 차례대로 입력해주십시오.</span>
      </li>
    </ul>
  </SectionHeaderDescription>
  <SectionHeaderAction>
    <Button variant="tertiary" size="sm">입력도우미</Button>
  </SectionHeaderAction>
</SectionHeader>`

const COMPOSITION_COLUMNS = [
    {key: 'name', header: '이름', align: 'start', rowHeader: true},
    {key: 'desc', header: '설명', align: 'start', wrap: true},
] as const

const COMPOSITION = [
    [
        'SectionHeader',
        '제목 · 설명 · 액션을 감싸는 div 입니다. 액션이 있으면 제목 · 설명은 왼쪽, 액션은 오른쪽에 놓입니다.',
    ],
    ['SectionHeaderTitle', '섹션 제목입니다. 기본 h2 이고, as 로 h3 · h4 로 내릴 수 있습니다.'],
    ['SectionHeaderDescription', '제목 아래 설명입니다. 기본은 p 이고, asChild 로 ul 등 다른 요소를 쓸 수 있습니다.'],
    ['SectionHeaderAction', '오른쪽에 놓이는 버튼 등 액션 영역입니다. 선택입니다.'],
] as const

const SIZE_COLUMNS = [
    {key: 'size', header: 'size', align: 'start', rowHeader: true},
    {key: 'title', header: '제목', align: 'start'},
    {key: 'description', header: '설명', align: 'start'},
] as const

const SIZE_ROWS = [
    {
        key: 'md',
        cells: [
            <code key="s">md (기본)</code>,
            <code key="t">typo-h4-bold</code>,
            <code key="d">typo-body-xl-regular</code>,
        ],
    },
    {
        key: 'lg',
        cells: [<code key="s">lg</code>, <code key="t">typo-h1-bold</code>, <code key="d">typo-title-m-regular</code>],
    },
]

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'section-header',
        cells: [
            '페이지 안 섹션의 제목',
            <code key="c">SectionHeader</code>,
            '기본 h2 입니다. 상위 제목 아래에 놓이면 as 로 h3 · h4 로 내립니다.',
        ],
    },
    {
        key: 'sub-section-header',
        cells: [
            '섹션 안의 하위 구획 제목',
            <Link key="c" href="/component-guide/sub-section-header" className={LINK_CLASS}>
                SubSectionHeader
            </Link>,
            'h3 고정이며 글자가 한 단계 작습니다. h2 섹션 안에서 씁니다.',
        ],
    },
    {
        key: 'step-header',
        cells: [
            '단계형 화면의 단계 제목과 진행바',
            <Link key="c" href="/component-guide/step-header" className={LINK_CLASS}>
                StepHeader
            </Link>,
            'h2 제목 · 설명 · 진행바를 한 묶음으로 둡니다. 제목 크기는 SectionHeader size="lg" 와 같습니다.',
        ],
    },
    {
        key: 'service-intro-banner',
        cells: [
            '화면 제목 아래 서비스 소개',
            <Link key="c" href="/component-guide/service-intro-banner" className={LINK_CLASS}>
                ServiceIntroBanner
            </Link>,
            '분류어 · 제목 · 설명 · 그림을 함께 놓는 소개 영역입니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        제목은 기본 <code>h2</code>, 설명은 <code>p</code> 입니다.
        <br />
        상위 제목 아래에 놓이면 <code>as</code> 로 <code>h3</code> · <code>h4</code> 로 내려 헤딩 단계를 건너뛰거나
        겹치지 않게 합니다[6.4.2].
    </>,
    <>
        여러 줄 안내는 <code>asChild</code> + <code>ul</code>/<code>li</code> 로 넣어 목록 구조를 유지합니다[8.1.1].
    </>,
    <>
        필수 표시 <code>*</code> 는 <code>aria-hidden</code> 으로 숨기고,
        <br />
        &quot;표시 항목은 필수 입력 항목입니다&quot; 문구를 함께 두어 색에만 의존하지 않습니다[5.3.1].
    </>,
    <>액션 버튼에는 글자로 된 이름을 넣습니다[6.4.3].</>,
]

const PROPS_ITEMS = [
    ['SectionHeader', 'className', '바깥 div 에 덧붙일 클래스입니다.', 'undefined', 'string'],
    ['SectionHeader', '그 밖의 div 속성', 'div 에 그대로 전달됩니다.', '-', "ComponentPropsWithoutRef<'div'>"],
    [
        'SectionHeaderTitle',
        'size',
        '제목 크기입니다. md 는 typo-h4-bold, lg 는 typo-h1-bold 입니다.',
        "'md'",
        "'md' | 'lg'",
    ],
    [
        'SectionHeaderTitle',
        'as',
        '제목 단계입니다. 상위 제목 아래 놓일 때만 내립니다. 크기는 size 로 따로 정합니다.',
        "'h2'",
        "'h2' | 'h3' | 'h4'",
    ],
    [
        'SectionHeaderTitle',
        '그 밖의 h2 속성',
        'className · id 등은 제목에 그대로 전달됩니다.',
        '-',
        "ComponentPropsWithoutRef<'h2'>",
    ],
    [
        'SectionHeaderDescription',
        'size',
        '설명 크기입니다. md 는 typo-body-xl-regular, lg 는 typo-title-m-regular 입니다.',
        "'md'",
        "'md' | 'lg'",
    ],
    [
        'SectionHeaderDescription',
        'asChild',
        'true 이면 p 대신 자식 요소(ul 등)에 설명 스타일을 입힙니다.',
        'false',
        'boolean',
    ],
    [
        'SectionHeaderDescription',
        '그 밖의 p 속성',
        'className 등은 설명에 그대로 전달됩니다.',
        '-',
        "ComponentPropsWithoutRef<'p'>",
    ],
    ['SectionHeaderAction', 'className', '액션 영역에 덧붙일 클래스입니다.', 'undefined', 'string'],
    ['SectionHeaderAction', '그 밖의 div 속성', 'div 에 그대로 전달됩니다.', '-', "ComponentPropsWithoutRef<'div'>"],
] as const

const SectionHeaderGuidePage = () => (
    <GuidePageShell
        title="SectionHeader"
        description="페이지 안 섹션의 맨 위에 두는 제목 · 설명 묶음입니다."
        related={[
            '/component-guide/sub-section-header',
            '/component-guide/step-header',
            '/component-guide/service-intro-banner',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>SectionHeader</code> 안에 <code>SectionHeaderTitle</code> 과{' '}
                    <code>SectionHeaderDescription</code> 을 넣습니다.
                    <br />
                    설명은 생략할 수 있습니다.
                </>
            }
        >
            <div className={DEMO_FRAME}>
                <SectionHeader>
                    <SectionHeaderTitle as="h3">부분발송 이메일등록</SectionHeaderTitle>
                    <SectionHeaderDescription>
                        안내문을 추가로 받으실 이메일 주소를 입력해 주세요.
                    </SectionHeaderDescription>
                </SectionHeader>
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <Table
                caption="SectionHeader 구성 요소 목록"
                columns={COMPOSITION_COLUMNS}
                rows={COMPOSITION.map(([name, description]) => ({
                    key: name,
                    cells: [<code key="name">{name}</code>, description],
                }))}
                size="md"
            />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>size</code> 로 제목 · 설명 크기를 고릅니다.
                    <br />
                    페이지 제목 아래에 화면 제목이 한 단계 더 있으면 제목과 설명에 모두 <code>
                        size=&quot;lg&quot;
                    </code>{' '}
                    를 줍니다.
                </>
            }
        >
            <Table caption="size 값별 타이포그래피" columns={SIZE_COLUMNS} rows={SIZE_ROWS} size="md" />
            <div className={DEMO_FRAME}>
                <SectionHeader>
                    <SectionHeaderTitle as="h3" size="lg">
                        대표자 이력
                    </SectionHeaderTitle>
                    <SectionHeaderDescription size="lg">등록된 대표자 이력을 확인해 주세요.</SectionHeaderDescription>
                </SectionHeader>
            </div>
            <CodeBlock code={USAGE_CODE_SIZE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="오른쪽 액션"
                    description={
                        <>
                            <code>SectionHeaderAction</code> 을 넣으면 제목 · 설명은 왼쪽, 액션은 오른쪽에 놓입니다.
                            <br />
                            버튼은 <code>variant=&quot;tertiary&quot;</code> · <code>size=&quot;sm&quot;</code> 을
                            씁니다.
                        </>
                    }
                >
                    <div className={DEMO_FRAME}>
                        <SectionHeader>
                            <SectionHeaderTitle as="h4">기업정보</SectionHeaderTitle>
                            <SectionHeaderDescription>
                                <span aria-hidden="true" className="text-error-500">
                                    *
                                </span>{' '}
                                표시 항목은 필수 입력 항목입니다.
                            </SectionHeaderDescription>
                            <SectionHeaderAction>
                                <Button variant="tertiary" size="sm">
                                    최근 입력 정보 불러오기
                                </Button>
                            </SectionHeaderAction>
                        </SectionHeader>
                    </div>
                    <CodeBlock code={USAGE_CODE_ACTION} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="리스트형 설명"
                    description={
                        <>
                            안내가 여러 줄이면 <code>SectionHeaderDescription</code> 에 <code>asChild</code> 를 주고{' '}
                            <code>ul</code> + <code>ListMarker</code> 목록을 넣습니다.
                        </>
                    }
                >
                    <div className={DEMO_FRAME}>
                        <SectionHeader>
                            <SectionHeaderTitle as="h4">대표자 경력사항</SectionHeaderTitle>
                            <SectionHeaderDescription asChild>
                                <ul className="flex list-none flex-col gap-2">
                                    <li className="flex">
                                        <ListMarker />
                                        <span>대표자 경력사항의 모든 정보는 필수 입력정보입니다.</span>
                                    </li>
                                    <li className="flex">
                                        <ListMarker />
                                        <span>
                                            대표자의 경력사항을 현 직장 근무경력을 포함하여 최근 경력부터 과거순으로
                                            차례대로 입력해주십시오.
                                        </span>
                                    </li>
                                </ul>
                            </SectionHeaderDescription>
                            <SectionHeaderAction>
                                <Button variant="tertiary" size="sm">
                                    입력도우미
                                </Button>
                            </SectionHeaderAction>
                        </SectionHeader>
                    </div>
                    <CodeBlock code={USAGE_CODE_LIST} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="제목의 단계와 단계형 화면 여부로 고릅니다.">
            <Table caption="제목 영역 컴포넌트 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="SectionHeader Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default SectionHeaderGuidePage
