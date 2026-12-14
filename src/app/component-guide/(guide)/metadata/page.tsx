// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.
// 검색 노출용 메타데이터(화면 제목 · 설명 · 대표 주소 · 수집 허용 · 사이트맵)를 바꾸는 곳과 현황.
// 프론트엔드 전달본(handoff) 기준으로 적었다 — constants/site.ts · lib/page-metadata.ts · robots.ts · sitemap.ts 를 바꾸면 함께 고친다.
// 공유 카드(openGraph) 이미지 · 규격은 /component-guide/open-graph 에서 다룬다.
// 표 · 태그 예시는 service-metadata.ts 가 코드에서 읽어 만든다 — 손으로 옮겨 적지 않는다.

import type {Metadata} from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {ChevronRight} from 'lucide-react'
import appIcon from '@public/icon-192.png'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Table} from '@/components/custom/table'
import {
    SERVICE_MEMBER_TAGS,
    SERVICE_PUBLIC_TAGS,
    SERVICE_ROBOTS_TXT,
    SERVICE_SCREEN_ROWS,
    SERVICE_SERP,
    SERVICE_SITE_ROWS,
    SERVICE_SITEMAP_SAMPLE,
    SERVICE_STRUCTURED_DATA,
} from './service-metadata'

export const metadata: Metadata = {title: '메타데이터 (SEO)'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

// 사이트 공통 값 · 화면 목록 표의 열.
const VALUE_COLUMNS = [
    {key: 'item', header: '항목', align: 'start', rowHeader: true},
    {key: 'value', header: '값', align: 'start', wrap: true},
    {key: 'code', header: '코드 이름', align: 'start'},
] as const

const SCREEN_COLUMNS = [
    {key: 'title', header: '제목(탭 · 검색 결과 · 공유 카드)', align: 'start', rowHeader: true},
    {key: 'description', header: '설명(검색 결과 · 공유 카드)', align: 'start', wrap: true},
    {key: 'path', header: '주소(앞에 /corp · /org)', align: 'start'},
] as const

// 검색 결과 각 부분이 어디서 오는지.
const SERP_SOURCE_COLUMNS = [
    {key: 'part', header: '보이는 부분', align: 'start', rowHeader: true},
    {key: 'source', header: '가져오는 값', align: 'start', wrap: true},
] as const

const SERP_SOURCE_ROWS = [
    {key: 'icon', cells: ['아이콘', '파비콘(favicon.ico · icon.svg)']},
    {key: 'name', cells: [`사이트 이름 ${SERVICE_SERP.siteName}`, '구조화 데이터의 사이트 이름 · og:site_name']},
    {key: 'url', cells: ['주소', '대표 주소(canonical)']},
    {key: 'title', cells: ['제목', 'title — 화면 이름 | K-TechON']},
    {key: 'description', cells: ['설명', 'description — 목록의 화면별 설명']},
    {
        key: 'sitelinks',
        cells: ['하위 링크', '사이트맵 · 메뉴 링크를 보고 검색엔진이 자동으로 고릅니다. 직접 지정할 수 없습니다.'],
    },
] as const

// 태그별 역할 — title · description 은 화면 목록 표와 같아 뺐다.
const TAG_ROLE_COLUMNS = [
    {key: 'tag', header: '태그', align: 'start', rowHeader: true},
    {key: 'role', header: '역할', align: 'start', wrap: true},
] as const

const TAG_ROLE_ROWS = [
    {key: 'canonical', cells: ['canonical', '대표 주소 — 여러 주소로 열리는 화면을 이 주소 하나로 모음']},
    {key: 'og', cells: ['og:*', '공유 카드의 제목 · 설명 · 이미지 · 주소']},
    {key: 'twitter', cells: ['twitter:card', 'X(트위터)에서 큰 이미지 카드로 보이게 함']},
    {key: 'robots', cells: ['robots', '검색 비노출 화면에 noindex — 검색 수집 거부']},
    {
        key: 'format-detection',
        cells: [
            'format-detection',
            'iOS Safari 전화번호 · 주소 자동 링크 끔(하이드레이션 오류 방지) — 전화는 tel: 링크로',
        ],
    },
    {key: 'theme-color', cells: ['theme-color', '브라우저 상단 바 색 — 사이트 테마를 따름(app/layout.tsx 스크립트)']},
] as const

// 검색 비노출 화면 — 모두 수집 거부. 제목은 화면별, 설명은 사이트 기본 설명.
const HIDDEN_COLUMNS = [
    {key: 'group', header: '구분', align: 'start', rowHeader: true},
    {key: 'how', header: '처리', align: 'start', wrap: true},
    {key: 'title', header: '제목', align: 'start'},
] as const

const HIDDEN_ROWS = [
    {
        key: 'member',
        cells: [
            '로그인 후 화면',
            '로그인 후 · 회원 유형별 묶음(폴더) layout.tsx 에 한 번에 적용',
            '화면별(예: 내 정보 | K-TechON)',
        ],
    },
    {key: 'report', cells: ['리포트 화면', '리포트 묶음(폴더) layout.tsx 에 한 번에 적용', '화면별']},
    {key: 'login-end', cells: ['로그인 종료', '화면 metadata 에 NO_INDEX_METADATA', '로그인 종료 | K-TechON']},
    {key: 'full-menu', cells: ['전체메뉴', '화면 metadata 에 NO_INDEX_METADATA', '전체메뉴 | K-TechON']},
    {
        key: 'notice-popup',
        cells: ['메인 공지사항 팝업', '화면 metadata 에 NO_INDEX_METADATA', '메인 공지사항 팝업 | K-TechON'],
    },
    {
        key: 'not-found',
        cells: ['404 (없는 주소)', '서비스에서 app/not-found.tsx 로 연결(404 응답)', '404 에러 화면 | K-TechON'],
    },
    {key: 'server-error', cells: ['500 (서버 오류)', '서비스에서 error.tsx 로 연결', '500 에러 화면 | K-TechON']},
    {
        key: 'maintenance',
        cells: ['정기점검', '서비스에서 503(일시 중단) 응답 — 기존 검색 결과 유지', '정기점검 화면 | K-TechON'],
    },
] as const

// 만들어지는 파일 — 주소를 열면 Next.js 가 그때 만든다(저장소에 xml · txt 파일은 없다).
const FILE_COLUMNS = [
    {key: 'url', header: '주소', align: 'start', rowHeader: true},
    {key: 'source', header: '만드는 파일', align: 'start'},
    {key: 'role', header: '역할', align: 'start', wrap: true},
] as const

const FILE_ROWS = [
    {
        key: 'robots',
        cells: ['/robots.txt', <code key="source">src/app/robots.ts</code>, '수집 허용 범위 · 사이트맵 위치'],
    },
    {
        key: 'sitemap',
        cells: ['/sitemap.xml', <code key="source">src/app/sitemap.ts</code>, '검색 노출 화면 주소 목록'],
    },
    {
        key: 'manifest',
        cells: [
            '/manifest.webmanifest',
            <code key="source">src/app/manifest.ts</code>,
            '홈 화면에 추가할 때의 이름 · 아이콘',
        ],
    },
] as const

// 바꾸는 곳 — 하고 싶은 일 → 고칠 곳.
const TASK_COLUMNS = [
    {key: 'task', header: '하고 싶은 일', align: 'start', rowHeader: true},
    {key: 'where', header: '고칠 곳', align: 'start'},
] as const

const TASK_ROWS = [
    {
        key: 'site',
        cells: [
            '사이트 이름 · 설명 · 주소',
            <code key="where">site.ts — SITE_NAME · SITE_DESCRIPTION · SITE_URL</code>,
        ],
    },
    {key: 'suffix', cells: ['화면 제목 뒤 이름', <code key="where">site.ts — SITE_TITLE_SUFFIX</code>]},
    {key: 'description', cells: ['화면별 설명', <code key="where">page-descriptions.ts — PAGE_DESCRIPTIONS</code>]},
    {
        key: 'indexing',
        cells: ['사이트 전체 검색 노출 끄기', <code key="where">site.ts — SITE_ALLOW_INDEXING = false</code>],
    },
    {
        key: 'verification',
        cells: [
            '검색 엔진 소유 확인',
            <code key="where">site.ts — SITE_GOOGLE_VERIFICATION · SITE_NAVER_VERIFICATION</code>,
        ],
    },
    {
        key: 'organization',
        cells: ['검색 결과 기관 정보(구조화 데이터)', <code key="where">site.ts — SITE_ORGANIZATION</code>],
    },
    {
        key: 'sitemap',
        cells: [
            '사이트맵에 화면 넣기 · 빼기',
            <code key="where">site.ts — PUBLIC_SCREEN_PATHS(기업에만 있으면 CORP_ONLY_SCREEN_PATHS)</code>,
        ],
    },
    {
        key: 'no-index',
        cells: [
            '화면을 검색에서 빼기',
            <code key="where">그 화면(묶음이면 layout.tsx) metadata 에 NO_INDEX_METADATA</code>,
        ],
    },
    {
        key: 'page',
        cells: ['화면 제목 · 대표 주소', <code key="where">그 화면 page.tsx — createPageMetadata</code>],
    },
]

const SITE_CODE = `// src/constants/site.ts — 고칠 값은 이 파일에 모여 있다
export const SITE_URL = 'https://example.com'        // 실제 서비스 주소로 변경
export const SITE_NAME = 'K-TechON 개방형 기술평가 플랫폼'
export const SITE_SHORT_NAME = 'K-TechON'
export const SITE_DESCRIPTION = '…'                  // 80자 이내
export const SITE_TITLE_SUFFIX = SITE_SHORT_NAME     // 탭 제목 '가격정책 | K-TechON'
export const SITE_OG_IMAGE = '/og-image.png'          // 공유 이미지 — Open Graph 문서 참고
export const SITE_OG_IMAGE_ALT = SITE_NAME
export const SITE_ALLOW_INDEXING = true              // 운영 서버가 아닌 서버(개발 · 검수 등)는 false
export const SITE_GOOGLE_VERIFICATION = ''           // 빈 값이면 태그 없음
export const SITE_NAVER_VERIFICATION = ''

export const NO_INDEX_METADATA = {robots: {index: false, follow: false}}
const PUBLIC_SCREEN_PATHS = ['/home', '/notice/faq', …] // 사이트맵(/corp · /org 로 각각)
const CORP_ONLY_SCREEN_PATHS = ['/corp/home/technology-evaluation-model-selection'] // 기업에만 있는 화면

// 검색 결과 기관 정보(구조화 데이터) — 이름은 서비스명, 주소는 SITE_URL 을 따른다
export const SITE_ORGANIZATION = {
  name: 'K-TechON',
  alternateNames: ['KIBO', '기술보증기금', '기보'],
  logo: '/images/logo-kibo.svg',
}

// src/constants/page-descriptions.ts — 화면별 설명(기업 · 기관 공용 키)
export const PAGE_DESCRIPTIONS = {'/notice/faq': '…', …}`

// 화면 metadata 쓰는 법
const PAGE_CODE = `import {createPageMetadata} from '@/lib/page-metadata'
import {NO_INDEX_METADATA} from '@/constants/site'

// 로그인 없이 보는 화면 — path 가 대표 주소 · 공유 카드 주소가 되고, 설명은 page-descriptions.ts 에서 찾아 넣는다
export const metadata = createPageMetadata({title: '자주 묻는 질문', path: '/corp/notice/faq'})

// 설명 · 공유 이미지를 화면에서 직접(page-descriptions.ts 보다 먼저 쓰인다)
export const metadata = createPageMetadata({
  title: '기술평가 소개',
  path: '/corp/platform/technology-evaluation',
  description: '기술평가를 소개합니다.', // 80자 이내
  image: '/og-technology-evaluation.png', // public 기준, 1200×630
  imageAlt: '기술평가 소개 이미지',
})

// 로그인 후 화면 — 제목만(수집 거부는 묶음 layout.tsx 가 붙인다)
export const metadata = createPageMetadata({title: '내 정보'})

// 검색에서 뺄 화면
export const metadata = {...createPageMetadata({title: '로그인 종료'}), ...NO_INDEX_METADATA}`

const RULE_ITEMS = [
    <>
        화면 metadata 는 <code>createPageMetadata</code> 로 만듭니다.
        <br />
        <code>openGraph</code> · <code>robots</code> 를 직접 적으면 공유 이미지 · 수집 거부가 빠집니다.
    </>,
    <>
        <code>path</code> 는 검색에 노출할 화면(로그인 없이 보는 화면)에만 적습니다.
        <br />
        <code>path</code> 가 대표 주소(canonical) · 공유 카드 주소가 됩니다.
    </>,
    <>
        검색 노출 화면의 주소는 세 곳이 같아야 합니다.
        <br />
        <code>path</code> · 사이트맵 목록(<code>PUBLIC_SCREEN_PATHS</code>) · 설명 키(
        <code>page-descriptions.ts</code>)
        <br />
        어긋나면 <code>yarn check:seo</code>(<code>yarn verify</code> 포함)가 실패합니다.
    </>,
    <>
        검색에서 뺄 화면은 <code>NO_INDEX_METADATA</code> 를 넣고 사이트맵에서 뺍니다.
        <br />
        묶음(폴더) 전체면 그 묶음의 <code>layout.tsx</code> 에 한 번만 넣습니다.
    </>,
    <>
        설명은 80자 이내로 씁니다.
        <br />
        <code>description</code> → <code>page-descriptions.ts</code> → <code>SITE_DESCRIPTION</code> 순서로 쓰입니다.
    </>,
] as const

// 실제 서비스에 맞출 것 — 전달받은 코드의 주소 · 묶음을 실제 서비스에 맞춘다.
const SERVICE_COLUMNS = [
    {key: 'item', header: '항목', align: 'start', rowHeader: true},
    {key: 'now', header: '전달받은 코드', align: 'start', wrap: true},
    {key: 'todo', header: '실제 서비스에서', align: 'start', wrap: true},
] as const

const SERVICE_ROWS = [
    {key: 'url', cells: ['SITE_URL', '예시 주소(example.com)', '배포 전 실제 주소로 변경(서버별로 다르면 환경변수)']},
    {
        key: 'server',
        cells: [
            '운영 서버가 아닌 서버',
            '검색 수집 허용(SITE_ALLOW_INDEXING = true)',
            '개발 · 검수 서버 등은 false — robots.txt 가 Disallow: /(전체 수집 금지)',
        ],
    },
    {
        key: 'path',
        cells: [
            '화면 주소',
            '기업 /corp · 기관 /org 로 나눈 주소',
            '세 곳(path · 사이트맵 목록 · 설명 키)을 실제 주소로 함께 변경',
        ],
    },
    {
        key: 'duplicate',
        cells: [
            '기업 · 기관 같은 화면',
            '약관 · 정책 · 플랫폼 소개가 /corp · /org 두 주소',
            '주소 하나로 합침 — 대표 주소 · 사이트맵도 그 주소 하나',
        ],
    },
    {
        key: 'procedure',
        cells: [
            '검색에서 뺄 화면',
            '로그인 후 · 리포트 묶음은 layout.tsx, 로그인 종료 · 전체메뉴 · 공지 팝업은 화면에서 수집 거부',
            '폴더가 바뀌어도 로그인 후 · 상태 화면은 NO_INDEX_METADATA 유지',
        ],
    },
    {
        key: 'public-in-member',
        cells: [
            '로그인 후 묶음 안에 있지만 로그인 없이 보는 화면',
            '가격정책 — PUBLIC_IN_MEMBER_GROUP_METADATA 로 수집 거부를 풂',
            '로그인 전 묶음으로 옮기면 이 값 제거',
        ],
    },
    {
        key: 'preview',
        cells: [
            '에러 · 점검 화면',
            '404 · 500 · 점검 확인용 주소(수집 거부)',
            '확인용 주소 삭제 — 404 는 app/not-found.tsx, 500 은 error.tsx, 점검은 503 응답',
        ],
    },
    {
        key: 'detail',
        cells: [
            '공지사항 상세',
            '대표 주소 · 사이트맵 없음',
            'generateMetadata 로 글 제목 · 글 주소, sitemap.ts 에 글 목록 주소 추가',
        ],
    },
    {
        key: 'lastmod',
        cells: ['사이트맵 최종 수정일', '빌드 시각(배포마다 전부 갱신)', '실제 수정일(글 등록일 · 약관 시행일)'],
    },
    {
        key: 'register',
        cells: ['검색엔진 등록', '소유 확인 값 없음', '구글 · 네이버 소유 확인 값 입력, 배포 후 사이트맵 제출'],
    },
    {
        key: 'image',
        cells: ['로고 · 아이콘 · 공유 이미지', '현재 그림', '최종 그림이 나오면 같은 파일 이름으로 덮어쓰기'],
    },
] as const

const CHECK_ITEMS = [
    <>
        <code>yarn check:seo</code> — 주소 세 곳이 맞는지
    </>,
    <>페이지 소스 보기 — title · description · canonical · robots 태그</>,
    <>
        <code>/robots.txt</code> · <code>/sitemap.xml</code> 직접 열기
    </>,
    <>구조화 데이터 — 구글 리치 결과 테스트 · schema.org 검사기에 서비스 주소 넣기</>,
    <>배포 뒤 구글 서치 콘솔 · 네이버 서치어드바이저에 사이트맵 제출</>,
] as const

// 설명 안의 검색어를 굵게 — 실제 검색 결과처럼.
const highlightQuery = (text: string) =>
    text.split(SERVICE_SERP.siteName).flatMap((part, index) =>
        index === 0
            ? [part]
            : [
                  <strong key={index} className="text-foreground">
                      {SERVICE_SERP.siteName}
                  </strong>,
                  part,
              ],
    )

// 검색 결과 예시 — 구글 검색 결과 모양을 기존 토큰으로 그린 것(색은 화면 테마를 따른다).
const SerpPreview = () => (
    <figure className="flex flex-col gap-3">
        <figcaption className="typo-body-m-bold text-label-foreground">
            &quot;{SERVICE_SERP.siteName}&quot; 으로 검색했을 때 — 홈 화면 + 하위 링크
        </figcaption>
        <div className="border-border bg-card flex flex-col gap-2 rounded-md border p-6">
            <div className="flex items-center gap-3">
                <Image src={appIcon} alt="" className="size-icon-xl rounded-full bg-white p-1" />
                <div className="flex min-w-0 flex-col">
                    <p className="typo-body-m-medium text-foreground">{SERVICE_SERP.siteName}</p>
                    <p className="typo-caption-regular text-foreground-subtle">{SERVICE_SERP.breadcrumb}</p>
                </div>
            </div>
            <p className="typo-title-l-medium text-primary-strong">{SERVICE_SERP.title}</p>
            <p className="typo-body-m-regular text-foreground-subtle">{highlightQuery(SERVICE_SERP.description)}</p>
            <ul className="border-border flex flex-col border-t">
                {SERVICE_SERP.sitelinks.map((link) => (
                    <li key={link.path} className="border-border flex items-center justify-between gap-4 border-b py-3">
                        <div className="flex min-w-0 flex-col gap-1">
                            <p className="typo-body-l-medium text-foreground">{link.title}</p>
                            <p className="typo-body-m-regular text-foreground-subtle truncate">{link.description}</p>
                        </div>
                        <ChevronRight aria-hidden="true" className="size-icon-md text-foreground-subtle shrink-0" />
                    </li>
                ))}
            </ul>
            <p className="typo-body-m-regular text-foreground pt-2">{SERVICE_SERP.host} 검색결과 더보기 »</p>
        </div>
    </figure>
)

const MetadataGuidePage = () => (
    <GuidePageShell
        title="메타데이터 (SEO)"
        description="검색 결과 · 브라우저 탭에 보이는 제목 · 설명 · 대표 주소와 검색 수집 설정을 바꾸는 곳입니다."
        related={['/component-guide/open-graph']}
    >
        <GuideSection
            name="요약"
            description={
                <>
                    전달받은 코드의 서비스 값으로 그렸습니다. 표 · 예시는 코드에서 바로 읽어 옵니다.
                    <br />
                    공유 카드 이미지 · 규격은{' '}
                    <Link href="/component-guide/open-graph" className={LINK_CLASS}>
                        Open Graph
                    </Link>{' '}
                    문서에 있습니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="검색 결과 예시"
                    description={
                        <>
                            배포 후 검색엔진이 사이트를 다 읽었을 때 예상되는 구글 검색 결과입니다.
                            <br />
                            설명은 검색어에 따라 본문 일부로 바뀔 수 있고, 반영까지 며칠~몇 주 걸립니다.
                        </>
                    }
                >
                    <SerpPreview />
                    <Table
                        caption="검색 결과 각 부분의 출처"
                        columns={SERP_SOURCE_COLUMNS}
                        rows={SERP_SOURCE_ROWS}
                        size="md"
                    />
                </GuideSubBlock>
                <GuideSubBlock title="사이트 공통 값" description="모든 화면이 함께 쓰는 값입니다.">
                    <Table caption="사이트 공통 값" columns={VALUE_COLUMNS} rows={SERVICE_SITE_ROWS} size="md" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="규칙">
            <GuideBulletList items={RULE_ITEMS} />
        </GuideSection>

        <GuideSection name="목록" description="화면 목록과, 위 값으로 자동으로 만들어지는 태그 · 파일입니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="검색 노출 화면"
                    description={
                        <>
                            로그인 없이 보는 화면입니다. 설명이 없으면 사이트 기본 설명이 들어갑니다.
                            <br />
                            가격정책은 로그인 후 묶음에 있지만 로그인 없이 보는 화면이라 노출합니다(
                            <code>PUBLIC_IN_MEMBER_GROUP_METADATA</code>).
                        </>
                    }
                >
                    <Table
                        caption="검색 노출 화면의 제목 · 설명"
                        columns={SCREEN_COLUMNS}
                        rows={SERVICE_SCREEN_ROWS}
                        size="md"
                    />
                </GuideSubBlock>

                <GuideSubBlock
                    title="검색 비노출 화면"
                    description={
                        <>
                            모두 수집 거부입니다. 제목은 화면별, 설명은 사이트 기본 설명입니다.
                            <br />
                            에러 · 점검 화면은 확인용 주소로 들어 있습니다. 서비스 연결은 &apos;바꾸는 법&apos;을
                            봅니다.
                        </>
                    }
                >
                    <Table caption="검색 비노출 화면" columns={HIDDEN_COLUMNS} rows={HIDDEN_ROWS} size="md" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="화면 태그"
                    description={
                        <>
                            화면 제목 · 주소만 정하면 아래 태그가 만들어집니다.
                            <br />
                            모든 화면에 언어(lang=&quot;ko&quot;) · 파비콘 · 홈 화면 아이콘도 들어갑니다.
                        </>
                    }
                >
                    <CodeBlock code={SERVICE_PUBLIC_TAGS} language="html" copyLabel="복사" />
                    <CodeBlock code={SERVICE_MEMBER_TAGS} language="html" copyLabel="복사" />
                    <Table caption="태그별 역할" columns={TAG_ROLE_COLUMNS} rows={TAG_ROLE_ROWS} size="md" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="만들어지는 파일"
                    description={
                        <>
                            주소를 열 때 Next.js 가 만듭니다. 저장소에 xml · txt 파일은 없습니다.
                            <br />
                            <code>SITE_ALLOW_INDEXING = false</code> 면 robots.txt 는 전체 수집 금지, 사이트맵은 빈
                            목록입니다.
                        </>
                    }
                >
                    <Table caption="자동으로 만들어지는 파일" columns={FILE_COLUMNS} rows={FILE_ROWS} size="md" />
                    <CodeBlock code={`# /robots.txt\n${SERVICE_ROBOTS_TXT}`} language="text" copyLabel="복사" />
                    <CodeBlock
                        code={`<!-- /sitemap.xml -->\n${SERVICE_SITEMAP_SAMPLE}`}
                        language="html"
                        copyLabel="복사"
                    />
                </GuideSubBlock>

                <GuideSubBlock
                    title="구조화 데이터"
                    description={
                        <>
                            운영 기관 · 사이트 이름을 schema.org 형식으로 검색엔진에 알립니다.
                            <br />
                            모든 화면 <code>&lt;body&gt;</code> 에 한 번 들어갑니다. 검색 수집 허용일 때만 넣습니다.
                        </>
                    }
                >
                    <CodeBlock
                        code={`// 구조화 데이터(JSON-LD)\n${SERVICE_STRUCTURED_DATA}`}
                        language="json"
                        copyLabel="복사"
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="바꾸는 법" description="고칠 값은 대부분 src/constants/site.ts 한 곳에 있습니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock title="바꾸는 곳">
                    <Table caption="하고 싶은 일별로 고칠 곳" columns={TASK_COLUMNS} rows={TASK_ROWS} size="md" />
                    <CodeBlock code={SITE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock title="화면 metadata 쓰는 법">
                    <CodeBlock code={PAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="실제 서비스에 맞출 것"
                    description={
                        <>
                            전달받은 코드를 실제 서비스에 연결할 때 바꿉니다.
                            <br />
                            코드에서는 <code>[프론트엔드 연동]</code> 주석으로 찾습니다.
                        </>
                    }
                >
                    <Table
                        caption="실제 서비스 연결 시 바꿀 것"
                        columns={SERVICE_COLUMNS}
                        rows={SERVICE_ROWS}
                        size="md"
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="바꾼 뒤 확인">
            <GuideBulletList items={CHECK_ITEMS} />
        </GuideSection>
    </GuidePageShell>
)

export default MetadataGuidePage
