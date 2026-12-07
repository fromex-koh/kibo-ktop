// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {AttachFieldDemo} from './attach-field-demo'

export const metadata: Metadata = {title: 'AttachField'}

const USAGE_CODE = `import {AttachField} from '@/components/composite/attach-field'
import {FormCard} from '@/components/composite/form-card'

<FormCard title="첨부파일" subtitle="평가 신청에 필요한 서류를 첨부해 주세요.">
  <div className="flex flex-col gap-10">
    <AttachField
      label="대표자 건강보험 자격 득실 확인서"
      name="ceoHealthInsuranceCertificate"
      required
      accept=".pdf,.zip,.rar,.7z"
      maxSizeMb={50}
      onFileChange={(file) => setFiles((prev) => ({...prev, ceoHealthInsuranceCertificate: file}))}
      error={isSubmitted && !files.ceoHealthInsuranceCertificate ? '파일을 첨부해 주세요.' : undefined}
    />
    <AttachField
      label="특허등록증"
      name="patentCertificate"
      required
      helper="※ 다수 특허의 경우 압축하여 업로드해 주세요."
    />
  </div>
</FormCard>`

const SUBMIT_CODE = `{/* 값은 숨은 <input type="file"> 이 그대로 들고 있다 */}
const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
  const formData = new FormData(event.currentTarget)
  formData.get('patentCertificate') // File — 고르지 않았으면 빈 File
}`

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'box', header: '칸', align: 'start', wrap: true},
    {key: 'message', header: '칸 아래', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {key: 'empty', cells: ['비어 있음', '"선택된 파일 없음" + [파일선택]', 'helper(있을 때)']},
    {key: 'attached', cells: ['첨부됨', '파일명 + 삭제 버튼 + [파일선택]', 'helper(있을 때)']},
    {
        key: 'rejected',
        cells: [
            '정책에 걸림',
            '비어 있음 + 빨간 테두리(border-destructive)',
            '확장자 · 용량 사유 문구. 파일은 첨부되지 않습니다.',
        ],
    },
    {
        key: 'error',
        cells: [
            '제출 검사 오류',
            '빨간 테두리(border-destructive)',
            'error 문구. 정책에 걸린 사유가 있으면 그쪽이 먼저 나옵니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    ['AttachField', 'label', '첨부 자리의 이름. 상자 위에 놓이고 그룹 이름이 됩니다.', '-', 'ReactNode'],
    ['AttachField', 'name', '폼에 담길 이름. 이 이름으로 고른 File 이 제출됩니다.', '-', 'string'],
    [
        'AttachField',
        'accept',
        '받을 확장자(.pdf 형태). 고른 파일의 확장자도 같은 목록으로 다시 검사합니다.',
        'undefined',
        'string',
    ],
    [
        'AttachField',
        'maxSizeMb',
        '파일 한 개의 최대 용량(MB). 넘으면 첨부하지 않고 이유를 띄웁니다.',
        'undefined',
        'number',
    ],
    ['AttachField', 'required', '레이블에 필수 표시를 붙이고 숨은 input 에도 전달합니다.', 'undefined', 'boolean'],
    [
        'AttachField',
        'helper',
        '상자 아래 보조 안내. [파일선택] 버튼의 aria-describedby 로 이어집니다.',
        'undefined',
        'ReactNode',
    ],
    [
        'AttachField',
        'onFileChange',
        '파일을 고르거나 지웠을 때 호출됩니다. 정책에 걸린 파일은 null 로 옵니다.',
        'undefined',
        '(file: File | null) => void',
    ],
    ['AttachField', 'error', '제출 검사 문구. 상자 아래에 띄우고 [파일선택] 버튼에 잇습니다.', 'undefined', 'string'],
    ['AttachField', 'className', '바깥 그룹에 덧붙일 클래스.', 'undefined', 'string'],
] as const

const CHOICE_COLUMNS = [
    {key: 'component', header: '컴포넌트', align: 'start', rowHeader: true},
    {key: 'shape', header: '모양', align: 'start', wrap: true},
    {key: 'use', header: '쓰는 곳', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'attach',
        cells: [<code key="component">AttachField</code>, '레이블 + 낮은 한 줄 칸', '서류 여러 개를 나란히 받는 화면'],
    },
    {
        key: 'upload',
        cells: [
            <Link key="component" href="/component-guide/file-upload" className={LINK_CLASS}>
                FileUpload
            </Link>,
            '끌어다 놓는 큰 상자',
            '파일 하나를 받는 일반 화면',
        ],
    },
    {
        key: 'field',
        cells: [
            <Link key="component" href="/component-guide/file-upload" className={LINK_CLASS}>
                FileUploadField
            </Link>,
            '레이블 · 보조 액션 + 큰 상자 + 결과 패널',
            '표준 양식 파일을 받고 검증 결과를 보여 주는 기관 화면',
        ],
    },
] as const

const AttachFieldGuidePage = () => (
    <GuidePageShell
        title="AttachField"
        description="서류 여러 개를 나란히 받는 화면의 한 줄짜리 파일 첨부 칸입니다."
        related={['/component-guide/file-upload', '/component-guide/form-card', '/component-guide/form-fields']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    [파일선택]으로 고르면 파일명과 삭제 버튼으로 바뀝니다. 한 칸에 파일 하나를 받습니다.
                    <br />
                    끌어다 놓기는 받지 않습니다.
                </>
            }
        >
            <AttachFieldDemo />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="상태" description="칸 테두리와 칸 아래 문구로 나뉩니다.">
            <Table caption="AttachField 상태" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
            <GuideBulletList
                items={[
                    <>
                        <code>accept</code> 는 파일 선택창의 필터일 뿐이라, 고른 뒤 확장자 · 용량을 한 번 더 검사합니다.
                    </>,
                    '걸린 파일은 값에서 지워 제출에 실리지 않습니다. 서버에서 다시 확인합니다.',
                ]}
            />
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    고른 파일은 숨은 <code>&lt;input type=&quot;file&quot;&gt;</code> 이 들고 있어 <code>name</code>{' '}
                    으로 제출됩니다.
                    <br />
                    필수 검사는 <code>onFileChange</code> 로 받아 둔 파일로 화면이 하고, 결과를 <code>error</code> 로
                    넘깁니다.
                </>
            }
        >
            <CodeBlock code={SUBMIT_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="화면에 놓이는 개수와 모양으로 고릅니다.">
            <Table caption="파일 첨부 컴포넌트 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성" description="아래는 컴포넌트가 처리하므로 사용처에서 따로 넣지 않습니다.">
            <GuideBulletList
                items={[
                    <>
                        레이블이 <code>role=&quot;group&quot;</code> 의 이름이 되어, 칸이 여럿이어도 [파일선택] 버튼이
                        어느 서류의 것인지 구분됩니다[7.4.1].
                    </>,
                    <>필수 표시(*)는 장식이고 &quot;(필수)&quot; 문구로 읽힙니다[5.3.1].</>,
                    <>
                        <code>error</code> · 정책 사유 문구와 <code>helper</code> 는 [파일선택] 버튼의{' '}
                        <code>aria-describedby</code> 로 이어지고, 오류가 있으면 <code>aria-invalid</code> 가
                        걸립니다[7.4.2].
                    </>,
                    <>
                        첨부된 파일명은 <code>role=&quot;status&quot;</code> 로 알리고, 삭제하면 포커스가 [파일선택]
                        버튼으로 옮겨 갑니다[8.2.1 · 6.1.2].
                    </>,
                ]}
            />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <code>@/components/composite/attach-field</code> 에서 가져옵니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="AttachField Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default AttachFieldGuidePage
