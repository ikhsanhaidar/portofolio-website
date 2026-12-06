// Transisi foto Playground di WebGL1 tanpa library: tepi bergelombang menyapu dari kanan ke kiri,
// kedua foto sedikit melengkung selama sapuan. Gambar dipotong seperti object-fit: cover.

const VERTEX = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform vec2 uRes;
uniform vec2 uFromSize;
uniform vec2 uToSize;
uniform float uProgress;
varying vec2 vUv;

vec2 cover(vec2 uv, vec2 size) {
  float rs = uRes.x / uRes.y;
  float ri = size.x / size.y;
  vec2 scale = rs > ri ? vec2(1.0, ri / rs) : vec2(rs / ri, 1.0);
  return (uv - 0.5) * scale + 0.5;
}

void main() {
  float p = uProgress;
  float strength = sin(p * 3.14159265);
  float bend = sin(vUv.y * 9.0 + p * 7.0) * 0.035 * strength;
  float edge = 1.15 - p * 1.3 + sin(vUv.y * 6.0 - p * 5.0) * 0.08 * strength;
  float mixAmount = smoothstep(edge - 0.12, edge + 0.12, vUv.x);
  vec4 from = texture2D(uFrom, cover(vUv + vec2(bend, 0.0), uFromSize));
  vec4 to = texture2D(uTo, cover(vUv - vec2(bend * (1.0 - p), 0.0), uToSize));
  gl_FragColor = mix(from, to, mixAmount);
}`;

export type StoryGL = {
  /** Gambar transisi dari foto `from` ke `to` pada progres 0–1 (menunggu tekstur `to` siap). */
  draw(from: number, to: number, progress: number): void;
  ready(index: number): Promise<void>;
  destroy(): void;
};

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

export function createStoryGL(canvas: HTMLCanvasElement, sources: string[]): StoryGL | null {
  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
  if (!gl) return null;
  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  const u = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform1i(u('uFrom'), 0);
  gl.uniform1i(u('uTo'), 1);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

  const textures: { tex: WebGLTexture; w: number; h: number }[] = [];
  const loading = new Map<number, Promise<void>>();
  let last: [number, number, number] = [0, 0, 0];
  let destroyed = false;

  const ready = (index: number) => {
    let pending = loading.get(index);
    if (!pending) {
      pending = new Promise<void>(resolve => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (destroyed) return resolve();
          const tex = gl.createTexture()!;
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          textures[index] = { tex, w: img.naturalWidth, h: img.naturalHeight };
          resolve();
        };
        // Gagal memuat: transisi tetap berjalan dengan tekstur yang ada (lihat draw).
        img.onerror = () => resolve();
        img.src = sources[index];
      });
      loading.set(index, pending);
    }
    return pending;
  };

  const draw = (from: number, to: number, progress: number) => {
    last = [from, to, progress];
    const a = textures[from] ?? textures[to];
    const b = textures[to] ?? a;
    if (!a || !b || destroyed) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u('uRes'), canvas.width, canvas.height);
    gl.uniform2f(u('uFromSize'), a.w, a.h);
    gl.uniform2f(u('uToSize'), b.w, b.h);
    gl.uniform1f(u('uProgress'), progress);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, a.tex);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, b.tex);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    draw(...last);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  return {
    draw,
    ready,
    destroy() {
      destroyed = true;
      observer.disconnect();
      for (const t of textures) if (t) gl.deleteTexture(t.tex);
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
    },
  };
}
