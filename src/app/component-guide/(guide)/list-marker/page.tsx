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
import {ListMarker} from '@/components/custom/list-marker'

export const metadata: Metadata = {title: 'ListMarker'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {ListMarker} from '@/components/custom/list-marker'

<ul className="flex list-none flex-col gap-2">
  <li className="flex">
    <ListMarker type="unordered" level={1} />
    위 고유식별정보 수집·이용에 동의하십니까?
  </li>
</ul>

{/* 번호 목록 — index 로 순번을 넘긴다. 2뎁스는 li 안에 ol 을 한 번 더 둔다 */}
<ol className="flex list-none flex-col gap-2">
  <li className="flex">
    <ListMarker type="ordered" level={1} index={1} />
    <div className="flex min-w-0 flex-col gap-2">
      수집·이용 목적: 본인 확인
      <ol className="flex list-none flex-col gap-2">
        <li className="flex">
          <ListMarker type="ordered" level={2} index={1} />
          세부 항목: 성명
        </li>
      </ol>
    </div>
  </li>
</ol>

{/* 제목 줄의 순번 — 문장의 글자를 그대로 따른다 */}
<p className="typo-title-m-bold text-foreground flex">
  <ListMarker type="ordered" level={1} index={1} typography="inherit" />
  <span className="min-w-0">KIPRIS 에 접속해 특허·실용신안 메뉴를 클릭합니다.</span>
</p>`

const VARIANTS = [
    {type: 'unordered', level: 1, desc: '점(•) — 기본 불릿', label: 'unordered · level 1'},
    {type: 'unordered-small', level: 1, desc: '작은 점(•) — 작은 본문용 불릿', label: 'unordered-small'},
    {type: 'unordered', level: 2, desc: '대시(–) — 2뎁스 불릿', label: 'unordered · level 2'},
    {type: 'ordered', level: 1, desc: '숫자(1.) — 순서 목록', label: 'ordered · level 1'},
    {type: 'ordered', level: 2, desc: '문자(a.) — 2뎁스 순서 목록', label: 'ordered · level 2'},
] as const

const SPEC_COLUMNS = [
    {key: 'variant', header: '변형', align: 'start', rowHeader: true},
    {key: 'glyph', header: '글리프', align: 'start', wrap: true},
    {key: 'box', header: '마커 칸', align: 'start', wrap: true},
    {key: 'color', header: '색', align: 'start'},
] as const

const SPEC_ROWS = [
    {key: 'unordered-1', cells: ['unordered · level 1', '점 4×4, 원형', '너비 12px · 높이 24px', 'foreground-subtle']},
    {
        key: 'unordered-small-1',
        cells: ['unordered-small', '점 3×3, 원형', '너비 12px · 높이 20px', 'foreground-subtle'],
    },
    {
        key: 'unordered-2',
        cells: ['unordered · level 2', '대시 6×1.5, 직사각형', '너비 12px · 높이 24px', 'foreground-subtle'],
    },
    {
        key: 'ordered-1',
        cells: [
            'ordered · level 1',
            '숫자 "1."',
            '글자 폭 + 8px · 높이 24px',
            'label-foreground(inherit 이면 문장 색)',
        ],
    },
    {
        key: 'ordered-2',
        cells: [
            'ordered · level 2',
            '문자 "a."',
            '글자 폭 + 8px · 높이 24px',
            'label-foreground(inherit 이면 문장 색)',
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
        key: 'list-marker',
        cells: [
            '안내 문구 · 약관 항목 앞의 표식',
            <code key="component">ListMarker</code>,
            '점 · 대시 · 숫자 · 문자 표식만 필요할 때 씁니다. 목록 구조는 ul/ol 마크업이 맡습니다.',
        ],
    },
    {
        key: 'list-patterns',
        cells: [
            '자주 쓰는 목록 형태를 그대로 쓰고 싶음',
            <Link key="component" href="/component-guide/list-patterns" className={LINK_CLASS}>
                목록 패턴
            </Link>,
            '마커와 본문 조합을 미리 구성한 패턴입니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    [
        'ListMarker',
        'type',
        '불릿 · 순서 계열을 고릅니다. unordered-small 은 작은 본문(13px) 옆의 점이며 level 은 무시합니다.',
        "'unordered'",
        "'unordered' | 'unordered-small' | 'ordered'",
    ],
    ['ListMarker', 'level', '1 은 점 · 숫자, 2 는 대시 · 소문자입니다.', '1', '1 | 2'],
    [
        'ListMarker',
        'index',
        'ordered 의 순번(1부터)입니다. level 2 는 1–26 을 a–z 로, 26 을 넘으면 숫자로 표시합니다. unordered 는 무시합니다.',
        '1',
        'number',
    ],
    [
        'ListMarker',
        'typography',
        "ordered 순번의 글자 사양입니다. 'body' 는 typo-body-xl-regular · text-label-foreground, 'inherit' 은 감싼 문장의 글자를 따릅니다.",
        "'body'",
        "'body' | 'inherit'",
    ],
    ['ListMarker', 'className', '마커 바깥 span 에 덧붙일 클래스입니다.', 'undefined', 'string'],
] as const

const A11Y_ITEMS = [
    <>
        마커는 항상 <code>aria-hidden=&quot;true&quot;</code> 입니다. 의미는 본문 텍스트가 전달합니다[5.1.1].
    </>,
    <>
        여러 항목은 <code>ul</code> / <code>ol</code> &gt; <code>li</code> 로 묶고 <code>list-none</code> 으로 기본
        marker 를 숨깁니다.
        <br />
        2뎁스는 같은 목록에 섞지 않고 <code>li</code> 안에 목록을 한 번 더 둡니다[8.1.1].
    </>,
    <>순서 · 계층은 마커 모양이 아니라 목록 구조로 전달합니다[5.3.1].</>,
]

// 리스트 마커 — 리스트 항목 앞의 표식(custom 리프 원자). shadcn 프리미티브가 없어 직접 만든다.
const ListMarkerGuidePage = () => (
    <GuidePageShell
        title="ListMarker"
        description="목록 항목 앞에 붙는 점 · 대시 · 숫자 · 문자 표식입니다. 시각 표식이라 목록의 의미는 감싸는 마크업이 전달합니다."
        related={['/component-guide/list-patterns', '/component-guide/typography']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>ul</code> / <code>ol</code> 의 <code>li</code> 를 <code>flex</code> 로 두고 본문 앞에 마커를
                    놓습니다.
                    <br />
                    마커가 뒤 여백까지 차지하므로 <code>li</code> 에 <code>gap</code> 을 주지 않습니다.
                </>
            }
        >
            <div className="grid gap-6 md:grid-cols-2">
                <ul className="flex list-none flex-col gap-2" aria-label="안내 목록">
                    <li className="typo-body-xl-regular text-foreground flex">
                        <ListMarker type="unordered" level={1} />
                        고유식별정보 수집·이용에 동의합니다.
                    </li>
                    <li className="typo-body-xl-regular text-foreground flex">
                        <ListMarker type="unordered" level={1} />
                        동의 내용은 언제든 철회할 수 있습니다.
                    </li>
                </ul>
                <ol className="flex list-none flex-col gap-2" aria-label="수집 정보 목록">
                    <li className="typo-body-xl-regular text-foreground flex">
                        <ListMarker type="ordered" level={1} index={1} />
                        <div className="flex min-w-0 flex-col gap-2">
                            수집·이용 목적: 본인 확인
                            <ol className="flex list-none flex-col gap-2">
                                <li className="flex">
                                    <ListMarker type="ordered" level={2} index={1} />
                                    세부 항목: 성명
                                </li>
                                <li className="flex">
                                    <ListMarker type="ordered" level={2} index={2} />
                                    세부 항목: 연락처
                                </li>
                            </ol>
                        </div>
                    </li>
                    <li className="typo-body-xl-regular text-foreground flex">
                        <ListMarker type="ordered" level={1} index={2} />
                        보유 기간: 5년
                    </li>
                </ol>
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>type</code> 과 <code>level</code> 조합으로 5가지입니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="종류">
                    <ul className="flex flex-col gap-3">
                        {VARIANTS.map((v) => (
                            <li key={v.label} className="flex flex-wrap items-center gap-4">
                                <span className="flex w-40 items-center">
                                    <ListMarker type={v.type} level={v.level} index={1} />
                                    <span className="typo-body-xl-regular text-foreground">항목 텍스트</span>
                                </span>
                                <code className="typo-caption-regular text-label-foreground">{v.label}</code>
                                <span className="typo-body-l-regular text-label-foreground">{v.desc}</span>
                            </li>
                        ))}
                    </ul>
                </GuideSubBlock>
                <GuideSubBlock
                    title="제목 줄의 순번"
                    description={
                        <>
                            본문이 아닌 줄에는 <code>typography=&quot;inherit&quot;</code> 로 감싼 문장의 글자를 따르게
                            합니다.
                            <br />
                            같은 요소에 <code>typo-*</code> 를 겹쳐 쓰지 않습니다[PB-08].
                        </>
                    }
                >
                    <ol className="flex list-none flex-col gap-2" aria-label="진행 순서">
                        <li className="typo-title-m-bold text-foreground flex">
                            <ListMarker type="ordered" level={1} index={3} typography="inherit" />
                            제목 줄에 붙는 순번
                        </li>
                    </ol>
                </GuideSubBlock>
                <GuideSubBlock title="규격">
                    <Table size="md" caption="ListMarker 규격" columns={SPEC_COLUMNS} rows={SPEC_ROWS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택">
            <Table caption="ListMarker 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="ListMarker Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ListMarkerGuidePage
