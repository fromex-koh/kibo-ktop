import type {Metadata} from 'next'
import type {ReactNode} from 'react'
import Link from 'next/link'
import {BaseCard} from '@/components/composite/base-card'
import CodeBlock from '@/components/custom/code-block'
import {ComponentLayerBadge, KbigxPrintBadge} from '@/components/custom/component-layer-badge'
import {Table} from '@/components/custom/table'
import GuideToc, {type GuideTocItem} from '@/components/custom/guide-toc'
import {Badge} from '@/components/ui/badge'
import {GUIDE_SECTION_ORDER, type GuideSectionName} from '@/constants/guide-sections'
import {GUIDE_KBIGX_PRINT_ITEMS} from '@/constants/publishing-guide'

export const metadata: Metadata = {
    title: {absolute: '컴포넌트 가이드'},
}

// 사이드메뉴 상위 섹션과 같은 순서 · 이름 — 처음 오는 개발자가 메뉴 구획을 한눈에 본다.
const START_LINKS = [
    {
        href: '/component-guide/semantic-color',
        title: '디자인 토큰',
        description: 'Primitive · Semantic · 형태 · 효과 메뉴.\n화면에서는 Semantic 토큰을 씁니다.',
    },
    {
        href: '/component-guide/breakpoint',
        title: '레이아웃 토큰',
        description: '브레이크포인트 · 그리드 · 간격 · 쌓임 순서.',
    },
    {
        href: '/component-guide/button',
        title: '컴포넌트',
        description: '여러 화면이 함께 쓰는 공통 부품.\n폼 · 페이지 구조 · 표 · 차트 · 다이얼로그 등.',
    },
    {
        href: '/component-guide/main-home',
        title: '업무 · 화면 전용',
        description: '한 화면 · 한 업무용 부품.\n메인 홈 · 서비스 소개 · 로그인 · 평가 · 요금 · 보고서.',
    },
    {
        href: '/component-guide/list-patterns',
        title: '패턴 문서',
        description: '여러 화면이 따르는 작성 규칙.\n목록 · 이미지 · 영상.',
    },
    {
        href: '/component-guide/metadata',
        title: '프로젝트 정보',
        description: 'SEO · 공유 카드 · 명도 대비 · 접근성 예외 · 라이선스 · 버전 이력.',
    },
]

// 컴포넌트 문서의 섹션 순서 — 이름 · 순서는 constants/guide-sections.ts 가 단일 소스다.
const SECTION_PURPOSE: Partial<Record<GuideSectionName, string>> = {
    '기본 사용': '가장 흔한 모습 + 복사용 코드(import 포함)',
    변형: 'variant · size 등 모양 차이',
    상태: '비활성 · 로딩 · 오류 · 빈 값 · 긴 글',
    '조합 예시': '다른 컴포넌트와 함께 쓴 실제 조각',
    '데이터 연결': 'API 값 → props, 폼 제출 값',
    '컴포넌트 선택': '언제 쓰나 · 비슷한 컴포넌트와 차이',
    접근성: '컴포넌트가 처리하는 것 · 쓰는 쪽이 할 일',
    'Props API': 'props 목록 · 기본값 · 타입',
}

const SECTION_COLUMNS = [
    {key: 'order', header: '순서', align: 'center'},
    {key: 'name', header: '섹션', align: 'start', rowHeader: true},
    {key: 'purpose', header: '담는 것', align: 'start', wrap: true},
] as const

const SECTION_ROWS = GUIDE_SECTION_ORDER.component.map((name, index) => ({
    key: name,
    cells: [String(index + 1), name, SECTION_PURPOSE[name] ?? '-'],
}))

// 컴포넌트 폴더 네 개 — 무엇이 들어가고, 고쳐도 되는지.
const ARCHITECTURE = [
    {
        name: 'ui',
        summary: 'shadcn/ui 에서 받은 기본 부품',
        examples: 'Button · Input · Select · Dialog',
        rule: '구조 · 동작 · 접근성은 고치지 않습니다.\n업데이트 때 다시 받아 덮어씁니다.',
    },
    {
        name: 'theme',
        summary: 'ui 부품의 프로젝트 스타일',
        examples: 'button.variants.ts · dialog.variants.ts',
        rule: '색 · 크기 · 상태 스타일은 여기서만 고칩니다.\n컴포넌트가 아니라 클래스 정의입니다.',
    },
    {
        name: 'composite',
        summary: 'shadcn/ui 부품을 합성한 공통 부품',
        examples: 'Header · FormCard · SearchBar · Breadcrumb',
        rule: '어느 화면에서나 쓰도록 내용은 props 로 받습니다.',
    },
    {
        name: 'custom',
        summary: '한 화면 · 한 업무를 위한 전용 부품',
        examples: '차트 · 평가결과 리포트 · 홈 공지 팝업 · 메인 홈 섹션',
        rule: '그 화면의 내용과 동작을 직접 담습니다.\n다른 화면에 그대로 가져다 쓰기 어렵습니다.',
    },
] as const

const HANDOFF_TREE = `frontend-handoff/
├── package.json                        # 토큰 생성·dev·build·start·typecheck·check:seo 실행 환경
├── yarn.lock                           # 검증된 의존성 버전 고정
├── THIRD_PARTY_LICENSES.md             # 전달 시점 오픈소스 라이선스 고지
├── README.md                            # 전달 버전·실행 방법과 원본 커밋 안내
├── .gitignore                          # 로컬 환경변수·빌드 결과 제외
├── tsconfig.json                       # TypeScript와 경로 별칭
├── next.config.ts                      # 서비스용 Next.js 설정
├── postcss.config.mjs                  # Tailwind CSS v4 빌드 연결
├── components.json                    # shadcn 스타일·CSS 경로·alias 설정
├── tokens.json                         # 디자인 토큰 원본
├── scripts/
│   ├── build-tokens.mjs                # tokens.json → tokens.css 생성·검증
│   └── check-seo-paths.mjs             # 사이트맵 · 검색 노출 주소 확인 (yarn check:seo)
├── public/                             # 이미지·아이콘·정적 에셋
├── vendor/
│   └── shadcn-baseline/                # [shadcn 원본] theme variant 비교 기준
├── templates/
│   └── kbigx-report-template.html      # K-BIGx 보고서 PDF 생성용 단독 HTML(백엔드 전달)
└── src/
    ├── app/
    │   ├── layout.tsx                  # 전역 CSS·폰트·ThemeProvider 연결
    │   ├── page.tsx                    # 서비스 화면으로 교체할 최소 시작 화면
    │   ├── (user-type)/                # 기업(corp)·기관(org) 서비스 화면
    │   ├── publishing-guide/page.tsx   # 퍼블리싱 인덱스
    │   ├── downloads/                  # 보고서 템플릿 HTML 다운로드 주소(templates/ 를 빌드 때 정적 응답으로)
    │   ├── component-guide/            # 토큰·컴포넌트 가이드와 예시 화면
    │   ├── globals.css                 # Tailwind·토큰·전역 스타일 진입점
    │   ├── tokens.css                  # 포함·재생성되는 디자인 토큰 결과물
    │   ├── manifest.ts · robots.ts · sitemap.ts   # 웹 앱 메타데이터 · 검색 로봇 · 사이트맵
    │   ├── icon.svg · apple-icon.png · favicon.ico   # 사이트 아이콘
    │   └── fonts/                      # Pretendard와 폰트 라이선스
    ├── components/
    │   ├── ui/                         # primitive 구조·동작·접근성
    │   ├── theme/                      # variant·size·상태별 스타일
    │   ├── composite/                  # primitive 조합 공통 컴포넌트
    │   ├── custom/                     # 한 화면 · 한 업무 전용 컴포넌트 · 차트
    │   └── theme-provider.tsx          # 공통 라이트·다크 테마 연결
    ├── styles/                         # 한 화면에서만 쓰는 CSS (해당 page.tsx 가 직접 import)
    ├── hooks/                          # 컴포넌트 실행에 필요한 hooks
    ├── constants/                      # 사이트·테마·가이드 설정과 화면 공통 상수
    ├── content/
    │   ├── main/                       # 메인 홈 문구 · 목업 데이터
    │   ├── service/                    # 서비스 화면 목업 데이터 (API 연동 시 교체 지점)
    │   ├── technology-evaluation/      # 기술평가 문항 등 화면 콘텐츠
    │   └── publishing-guide/           # 릴리스·인계 자산·화면 현황 스냅샷
    ├── lib/                            # cn 과 번호·파일 형식 등 공통 유틸리티
    └── types/                          # 외부 플러그인 타입 선언`

const HANDOFF_EXCLUSIONS = `# 제작·검수 규칙
.github/  docs/  .husky/  CLAUDE.md  AGENTS.md
eslint.config.mjs  .prettierrc.cjs  .prettierignore

# 릴리스·검사 생성 도구
scripts/*  (build-tokens.mjs · check-seo-paths.mjs 제외)
RELEASE_NOTES_DRAFT.md  handoff/  .env.example

# 원본 저장소 전용 (퍼블리싱 인덱스의 새 탭 경유 주소)
src/app/component-guide/open-screen/
src/constants/screen-open.ts

# 전달용으로 재구성
README.md  package.json  .gitignore  src/app/page.tsx
next.config.ts                   # 접근성 검사용 소스 지문 계산 제거
.gitignore                       # 생성된 tokens.css 를 전달본에 포함
src/constants/site.ts            # 사이트 값 구간을 handoff/site.ts 로 교체
public/og-image.png              # 서비스 공유 이미지(public/images/og/service-og-image.png)로 교체
public/images/og/                # 위 교체 후 제거 (공유 이미지는 public/og-image.png 한 장)
src/app/component-guide/(guide)/open-graph/page.tsx   # 미리보기를 src/constants/site.ts · og-image.png 값으로
src/app/component-guide/(guide)/image/page.tsx        # 서비스 공유 이미지 원본 항목 제거
src/app/component-guide/(guide)/metadata/service-metadata.ts   # 공유 이미지 경로를 전달본 값으로
src/components/custom/publishing-index.tsx   # 화면 링크를 경유 없이 화면 주소로
src/app/downloads/kbigx-report-template.html/route.ts   # PDF 템플릿 생성 안내를 '원본 저장소에서 전달'로
src/app/component-guide/(guide)/kbigx-pdf-template/page.tsx   # 〃
src/constants/publishing-guide.ts                              # 〃

# 전달용으로 추가
src/app/publishing-guide/page.tsx`

const HANDOFF_FLOW = [
    ['1', '제작 검증', 'yarn verify · 전체 화면 마크업 검사 · yarn build 통과'],
    ['2', '전달본 생성', '화면 · 컴포넌트 · 가이드 · 실행 설정을 복사합니다.\n제작 · 검수 도구는 뺍니다.'],
    [
        '3',
        '토큰 · 경로 구성',
        '토큰 생성 환경을 넣고, 루트 화면과 퍼블리싱 인덱스를 나눕니다.\n사이트 설정은 전달용 값으로 바꿉니다.',
    ],
    ['4', '독립 검증', '전달본에서 설치 · 타입 검사 · 프로덕션 빌드를 다시 통과합니다.'],
    ['5', '이력 반영', 'frontend-handoff 브랜치의 다음 커밋으로 올려 버전별 이력을 남깁니다.'],
]

const WORKFLOW = [
    {
        number: 1,
        title: '있는 것부터 찾기',
        description:
            '사이드메뉴 또는 상단 검색(Mac ⌘ K · Windows Ctrl K)으로 토큰 · 컴포넌트를 찾습니다.\n문서의 상태 예시와 Props API 를 확인합니다.',
    },
    {
        number: 2,
        title: '시맨틱 값으로 적용',
        description: 'raw 값 대신 역할이 드러나는 시맨틱 유틸리티를 씁니다.\n컴포넌트는 variant 로 모양을 고릅니다.',
    },
    {
        number: 3,
        title: '상태 · 화면 크기 확인',
        description: '키보드 포커스 · 비활성 · 오류 · 다크 모드를 봅니다.\nmobile · tablet · PC 구간을 모두 봅니다.',
    },
    {
        number: 4,
        title: '바꿨으면 검증',
        description:
            '토큰 · API 를 바꾸면 관련 가이드도 함께 고칩니다.\n마지막에 yarn typecheck · yarn build 로 확인합니다.',
    },
]

const VERIFY_ITEMS = [
    {
        title: '제작 저장소 검증',
        description: 'yarn verify · yarn build 로 토큰 · 규칙 · 타입 · 전체 빌드를 확인합니다.',
    },
    {
        title: '가이드 · 사용처 동기화',
        description:
            '바뀐 API · 토큰 · 상태 예시와 실제 사용처를 함께 고칩니다.\nmobile · tablet · PC 에서 확인합니다.',
    },
    {
        title: '전달 경계 확인',
        description: '/ · /publishing-guide · /component-guide 경로와 토큰 생성 환경 · 정적 에셋을 확인합니다.',
    },
    {
        title: '전달본 최종 빌드',
        description: '전달본에서 yarn build 를 통과하고, frontend-handoff 이력의 다음 커밋으로 올라갔는지 확인합니다.',
    },
]

const TILE_CLASS = 'border-foreground-subtle/30 bg-pastel-neutral/40 rounded-sm border p-5'

// 묶음 → 카드 두 단계. 본문 제목과 오른쪽 목차가 이 목록 하나를 함께 쓴다.
const GROUPS = [
    {
        id: 'guide-start-group',
        title: '시작하기',
        description: '필요한 문서를 찾고, 읽고, 화면에 적용하는 순서입니다.',
        cards: [
            {id: 'guide-map-title', title: '1-1. 메뉴 구성'},
            {id: 'guide-read-title', title: '1-2. 문서 읽는 법'},
            {id: 'application-flow-title', title: '1-3. 화면 적용 흐름'},
        ],
    },
    {
        id: 'guide-structure-group',
        title: '구조',
        description: '디자인 값과 컴포넌트가 어디에 있고 어떻게 이어지는지입니다.',
        cards: [
            {id: 'token-source-title', title: '2-1. 토큰 변경 흐름'},
            {id: 'architecture-title', title: '2-2. 컴포넌트 폴더'},
        ],
    },
    {
        id: 'guide-handoff-group',
        title: '전달 · 검증',
        description: '프론트엔드 저장소로 넘기는 방법과 바꾼 뒤 확인할 것입니다.',
        cards: [
            {id: 'transfer-title', title: '3-1. 다른 저장소로 이식'},
            {id: 'verification-title', title: '3-2. 변경 후 확인'},
        ],
    },
] as const

const TOC_ITEMS: GuideTocItem[] = GROUPS.map((group) => ({
    id: group.id,
    label: group.title,
    items: group.cards.map((card) => ({id: card.id, label: card.title})),
}))

// 섹션 묶음 제목 — 아래 카드들이 이 묶음에 속한다.
const GroupHeading = ({id, title, children}: {id: string; title: string; children: ReactNode}) => (
    <div className="flex scroll-mt-24 flex-col gap-2 pt-4" id={id}>
        <h2 className="typo-h3-bold text-foreground">{title}</h2>
        <p className="typo-body-l-regular text-label-foreground">{children}</p>
    </div>
)

// 카드 제목 + 설명. 설명의 줄바꿈(\n)은 그대로 보인다.
const CardHeading = ({card, children}: {card: {id: string; title: string}; children: ReactNode}) => (
    <div className="mb-6 flex flex-col gap-2">
        <h3 id={card.id} className="typo-h4-bold text-foreground scroll-mt-24">
            {card.title}
        </h3>
        <p className="typo-body-l-regular text-label-foreground whitespace-pre-line">{children}</p>
    </div>
)

const ComponentGuidePage = () => (
    <div className="max-w-content mx-auto flex w-full gap-10 px-6 py-12 md:py-16">
        <div className="flex min-w-0 flex-1 flex-col gap-10">
            <header className="flex flex-col gap-3">
                <h1 className="typo-display-s-bold text-foreground">컴포넌트 가이드 페이지</h1>
                <p className="typo-body-xl-regular text-foreground-subtle">
                    디자인 토큰과 공통 컴포넌트의 구현 기준 문서입니다.
                    <br />
                    필요한 항목을 찾고, 쓰는 법 · 상태 · Props 를 확인합니다.
                </p>
            </header>

            <GroupHeading id={GROUPS[0].id} title={GROUPS[0].title}>
                {GROUPS[0].description}
            </GroupHeading>

            <section aria-labelledby="guide-map-title">
                <BaseCard>
                    <CardHeading card={GROUPS[0].cards[0]}>
                        {
                            '사이드메뉴 구획을 용도별로 묶었습니다.\n이름을 알면 상단 검색(Mac ⌘ K · Windows Ctrl K)이 더 빠릅니다.'
                        }
                    </CardHeading>
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {START_LINKS.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="border-foreground-subtle/30 bg-pastel-neutral/40 hover:border-primary focus-visible:ring-ring flex flex-col gap-2 rounded-sm border p-5 transition-colors outline-none focus-visible:ring-2"
                            >
                                <h4 className="typo-body-xl-bold text-foreground">{item.title}</h4>
                                <p className="text-label-foreground whitespace-pre-line">{item.description}</p>
                            </Link>
                        ))}
                    </div>
                </BaseCard>
            </section>

            <section aria-labelledby="guide-read-title">
                <BaseCard>
                    <CardHeading card={GROUPS[0].cards[1]}>
                        {'컴포넌트 문서는 아래 순서로 섹션을 둡니다.\n해당 없는 섹션은 빠지고, 순서는 바뀌지 않습니다.'}
                    </CardHeading>
                    <Table caption="컴포넌트 문서 섹션 순서" columns={SECTION_COLUMNS} rows={SECTION_ROWS} size="md" />
                    <div className="border-subtle-3 mt-6 flex flex-col gap-4 border-t pt-6">
                        <h4 className="typo-title-m-bold text-foreground">제목 옆 배지</h4>
                        <dl className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3">
                            <dt className="flex flex-wrap gap-1.5">
                                <ComponentLayerBadge layer="ui" />
                                <ComponentLayerBadge layer="theme" />
                                <ComponentLayerBadge layer="composite" />
                                <ComponentLayerBadge layer="custom" />
                            </dt>
                            <dd className="text-label-foreground">컴포넌트가 있는 폴더 (아래 2-2)</dd>
                            <dt>
                                <KbigxPrintBadge />
                            </dt>
                            <dd className="text-label-foreground">K-BIGx PDF 템플릿에서도 쓰는 컴포넌트 (아래 2-2)</dd>
                            <dt>
                                <Badge color="warning" variant="solid-pastel" shape="round" size="sm">
                                    작업중
                                </Badge>
                            </dt>
                            <dd className="text-label-foreground">아직 바뀔 수 있는 문서</dd>
                        </dl>
                        <ul className="text-label-foreground flex list-disc flex-col gap-2 pl-5">
                            <li>넓은 화면(1280px 이상)에서는 오른쪽에 문서 안 목차가 붙습니다.</li>
                            <li>문서 끝 &lsquo;관련 문서&rsquo;에서 비슷한 컴포넌트로 이동합니다.</li>
                        </ul>
                    </div>
                </BaseCard>
            </section>

            <section aria-labelledby="application-flow-title">
                <BaseCard>
                    <CardHeading card={GROUPS[0].cards[2]}>
                        새 값을 만들기 전에 기존 토큰 · 컴포넌트로 되는지 먼저 봅니다.
                    </CardHeading>
                    <ol className="grid gap-4 md:grid-cols-2">
                        {WORKFLOW.map((item) => (
                            <li key={item.number} className={`${TILE_CLASS} flex items-start gap-3`}>
                                <span className="bg-primary text-primary-foreground flex size-6 shrink-0 items-center justify-center rounded-full text-sm font-bold">
                                    {item.number}
                                </span>
                                <div className="flex flex-col gap-1">
                                    <h4 className="typo-body-xl-bold text-foreground">{item.title}</h4>
                                    <p className="text-label-foreground whitespace-pre-line">{item.description}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </BaseCard>
            </section>

            <GroupHeading id={GROUPS[1].id} title={GROUPS[1].title}>
                {GROUPS[1].description}
            </GroupHeading>

            <section aria-labelledby="token-source-title">
                <BaseCard>
                    <CardHeading card={GROUPS[1].cards[0]}>
                        <code className="text-foreground font-mono">tokens.json</code> 이 디자인 값의 단일 원본입니다.
                    </CardHeading>
                    <div className="border-primary/30 bg-primary-subtle text-foreground overflow-x-auto rounded-sm border p-5 text-center font-mono text-sm font-semibold">
                        tokens.json → yarn tokens → src/app/tokens.css → globals.css
                    </div>
                    <ul className="text-foreground-subtle mt-5 flex list-disc flex-col gap-2 pl-5">
                        <li>
                            <code className="text-foreground font-mono">tokens.css</code> 는 생성 파일입니다. 직접
                            고치지 않습니다.
                        </li>
                        <li>
                            값을 바꾸면 <code className="text-foreground font-mono">yarn tokens</code> 로 다시 만듭니다.
                        </li>
                        <li>색은 Primitive 에 값을 두고, Semantic 에서 역할에 연결합니다.</li>
                        <li>글자는 mobile · tablet · PC 값을 나눠 두고 typo-* 로 씁니다.</li>
                    </ul>
                </BaseCard>
            </section>

            <section aria-labelledby="architecture-title">
                <BaseCard>
                    <CardHeading card={GROUPS[1].cards[1]}>
                        <code className="text-foreground font-mono">src/components</code> 아래 네 폴더의 역할입니다.
                    </CardHeading>
                    <div className="grid gap-4 md:grid-cols-2">
                        {ARCHITECTURE.map((layer) => (
                            // 카드마다 같은 자리에 같은 종류의 정보가 오게 한다 — 폴더(배지 · 경로) → 한 줄 정의 → 예시 · 규칙.
                            <div key={layer.name} className={`${TILE_CLASS} flex flex-col gap-3`}>
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <ComponentLayerBadge layer={layer.name} />
                                    <code className="text-foreground-subtle font-mono text-xs">
                                        src/components/{layer.name}
                                    </code>
                                </div>
                                <h4 className="typo-title-m-bold text-foreground">{layer.summary}</h4>
                                <dl className="border-subtle-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 border-t pt-3">
                                    <dt className="typo-body-l-bold text-foreground-subtle">예시</dt>
                                    <dd className="text-label-foreground font-mono text-sm">{layer.examples}</dd>
                                    <dt className="typo-body-l-bold text-foreground-subtle">규칙</dt>
                                    <dd className="text-label-foreground whitespace-pre-line">{layer.rule}</dd>
                                </dl>
                            </div>
                        ))}
                    </div>
                    {/* K-BIGx PDF 템플릿 표시 — 각 가이드 제목 옆 배지와 같은 배지 · 툴팁. 목록은 메뉴(isKbigxPrint)에서 만든다. */}
                    <section
                        aria-labelledby="kbigx-print-guides-title"
                        className="border-subtle-2 bg-surface mt-4 flex flex-col gap-3 rounded-sm border p-5"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <KbigxPrintBadge />
                            <code className="text-foreground-subtle font-mono text-xs">
                                /corp/k-bigx-report/innovation-growth-report/report-print
                            </code>
                        </div>
                        <h4 id="kbigx-print-guides-title" className="typo-title-m-bold text-foreground">
                            K-BIGx 보고서 PDF 템플릿에서 쓰는 컴포넌트
                        </h4>
                        <p className="typo-body-l-regular text-label-foreground">
                            이 컴포넌트를 고치면 PDF 템플릿도 함께 확인합니다.
                            <br />
                            전용 부품 · 규칙은{' '}
                            <Link
                                href="/component-guide/kbigx-pdf-template"
                                className="text-primary-strong underline underline-offset-4"
                            >
                                K-BIGx PDF 템플릿
                            </Link>{' '}
                            가이드에 있습니다.
                        </p>
                        <ul className="border-subtle-3 flex flex-wrap gap-x-4 gap-y-2 border-t pt-3">
                            {GUIDE_KBIGX_PRINT_ITEMS.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-primary-strong font-mono text-sm underline underline-offset-4"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                    <p className="border-primary/30 bg-primary-subtle text-foreground mt-4 overflow-x-auto rounded-sm border p-5 text-center font-mono text-sm font-semibold">
                        tokens → theme + ui → composite / custom → screen
                    </p>
                    <ul className="text-foreground-subtle mt-5 flex list-disc flex-col gap-2 pl-5">
                        <li>
                            화면에서는 <code className="text-foreground font-mono">ui</code> ·{' '}
                            <code className="text-foreground font-mono">composite</code> ·{' '}
                            <code className="text-foreground font-mono">custom</code> 을 직접 import 합니다.
                        </li>
                        <li>
                            <code className="text-foreground font-mono">composite</code> ·{' '}
                            <code className="text-foreground font-mono">custom</code> 은 프로젝트 코드라 자유롭게
                            고칩니다.
                        </li>
                    </ul>
                </BaseCard>
            </section>

            <GroupHeading id={GROUPS[2].id} title={GROUPS[2].title}>
                {GROUPS[2].description}
            </GroupHeading>

            <section aria-labelledby="transfer-title">
                <BaseCard>
                    <CardHeading card={GROUPS[2].cards[0]}>
                        {
                            'frontend-handoff 는 개발 전달용 브랜치입니다. 검수와 독립 빌드를 통과한 소스만 담습니다.\n전달 뒤의 코드 스타일 · 브랜치 전략 · Lint · 포맷은 프론트엔드 저장소가 정합니다.'
                        }
                    </CardHeading>

                    {/* 소제목 블록마다 가로선과 같은 여백으로 갈라, 섹션 제목 → 소제목 → 카드 제목 순서가 눈에 보이게 한다. */}
                    <div className="border-subtle-3 divide-subtle-3 flex flex-col divide-y border-t">
                        <div className="flex flex-col gap-3 py-8 last:pb-0">
                            <h4 className="typo-title-m-bold text-foreground">전달 결과물</h4>
                            <p className="text-label-foreground">
                                화면 · 퍼블리싱 인덱스 · 컴포넌트 가이드 · shadcn 원본 비교 기준을 함께 넘깁니다.
                            </p>
                            <CodeBlock code={HANDOFF_TREE} language="bash" />
                        </div>

                        <div className="flex flex-col gap-3 py-8 last:pb-0">
                            <h4 className="typo-title-m-bold text-foreground">전달에서 제외 · 교체</h4>
                            <p className="text-label-foreground">
                                제작용 규칙 · 검사 · 릴리스 도구와 원본 저장소 전용 코드는 뺍니다.
                                <br />
                                실행 환경 · 루트 화면 · README · 사이트 설정은 전달용으로 다시 만듭니다.
                            </p>
                            <CodeBlock code={HANDOFF_EXCLUSIONS} language="bash" />
                        </div>

                        <div className="flex flex-col gap-4 py-8 last:pb-0">
                            <h4 className="typo-title-m-bold text-foreground">생성 · 검증 흐름</h4>
                            <ol className="grid gap-4 md:grid-cols-2">
                                {HANDOFF_FLOW.map(([number, title, description]) => (
                                    <li key={number} className={`${TILE_CLASS} flex items-start gap-3`}>
                                        <span className="bg-primary text-primary-foreground flex size-6 shrink-0 items-center justify-center rounded-full text-sm font-bold">
                                            {number}
                                        </span>
                                        <div className="flex flex-col gap-1">
                                            <h5 className="typo-body-xl-bold text-foreground">{title}</h5>
                                            <p className="text-label-foreground whitespace-pre-line">{description}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        {/* 흐름(순서)과 책임 범위(누가 맡는가)는 다른 이야기라 소제목으로 가른다. */}
                        <div className="flex flex-col gap-4 py-8 last:pb-0">
                            <h4 className="typo-title-m-bold text-foreground">책임 범위</h4>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className={TILE_CLASS}>
                                    <h5 className="typo-body-xl-bold text-foreground">제작 품질</h5>
                                    <p className="text-label-foreground mt-2">
                                        토큰 · 컴포넌트 · 화면 · 빌드 품질은 이 퍼블리싱 저장소가 책임집니다.
                                    </p>
                                </div>
                                <div className={TILE_CLASS}>
                                    <h5 className="typo-body-xl-bold text-foreground">전달 이후 개발</h5>
                                    <p className="text-label-foreground mt-2">
                                        개발 규칙 · 서비스 운영 정책은 프론트엔드 저장소가 정합니다.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </BaseCard>
            </section>

            <section aria-labelledby="verification-title">
                <BaseCard>
                    <CardHeading card={GROUPS[2].cards[1]}>
                        토큰 · 컴포넌트를 바꾸면 원본 검증부터 전달본 빌드 · 이력 반영까지 확인합니다.
                    </CardHeading>
                    <div className="grid gap-4 md:grid-cols-2">
                        {VERIFY_ITEMS.map((item) => (
                            <div key={item.title} className={TILE_CLASS}>
                                <h4 className="typo-body-xl-bold text-foreground">{item.title}</h4>
                                <p className="text-label-foreground mt-2 whitespace-pre-line">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </BaseCard>
            </section>
        </div>
        <GuideToc items={TOC_ITEMS} />
    </div>
)

export default ComponentGuidePage
