/**
 * Raw WebGL "steam press" photo transition for the home story.
 * One full-frame quad, two textures: the current photo and the next. A warm
 * press line sweeps left to right; ahead of it the old print shimmers in the
 * heat, behind it the new print lies flat. Archive photos get a duotone.
 */

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }
`

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTexA;
uniform sampler2D uTexB;
uniform vec2 uRes;
uniform vec2 uSizeA;
uniform vec2 uSizeB;
uniform float uM;
uniform float uZoomA;
uniform float uZoomB;
uniform float uToneA;
uniform float uToneB;
uniform vec2 uFocusA;
uniform vec2 uFocusB;
uniform float uTime;
uniform float uMotion;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

// object-fit: cover, with a focal point and a slow zoom
vec2 cover(vec2 uv, vec2 img, float zoom, vec2 focus){
  float rf = uRes.x / uRes.y;
  float ri = img.x / img.y;
  vec2 s = rf > ri ? vec2(1.0, ri / rf) : vec2(rf / ri, 1.0);
  vec2 slack = 1.0 - s / zoom;
  vec2 origin = slack * focus;
  return origin + uv * s / zoom;
}

vec3 tone(vec3 c, float amount){
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  vec3 ink = vec3(0.02, 0.12, 0.30);
  vec3 paper = vec3(0.93, 0.96, 0.99);
  vec3 duo = mix(ink, paper, smoothstep(0.04, 0.96, l));
  return mix(c, duo, amount);
}

vec3 sampleImg(sampler2D t, vec2 uv){ return texture2D(t, vec2(uv.x, 1.0 - uv.y)).rgb; }

void main(){
  float x = vUv.x;
  float active = step(0.0001, uM) * step(uM, 0.9999);
  float edge = mix(-0.08, 1.08, uM);
  float ahead = clamp(1.0 - (x - edge) / 0.22, 0.0, 1.0) * step(edge, x) * active;

  // heat shimmer just ahead of the press line
  vec2 uvA = vUv;
  float sh = ahead * ahead * uMotion;
  uvA.x += sin(vUv.y * 62.0 + uTime * 5.0) * 0.0035 * sh;
  uvA.y += sin(vUv.x * 48.0 - uTime * 3.0) * 0.0022 * sh;

  vec3 a = tone(sampleImg(uTexA, cover(uvA, uSizeA, uZoomA, uFocusA)), uToneA);
  vec3 b = tone(sampleImg(uTexB, cover(vUv, uSizeB, uZoomB, uFocusB)), uToneB);
  float mask = smoothstep(edge - 0.004, edge + 0.004, x);
  vec3 col = mix(b, a, mask);

  // the press line: a thin warm glow, with steam lifting just behind it
  float d = x - edge;
  float glow = exp(-pow(d / 0.010, 2.0)) * active;
  float behind = clamp(-d / 0.16, 0.0, 1.0);
  float steam = behind * (1.0 - behind) * 4.0 * active;
  float n = noise(vec2(vUv.x * 9.0, vUv.y * 5.0 - uTime * 0.9)) * noise(vec2(vUv.x * 21.0 + 3.0, vUv.y * 11.0 - uTime * 1.6));
  col += vec3(0.72, 0.88, 1.0) * glow * 0.7;
  col = mix(col, vec3(0.94, 0.95, 0.97), steam * n * 0.35 * uMotion);

  // at rest the press is still warm: a faint haze lifts off the lower edge of the print
  float low = smoothstep(0.62, 0.0, vUv.y);
  float haze = noise(vec2(vUv.x * 3.2 + uTime * 0.05, vUv.y * 2.4 - uTime * 0.16));
  haze *= noise(vec2(vUv.x * 7.0 - uTime * 0.04, vUv.y * 5.0 - uTime * 0.27));
  col = mix(col, vec3(0.90, 0.94, 0.98), low * haze * 0.22 * uMotion);

  // print finish: soft vignette and a fine, slowly moving grain
  vec2 v = vUv - 0.5;
  col *= 1.0 - dot(v, v) * 0.35;
  float g = hash(floor(vUv * uRes / 1.5) + floor(uTime * 12.0) * uMotion) - 0.5;
  col += g * 0.035;

  gl_FragColor = vec4(col, 1.0);
}
`

export type Slide = { src: string; w: number; h: number; tone: number; focus: [number, number] }

export type PressFrame = {
  a: number
  b: number
  m: number
  zoomA: number
  zoomB: number
  time: number
  motion: number
}

type Tex = { tex: WebGLTexture; w: number; h: number }

export class PressScene {
  private gl: WebGLRenderingContext
  private prog: WebGLProgram
  private u: Record<string, WebGLUniformLocation | null> = {}
  private textures: (Tex | null)[]
  private buffer: WebGLBuffer
  private w = 1
  private h = 1

  constructor(
    private canvas: HTMLCanvasElement,
    private slides: Slide[],
    gl: WebGLRenderingContext,
  ) {
    this.gl = gl
    this.textures = slides.map(() => null)
    this.prog = this.link()
    gl.useProgram(this.prog)
    this.buffer = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(this.prog, "aPos")
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    for (const n of ["uTexA", "uTexB", "uRes", "uSizeA", "uSizeB", "uM", "uZoomA", "uZoomB", "uToneA", "uToneB", "uFocusA", "uFocusB", "uTime", "uMotion"])
      this.u[n] = gl.getUniformLocation(this.prog, n)
    gl.uniform1i(this.u.uTexA, 0)
    gl.uniform1i(this.u.uTexB, 1)
  }

  static create(canvas: HTMLCanvasElement): WebGLRenderingContext | null {
    try {
      const opts: WebGLContextAttributes = { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance" }
      return (canvas.getContext("webgl", opts) || canvas.getContext("experimental-webgl", opts)) as WebGLRenderingContext | null
    } catch {
      return null
    }
  }

  private shader(type: number, src: string) {
    const gl = this.gl
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader")
    return s
  }

  private link() {
    const gl = this.gl
    const p = gl.createProgram()!
    gl.attachShader(p, this.shader(gl.VERTEX_SHADER, VERT))
    gl.attachShader(p, this.shader(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link")
    return p
  }

  has(i: number) {
    return !!this.textures[i]
  }

  upload(i: number, source: TexImageSource, w: number, h: number) {
    const gl = this.gl
    const tex = gl.createTexture()!
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source)
    this.textures[i] = { tex, w, h }
  }

  resize(cssW: number, cssH: number, dprCap: number) {
    const dpr = Math.min(window.devicePixelRatio || 1, dprCap)
    this.w = Math.max(1, Math.round(cssW * dpr))
    this.h = Math.max(1, Math.round(cssH * dpr))
    if (this.canvas.width !== this.w || this.canvas.height !== this.h) {
      this.canvas.width = this.w
      this.canvas.height = this.h
    }
    this.gl.viewport(0, 0, this.w, this.h)
  }

  render(f: PressFrame) {
    const gl = this.gl
    const A = this.textures[f.a]
    const B = this.textures[f.b] ?? A
    if (!A || !B) return false
    const sa = this.slides[f.a]
    const sb = this.slides[f.b]
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, A.tex)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, B.tex)
    gl.uniform2f(this.u.uRes, this.w, this.h)
    gl.uniform2f(this.u.uSizeA, A.w, A.h)
    gl.uniform2f(this.u.uSizeB, B.w, B.h)
    gl.uniform1f(this.u.uM, f.m)
    gl.uniform1f(this.u.uZoomA, f.zoomA)
    gl.uniform1f(this.u.uZoomB, f.zoomB)
    gl.uniform1f(this.u.uToneA, sa.tone)
    gl.uniform1f(this.u.uToneB, sb.tone)
    gl.uniform2f(this.u.uFocusA, sa.focus[0], sa.focus[1])
    gl.uniform2f(this.u.uFocusB, sb.focus[0], sb.focus[1])
    gl.uniform1f(this.u.uTime, f.time)
    gl.uniform1f(this.u.uMotion, f.motion)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    return true
  }

  dispose() {
    const gl = this.gl
    for (const t of this.textures) if (t) gl.deleteTexture(t.tex)
    gl.deleteBuffer(this.buffer)
    gl.deleteProgram(this.prog)
  }
}
