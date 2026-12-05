import {cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {basename, resolve} from 'node:path'
import process from 'node:process'

const outputArgument = process.argv[2]

if (!outputArgument) {
    throw new Error('사용법: node scripts/build-frontend-handoff.mjs <output-directory>')
}

const repositoryRoot = process.cwd()
const outputDirectory = resolve(outputArgument)

if (outputDirectory === repositoryRoot || basename(outputDirectory) !== 'frontend-handoff') {
    throw new Error('출력 경로는 현재 저장소 밖의 frontend-handoff 디렉터리여야 합니다.')
}

const copy = (source, destination = source) => {
    const sourcePath = resolve(repositoryRoot, source)
    if (!existsSync(sourcePath)) return
    cpSync(sourcePath, resolve(outputDirectory, destination), {recursive: true})
}

const copyRequiredHandoffAsset = (source, destination) => {
    const sourcePath = resolve(repositoryRoot, source)
    if (!existsSync(sourcePath)) {
        throw new Error(`handoff 전용 파일이 없습니다: ${source}`)
    }
    cpSync(sourcePath, resolve(outputDirectory, destination), {recursive: true})
}

rmSync(outputDirectory, {recursive: true, force: true})
mkdirSync(outputDirectory, {recursive: true})

for (const path of [
    '.gitignore',
    'components.json',
    'next.config.ts',
    'postcss.config.mjs',
    'public',
    'scripts/build-tokens.mjs',
    'scripts/check-seo-paths.mjs',
    'src',
    'THIRD_PARTY_LICENSES.md',
    'tokens.json',
    'tsconfig.json',
    'vendor',
    'yarn.lock',
]) {
    copy(path)
}

// 전달본은 검사 결과만 제공하며 로컬 검사 실행·소스 지문 계산은 포함하지 않습니다.
const handoffNextConfigPath = resolve(outputDirectory, 'next.config.ts')
const handoffNextConfig = readFileSync(handoffNextConfigPath, 'utf8')
    .replace("import {accessibilitySourceHash} from './scripts/accessibility-source.mjs'\n", '')
    .replace(
        'NEXT_PUBLIC_ACCESSIBILITY_SOURCE: accessibilitySourceHash(),',
        "NEXT_PUBLIC_ACCESSIBILITY_HANDOFF: 'true',",
    )
writeFileSync(handoffNextConfigPath, handoffNextConfig)

for (const path of ['src/.DS_Store', 'src/app/.DS_Store']) {
    rmSync(resolve(outputDirectory, path), {force: true})
}

// 퍼블리싱 인덱스의 open-screen 경유(Safari 인쇄 시 탭 종료 방지)는 원본 저장소 전용이라 전달하지 않는다.
// 경유 주소와 상수 파일을 지우고, 인덱스의 링크를 화면 주소로 되돌린다.
// 되돌릴 자리를 찾지 못하면 멈춘다 — 조용히 지나가면 지운 파일을 가리키는 코드가 전달본에 남는다.
const replaceRequired = (source, pattern, replacement, label) => {
    const replaced = source.replace(pattern, replacement)
    if (replaced === source) {
        throw new Error(`handoff 에서 되돌릴 자리를 찾지 못했습니다: ${label}`)
    }
    return replaced
}

rmSync(resolve(outputDirectory, 'src/app/component-guide/open-screen'), {recursive: true, force: true})
rmSync(resolve(outputDirectory, 'src/constants/screen-open.ts'), {force: true})

const handoffPublishingIndexPath = resolve(outputDirectory, 'src/components/custom/publishing-index.tsx')
const handoffPublishingIndex = replaceRequired(
    replaceRequired(
        readFileSync(handoffPublishingIndexPath, 'utf8'),
        "import {toScreenOpenHref} from '@/constants/screen-open'\n",
        '',
        'screen-open import',
    ),
    /\n[ \t]*\/\/ \[원본 전용\][^\n]*\n([ \t]*)href=\{toScreenOpenHref\(registeredScreen\.path\)\}\n[ \t]*prefetch=\{false\}\n/,
    '\n$1href={registeredScreen.path}\n',
    'open-screen 경유 링크',
)
if (handoffPublishingIndex.includes('toScreenOpenHref')) {
    throw new Error('handoff 의 퍼블리싱 인덱스에 open-screen 경유 코드가 남아 있습니다.')
}
writeFileSync(handoffPublishingIndexPath, handoffPublishingIndex)

// K-BIGx PDF 템플릿 단독 HTML 은 원본 저장소의 생성기(scripts/kbigx-report-template/ · yarn kbigx-template)로 만든다.
// 생성기는 전달하지 않으므로, 전달본에 남는 "다시 만드는 법" 안내를 "원본 저장소에서 만들어 전달" 안내로 바꾼다.
// 바꿀 자리를 찾지 못하면 멈춘다 — 전달본에 없는 명령을 안내하는 문구가 조용히 남지 않게 한다.
const KBIGX_TEMPLATE_ORIGIN = '원본 퍼블리싱 저장소에서 만들어 전달하는 결과물'
const rewriteHandoffFile = (path, replacements) => {
    const filePath = resolve(outputDirectory, path)
    const rewritten = replacements.reduce(
        (source, [pattern, replacement, label]) => replaceRequired(source, pattern, replacement, label),
        readFileSync(filePath, 'utf8'),
    )
    if (/kbigx-template|scripts\/kbigx-report-template/.test(rewritten)) {
        throw new Error(`handoff 에 원본 전용 생성기 안내가 남아 있습니다: ${path}`)
    }
    writeFileSync(filePath, rewritten)
}

rewriteHandoffFile('src/app/downloads/kbigx-report-template.html/route.ts', [
    ['(yarn kbigx-template 로 생성)', `(${KBIGX_TEMPLATE_ORIGIN})`, '다운로드 주소 주석'],
])
rewriteHandoffFile('src/app/component-guide/(guide)/kbigx-pdf-template/page.tsx', [
    [/\n\/\/ \[원본 전용\][^\n]*/, '', '원본 전용 표식 주석'],
    [
        /('다시 만들기',\s*)"[^"]*"/,
        `$1"${KBIGX_TEMPLATE_ORIGIN}입니다. 'bigx pdf template' 배지가 붙은 컴포넌트 · kbigx-print-* 파일 · K-BIGx 목업을 바꿔도 이 HTML 은 저절로 바뀌지 않으므로, 인쇄 템플릿을 바꿀 때는 원본 저장소에 새 HTML 을 요청합니다."`,
        '다시 만들기 칸',
    ],
    [
        /('고치는 곳',\s*)'[^']*'/,
        "$1'결과 파일은 손으로 고치지 않습니다. 파일 맨 위 안내 주석과 화면 코드는 원본 저장소의 생성기에서 고칩니다.'",
        '고치는 곳 칸',
    ],
    [
        /const STANDALONE_CODE = `[^`]*`/,
        'const STANDALONE_CODE = `# 이 HTML 은 원본 퍼블리싱 저장소에서 만들어 전달합니다 — 전달본에서는 다시 만들지 않습니다.\n# 받는 곳: 퍼블리싱 인덱스 › 마이페이지 › K-BIGx 보고서 이력 › [보고서 템플릿 다운로드]\n# 파일 위치: templates/kbigx-report-template.html (손으로 고치지 않음)`',
        '다시 만드는 법 코드',
    ],
])
rewriteHandoffFile('src/constants/publishing-guide.ts', [
    [
        '고치면 PDF 템플릿을 함께 확인하고 yarn kbigx-template 로 단독 HTML 도 다시 만듭니다.',
        '고치면 PDF 템플릿을 함께 확인합니다. 단독 HTML 은 원본 저장소에서 다시 만들어 전달합니다.',
        'PDF 템플릿 배지 설명',
    ],
])

// K-BIGx 보고서 PDF 템플릿(단독 HTML) — 백엔드가 데이터를 넣어 PDF 를 대량 생성할 때 쓰는 전달물이다.
// 빠진 채 전달되지 않도록 없으면 멈춘다.
copyRequiredHandoffAsset('templates/kbigx-report-template.html', 'templates/kbigx-report-template.html')

// 사이트 설정은 src/constants/site.ts 한 파일이다. 퍼블리싱 가이드 값 구간만 handoff/site.ts 의 실제 서비스 값으로 바꾸고,
// 검색 노출(SEO) 목록 · 외부 링크는 원본 그대로 전달한다. 퍼블리싱 값(검색 수집 금지)이 남으면 멈춘다.
rewriteHandoffFile('src/constants/site.ts', [
    [
        /\/\/ \[퍼블리싱 전용 시작\][\s\S]*?\/\/ \[퍼블리싱 전용 끝\]\n/,
        readFileSync(resolve(repositoryRoot, 'handoff/site.ts'), 'utf8'),
        '사이트 설정의 퍼블리싱 전용 구간',
    ],
])
if (
    /퍼블리싱 전용|SITE_ALLOW_INDEXING = false|kibo-ktop\.vercel\.app/.test(
        readFileSync(resolve(outputDirectory, 'src/constants/site.ts'), 'utf8'),
    )
) {
    throw new Error('handoff 의 src/constants/site.ts 에 퍼블리싱 가이드 사이트 값이 남아 있습니다.')
}

// handoff는 사이트 설정을 constants/site.ts에서 관리하므로 환경변수 예시 파일을 전달하지 않는다.
const publishingIndexPath = resolve(outputDirectory, 'src/content/publishing-guide/publishing-index.json')
const publishingIndex = JSON.parse(readFileSync(publishingIndexPath, 'utf8'))
publishingIndex.assetVersions = publishingIndex.assetVersions.filter((asset) => asset.name !== '.env.example')
writeFileSync(publishingIndexPath, `${JSON.stringify(publishingIndex, null, 4)}\n`)

const assetVersionsPath = resolve(outputDirectory, 'src/content/publishing-guide/asset-versions.generated.json')
const assetVersions = JSON.parse(readFileSync(assetVersionsPath, 'utf8'))
assetVersions.assets = assetVersions.assets.filter((asset) => asset.name !== '.env.example')
writeFileSync(assetVersionsPath, `${JSON.stringify(assetVersions, null, 4)}\n`)

// 원본 public/og-image.png 는 퍼블리싱 가이드 사이트의 공유 이미지라 전달하지 않는다.
// 서비스 공유 이미지(public/images/og/service-og-image.png)를 public/og-image.png 로 넣는다 — Open Graph 가이드 예시와 같은 파일이다.
rmSync(resolve(outputDirectory, 'public/og-image.png'), {force: true})
copyRequiredHandoffAsset('public/images/og/service-og-image.png', 'public/og-image.png')

// 전달본에서는 public/og-image.png 한 장만 남긴다 — 원본 위치(public/images/og/)는 지우고,
// Open Graph 가이드는 src/constants/site.ts 값과 SITE_OG_IMAGE 를 그대로 보여 주게 바꾼다.
// 이미지 가이드의 원본 위치 항목도 뺀다. 원본 전용 경로가 남으면 멈춘다 — 개발자가 없는 파일을 찾지 않게 한다.
rmSync(resolve(outputDirectory, 'public/images/og'), {recursive: true, force: true})
rewriteHandoffFile('src/app/component-guide/(guide)/open-graph/page.tsx', [
    [
        /\/\/ \[원본 전용 시작\][\s\S]*?\/\/ \[원본 전용 끝\]\n/,
        "import {\n    SITE_DESCRIPTION,\n    SITE_NAME,\n    SITE_OG_IMAGE,\n    SITE_OG_IMAGE_ALT,\n    SITE_TITLE_SUFFIX,\n    SITE_URL,\n} from '@/constants/site'\nconst OG_IMAGE_SRC = SITE_OG_IMAGE\n",
        'Open Graph 가이드 원본 전용 구간',
    ],
])
// 메타데이터 가이드의 "실제 서비스에 보이는 값" 도 전달본에서는 src/constants/site.ts(=서비스 값)를 읽는다.
rewriteHandoffFile('src/app/component-guide/(guide)/metadata/service-metadata.ts', [
    [/\/\/ \[원본 전용 시작\][\s\S]*?\/\/ \[원본 전용 끝\]\n/, '', '메타데이터 가이드 원본 전용 구간'],
    [
        "import {SITE_ORGANIZATION, SITEMAP_PATHS} from '@/constants/site'\n",
        "import {\n    SITE_ALLOW_INDEXING,\n    SITE_DESCRIPTION,\n    SITE_NAME,\n    SITE_OG_IMAGE,\n    SITE_OG_IMAGE_ALT,\n    SITE_ORGANIZATION,\n    SITE_SHORT_NAME,\n    SITE_TITLE_SUFFIX,\n    SITE_URL,\n    SITEMAP_PATHS,\n} from '@/constants/site'\n",
        '메타데이터 가이드 사이트 값 import',
    ],
])
rewriteHandoffFile('src/app/component-guide/(guide)/image/page.tsx', [
    [/\n[ \t]*\{\n[ \t]*key: 'service-og',[\s\S]*?\n[ \t]*\},/, '', '이미지 가이드 서비스 공유 이미지 원본 항목'],
])
for (const path of [
    'src/app/component-guide/(guide)/open-graph/page.tsx',
    'src/app/component-guide/(guide)/image/page.tsx',
    'src/app/component-guide/(guide)/metadata/service-metadata.ts',
]) {
    if (/service-og-image|handoff\/site|원본 전용/.test(readFileSync(resolve(outputDirectory, path), 'utf8'))) {
        throw new Error(`handoff 에 서비스 공유 이미지의 원본 전용 경로가 남아 있습니다: ${path}`)
    }
}

// 전달본은 생성된 tokens.css를 초기 결과물로 커밋하고, tokens.json 수정 시 같은 스크립트로 갱신한다.
const handoffGitignorePath = resolve(outputDirectory, '.gitignore')
const handoffGitignore = readFileSync(handoffGitignorePath, 'utf8')
    .split('\n')
    .filter((line) => !['/src/app/tokens.css', '!.env.example'].includes(line.trim()))
    .join('\n')
writeFileSync(handoffGitignorePath, handoffGitignore)

// 원본 배포의 인덱스 화면은 전달본에서도 유지하되, 서비스가 사용할 루트 경로는 비워 둔다.
const publishingGuideDirectory = resolve(outputDirectory, 'src/app/publishing-guide')
mkdirSync(publishingGuideDirectory, {recursive: true})
cpSync(resolve(outputDirectory, 'src/app/page.tsx'), resolve(publishingGuideDirectory, 'page.tsx'))
writeFileSync(
    resolve(outputDirectory, 'src/app/page.tsx'),
    `import Link from 'next/link'
import {NO_INDEX_METADATA} from '@/constants/site'

// 임시 시작 화면이라 검색 수집을 거부한다. 서비스 메인 화면으로 바꿀 때 이 metadata 도 함께 지운다.
export const metadata = NO_INDEX_METADATA

const Home = () => (
    <main className="bg-background text-foreground flex min-h-screen items-center justify-center px-6 py-16">
        <div className="flex max-w-xl flex-col items-center gap-4 text-center">
            <h1 className="typo-display-s-bold">프론트엔드 프로젝트</h1>
            <p className="typo-body-l-regular text-muted-foreground">
                이 페이지를 서비스의 메인 화면으로 교체하세요. 전달된 퍼블리싱 현황과 컴포넌트 가이드는 아래
                링크에서 확인할 수 있습니다.
            </p>
            <Link
                href="/publishing-guide"
                className="bg-primary text-primary-foreground typo-body-l-medium focus-visible:ring-ring rounded-md px-4 py-2 hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none"
            >
                퍼블리싱 인덱스 보기
            </Link>
        </div>
    </main>
)

export default Home
`,
)

const sourcePackage = JSON.parse(readFileSync(resolve(repositoryRoot, 'package.json'), 'utf8'))
const releaseMetadata = JSON.parse(
    readFileSync(resolve(repositoryRoot, 'src/content/publishing-guide/asset-versions.generated.json'), 'utf8'),
)
const releaseVersion = String(releaseMetadata.version).replace(/^v/, '')
const handoffPackage = {
    name: `${sourcePackage.name}-frontend-handoff`,
    version: releaseVersion,
    private: true,
    packageManager: sourcePackage.packageManager,
    scripts: {
        tokens: 'node scripts/build-tokens.mjs',
        predev: 'yarn tokens',
        prebuild: 'yarn tokens',
        dev: 'next dev',
        build: 'next build',
        start: 'next start',
        typecheck: 'next typegen && tsc --noEmit',
        'check:seo': 'node scripts/check-seo-paths.mjs',
    },
    dependencies: sourcePackage.dependencies,
    devDependencies: Object.fromEntries(
        [
            '@tailwindcss/postcss',
            '@types/node',
            '@types/react',
            '@types/react-dom',
            '@types/wordcloud',
            'tailwindcss',
            'typescript',
        ].map((name) => [name, sourcePackage.devDependencies[name]]),
    ),
}

writeFileSync(resolve(outputDirectory, 'package.json'), `${JSON.stringify(handoffPackage, null, 4)}\n`)

const sourceCommit = process.env.HANDOFF_SOURCE_COMMIT ?? 'local'
const sourceBranch = process.env.HANDOFF_SOURCE_BRANCH ?? 'local'
const generatedAt = process.env.HANDOFF_GENERATED_AT ?? new Date().toISOString()
const previousReadmePath = process.env.HANDOFF_PREVIOUS_README

const stripCodeSpan = (value) => value.trim().replace(/^`(.*)`$/, '$1')

const parseHistoryRow = (line) => {
    const cells = line
        .trim()
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((cell) => stripCodeSpan(cell.replaceAll('\\|', '|')))

    if (
        cells.length !== 4 ||
        cells.some((cell) => cell.length === 0) ||
        cells[0] === '버전' ||
        /^[-:]+$/.test(cells[0])
    ) {
        return undefined
    }

    return {
        version: cells[0],
        sourceBranch: cells[1],
        sourceCommit: cells[2],
        generatedAt: cells[3],
    }
}

const parsePreviousHistory = (readme) => {
    const historyHeading = readme.indexOf('## 버전 이력')
    const historySection = historyHeading === -1 ? '' : readme.slice(historyHeading)
    const history = historySection
        .split('\n')
        .map((line) => (line.startsWith('|') ? parseHistoryRow(line) : undefined))
        .filter((record) => record && record.version !== '버전')

    const legacyVersion = readme.match(/^- 전달 버전:\s*(.+)$/m)?.[1]
    if (!legacyVersion) return history

    const legacyRecord = {
        version: legacyVersion.trim(),
        sourceBranch: readme.match(/^- 원본 브랜치:\s*(.+)$/m)?.[1]?.trim() ?? '-',
        sourceCommit: readme.match(/^- 원본 커밋:\s*(.+)$/m)?.[1]?.trim() ?? '-',
        generatedAt: readme.match(/^- 생성 시각:\s*(.+)$/m)?.[1]?.trim() ?? '-',
    }

    return [legacyRecord, ...history]
}

const previousHistory =
    previousReadmePath && existsSync(previousReadmePath)
        ? parsePreviousHistory(readFileSync(previousReadmePath, 'utf8'))
        : []
const currentHistoryRecord = {
    version: `v${releaseVersion}`,
    sourceBranch,
    sourceCommit,
    generatedAt,
}
const versionHistory = [currentHistoryRecord, ...previousHistory].filter(
    (record, index, records) => records.findIndex((candidate) => candidate.version === record.version) === index,
)

const formatTableCell = (value) => String(value).replaceAll('|', '\\|').replaceAll('\n', ' ')
const formatHistoryRow = ({version, sourceBranch: branch, sourceCommit: commit, generatedAt: time}) =>
    `| ${formatTableCell(version)} | ${formatTableCell(branch)} | ${formatTableCell(`\`${commit}\``)} | ${formatTableCell(time)} |`
const versionHistoryTable = [
    '| 버전 | 원본 브랜치 | 원본 커밋 | 생성 시각 |',
    '| --- | --- | --- | --- |',
    ...versionHistory.map(formatHistoryRow),
].join('\n')

writeFileSync(
    resolve(outputDirectory, 'README.md'),
    `# Frontend handoff

현재 저장소의 검증을 통과한 프론트엔드 실행 소스입니다. 프로젝트 화면과 컴포넌트는 원본 배포와 같은 코드를 사용합니다.

## 버전 이력

최신 전달본이 위에 표시됩니다. 각 행에서 전달 버전, 원본 브랜치와 커밋, 생성 시각을 확인할 수 있습니다.

${versionHistoryTable}

## 실행

\`\`\`bash
yarn install --frozen-lockfile
yarn dev
\`\`\`

프로덕션 빌드는 \`yarn build\`, 실행은 \`yarn start\`를 사용합니다. 전달 이후의 코드 스타일, 브랜치 전략, Lint와 포맷 정책은 프론트엔드 저장소에서 관리합니다.

## 주요 경로

- \`/\`: 서비스 메인 화면으로 교체할 최소 시작 페이지
- \`/publishing-guide\`: 원본 저장소의 퍼블리싱 인덱스
- \`/component-guide\`: 컴포넌트 가이드

## 사이트 메타데이터 (SEO · 공유 카드)

- 사이트 값(이름 · 설명 · 주소 · 공유 이미지 · 검색 수집 허용 · 사이트맵 화면 · 기관 정보): \`src/constants/site.ts\`
- 화면별 설명: \`src/constants/page-descriptions.ts\` / 화면 제목: 그 화면 \`page.tsx\`의 \`createPageMetadata\`
- 공유 이미지: \`public/og-image.png\`에 같은 이름으로 덮어쓰기
- 실제 서비스에서 이어서 할 일(실제 주소 · 경로 · 수집 거부 화면 · 사이트맵 수정일)은 \`[프론트엔드 연동]\` 주석으로 검색합니다. \`SITE_URL\`은 예시 주소라 배포 전에 꼭 바꿉니다.
- 로그인 없이 보는 화면의 주소를 바꾸면 \`yarn check:seo\`로 세 곳(page.tsx의 path · \`PUBLIC_SCREEN_PATHS\` · 설명 키)이 맞는지 확인합니다.
- 자세한 기준은 컴포넌트 가이드의 메타데이터 (SEO) · Open Graph 화면에 있습니다.

## 로고

헤더 로고는 \`public/images/logo-k-techon.svg\`(라이트) · \`logo-k-techon-white.svg\`(다크)를 같은 이름으로 덮어쓰면 바뀝니다. 비율이 달라도 헤더 높이와 레이아웃은 그대로입니다. 하면 좋은 일(크기 값 · 아이콘 · 공유 이미지)은 \`src/constants/site-logo.ts\` 주석에 있습니다.

## K-BIGx 보고서 PDF 템플릿

\`templates/kbigx-report-template.html\`은 K-BIGx 기업혁신성장 보고서를 PDF 로 만드는 단독 HTML 한 장입니다. 글꼴 · 라이브러리 · 이미지가 파일 안에 모두 들어 있어 이 파일만 백엔드에 전달하면 됩니다. 데이터 넣는 법, PDF 저장 시점, 값 · 순서 · 개수 규칙은 파일 맨 위 주석에 있습니다.

- 원본 퍼블리싱 저장소에서 만들어 전달하는 결과물입니다. **손으로 고치지 않습니다.** 인쇄 템플릿(\`kbigx-print-*\` 컴포넌트 · K-BIGx 목업)을 바꿔도 이 HTML 은 저절로 바뀌지 않으므로, 바뀐 HTML 이 필요하면 원본 저장소에 요청합니다.
- 퍼블리싱 인덱스의 [보고서 템플릿 다운로드](\`/downloads/kbigx-report-template.html\`)는 빌드 때 이 파일을 읽어 정적 파일로 만듭니다. \`templates/\` 를 지우거나 옮기면 \`yarn build\` 가 실패합니다.

## 디자인 토큰

\`src/app/tokens.css\`는 검증된 초기 결과물로 포함됩니다. \`tokens.json\`을 수정한 뒤 \`yarn tokens\`로 다시 생성할 수 있으며, \`yarn dev\`와 \`yarn build\` 실행 전에도 자동으로 갱신됩니다.
`,
)

console.log(`✅ frontend-handoff 생성 완료 — ${outputDirectory} (v${releaseVersion}, ${sourceCommit})`)
