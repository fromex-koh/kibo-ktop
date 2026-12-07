// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {CertificateSelectDialog} from '@/components/composite/certificate-select-dialog'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Button} from '@/components/ui/button'

export const metadata: Metadata = {title: 'CertificateSelectDialog'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {CertificateSelectDialog} from '@/components/composite/certificate-select-dialog'

// 약정서 전자서명(ESignatureDialog) 안에서는 이미 연결돼 있다 — 따로 쓸 때만 아래처럼 쓴다.
<CertificateSelectDialog
  open={isCertificateOpen}
  onOpenChange={setIsCertificateOpen}
  target="법인인증 — 사업장(법인) 인증서로 인증합니다."
  onSelect={(certificate) => startCertify(certificate)} // 'joint' | 'financial'
/>`

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'look', header: '항목 모양', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {key: 'default', cells: ['기본', '회색 테두리 · 흰 면']},
    {key: 'hover', cells: ['마우스 올림 · 누름', '파란 테두리 · 옅은 파랑 면 · 파란 굵은 제목(설명 · 아이콘도 파랑)']},
    {
        key: 'focus',
        cells: ['키보드 포커스', '포커스 링만 그립니다. 열릴 때 첫 항목에 포커스가 가도 고른 것처럼 보이지 않습니다.'],
    },
] as const

const A11Y_ITEMS = [
    <>
        항목은 <code>button</code> 이라 Tab · Enter/Space 로 고릅니다. 아이콘은 장식이라 숨깁니다[5.1.1][6.1.1].
    </>,
    <>
        큰 안내 문단은 제목이 아니라 설명(<code>DialogDescription</code>)으로 둡니다.
        <br />
        검사 도구가 제목으로 오인하지 않게 블록 <code>span</code> 으로 그립니다[6.4.2].
    </>,
    <>포커스 가두기 · Esc 닫기 · 포커스 복귀는 Dialog(Radix)가 처리합니다[8.2.1].</>,
]

const PROPS_ITEMS = [
    [
        'CertificateSelectDialog',
        'children',
        '모달을 여는 버튼입니다. 넘기지 않으면 open · defaultOpen 으로만 엽니다.',
        'undefined',
        'ReactNode',
    ],
    [
        'CertificateSelectDialog',
        'open · onOpenChange',
        '여는 시점을 바깥에서 정할 때 함께 넘깁니다.',
        'undefined',
        'boolean · (open: boolean) => void',
    ],
    [
        'CertificateSelectDialog',
        'defaultOpen',
        '트리거 없이 처음부터 열어 둡니다(모달 단독 화면).',
        'undefined',
        'boolean',
    ],
    [
        'CertificateSelectDialog',
        'target',
        '안내 문단 아래 점 한 줄로 보이는 지금 하는 인증 안내입니다. 넘기지 않으면 그 줄이 없습니다.',
        'undefined',
        'string',
    ],
    [
        'CertificateSelectDialog',
        'onSelect',
        '인증서 항목을 누르면 불립니다. 누르는 것이 곧 선택이라 CTA 버튼은 없습니다.',
        'undefined',
        "(certificate: 'joint' | 'financial') => void",
    ],
    [
        'CertificateSelectDialog',
        'onCloseAutoFocus',
        '닫힌 뒤 포커스를 옮길 자리를 바꿀 때 씁니다(Radix onCloseAutoFocus).',
        'undefined',
        '(event: Event) => void',
    ],
] as const

const CertificateSelectDialogGuidePage = () => (
    <GuidePageShell
        title="CertificateSelectDialog"
        description="약정서 전자서명의 [인증서로 인증하기]를 누르면 위에 겹쳐 뜨는 모달입니다. 공동인증서 · 금융인증서 중 하나를 고릅니다."
        related={['/component-guide/e-signature-dialog', '/component-guide/dialog']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    안내 문단 → 지금 하는 인증 안내 한 줄(<code>target</code>) → [공동인증서 로그인] · [금융인증서
                    로그인] 순서입니다.
                    <br />
                    항목을 누르면 바로 <code>onSelect</code> 가 불립니다. 모달은 스스로 닫히지 않으므로{' '}
                    <code>open</code> · <code>onOpenChange</code> 로 닫습니다.
                </>
            }
        >
            <div className="flex flex-wrap gap-2">
                <CertificateSelectDialog target="법인인증 — 사업장(법인) 인증서로 인증합니다.">
                    <Button type="button" variant="tertiary" size="md">
                        법인인증 차례로 열기
                    </Button>
                </CertificateSelectDialog>
                <CertificateSelectDialog target="개인인증 — 대표자 개인 인증서로 인증합니다.">
                    <Button type="button" variant="tertiary" size="md">
                        개인인증 차례로 열기
                    </Button>
                </CertificateSelectDialog>
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="상태">
            <Table caption="인증서 항목 상태" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    <Link href="/component-guide/e-signature-dialog" className={LINK_CLASS}>
                        ESignatureDialog
                    </Link>{' '}
                    안에 이미 연결돼 있습니다. 인증 모듈은 그쪽 <code>onCertify</code> 에 붙입니다.
                    <br />
                    전자서명 모달은 <code>onCloseAutoFocus</code> 로 닫힌 뒤 포커스를 결과 자리로 옮깁니다.
                </>
            }
        >
            <GuideBulletList
                items={[
                    <>
                        단독으로 쓸 때만 onSelect 로 고른 인증서(&apos;joint&apos; | &apos;financial&apos;)를 받습니다.
                    </>,
                ]}
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="CertificateSelectDialog Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default CertificateSelectDialogGuidePage
