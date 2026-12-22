export const TRAIL = 11;
const GLYPHS = " .:-;=+/<>{}*#&@"; // sparse to dense

const VERT = `attribute vec2 p; varying vec2 uv;
void main() { uv = vec2(p.x, 1.0 - p.y); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;

const FRAG = `precision highp float;
varying vec2 uv;
uniform sampler2D photo, laptop, depth, glyphs; // depth: red for photo, green for laptop
uniform vec2 tilt, cells;
uniform vec3 trail[${TRAIL}]; // x, y, radius in units of the portrait height
uniform float time, aspect;

float hash(vec2 v) { return fract(sin(dot(v, vec2(12.9898, 78.233))) * 43758.5453); }

// Distance to all trail circles, melted together
float blob(vec2 v) {
  v += 0.012 * vec2(sin(v.y * 19.0 + time * 2.1), cos(v.x * 23.0 - time * 1.7));
  float d = 1.0;
  for (int i = 0; i < ${TRAIL}; i++) {
    if (trail[i].z < 0.001) continue;
    float c = distance(v, trail[i].xy) - trail[i].z;
    float h = max(0.07 - abs(d - c), 0.0) / 0.07;
    d = min(d, c) - h * h * 0.0175;
  }
  return d;
}

void main() {
  // Shift each pixel by its depth: near parts (arms) move against far parts (shoulder), so the photo turns.
  vec2 q = uv;
  for (int i = 0; i < 4; i++) q = uv - tilt * (texture2D(depth, q).r - 0.5);
  vec4 color = texture2D(photo, q);
  vec2 l = uv;
  for (int i = 0; i < 4; i++) l = uv - tilt * (texture2D(depth, l).g - 0.5);

  float d = blob(vec2(uv.x * aspect, uv.y));
  float inside = smoothstep(0.003, -0.003, d);
  if (inside > 0.0) {
    // Developer version: the laptop photo typed out in code characters
    vec4 dev = texture2D(laptop, l);
    vec2 cell = floor(l * cells);
    vec4 s = texture2D(laptop, (cell + 0.5) / cells);
    float light = pow(dot(s.rgb, vec3(0.3, 0.59, 0.11)), 0.7);
    light = clamp(light * 1.9 - 0.38, 0.06, 1.0);
    float flicker = hash(cell + floor(time * 5.0 + hash(cell) * 7.0)) - 0.5;
    float index = clamp(floor(light * 14.0 + 1.0 + flicker * 2.5), 1.0, 15.0);
    float ink = texture2D(glyphs, vec2((index + fract(l.x * cells.x)) / 16.0, fract(l.y * cells.y))).r;
    vec3 tone = mix(vec3(0.36, 0.42, 0.25), vec3(0.93, 0.97, 0.80), light);
    // A dim duotone of the photo under the characters keeps the face readable
    float under = clamp(pow(dot(dev.rgb, vec3(0.3, 0.59, 0.11)), 0.7) * 1.9 - 0.38, 0.0, 1.0);
    vec3 code = mix(mix(vec3(0.07, 0.075, 0.06), vec3(0.40, 0.47, 0.28), under), tone, ink);
    code = mix(code, vec3(0.80, 0.90, 0.55), smoothstep(-0.007, -0.002, d));
    color = mix(color, vec4(code * dev.a, dev.a), inside);
  }
  gl_FragColor = color;
}`;

const load = async (src: string) => {
  const img = new Image();
  img.src = src;
  await img.decode();
  return img;
};

function drawGlyphs(w: number, h: number) {
  const atlas = document.createElement("canvas");
  atlas.width = w * GLYPHS.length;
  atlas.height = h;
  const ctx = atlas.getContext("2d")!;
  ctx.font = `700 ${Math.round(h * 0.95)}px ui-monospace, Consolas, monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff";
  [...GLYPHS].forEach((g, i) => ctx.fillText(g, (i + 0.5) * w, h * 0.52));
  return atlas;
}

/** Returns a draw function, or null when WebGL is unavailable. */
export async function createDepthPortrait(canvas: HTMLCanvasElement) {
  const images = await Promise.all(["/portrait.webp", "/portrait-laptop.webp", "/portrait-depth.webp"].map(load));
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("Portrait shader failed:", gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const upload = (img: TexImageSource) => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  ["photo", "laptop", "depth", "glyphs"].forEach((name, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.uniform1i(at(name), unit);
    if (images[unit]) upload(images[unit]);
  });
  const u = { tilt: at("tilt"), cells: at("cells"), trail: at("trail"), time: at("time"), aspect: at("aspect") };

  return (x: number, y: number, trail: Float32Array, time: number) => {
    const dpr = Math.min(devicePixelRatio, 2);
    const w = Math.round(canvas.clientWidth * dpr);
    const h = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      // The glyph texture stays on the active unit and matches the cell size, so characters are crisp.
      const cols = Math.min(Math.max(Math.round(canvas.clientWidth / 6.5), 80), 170);
      upload(drawGlyphs(Math.ceil(w / cols), Math.ceil((w / cols) * 1.35)));
      gl.uniform2f(u.cells, cols, Math.round(h / ((w / cols) * 1.35)));
      gl.uniform1f(u.aspect, w / h);
    }
    gl.uniform2f(u.tilt, x * 0.03, y * 0.02);
    gl.uniform3fv(u.trail, trail);
    gl.uniform1f(u.time, time);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}
