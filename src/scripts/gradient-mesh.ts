// Animated gradient mesh rendered with a single WebGL fragment shader.
// Every <canvas data-mesh> on the page gets its own instance. No dependencies.

type RGB = [number, number, number];

const PALETTES: Record<"dark" | "light", { colors: RGB[]; base: RGB }> = {
  dark: {
    base: hex("#07070c"),
    colors: [hex("#1b1464"), hex("#7c3aed"), hex("#ff4d6d"), hex("#ff9f43"), hex("#14d8c4")],
  },
  light: {
    base: hex("#f6f4ef"),
    colors: [hex("#c7d2fe"), hex("#a78bfa"), hex("#fb7185"), hex("#fdba74"), hex("#5eead4")],
  },
};

const VERT = `
attribute vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uMouseAmt;
uniform float uSeed;
uniform float uFade;
uniform vec3 uBase;
uniform vec3 uC0;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;
uniform vec3 uC4;

// Simplex noise (Ashima Arts / Stefan Gustavson, MIT)
vec3 permute(vec3 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 m = vec2(uMouse.x * aspect, uMouse.y);
  float t = uTime * 0.06 + uSeed;

  // Pull the field gently toward the cursor.
  vec2 toM = m - p;
  float md = length(toM);
  p += toM * 0.18 * uMouseAmt * exp(-md * 2.5);

  // Domain warp for the liquid, folded look.
  vec2 q = vec2(snoise(p * 0.9 + vec2(t, -t * 0.7)), snoise(p * 0.9 + vec2(-t * 0.8, t) + 7.3));
  vec2 r = p + q * 0.55;

  float n0 = snoise(r * 1.1 + t * 0.9);
  float n1 = snoise(r * 1.4 - t * 0.7 + 13.0);
  float n2 = snoise(r * 0.8 + vec2(t * 0.5, -t * 0.6) + 31.0);
  float n3 = snoise(r * 1.7 + vec2(-t, t * 0.4) + 47.0);

  vec3 col = uC0;
  col = mix(col, uC1, smoothstep(-0.55, 0.65, n0));
  col = mix(col, uC2, smoothstep(0.05, 0.85, n1) * 0.85);
  col = mix(col, uC3, smoothstep(0.30, 0.95, n2) * 0.75);
  col = mix(col, uC4, smoothstep(0.45, 1.00, n3) * 0.55);

  // Soft highlight that follows the cursor.
  col += 0.12 * uMouseAmt * exp(-md * 4.0) * (uC3 + uC2) * 0.5;

  // Fade into the page colour toward the bottom edge (uFade = 0 disables).
  float fade = smoothstep(0.0, 0.45, uv.y);
  col = mix(uBase, col, mix(1.0, fade, uFade));

  // Film grain keeps gradients from banding.
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.045;

  gl_FragColor = vec4(col, 1.0);
}
`;

function hex(h: string): RGB {
  const n = parseInt(h.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function currentTheme(): "dark" | "light" {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
  return s;
}

function mount(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return; // CSS fallback gradient stays visible

  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const uRes = u("uRes"), uTime = u("uTime"), uMouse = u("uMouse"), uMouseAmt = u("uMouseAmt");
  gl.uniform1f(u("uSeed"), Number(canvas.dataset.seed ?? 0));
  gl.uniform1f(u("uFade"), canvas.dataset.fade === "false" ? 0 : 1);

  const applyPalette = () => {
    const pal = PALETTES[currentTheme()];
    gl.uniform3fv(u("uBase"), pal.base);
    pal.colors.forEach((c, i) => gl.uniform3fv(u(`uC${i}`), c));
  };
  applyPalette();

  // Render below native resolution: the image is soft anyway, and it keeps the GPU cool.
  const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.6;
  const resize = () => {
    const w = Math.max(1, Math.round(canvas.clientWidth * scale));
    const h = Math.max(1, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform2f(uRes, w, h);
  };

  const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, amt: 0, tamt: 0 };
  const target = canvas.closest("section") ?? canvas;
  target.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.tx = ((e as PointerEvent).clientX - rect.left) / rect.width;
    mouse.ty = 1 - ((e as PointerEvent).clientY - rect.top) / rect.height;
    mouse.tamt = 1;
  });
  target.addEventListener("pointerleave", () => (mouse.tamt = 0));

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let visible = true;
  let raf = 0;
  let last = performance.now();
  let time = 8 + Math.random() * 20;

  const frame = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    time += dt;
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;
    mouse.amt += (mouse.tamt - mouse.amt) * 0.04;
    resize();
    gl.uniform1f(uTime, time);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.uniform1f(uMouseAmt, mouse.amt);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.classList.add("is-ready");
    if (visible && !reduced.matches && !document.hidden) raf = requestAnimationFrame(frame);
    else raf = 0;
  };
  const start = () => {
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
  }).observe(canvas);
  document.addEventListener("visibilitychange", () => !document.hidden && start());
  reduced.addEventListener("change", start);
  window.addEventListener("resize", () => {
    if (!raf) requestAnimationFrame(frame); // redraw a still frame
  });
  document.addEventListener("themechange", () => {
    applyPalette();
    if (!raf) requestAnimationFrame(frame);
  });
  start();
}

document.querySelectorAll<HTMLCanvasElement>("canvas[data-mesh]").forEach((c) => {
  try {
    mount(c);
  } catch (err) {
    console.warn("gradient mesh disabled:", err);
  }
});
