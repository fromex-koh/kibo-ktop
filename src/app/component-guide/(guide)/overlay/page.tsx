// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import CodeBlock from '@/components/custom/code-block'
import CopyChip from '@/components/custom/copy-chip'
import {GuideBulletList, GuideStepList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import {Table} from '@/components/custom/table'
import tokens from '@tokens'

export const metadata: Metadata = {title: '오버레이 (Overlay)'}

// bg-overlay-* 는 배경 전용 @utility 라 text-*·border-* 등은 만들어지지 않는다. 동적 키 조합은 Tailwind 가
// 스캔하지 못하므로 리터럴을 Record 로 나열한다. 키 타입이 tokens.overlay 라 누락하면 typecheck 가 실패한다.
const OVERLAY_CLASS: Record<keyof typeof tokens.overlay, string> = {
    sm: 'bg-overlay-sm',
    md: 'bg-overlay-md',
    lg: 'bg-overlay-lg',
    xl: 'bg-overlay-xl',
}
const OVERLAY_CLASS_BY_NAME = new Map<string, string>(Object.entries(OVERLAY_CLASS))

// "black.10" → "--raw-black-a10" (alpha primitive 참조를 생성된 변수명으로 표시)
const rawVar = (ref: string): string => {
    const [name, step] = ref.split('.')
    return `--raw-${name}-a${step}`
}

const BASIC_CODE = `<div className="bg-overlay-xl fixed inset-0" />`

// 단계별 쓰는 곳 — sm ~ lg 는 xl 보다 옅은 막이 필요할 때 고르는 단계라 정해진 사용처가 없다.
const OVERLAY_USAGE: Record<keyof typeof tokens.overlay, string> = {
    sm: 'xl 보다 옅은 막이 필요할 때',
    md: 'xl 보다 옅은 막이 필요할 때',
    lg: 'xl 보다 옅은 막이 필요할 때',
    xl: 'Dialog · Sheet 의 막(theme 에 지정) · 홈 공지 팝업',
}
const OVERLAY_USAGE_BY_NAME = new Map<string, string>(Object.entries(OVERLAY_USAGE))

// 메인 홈 전용 받침 — 화면 전체를 덮는 막이 아니라 영상 위 글자를 읽히게 하는 옅은 그라데이션이다(styles/main-home.css).
const SCREEN_SCRIM_COLUMNS = [
    {key: 'class', header: '이름', align: 'start', rowHeader: true},
    {key: 'what', header: '무엇', align: 'start', wrap: true},
] as const
const SCREEN_SCRIM_ROWS = [
    {
        key: 'stage',
        cells: [
            <code key="c" className="text-foreground font-mono">
                clip-main-stage-card ::after
            </code>,
            '히어로 영상 아래쪽 옅은 남색 어둠(높이 52% → 아래 끝 42%). 영상 위 흰 슬로건이 읽히게 깔고, 확대가 시작되면 사라집니다.',
        ],
    },
]

const RULE_ITEMS = [
    <>
        <code>bg-black/10</code> · <code>bg-[rgba(...)]</code> 같은 직접 투명도는 쓰지 않습니다.
    </>,
    <>
        배경 전용이라 <code>text-overlay-*</code> · <code>border-overlay-*</code> 는 없습니다.
    </>,
    <>Dialog · Sheet 는 theme 에 막이 지정돼 있으므로 사용처에서 다시 깔지 않습니다.</>,
    <>
        <code>src/app/tokens.css</code> 는 생성 파일이라 직접 고치지 않습니다.
    </>,
] as const

const CHANGE_STEPS = [
    {
        command: 'tokens.json',
        description: (
            <>
                <code>overlay</code> 에 light · dark 투명도를 둘 다 적습니다.
            </>
        ),
    },
    {command: 'yarn tokens', description: <>bg-overlay-* 를 다시 만듭니다.</>},
    {
        command: 'yarn verify',
        description: <>전체 검사를 통과시킵니다. 메인 홈 글자 받침은 styles/main-home.css 에서 따로 바꿉니다.</>,
    },
] as const

const OverlayGuidePage = () => (
    <GuidePageShell
        title="오버레이 (Overlay)"
        description="Dialog · Sheet 뒤 화면을 가리는 반투명 막(bg-overlay-*)입니다."
        related={['/component-guide/blur', '/component-guide/dialog']}
    >
        <GuideSection
            name="적용 방식"
            description={
                <>
                    <code>bg-overlay-*</code> 는 배경 전용 클래스입니다. 단계가 클수록 진합니다.
                    <br />
                    라이트 · 다크 모두 검정 반투명입니다 — 다크에서도 흰 막을 씌우지 않아 화면이 뿌옇게 뜨지 않습니다.
                </>
            }
        >
            <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="단계 (서비스 화면 공용)"
            description={
                <>
                    <code>tokens.json</code> 의 <code>overlay</code> 값입니다. 체커보드 위에 겹쳐 투명도를 보입니다.
                </>
            }
        >
            <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {Object.entries(tokens.overlay).map(([name, ref]) => (
                    <li key={name} className="border-border overflow-hidden rounded-xl border">
                        {/* 투명도를 보이려면 겹침이 필요해 데모에 한해 absolute 를 쓴다(ST-005 예외). */}
                        <div
                            className="relative aspect-video"
                            style={{
                                background:
                                    'repeating-conic-gradient(var(--raw-gray-300) 0% 25%, var(--raw-common-white) 0% 50%) 0 0 / 1.25rem 1.25rem',
                            }}
                        >
                            <span
                                aria-hidden="true"
                                className={`absolute inset-0 ${OVERLAY_CLASS_BY_NAME.get(name) ?? ''}`}
                            />
                        </div>
                        <div className="border-border flex flex-col gap-1 border-t px-4 py-3">
                            <CopyChip value={OVERLAY_CLASS_BY_NAME.get(name) ?? ''} />
                            <span className="typo-body-l-regular text-label-foreground">
                                {OVERLAY_USAGE_BY_NAME.get(name)}
                            </span>
                            <span className="typo-body-m-regular text-foreground-subtle font-mono break-all">
                                light {rawVar(ref.light)} · dark {rawVar(ref.dark)}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </GuideSection>

        <GuideSection
            name="전용 값"
            description={
                <>
                    화면을 가리는 막이 아니라, 메인 홈 영상 위 흰 글자를 읽히게 하는 옅은 그라데이션입니다.
                    <br />
                    값은 <code>styles/main-home.css</code> 에서 바꿉니다.
                </>
            }
        >
            <Table size="md" caption="메인 홈 글자 받침" columns={SCREEN_SCRIM_COLUMNS} rows={SCREEN_SCRIM_ROWS} />
        </GuideSection>

        <GuideSection name="사용 규칙">
            <GuideBulletList items={RULE_ITEMS} />
        </GuideSection>

        <GuideSection name="바꾸는 법">
            <GuideStepList steps={CHANGE_STEPS} />
        </GuideSection>
    </GuidePageShell>
)

export default OverlayGuidePage
