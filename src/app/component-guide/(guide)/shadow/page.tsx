// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import CodeBlock from '@/components/custom/code-block'
import CopyChip from '@/components/custom/copy-chip'
import {GuideBulletList, GuideStepList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Table} from '@/components/custom/table'
import tokens from '@tokens'

export const metadata: Metadata = {title: '그림자 (Shadow)'}

// 동적 키 조합은 Tailwind 가 스캔하지 못하므로 실제 클래스명을 리터럴로 보관한다.
// 키 타입이 tokens.effect.shadow 라 토큰을 추가하고 여기 빠뜨리면 typecheck 가 실패한다.
const SHADOW_CLASS: Record<keyof typeof tokens.effect.shadow, string> = {
    '1': 'shadow-1',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    device: 'shadow-device',
    popover: 'shadow-popover',
    lift: 'shadow-lift',
}
const SHADOW_CLASS_BY_NAME = new Map<string, string>(Object.entries(SHADOW_CLASS))

const shadowEntries = Object.entries(tokens.effect.shadow)

// "black.5" → "--raw-black-a5" (alpha primitive 참조를 생성된 변수명으로 표시)
const rawVar = (ref: string): string => {
    const [name, step] = ref.split('.')
    return `--raw-${name}-a${step}`
}

// 단계마다 쓰는 곳 — tokens.json 에 사용처가 없어 여기 적는다. 키 타입이 tokens.effect.shadow 라 빠지면 typecheck 가 실패한다.
const SHADOW_USAGE: Record<keyof typeof tokens.effect.shadow, string> = {
    '1': '새 화면의 기본. 카드 · 떠 있는 버튼 · 고정 액션 바',
    sm: 'shadcn 컴포넌트가 쓰는 단계',
    md: 'shadcn 컴포넌트가 쓰는 단계',
    lg: 'shadcn 컴포넌트가 쓰는 단계. 다크에서는 흰 빛이 됩니다',
    device: '노트북 · 휴대폰 같은 기기 그림. 다크에서도 검정입니다',
    popover: '헤더 메가 메뉴 · 메인 홈 카드 속 떠 있는 판. 다크에서도 검정입니다',
    lift: '서비스 소개 무대 그림(검색칸 · 칩 · 보고서 종이)의 넓고 옅은 그림자. 다크에서도 검정입니다',
}
const SHADOW_USAGE_BY_NAME = new Map<string, string>(Object.entries(SHADOW_USAGE))

const BASIC_CODE = `<div className="bg-card rounded-lg border shadow-1">카드</div>`

const GLASS_COLUMNS = [
    {key: 'preview', header: '미리보기', align: 'start'},
    {key: 'class', header: '클래스 (클릭 복사)', align: 'start', rowHeader: true},
    {key: 'usage', header: '쓰는 곳', align: 'start', wrap: true},
] as const

const RULE_ITEMS = [
    <>
        새 화면에는 <code>shadow-1</code> 을 먼저 씁니다.
    </>,
    <>
        <code>shadow-[0_4px_8px_...]</code> 같은 임의 값과 색 리터럴은 쓰지 않습니다.
    </>,
    <>
        다크 화면에서도 검정 그림자가 필요하면 <code>shadow-lg</code> 대신 <code>shadow-device</code> ·{' '}
        <code>shadow-popover</code> 를 씁니다.
    </>,
    <>
        그림자만으로 영역을 구분하지 않습니다. 경계는 <code>border-border</code> 로 함께 표시합니다. [KWCAG 5.3.5]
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
                공용 단계는 <code>effect.shadow</code>, 유리 재질은 <code>glass.shadow</code> 를 고칩니다. 색은 light ·
                dark 를 둘 다 적습니다.
            </>
        ),
    },
    {command: 'yarn tokens', description: <>CSS 를 다시 만듭니다.</>},
    {command: 'yarn verify', description: <>전체 검사를 통과시킵니다. 이 문서의 표는 tokens.json 에서 갱신됩니다.</>},
] as const

const ShadowGuidePage = () => (
    <GuidePageShell
        title="그림자 (Shadow)"
        description="면의 높이와 구분을 나타내는 shadow-* 클래스입니다."
        related={['/component-guide/radius', '/component-guide/blur']}
    >
        <GuideSection
            name="적용 방식"
            description={
                <>
                    <code>shadow-*</code> 클래스로 적용합니다. 그림자 색은 라이트 · 다크에서 자동으로 바뀝니다.
                </>
            }
        >
            <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="단계 (서비스 화면 공용)"
            description={
                <>
                    <code>tokens.json</code> 의 <code>effect.shadow</code> 값 {shadowEntries.length}개입니다.
                </>
            }
        >
            <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {shadowEntries.map(([name, value]) => (
                    <li key={name} className="border-border flex flex-col overflow-hidden rounded-xl border">
                        <div className="bg-background flex aspect-video items-center justify-center">
                            <span
                                aria-hidden="true"
                                className={`bg-card border-border size-16 rounded-lg border ${SHADOW_CLASS_BY_NAME.get(name) ?? ''}`}
                            />
                        </div>
                        <div className="border-border flex flex-1 flex-col gap-2 border-t px-4 py-3">
                            <CopyChip value={SHADOW_CLASS_BY_NAME.get(name) ?? ''} />
                            <p className="typo-body-l-regular text-label-foreground">
                                {SHADOW_USAGE_BY_NAME.get(name)}
                            </p>
                            <span className="typo-body-m-regular text-foreground-subtle font-mono">
                                x {value.x} · y {value.y} · blur {value.blur} · spread {value.spread} (px)
                            </span>
                            <span className="typo-body-m-regular text-foreground-subtle font-mono break-all">
                                light {rawVar(value.color.light)} · dark {rawVar(value.color.dark)}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </GuideSection>

        <GuideSection name="전용 값">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="유리 재질 (shadow-glass)"
                    description={
                        <>
                            메인 홈 ③ 데이터 유리 배지의 겹 그림자입니다. 값은 <code>tokens.json</code> 의{' '}
                            <code>glass.shadow</code> 에서 바꿉니다.
                        </>
                    }
                >
                    <Table
                        size="md"
                        caption="유리 재질 그림자 클래스와 쓰는 곳"
                        columns={GLASS_COLUMNS}
                        rows={[
                            {
                                key: 'shadow-glass',
                                cells: [
                                    <span
                                        key="preview"
                                        className="bg-background flex w-24 justify-center rounded-sm p-4"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="bg-card shadow-glass block size-10 rounded-md"
                                        />
                                    </span>,
                                    <CopyChip key="class" value="shadow-glass" />,
                                    <span key="usage" className="text-label-foreground">
                                        유리 배지 면(Badge glass). <code>glass-surface</code> 유틸에 같은 값이 들어 있어
                                        배지에는 따로 붙이지 않습니다.
                                    </span>,
                                ],
                            },
                        ]}
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="사용 규칙">
            <GuideBulletList items={RULE_ITEMS} />
        </GuideSection>

        <GuideSection name="바꾸는 법">
            <GuideStepList steps={CHANGE_STEPS} />
        </GuideSection>
    </GuidePageShell>
)

export default ShadowGuidePage
