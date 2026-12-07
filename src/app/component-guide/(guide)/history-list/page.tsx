// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ChartArea, FolderSearch} from 'lucide-react'
import {BaseCard} from '@/components/composite/base-card'
import {HistoryAction, HistoryItem, HistoryList} from '@/components/composite/history-list'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Badge} from '@/components/ui/badge'
import {Button} from '@/components/ui/button'

export const metadata: Metadata = {title: 'HistoryList'}

const BASIC_CODE = `import {HistoryList, HistoryItem, HistoryAction} from '@/components/composite/history-list'

{/* meta 는 세로 구분선으로 이어진다. 값마다 색이 다르면 사용처에서 span 에 색을 준다 */}
<HistoryList>
  <HistoryItem
    meta={[
      <span key="date" className="typo-body-l-regular text-foreground-subtle">2026-05-15 14:30:12</span>,
      <span key="status" className="typo-body-l-bold text-primary-strong">평가완료</span>,
      <span key="grade" className="typo-body-l-bold text-purple-600">AA</span>,
    ]}
    title={<h3 className="typo-title-m-bold text-foreground min-w-0">Tech-Index</h3>}
  >
    <HistoryAction>은행전송</HistoryAction>
    <HistoryAction>전송내역</HistoryAction>
  </HistoryItem>
</HistoryList>`

const ACTION_CODE = `{/* action — 제목 오른쪽 버튼 묶음. 좁아지면 제목 아래로 내려간다 */}
<HistoryItem
  meta={[...]}
  title={
    <h3 className="typo-title-m-bold text-foreground min-w-0">
      자가진단<span className="typo-title-m-regular"> KTRS-FM</span>
    </h3>
  }
  action={
    <>
      <Button asChild variant="secondary" size="xs">
        <Link href="#"><ChartArea aria-hidden="true" />일반분석</Link>
      </Button>
      <Button asChild variant="secondary" size="xs">
        <Link href="#"><FolderSearch aria-hidden="true" />심층분석</Link>
      </Button>
    </>
  }
>
  <HistoryAction>은행전송</HistoryAction>
</HistoryItem>`

const DISABLED_CODE = `{/* 아직 실행할 수 없는 건 — 분석 버튼과 동작 버튼을 모두 disabled 로 잠근다 */}
<HistoryItem
  meta={[
    <span key="date" className="typo-body-l-regular text-foreground-subtle">2026-05-08 10:15:58</span>,
    <span key="status" className="typo-body-l-bold text-disabled">진행중</span>,
  ]}
  title={<h3 className="typo-title-m-bold text-foreground min-w-0">투자모형</h3>}
  action={
    <Button type="button" variant="secondary" size="xs" disabled>
      <ChartArea aria-hidden="true" />일반분석
    </Button>
  }
>
  <HistoryAction disabled>은행전송</HistoryAction>
  <HistoryAction disabled>전송내역</HistoryAction>
</HistoryItem>`

const BADGE_CODE = `{/* badge — 메타 줄 맨 앞(구분선 없음). 모형을 배지가 알려 주므로 제목은 종류만 적는다("자가진단") */}
<HistoryItem
  badge={<Badge variant="outline" color="info" shape="pill">KTRS-FM</Badge>}
  meta={[
    <span key="date" className="typo-body-l-regular text-foreground-subtle">2026.05.15 14:30</span>,
    <span key="status" className="typo-body-l-bold text-primary-strong">평가완료</span>,
    <span key="grade" className="typo-body-l-bold text-purple-600">AA</span>,
  ]}
  title={<h3 className="typo-title-m-bold text-foreground">자가진단</h3>}
  action={…}
>
  <HistoryAction>은행전송</HistoryAction>
</HistoryItem>`

const MINIMAL_CODE = `{/* meta·action·동작 버튼은 모두 선택이다. 제목만 넘기면 한 줄짜리 목록이 된다 */}
<HistoryList>
  <HistoryItem title={<h3 className="typo-title-m-bold text-foreground">2026년 1분기 기술평가 보고서</h3>} />
  <HistoryItem title={<h3 className="typo-title-m-bold text-foreground">2025년 4분기 기술평가 보고서</h3>} />
</HistoryList>`

const CARD_CODE = `{/* 카드가 필요하면 BaseCard 로 감싸고, 맨 위 선은 border-t-0 으로 끈다 */}
<BaseCard>
  <HistoryList className="border-t-0">…</HistoryList>
</BaseCard>`

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'review-list',
        cells: [
            '입력·판정된 항목을 번호 순서로 확인',
            <Link key="component" href="/component-guide/review-list" className={LINK_CLASS}>
                ReviewList
            </Link>,
            '번호·본문·상태 배지 행입니다. 번호는 자동으로 매겨집니다.',
        ],
    },
    {
        key: 'history-list',
        cells: [
            '날짜·상태·제목·동작 버튼이 있는 건별 이력',
            <code key="component">HistoryList</code>,
            '마이페이지 조회 결과처럼 한 건이 한 줄 묶음입니다. 구분선으로 항목을 나눕니다.',
        ],
    },
    {
        key: 'summary-list',
        cells: [
            '라벨과 값 쌍을 카드 하나에 나열',
            <Link key="component" href="/component-guide/summary-list" className={LINK_CLASS}>
                SummaryList
            </Link>,
            '<dl> 정의 목록입니다. 값은 오른쪽 정렬이며 편집은 하지 않습니다.',
        ],
    },
    {
        key: 'selectable-summary-list',
        cells: [
            '요약 카드 여럿 중 하나를 라디오로 선택',
            <Link key="component" href="/component-guide/selectable-summary-list" className={LINK_CLASS}>
                SelectableSummaryList
            </Link>,
            'SummaryList 카드에 라디오를 더한 형태입니다.',
        ],
    },
    {
        key: 'info-table',
        cells: [
            '항목과 값을 한 줄에 두 쌍씩 촘촘히 표시',
            <Link key="component" href="/component-guide/info-table" className={LINK_CLASS}>
                InfoTable
            </Link>,
            '이름 칸과 값 칸이 있는 조회용 표입니다.',
        ],
    },
    {
        key: 'list-patterns',
        cells: [
            '공지·자료실·FAQ 같은 게시형 목록',
            <Link key="component" href="/component-guide/list-patterns" className={LINK_CLASS}>
                List 패턴
            </Link>,
            '화면별 목록 골격 규칙을 모아 둔 문서입니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        <code>ul</code> · <code>li</code> 로 마크업합니다.
        <br />
        제목은 <code>title</code> 에 요소째 넘겨 헤딩 단계를 사용처가 정합니다[6.4.2].
    </>,
    <>
        <code>HistoryAction</code> 은 <code>button</code> 입니다. 실행할 수 없으면 <code>disabled</code> 로
        둡니다[6.1.1].
    </>,
    <>
        상태 · 등급 색은 글자와 함께 전합니다[5.3.1]. 아이콘은 <code>aria-hidden</code> 입니다.
    </>,
]

const PROPS_ITEMS = [
    [
        'HistoryList',
        'className · ul 속성',
        'ul 에 그대로 전달합니다. 위쪽 굵은 선(2px)이 들어 있습니다.',
        'undefined',
        "ComponentPropsWithoutRef<'ul'>",
    ],
    ['HistoryItem', 'title', '항목 제목입니다. 헤딩 단계는 사용처가 정하도록 요소째 넘깁니다.', '필수', 'ReactNode'],
    [
        'HistoryItem',
        'badge',
        '메타 줄 맨 앞 배지(평가 모형 등)입니다. 구분선 없이 간격만 두고 놓입니다.',
        'undefined',
        'ReactNode',
    ],
    [
        'HistoryItem',
        'meta',
        '제목 위 한 줄의 값들입니다. 세로 구분선으로 이어 그립니다.',
        'undefined',
        'readonly ReactNode[]',
    ],
    [
        'HistoryItem',
        'action',
        '제목 오른쪽 버튼 묶음입니다. 좁아지면 제목 아래로 내려갑니다.',
        'undefined',
        'ReactNode',
    ],
    [
        'HistoryItem',
        'children',
        '아래 줄의 동작 버튼(HistoryAction)입니다. 없으면 그 줄을 그리지 않습니다.',
        'undefined',
        'ReactNode',
    ],
    [
        'HistoryItem',
        'className · li 속성',
        'li 에 그대로 전달합니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'li'>, 'title' | 'children'>",
    ],
    ['HistoryAction', 'children', '버튼 글자입니다. 뒤에 새 창 아이콘이 붙습니다.', '필수', 'ReactNode'],
    ['HistoryAction', 'onClick', '눌렀을 때 할 일입니다.', 'undefined', '() => void'],
    ['HistoryAction', 'disabled', '실행할 수 없는 동작입니다.', 'undefined', 'boolean'],
] as const

const HistoryListGuidePage = () => (
    <GuidePageShell
        title="HistoryList"
        description="날짜 · 상태로 시작해 제목 · 버튼 · 동작 버튼으로 이어지는 이력 항목의 목록입니다."
        related={['/component-guide/mypage-shell', '/component-guide/review-list', '/component-guide/base-card']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    건별 이력을 구분선으로 나눠 보여 줍니다. 필터 · 페이지 상태는 사용처가 갖습니다.
                    <br />
                    <code>meta</code> 는 제목 위 한 줄의 값들이며 세로 구분선으로 이어집니다. 값마다 색은 사용처가 span
                    에 줍니다.
                </>
            }
        >
            <div className="border-border rounded-md border p-6">
                <HistoryList>
                    <HistoryItem
                        meta={[
                            <span key="date" className="typo-body-l-regular text-foreground-subtle">
                                2026-05-15 14:30:12
                            </span>,
                            <span key="status" className="typo-body-l-bold text-primary-strong">
                                평가완료
                            </span>,
                            <span key="grade" className="typo-body-l-bold text-purple-600">
                                AA
                            </span>,
                        ]}
                        title={<h3 className="typo-title-m-bold text-foreground min-w-0">Tech-Index</h3>}
                    >
                        <HistoryAction>은행전송</HistoryAction>
                        <HistoryAction>전송내역</HistoryAction>
                    </HistoryItem>
                    <HistoryItem
                        meta={[
                            <span key="date" className="typo-body-l-regular text-foreground-subtle">
                                2026-05-14 11:02:44
                            </span>,
                            <span key="status" className="typo-body-l-bold text-purple-600">
                                분석완료
                            </span>,
                            <span key="grade" className="typo-body-l-bold text-purple-600">
                                6.6
                            </span>,
                        ]}
                        title={<h3 className="typo-title-m-bold text-foreground min-w-0">창업용 Tech-Index</h3>}
                    >
                        <HistoryAction>전송내역</HistoryAction>
                    </HistoryItem>
                </HistoryList>
            </div>
            <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="제목 옆 버튼"
                    description={
                        <>
                            <code>action</code> 은 제목 오른쪽 버튼 묶음이며 좁아지면 제목 아래로 내려갑니다.
                            <br />
                            앞머리만 굵게 하려면 뒷부분을 <code>typo-title-m-regular</code> span 으로 감쌉니다.
                        </>
                    }
                >
                    <div className="border-border rounded-md border p-6">
                        <HistoryList>
                            <HistoryItem
                                meta={[
                                    <span key="date" className="typo-body-l-regular text-foreground-subtle">
                                        2026-05-15 14:30:12
                                    </span>,
                                    <span key="status" className="typo-body-l-bold text-primary-strong">
                                        평가완료
                                    </span>,
                                ]}
                                title={
                                    <h4 className="typo-title-m-bold text-foreground min-w-0">
                                        자가진단<span className="typo-title-m-regular"> KTRS-FM</span>
                                    </h4>
                                }
                                action={
                                    <>
                                        <Button type="button" variant="secondary" size="xs">
                                            <ChartArea aria-hidden="true" />
                                            일반분석
                                        </Button>
                                        <Button type="button" variant="secondary" size="xs">
                                            <FolderSearch aria-hidden="true" />
                                            심층분석
                                        </Button>
                                    </>
                                }
                            >
                                <HistoryAction>은행전송</HistoryAction>
                                <HistoryAction>기관전송</HistoryAction>
                            </HistoryItem>
                        </HistoryList>
                    </div>
                    <CodeBlock code={ACTION_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="앞 배지"
                    description={
                        <>
                            <code>badge</code> 는 메타 줄 맨 앞에 오며 구분선 없이 간격만 둡니다.
                            <br />
                            배지를 쓰지 않는 건은 제목에 모형명까지 적습니다.
                        </>
                    }
                >
                    <div className="border-border rounded-md border p-6">
                        <HistoryList>
                            <HistoryItem
                                badge={
                                    <Badge variant="outline" color="info" shape="pill">
                                        KTRS-FM
                                    </Badge>
                                }
                                meta={[
                                    <span key="date" className="typo-body-l-regular text-foreground-subtle">
                                        2026.05.15 14:30
                                    </span>,
                                    <span key="status" className="typo-body-l-bold text-primary-strong">
                                        평가완료
                                    </span>,
                                    <span key="grade" className="typo-body-l-bold text-purple-600">
                                        AA
                                    </span>,
                                ]}
                                title={<h4 className="typo-title-m-bold text-foreground">자가진단</h4>}
                                action={
                                    <>
                                        <Button type="button" variant="secondary" size="xs">
                                            <ChartArea aria-hidden="true" />
                                            일반분석
                                        </Button>
                                        <Button type="button" variant="secondary" size="xs">
                                            <FolderSearch aria-hidden="true" />
                                            심층분석
                                        </Button>
                                    </>
                                }
                            >
                                <HistoryAction>은행전송</HistoryAction>
                                <HistoryAction>기관전송</HistoryAction>
                            </HistoryItem>
                            <HistoryItem
                                badge={
                                    <Badge variant="outline" color="info" shape="pill">
                                        KTRS-FM
                                    </Badge>
                                }
                                meta={[
                                    <span key="date" className="typo-body-l-regular text-foreground-subtle">
                                        2026.05.15 14:30
                                    </span>,
                                    <span key="status" className="typo-body-l-bold text-primary-strong">
                                        평가완료
                                    </span>,
                                    <span key="grade" className="typo-body-l-bold text-purple-600">
                                        AA
                                    </span>,
                                ]}
                                title={<h4 className="typo-title-m-bold text-foreground">기술평가</h4>}
                                action={
                                    <Button type="button" variant="secondary" size="xs">
                                        <ChartArea aria-hidden="true" />
                                        일반분석
                                    </Button>
                                }
                            >
                                <HistoryAction>전송내역</HistoryAction>
                            </HistoryItem>
                            <HistoryItem
                                meta={[
                                    <span key="date" className="typo-body-l-regular text-foreground-subtle">
                                        2026.05.15 14:30
                                    </span>,
                                    <span key="status" className="typo-body-l-bold text-primary-strong">
                                        평가완료
                                    </span>,
                                    <span key="grade" className="typo-body-l-bold text-purple-600">
                                        AA
                                    </span>,
                                ]}
                                title={<h4 className="typo-title-m-bold text-foreground">KTRS-FM 기술평가</h4>}
                                action={
                                    <Button type="button" variant="secondary" size="xs">
                                        <ChartArea aria-hidden="true" />
                                        일반분석
                                    </Button>
                                }
                            >
                                <HistoryAction>전송내역</HistoryAction>
                            </HistoryItem>
                        </HistoryList>
                    </div>
                    <CodeBlock code={BADGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="제목만"
                    description={
                        <>
                            <code>meta</code> · <code>action</code> · 동작 버튼은 선택이며 넘기지 않으면 그 줄을 그리지
                            않습니다.
                        </>
                    }
                >
                    <div className="border-border rounded-md border p-6">
                        <HistoryList>
                            <HistoryItem
                                title={
                                    <h4 className="typo-title-m-bold text-foreground">2026년 1분기 기술평가 보고서</h4>
                                }
                            />
                            <HistoryItem
                                title={
                                    <h4 className="typo-title-m-bold text-foreground">2025년 4분기 기술평가 보고서</h4>
                                }
                            />
                        </HistoryList>
                    </div>
                    <CodeBlock code={MINIMAL_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    실행할 수 없는 건은 제목 옆 버튼과 <code>HistoryAction</code> 에 <code>disabled</code> 를 줍니다.
                </>
            }
        >
            <div className="border-border rounded-md border p-6">
                <HistoryList>
                    <HistoryItem
                        meta={[
                            <span key="date" className="typo-body-l-regular text-foreground-subtle">
                                2026-05-08 10:15:58
                            </span>,
                            <span key="status" className="typo-body-l-bold text-disabled">
                                진행중
                            </span>,
                        ]}
                        title={<h3 className="typo-title-m-bold text-foreground min-w-0">투자모형</h3>}
                        action={
                            <Button type="button" variant="secondary" size="xs" disabled>
                                <ChartArea aria-hidden="true" />
                                일반분석
                            </Button>
                        }
                    >
                        <HistoryAction disabled>은행전송</HistoryAction>
                        <HistoryAction disabled>전송내역</HistoryAction>
                    </HistoryItem>
                </HistoryList>
            </div>
            <CodeBlock code={DISABLED_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    목록은 배경 위에 놓이는 것이 기본입니다.
                    <br />
                    카드가 필요하면 <code>BaseCard</code> 로 감싸고 맨 위 선은 <code>border-t-0</code> 으로 끕니다.
                </>
            }
        >
            <div className="bg-background rounded-md p-6">
                <BaseCard>
                    <HistoryList className="border-t-0">
                        <HistoryItem
                            meta={[
                                <span key="date" className="typo-body-l-regular text-foreground-subtle">
                                    2026-05-15
                                </span>,
                            ]}
                            title={<h3 className="typo-title-m-bold text-foreground">평가 신청 오류 문의</h3>}
                        />
                        <HistoryItem
                            meta={[
                                <span key="date" className="typo-body-l-regular text-foreground-subtle">
                                    2026-05-14
                                </span>,
                            ]}
                            title={<h3 className="typo-title-m-bold text-foreground">자가진단 결과 오류 문의</h3>}
                        />
                    </HistoryList>
                </BaseCard>
            </div>
            <CodeBlock code={CARD_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="이름이 비슷한 목록이 많습니다. 담는 내용으로 고릅니다.">
            <Table caption="목록 컴포넌트 선택 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="HistoryList와 HistoryItem, HistoryAction Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default HistoryListGuidePage
