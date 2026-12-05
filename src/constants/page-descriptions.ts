// 화면별 설명 — 검색 결과 · 공유 카드 문구(80자 이내). createPageMetadata({path}) 가 자동으로 찾아 넣는다.
// - 키: 기업(/corp) · 기관(/org)을 뺀 주소(두 유형 공용). 한쪽만 다르게 하려면 전체 주소('/org/home')를 키로 더한다.
// - 검색에 노출하는 로그인 없이 보는 화면만 적는다. 목록에 없는 화면은 기본 사이트 설명(SITE_DESCRIPTION)이 붙는다.
// - 우선순위: page.tsx 의 description > 전체 주소 키 > 공용 키 > SITE_DESCRIPTION.
// [프론트엔드 연동] 문구는 퍼블리싱 초안 — 고객사 확인 후 확정. 주소가 바뀌면 키도 바꾼다(yarn check:seo 로 확인).
export const PAGE_DESCRIPTIONS: Partial<Record<string, string>> = {
    // 메인 · 플랫폼 소개
    '/home':
        '기술보증기금의 개방형 기술평가 플랫폼 K-TechON. 기술평가 · 특허평가 · K-BIGx 보고서 · 탄소중립 서비스를 한곳에서 이용하세요.',
    '/platform/technology-evaluation':
        '기업 특성과 목적에 맞는 평가모형(KTRS-FM · Tech-Index · 투자모형)으로 기업의 기술력과 성장 가능성을 확인합니다.',
    '/platform/patent-evaluation':
        '특허번호만으로 특허의 가치 실현 가능성을 확인합니다. 기술보증기금 고유의 특허등급 산출 시스템 KPAS가 등급을 알려 드립니다.',
    '/platform/k-bigx-report':
        'AI가 기업의 기술력과 재무현황을 통합 분석한 기업혁신성장 보고서 K-BIGx로 신용 · 재무 · 기술혁신정보를 한 번에 확인합니다.',
    '/platform/carbon-neutrality':
        '탄소배출 진단 · 감축계획부터 개방형 K-택소노미까지, 기업의 탄소중립 경영과 녹색경제활동을 한곳에서 지원합니다.',

    // 기업에만 있는 화면 — 전체 주소를 키로 쓴다.
    '/corp/home/technology-evaluation-model-selection':
        '신속표준모형(KTRS-FM) · 혁신성장역량지수(Tech-Index) · 투자모형 중 기업에 맞는 기술평가 모형을 선택합니다.',

    // 이용안내 · 알림
    '/guide': 'K-TechON 지원 브라우저와 화면 확대 · 축소 방법 등 서비스를 편하게 이용하는 방법을 안내합니다.',
    '/notice/announcements': 'K-TechON 서비스의 새 소식과 운영 · 점검 안내를 확인합니다.',
    '/notice/faq': '기술평가 · 특허평가 · K-BIGx 보고서 등 K-TechON 이용 중 자주 묻는 질문과 답변을 확인합니다.',
    '/notice/resources': 'K-TechON 이용 안내서와 평가모형 설명자료 등 서비스 관련 자료를 내려받습니다.',

    '/pricing': '기술평가 · K-BIGx 보고서의 기업회원 · 기관회원 이용 요금과 이용 방법을 안내합니다.',

    // 약관 · 정책
    '/terms': 'K-TechON 서비스의 이용 조건과 회원 · 기술보증기금의 권리와 의무를 정한 이용약관입니다.',
    '/terms/k-bigx': 'K-BIGx 보고서 서비스의 이용 조건과 이용권 · 보고서 열람에 관한 사항을 정한 이용약관입니다.',
    '/privacy-policy':
        '기술보증기금이 K-TechON에서 처리하는 개인정보의 항목 · 목적 · 보유기간과 정보주체의 권리를 안내합니다.',
    '/privacy-policy/easy-privacy-policy': 'K-TechON 개인정보 처리방침의 핵심 내용을 쉬운 말로 정리했습니다.',
    '/credit-information-policy': '기술보증기금의 신용정보 수집 · 이용 · 제공 기준과 정보주체의 권리를 안내합니다.',

    // 로그인 — 검색에 노출한다(사이트맵 포함).
    '/auth':
        'K-TechON에 로그인합니다. 기업회원은 기보 ONE 플랫폼 통합 인증으로, 기관회원은 발급받은 계정으로 로그인합니다.',
}
