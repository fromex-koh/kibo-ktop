import {cva, type VariantProps} from 'class-variance-authority'

// 메인 홈 CTA 버튼 스타일(composite/main-cta-link) — 예시 화면의 버튼(.btn)과 같은 모양 3종 × 크기 2종.
//   tone   primary(파란 · 시작하기 첫 버튼) · line(선 · 어두운 면 위) · float(떠 있는 흰 면 · 소개 서비스 목록)
//   size   md(높이 48 · 좌우 22 · 16) · sm(높이 40 · 좌우 16 · 14)
// 공통 — 알약 · 굵게 600 · 글자 ↔ 화살표 8 · 눌림 0.97 배(동작 줄이기면 크기 그대로 — 색만 바뀐다) · 가리키면 화살표가 오른쪽으로 3 밀린다(group/cta).
// 초점 — 링 색(ring) 2px · 바깥 3px[6.1.2]. 색 · 그림자는 styles/main-cta.css 'main-cta-*'(라이트 · 다크는 시맨틱 토큰).
export const mainCtaVariants = cva(
    'group/cta outline-ring inline-flex items-center justify-center gap-2 rounded-full leading-none font-semibold whitespace-nowrap transition-[scale,background-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-solid active:scale-97 motion-reduce:transition-none motion-reduce:active:scale-100',
    {
        variants: {
            tone: {
                primary: 'main-cta-primary',
                line: 'main-cta-line',
                float: 'main-cta-float',
            },
            size: {
                md: 'h-12 px-5.5 text-base',
                sm: 'h-10 px-4 text-sm',
            },
        },
        defaultVariants: {tone: 'primary', size: 'md'},
    },
)
export type MainCtaVariantProps = VariantProps<typeof mainCtaVariants>

// 화살표 — 16 · 가리키거나 초점이 가면 오른쪽으로 3(0.25초).
export const mainCtaArrowClassName =
    'size-4 shrink-0 transition-transform duration-250 ease-roll group-hover/cta:translate-x-0.75 group-focus-visible/cta:translate-x-0.75 motion-reduce:transition-none'
