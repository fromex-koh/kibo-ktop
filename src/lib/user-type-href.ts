import type {UserType} from '@/constants/header-navigation'

// 회원 유형별 링크 — 메인 홈 · 서비스 소개는 기업 · 기관이 같은 화면을 쓰고, 문구 파일(content)의 링크는
// 기업 경로(/corp/…)로 적는다. 기관 화면에서는 이 함수로 /org/… 로 바꿔 그린다.
// [프론트엔드 연동] 기관 경로가 기업과 다른 화면은 ORG_HREF_OVERRIDES 에 짝을 추가한다(# 뒤 앵커는 그대로 붙는다).

const CORP_PREFIX = '/corp/'
const ORG_PREFIX = '/org/'
const ORG_HREF_OVERRIDES: Readonly<Record<string, string>> = {
    // 기업 기술평가 시작(평가모형 선택) — 기관은 Tech-Index 평가모형 선택에서 시작한다.
    '/corp/home/technology-evaluation-model-selection': '/org/individual-evaluation/tech-index/selection',
    // 기업 Tech-Index 평가모형 선택 — 기관은 개별평가의 Tech-Index 평가모형 선택.
    '/corp/technology-evaluation/tech-index/selection': '/org/individual-evaluation/tech-index/selection',
}

export const toUserTypeHref = (href: string, userType: UserType): string => {
    if (userType === 'corp' || !href.startsWith(CORP_PREFIX)) return href
    const hashAt = href.indexOf('#')
    const path = hashAt < 0 ? href : href.slice(0, hashAt)
    const hash = hashAt < 0 ? '' : href.slice(hashAt)
    const override = ORG_HREF_OVERRIDES[path]
    return override ? `${override}${hash}` : `${ORG_PREFIX}${href.slice(CORP_PREFIX.length)}`
}
