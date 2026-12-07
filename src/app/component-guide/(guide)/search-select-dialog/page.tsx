// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {DialogNotice} from '@/components/composite/dialog-notice'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {SearchSelectDemo} from './search-select-demo'

export const metadata: Metadata = {title: 'SearchSelectDialog'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {SearchSelectDialog} from '@/components/composite/search-select-dialog'

<SearchSelectDialog
  title="기술평가센터 검색"
  notices={['지역본부 선택 후 기술평가센터를 검색·선택하세요.']}
  steps={{search: '지역본부 및 기술평가센터 검색', list: '기술평가센터 목록'}}
  groupFilter={{label: '지역본부', allLabel: '전체 지역본부', options: regions}}
  groupSuffix=" 지역본부"
  keyword={{label: '기술평가센터명', placeholder: '기술평가센터명 입력'}}
  columns={{group: '지역본부', name: '기술평가센터', nameAlign: 'start'}}
  items={centers.map(({code, region, name}) => ({code, group: region, name}))}
  onSelect={(value) => setCenter(value.label)}
>
  <Button type="button" variant="tertiary" size="lg">지점 검색</Button>
</SearchSelectDialog>`

const NOTICE_CODE = `import {DialogNotice} from '@/components/composite/dialog-notice'

<DialogNotice notices={['지역본부 선택 후 기술평가센터를 검색·선택하세요.']} />`

const DATA_CODE = `// items 를 조회 API 응답으로 바꾸면 그대로 동작한다.
// 묶음 칸이 없는 목록(은행 등)은 group 을 빼고 groupFilter · columns.group 도 넘기지 않는다.
items={response.map(({branchCode, bankName}) => ({code: branchCode, name: bankName}))}

// onSelect 값 — label 은 입력칸에 넣을 표기다.
// group 이 있으면 \`\${group}\${groupSuffix} > \${name}\`, 없으면 name
onSelect={({code, group, name, label}) => setValue(label)}`

const FLOW_COLUMNS = [
    {key: 'step', header: '순서', align: 'start', rowHeader: true},
    {key: 'what', header: '하는 일', align: 'start', wrap: true},
] as const

const FLOW_ROWS = [
    {
        key: 'search',
        cells: [
            '① 검색',
            '묶음(지역본부 등)을 고르고 이름으로 검색합니다. 목록은 [검색] 또는 Enter 를 눌러야 바뀝니다. 묶음이 없는 목록은 이름만 검색합니다.',
        ],
    },
    {
        key: 'list',
        cells: [
            '② 목록',
            '검색 결과에서 한 줄을 고릅니다. 줄 전체가 라디오라 클릭 · 방향키로 고르고, 고른 줄은 옅은 파랑 면이 됩니다. 결과가 없으면 "검색내역이 없습니다." 가 보입니다.',
        ],
    },
    {
        key: 'confirm',
        cells: [
            '③ 선택 완료',
            '고른 줄이 있어야 [선택 완료]가 눌립니다. 누르면 onSelect 로 값이 넘어가고 모달이 닫힙니다.',
        ],
    },
] as const

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'look', header: '화면', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {key: 'empty-select', cells: ['선택 전', '[선택 완료] 비활성']},
    {key: 'selected', cells: ['줄 선택', '그 줄이 옅은 파랑 면 · [선택 완료] 활성']},
    {key: 'no-result', cells: ['결과 없음', '목록 자리에 "검색내역이 없습니다." 빈 상태']},
    {key: 'closed', cells: ['닫은 뒤', '묶음 · 검색어 · 결과 · 선택이 처음 상태로 돌아갑니다.']},
] as const

const A11Y_ITEMS = [
    <>
        표처럼 보이지만 하는 일이 &apos;여럿 중 하나 고르기&apos; 라 라디오 묶음(<code>fieldset</code> + 숨긴{' '}
        <code>legend</code>)입니다.
        <br />줄 클릭 · 방향키 이동 · 읽어 주기가 기본으로 됩니다[6.1.1][8.2.1].
    </>,
    <>
        줄을 고르면 &quot;○○ 선택함&quot; 을 <code>role=&quot;status&quot;</code> 로 읽어 줍니다.
    </>,
    <>
        검색어 칸 · 묶음 셀렉트에는 <code>aria-label</code> 로 이름이 붙어 있습니다[7.4.1].
    </>,
    <>포커스 가두기 · Esc 닫기 · 닫은 뒤 여는 버튼으로 포커스 복귀는 Dialog(Radix)가 처리합니다[8.2.1].</>,
]

const PROPS_ITEMS = [
    ['SearchSelectDialog', 'title', '모달 제목입니다.', '필수', 'string'],
    [
        'SearchSelectDialog',
        'notices',
        '모달 맨 위 안내입니다(DialogNotice). 없으면 패널이 없습니다.',
        'undefined',
        'readonly string[]',
    ],
    ['SearchSelectDialog', 'steps', '① 검색 · ② 목록 줄의 소제목입니다.', '필수', '{search: string; list: string}'],
    [
        'SearchSelectDialog',
        'groupFilter',
        '왼쪽 묶음 셀렉트입니다. 묶음이 없는 목록(은행 등)에서는 넘기지 않습니다.',
        'undefined',
        '{label: string; allLabel: string; options: readonly string[]}',
    ],
    [
        'SearchSelectDialog',
        'groupSuffix',
        '목록 · label 의 묶음 이름 뒤에 붙일 말입니다(예: " 지역본부"). 셀렉트 항목에는 붙지 않습니다.',
        "''",
        'string',
    ],
    [
        'SearchSelectDialog',
        'columns',
        '표 머리 열 이름입니다. nameAlign 으로 이름 칸 정렬을 고릅니다(기본 가운데).',
        '필수',
        "{group?: string; name: string; nameAlign?: 'center' | 'start'}",
    ],
    [
        'SearchSelectDialog',
        'keyword',
        '검색어 칸의 이름(aria-label)과 placeholder 입니다.',
        '필수',
        '{label: string; placeholder: string}',
    ],
    [
        'SearchSelectDialog',
        'items',
        '목록입니다. 조회 API 응답으로 바꾸면 그대로 동작합니다.',
        '필수',
        'readonly SearchSelectItem[]',
    ],
    [
        'SearchSelectDialog',
        'onSelect',
        '[선택 완료] 때 고른 줄을 넘깁니다. label 은 입력칸에 넣을 표기입니다.',
        'undefined',
        '(value: SearchSelectItem & {label: string}) => void',
    ],
    ['SearchSelectDialog', 'children', '모달을 여는 버튼입니다.', 'undefined', 'ReactNode'],
    ['SearchSelectDialog', 'defaultOpen', '트리거 없이 처음부터 열어 둡니다(모달 단독 화면).', 'undefined', 'boolean'],
    ['SearchSelectItem', 'code', '줄을 구분하는 값입니다. 응답의 코드를 씁니다.', '필수', 'string'],
    [
        'SearchSelectItem',
        'group',
        '왼쪽 칸(지역본부 · 은행 등)입니다. 없으면 이름 한 칸만 그립니다.',
        'undefined',
        'string',
    ],
    ['SearchSelectItem', 'name', '오른쪽 칸(센터명 · 영업점명 등)이고 검색 대상입니다.', '필수', 'string'],
    ['DialogNotice', 'notices', '모달 맨 위 회색 안내 패널의 문장 목록입니다.', '필수', 'readonly string[]'],
] as const

const SearchSelectDialogGuidePage = () => (
    <GuidePageShell
        title="SearchSelectDialog"
        description="목록을 검색해 한 줄을 고르는 모달입니다. 보증추천의 지점 검색처럼 목록과 문구만 바꿔 씁니다."
        related={['/component-guide/dialog', '/component-guide/postcode-search-dialog']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    고르는 순서는{' '}
                    <Link href="/component-guide/dialog#s-composition" className={LINK_CLASS}>
                        업종코드 조회
                    </Link>{' '}
                    와 같습니다.
                    <br />
                    [지점 검색]을 눌러 고르면 입력칸이 채워집니다.
                </>
            }
        >
            <SearchSelectDemo />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="고르는 순서">
                    <Table caption="검색 선택 모달의 고르는 순서" columns={FLOW_COLUMNS} rows={FLOW_ROWS} size="md" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태">
            <Table caption="검색 선택 모달 상태" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="모달 안내 패널 (DialogNotice)"
                    description={
                        <>
                            모달 맨 위에서 무엇을 하는 자리인지 한두 줄로 알립니다.
                            <br />
                            페이지의 InfoBox 보다 작은 모달 규격(본문 14px · 여백 20 · 제목 없음)입니다.
                        </>
                    }
                >
                    <DialogNotice notices={['지역본부 선택 후 기술평가센터를 검색·선택하세요.']} />
                    <CodeBlock code={NOTICE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    검색은 <code>items</code> 안에서 묶음 일치 + 이름 포함으로 거릅니다.
                    <br />
                    서버에서 검색해야 하면 컴포넌트의 <code>searchItems</code> 자리를 조회 요청으로 바꿉니다.
                </>
            }
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="SearchSelectDialog · DialogNotice Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default SearchSelectDialogGuidePage
