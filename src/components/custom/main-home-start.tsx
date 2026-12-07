import MainCtaLink from '@/components/composite/main-cta-link'
import {ScrubText} from '@/components/custom/scroll-text'
import {MAIN_HOME_START} from '@/content/main/main-home'
import {toUserTypeHref} from '@/lib/user-type-href'
import type {UserType} from '@/constants/header-navigation'
import {
    mainStartActionsClassName,
    mainStartClassName,
    mainStartCtaClassName,
    mainStartHeadClassName,
    mainStartInnerClassName,
    mainStartTitleClassName,
} from '@/components/theme/main-home-start.variants'

// 메인 홈 ⑤ 시작하기 — 푸터 바로 위 마무리 구획.
//   제목(두 줄 — 스크롤에 맞춰 글자가 흰색으로 차오른다, 동작 줄이기면 처음부터 흰색) → 시작 버튼 2개(기술평가 · K-BIGx, 지금 보는 유형의 경로).

const {id: SECTION_ID, title, ctas} = MAIN_HOME_START
// 첫 버튼은 파란 버튼, 나머지는 선 버튼.
const CTA_TONES = ['primary', 'line'] as const

const MainHomeStart = ({userType}: {userType: UserType}) => (
    <section id={SECTION_ID} aria-labelledby={`${SECTION_ID}-title`} className={mainStartClassName}>
        <div className={mainStartInnerClassName}>
            <div className={mainStartHeadClassName}>
                <ScrubText hasFlash id={`${SECTION_ID}-title`} lines={title} className={mainStartTitleClassName} />
                <div className={mainStartActionsClassName}>
                    {ctas.map((cta, index) => (
                        <MainCtaLink
                            key={cta.href}
                            href={toUserTypeHref(cta.href, userType)}
                            tone={CTA_TONES[index] ?? 'line'}
                            className={mainStartCtaClassName}
                        >
                            {cta.label}
                        </MainCtaLink>
                    ))}
                </div>
            </div>
        </div>
    </section>
)

export default MainHomeStart
