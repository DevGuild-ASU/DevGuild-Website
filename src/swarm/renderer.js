// @ts-check
// Draws the triangle swarm with WebGL 2 and no library. The graphics card
// does all of the motion: each frame only sends a few numbers.

/** @typedef {import('./shapes.js').Shape} Shape */

const VERTEX = `#version 300 es
layout(location=0) in vec4 placeA;
layout(location=1) in vec3 colorA;
layout(location=2) in vec4 placeB;
layout(location=3) in vec3 colorB;
layout(location=4) in vec4 seed;
uniform float blend, time, entry, push;
uniform vec2 center, zoom, turn, pointer;
out vec3 color;

mat3 spin(vec3 axis, float angle) {
  float c = cos(angle), s = sin(angle), k = 1.0 - c;
  vec3 a = axis;
  return mat3(
    c + a.x*a.x*k,     a.y*a.x*k + a.z*s, a.z*a.x*k - a.y*s,
    a.x*a.y*k - a.z*s, c + a.y*a.y*k,     a.z*a.y*k + a.x*s,
    a.x*a.z*k + a.y*s, a.y*a.z*k - a.x*s, c + a.z*a.z*k);
}

void main() {
  float start = seed.x * 0.55;
  float t = smoothstep(start, start + 0.45, blend);
  float flight = sin(t * 3.14159);
  float arrive = smoothstep(seed.x * 0.6, seed.x * 0.6 + 0.4, entry);
  float loose = max(flight, 1.0 - arrive);

  vec4 place = mix(placeA, placeB, t);
  float size = abs(place.w) + 0.012 * flight;
  float way = (t < 0.5 ? placeA.w : placeB.w) < 0.0 ? -1.0 : 1.0;
  float drifting = step(place.z, -0.8);

  // In flight the triangles follow a slow curl, not a straight line.
  vec3 p = place.xyz;
  vec3 wind = vec3(
    sin(p.y * 3.1 + seed.y * 6.28 + time * 0.5),
    cos(p.x * 2.7 + seed.z * 6.28 - time * 0.4),
    sin((p.x + p.y) * 2.0 + seed.w * 6.28));
  p += wind * vec3(0.42, 0.34, 0.6) * flight;
  p += (seed.yzw - 0.5) * vec3(5.0, 4.0, 2.4) * (1.0 - arrive);
  p.y += drifting * 0.09 * sin(time * 0.35 + seed.y * 6.28);
  p.x += drifting * 0.07 * cos(time * 0.28 + seed.z * 6.28);

  // The triangle itself points left or right, and tumbles in flight.
  vec2 corner = gl_VertexID == 0 ? vec2(-0.433, -0.5) : gl_VertexID == 1 ? vec2(-0.433, 0.5) : vec2(0.433, 0.0);
  vec3 local = vec3(corner * vec2(way, 1.0) * size * 0.95, 0.0);

  // The pointer blows the triangles away from it.
  float tilt = 1.0 - drifting;
  mat3 view = spin(vec3(0.0, 1.0, 0.0), turn.x * tilt) * spin(vec3(1.0, 0.0, 0.0), turn.y * tilt);
  vec3 world = view * p;
  vec2 screen = center + world.xy * zoom;
  vec2 away = (screen - pointer) / zoom;
  float force = push * exp(-dot(away, away) * 9.0);
  world.xy += normalize(away + 0.0001) * force * (0.2 + 0.25 * seed.y);
  world.z += force * 0.7 * seed.z;

  float tumble = loose * (4.0 + 8.0 * seed.w) + force * 5.0 * (seed.w - 0.3);
  vec3 axis = normalize(seed.yzw - 0.5 + 0.001);
  mat3 roll = spin(axis, tumble);
  world += view * (roll * local);

  float depth = 1.0 / (1.0 - world.z * 0.22);
  // Light changes as a triangle turns away from the viewer.
  float facing = mix(1.0, 0.72 + 0.4 * abs((roll * vec3(0.0, 0.0, 1.0)).z), min(1.0, abs(tumble)));
  color = mix(colorA, colorB, t) * facing;
  gl_Position = vec4(center + world.xy * zoom * depth, -world.z * 0.3, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision mediump float;
in vec3 color;
out vec4 pixel;
void main() { pixel = vec4(color, 1.0); }`;

/**
 * @param {HTMLCanvasElement} canvas
 * @param {Shape[]} shapes
 */
export function createSwarm(canvas, shapes) {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true });
  if (!context) return null;
  const gl = context;

  const program = gl.createProgram();
  for (const [type, source] of /** @type {const} */ ([[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]])) {
    const shader = /** @type {WebGLShader} */ (gl.createShader(type));
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (!gl.isContextLost()) console.error(gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);

  const count = shapes[0].place.length / 4;
  const buffer = (/** @type {Float32Array} */ data) => {
    const made = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, made);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return made;
  };
  const bind = (/** @type {number} */ slot, /** @type {WebGLBuffer} */ data, /** @type {number} */ size) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, data);
    gl.enableVertexAttribArray(slot);
    gl.vertexAttribPointer(slot, size, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(slot, 1);
  };

  const buffers = shapes.map((shape) => ({ place: buffer(shape.place), color: buffer(shape.color) }));
  const seeds = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    // The first number is the start time. It follows the order of the mosaic.
    seeds.set([(i / count) * 0.7 + Math.random() * 0.3, Math.random(), Math.random(), Math.random()], i * 4);
  }
  bind(4, buffer(seeds), 4);

  const uniform = Object.fromEntries(
    ['blend', 'time', 'entry', 'push', 'center', 'zoom', 'turn', 'pointer'].map((name) => [name, gl.getUniformLocation(program, name)]),
  );
  let bound = -1;

  return {
    /**
     * @param {{ stage: number, time: number, entry: number, push: number, center: number[], zoom: number[], turn: number[], pointer: number[] }} view
     */
    draw(view) {
      const from = Math.min(shapes.length - 2, Math.floor(view.stage));
      if (from !== bound) {
        bind(0, buffers[from].place, 4);
        bind(1, buffers[from].color, 3);
        bind(2, buffers[from + 1].place, 4);
        bind(3, buffers[from + 1].color, 3);
        bound = from;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(uniform.blend, view.stage - from);
      gl.uniform1f(uniform.time, view.time);
      gl.uniform1f(uniform.entry, view.entry);
      gl.uniform1f(uniform.push, view.push);
      gl.uniform2fv(uniform.center, view.center);
      gl.uniform2fv(uniform.zoom, view.zoom);
      gl.uniform2fv(uniform.turn, view.turn);
      gl.uniform2fv(uniform.pointer, view.pointer);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 3, count);
    },
    destroy() {
      for (const pair of buffers) {
        gl.deleteBuffer(pair.place);
        gl.deleteBuffer(pair.color);
      }
      gl.deleteProgram(program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
