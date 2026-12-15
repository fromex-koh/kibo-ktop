// 메인 홈 ④ 플랫폼(카드 격자) 스타일. 문구는 content/main/main-home.ts(MAIN_HOME_GALLERY),
// 움직임은 custom/main-home-gallery.tsx(스크롤 진행에 맞춰 style 을 넣는다), 변수를 쓰는 모양은 styles/main-home.css '메인 홈 ⑤' 블록.
// 구획 상태 — data-motion(고정 연출) · data-in(영역 위쪽이 화면 60% 를 지남: 세로 카드 · 문구 제목 등장) · data-drawn(도형 그리기, 한 번).
// 모든 화면 폭에서 같은 연출이다 — 모바일(767 이하)은 큰 카드 4장이 화면 폭에 들어오게 격자를 줄인다(--gfit) · 375 미만은 격자를 숨긴다.
// 동작 줄이기면 문구 → 격자(다 펼친 모습) → 어두운 바탕 마지막 문구를 위아래로 그대로 보여 준다.

export const mainGalleryClassName = 'group/gal main-gallery bg-main-night-stage relative h-main-gallery'
export const mainGalleryStickyClassName =
    'bg-main-gallery-stage relative flex flex-col overflow-hidden pt-main-section group-data-motion/gal:sticky group-data-motion/gal:top-0 group-data-motion/gal:block group-data-motion/gal:h-screen group-data-motion/gal:pt-0'
// 어두워지는 막 · 카메라(확대 · 흐림 층)
export const mainGalleryOverlayClassName =
    'bg-main-night-stage pointer-events-none absolute inset-0 hidden opacity-0 group-data-motion/gal:block'
export const mainGalleryCamClassName =
    'relative overflow-hidden group-data-motion/gal:absolute group-data-motion/gal:inset-0 group-data-motion/gal:overflow-visible group-data-motion/gal:will-change-transform'
export const mainGalleryGridClassName =
    'relative left-1/2 flex w-max -translate-x-1/2 main-gallery-grid group-data-motion/gal:absolute'
export const mainGalleryColClassName = 'main-gallery-col flex shrink-0 flex-col'
export const mainGalleryCardClassName = 'main-gallery-card relative shrink-0 overflow-hidden'
// 타일 — 처음엔 반 크기로 숨어 있다가 순서대로 커지며 나타난다(값은 스크립트). 정지 배치는 처음부터 보인다.
// 모바일에서 타일이 나타나는 구간(data-tiling — 스크립트가 모바일에서만 붙인다)에만 따로 층으로 올린다(모양은 같다).
export const mainGalleryTileClassName =
    'group-data-motion/gal:-z-10 group-data-motion/gal:scale-50 group-data-motion/gal:opacity-0 group-data-tiling/gal:will-change-[scale,opacity]'
// 빈 타일 — 반투명 회청색 평평한 면(bg-main-gallery-blank). 그중 두 장(content 의 isDotted)은 가운데가 진한 점무늬(main-gallery-dots).
// 카드 격자의 모든 카드에 박스 노이즈(main-grain)를 덮는다.
export const mainGalleryBlankClassName = 'bg-main-gallery-blank main-grain'
export const mainGalleryBlankDotsClassName = 'main-gallery-dots'
// 세로 카드 — 영역에 들어오면 아래에서 올라온다(서비스 순 0.08초 간격 --p). 높이 · 세로 위치는 스크롤에 맞춰 스크립트가 바꾼다.
export const mainGalleryTallWrapClassName =
    'w-(--card) shrink-0 translate-y-30 opacity-0 transition-[opacity,translate] delay-(--wo) group-data-in/gal:delay-(--wd) duration-800 ease-roll group-data-in/gal:translate-y-0 group-data-in/gal:opacity-100 group-not-data-motion/gal:translate-y-0 group-not-data-motion/gal:opacity-100 motion-reduce:transition-none'
export const mainGalleryTallClassName =
    'bg-main-gallery-bold main-grain aspect-main-gallery-tall h-auto will-change-[transform,height] group-not-data-motion/gal:aspect-square'
// 세로 카드 색 — 파랑 4단계(서비스별 다른 색상을 쓰지 않는다). 값은 tokens.json main-gallery-<서비스>-from · -to.
export const mainGalleryToneClassNames = {
    tech: 'main-gallery-tone-tech',
    patent: 'main-gallery-tone-patent',
    bigx: 'main-gallery-tone-bigx',
    carbon: 'main-gallery-tone-carbon',
} as const

// 안쪽 여백 28(286 기준 — 메인 홈 여백 단계 card 의 PC 값. 타일 크기에 맞춰 --gk 로 함께 줄어든다).
// 카드 속 그림(286 기준 → --gk 배율) — 세로 카드: 서비스명 · 한 줄 · 큰 도형(아래 붙음), 수치 타일: 꼬리표 · 큰 수치 · 설명.
export const mainGalleryArtClassName =
    'main-gallery-art absolute top-0 left-0 flex flex-col p-7 tracking-main-art break-keep'
export const mainGalleryBoldNameClassName = 'text-main-gallery-name text-main-intro-foreground'
// 서비스 카드 한 줄 설명 — 이름(36 굵게) 다음 단계: 18 중간굵기 · 흰 82%. 이름과 12 띄워 한 묶음으로 읽힌다.
export const mainGalleryBoldSubClassName = 'mt-3 text-lg leading-snug font-medium text-main-intro-foreground/82'
// 도형 — 카드 안쪽 폭을 꽉 채우고(240 : 170 비율) 카드 아래쪽에 붙는다.
export const mainGallerySvgClassName = 'main-gallery-svg mt-auto block h-auto w-full overflow-visible'
// 수치 타일 — [카테고리 · 큰 수치 · 설명] 한 묶음을 가운데 세로 카드 줄 쪽에 붙인다: 위 칸은 타일 아래쪽, 아래 칸(data-below)은 타일 위쪽.
export const mainGalleryStatTileClassName = 'group/tile bg-main-gallery-tile main-gallery-tile-fade main-grain'
// 글 묶음 두 단계 — 글(제목 묶음 · 설명 12) > 제목 묶음(카테고리 · 큰 수치 6). 안쪽일수록 가깝게 둬 무엇이 한 덩어리인지 읽힌다.
// 위 칸이면 mt-auto 로 타일 아래쪽(가운데 쪽)에, 아래 칸(data-below)이면 타일 위쪽에 붙는다.
export const mainGalleryStatTextClassName = 'mt-auto flex flex-col gap-3 group-data-below/tile:mt-0'
export const mainGalleryStatHeadClassName = 'flex flex-col items-start gap-1.5'
// 글 위계(286 기준) — 가운데 서비스명 36 굵게 > 붙은 타일 큰 수치 · 단어 제목 28 중간굵기(제목색) > 설명 14 보통(진한 글자색) > 카테고리 12 굵게(키컬러 글자만).
export const mainGalleryStatTagClassName = 'text-primary-strong text-xs leading-snug font-semibold'
export const mainGalleryStatBigClassName = 'text-main-gallery-big text-main-strong'
export const mainGalleryStatUnitClassName = 'text-main-gallery-unit ml-0.75'
// 설명 — 보조색보다 한 단계 진한 글자색(label-foreground)으로 또렷하게.
export const mainGalleryStatCaptionClassName = 'text-label-foreground text-sm leading-normal font-normal'

// 처음 문구(왼쪽 위) · 마지막 문구(어두운 화면 가운데). 글자 크기 — 제목 --gal-title(64 · 52 · 48 · 36) · 이끄는 글 --gal-body(18 · 16),
// 제목 → 이끄는 글 간격 --tgap(24 · 20 · 16 — 처음 문구) · 24(모바일 16 — 마지막 문구). 값은 styles/main-home.css .main-gallery.
// 정지 배치(동작 줄이기)는 문구 → 격자 → 마지막 문구를 위아래로 쌓는다(마지막 문구 위 96 · 위아래 안쪽 120).
export const mainGalleryCopyClassName =
    'order-first mx-auto mb-14 flex flex-col items-center gap-(--tgap) px-4 text-center main-gallery-copy group-data-motion/gal:absolute group-data-motion/gal:mx-0 group-data-motion/gal:mb-0 group-data-motion/gal:items-start group-data-motion/gal:px-0 group-data-motion/gal:text-left'
// 처음 문구 제목 — 파랑 번짐 글자(text-main-gallery-title-fill). 영역에 들어오면(data-in) 흐림 16 → 또렷하게 0.7초.
export const mainGalleryCopyTitleClassName =
    'text-main-gallery-title text-main-gallery-title-fill break-keep blur-main-gallery-title opacity-0 transition-[opacity,filter] duration-700 ease-roll group-data-in/gal:blur-none group-data-in/gal:opacity-100 group-not-data-motion/gal:blur-none group-not-data-motion/gal:opacity-100 motion-reduce:transition-none'
export const mainGalleryCopyTextClassName = 'text-main-gallery-body text-foreground-subtle break-keep'
export const mainGalleryLineBreakClassName = 'hidden md:block'
// 마지막 문구 설명 — 모든 화면에서 두 문장을 두 줄로 나눈다.
export const mainGalleryFutureLineBreakClassName = 'block'
// 설명 한 줄 — 폭에 들어가면 정해진 줄 그대로, 넘치는 화면(좁은 모바일)에서만 그 줄 안에서 고르게 나눠 줄바꿈한다(한 단어만 다음 줄로 떨어지지 않게).
export const mainGalleryFutureLineClassName = 'inline-block text-balance'
export const mainGalleryFutureClassName =
    'bg-main-night-stage mt-24 flex flex-col items-center justify-center gap-6 px-6 py-30 text-center max-md:gap-4 group-data-motion/gal:pointer-events-none group-data-motion/gal:absolute group-data-motion/gal:inset-0 group-data-motion/gal:z-10 group-data-motion/gal:mt-0 group-data-motion/gal:bg-transparent group-data-motion/gal:py-0 group-data-motion/gal:opacity-0'
// 마지막 문구 제목 — 옅은 글자 위로 파란 띠가 스크롤만큼 지나간다(text-main-gallery-band-fill, --band 는 스크립트).
export const mainGalleryFutureTitleClassName = 'text-main-gallery-title text-main-gallery-band-fill break-keep'
// 설명 — 흰 80%. 연출 중 패널 바탕은 투명(뒤 덮개가 밤색)이라, 글자 모양에만 밤색을 깔아(bg-clip-text) 대비 검사기가 실제 바탕(밤색)을 읽게 한다.
export const mainGalleryFutureTextClassName =
    'text-main-gallery-body text-main-intro-foreground/80 bg-main-night bg-clip-text break-keep'
