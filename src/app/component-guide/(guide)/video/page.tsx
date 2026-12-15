// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import {statSync} from 'node:fs'
import path from 'node:path'
import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList, GuideStepList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Table} from '@/components/custom/table'
import heroMainPoster from '@public/images/main/hero-main-poster.webp'

export const metadata: Metadata = {title: '영상 (Video)'}

// 서비스 화면이 쓰는 public/videos 의 영상을 정리한다. 영상을 추가 · 교체 · 삭제하면 아래 LIST_ROWS 를 함께 고친다.
// 해상도 · 비트레이트 · 길이는 영상 파일을 읽을 수 없어 손으로 적는다(ffprobe 로 확인). 용량은 빌드 때 실제 파일을 읽는다.

const BYTES_PER_MB = 1024 * 1024
const getFileSize = (file: string) =>
    `${(statSync(path.join(process.cwd(), 'public', file)).size / BYTES_PER_MB).toFixed(1)}MB`

const LINK_CLASS =
    'text-primary-strong focus-visible:ring-ring outline-ring rounded underline underline-offset-4 focus:outline-none focus-visible:ring-2'

const VIDEO_FILE = {
    pc: '/videos/main/hero-main.mp4',
    mobile: '/videos/main/hero-main-m.mp4',
} as const

// 목록 — 서비스 화면이 쓰는 영상.
const LIST_COLUMNS = [
    {key: 'file', header: '파일', align: 'start', rowHeader: true},
    {key: 'spec', header: '사양', align: 'start', wrap: true},
    {key: 'size', header: '용량', align: 'end'},
    {key: 'use', header: '쓰는 곳', align: 'start', wrap: true},
] as const

const LIST_ROWS = [
    {
        key: 'pc',
        cells: [
            <code key="file">public{VIDEO_FILE.pc}</code>,
            '1920×1080 · 24fps · 16.5초 · 4.2Mbps · 소리 없음',
            getFileSize(VIDEO_FILE.pc),
            '메인 홈 첫 화면(768 이상)',
        ],
    },
    {
        key: 'mobile',
        cells: [
            <code key="file">public{VIDEO_FILE.mobile}</code>,
            '1280×720 · 24fps · 16.5초 · 1.7Mbps · 소리 없음',
            getFileSize(VIDEO_FILE.mobile),
            '메인 홈 첫 화면(767 이하)',
        ],
    },
] as const

// 규칙 — 새 영상을 넣을 때 맞출 것.
const RULE_COLUMNS = [
    {key: 'rule', header: '항목', align: 'start', rowHeader: true},
    {key: 'note', header: '규칙', align: 'start', wrap: true},
] as const

const RULE_ROWS = [
    {key: 'where', cells: ['위치 · 이름', 'public/videos/<묶음>/ · kebab-case · 모바일용은 끝에 -m']},
    {
        key: 'format',
        cells: ['형식', 'mp4(H.264) · 소리 트랙 없음 · 색 형식 yuv420p · 재생 정보(moov)를 파일 앞에(+faststart)'],
    },
    {key: 'resolution', cells: ['해상도', 'PC 1920×1080 · 모바일 1280×720. 화면 전체 배경도 1080 을 넘기지 않기']},
    {
        key: 'keyframe',
        cells: ['키프레임', '스크롤로 구간을 옮기는 영상은 0.5초마다(끊김 없이 이동) · 그냥 반복하는 영상은 1~2초마다'],
    },
    {
        key: 'source',
        cells: [
            'PC · 모바일',
            '모바일 source(media=MOBILE_MEDIA_QUERY, constants/media-query)를 먼저, PC 영상을 마지막에 — 브라우저가 한 개만 받습니다',
        ],
    },
    {
        key: 'release',
        cells: [
            '모바일 메모리',
            '메인 홈 영상은 모바일에서 무대를 한 화면 넘게 지나면 source 를 빼 내려놓고, 돌아오면 다시 받습니다',
        ],
    },
    {key: 'poster', cells: ['대체 그림', 'poster 에 첫 장면 그림 · 영상을 못 불러오면 영상을 숨겨 그림이 보이게']},
    {
        key: 'motion',
        cells: ['동작 줄이기', '설정이 켜져 있으면 자동 재생하지 않고 미리 받지도 않기(preload="none") [6.3.1]'],
    },
    {
        key: 'a11y',
        cells: [
            '접근성',
            <span key="note">
                소리 없는 꾸밈 영상은 감싼 영역에 <code>aria-hidden</code>, 영상에 <code>tabIndex=-1</code>.
                <br />
                메인 홈 영상의 정지 버튼 생략은{' '}
                <Link href="/component-guide/accessibility-exceptions" className={LINK_CLASS}>
                    접근성 검사 예외사항
                </Link>
                (고객사 요청)에 기록되어 있습니다.
            </span>,
        ],
    },
] as const

const USAGE_CODE = `import heroPoster from '@public/images/main/hero-main-poster.webp'
import {MOBILE_MEDIA_QUERY} from '@/constants/media-query'

<video
    className="size-full object-cover"
    autoPlay={isMotion}
    muted
    loop
    playsInline
    // 동작 줄이기면 재생하지 않으므로 영상을 미리 받지 않는다(첫 장면 그림만).
    preload={isMotion ? 'auto' : 'none'}
    poster={heroPoster.src}
    tabIndex={-1}
>
    {/* 모바일 영상을 먼저 — 브라우저는 media 가 맞는 첫 source 하나만 받는다. */}
    <source src="/videos/main/hero-main-m.mp4" type="video/mp4" media={MOBILE_MEDIA_QUERY} />
    {/* 마지막 source 의 error = 고를 수 있는 영상을 모두 못 불러옴 → 영상을 숨겨 대체 그림을 보인다. */}
    <source src="/videos/main/hero-main.mp4" type="video/mp4" onError={handleVideoError} />
</video>`

const CHANGE_STEPS = [
    {
        command: 'ffmpeg',
        description: '원본 영상에서 PC · 모바일 파일을 만듭니다(아래 명령).',
    },
    {
        command: 'public/videos/main/',
        description:
            '같은 이름으로 덮어씁니다. 이름을 바꾸면 content/main/main-home.ts 의 video.src · mobileSrc 도 고칩니다.',
    },
    {
        command: 'video.clips',
        description: '길이나 장면 순서가 바뀌면 content/main/main-home.ts 의 서비스별 구간(초)을 맞춥니다.',
    },
    {
        command: 'hero-main-poster.webp',
        description: '첫 장면이 바뀌면 public/images/main/ 의 대체 그림도 새 첫 장면(1920×1080)으로 바꿉니다.',
    },
] as const

const CHECK_ITEMS = [
    <>
        <code>ffprobe</code> 로 해상도 · 비트레이트 · 길이를 보고 위 목록의 사양을 고칩니다. 용량은 자동으로 읽습니다.
    </>,
    <>
        개발자 도구 네트워크 탭에서 767px 이하일 때 <code>-m</code> 파일 하나만 받는지 봅니다.
    </>,
    <>운영체제의 동작 줄이기를 켜면 영상을 받지 않고 대체 그림만 보이는지 봅니다.</>,
    <>메인 홈을 스크롤해 서비스별 구간이 끊김 없이 옮겨지는지 봅니다.</>,
] as const

// 인코딩 — 원본 영상에서 PC · 모바일 파일을 만든다(ffmpeg). -g 12 = 24fps 에서 0.5초마다 키프레임.
// 비트레이트는 지금 파일(PC 4.2 · 모바일 1.7Mbps)과 비슷한 값이다.
const ENCODE_CODE = `# PC (1920×1080)
ffmpeg -i source.mov -an -c:v libx264 -profile:v high -pix_fmt yuv420p \\
  -vf scale=1920:-2 -r 24 -g 12 -b:v 4M -maxrate 5M -bufsize 8M -movflags +faststart hero-main.mp4

# 모바일 (1280×720)
ffmpeg -i source.mov -an -c:v libx264 -profile:v high -pix_fmt yuv420p \\
  -vf scale=1280:-2 -r 24 -g 12 -b:v 1.6M -maxrate 2M -bufsize 3M -movflags +faststart hero-main-m.mp4

# 확인 — 해상도 · 비트레이트 · 길이
ffprobe -v error -show_entries format=duration,bit_rate:stream=width,height,pix_fmt -of default=nw=1 hero-main.mp4`

const VideoGuidePage = () => (
    <GuidePageShell
        title="영상 (Video)"
        description="서비스 화면의 꾸밈 영상과 파일 규격입니다. 첫 장면 그림(poster)은 이미지 문서에서 봅니다."
        related={['/component-guide/image', '/component-guide/accessibility-exceptions']}
    >
        <GuideSection
            name="요약"
            description={
                <>
                    메인 홈 첫 화면 배경 영상 하나를 PC · 모바일 두 파일로 둡니다.
                    <br />
                    브라우저는 화면 폭에 맞는 한 개만 받습니다.
                </>
            }
        >
            <GuideSubBlock title="미리보기 (PC 영상)">
                {/* 가이드 미리보기 — 누를 때만 받는다(preload none). 소리 없는 꾸밈 영상이라 자막 트랙이 없다. */}
                <video
                    className="border-subtle-3 aspect-video h-auto w-full max-w-xl rounded-sm border"
                    controls
                    muted
                    loop
                    playsInline
                    preload="none"
                    poster={heroMainPoster.src}
                    aria-label="메인 홈 첫 화면 꾸밈 영상 미리보기"
                >
                    <source src={VIDEO_FILE.pc} type="video/mp4" />
                </video>
            </GuideSubBlock>
        </GuideSection>

        <GuideSection name="규칙" description="새 영상을 넣을 때 맞춥니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock title="파일 · 재생">
                    <Table caption="영상 규칙" columns={RULE_COLUMNS} rows={RULE_ROWS} size="md" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="코드"
                    description={
                        <>
                            custom/main-home-hero.tsx 와 같은 코드입니다.
                            <br />
                            경로 · 구간은 content/main/main-home.ts 에 있습니다.
                        </>
                    }
                >
                    <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="목록">
            <Table caption="영상 목록" columns={LIST_COLUMNS} rows={LIST_ROWS} size="md" />
        </GuideSection>

        <GuideSection
            name="바꾸는 법"
            description={
                <>
                    영상은 next/image 처럼 자동으로 줄여 주지 않아 파일 그대로 나갑니다.
                    <br />
                    아래 값으로 만들어 넣습니다.
                </>
            }
        >
            <GuideStepList steps={CHANGE_STEPS} />
            <CodeBlock code={ENCODE_CODE} language="bash" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="바꾼 뒤 확인">
            <GuideBulletList items={CHECK_ITEMS} />
        </GuideSection>
    </GuidePageShell>
)

export default VideoGuidePage
