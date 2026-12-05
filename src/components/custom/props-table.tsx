type PropsTableItem = readonly [
    component: string,
    name: string,
    description: string,
    defaultValue: string,
    type: string,
]

// 같은 컴포넌트의 prop 을 한 묶음으로 모은다 — 순서는 넘긴 그대로 둔다.
const groupByComponent = (items: readonly PropsTableItem[]) =>
    items.reduce<{component: string; rows: PropsTableItem[]}[]>((groups, item) => {
        const last = groups.at(-1)
        if (last?.component === item[0]) {
            last.rows.push(item)
            return groups
        }

        return [...groups, {component: item[0], rows: [item]}]
    }, [])

// 열 폭 — 긴 이름 · 타입에 설명 칸이 눌리지 않게 table-fixed 비율로 고정한다(이름 1/4 · 설명 1/3 · 기본값 1/6 · 타입 나머지).
//   · 컴포넌트 이름은 칸 대신 묶음 머리 줄(tbody 첫 줄, scope="rowgroup")로 둔다.
//   · 코드 글자는 칸 안 아무 곳에서나 줄을 바꾼다(wrap-anywhere).
//   · min-w-180(720px)보다 좁으면 칸을 줄이지 않고 가로 스크롤한다.
const COLUMNS = [
    {heading: 'Name', className: 'w-1/4'},
    {heading: 'Description', className: 'w-1/3'},
    {heading: 'Default', className: 'w-1/6'},
    {heading: 'Type', className: ''},
] as const

const PropsTable = ({items, caption}: {items: readonly PropsTableItem[]; caption: string}) => (
    <div className="border-border overflow-x-auto rounded-xl border">
        <table className="w-full min-w-180 table-fixed text-left">
            <caption className="sr-only">{caption}</caption>
            <thead>
                <tr className="border-border bg-card border-b">
                    {COLUMNS.map((column) => (
                        <th
                            key={column.heading}
                            scope="col"
                            className={`typo-body-l-medium px-4 py-3 ${column.className}`}
                        >
                            {column.heading}
                        </th>
                    ))}
                </tr>
            </thead>
            {groupByComponent(items).map(({component, rows}) => (
                <tbody key={component} className="border-border border-b last:border-b-0">
                    <tr className="border-border bg-muted/40 border-b">
                        <th
                            scope="rowgroup"
                            colSpan={COLUMNS.length}
                            className="typo-body-l-medium text-foreground px-4 py-2 font-mono wrap-anywhere"
                        >
                            {component}
                        </th>
                    </tr>
                    {rows.map(([, name, description, defaultValue, type]) => (
                        <tr key={name} className="border-border border-b last:border-b-0">
                            <th
                                scope="row"
                                className="typo-body-l-medium text-primary-strong px-4 py-3 align-top font-mono wrap-anywhere"
                            >
                                {name}
                            </th>
                            <td className="typo-body-l-regular text-foreground-subtle px-4 py-3 align-top">
                                {description}
                            </td>
                            <td className="typo-body-l-regular text-muted-foreground px-4 py-3 align-top font-mono wrap-anywhere">
                                {defaultValue}
                            </td>
                            <td className="typo-body-l-regular text-muted-foreground px-4 py-3 align-top font-mono wrap-anywhere">
                                {type}
                            </td>
                        </tr>
                    ))}
                </tbody>
            ))}
        </table>
    </div>
)

export default PropsTable
export type {PropsTableItem}
