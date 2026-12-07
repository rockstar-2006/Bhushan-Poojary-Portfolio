"use client"

import * as React from "react"

/**
 * Contribution Board 3D — a rectangular 3D GitHub contribution board (7 rows x 18 cols)
 * styled like an ortholinear mechanical keyboard with a glowing green underplate.
 *
 * Each 3D beveled tile represents a day's commits in the 5 GitHub green levels,
 * standing taller for higher commit counts. Scroll drives `explode` (1 -> 0)
 * so the green tiles fly in and lock onto the rectangular board.
 */

export type ContribLevel = 0 | 1 | 2 | 3 | 4

export type ContribCell = {
  level: ContribLevel
  count: number
  date?: string
}

export type ContributionOrbProps = {
  cells?: ContribCell[]
  glow?: string
  rings?: number
  scale?: number
  autoRotate?: boolean
  speed?: number
  ripple?: boolean
  explode?: number
  offset?: [number, number]
  fullScreen?: boolean
  paused?: boolean
  height?: string
  onCellPress?: (cell: ContribCell, index: number) => void
  className?: string
}

type Vec3 = [number, number, number]
type Quat = [number, number, number, number]
type GridSlot = { col: number; row: number; pos: Vec3; dir: Vec3 }

const COLS = 18
const ROWS = 7
const PITCH = 0.34
const TILE_SIZE = 0.29

const clamp = (v: number, lo: number, hi: number): number =>
  v > hi ? hi : v >= lo ? v : lo

const mulberry32 = (seed: number) => {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const buildRectSlots = (): GridSlot[] => {
  const slots: GridSlot[] = []
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS; r++) {
      const x = (c - (COLS - 1) / 2) * PITCH
      const y = ((ROWS - 1) / 2 - r) * PITCH
      const angle = ((c * ROWS + r) / (COLS * ROWS)) * Math.PI * 2
      const dir: Vec3 = [
        Math.cos(angle) * (0.9 + (c % 3) * 0.25),
        Math.sin(angle) * (0.7 + (r % 2) * 0.3),
        0.5 + ((c + r) % 4) * 0.3,
      ]
      slots.push({ col: c, row: r, pos: [x, y, 0.14], dir })
    }
  }
  return slots
}

const qMul = (a: Quat, b: Quat): Quat => [
  a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
  a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
  a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
  a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2],
]

const qAxis = (axis: Vec3, angle: number): Quat => {
  const s = Math.sin(angle / 2)
  return [axis[0] * s, axis[1] * s, axis[2] * s, Math.cos(angle / 2)]
}

const qNormalize = (q: Quat): Quat => {
  const l = Math.hypot(q[0], q[1], q[2], q[3])
  return l > 1e-9 && Number.isFinite(l) ? [q[0] / l, q[1] / l, q[2] / l, q[3] / l] : [0, 0, 0, 1]
}

const qRotate = (q: Quat, v: Vec3): Vec3 => {
  const x = q[0], y = q[1], z = q[2], w = q[3]
  const tx = 2 * (y * v[2] - z * v[1])
  const ty = 2 * (z * v[0] - x * v[2])
  const tz = 2 * (x * v[1] - y * v[0])
  return [
    v[0] + w * tx + y * tz - z * ty,
    v[1] + w * ty + z * tx - x * tz,
    v[2] + w * tz + x * ty - y * tx,
  ]
}

const ripplePulse = (elapsed: number, dist: number): number => {
  const tau = elapsed - dist / 4.5
  if (tau <= 0 || tau > 2.0) return 0
  return Math.sin(tau * 14) * Math.exp(-tau * 4.5) * Math.exp(-dist * 0.35) * 0.55
}

const rayBox = (o: Vec3, d: Vec3, lo: Vec3, hi: Vec3): number => {
  let t0 = -Infinity
  let t1 = Infinity
  for (let a = 0; a < 3; a++) {
    if (Math.abs(d[a]) < 1e-12) {
      if (o[a] < lo[a] || o[a] > hi[a]) return -1
      continue
    }
    const ta = (lo[a] - o[a]) / d[a]
    const tb = (hi[a] - o[a]) / d[a]
    t0 = Math.max(t0, Math.min(ta, tb))
    t1 = Math.min(t1, Math.max(ta, tb))
  }
  if (t1 < Math.max(t0, 0)) return -1
  return t0 >= 0 ? t0 : t1
}

const hexToLinear = (hex: string | undefined, fallback: Vec3): Vec3 => {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex ?? "").trim())
  if (!m) return fallback
  const h = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1]
  const lin = (v: number) => {
    const c = v / 255
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  }
  return [lin(parseInt(h.slice(0, 2), 16)), lin(parseInt(h.slice(2, 4), 16)), lin(parseInt(h.slice(4, 6), 16))]
}

const KEY_H = 0.58
const TOP_HALF = 0.38
const BEVEL = 0.06
const DISH = 0.015

type Mesh = { pos: Float32Array; nor: Float32Array; idx: Uint16Array }

const smoothNormals = (pos: number[], idx: number[]) => {
  const nor = new Float32Array(pos.length)
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3
    const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2]
    const vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2]
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx
    for (const v of [a, b, c]) {
      nor[v] += nx
      nor[v + 1] += ny
      nor[v + 2] += nz
    }
  }
  for (let i = 0; i < nor.length; i += 3) {
    const l = Math.hypot(nor[i], nor[i + 1], nor[i + 2]) || 1
    nor[i] /= l
    nor[i + 1] /= l
    nor[i + 2] /= l
  }
  return nor
}

const buildTileMesh = (): Mesh => {
  const SEG = 6
  const rings: [number, number, number][] = []
  const wallTop = KEY_H - BEVEL
  for (let i = 0; i <= 3; i++) {
    const t = i / 3
    rings.push([0.48 - (0.48 - TOP_HALF - BEVEL) * t, 0.12 + 0.03 * t, wallTop * t])
  }
  for (let i = 1; i <= 4; i++) {
    const a = (i / 4) * (Math.PI / 2)
    rings.push([TOP_HALF + BEVEL * Math.cos(a), 0.15 + 0.02 * (1 - Math.cos(a)), wallTop + BEVEL * Math.sin(a)])
  }
  for (let i = 1; i <= 4; i++) {
    const h = TOP_HALF * (1 - i / 4.2)
    const q = h / TOP_HALF
    rings.push([h, 0.16 * q, KEY_H - DISH * (1 - q * q)])
  }
  const pos: number[] = []
  const loop = 4 * (SEG + 1)
  for (const [half, rad, y] of rings) {
    const r = Math.min(rad, half)
    const c = half - r
    const corners: [number, number, number][] = [
      [c, c, 0],
      [-c, c, Math.PI / 2],
      [-c, -c, Math.PI],
      [c, -c, (3 * Math.PI) / 2],
    ]
    for (const [cx, cz, a0] of corners) {
      for (let s = 0; s <= SEG; s++) {
        const a = a0 + (s / SEG) * (Math.PI / 2)
        pos.push(cx + Math.cos(a) * r, y, cz + Math.sin(a) * r)
      }
    }
  }
  const idx: number[] = []
  for (let i = 0; i < rings.length - 1; i++) {
    for (let j = 0; j < loop; j++) {
      const a = i * loop + j
      const b = i * loop + ((j + 1) % loop)
      const c = (i + 1) * loop + ((j + 1) % loop)
      const d = (i + 1) * loop + j
      idx.push(a, d, c, a, c, b)
    }
  }
  const centre = pos.length / 3
  pos.push(0, KEY_H - DISH, 0)
  const last = (rings.length - 1) * loop
  for (let j = 0; j < loop; j++) idx.push(last + j, centre, last + ((j + 1) % loop))
  return { pos: new Float32Array(pos), nor: smoothNormals(pos, idx), idx: new Uint16Array(idx) }
}

const buildBoxMesh = (): Mesh => {
  const pos: number[] = []
  const nor: number[] = []
  const idx: number[] = []
  const faces: [Vec3, Vec3, Vec3][] = [
    [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
    [[-1, 0, 0], [0, 0, 1], [0, 1, 0]],
    [[0, 1, 0], [0, 0, 1], [1, 0, 0]],
    [[0, -1, 0], [1, 0, 0], [0, 0, 1]],
    [[0, 0, 1], [1, 0, 0], [0, 1, 0]],
    [[0, 0, -1], [0, 1, 0], [1, 0, 0]],
  ]
  for (const [n, u, v] of faces) {
    const base = pos.length / 3
    for (const [su, sv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const p: Vec3 = [n[0] * 0.5 + u[0] * su * 0.5 + v[0] * sv * 0.5, n[1] * 0.5 + u[1] * su * 0.5 + v[1] * sv * 0.5, n[2] * 0.5 + u[2] * su * 0.5 + v[2] * sv * 0.5]
      pos.push(p[0], p[1], p[2])
      nor.push(n[0], n[1], n[2])
    }
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3)
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint16Array(idx) }
}

const VERT = `#version 300 es
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNor;
layout(location = 2) in vec4 aM0;
layout(location = 3) in vec4 aM1;
layout(location = 4) in vec4 aM2;
layout(location = 5) in vec4 aM3;
layout(location = 6) in vec4 aInfo;
uniform mat4 uViewProj;
out vec3 vWorld;
out vec3 vNormal;
out vec3 vLocal;
flat out vec4 vInfo;
void main() {
  mat4 m = mat4(aM0, aM1, aM2, aM3);
  vec4 w = m * vec4(aPos, 1.0);
  vWorld = w.xyz;
  vNormal = mat3(m) * aNor;
  vLocal = aPos;
  vInfo = aInfo;
  gl_Position = uViewProj * w;
}
`

const FRAG = `#version 300 es
precision highp float;
in vec3 vWorld;
in vec3 vNormal;
in vec3 vLocal;
flat in vec4 vInfo;
out vec4 fragColor;

uniform vec3 uCam;
uniform vec3 uCols[7];
uniform vec3 uGlow;

const float KEY_H = 0.580;

vec3 tone(vec3 c) {
  c = (c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14);
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}

vec3 env(vec3 d) {
  vec3 c = mix(vec3(0.008, 0.012, 0.01), vec3(0.035, 0.055, 0.045), smoothstep(-0.2, 0.9, d.y));
  c += vec3(1.0, 0.97, 0.93) * smoothstep(0.86, 0.96, dot(d, normalize(vec3(-0.55, 0.78, 0.45)))) * 2.2;
  c += uGlow * smoothstep(0.05, -0.55, d.y) * 0.9;
  return c;
}

void main() {
  int lvl = int(vInfo.x + 0.5);
  float hover = vInfo.z;
  vec3 base = uCols[lvl] * vInfo.w;

  // lvl 6 = glowing green underplate
  if (lvl == 6) {
    fragColor = vec4(tone(uGlow * 1.4), 1.0);
    return;
  }

  float rough = lvl == 5 ? 0.5 : lvl == 4 ? 0.18 : lvl == 3 ? 0.28 : 0.44;

  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(uCam - vWorld);

  float ao = lvl == 5 ? 0.75 : mix(0.32, 1.0, smoothstep(0.0, KEY_H * 0.85, vLocal.y));
  float ndv = max(dot(N, V), 0.0);
  float F = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);
  float shin = mix(750.0, 24.0, rough);

  vec3 Ls[3];
  vec3 Cs[3];
  Ls[0] = normalize(vec3(-0.55, 0.85, 0.7));  Cs[0] = vec3(1.0, 0.96, 0.9) * 2.2;
  Ls[1] = normalize(vec3(0.2, -0.85, 0.5));   Cs[1] = uGlow * 1.4;
  Ls[2] = normalize(vec3(0.9, 0.35, -0.45));  Cs[2] = vec3(0.55, 0.95, 0.7) * 1.0;

  vec3 diff = vec3(0.0);
  vec3 spec = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float ndl = max(dot(N, Ls[i]), 0.0);
    vec3 H = normalize(Ls[i] + V);
    diff += Cs[i] * ndl;
    spec += Cs[i] * pow(max(dot(N, H), 0.0), shin) * (shin + 8.0) / 60.0 * ndl;
  }

  vec3 R = reflect(-V, N);
  vec3 envc = mix(env(R), env(N) * 0.5, rough);
  vec3 ambient = vec3(0.02, 0.03, 0.025) + uGlow * 0.05 * max(-N.y, 0.0);

  vec3 col = base * (diff * 0.34 + ambient) * ao;
  col += (spec * 0.055 * (1.0 - rough * 0.7) + envc * F * (1.0 - rough * 0.55)) * mix(0.5, 1.0, ao);
  if (lvl >= 3 && lvl <= 4) {
    col += uGlow * (lvl == 4 ? 0.22 : 0.08);
  }
  col += uGlow * hover * (0.14 + F * 1.1) * 0.85;

  fragColor = vec4(tone(col), 1.0);
}
`

const compile = (gl: WebGL2RenderingContext, type: number, src: string) => {
  const sh = gl.createShader(type)
  if (!sh) throw new Error("no shader")
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh)
    gl.deleteShader(sh)
    throw new Error("shader: " + log)
  }
  return sh
}

const link = (gl: WebGL2RenderingContext, vsSrc: string, fsSrc: string) => {
  const vs = compile(gl, gl.VERTEX_SHADER, vsSrc)
  const fs = compile(gl, gl.FRAGMENT_SHADER, fsSrc)
  const program = gl.createProgram()
  if (!program) throw new Error("no program")
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  gl.deleteShader(vs)
  gl.deleteShader(fs)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program)
    gl.deleteProgram(program)
    throw new Error("link: " + log)
  }
  return program
}

const perspective = (fovY: number, aspect: number, near: number, far: number) => {
  const f = 1 / Math.tan(fovY / 2)
  const nf = 1 / (near - far)
  return [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]
}

const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
const norm = (a: Vec3): Vec3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1
  return [a[0] / l, a[1] / l, a[2] / l]
}

const lookAt = (eye: Vec3, target: Vec3) => {
  const z = norm(sub(eye, target))
  const x = norm(cross([0, 1, 0], z))
  const y = cross(z, x)
  return {
    m: [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1],
    right: x,
    up: y,
    forward: [-z[0], -z[1], -z[2]] as Vec3,
  }
}

const mul4 = (a: number[], b: number[]) => {
  const o = new Array<number>(16)
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      o[c * 4 + r] =
        a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]
    }
  }
  return o
}

const STRIDE = 20
const FOV = (30 * Math.PI) / 180

export default function ContributionOrb({
  cells = [],
  glow = "#39d353",
  ripple = true,
  explode = 0,
  offset = [0, 0],
  fullScreen = false,
  paused = false,
  height = "380px",
  onCellPress,
  className = "",
}: ContributionOrbProps) {
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const [failed, setFailed] = React.useState(false)

  const tuning = React.useRef({ glow, ripple, explode, offset, fullScreen, paused, onCellPress })
  tuning.current = { glow, ripple, explode, offset, fullScreen, paused, onCellPress }

  const layoutSig = React.useMemo(() => String(cells.length), [cells.length])

  React.useEffect(() => {
    const canvas = canvasRef.current
    const root = rootRef.current
    if (!canvas || !root) return

    const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: false })
    if (!gl) {
      setFailed(true)
      return
    }

    const slots = buildRectSlots()
    const count = slots.length
    const rand = mulberry32(0x20060753)

    const recentCells = cells.length >= count ? cells.slice(cells.length - count) : cells
    const assigned: ContribCell[] = slots.map((_, i) => {
      if (recentCells.length > 0) {
        return recentCells[i % recentCells.length]
      }
      const r = rand()
      const level: ContribLevel = r > 0.9 ? 4 : r > 0.74 ? 3 : r > 0.55 ? 2 : r > 0.35 ? 1 : 0
      return { level, count: level * 3 }
    })

    const frames = slots.map((s, i) => {
      const lvl = assigned[i].level
      const pop = lvl === 4 ? 0.14 : lvl === 3 ? 0.09 : lvl === 2 ? 0.05 : lvl === 1 ? 0.02 : 0
      return {
        pos: s.pos,
        dir: s.dir,
        level: lvl,
        pop,
        shade: 0.93 + rand() * 0.12,
      }
    })

    let program: WebGLProgram | null = null
    const buffers: WebGLBuffer[] = []
    const vaos: WebGLVertexArrayObject[] = []
    let instBuf: WebGLBuffer | null = null
    let frameBuf: WebGLBuffer | null = null
    let raf = 0
    let disposed = false
    let visible = true

    const resize = () => {
      const maxDpr = window.innerWidth < 768 ? 1.2 : 2
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr)
      const w = Math.round(canvas.clientWidth * dpr)
      const h = Math.round(canvas.clientHeight * dpr)
      if (w === 0 || h === 0) return
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
    }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)

    const pointInstances = (buf: WebGLBuffer | null, first: number) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buf)
      for (let a = 0; a < 5; a++) {
        gl.vertexAttribPointer(2 + a, 4, gl.FLOAT, false, STRIDE * 4, first * STRIDE * 4 + a * 16)
      }
    }

    const meshVao = (mesh: Mesh, inst: WebGLBuffer | null) => {
      const vao = gl.createVertexArray()
      if (!vao) throw new Error("no vao")
      vaos.push(vao)
      gl.bindVertexArray(vao)
      const pb = gl.createBuffer()
      const nb = gl.createBuffer()
      const ib = gl.createBuffer()
      if (!pb || !nb || !ib) throw new Error("no buffer")
      buffers.push(pb, nb, ib)
      gl.bindBuffer(gl.ARRAY_BUFFER, pb)
      gl.bufferData(gl.ARRAY_BUFFER, mesh.pos, gl.STATIC_DRAW)
      gl.enableVertexAttribArray(0)
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0)
      gl.bindBuffer(gl.ARRAY_BUFFER, nb)
      gl.bufferData(gl.ARRAY_BUFFER, mesh.nor, gl.STATIC_DRAW)
      gl.enableVertexAttribArray(1)
      gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0)
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib)
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.idx, gl.STATIC_DRAW)
      for (let a = 0; a < 5; a++) {
        gl.enableVertexAttribArray(2 + a)
        gl.vertexAttribDivisor(2 + a, 1)
      }
      pointInstances(inst, 0)
      gl.bindVertexArray(null)
      return { vao, count: mesh.idx.length }
    }

    const u: Record<string, WebGLUniformLocation | null> = {}
    let tileVao = { vao: null as WebGLVertexArrayObject | null, count: 0 }
    let boxVao = { vao: null as WebGLVertexArrayObject | null, count: 0 }
    const inst = new Float32Array(count * STRIDE)
    const frameInst = new Float32Array(2 * STRIDE)

    // Keyboard-style 3D tilt (pitched back & slightly angled)
    let q: Quat = qNormalize(qMul(qAxis([1, 0, 0], -0.42), qAxis([0, 1, 0], -0.18)))
    let vel: [number, number] = [0, 0]
    let tilt: [number, number] = [0, 0]
    let expAmt = 1
    let curOffset: [number, number] = [0, 0]
    const hoverAmt = new Float32Array(count)
    const pressAmt = new Float32Array(count)
    const pressHeld = new Uint8Array(count)
    const lift = new Float32Array(count)
    const ripples: { pos: Vec3; t0: number }[] = []
    const started = performance.now()
    let last = started
    let hover = -1
    let pointer = { x: 0, y: 0, inside: false }
    let drag = { active: false, moved: false, id: -1, sx: 0, sy: 0, lx: 0, ly: 0, lt: 0, key: -1 }
    let cam = { eye: [0, 0, 10] as Vec3, right: [1, 0, 0] as Vec3, up: [0, 1, 0] as Vec3, forward: [0, 0, -1] as Vec3, aspect: 1 }
    const world = frames.map(() => ({ x: [0, 0, 0] as Vec3, y: [0, 0, 0] as Vec3, z: [0, 0, 0] as Vec3, p: [0, 0, 0] as Vec3, s: TILE_SIZE }))

    const ray = (clientX: number, clientY: number) => {
      const r = canvas.getBoundingClientRect()
      const nx = ((clientX - r.left) / Math.max(r.width, 1)) * 2 - 1
      const ny = 1 - ((clientY - r.top) / Math.max(r.height, 1)) * 2
      const t = Math.tan(FOV / 2)
      const d = norm([
        cam.forward[0] + cam.right[0] * nx * t * cam.aspect + cam.up[0] * ny * t,
        cam.forward[1] + cam.right[1] * nx * t * cam.aspect + cam.up[1] * ny * t,
        cam.forward[2] + cam.right[2] * nx * t * cam.aspect + cam.up[2] * ny * t,
      ])
      return { o: cam.eye, d }
    }

    const pick = (clientX: number, clientY: number) => {
      const { o, d } = ray(clientX, clientY)
      let best = -1
      let bestT = Infinity
      for (let i = 0; i < count; i++) {
        const w = world[i]
        const rel = sub(o, w.p)
        const s2 = w.s * w.s
        const lo: Vec3 = [dot(rel, w.x) / s2, dot(rel, w.y) / s2, dot(rel, w.z) / s2]
        const ld: Vec3 = [dot(d, w.x) / s2, dot(d, w.y) / s2, dot(d, w.z) / s2]
        const t = rayBox(lo, ld, [-0.5, 0, -0.5], [0.5, KEY_H, 0.5])
        if (t >= 0 && t < bestT) {
          bestT = t
          best = i
        }
      }
      return best
    }

    const fire = (i: number) => {
      const now = (performance.now() - started) / 1000
      if (tuning.current.ripple) {
        ripples.push({ pos: frames[i].pos, t0: now })
        if (ripples.length > 6) ripples.shift()
      }
      tuning.current.onCellPress?.(assigned[i], i)
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return
      if (fullScreen) {
        const targetEl = e.target as HTMLElement | null
        if (targetEl?.closest("button, a, input, textarea, select, [role='button']")) return
      }
      const k = pick(e.clientX, e.clientY)
      if (fullScreen && k < 0) return
      if (!fullScreen) root.setPointerCapture?.(e.pointerId)
      drag = { active: true, moved: false, id: e.pointerId, sx: e.clientX, sy: e.clientY, lx: e.clientX, ly: e.clientY, lt: performance.now(), key: k }
      vel = [0, 0]
      if (k >= 0) pressHeld[k] = 1
      if (fullScreen) document.body.style.cursor = "grabbing"
      else root.style.cursor = "grabbing"
    }

    const onPointerMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect()
      pointer = {
        x: ((e.clientX - r.left) / Math.max(r.width, 1)) * 2 - 1,
        y: ((e.clientY - r.top) / Math.max(r.height, 1)) * 2 - 1,
        inside: true,
      }
      if (drag.active && e.pointerId === drag.id) {
        const dx = e.clientX - drag.lx
        const dy = e.clientY - drag.ly
        if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) {
          drag.moved = true
          if (drag.key >= 0) pressHeld[drag.key] = 0
        }
        if (drag.moved) {
          const k = (Math.PI * 1.0) / Math.max(Math.min(r.width, r.height), 1)
          q = qNormalize(qMul(qMul(qAxis([0, 1, 0], dx * k), qAxis(cam.right, dy * k)), q))
          const now = performance.now()
          const dt = Math.max(now - drag.lt, 1) / 1000
          vel = [vel[0] * 0.6 + ((dx * k) / dt) * 0.4, vel[1] * 0.6 + ((dy * k) / dt) * 0.4]
          drag.lt = now
        }
        drag.lx = e.clientX
        drag.ly = e.clientY
      } else {
        hover = pick(e.clientX, e.clientY)
        if (fullScreen) document.body.style.cursor = hover >= 0 ? "pointer" : ""
        else root.style.cursor = hover >= 0 ? "pointer" : "grab"
      }
    }

    const onPointerUp = (e: PointerEvent) => {
      if (!drag.active || e.pointerId !== drag.id) return
      if (performance.now() - drag.lt > 80) vel = [0, 0]
      if (!drag.moved && drag.key >= 0) {
        pressHeld[drag.key] = 0
        fire(drag.key)
      }
      drag.active = false
      if (!fullScreen) root.releasePointerCapture?.(e.pointerId)
      if (fullScreen) document.body.style.cursor = hover >= 0 ? "pointer" : ""
      else root.style.cursor = hover >= 0 ? "pointer" : "grab"
    }

    const onPointerCancel = (e: PointerEvent) => {
      if (drag.key >= 0) pressHeld[drag.key] = 0
      if (e.pointerId === drag.id) drag.active = false
    }

    const onPointerLeave = () => {
      pointer.inside = false
      if (!drag.active) hover = -1
    }

    const pointerTarget: EventTarget = fullScreen ? window : root
    pointerTarget.addEventListener("pointerdown", onPointerDown as EventListener)
    pointerTarget.addEventListener("pointermove", onPointerMove as EventListener)
    pointerTarget.addEventListener("pointerup", onPointerUp as EventListener)
    pointerTarget.addEventListener("pointercancel", onPointerCancel as EventListener)
    root.addEventListener("pointerleave", onPointerLeave)

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting)
      if (visible && !raf && !disposed) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    })
    io.observe(root)

    const frame = () => {
      raf = 0
      if (disposed || !visible) return
      const t = tuning.current
      if (t.paused) {
        raf = window.setTimeout(() => {
          if (!disposed && visible) {
            last = performance.now()
            raf = requestAnimationFrame(frame)
          }
        }, 180)
        return
      }
      const nowMs = performance.now()
      const dt = Math.min((nowMs - last) / 1000, 0.05)
      last = nowMs
      const now = (nowMs - started) / 1000

      resize()
      const W = canvas.width
      const H = canvas.height
      if (W === 0 || H === 0) {
        raf = requestAnimationFrame(frame)
        return
      }

      if (!drag.active) {
        if (Math.abs(vel[0]) + Math.abs(vel[1]) > 1e-4) {
          q = qNormalize(qMul(qMul(qAxis([0, 1, 0], vel[0] * dt), qAxis(cam.right, vel[1] * dt)), q))
          const damp = Math.exp(-dt * 2.5)
          vel = [vel[0] * damp, vel[1] * damp]
        }
      }

      const goal: [number, number] = pointer.inside && !drag.active ? [pointer.x * 0.16, pointer.y * 0.14] : [0, 0]
      const ease = 1 - Math.exp(-dt * 4)
      tilt = [tilt[0] + (goal[0] - tilt[0]) * ease, tilt[1] + (goal[1] - tilt[1]) * ease]
      const idleSway = qAxis([0, 1, 0], Math.sin(now * 0.7) * 0.08)
      const view = qNormalize(qMul(qMul(qMul(qAxis([0, 1, 0], tilt[0]), qAxis([1, 0, 0], tilt[1])), idleSway), q))

      const aspect = W / H
      const boardHalfW = (COLS * PITCH) / 2 + 0.35
      const dist = fullScreen
        ? aspect < 1.05
          ? Math.max(15.5, (boardHalfW * 1.48) / (Math.tan(FOV / 2) * aspect))
          : Math.max(17.5, (boardHalfW * 3.15) / (Math.tan(FOV / 2) * aspect))
        : Math.max(9.2, boardHalfW / (Math.tan(FOV / 2) * aspect * 0.88))
      const halfH = dist * Math.tan(FOV / 2)
      const halfW = halfH * aspect
      const offTarget = t.offset ?? [0, 0]
      const offBlend = 1 - Math.exp(-dt * 8)
      curOffset = [
        curOffset[0] + (offTarget[0] * halfW - curOffset[0]) * offBlend,
        curOffset[1] + (offTarget[1] * halfH - curOffset[1]) * offBlend,
      ]
      const eye: Vec3 = [0, 0, dist]
      const la = lookAt(eye, [0, 0, 0])
      cam = { eye, right: la.right, up: la.up, forward: la.forward, aspect }
      const proj = perspective(FOV, aspect, 0.1, 100)
      const viewProj = mul4(proj, la.m)

      const k = 1 - Math.exp(-dt * 14)
      const targetExp = clamp(t.explode ?? 0, 0, 1)
      expAmt += (targetExp - expAmt) * (1 - Math.exp(-dt * 8))

      for (let i = 0; i < count; i++) {
        const fr = frames[i]
        hoverAmt[i] += ((i === hover ? 1 : 0) - hoverAmt[i]) * k
        pressAmt[i] += (pressHeld[i] - pressAmt[i]) * (pressHeld[i] ? 1 - Math.exp(-dt * 30) : k)
        let wave = 0
        for (const r of ripples) {
          const d = Math.hypot(fr.pos[0] - r.pos[0], fr.pos[1] - r.pos[1])
          wave += ripplePulse(now - r.t0, d)
        }
        lift[i] = fr.pop + hoverAmt[i] * 0.25 - pressAmt[i] * 0.25 + wave
      }
      while (ripples.length && now - ripples[0].t0 > 4) ripples.shift()

      // Board local axes rotated by `view`: +X right, +Z up (since tile mesh +Y is up), +Y out of board
      const boardRight = qRotate(view, [1, 0, 0])
      const boardNormal = qRotate(view, [0, 0, 1])
      const boardUp = qRotate(view, [0, 1, 0])

      for (let i = 0; i < count; i++) {
        const fr = frames[i]
        const w = world[i]
        const tumbleQ = expAmt > 0.005 ? qAxis(fr.dir, expAmt * (1.8 + (i % 5) * 0.35) + now * 0.3 * expAmt) : null
        const capView = tumbleQ ? qMul(view, tumbleQ) : view

        // Tile local Y is height (out of board), X is right, Z is down
        const tx = qRotate(capView, [1, 0, 0])
        const ty = qRotate(capView, [0, 0, 1])
        const tz = qRotate(capView, [0, -1, 0])

        const burst = expAmt * 4.2
        const localPos: Vec3 = [
          fr.pos[0] + fr.dir[0] * burst,
          fr.pos[1] + fr.dir[1] * burst,
          fr.pos[2] + lift[i] * TILE_SIZE * 1.4 + fr.dir[2] * burst,
        ]
        const wp: Vec3 = [
          curOffset[0] + boardRight[0] * localPos[0] + boardUp[0] * localPos[1] + boardNormal[0] * localPos[2],
          curOffset[1] + boardRight[1] * localPos[0] + boardUp[1] * localPos[1] + boardNormal[1] * localPos[2],
          boardRight[2] * localPos[0] + boardUp[2] * localPos[1] + boardNormal[2] * localPos[2],
        ]

        w.s = TILE_SIZE
        w.x = [tx[0] * TILE_SIZE, tx[1] * TILE_SIZE, tx[2] * TILE_SIZE]
        w.y = [ty[0] * TILE_SIZE, ty[1] * TILE_SIZE, ty[2] * TILE_SIZE]
        w.z = [tz[0] * TILE_SIZE, tz[1] * TILE_SIZE, tz[2] * TILE_SIZE]
        w.p = wp
      }

      for (let i = 0; i < count; i++) {
        const w = world[i]
        const fr = frames[i]
        const o = i * STRIDE
        inst.set([w.x[0], w.x[1], w.x[2], 0, w.y[0], w.y[1], w.y[2], 0, w.z[0], w.z[1], w.z[2], 0, w.p[0], w.p[1], w.p[2], 1], o)
        inst[o + 16] = fr.level
        inst[o + 17] = 0
        inst[o + 18] = hoverAmt[i]
        inst[o + 19] = fr.shade
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, instBuf)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, inst)

      // Machined dark chassis + glowing green underplate (scaled by assembly)
      const boardVis = Math.max(0.001, 1 - expAmt * 1.35)
      const bw = (COLS * PITCH + 0.36) * boardVis
      const bh = (ROWS * PITCH + 0.36) * boardVis
      const bd = 0.22 * boardVis
      frameInst.set([
        boardRight[0] * bw, boardRight[1] * bw, boardRight[2] * bw, 0,
        boardUp[0] * bh, boardUp[1] * bh, boardUp[2] * bh, 0,
        boardNormal[0] * bd, boardNormal[1] * bd, boardNormal[2] * bd, 0,
        curOffset[0] + boardNormal[0] * 0.02, curOffset[1] + boardNormal[1] * 0.02, boardNormal[2] * 0.02, 1,
        5, 0, 0, 1,
      ], 0)
      const uw = bw + 0.12 * boardVis
      const uh = bh + 0.12 * boardVis
      const ud = 0.08 * boardVis
      frameInst.set([
        boardRight[0] * uw, boardRight[1] * uw, boardRight[2] * uw, 0,
        boardUp[0] * uh, boardUp[1] * uh, boardUp[2] * uh, 0,
        boardNormal[0] * ud, boardNormal[1] * ud, boardNormal[2] * ud, 0,
        curOffset[0] - boardNormal[0] * 0.09, curOffset[1] - boardNormal[1] * 0.09, -boardNormal[2] * 0.09, 1,
        6, 0, 0, 1,
      ], STRIDE)
      gl.bindBuffer(gl.ARRAY_BUFFER, frameBuf)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, frameInst)

      // Warm-Earth Electric Tangerine 5-level intensity scale matching page theme
      const cols = [
        ...hexToLinear("#1a1614", [0.02, 0.015, 0.012]),
        ...hexToLinear("#4a1d0d", [0.08, 0.02, 0.008]),
        ...hexToLinear("#8f3212", [0.26, 0.04, 0.01]),
        ...hexToLinear("#d44917", [0.62, 0.09, 0.015]),
        ...hexToLinear("#ff5a1f", [0.95, 0.14, 0.02]),
        ...hexToLinear("#120f0d", [0.01, 0.008, 0.006]),
        ...hexToLinear("#ff5a1f", [0.95, 0.14, 0.02]),
      ]
      const glowLin = hexToLinear(t.glow, [0.95, 0.14, 0.02])

      gl.viewport(0, 0, W, H)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)

      gl.useProgram(program)
      gl.uniformMatrix4fv(u.uViewProj, false, viewProj)
      gl.uniform3f(u.uCam, eye[0], eye[1], eye[2])
      gl.uniform3fv(u.uCols, cols)
      gl.uniform3f(u.uGlow, glowLin[0], glowLin[1], glowLin[2])
      gl.enable(gl.DEPTH_TEST)
      gl.enable(gl.CULL_FACE)

      if (expAmt < 0.35) {
        gl.bindVertexArray(boxVao.vao)
        pointInstances(frameBuf, 0)
        gl.drawElementsInstanced(gl.TRIANGLES, boxVao.count, gl.UNSIGNED_SHORT, 0, 2)
      }

      gl.bindVertexArray(tileVao.vao)
      pointInstances(instBuf, 0)
      gl.drawElementsInstanced(gl.TRIANGLES, tileVao.count, gl.UNSIGNED_SHORT, 0, count)
      gl.bindVertexArray(null)

      raf = requestAnimationFrame(frame)
    }

    try {
      program = link(gl, VERT, FRAG)
      for (const key of ["uViewProj", "uCam", "uCols", "uGlow"]) {
        u[key] = gl.getUniformLocation(program, key)
      }

      instBuf = gl.createBuffer()
      frameBuf = gl.createBuffer()
      if (!instBuf || !frameBuf) throw new Error("no buffer")
      buffers.push(instBuf, frameBuf)
      gl.bindBuffer(gl.ARRAY_BUFFER, instBuf)
      gl.bufferData(gl.ARRAY_BUFFER, inst.byteLength, gl.DYNAMIC_DRAW)
      gl.bindBuffer(gl.ARRAY_BUFFER, frameBuf)
      gl.bufferData(gl.ARRAY_BUFFER, frameInst.byteLength, gl.DYNAMIC_DRAW)

      tileVao = meshVao(buildTileMesh(), instBuf)
      boxVao = meshVao(buildBoxMesh(), frameBuf)

      resize()
      raf = requestAnimationFrame(frame)
    } catch {
      if (!disposed) setFailed(true)
    }

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      observer.disconnect()
      io.disconnect()
      pointerTarget.removeEventListener("pointerdown", onPointerDown as EventListener)
      pointerTarget.removeEventListener("pointermove", onPointerMove as EventListener)
      pointerTarget.removeEventListener("pointerup", onPointerUp as EventListener)
      pointerTarget.removeEventListener("pointercancel", onPointerCancel as EventListener)
      if (fullScreen) document.body.style.cursor = ""
      root.removeEventListener("pointerleave", onPointerLeave)
      for (const b of buffers) gl.deleteBuffer(b)
      for (const v of vaos) gl.deleteVertexArray(v)
      if (program) gl.deleteProgram(program)
    }
  }, [layoutSig])

  return (
    <div
      ref={rootRef}
      role="application"
      aria-label="3D rectangular GitHub contribution keyboard board. Drag to tilt or click a tile."
      className={"relative w-full select-none overflow-hidden outline-none " + className}
      style={{ height, background: "transparent", cursor: "grab", touchAction: "pan-y" }}
    >
      {!failed && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 block"
          style={{ width: "100%", height: "100%", maxWidth: "none" }}
        />
      )}
    </div>
  )
}
