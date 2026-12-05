// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {
    EVALUATION_MODEL_CARD_OUTER_CLASS_NAME,
    EvaluationModelCardContent,
} from '@/components/custom/evaluation-model-card'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {EVALUATION_MODELS} from '@/content/service/evaluation-model-selection'

export const metadata: Metadata = {title: 'EvaluationModelCard'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {
  EVALUATION_MODEL_CARD_OUTER_CLASS_NAME,
  EVALUATION_MODEL_TONE_CLASS,
  EvaluationModelCardContent,
} from '@/components/custom/evaluation-model-card'

// 감싸는 쪽이 고르는 방식과 테두리가 보일 때를 정한다.
// 예: 평가모형 선택 — 카드 전체가 감춘 라디오의 label 이다.
const cardOuterClassName = cn(
  EVALUATION_MODEL_CARD_OUTER_CLASS_NAME,
  'cursor-pointer hover:bg-linear-to-br has-checked:bg-linear-to-br has-focus-visible:bg-linear-to-br has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-solid',
)

<label htmlFor={inputId} className={cn(cardOuterClassName, EVALUATION_MODEL_TONE_CLASS[model.tone].border)}>
  <input id={inputId} type="radio" name="evaluationModel" value={model.id} className="sr-only" … />
  <EvaluationModelCardContent model={model} />
</label>`

const SCREEN_COLUMNS = [
    {key: 'screen', header: '화면', align: 'start', rowHeader: true},
    {key: 'parts', header: '구성', align: 'start', wrap: true},
] as const

const SCREEN_ROWS = [
    {
        key: 'selection',
        cells: [
            <Link key="screen" href="/corp/home/technology-evaluation-model-selection" className={LINK_CLASS}>
                평가모형 선택
            </Link>,
            'EvaluationModelSelection(custom) — 라디오 카드 3장 → 알려드려요 안내(InfoBox) → [다음](StepNavigation).',
        ],
    },
] as const

const TONE_COLUMNS = [
    {key: 'tone', header: 'tone', align: 'start', rowHeader: true},
    {key: 'model', header: '모형', align: 'start'},
    {key: 'tokens', header: '토큰(면 · 약칭 · 테두리)', align: 'start', wrap: true},
] as const

const TONE_ROWS = [
    {key: 'blue', cells: ['blue', 'KTRS-FM 신속표준모형', 'model-card-blue · -foreground · -border-from → -border-to']},
    {
        key: 'mint',
        cells: ['mint', 'Tech-Index 혁신성장역량지수', 'model-card-mint · -foreground · -border-from → -border-to'],
    },
    {
        key: 'orange',
        cells: ['orange', '투자모형', 'model-card-orange · -foreground · -border-from → -border-to'],
    },
] as const

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'look', header: '모양', align: 'start', wrap: true},
    {key: 'how', header: '지정 방법(감싸는 쪽)', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {key: 'default', cells: ['기본', '테두리 투명', '기본']},
    {key: 'hover', cells: ['hover', '그라데이션 테두리', <code key="how">hover:bg-linear-to-br</code>]},
    {
        key: 'checked',
        cells: ['선택', '그라데이션 테두리가 남습니다.', <code key="how">has-checked:bg-linear-to-br</code>],
    },
    {
        key: 'focus',
        cells: [
            '키보드 포커스',
            '그라데이션 테두리 + 포커스 링(outline-ring)',
            <code key="how">has-focus-visible:bg-linear-to-br · has-focus-visible:outline-2</code>,
        ],
    },
] as const

const PROPS_ITEMS = [
    [
        'EvaluationModelCardContent',
        'model',
        '모형 하나입니다. 약칭 · 제목 · 설명 · tone · 그림(content/service/evaluation-model-selection.ts).',
        '필수',
        'EvaluationModel',
    ],
    [
        'EVALUATION_MODEL_CARD_OUTER_CLASS_NAME',
        '-',
        '바깥 상자 클래스(1px 여백 · 반경 16 · outline-ring). 이 면이 그라데이션 테두리가 됩니다.',
        '-',
        'string',
    ],
    [
        'EVALUATION_MODEL_TONE_CLASS',
        '[tone]',
        '모형별 surface · label · border(그라데이션 두 끝 색) 클래스입니다.',
        '-',
        'Record<EvaluationModelTone, {surface; label; border}>',
    ],
] as const

const EvaluationModelCardGuidePage = () => (
    <GuidePageShell
        title="EvaluationModelCard"
        description={
            <>
                평가모형(KTRS-FM · Tech-Index · 투자모형) 카드의 겉모습입니다.
                <br />
                고르는 방식은 감싸는 쪽이 정합니다.
            </>
        }
        related={['/component-guide/evaluation-card', '/component-guide/radio-card']}
    >
        <GuideSection name="화면 구성">
            <Table caption="EvaluationModelCard 사용 화면" columns={SCREEN_COLUMNS} rows={SCREEN_ROWS} size="md" />
        </GuideSection>

        <GuideSection
            name="기본 사용"
            description={
                <>
                    모형별 면 색 · 약칭 · 제목 · 설명 · 그림 · 원형 화살표로 이루어집니다.
                    <br />
                    아래는 겉모습만 보인 것이고, 실제 화면은 라디오로 감쌉니다.
                </>
            }
        >
            <ul className="grid list-none gap-6 md:grid-cols-3">
                {EVALUATION_MODELS.map((model) => (
                    <li key={model.id}>
                        <div className={EVALUATION_MODEL_CARD_OUTER_CLASS_NAME}>
                            <EvaluationModelCardContent model={model} />
                        </div>
                    </li>
                ))}
            </ul>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형" description="모형의 tone 이 면 · 약칭 · 테두리 색을 정합니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="모형별 색(tone)"
                    description={
                        <>
                            색은 시맨틱 토큰 <code>model-card-*</code> 가 라이트 · 다크 값을 함께 정합니다.
                            <br />
                            원시 팔레트는 다크에서 단계가 뒤집혀 글자 대비가 무너지므로 쓰지 않습니다.
                        </>
                    }
                >
                    <Table caption="평가모형 카드의 모형별 색" columns={TONE_COLUMNS} rows={TONE_ROWS} size="md" />
                </GuideSubBlock>
                <GuideSubBlock title="규격">
                    <GuideBulletList
                        items={[
                            '반경 16 · 여백 위 · 좌우 32, 아래 24(화살표가 없으면 32).',
                            <>
                                약칭과 제목 8 · 제목과 설명 16 · 설명과 그림 자리(높이 144) 32.
                                <br />
                                약칭이 없는 카드도 그 줄을 비워 제목 높이를 맞춥니다.
                            </>,
                            '그림은 정해진 표시 크기로 자리의 가운데에 놓고, 좁은 카드에서는 폭에 맞춰 줄어듭니다.',
                            <>
                                제목은 단어 단위로 끊고, 한 단어가 칸보다 길면 그 안에서 줄을 바꿉니다.
                                <br />
                                태블릿 3열에서 &apos;혁신성장역량지수&apos;가 두 줄이 됩니다.
                            </>,
                        ]}
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    테두리는 바깥 상자(1px 여백)의 면을 그라데이션으로 칠한 것입니다. 평소에는 투명합니다.
                    <br />
                    언제 보일지는 감싸는 쪽 클래스가 정합니다.
                </>
            }
        >
            <Table
                caption="평가모형 카드 상태별 모양과 지정 방법"
                columns={STATE_COLUMNS}
                rows={STATE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList
                items={[
                    <>
                        고르는 동작 · 키보드 · 상태 전달은 감싸는 쪽(라디오)이 맡습니다. 카드는 겉모습만
                        그립니다[8.2.1].
                    </>,
                    <>
                        라디오는 <code>sr-only</code> 로 감추고 카드 전체를 그 label 로 둡니다. 포커스는 감춘 라디오에
                        가므로 카드가 <code>has-focus-visible</code> 로 포커스 링을 대신 그립니다[6.1.2].
                    </>,
                    <>
                        그림과 화살표는 꾸밈이라 읽지 않습니다(<code>alt=&quot;&quot;</code> · <code>aria-hidden</code>
                        )[5.1.1].
                    </>,
                    '라디오 카드는 label 안에 놓이므로 카드 내용은 블록 요소 대신 span 으로 그립니다[8.1.1].',
                ]}
            />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="EvaluationModelCard Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default EvaluationModelCardGuidePage
