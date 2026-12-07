// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import {PostcodeSearchDialog} from '@/components/composite/postcode-search-dialog'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Button} from '@/components/ui/button'
import {PostcodeSearchDemo} from './postcode-search-demo'

export const metadata: Metadata = {title: 'PostcodeSearchDialog'}

const USAGE_CODE = `import {PostcodeSearchDialog, type PostcodeAddress} from '@/components/composite/postcode-search-dialog'

<PostcodeSearchDialog mockSearch title="주소 검색" onSelect={(address: PostcodeAddress) => setAddress(address)}>
  <Button type="button" variant="tertiary" size="lg">주소 검색</Button>
</PostcodeSearchDialog>`

const DATA_CODE = `// 고른 주소 — Kakao(다음) 우편번호 위젯 응답과 같은 모양이다.
type PostcodeAddress = {
  zonecode: string     // 우편번호 5자리
  roadAddress: string  // 도로명주소
  jibunAddress: string // 지번주소
}

// 위젯을 붙일 때는 본문(빈 자리 또는 임시 검색 목록)만 위젯으로 바꾸고,
// 위젯의 onComplete 결과를 그대로 onSelect 로 넘긴다. mockSearch 는 함께 걷어낸다.
<PostcodeSearchDialog title="주소 검색" onSelect={setAddress}>
  <Button type="button" variant="tertiary" size="lg">주소 검색</Button>
</PostcodeSearchDialog>`

const MODE_COLUMNS = [
    {key: 'mode', header: '모드', align: 'start', rowHeader: true},
    {key: 'what', header: '본문', align: 'start', wrap: true},
    {key: 'where', header: '쓰는 곳', align: 'start', wrap: true},
] as const

const MODE_ROWS = [
    {
        key: 'default',
        cells: [
            '기본',
            'Kakao(다음) 우편번호 위젯이 들어올 빈 자리입니다.',
            '회원가입 흐름의 우편번호 검색 화면(defaultOpen)',
        ],
    },
    {
        key: 'mock',
        cells: [
            <code key="m">mockSearch</code>,
            '화면 확인용 임시 검색 목록입니다. 목업 안내 · 검색 줄 · 주소 버튼 목록이 보입니다.',
            '자가진단 · 개별평가 기업정보, 마이페이지, 보증추천 모달의 주소 검색',
        ],
    },
] as const

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'look', header: '화면', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {key: 'idle', cells: ['검색 전 · 결과 없음', '"검색내역이 없습니다." 빈 상태']},
    {key: 'result', cells: ['결과 있음', '우편번호 · 도로명 · 지번을 담은 줄 버튼 목록. 누르면 onSelect 후 닫힙니다.']},
    {key: 'closed', cells: ['닫은 뒤', '검색어 · 결과가 처음 상태로 돌아갑니다.']},
] as const

const A11Y_ITEMS = [
    <>포커스 가두기 · Esc 닫기 · 닫은 뒤 여는 버튼으로 포커스 복귀는 Dialog(Radix)가 처리합니다[8.2.1].</>,
    <>
        <code>mockSearch</code> 의 결과 줄은 <code>button</code> 이라 Tab · Enter/Space 로 고릅니다[6.1.1].
        <br />
        검색은 [검색] 버튼과 Enter 둘 다 됩니다.
    </>,
    <>
        검색어 칸은 <code>aria-label</code> &quot;도로명 · 지번 · 우편번호&quot; 로 이름이 붙어 있습니다[7.4.1].
    </>,
    <>고른 주소를 받는 입력칸에는 화면에 보이는 이름표(label)를 연결합니다[7.4.1].</>,
]

const PROPS_ITEMS = [
    ['PostcodeSearchDialog', 'children', '모달을 여는 버튼입니다.', 'undefined', 'ReactNode'],
    ['PostcodeSearchDialog', 'title', '모달 제목입니다. 여는 버튼과 같은 말을 씁니다.', "'우편번호 검색'", 'string'],
    [
        'PostcodeSearchDialog',
        'onSelect',
        '주소를 고르면 값을 넘기고 모달이 닫힙니다. 넘기지 않으면 닫히기만 합니다.',
        'undefined',
        '(address: PostcodeAddress) => void',
    ],
    [
        'PostcodeSearchDialog',
        'mockSearch',
        '위젯 자리 대신 화면 확인용 임시 검색 목록을 넣습니다.',
        'undefined',
        'boolean',
    ],
    [
        'PostcodeSearchDialog',
        'defaultOpen',
        '트리거 없이 처음부터 열어 둡니다(모달 단독 화면).',
        'undefined',
        'boolean',
    ],
] as const

const PostcodeSearchDialogGuidePage = () => (
    <GuidePageShell
        title="PostcodeSearchDialog"
        description="주소를 받는 화면이 함께 쓰는 모달입니다. 본문은 Kakao(다음) 우편번호 위젯이 들어올 자리입니다."
        related={['/component-guide/dialog', '/component-guide/search-select-dialog']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    [주소 검색]을 누르면 모달이 열리고, 주소를 고르면 <code>onSelect</code> 로 값을 받아 입력칸을
                    채웁니다.
                    <br />
                    아래 데모는 <code>mockSearch</code> 로 그 흐름을 보여 줍니다. &apos;남구&apos; 로 검색해 보세요.
                </>
            }
        >
            <PostcodeSearchDemo />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    본문은 두 가지입니다. 기본은 위젯 자리를 비워 두고, <code>mockSearch</code> 는 임시 검색 목록을
                    넣습니다.
                    <br />
                    CTA 가 없어 아래 여백 40 은 본문이 갖습니다.
                </>
            }
        >
            <Table caption="우편번호 검색 본문 모드" columns={MODE_COLUMNS} rows={MODE_ROWS} size="md" />
            <div>
                <PostcodeSearchDialog>
                    <Button type="button" variant="tertiary" size="md">
                        기본 모드 열어 보기
                    </Button>
                </PostcodeSearchDialog>
            </div>
        </GuideSection>

        <GuideSection name="상태" description="mockSearch 모드의 상태입니다.">
            <Table caption="우편번호 검색 상태" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="데이터 연결">
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="PostcodeSearchDialog Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default PostcodeSearchDialogGuidePage
