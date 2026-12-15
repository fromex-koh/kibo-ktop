// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import {DEFAULT_HEADER_NAVIGATION} from '@/components/composite/header'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable, {type PropsTableItem} from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import LayoutChoiceTable from '../sub-page-layout/layout-choice-table'
import {HeaderMenuPreview} from '@/components/composite/header'
import HeaderDemo from './header-demo'

export const metadata: Metadata = {title: 'Header'}

const USAGE_CODE = `import Header from '@/components/composite/header'

// 레이아웃이 넣는 값 그대로다. 레이아웃 없이 직접 둘 때만 쓴다.
// SubPageLayout — 문서 흐름의 sticky 헤더
<Header overlay={false} showThemeToggle />

// MainPageLayout — 본문 위에 떠 있는 fixed 헤더(overlay 기본값 true)
// layout="fluid": 데스크톱 기준 컨테이너(최대 1200 · 2xl 1600) + 왼쪽 로고 · 가운데 GNB · 오른쪽 유틸
<Header layout="fluid" showThemeToggle />`

const NAVIGATION_CODE = `import Header, {type HeaderNavigationByUserType} from '@/components/composite/header'

// 기본 메뉴(DEFAULT_HEADER_NAVIGATION)와 같은 모양이다. 원본: src/constants/header-navigation.ts
const navigationByUserType = {
  corp: [
    {label: '특허평가', href: '/corp/patent-evaluation/patent-grade-list'},
    {
      label: '알림마당',
      href: '#', // 하위 메뉴가 있으면 메가 메뉴를 여는 버튼이라 href 는 쓰지 않는다
      items: [{label: '공지사항', href: '/corp/notice/announcements'}],
    },
  ],
  org: [
    {label: '일괄평가', href: '/org/batch-evaluation/tech-index-selection'},
  ],
} satisfies HeaderNavigationByUserType

// 로그인 전: userType 을 생략하면 기업/기관 토글로 메뉴를 바꾼다.
<Header
  overlay={false}
  showThemeToggle
  navigationByUserType={navigationByUserType}
/>`

const AUTHENTICATED_USAGE_CODE = `// 서버 세션·인증 API에서 조회한 로그인 사용자 정보
const user = await getCurrentUser()
const userType = user?.userType

// 로그인 후: 확정된 유형으로 메뉴를 고정한다. user 를 넘기면 기업/기관 토글은 나오지 않는다.
<Header
  overlay={false}
  showThemeToggle
  userType={userType}
  user={user}
  navigationByUserType={navigationByUserType}
/>

// 기관 하위계정 — isSubAccount 를 켜면 회원 유형이 '하위 기관 회원' 이 되고, name 에는 기관명 대신 담당자명을 넣는다.
<Header userType="org" user={{name: '하위기관 담당자', sessionRemaining: '30:00', isSubAccount: true}} … />`

const SUB_PAGE_LAYOUT_CODE = `// 일반 서비스 페이지는 Header를 직접 반복하지 않고
// (service)/layout.tsx에서 SubPageLayout을 사용한다.
// showUserTypeToggle 을 생략하면 userType 이 없을 때만 토글이 나온다.
<SubPageLayout userType={user?.userType} user={user}>
  {children}
</SubPageLayout>`

// 프론트엔드에서 연결할 것 — 나머지(현재 위치 표시 · 반응형 · 스크롤 동작 · 접근성)는 Header 가 처리한다.
const INTEGRATION_ROWS = [
    {
        key: 'routes',
        cells: [
            '메뉴 경로',
            <span key="where">
                <code>src/constants/header-navigation.ts</code> 의 href 를 실제 라우트로 바꾸거나{' '}
                <code>navigationByUserType</code> 로 넘김
            </span>,
        ],
    },
    {
        key: 'user-type',
        cells: [
            '로그인 전 시작 유형',
            <span key="where">
                <code>getUserTypeFromPath</code> — 경로 앞 <code>/corp</code> · <code>/org</code> 로 정함. 라우트 규칙이
                다르면 이 함수만 수정
            </span>,
        ],
    },
    {
        key: 'user',
        cells: [
            '로그인 정보',
            <span key="where">
                <code>userType</code> · <code>user</code>(이름 · 아이디 · 남은 시간 · 하위계정 여부 · 기관{' '}
                <code>mypageHref</code>)
            </span>,
        ],
    },
    {
        key: 'session',
        cells: [
            '남은 시간 갱신 · 연장 · 로그아웃',
            '확인 창(Dialog)까지만 있음 — 시간 갱신과 버튼 처리는 서비스에서 연결',
        ],
    },
]

const INTEGRATION_COLUMNS = [
    {key: 'what', header: '연결할 것', align: 'start', rowHeader: true},
    {key: 'where', header: '방법', align: 'start', wrap: true},
] as const

// 미리보기 사용자 — 이름만 보고도 어떤 회원(권한)인지 알 수 있게 이름 · 아이디를 회원 유형별로 둔다.
const DEMO_USER = {name: '기업회원(주)', loginId: 'ktop_corp01', sessionRemaining: '30:00'}
const DEMO_ORG_USER = {name: '기관회원 은행', loginId: 'ktop_bank01', sessionRemaining: '30:00'}
// 기관 하위계정 — 회원 유형 '하위 기관 회원' + 담당자명.
const DEMO_SUB_ACCOUNT_USER = {
    name: '하위기관 담당자',
    loginId: 'ktop_sub01',
    sessionRemaining: '30:00',
    isSubAccount: true,
}

const DEMO_NAVIGATION = DEFAULT_HEADER_NAVIGATION

// 전체 메뉴(☰) 경우별 구성 — 표의 열 순서가 아래 미리보기 순서와 같다.
const MENU_PART_COLUMNS = [
    {key: 'part', header: '구성', align: 'start', rowHeader: true},
    {key: 'guest', header: '로그인 전', align: 'start', wrap: true},
    {key: 'member', header: '로그인 후', align: 'start', wrap: true},
] as const

const MENU_PART_ROWS = [
    {
        key: 'account',
        cells: ['① 로그인 정보', '없음 — 로그인은 헤더 줄 버튼', '있음 — [회원 유형] 이름 님 · 남은 시간 · 연장'],
    },
    {key: 'toggle', cells: ['② 기업|기관 토글', '있음 — 누르면 메뉴가 바뀜', '없음 — 로그인 유형으로 고정']},
    {
        key: 'menu',
        cells: ['③ 메뉴', '기업 6개 · 기관 7개', '로그인 전 메뉴 + 마이페이지(알림마당 앞)'],
    },
    {key: 'utility', cells: ['④ 이용 정보', '가격정책 · 이용안내', '같음']},
    {
        key: 'action',
        cells: [
            '⑤ 맨 아래 버튼(md 미만)',
            '로그인 — 파란 큰 버튼(높이 60)',
            '로그아웃 — 흰 큰 버튼(높이 60) · 확인 창',
        ],
    },
]

const MENU_PREVIEW_CASES = [
    {key: 'guest-corp', label: '로그인 전 · 기업', userType: 'corp', user: undefined},
    {key: 'guest-org', label: '로그인 전 · 기관', userType: 'org', user: undefined},
    {key: 'member-corp', label: '로그인 후 · 기업', userType: 'corp', user: DEMO_USER},
    {key: 'member-org', label: '로그인 후 · 기관', userType: 'org', user: DEMO_ORG_USER},
    // 하위 기관 — 메뉴는 기관과 같고 ① 로그인 정보의 회원 유형('하위 기관 회원') · 이름(담당자명)만 다르다.
    {key: 'member-org-sub', label: '로그인 후 · 하위 기관', userType: 'org', user: DEMO_SUB_ACCOUNT_USER},
] as const

const ACTIVE_NAVIGATION_CODE = `const navigationByUserType = {
  corp: [
    {
      label: '기술평가',
      href: '#',
      items: [
        // href 는 시작 화면, matchPaths 는 그 뒤 단계 화면까지 묶는 상위 경로
        {
          label: 'Tech-Index',
          href: '/corp/technology-evaluation/tech-index/selection',
          matchPaths: ['/corp/technology-evaluation/tech-index'],
        },
      ],
    },
    {
      label: '서비스 소개',
      href: '#',
      items: [
        {label: '기술평가', href: '/corp/platform/technology-evaluation'},
        // 다른 메뉴 경로의 상위 경로일 때는 정확히 같을 때만 현재 위치로 본다.
        // {label: '공지사항', href: '/corp/notice', isExactMatch: true},
      ],
    },
    // 하위 메뉴가 없는 메뉴도 matchPaths 로 묶음 전체를 현재 위치로 본다.
    {label: '일괄평가', href: '#', matchPaths: ['/org/batch-evaluation']},
  ],
  …
} satisfies HeaderNavigationByUserType

// /corp/technology-evaluation/tech-index/general/final-review 에서
// → '기술평가' 왼쪽 점 + Bold, 드롭다운 'Tech-Index' 왼쪽 점 + Bold`

// 미리보기 전용 — 이 가이드 주소를 matchPaths 에 넣어 현재 위치 상태를 보여 준다.
const GUIDE_PATH = '/component-guide/header'
const DEMO_ACTIVE_LINKS = [
    {
        label: '기술평가',
        href: '#',
        items: [
            {label: 'KTRS-FM', href: '#'},
            {label: 'Tech-Index', href: '#', matchPaths: [GUIDE_PATH]},
            {label: '투자모형', href: '#'},
        ],
    },
    {label: '특허평가', href: '#'},
    {label: 'K-BIGx 보고서', href: '#'},
]
const DEMO_ACTIVE_NAVIGATION = {corp: DEMO_ACTIVE_LINKS, org: DEMO_ACTIVE_LINKS}

const INDICATOR_COLUMNS = [
    {key: 'place', header: '위치', align: 'start', rowHeader: true},
    {key: 'parent', header: '상위 메뉴', align: 'start', wrap: true},
    {key: 'item', header: '하위 항목', align: 'start', wrap: true},
    {key: 'color', header: '색 토큰 (라이트 · 다크)', align: 'start', wrap: true},
] as const

const INDICATOR_ROWS = [
    {
        key: 'gnb',
        cells: [
            'GNB · 메가 메뉴',
            '왼쪽 점 + Bold. hover · 포커스 · 메가 메뉴가 열린 동안은 Bold 만(점은 현재 위치에만 · Bold 가 되어도 옆 메뉴는 밀리지 않음)',
            '메가 메뉴에서 왼쪽 점 + Bold. hover · 포커스는 그 항목만 또렷하게(나머지 45%)',
            <span key="color">
                점 <code>header-nav-indicator</code> blue.500 · blue.300 (글자는 기본 전경색)
            </span>,
        ],
    },
    {
        key: 'menu',
        cells: [
            '전체 메뉴(☰)',
            '왼쪽 점 + Bold(접혀 있어도 보임). 하위 없는 메뉴도 같음. hover · 포커스는 Bold 만(점은 현재 위치에만 · 배경 면 없음)',
            '왼쪽 점 + Bold. hover · 포커스는 파란 글자(primary-strong)',
            <span key="color">
                점 <code>header-nav-indicator</code> blue.500 · blue.300 · 하위 항목 글자 <code>primary-strong</code>{' '}
                blue.600 · blue.300
            </span>,
        ],
    },
]

const MATCH_COLUMNS = [
    {key: 'case', header: '이럴 때', align: 'start', rowHeader: true, wrap: true},
    {key: 'setting', header: '설정', align: 'start'},
    {key: 'example', header: '예시', align: 'start', wrap: true},
] as const

const MATCH_ROWS = [
    {
        key: 'href',
        cells: [
            '메뉴 화면과 그 아래 화면',
            <code key="setting">href</code>,
            <span key="example">
                <code>/notice/faq</code> 메뉴가 <code>/notice/faq/detail</code> 에서도 표시
            </span>,
        ],
    },
    {
        key: 'match',
        cells: [
            '시작 화면 옆으로 이어지는 단계 화면',
            <code key="setting">matchPaths</code>,
            <span key="example">
                <code>…/tech-index/selection</code> 메뉴에 <code>…/tech-index</code> 를 적으면{' '}
                <code>…/tech-index/general/…</code> 에서도 표시
            </span>,
        ],
    },
    {
        key: 'exact',
        cells: [
            '메뉴 경로가 다른 메뉴 경로의 앞부분',
            <code key="setting">isExactMatch</code>,
            <span key="example">
                <code>/notice</code> 메뉴가 <code>/notice/faq</code> 에서는 표시 안 됨
            </span>,
        ],
    },
]

// 넓은 헤더 기준 컨테이너 — 안쪽 폭 = min(화면 폭 − 좌우 여백 × 2, 최대 폭). 값의 원본은 theme/page-layout.variants.ts(wideGridClassName).
const CONTAINER_COLUMNS = [
    {key: 'width', header: '화면 폭', align: 'start', rowHeader: true},
    {key: 'fluid', header: "넓은 헤더 'fluid' (여백 · 최대 폭)", align: 'start', wrap: true},
    {key: 'grid', header: "기본 헤더 'grid' (여백 · 최대 폭)", align: 'start', wrap: true},
    {key: 'row', header: '헤더 줄', align: 'start', wrap: true},
] as const

const CONTAINER_ROWS = [
    {key: 'mobile', cells: ['md(768) 미만', '16 · 100%', '16 · 100%', '로고 · 유틸 · ☰']},
    {key: 'tablet', cells: ['md(768) ~ lg(1024) 미만', '24 · 792', '24 · 792', '로고 · 유틸 · ☰']},
    {key: 'lg', cells: ['lg(1024) ~ xl(1280) 미만', '40 · 1200', '24 · 792', '로고 · 유틸 · ☰']},
    {
        key: 'xl',
        cells: [
            'xl(1280) ~ 2xl(1536) 미만',
            '40 · 1200',
            '24 · 1200',
            '로고 | GNB(가운데) | 유틸 — fluid · grid 같음, 메뉴 간격 24 + 메뉴마다 점 자리 10',
        ],
    },
    {key: '2xl', cells: ['2xl(1536) 이상', '160 · 1600', '24 · 1200', 'xl 과 같음']},
]

const HEIGHT_COLUMNS = [
    {key: 'width', header: '화면 폭', align: 'start', rowHeader: true},
    {key: 'main', header: '한 줄(로고 · GNB · 컨트롤)', align: 'start', wrap: true},
    {key: 'total', header: '헤더 전체', align: 'start'},
] as const

const HEIGHT_ROWS = [
    {key: 'mobile', cells: ['md(768) 미만', '56', '56']},
    {key: 'tablet', cells: ['md(768) ~ xl(1280) 미만', '64', '64']},
    {key: 'pc', cells: ['xl(1280) 이상', '64 — GNB 항목 높이', '64']},
]

const MENU_LEVEL_COLUMNS = [
    {key: 'level', header: '단계', align: 'start', rowHeader: true},
    {key: 'type', header: '글자', align: 'start'},
    {key: 'indent', header: '들여쓰기', align: 'start'},
    {key: 'space', header: '간격', align: 'start', wrap: true},
] as const

const MENU_LEVEL_ROWS = [
    {
        key: 'menu',
        cells: [
            '① 메뉴(기술평가 …)',
            '18 · SemiBold · 기본색',
            '10(점 자리 — 점은 글자 왼쪽 6 에 놓인다)',
            '줄 높이 48(md 이상 52)',
        ],
    },
    {
        key: 'group',
        cells: [
            '② 묶음 이름(평가모형 · 평가결과)',
            '13 · Medium · 보조색',
            '10(메뉴 글자와 같은 선)',
            '아래 항목까지 12 · 앞 묶음과 20 — 이름이 자기 항목에 붙는다',
        ],
    },
    {
        key: 'item',
        cells: [
            '③ 하위 항목(KTRS-FM …)',
            '16 · Regular · 기본색',
            '26(메뉴 글자보다 16 더 · 묶음 아래든 아니든 같음)',
            '한 줄 40(위아래 안쪽 8)',
        ],
    },
]

const HEADER_OFFSET_CODE = `// 헤더 바로 아래에 붙는 sticky 요소 — 숫자 대신 헤더 높이 유틸리티
<div className="bg-background top-site-header sticky z-sticky">…</div>

// 헤더 아래로 여백을 더 띄울 때 — 헤더 높이 변수 + 간격 토큰
<StickySidebar className="top-[calc(var(--spacing-site-header)+--spacing(6))]">…</StickySidebar>

// 스크롤로 불러오는 자리(scrollIntoView · 앵커) — 헤더 높이는 문서가 비우므로 여유만 적는다
<div ref={listRef} className="scroll-mt-4">…</div>`

const PROPS = [
    [
        'Header',
        'overlay',
        'true 면 fixed(MainPageLayout), false 면 sticky(SubPageLayout)입니다. 배치만 바뀌고 모습은 같습니다.',
        'true',
        'boolean',
    ],
    ['Header', 'showThemeToggle', '라이트·다크 테마 전환 버튼을 표시합니다.', 'false', 'boolean'],
    [
        'Header',
        'showUserTypeToggle',
        '로그인 전 기업/기관 토글을 표시합니다. user 를 넘기면 값과 무관하게 나오지 않습니다.',
        'true',
        'boolean',
    ],
    [
        'Header',
        'userType',
        '로그인 후 확정된 유형입니다. 넘기면 그 유형 메뉴로 고정되고, 생략하면 화면 경로의 유형으로 시작합니다.',
        'undefined',
        "'corp' | 'org'",
    ],
    [
        'Header',
        'user',
        '로그인 사용자 정보입니다. 넘기면 토글 대신 계정 버튼 · 계정 메뉴가 나옵니다.',
        'undefined',
        'HeaderUser',
    ],
    [
        'Header',
        'navigationByUserType',
        '기업(corp)과 기관(org)의 메뉴 배열입니다. GNB와 전체 메뉴에 함께 쓰입니다.',
        'DEFAULT_HEADER_NAVIGATION',
        'HeaderNavigationByUserType',
    ],
    ['Header', 'logoHref', '로고를 눌렀을 때 이동할 경로입니다.', "'/'", 'string'],
    [
        'Header',
        'layout',
        "안쪽 폭입니다. 'grid' 는 SubPageLayout, 'fluid' 는 MainPageLayout 이 씁니다(값은 '넓은 헤더' 표).",
        "'grid'",
        "'grid' | 'fluid'",
    ],
    [
        'Header',
        'isPreview',
        '가이드 미리보기 전용입니다(고정 · 스크롤 숨김 없음). 서비스 화면에서는 쓰지 않습니다.',
        'false',
        'boolean',
    ],
    [
        'HeaderMenuPreview',
        'navigationByUserType · userType · user · showUserTypeToggle',
        '가이드 미리보기 전용입니다. 전체 메뉴(☰)를 열린 모습으로 보여 줍니다. 값의 뜻은 Header 와 같습니다.',
        "DEFAULT_HEADER_NAVIGATION · 'corp' · undefined · true",
        "HeaderNavigationByUserType · 'corp' | 'org' · HeaderUser · boolean",
    ],
    ['HeaderNavLink', 'label', '메뉴 이름입니다(필수).', '-', 'string'],
    ['HeaderNavLink', 'href', '이동할 경로입니다(필수).', '-', 'string'],
    [
        'HeaderNavLink',
        'external',
        '새 창으로 열고 ↗ 아이콘(ArrowUpRight)을 붙입니다. GNB 에서는 hover · 포커스 때만 보이고, 전체 메뉴에서는 아코디언 화살표처럼 줄 끝에 둡니다.',
        'undefined',
        'boolean',
    ],
    [
        'HeaderNavLink',
        'items',
        '하위 메뉴 배열입니다. 있으면 GNB 항목이 드롭다운이 됩니다.',
        'undefined',
        'readonly HeaderNavLink[]',
    ],
    [
        'HeaderNavLink',
        'matchPaths',
        'href 외에 현재 위치로 볼 경로입니다. 단계 화면이 href 아래에 없을 때 적습니다.',
        'undefined',
        'readonly string[]',
    ],
    ['HeaderNavLink', 'isExactMatch', 'href 와 정확히 같을 때만 현재 위치로 봅니다.', 'undefined', 'boolean'],
    [
        'HeaderNavLink',
        'group',
        '하위 항목의 묶음 이름입니다. 같은 group 끼리 한 열로 모입니다(예: 평가모형 · 평가결과).',
        'undefined',
        'string',
    ],
    [
        'HeaderUser',
        'name',
        '사용자 이름입니다(필수). 기관 하위계정이면 기관명이 아니라 담당자명을 넣습니다.',
        '-',
        'string',
    ],
    [
        'HeaderUser',
        'loginId',
        '로그인 아이디입니다. 계정 메뉴의 이름 아래에 보이고, 없으면 그 줄이 빠집니다.',
        'undefined',
        'string',
    ],
    ['HeaderUser', 'sessionRemaining', '로그아웃까지 남은 시간으로 표시할 문자열입니다(필수).', '-', 'string'],
    [
        'HeaderUser',
        'mypageHref',
        '이름을 눌렀을 때 갈 마이페이지 경로입니다. 없으면 회원 유형의 마이페이지 첫 화면입니다.',
        'undefined',
        'string',
    ],
    [
        'HeaderUser',
        'isSubAccount',
        "기관 하위계정 여부입니다. 켜면 회원 유형이 '하위 기관 회원' 으로 표시됩니다.",
        'undefined',
        'boolean',
    ],
] satisfies readonly PropsTableItem[]

const LAYOUT_COLUMNS = [
    {key: 'layout', header: '레이아웃', align: 'start', rowHeader: true},
    {key: 'overlay', header: 'overlay', align: 'start'},
    {key: 'place', header: '배치', align: 'start', wrap: true},
] as const

// overlay 는 배치만 정한다 — 면 색 · 로고 · 메뉴 · 높이는 같다.
const LAYOUT_ROWS = [
    {
        key: 'sub',
        cells: [
            <code key="layout">SubPageLayout</code>,
            <code key="overlay">false</code>,
            'sticky — 문서 흐름에 놓이고, 스크롤하면 화면 위에 붙습니다.',
        ],
    },
    {
        key: 'main',
        cells: [
            <code key="layout">MainPageLayout</code>,
            <code key="overlay">true</code>,
            'fixed — 본문 위에 떠 있습니다. 본문이 화면 맨 위(헤더 뒤)부터 시작합니다.',
        ],
    },
]

const THEME_CASES = [
    {theme: 'light', label: '라이트', desc: '흰 면 · 컬러 로고'},
    {theme: 'dark', label: '다크(기본)', desc: '짙은 면 · 흰색 로고'},
] as const

const BASIC_ITEMS = [
    <>
        <code>xl</code>(1280) 이상은 GNB · 메가 메뉴, 미만은 전체 메뉴(☰)입니다.
    </>,
    '한 줄 순서: 로고 · GNB · 기업|기관 토글 · 테마 · 로그인(계정) · ☰',
    <>
        로그인 · 로그아웃 버튼은 <code>md</code>(768) 이상이면 헤더 줄, 미만이면 전체 메뉴 맨 아래(높이 60)에 놓입니다.
    </>,
    <>
        스크롤해서 위에 붙으면 면이 반투명해지고 아래에 옅은 선이 생깁니다.
        <br />
        <code>lg</code>(1024) 이상은 내리면 숨고 올리면 나타납니다. 모두 자동입니다.
    </>,
    <>
        헤더 면은 위로 화면 높이만큼 늘어나 iOS Safari 상태 표시줄 · 주소창 자리를 덮습니다.
        <br />
        전체 메뉴(☰)가 열리면 그 자리를 메뉴 면과 같은 색으로 덮습니다(<code>headerSurfaceClassName</code>).
    </>,
    '가격정책 · 이용안내는 알림마당 > 이용 정보에 있습니다.',
]

const HEIGHT_ITEMS = [
    <>
        헤더 높이는 <code>--spacing-site-header</code>(<code>globals.css</code>) 하나로 관리합니다.
        <br />
        헤더 줄 높이를 바꾸면 이 값도 함께 고칩니다.
    </>,
    '로그인 버튼 36 · 토글 38 · 계정 버튼 36 은 줄 가운데에 섭니다.',
    <>
        로고는 모든 화면에서 높이 20 이고 폭은 비율대로입니다.
        <br />
        파일은 <code>public/images/logo-k-techon.svg</code>(라이트) · <code>logo-k-techon-white.svg</code>(다크), 원본
        크기(222×36)는 <code>constants/site-logo.ts</code> 에 있습니다.
    </>,
    <>
        로고 아래에는 안내 문구(&apos;K-TOP의 새로운 이름&apos;)가 왼쪽으로 흐릅니다(11 · <code>foreground-subtle</code>
        ).
        <br />
        로고와 안내 문구는 링크 하나로 묶여 있습니다. 링크 이름은 &apos;기술보증기금 홈 (K-TOP의 새로운 이름)&apos;
        이고, 흐르는 글자는 보조기기에서 숨깁니다.
        <br />
        문구 사이는 같은 색 점(·)으로 나누고, 양 끝은 그라데이션으로 흐립니다.
        <br />
        로고 묶음에 마우스를 올리거나 포커스가 가면 멈춥니다(<code>group/logo</code>).
        <br />
        태블릿 · 모바일(xl 미만)은 문구 칸을 14 로 줄여 묶음이 36(로고 20 + 2 + 14)입니다. PC 는 39(문구 칸 17)입니다.
        <br />
        스타일은 <code>theme/header.variants.ts</code> 의 <code>headerLogoNotice*</code>, 흐름은{' '}
        <code>animate-marquee-notice</code>(12초)입니다.
    </>,
    <>
        헤더 바로 아래 sticky 요소는 <code>top-14</code> 같은 숫자 대신 <code>top-site-header</code> 를 씁니다.
    </>,
    <>
        앵커 · scrollIntoView 는 헤더 높이를 문서가 이미 비워 둡니다.
        <br />그 아래 여유만 적습니다(예: <code>scroll-mt-4</code>).
    </>,
]

const LOGIN_BUTTON_ITEMS = [
    <>
        면 색은 <code>styles/header-login.css</code> 의 CSS 변수입니다(한 곳에서만 쓰는 색이라 토큰을 두지 않음).
        <br />
        라이트는 검정 5% → hover · 키보드 포커스 9% → 누름 13%, 다크는 gray.700 → gray.600 → 누름은 흰색 8% 더
        밝게입니다.
    </>,
    <>
        상태별 값 연결은 <code>headerUtilityLoginClassName</code>(<code>theme/header.variants.ts</code>)이 정합니다.
    </>,
]

const FLUID_ITEMS = [
    <>
        메인페이지(<code>MainPageLayout</code>)만 씁니다. 그 밖의 화면(서비스 소개 포함)은 기본 <code>grid</code>{' '}
        입니다.
    </>,
    '화면이 넓어지면 컨테이너가 최대 폭까지 늘고, 그 뒤로는 여백만 늘어납니다.',
    '메인 본문 · 푸터도 같은 컨테이너를 써서 정렬선이 맞습니다.',
    <>
        실제 배치는 <code>/corp/home</code> · <code>/org/home</code> 에서 확인합니다.
    </>,
]

const AUTH_ITEMS = [
    <>
        <code>sessionRemaining</code> 은 넘긴 문자열을 그대로 보여 줍니다. 시간 갱신은 서비스에서 합니다.
    </>,
    '시간연장 · 로그아웃은 확인 창까지만 있습니다. 실제 처리는 서비스에서 연결합니다.',
    <>
        기관 하위계정은 <code>isSubAccount</code> 를 켜고 <code>name</code> 에 담당자명을 넣습니다.
    </>,
    '이름이 길면 말줄임됩니다(계정 버튼 최대 184 · xl 128).',
    <>
        아바타 색은 회원 유형 배지와 같습니다 — 기업 <code>avatar</code> · 기관 <code>avatar-org</code>.
    </>,
]

const MATCH_NOTE_ITEMS = [
    '하위 항목이 현재 위치면 상위 메뉴도 함께 표시됩니다.',
    <>
        경로 앞의 <code>/corp</code> · <code>/org</code> 는 빼고 비교합니다.
        <br />
        토글을 바꿔도 알림마당처럼 기업 · 기관 공통 메뉴는 표시가 유지됩니다.
    </>,
    <>
        쿼리(<code>?model=…</code>)로만 구분되는 화면은 서로 구분하지 못합니다.
    </>,
]

const NAVIGATION_ITEMS = [
    <>
        생략하면 기본 메뉴(<code>DEFAULT_HEADER_NAVIGATION</code>, 원본 <code>constants/header-navigation.ts</code>)를
        씁니다.
    </>,
    <>
        하위 메뉴는 <code>items</code> 로 넘깁니다. GNB 메가 메뉴와 전체 메뉴에 함께 나옵니다.
    </>,
    <>
        로그인 전 토글은 화면 경로의 유형으로 시작합니다(<code>/org/…</code> 면 기관). 바꾼 선택은 URL 에 남지 않습니다.
    </>,
    <>
        토글을 바꾸면 푸터(사이트맵 · 정책 링크)도 함께 바뀝니다. <code>hooks/use-header-user-type</code> 이 연결해 넘길
        값이 없습니다.
    </>,
]

const A11Y_ITEMS = [
    <>
        <code>header</code> 요소이고 GNB 와 전체 메뉴는 이름이 있는 <code>nav</code> 입니다[6.4.2].
    </>,
    <>
        로고 이미지는 장식(<code>alt=&quot;&quot;</code>)이고, 로고 링크 · 테마 버튼 · 전체 메뉴 버튼에 접근성 이름이
        있습니다[5.1.1].
    </>,
    <>
        로고 아래 흐르는 문구는 화면 낭독기에 한 번만 읽히고(반복분은 <code>aria-hidden</code>), 동작 줄이기 설정이면
        흐르지 않고 한 번만 보입니다[6.3.1].
    </>,
    <>
        현재 위치 링크에는 <code>aria-current=&quot;page&quot;</code> 가 붙습니다[5.3.1].
    </>,
    <>전체 메뉴가 열리면 Tab 이 메뉴 안에서만 돌고, Esc 로 닫으면 메뉴 버튼으로 포커스가 돌아옵니다[8.2.1].</>,
    <>hover · 키보드 포커스는 Bold 로 보이고(점은 현재 위치에만), 키보드 포커스는 윤곽선(2px)도 그립니다[6.1.2].</>,
    <>키보드 포커스가 헤더 안에 있으면 스크롤해도 숨지 않습니다.</>,
    <>
        본문 바로가기는 레이아웃의 <code>SkipNav</code> 가 넣습니다.
        <br />
        Header 를 직접 넣는 화면은 <code>SkipNav</code> 도 함께 넣습니다[6.4.1].
    </>,
]

const HeaderGuidePage = () => (
    <GuidePageShell
        title="Header"
        description="로고 · GNB · 기업/기관 메뉴 · 테마 전환 · 전체 메뉴를 제공하는 공통 헤더입니다."
        related={[
            '/component-guide/sub-page-layout',
            '/component-guide/main-page-layout',
            '/component-guide/footer',
            '/component-guide/page-title-bar',
            '/component-guide/skip-nav',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    화면에서 Header 를 직접 넣지 않습니다. 레이아웃(<code>SubPageLayout</code> ·{' '}
                    <code>MainPageLayout</code>)이 넣어 줍니다.
                </>
            }
        >
            <GuideBulletList items={BASIC_ITEMS} />
            <HeaderDemo />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="높이" description="최소 높이만 둔 한 줄이고, 스크롤해도 높이는 그대로입니다.">
                    <Table caption="화면 폭별 Header 높이(px)" columns={HEIGHT_COLUMNS} rows={HEIGHT_ROWS} size="md" />
                    <GuideBulletList items={HEIGHT_ITEMS} />
                    <CodeBlock code={HEADER_OFFSET_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="헤더 줄 로그인 버튼">
                    <GuideBulletList items={LOGIN_BUTTON_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title='넓은 헤더 (layout="fluid")'
                    description="화면 폭별 기준 컨테이너입니다. 안쪽 폭 = min(화면 폭 − 좌우 여백 × 2, 최대 폭)."
                >
                    <Table
                        caption="화면 폭별 기준 컨테이너(px)"
                        columns={CONTAINER_COLUMNS}
                        rows={CONTAINER_ROWS}
                        size="md"
                    />
                    <GuideBulletList items={FLUID_ITEMS} />
                </GuideSubBlock>
                <GuideSubBlock
                    title="배치 (overlay)"
                    description={
                        <>
                            <code>overlay</code> 는 배치만 정하고, 레이아웃이 넣어 줍니다.
                            <br />
                            스크롤 동작(반투명 · 아래 선 · PC 숨김)은 둘이 같습니다.
                        </>
                    }
                >
                    <Table caption="레이아웃별 Header 배치" columns={LAYOUT_COLUMNS} rows={LAYOUT_ROWS} size="md" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="테마"
                    description={
                        <>
                            메인페이지 · 서비스 화면 모두 같은 Header 이고 테마에 따라 색만 바뀝니다. 테마 버튼(
                            <code>showThemeToggle</code>)은 두 레이아웃 모두 켭니다.
                            <br />
                            미리보기를 감싼 <code>.light</code> · <code>.dark</code> 는 가이드 전용입니다.
                        </>
                    }
                >
                    {THEME_CASES.map((themeCase) => (
                        <div key={themeCase.label} className="flex flex-col gap-3">
                            <div className="flex flex-col gap-1">
                                <h4 className="typo-body-l-bold text-foreground">{themeCase.label}</h4>
                                <p className="typo-body-l-regular text-label-foreground">{themeCase.desc}</p>
                            </div>
                            <div className={themeCase.theme}>
                                <HeaderDemo />
                            </div>
                        </div>
                    ))}
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="현재 위치"
                    description={
                        <>
                            지금 화면의 메뉴를 자동으로 강조합니다. 스타일은 따로 고치지 않습니다.
                            <br />
                            Tech-Index 를 현재 위치로 둔 예시입니다. GNB 는 xl(1280) 이상에서 &lsquo;기술평가&rsquo;에
                            마우스를 올려 확인합니다.
                        </>
                    }
                >
                    <Table caption="현재 위치 표시 방식" columns={INDICATOR_COLUMNS} rows={INDICATOR_ROWS} size="md" />
                    <HeaderDemo navigationByUserType={DEMO_ACTIVE_NAVIGATION} userType="corp" />
                    <div className="flex flex-col gap-2">
                        <h4 className="typo-body-l-bold text-foreground">전체 메뉴(☰) 열린 모습</h4>
                        <HeaderMenuPreview navigationByUserType={DEMO_ACTIVE_NAVIGATION} userType="corp" />
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="로그인 후"
                    description={
                        <>
                            <code>userType</code> 과 <code>user</code> 를 넘기면 메뉴가 그 유형으로 고정되고, 토글
                            자리에 계정 버튼이 나옵니다.
                            <br />
                            계정 버튼을 누르면 계정 메뉴가 펼쳐집니다. 기업 · 기관 · 하위 기관 순서입니다.
                        </>
                    }
                >
                    <GuideBulletList items={AUTH_ITEMS} />
                    <div className="flex flex-col gap-4">
                        <HeaderDemo navigationByUserType={DEMO_NAVIGATION} userType="corp" user={DEMO_USER} />
                        <HeaderDemo navigationByUserType={DEMO_NAVIGATION} userType="org" user={DEMO_ORG_USER} />
                        <HeaderDemo
                            navigationByUserType={DEMO_NAVIGATION}
                            userType="org"
                            user={DEMO_SUB_ACCOUNT_USER}
                        />
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="전체 메뉴(☰) 경우별 모습"
                    description="xl(1280) 미만의 전체 메뉴입니다. 미리보기는 모바일 모습이고, 로그인 전은 토글로 기업 ↔ 기관을 바꿔 볼 수 있습니다."
                >
                    <Table
                        caption="로그인 전 · 후 전체 메뉴 구성"
                        columns={MENU_PART_COLUMNS}
                        rows={MENU_PART_ROWS}
                        size="md"
                    />
                    <Table
                        caption="전체 메뉴 목록의 위계와 간격(px · 들여쓰기는 기업|기관 토글 왼쪽 끝 기준)"
                        columns={MENU_LEVEL_COLUMNS}
                        rows={MENU_LEVEL_ROWS}
                        size="md"
                    />
                    <div className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
                        {MENU_PREVIEW_CASES.map((menuCase) => (
                            <div key={menuCase.key} className="flex flex-col gap-3">
                                <h4 className="typo-body-l-bold text-foreground">{menuCase.label}</h4>
                                <HeaderMenuPreview userType={menuCase.userType} user={menuCase.user} />
                            </div>
                        ))}
                    </div>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description="현재 위치 표시 · 반응형 · 스크롤 동작 · 접근성은 Header 가 처리합니다. 서비스에서는 아래만 연결합니다."
        >
            <Table caption="서비스에서 연결할 것" columns={INTEGRATION_COLUMNS} rows={INTEGRATION_ROWS} size="md" />
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="기업 · 기관 메뉴"
                    description={
                        <>
                            <code>navigationByUserType</code> 에 기업(<code>corp</code>)과 기관(<code>org</code>)의
                            메뉴를 각각 넘깁니다.
                        </>
                    }
                >
                    <GuideBulletList items={NAVIGATION_ITEMS} />
                    <HeaderDemo navigationByUserType={DEMO_NAVIGATION} />
                    <CodeBlock code={NAVIGATION_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="현재 위치 경로"
                    description={
                        <>
                            대부분은 <code>href</code> 만으로 충분합니다. 아래 두 경우만 값을 더 적습니다.
                        </>
                    }
                >
                    <Table caption="현재 위치 경로 설정" columns={MATCH_COLUMNS} rows={MATCH_ROWS} size="md" />
                    <GuideBulletList items={MATCH_NOTE_ITEMS} />
                    <CodeBlock code={ACTIVE_NAVIGATION_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="로그인 정보">
                    <CodeBlock code={AUTHENTICATED_USAGE_CODE} language="tsx" copyLabel="복사" />
                    <CodeBlock code={SUB_PAGE_LAYOUT_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="컴포넌트 선택"
            description="Header 는 레이아웃이 감싸 줍니다. 화면 유형에 맞는 레이아웃을 고릅니다."
        >
            <LayoutChoiceTable />
        </GuideSection>

        <GuideSection
            name="접근성"
            description="아래는 컴포넌트가 처리합니다. 사용처에서 추가할 것은 없습니다(본문 바로가기 제외)."
        >
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS} caption="Header · HeaderMenuPreview · HeaderNavLink · HeaderUser Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default HeaderGuidePage
