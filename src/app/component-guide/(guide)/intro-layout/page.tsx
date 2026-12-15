// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {
    IntroChips,
    IntroGuide,
    IntroGuideChips,
    IntroGuideList,
    IntroGuideTitle,
    IntroItem,
    IntroRow,
    IntroRows,
    IntroSplit,
    VisualCard,
} from '@/components/custom/intro-layout'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'IntroLayout'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

// 화면 구성 — 네 화면 모두 IntroMain → IntroHero → IntroSection × n → IntroGuide → IntroMore 순서이고, 구획 안 배치만 고른다.
const SCREEN_COLUMNS = [
    {key: 'screen', header: '화면 · 경로', align: 'start', rowHeader: true},
    {key: 'hero', header: 'IntroHero', align: 'start', wrap: true},
    {key: 'body', header: '구획 안 배치', align: 'start', wrap: true},
] as const

const SCREEN_ROWS = [
    {
        key: 'te',
        cells: [
            '기술평가 — /corp · /org /platform/technology-evaluation',
            '기본',
            'IntroRows · IntroRow · IntroSplit · IntroItem · IntroSectionHead',
        ],
    },
    {
        key: 'pe',
        cells: ['특허평가 — /platform/patent-evaluation', '기본', 'IntroCenter · IntroSplit · IntroItem'],
    },
    {key: 'bx', cells: ['K-BIGx 보고서 — /platform/k-bigx-report', 'isCompactTitle', 'IntroSplit']},
    {
        key: 'cn',
        cells: ['탄소중립 — /platform/carbon-neutrality', 'isCompactTitle', 'IntroSplit · IntroInfoItem'],
    },
]

const PART_COLUMNS = [
    {key: 'part', header: '부품', align: 'start', rowHeader: true},
    {key: 'use', header: '쓰임', align: 'start', wrap: true},
] as const

const PART_ROWS = [
    {key: 'main', cells: ['IntroMain', '<main id="main"> — 화면 맨 바깥. page-grain 노이즈를 단다.']},
    {key: 'hero', cells: ['IntroHero', '분류 표시 · 제목(글자 떠오름) · 설명 · 대표 사진 · 공유하기 줄(hasActions).']},
    {key: 'section', cells: ['IntroSection · IntroSectionHead', '구획 · 제목(글자 차오름) · 설명 · 주석.']},
    {
        key: 'rows',
        cells: [
            'IntroRows · IntroRow',
            '번호 | 제목 · 설명 | 그림. xl 미만에서는 그림이 글 아래로, 모바일은 한 칸으로 쌓인다.',
        ],
    },
    {
        key: 'split',
        cells: [
            'IntroSplit · IntroItem · IntroInfoItem',
            '왼쪽 제목(xl 에서 고정) | 오른쪽 항목 목록. IntroInfoItem(<li>) 목록은 introInfoListClassName 으로 감싼다.',
        ],
    },
    {key: 'center', cells: ['IntroCenter', '제목 · 문단 + 그림 한 장.']},
    {key: 'visual', cells: ['VisualCard', '예시 그림 카드 — 속 그림은 화면 파일이 만든다.']},
    {key: 'chips', cells: ['IntroChips · IntroBulletList', '칩 줄 · 글머리 목록.']},
    {
        key: 'guide',
        cells: [
            'IntroGuide · IntroGuideTitle · IntroGuideList · IntroGuideChips',
            '이용 안내 접이식(Accordion). 안의 소제목 · 글머리 목록 · 칩, 문단은 <p>.',
        ],
    },
    {
        key: 'more',
        cells: [
            'IntroMore',
            '다른 서비스 소개 보기 — current 를 뺀 카드 3장. 문구 · 순서는 content/service/intro-more.',
        ],
    },
]

const USAGE_CODE = `import {IntroGuide, IntroHero, IntroMain, IntroMore, IntroRow, IntroRows, IntroSection, IntroSectionHead, VisualCard} from '@/components/custom/intro-layout'

<IntroMain>
  <IntroHero titleId="hero-title" eyebrow="특허평가" titleLines={['특허의 가치 실현 가능성을', '확인하는 KPAS']}
    description={…} image={heroImage} mobileImage={heroMobileImage} imageAlt="…" hasActions={false} />
  <IntroSection titleId="sec-1">
    <IntroSectionHead titleId="sec-1" titleLines={['제목 첫 줄', '둘째 줄']} lead="설명" />
    <IntroRows>
      <IntroRow number={1} title="항목" description="설명" media={<VisualCard ariaLabel="…">…</VisualCard>} />
    </IntroRows>
  </IntroSection>
  <IntroGuide title="이용 안내">…</IntroGuide>
  <IntroMore current="patent-evaluation" userType={userType} />
</IntroMain>`

// 글자 역할 — theme/intro-layout.variants.ts 맨 위. 부품 · 화면 파일의 본문 글자는 이 상수에서 시작한다.
const ROLE_COLUMNS = [
    {key: 'name', header: '상수', align: 'start', rowHeader: true},
    {key: 'value', header: '클래스', align: 'start', wrap: true},
    {key: 'use', header: '쓰는 곳', align: 'start', wrap: true},
] as const

const ROLE_ROWS = [
    {
        key: 'heading',
        cells: [
            'introHeadingTextClassName',
            'typo-intro-heading-bold text-label-foreground break-keep text-balance',
            '구획 제목(IntroSectionHead · IntroCenter · IntroSplit) · 활용 탭 제목',
        ],
    },
    {
        key: 'subheading',
        cells: [
            'introSubheadingTextClassName',
            'typo-intro-subheading-bold text-label-foreground break-keep text-balance',
            '항목 제목 — IntroRow · IntroItem · IntroInfoItem · 다른 서비스 카드',
        ],
    },
    {
        key: 'lead',
        cells: [
            'introLeadTextClassName',
            'typo-intro-lead-regular text-foreground-subtle break-keep text-pretty',
            '히어로 · 구획 설명 · 2단 왼쪽 설명 · 항목 설명',
        ],
    },
    {
        key: 'body',
        cells: [
            'introBodyTextClassName',
            'typo-body-xl-regular text-foreground-subtle break-keep text-pretty',
            '글머리 목록 · 단계 설명',
        ],
    },
    {
        key: 'note',
        cells: ['introNoteTextClassName', 'typo-body-l-regular text-foreground-subtle', "구획 아래 '※ …' 주석"],
    },
]

const ROLE_CODE = `// theme/intro-<화면>.variants.ts — 역할 상수에 자리마다 다른 여백 · 정렬만 더한다.
import {introNoteTextClassName, introSubheadingTextClassName} from '@/components/theme/intro-layout.variants'

export const introCnDiffTitleClassName = \`\${introSubheadingTextClassName} mt-6\`
export const introPeNoteClassName = \`\${introNoteTextClassName} mt-3.5 text-center\``

const PROPS_ITEMS = [
    ['IntroMain', 'ariaLabelledby', '<main> 이름이 될 제목 id', 'undefined', 'string'],
    ['IntroHero', 'titleId', '제목(h1) id — section 의 aria-labelledby', '-', 'string'],
    ['IntroHero', 'eyebrow', '제목 위 분류 표시', '-', 'string'],
    ['IntroHero', 'titleLines', '제목 — 배열 한 칸이 한 줄', '-', 'readonly string[]'],
    ['IntroHero', 'description', '제목 아래 설명', '-', 'ReactNode'],
    ['IntroHero', 'image', '대표 사진', '-', 'StaticImageData'],
    ['IntroHero', 'mobileImage', '767px 이하에서 받는 사진. 없으면 image 를 잘라 쓴다', 'undefined', 'StaticImageData'],
    ['IntroHero', 'imageAlt', '사진 대체 텍스트', '-', 'string'],
    ['IntroHero', 'imagePosition', '사진 자르는 기준', "'center'", "'center' | 'top'"],
    ['IntroHero', 'hasActions', '공유하기 줄 표시', 'true', 'boolean'],
    ['IntroHero', 'hint', '공유하기 줄 왼쪽 안내', 'undefined', 'string'],
    ['IntroHero', 'actions', '공유하기 뒤 링크', 'undefined', 'ReactNode'],
    ['IntroHero', 'isCompactTitle', '긴 제목 — 제목 칸을 넓히고 글자를 한 단계 줄인다', 'false', 'boolean'],
    ['IntroSection', 'id', 'section id', 'undefined', 'string'],
    ['IntroSection', 'titleId', 'aria-labelledby 로 걸 제목 id', 'undefined', 'string'],
    ['IntroSection', 'ariaLabel', 'titleId 가 없을 때 이름', 'undefined', 'string'],
    ['IntroSectionHead', 'titleLines', '구획 제목(h2) 줄', '-', 'readonly string[]'],
    [
        'IntroSectionHead',
        'titleId · lead · note · className',
        '제목 id · 설명 · 주석 · 추가 클래스',
        'undefined',
        'string · ReactNode',
    ],
    ['IntroRow', 'number', '번호 — 숫자면 두 자리(01)로', '-', 'number | string'],
    ['IntroRow', 'title', '항목 제목(h3)', '-', 'string'],
    ['IntroRow', 'titleSub · description · note', '제목 옆 작은 글 · 설명 · 주석', 'undefined', 'string · ReactNode'],
    ['IntroRow', 'children · media', '설명 아래(칩 등) · 오른쪽 그림', 'undefined', 'ReactNode'],
    ['IntroCenter', 'titleLines', '제목(h2) 줄', '-', 'readonly string[]'],
    [
        'IntroCenter',
        'titleId · texts · media',
        '제목 id · 문단 목록 · 그림',
        'undefined',
        'string · ReactNode[] · ReactNode',
    ],
    ['IntroCenter', 'isCentered', '제목 · 설명 가운데 정렬', 'false', 'boolean'],
    ['IntroSplit', 'titleLines', '왼쪽 제목 줄', '-', 'readonly string[]'],
    ['IntroSplit', 'titleAs', '제목 단계. 다른 제목 아래에 놓일 때만 내린다', "'h2'", "'h2' | 'h3'"],
    [
        'IntroSplit',
        'titleId · texts · note · leftExtra',
        '제목 id · 왼쪽 문단 · 주석 · 왼쪽 아래(버튼 등)',
        'undefined',
        'string · ReactNode',
    ],
    ['IntroSplit', 'children', '오른쪽 목록(IntroItem · IntroInfoItem)', '-', 'ReactNode'],
    ['IntroItem · IntroInfoItem', 'title', '항목 제목(h3)', '-', 'string'],
    ['IntroItem · IntroInfoItem', 'description · media', '설명 · 설명 아래 그림', 'undefined', 'ReactNode'],
    ['IntroItem', 'children', '설명 아래(글머리 등)', 'undefined', 'ReactNode'],
    ['VisualCard', 'tone', '옅은 면 · 어두운 면', "'light'", "'light' | 'dark'"],
    ['VisualCard', 'isTall · isFlush', '키 큰 카드 · 여백 없음(사진 꽉 채움)', 'undefined', 'boolean'],
    ['VisualCard', 'tag', "오른쪽 위 꼬리표(예: '예시', aria-hidden)", 'undefined', 'string'],
    ['VisualCard', 'ariaLabel', '주면 role="img" 로 한 문장을 읽힌다', 'undefined', 'string'],
    ['IntroChips · IntroGuideChips', 'items', '칩 글자', '-', 'readonly string[]'],
    ['IntroBulletList · IntroGuideList', 'items', '글머리 항목', '-', 'readonly ReactNode[]'],
    ['IntroGuide', 'title', '접이식 제목', '-', 'string'],
    ['IntroGuide', 'isOpen', '처음부터 펼침', 'true', 'boolean'],
    ['IntroMore', 'current', '지금 화면 — 그 카드는 뺀다', '-', 'IntroServiceKey'],
    ['IntroMore', 'userType', '카드 링크 경로', "'corp'", "'corp' | 'org'"],
] as const

const IntroLayoutGuidePage = () => (
    <GuidePageShell
        title="IntroLayout"
        description="서비스 소개 화면(기술평가 · 특허평가 · K-BIGx 보고서 · 탄소중립)이 함께 쓰는 기사형 배치 부품입니다."
        related={['/component-guide/intro-screens', '/component-guide/motion', '/component-guide/accordion']}
    >
        <GuideSection
            name="화면 구성"
            description={
                <>
                    네 화면 모두 IntroMain → IntroHero → IntroSection(여러 개) → IntroGuide → IntroMore 순서입니다.
                    <br />
                    기업 · 기관이 같은 화면을 쓰고 userType 으로 링크만 바뀝니다.
                </>
            }
        >
            <Table caption="화면별 구성" columns={SCREEN_COLUMNS} rows={SCREEN_ROWS} size="md" />
            <p className="typo-body-l-regular text-label-foreground">
                실제 모습:{' '}
                <Link href="/corp/platform/technology-evaluation" className={LINK_CLASS}>
                    기술평가
                </Link>{' '}
                ·{' '}
                <Link href="/corp/platform/patent-evaluation" className={LINK_CLASS}>
                    특허평가
                </Link>{' '}
                ·{' '}
                <Link href="/corp/platform/k-bigx-report" className={LINK_CLASS}>
                    K-BIGx 보고서
                </Link>{' '}
                ·{' '}
                <Link href="/corp/platform/carbon-neutrality" className={LINK_CLASS}>
                    탄소중립
                </Link>
                . 구획 안 그림은 화면 파일이 만듭니다(
                <Link href="/component-guide/intro-screens" className={LINK_CLASS}>
                    IntroScreens
                </Link>
                ).
            </p>
        </GuideSection>

        <GuideSection name="기본 사용">
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <Table caption="부품 목록" columns={PART_COLUMNS} rows={PART_ROWS} size="md" />
            <GuideBulletList
                items={[
                    '화면 고유 그림 · 연출은 화면 파일(custom/intro-<화면>*)이 media · children 자리에 끼웁니다.',
                    '스타일은 theme/intro-layout.variants.ts, 글자 크기는 typo-intro-*, 어두운 그림 카드 색은 intro-visual-dark* 토큰입니다.',
                    '제목 줄바꿈은 titleLines 배열 한 칸 = 한 줄입니다.',
                    '<br /> 로 나눈 설명 줄은 introLineClassName 으로 감쌉니다 — 폭이 되면 그 줄 그대로, 좁은 모바일에서만 그 줄 안에서 고르게 나뉩니다.',
                ]}
            />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="부품 옵션"
                    description="IntroHero isCompactTitle(긴 제목) · IntroCenter isCentered(가운데 정렬) · VisualCard tone · isTall · isFlush 입니다."
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <VisualCard ariaLabel="옅은 면 예시 그림 카드" tag="예시">
                            <p className="typo-body-l-regular text-foreground-subtle">tone=&quot;light&quot;</p>
                        </VisualCard>
                        <VisualCard tone="dark" ariaLabel="어두운 면 예시 그림 카드">
                            <p className="typo-body-l-regular">tone=&quot;dark&quot;</p>
                        </VisualCard>
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="글자 역할"
                    description={
                        <>
                            네 화면이 함께 쓰는 글자 크기 + 색 조합입니다. 같은 역할은 이 상수에서 시작하고 여백 ·
                            정렬만 더합니다.
                            <br />
                            크기는 tokens.json 의 typo-intro-*, 조합은 이 상수만 고치면 네 화면에 함께 반영됩니다.
                        </>
                    }
                >
                    <Table caption="글자 역할 상수" columns={ROLE_COLUMNS} rows={ROLE_ROWS} size="md" />
                    <CodeBlock code={ROLE_CODE} language="ts" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="조합 예시" description="행 목록 · 2단 배치 · 이용 안내를 실제 부품으로 그린 모습입니다.">
            <IntroRows>
                <IntroRow
                    number={1}
                    title="행 목록 항목"
                    description="번호 | 제목 · 설명 | 그림 세 칸입니다. xl 미만에서는 그림이 아래로 내려갑니다."
                    media={
                        <VisualCard ariaLabel="예시 그림 자리" tag="예시">
                            <p className="typo-body-l-regular text-foreground-subtle">화면 고유 그림</p>
                        </VisualCard>
                    }
                >
                    <IntroChips items={['칩 하나', '칩 둘']} />
                </IntroRow>
            </IntroRows>
            <IntroSplit
                titleAs="h3"
                titleLines={['고정 제목', '2단 배치']}
                texts={['왼쪽은 xl 에서 헤더 아래에 고정됩니다.']}
            >
                <IntroItem
                    title="오른쪽 항목"
                    description="설명 아래에 그림을 둡니다."
                    media={
                        <VisualCard tone="dark" ariaLabel="예시 그림 자리(어두운 면)">
                            <p className="typo-body-l-regular">화면 고유 그림</p>
                        </VisualCard>
                    }
                />
            </IntroSplit>
            <IntroGuide title="이용 안내(접이식)">
                <IntroGuideTitle>소제목 + 문단</IntroGuideTitle>
                <p>본문 문단은 &lt;p&gt; 를 그대로 씁니다.</p>
                <IntroGuideTitle>소제목 + 글머리 목록</IntroGuideTitle>
                <IntroGuideList items={['글머리 항목 하나', '글머리 항목 둘']} />
                <IntroGuideTitle>소제목 + 칩</IntroGuideTitle>
                <IntroGuideChips items={['칩 하나', '칩 둘']} />
            </IntroGuide>
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList
                items={[
                    '히어로 위 분류 표시(eyebrow)는 꾸밈 글자라 <div> 입니다. 제목은 h1 하나, 구획 제목은 h2, 항목 제목은 h3, 이용 안내 안 소제목(IntroGuideTitle)은 접이식 머리(h3) 아래라 h4 입니다[6.4.2].',
                    '동작 줄이기 설정이면 글자 연출 · 떠오름이 꺼지고 처음부터 다 보입니다[6.3.1].',
                    '뜻이 있는 그림은 VisualCard 에 ariaLabel(role="img")을 주고, 속 그림은 aria-hidden 으로 둡니다[5.1.1].',
                    '축소한 화면 목업 속 10px 미만 글자는 DecoText(custom/deco-text)로 그립니다. aria-hidden 그림 안에서만 씁니다.',
                    'IntroMore 카드 사진은 꾸밈(alt="")이고 카드 제목이 링크 이름이 됩니다.',
                ]}
            />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable caption="IntroLayout 부품 Props" items={PROPS_ITEMS} />
        </GuideSection>
    </GuidePageShell>
)

export default IntroLayoutGuidePage
