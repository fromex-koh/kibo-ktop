// 구획(섹션) 단위 키보드 이동 규칙 — 스크롤 문서용 구획 이동(custom/section-keyboard-nav)이 쓴다.
// Windows: ↓ · PageDown · Space = 다음, ↑ · PageUp · Shift+Space = 이전, Home · End = 처음 · 마지막 구획.
// Mac: ↓ · fn+↓(PageDown) · Space = 다음, ↑ · fn+↑(PageUp) · Shift+Space = 이전, fn+←(Home) · fn+→(End) = 처음 · 마지막 구획.
// [KWCAG 6.1.1]

const NEXT_KEYS = new Set(['ArrowDown', 'PageDown', ' '])
const PREVIOUS_KEYS = new Set(['ArrowUp', 'PageUp'])

// 구획 안쪽 스크롤 한 번의 이동량 — 화살표는 브라우저 기본과 비슷한 40px,
// PageUp/Down · Space 는 화면 높이의 87.5%(앞 화면 끝줄이 조금 남아 읽던 위치를 잃지 않는다).
export const KEY_ARROW_SCROLL_STEP_PX = 40
export const KEY_PAGE_SCROLL_RATIO = 0.875

// 포커스가 이 안에 있으면 키를 그 요소에 맡긴다(글자 입력 · 방향키 위젯 · 대화상자).
const KEY_OWNER_SELECTOR = [
    'input',
    'textarea',
    'select',
    '[contenteditable=""]',
    '[contenteditable="true"]',
    '[role="dialog"]',
    '[role="alertdialog"]',
    ...['combobox', 'listbox', 'menu', 'menubar', 'radiogroup', 'slider', 'spinbutton', 'tablist', 'tree', 'grid'].map(
        (role) => `[role="${role}"]`,
    ),
].join(',')
// 여기에 포커스가 있으면 Space 는 '누르기'로 남겨 둔다.
const SPACE_ACTIVATES_SELECTOR =
    'button, a[href], summary, [role="button"], [role="link"], [role="checkbox"], [role="switch"]'

// 다음(1) · 이전(-1) · 구획 이동 키가 아님(null).
export const keyDirection = (event: KeyboardEvent): 1 | -1 | null => {
    if (event.key === ' ') return event.shiftKey ? -1 : 1
    if (NEXT_KEYS.has(event.key)) return 1
    if (PREVIOUS_KEYS.has(event.key)) return -1
    return null
}

export const isArrowKey = (event: KeyboardEvent) => event.key === 'ArrowDown' || event.key === 'ArrowUp'

export const isEdgeKey = (event: KeyboardEvent) => event.key === 'Home' || event.key === 'End'

// 구획 이동으로 가로채지 않아야 하는 입력 — 조합키(Ctrl · Cmd · Alt), 이미 처리된 입력, 팝업 · 시트가 열려 배경 스크롤이 잠긴 동안
// (Radix 가 body 에 붙이는 속성), 입력칸 · 탭 · 라디오 등 키를 쓰는 요소, 버튼 · 링크 위의 Space.
export const isKeyReservedElsewhere = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return true
    if (document.body.hasAttribute('data-scroll-locked')) return true
    if (!(event.target instanceof Element)) return false
    if (event.target.closest(KEY_OWNER_SELECTOR)) return true
    return event.key === ' ' && Boolean(event.target.closest(SPACE_ACTIVATES_SELECTOR))
}
