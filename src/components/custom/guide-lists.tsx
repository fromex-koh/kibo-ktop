import type {ReactNode} from 'react'

// [퍼블리싱 가이드 전용] 가이드 문서의 '사용 규칙 · 바꾸는 법 · 바꾼 뒤 확인' 에 쓰는 목록 두 가지.
//   · GuideBulletList — 순서 없는 규칙 · 확인 항목
//   · GuideStepList   — 순서대로 하는 단계(번호 + 명령/파일 이름 + 설명)

export const GuideBulletList = ({items}: {items: readonly ReactNode[]}) => (
    <ul className="typo-body-l-regular text-label-foreground flex list-disc flex-col gap-2 pl-5">
        {items.map((item, index) => (
            // 고정 목록이라 순서가 바뀌지 않아 순번을 key 로 쓴다.
            <li key={index}>{item}</li>
        ))}
    </ul>
)

type GuideStep = {command: string; description: ReactNode}

// 단계 수에 맞춰 PC 에서 한 줄에 놓는다 — Tailwind 는 리터럴 클래스만 만들므로 개수별로 적는다.
const STEP_GRID_CLASS: Record<number, string> = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-2 xl:grid-cols-4',
}

export const GuideStepList = ({steps}: {steps: readonly GuideStep[]}) => (
    <ol className={`grid gap-4 ${STEP_GRID_CLASS[steps.length] ?? 'md:grid-cols-2 xl:grid-cols-3'}`}>
        {steps.map((step, index) => (
            <li
                key={step.command}
                className="border-foreground-subtle/30 bg-pastel-neutral/40 flex items-start gap-3 rounded-sm border p-5"
            >
                <span className="bg-primary text-primary-foreground typo-caption-bold flex size-6 shrink-0 items-center justify-center rounded-full">
                    {index + 1}
                </span>
                <div className="flex min-w-0 flex-col gap-1">
                    <code className="typo-body-xl-bold text-foreground font-mono">{step.command}</code>
                    <p className="typo-body-l-regular text-label-foreground">{step.description}</p>
                </div>
            </li>
        ))}
    </ol>
)
