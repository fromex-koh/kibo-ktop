// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.
// 미리보기의 제목 · 설명 · 주소 · 이미지는 서비스 설정값(src/constants/site.ts · public/og-image.png)을 그대로 보여 준다.

import type {Metadata} from 'next'
import type {ReactNode} from 'react'
import Image from 'next/image'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Table} from '@/components/custom/table'
import {SERVICE_PUBLIC_CARD, SERVICE_TITLE_SUFFIX_LENGTH} from '../metadata/service-metadata'
// [원본 전용 시작] 원본 저장소의 src/constants/site.ts 는 퍼블리싱 가이드 사이트 값이라 서비스 값(handoff/site.ts)과
// 서비스 공유 이미지 원본을 읽는다. 프론트엔드 전달본을 만들 때 이 구간은 src/constants/site.ts 의 값으로 바뀐다.
import {SITE_DESCRIPTION, SITE_NAME, SITE_OG_IMAGE_ALT, SITE_TITLE_SUFFIX, SITE_URL} from '../../../../../handoff/site'
const OG_IMAGE_SRC = '/images/og/service-og-image.png'
// [원본 전용 끝]

export const metadata: Metadata = {title: 'Open Graph'}

// 사이트 기본 카드 — 홈 주소(/)처럼 화면 값이 없을 때. 아래 채널별 카드도 이 값으로 그린다.
const PREVIEW_CONTENT = {
    domain: new URL(SITE_URL).host,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
}

// 화면 카드 — 로그인 없이 보는 화면은 "화면 이름 | SITE_TITLE_SUFFIX" 제목과 화면별 설명을 쓴다.
const PAGE_PREVIEW_CONTENT = {
    domain: new URL(SERVICE_PUBLIC_CARD.url).host,
    path: new URL(SERVICE_PUBLIC_CARD.url).pathname,
    title: SERVICE_PUBLIC_CARD.title,
    description: SERVICE_PUBLIC_CARD.description,
}

const TITLE_MAX_LENGTH = 40
const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const SPEC_COLUMNS = [
    {key: 'item', header: '항목', align: 'start', rowHeader: true},
    {key: 'value', header: '기준', align: 'start', wrap: true},
] as const

const SPEC_ROWS = [
    {key: 'size', cells: ['크기', '1200×630px (1.91:1)']},
    {key: 'safe', cells: ['안전 영역', '로고 · 핵심 문구는 가운데 630×630 안 (채널마다 가장자리를 자름)']},
    {key: 'text', cells: ['글자', '핵심 문구만 짧고 크게 (작은 썸네일에서도 읽히게)']},
    {key: 'background', cells: ['배경', '투명 없이 꽉 채움']},
    {key: 'format', cells: ['형식', 'png · jpg (webp 는 일부 채널에서 안 보임)']},
    {key: 'weight', cells: ['용량', '1MB 이하']},
] as const

const TEXT_ROWS = [
    {
        key: 'title',
        cells: [
            '제목 (title)',
            `화면 이름 ${TITLE_MAX_LENGTH - SERVICE_TITLE_SUFFIX_LENGTH}자 이내 (뒤에 붙는 " | ${SITE_TITLE_SUFFIX}" 포함 ${TITLE_MAX_LENGTH}자)`,
        ],
    },
    {key: 'description', cells: ['설명 (description)', '80자 이내 (카드에는 1 ~ 2줄)']},
    {key: 'alt', cells: ['이미지 대체 텍스트 (alt)', `한 줄 — 지금 "${SITE_OG_IMAGE_ALT}"`]},
] as const

const RULE_ITEMS = [
    <>
        화면에 <code>openGraph</code> 를 직접 적지 않습니다. 사이트 공유 이미지가 빠집니다.
        <br />
        화면 카드는 <code>createPageMetadata</code> 로만 만듭니다.
    </>,
    <>
        화면 카드는 <code>path</code> 를 적은 화면에만 생깁니다.
        <br />
        <code>path</code> 가 없는 화면(로그인 후 화면 등)은 사이트 기본 카드를 씁니다.
    </>,
    <>X(트위터)는 같은 값을 큰 이미지 카드로 씁니다. 따로 적을 값이 없습니다.</>,
] as const

const APPLY_COLUMNS = [
    {key: 'what', header: '받은 것', align: 'start', rowHeader: true},
    {key: 'where', header: '넣는 곳', align: 'start'},
] as const

const APPLY_ROWS = [
    {key: 'image', cells: ['공유 이미지', <code key="where">public/og-image.png 에 같은 이름으로 덮어쓰기</code>]},
    {key: 'alt', cells: ['공유 이미지 대체 텍스트', <code key="where">site.ts — SITE_OG_IMAGE_ALT</code>]},
    {key: 'text', cells: ['사이트 제목 · 설명', <code key="where">site.ts — SITE_NAME · SITE_DESCRIPTION</code>]},
    {key: 'url', cells: ['서비스 주소', <code key="where">site.ts — SITE_URL</code>]},
    {key: 'suffix', cells: ['카드 제목 뒤 이름', <code key="where">site.ts — SITE_TITLE_SUFFIX</code>]},
    {
        key: 'page-desc',
        cells: ['화면별 설명', <code key="where">src/constants/page-descriptions.ts — 주소별 문구</code>],
    },
    {
        key: 'page',
        cells: [
            '화면별 이미지 · 대체 텍스트',
            <code key="where">그 화면 page.tsx — createPageMetadata의 image · imageAlt</code>,
        ],
    },
]

const OPEN_GRAPH_CODE = `// src/constants/site.ts — 사이트 기본 카드
export const SITE_URL = '${SITE_URL}'   // 예시 주소 — 실제 서비스 주소로 (이미지 절대 주소의 기준)
export const SITE_NAME = '${SITE_NAME}'
export const SITE_DESCRIPTION = '…'
export const SITE_TITLE_SUFFIX = SITE_SHORT_NAME   // 화면 카드 제목 '화면 이름 | ${SITE_TITLE_SUFFIX}'
export const SITE_OG_IMAGE = '/og-image.png'       // public 기준
export const SITE_OG_IMAGE_ALT = SITE_NAME

// 그 화면 page.tsx — 화면 카드
// description 을 빼면 page-descriptions.ts → SITE_DESCRIPTION 순서로 씀
// image 를 빼면 사이트 공유 이미지를 씀
import {createPageMetadata} from '@/lib/page-metadata'

export const metadata = createPageMetadata({
  title: '공지사항',
  path: '/corp/notice/announcements',
  image: '/og-notice.png', // 1200×630
  imageAlt: '공지사항 안내 이미지',
})`

const CHECK_ITEMS = [
    <>
        <code>SITE_URL</code> 이 실제 주소인지 봅니다. 예시 주소면 이미지가 안 보입니다.
    </>,
    <>
        채널은 인터넷에서 열리는 주소만 읽습니다.
        <br />
        localhost · 로그인해야 보는 화면은 확인할 수 없습니다.
    </>,
    <>
        예전 미리보기가 남으면 공유 디버거(카카오 · 페이스북)에서 캐시를 지웁니다.
        <br />
        그래도 남으면 이미지 파일 이름을 바꾸고 <code>SITE_OG_IMAGE</code> 도 함께 고칩니다.
    </>,
] as const

const PreviewLogo = ({className = '', loading = 'lazy'}: {className?: string; loading?: 'eager' | 'lazy'}) => (
    <div className={`relative overflow-hidden ${className}`} aria-hidden="true">
        <Image
            src={OG_IMAGE_SRC}
            alt=""
            draggable={false}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            loading={loading}
            className="object-cover"
        />
    </div>
)

// 채널별 카드 머리 — 형태 이름과 대표 채널.
const ChannelHeading = ({title, channel}: {title: string; channel: string}) => (
    <div className="flex items-center justify-between gap-2">
        <h4 className="typo-title-m-bold text-foreground">{title}</h4>
        <span className="typo-caption-regular text-muted-foreground">{channel}</span>
    </div>
)

// 미리보기 카드 — 이미지 아래 제목 · 설명 · 도메인.
const PreviewCard = ({
    image,
    title,
    description,
    domain,
}: {
    image: ReactNode
    title: string
    description: string
    domain: string
}) => (
    <div className="border-subtle-3 mx-auto w-full max-w-2xl overflow-hidden rounded-lg border">
        {image}
        <div className="border-border bg-surface flex flex-col gap-1 border-t px-4 py-3">
            <p className="typo-body-l-medium text-foreground">{title}</p>
            <p className="typo-body-l-regular text-foreground-subtle">{description}</p>
            <p className="typo-caption-regular text-muted-foreground font-mono">{domain}</p>
        </div>
    </div>
)

const OpenGraphGuidePage = () => (
    <GuidePageShell
        title="Open Graph"
        description="링크를 공유할 때 보이는 제목 · 설명 · 대표 이미지의 규격과 바꾸는 곳입니다."
        related={['/component-guide/metadata', '/component-guide/image']}
    >
        <GuideSection
            name="요약"
            description={
                <>
                    지금 서비스 값으로 그린 카드입니다.
                    <br />
                    이미지는 <code>public/og-image.png</code>, 글자는 <code>src/constants/site.ts</code> 에서 옵니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="사이트 기본 카드" description="화면 값이 없을 때(홈 주소 / 등) 쓰는 카드입니다.">
                    <PreviewCard
                        image={
                            <Image
                                src={OG_IMAGE_SRC}
                                alt={`${SITE_NAME} Open Graph 이미지`}
                                draggable={false}
                                width={1200}
                                height={630}
                                loading="eager"
                                className="h-auto w-full"
                            />
                        }
                        title={PREVIEW_CONTENT.title}
                        description={PREVIEW_CONTENT.description}
                        domain={PREVIEW_CONTENT.domain}
                    />
                </GuideSubBlock>

                <GuideSubBlock
                    title="화면 카드"
                    description={
                        <>
                            이미지는 같고, 제목 · 설명이 화면마다 다릅니다.
                            <br />
                            예: <code>{PAGE_PREVIEW_CONTENT.path}</code>
                        </>
                    }
                >
                    <PreviewCard
                        image={<PreviewLogo className="aspect-1200/630 w-full" />}
                        title={PAGE_PREVIEW_CONTENT.title}
                        description={PAGE_PREVIEW_CONTENT.description}
                        domain={PAGE_PREVIEW_CONTENT.domain}
                    />
                </GuideSubBlock>

                <GuideSubBlock
                    title="채널별 모양"
                    description="같은 값도 채널마다 모양이 다릅니다. 사이트 기본 카드 기준입니다."
                >
                    <div className="grid w-full items-start gap-8 lg:grid-cols-2">
                        <article className="flex w-full flex-col gap-3">
                            <ChannelHeading title="피드형 이미지 카드" channel="Facebook" />
                            <div className="bg-surface border-subtle-3 overflow-hidden rounded-md border p-4">
                                <PreviewLogo className="aspect-video w-full rounded-md" loading="eager" />
                                <div className="px-3 py-3">
                                    <p className="typo-caption-regular text-muted-foreground uppercase">
                                        {PREVIEW_CONTENT.domain}
                                    </p>
                                    <p className="typo-body-l-medium">{PREVIEW_CONTENT.title}</p>
                                    <p className="typo-caption-regular text-muted-foreground line-clamp-2">
                                        {PREVIEW_CONTENT.description}
                                    </p>
                                </div>
                            </div>
                        </article>

                        <article className="flex w-full flex-col gap-3">
                            <ChannelHeading title="링크 펼침 카드" channel="Discord · Teams" />
                            <div className="bg-surface border-subtle-3 rounded-md border p-4">
                                <p className="typo-caption-regular text-muted-foreground">{PREVIEW_CONTENT.domain}</p>
                                <p className="text-primary typo-body-l-medium">{PREVIEW_CONTENT.title}</p>
                                <p className="typo-caption-regular text-foreground-subtle line-clamp-2">
                                    {PREVIEW_CONTENT.description}
                                </p>
                                <PreviewLogo className="mt-3 aspect-video w-full rounded-md" />
                            </div>
                        </article>

                        <article className="flex w-full flex-col gap-3">
                            <ChannelHeading title="가로형 링크 카드" channel="네이버 · X" />
                            <div className="bg-surface border-subtle-3 flex min-h-32 overflow-hidden rounded-md border">
                                <PreviewLogo className="w-40 shrink-0" />
                                <div className="bg-surface flex min-w-0 flex-col justify-center gap-1 px-4 py-3">
                                    <p className="typo-caption-regular text-muted-foreground">
                                        {PREVIEW_CONTENT.domain}
                                    </p>
                                    <p className="typo-body-l-medium line-clamp-1">{PREVIEW_CONTENT.title}</p>
                                    <p className="typo-caption-regular text-muted-foreground line-clamp-2">
                                        {PREVIEW_CONTENT.description}
                                    </p>
                                </div>
                            </div>
                        </article>

                        <article className="flex w-full flex-col gap-3">
                            <ChannelHeading title="왼쪽 강조 링크 카드" channel="Slack" />
                            <div className="bg-surface border-subtle-3 rounded-md border p-3">
                                <p className="typo-body-l-medium">{PREVIEW_CONTENT.title}</p>
                                <p className="typo-caption-regular text-muted-foreground">{PREVIEW_CONTENT.domain}</p>
                                <p className="typo-caption-regular text-muted-foreground line-clamp-2">
                                    {PREVIEW_CONTENT.description}
                                </p>
                                <PreviewLogo className="mt-3 aspect-video w-48 rounded-md" />
                            </div>
                        </article>
                    </div>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="규칙" description="새 이미지 · 문구를 받으면 이 기준에 맞는지 먼저 봅니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock title="이미지">
                    <Table caption="Open Graph 이미지 규격" columns={SPEC_COLUMNS} rows={SPEC_ROWS} size="md" />
                </GuideSubBlock>
                <GuideSubBlock title="제목 · 설명">
                    <Table caption="Open Graph 글자 기준" columns={SPEC_COLUMNS} rows={TEXT_ROWS} size="md" />
                </GuideSubBlock>
                <GuideSubBlock title="코드">
                    <GuideBulletList items={RULE_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="바꾸는 법"
            description={
                <>
                    받은 것을 아래 자리에 넣습니다.
                    <br />
                    검색 노출 · 대표 주소 · 사이트맵은{' '}
                    <Link href="/component-guide/metadata" className={LINK_CLASS}>
                        메타데이터 (SEO)
                    </Link>{' '}
                    문서에 있습니다.
                </>
            }
        >
            <Table caption="받은 것을 넣는 곳" columns={APPLY_COLUMNS} rows={APPLY_ROWS} size="md" />
            <CodeBlock code={OPEN_GRAPH_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="바꾼 뒤 확인">
            <GuideBulletList items={CHECK_ITEMS} />
        </GuideSection>
    </GuidePageShell>
)

export default OpenGraphGuidePage
