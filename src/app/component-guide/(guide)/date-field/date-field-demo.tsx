'use client'

import {useState, type SubmitEvent} from 'react'
import {
    FormResetButton,
    FormSubmitResult,
    formatSubmitResult,
    withFormReset,
    type FormResetProps,
} from '@/components/custom/form-submit-result'
import {DateField} from '@/components/composite/date-field'
import {FieldGrid} from '@/components/composite/form-fields'
import {useFormTabsSubmit} from '@/components/composite/form-tabs-submit'
import {FormValuesProvider} from '@/components/composite/form-values'
import {NoticeDialog} from '@/components/composite/notice-dialog'
import {Button} from '@/components/ui/button'

// DateField 예시 — 설립일 한 칸과 근무 기간 두 칸(서로 짝).
// 오늘 이후는 달력에서 막히고, 짝과 순서가 어긋나면 고른 순간 안내 모달이 뜬다.
// 제출하면 공용 관문(useFormTabsSubmit)이 검사해, 걸린 칸 밑에 메시지를 붙이고 그 칸으로 포커스를 옮긴다.

const RANGE_ALERT_MESSAGE = {
    order: '근무종료 년월은 근무시작 년월 이후로 선택해 주세요.',
    same: '근무시작 년월과 근무종료 년월은 같게 선택할 수 없습니다.',
} as const

type RangeViolation = keyof typeof RANGE_ALERT_MESSAGE

const DateFieldDemoBody = ({onReset}: FormResetProps) => {
    // 탭이 없는 폼이라 탭 값은 쓰지 않는다 — 검사 · 메시지 · 포커스 이동만 빌려 쓴다.
    const {handleSubmit} = useFormTabsSubmit({defaultTab: ''})
    const [rangeViolation, setRangeViolation] = useState<RangeViolation | null>(null)
    const [submittedData, setSubmittedData] = useState<Record<string, string> | null>(null)

    const submit = (event: SubmitEvent<HTMLFormElement>) => {
        setSubmittedData(null)
        handleSubmit(event, setSubmittedData)
    }

    return (
        <form className="flex flex-col gap-6" autoComplete="off" noValidate onSubmit={submit} onReset={onReset}>
            <FieldGrid>
                <DateField
                    id="demo-founded-at"
                    name="foundedAt"
                    label="설립일"
                    required
                    helper="오늘 이후 날짜는 고를 수 없습니다."
                />
            </FieldGrid>
            <FieldGrid>
                <DateField
                    id="demo-work-start"
                    name="workStart"
                    label="근무시작 년월"
                    granularity="month"
                    required
                    rangeEnd={{name: 'workEnd', message: '근무시작 년월은 근무종료 년월 이전으로 선택해 주세요.'}}
                    onInvalidSelect={setRangeViolation}
                />
                <DateField
                    id="demo-work-end"
                    name="workEnd"
                    label="근무종료 년월"
                    granularity="month"
                    required
                    rangeStart={{name: 'workStart', message: '근무종료 년월은 근무시작 년월 이후로 선택해 주세요.'}}
                    onInvalidSelect={setRangeViolation}
                />
            </FieldGrid>

            <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-3">
                    <Button type="submit" variant="default" size="sm">
                        입력 내용 확인
                    </Button>
                    <FormResetButton />
                    <span className="typo-body-l-regular text-label-foreground">
                        날짜 칸은 yyyy-MM-dd, 년월 칸은 yyyy-MM 형식으로 제출됩니다.
                    </span>
                </div>
                <FormSubmitResult data={submittedData ? formatSubmitResult(submittedData) : null} />
            </div>

            <NoticeDialog
                title="근무기간 확인"
                message={rangeViolation ? RANGE_ALERT_MESSAGE[rangeViolation] : null}
                open={rangeViolation !== null}
                onOpenChange={(open) => (open ? undefined : setRangeViolation(null))}
            />
        </form>
    )
}

// 값은 FormValuesProvider 에 모인다 — DateField 는 Provider 밖에서는 동작하지 않는다.
// Provider 도 초기화 대상 안에 두어야 초기화 때 모인 값까지 비워진다.
const DateFieldDemoScope = (props: FormResetProps) => (
    <FormValuesProvider>
        <DateFieldDemoBody {...props} />
    </FormValuesProvider>
)

const DateFieldDemo = withFormReset(DateFieldDemoScope)

export default DateFieldDemo
