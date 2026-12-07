// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {EmailField} from '@/components/composite/email-field'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

import EmailFieldFormDemo from './email-field-form-demo'

export const metadata: Metadata = {title: 'EmailField'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {EmailField} from '@/components/composite/email-field'

<EmailField name="contactEmail" />`

const DOMAINS_CODE = `import {DEFAULT_EMAIL_DOMAINS, EmailField} from '@/components/composite/email-field'

{/* 목록 바꾸기 — '직접입력'은 항상 맨 앞에 자동으로 들어간다 */}
<EmailField name="companyEmail" domains={['kibo.or.kr', 'korea.kr']} />

{/* 기본 목록에 더하기 */}
<EmailField name="companyEmail" domains={[...DEFAULT_EMAIL_DOMAINS, 'kibo.or.kr']} />

{/* 초기값 — 도메인이 목록에 있으면 셀렉트도 그 항목으로 시작한다 */}
<EmailField name="companyEmail" defaultLocalPart="kibo" defaultDomain="kibo.or.kr" />`

const CARD_CODE = `{/* 필수 칸이면 제목 앞에 「필수」 배지(동의 항목과 같은 배지)를 두고 required 를 준다.
    label 은 카드 제목과 같은 문구 — 세 칸을 묶은 그룹의 이름이 된다 */}
<FormCard
  inset="compact"
  title={
    <>
      <Badge variant="outline" color="info" shape="round" className="me-2 align-middle">필수</Badge>
      부분발송 이메일등록
    </>
  }
>
  <EmailField name="additionalNoticeEmail" label="부분발송 이메일등록" required />
</FormCard>`

const FORM_CODE = `<form onSubmit={handleSubmit}>
  <EmailField name="contactEmail" required />
  <Button type="submit">입력 내용 확인</Button>
</form>

const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
  event.preventDefault()
  const formData = new FormData(event.currentTarget)
  formData.get('contactEmail')       // 'abc@naver.com'
  formData.get('contactEmailPreset') // 'naver.com' — 도메인 칸의 모드. 받는 쪽은 무시해도 된다
}`

const VALUE_CODE = `{/* 값이 맞아야 열리는 버튼 — 함수가 바뀌면 다시 불리므로 useCallback 으로 고정한다 */}
const handleValueChange = useCallback(
  ({isValid}: {email: string; isValid: boolean}) => setCanSubmit(isValid),
  [],
)

<EmailField name="contactEmail" required onValueChange={handleValueChange} />`

const MODE_COLUMNS = [
    {key: 'select', header: '셀렉트 값', align: 'start', rowHeader: true},
    {key: 'value', header: '도메인 칸 값', align: 'start'},
    {key: 'state', header: '도메인 칸 상태', align: 'start'},
    {key: 'focus', header: '포커스', align: 'start'},
] as const

const MODE_ROWS = [
    {key: 'direct', cells: ['직접입력(기본)', '비움', '편집 가능', '목록을 닫으면 도메인 칸으로 이동']},
    {key: 'preset', cells: ['목록의 도메인', '고른 값 자동 입력', '읽기전용(잠긴 면 색)', '이동 없음']},
] as const

const ERROR_COLUMNS = [
    {key: 'case', header: '경우', align: 'start', rowHeader: true},
    {key: 'message', header: '문구', align: 'start', wrap: true},
] as const

const ERROR_ROWS = [
    {key: 'local', cells: ['아이디가 빔', '이메일 아이디를 입력해 주세요.']},
    {key: 'domain', cells: ['도메인이 빔', '이메일 도메인을 입력해 주세요.']},
    {key: 'format', cells: ['직접입력한 도메인 형식이 틀림', '올바른 이메일 도메인을 입력해 주세요.']},
] as const

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'email-field',
        cells: [
            '자주 쓰는 도메인을 골라 받기',
            <code key="c">EmailField</code>,
            '도메인 오타를 줄입니다. 합친 주소 하나를 보냅니다.',
        ],
    },
    {
        key: 'input',
        cells: [
            '한 칸에 주소 전체 입력',
            <Link key="c" href="/component-guide/input" className={LINK_CLASS}>
                Input
            </Link>,
            <>
                <code>type=&quot;email&quot;</code> · <code>autoComplete=&quot;email&quot;</code> 로 받습니다. 브라우저
                자동완성을 살려야 하는 칸(로그인 · 회원가입)에 맞습니다.
            </>,
        ],
    },
] as const

const PROPS_ITEMS = [
    ['EmailField', 'name', '제출 필드명. 이 이름으로 합친 주소 하나가 전송됩니다.', "'email'", 'string'],
    [
        'EmailField',
        'domains',
        "셀렉트의 도메인 목록. '직접입력'은 항상 맨 앞에 자동으로 들어갑니다.",
        'DEFAULT_EMAIL_DOMAINS',
        'readonly string[]',
    ],
    ['EmailField', 'defaultLocalPart', '아이디 칸 초기값.', "''", 'string'],
    ['EmailField', 'defaultDomain', '도메인 칸 초기값. 목록에 있으면 셀렉트도 그 항목으로 시작합니다.', "''", 'string'],
    [
        'EmailField',
        'required',
        '필수 여부. 보이는 두 칸(아이디 · 도메인)에 걸립니다. 꺼져 있어도 한 칸이라도 채우면 나머지 칸을 검사합니다.',
        'undefined',
        'boolean',
    ],
    [
        'EmailField',
        'onValueChange',
        '합친 주소와 형식이 맞는지가 바뀔 때마다 알립니다. 함수가 바뀔 때도 다시 불리므로 useCallback 등으로 고정합니다.',
        'undefined',
        '(value: {email: string; isValid: boolean}) => void',
    ],
    [
        'EmailField',
        'label',
        '세 칸을 묶은 그룹(role="group")의 이름. 화면의 카드 제목과 같은 문구로 씁니다.',
        "'이메일'",
        'string',
    ],
    [
        'EmailField',
        'labelledBy',
        '화면에 보이는 제목 요소의 id. 주면 label 대신 이 제목으로 그룹 이름을 잇습니다.',
        'undefined',
        'string',
    ],
    ['EmailField', 'className', '바깥 상자에 덧붙일 클래스.', 'undefined', 'string'],
] as const

const EmailFieldGuidePage = () => (
    <GuidePageShell
        title="EmailField"
        description="아이디 · 도메인 · 도메인 선택 세 칸으로 받고, 서버에는 합친 주소 하나를 보내는 이메일 입력입니다."
        related={[
            '/component-guide/form-fields',
            '/component-guide/input',
            '/component-guide/select',
            '/component-guide/form-card',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>name</code> 만 주면 됩니다.
                    <br />
                    셀렉트에서 도메인을 고르면 도메인 칸이 채워지고, <code>직접입력</code> 을 고르면 직접 적습니다.
                </>
            }
        >
            <EmailField name="guideEmail" />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    기본 목록(<code>DEFAULT_EMAIL_DOMAINS</code>)은 naver.com · gmail.com · daum.net · hanmail.net ·
                    nate.com 입니다. 다른 목록은 <code>domains</code> 로 바꿉니다.
                    <br />
                    md(768px) 미만에서는 셀렉트가 [아이디 @ 도메인] 아래 줄에 전체 폭으로 옵니다.
                </>
            }
        >
            <EmailField name="guideCompanyEmail" domains={['kibo.or.kr', 'korea.kr']} defaultDomain="kibo.or.kr" />
            <CodeBlock code={DOMAINS_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="상태" description="셀렉트는 값 선택기가 아니라 도메인 칸의 모드 스위치입니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock title="도메인 칸 모드">
                    <Table
                        caption="셀렉트 값에 따른 도메인 칸의 상태"
                        columns={MODE_COLUMNS}
                        rows={MODE_ROWS}
                        size="md"
                    />
                    <GuideBulletList
                        items={[
                            <>
                                잠긴 칸은 <code>disabled</code> 가 아니라 <code>readOnly</code> 라 포커스를 받습니다.
                            </>,
                            '직접입력으로 돌아오면 고른 값은 지워집니다.',
                        ]}
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title="검사 오류"
                    description={
                        <>
                            브라우저 검사(<code>invalid</code> 이벤트)가 일어난 뒤부터 문구가 보이고, 값을 고치면 바로
                            갱신됩니다. 문구는 한 번에 하나, 아이디 쪽이 먼저입니다.
                        </>
                    }
                >
                    <Table caption="EmailField 검사 오류 문구" columns={ERROR_COLUMNS} rows={ERROR_ROWS} size="md" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description="EmailField 에는 보이는 라벨이 없습니다. 카드 제목이 라벨 역할을 합니다."
        >
            <CodeBlock code={CARD_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    합친 주소 하나가 hidden input 으로 <code>name</code> 에 실립니다. 화면의 두 칸에는 name 이 없습니다.
                    <br />
                    <code>noValidate</code> 폼이면 제출 때 <code>invalid</code> 가 일어나지 않아 오류 문구가 나오지
                    않습니다. 그때는 <code>form.reportValidity()</code> 로 검사합니다.
                </>
            }
        >
            <EmailFieldFormDemo />
            <CodeBlock code={FORM_CODE} language="tsx" copyLabel="복사" />
            <GuideBulletList
                items={[
                    '양끝 공백을 없애고 도메인만 소문자로 맞춥니다.',
                    <>
                        아이디 · 도메인 중 하나라도 비면 빈 문자열이 제출됩니다(<code>abc@</code> 같은 반쪽 주소는 가지
                        않습니다).
                    </>,
                    <>
                        <code>{'{name}Preset'}</code> 은 셀렉트 값입니다. 주소 조각이 아니라 받는 쪽은 무시해도 됩니다.
                    </>,
                    <>
                        백엔드가 아이디 · 도메인을 따로 받는다면 보이는 두 칸에 <code>name</code> 을 나눠 답니다.
                    </>,
                ]}
            />
            <CodeBlock code={VALUE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="도메인을 골라 받을지, 한 칸에 받을지로 고릅니다.">
            <Table caption="이메일 입력 선택 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성" description="아래는 컴포넌트가 처리합니다.">
            <GuideBulletList
                items={[
                    <>
                        세 칸은 <code>role=&quot;group&quot;</code> 으로 묶이고, 그룹 이름은 <code>label</code>(기본
                        &apos;이메일&apos;) 또는 <code>labelledBy</code> 가 가리키는 제목입니다[7.4.1].
                    </>,
                    <>
                        보이는 라벨이 없으므로 카드 안에 둘 때는 <code>label</code> 을 카드 제목과 같게 넘깁니다. 칸에
                        들어가면 &quot;부분발송 이메일등록, 이메일 아이디&quot; 처럼 그룹 이름과 함께 읽힙니다.
                    </>,
                    <>
                        각 칸은 <code>aria-label</code> 로 이름이 있습니다(이메일 아이디 · 이메일 도메인 · 이메일 도메인
                        선택).
                    </>,
                    <>
                        오류가 있는 칸에 <code>aria-invalid</code> · <code>aria-describedby</code> 가 붙고, 문구는{' '}
                        <code>FieldError</code>(<code>role=&quot;alert&quot;</code>)로 알립니다[7.4.2].
                    </>,
                    <>
                        도메인을 고르면 칸을 <code>readOnly</code> 로 잠가 값을 그대로 보여 줍니다. 잠긴 칸도 포커스를
                        받아 스크린리더가 읽습니다.
                    </>,
                    '직접입력을 고르면 목록이 닫힐 때 포커스가 도메인 칸으로 옮겨 갑니다. Esc · 바깥 클릭으로 닫으면 옮기지 않습니다[6.1.2].',
                ]}
            />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <code>@/components/composite/email-field</code> 에서 <code>EmailField</code> ·{' '}
                    <code>DEFAULT_EMAIL_DOMAINS</code> 를 가져옵니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="EmailField Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default EmailFieldGuidePage
