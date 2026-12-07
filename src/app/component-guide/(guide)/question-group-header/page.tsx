// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ChipRadio, ChipRadioGroup} from '@/components/composite/chip'
import {
    QuestionGroupHeader,
    QuestionGroupHeaderDescription,
    QuestionGroupHeaderTitle,
} from '@/components/composite/question-group-header'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'QuestionGroupHeader'}

const USAGE_CODE = `import {
  QuestionGroupHeader,
  QuestionGroupHeaderDescription,
  QuestionGroupHeaderTitle,
} from '@/components/composite/question-group-header'

<QuestionGroupHeader>
  <QuestionGroupHeaderTitle>신청기술의 기술 구분을 선택해 주세요.</QuestionGroupHeaderTitle>
  <QuestionGroupHeaderDescription>
    선택에 따라 아래 기술의 차별성 문항이 분기 노출됩니다
  </QuestionGroupHeaderDescription>
</QuestionGroupHeader>`

const TITLE_ONLY_CODE = `<QuestionGroupHeader>
  <QuestionGroupHeaderTitle>신청기술의 기술 구분을 선택해 주세요.</QuestionGroupHeaderTitle>
</QuestionGroupHeader>`

const BRANCH_CODE = `{/* 제목에 id 를 주고 선택 묶음의 aria-labelledby 로 잇는다 */}
<div className="flex flex-col gap-6">
  <QuestionGroupHeader>
    <QuestionGroupHeaderTitle id="tech-category-title">
      신청기술의 기술 구분을 선택해 주세요.
    </QuestionGroupHeaderTitle>
    <QuestionGroupHeaderDescription>
      선택에 따라 아래 기술의 차별성 문항이 분기 노출됩니다
    </QuestionGroupHeaderDescription>
  </QuestionGroupHeader>
  <ChipRadioGroup name="technologyCategory" aria-labelledby="tech-category-title" defaultValue="expert">
    <ChipRadio size="md" value="expert">전문기술</ChipRadio>
    <ChipRadio size="md" value="skilled">숙련기술</ChipRadio>
  </ChipRadioGroup>
  {/* 선택에 따라 보여줄 QuestionList */}
</div>`

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'question-group-header',
        cells: [
            '문항 묶음 앞의 안내 문장',
            <code key="component">QuestionGroupHeader</code>,
            '헤딩이 아닌 p 입니다. 문서 목차 구조에 들어가지 않습니다.',
        ],
    },
    {
        key: 'sub-section-header',
        cells: [
            '카드 안 구획의 제목',
            <Link key="component" href="/component-guide/sub-section-header" className={LINK_CLASS}>
                SubSectionHeader
            </Link>,
            'h3 헤딩입니다. 구획을 나눌 때 씁니다.',
        ],
    },
    {
        key: 'section-header',
        cells: [
            '화면 · 카드의 큰 제목',
            <Link key="component" href="/component-guide/section-header" className={LINK_CLASS}>
                SectionHeader
            </Link>,
            '헤딩 레벨을 갖는 섹션 제목입니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    ['QuestionGroupHeader', 'children', 'Title 과 Description 을 넣습니다.', '-', 'ReactNode'],
    [
        'QuestionGroupHeader',
        'className · div 속성',
        '바깥 div 에 전달됩니다. 기본 배치는 flex flex-col gap-1 입니다.',
        'undefined',
        "ComponentProps<'div'>",
    ],
    ['QuestionGroupHeaderTitle', 'children', '문항 묶음의 안내 제목입니다.', '-', 'ReactNode'],
    [
        'QuestionGroupHeaderTitle',
        'id · className · p 속성',
        '제목 p 에 전달됩니다. id 는 선택 묶음의 aria-labelledby 와 이을 때 씁니다.',
        'undefined',
        "ComponentProps<'p'>",
    ],
    ['QuestionGroupHeaderDescription', 'children', '제목 아래 분기 조건 등 보조 설명입니다.', '-', 'ReactNode'],
    [
        'QuestionGroupHeaderDescription',
        'className · p 속성',
        '설명 p 에 전달됩니다.',
        'undefined',
        "ComponentProps<'p'>",
    ],
] as const

const A11Y_ITEMS = [
    <>
        바깥은 <code>div</code>, 제목과 설명은 <code>p</code> 입니다. 헤딩 · <code>role</code> 이 없어 안내 문장으로
        읽힙니다[6.4.2].
    </>,
    <>
        제목은 바로 아래 선택 묶음의 이름으로 자동 연결되지 않습니다. 제목에 <code>id</code> 를 주고 묶음에{' '}
        <code>aria-labelledby</code> 를 걸거나, 묶음에 <code>aria-label</code> 을 줍니다[7.4.1].
    </>,
    '제목 → 설명 순서로 DOM 에 놓여 보이는 순서와 읽는 순서가 같습니다[7.3.1].',
    '분기 조건은 설명 문장으로 전달합니다. 색 · 위치에만 맡기지 않습니다[5.3.2].',
]

const QuestionGroupHeaderGuidePage = () => (
    <GuidePageShell
        title="QuestionGroupHeader"
        description="문항 묶음 앞에서 질문 주제와 분기 조건을 안내하는 헤더입니다."
        related={['/component-guide/question-list', '/component-guide/chip', '/component-guide/sub-section-header']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    문항 목록이나 선택 컨트롤 위에 둡니다.
                    <br />
                    제목은 <code>typo-body-xl-medium</code>, 설명은 <code>typo-caption-regular</code> 입니다.
                </>
            }
        >
            <QuestionGroupHeader>
                <QuestionGroupHeaderTitle>신청기술의 기술 구분을 선택해 주세요.</QuestionGroupHeaderTitle>
                <QuestionGroupHeaderDescription>
                    선택에 따라 아래 기술의 차별성 문항이 분기 노출됩니다
                </QuestionGroupHeaderDescription>
            </QuestionGroupHeader>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="제목만 사용" description="보조 설명이 없으면 Description 을 생략합니다.">
                    <QuestionGroupHeader>
                        <QuestionGroupHeaderTitle>신청기술의 기술 구분을 선택해 주세요.</QuestionGroupHeaderTitle>
                    </QuestionGroupHeader>
                    <CodeBlock code={TITLE_ONLY_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="선택 안내와 분기 문항"
                    description={
                        <>
                            헤더 아래에 ChipRadio 선택을 두고, 선택에 따라 보여줄 문항을{' '}
                            <Link href="/component-guide/question-list" className={LINK_CLASS}>
                                QuestionList
                            </Link>{' '}
                            로 잇습니다.
                        </>
                    }
                >
                    <div className="flex flex-col gap-6">
                        <QuestionGroupHeader>
                            <QuestionGroupHeaderTitle id="guide-tech-category-title">
                                신청기술의 기술 구분을 선택해 주세요.
                            </QuestionGroupHeaderTitle>
                            <QuestionGroupHeaderDescription>
                                선택에 따라 아래 기술의 차별성 문항이 분기 노출됩니다
                            </QuestionGroupHeaderDescription>
                        </QuestionGroupHeader>
                        <ChipRadioGroup aria-labelledby="guide-tech-category-title" defaultValue="expert">
                            <ChipRadio size="md" value="expert">
                                전문기술
                            </ChipRadio>
                            <ChipRadio size="md" value="skilled">
                                숙련기술
                            </ChipRadio>
                        </ChipRadioGroup>
                    </div>
                    <CodeBlock code={BRANCH_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="헤딩이 필요한지로 구분합니다.">
            <Table
                caption="QuestionGroupHeader · SubSectionHeader · SectionHeader 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="QuestionGroupHeader Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default QuestionGroupHeaderGuidePage
