// [퍼블리싱 가이드 전용] 가이드 화면 오른쪽의 문서 안 목차 — 긴 문서에서 섹션으로 바로 이동한다.
// xl(1280px) 이상에서만 보인다. 좁은 화면에서는 사이드메뉴 · 검색으로 충분해 숨긴다.
// 쓰는 곳: GuidePageShell(섹션에서 자동 생성) · 가이드 홈(묶음 → 카드 두 단계).
type GuideTocItem = {
    id: string
    label: string
    // 한 단계 아래 항목. 들여 써서 보여 준다.
    items?: readonly GuideTocItem[]
}

const LINK_CLASS =
    'typo-body-m-regular text-label-foreground hover:text-primary outline-ring -ml-px flex border-l-2 border-transparent py-1 focus-visible:outline-2 focus-visible:outline-offset-2'

const GuideTocList = ({items, depth}: {items: readonly GuideTocItem[]; depth: number}) => (
    <ul className={depth ? 'flex flex-col gap-1' : 'border-subtle-3 flex flex-col gap-1 border-l'}>
        {items.map((item) => (
            <li key={item.id}>
                <a href={`#${item.id}`} className={`${LINK_CLASS} ${depth ? 'pl-6' : 'pl-3'}`}>
                    {item.label}
                </a>
                {item.items?.length ? <GuideTocList items={item.items} depth={depth + 1} /> : null}
            </li>
        ))}
    </ul>
)

const GuideToc = ({items}: {items: readonly GuideTocItem[]}) =>
    items.length ? (
        <aside className="hidden w-48 shrink-0 xl:block">
            <nav aria-labelledby="guide-toc-title" className="sticky top-24 flex flex-col gap-2">
                <h2 id="guide-toc-title" className="typo-body-m-bold text-foreground">
                    이 문서 목차
                </h2>
                <GuideTocList items={items} depth={0} />
            </nav>
        </aside>
    ) : null

export default GuideToc
export type {GuideTocItem}
