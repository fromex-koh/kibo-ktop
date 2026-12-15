import {cn} from '@/lib/utils'
import {buttonVariants} from '@/components/theme/button.variants'
import {wideGridClassName} from '@/components/theme/page-layout.variants'

// 헤더 우측 아이콘 버튼(테마 전환·전체 메뉴) — 24px 아이콘만 두고 배경·패딩·호버 면은 만들지 않는다.
// 이 규칙(배경 없음 · 상자 = 아이콘 크기 · hover 는 아이콘 색만)은 Button 의 plain variant 가 공통으로
// 관리한다. hover 색은 모노톤 시맨틱 icon-interactive-hover(라이트 gray.300 · 다크 gray.200)다.
//
// 눌리는 범위는 보이는 24px 상자 그대로다. 최소 타깃 크기 수치는 강제하지 않으며, 인접 버튼끼리
// 겹치지 않도록 간격만 확보한다(아래 group 의 gap-3). [KWCAG 6.1.3]
export const headerIconButtonClassName = cn(buttonVariants({variant: 'plain', size: 'icon-md'}))

// 메인 줄 오른쪽 묶음 — [기업|기관 토글] [테마] [로그인 · 계정 알약] [전체 메뉴]. 간격 12(gap-3)는 인접 컨트롤이 겹치지 않는 간격이다.
// 전경색을 그룹에 명시해 가이드의 .light/.dark 강제 테마 안에서도 아이콘 대비를 유지한다.
export const headerIconGroupClassName = 'text-foreground ml-auto flex shrink-0 items-center gap-3'

// 헤더 높이 — 한 줄(로고 · GNB · 컨트롤). 줄 높이는 최소 높이만 두고 내용이 더 크면 늘어난다.
// 바뀌면 globals.css 의 --spacing-site-header(헤더 아래에 붙는 요소 · 스크롤 여백이 쓰는 값)도 함께 고친다.
//   mobile 56 · md 이상 64(GNB 항목 min-h-16 — 줄 높이를 꽉 채워 메가 메뉴까지 hover 가 끊기지 않는다)
// 예전 유틸 줄(로그인 · 가격정책 · 이용안내 · 기술보증기금)은 없앴다 — 로그인 · 계정은 오른쪽 컨트롤 묶음, 나머지는 알림마당 메뉴.
// 계정 링크(로그인 후 이름 버튼 펼침 메뉴 안의 로그아웃 등)는 Button text 모양 위에 덧붙인다.
// 마우스 · 키보드 포커스 때 글자가 보조색(label-foreground)에서 기본색으로 0.2초에 진해지고 글자 아래 밑줄이 생긴다
// (색만으로 구분하지 않음[5.3.1]).
export const headerUtilityLinkClassName =
    'tracking-control-label font-medium decoration-1 underline-offset-4 transition-colors duration-200 motion-reduce:transition-none interactive:hover:text-foreground interactive:hover:underline focus-visible:text-foreground focus-visible:underline'
// 로그인 전 '로그인' 버튼 — 둥근 네모(모서리 12) · 반투명 회색 면. 높이 36 · 좌우 12 · 글자 14 Medium.
// 면 색은 styles/header-login.css 의 변수 — 라이트 검정 5% · hover / 키보드 포커스 9% · 누름 13%, 다크 panel-inset(gray.700) · gray.600 · 더 밝게.
// 0.2초에 바뀌고 동작 줄이기면 바로 바뀐다. 키보드 포커스는 면과 함께 Button 기본 윤곽(2px ring · 간격 2)도 그린다[6.1.2].
// [SC-01] 예외: bg-(--header-login-*) 는 상태별 색을 담은 CSS 변수(다크에서 값이 바뀐다)라 토큰 유틸로 쓸 수 없다.
// PROJECT-STYLE: Button ghost 는 투명 면 · hover bg-accent · 모서리 rounded-lg 지만, 헤더 오른쪽 컨트롤로 면이 보여야 해서
// 반투명 면 · rounded-md 를 쓰고, hover · 포커스 · 누름 면을 따로 둔다.
export const headerUtilityLoginClassName =
    'header-login tracking-control-label text-label-foreground h-9 min-w-0 rounded-md bg-(--header-login-rest) px-3 font-medium transition-colors duration-200 motion-reduce:transition-none interactive:hover:bg-(--header-login-on) focus-visible:bg-(--header-login-on) interactive:active:bg-(--header-login-press)'
// 로그인 후 계정 버튼(md 이상) — [아바타 28 · 이름 14 · ▾ 16] 알약(높이 36). 누르면 계정 메뉴가 펼쳐진다.
// 글자는 GNB 메뉴(16)보다 한 단계 작게 — 메뉴가 주인공이고 계정은 보조 영역이다.
// 면은 계정 메뉴 안 카드와 같은 panel-inset(라이트 gray.50 · 다크 gray.700) — 헤더 흰 면 위에 아주 옅은 회색 알약으로 얹힌다.
// hover 때 바깥 2px 회색 테(간격 2), 펼침 때 같은 자리에 파란 테로 열린 상태를 보인다(▾ 가 ▴ 로 뒤집혀 색만으로 구분하지 않는다[5.3.1]).
export const headerAccountButtonClassName =
    'group/account text-foreground bg-panel-inset focus-visible:outline-ring ring-offset-background flex h-9 min-w-0 items-center gap-2 rounded-full py-1 pr-2 pl-1 transition-shadow duration-200 motion-reduce:transition-none interactive:hover:ring-subtle-2 interactive:hover:ring-2 interactive:hover:ring-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 data-[state=open]:ring-primary data-[state=open]:ring-2 data-[state=open]:ring-offset-2'
// 알약 안 이름 — 폭 184 를 넘으면 말줄임(전체 이름은 버튼 이름 · 펼친 메뉴에 있다).
// 반응형: md~xl(GNB 가 전체 메뉴 안에 있어 헤더 줄이 비어 있다)은 이름 칸 184,
//   xl 이상은 GNB 가 펼쳐져 콘텐츠 폭 1200 안에 남는 자리가 약 229px(기관 · 메뉴 7개 기준)이라 이름 칸을 128 로 줄인다
//   (알약 200). GNB 메뉴를 늘리면 1280 폭에서 헤더가 넘치지 않는지 다시 확인한다.
export const headerAccountButtonNameClassName = 'typo-body-l-medium max-w-46 min-w-0 truncate xl:max-w-32'
export const headerAccountButtonChevronClassName =
    'size-icon-sm shrink-0 transition-transform duration-200 motion-reduce:transition-none group-data-[state=open]/account:rotate-180'
// 아바타 — 사람 아이콘을 담은 원. 색은 회원 유형 배지와 같다 — 기업 파랑(avatar = 기업 배지 info) · 기관 보라(avatar-org = 기관 배지 purple-600).
//   아이콘은 라이트 흰 · 다크 짙은 색(배지 글자색과 같음).
//   sm 28 · 아이콘 16(헤더 알약) / lg 40 · 아이콘 20(계정 메뉴 머리)
export const HEADER_ACCOUNT_AVATAR_SIZE_CLASS_NAME = {
    sm: 'size-7 [&_svg]:size-icon-sm',
    lg: 'size-10 [&_svg]:size-icon-md',
} as const
export const headerAccountAvatarClassName = 'inline-grid shrink-0 place-items-center rounded-full'
export const HEADER_ACCOUNT_AVATAR_TONE_CLASS_NAME = {
    corp: 'bg-avatar text-avatar-foreground',
    org: 'bg-avatar-org text-avatar-org-foreground',
} as const
// 계정 메뉴(펼침) — 폭 288 · 안쪽 8 · 둥근 16. 위계: ① 머리(누구인지) > ② 남은 시간 카드(지금 할 일) > ③ 메뉴(이동 · 끝내기).
// 면은 popover(다크에서 헤더 면보다 한 단계 밝다) + 옅은 경계선 · 아래로 떨어지는 그림자(shadow-popover)로 헤더 · 페이지 바탕과 구분한다.
// 층은 헤더와 같은 z-header[CD-002] — 셸 기본 z-50 이면 헤더 아래로 숨는다. 본문 끝(Portal)에 붙어 헤더보다 위에 그려지고,
// 안에서 여는 로그아웃 · 연장 확인 창(z-modal)보다는 아래라 창이 패널을 덮는다.
// 패널 자체가 포커스를 받으므로(열 때) 패널 테두리에 포커스 윤곽은 그리지 않는다 — 키보드 사용자는 바로 Tab 으로 안쪽 버튼에 간다.
// PROJECT-STYLE: 셸 기본은 ring-1 ring-foreground/10 · shadow-md 지만, 헤더 면과 구분되도록 경계선(border-subtle-3) · shadow-popover 를 쓴다.
export const headerAccountMenuClassName =
    'bg-popover text-popover-foreground border-subtle-3 shadow-popover z-header w-72 gap-0 rounded-lg border p-2 ring-0 outline-none'
// 패널 안쪽 묶음 — 헤더 계정 메뉴(md 이상).
//   머리(안쪽 12) 바로 아래 남은 시간 카드, 카드와 메뉴 사이 6.
export const headerAccountPanelClassName = 'flex flex-col'
// ① 머리 — 아바타(40)는 이름 · 아이디 · 회원 유형 묶음의 세로 가운데에 맞춘다. 안쪽 여백 12 는 메뉴 글자 시작선(12)과 맞춘다.
export const headerAccountMenuHeadClassName = 'flex items-center gap-3 p-3'
// 이름 — 16 Bold. 법인 표기 '(주)' 를 붙여 쓰고, 패널 끝에 닿을 때만 글자 단위로 줄바꿈한다(긴 이름도 전부 보인다).
export const headerAccountMenuNameClassName = 'typo-body-xl-bold text-popover-foreground break-all'
// 이름 아래 보조 줄 — 아이디(13 Regular)와 회원 유형(14 Medium)을 한 줄씩, 보조색으로 이름보다 한 단계 낮게 둔다.
export const headerAccountMenuIdClassName = 'typo-body-m-regular text-menu-overlay-foreground-subtle break-all'
export const headerAccountMenuMetaClassName = 'typo-body-l-medium text-menu-overlay-foreground-subtle break-all'
// ② 남은 시간 카드 — 옅은 면(panel-inset: 라이트 gray.50 · 다크 gray.700) · 둥근 12 · 안쪽 12. 이름표(14 · 보조색) 아래 [⏱ 남은 시간(16 Bold · 주색)] [시간연장].
//   남은 시간은 16 Bold 라 큰 글자가 아니다(4.5:1 필요) — primary(blue.500)는 카드 면 위 4.15 로 모자라 primary-strong(blue.600)을 쓴다.
//   대비(라이트 / 다크): 이름표 6.00 / 6.30 · 남은 시간 4.69 / 6.68[5.3.3].
//   muted(gray.100)는 흰 패널 위에서 무거워 쓰지 않는다.
export const headerAccountMenuSessionClassName = 'bg-panel-inset mx-1 mb-1.5 flex flex-col gap-1 rounded-md p-3'
export const headerAccountMenuSessionLabelClassName = 'typo-body-l-regular text-menu-overlay-foreground-subtle'
export const headerAccountMenuSessionTimeClassName =
    'typo-body-xl-bold text-primary-strong flex items-center gap-1.5 tabular-nums [&_svg]:size-icon-sm'
// 시간연장 — 흰 알약(높이 32 · 좌우 12 · 13 Bold). Button outline xs 위에 덧붙인다.
// PROJECT-STYLE: Button outline xs 는 14 Medium · 바탕 bg-background · 모서리 rounded-2xs · hover bg-accent 지만,
// 남은 시간 카드(panel-inset) 위에 얹는 알약이라 패널 면(popover)을 채우고 rounded-full · 13 Bold 를 쓴다.
// hover 는 면을 그대로 두고 테두리만 진하게(foreground-subtle) 한다.
//   테두리는 panel-inset-border(라이트 gray.200 · 다크 gray.300) — 라이트는 흰 면 · 글자로 버튼이 드러나 옅은 테두리로 둔다.
//   높이 30 은 4 배수 스케일에 없어 가장 가까운 control-h-xs(32)를 쓴다.
export const headerAccountMenuExtendClassName =
    'typo-body-m-bold border-panel-inset-border bg-popover interactive:hover:bg-popover interactive:hover:border-foreground-subtle min-w-0 shrink-0 rounded-full transition-colors duration-200 motion-reduce:transition-none'
// ③ 메뉴(마이페이지 · 로그아웃) — 두 줄 모두 같은 모양: 15 SemiBold · 기본색 · 높이 44 · hover · 키보드 포커스 때 옅은 면.
//   hover 면은 전체 메뉴 줄과 같은 accent(라이트 gray.100 · 다크 gray.700) — 계정 메뉴 · 전체 메뉴의 hover 면을 한 색으로 맞춘다.
//   좌우 12 로 머리 글자 시작선과 맞춘다. 마이페이지만 오른쪽 › (다른 화면으로 이동), 로그아웃은 확인 창을 여는 버튼이라 아이콘이 없다.
//   로그아웃만 글자를 보조색(menu-overlay-foreground-subtle — 라이트 gray.500 · 다크 gray.200)으로 한 단계 낮추고, hover · 포커스 때 기본색으로 진해진다.
//   대비: 라이트 흰 패널 6.55 · hover 면(gray.100) 5.34 / 다크 패널(gray.800) 7.46 · hover 면(gray.700) 6.30[5.3.3].
export const headerAccountMenuItemClassName =
    'typo-button-m-semibold text-popover-foreground focus-visible:outline-ring flex h-11 w-full items-center justify-between rounded-md px-3 text-left transition-colors duration-200 motion-reduce:transition-none interactive:hover:bg-accent focus-visible:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2'
export const headerAccountMenuLogoutClassName =
    'text-menu-overlay-foreground-subtle interactive:hover:text-popover-foreground focus-visible:text-popover-foreground'
// 전체 메뉴 맨 위 로그인 정보(로그인 후 · 전체 메뉴를 여는 모든 폭) — 두 줄, 줄 사이 8, 아래 메뉴와는 목록 간격(20).
//   ① [회원 유형 배지] 이름 님 — 14 Medium · 기본 전경색. 마이페이지로 가는 링크라 hover 때 이름에 밑줄.
//      이름은 최대 180 에서 말줄임(배지 · 님은 줄지 않는다). 배지와 이름 사이 8 은 배지(UserTypeBadge)의 mr-2.
//   ② [⏱ 남은 시간] 연장 — 14 Medium · 시계 16. [연장] 은 14 Regular · 라벨색 · 밑줄 글자 버튼(남은 시간과 8).
//   포커스는 프로젝트 공통 윤곽(outline-ring · 2 · 2)을 글자 상자에 그린다[6.1.2].
export const headerDrawerUserClassName = 'flex flex-col items-start gap-2'
export const headerDrawerUserLinkClassName =
    'group/drawer-user typo-body-l-medium text-menu-overlay-foreground outline-ring rounded-2xs flex max-w-full min-w-0 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid'
export const headerDrawerUserNameClassName =
    'max-w-45 min-w-0 truncate underline-offset-2 group-hover/drawer-user:underline group-focus-visible/drawer-user:underline'
export const headerDrawerUserSuffixClassName = 'ms-1 shrink-0'
export const headerDrawerUserTimeClassName =
    'typo-body-l-medium text-menu-overlay-foreground flex items-center gap-1 tabular-nums [&_svg]:size-icon-sm'
export const headerDrawerUserExtendClassName =
    'typo-body-l-regular text-label-foreground outline-ring rounded-2xs ms-1 underline underline-offset-2 transition-colors duration-200 motion-reduce:transition-none interactive:hover:text-menu-overlay-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid'
// 모바일은 로고 · 오른쪽 묶음 사이를 12 로 좁힌다(로그인 버튼은 md 미만에서 전체 메뉴 맨 아래로 간다).
export const headerMainRowClassName = 'flex min-h-14 items-center gap-3 md:min-h-16 md:gap-8'

// GNB 크기 — 콘텐츠 폭 1200(xl) 안에 메뉴가 가장 많은 경우(기관 로그인: 8개)도 로고 · GNB · 테마 버튼이 한 줄에
// 들어오게 맞춘 값이다: 글자 16 · Medium · 메뉴 간격 24 · 메뉴마다 현재 위치 점 자리 10(글자 사이 34) · 로고 120. 1280 · 기관 7개에서 테마 버튼까지 약 82px 남는다 — 메뉴를 늘리면 다시 계산한다.
export const headerNavTextClassName = 'typo-body-xl-medium'
// relative — 기업 ↔ 기관 전환 때 빠지는 항목을 원래 자리에 떼어 두는 기준(useListSwapMotion).
export const headerNavListClassName = 'group/gnb relative h-full gap-6'

// GNB 항목 강조(toss.im 헤더와 같은 방식) — 한 메뉴에 마우스를 올리거나 키보드 포커스가 가면(또는 그 메뉴의
// 메가 메뉴가 열려 있으면) 그 메뉴만 그대로 두고 나머지 메뉴는 투명도 50% 로 흐린다.
// 투명도는 0.2초에 걸쳐 바뀌고, 동작 줄이기 설정이면 바로 바뀐다[6.3.1].
//   · 조건은 목록(group/gnb)이 '마우스가 올라간 · 포커스된 · 열린' 항목을 품고 있는지(:has)로 본다 — 스크립트 없이 CSS 만으로.
//   · 메가 메뉴 안 링크에 마우스가 있어도 목록 안이라 강조가 유지된다(열린 메뉴는 data-state=open 으로 또렷하게 남는다).
//   · 흐린 메뉴도 글자 대비는 낮아지지만 잠깐 보이는 상태 표시라 상시 본문 대비 기준과는 다르게 본다(마우스를 떼면 원래대로).
// [SC-01] 예외: group-has-[…] · not-data-[state=open] 은 상태를 고르는 선택자 변형이고 값(arbitrary value)이 아니다.
// 굵기 · 현재 위치 점은 글자 span(headerNavLabelClassName)이 맡는다.
export const headerNavItemClassName =
    'transition-opacity duration-200 motion-reduce:transition-none group-has-[:is(a:hover,button:hover,a:focus-visible,button:focus-visible,[data-state=open])]/gnb:not-hover:not-focus-visible:not-data-[state=open]:opacity-50'
// 로고(K 심볼 + K-TechON 글자 한 장) — 높이를 고정하고 폭은 비율대로 따라간다: 모든 화면 20(폭 약 123).
// 글자가 그림 높이를 거의 다 채우는 로고라 24 로 키우면 GNB 글자(16)보다 무거워 보여 20 으로 맞춘다.
// 아래 안내 띠를 더해도 묶음이 헤더 줄 안에 들어가 헤더 높이(--spacing-site-header)는 그대로다.
// 폭이 너무 넓으면 최대 폭(180)에서 멈추고 그 안에서 비율대로 줄어든다(왼쪽 정렬).
// 로고 + 아래 안내 문구 묶음 — 헤더 격자 칸(왼쪽 정렬). 마우스를 올리거나 안에 포커스가 있으면 안내 띠가 멈춘다(group/logo).
export const headerLogoBlockClassName = 'group/logo flex w-fit shrink-0 justify-self-start'
// 로고 링크 — 로고 그림과 아래 안내 띠를 한 링크로 묶는다(누르는 자리 · 포커스 테두리가 둘을 함께 감싼다).
//   폭은 로고가 정하고(w-fit), 안내 띠는 그 폭 안에서만 흐른다. 프로젝트 공통 포커스[6.1.2].
export const headerLogoLinkClassName =
    'outline-ring rounded-2xs flex w-fit shrink-0 flex-col gap-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid'
// 링크가 없을 때(logoHref 없음) — 같은 배치, 포커스 없음.
export const headerLogoStaticClassName = 'flex w-fit shrink-0 flex-col gap-0.5'
export const headerLogoImageClassName = 'h-5 w-auto max-w-45 shrink-0 object-contain object-left'
// 로고 아래 안내 띠('K-TOP의 새로운 이름') — 로고보다 한 단계 작은 글자(micro 11)가 왼쪽으로 끊김 없이 흐른다.
//   w-0 min-w-full: 띠 글자 길이가 묶음 폭을 늘리지 않고 로고 폭에 맞춰 잘린다.
//   양 끝 8% 는 흐려지며 사라진다(마스크). 움직임 줄이기면 멈춘 문구의 첫 글자가 흐려지지 않게 마스크를 뺀다.
//   태블릿 · 모바일(xl 미만)은 띠 칸을 글자 높이(14)로 줄여 가운데 맞춘다 — 줄 높이(16.5)만큼 떠 있던 로고 아래 틈이 줄어
//   로고와 문구가 한 덩어리로 보이고, 묶음(20 + 2 + 14 = 36)이 헤더(모바일 56 · 태블릿 64) 위아래 여백 안에 고르게 앉는다. PC 는 그대로.
export const headerLogoNoticeClassName =
    'text-foreground-subtle w-0 min-w-full overflow-hidden mask-x-from-92% mask-x-to-100% motion-reduce:mask-none max-xl:flex max-xl:h-3.5 max-xl:items-center'
// 흐르는 줄 — 같은 문구 묶음을 두 벌 이어 붙여 -50% 이동(animate-marquee-notice).
//   로고 묶음에 마우스를 올리거나 포커스가 가면 멈춘다(group/logo — 로고 위에 올려도 멈춘다)[6.2.2].
//   움직임 줄이기면 흐르지 않고 첫 문구 한 번만 보인다(headerLogoNoticeRepeatClassName 이 숨는다).
export const headerLogoNoticeTrackClassName =
    'motion-safe:animate-marquee-notice flex w-max group-hover/logo:[animation-play-state:paused] group-focus-within/logo:[animation-play-state:paused]'
export const headerLogoNoticeTextClassName = 'typo-micro-medium flex shrink-0 items-center whitespace-nowrap'
// 문구 사이 점(·) — 흐르는 동안 앞뒤 문장이 붙어 읽히지 않게 나눈다.
// 글자와 같은 색(foreground-subtle)을 쓴다 — 투명도를 낮추면 점도 글자로 검사돼 명도 대비(4.5:1)에 걸린다[5.3.3].
export const headerLogoNoticeDividerClassName = 'px-2'
// 첫 문구 외 반복분 · 점 — 움직임 줄이기면 숨어 문구 한 번만 보인다.
export const headerLogoNoticeRepeatClassName = 'motion-reduce:hidden'

// 헤더 안쪽 폭(헤더 줄 · 전체 메뉴 본문이 같은 값을 써서 정렬선이 맞는다).
//   · grid(기본 · 서비스 화면): 본문과 같은 grid-layout — 모바일 100% · md 792 · xl 1200.
//   · fluid(메인페이지 · 서비스 소개): 데스크톱(lg 1024 이상) 기준 컨테이너 — 최대 1200 · 2xl 1600(theme/page-layout 의 넓은 그리드).
//     메인 홈 본문도 같은 넓은 그리드를 써서 정렬선이 맞는다. 전체 메뉴 본문은 body 로 빠져(portal) 변수를 물려받지 못하므로
//     헤더가 이 값을 직접 넘긴다.
export const HEADER_LAYOUT_CLASS_NAME = {
    grid: 'grid-layout',
    fluid: cn('grid-layout', wideGridClassName),
}
export type HeaderLayout = keyof typeof HEADER_LAYOUT_CLASS_NAME
// 헤더 한 줄의 배치 — 두 레이아웃 모두 GNB 가 보이는 xl 부터 3칸 격자 [로고 | GNB | 유틸] — 왼쪽 로고 · 가운데 GNB · 오른쪽 유틸.
//   · 기준 컨테이너(grid: 1200 · fluid: 1280 ~ 1535 는 1200 · 2xl 은 최대 1600) 안에서 배치하며 여백은 줄이지 않는다.
//   · 로고 칸 · 유틸 칸이 같은 비율(1fr)이라 GNB 묶음이 컨테이너 정가운데에 선다(칸 사이 32 = 줄 gap-8).
//   · 메뉴가 가장 많은 경우(기관 로그인 후 7개 · 계정 버튼)도 1280 에서 로고와 GNB 사이가 32 로 남는다(2026-12 측정).
//     메뉴 · 간격 · 계정 버튼 폭을 늘리면 1280 에서 다시 확인한다.
//   · xl 미만은 GNB 가 전체 메뉴(☰) 안에 있어 flex 로 로고 왼쪽 · 버튼 묶음 오른쪽 끝(ml-auto)에 둔다.
// [SC-01] 예외: 비대칭 내용을 가운데 정렬하는 구조적 grid template 이라 기본 grid-cols-* 로 표현할 수 없다.
const HEADER_MAIN_ROW_CENTERED_CLASS_NAME =
    'xl:grid xl:grid-cols-[minmax(max-content,1fr)_max-content_minmax(max-content,1fr)]'
export const HEADER_MAIN_ROW_LAYOUT_CLASS_NAME = {
    grid: HEADER_MAIN_ROW_CENTERED_CLASS_NAME,
    fluid: HEADER_MAIN_ROW_CENTERED_CLASS_NAME,
} satisfies Record<HeaderLayout, string>
// GNB 메뉴 사이 간격 — 두 레이아웃 모두 headerNavListClassName 의 24(+ 메뉴마다 점 자리 10)를 그대로 쓴다.
export const HEADER_NAV_LIST_LAYOUT_CLASS_NAME = {
    grid: '',
    fluid: '',
} satisfies Record<HeaderLayout, string>

// 헤더 면 — 헤더 맨 뒤에 깔리는 별도 층이다. 면을 header 자체에 두지 않는 이유: header 에 backdrop-filter 를
// 걸면 그 안의 메가 메뉴(헤더 아래로 펼쳐지는 패널)가 header 를 '배경 기준'으로 삼아 페이지를 흐리게
// 비추지 못한다. 형제 층으로 빼면 헤더와 패널이 각자 페이지를 비춘다.
//   · 색: 메가 메뉴 · 전체 메뉴와 같은 메뉴 면(menu-overlay)이다. 메인페이지 · 서비스 화면 구분 없이 한 벌이다.
//   · 스크롤로 맨 위를 벗어나면(header[data-stuck]): 반투명 + 흐림 — 뒤 내용이 비쳐 덮는 느낌이 없다.
//     아래에 옅은 선(header-border)을 그어 본문과 가른다. 다만 메인 홈 첫 장면에서 영상 카드가 헤더 아래에 붙어
//     모서리가 바뀌는 동안(header[data-hero-attached] — main-home-hero 가 붙인다)과 메가 메뉴가 열린 동안은 선을 두지 않는다.
//     선은 면과 함께 0.3초 색 전환으로 나타난다.
//   · 메가 메뉴가 열린 동안은 반투명을 풀어 아래 패널과 한 면으로 잇는다.
//   · 메인 홈(페이지에 [data-main-home-hero] — custom/main-home-hero)에서만 면 색을 메인 홈 바탕(main-feature-page)으로 바꿔
//     첫 화면 영상 카드 둘레와 한 면으로 잇는다. 메가 메뉴가 열린 동안은 패널과 같은 메뉴 면으로 돌아간다. 다른 화면은 그대로다.
//   · 높이: 헤더 아래 끝에서 위로 h-screen 만큼 깐다.
//     iOS Safari 는 상태 표시줄 · 주소창 뒤(화면 위 바깥)에도 페이지를 그려, 면이 헤더 높이뿐이면 그 자리에 본문이 비친다.
//     가이드 미리보기 헤더(data-site-header 없음)는 헤더 높이 그대로다.
//   · 전체 메뉴(☰)가 열리면: 헤더 줄에서 비켜 그 위(bottom-full)만 메뉴 면(menu-overlay 90% · blur-lg)으로 덮는다.
//     헤더 줄은 메뉴 면이 덮으므로 띠가 생기지 않는다. 메인 홈 바탕색 · 밤 구간 면 · 아래 선은 이때 쓰지 않는다.
//     페이드 없이 바로 바뀐다(열 때 0.2초 뒤 · 닫을 때 즉시). 두 면이 함께 반투명하면 헤더 줄에 본문 글자가 비친다.
export const headerSurfaceClassName =
    'bg-menu-overlay [:root:has([data-main-home-hero])_:not(:has([data-slot=navigation-menu-content][data-state=open])):not(:has([data-header-menu-trigger][aria-expanded=true]))>&]:[--ds-menu-overlay:var(--ds-main-feature-page)] pointer-events-none absolute inset-0 in-data-site-header:top-auto in-data-site-header:h-screen border-b border-transparent in-[[data-stuck]:not([data-hero-attached]):not(:has([data-slot=navigation-menu-content][data-state=open])):not(:has([data-header-menu-trigger][aria-expanded=true]))]:border-header-border transition-colors duration-300 ease-out motion-reduce:transition-none in-data-stuck:bg-menu-overlay/75 in-data-stuck:backdrop-blur-lg in-[:has([data-slot=navigation-menu-content][data-state=open])]:bg-menu-overlay in-[:has([data-slot=navigation-menu-content][data-state=open])]:backdrop-blur-none in-[:has([data-header-menu-trigger][aria-expanded=true])]:bottom-full in-[:has([data-header-menu-trigger][aria-expanded=true])]:bg-menu-overlay/90 in-[:has([data-header-menu-trigger][aria-expanded=true])]:backdrop-blur-lg in-[:has([data-header-menu-trigger][aria-expanded=true])]:transition-[bottom] in-[:has([data-header-menu-trigger][aria-expanded=true])]:duration-0 in-[:has([data-header-menu-trigger][aria-expanded=true])]:delay-200'

// PROJECT-STYLE: GNB 하위 메뉴 = 헤더 아래 화면 폭 전체의 메가 메뉴 패널(toss.im 방식). 바닐라의 작은 팝오버
// (rounded · shadow · ring · zoom-in-95)를 셸과 같은 접두사(group-data-[viewport=false])로 덮는다.
//   · 자리: md:fixed + top-full — header 에 늘 걸린 translate 가 fixed 의 기준을 header 로 바꿔 '헤더 아래 끝'이 된다.
//   · 면(::before): 헤더와 같은 메뉴 면(menu-overlay). 패널보다 200 더 내려가 58% 지점부터 흐려져 바닥 경계선이 없다
//     (셸의 overflow-hidden 은 풀어 둔다).
//   · 처음 열 때: 면만 0.3초(ease-menu) 페이드, 항목은 headerNavDropdownRevealClassName 이 차례로 띄운다
//     (패널째 페이드하면 항목 연출이 뭉개져 패널 등장 투명도는 1). 닫을 때는 패널째 0.3초 흐려진다.
//   · 메뉴 사이를 옮길 때(Radix data-motion: 새 패널 from-* · 이전 패널 to-*): 새 면은 바로 보이고 이전 패널은 바로
//     걷힌다 — 겹쳐 흐려지는 동안 면이 비쳐 헤더 끝선이 보이던 것을 막는다.
//   · 안쪽 왼쪽 여백 = GNB 첫 글자 위치(--header-nav-x, Header 가 잰다).
//   · 마지막 세 줄: 셸이 패널 안 링크에 건 focus:outline-none 을 되살린다[6.1.2].
// [SC-01] 예외: tw-animate 의 opacity · translate · scale 변수를 직접 1 · 0 · 1 로 둔다(fade-in-* 유틸로는 덮이지 않는다).
export const headerNavDropdownClassName =
    'inset-x-0 p-0 md:fixed md:w-full group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:mt-0 group-data-[viewport=false]/navigation-menu:overflow-visible group-data-[viewport=false]/navigation-menu:rounded-none group-data-[viewport=false]/navigation-menu:bg-transparent group-data-[viewport=false]/navigation-menu:text-menu-overlay-foreground group-data-[viewport=false]/navigation-menu:shadow-none group-data-[viewport=false]/navigation-menu:ring-0 group-data-[viewport=false]/navigation-menu:duration-300 ease-menu before:bg-menu-overlay before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-bottom-60 before:mask-menu-fade before:duration-300 before:ease-menu motion-safe:data-open:not-data-[motion]:before:animate-in motion-safe:data-open:not-data-[motion]:before:fade-in group-data-[viewport=false]/navigation-menu:data-[motion^=to-]:duration-0 data-[motion^=from-]:[--tw-enter-opacity:1] data-[motion^=from-]:[--tw-enter-translate-x:0] data-[motion^=to-]:[--tw-exit-translate-x:0] group-data-[viewport=false]/navigation-menu:data-open:[--tw-enter-opacity:1] group-data-[viewport=false]/navigation-menu:data-open:[--tw-enter-scale:1] group-data-[viewport=false]/navigation-menu:data-closed:[--tw-exit-scale:1] **:data-[slot=navigation-menu-link]:focus-visible:outline-2 **:data-[slot=navigation-menu-link]:focus-visible:outline-offset-2 **:data-[slot=navigation-menu-link]:focus-visible:outline-solid'

// 메가 메뉴 안쪽 — 묶음(평가모형 · 평가결과 등)이 가로로 늘어서는 열이다(열 사이 64 · 줄 사이 24). 위 28 · 아래 72.
// relative — 절대 위치인 면(::before)보다 나중에 그려져 글자가 면 위에 온다(z-index 없이 그리는 순서로).
// [SC-01] 예외: pl-(--header-nav-x) 는 Header 가 실행 중에 재서 넣는 값이라 토큰으로 바꿀 수 없다.
// 현재 위치 항목은 Bold + 글자 왼쪽 점(headerNavDropdownItemClassName) — 색만으로 구분하지 않는다[5.3.1].
// 항목 굵기(SemiBold · 현재 위치 Bold)와 현재 위치 색도 여기서 자식 선택자로 준다 — typo-* 가 tokens.css 에서 font-* 보다 뒤에 선언돼
// 같은 요소에 font-semibold 를 붙이면 typo 의 Medium 이 이긴다. 부모 클래스가 붙은 선택자라 특정도가 높다.
export const headerNavDropdownInnerClassName =
    'relative flex flex-wrap gap-x-16 gap-y-6 pt-7 pb-18 pl-(--header-nav-x) [&:has([data-slot=navigation-menu-link]:is(:hover,:focus-visible))_[data-slot=navigation-menu-link]:not(:hover,:focus-visible)]:opacity-45 **:data-[slot=navigation-menu-link]:font-semibold **:data-[slot=navigation-menu-link]:aria-[current=page]:font-bold'
// 묶음 한 열 — 항목이 세로로 쌓이고(줄 간격 44 = 항목 높이 40 + 4), 열 최소 폭 160.
// ps-2.5 — GNB 와 같은 점 자리(10). 묶음 이름 · 항목 글자가 GNB 메뉴 글자 선에, 현재 위치 점은 GNB 점 선(--header-nav-x)에 놓인다.
export const headerNavDropdownGroupClassName = 'flex min-w-40 flex-col items-start gap-1 ps-2.5'
// 묶음 이름 — 14 · Medium · 보조색, 첫 항목과 12 띄운다. 이름은 보조기기에 group 의 이름(aria-label)으로 한 번만 전달한다.
// 투명도(75%)는 주지 않는다 — 보조색에 더 겹치면 글자 대비가 4.5:1 아래로 떨어진다[5.3.3].
export const headerNavDropdownGroupTitleClassName = 'typo-body-l-medium text-menu-overlay-foreground-subtle pb-2'

// 메가 메뉴 항목 — 16px SemiBold · 기본 전경색 · 평소 투명도 90%.
// 현재 위치는 Bold(headerNavDropdownInnerClassName) + 글자 왼쪽 6px 의 4px 점(GNB 와 같은 header-nav-indicator) · 투명도 100%.
// hover · 키보드 포커스: 그 항목만 100% 로 또렷해지고, 마우스나 키보드 포커스가 패널 안 항목에 있으면 나머지 항목은 45% 로 흐려진다
//   (headerNavDropdownInnerClassName) — 굵기 · 색은 그대로. 0.15초, 동작 줄이기 설정이면 바로 바뀐다[6.3.1].
// 셸이 거는 hover · focus · 현재 위치 면(bg-muted)은 같은 조건으로 투명하게 덮는다(in-data-[slot=…] 모서리 규칙도 같은 조건).
// 좌우 12 여백 + 왼쪽 -12 는 포커스 링이 글자를 감쌀 자리다 — 글자 선은 묶음 이름과 맞는다.
// outline-ring 은 평상시에도 지정한다 — outline-color 기본값이 currentColor 라 포커스 순간 글자색에서
// 링 색으로 번지듯 전환된다(button.variants 와 같은 이유).
export const headerNavDropdownItemClassName =
    'typo-body-xl-medium text-menu-overlay-foreground outline-ring relative w-fit opacity-90 before:bg-header-nav-indicator before:absolute before:top-1/2 before:size-1 before:-translate-y-1/2 before:rounded-full before:opacity-0 before:scale-0 before:transition before:duration-200 before:ease-out motion-reduce:before:transition-none aria-[current=page]:before:opacity-100 aria-[current=page]:before:scale-100 before:left-0.5 in-data-[slot=navigation-menu-content]:rounded-sm -ml-3 px-3 py-2 outline-none transition-opacity duration-150 ease-out motion-reduce:transition-none aria-[current=page]:opacity-100 interactive:hover:opacity-100 interactive:focus-visible:opacity-100 hover:bg-transparent focus:bg-transparent data-active:bg-transparent data-active:hover:bg-transparent data-active:focus:bg-transparent'

// 메가 메뉴 항목의 등장 — 항목(링크)만 흐림 10px · 투명에서 0.3초(ease-menu)에 또렷해진다. --header-mega-i 번째마다
// 50ms 늦게 시작한다(묶음마다 0 부터 — 열은 동시에). 묶음 이름에는 걸지 않는다(면과 함께 바로 보인다).
// 패널이 열릴 때 새로 붙는 요소라 붙자마자 한 번 재생된다. fill-mode-backwards — 기다리는 동안에도 시작 상태로 숨어 있다.
// [SC-01] 예외: 지연 시간은 Header 가 항목 순서로 넣는 CSS 변수를 곱한 calc 다(토큰 변수 조합).
export const headerNavDropdownRevealClassName =
    'motion-safe:animate-in motion-safe:fade-in motion-safe:blur-in-10 animation-duration-300 fill-mode-backwards ease-menu [--tw-animation-delay:calc(var(--header-mega-i,0)*50ms)]'

// GNB 글자 — 메뉴 글자를 감싸는 span 에 건다(data-t 에 같은 글자를 넣는다).
// hover · 키보드 포커스 · 하위 메뉴가 열린 동안 · 현재 위치는 Bold 로 굵어진다.
//   · 굵어져도 옆 메뉴가 밀리지 않게 ::after 에 같은 글자를 Bold · 높이 0 · 숨김으로 한 번 더 깔아 상자 폭을 Bold 폭으로 잡아 둔다.
//     [SC-01] 예외: content-[attr(data-t)] 는 글자를 복제하는 CSS 함수라 토큰으로 바꿀 수 없다.
// 현재 위치(감싼 트리거 · 링크의 data-active)는 글자 왼쪽에 지름 4px 점이 붙는다 — Bold 와 점 모양으로 구분된다[5.3.1].
// 점은 현재 위치에만 붙는다 — hover · 키보드 포커스 · 하위 메뉴가 열린 동안은 Bold 만 되고 점은 붙지 않는다(고객사 요청).
//   점은 늘 그 자리에 두고 투명 · 크기 0 에서 0.2초에 커지며 나타나고, 굵기도 가변 글꼴이라 0.2초에 이어서 굵어진다. 동작 줄이기 설정이면 바로 바뀐다[6.3.1].
//   점 자리(점 4 + 글자와 간격 6 = ps-2.5)는 모든 메뉴가 미리 비워 둔다 — 점이 메뉴 사이 간격(24)을 파고들지 않아
//   현재 메뉴가 있어도 메뉴 상자 사이 간격이 모두 24 로 같다(점이 없는 메뉴끼리 글자 사이는 34). 메가 메뉴도 같은 자리를 비워 점 · 글자 선이 GNB 와 맞는다.
//   점 색 header-nav-indicator(라이트 blue.500 · 다크 blue.300 — 바꾸려면 tokens.json 값만).
// in-[a:hover,button:hover] — 이 span 을 감싼 링크 · 트리거만 가리킨다(GNB 안에 다른 a · button 조상은 없다).
// 포커스 — 링크 · 트리거(높이 64) 대신 이 글자 상자에 윤곽을 그린다: 글자에 딱 맞고(점 자리는 margin 이라 윤곽 밖),
//   메가 메뉴가 열려도 패널에 가려 잘리지 않는다. 색 · 두께 · 간격은 프로젝트 공통 포커스(outline-ring · 2 · 2)와 같다[6.1.2].
//   outline-ring 은 평상시에도 지정한다(전환 중 글자색에서 번지지 않게 — ACCESSIBILITY [6.1.2]).
export const headerNavLabelClassName =
    'outline-ring rounded-2xs relative ms-2.5 inline-flex flex-col items-center in-focus-visible:outline-2 in-focus-visible:outline-offset-2 in-focus-visible:outline-solid after:invisible after:pointer-events-none after:h-0 after:overflow-hidden after:font-bold after:content-[attr(data-t)] before:bg-header-nav-indicator before:pointer-events-none before:absolute before:top-1/2 before:-left-2.5 before:size-1 before:-translate-y-1/2 before:rounded-full transition-[font-weight] duration-200 ease-out motion-reduce:transition-none before:opacity-0 before:scale-0 before:transition before:duration-200 before:ease-out motion-reduce:before:transition-none in-[a:hover,button:hover]:font-bold in-focus-visible:font-bold in-data-open:font-bold in-data-active:font-bold in-data-active:before:opacity-100 in-data-active:before:scale-100'

// GNB 외부 링크(탄소중립 등)의 ↗ 아이콘 — 평소에는 숨기고 hover · 키보드 포커스 때 제자리에서 나타난다(투명도만 0.15초).
// 글자 상자 오른쪽 메뉴 간격(24) 안에 겹쳐 두어(absolute) 나타나도 옆 메뉴가 밀리지 않는다[ST-005 — 특정 요소 배치].
// 아이콘 상자 20 안의 화살표 선은 약 6 ~ 14px 구간이라 글자와 6 · 다음 메뉴 글자와 20(간격 24 + 점 자리 10 - 14) 떨어져 보인다(선 굵기 1.5 ≈ 실제 1.25px).
// 아이콘이 평소 보이지 않으므로 새 창 안내는 링크 안 숨김 글자가 맡는다.
export const headerNavExternalIconClassName =
    'size-icon-md pointer-events-none absolute top-1/2 left-full ms-1 -translate-y-1/2 opacity-0 transition-opacity duration-150 ease-out motion-reduce:transition-none in-[a:hover]:opacity-100 in-focus-visible:opacity-100'

// GNB 트리거 — 하위 메뉴가 있는 항목은 링크가 아니라 버튼이 된다. 셸이 붙이는 컨트롤 외형(높이·면·여백)과
// 기본 chevron 아이콘은 쓰지 않으므로 숨긴다. 글자 크기는 사용처에서 typo 클래스로 덧붙인다.
// 포커스 윤곽은 글자 상자(headerNavLabelClassName)가 그린다 — 셸의 트리거 · 링크 포커스 링(높이 64 상자)은 끈다.
export const HEADER_NAV_FOCUS_RESET_CLASS_NAME = 'focus-visible:ring-0 focus-visible:outline-none'
export const headerNavTriggerClassName =
    'text-foreground min-h-16 rounded-none px-0 py-0 whitespace-nowrap hover:bg-transparent focus:bg-transparent data-open:bg-transparent data-open:hover:bg-transparent data-open:focus:bg-transparent [&>svg]:hidden'

// 전체 메뉴(☰, xl 미만) — 화면 전체를 덮는 반투명 + 흐림 면이고, 헤더는 그 위에 남아 로고 · 테마 · 닫기 버튼이
// 계속 보인다. 면은 메뉴 면(menu-overlay) 90% + 흐림 blur-lg(20) — 뒤 화면이 비쳐 기업|기관 전환(매트 트랙)이
// 면 위에 놓인 컨트롤로 보이도록 충분히 불투명하게 둔다.
// 패널은 투명도만 0.2초 — 열 때 ease-out, 닫을 때 ease-in. 안쪽 항목은 headerDrawerRevealClassName 이 차례로 띄운다.
// Sheet 셸의 오른쪽 패널 자리(right-0 · w-3/4 · border-l)와 밀려 들어오는 움직임을 화면 전체 · 제자리 페이드로 바꾼다
// (셸 규칙이 data-[side=right] 조건을 달고 있어 같은 조건으로 써야 덮인다).
// [SC-01] 예외: 밀려 들어오는 거리는 tw-animate 의 translate 변수를 직접 0 으로 둔다 — 같은 조건의 slide-in-from-right-0 은
//   CSS 에서 셸의 slide-in-from-right-10 보다 앞에 생성돼 덮이지 않는다.
export const headerDrawerClassName =
    'bg-menu-overlay/90 text-menu-overlay-foreground data-open:ease-out data-closed:ease-in outline-menu-overlay-foreground h-dvh max-w-none gap-0 overflow-hidden border-0 backdrop-blur-lg xl:hidden data-[side=right]:right-auto data-[side=right]:left-0 data-[side=right]:w-screen data-[side=right]:border-0 data-[side=right]:data-closed:[--tw-exit-translate-x:0] data-[side=right]:data-open:[--tw-enter-translate-x:0] data-[side=right]:sm:max-w-none'

// 전체 메뉴 목록(아코디언) — FAQ 카드형 아코디언(accordion.variants)을 구분선 없는 메뉴 목록으로 덮는다.
// 한 번에 하나만 펼쳐진다(Accordion type="single"). 줄 높이 52(모바일 48).
// 메뉴 줄 굵기 SemiBold — 아코디언 줄 · 링크 한 줄 모두. typo-* 가 tokens.css 에서 뒤에 선언돼 같은 요소의
// font-semibold 를 이기므로, 목록에서 자식 선택자로 준다(특정도가 높다).
// relative — 기업 ↔ 기관 전환 때 빠지는 줄을 원래 자리에 떼어 두는 기준(useListSwapMotion).
// 목록은 좌우로 12 씩 넓히고(-mx-3) 키보드 포커스 윤곽(둥근 12)이 그 폭 전체를 감싼다. hover 면은 두지 않는다.
// 줄 안쪽 여백 — 왼쪽은 현재 위치 점 자리를 늘 비워 둔 22(ps-5.5 = 여백 12 + 점 4 + 간격 6), 오른쪽은 12(pe-3).
//   점이 붙어도 글자가 움직이지 않고, 점은 줄 안쪽 12 에 놓여 줄 왼쪽 끝과 오른쪽 화살표 여백(12)이 같아진다.
//   메뉴 글자는 토글 왼쪽 끝에서 10 들어가 토글 안 글자(기업) 쪽에 가깝게 선다.
//   들여쓰기: ① 메뉴 · ② 묶음 이름 22 / ③ 하위 항목 38(16 더 들임) — 하위 항목의 점도 글자 앞 같은 간격(6)에 놓인다.
// (펼친 본문은 셸이 overflow-hidden 이라 줄에 음수 여백을 주면 포커스 윤곽이 잘린다 — 그래서 목록 쪽에서 넓힌다.)
export const headerDrawerListClassName =
    'relative -mx-3 gap-0 **:data-[slot=accordion-trigger]:font-semibold [&>a]:font-semibold [&>a[aria-current=page]]:font-bold'
// 펼침 · 접힘은 0.3초(ease-roll). 애니메이션은 셸의 Content(바깥 요소)에 걸려 있고 AccordionContent 의 className 은 안쪽 div 로 가므로, 항목에서 자식 선택자로 --tw-duration · --tw-ease 를 넣는다.
// 현재 화면이 이 메뉴 아래면(data-current) 메뉴 줄이 Bold 가 되고 글자 왼쪽에 점이 붙는다(headerDrawerTriggerLabelClassName) —
// 펼치지 않아도 어느 메뉴에 있는지 보인다.
export const headerDrawerItemClassName =
    '[&[data-current]_[data-slot=accordion-trigger]]:font-bold rounded-none bg-transparent p-0 **:data-[slot=accordion-content]:duration-300 **:data-[slot=accordion-content]:ease-roll'
// 전체 메뉴 현재 위치 점 — 글자 왼쪽 6px 띄운 지름 4px 점(색 header-nav-indicator, GNB 와 같은 모양 · 간격).
// 점은 줄이 비워 둔 왼쪽 자리(ps-5.5) 안, 줄 안쪽 12 에 놓인다. 메뉴 줄은 사용처에서 글자를 span 으로 감싸 이 클래스를 건다.
// 점은 현재 위치에만 붙는다 — hover · 키보드 포커스 때는 글자만 Bold 가 된다(GNB 와 같은 규칙). 점은 늘 그 자리에 두고 투명 · 크기 0 에서
// 0.2초에 커지며 나타나므로(transition opacity · scale) 깜빡이지 않고, 글자 자리도 움직이지 않는다.
export const headerDrawerTriggerLabelClassName =
    'before:bg-header-nav-indicator relative before:absolute before:top-1/2 before:-left-2.5 before:size-1 before:-translate-y-1/2 before:rounded-full before:opacity-0 before:scale-0 before:transition before:duration-200 before:ease-out motion-reduce:before:transition-none in-data-current:before:opacity-100 in-data-current:before:scale-100'
// 글자는 아코디언 셸의 typo-title-m-medium 을 그대로 쓰고 굵기만 목록(headerDrawerListClassName)에서 SemiBold 로 덮는다 — typo-* 끼리는
// twMerge 가 겹침으로 보지 않아 다른 typo 를 덧붙이면 두 클래스가 함께 남고 CSS 순서로 승부가 갈린다.
// 화살표 — 셸은 펼침 여부에 따라 아래 · 위 아이콘을 바꿔 끼우지만, 여기서는 한 아이콘이 0.3초(ease-roll) 뒤집힌다. 펼쳐져도 아래 아이콘(첫 svg)을 남기고 위 아이콘(둘째 svg)을 감춘 뒤 180° 돌린다.
// 셸 규칙(group-aria-expanded:hidden · :inline)보다 특정도가 높은 자식 선택자로 덮는다.
// 화살표는 20(size-icon-md) · 보조색 — 메뉴 글자(18)보다 작고 옅게 두어 글자가 먼저 읽힌다.
// 키보드 포커스 — 셸의 안쪽 윤곽(2px)을 둥근 12 로 그린다[6.1.2]. hover · 포커스 배경 면은 두지 않는다.
// hover · 포커스는 글자만 Bold 로 굵어진다 — 왼쪽 점(headerDrawerTriggerLabelClassName)은 현재 위치에만 붙는다.
//   굵기는 가변 글꼴(Pretendard Variable)이라 0.2초에 이어서 굵어진다. 목록의 SemiBold(**:data-[slot=…]) 보다
//   특정도가 높은 interactive:hover · interactive:focus-visible 로 준다.
export const headerDrawerTriggerClassName =
    'text-menu-overlay-foreground rounded-md ps-5.5 pe-3 transition-[font-weight] duration-200 ease-out motion-reduce:transition-none interactive:hover:font-bold interactive:focus-visible:font-bold h-12 items-center md:h-13 **:data-[slot=accordion-trigger-icon]:size-icon-md **:data-[slot=accordion-trigger-icon]:text-menu-overlay-foreground-subtle [&>[data-slot=accordion-trigger-icon]]:transition-transform [&>[data-slot=accordion-trigger-icon]]:duration-300 [&>[data-slot=accordion-trigger-icon]]:ease-roll motion-reduce:[&>[data-slot=accordion-trigger-icon]]:transition-none aria-expanded:[&>[data-slot=accordion-trigger-icon]:first-of-type]:inline aria-expanded:[&>[data-slot=accordion-trigger-icon]:last-of-type]:hidden aria-expanded:[&>[data-slot=accordion-trigger-icon]]:rotate-180'
// 전체 메뉴의 위계 — 세 단계가 크기 · 굵기 · 색 · 들여쓰기로 갈린다.
//   ① 메뉴(서비스 소개 · 기술평가 …): 18 · SemiBold · 기본 전경색, 들여쓰기 없음
//   ② 묶음 이름(평가모형 · 평가결과): 13 · Medium · 보조색, 들여쓰기 없음 — 눌리지 않는 이름표라 가장 작고 옅다
//   ③ 하위 항목(KTRS-FM …): 16 · Regular · 기본 전경색, 16 들임(묶음 이름 아래든 아니든 같다)
// 펼친 하위 항목 — 구분선 없이 바로 이어진다. 아코디언 본문의 문단 간격([&_p]:mb-4)은 묶음 이름(<p>) 아래에 16 을
// 더해 이름이 아래 항목과 떨어져 보이므로 끈다 — 이름은 자기 항목에 붙고, 묶음 사이만 벌어지게.
export const headerDrawerContentClassName =
    'mt-0 flex flex-col border-t-0 pt-0 pb-3 [&_a]:no-underline [&_p:not(:last-child)]:mb-0'
// 묶음 한 덩이 — 두 번째 묶음부터 이름 위를 12 띄워 덩이가 갈린다(첫 묶음은 메뉴 줄 바로 아래라 4).
export const headerDrawerGroupClassName = 'flex flex-col [&:first-child>p]:pt-1'
// ② 묶음 이름
export const headerDrawerGroupTitleClassName =
    'typo-body-m-medium text-menu-overlay-foreground-subtle ps-5.5 pe-3 pt-3 pb-1'
// ③ 하위 항목 — 줄 전체 폭 · 포커스 윤곽은 메뉴 줄과 같은 둥근 12.
// 글자는 메뉴 글자보다 16 들인 38(ps-9.5) · 16 Regular · 기본 전경색.
// 현재 위치는 Bold + 글자 왼쪽 6px 띄운 4px 점(점 위치 28 = 38 - 6 - 4) — 글자색은 그대로, 색만으로 구분하지 않는다[5.3.1].
// hover · 키보드 포커스는 글자만 파랗게(primary-strong — 라이트 blue.600 · 다크 blue.300, 0.2초). 굵기는 그대로라 글자 폭이 흔들리지 않는다.
//   키보드 포커스는 윤곽선도 그린다[6.1.2].
// 외부 링크(새 창) 화살표는 메뉴 줄의 아코디언 화살표처럼 줄 끝(오른쪽)에 둔다 — headerDrawerExternalIconClassName.
export const headerDrawerSubLinkClassName =
    'typo-body-xl-regular text-menu-overlay-foreground relative flex w-auto items-center justify-between gap-2 rounded-md py-2 ps-9.5 pe-3 transition-colors duration-200 ease-out motion-reduce:transition-none before:bg-header-nav-indicator before:absolute before:top-1/2 before:size-1 before:-translate-y-1/2 before:rounded-full before:opacity-0 before:scale-0 before:transition before:duration-200 before:ease-out motion-reduce:before:transition-none aria-[current=page]:before:opacity-100 aria-[current=page]:before:scale-100 before:left-7 aria-[current=page]:font-bold interactive:hover:text-primary-strong interactive:focus-visible:text-primary-strong'
// 하위가 없는 메뉴(특허평가 · 탄소중립 등) — 아코디언 줄과 같은 높이 · 글자(typo-title-m-medium)의 링크 한 줄.
// 현재 위치는 Bold(목록 headerDrawerListClassName 의 [&>a[aria-current=page]] 가 준다) + 글자 왼쪽 6px 띄운 4px 점(점 위치 12 = 글자(ps-5.5 = 22) - 6 - 4).
// 줄 전체 폭 · 포커스 윤곽은 메뉴 줄과 같은 둥근 12. hover · 키보드 포커스는 Bold 만(점은 현재 위치에만) — 메뉴 줄과 같은 0.2초 전환.
// 외부 링크(탄소중립)의 화살표는 justify-between 으로 줄 끝에 둔다 — 위아래 메뉴의 아코디언 화살표와 같은 자리(pe-3) · 크기 · 색.
export const headerDrawerLinkClassName =
    'typo-title-m-medium text-menu-overlay-foreground before:bg-header-nav-indicator relative flex h-12 w-auto items-center justify-between gap-2 rounded-md ps-5.5 pe-3 before:absolute before:top-1/2 before:left-3 before:size-1 before:-translate-y-1/2 before:rounded-full md:h-13 transition-[font-weight] duration-200 ease-out motion-reduce:transition-none before:opacity-0 before:scale-0 before:transition before:duration-200 before:ease-out motion-reduce:before:transition-none aria-[current=page]:before:opacity-100 aria-[current=page]:before:scale-100 interactive:hover:font-bold interactive:focus-visible:font-bold'

// 전체 메뉴의 외부 링크 화살표 — 아코디언 화살표와 같은 20(size-icon-md) · 보조색.
export const headerDrawerExternalIconClassName = 'size-icon-md text-menu-overlay-foreground-subtle shrink-0'

// 전체 메뉴 안쪽 항목의 등장(toss.im 방식) — 항목마다 위 20px · 흐림 10px ·
// 투명에서 0.26초(ease-out)에 제자리로 오고, --header-drawer-i 번째마다 40ms 씩 늦게 시작해 차례로 나타난다.
// 패널(SheetContent)이 열릴 때 새로 붙는 요소라 data-open 조건 없이 붙자마자 한 번 재생된다. 닫힐 때는 패널만 흐려진다.
// 위 20px 은 --spacing(5) 로 직접 준다 — slide-in-from-top-5 는 tw-animate 에서 5%(퍼센트 단계)로 읽힌다. fill-mode-backwards — 기다리는 동안에도 시작 상태로 숨어 있다.
// [SC-01] 예외: 지연 시간은 Header 가 항목 순서로 넣는 CSS 변수를 곱한 calc 다(토큰 변수 조합).
export const headerDrawerRevealClassName =
    'motion-safe:animate-in motion-safe:fade-in [--tw-enter-translate-y:calc(--spacing(5)*-1)] motion-safe:blur-in-10 animation-duration-260 fill-mode-backwards ease-out [--tw-animation-delay:calc(var(--header-drawer-i,0)*40ms)]'
