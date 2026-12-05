// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import {IdentityVerificationDialog} from '@/components/composite/identity-verification-dialog'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Button} from '@/components/ui/button'

export const metadata: Metadata = {title: 'IdentityVerificationDialog'}

const USAGE_CODE = `import {IdentityVerificationDialog} from '@/components/composite/identity-verification-dialog'

// 마이페이지 내 정보 — 가입 정보(items)와 비밀번호 칸
<IdentityVerificationDialog
  items={[{term: '기업명', value: member.companyName}, {term: '아이디', value: member.loginId}]}
  onSubmit={(password) => verifyPassword(password)}
>
  <Button type="button">내 정보</Button>
</IdentityVerificationDialog>

// K-BIGx 기업혁신성장보고서 조회 — 비밀번호 칸만(items 생략)
<IdentityVerificationDialog open={isOpen} onOpenChange={setIsOpen} onSubmit={verifyPassword} />`

const USE_COLUMNS = [
    {key: 'where', header: '쓰는 곳', align: 'start', rowHeader: true},
    {key: 'what', header: '본문', align: 'start', wrap: true},
] as const

const USE_ROWS = [
    {
        key: 'mypage',
        cells: [
            '마이페이지 내 정보(기업 · 기관)',
            '가입 정보(기업명 · 아이디)를 목록으로 보이고 그 아래 비밀번호 칸을 둡니다.',
        ],
    },
    {
        key: 'kbigx',
        cells: [
            'K-BIGx 기업혁신성장보고서 조회(기업 · 기관)',
            '화면에 들어올 때 뜹니다. 가입 정보 없이 비밀번호 칸만 둡니다.',
        ],
    },
] as const

const SAMPLE_ITEMS = [
    {term: '기업명', value: '프롬엑스테크'},
    {term: '아이디', value: 'fromx01'},
]

const DATA_CODE = `const [errorMessage, setErrorMessage] = useState<string>()

<IdentityVerificationDialog
  open={isOpen}
  onOpenChange={setIsOpen}
  errorMessage={errorMessage}
  onSubmit={async (password) => {
    setErrorMessage(undefined) // 다음 제출 때 바깥에서 비운다
    const isMatched = await verifyPassword(password)
    if (!isMatched) return setErrorMessage('비밀번호가 일치하지 않습니다.')
    setIsOpen(false)
  }}
/>`

const A11Y_ITEMS = [
    <>
        비밀번호 칸은 보이는 이름표(label)와 연결된 필수 칸입니다. 별표는 숨기고 &quot;(필수)&quot; 를 읽어
        줍니다[7.4.1].
    </>,
    <>
        비운 채 [확인]을 누르면 오류 문구를 띄우고 칸으로 포커스를 옮깁니다.
        <br />
        오류가 있으면 <code>aria-invalid</code> · <code>aria-describedby</code> 를 걸고 문구는{' '}
        <code>role=&quot;alert&quot;</code> 로 읽힙니다[7.4.2].
    </>,
    <>[확인]은 폼 바깥(CTA 구획)에 있지만 form 속성으로 이어져 Enter 로도 같은 검사를 거칩니다.</>,
    <>포커스 가두기 · Esc 닫기 · 포커스 복귀는 Dialog(Radix)가 처리합니다[8.2.1].</>,
]

const PROPS_ITEMS = [
    [
        'IdentityVerificationDialog',
        'items',
        '확인용으로 보일 가입 정보(이름 · 값)입니다. 생략하면 목록 없이 비밀번호 칸만 그립니다.',
        'undefined',
        'readonly {term: string; value: ReactNode}[]',
    ],
    ['IdentityVerificationDialog', 'children', '모달을 여는 버튼입니다.', 'undefined', 'ReactNode'],
    [
        'IdentityVerificationDialog',
        'open · onOpenChange',
        '여는 시점을 바깥에서 정할 때 함께 넘깁니다.',
        'undefined',
        'boolean · (open: boolean) => void',
    ],
    [
        'IdentityVerificationDialog',
        'defaultOpen',
        '트리거 없이 처음부터 열어 둡니다(모달 단독 화면).',
        'undefined',
        'boolean',
    ],
    [
        'IdentityVerificationDialog',
        'onSubmit',
        '비밀번호가 채워져 [확인]을 누르면 불립니다. 비어 있으면 부르지 않습니다. 모달을 닫지 않습니다.',
        'undefined',
        '(password: string) => void',
    ],
    [
        'IdentityVerificationDialog',
        'errorMessage',
        '서버가 돌려준 오류 문구를 칸 아래에 띄웁니다. 빈 칸 안내가 있으면 그쪽이 먼저 보입니다.',
        'undefined',
        'string',
    ],
] as const

const IdentityVerificationDialogGuidePage = () => (
    <GuidePageShell
        title="IdentityVerificationDialog"
        description="비밀번호로 한 번 더 확인하는 모달입니다. 가입 정보 목록은 쓰는 곳에 따라 보이거나 빠집니다."
        related={['/component-guide/dialog', '/component-guide/summary-list', '/component-guide/form-fields']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>items</code> 를 넘기면 가입 정보 목록(SummaryList) 아래에 비밀번호 칸을 둡니다.
                    <br />
                    생략하면 비밀번호 칸만 그립니다.
                </>
            }
        >
            <div className="flex flex-wrap gap-2">
                <IdentityVerificationDialog items={SAMPLE_ITEMS}>
                    <Button type="button" variant="tertiary" size="md">
                        가입 정보와 함께
                    </Button>
                </IdentityVerificationDialog>
                <IdentityVerificationDialog>
                    <Button type="button" variant="tertiary" size="md">
                        비밀번호 칸만
                    </Button>
                </IdentityVerificationDialog>
            </div>
            <Table caption="본인 확인 모달 쓰는 곳" columns={USE_COLUMNS} rows={USE_ROWS} size="md" />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    비밀번호를 비운 채 [확인]을 누르면 칸 아래 &quot;비밀번호를 입력해 주세요.&quot; 가 뜹니다.
                    <br />
                    서버의 &apos;비밀번호가 일치하지 않습니다&apos; 같은 답도 <code>errorMessage</code> 로 같은 자리에
                    띄웁니다.
                </>
            }
        >
            <div className="flex flex-wrap gap-2">
                <IdentityVerificationDialog errorMessage="비밀번호가 일치하지 않습니다.">
                    <Button type="button" variant="tertiary" size="md">
                        서버 오류 상태
                    </Button>
                </IdentityVerificationDialog>
            </div>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    빈 칸 검사는 모달이 합니다. <code>onSubmit</code> 에 인증 API 를 붙입니다.
                    <br />
                    입력 변경을 바깥에 알리지 않으므로 <code>errorMessage</code> 는 다음 제출 때 바깥에서 비웁니다.
                </>
            }
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="IdentityVerificationDialog Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default IdentityVerificationDialogGuidePage
