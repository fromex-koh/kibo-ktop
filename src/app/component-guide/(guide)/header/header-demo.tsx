import Header, {type HeaderNavigationByUserType, type HeaderUser, type UserType} from '@/components/composite/header'

// 컴포넌트 가이드에서 실제 Header의 상태별 모습을 확인하기 위한 데모 래퍼.
const HeaderDemo = ({
    overlay = false,
    showThemeToggle = true,
    navigationByUserType,
    userType,
    user,
}: {
    overlay?: boolean
    showThemeToggle?: boolean
    navigationByUserType?: HeaderNavigationByUserType
    userType?: UserType
    user?: HeaderUser
}) => (
    // isPreview — 가이드 셸의 sticky 앱바와 겹치지 않게 문서 흐름에 두고, 페이지를 스크롤해도 숨지 않게 한다.
    // 가이드 상자는 화면보다 좁아(사이드바 · 카드 여백) 헤더 줄이 넘칠 수 있다 — 자르지 않고 가로 스크롤로 끝까지 보여 준다.
    // 안쪽은 내용 폭(w-max)까지 늘어나되 상자보다 좁아지지 않는다(min-w-full).
    // 키보드는 헤더 안 링크 · 버튼으로 이동하면 상자가 그 자리로 스크롤되므로 상자 자체에 포커스를 두지 않는다.
    // 둥근 테두리는 바깥(overflow-hidden), 스크롤은 안쪽 상자가 맡는다 — 스크롤바가 둥근 모서리 밖으로 삐져나오지 않는다.
    <div className="border-border bg-background overflow-hidden rounded-lg border">
        <div className="min-h-96 overflow-x-auto">
            <div className="w-max min-w-full">
                <Header
                    isPreview
                    overlay={overlay}
                    showThemeToggle={showThemeToggle}
                    showUserTypeToggle={!user}
                    navigationByUserType={navigationByUserType}
                    userType={userType}
                    user={user}
                />
            </div>
        </div>
    </div>
)

export default HeaderDemo
