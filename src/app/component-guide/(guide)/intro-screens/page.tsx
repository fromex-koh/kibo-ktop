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

export const metadata: Metadata = {title: 'IntroScreens'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import '@/styles/intro-carbon-neutrality.css'
import {IntroCarbonNeutrality} from '@/components/custom/intro-carbon-neutrality'

// 기업 · 기관 /platform/<화면>/page.tsx — 화면 본문 한 벌 + 그 화면 그림 CSS 를 page.tsx 가 직접 import 한다[PB-18].
const CarbonNeutralityPage = () => <IntroCarbonNeutrality userType="corp" />`

const PROPS_ITEMS = [
    [
        'IntroTechnologyEvaluation · IntroPatentEvaluation · IntroKBigxReport · IntroCarbonNeutrality',
        'userType',
        '화면 안 링크 · 다른 서비스 카드를 회원 유형 경로로 바꾼다',
        "'corp'",
        "'corp' | 'org'",
    ],
] as const

const FIGURE_COLUMNS = [
    {key: 'section', header: '구획', align: 'start', rowHeader: true},
    {key: 'part', header: '부품', align: 'start', wrap: true},
    {key: 'desc', header: '모습 · 동작', align: 'start', wrap: true},
] as const

type FigureRow = {key: string; cells: [string, string, string]}

type ScreenBlock = {
    id: string
    title: string
    slug: string
    root: string
    files: string
    rows: FigureRow[]
}

// 화면별 그림 — 구획 순서. 배치(IntroRow · IntroSplit 등)는 IntroLayout 가이드, 여기는 화면 파일이 만드는 그림만.
const SCREENS: ScreenBlock[] = [
    {
        id: 'te',
        title: '기술평가',
        slug: 'technology-evaluation',
        root: 'IntroTechnologyEvaluation',
        files: 'custom/intro-technology-evaluation(-visuals · -process · -report · -usage) · theme/intro-technology-evaluation.variants · styles/intro-technology-evaluation.css',
        rows: [
            {
                key: 'model',
                cells: [
                    '01 세 가지 평가모형',
                    'ChecklistFigure · ScoreCardFigure',
                    'IntroRow 3줄(KTRS-FM · Tech-Index · 투자모형)의 그림 카드 — 점검표 · 점수 카드가 화면에 들어오면 차례로 채워지고 숫자는 0 → 값으로 차오른다(CountUp · useFigurePhase).',
                ],
            },
            {
                key: 'process',
                cells: [
                    '신청부터 결과 확인까지',
                    'ProcessDemo',
                    '왼쪽 단계 목록(펼침) + 오른쪽 화면 슬라이드(이전 · 다음 화면이 반투명하게 보임). 4.5초마다 다음 단계, 끌어서 넘길 수 있다.',
                ],
            },
            {
                key: 'report',
                cells: [
                    '보고서로 바로 확인',
                    'ReportDevices',
                    '모형 탭 + 노트북(결과 판 · 조회 목록) · 휴대폰(모바일 요약) 화면 예시. 글자 크기가 화면 폭에 따라 한 덩어리로 바뀐다.',
                ],
            },
            {
                key: 'ktrs-fm',
                cells: [
                    '02 신속표준모형',
                    'KtrsFmCountFigure · KtrsFmTimeFigure',
                    'IntroSplit 오른쪽 항목 그림 — 평가 항목수 막대(KTRS 31 · KTRS-SM 21 · KTRS-FM 10, 왼쪽부터 자람) · 예상 평가 시간 원(30분 → 5분, 두 원이 함께 채워지고 5분 원이 먼저 끝남).',
                ],
            },
            {
                key: 'index',
                cells: [
                    '03 혁신성장역량 점수',
                    'DistributionFigure · PartsFigure',
                    'IntroSplit 오른쪽 항목 그림 — 0 ~ 100점 지수의 기업 점수 분포(우리 기업 점) · 4대 부문(인프라 · 투입 · 활동 · 성과) 점수.',
                ],
            },
            {
                key: 'invest',
                cells: [
                    '04 투자용 평가등급',
                    'StrandsFigure · InvestmentRows · InvestmentFeatureIcon',
                    '전문가 · AI 두 갈래 띠가 모여 등급이 되는 그림 + 특징 아이콘 줄. 선 색은 성장 intro-te-strand-growth(청록) · 밸류업 intro-te-strand-value(보라)로 라이트 · 다크가 같다.',
                ],
            },
            {
                key: 'usage',
                cells: [
                    '기업과 기관이 할 수 있는 일',
                    'UsageTabs',
                    '[기업][기관] 탭 + 어두운 사진 카드(intro-visual-dark 토큰). 처음 탭은 지금 머리글의 기업 · 기관을 따른다. 스크롤 연출 없음.',
                ],
            },
        ],
    },
    {
        id: 'pe',
        title: '특허평가',
        slug: 'patent-evaluation',
        root: 'IntroPatentEvaluation',
        files: 'custom/intro-patent-evaluation(-visuals) · theme/intro-patent-evaluation.variants · styles/intro-patent-evaluation.css',
        rows: [
            {
                key: 'flow',
                cells: [
                    '01 특허번호로 가치 확인',
                    'IntroPeFlowFigure',
                    '특허번호 카드 → 세 갈래 띠 → 특허 평가등급 칸이 차례로 나타난다.',
                ],
            },
            {
                key: 'search',
                cells: [
                    '02 특허 안과 밖',
                    'IntroPeSearchFigure · IntroPeIndicatorFigure · IntroPeDonutFigure',
                    '검색칸에 특허번호가 한 글자씩 입력 → 조회(반복) · 내재적 ↔ 외재적 지표 전환(이름 버튼을 누르면 그 지표에서 멈춤) · 세 조각 원이 한 조각씩 강조(intro-pe-pie-* 토큰).',
                ],
            },
            {
                key: 'report',
                cells: [
                    '03 등급과 보고서',
                    'IntroPeReportFigure',
                    '넓은 판(aspect-intro-wide · 모바일 aspect-intro-pe-report-mobile) 위에서 결과 보고서 세 쪽을 차례로 넘긴다(반복).',
                ],
            },
        ],
    },
    {
        id: 'bx',
        title: 'K-BIGx 보고서',
        slug: 'k-bigx-report',
        root: 'IntroKBigxReport',
        files: 'custom/intro-k-bigx-report(-visuals) · theme/intro-k-bigx-report.variants · styles/intro-k-bigx-report.css',
        rows: [
            {
                key: 'fan',
                cells: [
                    '01 보고서 한 권',
                    'IntroBxFanFigure',
                    '보고서 카드 5장이 겹쳤다가 부채꼴로 펼쳐지고(origin-intro-bx-fan · intro-bx-fan-* 그러데이션) 수치 칩이 나타난다.',
                ],
            },
            {
                key: 'info',
                cells: [
                    '02 확인할 수 있는 정보',
                    'IntroBxInfoList',
                    'IntroSplit 오른쪽 그림 카드 4장(구성 · 동종 비교 · 특허 · 성장) — 화면에 들어올 때마다 목록 · 원 · 막대가 한 번 채워진다. 우리 기업 막대는 intro-bx-me.',
                ],
            },
            {
                key: 'search',
                cells: [
                    '03 검색하면 바로, 보고서는 PDF로',
                    'IntroBxSearchFigure · IntroBxPdfFigure',
                    '엇갈린 카드 2장 — 검색 → 고르기 · PDF 내려받기 장면이 보이는 동안 반복된다.',
                ],
            },
        ],
    },
    {
        id: 'cn',
        title: '탄소중립',
        slug: 'carbon-neutrality',
        root: 'IntroCarbonNeutrality',
        files: 'custom/intro-carbon-neutrality(-visuals) · theme/intro-carbon-neutrality.variants · styles/intro-carbon-neutrality.css',
        rows: [
            {
                key: 'intro',
                cells: [
                    '01 한 곳에서',
                    'IntroCnPillsFigure · IntroCnSplitFigure · IntroCnAudienceFigure',
                    '기능 알약 5개가 차례로 떠오름 · 키워드 입력 → 추천 활동 / 질문 1 → 8 진행(반복 7.35초) · 이용 대상 카드 6장이 천천히 흐름(28초에 한 바퀴).',
                ],
            },
            {
                key: 'diff',
                cells: [
                    '02 복잡한 계산 없이',
                    '쉽게 시작하는 이유 목록(화면 본문)',
                    '뒤에 초록 번짐(intro-cn-halo) + 아이콘 칸 · 제목 · 설명 3줄.',
                ],
            },
            {
                key: 'diag',
                cells: [
                    '03 배출량 진단부터 감축계획까지',
                    'IntroCnDiagFigure · 진단 시작 버튼',
                    '떠 있는 카드 2장 — 1.4초마다 Scope 1 → 2 → 3 강조 + 5단계 띠가 한 단계씩(반복 9.6초). 칸 비율은 xl 1213 : 469, 그 아래 1920 : 930(aspect-intro-cn-diag-mobile). 시작 버튼은 회색 알약(panel-inset · 올림/누름 panel-inset-hover · 누르면 살짝 작아짐).',
                ],
            },
            {
                key: 'verdict',
                cells: [
                    '04 녹색경제활동 확인',
                    'IntroCnVerdictFigure',
                    '아무것도 안 고름 → [예] 누름 → [예] 고름(… 적합합니다) 반복(5.5초). 제목 + 판정 카드 묶음이 칸 가운데에 오도록 무대를 가운데 기준으로 채운다(cover · focus). 강조 글자는 초록(라이트 intro-cn-point · 다크 intro-cn-text).',
                ],
            },
        ],
    },
]

// 서비스 소개 전용 이름 — globals.css 의 @theme(비율 · 격자 · 모서리 · 간격) · @utility(표면).
const VALUE_COLUMNS = [
    {key: 'name', header: '이름', align: 'start', rowHeader: true},
    {key: 'desc', header: '값 · 쓰임', align: 'start', wrap: true},
] as const

const VALUE_ROWS = [
    {
        key: 'noise',
        cells: [
            'intro-noise · intro-noise-light',
            '그림 판 · 카드 위 고운 결(::after, 140px 타일). 어두운 면에서는 intro-noise-light 를 함께 단다(screen 섞기). 화면 전체 결(page-grain)보다 1.6배 진하다.',
        ],
    },
    {
        key: 'grain',
        cells: [
            'page-grain',
            '화면 전체 고정 노이즈 — IntroMain(introMainClassName)이 단다. 메인 홈과 같은 유틸이다. 휴대폰(md 미만)은 이 노이즈와 intro-noise · 특허 원그래프 노이즈를 끈다 — 구형 아이폰 메모리 · 끊김 대응, PC · 태블릿은 그대로.',
        ],
    },
    {
        key: 'glow',
        cells: ['intro-panel-glow', '회색 그림 판(bg-intro-panel) 위쪽 흰 번짐 — 라이트 85% · 다크 5%.'],
    },
    {
        key: 'dark',
        cells: [
            'bg-intro-dark-stage',
            '어두운 그림 카드 바탕 — 아래에서 번지는 남색 빛(intro-visual-dark-glow → intro-visual-dark).',
        ],
    },
    {
        key: 'aspect',
        cells: [
            'aspect-intro-*',
            'hero 1218:557 · hero-mobile 4:4.4 · more 597:360 · screen 1440:888 · art 595:396 · wide 1213:469 · te-model 393:291 · te-strands 548:661 · pe-report-mobile 660:469 · cn-diag-mobile 1920:930 · cn-check 814:539 · cn-check-mobile 640:539 · bx-fan 512:339 · bx-card 332:397',
        ],
    },
    {
        key: 'grid',
        cells: [
            'grid-cols-intro-*',
            '배치 격자 — hero(1.5 : 1) · hero-compact(2.2 : 1) · row(번호 156 | 글 | 그림 ≤ 395) · row-compact · split(1fr | min(600, 반 폭)) · 5-7 · 4-7 · cn-check(1 : 1.1) · te-*(점검표 · 원 · 비교 · 투자 · 아이콘 줄 · 활용) · pe-flow',
        ],
    },
    {
        key: 'radius',
        cells: [
            'rounded-intro-shot · rounded-intro-te-model · rounded-intro-te-panel',
            '화면 폭에 따라 커지는 모서리 — shot clamp(22, 2.6vw, 36) · te-model clamp(28, 3.4vw, 48) · te-panel clamp(28, 3.6vw, 52).',
        ],
    },
    {
        key: 'spacing',
        cells: [
            'intro-rows-top · intro-row-y · intro-row-gap · intro-demo-gap · intro-split-head · intro-te-features · intro-te-photo-band',
            '화면 폭에 따라 바뀌는 간격(clamp) — 행 목록 위 · 행 위아래 · 행 칸 사이 · 데모 사이 · 고정 제목이 멈추는 높이(머리글 + 10vh) · 기술평가 특징 · 사진 띠.',
        ],
    },
    {
        key: 'etc',
        cells: [
            'origin-intro-bx-fan · grid-rows-collapse · grid-rows-expand · bullet-dot · split-rise',
            'K-BIGx 부채꼴 회전 중심(50% 120%) · 펼침 목록 높이 전환(0fr ↔ 1fr) · 글머리 점 위치(11.5) · SplitText 글자가 떠오르는 거리.',
        ],
    },
]

const IntroScreensGuidePage = () => (
    <GuidePageShell
        title="IntroScreens"
        description="기술평가 · 특허평가 · K-BIGx 보고서 · 탄소중립 소개 화면이 각자 만드는 그림 부품과 서비스 소개 전용 값입니다."
        related={[
            '/component-guide/intro-layout',
            '/component-guide/motion',
            '/component-guide/accessibility-exceptions',
        ]}
    >
        <GuideSection
            name="화면 구성"
            description={
                <>
                    네 화면 모두 공용 배치(
                    <Link href="/component-guide/intro-layout" className={LINK_CLASS}>
                        IntroLayout
                    </Link>
                    ) 위에 화면 파일이 그림만 끼웁니다.
                    <br />
                    경로는 /corp · /org 아래 /platform/&lt;화면&gt; 이고, 기업 · 기관이 같은 화면 본문을 씁니다.
                    <br />
                    묶음 레이아웃(platform/layout.tsx)이 키보드 구획 이동(<code>SectionKeyboardNav</code>)과 맨 위로
                    버튼(<code>ScrollToTopButton</code>, 메인 홈과 같은 공용 버튼)을 네 화면에 한 번 둡니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                {SCREENS.map((screen) => (
                    <GuideSubBlock
                        key={screen.id}
                        title={screen.title}
                        description={
                            <>
                                화면 본문 <code>{screen.root}</code> · 파일 {screen.files}
                                <br />
                                실제 모습:{' '}
                                <Link href={`/corp/platform/${screen.slug}`} className={LINK_CLASS}>
                                    기업 {screen.title} 소개
                                </Link>{' '}
                                ·{' '}
                                <Link href={`/org/platform/${screen.slug}`} className={LINK_CLASS}>
                                    기관 {screen.title} 소개
                                </Link>
                            </>
                        }
                    >
                        <Table
                            caption={`${screen.title} 소개 그림 부품`}
                            columns={FIGURE_COLUMNS}
                            rows={screen.rows}
                            size="md"
                        />
                    </GuideSubBlock>
                ))}
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="기본 사용">
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideBulletList
                items={[
                    '그림 CSS(styles/intro-<화면>.css)는 화면 루트가 아니라 기업 · 기관 page.tsx 가 각각 import 합니다.',
                    '배치(IntroRow · IntroSplit 등)는 IntroLayout, 그림 모양은 theme/intro-<화면>.variants.ts 에 있습니다.',
                ]}
            />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    globals.css 의 @theme · @utility 에 이름을 붙여 등록한 서비스 소개 전용 값입니다.
                    <br />색 · 글자는 시맨틱 색상 · 타이포그래피 문서의 intro-* 토큰을 봅니다.
                </>
            }
        >
            <Table caption="서비스 소개 전용 값" columns={VALUE_COLUMNS} rows={VALUE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="상태">
            <GuideBulletList
                items={[
                    '그림은 화면에 들어오면 재생하고, 벗어나면 멈추거나 처음으로 되돌립니다.',
                    '반복 그림은 마우스를 올리거나 안에 포커스가 있으면 그 장면에서 멈춥니다. 정지 · 재생 버튼은 두지 않습니다.',
                    '동작 줄이기 설정이면 움직이지 않고 마지막 장면을 보여 줍니다[6.3.1].',
                ]}
            />
        </GuideSection>

        <GuideSection name="데이터 연결">
            <GuideBulletList
                items={[
                    '문구 · 예시 수치는 content/service/intro-<화면>.ts 한 곳에 있습니다.',
                    '다른 서비스 소개 카드의 문구 · 순서는 content/service/intro-more.ts 입니다.',
                    '히어로 공유하기(IntroShareButton)는 기기 공유 창, 지원하지 않으면 주소 복사입니다. 네 화면 모두 hasActions={false} 입니다.',
                ]}
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList
                items={[
                    '뜻이 있는 그림 칸은 role="img" + aria-label 한 문장으로 읽히고, 속 글자는 aria-hidden 입니다[5.1.1].',
                    '탭(기술평가 보고서 · 활용)은 tablist · tab · tabpanel 로 연결합니다[8.2.1]. tabpanel 은 <article> 에 줄 수 없어 <div> 에 둡니다[8.1.1].',
                    'pathLength 로 선을 그리는 원(도넛 · 진행 고리)은 <circle> 대신 lib/svg-circle-path 의 circlePathD 로 <path> 를 그립니다 — W3C 검사기는 pathLength 를 <path> 에만 허용합니다[8.1.1].',
                    '축소한 화면 목업 속 10px 미만 글자는 DecoText 로 그립니다(aria-hidden 그림 안에서만).',
                ]}
            />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable caption="서비스 소개 화면 본문 Props" items={PROPS_ITEMS} />
        </GuideSection>
    </GuidePageShell>
)

export default IntroScreensGuidePage
