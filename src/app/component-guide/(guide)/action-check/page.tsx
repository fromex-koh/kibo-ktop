// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import ActionCheckDemo from './action-check-demo'

export const metadata: Metadata = {title: 'ActionCheck'}

const USAGE_CODE = `import {ActionCheck} from '@/components/custom/action-check'

<ActionCheck aria-label="제출이 완료되었습니다" />`

const SIZE_CODE = `{/* 기본 — size.action-check 토큰(150px) */}
<ActionCheck />

{/* 직접 지정 — px 숫자 */}
<ActionCheck size={96} />`

const DECORATIVE_CODE = `{/* 같은 뜻의 완료 문구가 바로 옆에 있으면 장식으로 처리 */}
<ActionCheck decorative />
<h2>제출이 완료되었습니다</h2>`

const STATE_ITEMS = [
    <>
        마운트되면 한 번 재생하고, 체크가 완성된 마지막 프레임에서 멈춥니다.
        <br />
        멈춘 순간 <code>onAnimationComplete</code> 가 한 번 호출됩니다.
    </>,
    <>
        <code>prefers-reduced-motion: reduce</code> 이면 움직임 없이 마지막 프레임을 바로 보여 줍니다.
    </>,
    <>
        색은 시맨틱 토큰(<code>--ds-primary</code> · <code>--ds-primary-foreground</code> ·{' '}
        <code>--ds-action-check-halo</code> · <code>--ds-background</code>)을 읽어 칠합니다.
        <br />
        테마가 바뀌면 다시 그립니다.
    </>,
]

const A11Y_ITEMS = [
    <>
        기본은 <code>role=&quot;img&quot;</code> + <code>aria-label</code> 입니다. 단독으로 완료를 전하면 상황에 맞는
        이름을 줍니다[5.1.1].
    </>,
    <>
        바로 옆 문구와 뜻이 겹치면 <code>decorative</code> 로 <code>aria-hidden</code> 처리해 중복 안내를 막습니다.
    </>,
    <>움직임 줄이기 설정을 따릅니다[6.3.1]. 한 번만 재생하고 멈추므로 정지 버튼은 두지 않습니다[6.2.2].</>,
    <>완료 상태를 애니메이션만으로 전하지 않고 제목 · 안내 문구와 함께 씁니다.</>,
]

const PROPS_ITEMS = [
    [
        'ActionCheck',
        'size',
        '정사각형 한 변(px)입니다. 생략하면 size.action-check 토큰을 쓰고, ViewportFitLayout 안에서는 화면 높이에 맞춰 줄어듭니다.',
        'undefined (150px)',
        'number',
    ],
    [
        'ActionCheck',
        'aria-label',
        '접근 가능한 이름입니다(role="img"). decorative 이면 쓰지 않습니다.',
        '"작업이 완료되었습니다"',
        'string',
    ],
    ['ActionCheck', 'decorative', '접근성 트리에서 제외합니다(aria-hidden).', 'false', 'boolean'],
    [
        'ActionCheck',
        'onAnimationComplete',
        '마지막 프레임에 멈췄을 때 호출합니다. 움직임 줄이기 상태에서도 호출됩니다.',
        'undefined',
        '() => void',
    ],
    [
        'ActionCheck',
        'className · div props',
        '래퍼 div 에 전달합니다. children · role 은 받지 않고, style 의 width · height 는 size 가 덮습니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'role'>",
    ],
] as const

const ActionCheckGuidePage = () => (
    <GuidePageShell
        title="ActionCheck"
        description="화면에 들어오면 한 번 재생하고 체크가 완성된 마지막 프레임에서 멈추는 Lottie 완료 애니메이션입니다."
        related={['/component-guide/check-toast', '/component-guide/viewport-fit-layout', '/component-guide/motion']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    완료 화면에 두면 마운트될 때 자동으로 재생합니다.
                    <br />
                    애니메이션 파일은 <code>public/animations/action-check.json</code> 이며 필요할 때 불러옵니다.
                </>
            }
        >
            <div className="bg-background border-border flex min-h-64 items-center justify-center rounded-xl border p-6">
                <ActionCheckDemo />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="ActionCheck 기본 코드 복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>size</code> 로 크기를 바꿉니다. 기본은 <code>size.action-check</code> 토큰(150px)입니다.
                </>
            }
        >
            <CodeBlock code={SIZE_CODE} language="tsx" copyLabel="ActionCheck 크기 코드 복사" />
        </GuideSection>

        <GuideSection name="상태">
            <GuideBulletList items={STATE_ITEMS} />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
            <CodeBlock code={DECORATIVE_CODE} language="tsx" copyLabel="ActionCheck 장식용 코드 복사" />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="ActionCheck Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ActionCheckGuidePage
