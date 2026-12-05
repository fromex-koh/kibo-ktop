// 메인 홈 ② 평가 · 분석 스타일. 문구는 content/main/main-home.ts(MAIN_HOME_FEATURES),
// 움직임은 custom/main-home-features.tsx, 카드 면 바탕 · 카드 그림(500 × 600 무대)은 styles/main-home-features.css,
// 키워드 낱말 · 칩 · 띠는 styles/main-home.css '메인 홈 ② 평가 · 분석' 블록.
//
// 카드 상태(카드 뿌리 group/feat 의 data-*)
//   · data-open  가리킨 카드 — 마우스 · 키보드 초점이 간 카드 하나(PC). 결과 상태가 되고 그 카드의 키워드 낱말로 칩이 간다(폭은 그대로).
//   · data-done  결과 상태 — 가리킨 카드(동작 줄이기면 모든 카드). 그림이 진행 중 모습 → 결과 모습으로 바뀐다.
//   · data-live  카드가 화면 안 — 평소 반복 동작(도는 고리 · 차오르는 막대 · 흔들림)은 화면 안일 때만 돈다.
// 배치 — PC(xl, 1280 이상)는 세 장이 간격 없이 같은 폭으로 한 줄을 채운다(카드 면 비율 448 : 537).
//        태블릿 · 모바일은 한 장씩(최대 448) 가운데에 세로로 쌓는다. 글 · CTA 는 모든 배치에서 늘 보인다.

// ── 구획 · 제목 ──
export const mainFeaturesClassName = 'bg-main-feature-page overflow-x-clip pt-main-section'
// 머리 — 제목(main-title 28 · 36 · 48) → 키워드 줄(main-subtitle 22 · 28 · 32) 사이를 40(PC 80) 띄워 두 단계로 읽히게 한다.
// 키워드 줄도 제목과 같은 진한 글자(main-strong)다.
export const mainFeaturesHeadClassName = 'text-main-strong flex flex-col items-center gap-10 px-4 text-center xl:gap-20'
// 글자색은 머리(mainFeaturesHeadClassName)에서 물려받는다 — 제목 · 키워드 줄 모두 메인 홈 진한 글자(main-strong).
export const mainFeaturesTitleClassName = 'typo-main-title-bold break-keep'
// 키워드 줄 — '기술력을 등급, 보고서, 지수 세 가지로 확인합니다'. 결과 상태 카드의 낱말로 파란 칩 하나가 미끄러져 간다
// (styles/main-home.css main-feature-keyword*). 줄은 화면에 들어오면 떠오른다(제목 글자가 다 떠오른 뒤 — 0.3초 늦게).
export const mainFeaturesKeywordsClassName =
    'typo-main-subtitle-bold break-keep transition-[opacity,translate] delay-300 duration-900 ease-roll motion-safe:data-[revealed=false]:translate-y-7 motion-safe:data-[revealed=false]:opacity-0 motion-reduce:transition-none'
// 키워드 뒤 문구('세 가지로 확인합니다') — 태블릿 · 모바일(xl 미만)은 다음 줄로 내려 키워드 줄이 한 덩어리로 읽히게 한다.
export const mainFeaturesKeywordsAfterClassName = 'max-xl:block'
// 낱말 묶음 — 칩 자리 계산의 기준(relative). 줄바꿈 없이 한 덩어리로 두고, 앞뒤 문구와 0.16em 띄운다.
export const mainFeaturesKeywordsGroupClassName = 'main-feature-keywords relative inline-block whitespace-nowrap'
export const mainFeaturesKeywordClassName = 'main-feature-keyword'
export const mainFeaturesKeywordSepClassName = 'main-feature-keyword-sep'
export const mainFeaturesKeywordChipClassName = 'main-feature-keyword-chip'

// ── 카드 줄 ──
// 키워드 줄 → 카드 줄 40(PC 80) — 제목 → 키워드 줄 간격과 같다.
export const mainFeaturesRowWrapClassName = 'grid-layout mt-10 xl:mt-20'
// 카드 = [카드 면(그림 + 원형 화살표 CTA)] + [아래 글(제목 두 줄 · 서비스 이름)].
// 등장 — 줄이 화면 아래 12% 선 위로 올라오면(data-revealed) 카드가 0.09초 간격으로 28 아래에서 떠오른다.
// PC — 3칸이 간격 없이 붙는다. 줄 폭은 머리 · 바깥 그리드(넓은 화면 1600)를 따라가지 않고 콘텐츠 폭(max-w-content 1200)에서 멈춰
//        가운데에 놓인다 — 카드 한 장이 400 × 480 을 넘지 않아 한 화면에 다 담긴다.
// 태블릿 · 모바일 — 카드가 40 간격으로 세로로 쌓인다(카드 면은 둥근 낱장).
export const mainFeaturesRowClassName =
    'group/row main-reveal-children relative col-span-full mx-auto flex w-full max-w-content flex-col gap-10 xl:grid xl:grid-cols-3 xl:gap-0'
// 카드 전체가 링크(next/link) — 어디를 눌러도 이동한다. 링크 이름은 카드 글(제목 두 줄 + 서비스 이름)이다[6.4.3].
// group/round-arrow — 카드를 가리키거나 초점이 가면 안쪽 원형 화살표(RoundArrowMark)가 hover · focus 모습이 된다.
// 초점 링 2px · 안쪽 2px[6.1.2] — 카드 위에 덮은 ::after 에 그린다. PC 는 카드가 간격 없이 붙어 있어 바깥에 그리면 다음 카드가
// 링 오른쪽을 덮고, 카드 자체에 안쪽으로 그리면 위에 그려지는 카드 면(그림)이 링을 덮기 때문이다. 링크 자체의 기본 윤곽선은 이 링으로 대신한다.
export const mainFeatureCardClassName =
    'group/feat group/round-arrow after:outline-ring focus-visible:after:outline-ring relative flex w-full min-w-0 flex-col outline-none transition-main-feature-card after:pointer-events-none after:absolute after:inset-0 focus-visible:after:-outline-offset-2 focus-visible:after:outline-2 focus-visible:after:outline-solid motion-safe:group-data-[revealed=false]/row:translate-y-7 motion-safe:group-data-[revealed=false]/row:opacity-0 motion-reduce:transition-none max-xl:mx-auto max-xl:max-w-112'
// 카드 면 — 옅은 남회색 면 + 위쪽 카드 색 빛(styles/main-home-features.css main-fx-surface, data-tone) 위에 고운 노이즈 결(main-grain).
// 비율은 그림 무대에 맞춘 실제 비율(448 : 537). PC 는 각지게 붙이고, 태블릿 · 모바일 낱장은 둥근 card 모서리.
export const mainFeaturePanelClassName =
    'main-fx-surface main-grain relative aspect-[448/537] overflow-hidden max-xl:rounded-main-card'
// 원형 화살표 — 카드 면 오른쪽 아래 꾸밈 원(composite/round-arrow-link 의 RoundArrowMark) 48. 아래 끝 · 오른쪽 끝에서 28 띄운다.
export const mainFeatureLinkClassName = 'absolute right-7 bottom-7 size-12'
// 아래 글 — 카드 면에서 28(태블릿 · 모바일 18) 아래 · [제목 두 줄 → 서비스 이름 8(태블릿 · 모바일 4)], 좌우 8 들여 카드 면 모서리에서 살짝 띄운다.
// 제목은 본문색보다 한 단계 부드러운 진회색(label-foreground — gray.700 / 다크 gray.100).
export const mainFeatureCopyClassName = 'flex flex-col gap-1 px-2 pt-4.5 xl:gap-2 xl:pt-7'
export const mainFeatureTitleClassName = 'typo-main-item-title-bold text-label-foreground break-keep'
// 서비스 이름 — 카드를 가리키거나 초점이 가면 링크 색(primary)으로 0.2초에 바뀐다.
export const mainFeatureLabelClassName =
    'typo-main-body-regular text-foreground-subtle group-hover/feat:text-primary group-focus-visible/feat:text-primary break-keep transition-colors duration-200 motion-reduce:transition-none'

// ── 흐르는 키워드 띠 ──
// 띠 바탕 — 무늬 없이 구획 바탕 그대로. 아래 여백은 두지 않는다 — 다음 구획(데이터)이 화면 한 칸이고 내용을 세로 가운데에 둬
// 제목 위에 남는 높이가 곧 흐르는 글 → 데이터 제목 간격이 된다. 모든 화면에서 같은 규칙이라 간격이 화면 높이에 비례한다(PC 와 같은 비율).
export const mainFeaturesBandClassName = 'pt-main-section'
// 띠 제목 — 구획의 두 번째 단계 문장: 구획 제목(main-title 28 · 36 · 48) > 띠 제목(main-subtitle 22 · 28 · 32) > 카드 제목(main-item-title 18 · 20).
// 글자색은 감싼 쪽(mainFeaturesBandHeadClassName)에서 물려받는다 — ScrubText 가 cn 으로 합칠 때 크기 · 색 text-* 가 겹쳐 하나가 지워지지 않게.
export const mainFeaturesBandHeadClassName = 'text-main-strong'
// 차오르기 전 글자 — 라이트 gray.700 · 다크 gray.100 의 20%(label-foreground/20)로 옅게 두고, 스크롤에 맞춰 진한 글자(main-strong)로
// 0.12초에 차오른다. 공용 ScrubText 의 키컬러 번쩍임은 메인 홈에서는 쓰지 않는다. 메인 홈 연출은 고객사 요청으로 명도 대비(5.3.3)를 보류한다.
// 움직임 줄이기면 차오름 계산이 없어 data-on 이 붙지 않으므로, 옅은 상태는 motion-safe 에서만 건다(처음부터 진한 글자).
export const mainFeaturesBandTitleClassName =
    'typo-main-subtitle-bold px-4 text-center break-keep [&_[data-char]]:duration-120 [&_[data-char]]:ease-linear motion-safe:[&_[data-char]:not([data-on])]:text-label-foreground/20 [&_[data-char][data-on]]:animate-none'
// 띠 묶음 — 꾸밈(조작 없음). 마우스를 올려도 멈추지 않는다.
export const mainFeaturesMarqueeGroupClassName = 'pointer-events-none mt-10 flex flex-col gap-2.5 md:mt-12 xl:mt-14'
// 글자색(main-strong 10%)은 여기서 물려준다 — 글자 쪽에 두면 cn 이 크기(text-main-feature-marquee)와 같은 text-* 로 보고 지운다.
export const mainFeaturesMarqueeClassName = 'main-feature-marquee-mask text-main-strong/10 overflow-hidden'
export const mainFeaturesMarqueeTrackClassName =
    'motion-safe:animate-marquee flex w-max animation-reverse motion-reduce:w-auto motion-reduce:flex-wrap'
export const mainFeaturesMarqueeTextClassName =
    'text-main-feature-marquee pr-main-feature-marquee shrink-0 whitespace-nowrap motion-reduce:whitespace-normal'
