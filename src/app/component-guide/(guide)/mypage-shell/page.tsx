// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {MypageFormCard} from '@/components/composite/mypage-form-card'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'MypageSidebar'}

const LAYOUT_CODE = `import {MypageSidebar} from '@/components/composite/mypage-sidebar'
import {PageTitleBar} from '@/components/composite/page-title-bar'

<main id="main" tabIndex={-1} className="bg-background flex-1">
  <div className="grid-layout gap-y-10 pt-10 *:col-span-full">
    <PageTitleBar title="마이페이지" breadcrumb={…} />

    {/* 사이드바 344 + 64 + 본문 792 = 1200 */}
    <div className="flex flex-col gap-10 pb-15 xl:flex-row xl:gap-16">
      <MypageSidebar userType="corp" current="평가결과 조회" companyName={MYPAGE_MEMBER.companyName} />

      <div className="flex min-w-0 flex-1 flex-col gap-10">
        <SectionHeader>
          <SectionHeaderTitle size="lg">평가결과 조회</SectionHeaderTitle>
        </SectionHeader>
        …
      </div>
    </div>
  </div>
</main>`

const CARD_CODE = `import {MypageFormCard} from '@/components/composite/mypage-form-card'

<MypageFormCard
  title="대표자 이력"
  subtitle="본 화면의 정보는 개인정보 수집·이용 동의에 따라 수집·관리되는 대표자 개인정보입니다."
>
  <FieldGrid>…</FieldGrid>
</MypageFormCard>`

const PROPS_ITEMS = [
    [
        'MypageSidebar',
        'userType',
        '기업 · 기관 중 어느 마이페이지인지입니다(필수). 메뉴 목록이 달라집니다.',
        '-',
        "'corp' | 'org'",
    ],
    [
        'MypageSidebar',
        'current',
        '지금 화면의 메뉴 라벨입니다(필수). 메뉴 라벨과 글자가 같아야 그 항목이 활성으로 표시됩니다.',
        '-',
        'string',
    ],
    [
        'MypageSidebar',
        'companyName',
        '유형 배지 아래에 보이는 회원 이름(헤딩)입니다(필수). 기관 하위계정은 헤더와 같은 담당자명입니다.',
        '-',
        'ReactNode',
    ],
    [
        'MypageSidebar',
        'isSubAccount',
        "기관 하위계정인지입니다. 켜면 배지가 헤더와 같이 '하위 기관' 이 되고 [내 정보]가 하위계정 화면으로 갑니다(헤더 user.isSubAccount 와 같은 값).",
        'undefined',
        'boolean',
    ],
    [
        'MypageSidebar',
        'className · aside 속성',
        'xl 이상의 사이드바 카드(aside)에 전달됩니다. xl 미만에서는 className 만 감싸는 div 에 적용됩니다.',
        'undefined',
        "ComponentPropsWithoutRef<'aside'>",
    ],
    ['MypageFormCard', 'title', '카드 제목입니다(필수).', '-', 'ReactNode'],
    [
        'MypageFormCard',
        'titleAs',
        '제목 단계입니다. 다른 제목 아래 놓일 때만 h3 · h4 로 내립니다.',
        "'h2'",
        "'h2' | 'h3' | 'h4'",
    ],
    ['MypageFormCard', 'subtitle', '제목 아래 설명입니다.', 'undefined', 'ReactNode'],
    ['MypageFormCard', 'children', '카드 본문(폼 칸 묶음)입니다(필수).', '-', 'ReactNode'],
] as const

const RESPONSIVE_COLUMNS = [
    {key: 'width', header: '화면 폭', align: 'start', rowHeader: true},
    {key: 'shape', header: '모습', align: 'start', wrap: true},
] as const

const RESPONSIVE_ROWS = [
    {key: 'xl', cells: ['xl 이상', '본문 옆에 붙어 스크롤을 따라오는 사이드바 카드(폭 344)입니다.']},
    {
        key: 'md',
        cells: [
            'md 이상 xl 미만',
            '본문 위의 카드입니다. 지금 메뉴 한 줄만 보이고, 누르면 아래로 메뉴 목록이 열립니다.',
        ],
    },
    {key: 'mobile', cells: ['md 미만', '같은 한 줄이 화면 폭으로 넓어져 헤더 아래에 고정됩니다.']},
] as const

const MENU_COLUMNS = [
    {key: 'userType', header: 'userType', align: 'start', rowHeader: true},
    {key: 'labels', header: '메뉴 라벨 (current 에 넘기는 값)', align: 'start', wrap: true},
] as const

const MENU_ROWS = [
    {
        key: 'corp',
        cells: [
            <code key="userType">corp</code>,
            '내 정보 · 대표자 이력 · 평가결과 조회 · K-BIGx 보고서 이력 · 이용권 관리 · 1:1 문의',
        ],
    },
    {
        key: 'org',
        cells: [
            <code key="userType">org</code>,
            '내 정보 · 평가결과 조회 · 평가검증 신청 조회 · K-BIGx 보고서 이력 · 하위계정 현황 · 1:1 문의',
        ],
    },
    {
        key: 'org-sub-account',
        cells: [
            <code key="userType">org + isSubAccount</code>,
            "기관과 같은 메뉴입니다. 배지는 '하위 기관', 이름은 담당자명(헤더와 같은 값)이고, [내 정보]는 하위계정 내 정보(/org/mypage/profile-edit/sub-account)로 갑니다 — 마스터 기관 화면으로 넘어가지 않습니다.",
        ],
    },
] as const

const CARD_ITEMS = [
    '조회 필터(SearchFilterForm) · 하위계정 요약: md 이상 상하좌우 32',
    <>
        결과 카드(평가결과 · K-BIGx 보고서 이력 · 평가검증 신청 · 하위계정):{' '}
        <code>BaseCard padding=&quot;lg&quot;</code> 로 모든 폭에서 32
    </>,
    '문의 카드: 상하 32 · 좌우 24(md 이상 32)',
    <>
        카드 안 구분선(예: 내 정보의 주소와 마케팅 동의 사이): 위아래 32(<code>mt-8 border-t pt-8</code>)
    </>,
]

const A11Y_ITEMS = [
    <>
        메뉴는 &quot;마이페이지 메뉴&quot; 이름의 <code>nav</code> 이고, 지금 메뉴에{' '}
        <code>aria-current=&quot;page&quot;</code> 가 붙습니다[6.4.2].
    </>,
    <>
        xl 미만 목록(Popover)은 Esc · 바깥 클릭 · 항목 선택으로 닫히고, 닫히면 포커스가 트리거로
        돌아갑니다[8.2.1][6.1.1].
    </>,
    '회원 유형은 색과 함께 배지 글자(기업 · 기관 · 하위 기관)로 표시됩니다[5.3.1].',
    <>
        회원 이름은 <code>h2</code> 입니다. 사용처는 <code>PageTitleBar</code> 로 <code>h1</code> 을 두고, 본문{' '}
        <code>main</code> 에 <code>id=&quot;main&quot;</code> 을 줍니다[6.4.1][6.4.2].
    </>,
]

const MypageShellGuidePage = () => (
    <GuidePageShell
        title="MypageSidebar"
        description="마이페이지의 모든 화면이 함께 쓰는 좌측 메뉴입니다. 본문 카드(MypageFormCard)도 이 문서에서 함께 다룹니다."
        related={[
            '/component-guide/sticky-sidebar',
            '/component-guide/page-title-bar',
            '/component-guide/form-card',
            '/component-guide/header',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>userType</code> · <code>current</code> · <code>companyName</code> 만 넘깁니다. 메뉴 · 화면
                    폭별 모습 · 고정 위치는 컴포넌트가 처리합니다.
                    <br />
                    배치는 아래 코드를 그대로 씁니다(xl 이상: 사이드바 344 + 간격 64 + 본문 792 = 1200).
                </>
            }
        >
            <CodeBlock code={LAYOUT_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlock
                title="화면 폭별 모습"
                description="컴포넌트가 화면 폭을 보고 바꿉니다. 사용처에서 분기하지 않습니다."
            >
                <Table
                    caption="화면 폭에 따른 MypageSidebar 의 모습"
                    columns={RESPONSIVE_COLUMNS}
                    rows={RESPONSIVE_ROWS}
                    size="md"
                />
            </GuideSubBlock>
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    사이드바 옆 본문의 폼 카드는 <code>MypageFormCard</code> 입니다.{' '}
                    <Link
                        href="/component-guide/form-card"
                        className="text-primary-strong underline underline-offset-4"
                    >
                        FormCard
                    </Link>{' '}
                    + <code>inset=&quot;compact&quot;</code> 라 여백은 모바일 상하 24 · 좌우 16, md 이상 32 입니다.
                    <br />
                    마이페이지 밖에서는 FormCard 를 씁니다. 다른 마이페이지 패널 여백도 32 기준입니다.
                </>
            }
        >
            <GuideBulletList items={CARD_ITEMS} />
            <MypageFormCard
                titleAs="h3"
                title="대표자 이력"
                subtitle="본 화면의 정보는 개인정보 수집·이용 동의에 따라 수집·관리되는 대표자 개인정보입니다."
            >
                <p className="typo-body-l-regular text-label-foreground">여기에 폼 칸 묶음이 들어갑니다.</p>
            </MypageFormCard>
            <CodeBlock code={CARD_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    메뉴는 <code>mypage-sidebar.tsx</code> 의 <code>MYPAGE_MENU</code> 만 고칩니다(모든 마이페이지에
                    반영).
                    <br />
                    <code>current</code> 는 아래 라벨과 글자가 같아야 합니다. 맞는 라벨이 없으면 첫 메뉴가 트리거에
                    보입니다.
                </>
            }
        >
            <Table caption="userType 별 메뉴 라벨" columns={MENU_COLUMNS} rows={MENU_ROWS} size="md" />
        </GuideSection>

        <GuideSection
            name="접근성"
            description="메뉴 이름 · 현재 위치 · 목록 열고 닫기는 컴포넌트가 처리합니다. 사용처는 마지막 항목만 챙깁니다."
        >
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="MypageSidebar · MypageFormCard Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default MypageShellGuidePage
