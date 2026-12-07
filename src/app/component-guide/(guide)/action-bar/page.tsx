// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ArrowLeft, ArrowRight} from 'lucide-react'
import {ActionBar, ActionBarCenter, ActionBarEnd, ActionBarStart} from '@/components/composite/action-bar'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Button} from '@/components/ui/button'

export const metadata: Metadata = {title: 'ActionBar'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const START_END_CODE = `import {ActionBar, ActionBarCenter, ActionBarEnd, ActionBarStart} from '@/components/composite/action-bar'

{/* 한 ActionBar 안의 버튼은 모두 같은 size 로 통일한다(여기선 md) */}
<ActionBar>
  <ActionBarStart>
    <Button variant="tertiary" size="md">목록</Button>
  </ActionBarStart>
  <ActionBarEnd>
    <Button variant="secondary" size="md">수정</Button>
    <Button size="md">저장</Button>
  </ActionBarEnd>
</ActionBar>`

const CENTER_CODE = `<ActionBar>
  <ActionBarCenter>
    <Button variant="secondary" size="xl">
      <ArrowLeft aria-hidden="true" />
      이전
    </Button>
    <Button size="xl">
      다음
      <ArrowRight aria-hidden="true" />
    </Button>
  </ActionBarCenter>
</ActionBar>`

const COMPOSITION_COLUMNS = [
    {key: 'name', header: '이름', align: 'start', rowHeader: true},
    {key: 'desc', header: '설명', align: 'start', wrap: true},
] as const

const COMPOSITION = [
    ['ActionBar', '루트입니다. 1fr · auto · 1fr 세 칸 그리드이고, 칸 사이 간격은 gap-x-4 입니다.'],
    ['ActionBarStart', '왼쪽 칸입니다. 버튼을 왼쪽 끝에 붙입니다. 예: 목록.'],
    ['ActionBarCenter', '가운데 칸입니다. 다른 칸이 있든 없든 가운데에 옵니다. 예: 이전 · 다음.'],
    ['ActionBarEnd', '오른쪽 칸입니다. 버튼을 오른쪽 끝에 붙입니다. 예: 수정 · 저장.'],
] as const

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'action-bar',
        cells: [
            '버튼을 왼쪽 · 가운데 · 오른쪽에 나눠 배치',
            <code key="c">ActionBar</code>,
            '배경 · 구분선 없이 정렬만 담당합니다. 양쪽 구역이 1fr 이라 가운데 구역이 항상 중앙에 옵니다.',
        ],
    },
    {
        key: 'step-navigation',
        cells: [
            '단계형 화면 끝의 이전 · 다음',
            <Link key="c" href="/component-guide/step-navigation" className={LINK_CLASS}>
                StepNavigation
            </Link>,
            'ActionBarCenter 위에 배경 · 여백 · 반응형(md 미만 세로 쌓기)을 더한 컴포넌트입니다.',
        ],
    },
    {
        key: 'card-action-bar',
        cells: [
            '목록 카드 아래의 버튼(보조 왼쪽 · 주요 오른쪽)',
            <Link key="c" href="/component-guide/card-action-bar" className={LINK_CLASS}>
                CardActionBar
            </Link>,
            '버튼 폭은 글자만큼이고, sm 미만에서는 주요 버튼이 맨 위 한 줄을 채웁니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>배치만 맡는 div 라 역할(role)이 없습니다. 접근성은 안에 넣는 버튼이 책임집니다.</>,
    <>
        DOM 순서가 곧 읽기 · <kbd>Tab</kbd> 순서입니다[7.3.1].
        <br />칸 위치는 그리드 열로 정해지므로 Start → Center → End 순으로 작성합니다.
    </>,
    <>
        아이콘이 들어간 버튼도 글자 이름을 함께 두고, 아이콘에는 <code>aria-hidden=&quot;true&quot;</code> 를
        줍니다[5.1.1].
    </>,
    <>
        칸 안 버튼 간격은 <code>gap-2</code> 라 인접 컨트롤이 겹치지 않습니다[6.1.3].
    </>,
]

const PROPS_ITEMS = [
    [
        'ActionBar · ActionBarStart · ActionBarCenter · ActionBarEnd',
        'className',
        '사용처 스타일입니다. 기본 클래스와 합쳐집니다.',
        'undefined',
        'string',
    ],
    [
        'ActionBar · ActionBarStart · ActionBarCenter · ActionBarEnd',
        '그 밖의 div 속성',
        'id · aria-* 등 div 속성을 그대로 전달합니다.',
        'undefined',
        "ComponentPropsWithoutRef<'div'>",
    ],
] as const

const ActionBarGuidePage = () => (
    <GuidePageShell
        title="ActionBar"
        description="버튼을 왼쪽 · 가운데 · 오른쪽 세 칸 중 필요한 곳에 배치하는 레이아웃 컴포넌트입니다."
        related={[
            '/component-guide/card-action-bar',
            '/component-guide/sticky-action-bar',
            '/component-guide/step-navigation',
            '/component-guide/button',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>ActionBarStart</code> · <code>ActionBarEnd</code> 를 넣으면 버튼이 왼쪽 끝 · 오른쪽 끝에
                    붙습니다.
                    <br />한 칸에 버튼을 여러 개 넣으면 <code>gap-2</code> 간격으로 나란히 놓입니다. 쓰지 않는 칸은
                    생략합니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="왼쪽 · 오른쪽 배치">
                    <div className="border-border rounded-xl border p-6">
                        <ActionBar>
                            <ActionBarStart>
                                <Button variant="tertiary" size="md">
                                    목록
                                </Button>
                            </ActionBarStart>
                            <ActionBarEnd>
                                <Button variant="secondary" size="md">
                                    수정
                                </Button>
                                <Button size="md">저장</Button>
                            </ActionBarEnd>
                        </ActionBar>
                    </div>
                    <CodeBlock code={START_END_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="구성 요소">
                    <Table
                        caption="ActionBar 구성 요소 목록"
                        columns={COMPOSITION_COLUMNS}
                        rows={COMPOSITION.map(([name, description]) => ({
                            key: name,
                            cells: [<code key="name">{name}</code>, description],
                        }))}
                        size="md"
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    이전 · 다음처럼 버튼을 가운데에 한 묶음으로 둘 때는 <code>ActionBarCenter</code> 만 넣습니다.
                    <br />
                    Start · End 가 없어도 가운데에 옵니다.
                </>
            }
        >
            <div className="border-border rounded-xl border p-6">
                <ActionBar>
                    <ActionBarCenter>
                        <Button variant="secondary" size="xl">
                            <ArrowLeft aria-hidden="true" />
                            이전
                        </Button>
                        <Button size="xl">
                            다음
                            <ArrowRight aria-hidden="true" />
                        </Button>
                    </ActionBarCenter>
                </ActionBar>
            </div>
            <CodeBlock code={CENTER_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택">
            <Table
                caption="ActionBar · StepNavigation · CardActionBar 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="네 구성 요소 모두 div 속성만 받습니다.">
            <PropsTable items={PROPS_ITEMS} caption="ActionBar Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ActionBarGuidePage
