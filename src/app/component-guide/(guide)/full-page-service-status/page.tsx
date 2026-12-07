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
import LayoutChoiceTable from '../sub-page-layout/layout-choice-table'

export const metadata: Metadata = {title: 'FullPageServiceStatus'}

const USAGE_CODE = `import FullPageServiceStatus from '@/components/custom/full-page-service-status'

<FullPageServiceStatus
  titleId="service-status-title"
  title="서비스 상태 안내"
  description={
    <>
      서비스 상태에 맞는 안내 문구를 작성합니다.
      <span className="xl:block">화면 너비에 따라 필요한 줄바꿈을 지정할 수 있습니다.</span>
    </>
  }
/>`

const PRESET_USAGE_CODE = `import FullPageMaintenance from '@/components/custom/full-page-maintenance'
import FullPageNotFound from '@/components/custom/full-page-not-found'
import {GuideBulletList} from '@/components/custom/guide-lists'
import FullPageServerError from '@/components/custom/full-page-server-error'

<FullPageNotFound />
<FullPageServerError />
<FullPageMaintenance />`

const PANEL_USAGE_CODE = `import FullPageServiceStatus from '@/components/custom/full-page-service-status'

const MaintenancePeriodPanel = () => (
  <div>
    <h2>서비스 점검 기간</h2>
    <p>점검 일정과 문의처를 표시합니다.</p>
  </div>
)

<FullPageServiceStatus
  titleId="maintenance-title"
  title="서비스 점검 안내"
  description="점검 중임을 안내하는 문구입니다."
  panel={<MaintenancePeriodPanel />}
/>`

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const PROPS_ITEMS = [
    [
        'FullPageServiceStatus',
        'titleId',
        '제목(h1)의 id 이자 section 의 aria-labelledby 입니다. 화면마다 고유한 값을 넘깁니다.',
        '필수',
        'string',
    ],
    ['FullPageServiceStatus', 'title', '상태 제목입니다. h1 로 그립니다.', '필수', 'string'],
    [
        'FullPageServiceStatus',
        'description',
        '안내문입니다. span 으로 문장별 줄바꿈을 지정할 수 있습니다.',
        '필수',
        'ReactNode',
    ],
    [
        'FullPageServiceStatus',
        'panel',
        '안내문 아래, [홈으로] 버튼 위에 둘 보조 영역입니다(점검 일정 · 문의처 등).',
        'undefined',
        'ReactNode',
    ],
] as const

const SCREEN_COLUMNS = [
    {key: 'screen', header: '화면', align: 'start', rowHeader: true},
    {key: 'path', header: '경로', align: 'start'},
    {key: 'component', header: '컴포넌트', align: 'start', wrap: true},
] as const

const SCREEN_ROWS = [
    {
        key: 'not-found',
        cells: [
            '404',
            <code key="path">/corp/not-found · /org/not-found</code>,
            <code key="component">FullPageNotFound</code>,
        ],
    },
    {
        key: 'server-error',
        cells: [
            '500',
            <code key="path">/corp/server-error · /org/server-error</code>,
            <code key="component">FullPageServerError</code>,
        ],
    },
    {
        key: 'maintenance',
        cells: [
            '정기점검',
            <code key="path">/corp/maintenance · /org/maintenance</code>,
            <code key="component">FullPageMaintenance</code>,
        ],
    },
] as const

const PRESET_COLUMNS = [
    {key: 'name', header: '컴포넌트', align: 'start', rowHeader: true},
    {key: 'desc', header: '사용 상황', align: 'start', wrap: true},
] as const

const PRESET_ROWS = [
    {
        key: 'not-found',
        cells: [<code key="name">FullPageNotFound</code>, '404. 없는 경로를 안내합니다.'],
    },
    {
        key: 'server-error',
        cells: [<code key="name">FullPageServerError</code>, '500. 일시적인 서버 오류를 안내합니다.'],
    },
    {
        key: 'maintenance',
        cells: [
            <code key="name">FullPageMaintenance</code>,
            '정기점검. 점검 기간과 문의처 패널(panel)을 함께 보여 줍니다.',
        ],
    },
] as const

// 미리보기 — 실제 404 화면을 iframe 으로 연다. 화면을 문서 안에 직접 그리면 그 화면의 h1 · main 이
// 문서의 것과 겹치므로[6.4.2][8.1.1] 별도 문서(iframe)로 분리한다.
const NOT_FOUND_PREVIEW_SRC = '/corp/not-found'

const PreviewFrame = () => (
    <div className="bg-background border-border h-128 overflow-hidden rounded-xl border">
        <iframe src={NOT_FOUND_PREVIEW_SRC} title="404 화면 미리보기" loading="lazy" className="size-full" />
    </div>
)

const FullPageServiceStatusGuidePage = () => (
    <GuidePageShell
        title="FullPageServiceStatus"
        description="404 · 500 · 정기점검처럼 Header · Footer 없이 서비스 상태를 안내하는 독립 풀페이지 컴포넌트입니다."
        related={[
            '/component-guide/sub-page-layout',
            '/component-guide/main-page-layout',
            '/component-guide/viewport-fit-layout',
        ]}
    >
        <GuideSection
            name="화면 구성"
            description={
                <>
                    세 상태 화면은 레이아웃 그룹(<code>(service)</code>) 밖에 둔 독립 화면입니다.
                    <br />
                    기업 · 기관이 같은 화면을 씁니다.
                </>
            }
        >
            <Table caption="서비스 상태 화면 경로와 컴포넌트" columns={SCREEN_COLUMNS} rows={SCREEN_ROWS} size="md" />
            <GuideBulletList
                items={[
                    <>
                        경로의 화면은 퍼블리싱 확인용입니다. 실제로는 404 를 <code>not-found.tsx</code>, 500 을{' '}
                        <code>error.tsx</code> 에서 렌더합니다.
                    </>,
                    '구성: 일러스트(장식) → 제목(h1) → 안내문 → panel(선택) → [홈으로] 버튼.',
                ]}
            />
        </GuideSection>

        <GuideSection
            name="기본 사용"
            description={
                <>
                    404 · 500 · 정기점검은 상태별 컴포넌트를 props 없이 그대로 씁니다.
                    <br />각 파일에서 default 로 가져옵니다.
                </>
            }
        >
            <Table caption="상태별 풀페이지 컴포넌트 목록" columns={PRESET_COLUMNS} rows={PRESET_ROWS} size="md" />
            <CodeBlock code={PRESET_USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlock title="미리보기">
                <PreviewFrame />
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                    <Link href="/corp/not-found" className={LINK_CLASS}>
                        404 화면 확인
                    </Link>
                    <Link href="/corp/server-error" className={LINK_CLASS}>
                        500 화면 확인
                    </Link>
                    <Link href="/corp/maintenance" className={LINK_CLASS}>
                        정기점검 화면 확인
                    </Link>
                </div>
            </GuideSubBlock>
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    세 가지로 표현할 수 없는 상태는 <code>FullPageServiceStatus</code> 에 제목과 안내문을 넘겨 만듭니다.
                    <br />
                    일러스트와 [홈으로] 버튼은 항상 함께 나옵니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="제목과 안내문">
                    <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="보조 패널"
                    description={
                        <>
                            <code>panel</code> 은 안내문 아래, [홈으로] 버튼 위에 놓입니다.
                            <br />
                            <code>FullPageMaintenance</code> 의 점검 기간 · 문의처는 컴포넌트 안의 목업 상수이므로 운영
                            값으로 바꿉니다.
                        </>
                    }
                >
                    <CodeBlock code={PANEL_USAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="컴포넌트 선택"
            description={
                <>
                    Header · Footer 레이아웃이 적용되지 않는 독립 화면에 씁니다.
                    <br />
                    컴포넌트가 <code>main</code> 과 <code>h1</code> 을 그리므로 다른 <code>main</code> 안에 넣지
                    않습니다.
                </>
            }
        >
            <LayoutChoiceTable />
        </GuideSection>

        <GuideSection name="접근성" description="랜드마크와 제목은 컴포넌트가 처리합니다.">
            <GuideBulletList
                items={[
                    <>
                        <code>main</code> 안에 <code>h1</code> 이 하나 있고 section 이 <code>titleId</code> 로
                        연결됩니다[6.4.2].
                        <br />
                        사용처는 <code>titleId</code> 가 화면 안의 다른 id 와 겹치지 않게 합니다[8.1.1].
                    </>,
                    <>
                        일러스트는 <code>alt=&quot;&quot;</code> 인 장식 이미지입니다[5.1.1].
                    </>,
                    <>
                        Header 가 없어 본문 바로가기가 필요 없는 구조입니다. 화면 이름은 <code>metadata.title</code> 로
                        지정합니다[6.4.2].
                    </>,
                ]}
            />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="FullPageServiceStatus Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default FullPageServiceStatusGuidePage
