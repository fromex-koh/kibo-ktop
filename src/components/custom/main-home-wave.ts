// 메인 홈 ③ 데이터 — 물결 선 그림(WebGL2).
// 가는 선 여러 가닥이 비스듬히 흐르며 천천히 일렁이고, 마우스 위치에 따라 살짝 휜다. 쓰지 않는 갈라짐(parting) · 가장자리
// 흐림(fade)은 셰이더 입력을 0 으로 고정했다(가장자리는 감싸는 요소의 CSS mask 가 흐린다). 쓰는 곳: custom/main-home-stats.tsx
//   const wave = createWave(감싸는 요소, 캔버스, {color: [r, g, b], ...})  →  wave.set({...}) · wave.destroy()
// WebGL2 를 못 쓰면 null 을 돌려주고 그림 없이 지나간다(꾸밈이라 대체가 필요 없다).

import {MOBILE_MEDIA_QUERY} from '@/constants/media-query'

type Rgb = readonly [number, number, number]
type WaveOptions = {
    color: Rgb
    accentColor: Rgb | null
    amplitude: number
    distance: number
    mouse: boolean
    lineCount: number
    thickness: number
    softness: number
    speed: number
    waves: number
    split: number
    fray: number
    angle: number
    seed: number
    taper: number
    // 띠를 이어 그리는 길이 배율(1 = 기본 길이). 물결 크기는 그대로 두고, 가닥이 퍼진 부분을 왼쪽으로 옮겨 오른쪽은 띠를 더 이어 그린다.
    reach: number
    brightness: number
    opacity: number
    paused: boolean
    mouseStrength: number
    mouseFollow: number
}
type Wave = {set: (next: Partial<WaveOptions>) => void; destroy: () => void}

// 기본값.
const DEFAULTS: WaveOptions = {
    color: [1, 1, 1],
    accentColor: null,
    amplitude: 1.7,
    distance: 0.4,
    mouse: false,
    lineCount: 90,
    thickness: 0.6,
    softness: 1.3,
    speed: 0.6,
    waves: 1.05,
    split: 0.04,
    fray: 0.5,
    angle: 25,
    seed: 0,
    taper: 0.85,
    reach: 1,
    brightness: 1.4,
    opacity: 1,
    paused: false,
    mouseStrength: 1,
    mouseFollow: 3,
}
// 그림 크기 상한(긴 변 px) · 선 한 가닥의 마디 수 범위 · 가닥 수 범위 · 프레임 간격 상한(초).
const MAX_CANVAS = 1920
const SEGMENTS = {min: 96, max: 640, perPx: 3}
const LINES = {min: 1, max: 400}
const MAX_DT = 0.05
const SEED_SCALE = 13.37
// 마우스 휨이 멈춘 것으로 보는 차이.
const SETTLE_MOUSE = 5e-4

const VS_LINES = `#version 300 es
precision highp float;
in vec2 aPoint;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uFrame;
uniform float uAmplitude;
uniform float uDistance;
uniform vec2 uMouse;
uniform float uCount;
uniform float uThickness;
uniform float uSoftness;
uniform float uWaves;
uniform float uSplit;
uniform float uFray;
uniform float uSeed;
uniform vec2 uTurn;
uniform vec4 uPart;
uniform float uTaper;
uniform float uReach;
out float vEdge;
out float vBand;
out float vDraw;
out float vAlpha;
out float vIndex;

float Perlin2D(vec2 P) {
  vec2 Pi = floor(P);
  vec4 Pf_Pfmin1 = P.xyxy - vec4(Pi, Pi + 1.0);
  vec4 Pt = vec4(Pi.xy, Pi.xy + 1.0);
  Pt = Pt - floor(Pt * (1.0 / 71.0)) * 71.0;
  Pt += vec2(26.0, 161.0).xyxy;
  Pt *= Pt;
  Pt = Pt.xzxz * Pt.yyww;
  vec4 hash_x = fract(Pt * (1.0 / 951.135664));
  vec4 hash_y = fract(Pt * (1.0 / 642.949883));
  vec4 grad_x = hash_x - 0.49999;
  vec4 grad_y = hash_y - 0.49999;
  vec4 grad_results = inversesqrt(grad_x * grad_x + grad_y * grad_y) * (grad_x * Pf_Pfmin1.xzxz + grad_y * Pf_Pfmin1.yyww);
  grad_results *= 1.4142135623730950;
  vec2 blend = Pf_Pfmin1.xy * Pf_Pfmin1.xy * Pf_Pfmin1.xy * (Pf_Pfmin1.xy * (Pf_Pfmin1.xy * 6.0 - 15.0) + 10.0);
  vec4 blend2 = vec4(blend, vec2(1.0 - blend));
  return dot(grad_results, blend2.zxzx * blend2.wwyy);
}

void main() {
  float perc = float(gl_InstanceID) / uCount;
  // 띠 길이를 uReach 배로 이어 그린다(크기는 그대로) — 오른쪽 끝을 화면 오른쪽에 맞추고 왼쪽으로 더 길게.
  float x = aPoint.x * uReach;
  float pixel = 1.0 / max(uResolution.x, uResolution.y);
  float splitPoint = uSplit + perc * uFray;
  float amplitudeNormal = smoothstep(splitPoint, max(0.7, splitPoint + 0.2), x);
  float finalAmplitude = amplitudeNormal * 0.5 * uAmplitude * (1.0 + (uMouse.y - 0.5) * 0.2);
  float timeScaled = uTime / 10.0 + (uMouse.x - 0.5);
  float blur = smoothstep(splitPoint, splitPoint + 0.05, x) * perc;
  float xnoise = mix(
    Perlin2D(vec2(timeScaled * 2.5 + uSeed, (x * uWaves + perc) * 2.5)),
    Perlin2D(vec2(timeScaled * 3.5 + uSeed, (x * uWaves + timeScaled) * 3.5)) / 1.5,
    x * 0.3
  );
  float y = 0.5 + (perc - 0.5) * uDistance + xnoise / 2.0 * finalAmplitude;
  vec2 local = vec2((x - uReach + 0.5) * uFrame.x, (y - 0.5) * uFrame.y);
  if (uPart.z > 0.0) {
    vec2 delta = local - uPart.xy;
    float reach = uPart.w;
    float pull = exp(-dot(delta, delta) / (reach * reach));
    local.y += delta.y * pull * uPart.z;
  }
  float width = 7.0 * uThickness * pixel * (1.0 - perc);
  float band = (width / 2.0 + 10.0 * uSoftness * pixel * blur) * uFrame.y;
  float draw = max(band, 1.0);
  local.y += aPoint.y * draw;
  vec2 turned = vec2(local.x * uTurn.x - local.y * uTurn.y, local.x * uTurn.y + local.y * uTurn.x);
  gl_Position = vec4(turned / (uResolution * 0.5), 0.0, 1.0);
  vEdge = aPoint.y * draw;
  vBand = band;
  vDraw = draw;
  vAlpha = 1.0 - smoothstep(0.0, 1.0, pow(perc, 0.3)) * uTaper;
  vIndex = perc;
}`
const FS_LINES = `#version 300 es
precision highp float;
in float vEdge;
in float vBand;
in float vDraw;
in float vAlpha;
in float vIndex;
uniform vec3 uColor;
uniform vec3 uAccent;
out vec4 outColor;
void main() {
  float coverage = (1.0 - smoothstep(0.0, vDraw, abs(vEdge))) * (vBand / vDraw) * vAlpha;
  outColor = vec4(mix(uColor, uAccent, vIndex) * coverage, coverage);
}`
const VS_QUAD = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`
const FS_QUAD = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uLines;
uniform vec2 uResolution;
uniform float uFade;
uniform float uOpacity;
uniform float uCurve;
out vec4 outColor;

float smootherstep(float edge, float x) {
  float t = clamp(x / edge, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

void main() {
  vec4 lines = texture(uLines, vUv);
  float alpha = lines.a;
  vec3 color = alpha > 0.0001 ? lines.rgb / alpha : vec3(0.0);
  float mask = uOpacity;
  if (uFade > 0.0) {
    vec2 px = vUv * uResolution;
    float edge = uFade * min(uResolution.x, uResolution.y) * 0.5;
    mask *= smootherstep(edge, px.x) * smootherstep(edge, uResolution.x - px.x);
    mask *= smootherstep(edge, px.y) * smootherstep(edge, uResolution.y - px.y);
  }
  outColor = vec4(color * pow(alpha, uCurve), alpha) * mask;
}`

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

const compile = (gl: WebGL2RenderingContext, type: number, source: string) => {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader
    gl.deleteShader(shader)
    return null
}
const link = (gl: WebGL2RenderingContext, vertex: string, fragment: string) => {
    const vs = compile(gl, gl.VERTEX_SHADER, vertex)
    const fs = compile(gl, gl.FRAGMENT_SHADER, fragment)
    const program = gl.createProgram()
    if (!vs || !fs || !program) return null
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    gl.deleteShader(vs)
    gl.deleteShader(fs)
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program
    gl.deleteProgram(program)
    return null
}
const locate = <T extends string>(gl: WebGL2RenderingContext, program: WebGLProgram, names: readonly T[]) =>
    Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)])) satisfies Record<
        string,
        WebGLUniformLocation | null
    >

const LINE_UNIFORMS = [
    'uTime',
    'uResolution',
    'uFrame',
    'uAmplitude',
    'uDistance',
    'uMouse',
    'uCount',
    'uThickness',
    'uSoftness',
    'uWaves',
    'uSplit',
    'uFray',
    'uSeed',
    'uTurn',
    'uPart',
    'uTaper',
    'uReach',
    'uColor',
    'uAccent',
] as const
const QUAD_UNIFORMS = ['uLines', 'uResolution', 'uFade', 'uOpacity', 'uCurve'] as const

export const createWave = (
    host: HTMLElement,
    canvas: HTMLCanvasElement,
    options: Partial<WaveOptions>,
): Wave | null => {
    const o: WaveOptions = {...DEFAULTS, ...options}
    const gl = canvas.getContext('webgl2', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        stencil: false,
    })
    if (!gl) return null
    const pLines = link(gl, VS_LINES, FS_LINES)
    const pQuad = link(gl, VS_QUAD, FS_QUAD)
    if (!pLines || !pQuad) return null
    const uL = locate(gl, pLines, LINE_UNIFORMS)
    const uQ = locate(gl, pQuad, QUAD_UNIFORMS)
    const u = (map: Record<string, WebGLUniformLocation | null>, name: string) => map[name] ?? null

    const vaoLines = gl.createVertexArray()
    const bufLines = gl.createBuffer()
    gl.bindVertexArray(vaoLines)
    gl.bindBuffer(gl.ARRAY_BUFFER, bufLines)
    const aPoint = gl.getAttribLocation(pLines, 'aPoint')
    gl.enableVertexAttribArray(aPoint)
    gl.vertexAttribPointer(aPoint, 2, gl.FLOAT, false, 0, 0)
    const vaoQuad = gl.createVertexArray()
    const bufQuad = gl.createBuffer()
    gl.bindVertexArray(vaoQuad)
    gl.bindBuffer(gl.ARRAY_BUFFER, bufQuad)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(pQuad, 'aPosition')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)
    gl.bindVertexArray(null)
    const tex = gl.createTexture()
    const fbo = gl.createFramebuffer()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const st = {
        time: 0,
        width: 1,
        segments: 0,
        mouse: [0.5, 0.5],
        targetMouse: [0.5, 0.5],
        isInside: false,
    }
    let raf = 0
    let lastT = 0
    let isVisible = true
    let isAlive = true
    // 잠듦 — 화면에서 한 화면 넘게 멀어지면 그림판 · 중간 그림을 1 × 1 로 줄여 메모리를 놓는다(아이모바일 사파리 탭 메모리).
    let isAsleep = false

    const draw = () => {
        const col = o.color
        const acc = o.accentColor ?? col
        const W = canvas.width
        const H = canvas.height
        const ang = (o.angle * Math.PI) / 180
        const c = Math.cos(ang)
        const s = Math.sin(ang)
        const fw = Math.abs(W * c) + Math.abs(H * s)
        const fh = Math.abs(W * s) + Math.abs(H * c)
        const mouse = o.mouse ? st.mouse : [0.5, 0.5]
        const count = clamp(Math.round(o.lineCount), LINES.min, LINES.max)
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
        gl.viewport(0, 0, W, H)
        gl.clearColor(0, 0, 0, 0)
        gl.clear(gl.COLOR_BUFFER_BIT)
        gl.enable(gl.BLEND)
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
        gl.useProgram(pLines)
        gl.uniform1f(u(uL, 'uTime'), st.time)
        gl.uniform2f(u(uL, 'uResolution'), W, H)
        gl.uniform2f(u(uL, 'uFrame'), fw, fh)
        gl.uniform1f(u(uL, 'uAmplitude'), o.amplitude)
        gl.uniform1f(u(uL, 'uDistance'), o.distance)
        gl.uniform2f(u(uL, 'uMouse'), mouse[0] ?? 0.5, mouse[1] ?? 0.5)
        gl.uniform1f(u(uL, 'uCount'), count)
        gl.uniform1f(u(uL, 'uThickness'), Math.max(0, o.thickness))
        gl.uniform1f(u(uL, 'uSoftness'), Math.max(0, o.softness))
        gl.uniform1f(u(uL, 'uWaves'), Math.max(0, o.waves))
        gl.uniform1f(u(uL, 'uSplit'), clamp(o.split, 0, 1))
        gl.uniform1f(u(uL, 'uFray'), clamp(o.fray, 0, 1))
        gl.uniform1f(u(uL, 'uSeed'), SEED_SCALE * o.seed)
        gl.uniform2f(u(uL, 'uTurn'), c, s)
        gl.uniform4f(u(uL, 'uPart'), 0, 0, 0, 1)
        gl.uniform1f(u(uL, 'uTaper'), clamp(o.taper, 0, 1))
        gl.uniform1f(u(uL, 'uReach'), Math.max(1, o.reach))
        gl.uniform3f(u(uL, 'uColor'), col[0], col[1], col[2])
        gl.uniform3f(u(uL, 'uAccent'), acc[0], acc[1], acc[2])
        gl.bindVertexArray(vaoLines)
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (st.segments + 1) * 2, count)
        gl.bindFramebuffer(gl.FRAMEBUFFER, null)
        gl.viewport(0, 0, W, H)
        gl.disable(gl.BLEND)
        gl.clear(gl.COLOR_BUFFER_BIT)
        gl.useProgram(pQuad)
        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D, tex)
        gl.uniform1i(u(uQ, 'uLines'), 0)
        gl.uniform2f(u(uQ, 'uResolution'), W, H)
        gl.uniform1f(u(uQ, 'uFade'), 0)
        gl.uniform1f(u(uQ, 'uOpacity'), clamp(o.opacity, 0, 1))
        gl.uniform1f(u(uQ, 'uCurve'), 2 / clamp(o.brightness, 0.25, 2))
        gl.bindVertexArray(vaoQuad)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
        gl.bindVertexArray(null)
    }

    const allocate = (width: number, height: number) => {
        canvas.width = width
        canvas.height = height
        gl.bindTexture(gl.TEXTURE_2D, tex)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
        gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    }

    const resize = () => {
        if (isAsleep) return
        const w = Math.max(1, host.clientWidth)
        const h = Math.max(1, host.clientHeight)
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        const big = Math.max(w, h) * dpr
        const scale = big > MAX_CANVAS ? (MAX_CANVAS * dpr) / big : dpr
        allocate(Math.max(1, Math.round(w * scale)), Math.max(1, Math.round(h * scale)))
        st.width = w
        const segments = clamp(Math.round(w / SEGMENTS.perPx), SEGMENTS.min, SEGMENTS.max)
        if (segments !== st.segments) {
            st.segments = segments
            const data = new Float32Array(
                Array.from({length: segments + 1}, (_, i) => [i / segments, -1, i / segments, 1]).flat(),
            )
            gl.bindBuffer(gl.ARRAY_BUFFER, bufLines)
            gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
        }
        draw()
    }

    const frame = (now: number) => {
        raf = 0
        if (!isAlive || !isVisible || document.hidden) return
        const dt = lastT ? Math.min(MAX_DT, (now - lastT) / 1000) : 1 / 60
        lastT = now
        const isMoving = !o.paused && !isReduced
        if (isMoving) st.time += dt * o.speed
        const follow = 1 - Math.exp(-dt * Math.max(0.05, o.mouseFollow))
        st.mouse = st.mouse.map((value, i) => value + ((st.targetMouse[i] ?? 0.5) - value) * follow)
        draw()
        const isSettling = st.mouse.some((value, i) => Math.abs((st.targetMouse[i] ?? 0.5) - value) > SETTLE_MOUSE)
        if (isMoving || isSettling) raf = window.requestAnimationFrame(frame)
        else lastT = 0
    }
    const kick = () => {
        if (!raf && isAlive && isVisible && !document.hidden) raf = window.requestAnimationFrame(frame)
    }
    const onMove = (event: PointerEvent) => {
        const r = host.getBoundingClientRect()
        const x = (event.clientX - r.left) / Math.max(1, r.width)
        const y = (event.clientY - r.top) / Math.max(1, r.height)
        const isInside = x >= 0 && x <= 1 && y >= 0 && y <= 1
        if (isInside) {
            const m = clamp(o.mouseStrength, 0, 1)
            st.targetMouse = [0.5 + (x - 0.5) * m, 0.5 + (0.5 - y) * m]
        } else if (st.isInside) st.targetMouse = [0.5, 0.5]
        st.isInside = isInside
        kick()
    }
    const onLeave = () => {
        st.isInside = false
        st.targetMouse = [0.5, 0.5]
        kick()
    }
    const onVisibility = () => {
        lastT = 0
        kick()
    }
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)
    const viewObserver = new IntersectionObserver((entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting)
        if (isVisible) {
            lastT = 0
            kick()
        }
    })
    viewObserver.observe(host)
    // 위아래 한 화면 여유 — 보이기 전에 미리 깨워 다시 그린다(깨어나는 순간이 화면에 보이지 않게).
    const sleepObserver = new IntersectionObserver(
        (entries) => {
            // 모바일(767 이하)에서만 잠든다 — 태블릿 · PC 는 원래대로.
            const isNear =
                !window.matchMedia(MOBILE_MEDIA_QUERY).matches || entries.some((entry) => entry.isIntersecting)
            if (isNear === !isAsleep) return
            isAsleep = !isNear
            if (isAsleep) allocate(1, 1)
            else resize()
        },
        {rootMargin: '100% 0px'},
    )
    sleepObserver.observe(host)
    window.addEventListener('pointermove', onMove, {passive: true})
    document.documentElement.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)
    resize()
    kick()

    return {
        set: (next) => {
            Object.assign(o, next)
            if (!raf) draw()
            kick()
        },
        destroy: () => {
            isAlive = false
            window.cancelAnimationFrame(raf)
            resizeObserver.disconnect()
            viewObserver.disconnect()
            sleepObserver.disconnect()
            window.removeEventListener('pointermove', onMove)
            document.documentElement.removeEventListener('pointerleave', onLeave)
            document.removeEventListener('visibilitychange', onVisibility)
        },
    }
}

export type {Rgb, WaveOptions}
