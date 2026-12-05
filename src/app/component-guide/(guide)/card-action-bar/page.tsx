// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {Building2, Download, FileCheckCorner, NotepadText, Pause, ShieldCheck} from 'lucide-react'
import {CardActionBar, CardActionBarEnd, CardActionBarStart} from '@/components/composite/card-action-bar'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Button} from '@/components/ui/button'

export const metadata: Metadata = {title: 'CardActionBar'}

const DEMO_BOX = 'border-border rounded-xl border p-6'
const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const BASIC_CODE = `import {CardActionBar, CardActionBarEnd, CardActionBarStart} from '@/components/composite/card-action-bar'

{/* 보조(secondary)는 왼쪽, 주요(primary · variant 기본값)는 맨 오른쪽. 버튼마다 아이콘을 붙인다. */}
<CardActionBar>
  <CardActionBarStart>
    <Button variant="secondary" size="sm">
      <FileCheckCorner aria-hidden="true" />
      자가진단 결과
    </Button>
  </CardActionBarStart>
  <CardActionBarEnd>
    <Button variant="secondary" size="sm">
      <Building2 aria-hidden="true" />
      은행 전송
    </Button>
    <Button size="sm">
      <ShieldCheck aria-hidden="true" />
      보증신청
    </Button>
  </CardActionBarEnd>
</CardActionBar>`

const START_ONLY_CODE = `<CardActionBar>
  <CardActionBarStart>
    <Button variant="secondary" size="sm">
      <Download aria-hidden="true" />
      인쇄 · 다운로드
    </Button>
  </CardActionBarStart>
</CardActionBar>`

const END_ONLY_CODE = `<CardActionBar>
  <CardActionBarEnd>
    <Button variant="secondary" size="sm">
      <Pause aria-hidden="true" />
      이용중지
    </Button>
    <Button size="sm">
      <NotepadText aria-hidden="true" />
      이용내역
    </Button>
  </CardActionBarEnd>
</CardActionBar>`

const LAYOUT_RULES = [
    <>
        주요 버튼은 <code>variant</code> 기본값(primary), 보조 버튼은 <code>secondary</code> 입니다.
        <br />
        크기는 <code>sm</code> 이고, 버튼마다 lucide 아이콘을 글자 앞에 둡니다.
    </>,
    <>
        버튼 폭은 글자만큼입니다. 폭 클래스(<code>w-*</code>)를 주지 않습니다.
    </>,
    <>
        구역 안에는 버튼을 감싸는 요소 없이 바로 넣습니다. 모바일 배치가 구역의 직계 자식을 버튼으로 봅니다.
        <br />
        모달 트리거(<code>asChild</code>)로 감싼 버튼은 그대로 됩니다.
    </>,
    <>
        <code>CardActionBarEnd</code> 는 <code>ml-auto</code> 라 왼쪽 구역이 없어도 오른쪽 끝에 섭니다.
    </>,
]

const RESPONSIVE_RULES = [
    <>
        <code>sm</code>(640) 미만에서는 주요 버튼이 맨 위 한 줄을 채우고, 나머지 버튼이 아래 줄을 같은 폭으로 나눕니다.
    </>,
    <>반 칸에 글자가 들어가지 않는 버튼은 넘치지 않고 다음 줄로 내려가 한 줄을 다 씁니다.</>,
    <>
        주요 버튼은 <code>data-variant=&quot;default&quot;</code> 로 찾습니다. 사용처에서 클래스를 더하지 않습니다.
    </>,
]

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'card-action-bar',
        cells: [
            '목록 카드 아래의 버튼',
            <code key="c">CardActionBar</code>,
            '보조는 왼쪽, 주요는 오른쪽입니다. sm 미만에서 주요 버튼이 맨 위로 올라갑니다.',
        ],
    },
    {
        key: 'action-bar',
        cells: [
            '화면 끝의 이전 · 다음 · 저장처럼 카드 밖의 버튼 줄',
            <Link key="c" href="/component-guide/action-bar" className={LINK_CLASS}>
                ActionBar
            </Link>,
            '왼쪽 · 가운데 · 오른쪽 세 칸 정렬만 맡습니다.',
        ],
    },
    {
        key: 'sticky-action-bar',
        cells: [
            '긴 목록을 내려도 다음 동작이 보여야 할 때',
            <Link key="c" href="/component-guide/sticky-action-bar" className={LINK_CLASS}>
                StickyActionBar
            </Link>,
            '화면 아래에 고정되어 상태 안내와 버튼을 보여 줍니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        아이콘은 꾸밈이라 <code>aria-hidden=&quot;true&quot;</code> 를 줍니다. 버튼 이름은 글자입니다[5.1.1].
    </>,
    <>
        sm 미만에서 주요 버튼을 위로 올리는 것은 화면 순서(<code>order</code>)만 바꿉니다.
        <br />
        키보드 · 스크린리더는 DOM 순서(보조 → 주요)로 지나갑니다[7.3.1].
    </>,
    <>
        같은 이름의 버튼이 카드마다 반복되면 어느 건인지 <code>sr-only</code> 로 덧붙입니다(예: 인쇄 · 다운로드 뒤의
        기업명)[6.4.3].
    </>,
]

const PROPS_ITEMS = [
    [
        'CardActionBar · CardActionBarStart · CardActionBarEnd',
        'className',
        '사용처 스타일입니다. 기본 클래스와 합쳐집니다.',
        'undefined',
        'string',
    ],
    [
        'CardActionBar · CardActionBarStart · CardActionBarEnd',
        '그 밖의 div 속성',
        'id · aria-* 등 div 속성을 그대로 전달합니다.',
        'undefined',
        "ComponentPropsWithoutRef<'div'>",
    ],
] as const

const CardActionBarGuidePage = () => (
    <GuidePageShell
        title="CardActionBar"
        description="목록 카드 아래의 버튼을 보조는 왼쪽, 주요는 오른쪽으로 나눠 놓는 레이아웃 컴포넌트입니다."
        related={[
            '/component-guide/action-bar',
            '/component-guide/sticky-action-bar',
            '/component-guide/evaluation-card',
            '/component-guide/button',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    보조 버튼은 <code>CardActionBarStart</code>, 주요 버튼은 <code>CardActionBarEnd</code> 의 맨 끝에
                    넣습니다.
                    <br />창 폭을 640 아래로 줄이면 모바일 배치를 볼 수 있습니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="보조 왼쪽 · 주요 오른쪽"
                    description={
                        <>
                            실제 화면: 기업{' '}
                            <Link href="/corp/mypage/evaluation-results" className={LINK_CLASS}>
                                평가결과 조회
                            </Link>{' '}
                            ·{' '}
                            <Link href="/corp/mypage/k-bigx-report-history" className={LINK_CLASS}>
                                K-BIGx 보고서 이력
                            </Link>{' '}
                            ·{' '}
                            <Link href="/corp/mypage/paid-services/payment-history" className={LINK_CLASS}>
                                이용권 관리
                            </Link>
                            <br />
                            기관{' '}
                            <Link href="/org/mypage/evaluation-history" className={LINK_CLASS}>
                                평가결과 조회
                            </Link>{' '}
                            ·{' '}
                            <Link href="/org/mypage/verification-application" className={LINK_CLASS}>
                                평가검증 신청 조회
                            </Link>{' '}
                            ·{' '}
                            <Link href="/org/mypage/k-bigx-report-history" className={LINK_CLASS}>
                                K-BIGx 보고서 이력
                            </Link>
                        </>
                    }
                >
                    <div className={DEMO_BOX}>
                        <CardActionBar>
                            <CardActionBarStart>
                                <Button type="button" variant="secondary" size="sm">
                                    <FileCheckCorner aria-hidden="true" />
                                    자가진단 결과
                                </Button>
                            </CardActionBarStart>
                            <CardActionBarEnd>
                                <Button type="button" variant="secondary" size="sm">
                                    <Building2 aria-hidden="true" />
                                    은행 전송
                                </Button>
                                <Button type="button" size="sm">
                                    <ShieldCheck aria-hidden="true" />
                                    보증신청
                                </Button>
                            </CardActionBarEnd>
                        </CardActionBar>
                    </div>
                    <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="배치 규칙">
                    <GuideBulletList items={LAYOUT_RULES} />
                </GuideSubBlock>
                <GuideSubBlock title="반응형">
                    <GuideBulletList items={RESPONSIVE_RULES} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="변형" description="쓰지 않는 구역은 생략합니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock title="보조 버튼만 (왼쪽)">
                    <div className={DEMO_BOX}>
                        <CardActionBar>
                            <CardActionBarStart>
                                <Button type="button" variant="secondary" size="sm">
                                    <Download aria-hidden="true" />
                                    인쇄 · 다운로드
                                </Button>
                            </CardActionBarStart>
                        </CardActionBar>
                    </div>
                    <CodeBlock code={START_ONLY_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="오른쪽만 (보조 → 주요)">
                    <div className={DEMO_BOX}>
                        <CardActionBar>
                            <CardActionBarEnd>
                                <Button type="button" variant="secondary" size="sm">
                                    <Pause aria-hidden="true" />
                                    이용중지
                                </Button>
                                <Button type="button" size="sm">
                                    <NotepadText aria-hidden="true" />
                                    이용내역
                                </Button>
                            </CardActionBarEnd>
                        </CardActionBar>
                    </div>
                    <CodeBlock code={END_ONLY_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    버튼이 데이터로 오면 글자 대신 종류 코드로 받아, 화면이 글자 · 아이콘 · 주요/보조 · 자리를 정합니다.
                    <br />
                    예: 평가 카드의 <code>type</code>(<code>EvaluationResultActionType</code>) → 글자는{' '}
                    <code>EVALUATION_RESULT_ACTION_LABEL</code>, 모양은 <code>ACTION_STYLE</code>(
                    <code>evaluation-card-action-style.ts</code>)
                </>
            }
        >
            <p className="typo-body-l-regular text-label-foreground">
                구현 예시는{' '}
                <Link href="/component-guide/evaluation-card" className={LINK_CLASS}>
                    EvaluationCard
                </Link>{' '}
                문서를 봅니다.
            </p>
        </GuideSection>

        <GuideSection name="컴포넌트 선택">
            <Table
                caption="CardActionBar · ActionBar · StickyActionBar 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="세 구성 요소 모두 div 속성만 받습니다.">
            <PropsTable items={PROPS_ITEMS} caption="CardActionBar Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default CardActionBarGuidePage
