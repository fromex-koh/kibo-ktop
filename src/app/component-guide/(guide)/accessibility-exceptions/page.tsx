import type {ReactNode} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {Bot, CircleAlert, ExternalLink, Info, MousePointerClick, TriangleAlert} from 'lucide-react'
import {BaseCard} from '@/components/composite/base-card'
import {EmptyState} from '@/components/composite/empty-state'
import {SectionHeader, SectionHeaderDescription, SectionHeaderTitle} from '@/components/composite/section-header'
import CodeBlock from '@/components/custom/code-block'
import GuidePageShell from '@/components/custom/guide-page-shell'
import {ListMarker} from '@/components/custom/list-marker'
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from '@/components/ui/accordion'
import {Alert, AlertDescription} from '@/components/ui/alert'
import {Badge} from '@/components/ui/badge'
import {Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow} from '@/components/ui/table'
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs'
import {
    PUBLISHING_INDEX_CONTENT,
    SCREEN_REGISTRY,
    isStructureBranch,
    type Status,
    type StructureGroup,
    type StructureNode,
    type UserType,
} from '@/content/publishing-guide'
import {cn} from '@/lib/utils'
import IssueBadge from './issue-badge'
import type {Audit} from './latest-audit'
import auditData from '@/content/publishing-guide/accessibility-audit.json'
import screenRegistry from '@/content/publishing-guide/screen-registry.json'
import type {MarkupIssueKind} from './screen-markup-results'
import AuditSummaryMetadata from './audit-summary-metadata'
import {W3cMessageList, WaveMessageList} from './screen-message-list'
import QuickMenu from './quick-menu'
import RecordFilter from './record-filter'

const audit: Audit = auditData

export const metadata: Metadata = {title: '접근성 검사 예외사항'}

// 날짜·커밋은 한 곳에서 관리해 본문 어디에서도 회차가 어긋나지 않게 한다.
const AUDIT_COMMIT = audit.commit?.slice(0, 7) ?? '기록 없음'
const NU_VERSION = audit.validatorVersion?.replace(/\s+\([^)]*\)\s*$/, '') ?? '기록 없음'

// 종류별 짧은 이름과 책임 소재. 종류별 표와 화면별 표의 배지가 같은 값을 본다.
const ISSUE_LABEL: Record<MarkupIssueKind, {label: string; isProjectCause: boolean}> = {
    'empty-option': {label: '빈 option', isProjectCause: false},
    'select-required': {label: 'required select', isProjectCause: false},
    'div-in-span': {label: 'span 안의 div', isProjectCause: true},
    'span-type': {label: 'span 의 type', isProjectCause: true},
    'span-role': {label: 'span 의 role', isProjectCause: true},
    'heading-skip': {label: '제목 레벨 건너뜀', isProjectCause: true},
    'chart-style': {label: '차트 style 중첩', isProjectCause: false},
    'chart-width': {label: '차트 div의 width', isProjectCause: false},
    'chart-height': {label: '차트 div의 height', isProjectCause: false},
    unknown: {label: '원인 확인 필요', isProjectCause: false},
    'nav-role': {label: 'nav role', isProjectCause: false},
}

const EMPTY_OPTION_MESSAGE = 'Element “option” without attribute “label” must not be empty.'
const SELECT_REQUIRED_MESSAGE =
    'A “select” element with a “required” attribute, and without a “multiple” attribute, and without a “size” attribute whose value is greater than “1”, must have a descendant “option” element.'

const LIBRARY_ISSUE_TARGET: Partial<Record<MarkupIssueKind, string>> = {
    'empty-option': 'library-empty-option',
    'select-required': 'library-select-required',
    'nav-role': 'library-nav-role',
    'chart-style': 'library-chart',
    'chart-width': 'library-chart',
    'chart-height': 'library-chart',
}

type IssueCatalogEntry = {
    kind: MarkupIssueKind
    level: 'error' | 'warning'
    message: string
    count: number
    screens: number
    owner: string
    isProjectCause: boolean
    verdict: string
}

// 확인된 메시지의 분류 정의입니다. 새 메시지는 원인 확인 필요로 남깁니다.
const ISSUE_DEFINITIONS: readonly Omit<IssueCatalogEntry, 'count' | 'screens'>[] = [
    {
        kind: 'chart-style',
        level: 'error',
        message:
            'Element “style” not allowed as child of element “div” in this context. (Suppressing further errors from this subtree.)',
        owner: 'shadcn/ui ChartStyle (src/components/ui/chart.tsx)',
        isProjectCause: false,
        verdict:
            'ChartContainer의 div 내부에 ChartStyle이 style 요소를 생성합니다. 차트 셸의 스타일 주입 구조입니다. 최신 검사기는 같은 style 을 “@scope 밖의 style 규칙”이라는 문구로 알리며, 같은 오류로 묶어 셉니다.',
    },
    {
        kind: 'chart-width',
        level: 'error',
        message: 'Attribute “width” not allowed on element “div” at this point.',
        owner: 'Recharts 3.8.0 RechartsWrapper / StaticDiv',
        isProjectCause: false,
        verdict:
            'Recharts가 차트 크기 props를 내부 div에 그대로 전달합니다. 화면에서 div에 직접 지정한 속성이 아닙니다.',
    },
    {
        kind: 'chart-height',
        level: 'error',
        message: 'Attribute “height” not allowed on element “div” at this point.',
        owner: 'Recharts 3.8.0 RechartsWrapper / StaticDiv',
        isProjectCause: false,
        verdict:
            'Recharts가 차트 크기 props를 내부 div에 그대로 전달합니다. 화면에서 div에 직접 지정한 속성이 아닙니다.',
    },
    {
        kind: 'empty-option',
        level: 'error',
        message: EMPTY_OPTION_MESSAGE,
        owner: 'shadcn/ui Select 내부의 Radix UI',
        isProjectCause: false,
        verdict: '선택 전 placeholder 상태를 나타내려고 Radix UI가 숨은 select 안에 빈 option을 자동 생성합니다.',
    },
    {
        kind: 'div-in-span',
        level: 'error',
        message:
            'Element “div” not allowed as child of element “span” in this context. (Suppressing further errors from this subtree.)',
        owner: '프로젝트: 목록 한 줄의 구분선 배치',
        isProjectCause: true,
        verdict: '우리 마크업이 원인이다',
    },
    {
        kind: 'span-type',
        level: 'error',
        message: 'Attribute “type” not allowed on element “span” at this point.',
        owner: '프로젝트: 모달 단독 화면의 숨은 트리거',
        isProjectCause: true,
        verdict: '아래 span 의 role 과 원인이 하나다',
    },
    {
        kind: 'span-role',
        level: 'error',
        message:
            'Element “span” is missing one or more of the following attributes: “aria-checked”, “aria-level”, “role”.',
        owner: '프로젝트: 모달 단독 화면의 숨은 트리거',
        isProjectCause: true,
        verdict: '같은 span 하나에서 위 오류와 함께 나온다',
    },
    {
        kind: 'select-required',
        level: 'error',
        message: SELECT_REQUIRED_MESSAGE,
        owner: 'shadcn/ui Select 내부의 Radix UI',
        isProjectCause: false,
        verdict: '초기 HTML에서 Radix UI가 만든 숨은 필수 select에 option이 아직 생성되지 않은 상태입니다.',
    },
    {
        kind: 'heading-skip',
        level: 'error',
        message:
            'The “heading” “h3” (with computed level 3) follows the heading “h1” (with computed level 1), skipping 1 heading level.',
        owner: '프로젝트: 안내 상자의 제목 레벨',
        isProjectCause: true,
        verdict: '웹 접근성 [6.4.2] 와 직접 맞닿은 항목이다',
    },
    {
        kind: 'nav-role',
        level: 'warning',
        message: 'The “navigation” role is unnecessary for element “nav”.',
        owner: 'shadcn/ui Pagination 순정 셸',
        isProjectCause: false,
        verdict: 'nav 의 기본 역할과 겹친다는 안내다. 순정 셸이라 고치지 않는다',
    },
]

// 저장된 검사 JSON만 집계하며, 미등록 메시지는 기존 원인으로 분류하지 않습니다.
// 검사기 버전마다 같은 오류의 문구가 조금씩 다르다 — 기록된 문구 한 벌로 맞춰 같은 원인으로 묶는다.
//   · 제목 건너뜀: "The “heading” “h3”" → "The heading “h3”"
//   · 필수 select: 이전 검사기의 "must have a child “option”" → 현재(26.x) "must have a descendant “option”" — Radix Select 숨은 select
//   · 차트 style: 최신 검사기의 "Style rule “[data-chart=…]” not allowed outside an “@scope” rule …" → 기록된 문구 "Element “style” not allowed as child of element “div” …"
const CHART_STYLE_RULE_PATTERN =
    /^Style rule “[^”]*\[data-chart=[^\]]*\]” not allowed outside an “@scope” rule in a “style” element in “body”\.$/
const CHART_STYLE_MESSAGE =
    'Element “style” not allowed as child of element “div” in this context. (Suppressing further errors from this subtree.)'
const normalizeMessage = (message: string) =>
    (CHART_STYLE_RULE_PATTERN.test(message) ? CHART_STYLE_MESSAGE : message)
        .replace('The “heading” “h3”', 'The heading “h3”')
        .replace('must have a child “option” element.', 'must have a descendant “option” element.')
const kindForMessage = (message: string): MarkupIssueKind =>
    ISSUE_DEFINITIONS.find((issue) => normalizeMessage(issue.message) === normalizeMessage(message))?.kind ?? 'unknown'
// 이 저장소에서 직접 만드는 기업·기관 화면만 검사 결과에 포함합니다.
// 외부 프로젝트인 탄소 화면을 비롯한 다른 경로는 저장된 JSON에 섞여 있어도 모든 집계에서 제외합니다.
// 검사 뒤에 삭제된 화면(예: 기관 결제하기 · 판매자 정보 · 결제 완료)도 현행 화면 목록(screen-registry.json)에 없으면 뺍니다.
// 남겨 두면 없는 경로로 링크가 걸립니다. 검사를 다시 돌리면 결과 JSON 에서도 빠집니다.
const REGISTERED_PATHS = new Set(screenRegistry.screens.map((screen) => screen.path))
const AUDITED_SCREENS = audit.screens.filter(
    (screen) =>
        (screen.path.startsWith('/corp/') || screen.path.startsWith('/org/')) && REGISTERED_PATHS.has(screen.path),
)
const SCREEN_MARKUP_RESULTS = AUDITED_SCREENS.map((screen) => ({
    ...screen,
    userType: screen.path.startsWith('/corp/') ? ('기업' as const) : ('기관' as const),
    kinds: [
        ...new Set(
            screen.messages
                .filter((message) => message.type === 'error' || message.subType === 'warning')
                .map((message) => kindForMessage(message.message)),
        ),
    ],
}))
const ISSUE_CATALOG: readonly IssueCatalogEntry[] = ISSUE_DEFINITIONS.map((issue) => ({
    ...issue,
    count: AUDITED_SCREENS.reduce(
        (sum, screen) =>
            sum +
            screen.messages.filter(
                (message) =>
                    kindForMessage(message.message) === issue.kind &&
                    (message.type === 'error' || message.subType === 'warning'),
            ).length,
        0,
    ),
    // 취소선 판정에 쓰는 인덱스 표가 아래에서 만들어지므로 읽을 때 센다.
    get screens() {
        return countScreens(SCREEN_MARKUP_RESULTS.filter((screen) => screen.kinds.includes(issue.kind)))
    },
}))
type ProjectIssueSource = {
    kind: MarkupIssueKind
    title: string
    /** 이 원인이 만드는 표의 줄 — 한 원인이 두 줄을 만들기도 한다. */
    kinds: readonly MarkupIssueKind[]
    reason: string
    source: string
    fix: string
}

const PROJECT_ISSUE_SOURCES: readonly ProjectIssueSource[] = [
    {
        kind: 'div-in-span',
        title: 'span 안에 들어간 구분선 div',
        kinds: ['div-in-span'],
        reason: '목록 한 줄을 span 으로 감싸고 그 안에 InlineSeparator 를 기본형으로 넣었습니다. 기본형은 div 로 그려지는데 div 는 span 안에 올 수 없습니다. 검사기가 이 지점에서 아래 트리 검사를 멈추므로, 고치면 가려져 있던 오류가 더 드러날 수 있습니다.',
        source: 'src/components/composite/history-list.tsx · src/components/custom/inquiry-list.tsx',
        fix: 'InlineSeparator 에 이미 있는 inline 옵션을 켭니다. 같은 모양을 span 으로 그립니다. 감싼 span 을 div 로 바꾸는 방법도 있지만 목록 한 줄이 통째로 링크 안이라 inline 쪽이 맞습니다.',
    },
    {
        kind: 'span-type',
        title: '모달만 있는 화면의 숨은 트리거가 span',
        kinds: ['span-type', 'span-role'],
        reason: '모달 단독 화면에서 DialogTrigger 의 asChild 대상으로 sr-only span 을 넘겼습니다. Radix 가 그 요소에 type="button" 과 버튼 역할의 aria 를 얹는데 span 은 그 속성을 받을 수 없습니다. 두 메시지가 같은 span 하나에서 나옵니다.',
        source: 'src/app/(user-type)/**/company-info/item-description/page.tsx · .../technology-category/page.tsx',
        fix: 'span 대신 sr-only 를 얹은 button 으로 바꿉니다. 보이는 모습은 그대로이고, 키보드·스크린리더에는 오히려 제 역할을 하는 버튼이 됩니다.',
    },
    {
        kind: 'heading-skip',
        title: '제목이 h1 에서 h3 으로 건너뜀',
        kinds: ['heading-skip'],
        reason: 'PageTitleBar 의 h1 다음에 h2 없이 InfoBox(기본 h3)가 옵니다. 제목 계층을 건너뛰면 스크린리더의 제목 이동에서 구획이 하나 사라진 것처럼 읽힙니다 [KWCAG 6.4.2].',
        source: 'src/app/(user-type)/{corp,org}/**/tech-index/selection/page.tsx',
        fix: 'InfoBox 에 headingLevel 을 2 로 넘기거나 그 위 구획에 h2 를 둡니다. InfoBox 는 이미 레벨을 받도록 되어 있습니다.',
    },
]

// 절마다 자기 줄만 담은 표를 세운다 — 표 하나에 몰아 두면 어느 설명이 어느 줄의 것인지 되짚어야 한다.
// 이번 회차에 한 건도 나오지 않은 정의는 표에 넣지 않는다 — 화면별 검사 기록에 없는 오류가 목록에만 남으면
// 지금도 발생하는 것으로 읽힌다. 정의(ISSUE_DEFINITIONS)는 지우지 않는다. 다시 나오면 같은 원인으로 분류해야 한다.
const issuesByKind = (kinds: readonly MarkupIssueKind[]) =>
    ISSUE_CATALOG.filter((issue) => kinds.includes(issue.kind) && issue.count > 0)
const NAV_ROLE_ISSUES = issuesByKind(['nav-role'])

const routesWithKind = (kind: MarkupIssueKind) =>
    SCREEN_MARKUP_RESULTS.filter((screen) => screen.kinds.includes(kind)).map((screen) => screen.path)

const PROJECT_ISSUES = PROJECT_ISSUE_SOURCES.map((issue) => ({...issue, routes: routesWithKind(issue.kind)}))

const screenTotals = (screens: typeof SCREEN_MARKUP_RESULTS) => ({
    screens: countScreens(screens),
    errors: screens.reduce((sum, screen) => sum + screen.errors, 0),
    warnings: screens.reduce((sum, screen) => sum + screen.warnings, 0),
})

type IndexedAuditScreen = {
    registryKey?: string
    path: string[]
    status: Status
    isRed: boolean
    userType?: UserType
}

const countsAsDone = (status: Status) => status === '완료' || status === '최종완료' || status === '보완'

// 최근 검사 화면 수 메모도 퍼블리싱 인덱스와 검사 JSON을 그대로 본다. 인덱스 상태나 구현 여부,
// 검사 대상이 바뀌면 설명 숫자와 펼침 목록이 따로 어긋나지 않고 함께 갱신된다.
const collectIndexedAuditScreens = (group: StructureGroup): IndexedAuditScreen[] => {
    const walk = (node: StructureNode, path: string[], inheritedUserType?: UserType): IndexedAuditScreen[] => {
        const nextPath = node.label === path.at(-1) ? path : [...path, node.label]
        if (isStructureBranch(node)) {
            const branchUserType = node.userType ?? inheritedUserType
            const screenPath = node.screen?.label ? [...nextPath, node.screen.label] : nextPath
            const ownScreen: IndexedAuditScreen[] = node.screen
                ? [
                      {
                          ...(node.screen.key ? {registryKey: node.screen.key} : {}),
                          path: screenPath,
                          status: node.screen.status,
                          isRed: node.screen.isRed === true,
                          userType: node.screen.userType ?? branchUserType,
                      },
                  ]
                : []

            return [...ownScreen, ...node.children.flatMap((child) => walk(child, nextPath, branchUserType))]
        }

        return [
            {
                ...(node.key ? {registryKey: node.key} : {}),
                path: nextPath,
                status: node.status,
                isRed: node.isRed === true,
                userType: node.userType ?? inheritedUserType,
            },
        ]
    }

    return group.children.flatMap((child) => walk(child, [group.name], group.userType))
}

const INDEXED_AUDIT_SCREENS = PUBLISHING_INDEX_CONTENT.structureGroups.flatMap(collectIndexedAuditScreens)
const SCREEN_REGISTRY_BY_KEY = new Map(SCREEN_REGISTRY.map((screen) => [screen.key, screen]))
const SCREEN_REGISTRY_BY_PATH = new Map(SCREEN_REGISTRY.map((screen) => [screen.path, screen]))
const INDEXED_AUDIT_SCREEN_BY_KEY = new Map(
    INDEXED_AUDIT_SCREENS.filter((screen) => screen.registryKey).map((screen) => [screen.registryKey, screen]),
)

// 퍼블리싱 인덱스에서 취소선(isRed)인 화면 — 검사 뒤 삭제된 화면이다. 기록은 지우지 않고 인덱스처럼 취소선 · 빨간 글자로 표시한다.
// 취소선 · 색만으로는 뜻을 읽어 주지 못하므로 말로도 알린다[5.3.1].
const isCrossedOutScreen = (path: string) => {
    const registryKey = SCREEN_REGISTRY_BY_PATH.get(path)?.key
    return registryKey ? INDEXED_AUDIT_SCREEN_BY_KEY.get(registryKey)?.isRed === true : false
}
// 화면 수에는 취소선 화면을 세지 않는다 — 퍼블리싱 인덱스가 완료 · 전체 수에서 빼는 것과 같다. 행은 그대로 보인다.
const countScreens = (screens: readonly {path: string}[]) =>
    screens.filter((screen) => !isCrossedOutScreen(screen.path)).length
const screenLinkToneClass = (path: string) => (isCrossedOutScreen(path) ? 'text-error' : 'text-primary')
// 행 전체도 눈에 띄게 — 바탕은 옅은 빨강, 경로는 화면명과 같은 빨간 취소선.
const crossedOutRowClass = (path: string) =>
    isCrossedOutScreen(path) ? 'bg-pastel-error hover:bg-pastel-error' : undefined
const crossedOutPathClass = (path: string) => (isCrossedOutScreen(path) ? 'text-error line-through' : undefined)
const screenLinkLabel = (path: string, label: ReactNode) =>
    isCrossedOutScreen(path) ? (
        <s>
            {label}
            <span className="sr-only"> (삭제된 항목)</span>
        </s>
    ) : (
        label
    )

// 화면별 검사 기록의 줄 순서 — 퍼블리싱 인덱스에 나오는 순서를 따른다. 검사 JSON 은 검사기가 돈 순서라
// 인덱스에서 보던 화면을 표에서 다시 찾기 어렵다. 인덱스에 없는 화면은 그 묶음 끝에 원래 순서대로 둔다.
// 같은 화면 key 가 인덱스에 두 번 나오면 처음 나온 자리를 쓴다.
const INDEX_ORDER_BY_KEY = INDEXED_AUDIT_SCREENS.reduce((order, screen, index) => {
    if (screen.registryKey && !order.has(screen.registryKey)) order.set(screen.registryKey, index)
    return order
}, new Map<string, number>())
const indexOrder = (path: string) =>
    INDEX_ORDER_BY_KEY.get(SCREEN_REGISTRY_BY_PATH.get(path)?.key ?? '') ?? Number.POSITIVE_INFINITY
const sortByIndexOrder = <T extends {path: string}>(screens: readonly T[]) =>
    [...screens].sort((a, b) => {
        const orderA = indexOrder(a.path)
        const orderB = indexOrder(b.path)
        // 둘 다 인덱스에 없으면(Infinity − Infinity) 순서를 바꾸지 않는다 — 정렬은 안정적이다.
        return orderA === orderB ? 0 : orderA - orderB
    })

// 화면별 표는 이용자 구분으로 나눈다 — 두 묶음은 서로 다른 화면이라 한 표에 붙여 두면
// 찾는 쪽 화면을 만나기까지 반대편 100여 줄을 지나야 한다.
const SCREEN_GROUPS = [
    {
        key: 'corp',
        label: '기업',
        screens: sortByIndexOrder(SCREEN_MARKUP_RESULTS.filter((screen) => screen.userType === '기업')),
    },
    {
        key: 'org',
        label: '기관',
        screens: sortByIndexOrder(SCREEN_MARKUP_RESULTS.filter((screen) => screen.userType === '기관')),
    },
] as const
// 화면 표시 이름 — 퍼블리싱 인덱스의 메뉴 뎁스를 " > " 로 이어 어느 메뉴 아래 화면인지 드러낸다
// (예: 마이페이지 > 하위 계정 현황 > 회원 유형별 페이지 > [기술평가부] 비협약 은행/기관).
// 인덱스에 없는 화면은 넘겨받은 이름 → 경로 레지스트리 이름 → 경로 순으로 대신 쓴다.
const screenMenuLabel = (route: string, fallbackName?: string) => {
    const registryKey = SCREEN_REGISTRY_BY_PATH.get(route)?.key
    const menuPath = registryKey ? INDEXED_AUDIT_SCREEN_BY_KEY.get(registryKey)?.path : undefined
    return menuPath?.join(' > ') ?? fallbackName ?? SCREEN_REGISTRY_BY_PATH.get(route)?.name ?? route
}
const AUDIT_SCOPE_NOTES = SCREEN_GROUPS.map((group) => {
    const indexedScreens = INDEXED_AUDIT_SCREENS.filter((screen) => screen.userType === group.label)
    const completedScreens = indexedScreens.filter((screen) => !screen.isRed && countsAsDone(screen.status))
    const missingScreens = completedScreens.filter(
        (screen) => screen.registryKey && SCREEN_REGISTRY_BY_KEY.get(screen.registryKey)?.implemented === false,
    )
    const crossedOutScreens = indexedScreens.filter((screen) => screen.isRed)

    return {
        ...group,
        completedCount: completedScreens.length,
        missingScreens,
        crossedOutScreens,
    }
})

const auditScopeDescription = (note: (typeof AUDIT_SCOPE_NOTES)[number]) => {
    const missing = note.missingScreens.length > 0 ? `페이지가 없는 ${note.missingScreens.length}개를 제외` : ''
    const audited = missing
        ? `${note.label}은 완료 ${note.completedCount}개 중 ${missing}해 ${countScreens(note.screens)}개입니다.`
        : `${note.label}은 완료 ${note.completedCount}개이며, 검사 화면은 ${countScreens(note.screens)}개입니다.`
    const crossedOut =
        note.crossedOutScreens.length > 0
            ? ` 취소선 화면 ${note.crossedOutScreens.length}개는 검사 대상 밖에서 별도로 표시합니다.`
            : ''
    return `${audited}${crossedOut}`
}

// 페이지가 없는 화면 목록은 모노톤으로 두고, 취소선 화면 목록만 색으로 구분한다.
const AUDIT_SCOPE_MISSING_TONE_CLASS = 'border-foreground-subtle/30 bg-pastel-neutral/40'

// 취소선 화면 목록은 퍼블리싱 인덱스의 강조 행과 같은 warning-50 배경을 쓴다(pastel-warning 은 light 에서 같은 값이고 dark 대응이 있다).
const AUDIT_SCOPE_CROSSED_OUT_TONE_CLASS = 'border-warning/30 bg-pastel-warning'

const AUDIT_SCOPE_ACCORDIONS = AUDIT_SCOPE_NOTES.flatMap((note) => [
    ...(note.missingScreens.length > 0
        ? [
              {
                  key: `${note.key}-missing`,
                  label: `[${note.label}] 페이지가 없는 화면`,
                  screens: note.missingScreens,
                  toneClassName: AUDIT_SCOPE_MISSING_TONE_CLASS,
              },
          ]
        : []),
    ...(note.crossedOutScreens.length > 0
        ? [
              {
                  key: `${note.key}-crossed-out`,
                  label: `[${note.label}] 취소선 화면`,
                  screens: note.crossedOutScreens,
                  toneClassName: AUDIT_SCOPE_CROSSED_OUT_TONE_CLASS,
              },
          ]
        : []),
])

const PROJECT_ERROR_TOTAL = ISSUE_CATALOG.filter((issue) => issue.isProjectCause).reduce(
    (sum, issue) => sum + issue.count,
    0,
)
const PROJECT_ISSUE_SCREENS = SCREEN_MARKUP_RESULTS.filter((screen) =>
    screen.kinds.some((kind) => ISSUE_LABEL[kind].isProjectCause),
).length

const ISSUE_SCREENS_BY_KIND: Record<string, number> = Object.fromEntries(
    ISSUE_CATALOG.map((issue) => [issue.kind, issue.screens]),
)
// 공통 Footer 한 건을 넘어서는 화면은 화면 내부 Select에서도 같은 Radix 빈 option이 생긴 경우다.
// 저장된 검사 원문에서 직접 세므로 재검사 후 화면이나 건수가 바뀌면 이 목록도 함께 갱신된다.
const MULTIPLE_EMPTY_OPTION_SCREENS = SCREEN_MARKUP_RESULTS.map((screen) => ({
    ...screen,
    emptyOptionCount: screen.messages.filter((message) => normalizeMessage(message.message) === EMPTY_OPTION_MESSAGE)
        .length,
}))
    .filter((screen) => screen.emptyOptionCount > 1)
    .sort((a, b) => b.emptyOptionCount - a.emptyOptionCount || a.path.localeCompare(b.path))
const REQUIRED_SELECT_SCREENS = SCREEN_MARKUP_RESULTS.map((screen) => ({
    ...screen,
    requiredSelectCount: screen.messages.filter(
        (message) => normalizeMessage(message.message) === SELECT_REQUIRED_MESSAGE,
    ).length,
}))
    .filter((screen) => screen.requiredSelectCount > 0)
    .sort((a, b) => b.requiredSelectCount - a.requiredSelectCount || a.path.localeCompare(b.path))

// 발생한 오류만 공통 원인별로 묶습니다. 화면 수는 같은 원인 안에서 중복을 제거합니다.
const ACTIVE_PROJECT_ISSUES = PROJECT_ISSUES.filter((issue) =>
    issuesByKind(issue.kinds).some((entry) => entry.count > 0),
)
// 상단 요약은 전체 원인과 유형별 숫자를 따로 놓지 않고, 기업·기관 카드 안에서 함께 읽히게 합니다.
const SUMMARY_GROUPS = SCREEN_GROUPS.map((group) => {
    const totals = screenTotals(group.screens)
    const issueCatalog = ISSUE_DEFINITIONS.map((issue) => ({
        ...issue,
        count: group.screens.reduce(
            (sum, screen) =>
                sum +
                screen.messages.filter(
                    (message) =>
                        kindForMessage(message.message) === issue.kind &&
                        (message.type === 'error' || message.subType === 'warning'),
                ).length,
            0,
        ),
        screens: countScreens(group.screens.filter((screen) => screen.kinds.includes(issue.kind))),
    }))
    const unknownGroups = new Map<string, {count: number; paths: Set<string>}>()
    for (const screen of group.screens) {
        for (const message of screen.messages) {
            if (message.type !== 'error' || kindForMessage(message.message) !== 'unknown') continue
            const key = normalizeMessage(message.message)
            const unknown = unknownGroups.get(key) ?? {count: 0, paths: new Set<string>()}
            unknown.count += 1
            unknown.paths.add(screen.path)
            unknownGroups.set(key, unknown)
        }
    }
    const libraryIssues = issueCatalog.filter(
        (issue) => !issue.isProjectCause && issue.level === 'error' && issue.count > 0,
    )
    const projectIssues = PROJECT_ISSUE_SOURCES.map((issue) => {
        const entries = issueCatalog.filter((entry) => issue.kinds.includes(entry.kind))
        return {
            ...issue,
            count: entries.reduce((sum, entry) => sum + entry.count, 0),
            screens: countScreens(
                group.screens.filter((screen) => issue.kinds.some((kind) => screen.kinds.includes(kind))),
            ),
        }
    }).filter((issue) => issue.count > 0)
    const libraryTotal = libraryIssues.reduce((sum, issue) => sum + issue.count, 0)
    const projectTotal = projectIssues.reduce((sum, issue) => sum + issue.count, 0)
    const unknownTotal = [...unknownGroups.values()].reduce((sum, unknown) => sum + unknown.count, 0)

    return {
        ...group,
        totals: [
            {label: '검사한 화면', value: `${totals.screens}개`},
            {label: '오류', value: `${totals.errors}건`},
            {label: '경고', value: `${totals.warnings}건`},
        ],
        causes: [
            {
                label: '외부 라이브러리 원인',
                badge: '예외 검토',
                color: 'success' as const,
                total: libraryTotal,
                reasons: libraryIssues.map((issue) => {
                    const target = LIBRARY_ISSUE_TARGET[issue.kind]
                    return {
                        name: ISSUE_LABEL[issue.kind].label,
                        count: issue.count,
                        screens: issue.screens,
                        note: issue.owner,
                        href: target ? `#${target}` : undefined,
                    }
                }),
            },
            {
                label: '프로젝트 수정 대상',
                badge: projectTotal ? '수정 대상' : '발생 없음',
                color: projectTotal ? ('error' as const) : ('neutral' as const),
                total: projectTotal,
                reasons: projectIssues.map((issue) => ({
                    name: issue.title,
                    count: issue.count,
                    screens: issue.screens,
                    href: `#project-issue-${issue.kind}`,
                })),
            },
            {
                label: '원인 확인 필요',
                badge: '미분류',
                color: 'secondary-purple' as const,
                total: unknownTotal,
                reasons: [...unknownGroups].map(([message, unknown]) => ({
                    name: message,
                    count: unknown.count,
                    screens: unknown.paths.size,
                })),
            },
        ],
    }
})

// sonner 관련 메시지 — 서버 전송 HTML 에서는 217화면 모두 0건이고, 브라우저가 렌더한 DOM 을
// 직렬화해 검사하면 화면마다 아래만큼 나온다(/corp/home · /corp/mypage/profile 에서 같은 값).
const SONNER_ISSUES = [
    {
        level: 'error',
        message: 'Error: CSS: Parse Error. (“onner-toast]>*{transition:n”)',
        count: 3,
        screens: 0,
        owner: 'sonner 주입 스타일시트',
        verdict: '한 규칙에서 파생된 뒤 선언까지 함께 보고돼 3건이며 원인은 하나다',
    },
    {
        level: 'warning',
        message: 'The “type” attribute for the “style” element is not needed and should be omitted.',
        count: 1,
        screens: 0,
        owner: 'sonner 동적 style 요소',
        verdict: 'HTML5 에서 style 의 기본 타입이 CSS 라 불필요하다는 안내다',
    },
] as const

// 차트가 있는 화면에서만 나오는 메시지 — 평가결과 리포트(심층분석)가 유일하다. 위 총계의 217화면에는
// 차트가 없어 그 회차에는 잡히지 않는다. 아래 건수는 차트 4개(레이더 1 · 선 1 · 막대 2)가 들어 있는
// /org/mypage/evaluation-history/deep-analysis/ktrs-fm 한 화면에서 잰 값이다.
//
// 서버가 보내는 문서에는 12건(wrapper div 8 · style 4)만 있고, 나머지 228건은 브라우저에서 차트가
// 그려진 뒤에 생긴다 — 전송 문서를 검사하면 12건, 렌더된 DOM 을 검사하면 240건이다.
// 차트가 들어간 화면 — 지금은 리포트 두 갈래뿐이고, 기업·기관이 같은 문서를 쓴다.
// WAVE — Radix RadioGroup과 Checkbox가 폼 전송용으로 만드는 숨은 입력에서 나온 오류다.
const WAVE_SCREEN_ROUTES = [
    '/org/mypage/evaluation-history/guarantee-recommendation',
    '/corp/technology-evaluation/ktrs-fm/customer-consent',
    '/corp/technology-evaluation/ktrs-fm/company-technology-info',
    '/corp/technology-evaluation/ktrs-fm/checklist/manufacturing',
    '/corp/technology-evaluation/ktrs-fm/checklist/service',
    '/corp/technology-evaluation/tech-index/selection',
    '/corp/technology-evaluation/tech-index/general/customer-consent',
    '/corp/technology-evaluation/tech-index/general/company-technology-info',
    '/corp/technology-evaluation/tech-index/startup/customer-consent',
    '/corp/technology-evaluation/tech-index/startup/company-technology-info',
    '/corp/technology-evaluation/investment-model/customer-consent',
    '/corp/technology-evaluation/investment-model/company-technology-info',
    '/corp/technology-evaluation/investment-model/checklist/manufacturing',
    '/corp/technology-evaluation/investment-model/checklist/service',
    '/corp/mypage/representative-history/customer-consent',
    '/corp/mypage/evaluation-results',
    '/corp/mypage/k-bigx-report-history',
    '/corp/notice/inquiry-create',
    '/corp/notice/inquiry-create/privacy-consent-guide',
    '/org/individual-evaluation/ktrs-fm/customer-consent',
    '/org/individual-evaluation/ktrs-fm/company-technology-info',
    '/org/individual-evaluation/ktrs-fm/checklist/manufacturing',
    '/org/individual-evaluation/ktrs-fm/checklist/service',
    '/org/individual-evaluation/tech-index/selection',
    '/org/individual-evaluation/tech-index/general/customer-consent',
    '/org/individual-evaluation/tech-index/general/company-technology-info',
    '/org/individual-evaluation/tech-index/startup/customer-consent',
    '/org/individual-evaluation/tech-index/startup/company-technology-info',
    '/org/individual-evaluation/investment-model/customer-consent',
    '/org/individual-evaluation/investment-model/company-technology-info',
    '/org/individual-evaluation/investment-model/checklist/manufacturing',
    '/org/individual-evaluation/investment-model/checklist/service',
    '/org/batch-evaluation/tech-index-selection',
    '/org/batch-evaluation/evaluation-history-or-batch',
    '/org/mypage/evaluation-history',
    '/org/mypage/verification-application',
    '/org/mypage/k-bigx-report-history',
    '/org/notice/inquiry-create',
    '/org/notice/inquiry-create/privacy-consent-guide',
    '/org/individual-evaluation/verification-progress',
    '/org/individual-evaluation/ktrs-fm/company-info/company-management',
    '/org/individual-evaluation/tech-index/general/company-info/company-management',
    '/org/individual-evaluation/tech-index/startup/company-info/company-management',
    '/org/individual-evaluation/investment-model/company-info/company-management',
    '/corp/auth',
    '/org/auth',
] as const

const WAVE_ISSUES = [
    {
        level: 'error',
        message: 'Missing form label (222)',
        count: 222,
        screens: 41,
        owner: 'Radix RadioGroup의 숨은 input',
        verdict: '값을 폼에 담는 input이라 aria-hidden·tabindex="-1"이 붙어 있고 라벨이 없다',
    },
    {
        level: 'error',
        message: 'Missing form label (282)',
        count: 282,
        screens: 21,
        owner: 'Radix Checkbox의 숨은 input',
        verdict: '값을 폼에 담는 input이라 aria-hidden·tabindex="-1"이 붙어 있고 라벨이 없다',
    },
] as const

const WAVE_GUARANTEE_ISSUES = [{...WAVE_ISSUES[0], message: 'Missing form label (2)', count: 2, screens: 1}] as const
const WAVE_CUSTOMER_CONSENT_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (16)', count: 16, screens: 1},
    {...WAVE_ISSUES[1], message: 'Missing form label (2)', count: 2, screens: 1},
] as const
const WAVE_COMPANY_TECH_RADIO_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (7)', count: 7, screens: 1},
] as const
const WAVE_MANUFACTURING_CONTROL_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (2)', count: 2, screens: 1},
    {...WAVE_ISSUES[1], message: 'Missing form label (26)', count: 26, screens: 1},
] as const
const WAVE_SERVICE_CONTROL_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (2)', count: 2, screens: 1},
    {...WAVE_ISSUES[1], message: 'Missing form label (26)', count: 26, screens: 1},
] as const
const WAVE_TECH_INDEX_SELECTION_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (2)', count: 2, screens: 1},
] as const
const WAVE_TECH_INDEX_COMPANY_CONTROL_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (8)', count: 8, screens: 1},
    {...WAVE_ISSUES[1], message: 'Missing form label (4)', count: 4, screens: 1},
] as const
const WAVE_TECH_INDEX_STARTUP_COMPANY_CONTROL_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (8)', count: 8, screens: 1},
    {...WAVE_ISSUES[1], message: 'Missing form label (4)', count: 4, screens: 1},
] as const
const WAVE_INVESTMENT_COMPANY_CONTROL_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (9)', count: 9, screens: 1},
] as const
const WAVE_INVESTMENT_MANUFACTURING_CONTROL_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (2)', count: 2, screens: 1},
    {...WAVE_ISSUES[1], message: 'Missing form label (37)', count: 37, screens: 1},
] as const
const WAVE_INVESTMENT_SERVICE_CONTROL_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (2)', count: 2, screens: 1},
    {...WAVE_ISSUES[1], message: 'Missing form label (37)', count: 37, screens: 1},
] as const
const WAVE_EVALUATION_RESULTS_CONTROL_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (4)', count: 4, screens: 1},
] as const
// 기업정보 불러오기 모달 — 조회기간 빠른 기간(오늘·1개월·3개월·전체) 네 칸이 폼 안의 RadioGroup 이다.
const WAVE_COMPANY_INFO_LOAD_CONTROL_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (4)', count: 4, screens: 1},
] as const
const WAVE_BATCH_SELECTION_CONTROL_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (4)', count: 4, screens: 1},
] as const
const WAVE_ORG_EVALUATION_HISTORY_CONTROL_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (4)', count: 4, screens: 1},
] as const
const WAVE_VERIFICATION_APPLICATION_CONTROL_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (4)', count: 4, screens: 1},
] as const
const WAVE_ORG_K_BIGX_CONTROL_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (4)', count: 4, screens: 1},
] as const
const WAVE_K_BIGX_CONTROL_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (4)', count: 4, screens: 1},
] as const
const WAVE_INQUIRY_CONTROL_ISSUES = [
    {...WAVE_ISSUES[1], message: 'Missing form label (1)', count: 1, screens: 1},
] as const
// 로그인 — 기관회원 탭의 [아이디 저장] 체크박스 하나다. 기업회원 탭에는 폼이 없어 탭을 바꿔야 나타난다.
// 모달 단독 화면(찾기 · 가입 안내)은 뒤 배경이 비어 있어 이 폼이 없다 — 오류도 없다.
const WAVE_LOGIN_CONTROL_ISSUES = [
    {...WAVE_ISSUES[1], message: 'Missing form label (1)', count: 1, screens: 1},
] as const
const WAVE_ORG_CUSTOMER_CONSENT_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (2)', count: 2, screens: 1},
] as const

// WAVE — 조회 필터(SelectFilterField·KeywordSearchField)가 있는 목록 화면의 숨은 Select 사례.
// Radix Select 가 고른 값을 폼에 담으려고 만드는 숨은 native select 가 원인이고, 셀렉트 한 칸에 하나씩
// 생긴다. 같은 라벨 누락을 가리키는 WAVE 오류·경고 중 오류 한 종류만 기록한다.
const WAVE_SELECT_SCREEN_ROUTES = [
    '/org/mypage/sub-account-progress',
    '/corp/technology-evaluation/ktrs-fm/company-technology-info',
    '/corp/technology-evaluation/ktrs-fm/checklist/manufacturing',
    '/corp/technology-evaluation/ktrs-fm/checklist/service',
    '/corp/technology-evaluation/tech-index/general/company-technology-info',
    '/corp/technology-evaluation/tech-index/startup/company-technology-info',
    '/corp/technology-evaluation/investment-model/company-technology-info',
    '/corp/mypage/profile',
    '/corp/mypage/representative-history',
    '/corp/mypage/k-bigx-report-history',
    '/corp/notice/inquiry-create',
    '/corp/notice/inquiry-create/privacy-consent-guide',
    '/org/individual-evaluation/ktrs-fm/company-technology-info',
    '/org/individual-evaluation/ktrs-fm/checklist/manufacturing',
    '/org/individual-evaluation/ktrs-fm/checklist/service',
    '/org/individual-evaluation/tech-index/general/company-technology-info',
    '/org/individual-evaluation/tech-index/startup/company-technology-info',
    '/org/individual-evaluation/investment-model/company-technology-info',
    '/org/batch-evaluation/evaluation-history-or-batch/general/bulk-data-request',
    '/org/batch-evaluation/evaluation-history-or-batch/general/batch-evaluation-request',
    '/org/mypage/profile-edit/partner-bank',
    '/org/mypage/profile-edit/non-partner-bank',
    '/org/mypage/profile-edit/partner-agency',
    '/org/mypage/profile-edit/non-partner-agency',
    '/org/mypage/evaluation-history',
    '/org/mypage/k-bigx-report-history',
    '/org/mypage/sub-account-progress/k-bigx-non-partner',
    '/org/mypage/sub-account-progress/k-bigx-partner',
    '/org/mypage/sub-account-progress/tech-partner',
    '/org/mypage/sub-account-progress/create',
    '/org/mypage/sub-account-progress/edit',
    '/org/notice/inquiry-create',
    '/org/notice/inquiry-create/privacy-consent-guide',
    '/org/batch-evaluation/evaluation-history-or-batch/startup/bulk-data-request',
    '/org/batch-evaluation/evaluation-history-or-batch/startup/batch-evaluation-request',
    '/corp/technology-evaluation/tech-index/general/company-info/technology-category',
    '/corp/technology-evaluation/tech-index/general/company-info/item-description',
    '/org/individual-evaluation/tech-index/general/company-info/technology-category',
    '/org/individual-evaluation/tech-index/general/company-info/item-description',
    '/corp/technology-evaluation/tech-index/startup/company-info/technology-category',
    '/corp/technology-evaluation/tech-index/startup/company-info/item-description',
    '/org/individual-evaluation/tech-index/startup/company-info/technology-category',
    '/org/individual-evaluation/tech-index/startup/company-info/item-description',
    '/org/individual-evaluation/investment-model/company-info/technology-category',
    '/org/individual-evaluation/investment-model/company-info/item-description',
    '/corp/patent-evaluation/patent-grade-list',
    '/org/patent-evaluation/patent-grade-list',
    '/corp/patent-evaluation/patent-grade-list/patent-grade-result',
    '/org/patent-evaluation/patent-grade-list/patent-grade-result',
    '/corp/k-bigx-report/innovation-growth-report',
    '/org/k-bigx-report/innovation-growth-report',
    '/corp/k-bigx-report/innovation-growth-report/search-result/company',
    '/corp/k-bigx-report/innovation-growth-report/search-result/company/selected',
    '/corp/k-bigx-report/innovation-growth-report/search-result/company/no-patent',
    '/corp/k-bigx-report/innovation-growth-report/search-result/company/not-found',
    '/corp/k-bigx-report/innovation-growth-report/search-result/patent',
    '/corp/k-bigx-report/innovation-growth-report/search-result/patent/not-found',
    '/org/k-bigx-report/innovation-growth-report/search-result/company',
    '/org/k-bigx-report/innovation-growth-report/search-result/company/selected',
    '/org/k-bigx-report/innovation-growth-report/search-result/company/no-patent',
    '/org/k-bigx-report/innovation-growth-report/search-result/company/not-found',
    '/org/k-bigx-report/innovation-growth-report/search-result/patent',
    '/org/k-bigx-report/innovation-growth-report/search-result/patent/not-found',
] as const

const WAVE_SELECT_ISSUES = [
    {
        level: 'error',
        message: 'Missing form label (115)',
        count: 115,
        screens: 26,
        owner: 'Radix Select 의 숨은 native select',
        verdict: '값을 폼에 담으려고 두는 select 라 aria-hidden·tabindex="-1" 이 붙어 있고 라벨이 없다',
    },
    {
        level: 'warning',
        message: 'Select missing label (38)',
        count: 38,
        screens: 26,
        owner: 'Radix Select 의 숨은 native select',
        verdict: '같은 기업형태 Select를 WAVE가 경고 항목으로도 탐지한다',
    },
] as const

// 혁신성장영위기업 분류근거 모달 — 테마 셀렉트 한 칸의 숨은 native select 를 WAVE 가 경고로만 잡는다.
const WAVE_TECHNOLOGY_CATEGORY_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (1)', count: 1, screens: 1},
] as const

const WAVE_SUB_ACCOUNT_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (1)', count: 1, screens: 1},
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (1)', count: 1, screens: 1},
] as const
const WAVE_COMPANY_TECH_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (9)', count: 9, screens: 1},
] as const
const WAVE_MANUFACTURING_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (3)', count: 3, screens: 1},
] as const
const WAVE_SERVICE_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (3)', count: 3, screens: 1},
] as const
const WAVE_TECH_INDEX_COMPANY_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (10)', count: 10, screens: 1},
] as const
const WAVE_ORG_TECH_INDEX_COMPANY_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (11)', count: 11, screens: 1},
] as const
const WAVE_ORG_INVESTMENT_COMPANY_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (10)', count: 10, screens: 1},
] as const
const WAVE_TECH_INDEX_STARTUP_COMPANY_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (15)', count: 15, screens: 1},
] as const
const WAVE_INVESTMENT_COMPANY_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (9)', count: 9, screens: 1},
] as const
// 기업정보의 Missing form label 2건은 Select 가 아니라 RadioGroup(숨은 radio 2개) 에서 나온다 —
// 화면에 남는 숨은 select 는 1개이고 그 1개가 Select missing label 경고다.
const WAVE_PROFILE_SELECT_ISSUES = [
    {...WAVE_ISSUES[0], message: 'Missing form label (2)', count: 2, screens: 1},
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (1)', count: 1, screens: 1},
] as const
const WAVE_REPRESENTATIVE_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (7)', count: 7, screens: 1},
] as const
const WAVE_K_BIGX_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (1)', count: 1, screens: 1},
] as const
const WAVE_INQUIRY_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (1)', count: 1, screens: 1},
] as const
const WAVE_BULK_DATA_REQUEST_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (1)', count: 1, screens: 1},
] as const
const WAVE_BATCH_EVALUATION_REQUEST_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (1)', count: 1, screens: 1},
] as const
const WAVE_PARTNER_BANK_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (3)', count: 3, screens: 1},
] as const
const WAVE_NON_PARTNER_BANK_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (2)', count: 2, screens: 1},
] as const
const WAVE_PARTNER_AGENCY_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (3)', count: 3, screens: 1},
] as const
const WAVE_NON_PARTNER_AGENCY_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (2)', count: 2, screens: 1},
] as const
const WAVE_ORG_EVALUATION_HISTORY_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (1)', count: 1, screens: 1},
] as const
const WAVE_ORG_K_BIGX_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (2)', count: 2, screens: 1},
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (1)', count: 1, screens: 1},
] as const
const WAVE_ORG_INQUIRY_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (1)', count: 1, screens: 1},
] as const
const WAVE_K_BIGX_NON_PARTNER_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (1)', count: 1, screens: 1},
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (1)', count: 1, screens: 1},
] as const
const WAVE_K_BIGX_PARTNER_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (1)', count: 1, screens: 1},
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (1)', count: 1, screens: 1},
] as const
const WAVE_TECH_PARTNER_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[0], message: 'Missing form label (1)', count: 1, screens: 1},
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (1)', count: 1, screens: 1},
] as const
const WAVE_SUB_ACCOUNT_CREATE_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (1)', count: 1, screens: 1},
] as const
const WAVE_SUB_ACCOUNT_EDIT_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (1)', count: 1, screens: 1},
] as const
// 특허 등급조회 — 검색 기준 셀렉트(SelectSearchForm) 한 칸의 숨은 native select 를 WAVE 가 경고로만 잡는다.
// 보이는 셀렉트(트리거)에는 '검색 기준' label 이 연결되어 있다.
const WAVE_PATENT_GRADE_SELECT_ISSUES = [
    {...WAVE_SELECT_ISSUES[1], message: 'Select missing label (1)', count: 1, screens: 1},
] as const

// WAVE — 고객사 요청으로 둔 양쪽 정렬(text-justify) 알림. K-BIGx 웹 보고서 기술혁신정보 탭 맨 위 안내문과
// Tech-Index 탭 맨 위 지수설명이 인쇄본(PDF 템플릿) 장 첫머리 안내처럼 좌우로 꽉 차게(줄바꿈 없이) 해 달라는
// 고객사 요청에 따라 양쪽 정렬이다. 두 단락은 각 탭을 연 뒤에만 그려져 탭마다 1건씩, 한 화면에서 모두 2건이다.
// 기업 · 기관이 같은 보고서 문서를 쓴다.
const WAVE_CLIENT_REQUEST_SCREEN_ROUTES = [
    '/corp/k-bigx-report/innovation-growth-report/diagnostic-briefing',
    '/org/k-bigx-report/innovation-growth-report/diagnostic-briefing',
] as const
const WAVE_JUSTIFIED_ISSUES = [
    {
        level: 'warning',
        message: 'Justified text (2)',
        count: 2,
        screens: 1,
        owner: '고객사 요청 · 기술혁신정보 안내문 · Tech-Index 지수설명(text-justify)',
        verdict:
            '좌우를 꽉 채워 달라는 고객사 요청으로 양쪽 정렬을 유지한다. KWCAG 2.1 검사항목이 아닌 WCAG 1.4.8(AAA) 권고다',
    },
] as const

// WAVE — 메인 홈 히어로의 꾸밈 영상 알림. WAVE 는 <video> 가 있으면 aria-hidden · muted 와 관계없이
// '자막이 필요한지 확인하라'는 알림(Alert)을 낸다. 소리 없는 꾸밈 영상이고, 메인 홈 연출은 고객사 요청으로
// 정지 버튼(KWCAG 6.2.2)을 두지 않는다. 기업 · 기관 홈 모두 같은 알림이 나온다.
const WAVE_DECORATIVE_VIDEO_SCREEN_ROUTES = ['/corp/home', '/org/home'] as const
const WAVE_DECORATIVE_VIDEO_ISSUES = [
    {
        level: 'warning',
        message: 'HTML5 video or audio (1)',
        count: 1,
        screens: 1,
        owner: '고객사 요청 · 메인 홈 히어로 꾸밈 영상(video)',
        verdict:
            '소리 없는 꾸밈 영상이라 자막(5.2.1) 대상이 아니다. 메인 홈 연출 우선(고객사 요청)으로 정지 버튼(6.2.2)은 두지 않는다',
    },
] as const

// WAVE — 고객사 요청 UI 를 반영하며 생긴 중복 링크(Redundant link) 알림. 기관 메인 홈은 ③ 평가 · 분석의 마지막 카드
// (Tech-Index)와 바로 다음 ⑤ 시작하기의 [기술평가 시작하기]가 같은 주소(Tech-Index 선택)다. 기관은 기술평가 시작 주소를
// Tech-Index 선택으로 바꿔 쓰므로(lib/user-type-href) 두 링크가 잇달아 붙는다. 퍼블리싱의 기업 홈은 두 주소가 달라 나오지 않지만,
// 실서버는 기업 · 기관이 같은 주소를 써 기업 홈에서도 나올 수 있다.
// WAVE 경고(Redundant link)를 없애려고 링크를 끼워 넣거나 버튼을 빼지 않는다.
const WAVE_REDUNDANT_LINK_SCREEN_ROUTES = ['/org/home'] as const
const WAVE_REDUNDANT_LINK_ISSUES = [
    {
        level: 'warning',
        message: 'Redundant link (1)',
        count: 1,
        screens: 1,
        owner: '고객사 요청 · 기관 메인 홈 Tech-Index 카드 · [기술평가 시작하기](같은 주소)',
        verdict:
            '고객사 요청 UI 의 카드 · 버튼 배치 그대로 유지한다. 두 링크 모두 문구로 목적을 알 수 있어 KWCAG 2.1 [6.4.3] 적절한 링크 텍스트를 충족한다',
    },
] as const

// WAVE — 고객사 요청 디자인의 작은 글자(Very small text) 경고. 메인 홈 아래 가운데 스크롤 안내의 'SCROLL' 글자가 10px 이다
// (마우스 모양 아래 작은 표식). 같은 뜻을 버튼 이름(aria-label)으로 따로 알려 화면 낭독기는 글자 크기와 관계없다.
// 기업 · 기관 홈 모두 같은 경고가 나온다. 경고를 없애려고 글자를 키우지 않는다.
const WAVE_SMALL_TEXT_SCREEN_ROUTES = ['/corp/home', '/org/home'] as const
const WAVE_SMALL_TEXT_ISSUES = [
    {
        level: 'warning',
        message: 'Very small text (1)',
        count: 1,
        screens: 1,
        owner: '고객사 요청 · 메인 홈 스크롤 안내 SCROLL 글자(10px)',
        verdict:
            '고객사 요청 디자인 그대로 유지한다. 글자 크기는 KWCAG 2.1 검사항목이 아니고, 버튼 이름(aria-label)이 같은 뜻을 전한다',
    },
] as const

// WAVE — 스크롤 등장 연출 전 상태에서 잰 명도 대비 오류. 메인 홈 기능 소개 키워드 줄과 서비스 소개 4종의 리드 문단 · 그림 주석 ·
// 시작하기 버튼은 화면에 들어올 때 opacity 0 → 1 로 나타난다. WAVE 는 첫 화면을 그린 직후를 검사하고 opacity 를 대비 계산에
// 넣으므로, 아직 나타나지 않은(opacity 0) 글자를 '대비가 매우 낮음'으로 보고한다. 나타난 뒤의 글자색 · 바탕 대비는
// 기준(4.5:1)을 넘는다. 기업 · 기관이 같은 화면을 써 양쪽 모두 같은 건수가 나온다(라이트 · 다크도 같다).
const WAVE_REVEAL_CONTRAST_SCREEN_ROUTES = [
    '/corp/home',
    '/org/home',
    '/corp/platform/technology-evaluation',
    '/org/platform/technology-evaluation',
    '/corp/platform/patent-evaluation',
    '/org/platform/patent-evaluation',
    '/corp/platform/k-bigx-report',
    '/org/platform/k-bigx-report',
    '/corp/platform/carbon-neutrality',
    '/org/platform/carbon-neutrality',
] as const
// 생성 주체는 '연출을 만든 곳' 한 줄 + 걸린 요소를 한 줄씩(- 요소: 문구 앞부분) 적는다. 표 칸이 줄바꿈을 그대로 보여 준다.
const REVEAL_CONTRAST = '등장 연출'
const revealOwner = (source: string, items: readonly string[]) =>
    [`${REVEAL_CONTRAST} · ${source}`, ...items.map((item) => `- ${item}`)].join('\n')
const WAVE_REVEAL_CONTRAST_BASE = {
    level: 'error',
    screens: 1,
    verdict: '나타난 뒤 대비 기준(4.5:1) 충족\n연출 · 색은 바꾸지 않음',
} as const
const WAVE_REVEAL_HOME_ISSUES = [
    {
        ...WAVE_REVEAL_CONTRAST_BASE,
        message: 'Very low contrast (1)',
        count: 1,
        owner: revealOwner('메인 홈 기능 소개 키워드 줄', [
            '키워드 문구: 기술력을 등급, 보고서, 지수 세 가지로 확인합니다',
        ]),
    },
] as const
const WAVE_REVEAL_TECHNOLOGY_ISSUES = [
    {
        ...WAVE_REVEAL_CONTRAST_BASE,
        message: 'Very low contrast (2)',
        count: 2,
        owner: revealOwner('ScrollReveal(기술평가 소개)', [
            '리드 문단: KTRS-FM은 기술사업 평가 · 성장 · 위험등급과 …',
            '그림 주석: *그림의 점수와 분포는 이해를 돕기 위한 예시 값입니다.',
        ]),
    },
] as const
const WAVE_REVEAL_PATENT_ISSUES = [
    {
        ...WAVE_REVEAL_CONTRAST_BASE,
        message: 'Very low contrast (4)',
        count: 4,
        owner: revealOwner('ScrollReveal(특허평가 소개)', [
            '리드 문단: KPAS는 신속하고 편리하게 특허의 기술다양성, …',
            '리드 문단: 같은 기술이라도 특허가 어떻게 쓰였는지, …',
            '리드 문단: 조회 결과에서 해당 특허의 등급과 함께 …',
            '그림 주석: *그림은 평가 개념을 설명하기 위한 것으로, 실제 산출식을 나타내지 않습니다.',
        ]),
    },
] as const
const WAVE_REVEAL_K_BIGX_ISSUES = [
    {
        ...WAVE_REVEAL_CONTRAST_BASE,
        message: 'Very low contrast (2)',
        count: 2,
        owner: revealOwner('ScrollReveal(K-BIGx 보고서 소개)', [
            '리드 문단: K-BIGx는 기업의 재무 · 비재무정보와 함께 …',
            '리드 문단: 신용 · 재무정보에 기술혁신정보를 더해, …',
        ]),
    },
] as const
const WAVE_REVEAL_CARBON_ISSUES = [
    {
        ...WAVE_REVEAL_CONTRAST_BASE,
        message: 'Very low contrast (5)',
        count: 5,
        owner: revealOwner('ScrollReveal(탄소중립 소개)', [
            '리드 문단: K-TechON 탄소중립 플랫폼은 기업의 탄소배출 현황을 …',
            '리드 문단: 중소기업의 탄소중립 실현에 필요한 분석 기능을 …',
            '리드 문단: 택소노미 적합성 판단을 위한 모든 과정을 …',
            '버튼: [탄소중립 진단 시작하기]',
            '버튼: [K-택소노미 진단 시작하기]',
        ]),
    },
] as const
// 섹션 표는 화면 종류마다 한 줄 — 기업 · 기관 두 화면을 합친 건수다.
const WAVE_REVEAL_CONTRAST_ISSUES = [
    WAVE_REVEAL_HOME_ISSUES,
    WAVE_REVEAL_TECHNOLOGY_ISSUES,
    WAVE_REVEAL_PATENT_ISSUES,
    WAVE_REVEAL_K_BIGX_ISSUES,
    WAVE_REVEAL_CARBON_ISSUES,
].map(([issue]) => ({...issue, message: 'Very low contrast', count: issue.count * 2, screens: 2}))
const waveRevealKind = (count: number) =>
    ({label: `Very low contrast ${count}건`, level: 'error', target: 'wave-reveal-contrast'}) as const

const WAVE_SCREEN_RESULTS = [
    {
        name: '보증추천',
        path: WAVE_SCREEN_ROUTES[0],
        issues: WAVE_GUARANTEE_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'}],
    },
    {
        name: 'KTRS-FM 고객 정보 활용 동의',
        path: WAVE_SCREEN_ROUTES[1],
        issues: WAVE_CUSTOMER_CONSENT_ISSUES,
        kinds: [
            {label: 'Missing form label · RadioGroup 16건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 2건', level: 'error', target: 'wave-checkbox'},
        ],
    },
    {
        name: '기관 마이페이지 · 하위 계정 현황',
        path: WAVE_SELECT_SCREEN_ROUTES[0],
        issues: WAVE_SUB_ACCOUNT_SELECT_ISSUES,
        kinds: [
            {label: 'Missing form label · Select 1건', level: 'error', target: 'wave-select-error'},
            {label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'},
        ],
    },
    {
        name: 'KTRS-FM 기업·기술정보 입력',
        path: WAVE_SCREEN_ROUTES[2],
        issues: [...WAVE_COMPANY_TECH_RADIO_ISSUES, ...WAVE_COMPANY_TECH_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · RadioGroup 7건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Select 9건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: 'KTRS-FM 체크리스트 · 제조업',
        path: WAVE_SCREEN_ROUTES[3],
        issues: [...WAVE_MANUFACTURING_CONTROL_ISSUES, ...WAVE_MANUFACTURING_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 26건', level: 'error', target: 'wave-checkbox'},
            {label: 'Missing form label · Select 3건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: 'KTRS-FM 체크리스트 · 서비스업',
        path: WAVE_SCREEN_ROUTES[4],
        issues: [...WAVE_SERVICE_CONTROL_ISSUES, ...WAVE_SERVICE_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 26건', level: 'error', target: 'wave-checkbox'},
            {label: 'Missing form label · Select 3건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: 'Tech-Index 평가모형 선택',
        path: WAVE_SCREEN_ROUTES[5],
        issues: WAVE_TECH_INDEX_SELECTION_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'}],
    },
    {
        name: 'Tech-Index 일반용 고객 정보 활용 동의',
        path: WAVE_SCREEN_ROUTES[6],
        issues: WAVE_CUSTOMER_CONSENT_ISSUES,
        kinds: [
            {label: 'Missing form label · RadioGroup 16건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 2건', level: 'error', target: 'wave-checkbox'},
        ],
    },
    {
        name: 'Tech-Index 일반용 기업·기술정보 입력',
        path: WAVE_SCREEN_ROUTES[7],
        issues: [...WAVE_TECH_INDEX_COMPANY_CONTROL_ISSUES, ...WAVE_TECH_INDEX_COMPANY_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · RadioGroup 8건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 4건', level: 'error', target: 'wave-checkbox'},
            {label: 'Missing form label · Select 10건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: 'Tech-Index 창업용 고객 정보 활용 동의',
        path: WAVE_SCREEN_ROUTES[8],
        issues: WAVE_CUSTOMER_CONSENT_ISSUES,
        kinds: [
            {label: 'Missing form label · RadioGroup 16건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 2건', level: 'error', target: 'wave-checkbox'},
        ],
    },
    {
        name: 'Tech-Index 창업용 기업·기술정보 입력',
        path: WAVE_SCREEN_ROUTES[9],
        issues: [...WAVE_TECH_INDEX_STARTUP_COMPANY_CONTROL_ISSUES, ...WAVE_TECH_INDEX_STARTUP_COMPANY_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · RadioGroup 8건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 4건', level: 'error', target: 'wave-checkbox'},
            {label: 'Missing form label · Select 15건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: '투자모형 고객 정보 활용 동의',
        path: WAVE_SCREEN_ROUTES[10],
        issues: WAVE_CUSTOMER_CONSENT_ISSUES,
        kinds: [
            {label: 'Missing form label · RadioGroup 16건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 2건', level: 'error', target: 'wave-checkbox'},
        ],
    },
    {
        name: '투자모형 기업·기술정보 입력',
        path: WAVE_SCREEN_ROUTES[11],
        issues: [...WAVE_INVESTMENT_COMPANY_CONTROL_ISSUES, ...WAVE_INVESTMENT_COMPANY_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · RadioGroup 9건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Select 9건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: '투자모형 체크리스트 · 제조업',
        path: WAVE_SCREEN_ROUTES[12],
        issues: WAVE_INVESTMENT_MANUFACTURING_CONTROL_ISSUES,
        kinds: [
            {label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 37건', level: 'error', target: 'wave-checkbox'},
        ],
    },
    {
        name: '투자모형 체크리스트 · 서비스업',
        path: WAVE_SCREEN_ROUTES[13],
        issues: WAVE_INVESTMENT_SERVICE_CONTROL_ISSUES,
        kinds: [
            {label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 37건', level: 'error', target: 'wave-checkbox'},
        ],
    },
    {
        name: '기업 마이페이지 · 대표자 변경 고객 정보 활용 동의',
        path: WAVE_SCREEN_ROUTES[14],
        issues: WAVE_CUSTOMER_CONSENT_ISSUES,
        kinds: [
            {label: 'Missing form label · RadioGroup 16건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 2건', level: 'error', target: 'wave-checkbox'},
        ],
    },
    {
        name: '기업 마이페이지 · 평가결과 조회',
        path: WAVE_SCREEN_ROUTES[15],
        issues: WAVE_EVALUATION_RESULTS_CONTROL_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 4건', level: 'error', target: 'wave-radio'}],
    },
    {
        name: '기업 마이페이지 · K-BIGx 보고서 이력',
        path: WAVE_SCREEN_ROUTES[16],
        issues: [...WAVE_K_BIGX_CONTROL_ISSUES, ...WAVE_K_BIGX_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · RadioGroup 4건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Select 1건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: '기업 1:1 문의 작성',
        path: WAVE_SCREEN_ROUTES[17],
        issues: [...WAVE_INQUIRY_CONTROL_ISSUES, ...WAVE_INQUIRY_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · Checkbox 1건', level: 'error', target: 'wave-checkbox'},
            {label: 'Missing form label · Select 1건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: '기업 1:1 문의 작성 · 개인정보 동의 안내',
        path: WAVE_SCREEN_ROUTES[18],
        issues: [...WAVE_INQUIRY_CONTROL_ISSUES, ...WAVE_INQUIRY_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · Checkbox 1건', level: 'error', target: 'wave-checkbox'},
            {label: 'Missing form label · Select 1건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: '기관 KTRS-FM 고객 정보 활용 동의',
        path: WAVE_SCREEN_ROUTES[19],
        issues: WAVE_ORG_CUSTOMER_CONSENT_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'}],
    },
    {
        name: '기관 KTRS-FM 기업·기술정보 입력',
        path: WAVE_SCREEN_ROUTES[20],
        issues: [...WAVE_COMPANY_TECH_RADIO_ISSUES, ...WAVE_COMPANY_TECH_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · RadioGroup 7건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Select 9건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: '기관 KTRS-FM 체크리스트 · 제조업',
        path: WAVE_SCREEN_ROUTES[21],
        issues: [...WAVE_MANUFACTURING_CONTROL_ISSUES, ...WAVE_MANUFACTURING_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 26건', level: 'error', target: 'wave-checkbox'},
            {label: 'Missing form label · Select 3건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: '기관 KTRS-FM 체크리스트 · 서비스업',
        path: WAVE_SCREEN_ROUTES[22],
        issues: [...WAVE_SERVICE_CONTROL_ISSUES, ...WAVE_SERVICE_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 26건', level: 'error', target: 'wave-checkbox'},
            {label: 'Missing form label · Select 3건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: '기관 Tech-Index 평가모형 선택',
        path: WAVE_SCREEN_ROUTES[23],
        issues: WAVE_TECH_INDEX_SELECTION_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'}],
    },
    {
        name: '기관 Tech-Index 일반용 고객 정보 활용 동의',
        path: WAVE_SCREEN_ROUTES[24],
        issues: WAVE_ORG_CUSTOMER_CONSENT_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'}],
    },
    {
        name: '기관 Tech-Index 일반용 기업·기술정보 입력',
        path: WAVE_SCREEN_ROUTES[25],
        issues: [...WAVE_TECH_INDEX_COMPANY_CONTROL_ISSUES, ...WAVE_ORG_TECH_INDEX_COMPANY_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · RadioGroup 8건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 4건', level: 'error', target: 'wave-checkbox'},
            {label: 'Missing form label · Select 11건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: '기관 Tech-Index 창업용 고객 정보 활용 동의',
        path: WAVE_SCREEN_ROUTES[26],
        issues: WAVE_ORG_CUSTOMER_CONSENT_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'}],
    },
    {
        name: '기관 Tech-Index 창업용 기업·기술정보 입력',
        path: WAVE_SCREEN_ROUTES[27],
        issues: [...WAVE_TECH_INDEX_STARTUP_COMPANY_CONTROL_ISSUES, ...WAVE_TECH_INDEX_STARTUP_COMPANY_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · RadioGroup 8건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 4건', level: 'error', target: 'wave-checkbox'},
            {label: 'Missing form label · Select 15건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: '기관 투자모형 고객 정보 활용 동의',
        path: WAVE_SCREEN_ROUTES[28],
        issues: WAVE_ORG_CUSTOMER_CONSENT_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'}],
    },
    {
        name: '기관 투자모형 기업·기술정보 입력',
        path: WAVE_SCREEN_ROUTES[29],
        issues: [...WAVE_INVESTMENT_COMPANY_CONTROL_ISSUES, ...WAVE_ORG_INVESTMENT_COMPANY_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · RadioGroup 9건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Select 10건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: '기관 투자모형 체크리스트 · 제조업',
        path: WAVE_SCREEN_ROUTES[30],
        issues: WAVE_INVESTMENT_MANUFACTURING_CONTROL_ISSUES,
        kinds: [
            {label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 37건', level: 'error', target: 'wave-checkbox'},
        ],
    },
    {
        name: '기관 투자모형 체크리스트 · 서비스업',
        path: WAVE_SCREEN_ROUTES[31],
        issues: WAVE_INVESTMENT_SERVICE_CONTROL_ISSUES,
        kinds: [
            {label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Checkbox 37건', level: 'error', target: 'wave-checkbox'},
        ],
    },
    {
        name: '기관 일괄평가 · Tech-Index 선택',
        path: WAVE_SCREEN_ROUTES[32],
        issues: WAVE_BATCH_SELECTION_CONTROL_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 4건', level: 'error', target: 'wave-radio'}],
    },
    {
        name: '기관 평가이력·일괄평가 선택',
        path: WAVE_SCREEN_ROUTES[33],
        issues: WAVE_BATCH_SELECTION_CONTROL_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 4건', level: 'error', target: 'wave-radio'}],
    },
    {
        name: '기관 마이페이지 · 평가이력',
        path: WAVE_SCREEN_ROUTES[34],
        issues: [...WAVE_ORG_EVALUATION_HISTORY_CONTROL_ISSUES, ...WAVE_ORG_EVALUATION_HISTORY_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · RadioGroup 4건', level: 'error', target: 'wave-radio'},
            {label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'},
        ],
    },
    {
        name: '기관 마이페이지 · 확인 신청',
        path: WAVE_SCREEN_ROUTES[35],
        issues: WAVE_VERIFICATION_APPLICATION_CONTROL_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 4건', level: 'error', target: 'wave-radio'}],
    },
    {
        name: '기관 마이페이지 · K-BIGx 보고서 이력',
        path: WAVE_SCREEN_ROUTES[36],
        issues: [...WAVE_ORG_K_BIGX_CONTROL_ISSUES, ...WAVE_ORG_K_BIGX_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · RadioGroup 4건', level: 'error', target: 'wave-radio'},
            {label: 'Missing form label · Select 2건', level: 'error', target: 'wave-select-error'},
            {label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'},
        ],
    },
    {
        name: '기관 1:1 문의 작성',
        path: WAVE_SCREEN_ROUTES[37],
        issues: [...WAVE_INQUIRY_CONTROL_ISSUES, ...WAVE_ORG_INQUIRY_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · Checkbox 1건', level: 'error', target: 'wave-checkbox'},
            {label: 'Missing form label · Select 1건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        name: '기관 1:1 문의 작성 · 개인정보 동의 안내',
        path: WAVE_SCREEN_ROUTES[38],
        issues: [...WAVE_INQUIRY_CONTROL_ISSUES, ...WAVE_ORG_INQUIRY_SELECT_ISSUES],
        kinds: [
            {label: 'Missing form label · Checkbox 1건', level: 'error', target: 'wave-checkbox'},
            {label: 'Missing form label · Select 1건', level: 'error', target: 'wave-select-error'},
        ],
    },
    {
        // 카드 두 장이 RadioGroup 한 묶음이라 Tech-Index 평가모형 선택과 같은 2건이다.
        name: '기관 개별평가 · 평가진행방식 선택',
        path: WAVE_SCREEN_ROUTES[39],
        issues: WAVE_TECH_INDEX_SELECTION_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'}],
    },
    {
        // 기업정보 불러오기 모달의 조회기간 빠른 기간 4칸(SegmentedControl — RadioGroup)이 만드는 숨은 input 이다.
        // 같은 모달을 여는 Tech-Index 일반·창업 · 투자모형 기업정보 관리도 같은 4건이다.
        name: '기관 개별평가 · KTRS-FM 기업정보 관리',
        path: WAVE_SCREEN_ROUTES[40],
        issues: WAVE_COMPANY_INFO_LOAD_CONTROL_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 4건', level: 'error', target: 'wave-radio'}],
    },
    {
        name: '기관 개별평가 · Tech-Index 일반 기업정보 관리',
        path: WAVE_SCREEN_ROUTES[41],
        issues: WAVE_COMPANY_INFO_LOAD_CONTROL_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 4건', level: 'error', target: 'wave-radio'}],
    },
    {
        name: '기관 개별평가 · Tech-Index 창업 기업정보 관리',
        path: WAVE_SCREEN_ROUTES[42],
        issues: WAVE_COMPANY_INFO_LOAD_CONTROL_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 4건', level: 'error', target: 'wave-radio'}],
    },
    {
        name: '기관 개별평가 · 투자모형 기업정보 관리',
        path: WAVE_SCREEN_ROUTES[43],
        issues: WAVE_COMPANY_INFO_LOAD_CONTROL_ISSUES,
        kinds: [{label: 'Missing form label · RadioGroup 4건', level: 'error', target: 'wave-radio'}],
    },
    {
        name: '기업 로그인 · 기관회원 탭',
        path: WAVE_SCREEN_ROUTES[44],
        issues: WAVE_LOGIN_CONTROL_ISSUES,
        kinds: [{label: 'Missing form label · Checkbox 1건', level: 'error', target: 'wave-checkbox'}],
    },
    {
        name: '기관 로그인 · 기관회원 탭',
        path: WAVE_SCREEN_ROUTES[45],
        issues: WAVE_LOGIN_CONTROL_ISSUES,
        kinds: [{label: 'Missing form label · Checkbox 1건', level: 'error', target: 'wave-checkbox'}],
    },
    // 혁신성장영위기업 분류근거 모달(품목설명 화면은 그 위에 설명 모달을 겹친 화면)의 테마 셀렉트다.
    // 기업·기관 × Tech-Index 일반·창업 · 기관 투자모형이 모두 같은 모달이라 같은 1건이다.
    {
        name: '기업 Tech-Index · 기술분류',
        path: WAVE_SELECT_SCREEN_ROUTES[35],
        issues: WAVE_TECHNOLOGY_CATEGORY_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기업 Tech-Index · 품목설명',
        path: WAVE_SELECT_SCREEN_ROUTES[36],
        issues: WAVE_TECHNOLOGY_CATEGORY_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 Tech-Index · 기술분류',
        path: WAVE_SELECT_SCREEN_ROUTES[37],
        issues: WAVE_TECHNOLOGY_CATEGORY_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 Tech-Index · 품목설명',
        path: WAVE_SELECT_SCREEN_ROUTES[38],
        issues: WAVE_TECHNOLOGY_CATEGORY_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기업 Tech-Index 창업 · 기술분류',
        path: WAVE_SELECT_SCREEN_ROUTES[39],
        issues: WAVE_TECHNOLOGY_CATEGORY_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기업 Tech-Index 창업 · 품목설명',
        path: WAVE_SELECT_SCREEN_ROUTES[40],
        issues: WAVE_TECHNOLOGY_CATEGORY_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 Tech-Index 창업 · 기술분류',
        path: WAVE_SELECT_SCREEN_ROUTES[41],
        issues: WAVE_TECHNOLOGY_CATEGORY_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 Tech-Index 창업 · 품목설명',
        path: WAVE_SELECT_SCREEN_ROUTES[42],
        issues: WAVE_TECHNOLOGY_CATEGORY_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 투자모형 · 기술분류',
        path: WAVE_SELECT_SCREEN_ROUTES[43],
        issues: WAVE_TECHNOLOGY_CATEGORY_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 투자모형 · 품목설명',
        path: WAVE_SELECT_SCREEN_ROUTES[44],
        issues: WAVE_TECHNOLOGY_CATEGORY_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 일괄평가 · 대량정보 조회 신청',
        path: WAVE_SELECT_SCREEN_ROUTES[18],
        issues: WAVE_BULK_DATA_REQUEST_SELECT_ISSUES,
        kinds: [{label: 'Missing form label · Select 1건', level: 'error', target: 'wave-select-error'}],
    },
    {
        name: '기관 일괄평가 · 평가 신청',
        path: WAVE_SELECT_SCREEN_ROUTES[19],
        issues: WAVE_BATCH_EVALUATION_REQUEST_SELECT_ISSUES,
        kinds: [{label: 'Missing form label · Select 1건', level: 'error', target: 'wave-select-error'}],
    },
    {
        name: '기관 마이페이지 · 협약은행 수정',
        path: WAVE_SELECT_SCREEN_ROUTES[20],
        issues: WAVE_PARTNER_BANK_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 3건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 마이페이지 · 비협약 은행 수정',
        path: WAVE_SELECT_SCREEN_ROUTES[21],
        issues: WAVE_NON_PARTNER_BANK_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 2건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 마이페이지 · 협약기관 수정',
        path: WAVE_SELECT_SCREEN_ROUTES[22],
        issues: WAVE_PARTNER_AGENCY_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 3건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 마이페이지 · 비협약기관 수정',
        path: WAVE_SELECT_SCREEN_ROUTES[23],
        issues: WAVE_NON_PARTNER_AGENCY_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 2건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 하위 계정 현황 · K-BIGx 비협약',
        path: WAVE_SELECT_SCREEN_ROUTES[26],
        issues: WAVE_K_BIGX_NON_PARTNER_SELECT_ISSUES,
        kinds: [
            {label: 'Missing form label · Select 1건', level: 'error', target: 'wave-select-error'},
            {label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'},
        ],
    },
    {
        name: '기관 하위 계정 현황 · K-BIGx 협약',
        path: WAVE_SELECT_SCREEN_ROUTES[27],
        issues: WAVE_K_BIGX_PARTNER_SELECT_ISSUES,
        kinds: [
            {label: 'Missing form label · Select 1건', level: 'error', target: 'wave-select-error'},
            {label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'},
        ],
    },
    {
        name: '기관 하위 계정 현황 · 기술평가 협약',
        path: WAVE_SELECT_SCREEN_ROUTES[28],
        issues: WAVE_TECH_PARTNER_SELECT_ISSUES,
        kinds: [
            {label: 'Missing form label · Select 1건', level: 'error', target: 'wave-select-error'},
            {label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'},
        ],
    },
    {
        name: '기관 하위 계정 등록',
        path: WAVE_SELECT_SCREEN_ROUTES[29],
        issues: WAVE_SUB_ACCOUNT_CREATE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 하위 계정 수정',
        path: WAVE_SELECT_SCREEN_ROUTES[30],
        issues: WAVE_SUB_ACCOUNT_EDIT_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    // 창업 갈래는 일반과 같은 신청 폼이라 숨은 select 1개로 같은 건수가 나온다.
    {
        name: '기관 일괄평가 · 대량정보 조회 신청 (창업)',
        path: WAVE_SELECT_SCREEN_ROUTES[33],
        issues: WAVE_BULK_DATA_REQUEST_SELECT_ISSUES,
        kinds: [{label: 'Missing form label · Select 1건', level: 'error', target: 'wave-select-error'}],
    },
    {
        name: '기관 일괄평가 · 평가 신청 (창업)',
        path: WAVE_SELECT_SCREEN_ROUTES[34],
        issues: WAVE_BATCH_EVALUATION_REQUEST_SELECT_ISSUES,
        kinds: [{label: 'Missing form label · Select 1건', level: 'error', target: 'wave-select-error'}],
    },
    {
        name: '기업 마이페이지 · 기업정보',
        path: WAVE_SELECT_SCREEN_ROUTES[7],
        issues: WAVE_PROFILE_SELECT_ISSUES,
        kinds: [
            {label: 'Missing form label · RadioGroup 2건', level: 'error', target: 'wave-radio'},
            {label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'},
        ],
    },
    {
        name: '기업 마이페이지 · 대표자 이력',
        path: WAVE_SELECT_SCREEN_ROUTES[8],
        issues: WAVE_REPRESENTATIVE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 7건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기업 특허평가 · 특허 등급조회',
        path: WAVE_SELECT_SCREEN_ROUTES[45],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 특허평가 · 특허 등급조회',
        path: WAVE_SELECT_SCREEN_ROUTES[46],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기업 특허평가 · 특허등급평가 결과',
        path: WAVE_SELECT_SCREEN_ROUTES[47],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 특허평가 · 특허등급평가 결과',
        path: WAVE_SELECT_SCREEN_ROUTES[48],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기업 K-BIGx · 기업혁신성장보고서 조회',
        path: WAVE_SELECT_SCREEN_ROUTES[49],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 K-BIGx · 기업혁신성장보고서 조회',
        path: WAVE_SELECT_SCREEN_ROUTES[50],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기업 K-BIGx · 기업 검색 결과',
        path: WAVE_SELECT_SCREEN_ROUTES[51],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기업 K-BIGx · 기업 선택(특허 있음)',
        path: WAVE_SELECT_SCREEN_ROUTES[52],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기업 K-BIGx · 기업 선택(특허 없음)',
        path: WAVE_SELECT_SCREEN_ROUTES[53],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기업 K-BIGx · 기업 검색 결과 없음',
        path: WAVE_SELECT_SCREEN_ROUTES[54],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기업 K-BIGx · 특허 검색 결과',
        path: WAVE_SELECT_SCREEN_ROUTES[55],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기업 K-BIGx · 특허 검색 결과 없음',
        path: WAVE_SELECT_SCREEN_ROUTES[56],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 K-BIGx · 기업 검색 결과',
        path: WAVE_SELECT_SCREEN_ROUTES[57],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 K-BIGx · 기업 선택(특허 있음)',
        path: WAVE_SELECT_SCREEN_ROUTES[58],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 K-BIGx · 기업 선택(특허 없음)',
        path: WAVE_SELECT_SCREEN_ROUTES[59],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 K-BIGx · 기업 검색 결과 없음',
        path: WAVE_SELECT_SCREEN_ROUTES[60],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 K-BIGx · 특허 검색 결과',
        path: WAVE_SELECT_SCREEN_ROUTES[61],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: '기관 K-BIGx · 특허 검색 결과 없음',
        path: WAVE_SELECT_SCREEN_ROUTES[62],
        issues: WAVE_PATENT_GRADE_SELECT_ISSUES,
        kinds: [{label: 'Select missing label 1건', level: 'warning', target: 'wave-select-warning'}],
    },
    {
        name: 'K-BIGx 웹 보고서 · 기술혁신정보 탭',
        path: WAVE_CLIENT_REQUEST_SCREEN_ROUTES[0],
        issues: WAVE_JUSTIFIED_ISSUES,
        kinds: [{label: 'Justified text 2건', level: 'warning', target: 'wave-justified'}],
    },
    {
        name: '기관 K-BIGx 웹 보고서 · 기술혁신정보 탭',
        path: WAVE_CLIENT_REQUEST_SCREEN_ROUTES[1],
        issues: WAVE_JUSTIFIED_ISSUES,
        kinds: [{label: 'Justified text 2건', level: 'warning', target: 'wave-justified'}],
    },
    {
        name: '메인 홈 · 히어로 · 소개 부제',
        path: WAVE_DECORATIVE_VIDEO_SCREEN_ROUTES[0],
        issues: [...WAVE_REVEAL_HOME_ISSUES, ...WAVE_DECORATIVE_VIDEO_ISSUES, ...WAVE_SMALL_TEXT_ISSUES],
        kinds: [
            waveRevealKind(1),
            {label: 'HTML5 video or audio 1건', level: 'warning', target: 'wave-video'},
            {label: 'Very small text 1건', level: 'warning', target: 'wave-small-text'},
        ],
    },
    {
        name: '기관 메인 홈 · 히어로 · 소개 부제 · 시작하기',
        path: WAVE_DECORATIVE_VIDEO_SCREEN_ROUTES[1],
        issues: [
            ...WAVE_REVEAL_HOME_ISSUES,
            ...WAVE_DECORATIVE_VIDEO_ISSUES,
            ...WAVE_REDUNDANT_LINK_ISSUES,
            ...WAVE_SMALL_TEXT_ISSUES,
        ],
        kinds: [
            waveRevealKind(1),
            {label: 'HTML5 video or audio 1건', level: 'warning', target: 'wave-video'},
            {label: 'Redundant link 1건', level: 'warning', target: 'wave-redundant-link'},
            {label: 'Very small text 1건', level: 'warning', target: 'wave-small-text'},
        ],
    },
    {
        name: '기술평가 소개',
        path: WAVE_REVEAL_CONTRAST_SCREEN_ROUTES[2],
        issues: WAVE_REVEAL_TECHNOLOGY_ISSUES,
        kinds: [waveRevealKind(2)],
    },
    {
        name: '기관 기술평가 소개',
        path: WAVE_REVEAL_CONTRAST_SCREEN_ROUTES[3],
        issues: WAVE_REVEAL_TECHNOLOGY_ISSUES,
        kinds: [waveRevealKind(2)],
    },
    {
        name: '특허평가 소개',
        path: WAVE_REVEAL_CONTRAST_SCREEN_ROUTES[4],
        issues: WAVE_REVEAL_PATENT_ISSUES,
        kinds: [waveRevealKind(4)],
    },
    {
        name: '기관 특허평가 소개',
        path: WAVE_REVEAL_CONTRAST_SCREEN_ROUTES[5],
        issues: WAVE_REVEAL_PATENT_ISSUES,
        kinds: [waveRevealKind(4)],
    },
    {
        name: 'K-BIGx 보고서 소개',
        path: WAVE_REVEAL_CONTRAST_SCREEN_ROUTES[6],
        issues: WAVE_REVEAL_K_BIGX_ISSUES,
        kinds: [waveRevealKind(2)],
    },
    {
        name: '기관 K-BIGx 보고서 소개',
        path: WAVE_REVEAL_CONTRAST_SCREEN_ROUTES[7],
        issues: WAVE_REVEAL_K_BIGX_ISSUES,
        kinds: [waveRevealKind(2)],
    },
    {
        name: '탄소중립 소개',
        path: WAVE_REVEAL_CONTRAST_SCREEN_ROUTES[8],
        issues: WAVE_REVEAL_CARBON_ISSUES,
        kinds: [waveRevealKind(5)],
    },
    {
        name: '기관 탄소중립 소개',
        path: WAVE_REVEAL_CONTRAST_SCREEN_ROUTES[9],
        issues: WAVE_REVEAL_CARBON_ISSUES,
        kinds: [waveRevealKind(5)],
    },
] as const

const countWaveIssues = (issues: readonly {level: 'error' | 'warning'; count: number}[], level: 'error' | 'warning') =>
    issues.reduce((sum, issue) => sum + (issue.level === level ? issue.count : 0), 0)

const waveIssueControl = (owner: string) => {
    if (owner.startsWith('Radix RadioGroup')) return 'RadioGroup'
    if (owner.startsWith('Radix Checkbox')) return 'Checkbox'
    if (owner.startsWith('Radix Select')) return 'Select'
    // 여러 줄 생성 주체(등장 연출)는 첫 줄(연출을 만든 곳)만 제목으로 쓴다.
    return owner.split('\n')[0] ?? owner
}

// 종류 배지에는 이름만 쓴다 — 기록의 라벨 끝 'N건' 은 오류·경고 상세에 건수가 따로 나오므로 뗀다.
const waveKindName = (label: string) => label.replace(/\s\d+건$/, '')

const WAVE_SCREEN_RECORDS = WAVE_SCREEN_RESULTS.map((screen) => ({
    ...screen,
    errors: countWaveIssues(screen.issues, 'error'),
    warnings: countWaveIssues(screen.issues, 'warning'),
    messages: screen.issues.map(({level, message, count, owner, verdict}) => ({
        level,
        message: message.replace(/\s\(\d+\)$/, ''),
        count,
        control: waveIssueControl(owner),
        owner,
        verdict,
    })),
}))
const WAVE_RADIO_SCREEN_ROUTES = WAVE_SCREEN_RECORDS.filter((screen) =>
    screen.issues.some((issue) => issue.owner.startsWith('Radix RadioGroup')),
).map((screen) => screen.path)
const WAVE_CHECKBOX_SCREEN_ROUTES = WAVE_SCREEN_RECORDS.filter((screen) =>
    screen.issues.some((issue) => issue.owner.startsWith('Radix Checkbox')),
).map((screen) => screen.path)
const WAVE_SELECT_ERROR_SCREEN_ROUTES = WAVE_SCREEN_RECORDS.filter((screen) =>
    screen.issues.some((issue) => issue.owner.startsWith('Radix Select') && issue.level === 'error'),
).map((screen) => screen.path)
const WAVE_SELECT_WARNING_SCREEN_ROUTES = WAVE_SCREEN_RECORDS.filter((screen) =>
    screen.issues.some((issue) => issue.owner.startsWith('Radix Select') && issue.level === 'warning'),
).map((screen) => screen.path)

// 고객사 요청 사례를 나누는 기준(owner 앞머리) — 양쪽 정렬 · 메인 홈 꾸밈 영상 · 중복 링크 · 작은 글자.
const CLIENT_REQUEST_JUSTIFIED = '고객사 요청 · 기술혁신정보'
const CLIENT_REQUEST_VIDEO = '고객사 요청 · 메인 홈 히어로 꾸밈 영상'
const CLIENT_REQUEST_REDUNDANT_LINK = '고객사 요청 · 기관 메인 홈 Tech-Index 카드'
const CLIENT_REQUEST_SMALL_TEXT = '고객사 요청 · 메인 홈 스크롤 안내'
const WAVE_SUMMARY_GROUPS = [
    {key: 'corp', label: '기업', screens: WAVE_SCREEN_RECORDS.filter((screen) => screen.path.startsWith('/corp/'))},
    {key: 'org', label: '기관', screens: WAVE_SCREEN_RECORDS.filter((screen) => screen.path.startsWith('/org/'))},
].map((group) => ({
    ...group,
    totals: group.screens.reduce(
        (totals, screen) => ({
            screens: totals.screens + 1,
            errors: totals.errors + screen.errors,
            warnings: totals.warnings + screen.warnings,
        }),
        {screens: 0, errors: 0, warnings: 0},
    ),
    radio: {
        count: group.screens.reduce(
            (sum, screen) =>
                sum +
                screen.issues.reduce(
                    (issueSum, issue) => issueSum + (issue.owner.startsWith('Radix RadioGroup') ? issue.count : 0),
                    0,
                ),
            0,
        ),
        screens: group.screens.filter((screen) =>
            screen.issues.some((issue) => issue.owner.startsWith('Radix RadioGroup')),
        ).length,
    },
    checkbox: {
        count: group.screens.reduce(
            (sum, screen) =>
                sum +
                screen.issues.reduce(
                    (issueSum, issue) => issueSum + (issue.owner.startsWith('Radix Checkbox') ? issue.count : 0),
                    0,
                ),
            0,
        ),
        screens: group.screens.filter((screen) =>
            screen.issues.some((issue) => issue.owner.startsWith('Radix Checkbox')),
        ).length,
    },
    selectError: {
        count: group.screens.reduce(
            (sum, screen) =>
                sum +
                screen.issues.reduce(
                    (issueSum, issue) =>
                        issueSum +
                        (issue.owner.startsWith('Radix Select') && issue.level === 'error' ? issue.count : 0),
                    0,
                ),
            0,
        ),
        screens: group.screens.filter((screen) =>
            screen.issues.some((issue) => issue.owner.startsWith('Radix Select') && issue.level === 'error'),
        ).length,
    },
    justified: {
        count: group.screens.reduce(
            (sum, screen) =>
                sum +
                screen.issues.reduce(
                    (issueSum, issue) =>
                        issueSum + (issue.owner.startsWith(CLIENT_REQUEST_JUSTIFIED) ? issue.count : 0),
                    0,
                ),
            0,
        ),
        screens: group.screens.filter((screen) =>
            screen.issues.some((issue) => issue.owner.startsWith(CLIENT_REQUEST_JUSTIFIED)),
        ).length,
    },
    video: {
        count: group.screens.reduce(
            (sum, screen) =>
                sum +
                screen.issues.reduce(
                    (issueSum, issue) => issueSum + (issue.owner.startsWith(CLIENT_REQUEST_VIDEO) ? issue.count : 0),
                    0,
                ),
            0,
        ),
        screens: group.screens.filter((screen) =>
            screen.issues.some((issue) => issue.owner.startsWith(CLIENT_REQUEST_VIDEO)),
        ).length,
    },
    redundantLink: {
        count: group.screens.reduce(
            (sum, screen) =>
                sum +
                screen.issues.reduce(
                    (issueSum, issue) =>
                        issueSum + (issue.owner.startsWith(CLIENT_REQUEST_REDUNDANT_LINK) ? issue.count : 0),
                    0,
                ),
            0,
        ),
        screens: group.screens.filter((screen) =>
            screen.issues.some((issue) => issue.owner.startsWith(CLIENT_REQUEST_REDUNDANT_LINK)),
        ).length,
    },
    smallText: {
        count: group.screens.reduce(
            (sum, screen) =>
                sum +
                screen.issues.reduce(
                    (issueSum, issue) =>
                        issueSum + (issue.owner.startsWith(CLIENT_REQUEST_SMALL_TEXT) ? issue.count : 0),
                    0,
                ),
            0,
        ),
        screens: group.screens.filter((screen) =>
            screen.issues.some((issue) => issue.owner.startsWith(CLIENT_REQUEST_SMALL_TEXT)),
        ).length,
    },
    revealContrast: {
        count: group.screens.reduce(
            (sum, screen) =>
                sum +
                screen.issues.reduce(
                    (issueSum, issue) => issueSum + (issue.owner.startsWith(REVEAL_CONTRAST) ? issue.count : 0),
                    0,
                ),
            0,
        ),
        screens: group.screens.filter((screen) =>
            screen.issues.some((issue) => issue.owner.startsWith(REVEAL_CONTRAST)),
        ).length,
    },
    selectWarning: {
        count: group.screens.reduce(
            (sum, screen) =>
                sum +
                screen.issues.reduce(
                    (issueSum, issue) =>
                        issueSum +
                        (issue.owner.startsWith('Radix Select') && issue.level === 'warning' ? issue.count : 0),
                    0,
                ),
            0,
        ),
        screens: group.screens.filter((screen) =>
            screen.issues.some((issue) => issue.owner.startsWith('Radix Select') && issue.level === 'warning'),
        ).length,
    },
}))

// 화면별 검사 기록은 W3C 탭과 같은 화면 목록(저장된 전수검사의 기업·기관 화면)과 순서를 쓴다.
// WAVE 는 사례가 나온 화면만 수동으로 기록하므로 기록이 없는 화면은 오류·경고 0건으로 채운다 —
// 그래야 두 탭의 화면 수가 같고, 검사 대상인데 목록에서 빠진 화면이 생기지 않는다.
// 전수검사 목록에 없는 경로의 기록도 버리지 않고 함께 담아, W3C 탭과 같은 퍼블리싱 인덱스 순서로 줄을 세운다.
type WaveScreenRecord = (typeof WAVE_SCREEN_RECORDS)[number]
type WaveScreenRow = {
    name: string
    path: string
    errors: number
    warnings: number
    kinds: readonly WaveScreenRecord['kinds'][number][]
    messages: readonly WaveScreenRecord['messages'][number][]
    /** 검사 칸에 숫자 대신 적는 말(미실행·없음) — 0건과 구분한다. */
    note?: string
}

const WAVE_SCREEN_RECORD_BY_PATH = new Map<string, WaveScreenRecord>(
    WAVE_SCREEN_RECORDS.map((screen) => [screen.path, screen]),
)
// 아직 WAVE 를 돌리지 않은 화면 — 퍼블리싱 인덱스에는 있지만 검사 기록이 없는 화면.
// note — 검사 칸에 숫자 대신 적는 말. '없음' = 검사했고 오류 없음, '미실행' = 아직 검사 안 함.
// 0 으로 두면 둘을 구분할 수 없어 말로 적는다.
const WAVE_PENDING_SCREENS = [
    // 기관은 결제하기 화면 대신 이 팝업을 띄운다.
    {path: '/org/pricing/payment-unavailable', name: '결제 불가 팝업', note: '미실행'},
    {
        path: '/org/batch-evaluation/evaluation-history-or-batch/startup/bulk-data-request/final-review',
        name: '최종 제출 전 확인',
        note: '없음',
    },
    {
        path: '/org/batch-evaluation/evaluation-history-or-batch/startup/bulk-data-complete',
        name: '(4) [창업] 평가내역조회 완료',
        note: '없음',
    },
    {
        path: '/org/batch-evaluation/evaluation-history-or-batch/startup/batch-evaluation-complete',
        name: '(4) [창업] 일괄평가 신청 완료',
        note: '없음',
    },
] as const
const WAVE_PENDING_NOTE_BY_PATH = new Map<string, string>(
    WAVE_PENDING_SCREENS.map((screen) => [screen.path, screen.note]),
)

const waveScreenRow = ({name, path}: {name: string; path: string}): WaveScreenRow => {
    const record = WAVE_SCREEN_RECORD_BY_PATH.get(path)
    return {
        name: record?.name ?? name,
        path,
        errors: record?.errors ?? 0,
        warnings: record?.warnings ?? 0,
        kinds: record?.kinds ?? [],
        messages: record?.messages ?? [],
        ...(record ? {} : {note: WAVE_PENDING_NOTE_BY_PATH.get(path)}),
    }
}
const WAVE_RECORD_GROUPS = SCREEN_GROUPS.map((group) => {
    const auditedPaths = new Set(group.screens.map((screen) => screen.path))
    const unauditedRecords = WAVE_SCREEN_RECORDS.filter(
        (screen) => screen.path.startsWith(`/${group.key}/`) && !auditedPaths.has(screen.path),
    )
    const pendingScreens = WAVE_PENDING_SCREENS.filter(
        (screen) => screen.path.startsWith(`/${group.key}/`) && !auditedPaths.has(screen.path),
    )
    const screens = sortByIndexOrder([...group.screens, ...unauditedRecords, ...pendingScreens]).map(waveScreenRow)
    return {
        key: group.key,
        label: group.label,
        screens,
        totals: {
            errors: screens.reduce((sum, screen) => sum + screen.errors, 0),
            warnings: screens.reduce((sum, screen) => sum + screen.warnings, 0),
        },
    }
})
// 최근 검사 요약의 화면 수도 화면별 검사 기록과 같은 전체 화면 수를 쓴다. 오류·경고 건수는 기록 그대로다.
const WAVE_SCREEN_COUNT_BY_GROUP = new Map<string, number>(
    WAVE_RECORD_GROUPS.map((group) => [group.key, countScreens(group.screens)]),
)

// 모달을 연 화면에서만 나오는 것들 — 모달 단독 확인 화면이 대표 예다.
const DIALOG_SCREEN_ROUTES = [
    '/org/mypage/evaluation-history/guarantee-recommendation/center-search',
    '/org/mypage/evaluation-history/guarantee-recommendation/bank-branch-search',
] as const

const DIALOG_ISSUES = [
    {
        level: 'warning',
        message: 'Attribute “aria-hidden” is unnecessary for elements that have attribute “hidden”.',
        count: 1,
        screens: 0,
        owner: 'aria-hidden 패키지(Radix 모달의 배경 감춤)',
        verdict: 'Next.js 가 남긴 <div hidden> 자리표시자에 모달이 aria-hidden 을 덧붙여 두 표시가 겹친다',
    },
    {
        level: 'warning',
        message: 'The “type” attribute for the “style” element is not needed and should be omitted.',
        count: 1,
        screens: 0,
        owner: 'react-style-singleton(react-remove-scroll)',
        verdict: '모달이 배경 스크롤을 잠그며 넣는 스타일에 type="text/css" 가 붙는다. sonner 와 같은 종류다',
    },
] as const

// 차트 style 은 K-BIGx 진단브리핑과 기관 심층분석에서 나오고, 브라우저 DOM 검사 사례(SVG 속성)는 심층분석에서 쟀다.
const CHART_SCREEN_ROUTES = [
    '/corp/k-bigx-report/innovation-growth-report/diagnostic-briefing',
    '/org/k-bigx-report/innovation-growth-report/diagnostic-briefing',
    '/org/mypage/evaluation-history/deep-analysis/ktrs-fm',
] as const

// 최신 검사기는 차트 style 하나를 규칙마다(라이트 · 다크) 따로 보고한다 — 위 "차트 style 중첩"과 같은 원인이다.
// 건수는 위 표의 "차트 style 중첩" 합계에 이미 들어 있어서 여기서는 문구와 규칙별 건수만 보여 준다(합계에 더하지 않는다).
// 문구 속 차트 아이디(chart-_R_…)는 화면마다 달라 "chart-…" 로 줄여 적는다.
const CHART_STYLE_SCOPE_RULES = [
    {
        message:
            'Style rule “[data-chart=chart-…]” not allowed outside an “@scope” rule in a “style” element in “body”.',
        isMatch: (message: string) => message.startsWith('Style rule “[data-chart='),
        verdict: '차트 색을 정하는 style 규칙 중 라이트 모드용에 대한 오류입니다',
    },
    {
        message:
            'Style rule “.dark [data-chart=chart-…]” not allowed outside an “@scope” rule in a “style” element in “body”.',
        isMatch: (message: string) => message.startsWith('Style rule “.dark [data-chart='),
        verdict: '같은 style 의 다크 모드용 규칙에 대한 오류입니다',
    },
] as const

const CHART_STYLE_SCOPE_ISSUES: readonly IssueTableRow[] = CHART_STYLE_SCOPE_RULES.map((rule) => {
    const paths = AUDITED_SCREENS.flatMap((screen) =>
        screen.messages
            .filter((message) => message.type === 'error' && rule.isMatch(message.message))
            .map(() => screen.path),
    )

    return {
        level: 'error',
        message: rule.message,
        count: paths.length,
        screens: new Set(paths).size,
        owner: 'shadcn/ui ChartStyle (src/components/ui/chart.tsx)',
        verdict: rule.verdict,
    }
})

const CHART_ISSUES = [
    {
        level: 'warning',
        message:
            'An element with the attribute “tabindex” should not appear as a descendant of an element with the attribute “role=img”.',
        count: 12,
        screens: 0,
        owner: 'recharts 3.8 zIndex 층(g.recharts-zIndex-layer_*)',
        verdict:
            '차트를 role="img" 상자로 감싸고 값은 숨긴 표가 읽어 주는 구조다. recharts 가 svg 에 넣던 tabindex="0" 은 accessibilityLayer={false} 로 없앴고(프로젝트 처리), 남는 것은 recharts 가 그리기 순서를 나누는 g 층 12개마다 붙이는 tabindex="-1" 이다. props 로 끌 수 없어 라이브러리 몫이다',
    },
    {
        level: 'error',
        message: 'Attribute “x” / “y” / “width” / “height” not allowed on element “path”.',
        count: 100,
        screens: 0,
        owner: 'recharts Rectangle(막대)',
        verdict: '막대를 rect 가 아니라 path 로 그리면서 사각형 좌표·크기를 그대로 붙인다',
    },
    {
        level: 'error',
        message:
            'Attribute “cx” / “cy” / “radius” / “angle” / “orientation” not allowed on element “path” / “line” / “text”.',
        count: 96,
        screens: 0,
        owner: 'recharts 극좌표(레이더)',
        verdict: '격자·축을 그릴 때 쓴 중심·반지름·각도 계산값이 그린 요소에 남는다',
    },
    {
        level: 'error',
        message: 'Attribute “width” / “height” not allowed on element “circle”.',
        count: 18,
        screens: 0,
        owner: 'recharts Dot(선 차트의 점)',
        verdict: '점 하나에 차트 폭·높이를 함께 붙인다. circle 은 r·cx·cy 만 받는다',
    },
    {
        level: 'error',
        message: 'Attribute “name” not allowed on element “path” / “circle”.',
        count: 12,
        screens: 0,
        owner: 'recharts 계열 이름',
        verdict: '계열 key(company·average·maturity)를 도형에 남긴다. name 은 SVG 도형 속성이 아니다',
    },
    {
        level: 'error',
        message: 'Attribute “width” / “height” not allowed on element “div”.',
        count: 8,
        screens: 0,
        owner: 'recharts 바깥 상자(.recharts-wrapper)',
        verdict: '크기를 style 과 속성 양쪽에 쓴다. div 는 전역 속성만 받는다',
    },
    {
        level: 'error',
        message: 'Element “style” not allowed as child of element “div” in this context.',
        count: 4,
        screens: 0,
        owner: 'shadcn/ui chart 셸(ChartStyle)',
        verdict: '차트 색 변수를 넣으려고 div 안에 style 을 그린다. style 은 head 에만 올 수 있다',
    },
    {
        level: 'error',
        message: 'Attribute “cx” / “cy” not allowed on element “svg”.',
        count: 2,
        screens: 0,
        owner: 'recharts RadarChart',
        verdict: '극좌표 중심값을 루트 svg 에까지 붙인다. cx·cy 는 circle 전용이다',
    },
] as const

// 종류별 표 — 같은 컬럼을 세 곳(외부·프로젝트·sonner)에서 쓰므로 한 조각으로 둔다.
type IssueTableRow = {
    level: 'error' | 'warning'
    message: string
    count: number
    screens: number
    owner: string
    verdict: string
}

// 긴 영문 원문은 일반 문장으로 읽히게 두고, 검사 대상 요소·속성만 코드 형태로 구분한다.
// 원문 자체는 바꾸지 않아 검사 도구에서 그대로 검색할 수 있다.
const ValidatorMessage = ({message}: {message: string}) => (
    <p lang="en" className="text-foreground leading-6">
        {message.split(/(“[^”]+”)/g).map((part, index) =>
            part.startsWith('“') && part.endsWith('”') ? (
                <code
                    key={`${part}-${index}`}
                    className="bg-muted mx-0.5 inline-block rounded-xs px-1.5 py-0.5 font-mono text-xs leading-5 whitespace-nowrap"
                >
                    {part}
                </code>
            ) : (
                part
            ),
        )}
    </p>
)

const IssueTable = ({
    caption,
    issues,
    countHeader = '건수',
    showScreens = true,
    isOwnerWide = false,
}: {
    caption: string
    issues: readonly IssueTableRow[]
    /** 건수의 단위가 다른 표에서 머리글만 바꾼다(예: 화면당 건수). */
    countHeader?: string
    /** 화면 수를 셀 수 없는 표에서는 그 열을 뺀다. */
    showScreens?: boolean
    /** 검사기 메시지는 짧고 생성 주체가 여러 줄인 표 — 생성 주체 열을 넓히고 비고를 줄인다. */
    isOwnerWide?: boolean
}) => (
    <Table className="border-t-foreground-subtle border-b-subtle-3 min-w-240 table-fixed border-t border-b">
        {/* 비고(판정 근거)까지 가로 스크롤 없이 보이도록 고정 폭은 좁은 열에만 주고 나머지는 비율로 나눈다. */}
        <colgroup>
            <col className="w-32" />
            <col />
            <col className="w-20" />
            {showScreens ? <col className="w-16" /> : null}
            <col className={isOwnerWide ? 'w-2/5' : 'w-1/5'} />
            <col className={isOwnerWide ? 'w-1/5' : 'w-1/4'} />
        </colgroup>
        <TableCaption className="sr-only">{caption}</TableCaption>
        <TableHeader>
            <TableRow className="border-subtle-3 bg-primary-subtle hover:bg-primary-subtle [&_th]:text-foreground [&_th]:font-bold">
                <TableHead scope="col">등급</TableHead>
                <TableHead scope="col">검사기 메시지</TableHead>
                <TableHead scope="col" className="text-center">
                    {countHeader}
                </TableHead>
                {showScreens ? (
                    <TableHead scope="col" className="text-center">
                        화면
                    </TableHead>
                ) : null}
                <TableHead scope="col">생성 주체</TableHead>
                <TableHead scope="col">비고</TableHead>
            </TableRow>
        </TableHeader>
        <TableBody>
            {issues.map((issue) => (
                <TableRow key={`${issue.message}-${issue.owner}`} className="border-subtle-3">
                    <TableCell className="align-top">
                        <IssueBadge level={issue.level} />
                    </TableCell>
                    <TableCell className="align-top whitespace-normal">
                        <ValidatorMessage message={issue.message} />
                    </TableCell>
                    <TableCell className="text-center align-top font-bold">{issue.count}</TableCell>
                    {showScreens ? <TableCell className="text-center align-top">{issue.screens}</TableCell> : null}
                    {/* 줄바꿈(\n)이 든 생성 주체 · 비고는 줄 단위로 보여 준다. 줄바꿈이 없는 기록은 그대로다. */}
                    <TableCell className="align-top break-words whitespace-pre-line">{issue.owner}</TableCell>
                    <TableCell className="align-top break-words whitespace-pre-line">{issue.verdict}</TableCell>
                </TableRow>
            ))}
        </TableBody>
    </Table>
)

// 글자 위계: 카드 제목 24 > 절 제목 20 > 카드 설명 · 아코디언 제목 · 항목 이름 16 > 표 · 본문 14 > 코드 12.
// 절 본문 — 항목마다 가로선으로 갈라 둔다. 여러 항목을 간격만으로 띄우면 어디까지가 한 항목인지
// 흐려지고, 라벨이 본문에 묻힌다.
type DetailRow = {term: string; body: ReactNode}

const DetailList = ({rows}: {rows: readonly DetailRow[]}) => (
    <dl className="divide-subtle-3 flex flex-col divide-y">
        {rows.map((row) => (
            <div key={row.term} className="grid gap-x-3 gap-y-1 py-4 first:pt-0 last:pb-0 md:grid-cols-[7rem_1fr]">
                <dt className="typo-body-xl-bold">{row.term}</dt>
                <dd className="min-w-0">{row.body}</dd>
            </div>
        ))}
    </dl>
)

// 라이브러리별 검사 표는 바로 비교할 수 있게 두고, 긴 원인·조치·근거만 필요할 때 펼쳐 본다.
const LibraryDetailAccordion = ({rows}: {rows: readonly DetailRow[]}) => (
    // 겉은 근거를 여는 자리임이 눈에 띄도록 표 머리글(옅은 파랑)과도, 성공·오류·경고 같은 상태 색과도 겹치지 않는 옅은 살구색(orange 팔레트) 면과 테두리를 쓰고, 펼친 본문은 흰 면에 올려 긴 글이 배경색에 묻히지 않게 한다.
    <Accordion type="single" collapsible className="gap-0">
        <AccordionItem value="details" className="rounded-sm border border-orange-600/40 bg-orange-500/10 px-4 py-1">
            <AccordionTrigger className="text-foreground py-2 text-base! leading-6! font-bold!">
                발생 이유 · 조치 및 근거
            </AccordionTrigger>
            <AccordionContent className="mt-0 border-0 pt-1 pb-3 text-sm! leading-6!">
                <div className="bg-card rounded-sm p-5">
                    <DetailList rows={rows} />
                </div>
            </AccordionContent>
        </AccordionItem>
    </Accordion>
)

// 링크는 이 문서를 보면서 대상 화면·원문과 대조하도록 새 창으로 연다(단순 앵커 이동 # 은 제외).
// 새 창에서 열린다는 사실은 눈으로만 알 수 있으므로 읽어 줄 말을 함께 둔다[6.4.3].
const NEW_WINDOW_LINK_PROPS = {target: '_blank', rel: 'noopener noreferrer'} as const
const NEW_WINDOW_LABEL = ' (새 창에서 열림)'

const OccurrenceScreensAccordion = ({routes}: {routes: readonly string[]}) => (
    <Accordion type="single" collapsible className="gap-0">
        <AccordionItem value="screens" className="border-subtle-3 rounded-sm border bg-transparent px-3 py-2">
            <AccordionTrigger className="py-1 text-sm! leading-5! font-bold!">{routes.length}개</AccordionTrigger>
            <AccordionContent className="mt-2 border-0 pt-2 pb-1 text-sm! leading-5!">
                <ul className="flex flex-col gap-2">
                    {routes.map((route) => (
                        <li key={route} className="flex min-w-0 items-start">
                            <ListMarker type="unordered-small" />
                            <Link {...NEW_WINDOW_LINK_PROPS} className="text-primary min-w-0 underline" href={route}>
                                {screenMenuLabel(route)}
                                <span className="sr-only">{NEW_WINDOW_LABEL}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </AccordionContent>
        </AccordionItem>
    </Accordion>
)

// 절 제목 — 앞머리에 [만든 주체] 를 달아 둔다. 네 절의 대괄호가 한 열로 서서, 어느 라이브러리
// 이야기인지 제목만 훑어도 갈린다.
const sectionHeading = (owner: string, title: string) => (
    <>
        <span className="text-foreground-subtle">[{owner}]</span> {title}
    </>
)

// 카드 제목 — 셸의 CardTitle 기본값(16)은 이 문서에서 카드 안 섹션 제목(24)보다 작아 위계가 뒤집힌다.
// 화면 제목(36) > 카드(24) > 섹션(20) > 본문 순으로 읽히도록 이 페이지에서만 카드 제목을 올려 준다.
const cardHeading = (text: string) => <span className="typo-h4-bold">{text}</span>

const ReferenceLink = ({href, children}: {href: string; children: string}) => (
    <a
        href={href}
        {...NEW_WINDOW_LINK_PROPS}
        className="text-primary inline-flex items-center gap-1 underline underline-offset-4"
    >
        {children}
        <ExternalLink aria-hidden="true" className="size-icon-xs" />
        <span className="sr-only">{NEW_WINDOW_LABEL}</span>
    </a>
)

// 화면별 검사 기록의 행 — 보일 행은 RecordFilter 가 조건·페이지에 맞춰 고른다.
const RECORD_ROW_CLASS = 'border-subtle-3'

// 플로팅 퀵메뉴 항목 — 검수자는 화면별 기록과 원인 절을 오가며 대조하므로 긴 문서를 훑지 않고 건너뛰게 한다.
type SectionNavGroup = {label: string; links: readonly {href: string; label: string}[]}

const W3C_NAV_GROUPS: readonly SectionNavGroup[] = [
    {
        label: '검사 결과',
        links: [
            {href: '#w3c-summary', label: '최근 검사 요약'},
            {href: '#w3c-records', label: '화면별 검사 기록'},
        ],
    },
    {
        label: '외부 라이브러리 원인',
        links: [
            {href: '#library-empty-option', label: '[Radix UI Select] 빈 option'},
            {href: '#library-select-required', label: '[Radix UI Select] required select'},
            ...(NAV_ROLE_ISSUES.length > 0
                ? [{href: '#library-nav-role', label: '[shadcn Pagination] nav role 경고'}]
                : []),
            {href: '#library-sonner', label: '[sonner] CSS Parse Error · style type 경고'},
            {href: '#library-dialog', label: '[Radix 모달] 배경 감춤 · 스크롤 잠금 스타일'},
            {href: '#library-chart', label: '[recharts · shadcn chart] SVG 속성 · div 안의 style'},
        ],
    },
    {label: '프로젝트 원인', links: [{href: '#w3c-project', label: '프로젝트 원인'}]},
]

const WAVE_NAV_GROUPS: readonly SectionNavGroup[] = [
    {
        label: '검사 결과',
        links: [
            {href: '#wave-summary', label: '최근 검사 요약'},
            {href: '#wave-records', label: '화면별 검사 기록'},
        ],
    },
    {
        label: '외부 라이브러리 원인',
        links: [
            {href: '#wave-radio', label: '[Radix RadioGroup] Missing form label'},
            {href: '#wave-checkbox', label: '[Radix Checkbox] Missing form label'},
            {href: '#wave-select-error', label: '[Radix Select] Missing form label'},
            {href: '#wave-select-warning', label: '[Radix Select] Select missing label'},
        ],
    },
    {
        label: '고객사 요청',
        links: [
            {href: '#wave-justified', label: '[양쪽 정렬] Justified text'},
            {href: '#wave-video', label: '[꾸밈 영상] HTML5 video or audio'},
            {href: '#wave-redundant-link', label: '[중복 링크] Redundant link'},
            {href: '#wave-small-text', label: '[작은 글자] Very small text'},
        ],
    },
    {
        label: '검사 시점',
        links: [{href: '#wave-reveal-contrast', label: '[등장 연출] Very low contrast'}],
    },
]

const FRONTEND_VERSIONS: readonly {name: string; note?: string}[] = [
    {name: 'Next.js 16.2.9'},
    {name: 'React 19.2.4'},
    {name: 'radix-ui 1.6.2', note: 'shadcn/ui 기반 UI 라이브러리'},
    {name: 'Recharts 3.8.0', note: 'shadcn/ui 차트에서 사용하는 그래프 라이브러리'},
]

// 최근 검사 요약 — 위 줄은 전체 수치, 아래는 원인별 분류다. 0건인 분류는 배지와 건수 한 줄로만 두고,
// 건수가 있는 분류만 종류별 표를 펼친다(종류 이름을 누르면 그 원인의 근거 절로 이동).
type SummaryReason = {name: string; count: number; screens: number; note?: string; href?: string}
type SummaryCause = {
    label: string
    badge: string
    color: 'success' | 'error' | 'neutral' | 'secondary-purple'
    total: number
    reasons: readonly SummaryReason[]
}

// 전체 수치 카드의 배색 — 검사한 화면(모노톤) · 오류(빨강) · 경고(주황) 순서다. 뜻은 라벨 글자로도 드러난다[5.3.1].
const SUMMARY_TOTAL_TONE_CLASS = [
    'border-foreground bg-pastel-neutral/40',
    'border-error/30 bg-pastel-error/40',
    'border-warning/30 bg-pastel-warning/40',
]

// 전체 수치 카드 — 최근 검사 요약과 화면별 검사 기록의 합계가 같은 모양을 쓴다.
const TotalTiles = ({totals}: {totals: readonly {label: string; value: string}[]}) => (
    <dl className="grid grid-cols-3 gap-3">
        {totals.map((total, index) => (
            <div
                key={total.label}
                className={cn(
                    'flex min-w-0 flex-col gap-1 rounded-sm border p-4',
                    SUMMARY_TOTAL_TONE_CLASS[index % SUMMARY_TOTAL_TONE_CLASS.length],
                )}
            >
                <dt className="typo-body-m-regular text-foreground-subtle">{total.label}</dt>
                <dd className="typo-title-l-bold text-foreground">{total.value}</dd>
            </div>
        ))}
    </dl>
)

const AuditSummary = ({
    caption,
    noteHeader,
    totals,
    causes,
}: {
    caption: string
    noteHeader: string
    totals: readonly {label: string; value: string}[]
    causes: readonly SummaryCause[]
}) => (
    <div className="flex flex-col gap-4">
        <TotalTiles totals={totals} />
        <div className="border-subtle-3 divide-subtle-3 flex flex-col divide-y rounded-sm border">
            {causes.map((cause) => (
                <section key={cause.label} className="flex flex-col gap-3 p-5">
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge color={cause.color}>{cause.badge}</Badge>
                        <h4 className="font-bold">{cause.label}</h4>
                        <p className="typo-title-m-bold ml-auto">{cause.total}건</p>
                    </div>
                    {cause.reasons.length > 0 ? (
                        // InfoTable 은 이름 칸이 왼쪽에 서는 '항목: 값' 표라 열 머리글을 둘 수 없다 —
                        // 같은 배색(위 진한 선 · 옅은 파란 머리글 · 흰 값 칸 · subtle-3 줄)을 열 머리글 표에 입힌다.
                        <Table className="border-t-foreground-subtle border-b-subtle-3 table-fixed border-t border-b">
                            <colgroup>
                                <col />
                                <col className="w-20" />
                                <col className="w-20" />
                                <col className="w-2/5" />
                            </colgroup>
                            <TableCaption className="sr-only">
                                {caption}: {cause.label}
                            </TableCaption>
                            <TableHeader>
                                <TableRow className="border-subtle-3 bg-primary-subtle hover:bg-primary-subtle">
                                    {['종류', '건수', '화면', noteHeader].map((header) => (
                                        <TableHead
                                            key={header}
                                            scope="col"
                                            className="text-foreground text-center font-bold"
                                        >
                                            {header}
                                        </TableHead>
                                    ))}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {cause.reasons.map((reason) => (
                                    <TableRow key={reason.name} className="border-subtle-3 hover:bg-transparent">
                                        <TableCell className="text-center font-bold break-words whitespace-normal">
                                            {reason.href ? (
                                                <a
                                                    href={reason.href}
                                                    className="text-primary focus-visible:ring-ring rounded-xs underline underline-offset-4 focus-visible:ring-2 focus-visible:outline-none"
                                                >
                                                    {reason.name}
                                                </a>
                                            ) : (
                                                reason.name
                                            )}
                                        </TableCell>
                                        <TableCell className="text-center font-bold tabular-nums">
                                            {reason.count}
                                        </TableCell>
                                        <TableCell className="text-center tabular-nums">{reason.screens}</TableCell>
                                        <TableCell className="text-label-foreground text-center break-words whitespace-normal">
                                            {reason.note ?? '-'}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    ) : null}
                </section>
            ))}
        </div>
    </div>
)

// 종류 배지 앞 아이콘 — 색만으로 오류·경고를 가르지 않도록 모양과 [오류]·[경고] 글자를 함께 둔다[5.3.1].
const KindLevelIcon = ({level}: {level: 'error' | 'warning'}) => {
    const Icon = level === 'error' ? CircleAlert : TriangleAlert
    return (
        <>
            <Icon aria-hidden="true" />
            <span>[{level === 'error' ? '오류' : '경고'}]</span>
        </>
    )
}

const AccessibilityExceptionsPage = () => (
    <GuidePageShell
        title="접근성 검사 예외사항"
        description="접근성 증적 작성 시 WAVE·W3C 검사 메시지의 발생 원인과 예외 검토 근거를 확인하는 안내입니다."
    >
        <BaseCard title={cardHeading('검사 방법')}>
            <dl className="flex flex-col gap-6">
                <div className="grid gap-x-4 gap-y-2 md:grid-cols-[10rem_1fr]">
                    <dt className="font-bold">검사 대상</dt>
                    <dd>
                        탄소를 제외한 기업·기관 화면을 <code className="font-mono">next build</code> 후 운영 모드로
                        실행하여, 서버가 응답한 초기 HTML을 검사합니다.
                    </dd>
                </div>
                <div className="grid gap-x-4 gap-y-2 md:grid-cols-[10rem_1fr]">
                    <dt className="font-bold">검사 방식</dt>
                    <dd>
                        <ul className="flex flex-col gap-2">
                            <li className="flex">
                                <ListMarker type="unordered-small" />
                                <span className="min-w-0">
                                    W3C 마크업 검사는 <strong>Check by address / Validate by URI (주소로 검사)</strong>
                                    로 합니다. 운영 서버 주소를 입력하면 검사기가 직접 접속해 받은 HTML을 검사합니다.
                                </span>
                            </li>
                            <li className="flex">
                                <ListMarker type="unordered-small" />
                                <span className="min-w-0">
                                    <strong>이유:</strong> 검사하는 사람의 브라우저 환경(확장 프로그램 등)에 영향받지
                                    않아, 누가 검사해도 같은 결과가 나옵니다.
                                </span>
                            </li>
                        </ul>
                    </dd>
                </div>
                <div className="grid gap-x-4 gap-y-2 md:grid-cols-[10rem_1fr]">
                    <dt className="font-bold">검사 도구</dt>
                    <dd className="grid gap-3 xl:grid-cols-2">
                        {/* 가이드 홈·버전 아카이브의 카드와 같은 옅은 뉴트럴 카드를 쓴다. 자동·수동은 제목의 [자동]·[수동] 과 아이콘으로 구분한다. */}
                        <div className="border-foreground-subtle/30 bg-pastel-neutral/40 flex flex-col gap-3 rounded-sm border p-5">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="bg-card text-foreground flex size-8 items-center justify-center rounded-sm">
                                    <Bot aria-hidden="true" className="size-icon-sm" />
                                </span>
                                <strong className="typo-body-xl-bold">[자동] W3C 마크업 검사</strong>
                            </div>
                            <ul className="flex flex-col gap-2">
                                <li className="flex">
                                    <ListMarker type="unordered-small" />
                                    <span className="min-w-0">
                                        <ReferenceLink href="https://validator.github.io/validator/">
                                            Nu Html Checker
                                        </ReferenceLink>{' '}
                                        {NU_VERSION}로 자동 검사합니다.{' '}
                                        <ReferenceLink href="https://validator.w3.org/">
                                            W3C Markup Validation Service
                                        </ReferenceLink>
                                        와 같은 엔진을 사용합니다.
                                    </span>
                                </li>
                                <li className="typo-body-m-regular text-foreground-subtle flex">
                                    <ListMarker type="unordered-small" />
                                    <span className="min-w-0">
                                        Nu Html Checker는 MIT 라이선스로 사용·수정·배포·상업적 이용이 허용됩니다. 검사기
                                        복사본이나 주요 소스를 재배포할 때는 저작권 및 라이선스 고지를 포함해야 합니다.{' '}
                                        <ReferenceLink href="https://github.com/validator/validator/blob/main/LICENSE">
                                            공식 LICENSE
                                        </ReferenceLink>
                                    </span>
                                </li>
                            </ul>
                        </div>
                        <div className="border-foreground-subtle/30 bg-pastel-neutral/40 flex flex-col gap-3 rounded-sm border p-5">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="bg-card text-foreground flex size-8 items-center justify-center rounded-sm">
                                    <MousePointerClick aria-hidden="true" className="size-icon-sm" />
                                </span>
                                <strong className="typo-body-xl-bold">[수동] WAVE 웹 접근성 검사</strong>
                            </div>
                            <ul className="flex flex-col gap-2">
                                <li className="flex">
                                    <ListMarker type="unordered-small" />
                                    <span className="min-w-0">
                                        <ReferenceLink href="https://wave.webaim.org/">
                                            WAVE Web Accessibility Evaluation Tools
                                        </ReferenceLink>
                                        로 검사합니다.
                                    </span>
                                </li>
                                <li className="flex">
                                    <ListMarker type="unordered-small" />
                                    <span className="min-w-0">
                                        자동 수집하지 않고 브라우저에서 수동으로 검사해 기록합니다.
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </dd>
                </div>
                <div className="grid gap-x-4 gap-y-2 md:grid-cols-[10rem_1fr]">
                    <dt className="font-bold">주요 프론트엔드 버전</dt>
                    <dd>
                        {/* 위에서 아래로 먼저 채워 Next.js·React, radix-ui·Recharts 가 각각 한 열에 서게 한다. */}
                        <ul className="grid gap-x-6 gap-y-1 md:grid-flow-col md:grid-cols-2 md:grid-rows-2">
                            {FRONTEND_VERSIONS.map((item) => (
                                <li key={item.name} className="flex">
                                    <ListMarker type="unordered-small" />
                                    <span className="min-w-0">
                                        <strong>{item.name}</strong>
                                        {item.note ? (
                                            <span className="text-foreground-subtle"> ({item.note})</span>
                                        ) : null}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </dd>
                </div>
            </dl>
        </BaseCard>

        <BaseCard title={cardHeading('검사 대상 화면 수와 제외 화면')}>
            <div className="flex flex-col gap-4">
                <div>
                    {AUDIT_SCOPE_NOTES.map((note) => (
                        <span key={note.key} className="block">
                            {/* 화면 수(숫자+개)만 굵게 — 문장 속에서 개수가 먼저 읽히게 한다. 결론인 검사 화면 수에는 밑줄도 긋는다. */}
                            {auditScopeDescription(note)
                                .split(/(\d+개)/)
                                .map((part, index) =>
                                    /^\d+개$/.test(part) ? (
                                        <strong
                                            key={index}
                                            className={
                                                part === `${note.screens.length}개`
                                                    ? 'underline underline-offset-4'
                                                    : undefined
                                            }
                                        >
                                            {part}
                                        </strong>
                                    ) : (
                                        part
                                    ),
                                )}
                        </span>
                    ))}
                </div>
                <Accordion type="multiple" className="gap-2">
                    {AUDIT_SCOPE_ACCORDIONS.map((item) => (
                        <AccordionItem
                            key={item.key}
                            value={item.key}
                            className={cn('rounded-sm border px-4 py-1', item.toneClassName)}
                        >
                            <AccordionTrigger className="py-2 text-sm! leading-5! font-bold!">
                                {item.label} ({item.screens.length})
                            </AccordionTrigger>
                            <AccordionContent className="mt-0 border-0 pt-0 pb-2 text-sm! leading-5!">
                                <ul className="list-disc space-y-1 pl-5">
                                    {item.screens.map((screen) => (
                                        <li key={screen.registryKey ?? screen.path.join(' > ')}>
                                            {screen.path.join(' > ')}
                                        </li>
                                    ))}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </BaseCard>

        {/* W3C 마크업 검사와 WAVE 를 갈라 둔다 — 검사 도구가 다르고 회차도 따로 돈다.
            탭 밖의 판정 원칙은 두 검사에 함께 적용된다. */}
        <Tabs defaultValue="w3c" className="gap-5">
            <TabsList variant="line" aria-label="검사 도구">
                <TabsTrigger value="w3c">W3C 마크업 검사</TabsTrigger>
                <TabsTrigger value="wave">WAVE 웹 접근성 검사</TabsTrigger>
            </TabsList>
            <TabsContent value="w3c" className="flex flex-col gap-10">
                <QuickMenu title="W3C 마크업 검사" groups={W3C_NAV_GROUPS} />
                <div id="w3c-summary" className="flex scroll-mt-24 flex-col gap-5">
                    <Alert variant="outline" color="info">
                        <Info aria-hidden="true" />
                        <AlertDescription>
                            <strong>자동 검사 결과:</strong> Nu Html Checker로 검사한 결과를 이 페이지의 요약과 화면별
                            기록에 제공합니다.
                        </AlertDescription>
                    </Alert>
                    <BaseCard
                        title={cardHeading('최근 검사 요약')}
                        subtitle={
                            <AuditSummaryMetadata
                                checkedAt={audit.checkedAt}
                                commit={AUDIT_COMMIT}
                                validatorVersion={NU_VERSION}
                            />
                        }
                    >
                        <div className="flex flex-col gap-5">
                            <Tabs defaultValue={SUMMARY_GROUPS[0].key}>
                                <TabsList variant="pill" aria-label="검사 대상 구분">
                                    {SUMMARY_GROUPS.map((group) => (
                                        <TabsTrigger key={group.key} value={group.key}>
                                            {group.label}
                                        </TabsTrigger>
                                    ))}
                                </TabsList>
                                {SUMMARY_GROUPS.map((group) => (
                                    <TabsContent key={group.key} value={group.key}>
                                        <AuditSummary
                                            caption={`W3C ${group.label} 원인별 오류`}
                                            noteHeader="생성 주체"
                                            totals={group.totals}
                                            causes={group.causes}
                                        />
                                    </TabsContent>
                                ))}
                            </Tabs>
                        </div>
                    </BaseCard>
                </div>

                <div id="w3c-records" className="scroll-mt-24">
                    <BaseCard
                        title={cardHeading('화면별 검사 기록')}
                        subtitle="최근 저장된 전수검사 결과입니다. 소스가 변경되었다면 재검사합니다."
                    >
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-4">
                                {/* 기업·기관은 서로 다른 화면 묶음이라 한 표에 붙여 두면 200줄을 훑어야 한다.
                                        1뎁스가 검사 도구 탭이므로 여기는 2뎁스인 pill 을 쓴다. */}
                                <Tabs defaultValue={SCREEN_GROUPS[0].key}>
                                    <TabsList variant="pill" aria-label="이용자 구분">
                                        {SCREEN_GROUPS.map((group) => (
                                            <TabsTrigger key={group.key} value={group.key}>
                                                {group.label}
                                            </TabsTrigger>
                                        ))}
                                    </TabsList>
                                    {SCREEN_GROUPS.map((group) => (
                                        <TabsContent key={group.key} value={group.key}>
                                            <RecordFilter
                                                label={`W3C ${group.label} 화면 목록`}
                                                uncountedRows={group.screens.map((screen) =>
                                                    isCrossedOutScreen(screen.path),
                                                )}
                                                rows={group.screens.map(
                                                    (screen) =>
                                                        screen.kinds.length > 0 || screen.errors + screen.warnings > 0,
                                                )}
                                            >
                                                <Table className="border-t-foreground-subtle border-b-subtle-3 min-w-240 table-fixed border-t border-b">
                                                    <colgroup>
                                                        <col className="w-14" />
                                                        <col className="w-1/5" />
                                                        <col className="w-1/4" />
                                                        <col className="w-16" />
                                                        <col className="w-16" />
                                                        <col />
                                                    </colgroup>
                                                    <TableCaption className="sr-only">
                                                        {group.label} 화면별 마크업 검사 오류·경고 건수와 종류
                                                    </TableCaption>
                                                    <TableHeader>
                                                        {/* 행 선은 색을 주지 않으면 글자색(currentColor)을 따라 아코디언 본문의
                                                            label-foreground 로 진하게 그려진다 — 페이지의 다른 구분선과 같은
                                                            border-subtle-3 로 맞춘다. */}
                                                        <TableRow className="border-subtle-3 bg-primary-subtle hover:bg-primary-subtle [&_th]:text-foreground [&_th]:font-bold">
                                                            <TableHead scope="col" className="text-center">
                                                                번호
                                                            </TableHead>
                                                            <TableHead scope="col">화면명</TableHead>
                                                            {/* 경로는 공백이 없어 그냥 두면 한 줄로 끝까지 늘어난다 —
                                                                폭을 정하고 줄바꿈을 허용한다. */}
                                                            <TableHead scope="col" className="w-70">
                                                                경로
                                                            </TableHead>
                                                            <TableHead scope="col" className="text-center">
                                                                오류
                                                            </TableHead>
                                                            <TableHead scope="col" className="text-center">
                                                                경고
                                                            </TableHead>
                                                            <TableHead scope="col">종류</TableHead>
                                                        </TableRow>
                                                    </TableHeader>
                                                    <TableBody>
                                                        {group.screens.map((screen, index) => (
                                                            <TableRow
                                                                key={screen.path}
                                                                data-has-issue={
                                                                    screen.kinds.length > 0 ||
                                                                    screen.errors + screen.warnings > 0
                                                                }
                                                                className={cn(
                                                                    RECORD_ROW_CLASS,
                                                                    crossedOutRowClass(screen.path),
                                                                )}
                                                            >
                                                                <TableCell className="text-foreground-subtle text-center align-top tabular-nums">
                                                                    {index + 1}
                                                                </TableCell>
                                                                {/* 화면명이 그 화면으로 가는 링크다 — 경로 문자열보다 이름이 눈에 먼저 들어온다. */}
                                                                <TableCell className="max-w-60 align-top whitespace-normal">
                                                                    <Link
                                                                        {...NEW_WINDOW_LINK_PROPS}
                                                                        href={screen.path}
                                                                        className={cn(
                                                                            'typo-body-m-medium',
                                                                            screenLinkToneClass(screen.path),
                                                                            'focus-visible:ring-ring rounded-xs underline underline-offset-4 focus-visible:ring-2 focus-visible:outline-none',
                                                                        )}
                                                                    >
                                                                        {screenLinkLabel(
                                                                            screen.path,
                                                                            screenMenuLabel(screen.path, screen.name),
                                                                        )}
                                                                        <span className="sr-only">
                                                                            {NEW_WINDOW_LABEL}
                                                                        </span>
                                                                    </Link>
                                                                </TableCell>
                                                                <TableCell className="max-w-70 align-top whitespace-normal">
                                                                    <code
                                                                        className={cn(
                                                                            'typo-caption-regular font-mono break-all',
                                                                            crossedOutPathClass(screen.path),
                                                                        )}
                                                                    >
                                                                        {screen.path}
                                                                    </code>
                                                                </TableCell>
                                                                <TableCell className="text-center align-top font-bold">
                                                                    {screen.errors}
                                                                </TableCell>
                                                                <TableCell className="text-center align-top">
                                                                    {screen.warnings}
                                                                </TableCell>
                                                                <TableCell className="max-w-90 align-top whitespace-normal">
                                                                    {screen.kinds.length ? (
                                                                        <span className="flex flex-wrap gap-1">
                                                                            {screen.kinds.map((kind) => {
                                                                                const target =
                                                                                    LIBRARY_ISSUE_TARGET[kind]
                                                                                const hasError = screen.messages.some(
                                                                                    (message) =>
                                                                                        message.type === 'error' &&
                                                                                        kindForMessage(
                                                                                            message.message,
                                                                                        ) === kind,
                                                                                )
                                                                                const badge = (
                                                                                    <Badge
                                                                                        size="xs"
                                                                                        variant="outline"
                                                                                        color={
                                                                                            hasError
                                                                                                ? 'error'
                                                                                                : 'warning'
                                                                                        }
                                                                                        asChild={target !== undefined}
                                                                                    >
                                                                                        {target ? (
                                                                                            // 화면 안 앵커는 next/link 가 아니라 a 로 둔다 — next/link 는 주소가 이미 같은 앵커면 다시 눌러도
                                                                                            // 스크롤하지 않아, 같은 배지를 두 번째 누를 때 이동하지 않는다. a 는 브라우저가 매번 그 자리로 옮긴다.
                                                                                            <a href={`#${target}`}>
                                                                                                <KindLevelIcon
                                                                                                    level={
                                                                                                        hasError
                                                                                                            ? 'error'
                                                                                                            : 'warning'
                                                                                                    }
                                                                                                />
                                                                                                {
                                                                                                    ISSUE_LABEL[kind]
                                                                                                        .label
                                                                                                }
                                                                                            </a>
                                                                                        ) : (
                                                                                            <>
                                                                                                <KindLevelIcon
                                                                                                    level={
                                                                                                        hasError
                                                                                                            ? 'error'
                                                                                                            : 'warning'
                                                                                                    }
                                                                                                />
                                                                                                {
                                                                                                    ISSUE_LABEL[kind]
                                                                                                        .label
                                                                                                }
                                                                                            </>
                                                                                        )}
                                                                                    </Badge>
                                                                                )

                                                                                return <span key={kind}>{badge}</span>
                                                                            })}
                                                                        </span>
                                                                    ) : (
                                                                        <Badge
                                                                            size="xs"
                                                                            variant="outline"
                                                                            color="neutral"
                                                                        >
                                                                            없음
                                                                        </Badge>
                                                                    )}
                                                                    {screen.messages.some(
                                                                        (message) =>
                                                                            message.type === 'error' ||
                                                                            message.subType === 'warning',
                                                                    ) ? (
                                                                        <Accordion
                                                                            type="single"
                                                                            collapsible
                                                                            className="mt-2"
                                                                        >
                                                                            <AccordionItem
                                                                                value="messages"
                                                                                className="rounded-none bg-transparent p-0"
                                                                            >
                                                                                <AccordionTrigger
                                                                                    aria-label={`${screenMenuLabel(screen.path, screen.name)} 오류·경고 상세`}
                                                                                    className="text-foreground-subtle **:data-[slot=accordion-trigger-icon]:size-icon-xs flex-none items-center justify-start gap-1 py-1 text-xs! leading-5! font-normal! **:data-[slot=accordion-trigger-icon]:ml-0"
                                                                                >
                                                                                    오류·경고 상세
                                                                                </AccordionTrigger>
                                                                                <AccordionContent className="pt-2 text-xs! leading-5! font-normal!">
                                                                                    <W3cMessageList
                                                                                        messages={screen.messages}
                                                                                        getKindLabel={(message) =>
                                                                                            ISSUE_LABEL[
                                                                                                kindForMessage(message)
                                                                                            ].label
                                                                                        }
                                                                                    />
                                                                                </AccordionContent>
                                                                            </AccordionItem>
                                                                        </Accordion>
                                                                    ) : null}
                                                                </TableCell>
                                                            </TableRow>
                                                        ))}
                                                    </TableBody>
                                                </Table>
                                            </RecordFilter>
                                        </TabsContent>
                                    ))}
                                </Tabs>
                            </div>
                        </div>
                    </BaseCard>
                </div>
                <div id="w3c-library" className="scroll-mt-24">
                    <BaseCard
                        title={cardHeading('외부 라이브러리 원인')}
                        subtitle={
                            <span className="typo-body-xl-regular">
                                검사 당시 라이브러리 생성 DOM에서 확인한 항목입니다. 현재 화면의 발생 요소와 대조합니다.
                            </span>
                        }
                        action={<Badge color="success">예외 검토</Badge>}
                    >
                        {/* 원인이 여럿이라 간격만으로는 경계가 흐려진다 — 절마다 구분선과 40px 여백을 둔다. */}
                        <div className="divide-subtle-3 flex flex-col divide-y">
                            <section
                                aria-labelledby="library-empty-option"
                                className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0"
                            >
                                <SectionHeader>
                                    <SectionHeaderTitle
                                        className="typo-title-l-bold scroll-mt-24"
                                        id="library-empty-option"
                                    >
                                        {sectionHeading('Radix UI Select', '빈 option')}
                                    </SectionHeaderTitle>
                                </SectionHeader>
                                <IssueTable
                                    caption="빈 option 오류의 건수와 판정"
                                    issues={issuesByKind(['empty-option'])}
                                />
                                <LibraryDetailAccordion
                                    rows={[
                                        {
                                            term: '한눈에 보기',
                                            body: (
                                                <Alert variant="outline" color="info">
                                                    <Info aria-hidden="true" />
                                                    <AlertDescription>
                                                        프로젝트가 일반적인 placeholder 방식을 사용했을 때, Radix UI가
                                                        폼 연동용으로 자동 생성한 숨은 옵션에서 발생합니다. 사용자가
                                                        조작하는 선택 버튼에는 이름이 제공되어 있으며, 현재 확인
                                                        범위에서 이용에는 영향이 없습니다.
                                                    </AlertDescription>
                                                </Alert>
                                            ),
                                        },
                                        {
                                            term: '오류의 뜻',
                                            body: (
                                                <div className="flex flex-col gap-2">
                                                    <p>
                                                        검사기는 이름이 없는 빈 선택지를 발견했다는 뜻으로 이 오류를
                                                        표시합니다.
                                                    </p>
                                                    <CodeBlock code={'<option value=""></option>'} language="html" />
                                                    <p className="text-foreground-subtle">
                                                        HTML 규칙상 <code className="font-mono">&lt;option&gt;</code>
                                                        에는 태그 안의 글자나 <code className="font-mono">
                                                            label
                                                        </code>{' '}
                                                        속성 중 하나가 있어야 합니다. 여기서 label은 별도의{' '}
                                                        <code className="font-mono">&lt;label&gt;</code> 태그가 아니라
                                                        선택지 자체의 이름입니다.
                                                    </p>
                                                </div>
                                            ),
                                        },
                                        {
                                            term: '발생 과정',
                                            body: (
                                                <div className="flex flex-col gap-2">
                                                    <ul className="flex list-none flex-col gap-1">
                                                        <li className="flex">
                                                            <ListMarker type="unordered-small" />
                                                            <span className="min-w-0">
                                                                선택 전에는 값이 비어 있어 “관련사이트” placeholder가
                                                                보입니다. 일반적인 Select 사용 방식입니다.
                                                            </span>
                                                        </li>
                                                        <li className="flex">
                                                            <ListMarker type="unordered-small" />
                                                            <span className="min-w-0">
                                                                shadcn/ui Select가 사용하는 Radix UI는 보이는 선택
                                                                버튼과 별도로, 폼에 값을 전달할 숨은{' '}
                                                                <code className="font-mono">&lt;select&gt;</code>를
                                                                만듭니다.
                                                            </span>
                                                        </li>
                                                        <li className="flex">
                                                            <ListMarker type="unordered-small" />
                                                            <span className="min-w-0">
                                                                아직 선택한 값이 없다는 상태를 표현하려고 Radix UI가 그
                                                                select 안에 이름 없는 빈 option을 자동으로 넣습니다.
                                                            </span>
                                                        </li>
                                                        <li className="flex">
                                                            <ListMarker type="unordered-small" />
                                                            <span className="min-w-0">
                                                                Nu Html Checker는 화면에 보이는지와 관계없이 이 빈
                                                                option을 HTML 문법 오류로 보고합니다.
                                                            </span>
                                                        </li>
                                                    </ul>
                                                    <CodeBlock
                                                        code={
                                                            '<!-- 프로젝트가 작성한 보이는 선택 버튼 -->\n<button role="combobox" aria-label="관련 사이트">관련사이트</button>\n\n<!-- Radix UI가 자동 생성한 폼 연동용 요소 -->\n<select aria-hidden="true" tabindex="-1" name="familySite">\n  <option value="" selected></option>\n</select>'
                                                        }
                                                        language="html"
                                                    />
                                                </div>
                                            ),
                                        },
                                        {
                                            term: '책임 구분',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>프로젝트 코드:</strong> placeholder와 빈 초기값을
                                                            사용합니다. 선택 항목에는 모두 화면에 표시할 이름이 있고,
                                                            실제 선택 버튼에도{' '}
                                                            <code className="font-mono">aria-label</code>이 있습니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>라이브러리 코드:</strong> 오류 대상인 빈 option을
                                                            직접 생성합니다. 프로젝트의 Select 래퍼와 사용 화면에는 해당
                                                            option이 작성되어 있지 않습니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            따라서 오류가 발견된 곳은 우리 화면이지만, 오류 마크업의
                                                            생성 주체는 Radix UI로 분류합니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '영향과 조치',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>HTML 적합성 오류는 맞습니다.</strong> 다만 오류가 난
                                                            select는 값 전달을 위한 숨은 요소이며 스크린리더와 키보드
                                                            탐색에서 제외되어 있습니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>사용자 이용에는 결함이 없습니다.</strong> 실제로
                                                            조작하는 버튼에는 “관련 사이트”라는 접근 가능한 이름이 있고,
                                                            키보드 선택과 새 창 열기 동작도 정상임을 확인했습니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            근본 수정은 Radix UI가 빈 option에 이름을 제공하도록
                                                            변경해야 합니다.{' '}
                                                            <strong>
                                                                라이브러리 원본 수정이나 가짜 선택값을 사용하는 우회는
                                                                업데이트 및 동작에 영향을 줄 수 있어 적용하지 않습니다.
                                                            </strong>{' '}
                                                            따라서 외부 라이브러리 예외 검토 항목으로 관리합니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '반복 이유',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            모든 화면의 Footer에 “관련 사이트” Select가 있어 기본적으로
                                                            화면당 1건이 발생합니다. 총{' '}
                                                            {ISSUE_SCREENS_BY_KIND['empty-option']}개 화면에 같은 원인이
                                                            반복된 결과입니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>
                                                                2건 이상도 Footer와 동일한 Radix UI의 빈 option
                                                                오류입니다.
                                                            </strong>{' '}
                                                            화면 본문에 같은 방식의 Select가 있어 발생 건수가
                                                            추가됩니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '여러 건 화면',
                                            body: (
                                                <Accordion type="single" collapsible className="gap-0">
                                                    <AccordionItem
                                                        value="multiple-empty-options"
                                                        className="border-subtle-3 rounded-sm border bg-transparent px-4 py-3"
                                                    >
                                                        <AccordionTrigger className="text-sm! leading-5! font-bold!">
                                                            2건 이상 발생한 {MULTIPLE_EMPTY_OPTION_SCREENS.length}개
                                                            화면 보기
                                                        </AccordionTrigger>
                                                        <AccordionContent className="mt-3 pt-3 text-sm! leading-5!">
                                                            <p className="text-foreground-subtle mb-3">
                                                                건수 구성은 공통 Footer 1건과 해당 화면 본문의 Select
                                                                건수로 나눠 표시합니다.
                                                            </p>
                                                            <Table className="border-t-foreground-subtle border-b-subtle-3 min-w-220 table-fixed border-t border-b">
                                                                <colgroup>
                                                                    <col className="w-16" />
                                                                    <col className="w-56" />
                                                                    <col />
                                                                    <col className="w-28" />
                                                                </colgroup>
                                                                <TableCaption className="sr-only">
                                                                    빈 option 오류가 2건 이상 발생한 화면과 건수 구성
                                                                </TableCaption>
                                                                <TableHeader>
                                                                    <TableRow className="border-subtle-3 bg-primary-subtle hover:bg-primary-subtle [&_th]:text-foreground [&_th]:font-bold">
                                                                        <TableHead scope="col">구분</TableHead>
                                                                        <TableHead scope="col">화면명</TableHead>
                                                                        <TableHead scope="col">경로</TableHead>
                                                                        <TableHead scope="col" className="text-center">
                                                                            건수 구성
                                                                        </TableHead>
                                                                    </TableRow>
                                                                </TableHeader>
                                                                <TableBody>
                                                                    {MULTIPLE_EMPTY_OPTION_SCREENS.map((screen) => (
                                                                        <TableRow
                                                                            key={screen.path}
                                                                            className={crossedOutRowClass(screen.path)}
                                                                        >
                                                                            <TableCell className="align-top">
                                                                                {screen.userType}
                                                                            </TableCell>
                                                                            <TableCell className="align-top whitespace-normal">
                                                                                <Link
                                                                                    {...NEW_WINDOW_LINK_PROPS}
                                                                                    href={screen.path}
                                                                                    className={cn(
                                                                                        screenLinkToneClass(
                                                                                            screen.path,
                                                                                        ),
                                                                                        'focus-visible:ring-ring rounded-xs font-medium underline underline-offset-4 focus-visible:ring-2 focus-visible:outline-none',
                                                                                    )}
                                                                                >
                                                                                    {screenLinkLabel(
                                                                                        screen.path,
                                                                                        screen.name,
                                                                                    )}
                                                                                    <span className="sr-only">
                                                                                        {NEW_WINDOW_LABEL}
                                                                                    </span>
                                                                                </Link>
                                                                            </TableCell>
                                                                            <TableCell className="align-top whitespace-normal">
                                                                                <code
                                                                                    className={cn(
                                                                                        'font-mono break-all',
                                                                                        crossedOutPathClass(
                                                                                            screen.path,
                                                                                        ),
                                                                                    )}
                                                                                >
                                                                                    {screen.path}
                                                                                </code>
                                                                            </TableCell>
                                                                            <TableCell className="text-center align-top font-bold tabular-nums">
                                                                                1 + {screen.emptyOptionCount - 1} ={' '}
                                                                                {screen.emptyOptionCount}
                                                                            </TableCell>
                                                                        </TableRow>
                                                                    ))}
                                                                </TableBody>
                                                            </Table>
                                                        </AccordionContent>
                                                    </AccordionItem>
                                                </Accordion>
                                            ),
                                        },
                                        {
                                            term: '근거',
                                            body: (
                                                <div className="flex flex-col gap-1">
                                                    <ReferenceLink href="https://github.com/radix-ui/primitives/blob/a06624085504a13d9c21c04d238cf4c4f6905de1/packages/react/select/src/select.tsx#L1825-L1841">
                                                        Radix Select 소스: 숨은 select 와 빈 option 을 만드는
                                                        곳(L1825~1841)
                                                    </ReferenceLink>
                                                    <ul className="text-foreground-subtle flex list-none flex-col gap-1">
                                                        <li className="flex">
                                                            <ListMarker type="unordered-small" />
                                                            <span className="min-w-0">
                                                                Radix 는 따로 들여온 라이브러리가 아니라 shadcn/ui 가
                                                                쓰는 엔진입니다.
                                                            </span>
                                                        </li>
                                                        <li className="flex">
                                                            <ListMarker type="unordered-small" />
                                                            <span className="min-w-0">
                                                                shadcn 이 준 Select 소스 첫머리에{' '}
                                                                <code className="font-mono">
                                                                    import {'{'} Select {'}'} from &quot;radix-ui&quot;
                                                                </code>{' '}
                                                                가 있습니다.
                                                            </span>
                                                        </li>
                                                    </ul>
                                                </div>
                                            ),
                                        },
                                    ]}
                                />
                            </section>

                            <section
                                aria-labelledby="library-select-required"
                                className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0"
                            >
                                <SectionHeader>
                                    <SectionHeaderTitle
                                        className="typo-title-l-bold scroll-mt-24"
                                        id="library-select-required"
                                    >
                                        {sectionHeading('Radix UI Select', 'required select')}
                                    </SectionHeaderTitle>
                                </SectionHeader>
                                <IssueTable
                                    caption="required select 오류의 건수와 판정"
                                    issues={issuesByKind(['select-required'])}
                                />
                                <LibraryDetailAccordion
                                    rows={[
                                        {
                                            term: '한눈에 보기',
                                            body: (
                                                <Alert variant="outline" color="info">
                                                    <Info aria-hidden="true" />
                                                    <AlertDescription>
                                                        필수 Select의 값이나 동작 문제가 아니라, 초기 HTML에서 Radix
                                                        UI가 만든 숨은 select에 option이 아직 채워지지 않아 발생합니다.
                                                        브라우저 실행 후에는 선택지가 채워지고 필수 검증도 정상
                                                        동작합니다.
                                                    </AlertDescription>
                                                </Alert>
                                            ),
                                        },
                                        {
                                            term: '오류의 뜻',
                                            body: (
                                                <div className="flex flex-col gap-2">
                                                    <p>
                                                        검사기가 “필수 선택 상자인데 선택 항목이 하나도 없다”고 판단한
                                                        오류입니다.
                                                    </p>
                                                    <CodeBlock code={'<select required></select>'} language="html" />
                                                    <p className="text-foreground-subtle">
                                                        HTML 규칙상 <code className="font-mono">required</code>가 붙은{' '}
                                                        <code className="font-mono">&lt;select&gt;</code>에는 최소 한
                                                        개의 <code className="font-mono">&lt;option&gt;</code>이 있어야
                                                        합니다.
                                                    </p>
                                                </div>
                                            ),
                                        },
                                        {
                                            term: '발생 과정',
                                            body: (
                                                <div className="flex flex-col gap-2">
                                                    <ul className="flex list-none flex-col gap-2">
                                                        <li className="flex">
                                                            <ListMarker type="unordered-small" />
                                                            <span className="min-w-0">
                                                                프로젝트에서 필수 입력으로 지정하면 Radix UI가 만든 숨은{' '}
                                                                <code className="font-mono">&lt;select&gt;</code>에도{' '}
                                                                <code className="font-mono">required</code>가 붙습니다.
                                                            </span>
                                                        </li>
                                                        <li className="flex">
                                                            <ListMarker type="unordered-small" />
                                                            <span className="min-w-0">
                                                                초기 HTML에서는 실제 선택 항목이 숨은 select에 아직
                                                                복사되지 않아 빈 상태로 검사됩니다.
                                                            </span>
                                                        </li>
                                                    </ul>
                                                    <CodeBlock
                                                        code={
                                                            '<!-- 사용자가 조작하는 선택 버튼 -->\n<button role="combobox" id="corpType">기업형태</button>\n\n<!-- Radix UI가 초기 HTML에 생성한 폼 연동용 요소 -->\n<select aria-hidden="true" required tabindex="-1" name="corpType"></select>'
                                                        }
                                                        language="html"
                                                    />
                                                </div>
                                            ),
                                        },
                                        {
                                            term: '책임 구분',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>프로젝트 코드:</strong> 업무상 필요한 필수 입력과
                                                            실제 선택 항목을 정상적으로 제공합니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>라이브러리 코드:</strong> 초기 HTML에 option이 없는
                                                            숨은 필수 select를 생성합니다. 따라서 생성 주체는 Radix UI로
                                                            분류합니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '영향과 조치',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>HTML 적합성 오류는 맞습니다.</strong> 다만
                                                            브라우저가 실행되면 숨은 select에 option이 채워집니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>사용자 이용에는 결함이 없습니다.</strong> 사용자가
                                                            조작하는 Select의 선택지와 필수 입력 검증은 정상 동작합니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            필수 검증에 필요한{' '}
                                                            <code className="font-mono">required</code>를 제거하거나
                                                            라이브러리 원본을 수정하면 동작과 업데이트에 영향을 줄 수
                                                            있어 적용하지 않습니다. 따라서 외부 라이브러리 예외 검토
                                                            항목으로 관리합니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '발생 화면',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    {REQUIRED_SELECT_SCREENS.map((screen) => (
                                                        <li key={screen.path} className="flex">
                                                            <ListMarker type="unordered-small" />
                                                            <span className="min-w-0">
                                                                <Link
                                                                    {...NEW_WINDOW_LINK_PROPS}
                                                                    href={screen.path}
                                                                    className={cn(
                                                                        screenLinkToneClass(screen.path),
                                                                        'focus-visible:ring-ring rounded-xs font-medium underline underline-offset-4 focus-visible:ring-2 focus-visible:outline-none',
                                                                    )}
                                                                >
                                                                    {screenLinkLabel(screen.path, screen.name)}
                                                                    <span className="sr-only">{NEW_WINDOW_LABEL}</span>
                                                                </Link>{' '}
                                                                · {screen.userType} · {screen.requiredSelectCount}건
                                                            </span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '근거',
                                            body: (
                                                <div className="flex flex-col gap-1">
                                                    <ReferenceLink href="https://github.com/radix-ui/primitives/blob/a06624085504a13d9c21c04d238cf4c4f6905de1/packages/react/select/src/select.tsx#L1828">
                                                        Radix Select 소스: required 를 숨은 select 로 넘기는 곳(L1828)
                                                    </ReferenceLink>
                                                </div>
                                            ),
                                        },
                                    ]}
                                />
                            </section>

                            {NAV_ROLE_ISSUES.length > 0 ? (
                                <section
                                    aria-labelledby="library-nav-role"
                                    className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0"
                                >
                                    <SectionHeader>
                                        <SectionHeaderTitle
                                            className="typo-title-l-bold scroll-mt-24"
                                            id="library-nav-role"
                                        >
                                            {sectionHeading('shadcn Pagination', 'nav role 경고')}
                                        </SectionHeaderTitle>
                                    </SectionHeader>
                                    <IssueTable caption="nav role 경고의 건수와 판정" issues={NAV_ROLE_ISSUES} />
                                    <LibraryDetailAccordion
                                        rows={[
                                            {
                                                term: '발생 이유',
                                                body: (
                                                    <p>
                                                        shadcn Pagination 순정 셸이{' '}
                                                        <code className="font-mono">
                                                            &lt;nav role=&quot;navigation&quot;&gt;
                                                        </code>{' '}
                                                        을 출력합니다. <code className="font-mono">nav</code> 의 기본
                                                        역할과 겹쳐 불필요하다는 안내이며 오류가 아닙니다.
                                                    </p>
                                                ),
                                            },
                                            {
                                                term: '조치',
                                                body: (
                                                    <p>shadcn/ui가 관리하는 primitive 셸 구조이므로 그대로 둡니다.</p>
                                                ),
                                            },
                                        ]}
                                    />
                                </section>
                            ) : null}

                            <section
                                aria-labelledby="library-sonner"
                                className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0"
                            >
                                <SectionHeader>
                                    <SectionHeaderTitle className="typo-title-l-bold scroll-mt-24" id="library-sonner">
                                        {sectionHeading('sonner', 'CSS Parse Error · style type 경고')}
                                    </SectionHeaderTitle>
                                </SectionHeader>
                                <IssueTable
                                    caption="sonner 가 만든 DOM 직렬화본에서 나오는 메시지와 화면당 건수"
                                    issues={SONNER_ISSUES}
                                    countHeader="화면당 건수"
                                    showScreens={false}
                                />
                                <LibraryDetailAccordion
                                    rows={[
                                        {
                                            term: '한눈에 보기',
                                            body: (
                                                <Alert variant="outline" color="info">
                                                    <Info aria-hidden="true" />
                                                    <AlertDescription>
                                                        sonner가 토스트 디자인을 위해 브라우저 실행 후 추가한 스타일에서
                                                        발생합니다. 프로젝트가 작성한 CSS 오류가 아니며, 스타일과 토스트
                                                        동작은 브라우저에서 정상 작동합니다.
                                                    </AlertDescription>
                                                </Alert>
                                            ),
                                        },
                                        {
                                            term: '오류의 뜻',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>CSS Parse Error:</strong> Nu Html Checker가 sonner
                                                            스타일 일부를 CSS 문법으로 해석하지 못했다는 뜻입니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>style type 경고:</strong>{' '}
                                                            <code className="font-mono">type=&quot;text/css&quot;</code>
                                                            는 HTML5에서 기본값이므로 생략해도 된다는 안내입니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '발생 과정',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            sonner는 알림 토스트를 표시하는 외부 라이브러리입니다.
                                                            화면이 실행되면 자체 CSS를{' '}
                                                            <code className="font-mono">
                                                                &lt;style type=&quot;text/css&quot;&gt;
                                                            </code>
                                                            로 문서에 추가합니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            이 스타일이 포함된 브라우저 DOM을 검사하면 두 메시지가
                                                            발생합니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '책임 구분',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>프로젝트 코드:</strong> 공통 레이아웃에 토스트
                                                            영역만 배치하며, 오류가 표시된 style과 CSS를 직접 작성하지
                                                            않습니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>라이브러리 코드:</strong> sonner가 style 요소와
                                                            CSS를 실행 중에 직접 생성합니다. 따라서 생성 주체는 sonner로
                                                            분류합니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '영향과 조치',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>사용자 이용에는 결함이 없습니다.</strong> sonner의
                                                            스타일과 토스트 표시·닫기 동작은 브라우저에서 정상
                                                            작동합니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            제거하려면 sonner 원본을 수정하거나 토스트 라이브러리를
                                                            교체해야 하며, 업데이트와 공통 알림 기능에 영향을 줄 수 있어
                                                            적용하지 않습니다. 따라서 외부 라이브러리 예외 검토 항목으로
                                                            관리합니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '발생 조건',
                                            body: (
                                                <p>
                                                    서버가 처음 전송한 HTML에는 sonner 스타일이 없습니다. 브라우저 실행
                                                    후의 DOM을 복사하거나 직렬화해 검사할 때만 나타나며, 검사 방식에
                                                    따라 CSS Parse Error 건수는 달라질 수 있습니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '근거',
                                            body: (
                                                <div className="flex flex-col gap-2">
                                                    <p>
                                                        sonner 2.0.7 배포 코드에서{' '}
                                                        <code className="font-mono">
                                                            style.type = &apos;text/css&apos;
                                                        </code>
                                                        와 자체 CSS를 문서에 삽입하는 동작을 확인했습니다.
                                                    </p>
                                                    <div className="flex flex-col items-start gap-1">
                                                        <ReferenceLink href="https://app.unpkg.com/sonner@2.0.7/files/dist/index.mjs">
                                                            sonner 2.0.7 배포 코드: style 요소와 CSS 삽입 구현
                                                        </ReferenceLink>
                                                        <ReferenceLink href="https://github.com/emilkowalski/sonner/releases/tag/v2.0.7">
                                                            sonner 공식 GitHub: v2.0.7 릴리스
                                                        </ReferenceLink>
                                                    </div>
                                                </div>
                                            ),
                                        },
                                    ]}
                                />
                            </section>

                            <section
                                aria-labelledby="library-dialog"
                                className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0"
                            >
                                <SectionHeader>
                                    <SectionHeaderTitle className="typo-title-l-bold scroll-mt-24" id="library-dialog">
                                        {sectionHeading('Radix 모달', '배경 감춤 · 스크롤 잠금 스타일')}
                                    </SectionHeaderTitle>
                                    <SectionHeaderDescription>
                                        퍼블리싱 확인용 화면과 실제 서비스 화면 모두 모달을 연 상태에서 발생할 수
                                        있습니다
                                    </SectionHeaderDescription>
                                </SectionHeader>
                                <IssueTable
                                    caption="모달이 열렸을 때 생기는 메시지와 화면당 건수"
                                    issues={DIALOG_ISSUES}
                                    countHeader="화면당 건수"
                                    showScreens={false}
                                />
                                <LibraryDetailAccordion
                                    rows={[
                                        {
                                            term: '한눈에 보기',
                                            body: (
                                                <Alert variant="outline" color="info">
                                                    <Info aria-hidden="true" />
                                                    <AlertDescription>
                                                        모달이 열릴 때 Radix UI가 배경을 숨기고 스크롤을 막는 과정에서
                                                        발생합니다. 모달 단독 확인 화면만의 문제가 아니며, 실제 서비스
                                                        모달을 연 상태에서도 같은 원인으로 나타날 수 있습니다.
                                                    </AlertDescription>
                                                </Alert>
                                            ),
                                        },
                                        {
                                            term: '오류의 뜻',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>배경 감춤 경고:</strong> 이미{' '}
                                                            <code className="font-mono">hidden</code>인 요소에 같은
                                                            의미의 <code className="font-mono">aria-hidden</code>이
                                                            추가돼 불필요하다는 안내입니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>style type 경고:</strong> 스크롤 잠금용 style의{' '}
                                                            <code className="font-mono">type=&quot;text/css&quot;</code>
                                                            는 HTML5에서 기본값이므로 생략해도 된다는 안내입니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '발생 과정',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            모달이 열리면 배경을 스크린리더에서 제외하기 위해 Radix UI가{' '}
                                                            <code className="font-mono">aria-hidden</code>을 추가합니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            동시에 react-remove-scroll이 배경 스크롤을 막는 style을
                                                            문서에 추가합니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '책임 구분',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>프로젝트 코드:</strong> Radix 모달을 정상적인
                                                            방법으로 열고 닫습니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>라이브러리 코드:</strong> 경고 대상인 aria-hidden과
                                                            스크롤 잠금 style을 실행 중에 생성합니다. 따라서 외부
                                                            라이브러리 원인으로 분류합니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '영향과 조치',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>사용자 이용에는 결함이 없습니다.</strong> 배경
                                                            감춤은 모달에 집중하도록 돕고, 스크롤 잠금도 정상
                                                            작동합니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            제거하려면 라이브러리의 모달 접근성 및 스크롤 제어를
                                                            수정해야 하므로 적용하지 않습니다. 따라서 외부 라이브러리
                                                            예외 검토 항목으로 관리합니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '발생 조건',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            서버의 초기 HTML이나 모달이 닫힌 상태에서는 발생하지
                                                            않습니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            퍼블리싱 확인용 화면과 실제 서비스 화면 모두 모달을 연 뒤의
                                                            DOM을 검사하면 발생할 수 있습니다. 모달을 닫으면 추가된
                                                            속성과 style도 제거됩니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '대표 확인 경로',
                                            body: (
                                                <ul className="flex flex-wrap gap-2">
                                                    {DIALOG_SCREEN_ROUTES.map((route) => (
                                                        <li key={route}>
                                                            <Badge
                                                                variant="solid-pastel"
                                                                color="success"
                                                                size="xs"
                                                                asChild
                                                            >
                                                                <Link {...NEW_WINDOW_LINK_PROPS} href={route}>
                                                                    <code className="font-mono">{route}</code>
                                                                    <span className="sr-only">{NEW_WINDOW_LABEL}</span>
                                                                </Link>
                                                            </Badge>
                                                        </li>
                                                    ))}
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '근거',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                                                            <span>
                                                                Radix Dialog가 모달 바깥 영역을 숨기고 RemoveScroll을
                                                                실행합니다.
                                                            </span>
                                                            <ReferenceLink href="https://github.com/radix-ui/primitives/blob/main/packages/react/dialog/src/dialog.tsx#L198-L232">
                                                                스크롤 잠금 공식 소스
                                                            </ReferenceLink>
                                                            <ReferenceLink href="https://github.com/radix-ui/primitives/blob/main/packages/react/dialog/src/dialog.tsx#L272-L285">
                                                                배경 감춤 공식 소스
                                                            </ReferenceLink>
                                                        </div>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                                                            <span>
                                                                react-style-singleton 2.2.3이 스크롤 잠금용 style에{' '}
                                                                <code className="font-mono">
                                                                    type=&quot;text/css&quot;
                                                                </code>
                                                                를 지정합니다.
                                                            </span>
                                                            <ReferenceLink href="https://unpkg.com/react-style-singleton@2.2.3/dist/es2019/singleton.js">
                                                                배포 코드 확인
                                                            </ReferenceLink>
                                                        </div>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                    ]}
                                />
                            </section>

                            <section
                                aria-labelledby="library-chart"
                                className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0"
                            >
                                <SectionHeader>
                                    <SectionHeaderTitle className="typo-title-l-bold scroll-mt-24" id="library-chart">
                                        {sectionHeading('recharts · shadcn chart', 'SVG 속성 · div 안의 style')}
                                    </SectionHeaderTitle>
                                    <SectionHeaderDescription>
                                        차트가 있는 평가결과 · K-BIGx 보고서 화면에서 shadcn Chart와 Recharts가 생성한
                                        요소에 발생합니다
                                    </SectionHeaderDescription>
                                </SectionHeader>
                                <div className="flex flex-col gap-2">
                                    <h4 className="font-bold">운영 HTML 자동 검사</h4>
                                    <p className="text-foreground-subtle">
                                        운영 화면의 HTML을 W3C 검사기로 돌린 최근 결과입니다. 아래 @scope 문구 건수도 이
                                        표의 “차트 style 중첩”에 포함됩니다.
                                    </p>
                                    <IssueTable
                                        caption="최근 운영 HTML 검사: 차트 셸과 Recharts 생성 요소"
                                        issues={issuesByKind(['chart-style', 'chart-width', 'chart-height'])}
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h4 className="font-bold">운영 HTML 자동 검사: style @scope 문구</h4>
                                    <p className="text-foreground-subtle">
                                        같은 오류를 최신 검사기가 다른 문구로 알려 준 건수입니다. 라이트 모드와 다크
                                        모드 규칙이 각각 한 건씩이며, 위 표의 “차트 style 중첩”에 이미 포함되어
                                        있습니다. 문구 속 차트 번호는 화면마다 달라 <code>chart-…</code> 로 줄여
                                        적었습니다.
                                    </p>
                                    <IssueTable
                                        caption="최신 검사기의 차트 style @scope 문구(라이트·다크 규칙별 건수)"
                                        issues={CHART_STYLE_SCOPE_ISSUES}
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h4 className="font-bold">브라우저 렌더링 후 DOM 검사 사례</h4>
                                    <p className="text-foreground-subtle">
                                        차트가 화면에 그려진 뒤 SVG 도형을 검사해 나온 과거 기록입니다. 위 운영 HTML
                                        검사 건수와는 따로 봅니다.
                                    </p>
                                    <IssueTable
                                        caption="과거 브라우저 DOM 검사 사례(현재 운영 HTML 집계와 별개)"
                                        issues={CHART_ISSUES}
                                        countHeader="화면당 건수"
                                        showScreens={false}
                                    />
                                </div>
                                <LibraryDetailAccordion
                                    rows={[
                                        {
                                            term: '한눈에 보기',
                                            body: (
                                                <Alert variant="outline" color="info">
                                                    <Info aria-hidden="true" />
                                                    <AlertDescription>
                                                        shadcn Chart와 Recharts가 차트를 그리며 자동 생성한 HTML·SVG에서
                                                        발생합니다. 프로젝트가 입력한 차트 데이터의 오류가 아니며, 차트
                                                        표시와 이용은 정상입니다.
                                                    </AlertDescription>
                                                </Alert>
                                            ),
                                        },
                                        {
                                            term: '오류의 뜻',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>div 안의 style:</strong> shadcn Chart가 차트 색상을
                                                            적용하려고 div 내부에 style 요소를 만들어 발생합니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>style 규칙(@scope 문구):</strong> 같은 style 오류를
                                                            최신 검사기가 다르게 표현한 것입니다. “본문에 style 을
                                                            두려면 @scope 안에 써야 하는데, 차트의 style 규칙이 @scope
                                                            밖에 있다”는 뜻이며, 위 “div 안의 style”과 원인이 같습니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>div의 width·height:</strong> Recharts가 div에
                                                            허용되지 않는 크기 속성을 직접 붙여 발생합니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>SVG 속성:</strong> 차트 계산에 쓴 좌표·크기·이름이
                                                            허용되지 않는 SVG 요소에 남아 브라우저 DOM 검사에서 추가로
                                                            발생합니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '발생 과정',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            shadcn Chart가 색상용 style을 만들고, Recharts가 차트 크기를
                                                            계산해 바깥 div를 생성합니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            브라우저에서 차트가 완성되면 Recharts가 막대·선·점·레이더를
                                                            SVG 요소로 그리며 관련 속성이 추가됩니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '책임 구분',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>프로젝트 코드:</strong> 차트 데이터와 접근 가능한
                                                            이름을 제공하고, 동일한 값을 확인할 수 있는 숨김 데이터 표를
                                                            함께 제공합니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>라이브러리 코드:</strong> 오류 대상인 style, div
                                                            속성, SVG 요소와 속성을 직접 생성합니다. 따라서 shadcn
                                                            Chart와 Recharts 원인으로 분류합니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '영향과 조치',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>HTML·SVG 적합성 오류는 맞습니다.</strong> 브라우저는
                                                            허용되지 않는 추가 속성을 무시하고 차트를 정상적으로
                                                            그립니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            <strong>사용자 이용에는 결함이 없습니다.</strong> 차트에는
                                                            접근 가능한 이름이 있고, 같은 정보를 제공하는 숨김 데이터
                                                            표도 있습니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            제거하려면 shadcn Chart 구조와 Recharts 내부 출력을
                                                            수정하거나 차트를 직접 다시 구현해야 하므로 적용하지
                                                            않습니다. 따라서 외부 라이브러리 예외 검토 항목으로
                                                            관리합니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '검사 범위',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            운영 HTML 자동 검사에는 style과 바깥 div의 width·height가
                                                            포함됩니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            최신 검사기는 같은 차트 style 을 라이트·다크 모드 규칙으로
                                                            나눠 두 건으로 셉니다. 그래서 건수는 늘어 보여도 원인은
                                                            하나(shadcn 차트)입니다.
                                                        </span>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <span className="min-w-0">
                                                            브라우저 실행 후 DOM 검사에는 차트가 그려지며 생성된 SVG
                                                            속성 오류가 추가됩니다. 두 표의 건수는 서로 합산하지
                                                            않습니다.
                                                        </span>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '대표 확인 경로',
                                            body: (
                                                <ul className="flex flex-wrap gap-2">
                                                    {CHART_SCREEN_ROUTES.map((route) => (
                                                        <li key={route}>
                                                            <Badge
                                                                variant="solid-pastel"
                                                                color="success"
                                                                size="xs"
                                                                asChild
                                                            >
                                                                <Link {...NEW_WINDOW_LINK_PROPS} href={route}>
                                                                    <code className="font-mono">{route}</code>
                                                                    <span className="sr-only">{NEW_WINDOW_LABEL}</span>
                                                                </Link>
                                                            </Badge>
                                                        </li>
                                                    ))}
                                                </ul>
                                            ),
                                        },
                                        {
                                            term: '근거',
                                            body: (
                                                <ul className="flex list-none flex-col gap-2">
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                                                            <span>
                                                                shadcn ChartStyle 생성 위치:{' '}
                                                                <code className="font-mono">
                                                                    src/components/ui/chart.tsx
                                                                </code>
                                                            </span>
                                                            <ReferenceLink href="https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/chart.tsx#L77-L107">
                                                                shadcn/ui 공식 ChartStyle 소스
                                                            </ReferenceLink>
                                                        </div>
                                                    </li>
                                                    <li className="flex">
                                                        <ListMarker type="unordered-small" />
                                                        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                                                            <span>
                                                                Recharts 3.8.0 생성 위치: RechartsWrapper·StaticDiv 및
                                                                SVG 도형 컴포넌트
                                                            </span>
                                                            <ReferenceLink href="https://github.com/recharts/recharts/blob/v3.8.0/src/chart/RechartsWrapper.tsx#L170-L193">
                                                                div 크기 속성 생성 코드
                                                            </ReferenceLink>
                                                            <ReferenceLink href="https://github.com/recharts/recharts/blob/v3.8.0/src/shape/Rectangle.tsx#L212-L225">
                                                                SVG 도형 속성 생성 코드
                                                            </ReferenceLink>
                                                        </div>
                                                    </li>
                                                </ul>
                                            ),
                                        },
                                    ]}
                                />
                            </section>
                        </div>
                    </BaseCard>
                </div>

                <div id="w3c-project" className="scroll-mt-24">
                    <BaseCard
                        title={cardHeading('프로젝트 원인')}
                        subtitle={`오류 ${PROJECT_ERROR_TOTAL}건 · 화면 ${PROJECT_ISSUE_SCREENS}개. 우리 마크업에서 나옵니다`}
                        action={
                            <Badge color={PROJECT_ERROR_TOTAL ? 'error' : 'neutral'}>
                                {PROJECT_ERROR_TOTAL ? '수정 대상' : '발생 없음'}
                            </Badge>
                        }
                    >
                        {ACTIVE_PROJECT_ISSUES.length === 0 ? (
                            <EmptyState title="발생한 프로젝트 오류가 없습니다." className="min-h-52" />
                        ) : null}
                        {/* 원인이 여럿이라 간격만으로는 경계가 흐려진다 — 절마다 구분선과 40px 여백을 둔다. */}
                        <div className="divide-subtle-3 flex flex-col divide-y">
                            {ACTIVE_PROJECT_ISSUES.map((issue) => (
                                <section
                                    key={issue.kind}
                                    aria-labelledby={`project-issue-${issue.kind}`}
                                    className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0"
                                >
                                    <SectionHeader>
                                        <SectionHeaderTitle
                                            className="typo-title-l-bold scroll-mt-24"
                                            id={`project-issue-${issue.kind}`}
                                        >
                                            {issue.title}
                                        </SectionHeaderTitle>
                                        <SectionHeaderDescription>
                                            {issue.routes.length}개 화면에서 재현
                                        </SectionHeaderDescription>
                                    </SectionHeader>
                                    <IssueTable
                                        caption={`${issue.title} 의 건수와 판정`}
                                        issues={issuesByKind(issue.kinds)}
                                    />
                                    <DetailList
                                        rows={[
                                            {term: '발생 이유', body: <p>{issue.reason}</p>},
                                            {
                                                term: '원인 파일',
                                                body: <code className="font-mono break-all">{issue.source}</code>,
                                            },
                                            {term: '조치', body: <p>{issue.fix}</p>},
                                            {
                                                term: '해당 화면',
                                                body: (
                                                    <ul className="flex flex-col gap-2 break-all">
                                                        {issue.routes.map((route) => (
                                                            <li key={route}>
                                                                <ReferenceLink href={route}>{route}</ReferenceLink>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                ),
                                            },
                                        ]}
                                    />
                                </section>
                            ))}
                        </div>
                    </BaseCard>
                </div>
            </TabsContent>
            <TabsContent value="wave" className="flex flex-col gap-10">
                <QuickMenu title="WAVE 웹 접근성 검사" groups={WAVE_NAV_GROUPS} />
                <div id="wave-summary" className="flex scroll-mt-24 flex-col gap-5">
                    <Alert variant="outline" color="warning">
                        <TriangleAlert aria-hidden="true" />
                        <AlertDescription>
                            <strong>수동 검사 결과:</strong> WAVE는 자동 수집하지 않으며, 브라우저에서 화면별로 검사한
                            사례를 수동으로 기록합니다.
                        </AlertDescription>
                    </Alert>
                    <BaseCard
                        title={cardHeading('최근 검사 요약')}
                        subtitle="화면 수는 W3C 마크업 검사와 같은 전체 화면 기준이고, 오류·경고는 수동으로 기록된 WAVE 검사 사례를 모은 값입니다."
                    >
                        <Tabs defaultValue="wave-corp">
                            <TabsList variant="pill" aria-label="검사 대상 구분">
                                {WAVE_SUMMARY_GROUPS.map((group) => (
                                    <TabsTrigger key={group.key} value={`wave-${group.key}`}>
                                        {group.label}
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                            {WAVE_SUMMARY_GROUPS.map((group) => (
                                <TabsContent key={group.key} value={`wave-${group.key}`}>
                                    <AuditSummary
                                        caption={`WAVE ${group.label} 원인별 오류·경고`}
                                        noteHeader="발생 요소"
                                        totals={[
                                            {
                                                label: '검사한 화면',
                                                value: `${WAVE_SCREEN_COUNT_BY_GROUP.get(group.key) ?? 0}개`,
                                            },
                                            {label: '오류', value: `${group.totals.errors}건`},
                                            {label: '경고', value: `${group.totals.warnings}건`},
                                        ]}
                                        causes={[
                                            {
                                                label: '외부 라이브러리 원인',
                                                badge: '예외 검토',
                                                color: 'success',
                                                total:
                                                    group.totals.errors +
                                                    group.totals.warnings -
                                                    group.justified.count -
                                                    group.video.count -
                                                    group.redundantLink.count -
                                                    group.smallText.count -
                                                    group.revealContrast.count,
                                                reasons: [
                                                    {
                                                        name: 'Radix RadioGroup',
                                                        count: group.radio.count,
                                                        screens: group.radio.screens,
                                                        note: '숨은 input',
                                                        href: '#wave-radio',
                                                    },
                                                    {
                                                        name: 'Radix Checkbox',
                                                        count: group.checkbox.count,
                                                        screens: group.checkbox.screens,
                                                        note: '숨은 input',
                                                        href: '#wave-checkbox',
                                                    },
                                                    {
                                                        name: 'Radix Select · Missing form label',
                                                        count: group.selectError.count,
                                                        screens: group.selectError.screens,
                                                        note: '숨은 select',
                                                        href: '#wave-select-error',
                                                    },
                                                    {
                                                        name: 'Radix Select · Select missing label',
                                                        count: group.selectWarning.count,
                                                        screens: group.selectWarning.screens,
                                                        note: '숨은 select',
                                                        href: '#wave-select-warning',
                                                    },
                                                ],
                                            },
                                            {
                                                label: '고객사 요청',
                                                badge: '예외 검토',
                                                color: 'success',
                                                total:
                                                    group.justified.count +
                                                    group.video.count +
                                                    group.redundantLink.count +
                                                    group.smallText.count,
                                                reasons: [
                                                    {
                                                        name: '양쪽 정렬 · Justified text',
                                                        count: group.justified.count,
                                                        screens: group.justified.screens,
                                                        note: '기술혁신정보 안내문 · Tech-Index 지수설명',
                                                        href: '#wave-justified',
                                                    },
                                                    {
                                                        name: '꾸밈 영상 · HTML5 video or audio',
                                                        count: group.video.count,
                                                        screens: group.video.screens,
                                                        note: '메인 홈 히어로 영상',
                                                        href: '#wave-video',
                                                    },
                                                    {
                                                        name: '중복 링크 · Redundant link',
                                                        count: group.redundantLink.count,
                                                        screens: group.redundantLink.screens,
                                                        note: '기관 메인 홈 Tech-Index 카드 · [기술평가 시작하기]',
                                                        href: '#wave-redundant-link',
                                                    },
                                                    {
                                                        name: '작은 글자 · Very small text',
                                                        count: group.smallText.count,
                                                        screens: group.smallText.screens,
                                                        note: '메인 홈 스크롤 안내 SCROLL',
                                                        href: '#wave-small-text',
                                                    },
                                                ],
                                            },
                                            {
                                                label: '검사 시점',
                                                badge: '예외 검토',
                                                color: 'success',
                                                total: group.revealContrast.count,
                                                reasons: [
                                                    {
                                                        name: '등장 연출 · Very low contrast',
                                                        count: group.revealContrast.count,
                                                        screens: group.revealContrast.screens,
                                                        note: '나타나기 전 리드 문단 · 주석 · 버튼',
                                                        href: '#wave-reveal-contrast',
                                                    },
                                                ],
                                            },
                                            {
                                                label: '프로젝트 수정 대상',
                                                badge: '발생 없음',
                                                color: 'neutral',
                                                total: 0,
                                                reasons: [],
                                            },
                                            {
                                                label: '원인 확인 필요',
                                                badge: '미분류',
                                                color: 'secondary-purple',
                                                total: 0,
                                                reasons: [],
                                            },
                                        ]}
                                    />
                                </TabsContent>
                            ))}
                        </Tabs>
                    </BaseCard>
                </div>
                <div id="wave-records" className="scroll-mt-24">
                    <BaseCard
                        title={cardHeading('화면별 검사 기록')}
                        subtitle="퍼블리싱 인덱스의 화면 목록입니다. 수동으로 기록한 WAVE 사례가 없는 화면은 오류·경고 0건으로, 아직 검사를 돌리지 않은 화면은 [미실행], 검사에서 걸릴 것이 없는 화면은 [없음]으로 표시합니다."
                    >
                        <div className="flex flex-col gap-4">
                            <Tabs defaultValue="wave-records-corp">
                                <TabsList variant="pill" aria-label="WAVE 화면별 검사 대상 구분">
                                    {WAVE_RECORD_GROUPS.map((group) => (
                                        <TabsTrigger key={group.key} value={`wave-records-${group.key}`}>
                                            {group.label}
                                        </TabsTrigger>
                                    ))}
                                </TabsList>
                                {WAVE_RECORD_GROUPS.map((group) => (
                                    <TabsContent key={group.key} value={`wave-records-${group.key}`}>
                                        <RecordFilter
                                            label={`WAVE ${group.label} 화면 목록`}
                                            rows={group.screens.map((screen) => screen.kinds.length > 0)}
                                            uncountedRows={group.screens.map((screen) =>
                                                isCrossedOutScreen(screen.path),
                                            )}
                                        >
                                            <Table className="border-t-foreground-subtle border-b-subtle-3 min-w-240 table-fixed border-t border-b">
                                                <colgroup>
                                                    <col className="w-14" />
                                                    <col className="w-1/5" />
                                                    <col className="w-1/4" />
                                                    <col className="w-16" />
                                                    <col className="w-16" />
                                                    <col />
                                                </colgroup>
                                                <TableCaption className="sr-only">
                                                    WAVE {group.label} 화면별 접근성 검사 오류·경고 건수와 종류
                                                </TableCaption>
                                                <TableHeader>
                                                    {/* 행 선 색은 W3C 화면별 검사 기록 표와 같이 border-subtle-3 로 맞춘다. */}
                                                    <TableRow className="border-subtle-3 bg-primary-subtle hover:bg-primary-subtle [&_th]:text-foreground [&_th]:font-bold">
                                                        <TableHead scope="col" className="text-center">
                                                            번호
                                                        </TableHead>
                                                        <TableHead scope="col">화면명</TableHead>
                                                        <TableHead scope="col" className="w-70">
                                                            경로
                                                        </TableHead>
                                                        <TableHead scope="col" className="text-center">
                                                            오류
                                                        </TableHead>
                                                        <TableHead scope="col" className="text-center">
                                                            경고
                                                        </TableHead>
                                                        <TableHead scope="col">종류</TableHead>
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {group.screens.map((screen, index) => (
                                                        <TableRow
                                                            key={screen.path}
                                                            data-has-issue={screen.kinds.length > 0}
                                                            className={cn(
                                                                RECORD_ROW_CLASS,
                                                                crossedOutRowClass(screen.path),
                                                            )}
                                                        >
                                                            <TableCell className="text-foreground-subtle text-center align-top tabular-nums">
                                                                {index + 1}
                                                            </TableCell>
                                                            <TableCell className="max-w-60 align-top whitespace-normal">
                                                                <Link
                                                                    {...NEW_WINDOW_LINK_PROPS}
                                                                    href={screen.path}
                                                                    className={cn(
                                                                        'typo-body-m-medium',
                                                                        screenLinkToneClass(screen.path),
                                                                        'focus-visible:ring-ring rounded-xs underline underline-offset-4 focus-visible:ring-2 focus-visible:outline-none',
                                                                    )}
                                                                >
                                                                    {screenLinkLabel(
                                                                        screen.path,
                                                                        screenMenuLabel(screen.path, screen.name),
                                                                    )}
                                                                    <span className="sr-only">{NEW_WINDOW_LABEL}</span>
                                                                </Link>
                                                            </TableCell>
                                                            <TableCell className="max-w-70 align-top whitespace-normal">
                                                                <code
                                                                    className={cn(
                                                                        'typo-caption-regular font-mono break-all',
                                                                        crossedOutPathClass(screen.path),
                                                                    )}
                                                                >
                                                                    {screen.path}
                                                                </code>
                                                            </TableCell>
                                                            {/* 숫자가 없는 화면은 0건 대신 [미실행]·[없음] 한 칸으로 둔다 —
                                                                검사해서 깨끗한 화면과 눈으로 갈린다. */}
                                                            {screen.note ? (
                                                                <TableCell
                                                                    colSpan={2}
                                                                    className="text-foreground-subtle text-center align-top"
                                                                >
                                                                    {screen.note}
                                                                </TableCell>
                                                            ) : (
                                                                <>
                                                                    <TableCell className="text-center align-top font-bold">
                                                                        {screen.errors}
                                                                    </TableCell>
                                                                    <TableCell className="text-center align-top">
                                                                        {screen.warnings}
                                                                    </TableCell>
                                                                </>
                                                            )}
                                                            <TableCell className="max-w-90 align-top whitespace-normal">
                                                                {screen.kinds.length ? (
                                                                    <>
                                                                        <ul className="flex flex-col items-start gap-1">
                                                                            {screen.kinds.map((kind) => (
                                                                                <li
                                                                                    key={`${kind.level}-${kind.target}-${kind.label}`}
                                                                                >
                                                                                    <Badge
                                                                                        size="xs"
                                                                                        variant="outline"
                                                                                        color={
                                                                                            kind.level === 'error'
                                                                                                ? 'error'
                                                                                                : 'warning'
                                                                                        }
                                                                                        asChild
                                                                                    >
                                                                                        <a
                                                                                            href={`#${kind.target}`}
                                                                                            aria-label={`${kind.level === 'error' ? '오류' : '경고'} · ${waveKindName(kind.label)} 외부 라이브러리 원인 확인`}
                                                                                        >
                                                                                            <KindLevelIcon
                                                                                                level={kind.level}
                                                                                            />
                                                                                            {waveKindName(kind.label)}
                                                                                        </a>
                                                                                    </Badge>
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                        <Accordion
                                                                            type="single"
                                                                            collapsible
                                                                            className="mt-2"
                                                                        >
                                                                            <AccordionItem
                                                                                value="messages"
                                                                                className="rounded-none bg-transparent p-0"
                                                                            >
                                                                                <AccordionTrigger
                                                                                    aria-label={`${screenMenuLabel(screen.path, screen.name)} 오류·경고 상세`}
                                                                                    className="text-foreground-subtle **:data-[slot=accordion-trigger-icon]:size-icon-xs flex-none items-center justify-start gap-1 py-1 text-xs! leading-5! font-normal! **:data-[slot=accordion-trigger-icon]:ml-0"
                                                                                >
                                                                                    오류·경고 상세
                                                                                </AccordionTrigger>
                                                                                <AccordionContent className="pt-2 text-xs! leading-5! font-normal!">
                                                                                    <WaveMessageList
                                                                                        messages={screen.messages}
                                                                                    />
                                                                                </AccordionContent>
                                                                            </AccordionItem>
                                                                        </Accordion>
                                                                    </>
                                                                ) : (
                                                                    <Badge size="xs" variant="outline" color="neutral">
                                                                        없음
                                                                    </Badge>
                                                                )}
                                                            </TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </RecordFilter>
                                    </TabsContent>
                                ))}
                            </Tabs>
                        </div>
                    </BaseCard>
                </div>
                <div id="wave-library" className="scroll-mt-24">
                    <BaseCard
                        title={cardHeading('외부 라이브러리 원인')}
                        subtitle={
                            <span className="typo-body-xl-regular">
                                라이브러리가 생성한 숨김 요소의 검사 사례입니다. 사용자 조작 요소의 라벨 연결은 별도로
                                확인합니다.
                            </span>
                        }
                        action={<Badge color="success">예외 검토</Badge>}
                    >
                        <div className="divide-subtle-3 flex flex-col divide-y">
                            <section
                                aria-labelledby="wave-radio"
                                className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0"
                            >
                                <SectionHeader>
                                    <SectionHeaderTitle className="typo-title-l-bold scroll-mt-24" id="wave-radio">
                                        {sectionHeading('Radix RadioGroup', 'Missing form label')}
                                    </SectionHeaderTitle>
                                    <SectionHeaderDescription>
                                        라디오의 숨은 폼 전송용 input 수만큼 나옵니다
                                    </SectionHeaderDescription>
                                </SectionHeader>
                                <IssueTable
                                    caption="WAVE 가 보고한 RadioGroup 메시지와 건수"
                                    issues={[WAVE_ISSUES[0]]}
                                />
                                <LibraryDetailAccordion
                                    rows={[
                                        {
                                            term: '한눈에 보기',
                                            body: (
                                                <Alert variant="outline" color="info">
                                                    <Info aria-hidden="true" />
                                                    <AlertDescription>
                                                        WAVE가 Radix RadioGroup의 숨은 폼 전송용 input을 라벨 없는
                                                        입력으로 감지한 사례입니다.{' '}
                                                        <strong>
                                                            사용자가 조작하는 컨트롤에는 질문과 보기 이름이 정상적으로
                                                            연결되어 있습니다.
                                                        </strong>
                                                    </AlertDescription>
                                                </Alert>
                                            ),
                                        },
                                        {
                                            term: '오류의 뜻',
                                            body: (
                                                <p>
                                                    사용자가 조작하는 Radix 컨트롤과 함께 생성된 숨은 input에서 라벨을
                                                    찾지 못했다는 의미입니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '발생 과정',
                                            body: (
                                                <p>
                                                    Radix UI가 화면에{' '}
                                                    <code className="font-mono">button[role=radio]</code>를 표시하고,
                                                    선택값을 폼에 전달하기 위해 라디오마다 숨은 input을 추가합니다.
                                                    WAVE는 이 숨은 input도 폼 컨트롤로 검사합니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '책임 구분',
                                            body: (
                                                <p>
                                                    프로젝트는 질문과 각 보기의 이름을 사용자가 조작하는 컨트롤에
                                                    연결합니다. 라벨 없는 숨은 input은 Radix UI가 내부에서 생성하므로
                                                    외부 라이브러리 원인으로 분류합니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '영향과 조치',
                                            body: (
                                                <p>
                                                    숨은 input은 <code className="font-mono">aria-hidden</code>과{' '}
                                                    <code className="font-mono">tabindex=&quot;-1&quot;</code>로 사용자
                                                    탐색에서 제외됩니다.{' '}
                                                    <strong>
                                                        실제 컨트롤의 읽기와 키보드 조작에는 결함이 없습니다.
                                                    </strong>{' '}
                                                    라이브러리 원본 수정은 업데이트와 폼 동작에 영향을 줄 수 있어
                                                    적용하지 않고 예외 검토 항목으로 관리합니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '발생 화면',
                                            body: <OccurrenceScreensAccordion routes={WAVE_RADIO_SCREEN_ROUTES} />,
                                        },
                                        {
                                            term: '근거',
                                            body: (
                                                <div className="flex flex-col items-start gap-1">
                                                    <ReferenceLink href="https://unpkg.com/@radix-ui/react-radio-group@1.4.3/dist/index.mjs">
                                                        Radix RadioGroup 1.4.3 배포 코드
                                                    </ReferenceLink>
                                                    <ReferenceLink href="https://wave.webaim.org/api/docs?format=html#label_missing">
                                                        WAVE Missing form label 설명
                                                    </ReferenceLink>
                                                </div>
                                            ),
                                        },
                                    ]}
                                />
                            </section>

                            <section
                                aria-labelledby="wave-checkbox"
                                className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0"
                            >
                                <SectionHeader>
                                    <SectionHeaderTitle className="typo-title-l-bold scroll-mt-24" id="wave-checkbox">
                                        {sectionHeading('Radix Checkbox', 'Missing form label')}
                                    </SectionHeaderTitle>
                                    <SectionHeaderDescription>
                                        체크박스의 숨은 폼 전송용 input 수만큼 나옵니다
                                    </SectionHeaderDescription>
                                </SectionHeader>
                                <IssueTable caption="WAVE 가 보고한 Checkbox 메시지와 건수" issues={[WAVE_ISSUES[1]]} />
                                <LibraryDetailAccordion
                                    rows={[
                                        {
                                            term: '한눈에 보기',
                                            body: (
                                                <Alert variant="outline" color="info">
                                                    <Info aria-hidden="true" />
                                                    <AlertDescription>
                                                        WAVE가 Radix Checkbox의 숨은 폼 전송용 input을 라벨 없는
                                                        입력으로 감지한 사례입니다.{' '}
                                                        <strong>
                                                            사용자가 조작하는 체크박스에는 질문과 보기 이름이 정상적으로
                                                            연결되어 있습니다.
                                                        </strong>
                                                    </AlertDescription>
                                                </Alert>
                                            ),
                                        },
                                        {
                                            term: '발생 과정',
                                            body: (
                                                <p>
                                                    Radix UI가 화면에{' '}
                                                    <code className="font-mono">button[role=checkbox]</code>를 표시하고,
                                                    선택값을 폼에 전달하기 위해 체크박스마다 숨은 input을 추가합니다.
                                                    WAVE는 이 숨은 input도 폼 컨트롤로 검사합니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '책임 구분과 조치',
                                            body: (
                                                <p>
                                                    라벨 없는 숨은 input은 Radix UI가 내부에서 생성하며{' '}
                                                    <code className="font-mono">aria-hidden</code>과{' '}
                                                    <code className="font-mono">tabindex=&quot;-1&quot;</code>로 사용자
                                                    탐색에서 제외됩니다. 실제 체크박스의 읽기와 키보드 조작을 확인한 뒤
                                                    외부 라이브러리 예외 검토 항목으로 관리합니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '발생 화면',
                                            body: <OccurrenceScreensAccordion routes={WAVE_CHECKBOX_SCREEN_ROUTES} />,
                                        },
                                        {
                                            term: '근거',
                                            body: (
                                                <div className="flex flex-col items-start gap-1">
                                                    <ReferenceLink href="https://unpkg.com/@radix-ui/react-checkbox@1.3.7/dist/index.mjs">
                                                        Radix Checkbox 1.3.7 배포 코드
                                                    </ReferenceLink>
                                                    <ReferenceLink href="https://wave.webaim.org/api/docs?format=html#label_missing">
                                                        WAVE Missing form label 설명
                                                    </ReferenceLink>
                                                </div>
                                            ),
                                        },
                                    ]}
                                />
                            </section>

                            <section
                                aria-labelledby="wave-select-error"
                                className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0"
                            >
                                <SectionHeader>
                                    <SectionHeaderTitle
                                        className="typo-title-l-bold scroll-mt-24"
                                        id="wave-select-error"
                                    >
                                        {sectionHeading('Radix Select', 'Missing form label')}
                                    </SectionHeaderTitle>
                                    <SectionHeaderDescription>
                                        조회 필터의 셀렉트 한 칸마다 하나씩 나옵니다
                                    </SectionHeaderDescription>
                                </SectionHeader>
                                <IssueTable
                                    caption="WAVE 가 보고한 Select Missing form label 오류와 건수"
                                    issues={[WAVE_SELECT_ISSUES[0]]}
                                />
                                <LibraryDetailAccordion
                                    rows={[
                                        {
                                            term: '한눈에 보기',
                                            body: (
                                                <Alert variant="outline" color="info">
                                                    <Info aria-hidden="true" />
                                                    <AlertDescription>
                                                        WAVE가 Radix UI의 숨은 폼 전송용 select를 라벨 없는 입력으로
                                                        감지한 사례입니다.{' '}
                                                        <strong>
                                                            사용자가 조작하는 Select에는 접근 가능한 이름이 정상적으로
                                                            제공됩니다.
                                                        </strong>
                                                    </AlertDescription>
                                                </Alert>
                                            ),
                                        },
                                        {
                                            term: '오류의 뜻',
                                            body: <p>조회 필터의 숨은 select에서 라벨을 찾지 못했다는 의미입니다.</p>,
                                        },
                                        {
                                            term: '발생 과정',
                                            body: (
                                                <p>
                                                    Radix UI가 화면에{' '}
                                                    <code className="font-mono">button[role=combobox]</code>를 표시하고,
                                                    선택값을 폼에 전달하기 위해 각 항목에 숨은 select를 추가합니다.
                                                    WAVE는 이 숨은 select도 폼 컨트롤로 검사합니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '책임 구분',
                                            body: (
                                                <p>
                                                    프로젝트는 사용자가 조작하는 Select에{' '}
                                                    <code className="font-mono">label</code> 또는{' '}
                                                    <code className="font-mono">aria-label</code>을 제공합니다. 라벨
                                                    없는 숨은 select는 Radix UI가 내부에서 생성하므로 외부 라이브러리
                                                    원인으로 분류합니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '영향과 조치',
                                            body: (
                                                <p>
                                                    숨은 select는 <code className="font-mono">aria-hidden</code>과{' '}
                                                    <code className="font-mono">tabindex=&quot;-1&quot;</code>로 사용자
                                                    탐색에서 제외됩니다.{' '}
                                                    <strong>
                                                        실제 Select의 읽기와 키보드 조작에는 결함이 없습니다.
                                                    </strong>{' '}
                                                    라이브러리 원본 수정은 업데이트와 폼 동작에 영향을 줄 수 있어
                                                    적용하지 않고 예외 검토 항목으로 관리합니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '발생 화면',
                                            body: (
                                                <OccurrenceScreensAccordion routes={WAVE_SELECT_ERROR_SCREEN_ROUTES} />
                                            ),
                                        },
                                        {
                                            term: '근거',
                                            body: (
                                                <div className="flex flex-col items-start gap-1">
                                                    <ReferenceLink href="https://unpkg.com/@radix-ui/react-select@2.3.3/dist/index.mjs">
                                                        Radix Select 2.3.3 배포 코드
                                                    </ReferenceLink>
                                                    <ReferenceLink href="https://wave.webaim.org/api/docs?format=html#label_missing">
                                                        WAVE Missing form label 설명
                                                    </ReferenceLink>
                                                </div>
                                            ),
                                        },
                                    ]}
                                />
                            </section>

                            <section
                                aria-labelledby="wave-select-warning"
                                className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0"
                            >
                                <SectionHeader>
                                    <SectionHeaderTitle
                                        className="typo-title-l-bold scroll-mt-24"
                                        id="wave-select-warning"
                                    >
                                        {sectionHeading('Radix Select', 'Select missing label')}
                                    </SectionHeaderTitle>
                                    <SectionHeaderDescription>
                                        숨은 native select의 접근 가능한 이름을 확인하라는 경고입니다
                                    </SectionHeaderDescription>
                                </SectionHeader>
                                <IssueTable
                                    caption="WAVE 가 보고한 Select missing label 경고와 건수"
                                    issues={[WAVE_SELECT_ISSUES[1]]}
                                />
                                <LibraryDetailAccordion
                                    rows={[
                                        {
                                            term: '한눈에 보기',
                                            body: (
                                                <Alert variant="outline" color="info">
                                                    <Info aria-hidden="true" />
                                                    <AlertDescription>
                                                        WAVE가 Radix Select의 숨은 native select에서 접근 가능한 이름을
                                                        찾지 못해 표시한 경고입니다.{' '}
                                                        <strong>
                                                            사용자가 조작하는 Select 버튼에는 접근 가능한 이름이
                                                            제공됩니다.
                                                        </strong>
                                                    </AlertDescription>
                                                </Alert>
                                            ),
                                        },
                                        {
                                            term: '경고의 뜻',
                                            body: (
                                                <p>
                                                    값 전달용으로 생성된 숨은 native select에 연결된 label이 없다는
                                                    의미입니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '책임 구분과 조치',
                                            body: (
                                                <p>
                                                    숨은 select는 Radix UI가 내부에서 생성하며{' '}
                                                    <code className="font-mono">aria-hidden</code>과{' '}
                                                    <code className="font-mono">tabindex=&quot;-1&quot;</code>로 사용자
                                                    탐색에서 제외됩니다. 실제 Select의 이름과 키보드 조작을 확인한 뒤
                                                    외부 라이브러리 예외 검토 항목으로 관리합니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '발생 화면',
                                            body: (
                                                <OccurrenceScreensAccordion
                                                    routes={WAVE_SELECT_WARNING_SCREEN_ROUTES}
                                                />
                                            ),
                                        },
                                        {
                                            term: '근거',
                                            body: (
                                                <div className="flex flex-col items-start gap-1">
                                                    <ReferenceLink href="https://unpkg.com/@radix-ui/react-select@2.3.3/dist/index.mjs">
                                                        Radix Select 2.3.3 배포 코드
                                                    </ReferenceLink>
                                                    <ReferenceLink href="https://wave.webaim.org/api/docs?format=html#select_missing_label">
                                                        WAVE Select missing label 설명
                                                    </ReferenceLink>
                                                </div>
                                            ),
                                        },
                                    ]}
                                />
                            </section>
                        </div>
                    </BaseCard>
                </div>
                <div id="wave-client-request" className="scroll-mt-24">
                    <BaseCard
                        title={cardHeading('고객사 요청')}
                        subtitle={
                            <span className="typo-body-xl-regular">
                                고객사가 요청한 표현이라 그대로 두는 검사 사례입니다. 요청 범위와 접근성 영향을 함께
                                기록합니다.
                            </span>
                        }
                        action={<Badge color="success">예외 검토</Badge>}
                    >
                        <div className="divide-subtle-3 flex flex-col divide-y">
                            <section
                                aria-labelledby="wave-justified"
                                className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0"
                            >
                                <SectionHeader>
                                    <SectionHeaderTitle className="typo-title-l-bold scroll-mt-24" id="wave-justified">
                                        {sectionHeading('양쪽 정렬', 'Justified text')}
                                    </SectionHeaderTitle>
                                    <SectionHeaderDescription>
                                        K-BIGx 웹 보고서 기술혁신정보 탭 안내문 · Tech-Index 탭 지수설명에서 탭마다
                                        1건씩 나옵니다
                                    </SectionHeaderDescription>
                                </SectionHeader>
                                <IssueTable
                                    caption="WAVE 가 보고한 Justified text 알림과 건수"
                                    issues={WAVE_JUSTIFIED_ISSUES}
                                />
                                <LibraryDetailAccordion
                                    rows={[
                                        {
                                            term: '한눈에 보기',
                                            body: (
                                                <Alert variant="outline" color="info">
                                                    <Info aria-hidden="true" />
                                                    <AlertDescription>
                                                        고객사 요청으로 안내문을 양쪽 정렬한 화면에서 WAVE가 표시한
                                                        알림(Alert)입니다.{' '}
                                                        <strong>
                                                            오류가 아니며, 본 프로젝트 기준인 KWCAG 2.1 검사항목에도
                                                            해당하지 않습니다.
                                                        </strong>
                                                    </AlertDescription>
                                                </Alert>
                                            ),
                                        },
                                        {
                                            term: '알림의 뜻',
                                            body: (
                                                <p>
                                                    양쪽 정렬은 단어 사이 간격이 고르지 않아 일부 사용자가 읽기 어려울
                                                    수 있으니 확인하라는 의미입니다. WCAG 2.1 성공기준 1.4.8 시각적
                                                    표현(AAA)에서 온 권고입니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '고객사 요청',
                                            body: (
                                                <p>
                                                    고객사 피드백으로 두 단락을 출력물(PDF 템플릿)과 같게 해 달라는
                                                    요청을 받았습니다. 기술혁신정보 안내문은 왼쪽 정렬이나 임의 줄 나눔
                                                    없이 좌우로 꽉 차게, Tech-Index 지수설명은 제목을 지우고 문장을
                                                    줄바꿈 없이 한 문단으로 이어 적게 했습니다. PDF 템플릿의 장 첫머리
                                                    안내문이 이미 양쪽 정렬이라 웹 보고서도 같게 맞췄습니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '영향과 조치',
                                            body: (
                                                <p>
                                                    <code className="font-mono">break-keep</code>으로 어절 중간에서 줄이
                                                    끊기지 않고, 마지막 줄은 왼쪽에 붙습니다. 이 두 단락에만 쓰고 표 ·
                                                    목록 · 입력 안내에는 쓰지 않습니다.{' '}
                                                    <strong>
                                                        고객사 요청이 유지되는 동안 예외 검토 항목으로 관리합니다.
                                                    </strong>
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '발생 화면',
                                            body: (
                                                <OccurrenceScreensAccordion
                                                    routes={WAVE_CLIENT_REQUEST_SCREEN_ROUTES}
                                                />
                                            ),
                                        },
                                        {
                                            term: '근거',
                                            body: (
                                                <div className="flex flex-col items-start gap-1">
                                                    <ReferenceLink href="https://wave.webaim.org/api/docs?format=html#text_justified">
                                                        WAVE Justified text 설명
                                                    </ReferenceLink>
                                                    <ReferenceLink href="https://www.w3.org/WAI/WCAG21/Understanding/visual-presentation.html">
                                                        WCAG 2.1 1.4.8 Visual Presentation(AAA)
                                                    </ReferenceLink>
                                                </div>
                                            ),
                                        },
                                    ]}
                                />
                            </section>
                            <section
                                aria-labelledby="wave-video"
                                className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0"
                            >
                                <SectionHeader>
                                    <SectionHeaderTitle className="typo-title-l-bold scroll-mt-24" id="wave-video">
                                        {sectionHeading('꾸밈 영상', 'HTML5 video or audio')}
                                    </SectionHeaderTitle>
                                    <SectionHeaderDescription>
                                        메인 홈 히어로의 배경 영상에서 1건 나옵니다
                                    </SectionHeaderDescription>
                                </SectionHeader>
                                <IssueTable
                                    caption="WAVE 가 보고한 HTML5 video or audio 알림과 건수"
                                    issues={WAVE_DECORATIVE_VIDEO_ISSUES}
                                />
                                <LibraryDetailAccordion
                                    rows={[
                                        {
                                            term: '한눈에 보기',
                                            body: (
                                                <Alert variant="outline" color="info">
                                                    <Info aria-hidden="true" />
                                                    <AlertDescription>
                                                        영상 태그가 있는 화면이면 WAVE가 항상 표시하는
                                                        알림(Alert)입니다.{' '}
                                                        <strong>
                                                            오류가 아니며, 소리 없는 꾸밈 영상이라 자막 대상도 아닙니다.
                                                        </strong>
                                                    </AlertDescription>
                                                </Alert>
                                            ),
                                        },
                                        {
                                            term: '알림의 뜻',
                                            body: (
                                                <p>
                                                    영상 · 음성에 자막이나 대본이 필요한지 사람이 확인하라는 뜻입니다.
                                                    화면 낭독 숨김(<code className="font-mono">aria-hidden</code>) ·
                                                    음소거(<code className="font-mono">muted</code>)와 관계없이{' '}
                                                    <code className="font-mono">&lt;video&gt;</code> 가 있으면 나오므로,
                                                    영상을 쓰는 한 코드로 없앨 수 없습니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '현재 처리',
                                            body: (
                                                <p>
                                                    영상 영역은 화면 낭독에서 숨기고, 서비스 정보는 옆 서비스 목록이
                                                    글로 전합니다(5.1.1). 소리가 없어 자막(5.2.1) · 자동 재생
                                                    소리(5.3.4) 대상이 아닙니다. 동작 줄이기 설정이면 재생하지 않고
                                                    영상도 미리 받지 않습니다 (6.3.1).
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '고객사 요청',
                                            body: (
                                                <p>
                                                    메인 홈은 브랜드 인상을 위한 연출을 우선하기로 했습니다. 그래서
                                                    스크롤에 따라 반복 재생하는 영상에 정지 버튼(6.2.2 정지 기능 제공)을
                                                    두지 않습니다.{' '}
                                                    <strong>
                                                        인증 심사 표본에 메인 홈이 들어가면 정지 버튼 요구로 지적될 수
                                                        있으므로, 고객사 요청이 유지되는 동안 예외 검토 항목으로
                                                        관리합니다.
                                                    </strong>
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '발생 화면',
                                            body: (
                                                <OccurrenceScreensAccordion
                                                    routes={WAVE_DECORATIVE_VIDEO_SCREEN_ROUTES}
                                                />
                                            ),
                                        },
                                        {
                                            term: '근거',
                                            body: (
                                                <div className="flex flex-col items-start gap-1">
                                                    <ReferenceLink href="https://wave.webaim.org/api/docs?format=html#html5_video_audio">
                                                        WAVE HTML5 video or audio 설명
                                                    </ReferenceLink>
                                                    <ReferenceLink href="https://www.w3.org/WAI/WCAG21/Understanding/pause-stop-hide.html">
                                                        WCAG 2.1 2.2.2 Pause, Stop, Hide
                                                    </ReferenceLink>
                                                </div>
                                            ),
                                        },
                                    ]}
                                />
                            </section>
                            <section
                                aria-labelledby="wave-redundant-link"
                                className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0"
                            >
                                <SectionHeader>
                                    <SectionHeaderTitle
                                        className="typo-title-l-bold scroll-mt-24"
                                        id="wave-redundant-link"
                                    >
                                        {sectionHeading('중복 링크', 'Redundant link')}
                                    </SectionHeaderTitle>
                                    <SectionHeaderDescription>
                                        기관 메인 홈의 Tech-Index 카드와 [기술평가 시작하기] 사이에서 1건 나옵니다
                                    </SectionHeaderDescription>
                                </SectionHeader>
                                <IssueTable
                                    caption="WAVE 가 보고한 Redundant link 알림과 건수"
                                    issues={WAVE_REDUNDANT_LINK_ISSUES}
                                />
                                <LibraryDetailAccordion
                                    rows={[
                                        {
                                            term: '한눈에 보기',
                                            body: (
                                                <Alert variant="outline" color="info">
                                                    <Info aria-hidden="true" />
                                                    <AlertDescription>
                                                        이웃한 두 링크가 같은 주소로 갈 때 WAVE가 표시하는
                                                        알림(Alert)입니다.{' '}
                                                        <strong>
                                                            오류가 아니며, 같은 주소 링크가 여럿인 것은 KWCAG 2.1 위반이
                                                            아닙니다.
                                                        </strong>
                                                    </AlertDescription>
                                                </Alert>
                                            ),
                                        },
                                        {
                                            term: '알림의 뜻',
                                            body: (
                                                <p>
                                                    키보드 · 화면 낭독 사용자가 같은 곳으로 가는 링크를 두 번 거치게
                                                    되니 하나로 합칠 수 있는지 확인하라는 뜻입니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '발생 원인',
                                            body: (
                                                <p>
                                                    ③ 평가 · 분석의 마지막 카드(Tech-Index)와 바로 다음 ⑤ 시작하기의
                                                    [기술평가 시작하기]가 이웃합니다. 기관은 기술평가 시작 주소를
                                                    Tech-Index 선택으로 바꿔 쓰므로 두 링크의 주소가 같아집니다.
                                                    퍼블리싱의 기업 홈은 두 주소가 달라 나오지 않습니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '실서버 참고',
                                            body: (
                                                <p>
                                                    퍼블리싱에서는 권한(기업 · 기관)별 화면을 구분하려고 경로를 나눠
                                                    두었을 뿐, 실서버에서는 기업 · 기관이 같은 화면 · 같은 주소를
                                                    씁니다. 그래서 Tech-Index 카드와 [기술평가 시작하기]가 같은 주소로
                                                    이어져,{' '}
                                                    <strong>
                                                        실서버에서는 기업 홈에서도 같은 경고가 나올 수 있습니다.
                                                    </strong>
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '고객사 요청',
                                            body: (
                                                <p>
                                                    고객사 요청 UI 를 반영하면서 생긴 배치입니다. 카드와 버튼은 각각
                                                    문구로 목적을 알 수 있어 [6.4.3] 적절한 링크 텍스트를 충족합니다.{' '}
                                                    <strong>
                                                        WAVE 검사 경고(Redundant link)가 뜬다고 링크를 더 넣거나 버튼을
                                                        빼지 않습니다. 고객사 요청이 유지되는 동안 예외 검토 항목으로
                                                        관리합니다.
                                                    </strong>
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '발생 화면',
                                            body: (
                                                <OccurrenceScreensAccordion
                                                    routes={WAVE_REDUNDANT_LINK_SCREEN_ROUTES}
                                                />
                                            ),
                                        },
                                        {
                                            term: '근거',
                                            body: (
                                                <div className="flex flex-col items-start gap-1">
                                                    <ReferenceLink href="https://wave.webaim.org/api/docs?format=html#link_redundant">
                                                        WAVE Redundant link 설명
                                                    </ReferenceLink>
                                                </div>
                                            ),
                                        },
                                    ]}
                                />
                            </section>
                            <section
                                aria-labelledby="wave-small-text"
                                className="flex flex-col gap-3 py-10 first:pt-0 last:pb-0"
                            >
                                <SectionHeader>
                                    <SectionHeaderTitle className="typo-title-l-bold scroll-mt-24" id="wave-small-text">
                                        {sectionHeading('작은 글자', 'Very small text')}
                                    </SectionHeaderTitle>
                                    <SectionHeaderDescription>
                                        메인 홈 아래 가운데 스크롤 안내의 SCROLL 글자에서 1건 나옵니다
                                    </SectionHeaderDescription>
                                </SectionHeader>
                                <IssueTable
                                    caption="WAVE 가 보고한 Very small text 경고와 건수"
                                    issues={WAVE_SMALL_TEXT_ISSUES}
                                />
                                <LibraryDetailAccordion
                                    rows={[
                                        {
                                            term: '한눈에 보기',
                                            body: (
                                                <Alert variant="outline" color="info">
                                                    <Info aria-hidden="true" />
                                                    <AlertDescription>
                                                        글자가 매우 작을 때 WAVE 검사에 뜨는 경고입니다.{' '}
                                                        <strong>
                                                            오류가 아니며, 글자 크기는 KWCAG 2.1 검사항목이 아닙니다.
                                                        </strong>
                                                    </AlertDescription>
                                                </Alert>
                                            ),
                                        },
                                        {
                                            term: '경고의 뜻',
                                            body: <p>글자가 너무 작아 읽기 어려울 수 있으니 확인하라는 뜻입니다.</p>,
                                        },
                                        {
                                            term: '발생 원인',
                                            body: (
                                                <p>
                                                    스크롤 안내(마우스 모양) 아래 SCROLL 글자가 10px 입니다
                                                    (typo-main-scroll-cue-bold).
                                                    <br />
                                                    같은 뜻은 버튼 이름(aria-label &apos;아래로 스크롤해 …
                                                    보기&apos;)으로 따로 전하므로 화면 낭독기 사용자는 글자 크기와
                                                    관계없습니다.
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '고객사 요청',
                                            body: (
                                                <p>
                                                    고객사가 요청한 디자인입니다. 화면 확대(200%)로 함께 커집니다.{' '}
                                                    <strong>
                                                        WAVE 검사 경고(Very small text)가 뜬다고 SCROLL 글자를 키우지
                                                        않습니다. 고객사 요청이 유지되는 동안 예외 검토 항목으로
                                                        관리합니다.
                                                    </strong>
                                                </p>
                                            ),
                                        },
                                        {
                                            term: '발생 화면',
                                            body: <OccurrenceScreensAccordion routes={WAVE_SMALL_TEXT_SCREEN_ROUTES} />,
                                        },
                                        {
                                            term: '근거',
                                            body: (
                                                <div className="flex flex-col items-start gap-1">
                                                    <ReferenceLink href="https://wave.webaim.org/api/docs?format=html#text_small">
                                                        WAVE Very small text 설명
                                                    </ReferenceLink>
                                                </div>
                                            ),
                                        },
                                    ]}
                                />
                            </section>
                        </div>
                    </BaseCard>
                </div>
                <div id="wave-inspection-timing" className="scroll-mt-24">
                    <BaseCard
                        title={cardHeading('검사 시점')}
                        subtitle={
                            <span className="typo-body-xl-regular">
                                화면이 다 나타나기 전에 검사돼 생기는 사례입니다. 실제로 보이는 상태와 함께 기록합니다.
                            </span>
                        }
                        action={<Badge color="success">예외 검토</Badge>}
                    >
                        <section aria-labelledby="wave-reveal-contrast" className="flex flex-col gap-3">
                            <SectionHeader>
                                <SectionHeaderTitle
                                    className="typo-title-l-bold scroll-mt-24"
                                    id="wave-reveal-contrast"
                                >
                                    {sectionHeading('등장 연출', 'Very low contrast')}
                                </SectionHeaderTitle>
                                <SectionHeaderDescription>
                                    메인 홈과 서비스 소개 4종에서 기업 · 기관 각 14건 나옵니다
                                </SectionHeaderDescription>
                            </SectionHeader>
                            <IssueTable
                                caption="WAVE 가 보고한 Very low contrast 오류와 건수(기업 · 기관 합계)"
                                issues={WAVE_REVEAL_CONTRAST_ISSUES}
                                isOwnerWide
                            />
                            <LibraryDetailAccordion
                                rows={[
                                    {
                                        term: '한눈에 보기',
                                        body: (
                                            <Alert variant="outline" color="info">
                                                <Info aria-hidden="true" />
                                                <AlertDescription>
                                                    스크롤로 나타나는 글자를 나타나기 전에 잰 결과입니다.{' '}
                                                    <strong>
                                                        나타난 뒤에는 대비 기준(4.5:1)을 넘어 KWCAG 2.1 [5.3.3]을
                                                        충족합니다.
                                                    </strong>
                                                </AlertDescription>
                                            </Alert>
                                        ),
                                    },
                                    {
                                        term: '오류의 뜻',
                                        body: (
                                            <ul className="flex flex-col gap-2">
                                                <li className="flex min-w-0 items-start">
                                                    <ListMarker type="unordered-small" />
                                                    <span className="min-w-0">
                                                        글자색 · 바탕색 대비가 매우 낮아 읽기 어렵다는 오류
                                                    </span>
                                                </li>
                                                <li className="flex min-w-0 items-start">
                                                    <ListMarker type="unordered-small" />
                                                    <span className="min-w-0">
                                                        WAVE 는 투명도(opacity)까지 대비 계산에 넣음
                                                    </span>
                                                </li>
                                            </ul>
                                        ),
                                    },
                                    {
                                        term: '발생 원인',
                                        body: (
                                            <ul className="flex flex-col gap-2">
                                                <li className="flex min-w-0 items-start">
                                                    <ListMarker type="unordered-small" />
                                                    <span className="min-w-0">
                                                        대상: 리드 문단 · 그림 주석(그림 아래 * 안내 문구) · 탄소중립
                                                        시작하기 버튼 2개
                                                    </span>
                                                </li>
                                                <li className="flex min-w-0 items-start">
                                                    <ListMarker type="unordered-small" />
                                                    <span className="min-w-0">
                                                        화면에 들어올 때 투명(opacity 0)에서 서서히 나타남
                                                    </span>
                                                </li>
                                                <li className="flex min-w-0 items-start">
                                                    <ListMarker type="unordered-small" />
                                                    <span className="min-w-0">
                                                        WAVE 는 첫 화면을 그린 직후에 검사함
                                                    </span>
                                                </li>
                                                <li className="flex min-w-0 items-start">
                                                    <ListMarker type="unordered-small" />
                                                    <span className="min-w-0">
                                                        <strong>
                                                            아직 나타나지 않은 글자를 투명한 글자로 보고 대비 오류를 냄
                                                        </strong>
                                                    </span>
                                                </li>
                                                <li className="flex min-w-0 items-start">
                                                    <ListMarker type="unordered-small" />
                                                    <span className="min-w-0">
                                                        버튼은 리드 문단과 함께 나타나는 자리라 버튼 전체가 투명한
                                                        상태로 검사됨
                                                    </span>
                                                </li>
                                            </ul>
                                        ),
                                    },
                                    {
                                        term: '실제 상태',
                                        body: (
                                            <ul className="flex flex-col gap-2">
                                                <li className="flex min-w-0 items-start">
                                                    <ListMarker type="unordered-small" />
                                                    <span className="min-w-0">
                                                        <strong>
                                                            글자색 · 바탕색은 그대로라 나타난 뒤에는 대비 기준(4.5:1)을
                                                            넘음
                                                        </strong>
                                                        (라이트 · 다크 모두)
                                                    </span>
                                                </li>
                                                <li className="flex min-w-0 items-start">
                                                    <ListMarker type="unordered-small" />
                                                    <span className="min-w-0">
                                                        움직임 줄이기(prefers-reduced-motion)를 켜면 처음부터 보임
                                                    </span>
                                                </li>
                                                <li className="flex min-w-0 items-start">
                                                    <ListMarker type="unordered-small" />
                                                    <span className="min-w-0">
                                                        <strong>
                                                            오류를 없애려고 연출을 빼거나 색을 바꾸지 않고 예외 검토
                                                            항목으로 관리
                                                        </strong>
                                                    </span>
                                                </li>
                                            </ul>
                                        ),
                                    },
                                    {
                                        term: '검사 참고',
                                        body: (
                                            <ul className="flex flex-col gap-2">
                                                <li className="flex min-w-0 items-start">
                                                    <ListMarker type="unordered-small" />
                                                    <span className="min-w-0">
                                                        검사 시점에 따라 건수가 달라질 수 있음
                                                    </span>
                                                </li>
                                                <li className="flex min-w-0 items-start">
                                                    <ListMarker type="unordered-small" />
                                                    <span className="min-w-0">
                                                        페이지가 덜 그려진 상태에서 검사되면 더 많이 나옴 → 화면이 다
                                                        열린 뒤 다시 검사
                                                    </span>
                                                </li>
                                            </ul>
                                        ),
                                    },
                                    {
                                        term: '발생 화면',
                                        body: (
                                            <OccurrenceScreensAccordion routes={WAVE_REVEAL_CONTRAST_SCREEN_ROUTES} />
                                        ),
                                    },
                                    {
                                        term: '근거',
                                        body: (
                                            <div className="flex flex-col items-start gap-1">
                                                <ReferenceLink href="https://wave.webaim.org/api/docs?format=html#contrast">
                                                    WAVE Very low contrast 설명
                                                </ReferenceLink>
                                            </div>
                                        ),
                                    },
                                ]}
                            />
                        </section>
                    </BaseCard>
                </div>
            </TabsContent>
        </Tabs>
    </GuidePageShell>
)

export default AccessibilityExceptionsPage
