import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// 프로젝트 커스텀 spacing 스케일(control-h·control-min-w·icon·segmented·glass)과 반경 · 전환 유틸리티를 twMerge 에 등록한다.
// 미등록 시 h-control-h-* / min-w-control-* / size-icon-* 같은 커스텀 유틸이 표준 유틸(h-auto·min-w-0 등)과
// 충돌 해소(dedupe)되지 않아 className 오버라이드가 무시된다(예: link 를 인라인으로 리셋 불가, 아이콘 버튼 min-w 제거 불가).
// shadcn 순정 cn 을 확장하는 예외 — SHADCN.md 의 "그럴 만한 이유가 있을 때만 cn 확장, 주석으로 남긴다" 에 해당.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      spacing: [
        "control-h-2xs",
        "control-h-xs",
        "control-h-sm",
        "control-h-md",
        "control-h-lg",
        "control-h-xl",
        "control-min-w-xs",
        "control-min-w-sm",
        "control-min-w-md",
        "control-min-w-lg",
        "icon-xs",
        "icon-sm",
        "icon-md",
        "icon-lg",
        "icon-xl",
        "icon-2xl",
        // 전환 트랙(SegmentedControl matte) 치수(tokens.json size.segmented-*)
        "segmented-track-inset",
        "segmented-item-x",
        // 메인페이지 유리 배지 치수(tokens.json size.glass-*)
        "glass-item-x",
        "glass-badge-h",
        "glass-badge-h-mobile",
      ],
      // 프로젝트 반경 토큰 — 미등록이면 rounded-panel 이 기본 rounded-* 를 대체하지 못한다.
      radius: ["panel", "intro-te-model", "intro-te-panel"],
      // 프로젝트 그림자 토큰 — 미등록이면 shadow-popover 가 셸 기본 shadow-md 를 대체하지 못한다.
      shadow: ["popover"],
    },
    // 전환 유틸리티(globals.css) — transition 그룹에 넣어야 Button · Badge 기본 transition-* 를 대체한다.
    classGroups: {
      transition: ["segmented-thumb-motion"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
