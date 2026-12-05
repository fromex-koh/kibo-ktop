// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import tokens from '@tokens'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable, {type PropsTableItem} from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import ToastDemo, {
    ToastActionDemo,
    ToastCompositionDemo,
    ToastEdgeCaseDemo,
    ToastLifecycleDemo,
    ToastPositionDemo,
} from './toast-demo'

export const metadata: Metadata = {title: 'Toast'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const SETUP_CODE = `import {Toaster} from '@/components/ui/sonner'

// 앱의 공통 레이아웃에 한 번만 배치합니다.
<ThemeProvider>
  {children}
  <Toaster />
</ThemeProvider>`

const USAGE_CODE = `import {toast} from 'sonner'

toast('변경사항을 저장했습니다.')

toast.success('제출이 완료되었습니다.', {
  description: '처리 결과는 진행현황에서 확인할 수 있습니다.',
})

toast.error('저장하지 못했습니다. 다시 시도해 주세요.')

toast('임시저장 내용을 삭제했습니다.', {
  action: {
    label: '되돌리기',
    onClick: restoreDraft,
  },
})`

const POSITION_CODE = `// 개별 토스트의 위치를 지정합니다.
toast('왼쪽 위에 표시됩니다.', {
  position: 'top-left',
})

// 모든 토스트의 기본 위치를 지정하려면 Toaster에 전달합니다.
<Toaster position="bottom-center" />`

const COMPOSITION_CODE = `toast('새로운 알림이 있습니다.', {
  icon: <Bell aria-hidden="true" />,
})

toast('변경사항을 저장했습니다.')

toast('제출이 완료되었습니다.', {
  description: '처리 결과는 진행현황에서 확인할 수 있습니다.',
})

toast('제출이 완료되었습니다.', {
  icon: <CircleCheck aria-hidden="true" />,
  description: '처리 결과는 진행현황에서 확인할 수 있습니다.',
})`

const ACTION_CODE = `// 액션 없음
toast('임시저장 내용을 삭제했습니다.')

// 액션 있음
toast('임시저장 내용을 삭제했습니다.', {
  action: {
    label: '되돌리기',
    onClick: restoreDraft,
  },
})

// 닫기 버튼 있음
toast('새로운 안내사항이 있습니다.', {
  closeButton: true,
})`

const LIFECYCLE_CODE = `toast.promise(request, {
  loading: '데이터를 불러오는 중입니다.',
  success: '최신 데이터로 갱신했습니다.',
  error: '데이터를 불러오지 못했습니다.',
})

const id = toast('확인이 필요한 안내사항입니다.', {
  duration: Infinity,
  closeButton: true,
})
toast.dismiss(id)

toast.loading('변경사항을 저장하는 중입니다.', {id: 'save'})
toast.success('변경사항을 저장했습니다.', {id: 'save'})`

const EDGE_CASE_CODE = `toast('변경사항을 적용했습니다.', {
  cancel: {
    label: '취소',
    onClick: cancelChange,
  },
})

toast('기술평가 신청 내용을 임시저장했습니다.', {
  description: '입력한 내용은 신청 완료 전까지 수정할 수 있습니다.',
})

toast.info('첫 번째 알림입니다.')
toast.success('두 번째 알림입니다.')
toast.warning('세 번째 알림입니다.')`

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'toast',
        cells: [
            '저장 · 제출 결과 같은 짧은 상태 변화',
            <code key="c">toast()</code>,
            '흐름을 막지 않고 자동으로 사라집니다. 위치 · 유지 시간을 호출마다 바꿀 수 있습니다.',
        ],
    },
    {
        key: 'check-toast',
        cells: [
            '자동저장처럼 반복되는 완료 안내',
            <Link key="c" href="/component-guide/check-toast" className={LINK_CLASS}>
                CheckToast
            </Link>,
            '체크 표식 · 위치(화면 위 가운데)가 고정된 완료 토스트입니다. 부르는 쪽은 문구만 넘깁니다.',
        ],
    },
    {
        key: 'dialog',
        cells: [
            '사용자의 결정이나 긴 설명이 필요함',
            <Link key="c" href="/component-guide/dialog" className={LINK_CLASS}>
                Dialog
            </Link>,
            '답을 해야 닫히는 모달입니다. 중요한 확인 · 필수 입력은 토스트로 전하지 않습니다.',
        ],
    },
    {
        key: 'alert',
        cells: [
            '화면에 계속 남아야 하는 안내',
            <Link key="c" href="/component-guide/alert" className={LINK_CLASS}>
                Alert
            </Link>,
            '본문에 인라인으로 놓이고 닫히지 않습니다.',
        ],
    },
] as const

const SURFACE_ITEMS = [
    <>
        면은 <code>bg-toast</code>, 글자 · 아이콘은 <code>text-toast-foreground</code> 입니다.
        <br />
        테마와 무관하게 같은 값이며 <code>theme/sonner.variants.ts</code> 에서 관리합니다.
    </>,
    <>
        폭은 내용만큼이고, 최대 {tokens.container.toast}px(<code>container.toast</code>)을 넘는 문구만 줄바꿈합니다.
        <br />
        좁은 화면에서는 좌우 16px 을 남기고 줄어듭니다. 모서리는 <code>rounded-full</code> 입니다.
    </>,
    <>종류(success · info · warning · error · loading)는 색이 아니라 아이콘 모양으로 구분합니다[5.3.1].</>,
    <>
        <code>z-toast</code> 위계라 모달 · 팝오버 · 전체 메뉴보다 앞에 표시됩니다.
    </>,
]

const A11Y_ITEMS = [
    <>
        토스트는 <code>aria-live=&quot;polite&quot;</code> 영역에 렌더되어 포커스 이동 없이 읽힙니다[8.2.1].
        <br />
        포커스를 가져오거나 입력을 막지 않습니다.
    </>,
    <>
        자동으로 사라지는 안내는 시간 제한이 있는 콘텐츠입니다[6.2.1].
        <br />
        오래 읽어야 하면 <code>duration: Infinity</code> + <code>closeButton</code> 을 씁니다.
    </>,
    <>
        닫기 버튼 · 액션은 키보드로 조작되고 포커스 링이 표시됩니다[6.1.1 · 6.1.2].
        <br />
        닫기 버튼의 이름은 &quot;토스트 닫기&quot; 입니다(<code>ui/sonner</code> 가 지정).
    </>,
    <>
        <code>icon</code> 은 장식이므로 <code>aria-hidden=&quot;true&quot;</code> 를 줍니다. 상태는 문구로도
        전합니다[5.1.1 · 5.3.1].
    </>,
    <>
        <code>action</code> 은 되돌리기처럼 짧고 안전한 후속 동작에만 둡니다.
    </>,
    <>
        W3C 검사기의 <code>CSS: Parse Error</code> · charset 메시지는 sonner 가 런타임에 넣는 스타일 때문에 생기는
        오탐입니다.
        <br />
        판정은{' '}
        <Link href="/component-guide/accessibility-exceptions" className={LINK_CLASS}>
            접근성 검사 예외사항
        </Link>
        에 있습니다.
    </>,
]

const PROPS = [
    ['Toaster', 'position', '토스트의 기본 위치입니다.', '"bottom-right"', 'ToasterProps["position"]'],
    ['Toaster', 'closeButton', '모든 토스트에 닫기 버튼을 표시합니다.', 'undefined', 'boolean'],
    ['Toaster', 'duration', '자동으로 닫히기까지의 시간(ms)입니다.', '4000', 'number'],
    ['Toaster', 'visibleToasts', '한 번에 보이는 토스트 수입니다.', '3', 'number'],
    [
        'Toaster',
        'theme',
        '색상 체계입니다. ui/sonner 가 앱 테마(next-themes)를 넘깁니다.',
        '앱 테마 (없으면 "system")',
        '"light" | "dark" | "system"',
    ],
    ['toast', 'message', '첫 번째 인자. 짧은 메시지입니다(필수).', '-', 'ReactNode'],
    ['toast', 'description', '메시지를 보충하는 설명입니다.', 'undefined', 'ReactNode'],
    ['toast', 'icon', '메시지 앞 아이콘입니다. 종류별 기본 아이콘을 바꿉니다.', 'undefined', 'ReactNode'],
    ['toast', 'action', '토스트 안에서 바로 실행할 버튼입니다.', 'undefined', 'Action | ReactNode'],
    ['toast', 'cancel', '실행한 변경을 취소하는 버튼입니다.', 'undefined', 'Action | ReactNode'],
    ['toast', 'closeButton', '이 토스트에만 닫기 버튼을 표시합니다.', 'Toaster 설정', 'boolean'],
    ['toast', 'position', '이 토스트만 위치를 바꿉니다.', 'Toaster 설정', 'ToasterProps["position"]'],
    ['toast', 'duration', '이 토스트의 유지 시간(ms)입니다. Infinity 면 사라지지 않습니다.', 'Toaster 설정', 'number'],
    ['toast', 'id', '내용 갱신 · 중복 방지 · 수동 종료에 쓰는 식별자입니다.', '자동 생성', 'string | number'],
] satisfies readonly PropsTableItem[]

const ToastGuidePage = () => (
    <GuidePageShell
        title="Toast"
        status="wip"
        description="작업 결과나 짧은 상태 변화를 화면 흐름을 막지 않고 알리는 sonner 기반 피드백입니다."
        related={['/component-guide/check-toast', '/component-guide/alert', '/component-guide/dialog']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>Toaster</code>(<code>@/components/ui/sonner</code>)는 루트 레이아웃에 한 번만 둡니다.
                    <br />
                    화면에서는 <code>sonner</code> 의 <code>toast()</code> 를 부릅니다. 기본 위치는 화면 오른쪽
                    아래입니다.
                </>
            }
        >
            <ToastDemo />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <CodeBlock code={SETUP_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="면과 색" description="종류와 관계없이 알약 한 벌입니다.">
                    <GuideBulletList items={SURFACE_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="변형" description="내용 구성과 위치를 호출 옵션으로 바꿉니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock title="콘텐츠 배치" description="메시지 · icon · description 을 조합합니다.">
                    <ToastCompositionDemo />
                    <CodeBlock code={COMPOSITION_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="렌더링 위치"
                    description="호출의 position 으로 여섯 위치 중 하나를 고릅니다. 앱 전체 기본값은 Toaster 에 줍니다."
                >
                    <ToastPositionDemo />
                    <CodeBlock code={POSITION_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    <code>toast.promise</code> 로 요청 상태(로딩 → 성공 · 실패)를 한 토스트에서 바꿉니다.
                    <br />
                    같은 <code>id</code> 로 다시 부르면 새로 쌓지 않고 내용을 바꿉니다.
                    <br />
                    <code>duration: Infinity</code> 토스트는 <code>toast.dismiss(id)</code> 로 닫습니다.
                </>
            }
        >
            <ToastLifecycleDemo />
            <CodeBlock code={LIFECYCLE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="액션과 닫기"
                    description="즉시 되돌릴 수 있는 작업에만 action 을 둡니다. 직접 닫아야 하는 안내는 closeButton 을 켭니다."
                >
                    <ToastActionDemo />
                    <CodeBlock code={ACTION_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="취소 버튼 · 긴 문구 · 연속 발생"
                    description="cancel 버튼, 긴 문구의 줄바꿈, 연속으로 뜰 때 쌓이는 모양을 확인합니다."
                >
                    <ToastEdgeCaseDemo />
                    <CodeBlock code={EDGE_CASE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="컴포넌트 선택"
            description="사용자의 결정이 필요한지, 화면에 얼마나 남아야 하는지로 고릅니다."
        >
            <Table
                caption="Toast · CheckToast · Dialog · Alert 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection
            name="접근성"
            description="읽어 주기와 표시 · 닫기 동작은 sonner 가 처리합니다. 사용처는 문구와 유지 시간을 정합니다."
        >
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description="주요 속성입니다. 나머지는 sonner 의 Toaster · toast 옵션을 따릅니다."
        >
            <PropsTable items={PROPS} caption="Toast 주요 속성" />
        </GuideSection>
    </GuidePageShell>
)

export default ToastGuidePage
