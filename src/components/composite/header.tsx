'use client'

import Image from 'next/image'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {
    useCallback,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
    type ComponentProps,
    type CSSProperties,
    type FocusEvent,
    type KeyboardEvent,
    type ReactElement,
    type RefObject,
} from 'react'
import {ArrowUpRight, ChevronDown, ChevronRight, ExternalLink, Menu, Moon, Sun, Timer, User, X} from 'lucide-react'
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from '@/components/ui/accordion'
import {Badge} from '@/components/ui/badge'
import {Button} from '@/components/ui/button'
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import {Popover, PopoverContent, PopoverTrigger} from '@/components/ui/popover'
import {Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger} from '@/components/ui/sheet'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import {SegmentedControl, SegmentedControlItem} from '@/components/composite/segmented-control'
import {dialogBodyClassName} from '@/components/theme/dialog.variants'
import {
    DEFAULT_HEADER_NAVIGATION,
    getUserTypeFromPath,
    isHeaderNavLinkActive,
    MENU_SERVICE_GROUPS,
    MYPAGE_HOME_HREF,
    UTILITY_LINKS,
} from '@/constants/header-navigation'
import type {HeaderNavLink, HeaderNavigationByUserType, UserType} from '@/constants/header-navigation'
import {SITE_LOGO_DARK_SRC, SITE_LOGO_HEIGHT, SITE_LOGO_SRC, SITE_LOGO_WIDTH} from '@/constants/site-logo'
import {
    headerDrawerClassName,
    headerDrawerContentClassName,
    headerDrawerGroupClassName,
    headerDrawerGroupTitleClassName,
    headerDrawerItemClassName,
    headerDrawerExternalIconClassName,
    headerDrawerLinkClassName,
    headerDrawerListClassName,
    headerDrawerRevealClassName,
    headerDrawerSubLinkClassName,
    headerDrawerTriggerClassName,
    headerDrawerTriggerLabelClassName,
    headerIconButtonClassName,
    headerIconGroupClassName,
    headerLogoBlockClassName,
    headerLogoImageClassName,
    headerLogoLinkClassName,
    headerLogoNoticeClassName,
    headerLogoNoticeDividerClassName,
    headerLogoNoticeRepeatClassName,
    headerLogoNoticeTextClassName,
    headerLogoNoticeTrackClassName,
    headerLogoStaticClassName,
    HEADER_NAV_FOCUS_RESET_CLASS_NAME,
    headerMainRowClassName,
    headerNavDropdownClassName,
    headerNavDropdownGroupClassName,
    headerNavDropdownGroupTitleClassName,
    headerNavDropdownInnerClassName,
    headerNavDropdownItemClassName,
    headerNavDropdownRevealClassName,
    headerNavExternalIconClassName,
    headerNavLabelClassName,
    headerNavItemClassName,
    headerNavListClassName,
    headerNavTextClassName,
    headerNavTriggerClassName,
    headerSurfaceClassName,
    headerUtilityLinkClassName,
    headerUtilityLoginClassName,
    HEADER_ACCOUNT_AVATAR_SIZE_CLASS_NAME,
    HEADER_ACCOUNT_AVATAR_TONE_CLASS_NAME,
    headerAccountAvatarClassName,
    headerAccountButtonChevronClassName,
    headerAccountButtonClassName,
    headerAccountButtonNameClassName,
    headerAccountMenuClassName,
    headerAccountMenuExtendClassName,
    headerAccountMenuHeadClassName,
    headerAccountMenuItemClassName,
    headerAccountMenuLogoutClassName,
    headerAccountMenuIdClassName,
    headerAccountMenuMetaClassName,
    headerAccountMenuNameClassName,
    headerAccountMenuSessionClassName,
    headerAccountMenuSessionLabelClassName,
    headerAccountMenuSessionTimeClassName,
    headerAccountPanelClassName,
    headerDrawerUserClassName,
    headerDrawerUserExtendClassName,
    headerDrawerUserLinkClassName,
    headerDrawerUserNameClassName,
    headerDrawerUserSuffixClassName,
    headerDrawerUserTimeClassName,
    HEADER_LAYOUT_CLASS_NAME,
    HEADER_MAIN_ROW_LAYOUT_CLASS_NAME,
    HEADER_NAV_LIST_LAYOUT_CLASS_NAME,
    type HeaderLayout,
} from '@/components/theme/header.variants'
import {publishHeaderUserType} from '@/hooks/use-header-user-type'
import {useListSwapMotion} from '@/hooks/use-list-swap-motion'
import {useThemeToggle} from '@/hooks/use-theme-toggle'
import {cn} from '@/lib/utils'
import '@/styles/header-login.css'

// 헤더 구조 — 한 줄(모바일 56 · md 이상 64)
//   [로고] [GNB(xl)] ──────────── [기업|기관(xl · 로그인 전)] [테마] [로그인 버튼 | 계정 버튼(md 이상)] [☰(xl 미만)]
//   · 로그인 전: '로그인' 버튼 → 로그인/회원가입 화면. 로그인 후: '아바타 + 이름 ▾' → 이름 · 아이디 · 회원 유형 / 로그아웃까지 남은 시간 · 시간연장 / 마이페이지 · 로그아웃.
//   · 가격정책 · 이용안내는 알림마당 메뉴의 '이용 정보' 묶음에 있다(constants/header-navigation).
//   · xl 이상: GNB 가 가로로 펼쳐지고, 하위 메뉴는 헤더 아래 화면 폭 전체의 메가 메뉴로 열린다. 전체 메뉴(☰)는 없다.
//   · xl 미만: GNB · 기업|기관 토글이 전체 메뉴(☰) 안으로 들어간다. 모바일(md 미만)은 로그인 · 계정까지 들어간다.
//   · 스크롤: 맨 위를 벗어나면 헤더 면이 반투명 + 흐림이 되고, lg 이상에서는 내리면 위로 숨고 올리면 내려온다.

// 메뉴 데이터 · 타입은 constants/header-navigation 이 단일 소스다 — 기존 import 경로(@/components/composite/header)도 유지한다.
export {DEFAULT_HEADER_NAVIGATION, UserTypeBadge}
export type {HeaderNavLink, HeaderNavigationByUserType, UserType}

// 로그인 후 확정된 userType을 표시하는 배지.
const USER_TYPE_BADGE = {
    corp: {label: '기업', color: 'info'},
    org: {label: '기관', color: 'secondary-purple'},
} as const satisfies Record<UserType, {label: string; color: NonNullable<ComponentProps<typeof Badge>['color']>}>

// 로그인 상태 표시와 세션 연장에 필요한 사용자 정보.
export type HeaderUser = {
    name: string
    /** 로그인 아이디 — 계정 메뉴의 이름 아래에 보인다. 없으면 그 줄을 그리지 않는다. [프론트엔드 연동] 로그인 세션 응답의 아이디. */
    loginId?: string
    sessionRemaining: string
    /** 이름을 눌렀을 때 갈 마이페이지 경로. 없으면 MYPAGE_HOME_HREF[userType].
     *  [프론트엔드 연동] 기관은 로그인 회원 유형의 내 정보 경로를 넣는다(협약·비협약 은행/기관·하위계정). */
    mypageHref?: string
    /**
     * 기관 하위계정으로 로그인했는지 — 배지가 '기관' 대신 '하위 기관' 이 된다. 이때 name 에는 기관명이 아니라
     * 담당자명을 넣는다(현업 요청: [하위 기관] {담당자명} 님). [프론트엔드 연동] 로그인 회원 유형으로 정한다.
     */
    isSubAccount?: boolean
}

// 전체 메뉴 닫힘 애니메이션과 헤더 상태를 동기화하는 시간.
const MENU_EXIT_DURATION_MS = 200
const MENU_FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

// 전체 메뉴 안에서 Tab 으로 실제로 닿는 항목만 DOM 순서대로 고른다.
//   · 화면에 없는 항목(모바일 전용 로그인 버튼처럼 display:none 인 것)과 tabindex=-1 인 항목은 뺀다.
//   · 다른 후보를 품은 묶음(기업|기관 radiogroup 처럼 안쪽 항목으로 포커스를 넘기는 위젯)은 뺀다 — 묶음 자체가
//     첫 항목으로 잡히면 Shift+Tab 으로 첫 항목(선택된 라디오)에서 돌아갈 때 메뉴 버튼으로 가지 못하고 밖으로 빠진다.
const getMenuFocusableItems = (container: HTMLElement | null): HTMLElement[] => {
    if (!container) return []

    const candidates = [...container.querySelectorAll<HTMLElement>(MENU_FOCUSABLE_SELECTOR)].filter(
        (element) => element.tabIndex >= 0 && element.getClientRects().length > 0,
    )
    return candidates.filter((element) => !candidates.some((other) => other !== element && element.contains(other)))
}

// 전체 메뉴(☰)가 쓰이는 폭의 상한 — 이 폭부터는 GNB 가 가로로 펼쳐지므로 열린 전체 메뉴를 닫는다.
// header.variants 의 xl:hidden · xl:flex 와 같은 기준(Tailwind xl = 1280px)이다.
const DESKTOP_NAV_QUERY = '(min-width: 1280px)'
// 헤더 계정 버튼이 보이는 폭 — header 의 md:flex · 전체 메뉴 로그아웃 버튼의 md:hidden 과 같은 기준(Tailwind md = 768px).
const ACCOUNT_BUTTON_QUERY = '(min-width: 768px)'

// 스크롤하면 숨는 헤더 — 좁은 폭(태블릿 · 모바일)에서는 늘 붙어 있어야 길잡이가 된다(lg = 1024px 부터 숨긴다).
// '동작 줄이기' 설정이면 숨기지 않는다[6.3.1].
export const HEADER_HIDE_QUERY = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)'
// 맨 위에서 이만큼(px) 안쪽은 내려도 숨기지 않는다.
const HEADER_KEEP_TOP_PX = 120
// 이보다 작은 움직임(px)은 방향 판단에서 뺀다 — 손떨림 같은 미세 스크롤에 헤더가 깜빡이지 않게 한다.
const SCROLL_DIRECTION_MIN_PX = 4
// 메뉴가 열려 있는 동안에는 숨기지 않는다(메가 메뉴 · 전체 메뉴).
const HEADER_OPEN_MENU_SELECTOR =
    '[data-slot="navigation-menu-content"][data-state="open"], [data-header-menu-trigger][aria-expanded="true"]'

const USER_TYPES = ['corp', 'org'] satisfies readonly UserType[]

const isUserType = (value: string | null): value is UserType => value === 'corp' || value === 'org'

// 로그인 전 기업·기관 메뉴를 Header 내부 state로 전환한다. URL에는 선택 상태를 남기지 않는다.
const MemberTypeToggle = ({
    userType,
    onUserTypeChange,
    className,
}: {
    userType: UserType
    onUserTypeChange: (userType: UserType) => void
    className?: string
}) => (
    <SegmentedControl
        className={className}
        type="radio"
        // 매트 — 헤더 면(메가메뉴와 같은 색) 위에서 메인 · 서브페이지 모두 같은 모습을 낸다.
        variant="matte"
        // 전체 메뉴가 열려 있을 때도 유형을 바꿀 수 있도록 표시를 남긴다 — 메뉴(Sheet)는 이 표시가 붙은
        // 자리에서 시작한 바깥 조작이면 닫히지 않는다(아래 HeaderMenu 의 onInteractOutside).
        data-header-user-type-toggle=""
        value={userType}
        onValueChange={(value) => {
            if (isUserType(value)) onUserTypeChange(value)
        }}
        aria-label="화면 유형"
    >
        {USER_TYPES.map((value) => (
            <SegmentedControlItem key={value} value={value}>
                {value === 'corp' ? '기업' : '기관'}
            </SegmentedControlItem>
        ))}
    </SegmentedControl>
)

// 기관 하위계정 배지 글자 — 색은 기관 배지와 같다(기관 회원의 한 갈래).
const SUB_ACCOUNT_BADGE_LABEL = '하위 기관'

// 로그인한 회원의 userType 배지. 마이페이지 LNB 도 같은 배지를 쓴다(색이 곧 회원 유형이다).
const UserTypeBadge = ({
    userType,
    isSubAccount = false,
    className,
}: {
    userType: UserType
    isSubAccount?: boolean
    className?: string
}) => {
    const badge = USER_TYPE_BADGE[userType]

    return (
        <Badge
            variant="solid"
            color={badge.color}
            shape="pill"
            size="sm"
            className={cn('mr-2 min-w-0 shrink-0', className)}
        >
            {isSubAccount && userType === 'org' ? SUB_ACCOUNT_BADGE_LABEL : badge.label}
        </Badge>
    )
}

// 남은 시간 연장 버튼 — 기능은 서비스에서 연결한다(누르면 로그인 남은 시간을 초기화).
const SessionExtensionButton = (props: ComponentProps<typeof Button>) => (
    <Button variant="outline" size="xs" type="button" className={headerAccountMenuExtendClassName} {...props}>
        시간연장
    </Button>
)

// 로그인 연장 안내 모달 — 계정 메뉴의 [시간연장] · 전체 메뉴의 [연장] 이 같은 모달을 연다(열기 버튼 모양만 다르다).
// 연장 · 로그아웃 처리는 서비스에서 연결한다.
const SessionExtensionDialog = ({remaining, trigger}: {remaining: string; trigger: ReactElement}) => (
    <Dialog>
        <DialogTrigger asChild>{trigger}</DialogTrigger>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>로그인 연장</DialogTitle>
            </DialogHeader>
            <div className={cn(dialogBodyClassName, 'gap-4')}>
                <DialogDescription>
                    로그아웃까지 남은 시간 : <strong className="text-primary font-bold">{remaining}</strong>
                </DialogDescription>
                <p className="typo-body-xl-regular text-label-foreground">
                    10분 동안 서비스를 이용하지 않아 잠시 후 자동으로 로그아웃될 예정입니다.
                    <br />
                    로그인 시간을 연장하시겠어요?
                </p>
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="tertiary" size="xl">
                        로그아웃
                    </Button>
                </DialogClose>
                <Button size="xl">로그인 연장</Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>
)

// 로그아웃까지 남은 시간 카드 — 이름표 / [⏱ 남은 시간] [시간연장].
// showExtensionAction — 연장 안내 모달로 여는지. 연장 안내 화면(session-extension) 자신에서는 모달 없이 버튼만 둔다.
// 남은 시간은 펼쳐야 보이므로, 만료 전 경고(연장 모달)는 서비스에서 시간에 맞춰 띄운다[6.2.1].
const SessionCard = ({remaining, showExtensionAction = true}: {remaining: string; showExtensionAction?: boolean}) => (
    <div className={headerAccountMenuSessionClassName}>
        <p className={headerAccountMenuSessionLabelClassName}>로그아웃까지 남은 시간</p>
        <div className="flex items-center justify-between gap-3">
            <p className={headerAccountMenuSessionTimeClassName}>
                <Timer aria-hidden="true" />
                {remaining}
            </p>
            {showExtensionAction ? (
                <SessionExtensionDialog remaining={remaining} trigger={<SessionExtensionButton />} />
            ) : (
                <SessionExtensionButton />
            )}
        </div>
    </div>
)

// 전체 메뉴 맨 위 로그인 정보(로그인 후 · 전체 메뉴를 여는 모든 폭) — [회원 유형 배지] 이름 님 / [⏱ 남은 시간] 연장.
//   이름 줄은 마이페이지(그 회원 유형의 내 정보)로 가는 링크다. 이름이 길면 말줄임(전체 이름은 화면에 그대로 읽힌다).
//   [연장] 은 계정 메뉴의 [시간연장] 과 같은 연장 안내 모달을 연다[6.2.1].
const DrawerUserInfo = ({
    user,
    userType,
    onNavigate,
}: {
    user: HeaderUser
    userType: UserType
    onNavigate?: () => void
}) => (
    <div className={headerDrawerUserClassName}>
        <Link
            href={user.mypageHref ?? MYPAGE_HOME_HREF[userType]}
            className={headerDrawerUserLinkClassName}
            onClick={onNavigate}
        >
            <UserTypeBadge userType={userType} isSubAccount={user.isSubAccount} />
            <span className={headerDrawerUserNameClassName}>{user.name}</span>
            <span className={headerDrawerUserSuffixClassName}>님</span>
            <span className="sr-only">마이페이지로 이동</span>
        </Link>
        <p className={headerDrawerUserTimeClassName}>
            <Timer aria-hidden="true" />
            <span className="sr-only">로그인 유지 시간</span>
            {user.sessionRemaining}
            <SessionExtensionDialog
                remaining={user.sessionRemaining}
                trigger={
                    <button type="button" className={headerDrawerUserExtendClassName}>
                        연장
                    </button>
                }
            />
        </p>
    </div>
)

const UtilityLink = ({
    label,
    href,
    external,
    isLoginButton = false,
    className,
}: {
    label: string
    href: string
    external?: boolean
    /** 로그인 전 '로그인' — 옅은 회색 면의 둥근 네모 버튼으로 보인다(headerUtilityLoginClassName). */
    isLoginButton?: boolean
    className?: string
}) => (
    <Button
        variant={isLoginButton ? 'ghost' : 'text'}
        size="sm"
        asChild
        className={cn(
            isLoginButton ? headerUtilityLoginClassName : headerUtilityLinkClassName,
            external ? 'gap-0.5' : undefined,
            className,
        )}
    >
        <Link href={href} {...(external ? {target: '_blank', rel: 'noopener noreferrer'} : {})}>
            {label}
            {external ? <ExternalLink aria-hidden="true" className="size-icon-sm" /> : null}
        </Link>
    </Button>
)

// 로그인 후 로그아웃 확인 모달. 실제 로그아웃 처리는 서비스에서 연결한다.
// block — 전체 메뉴(모바일) 맨 아래의 폭을 다 쓰는 버튼으로 연다.
const LogoutDialog = ({
    className,
    block = false,
    trigger,
}: {
    className?: string
    block?: boolean
    // 다른 모양의 열기 버튼(계정 메뉴 줄 등) — 주면 기본 버튼 대신 쓴다.
    trigger?: ReactElement
}) => (
    <Dialog>
        <DialogTrigger asChild>
            {trigger ??
                (block ? (
                    <Button variant="tertiary" size="xl" type="button" className={cn('w-full', className)}>
                        로그아웃
                    </Button>
                ) : (
                    <Button
                        variant="text"
                        size="sm"
                        type="button"
                        className={cn(headerUtilityLinkClassName, className)}
                    >
                        로그아웃
                    </Button>
                ))}
        </DialogTrigger>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>로그아웃 안내</DialogTitle>
            </DialogHeader>
            <div className={cn(dialogBodyClassName, 'gap-4')}>
                <DialogDescription>로그아웃 하시겠어요?</DialogDescription>
                <p className="typo-body-xl-regular text-label-foreground">
                    현재 계정에서 로그아웃됩니다.
                    <br />
                    다시 이용하시려면 로그인해 주세요.
                </p>
            </div>
            <DialogFooter>
                <Button size="xl">로그아웃</Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>
)

// 계정 메뉴의 회원 유형 줄 — 기업 회원 · 기관 회원 · 하위 기관 회원.
const getMemberLabel = (userType: UserType, isSubAccount = false) =>
    `${isSubAccount && userType === 'org' ? SUB_ACCOUNT_BADGE_LABEL : USER_TYPE_BADGE[userType].label} 회원`

// 사람 아이콘 아바타 — 회원 유형 배지와 같은 색(기업 파랑 · 기관 보라). 장식이라 읽지 않는다(이름이 바로 옆에 있다).
const AccountAvatar = ({
    size,
    userType,
}: {
    size: keyof typeof HEADER_ACCOUNT_AVATAR_SIZE_CLASS_NAME
    userType: UserType
}) => (
    <span
        aria-hidden="true"
        className={cn(
            headerAccountAvatarClassName,
            HEADER_ACCOUNT_AVATAR_TONE_CLASS_NAME[userType],
            HEADER_ACCOUNT_AVATAR_SIZE_CLASS_NAME[size],
        )}
    >
        <User />
    </span>
)

// 계정 패널 내용 — ① 머리(아바타 · 이름 / 아이디 / 회원 유형) ② 로그아웃까지 남은 시간 · 시간연장 ③ 마이페이지 · 로그아웃.
// 헤더 계정 메뉴(md 이상, 펼침)가 쓴다.
const AccountPanel = ({
    user,
    userType,
    showExtensionAction,
    onNavigate,
}: {
    user: HeaderUser
    userType: UserType
    showExtensionAction: boolean
    // 마이페이지로 이동할 때 실행한다(계정 메뉴 · 전체 메뉴 닫기).
    onNavigate?: () => void
}) => (
    <div className={headerAccountPanelClassName}>
        <div className={headerAccountMenuHeadClassName}>
            <AccountAvatar size="lg" userType={userType} />
            <div className="flex min-w-0 flex-col gap-0.5">
                <p className={headerAccountMenuNameClassName}>{user.name}</p>
                <div className="flex flex-col">
                    {user.loginId ? <p className={headerAccountMenuIdClassName}>{user.loginId}</p> : null}
                    <p className={headerAccountMenuMetaClassName}>{getMemberLabel(userType, user.isSubAccount)}</p>
                </div>
            </div>
        </div>
        <SessionCard remaining={user.sessionRemaining} showExtensionAction={showExtensionAction} />
        <div className="flex flex-col">
            <Link
                href={user.mypageHref ?? MYPAGE_HOME_HREF[userType]}
                className={headerAccountMenuItemClassName}
                onClick={onNavigate}
            >
                마이페이지
                <ChevronRight aria-hidden="true" className="size-icon-md opacity-50" />
            </Link>
            <LogoutDialog
                trigger={
                    <button
                        type="button"
                        className={cn(headerAccountMenuItemClassName, headerAccountMenuLogoutClassName)}
                    >
                        로그아웃
                    </button>
                }
            />
        </div>
    </div>
)

// 로그인 후 계정 메뉴(md 이상) — 헤더 오른쪽 [아바타 · 이름 · ▾] 알약을 누르면 펼쳐진다.
// 이름은 알약에서 184 를 넘으면 말줄임이라, 버튼 이름(aria-label)에 전체 이름을 넣는다.
const HeaderAccountMenu = ({
    user,
    userType,
    showExtensionAction,
}: {
    user: HeaderUser
    userType: UserType
    showExtensionAction: boolean
}) => {
    const [isOpen, setIsOpen] = useState(false)

    // md 미만으로 좁아지면 계정 버튼이 사라지고 전체 메뉴의 로그인 정보 · 로그아웃 버튼으로 옮겨 가므로, 열려 있던 메뉴를 닫는다.
    useEffect(() => {
        const tabletQuery = window.matchMedia(ACCOUNT_BUTTON_QUERY)
        const closeBelowTablet = () => {
            if (!tabletQuery.matches) setIsOpen(false)
        }

        tabletQuery.addEventListener('change', closeBelowTablet)
        return () => tabletQuery.removeEventListener('change', closeBelowTablet)
    }, [])

    return (
        <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger asChild>
                <button type="button" aria-label={`${user.name} 님 계정 메뉴`} className={headerAccountButtonClassName}>
                    <AccountAvatar size="sm" userType={userType} />
                    <span aria-hidden="true" className={headerAccountButtonNameClassName}>
                        {user.name}
                    </span>
                    <ChevronDown aria-hidden="true" className={headerAccountButtonChevronClassName} />
                </button>
            </PopoverTrigger>
            {/* 펼칠 때 포커스는 첫 버튼(시간연장)이 아니라 패널 자체로 옮긴다 — 첫 버튼에 포커스 테가 떠 패널에서 가장 강해 보이는 것을 막는다.
                Tab 을 누르면 패널 안 첫 버튼부터 이어지고, Esc · 바깥 클릭으로 닫으면 계정 버튼으로 돌아간다(셸 동작 그대로). */}
            <PopoverContent
                align="end"
                sideOffset={12}
                className={headerAccountMenuClassName}
                onOpenAutoFocus={(event) => {
                    event.preventDefault()
                    if (event.currentTarget instanceof HTMLElement) event.currentTarget.focus()
                }}
            >
                <AccountPanel
                    user={user}
                    userType={userType}
                    showExtensionAction={showExtensionAction}
                    onNavigate={() => setIsOpen(false)}
                />
            </PopoverContent>
        </Popover>
    )
}

// 열린 GNB 메가 메뉴의 첫 링크로 포커스를 이동한다.
const focusOpenDropdownFirstItem = (nav: HTMLElement | null) => {
    nav?.querySelector<HTMLElement>(
        '[data-slot="navigation-menu-content"][data-state="open"] a[href], [data-slot="navigation-menu-content"] a[href]',
    )?.focus()
}

// 로고 링크 기본값은 루트(/)이며 logoHref로 경로를 변경할 수 있다.
// 메인페이지(오버레이)도 라이트 · 다크를 따르므로 로고는 늘 현재 테마에 맞는 한 장만 보인다
// (--logo-on-light · --logo-on-dark, globals.css).
// [로고 교체] 파일 경로 · 비율은 constants/site-logo.ts 에서만 바꾼다(교체 절차는 그 파일 주석 참고).
const Logo = ({href}: {href?: string}) => {
    const image = (
        <>
            <Image
                src={SITE_LOGO_SRC}
                alt=""
                draggable={false}
                width={SITE_LOGO_WIDTH}
                height={SITE_LOGO_HEIGHT}
                preload
                className={cn('[display:var(--logo-on-light)]', headerLogoImageClassName)}
            />
            <Image
                src={SITE_LOGO_DARK_SRC}
                alt=""
                draggable={false}
                width={SITE_LOGO_WIDTH}
                height={SITE_LOGO_HEIGHT}
                preload
                className={cn('[display:var(--logo-on-dark)]', headerLogoImageClassName)}
            />
        </>
    )

    // 테마별 로고는 하나만 표시하고 브랜드명은 보조기기에 한 번만 제공한다.
    return (
        <p className={headerLogoBlockClassName}>
            {href ? (
                <Link href={href} className={headerLogoLinkClassName}>
                    <span className="sr-only">기술보증기금 홈</span>
                    {image}
                    <LogoNotice />
                </Link>
            ) : (
                <span className={headerLogoStaticClassName}>
                    <span className="sr-only">기술보증기금</span>
                    {image}
                    <LogoNotice />
                </span>
            )}
        </p>
    )
}

// 로고 아래 안내 문구 — 서비스 이름 변경(K-TOP → K-TechON)을 알린다. 문구를 바꾸면 이 값만 고친다.
const LOGO_NOTICE_TEXT = 'K-TOP의 새로운 이름'
// 흐르는 줄에 이어 붙이는 문구 개수 — 앞 절반(2개)이 로고 폭보다 길어야 -50% 이동 때 빈칸 없이 이어진다.
const LOGO_NOTICE_REPEAT_COUNT = 4

// 흐르는 띠는 꾸밈이라 보조기기에서 숨기고, 문구는 sr-only 로 한 번만 읽힌다 — 로고 링크 안이라 링크 이름이
// '기술보증기금 홈 (K-TOP의 새로운 이름)' 이 된다.
// 첫 문구 외 반복분은 움직임 줄이기에서 숨어 정지된 한 줄로 보인다.
const LogoNotice = () => (
    <span className={headerLogoNoticeClassName}>
        <span className="sr-only">({LOGO_NOTICE_TEXT})</span>
        <span aria-hidden="true" className={headerLogoNoticeTrackClassName}>
            {Array.from({length: LOGO_NOTICE_REPEAT_COUNT}, (_, index) => (
                <span
                    key={index}
                    className={cn(headerLogoNoticeTextClassName, index > 0 && headerLogoNoticeRepeatClassName)}
                >
                    {LOGO_NOTICE_TEXT}
                    <span className={cn(headerLogoNoticeDividerClassName, headerLogoNoticeRepeatClassName)}>·</span>
                </span>
            ))}
        </span>
    </span>
)

// 마운트 전 placeholder를 표시해 테마 확인에 따른 hydration 불일치와 레이아웃 이동을 막는다.
const HeaderThemeToggle = () => {
    const {isMounted, isDark, label, toggleTheme} = useThemeToggle()

    if (!isMounted) {
        return <div className="size-icon-lg" aria-hidden="true" />
    }

    return (
        <button type="button" className={headerIconButtonClassName} onClick={toggleTheme} aria-label={label}>
            {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </button>
    )
}

// 등장 순서 — 이 번호만큼 늦게 나타난다(전체 메뉴 40ms · 메가 메뉴 50ms 간격, 값은 theme/header.variants 의 Reveal 클래스).
// 메가 메뉴는 묶음(평가모형 · 평가결과 등)마다 0 부터 센다 — 묶음이 여럿이면 모든 열이 동시에 시작한다.
type DrawerRevealStyle = CSSProperties & {'--header-drawer-i': number}
const drawerRevealStyle = (index: number): DrawerRevealStyle => ({'--header-drawer-i': index})
type MegaRevealStyle = CSSProperties & {'--header-mega-i': number}
const megaRevealStyle = (index: number): MegaRevealStyle => ({'--header-mega-i': index})

// 전체 메뉴 링크. external이면 새 창과 외부 링크 아이콘을 사용한다.
// isActive — 현재 위치. aria-current="page" + 굵은 글씨 · 왼쪽 점(색만으로 구분하지 않음[5.3.1]). 전체 메뉴 하위 항목의 hover · 포커스는 파란 글자.

const MenuLink = ({
    label,
    href,
    external,
    isActive,
    className,
    style,
    swapKey,
    onClick,
}: Pick<HeaderNavLink, 'label' | 'href' | 'external'> & {
    isActive?: boolean
    className?: string
    style?: CSSProperties
    // 기업 ↔ 기관 전환 모션(useListSwapMotion)이 줄을 알아보는 이름.
    swapKey?: string
    onClick?: () => void
}) => (
    <Link
        href={href}
        style={style}
        data-swap-key={swapKey}
        aria-current={isActive ? 'page' : undefined}
        className={cn(
            'outline-menu-overlay-foreground w-fit transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid',
            className,
        )}
        onClick={onClick}
        {...(external ? {target: '_blank', rel: 'noopener noreferrer'} : {})}
    >
        {label}
        {external ? (
            <ArrowUpRight aria-hidden="true" strokeWidth={1.75} className={headerDrawerExternalIconClassName} />
        ) : null}
    </Link>
)

// 마이페이지 묶음(MENU_SERVICE_GROUPS) — 로그인했을 때만 전체 메뉴(☰)의 알림마당 바로 앞에 넣는다(GNB 에는 없다).
// 항목은 기업 · 기관마다 다르다(기업만: 대표자 이력 · 이용권 관리 / 기관만: 평가검증 신청 조회 · 하위 계정 현황).
const MYPAGE_GROUP_LABEL = '마이페이지'
const NOTICE_LINK_LABEL = '알림마당'
const withMypageLink = (navLinks: readonly HeaderNavLink[], userType: UserType): readonly HeaderNavLink[] => {
    const mypage = MENU_SERVICE_GROUPS[userType].groups.find((group) => group.label === MYPAGE_GROUP_LABEL)
    if (!mypage) return navLinks

    const mypageLink: HeaderNavLink = {
        label: mypage.label,
        href: '#',
        items: mypage.items.map((item) => (typeof item === 'string' ? {label: item, href: '#'} : item)),
    }
    const noticeIndex = navLinks.findIndex((link) => link.label === NOTICE_LINK_LABEL)
    if (noticeIndex < 0) return [...navLinks, mypageLink]

    return [...navLinks.slice(0, noticeIndex), mypageLink, ...navLinks.slice(noticeIndex)]
}

// 하위 항목을 묶음(group)별로 나눈다 — 나온 순서를 지키고, group 이 없으면 묶음 이름 없는 한 묶음이다.
// 메가 메뉴는 묶음마다 한 열, 전체 메뉴는 묶음마다 이름을 붙여 위아래로 놓는다.
type HeaderNavGroup = {title?: string; items: HeaderNavLink[]}
const groupNavItems = (items: readonly HeaderNavLink[]): HeaderNavGroup[] =>
    items.reduce<HeaderNavGroup[]>((groups, item) => {
        const last = groups[groups.length - 1]
        if (last && last.title === item.group) {
            last.items.push(item)
            return groups
        }
        return [...groups, {title: item.group, items: [item]}]
    }, [])

// 전체 메뉴(☰)의 메뉴 목록 — 하위가 있으면 아코디언, 없으면 링크 한 줄. 지금 화면이 속한 메뉴는 펼친 채로 연다.
// HeaderMenu(Sheet) 안과 컴포넌트 가이드 미리보기(HeaderMenuPreview)가 같은 목록을 쓴다.
const HeaderMenuNav = ({
    menuLinks,
    userType,
    revealStart = 0,
    onNavigate,
    navLabel = '전체 메뉴',
}: {
    menuLinks: readonly HeaderNavLink[]
    userType: UserType
    // 등장 연출(headerDrawerRevealClassName)의 첫 순서 — 위에 로그인 정보 · 기업|기관이 있으면 그만큼 뒤에서 시작한다.
    revealStart?: number
    // 링크를 누르면 실행한다(Sheet 닫기).
    onNavigate?: () => void
    // 목록 nav 의 접근성 이름 — 한 화면에 둘 이상 그릴 때(가이드 미리보기) 구분한다.
    navLabel?: string
}) => {
    const pathname = usePathname()
    // 기업 ↔ 기관 전환 때 메뉴 줄이 들고나는 모션 — 줄마다 data-swap-key 를 단다.
    const drawerListRef = useListSwapMotion(userType)
    const activeGroup = menuLinks.find((link) => link.items?.length && isHeaderNavLinkActive(link, pathname))

    return (
        <nav aria-label={navLabel}>
            <Accordion
                ref={drawerListRef}
                type="single"
                collapsible
                defaultValue={activeGroup?.label}
                className={headerDrawerListClassName}
            >
                {menuLinks.map((link, index) =>
                    link.items?.length ? (
                        <AccordionItem
                            key={link.label}
                            value={link.label}
                            data-swap-key={link.label}
                            data-current={isHeaderNavLinkActive(link, pathname) || undefined}
                            className={cn(headerDrawerItemClassName, headerDrawerRevealClassName)}
                            style={drawerRevealStyle(revealStart + index)}
                        >
                            <AccordionTrigger className={headerDrawerTriggerClassName}>
                                <span className={headerDrawerTriggerLabelClassName}>{link.label}</span>
                            </AccordionTrigger>
                            <AccordionContent className={headerDrawerContentClassName}>
                                {groupNavItems(link.items).map((group) => (
                                    <div
                                        key={group.title ?? link.label}
                                        role={group.title ? 'group' : undefined}
                                        aria-label={group.title}
                                        className={headerDrawerGroupClassName}
                                    >
                                        {group.title ? (
                                            <p aria-hidden="true" className={headerDrawerGroupTitleClassName}>
                                                {group.title}
                                            </p>
                                        ) : null}
                                        {group.items.map((item) => (
                                            <MenuLink
                                                key={item.label}
                                                {...item}
                                                isActive={isHeaderNavLinkActive(item, pathname)}
                                                className={headerDrawerSubLinkClassName}
                                                onClick={onNavigate}
                                            />
                                        ))}
                                    </div>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                    ) : (
                        <MenuLink
                            key={link.label}
                            {...link}
                            isActive={isHeaderNavLinkActive(link, pathname)}
                            swapKey={link.label}
                            className={cn(headerDrawerLinkClassName, headerDrawerRevealClassName)}
                            style={drawerRevealStyle(revealStart + index)}
                            onClick={onNavigate}
                        />
                    ),
                )}
            </Accordion>
        </nav>
    )
}

// 전체 메뉴(☰)의 안쪽 구성 — ① 로그인 정보 ② 기업|기관 토글 ③ 메뉴 ④ 보조 링크 ⑤ 로그인 · 로그아웃 버튼.
// HeaderMenu(Sheet) 안과 컴포넌트 가이드 미리보기(HeaderMenuPreview)가 같은 구성을 쓴다.
//   · 로그인 전: ② 토글(showUserTypeToggle) · ⑤ 큰 로그인 버튼(md 미만 — md 이상은 헤더 줄 로그인 버튼).
//   · 로그인 후: ① 로그인 정보([회원 유형] 이름 님 · 남은 시간 · 연장 — 모든 폭), 메뉴에 마이페이지, ⑤ 큰 로그아웃 버튼(md 미만).
//   · ④ ⑤ 는 모바일(md 미만)에서만 보인다(④ 는 데이터가 있을 때).
const HeaderMenuBody = ({
    navLinks,
    userType,
    user,
    showUserTypeToggle,
    onUserTypeChange,
    onNavigate,
    isMobileLayout = false,
    navLabel,
}: {
    // GNB 와 같은 메뉴(로그인하면 마이페이지 포함 — HeaderContent · HeaderMenuPreview 가 넣는다).
    navLinks: readonly HeaderNavLink[]
    userType: UserType
    user?: HeaderUser
    showUserTypeToggle: boolean
    onUserTypeChange: (userType: UserType) => void
    // 링크를 누르면 실행한다(Sheet 닫기).
    onNavigate?: () => void
    // 미리보기 전용 — 화면 폭과 관계없이 모바일 모습(① ④ ⑤ 포함)으로 그린다.
    isMobileLayout?: boolean
    navLabel?: string
}) => {
    const utilityLinks = user ? MENU_SERVICE_GROUPS[userType].utilityLinks : UTILITY_LINKS[userType]
    // 유틸 링크의 첫 항목(로그인 · 로그아웃)은 맨 아래 큰 버튼으로 뺀다(모바일 — 로그인 전 로그인 · 로그인 후 로그아웃).
    const [primaryUtilityLink, ...secondaryUtilityLinks] = utilityLinks
    const mobileOnlyClassName = isMobileLayout ? undefined : 'md:hidden'
    // 등장 순서 — ① 로그인 정보 · ② 기업|기관(있을 때만) 다음에 메뉴 줄이 하나씩, 그 뒤에 보조 링크 · 큰 버튼.
    const hasUserInfo = Boolean(user)
    const hasTypeToggle = !user && showUserTypeToggle
    const menuRevealStart = Number(hasUserInfo) + Number(hasTypeToggle)
    const footerRevealStart = menuRevealStart + navLinks.length
    const menuLinks = navLinks

    return (
        <div className="flex flex-col gap-5">
            {/* ① 로그인 정보(로그인 후) — 회원 유형 · 이름(마이페이지 링크) · 남은 시간 · 연장. 메뉴를 여는 모든 폭에서 보인다. */}
            {user ? (
                <div className={headerDrawerRevealClassName} style={drawerRevealStyle(0)}>
                    <DrawerUserInfo user={user} userType={userType} onNavigate={onNavigate} />
                </div>
            ) : null}

            {/* ② 기업|기관 — 아래 메뉴를 바꾸므로 메뉴 바로 위에 둔다(xl 이상에서는 헤더 메인 줄에 있다). */}
            {hasTypeToggle ? (
                <div className={cn('flex', headerDrawerRevealClassName)} style={drawerRevealStyle(Number(hasUserInfo))}>
                    <MemberTypeToggle userType={userType} onUserTypeChange={onUserTypeChange} />
                </div>
            ) : null}

            {/* ③ 메뉴 — 하위가 있으면 아코디언, 없으면 링크 한 줄. */}
            <HeaderMenuNav
                menuLinks={menuLinks}
                userType={userType}
                revealStart={menuRevealStart}
                onNavigate={onNavigate}
                navLabel={navLabel}
            />

            {/* ④ 보조 링크 · ⑤ 로그인/로그아웃 — 모바일에서만(md 이상은 헤더 오른쪽 로그인 버튼 · 계정 메뉴에 있다).
                보조 링크(가격정책 등)는 알림마당 메뉴로 옮겨 지금은 없다 — 데이터에 다시 생기면 이 줄에 나온다. */}
            {secondaryUtilityLinks.length ? (
                <div
                    className={cn(
                        'border-menu-overlay-border flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-5',
                        mobileOnlyClassName,
                        headerDrawerRevealClassName,
                    )}
                    style={drawerRevealStyle(footerRevealStart)}
                >
                    {secondaryUtilityLinks.map((link) => (
                        <UtilityLink key={link.label} {...link} />
                    ))}
                </div>
            ) : null}
            {/* ⑤ 로그인(로그인 전 · md 미만) — 헤더 줄의 '로그인' 버튼 대신 폭을 다 쓰는 큰 버튼(높이 60)으로 둔다. 위 간격 24. */}
            {!user && primaryUtilityLink ? (
                <div
                    className={cn('flex pt-1', mobileOnlyClassName, headerDrawerRevealClassName)}
                    style={drawerRevealStyle(footerRevealStart + 1)}
                >
                    <Button asChild size="xl" className="w-full">
                        <Link href={primaryUtilityLink.href} onClick={onNavigate}>
                            {primaryUtilityLink.label}
                        </Link>
                    </Button>
                </div>
            ) : null}
            {/* ⑤ 로그아웃(로그인 후 · md 미만) — 로그인 버튼과 같은 자리 · 크기(높이 60)의 흰 버튼. 누르면 확인 모달이 열린다. */}
            {user ? (
                <div
                    className={cn('flex pt-1', mobileOnlyClassName, headerDrawerRevealClassName)}
                    style={drawerRevealStyle(footerRevealStart + 1)}
                >
                    <LogoutDialog block />
                </div>
            ) : null}
        </div>
    )
}

// 컴포넌트 가이드 미리보기 — 전체 메뉴(☰)는 xl 미만에서만 열리므로, 열린 모습을 화면 폭과 관계없이 모바일 모습 그대로 보여 준다.
// 면은 전체 메뉴와 같은 메뉴 면(menu-overlay)이고, 지금 화면이 속한 메뉴가 펼쳐진 채로 나온다.
//   · user 가 없으면 로그인 전 — 토글을 누르면 기업 ↔ 기관 메뉴로 바뀐다(전환 모션 포함).
//   · user 가 있으면 로그인 후 — userType 으로 고정되고 메뉴에 마이페이지가 들어간다.
export const HeaderMenuPreview = ({
    navigationByUserType,
    userType = 'corp',
    user,
    showUserTypeToggle = true,
}: {
    navigationByUserType?: HeaderNavigationByUserType
    userType?: UserType
    user?: HeaderUser
    showUserTypeToggle?: boolean
}) => {
    const [selectedUserType, setSelectedUserType] = useState<UserType>(userType)
    const currentUserType = user ? userType : selectedUserType
    const userTypeNavLinks = (navigationByUserType ?? DEFAULT_HEADER_NAVIGATION)[currentUserType]
    const navLinks = user ? withMypageLink(userTypeNavLinks, currentUserType) : userTypeNavLinks

    return (
        <div className="bg-menu-overlay text-menu-overlay-foreground border-border w-full max-w-96 rounded-lg border px-6 py-5">
            <HeaderMenuBody
                navLinks={navLinks}
                userType={currentUserType}
                user={user}
                showUserTypeToggle={showUserTypeToggle}
                onUserTypeChange={setSelectedUserType}
                isMobileLayout
                navLabel="전체 메뉴 미리보기"
            />
        </div>
    )
}

// 전체 메뉴(☰, xl 미만) — 화면 전체를 덮는 Sheet.
//   순서: ① 로그인 정보(모바일) ② 기업|기관 토글 ③ 메뉴(아코디언, 한 번에 하나만 펼침) ④ 보조 링크(모바일) ⑤ 로그인/로그아웃(모바일)
//   헤더는 메뉴 위에 남아 로고 · 테마 · 닫기(X)가 계속 보인다. 메뉴는 헤더 아래에서 시작한다.
const HeaderMenu = ({
    navLinks,
    userType,
    user,
    showUserTypeToggle,
    onUserTypeChange,
    open,
    onOpenChange,
    layout,
}: {
    navLinks: readonly HeaderNavLink[]
    userType: UserType
    user?: HeaderUser
    showUserTypeToggle: boolean
    onUserTypeChange: (userType: UserType) => void
    open: boolean
    onOpenChange: (open: boolean) => void
    // 헤더 줄과 같은 안쪽 폭(HEADER_LAYOUT_CLASS_NAME) — 메뉴 본문 오른쪽 끝이 헤더의 닫기 버튼과 같은 선에 선다.
    layout: HeaderLayout
}) => {
    const triggerRef = useRef<HTMLButtonElement>(null)
    const menuContentRef = useRef<HTMLDivElement>(null)
    const [isClosing, setIsClosing] = useState(false)
    const [headerHeight, setHeaderHeight] = useState(0)
    // 닫힘 애니메이션이 끝날 때까지 메뉴 오버레이를 유지한다.
    const [isSheetVisible, setIsSheetVisible] = useState(false)

    // 실제 헤더 높이(모바일 56 · md 이상 64)를 메뉴 시작 위치에 반영한다.
    useLayoutEffect(() => {
        if (!open) return

        const header = triggerRef.current?.closest('header')
        if (!header) return

        const updateHeaderHeight = () => setHeaderHeight(Math.ceil(header.getBoundingClientRect().height))
        const observer = new ResizeObserver(updateHeaderHeight)

        updateHeaderHeight()
        observer.observe(header)

        return () => observer.disconnect()
    }, [open])

    useEffect(() => {
        if (open) return

        const timeoutId = setTimeout(() => setIsSheetVisible(false), MENU_EXIT_DURATION_MS)
        return () => clearTimeout(timeoutId)
    }, [open])

    // xl 로 넓어지면 GNB 가 가로로 펼쳐지고 전체 메뉴 버튼이 사라지므로, 열려 있던 메뉴를 닫는다.
    useEffect(() => {
        const desktopQuery = window.matchMedia(DESKTOP_NAV_QUERY)
        const closeOnDesktop = () => {
            if (desktopQuery.matches) onOpenChange(false)
        }

        desktopQuery.addEventListener('change', closeOnDesktop)
        return () => desktopQuery.removeEventListener('change', closeOnDesktop)
    }, [onOpenChange])

    const label = open ? '전체 메뉴 닫기' : '전체 메뉴 열기'
    const menuIconMotionClassName = 'absolute inset-0 transition duration-200 ease-out motion-reduce:transition-none'
    const closeIconMotionClassName = 'absolute inset-0 transition duration-300 ease-roll motion-reduce:transition-none'
    const closeMenu = () => onOpenChange(false)

    return (
        <Sheet
            modal={false}
            open={open}
            onOpenChange={(nextOpen) => {
                setIsClosing(open && !nextOpen)
                if (nextOpen) setIsSheetVisible(true)
                onOpenChange(nextOpen)
            }}
        >
            <SheetTrigger asChild>
                <button
                    ref={triggerRef}
                    type="button"
                    className={headerIconButtonClassName}
                    data-header-menu-trigger
                    // 닫힘 애니메이션 중에도 헤더를 오버레이 위에 유지하기 위한 상태 표식.
                    data-menu-visible={open || isSheetVisible || undefined}
                    aria-label={label}
                    aria-expanded={open}
                    onKeyDown={(event) => {
                        if (!open || event.key !== 'Tab') return

                        // Tab으로 메뉴를 열었을 때 첫 메뉴 항목으로 이동한다.
                        if (event.shiftKey) return

                        event.preventDefault()
                        // Tab 으로 닿는 첫 항목(기업|기관 토글의 선택된 라디오 또는 첫 메뉴)으로 보낸다.
                        getMenuFocusableItems(menuContentRef.current)[0]?.focus()
                    }}
                >
                    <span aria-hidden="true" className="size-icon-lg relative">
                        <Menu
                            className={cn(
                                menuIconMotionClassName,
                                open ? 'scale-75 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100',
                                isClosing && 'motion-safe:animate-header-menu-trigger-return',
                            )}
                        />
                        <X
                            className={cn(
                                closeIconMotionClassName,
                                open
                                    ? 'motion-safe:animate-header-menu-close-enter scale-100 rotate-0 opacity-100'
                                    : 'scale-75 -rotate-180 opacity-0',
                            )}
                        />
                    </span>
                </button>
            </SheetTrigger>
            {/* 메뉴 이름(SheetTitle) 외에 설명은 두지 않으므로 aria-describedby 를 비운다 — 넘기지 않으면
                Radix 가 있지도 않은 설명 id 를 가리켜 참조가 끊긴다(WAVE "Broken ARIA reference"). */}
            <SheetContent
                ref={menuContentRef}
                side="right"
                showCloseButton={false}
                aria-describedby={undefined}
                onOpenAutoFocus={(event) => {
                    event.preventDefault()
                    triggerRef.current?.focus()
                }}
                onFocusOutside={(event) => event.preventDefault()}
                // 기업·기관 토글은 메뉴 내용을 바꾸는 조작이라 바깥 조작으로 보지 않는다 — 누르면 메뉴가 닫히고
                // 바뀐 메뉴를 다시 열어야 했다.
                onInteractOutside={(event) => {
                    if (event.target instanceof Element && event.target.closest('[data-header-user-type-toggle]')) {
                        event.preventDefault()
                    }
                }}
                onKeyDown={(event) => {
                    if (event.key !== 'Tab') return

                    // 메뉴 버튼(헤더) ↔ 메뉴 항목을 Tab 으로 돌게 한다 — 마지막 항목에서 Tab, 첫 항목에서 Shift+Tab 이면
                    // 메뉴 버튼(닫기)으로 돌아간다. 메뉴가 열린 동안 포커스가 뒤 페이지로 빠지지 않는다.
                    const focusableItems = getMenuFocusableItems(menuContentRef.current)
                    if (!focusableItems.length) return

                    const firstItem = focusableItems[0]
                    const lastItem = focusableItems[focusableItems.length - 1]
                    const shouldReturnToTrigger =
                        (event.shiftKey && event.target === firstItem) || (!event.shiftKey && event.target === lastItem)

                    if (shouldReturnToTrigger) {
                        event.preventDefault()
                        triggerRef.current?.focus()
                    }
                }}
                className={headerDrawerClassName}
            >
                {/* SheetTitle은 스크린리더에 전체 메뉴 이름을 제공한다. */}
                <SheetHeader className="sr-only">
                    <SheetTitle>전체 메뉴</SheetTitle>
                </SheetHeader>

                {/* 고정 헤더 영역만큼 여백을 두어 메뉴 콘텐츠가 헤더와 겹치지 않게 한다. */}
                <div
                    aria-hidden="true"
                    className="h-14 shrink-0 md:h-22"
                    style={headerHeight > 0 ? {height: `${headerHeight}px`} : undefined}
                />

                {/* 메뉴 본문만 스크롤한다. 마우스 환경(pointer-fine)에서는 스크롤바 자리를 예약해 오른쪽 끝(아코디언
                    화살표)이 위 헤더의 닫기 버튼과 같은 선에 선다 — 메뉴가 열리면 헤더는 스크롤 잠금 보정으로 스크롤바
                    폭만큼 안쪽에 있다. 터치 기기는 스크롤바가 겹쳐 뜨므로(폭 0) 예약하지 않는다. */}
                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pointer-fine:scrollbar-gutter-stable">
                    <div className={cn(HEADER_LAYOUT_CLASS_NAME[layout], 'pt-5 pb-10 *:col-span-full')}>
                        <HeaderMenuBody
                            navLinks={navLinks}
                            userType={userType}
                            user={user}
                            showUserTypeToggle={showUserTypeToggle}
                            onUserTypeChange={onUserTypeChange}
                            onNavigate={closeMenu}
                        />
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    )
}

// 메가 메뉴 열 묶음이 GNB 오른쪽 끝(마지막 메뉴 끝)을 넘지 않으려면 어디서 시작해야 하는지(뷰포트 기준 x).
const getColumnsMaxStart = (columns: Element, nav: Element) => {
    const groups = [...columns.children]
    const lastGroup = groups.at(-1)
    if (!lastGroup) return Number.POSITIVE_INFINITY

    const columnGap = parseFloat(getComputedStyle(columns).columnGap) || 0
    const leadingWidth = groups
        .slice(0, -1)
        .reduce((sum, group) => sum + group.getBoundingClientRect().width + columnGap, 0)
    // 마지막 열은 최소 폭(min-w-40)의 빈 자리 말고 실제 글자 끝까지만 센다 — 글자 끝이 GNB 끝에 맞는다.
    const lastLeft = lastGroup.getBoundingClientRect().left
    const lastTextWidth = Math.max(
        0,
        ...[...lastGroup.children].map(
            (child) =>
                child.getBoundingClientRect().right -
                (parseFloat(getComputedStyle(child).paddingRight) || 0) -
                lastLeft,
        ),
    )
    return nav.getBoundingClientRect().right - (leadingWidth + lastTextWidth)
}

// 열린 메뉴의 가로 시작 위치(= 그 메뉴의 점 자리)를 헤더에 --header-nav-x 로 넣는다 — 메가 메뉴 열이 누른 메뉴 바로 아래에서 시작하고,
// 열 안 점 자리(ps-2.5) 뒤로 글자가 그 메뉴 글자 선에 맞는다. 처음엔 첫 메뉴 기준, 닫힌 뒤엔 마지막 위치 유지.
// 오른쪽 메뉴라 열이 GNB 오른쪽 끝을 넘으면, 마지막 열 글자 끝이 GNB 끝에 맞도록 왼쪽으로 당긴다 — 하위 메뉴가 GNB 폭 안에 머문다.
const useHeaderNavOffset = (navRef: RefObject<HTMLDivElement | null>, openValue: string) => {
    useLayoutEffect(() => {
        const nav = navRef.current
        const header = nav?.closest('header')
        if (!nav || !header) return

        const observer = new ResizeObserver(() => update())
        const update = () => {
            const openItem = nav
                .querySelector('[data-slot="navigation-menu-trigger"][data-state="open"]')
                ?.closest('li')
            // 닫히는 중(사라지는 동안)에는 마지막 위치를 그대로 둔다 — 첫 메뉴 자리로 옮겨 가며 잔상이 남지 않게.
            if (!openItem && header.style.getPropertyValue('--header-nav-x')) return
            const headerLeft = header.getBoundingClientRect().left
            const anchorOffset = (openItem ?? nav).getBoundingClientRect().left - headerLeft
            const columns = openItem?.querySelector('[data-slot="navigation-menu-content"] > div')
            // 열 폭이 바뀌면(글꼴 로드 등) 다시 잰다 — 같은 요소는 중복 등록되지 않는다.
            if (columns) observer.observe(columns)
            const offset = columns
                ? Math.min(anchorOffset, getColumnsMaxStart(columns, nav) - headerLeft)
                : anchorOffset
            header.style.setProperty('--header-nav-x', `${Math.max(0, Math.round(offset))}px`)
        }

        update()
        // 메가 메뉴 내용은 메뉴 값이 바뀐 직후에 붙을 수 있어 다음 프레임에 한 번 더 잰다.
        const frame = window.requestAnimationFrame(update)
        observer.observe(header)
        return () => {
            window.cancelAnimationFrame(frame)
            observer.disconnect()
        }
    }, [navRef, openValue])
}

const HeaderContent = ({
    showThemeToggle,
    showUserTypeToggle,
    navigationByUserType,
    logoHref,
    userType,
    user,
    onUserTypeChange,
    layout,
}: {
    showThemeToggle: boolean
    showUserTypeToggle: boolean
    navigationByUserType?: HeaderNavigationByUserType
    logoHref?: string
    userType: UserType
    user?: HeaderUser
    onUserTypeChange: (userType: UserType) => void
    layout: HeaderLayout
}) => {
    // 전달받은 userType의 메뉴를 데스크톱 GNB와 전체 메뉴에 적용한다.
    // 마이페이지는 GNB 에 두지 않는다 — 데스크톱은 계정 메뉴의 '마이페이지' · 마이페이지 사이드바로 들어간다.
    // 전체 메뉴(☰)에는 로그인했을 때만 마이페이지 묶음을 더한다(모바일에서 하위 화면으로 바로 가는 길).
    const gnbLinks = (navigationByUserType ?? DEFAULT_HEADER_NAVIGATION)[userType]
    const navLinks = user ? withMypageLink(gnbLinks, userType) : gnbLinks
    const [menuOpen, setMenuOpen] = useState(false)
    const closeOrToggleMenu = useCallback((open: boolean) => setMenuOpen(open), [])
    const pathname = usePathname()
    const isSessionExtensionPage = pathname.replace(/\/$/, '').endsWith('/session-extension')
    const navRef = useRef<HTMLDivElement>(null)

    // 기업 ↔ 기관 전환 때 GNB 항목이 들고나는 모션 — 항목마다 data-swap-key 를 단다.
    const gnbListRef = useListSwapMotion(userType)
    // GNB 메가 메뉴가 열릴 때 포커스를 패널 안으로 이동한다.
    const [openNavMenu, setOpenNavMenu] = useState('')
    useHeaderNavOffset(navRef, openNavMenu)
    const shouldEnterDropdownRef = useRef(false)

    const enterDropdownOnMount = (node: HTMLDivElement | null) => {
        if (!node || !shouldEnterDropdownRef.current) return

        shouldEnterDropdownRef.current = false
        node.querySelector<HTMLElement>('a[href]')?.focus()
    }

    // ArrowDown으로 메가 메뉴를 열고 첫 항목으로 이동한다.
    const handleDropdownEntryKeyDown = (event: KeyboardEvent<HTMLButtonElement>, value: string) => {
        if (event.key !== 'ArrowDown') return

        event.preventDefault()
        event.stopPropagation()

        // 이미 열린 메뉴는 즉시 첫 항목으로 이동한다.
        if (openNavMenu === value) {
            focusOpenDropdownFirstItem(event.currentTarget.closest('[data-slot="navigation-menu"]'))
            return
        }

        shouldEnterDropdownRef.current = true
        setOpenNavMenu(value)
    }

    return (
        <div className="flex flex-col">
            {/* 메인 줄 — xl 부터 [로고 | GNB(가운데) | 유틸] 3칸(HEADER_MAIN_ROW_LAYOUT_CLASS_NAME). xl 미만은 로고 왼쪽 · 버튼 묶음 오른쪽 끝. */}
            <div className={cn(headerMainRowClassName, HEADER_MAIN_ROW_LAYOUT_CLASS_NAME[layout])}>
                <Logo href={logoHref} />

                <div ref={navRef} className="hidden self-stretch xl:flex">
                    <NavigationMenu
                        aria-label="주 메뉴"
                        viewport={false}
                        // 마우스를 올리면 메가 메뉴를 바로 연다(Radix 기본 200ms 대기를 없앤다). 메뉴 사이를 옮겨 갈 때도
                        // 대기 없이 바뀐다. 닫힘은 Radix 기본(마우스가 떠난 뒤 잠깐 유예)을 그대로 둬 지나가는 마우스에 깜빡이지 않는다.
                        delayDuration={0}
                        value={openNavMenu}
                        onValueChange={setOpenNavMenu}
                    >
                        <NavigationMenuList
                            ref={gnbListRef}
                            className={cn(headerNavListClassName, HEADER_NAV_LIST_LAYOUT_CLASS_NAME[layout])}
                        >
                            {gnbLinks.map((link, index) => {
                                const navValue = `nav-${index}`
                                // 현재 위치 표시 — 링크는 Radix active 가 data-active · aria-current="page" 를 붙인다.
                                // 트리거(버튼)는 이동하지 않아 data-active 로 점 · Bold 만 켠다(보조기기엔 하위 항목이 알린다).
                                const isActive = isHeaderNavLinkActive(link, pathname)

                                return (
                                    <NavigationMenuItem key={link.label} value={navValue} data-swap-key={link.label}>
                                        {link.items?.length ? (
                                            // 하위 메뉴는 트리거와 메가 메뉴로 구성한다.
                                            <>
                                                <NavigationMenuTrigger
                                                    data-active={isActive || undefined}
                                                    onKeyDown={(event) => handleDropdownEntryKeyDown(event, navValue)}
                                                    className={cn(
                                                        headerNavTriggerClassName,
                                                        HEADER_NAV_FOCUS_RESET_CLASS_NAME,
                                                        headerNavTextClassName,
                                                        headerNavItemClassName,
                                                    )}
                                                >
                                                    <span data-t={link.label} className={headerNavLabelClassName}>
                                                        {link.label}
                                                    </span>
                                                </NavigationMenuTrigger>
                                                <NavigationMenuContent
                                                    ref={enterDropdownOnMount}
                                                    className={headerNavDropdownClassName}
                                                >
                                                    <div className={headerNavDropdownInnerClassName}>
                                                        {groupNavItems(link.items).map((group) => (
                                                            <div
                                                                key={group.title ?? link.label}
                                                                role={group.title ? 'group' : undefined}
                                                                aria-label={group.title}
                                                                className={headerNavDropdownGroupClassName}
                                                            >
                                                                {group.title ? (
                                                                    <p
                                                                        aria-hidden="true"
                                                                        className={headerNavDropdownGroupTitleClassName}
                                                                    >
                                                                        {group.title}
                                                                    </p>
                                                                ) : null}
                                                                {group.items.map((item, itemIndex) => (
                                                                    <NavigationMenuLink
                                                                        key={item.label}
                                                                        active={isHeaderNavLinkActive(item, pathname)}
                                                                        asChild
                                                                        className={cn(
                                                                            headerNavDropdownItemClassName,
                                                                            headerNavDropdownRevealClassName,
                                                                        )}
                                                                        style={megaRevealStyle(itemIndex)}
                                                                    >
                                                                        <Link
                                                                            href={item.href}
                                                                            className="flex items-center gap-1"
                                                                            {...(item.external
                                                                                ? {
                                                                                      target: '_blank',
                                                                                      rel: 'noopener noreferrer',
                                                                                  }
                                                                                : {})}
                                                                        >
                                                                            {item.label}
                                                                            {item.external ? (
                                                                                <ArrowUpRight
                                                                                    aria-hidden="true"
                                                                                    strokeWidth={1.75}
                                                                                    className="size-icon-md"
                                                                                />
                                                                            ) : null}
                                                                        </Link>
                                                                    </NavigationMenuLink>
                                                                ))}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </NavigationMenuContent>
                                            </>
                                        ) : (
                                            <NavigationMenuLink
                                                active={isActive}
                                                asChild
                                                className={cn(
                                                    'text-foreground min-h-16 gap-1 rounded-none px-0 py-0 whitespace-nowrap hover:bg-transparent focus:bg-transparent data-active:bg-transparent data-active:hover:bg-transparent data-active:focus:bg-transparent',
                                                    HEADER_NAV_FOCUS_RESET_CLASS_NAME,
                                                    headerNavTextClassName,
                                                    headerNavItemClassName,
                                                )}
                                            >
                                                <Link
                                                    href={link.href}
                                                    className="relative flex items-center"
                                                    {...(link.external
                                                        ? {target: '_blank', rel: 'noopener noreferrer'}
                                                        : {})}
                                                >
                                                    <span data-t={link.label} className={headerNavLabelClassName}>
                                                        {link.label}
                                                    </span>
                                                    {link.external ? (
                                                        <>
                                                            <span className="sr-only">(새 창에서 열림)</span>
                                                            <ArrowUpRight
                                                                aria-hidden="true"
                                                                strokeWidth={1.5}
                                                                className={headerNavExternalIconClassName}
                                                            />
                                                        </>
                                                    ) : null}
                                                </Link>
                                            </NavigationMenuLink>
                                        )}
                                    </NavigationMenuItem>
                                )
                            })}
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                <div className={headerIconGroupClassName}>
                    {/* 기업|기관 — xl 이상에서만 여기 있다(그 아래에서는 메뉴와 함께 전체 메뉴 안으로 들어간다).
                        로그인하면 배지가 유형을 알려 주므로 보이지 않는다. */}
                    {!user && showUserTypeToggle ? (
                        <div className="hidden xl:flex">
                            <MemberTypeToggle userType={userType} onUserTypeChange={onUserTypeChange} />
                        </div>
                    ) : null}
                    {showThemeToggle ? (
                        <div className="size-icon-lg flex shrink-0 items-center justify-center">
                            <HeaderThemeToggle />
                        </div>
                    ) : null}
                    {/* 로그인 · 계정(md 이상) — 로그인 전 '로그인' 버튼, 로그인 후 [아바타 · 이름 ▾] 계정 버튼.
                        md 미만은 헤더 줄이 좁아 로그인은 전체 메뉴 맨 아래 큰 버튼, 로그인 후 정보는 전체 메뉴 맨 위 로그인 정보 · 맨 아래 로그아웃 버튼에 둔다. */}
                    <div className={cn('hidden md:flex', user && 'min-w-0')}>
                        {user ? (
                            <HeaderAccountMenu
                                user={user}
                                userType={userType}
                                showExtensionAction={!isSessionExtensionPage}
                            />
                        ) : (
                            <UtilityLink {...UTILITY_LINKS[userType][0]} isLoginButton />
                        )}
                    </div>
                    {/* 전체 메뉴(☰) — xl 미만에서만 보인다(그 위에서는 GNB 가 가로로 펼쳐진다). */}
                    <div className="flex xl:hidden">
                        <HeaderMenu
                            navLinks={navLinks}
                            userType={userType}
                            user={user}
                            showUserTypeToggle={showUserTypeToggle}
                            onUserTypeChange={onUserTypeChange}
                            open={menuOpen}
                            onOpenChange={closeOrToggleMenu}
                            layout={layout}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

type HeaderProps = {
    overlay?: boolean
    showThemeToggle?: boolean
    // 로그인 전에는 기업·기관 토글을 표시하고, 로그인 후에는 확정된 유형으로 메뉴를 고정한다.
    showUserTypeToggle?: boolean
    userType?: UserType
    // 전달하면 상단 유틸리티가 로그인 상태(유형 배지·이름·남은 시간·로그아웃)로 바뀐다.
    user?: HeaderUser
    // 전달하지 않으면 DEFAULT_HEADER_NAVIGATION을 사용한다.
    navigationByUserType?: HeaderNavigationByUserType
    logoHref?: string
    // 안쪽 폭 — grid(기본): 본문과 같은 grid-layout · fluid: 데스크톱 기준 컨테이너(최대 1200 · 2xl 1600) + 왼쪽 로고 · 가운데 GNB · 오른쪽 유틸(메인페이지).
    layout?: HeaderLayout
    // 컴포넌트 가이드 미리보기 — 문서 흐름에 그대로 두고(고정 · 스크롤 숨김 없음) 문서의 스크롤 여백에도 관여하지 않는다.
    isPreview?: boolean
}

const ResolvedHeaderContent = ({
    showThemeToggle,
    showUserTypeToggle,
    userType: fixedUserType,
    user,
    navigationByUserType,
    logoHref,
    layout,
}: {
    showThemeToggle: boolean
    showUserTypeToggle: boolean
    userType?: UserType
    user?: HeaderUser
    navigationByUserType?: HeaderNavigationByUserType
    logoHref?: string
    layout: HeaderLayout
}) => {
    // userType prop가 있으면 로그인 후 확정된 유형으로 고정하고, 없으면 로그인 전 내부 state를 사용한다.
    // 로그인 전 토글의 처음 값은 화면 경로의 유형(/org/… 이면 기관, 그 밖에는 기업)이다.
    const pathname = usePathname()
    const [selectedUserType, setSelectedUserType] = useState<UserType>(
        fixedUserType ?? getUserTypeFromPath(pathname) ?? 'corp',
    )
    const userType = fixedUserType ?? selectedUserType
    // 푸터가 같은 유형의 메뉴 · 링크를 보이도록 알린다(hooks/use-header-user-type).
    useEffect(() => {
        publishHeaderUserType(userType)
    }, [userType])

    return (
        <HeaderContent
            showThemeToggle={showThemeToggle}
            showUserTypeToggle={showUserTypeToggle}
            navigationByUserType={navigationByUserType}
            logoHref={logoHref}
            userType={userType}
            user={user}
            onUserTypeChange={setSelectedUserType}
            layout={layout}
        />
    )
}

type HeaderScrollState = {isStuck: boolean; isHidden: boolean}

// 스크롤에 따른 헤더 상태 — isStuck: 맨 위를 벗어남(면이 반투명 + 흐림) · isHidden: 내리는 중이라 위로 숨김.
// 숨김은 lg 이상 · 동작 줄이기 아님 · 맨 위 120px 밖 · 메뉴가 닫혀 있고 헤더 안에 키보드 포커스가 없을 때만이다.
// 키보드로 헤더에 들어오면 reveal 로 바로 내려온다.
// 붙잡는 포커스는 키보드 포커스(:focus-visible)만 본다 — 마우스로 헤더 버튼(테마 전환 등)을 누르면 포커스가 버튼에 남는데,
// 그걸 포커스로 보면 그 뒤로 내려도 헤더가 숨지 않는다(내리면 숨고 올리면 내려와야 한다).
const useHeaderScrollState = (headerRef: RefObject<HTMLElement | null>, enabled: boolean) => {
    const [state, setState] = useState<HeaderScrollState>({isStuck: false, isHidden: false})

    useEffect(() => {
        if (!enabled) return

        const hideQuery = window.matchMedia(HEADER_HIDE_QUERY)
        let lastY = window.scrollY
        let frame = 0

        const sync = () => {
            window.cancelAnimationFrame(frame)
            frame = window.requestAnimationFrame(() => {
                const y = window.scrollY
                const dy = y - lastY
                const isStuck = y > 0

                if (Math.abs(dy) <= SCROLL_DIRECTION_MIN_PX) {
                    setState((prev) => (prev.isStuck === isStuck ? prev : {...prev, isStuck}))
                    return
                }

                lastY = y
                const header = headerRef.current
                const mustStay =
                    y < HEADER_KEEP_TOP_PX ||
                    !hideQuery.matches ||
                    !header ||
                    !!header.querySelector(':focus-visible') ||
                    !!header.querySelector(HEADER_OPEN_MENU_SELECTOR)
                const isHidden = !mustStay && dy > 0

                setState((prev) =>
                    prev.isStuck === isStuck && prev.isHidden === isHidden ? prev : {isStuck, isHidden},
                )
            })
        }
        const revealOnQueryChange = () => {
            if (!hideQuery.matches) setState((prev) => (prev.isHidden ? {...prev, isHidden: false} : prev))
        }

        sync()
        window.addEventListener('scroll', sync, {passive: true})
        hideQuery.addEventListener('change', revealOnQueryChange)

        return () => {
            window.cancelAnimationFrame(frame)
            window.removeEventListener('scroll', sync)
            hideQuery.removeEventListener('change', revealOnQueryChange)
        }
    }, [enabled, headerRef])

    const reveal = useCallback((event: FocusEvent<HTMLElement>) => {
        if (!(event.target instanceof Element && event.target.matches(':focus-visible'))) return
        setState((prev) => (prev.isHidden ? {...prev, isHidden: false} : prev))
    }, [])

    return {...state, reveal}
}

const Header = ({
    overlay = true,
    showThemeToggle = false,
    showUserTypeToggle = true,
    userType,
    user,
    navigationByUserType,
    logoHref = '/',
    layout = 'grid',
    isPreview = false,
}: HeaderProps) => {
    const headerRef = useRef<HTMLElement>(null)
    // 오버레이(메인 홈)도 스크롤 상태를 쓴다 — 내리면 헤더가 위로 숨고 영상이 화면 전체를 채운다.
    // 가이드 미리보기는 늘 보여야 하므로 쓰지 않는다.
    const {isStuck, isHidden, reveal} = useHeaderScrollState(headerRef, !isPreview)

    return (
        <header
            ref={headerRef}
            // 문서가 헤더 높이만큼 스크롤 여백을 두는 표시(globals.css 의 html:has([data-site-header])). 미리보기는 뺀다.
            data-site-header={isPreview ? undefined : ''}
            data-stuck={isStuck || undefined}
            data-hidden={isHidden || undefined}
            onFocus={reveal}
            className={cn(
                // 메뉴 닫힘 애니메이션이 끝날 때까지 헤더를 오버레이 위에 유지한다(미리보기는 문서 흐름이라 쌓임 순서를 두지 않는다).
                !isPreview && 'z-header has-[[data-header-menu-trigger][data-menu-visible]]:z-popover',
                'inset-x-0 top-0',
                // translate 를 늘 걸어 둔다 — 숨김 이동(data-hidden)에 쓰고, 동시에 메가 메뉴(fixed)의 자리 기준을
                // 화면이 아니라 이 header 로 만든다(translate 가 있으면 fixed 자손의 기준 상자가 된다).
                'translate-y-0 transition-transform duration-300 ease-out motion-reduce:transition-none lg:data-hidden:-translate-y-full',
                // overlay(메인페이지)는 콘텐츠 위에 띄우는(fixed) 헤더다. 면은 화면과 관계없이 같다(아래 면 층).
                // 미리보기는 문서 흐름에 둔다(relative — 메가 메뉴 · 면 층의 기준은 그대로).
                isPreview ? 'relative' : overlay ? 'fixed' : 'sticky',
            )}
        >
            <div aria-hidden="true" className={headerSurfaceClassName} />
            {/* 안쪽 폭은 layout 이 정한다(grid = 본문과 같은 grid-layout · fluid = 데스크톱에서 화면 폭을 꽉 채움). 면(위 층) 뒤가 아니라 앞에 그려지도록 relative. */}
            <div className={cn(HEADER_LAYOUT_CLASS_NAME[layout], 'relative *:col-span-full')}>
                <ResolvedHeaderContent
                    layout={layout}
                    showThemeToggle={showThemeToggle}
                    showUserTypeToggle={showUserTypeToggle}
                    navigationByUserType={navigationByUserType}
                    logoHref={logoHref}
                    userType={userType}
                    user={user}
                />
            </div>
        </header>
    )
}

export default Header
