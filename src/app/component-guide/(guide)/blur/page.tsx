// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Image from 'next/image'
import CodeBlock from '@/components/custom/code-block'
import CopyChip from '@/components/custom/copy-chip'
import {GuideBulletList, GuideStepList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import {Table} from '@/components/custom/table'
import tokens from '@tokens'

export const metadata: Metadata = {title: '흐림 (Blur)'}

// 동적 키 조합은 Tailwind 가 스캔하지 못하므로 실제 클래스명을 리터럴로 보관한다.
// 키 타입이 tokens.effect.blur 라 토큰을 추가하고 여기 빠뜨리면 typecheck 가 실패한다.
const BLUR_CLASS: Record<keyof typeof tokens.effect.blur, string> = {
    xs: 'blur-xs',
    sm: 'blur-sm',
    md: 'blur-md',
    lg: 'blur-lg',
}
const BLUR_CLASS_BY_NAME = new Map<string, string>(Object.entries(BLUR_CLASS))

const BASIC_CODE = `{/* 요소 자체를 흐리게 — 장식 그림 */}
<Image src={decoration} alt="" className="blur-md" />

{/* 뒤를 흐리게 — 반투명 면 아래가 비쳐 보일 때(헤더 · 하단 고정 바) */}
<div className="bg-cta-surface backdrop-blur-md">…</div>`

// 공용 단계 밖의 흐림 — 쓰는 곳이 정해져 있다.
const SCREEN_BLUR_COLUMNS = [
    {key: 'class', header: '클래스', align: 'start', rowHeader: true},
    {key: 'value', header: '값', align: 'start'},
    {key: 'where', header: '쓰는 곳', align: 'start', wrap: true},
] as const
const SCREEN_BLUR_ROWS = [
    {
        key: 'main-gallery-title',
        cells: [
            <CopyChip key="class" value="blur-main-gallery-title" />,
            <span key="value" className="text-foreground-subtle font-mono">
                16px
            </span>,
            '메인 홈 플랫폼 구획 제목이 나타나기 전 흐림(styles/main-home.css). 공용 단계에 16 이 없어 따로 둡니다.',
        ],
    },
    {
        key: 'glass-surface',
        cells: [
            <code key="class" className="text-foreground font-mono">
                glass-surface
            </code>,
            <span key="value" className="text-foreground-subtle font-mono">
                0.5px + 채도
            </span>,
            '메인 홈 ③ 데이터 유리 배지의 뒤 비침(globals.css). 유리 재질에 묶여 있어 따로 고르지 않습니다.',
        ],
    },
]

const RULE_ITEMS = [
    <>
        <code>blur-[10px]</code> 같은 임의 값은 쓰지 않습니다.
    </>,
    <>
        모달 뒤를 어둡게 할 때는 흐림 대신 <code>bg-overlay-*</code> 를 씁니다.
    </>,
    <>
        손으로 쓰는 CSS 에서는 <code>var(--blur-md)</code> 처럼 변수로 씁니다. 예: 검색 카드 테두리 글로우(
        <code>styles/select-search-form.css</code>)
    </>,
    <>글자나 정보를 담은 요소에는 쓰지 않습니다. 흐리게 만들면 읽을 수 없게 됩니다. [5.3.3]</>,
    <>
        흐림 처리한 장식 이미지는 <code>alt=&quot;&quot;</code> 로 두어 스크린리더가 건너뛰게 합니다. [5.1.1]
    </>,
    <>
        <code>src/app/tokens.css</code> 는 생성 파일이라 직접 고치지 않습니다.
    </>,
] as const

const CHANGE_STEPS = [
    {
        command: 'tokens.json',
        description: (
            <>
                <code>effect.blur</code> 에 px 값을 적습니다.
            </>
        ),
    },
    {command: 'yarn tokens', description: <>blur-* · backdrop-blur-* 를 다시 만듭니다.</>},
    {command: 'yarn verify', description: <>전체 검사를 통과시킵니다. 이 문서의 단계는 tokens.json 에서 갱신됩니다.</>},
] as const

const BlurGuidePage = () => (
    <GuidePageShell
        title="흐림 (Blur)"
        description="요소 또는 그 뒤를 흐리게 하는 blur-* · backdrop-blur-* 클래스입니다."
        related={['/component-guide/shadow', '/component-guide/overlay']}
    >
        <GuideSection
            name="적용 방식"
            description={
                <>
                    <code>blur-*</code> 는 요소 자체를, <code>backdrop-blur-*</code> 는 요소 뒤를 흐리게 합니다.
                    <br />둘 다 같은 단계 이름을 씁니다.
                </>
            }
        >
            <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="단계 (서비스 화면 공용)"
            description={
                <>
                    <code>tokens.json</code> 의 <code>effect.blur</code> 값 {Object.keys(tokens.effect.blur).length}
                    개입니다.
                </>
            }
        >
            <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {Object.entries(tokens.effect.blur).map(([name, px]) => (
                    <li key={name} className="border-border overflow-hidden rounded-xl border">
                        <div className="relative aspect-video overflow-hidden">
                            <Image
                                src="/blur-sample.png"
                                alt="navy 격자 위에 빛나는 중심 큐브가 있는 추상 기술 이미지"
                                draggable={false}
                                fill
                                sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                                className={`object-cover ${BLUR_CLASS_BY_NAME.get(name) ?? ''}`}
                            />
                        </div>
                        <div className="border-border flex flex-col gap-1 border-t px-4 py-3">
                            <CopyChip value={`blur-${name}`} />
                            <span className="typo-body-l-regular text-foreground-subtle font-mono">
                                --blur-{name} · {px}px
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </GuideSection>

        <GuideSection name="전용 값" description="공용 단계가 아닌 흐림입니다. 적힌 곳에서만 씁니다.">
            <Table
                size="md"
                caption="공용 단계가 아닌 흐림과 쓰는 곳"
                columns={SCREEN_BLUR_COLUMNS}
                rows={SCREEN_BLUR_ROWS}
            />
        </GuideSection>

        <GuideSection name="사용 규칙">
            <GuideBulletList items={RULE_ITEMS} />
        </GuideSection>

        <GuideSection name="바꾸는 법">
            <GuideStepList steps={CHANGE_STEPS} />
        </GuideSection>
    </GuidePageShell>
)

export default BlurGuidePage
