// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import ThemeToggle from '@/components/composite/theme-toggle'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock from '@/components/custom/guide-sub-block'

export const metadata: Metadata = {title: 'ThemeToggle'}

const USAGE_CODE = `import ThemeToggle from '@/components/composite/theme-toggle'

<ThemeToggle />`

const HOOK_CODE = `import {useThemeToggle} from '@/hooks/use-theme-toggle'

const {isMounted, isDark, label, toggleTheme} = useThemeToggle()`

const BEHAVIOR_ITEMS = [
    <>
        아이콘은 현재 상태가 아니라 전환될 모드를 보여 줍니다.
        <br />
        라이트에서는 달, 다크에서는 해입니다.
    </>,
    <>
        마운트 전(<code>isMounted</code> 가 <code>false</code>)에는 버튼과 같은 크기(<code>size-11</code>)의
        자리표시자를 그려
        <br />
        하이드레이션 불일치와 레이아웃 시프트를 막습니다.
    </>,
    <>
        전환 · 저장 · 탭 간 동기화는 <code>next-themes</code> 가 맡습니다. 기본 테마는 다크(
        <code>constants/theme.ts</code> 의 <code>DEFAULT_THEME</code>)입니다.
    </>,
    <>
        브라우저 상단 바 색(<code>meta theme-color</code>)도 테마를 따릅니다(<code>ThemeColorSync</code>).
        <br />색 값은 <code>THEME_BROWSER_COLOR</code> 에 있습니다. <code>menu-overlay</code> 토큰을 바꾸면 함께
        고칩니다.
    </>,
    <>
        iOS Safari 26 이상은 <code>meta theme-color</code> 대신 화면 위에 붙은 머리글 색을 상단 색으로 씁니다.
        <br />이 색은 스크롤할 때만 다시 읽어, 테마를 바꾸면 <code>ThemeColorSync</code> 가 스크롤을 1px 옮겼다
        되돌립니다.
    </>,
]

const A11Y_ITEMS = [
    <>
        아이콘만 보이므로 <code>aria-label</code> 로 전환 결과(&quot;다크 모드로 전환&quot;)를 알리고
        <br />
        내부 아이콘은 <code>aria-hidden=&quot;true&quot;</code> 입니다[5.1.1].
    </>,
    <>
        같은 문구를 <code>title</code> 로도 두어 마우스 사용자에게 보입니다.
    </>,
    <>
        <code>button</code> 이라 <kbd>Tab</kbd> 으로 포커스하고 <kbd>Enter</kbd> · <kbd>Space</kbd> 로
        실행합니다[6.1.1].
    </>,
]

const ThemeToggleGuidePage = () => (
    <GuidePageShell
        title="ThemeToggle"
        description="라이트 · 다크를 수동으로 바꾸는 아이콘 버튼입니다. 가이드 앱바처럼 버튼 면이 필요한 자리에서 씁니다."
        related={['/component-guide/button', '/component-guide/header']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    넘기는 props 가 없습니다.
                    <br />
                    상태와 라벨은 <code>useThemeToggle</code> 훅이 맡고, 컴포넌트는{' '}
                    <code>Button variant=&quot;ghost&quot; size=&quot;icon&quot;</code> 으로 생김새만 정합니다.
                </>
            }
        >
            <div className="bg-card border-border flex items-center gap-4 rounded-lg border p-6">
                <ThemeToggle />
                <p className="typo-body-l-regular text-label-foreground">눌러 보면 이 화면의 테마가 바뀝니다.</p>
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlock title="동작">
                <GuideBulletList items={BEHAVIOR_ITEMS} />
            </GuideSubBlock>
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    생김새가 다른 자리는 컴포넌트 대신 훅을 직접 씁니다.
                    <br />
                    헤더는 아이콘만 두므로 <code>useThemeToggle</code> 로 같은 상태 · 라벨을 받아 그립니다.
                </>
            }
        >
            <CodeBlock code={HOOK_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>
    </GuidePageShell>
)

export default ThemeToggleGuidePage
