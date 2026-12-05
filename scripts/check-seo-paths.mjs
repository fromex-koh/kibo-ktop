// 검색 노출 주소 세 곳이 서로 맞는지 검사한다(yarn check:seo). 어긋나면 실패한다.
// 1. 사이트맵 화면(constants/site.ts 의 PUBLIC_SCREEN_PATHS × 기업 · 기관 + CORP_ONLY_SCREEN_PATHS)마다 그 주소를 path 로 적은 page.tsx 가 하나 있는가
// 2. 사이트맵 화면마다 설명(constants/page-descriptions.ts)이 있는가 — 없으면 기본 사이트 설명이 붙는다
// 3. 설명 키가 사이트맵 화면을 가리키는가 — 주소를 바꾸고 키를 안 바꾸면 쓰이지 않는 설명이 남는다
// 값은 파일 글자를 그대로 읽는다 — 배열 · 키를 문자열 그대로('/home') 적어야 검사된다.
import {readdirSync, readFileSync} from 'node:fs'
import {join, relative} from 'node:path'

const ROOT = process.cwd()
const SITE_FILE = 'src/constants/site.ts'
const DESCRIPTIONS_FILE = 'src/constants/page-descriptions.ts'
const APP_DIR = 'src/app'
// 퍼블리싱 가이드 문서는 예시 코드에 주소를 적으므로 뺀다(전달본에는 없음).
const IGNORED_DIRS = ['component-guide']

const read = (path) => readFileSync(join(ROOT, path), 'utf8')
const quotedPaths = (text) => [...text.matchAll(/'(\/[^']*)'/g)].map((match) => match[1])

const readArray = (source, name) => {
    const block = source.match(new RegExp(`const ${name} = \\[([\\s\\S]*?)\\]`))
    if (!block) throw new Error(`${SITE_FILE} 에서 ${name} 배열을 찾지 못했습니다.`)
    return quotedPaths(block[1])
}

const siteSource = read(SITE_FILE)
const publicPaths = readArray(siteSource, 'PUBLIC_SCREEN_PATHS')
const prefixes = readArray(siteSource, 'USER_TYPE_PATH_PREFIXES')
const corpOnlyPaths = readArray(siteSource, 'CORP_ONLY_SCREEN_PATHS')
const descriptionKeys = [...read(DESCRIPTIONS_FILE).matchAll(/^\s*'(\/[^']*)':/gm)].map((match) => match[1])

const listPageFiles = (dir) =>
    readdirSync(join(ROOT, dir), {withFileTypes: true}).flatMap((entry) => {
        const path = join(dir, entry.name)
        if (entry.isDirectory()) return IGNORED_DIRS.includes(entry.name) ? [] : listPageFiles(path)
        return entry.name === 'page.tsx' ? [path] : []
    })

// 주소 → 그 주소를 path 로 적은 page.tsx 목록
const pagesByPath = listPageFiles(APP_DIR).reduce((map, file) => {
    const paths = new Set([...read(file).matchAll(/\bpath:\s*'(\/[^']*)'/g)].map((match) => match[1]))
    paths.forEach((path) => map.set(path, [...(map.get(path) ?? []), relative(ROOT, file)]))
    return map
}, new Map())

const sitemapPaths = [
    ...prefixes.flatMap((prefix) => publicPaths.map((path) => ({prefix, path, full: `${prefix}${path}`}))),
    ...corpOnlyPaths.map((full) => ({prefix: '/corp', path: full, full})),
]

const pageErrors = sitemapPaths.flatMap(({full}) => {
    const files = pagesByPath.get(full) ?? []
    if (!files.length) return [`${full} — path 를 이 주소로 적은 page.tsx 가 없습니다.`]
    if (files.length > 1) return [`${full} — 여러 page.tsx 가 같은 주소를 씁니다: ${files.join(', ')}`]
    return []
})

const descriptionErrors = sitemapPaths
    .filter(({path, full}) => !descriptionKeys.includes(path) && !descriptionKeys.includes(full))
    .map(({full}) => `${full} — ${DESCRIPTIONS_FILE} 에 설명이 없습니다(기본 사이트 설명이 붙음).`)

const sitemapKeys = new Set([...publicPaths, ...sitemapPaths.map(({full}) => full)])
const unusedKeyErrors = descriptionKeys
    .filter((key) => !sitemapKeys.has(key))
    .map((key) => `${key} — 사이트맵 화면이 아닌 설명 키입니다(주소가 바뀌었으면 키도 바꿉니다).`)

const errors = [...pageErrors, ...descriptionErrors, ...unusedKeyErrors]

if (errors.length) {
    console.error(`❌ 검색 노출 주소 불일치 ${errors.length}건`)
    errors.forEach((error) => console.error(`  - ${error}`))
    console.error(
        `  세 곳을 같은 주소로 맞춥니다: page.tsx 의 path · ${SITE_FILE} 의 PUBLIC_SCREEN_PATHS(기업 전용은 CORP_ONLY_SCREEN_PATHS) · ${DESCRIPTIONS_FILE} 키`,
    )
    process.exit(1)
}

console.log(`✅ 검색 노출 주소 일치 — 사이트맵 화면 ${sitemapPaths.length}개 · 설명 ${descriptionKeys.length}개`)
