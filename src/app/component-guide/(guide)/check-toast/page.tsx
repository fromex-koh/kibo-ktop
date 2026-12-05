// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import CheckToastDemo from './check-toast-demo'

export const metadata: Metadata = {title: 'CheckToast'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {showCheckToast} from '@/components/custom/check-toast'

const handleSave = async () => {
  await save()
  showCheckToast('저장되었습니다.')
}

// 연타해도 쌓이지 않게
showCheckToast('임시저장 되었습니다', {id: 'auto-save'})`

const MOUNT_CODE = `import {CheckToastOnMount} from '@/components/custom/check-toast'

{/* 완료 화면으로 넘어오자마자 한 번 띄우는 자리 */}
<CheckToastOnMount message="하위계정이 등록되었습니다." />`

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'check-toast',
        cells: [
            '저장 · 등록처럼 끝났다는 것만 알림',
            <code key="component">CheckToast</code>,
            '체크 표식 · 위치 · 노출 시간이 고정돼 있어 문구만 넘깁니다.',
        ],
    },
    {
        key: 'toast',
        cells: [
            '오류 · 액션 · 위치 지정이 필요한 짧은 알림',
            <Link key="component" href="/component-guide/toast" className={LINK_CLASS}>
                Toast
            </Link>,
            'toast() 옵션으로 종류 · 액션 · 위치 · 유지 시간을 정합니다.',
        ],
    },
    {
        key: 'alert',
        cells: [
            '화면에 계속 남아야 하는 안내',
            <Link key="component" href="/component-guide/alert" className={LINK_CLASS}>
                Alert
            </Link>,
            '본문에 인라인으로 놓이고 닫히지 않습니다.',
        ],
    },
    {
        key: 'dialog',
        cells: [
            '사용자가 확인 · 결정해야 하는 결과',
            <Link key="component" href="/component-guide/dialog" className={LINK_CLASS}>
                Dialog
            </Link>,
            '흐름을 멈추고 응답을 받습니다.',
        ],
    },
] as const

const BEHAVIOR_ITEMS = [
    <>
        위치는 <code>top-center</code> 이고 기본 4초 뒤 사라집니다.
    </>,
    <>
        호출할 때 헤더(모바일에서 헤더 밑에 붙은 폼 탭 줄 포함)의 아래끝을 재서 그 아래 40px 에 띄웁니다.
        <br />
        좁은 화면(639px 이하)에서는 간격을 16px 로 줄입니다.
    </>,
    <>
        <code>CheckToastOnMount</code> 는 글꼴이 로드된 뒤 띄웁니다. 렌더 결과는 없습니다.
        <br />
        <code>id</code> 가 있으면 화면을 떠날 때 토스트도 닫습니다.
    </>,
]

const A11Y_ITEMS = [
    <>
        토스트 영역은 스크린리더가 읽는 알림 영역입니다[8.2.1].
        <br />
        문구만으로 무엇이 끝났는지 알 수 있게 적습니다.
    </>,
    <>
        체크 아이콘은 <code>aria-hidden=&quot;true&quot;</code> 입니다. 뜻은 문구가 전합니다[5.1.1].
    </>,
    <>포커스를 옮기지 않아 하던 입력을 끊지 않습니다[7.2.1].</>,
    <>스스로 사라지므로 되돌릴 수 없는 일이나 반드시 확인해야 하는 결과는 Dialog 로 알립니다[6.2.1].</>,
]

const PROPS_ITEMS = [
    ['showCheckToast', 'message', '첫 번째 인자. 띄울 문구입니다(필수).', '-', 'string'],
    [
        'showCheckToast',
        'options.id',
        '같은 id 로 다시 띄우면 앞의 토스트를 대체해 쌓이지 않습니다.',
        'undefined',
        'string',
    ],
    ['showCheckToast', 'options.duration', '떠 있는 시간(ms)입니다.', '4000', 'number'],
    ['CheckToastOnMount', 'message', '화면이 열리자마자 띄울 문구입니다(필수).', '-', 'string'],
    [
        'CheckToastOnMount',
        'id',
        'showCheckToast 의 options.id 와 같습니다. 있으면 화면을 떠날 때 함께 닫습니다.',
        'undefined',
        'string',
    ],
    [
        'CheckToastOnMount',
        'duration',
        'showCheckToast 의 options.duration 과 같습니다. Number.POSITIVE_INFINITY 면 사라지지 않습니다.',
        '4000',
        'number',
    ],
] as const

const CheckToastGuidePage = () => (
    <GuidePageShell
        title="CheckToast"
        description="저장 · 등록처럼 끝났다는 것만 알리면 되는 동작에 쓰는 토스트입니다. 화면 위쪽 가운데에 체크 표시와 함께 떴다가 스스로 사라집니다."
        related={['/component-guide/toast', '/component-guide/action-check', '/component-guide/dialog']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    동작이 끝난 자리에서 <code>showCheckToast</code> 를 부릅니다.
                    <br />
                    루트 레이아웃의 <code>Toaster</code> 가 렌더합니다.
                </>
            }
        >
            <div>
                <CheckToastDemo />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="화면 진입 시 띄우기"
                    description="화면을 옮긴 뒤 알려야 하면 옮겨 간 화면에 CheckToastOnMount 를 둡니다."
                >
                    <CodeBlock code={MOUNT_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="위치 · 노출 시간">
                    <GuideBulletList items={BEHAVIOR_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택">
            <Table
                caption="CheckToast · Toast · Alert · Dialog 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="CheckToast Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default CheckToastGuidePage
