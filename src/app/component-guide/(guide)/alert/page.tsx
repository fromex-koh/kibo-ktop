// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {Fragment} from 'react'
import {CircleAlert, CircleCheck, Info, TriangleAlert} from 'lucide-react'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Alert, AlertAction, AlertDescription, AlertTitle} from '@/components/ui/alert'

export const metadata: Metadata = {title: 'Alert'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {Info} from 'lucide-react'
import {Alert, AlertDescription} from '@/components/ui/alert'

<Alert color="info">
  <Info aria-hidden="true" />
  <AlertDescription>
    기업명, 사업자번호, 법인번호는 회원정보 기준으로 자동 입력되며 수정할 수 없습니다.
  </AlertDescription>
</Alert>`

const VARIANT_CODE = `<Alert variant="outline" color="warning">…</Alert>
<Alert variant="solid" color="warning">…</Alert>`

const TITLE_CODE = `<Alert color="warning">
  <TriangleAlert aria-hidden="true" />
  <AlertTitle>제출 전 확인해 주세요</AlertTitle>
  <AlertDescription>필수 항목 중 일부가 비어 있습니다.</AlertDescription>
</Alert>`

const ACTION_CODE = `<Alert variant="solid" color="info">
  <Info aria-hidden="true" />
  <AlertDescription>새 평가 모형이 적용되었습니다.</AlertDescription>
  <AlertAction>
    <Link href="/notice">새 평가 모형 자세히 보기</Link>
  </AlertAction>
</Alert>`

// 색 케이스 — color · 아이콘 · 메시지
const COLORS = [
    {
        color: 'info',
        Icon: Info,
        msg: '기업명, 사업자번호, 법인번호는 회원정보 기준으로 자동 입력되며 수정할 수 없습니다.',
    },
    {color: 'success', Icon: CircleCheck, msg: '제출이 정상적으로 완료되었습니다.'},
    {
        color: 'warning',
        Icon: TriangleAlert,
        msg: '입력한 정보가 저장되지 않았습니다. 저장 후 다음 단계로 이동하세요.',
    },
    {color: 'error', Icon: CircleAlert, msg: '사업자번호 형식이 올바르지 않습니다. 다시 확인해 주세요.'},
] as const

const VARIANT_COLUMNS = [
    {key: 'variant', header: 'variant', align: 'start', rowHeader: true},
    {key: 'surface', header: '면', align: 'start', wrap: true},
    {key: 'icon', header: '아이콘 색', align: 'start', wrap: true},
] as const

const VARIANT_ROWS = [
    {
        key: 'outline',
        cells: [
            <code key="v">outline (기본)</code>,
            <>
                테두리 <code>border-alert-*-border</code> + 옅은 배경 <code>bg-*-10</code>
            </>,
            <>
                상태색 <code>text-*-500</code>
            </>,
        ],
    },
    {
        key: 'solid',
        cells: [
            <code key="v">solid</code>,
            <>
                테두리 없음 + 채움 <code>bg-*-50</code> (info 는 <code>bg-blue-50</code>)
            </>,
            <>
                중립 <code>text-label-foreground</code>
            </>,
        ],
    },
] as const

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'alert',
        cells: [
            '폼 · 화면 안에서 상태를 알리는 한두 줄 메시지',
            <code key="component">Alert</code>,
            '색 · 아이콘으로 정보 · 성공 · 주의 · 오류를 구분합니다. 닫거나 접지 않습니다.',
        ],
    },
    {
        key: 'info-box',
        cells: [
            '화면 하단의 안내 · 유의사항 목록',
            <Link key="component" href="/component-guide/info-box" className={LINK_CLASS}>
                InfoBox
            </Link>,
            '제목과 불릿 목록을 늘 펼쳐 둡니다. 상태 색이 없는 중립 패널입니다.',
        ],
    },
    {
        key: 'notice-accordion',
        cells: [
            '모달 · 화면 위쪽에서 접어 둘 수 있는 안내 목록',
            <Link key="component" href="/component-guide/notice-accordion" className={LINK_CLASS}>
                NoticeAccordion
            </Link>,
            '제목 줄을 눌러 목록을 여닫습니다.',
        ],
    },
    {
        key: 'toast',
        cells: [
            '저장 · 등록처럼 끝난 일을 잠깐 알림',
            <Link key="component" href="/component-guide/toast" className={LINK_CLASS}>
                Toast · CheckToast
            </Link>,
            '떴다가 스스로 사라집니다. 반드시 읽어야 할 내용에는 쓰지 않습니다.',
        ],
    },
    {
        key: 'dialog',
        cells: [
            '사용자가 확인 · 결정해야 하는 알림',
            <Link key="component" href="/component-guide/dialog" className={LINK_CLASS}>
                Dialog
            </Link>,
            '흐름을 멈추고 응답을 받습니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        <code>Alert</code> 는 <code>role=&quot;alert&quot;</code> 라 나타나는 즉시 스크린리더가 읽습니다[8.2.1].
        <br />
        입력 결과처럼 동적으로 나타나는 메시지에 씁니다. 화면을 열 때부터 있는 고정 안내는 <code>InfoBox</code> 를
        씁니다.
    </>,
    <>
        상태는 색만으로 전하지 않고 아이콘과 문구를 함께 둡니다[5.3.1].
        <br />
        아이콘은 <code>aria-hidden=&quot;true&quot;</code> 로 숨깁니다.
    </>,
    <>
        폼 오류는 <code>Alert</code> 와 별개로 해당 필드에 <code>aria-invalid</code> · <code>aria-describedby</code> 를
        연결합니다[7.4.2].
    </>,
    <>
        <code>AlertAction</code> 의 링크 · 버튼은 문구만으로 목적을 알 수 있게 적습니다[6.4.3].
    </>,
]

const PROPS_ITEMS = [
    [
        'Alert',
        'variant',
        'outline 은 테두리 + 옅은 배경 + 상태색 아이콘, solid 는 테두리 없는 채움 + 중립 아이콘입니다.',
        '"outline"',
        '"outline" | "solid"',
    ],
    ['Alert', 'color', '상태 색입니다.', '"info"', '"info" | "success" | "warning" | "error"'],
    ['Alert', 'role', '기본 role 입니다. 덮어쓸 수 있습니다.', '"alert"', 'AriaRole'],
    [
        'Alert',
        'className · div props',
        '컨테이너에 전달합니다. 공통 스타일은 theme/alert.variants.ts 에서 바꿉니다.',
        'undefined',
        "ComponentProps<'div'>",
    ],
    ['AlertTitle', 'children', '선택 제목입니다(굵은 글자, div).', 'undefined', 'ReactNode'],
    ['AlertDescription', 'children', '본문 메시지입니다.', 'undefined', 'ReactNode'],
    [
        'AlertAction',
        'children',
        '오른쪽 위에 놓는 선택 액션입니다. 있으면 오른쪽 여백이 늘어납니다.',
        'undefined',
        'ReactNode',
    ],
] as const

// 알림 — shadcn Alert 셸에 프로젝트 theme variant(스타일 · 색)를 연결한다.
const AlertGuidePage = () => (
    <GuidePageShell
        title="Alert"
        description="폼 · 화면 안에서 정보 · 성공 · 주의 · 오류를 아이콘과 함께 알리는 인라인 메시지입니다."
        related={['/component-guide/info-box', '/component-guide/toast', '/component-guide/notice-accordion']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    아이콘 → 제목(선택) → 본문 순으로 넣습니다.
                    <br />
                    아이콘은 컴포넌트가 20px(<code>size-5</code>)로 맞추고 첫 줄에 정렬합니다.
                </>
            }
        >
            <Alert color="info">
                <Info aria-hidden="true" />
                <AlertDescription>
                    기업명, 사업자번호, 법인번호는 회원정보 기준으로 자동 입력되며 수정할 수 없습니다.
                </AlertDescription>
            </Alert>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>variant</code>(스타일)와 <code>color</code>(상태 색)를 조합합니다.
                    <br />
                    왼쪽은 <code>outline</code>, 오른쪽은 <code>solid</code> 입니다.
                </>
            }
        >
            <Table caption="Alert variant 별 스타일" columns={VARIANT_COLUMNS} rows={VARIANT_ROWS} size="md" />
            <div className="grid gap-3 md:grid-cols-2">
                {COLORS.map(({color, Icon, msg}) => (
                    <Fragment key={color}>
                        <Alert variant="outline" color={color}>
                            <Icon aria-hidden="true" />
                            <AlertDescription>{msg}</AlertDescription>
                        </Alert>
                        <Alert variant="solid" color={color}>
                            <Icon aria-hidden="true" />
                            <AlertDescription>{msg}</AlertDescription>
                        </Alert>
                    </Fragment>
                ))}
            </div>
            <CodeBlock code={VARIANT_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock title="제목 + 설명" description="설명이 길면 AlertTitle 로 제목을 얹습니다.">
                    <Alert variant="outline" color="warning">
                        <TriangleAlert aria-hidden="true" />
                        <AlertTitle>제출 전 확인해 주세요</AlertTitle>
                        <AlertDescription>
                            필수 항목 중 일부가 비어 있습니다. 모든 필수 항목을 입력해야 제출할 수 있습니다.
                        </AlertDescription>
                    </Alert>
                    <CodeBlock code={TITLE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="액션" description="AlertAction 은 오른쪽 위에 놓입니다.">
                    <Alert variant="solid" color="info">
                        <Info aria-hidden="true" />
                        <AlertDescription>새 평가 모형이 적용되었습니다.</AlertDescription>
                        <AlertAction>
                            <Link href="/component-guide/alert" className={LINK_CLASS}>
                                새 평가 모형 자세히 보기
                            </Link>
                        </AlertAction>
                    </Alert>
                    <CodeBlock code={ACTION_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="같은 안내라도 목적에 따라 컴포넌트가 다릅니다.">
            <Table caption="알림 계열 컴포넌트 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="Alert Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default AlertGuidePage
