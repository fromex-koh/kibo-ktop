// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import {LoginAgencySignUpGuideDialog} from '@/components/composite/login-agency-signup-guide-dialog'
import {LoginFindAccountDialog} from '@/components/composite/login-find-account-dialog'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Button} from '@/components/ui/button'

export const metadata: Metadata = {title: 'LoginFindAccountDialog · LoginAgencySignUpGuideDialog'}

const USAGE_CODE = `import {LoginAgencySignUpGuideDialog} from '@/components/composite/login-agency-signup-guide-dialog'
import {LoginFindAccountDialog} from '@/components/composite/login-find-account-dialog'

// 여는 버튼(children)을 바로 감싼다 — 버튼을 담은 문단 등을 감싸지 않는다.
<LoginFindAccountDialog>
  <Button type="button" variant="text-underline" size="md" aria-haspopup="dialog">아이디 · 비밀번호 찾기</Button>
</LoginFindAccountDialog>

<LoginAgencySignUpGuideDialog>
  <Button type="button" variant="text-underline" size="md" aria-haspopup="dialog">회원가입</Button>
</LoginAgencySignUpGuideDialog>`

const STANDALONE_CODE = `// 모달 단독 화면 — 처음부터 열어 두고, 닫은 뒤 다시 열 수 있게 숨은 버튼을 둔다.
<main id="main" tabIndex={-1} className={popupPreviewMainClassName}>
  <PopupPreviewNote title="아이디 · 비밀번호 찾기">…</PopupPreviewNote>
</main>
<LoginFindAccountDialog defaultOpen>
  <button type="button" className="sr-only">아이디 · 비밀번호 찾기</button>
</LoginFindAccountDialog>`

const SCREEN_COLUMNS = [
    {key: 'path', header: '경로', align: 'start', rowHeader: true},
    {key: 'parts', header: '구성', align: 'start', wrap: true},
] as const

const SCREEN_ROWS = [
    {
        key: 'auth',
        cells: [
            <code key="path">/corp/auth · /org/auth</code>,
            '로그인(LoginScreen)의 기관회원 탭. [아이디 · 비밀번호 찾기] · [회원가입] 버튼이 각 모달을 엽니다.',
        ],
    },
    {
        key: 'find',
        cells: [
            <code key="path">/corp/auth/find-account · /org/auth/find-account</code>,
            'LoginFindAccountDialog 단독 화면(defaultOpen)입니다.',
        ],
    },
    {
        key: 'signup',
        cells: [
            <code key="path">/corp/auth/agency-signup-guide · /org/auth/agency-signup-guide</code>,
            'LoginAgencySignUpGuideDialog 단독 화면(defaultOpen)입니다.',
        ],
    },
] as const

const DIALOG_COLUMNS = [
    {key: 'name', header: '모달', align: 'start', rowHeader: true},
    {key: 'what', header: '본문', align: 'start', wrap: true},
] as const

const DIALOG_ROWS = [
    {
        key: 'find',
        cells: [
            <code key="name">LoginFindAccountDialog</code>,
            '찾기 절차 대신 서비스별 담당자 연락처를 알립니다. 좁은 화면에서는 연락처가 서비스 단위로 줄바꿈됩니다.',
        ],
    },
    {
        key: 'signup',
        cells: [
            <code key="name">LoginAgencySignUpGuideDialog</code>,
            '안내 상자 → 가입 대상 표 → 1~5 절차 → 강조 안내(담당자 연락처). 본문은 모달 안에서 스크롤되고, 가입 대상 표는 최소 폭 500 을 지켜 좁으면 표만 좌우로 스크롤됩니다.',
        ],
    },
] as const

const DATA_COLUMNS = [
    {key: 'name', header: '상수', align: 'start', rowHeader: true},
    {key: 'use', header: '쓰는 곳', align: 'start', wrap: true},
] as const

const DATA_ROWS = [
    {key: 'contacts', cells: [<code key="name">LOGIN_CONTACTS</code>, '두 모달 공통. 서비스별 담당자 연락처입니다.']},
    {
        key: 'common',
        cells: [<code key="name">LOGIN_CONTACT_LABEL · LOGIN_DIALOG_CLOSE_LABEL</code>, '두 모달 공통 라벨입니다.'],
    },
    {
        key: 'find',
        cells: [<code key="name">FIND_ACCOUNT_TITLE · FIND_ACCOUNT_MESSAGE</code>, 'LoginFindAccountDialog'],
    },
    {
        key: 'signup',
        cells: [
            <code key="name">AGENCY_SIGN_UP_*</code>,
            'LoginAgencySignUpGuideDialog — 제목 · 안내 목록 · 가입 대상 · 절차 · 강조 안내',
        ],
    },
] as const

const PROPS_ITEMS = [
    [
        'LoginFindAccountDialog · LoginAgencySignUpGuideDialog',
        'children',
        '모달을 여는 버튼입니다. Radix 가 이 요소에 열기 동작과 aria 를 얹습니다. 없으면 트리거를 두지 않습니다.',
        'undefined',
        'ReactNode',
    ],
    [
        'LoginFindAccountDialog · LoginAgencySignUpGuideDialog',
        'defaultOpen',
        '트리거 없이 처음부터 열어 둡니다(모달 단독 화면).',
        'undefined',
        'boolean',
    ],
] as const

const LoginDialogsGuidePage = () => (
    <GuidePageShell
        title="LoginFindAccountDialog · LoginAgencySignUpGuideDialog"
        description={
            <>
                기관회원 로그인의 [아이디 · 비밀번호 찾기] · [회원가입]에서 여는 읽기 전용 안내 모달입니다.
                <br />
                연동할 동작은 없고 문구만 관리합니다.
            </>
        }
        related={['/component-guide/dialog']}
    >
        <GuideSection name="화면 구성" description="기업 · 기관 경로가 같은 화면을 씁니다.">
            <Table caption="로그인 안내 모달 사용 화면" columns={SCREEN_COLUMNS} rows={SCREEN_ROWS} size="md" />
        </GuideSection>

        <GuideSection
            name="기본 사용"
            description={
                <>
                    여는 버튼을 <code>children</code> 으로 바로 감쌉니다.
                    <br />
                    버튼을 담은 문단 같은 다른 요소를 감싸면 여는 동작이 버튼에 닿지 않아 눌러도 열리지 않습니다.
                </>
            }
        >
            <div className="flex flex-wrap gap-2">
                <LoginFindAccountDialog>
                    <Button type="button" variant="tertiary" size="md" aria-haspopup="dialog">
                        아이디 · 비밀번호 찾기
                    </Button>
                </LoginFindAccountDialog>
                <LoginAgencySignUpGuideDialog>
                    <Button type="button" variant="tertiary" size="md" aria-haspopup="dialog">
                        기관회원 가입 안내
                    </Button>
                </LoginAgencySignUpGuideDialog>
            </div>
            <Table caption="로그인 안내 모달 종류" columns={DIALOG_COLUMNS} rows={DIALOG_ROWS} size="md" />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    모달만 보여 주는 단독 화면은 <code>defaultOpen</code> 으로 처음부터 엽니다.
                    <br />
                    닫은 뒤 다시 열 수 있도록 <code>sr-only</code> 버튼을 트리거로 둡니다.
                </>
            }
        >
            <CodeBlock code={STANDALONE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    문구는 모두 <code>content/service/login.ts</code> 에 있습니다.
                    <br />
                    연락처 · 안내 문구가 바뀌면 이 파일만 고칩니다.
                </>
            }
        >
            <Table caption="로그인 안내 모달 문구 상수" columns={DATA_COLUMNS} rows={DATA_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList
                items={[
                    <>
                        여는 버튼에 <code>aria-haspopup=&quot;dialog&quot;</code> 를 둬 모달이 열린다는 것을
                        알립니다[8.2.1].
                    </>,
                    <>
                        포커스 가두기 · <kbd>Esc</kbd> 닫기 · 포커스 복귀는 Dialog(Radix)가 처리합니다[8.2.1].
                    </>,
                    <>
                        찾기 모달의 안내 두 줄은 <code>DialogDescription</code> 이라 모달 설명으로 읽힙니다.
                        <br />
                        가입 안내 모달은 설명 자리가 없어 <code>aria-describedby={'{undefined}'}</code> 로 끕니다.
                    </>,
                    <>
                        가입 대상 표의 스크롤 상자는 키보드로도 밀 수 있게 포커스를 받고 &apos;기관회원 가입 대상
                        표&apos;라는 이름을 갖습니다[6.1.1].
                        <br />
                        표는 <code>caption</code> · <code>th scope</code> 로 구조를 갖습니다[7.3.2].
                    </>,
                ]}
            />
        </GuideSection>

        <GuideSection name="Props API" description="두 모달의 props 는 같습니다.">
            <PropsTable items={PROPS_ITEMS} caption="로그인 안내 모달 Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default LoginDialogsGuidePage
