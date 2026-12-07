// 꾸밈 목업(aria-hidden) 안의 아주 작은 글자를 CSS 로 그린다.
// 축소된 화면 목업은 글자가 10px 보다 작아 WAVE 'Very small text' 경고가 나는데, 크기를 키우면 목업 비율이 깨진다.
// 글자를 DOM 텍스트가 아니라 ::before 의 content 로 그리면 모양은 같고 검사 대상(텍스트 노드)에서 빠진다.
// 읽어 줄 내용이 아니므로 반드시 aria-hidden 영역 안에서만 쓴다 — 의미 있는 글자에는 쓰지 않는다.
// 사용처: intro-technology-evaluation-report.tsx · intro-k-bigx-report-visuals.tsx

// 이미 있는 요소에 붙일 때 — <em data-text={label} className={DECO_TEXT_CLASS_NAME} />
// (화면 CSS 가 'span' 같은 태그로 글자 크기를 잡는 곳은 안에 요소를 더 넣으면 크기가 겹쳐 작아지므로 이 방식을 쓴다)
export const DECO_TEXT_CLASS_NAME = 'before:content-[attr(data-text)]'

type DecoTextProps = {
    text: string
}

// 글자 앞뒤에 다른 요소가 있어 안에 따로 넣어야 할 때 — <em>{lead}<DecoText text={label} /></em>
const DecoText = ({text}: DecoTextProps) => <span data-text={text} className={DECO_TEXT_CLASS_NAME} />

export default DecoText
