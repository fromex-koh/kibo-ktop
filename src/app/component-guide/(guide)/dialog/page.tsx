// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ConsentTermsDialogContent, OptionalConsentTermsDialogContent} from '@/components/composite/consent-terms-dialog'
import {IndustryCodeDialog} from '@/components/composite/industry-code-dialog'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {dialogBodyClassName} from '@/components/theme/dialog.variants'
import {Button} from '@/components/ui/button'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {cn} from '@/lib/utils'
import {ReadyMadeDialogsDemo} from './ready-made-dialogs-demo'

export const metadata: Metadata = {title: 'Dialog'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger} from '@/components/ui/dialog'
import {dialogBodyClassName} from '@/components/theme/dialog.variants'

<Dialog>
  <DialogTrigger asChild>
    <Button size="md">열기</Button>
  </DialogTrigger>

  <DialogContent>
    {/* 머리 — 제목. 닫기(X)는 DialogContent 가 넣는다(끄려면 showCloseButton={false}) */}
    <DialogHeader>
      <DialogTitle>타이틀</DialogTitle>
    </DialogHeader>

    {/* 본문 — 이 구획만 스크롤된다. 안쪽 간격은 gap 으로 정한다 */}
    <div className={cn(dialogBodyClassName, 'gap-4')}>
      <DialogDescription>소제목</DialogDescription>
      <p className="typo-body-xl-regular text-label-foreground">본문</p>
    </div>

    {/* CTA — 둘이면 폭을 반씩, 하나면 폭 전체 */}
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="tertiary" size="xl">취소</Button>
      </DialogClose>
      <Button size="xl">확인</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`

const BODY_VARIANT_CODE = `import {
  dialogBodyClassName,      // 기본 본문
  dialogInfoBodyClassName,  // 안내 모달 본문 — 아이 요소가 눌리지 않는다
  dialogTableBodyClassName, // 표가 있는 안내 모달 본문 — 좌우 스크롤을 본문이 맡는다
  dialogBodyEndClassName,   // CTA 없는 모달의 아래 여백 구획
} from '@/components/theme/dialog.variants'

{/* CTA 가 없는 안내 모달 — CTA 자리에 아래 여백 구획을 둔다 */}
<DialogContent>
  <DialogHeader>
    <DialogTitle>안내</DialogTitle>
  </DialogHeader>
  <div className={cn(dialogInfoBodyClassName, 'gap-4')}>...</div>
  <div aria-hidden="true" className={dialogBodyEndClassName} />
</DialogContent>`

const REGION_COLUMNS = [
    {key: 'region', header: '구획', align: 'start', rowHeader: true},
    {key: 'element', header: '컴포넌트', align: 'start'},
    {key: 'padding', header: '자기 여백', align: 'start'},
    {key: 'behavior', header: '화면이 낮아지면', align: 'start', wrap: true},
] as const

const REGION_ROWS = [
    {
        key: 'head',
        cells: [
            '머리',
            <code key="e">DialogHeader</code>,
            '위·좌우 24(sm 이상 40) · 아래 20',
            '높이 그대로 고정됩니다.',
        ],
    },
    {
        key: 'body',
        cells: [
            '본문',
            <code key="e">div + dialogBodyClassName</code>,
            '좌우 24(sm 이상 40) · 상하 4',
            '이 구획만 줄어들며 스크롤됩니다. 상하 4 는 포커스 링이 잘리지 않는 자리입니다.',
        ],
    },
    {
        key: 'footer',
        cells: [
            'CTA',
            <code key="e">DialogFooter</code>,
            '위 20 · 좌우 24(sm 이상 40) · 아래 24',
            '높이 그대로 고정됩니다.',
        ],
    },
] as const

const BODY_VARIANT_COLUMNS = [
    {key: 'name', header: '클래스', align: 'start', rowHeader: true},
    {key: 'when', header: '쓰는 곳', align: 'start', wrap: true},
    {key: 'note', header: '차이', align: 'start', wrap: true},
] as const

const BODY_VARIANT_ROWS = [
    {
        key: 'body',
        cells: [<code key="n">dialogBodyClassName</code>, '대부분의 모달', '세로 flex · 스크롤 · 여백만 줍니다.'],
    },
    {
        key: 'info',
        cells: [
            <code key="n">dialogInfoBodyClassName</code>,
            '설명 · 표 · 그림만 있는 안내 모달',
            '아이 요소가 줄어들지 않습니다(*:shrink-0). 표 · 그림 안이 아니라 본문이 스크롤됩니다.',
        ],
    },
    {
        key: 'table',
        cells: [
            <code key="n">dialogTableBodyClassName</code>,
            '표가 있는 안내 모달',
            '좁은 화면의 좌우 스크롤을 표 대신 본문이 맡습니다. 아래 여백을 본문이 가지므로 아래 여백 구획을 두지 않습니다.',
        ],
    },
    {
        key: 'end',
        cells: [
            <code key="n">dialogBodyEndClassName</code>,
            'CTA 가 없는 모달',
            'CTA 자리에 두는 빈 구획(높이 36)입니다. 본문이 이 여백 아래로 들어가며 잘립니다.',
        ],
    },
] as const

const CASE_COLUMNS = [
    {key: 'case', header: '케이스', align: 'start', rowHeader: true},
    {key: 'slots', header: '구성', align: 'start', wrap: true},
    {key: 'cta', header: 'CTA', align: 'start'},
    {key: 'when', header: '언제 쓰나', align: 'start', wrap: true},
] as const

const CASE_ROWS = [
    {
        key: 'signin',
        cells: [
            '안내 + 두 선택',
            '닫기(X) 없음 · Title(sr-only) + Description(가운데)',
            '보조 + 주',
            '즉시 답할 수 있는 물음 하나. 닫기는 Esc 와 취소 버튼이 대신합니다.',
        ],
    },
    {
        key: 'confirm',
        cells: ['확인', 'Title + Description + 본문', '주 1개', '되돌릴 수 있는 동작을 한 번 더 묻고 결과를 알립니다.'],
    },
    {
        key: 'draft-exit',
        cells: [
            '작성 종료 확인',
            'Title + Description + 본문',
            '보조 + 주',
            '작성 중인 화면을 나가기 전에 계속할지 나갈지 고르게 합니다.',
        ],
    },
    {
        key: 'session',
        cells: [
            '시간 제한 안내',
            'Title + Description(남은 시간) + 본문',
            '보조 + 주',
            '세션 만료 전 연장·로그아웃을 고르게 합니다. [6.2.1]',
        ],
    },
    {
        key: 'input',
        cells: [
            '입력 (여러 필드 · 한 줄 복합 · 단일)',
            'Title + Description + Label + Input',
            '주 1개',
            '필드를 세로로 쌓습니다. 묶음 사이 8, 레이블→입력 16.',
        ],
    },
    {
        key: 'search',
        cells: [
            '검색 + 결과',
            'Title + 안내 + 검색 줄 + 결과',
            '보조 + 주',
            '코드·주소처럼 목록에서 값을 골라 올 때 씁니다(IndustryCodeDialog).',
        ],
    },
    {
        key: 'scroll',
        cells: [
            '필수·선택 동의사항',
            'Title + 스크롤 본문',
            '보조 + 주',
            '약관처럼 긴 본문. 제목과 CTA 는 고정하고 본문만 스크롤합니다.',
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
        key: 'dialog',
        cells: [
            '사용자의 선택·입력을 받아야 흐름이 이어짐',
            <code key="c">Dialog</code>,
            '배경을 막고 포커스를 가둡니다. 확인·입력·약관처럼 답을 해야 닫히는 자리에 씁니다.',
        ],
    },
    {
        key: 'ready-made',
        cells: [
            '확인 · 저장 · 삭제 · 제출 · 안내 · 처리 중처럼 자주 쓰는 모달',
            <a key="c" href="#s-composition" className={LINK_CLASS}>
                완성된 모달
            </a>,
            'Dialog 를 매번 조합하지 않고 완성된 모달을 씁니다. 같은 자리에 같은 모양으로 떠야 사용자가 매번 새로 읽지 않습니다.',
        ],
    },
    {
        key: 'toast',
        cells: [
            '저장·제출 같은 짧은 결과를 흐름 끊지 않고 알림',
            <Link key="c" href="/component-guide/toast" className={LINK_CLASS}>
                Toast
            </Link>,
            '자동으로 사라지는 한 줄 안내입니다. 결정이나 긴 설명이 필요하면 쓰지 않습니다.',
        ],
    },
    {
        key: 'check-toast',
        cells: [
            '완료를 체크 표식과 함께 알림',
            <Link key="c" href="/component-guide/check-toast" className={LINK_CLASS}>
                CheckToast
            </Link>,
            '자동저장처럼 화면 위 가운데에 뜨는 완료 토스트입니다.',
        ],
    },
    {
        key: 'alert',
        cells: [
            '화면에 계속 남는 안내',
            <Link key="c" href="/component-guide/alert" className={LINK_CLASS}>
                Alert
            </Link>,
            '본문 안에 인라인으로 놓이고 닫히지 않습니다. 흐름을 막지 않습니다.',
        ],
    },
] as const

// 완성된 모달 — composite/ 에 있는, 내용만 넘기면 되는 모달.
const READY_MADE_COLUMNS = [
    {key: 'component', header: '컴포넌트', align: 'start', rowHeader: true},
    {key: 'when', header: '언제', align: 'start', wrap: true},
    {key: 'shape', header: '구성', align: 'start', wrap: true},
    {key: 'props', header: '넘기는 값', align: 'start', wrap: true},
] as const

const READY_MADE_ROWS = [
    {
        key: 'confirm',
        cells: [
            <code key="c">ConfirmDialog</code>,
            '되돌리기 어려운 일(초기화 · 상태 변경)을 하기 전 · 다른 사이트로 넘어가기 전',
            '제목 + 물음 + 덧붙임 · [취소] [확인]',
            'title · question · notice · onConfirm (대상은 ConfirmTarget 으로 굵게)',
        ],
    },
    {
        key: 'delete',
        cells: [
            <code key="c">DeleteConfirmDialog</code>,
            '삭제하기 전',
            'ConfirmDialog 와 같음 · notice 기본값 "삭제한 내용은 되돌릴 수 없습니다."',
            'title · question · notice · onConfirm',
        ],
    },
    {
        key: 'save',
        cells: [
            <code key="c">SaveConfirmDialog</code>,
            '고친 내용을 저장하기 전(검사를 통과한 뒤)',
            '물음 "저장하시겠습니까?" · [취소] [저장]',
            'onSave',
        ],
    },
    {
        key: 'edit-cancel',
        cells: [
            <code key="c">EditCancelConfirmDialog</code>,
            '고치던 입력을 처음 값으로 되돌리기 전',
            '물음 "수정을 취소하시겠습니까?" + 안내 · [취소] [확인]',
            'onConfirm',
        ],
    },
    {
        key: 'submit',
        cells: [
            <code key="c">SubmitConfirmDialog</code>,
            '평가 · 신청을 최종 제출하기 전',
            '제목 "제출 전 최종 확인" + 물음 + 안내 · [제출하기] · 닫기(X)',
            'onSubmit',
        ],
    },
    {
        key: 'cancel',
        cells: [
            <code key="c">CancelConfirmDialog</code>,
            '작성 중인 입력 화면을 나갈 때',
            '제목 "작성 종료" + 물음 + 안내 · [계속 작성] [저장 후 나가기] · 닫기(X)',
            'onSaveAndExit',
        ],
    },
    {
        key: 'notice',
        cells: [
            <code key="c">NoticeDialog</code>,
            '알려 주기만 하고 고를 것이 없을 때(완료 · 불가 안내)',
            '가운데 안내 한 덩이 · [확인] 하나 (제목은 화면에 숨김)',
            'title(스크린리더용) · message · confirmLabel(기본 "확인") · onConfirm',
        ],
    },
    {
        key: 'processing',
        cells: [
            <code key="c">ProcessingDialog</code>,
            '끝나는 시점을 알 수 없는 처리(API 요청)를 기다릴 때',
            '스피너 + 문구 · 버튼 없음 · Esc · 바깥 누르기로 닫히지 않음',
            'title · open (처리 상태와 연결해 끝나면 닫는다)',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        포커스 가둠 · Esc 닫기 · 바깥 클릭 닫기 · 닫은 뒤 포커스 복귀 · 배경 스크롤 잠금은 Radix 가 처리합니다[8.2.1].
        <br />
        직접 구현하지 않습니다.
    </>,
    <>
        <code>DialogTitle</code> 은 필수입니다. 보이는 제목이 없으면 <code>className=&quot;sr-only&quot;</code> 로
        둡니다.
    </>,
    <>
        <code>DialogDescription</code> 은 <code>aria-describedby</code> 로 자동 연결됩니다.
        <br />
        설명이 없는 모달은 <code>DialogContent</code> 에 <code>aria-describedby={'{undefined}'}</code> 를 넘겨 Radix
        경고를 끕니다.
    </>,
    <>
        닫기(X)는 아이콘 + <code>sr-only</code> &quot;닫기&quot; 로 그려집니다[5.1.1].
        <br />끈 경우 취소 · 확인 버튼으로 닫을 수 있어야 합니다.
    </>,
    <>
        입력 모달은 <code>Label htmlFor</code> ↔ <code>Input id</code> 를 연결합니다[7.4.1].
    </>,
    <>세션 만료처럼 시간 제한이 있는 안내는 연장 수단(버튼)을 함께 둡니다[6.2.1].</>,
    <>화면이 낮아져도 제목 · CTA 가 보이도록 본문 구획만 스크롤됩니다.</>,
]

const PROPS_ITEMS = [
    ['Dialog', 'open', '열림 상태를 제어합니다. 생략하면 DialogTrigger 로 비제어 동작합니다.', 'undefined', 'boolean'],
    ['Dialog', 'onOpenChange', '열림 상태가 바뀔 때 호출됩니다.', 'undefined', '(open: boolean) => void'],
    ['Dialog', 'defaultOpen', '처음부터 열어 둘지 정합니다.', 'false', 'boolean'],
    ['Dialog', 'modal', '모달 동작(배경 잠금 · 포커스 가둠) 여부입니다.', 'true', 'boolean'],
    [
        'DialogTrigger · DialogClose',
        'asChild',
        '자식 요소(Button 등)를 열기 · 닫기 트리거로 씁니다.',
        'false',
        'boolean',
    ],
    ['DialogContent', 'showCloseButton', '오른쪽 위 닫기(X) 버튼을 표시합니다.', 'true', 'boolean'],
    [
        'DialogContent',
        'aria-describedby',
        '설명이 없으면 undefined 를 넘겨 Radix 경고를 끕니다.',
        'DialogDescription 의 id',
        'string | undefined',
    ],
    [
        'DialogContent',
        'onOpenAutoFocus · onCloseAutoFocus',
        '열릴 때 · 닫힌 뒤 포커스 이동을 바꿉니다. event.preventDefault() 로 기본 이동을 막습니다.',
        'undefined',
        '(event: Event) => void',
    ],
    [
        'DialogContent',
        'onEscapeKeyDown · onPointerDownOutside',
        'Esc · 바깥 누르기로 닫히는 것을 막을 때 event.preventDefault() 를 부릅니다.',
        'undefined',
        '(event) => void',
    ],
    ['DialogContent', 'className', '카드 스타일을 덧붙입니다.', 'undefined', 'string'],
    ['DialogHeader', 'className', '머리 구획입니다. 제목이 여기 들어갑니다.', 'undefined', 'string'],
    ['DialogTitle', 'children', '대화상자의 이름입니다. 스크린리더가 읽습니다.', '필수', 'ReactNode'],
    [
        'DialogDescription',
        'children',
        '소제목입니다. 머리가 아니라 본문 구획의 첫 줄에 둡니다. 숨기려면 className="sr-only" 를 줍니다.',
        'undefined',
        'ReactNode',
    ],
    [
        'DialogFooter',
        'showCloseButton',
        '끝에 영문 "Close" 닫기 버튼을 붙입니다. 프로젝트 모달은 DialogClose 로 직접 둡니다.',
        'false',
        'boolean',
    ],
    ['DialogFooter', 'className', 'CTA 구획입니다. 버튼이 폭을 나눠 채웁니다.', 'undefined', 'string'],
] as const

const BASIC_DEMO = (
    <Dialog>
        <DialogTrigger asChild>
            <Button size="md">기본 다이얼로그 열기</Button>
        </DialogTrigger>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>타이틀</DialogTitle>
            </DialogHeader>
            <div className={cn(dialogBodyClassName, 'gap-4')}>
                <DialogDescription>소제목</DialogDescription>
                <p className="typo-body-xl-regular text-label-foreground">본문 내용입니다.</p>
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="tertiary" size="xl">
                        취소
                    </Button>
                </DialogClose>
                <DialogClose asChild>
                    <Button size="xl">확인</Button>
                </DialogClose>
            </DialogFooter>
        </DialogContent>
    </Dialog>
)

// 다이얼로그 — shadcn Dialog 셸에 프로젝트 theme 스타일을 연결한다. 포커스 트랩·Esc·포커스 복귀·배경 스크롤 잠금은
// Radix 가 담당한다([8.2.1]).
const DialogGuidePage = () => (
    <GuidePageShell
        title="Dialog"
        description="화면 위에 띄우는 모달 창입니다. 확인 · 입력 · 안내처럼 흐름을 잠시 멈추고 사용자의 답을 받을 때 씁니다."
        related={[
            '/component-guide/search-select-dialog',
            '/component-guide/postcode-search-dialog',
            '/component-guide/identity-verification-dialog',
            '/component-guide/toast',
            '/component-guide/alert',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>Dialog</code> 안에 <code>DialogTrigger</code> 와 <code>DialogContent</code> 를 둡니다.
                    <br />
                    카드는 머리 · 본문 · CTA 세 구획이며, 본문은 <code>dialogBodyClassName</code> 으로 감쌉니다.
                </>
            }
        >
            <div className="flex flex-wrap gap-3">{BASIC_DEMO}</div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="구획과 스크롤"
                    description={
                        <>
                            여백은 카드가 아니라 구획이 각자 갖습니다. 그래서 본문이 스크롤될 때 글이 머리 · CTA 여백
                            아래로 들어가며 잘립니다.
                            <br />
                            카드 폭은 모바일에서 좌우 16 을 남긴 화면 폭, sm 이상에서 588(<code>max-w-modal</code>)
                            입니다.
                            <br />
                            카드 높이는 화면의 80%(<code>max-h-modal-max-h</code>)까지입니다. 더 낮은 상한이 필요하면
                            본문에 <code>max-h-*</code> 를 얹습니다.
                        </>
                    }
                >
                    <Table size="md" caption="다이얼로그 카드의 세 구획" columns={REGION_COLUMNS} rows={REGION_ROWS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    본문 구획 클래스는 내용에 따라 고릅니다. 모두 <code>@/components/theme/dialog.variants</code> 에
                    있습니다.
                    <br />
                    닫기(X)는 <code>showCloseButton={'{false}'}</code> 로 끕니다.
                </>
            }
        >
            <Table size="md" caption="다이얼로그 본문 클래스" columns={BODY_VARIANT_COLUMNS} rows={BODY_VARIANT_ROWS} />
            <CodeBlock code={BODY_VARIANT_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="자주 쓰는 구성"
                    description="표에서 구성을 확인하고, 버튼을 눌러 실제 동작을 확인합니다."
                >
                    <Table size="md" caption="다이얼로그 케이스별 구성" columns={CASE_COLUMNS} rows={CASE_ROWS} />
                    <div className="flex flex-wrap gap-3">
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button size="md">안내 + 두 선택</Button>
                            </DialogTrigger>
                            <DialogContent showCloseButton={false}>
                                <DialogHeader className="p-0">
                                    <DialogTitle className="sr-only">회원가입/로그인</DialogTitle>
                                </DialogHeader>
                                <div className={cn(dialogBodyClassName, 'pt-10')}>
                                    <DialogDescription className="py-8 text-center">
                                        회원가입/로그인 후 이용하시겠어요?
                                    </DialogDescription>
                                </div>
                                <DialogFooter>
                                    <DialogClose asChild>
                                        <Button variant="tertiary" size="xl">
                                            취소
                                        </Button>
                                    </DialogClose>
                                    <Button size="xl">로그인하기</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                        <IndustryCodeDialog>
                            <Button size="md">검색 + 결과</Button>
                        </IndustryCodeDialog>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button size="md">확인</Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>로그아웃 안내</DialogTitle>
                                </DialogHeader>
                                <div className={cn(dialogBodyClassName, 'gap-4')}>
                                    <DialogDescription>로그아웃 하시겠어요?</DialogDescription>
                                    <p className="typo-body-xl-regular text-label-foreground">
                                        현재 계정에서 로그아웃됩니다.
                                        <br />
                                        다시 이용하시려면 로그인해 주세요.
                                    </p>
                                </div>
                                <DialogFooter>
                                    <Button size="xl">로그아웃</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button size="md">작성 종료 확인</Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>작성 종료</DialogTitle>
                                </DialogHeader>
                                <div className={cn(dialogBodyClassName, 'gap-4')}>
                                    <DialogDescription>입력 화면을 나가시겠습니까?</DialogDescription>
                                    <p className="typo-body-xl-regular text-label-foreground">
                                        현재까지 작성한 내용은 자동으로 저장되었습니다. 입력 화면을 나가도 나중에 이어서
                                        작성할 수 있습니다.
                                    </p>
                                </div>
                                <DialogFooter>
                                    <DialogClose asChild>
                                        <Button variant="tertiary" size="xl">
                                            계속 작성
                                        </Button>
                                    </DialogClose>
                                    <DialogClose asChild>
                                        <Button size="xl">저장 후 나가기</Button>
                                    </DialogClose>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button size="md">시간 제한 안내</Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>로그인 연장</DialogTitle>
                                </DialogHeader>
                                <div className={cn(dialogBodyClassName, 'gap-4')}>
                                    <DialogDescription>
                                        로그아웃까지 남은 시간 :{' '}
                                        <strong className="text-primary font-bold">90초</strong>
                                    </DialogDescription>
                                    <p className="typo-body-xl-regular text-label-foreground">
                                        10분 동안 서비스를 이용하지 않아 잠시 후 자동으로 로그아웃될 예정입니다.
                                        <br />
                                        로그인 시간을 연장하시겠어요?
                                    </p>
                                </div>
                                <DialogFooter>
                                    <DialogClose asChild>
                                        <Button variant="tertiary" size="xl">
                                            로그아웃
                                        </Button>
                                    </DialogClose>
                                    <Button size="xl">로그인 연장</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button size="md">입력 (여러 필드)</Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>비밀번호 변경</DialogTitle>
                                </DialogHeader>
                                <div className={cn(dialogBodyClassName, 'gap-6')}>
                                    <DialogDescription>
                                        회원님의 소중한 정보를 보호하기 위해 비밀번호를 변경해 주세요.
                                    </DialogDescription>
                                    <div className="flex flex-col gap-2">
                                        <div className="flex flex-col gap-4">
                                            <Label htmlFor="dlg-pw" className="text-foreground font-bold">
                                                비밀번호
                                            </Label>
                                            <Input
                                                id="dlg-pw"
                                                type="password"
                                                placeholder="영문, 숫자, 특수문자 포함 10~20자 이내"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-4">
                                            <Label htmlFor="dlg-pw-confirm" className="text-foreground font-bold">
                                                비밀번호 확인
                                            </Label>
                                            <Input
                                                id="dlg-pw-confirm"
                                                type="password"
                                                placeholder="비밀번호를 다시 입력해 주세요"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button size="xl">비밀번호 변경</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button size="md">입력 (한 줄 복합)</Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>본인 인증</DialogTitle>
                                </DialogHeader>
                                <div className={cn(dialogBodyClassName, 'gap-6')}>
                                    <DialogDescription>주민등록번호를 입력해 주세요</DialogDescription>
                                    <div className="flex flex-col gap-4">
                                        <Label htmlFor="dlg-rrn-front" className="text-foreground font-bold">
                                            주민등록번호
                                        </Label>
                                        <div className="flex items-center gap-2">
                                            <Input id="dlg-rrn-front" inputMode="numeric" placeholder="901231" />
                                            <span aria-hidden="true" className="text-foreground">
                                                -
                                            </span>
                                            <Input
                                                id="dlg-rrn-back"
                                                type="password"
                                                inputMode="numeric"
                                                aria-label="주민등록번호 뒷자리"
                                                placeholder="*******"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button size="xl">본인 확인</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button size="md">입력 (단일 필드)</Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>내 정보 확인</DialogTitle>
                                </DialogHeader>
                                <div className={cn(dialogBodyClassName, 'gap-6')}>
                                    <DialogDescription>
                                        회원님의 소중한 정보를 보호하기 위해 비밀번호를 변경해 주세요.
                                    </DialogDescription>
                                    <div className="flex flex-col gap-4">
                                        <Label htmlFor="dlg-verify-pw" className="text-foreground font-bold">
                                            비밀번호
                                        </Label>
                                        <Input
                                            id="dlg-verify-pw"
                                            type="password"
                                            placeholder="비밀번호를 입력해 주세요"
                                        />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button size="xl">비밀번호 확인</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button size="md">필수 동의사항 (내부 스크롤)</Button>
                            </DialogTrigger>
                            <ConsentTermsDialogContent />
                        </Dialog>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button size="md">선택 동의사항</Button>
                            </DialogTrigger>
                            <OptionalConsentTermsDialogContent />
                        </Dialog>
                    </div>
                </GuideSubBlock>

                <GuideSubBlock
                    title="완성된 모달"
                    description={
                        <>
                            <code>composite/</code> 에 있는 모달입니다. 문구 · 버튼 · 여백이 정해져 있어 넘기는 값만
                            다릅니다.
                            <br />
                            <code>children</code>(여는 버튼) · <code>defaultOpen</code> · <code>open</code> ·{' '}
                            <code>onOpenChange</code> 로 여는 방식을 고릅니다. <code>ProcessingDialog</code> 는{' '}
                            <code>open</code> 으로만 엽니다.
                            <br />
                            [취소] · [계속 작성] · NoticeDialog 의 [확인] 만 모달을 닫습니다. 나머지 실행 버튼은 닫지
                            않으므로 <code>open</code> · <code>onOpenChange</code> 로 닫습니다.
                        </>
                    }
                >
                    <Table caption="완성된 모달 목록" columns={READY_MADE_COLUMNS} rows={READY_MADE_ROWS} size="md" />
                    <ReadyMadeDialogsDemo />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="컴포넌트 선택"
            description="사용자의 답이 필요한지, 화면에 얼마나 남아야 하는지로 고릅니다."
        >
            <Table
                caption="Dialog · Toast · CheckToast · Alert 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성" description="동작은 Radix 가 처리하므로 사용처는 구조만 맞춥니다.">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description="주요 속성입니다. 표에 없는 속성은 Radix Dialog 의 같은 이름 컴포넌트 props 를 따릅니다."
        >
            <PropsTable items={PROPS_ITEMS} caption="Dialog 컴포넌트 Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default DialogGuidePage
