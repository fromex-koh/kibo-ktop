// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import VersionSelectPanelDemo from './version-select-panel-demo'

export const metadata: Metadata = {title: 'VersionSelectPanel'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `'use client'

import {VersionSelectPanel} from '@/components/composite/version-select-panel'

const TERMS_VERSIONS = [
  {value: '2026-06-19', label: '현재 (2026-06-19)'},
  {value: '2025-11-01', label: '이전 (2025-11-01)'},
] as const

<VersionSelectPanel
  name="K-BIGx 이용약관"
  versions={TERMS_VERSIONS}
  renderContent={(version) => {
    const document = TERMS_BY_VERSION[version]
    // 본문이 없는 버전은 안내 문구를 그린다
    return document ? <TermsDocumentView document={document} /> : <TermsPlaceholder />
  }}
/>`

const BEHAVIOR_ITEMS = [
    <>
        위에 버전 셀렉트, 아래에 본문이 24px(<code>gap-6</code>) 간격으로 놓입니다.
        <br />
        셀렉트 폭은 모바일에서 전체, <code>sm</code> 부터 240px(<code>sm:w-60</code>) 입니다.
    </>,
    <>
        셀렉트는{' '}
        <Link href="/component-guide/select" className={LINK_CLASS}>
            Select
        </Link>{' '}
        (<code>composite/select-field</code>) 그대로라 모양 · 키보드 동작이 같습니다.
    </>,
    <>
        처음 값은 <code>versions</code> 의 첫 항목입니다.
        <br />
        고른 버전은 컴포넌트 안에서만 기억합니다. 주소(URL)에 남지 않아 새로고침하면 첫 항목으로 돌아갑니다.
    </>,
    <>
        <code>renderContent</code> 는 함수라 서버 컴포넌트에서 넘길 수 없습니다.
        <br />이 컴포넌트를 그리는 파일은 <code>&apos;use client&apos;</code> 로 둡니다.
    </>,
]

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'version',
        cells: [
            '같은 문서의 개정 버전을 골라 봄',
            <code key="component">VersionSelectPanel</code>,
            '버전이 많아도 셀렉트 하나로 들어갑니다. 이용약관 · 개인정보 처리방침이 씁니다.',
        ],
    },
    {
        key: 'tabs',
        cells: [
            '서로 다른 문서 · 내용을 나눠 봄',
            <Link key="component" href="/component-guide/tabs" className={LINK_CLASS}>
                Tabs
            </Link>,
            '항목마다 이름이 보여야 할 때 씁니다. 탭 안에 VersionSelectPanel 을 넣을 수 있습니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        보이는 이름표가 없어 셀렉트에 <code>aria-label=&quot;&lt;name&gt; 버전&quot;</code> 이 붙습니다[7.4.1].
        <br />
        <code>name</code> 은 탭 이름과 같은 문서 이름으로 씁니다.
    </>,
    <>
        버전을 골라도 화면을 옮기거나 제출하지 않고 아래 본문만 바뀝니다[7.2.1].
        <br />
        셀렉트 다음이 바로 본문이라 읽는 순서도 같습니다[7.3.1].
    </>,
    <>
        본문의 제목 단계는 <code>renderContent</code> 가 그리는 문서가 정합니다. 놓인 자리에 맞게 정합니다[6.4.2].
    </>,
]

const PROPS_ITEMS = [
    ['VersionSelectPanel', 'name', "문서 이름입니다(필수). 셀렉트 이름표가 '<name> 버전'이 됩니다.", '-', 'string'],
    [
        'VersionSelectPanel',
        'versions',
        '버전 목록입니다(필수). 비어 있지 않은 배열이며 첫 항목이 처음 값입니다.',
        '-',
        'readonly [VersionOption, ...VersionOption[]]',
    ],
    [
        'VersionSelectPanel',
        'renderContent',
        '고른 버전의 value 를 받아 본문을 그립니다(필수).',
        '-',
        '(version: string) => ReactNode',
    ],
    ['VersionOption', 'value', '버전 값입니다. renderContent 에 그대로 넘어갑니다.', '-', 'string'],
    ['VersionOption', 'label', '셀렉트에 보이는 글자입니다.', '-', 'string'],
] as const

const VersionSelectPanelGuidePage = () => (
    <GuidePageShell
        title="VersionSelectPanel"
        description="개정 이력이 있는 문서에서 셀렉트로 고른 버전의 본문을 아래에 보여 줍니다."
        related={['/component-guide/select', '/component-guide/tabs']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>name</code> · <code>versions</code> · <code>renderContent</code> 를 넘깁니다.
                </>
            }
        >
            <VersionSelectPanelDemo />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideBulletList items={BEHAVIOR_ITEMS} />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="버전을 고르는지, 다른 내용을 고르는지로 나눕니다.">
            <Table
                caption="VersionSelectPanel · Tabs 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description="버전 값은 컴포넌트가 들고 있어 value · onValueChange 를 받지 않습니다."
        >
            <PropsTable items={PROPS_ITEMS} caption="VersionSelectPanel Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default VersionSelectPanelGuidePage
