// 메인 홈(기업 · 기관 공용) 스타일. 문구는 content/main/main-home.ts,
// 움직임은 custom/main-home-hero.tsx(스크립트가 매 프레임 CSS 변수만 바꾼다)가 맡고, 변수를 쓰는 모양은 styles/main-home.css에 있다.
//
// 무대 상태(구획 뿌리 group/stage 의 data-*)
//   · data-motion  고정 연출이 켜짐(동작 줄이기가 아니면 화면 크기와 무관하게 켠다). 없으면 일반 흐름(영상 카드 → 서비스 목록 · 정지 화면).
//   · data-ready   치수를 잰 뒤(화면 자리 · 영상 카드). 재기 전에는 화면(패널)을 숨겨 엉뚱한 자리에 번쩍이지 않게 한다.
//   · data-docked  화면이 오른쪽 자리에 거의 다 간 뒤 — 서비스 목록을 누를 수 있게 한다(보이는 정도는 스크립트가 opacity 로).

// ── ① 히어로 무대 ──
// 무대 바탕은 메인 홈 바탕(bg-main-feature-page — 라이트 gray.10 · 다크 extra.jet)이고, 메인 홈의 머리글 면도 같은 색이다(theme/header.variants
// headerSurfaceClassName 의 data-main-home-hero 규칙) — 영상 카드 모서리가 열릴 때 머리글과 한 면으로 이어진다.
export const mainHeroClassName = 'group/stage relative bg-main-feature-page h-main-stage'
// 무대 높이 — 툴바가 접힌 큰 화면 높이(lvh). 모바일 사파리에서 스크롤해 아래 툴바가 접혀도 영상이 화면 끝까지 채운다(svh 면 접힌 만큼 아래가 빈다).
// 툴바가 펴져 있는 동안 가려지는 아래 띠(--main-bar-gap, styles/main-home.css main-stage-sticky)만큼 바닥 기준 요소(슬로건 · 서비스 목록 · 첫 영상 카드)를 올린다.
// PC 는 두 높이가 같아 그대로다.
export const mainHeroStickyClassName =
    'main-stage-sticky relative group-data-motion/stage:sticky group-data-motion/stage:top-0 group-data-motion/stage:h-lvh group-data-motion/stage:overflow-hidden'

// 영상 카드 — 고정 연출이면 화면 전체 층을 둥근 카드 모양으로 잘라 보인다(clip-main-stage-card). 일반 흐름이면 머리글 아래 16:9 둥근 카드.
export const mainHeroSceneClassName =
    'relative mx-4 mt-site-header aspect-video overflow-hidden rounded-main-stage group-data-motion/stage:absolute group-data-motion/stage:inset-0 group-data-motion/stage:m-0 group-data-motion/stage:aspect-auto group-data-motion/stage:rounded-none clip-main-stage-card group-data-motion/stage:will-change-transform'
// 영상은 처음 재생이 시작된 뒤(data-started)에만 0.5초 동안 서서히 나타난다(대체 그림에서 영상으로 바뀌는 순간이 튀지 않게) — 그 전과 못 불러온 경우(data-failed)에는 숨겨 뒤에 깔린 대체 그림이 보인다.
// 사파리가 자동 재생을 막으면(저전력 모드 · '자동 재생 안 함' 설정) 영상 위에 브라우저 재생 단추가 뜨는데, 숨겨 두면 단추도 안 보인다.
export const mainHeroVideoClassName =
    'main-stage-video-dim pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-500 not-data-started:opacity-0 data-failed:invisible motion-reduce:transition-none'
// 대체 그림 — 영상 첫 장면과 같은 그림을 영상 뒤에 미리 깔아 둔다(영상이 늦거나 못 불러와도 빈 화면이 보이지 않게).
// 영상과 같은 어둡게를 쓴다. 좁은 화면에서도 가운데 기준으로 양옆만 잘린다(초점 이동 없음).
export const mainHeroPosterClassName =
    'main-stage-video-dim pointer-events-none absolute inset-0 size-full object-cover'
// 영상 어둡게 막 — 밝게 떠 보이는 영상 톤을 검정 22% 한 겹으로 낮춘다(영상 칸 안이라 노트북 · 서비스 화면 · 문구에는 영향 없음).
// 진하게 · 옅게는 /22 값만 바꾼다. 영상 카드의 글자 받침 그라데이션(clip-main-stage-card ::after)보다 위에 깐다(z-1).
export const mainHeroShadeClassName = 'pointer-events-none absolute inset-0 z-1 bg-black/22'

// 슬로건 — 한 줄(앞 구절 · 선 · 뒤 구절) 가운데. 태블릿 · 모바일은 두 줄(선 숨김). 첫 화면부터 보이며, 처음 열릴 때
// 앞 구절 솟아오름 → 선이 왼쪽부터 그어짐 → 뒤 구절 솟아오름. 글자는 typo-main-slogan-bold(모바일 min(9.2vw, 56) · 768~ clamp(56, 5.2vw, 76)),
// 벌어짐 · 사라짐 · 색은 main-hero-slogan 이 변수로 그린다.
// PC(lg 이상): 두 구절이 같은 폭(flex-1 basis-0)을 나눠 앞 구절은 오른쪽 · 뒤 구절은 왼쪽 정렬 — 구절 길이가 달라도 가운데 선이
// 화면 가운데에 온다(고객사 요청).
export const mainHeroCopyClassName =
    'main-stage-copy will-change-transform group-data-motion/stage:block max-lg:[&_h1]:flex-col'
export const mainHeroSloganClassName = 'flex items-center justify-center'
export const mainHeroSloganBeforeClassName =
    'typo-main-slogan-bold main-hero-slogan inline-block lg:min-w-0 lg:flex-1 lg:basis-0 lg:text-right'
export const mainHeroSloganAfterClassName =
    'typo-main-slogan-bold main-hero-slogan main-slogan-after inline-block lg:min-w-0 lg:flex-1 lg:basis-0 lg:text-left'
export const mainHeroSloganLineClassName = 'main-hero-slogan-line inline-block flex-none max-lg:hidden'

// 노트북 받침 — 슬로건 선 자리에서 커져 화면 아래로(스크립트가 transform · opacity). 일반 흐름에서는 그리지 않는다.
export const mainHeroLapbaseClassName =
    'main-stage-lapbase pointer-events-none absolute top-0 left-0 hidden opacity-0 group-data-motion/stage:block'

// 서비스 3종 — 화면 카드(테 없는 단색 면) + 제목 · 목록. 두 칸 배치(main-split — lg 이상 · 가로 태블릿)는 왼쪽 목록 | 오른쪽 화면 카드(오른쪽 끝이 화면 밖으로 넘친다),
// 한 칸 배치(세로 태블릿 · 모바일)는 위 화면 카드 · 아래 제목과 목록(배치는 styles/main-home.css main-stage-services). 고정 연출이면 화면이 자리 잡을 때 나타난다
// (투명도 · 숨김 · 누름 가능 여부는 스크립트). 동작 줄이기면 영상 카드 아래 일반 흐름으로 목록만 보인다(화면 카드 자리는 숨김).
// 바탕은 다음 구획(평가 · 보고서)과 같은 면(main-feature-page — 라이트 gray.10 · 다크 jet) — 테 없는 화면 카드 속
// 화면 그림(라이트 흰색 · 다크 gray.900)보다 한 단계 짙어 카드가 바닥과 구분된다. 목록과 함께 서서히 깔린다(화면 패널은 DOM 뒤라 이 바탕 위에 그려진다).
export const mainHeroServicesClassName =
    'main-stage-services bg-main-feature-page relative group-data-motion/stage:absolute group-data-motion/stage:inset-0 group-data-motion/stage:bottom-(--main-bar-gap) group-data-motion/stage:opacity-0'
// 글 칸 — 화면 카드가 자리를 다 잡으면 제목 줄 · 목록 항목이 차례로 떠오른다(reveal-* — 신호 data-revealed 는 스크립트).
// 한 칸 배치(main-stack)에서는 최소 높이를 글 자리(--svc-text, 가장 긴 설명이 펼쳐진 높이 · 스크립트)로 고정해
// 펼친 항목이 바뀌어도 가운데 맞춘 묶음이 흔들리지 않게 한다. [SC-01] 예외: 스크립트가 재서 넣는 CSS 변수.
export const mainHeroServicesLeftClassName = 'min-w-0 main-stack:min-h-(--svc-text)'
// 제목 — 화면 카드 옆 좁은 글 칸의 제목이라 다른 구획 제목(main-title 28 · 36 · 48)보다 한 단계 작게(main-title-compact 26 · 32 · PC 40~48 — 화면 폭 2.92%), 두 줄 행간도 좁게(1.25).
export const mainHeroServicesTitleClassName = 'typo-main-title-compact-bold text-main-strong reveal-stagger'
export const mainHeroServicesTitleLineClassName = 'block reveal-line'
// 목록 간격은 화면 높이에 비례(mt-main-services-list · py-main-service-item) — 노트북 높이에서도 목록 전체가 머리글 아래 한 화면에 들어온다.
// 낮은 화면(높이 640 미만, short:)은 펼친 항목의 버튼 위아래 여백도 줄인다.
// 구분선 — 항목마다 위 선, 마지막 항목만 아래 선도 갖는다. 아래 선을 목록(ul)에 두면 등장(reveal-item) 때 항목들이 떠오르는 동안
// 그 선만 제자리에 혼자 남아 보이므로, 마지막 항목에 붙여 함께 떠오르게 한다.
export const mainHeroServicesListClassName = 'mt-main-services-list reveal-stagger'
export const mainHeroServiceItemClassName = 'group/svc border-subtle-3 border-t last:border-b reveal-item'
// 이름 — 위계: 제목(main-title-compact 26 · 32 · 40~48) > 서비스 이름(main-item-title 18 · 20) > 설명(main-body 16). 이름은 목록 항목이라 굵기 · 진하기로 구분하고 크기는 설명보다 한 단계만 키운다.
// 펼친 항목 간격 — [이름 + 설명] 이 한 묶음, 시작하기 버튼이 그 형제다. 이름 아래 여백은 접힌 항목에선 위와 같고(py-main-service-item),
// 펼치면 8 로 줄어 설명과 붙는다(pb-2). 버튼은 묶음에서 24 · 아래 24(낮은 화면 16 · 12) 띄운다.
// 이름 — 지금 서비스는 진한 글자, 나머지는 한 단계 옅게(main-service-name-idle — 라이트 extra.nickel · 다크 gray.300) 해서 읽히되 펼친 항목과는 바로 구분되게 한다.
// 지금 서비스 글자는 label-foreground(라이트 gray.700 · 다크 gray.100). 마우스를 올리거나 키보드 초점이 오면 같은 색이 된다 — 색 전환은 GNB 메뉴와 같은 0.2초,
// 펼칠 때 이름 아래 여백은 설명이 펼쳐지는 속도에 맞춰 0.4초다(속성마다 시간이 달라 duration 목록 — [SC-01] 예외: 기존 유틸로 표현할 수 없음).
// 누르면 그 서비스 구간으로 스크롤한다.
// 메인 홈 연출은 고객사 요청으로 명도 대비(5.3.3)를 보류한다 — 접근성 예외사항 '고객사 요청' 참고.
export const mainHeroServiceNameClassName =
    'typo-main-item-title-bold text-main-service-name-idle interactive:hover:text-label-foreground focus-visible:text-label-foreground group-data-active/svc:text-label-foreground focus-visible:outline-ring block w-full py-main-service-item group-data-active/svc:pb-2 group-not-data-motion/stage:pb-2 text-left transition-[color,padding] duration-[200ms,400ms] motion-reduce:transition-none focus-visible:outline-2 focus-visible:-outline-offset-2'
// 설명 — 지금 서비스만 펼친다(높이 0 → 내용, 0.55초). 동작 줄이기(정지 배치)면 모두 펼친다.
export const mainHeroServiceBodyClassName =
    'grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-roll group-data-active/svc:grid-rows-[1fr] group-not-data-motion/stage:grid-rows-[1fr] motion-reduce:transition-none'
// 접힌 설명을 자르는 층 — 좌우 · 아래로 16 씩 넓혀(-mx-4 · px-4 · -mb-4 · pb-4) 시작하기 버튼의 그림자(아래 6 · 흐림 16)와
// 포커스 링(2 + 띄움 3)이 잘리지 않게 한다. 글 위치 · 항목 간격은 그대로다.
// 아래 16 은 펼친 서비스(data-active) · 정지 배치(모두 펼침)에만 준다 — 접힌 줄은 높이 0 이어도 안쪽 여백만큼 글이 비쳐 보이기 때문이다.
export const mainHeroServiceBodyInnerClassName =
    '-mx-4 overflow-hidden px-4 group-data-active/svc:-mb-4 group-data-active/svc:pb-4 group-not-data-motion/stage:-mb-4 group-not-data-motion/stage:pb-4'
export const mainHeroServiceDescriptionClassName = 'typo-main-body-regular text-foreground-subtle break-keep'
export const mainHeroServiceDescriptionLineClassName = 'block'
export const mainHeroServiceCtaClassName = 'mt-6 mb-6 short:mt-4 short:mb-3'

// 화면 자리(빈 칸) — 화면(패널)이 자리 잡을 크기 · 위치를 잰다. 폭은 w-main-stage-window(두 칸 배치는 화면 카드 열 가득 · 오른쪽 끝이 화면 밖으로 조금 넘침, 한 칸 배치는 글 칸 안 가운데에서 높이에 맞춰).
// 한 칸 배치(main-stack — 세로 태블릿 · 모바일)에서는 글보다 위 줄에 둔다(order-first) — 글이 없는 빈 칸(aria-hidden)이라 읽는 순서에는 영향이 없다.
export const mainHeroSlotClassName =
    'relative w-main-stage-window aspect-intro-screen hidden group-data-motion/stage:block main-stack:order-first main-stack:justify-self-center'
// 화면(패널) — 노트북 화면 → 확대 → 오른쪽 자리. 크기 · 위치는 스크립트, 모서리 · 그림자는 main-stage-frame 이 변수로 그린다.
// 두 칸 배치는 오른쪽 끝을 바닥색 막(main-stage-frame-veil)이 덮는다. 박스 노이즈(main-grain)는 창 전체에 — '서비스 선택' 화면과 서비스 화면 위에 같이 덮여, 화면이 바뀌어도 밝기가 튀지 않는다.
export const mainHeroFrameClassName =
    'main-stage-frame main-stage-frame-veil main-grain bg-muted pointer-events-none absolute top-0 left-0 hidden opacity-0 will-change-transform group-data-motion/stage:block group-data-ready/stage:opacity-100'
// 화면 자르기 층 — 틀과 같은 모서리로 화면 · '서비스 선택' 층을 잘라 낸다(틀은 바닥색 막 때문에 자르지 않는다).
export const mainHeroFrameClipClassName = 'main-stage-frame-clip'
// 서비스별 화면 — 지금 서비스(data-active)만 보인다. 바뀔 때 10% 큰 상태에서 제자리로 줄며 0.6초 교차한다.
// 흐림은 쓰지 않는다 — 원본 · 흐린 결과를 따로 그려 그래픽 메모리를 두 배로 써 구형 아이폰 강제 종료의 원인이 된다.
export const mainHeroPanelClassName =
    'group/panel absolute inset-0 scale-110 opacity-0 transition-[opacity,scale] duration-600 data-active:scale-100 data-active:opacity-100 motion-reduce:transition-none'
// 화면 그림 — 창보다 긴 그림(data-scroll)은 카드가 펼쳐진 뒤 스크롤한 만큼(--shot 0 → 1, 스크립트) 아래로 내려간다
// (top 0 → 100% + 자기 높이만큼 위로 = 아래 끝 맞춤). 스크롤을 그대로 따르므로 시간 전환은 없다.
// will-change 는 마우스 기기(pointer-fine)에서만 건다.
// 터치 기기에서 걸면 위에 겹친 '서비스 선택' 캔버스까지 따로 합성되어 큰 층(약 44MB)을 매 프레임 다시 그린다 — iOS 탭 메모리 초과 원인.
export const mainHeroPanelImageClassName =
    'absolute top-[calc(var(--shot,0)*100%)] left-0 h-auto w-full -translate-y-[calc(var(--shot,0)*100%)] pointer-fine:group-data-scroll/panel:will-change-transform'
// 두 번째 화면(기술평가 평가완료) — 재생 절반을 넘기면(data-next) 0.5초 동안 나타나며 12 올라온다. 되돌리면 첫 화면으로.
export const mainHeroPanelNextClassName =
    'absolute inset-x-0 top-0 h-auto w-full translate-y-3 opacity-0 transition-[opacity,translate] duration-500 ease-roll group-data-next/panel:translate-y-0 group-data-next/panel:opacity-100 motion-reduce:transition-none'

// ── 왼쪽 스크롤 위치 표시 ──
// 막대 · 움직임 — 왼쪽 24 · 세로 가운데 고정, 줄 72 × 12, 막대 40 × 2 를 --s(기본 35%)만큼 줄여 쓴다.
// 바탕은 글자색 18%, 올린 줄은 왼쪽부터 진하게 채워지고(--f), 지금 구획(aria-current)은 늘 진하다(바탕색 0.3초 전환).
// 이름표(뱃지) — 바탕과 반대색 알약 · 모서리 8 · 15 굵게(main-snav-tooltip). 면은 막대색(main-strong — 라이트 짙은 회색 ·
// 다크 밝은 회색), 글자는 페이지 바탕색(main-feature-page)이라 어느 모드에서도 바탕에 묻히지 않는다.
// 어두운 바탕 위(히어로 영상이 화면을 덮는 동안 — nav 의 data-on-dark)에서는 막대가 흰색, 이름표는 검정 72% 면 + 뒤 흐림 6 · 흰 글자다.
// 그림자 · 테두리는 없다.
// 이름표는 올린 줄 가운데로 0.15초에 따라 움직이고(top · 투명도 · 색). 글자는 막대 끝에서 16 떨어진다(왼쪽 46 + 안쪽 10).
// PC(xl)에서만 보이고, 메뉴(전체 · 메가)가 열린 동안은 감춘다.
export const mainScrollNavClassName =
    'group/snav text-main-strong data-on-dark:text-main-intro-foreground fixed top-1/2 left-6 hidden -translate-y-1/2 xl:block [:root:has([data-header-menu-trigger][aria-expanded=true],[data-slot=navigation-menu-content][data-state=open])_&]:hidden'
export const mainScrollNavLinkClassName =
    'group/toc focus-visible:outline-ring relative block h-3 w-18 rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2'
export const mainScrollNavBarClassName =
    'main-snav-bar pointer-events-none absolute top-1.25 left-0 h-0.5 w-10 origin-left overflow-hidden transition-[background-color] duration-300 group-aria-[current]/toc:bg-current motion-reduce:transition-none'
export const mainScrollNavLabelClassName =
    'main-snav-tooltip bg-main-strong text-main-feature-page group-data-on-dark/snav:bg-black/72 group-data-on-dark/snav:text-main-intro-foreground group-data-on-dark/snav:backdrop-blur-sm pointer-events-none absolute left-11.5 -translate-y-1/2 rounded-main-control px-2.5 py-0.75 whitespace-nowrap opacity-0 transition-[opacity,top,color] duration-150 ease-roll data-on:opacity-100 motion-reduce:transition-none'

// 스크롤 안내(custom/main-home-scroll-cue) — 화면 아래 가운데 마우스 모양(PC 20×32 · 모바일 18×28) + 'SCROLL' 글자.
// 색은 글자색(currentColor) 하나 — 어두운 바탕 위(data-on-dark) 흰색, 그 밖은 진한 글자색. 숨김(data-off)은 투명 + 초점 제외(invisible).
// 그림자 · 움직임(data-nudge 동안 3번)은 styles/main-home.css main-scroll-cue. 본문 · 푸터 뒤에 두어 z-index 없이 위에 그린다.
// 태블릿 · 모바일(lg 미만)은 영상 카드 아래 여백(16) 위로 20 띄워 36 + 아래 홈 표시줄(safe area) — 슬로건과의 간격은 styles/main-home.css main-stage-copy.
export const mainScrollCueClassName =
    'main-scroll-cue group/cue text-main-strong data-on-dark:text-main-intro-foreground focus-visible:outline-ring fixed bottom-8 left-1/2 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-1.25 rounded-md px-1.5 py-0.5 transition-[color,opacity,visibility] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 data-off:invisible data-off:opacity-0 max-lg:bottom-[calc(--spacing(9)+env(safe-area-inset-bottom))] max-md:gap-1'
export const mainScrollCueMouseClassName =
    'main-scroll-cue-mouse flex h-8 w-5 justify-center rounded-full border-2 border-current opacity-90 transition-[opacity,box-shadow,transform] duration-200 group-hover/cue:opacity-100 max-md:h-7 max-md:w-4.5'
export const mainScrollCueWheelClassName =
    'main-scroll-cue-wheel mt-1.25 h-1.75 w-0.75 rounded-full bg-current max-md:h-1.5'
export const mainScrollCueTextClassName = 'typo-main-scroll-cue-bold main-scroll-cue-text ps-px whitespace-nowrap'
