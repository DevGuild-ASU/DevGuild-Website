// @ts-check

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import styles from './HalftonePhoto.module.css';

const VERTEX = `attribute vec2 p; varying vec2 uv;
void main() { uv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

// Lime paper and charcoal dots, like the portrait field on the ID. The dots
// grow with the dark parts of the photo. "reveal" sweeps the photo in, and
// "lens" puts the dots back around the pointer.
const FRAGMENT = `precision highp float;
varying vec2 uv;
uniform sampler2D photo;
uniform vec2 size, crop, pointer;
uniform float reveal, lens, cell;

vec3 look(vec2 at) { return texture2D(photo, (at - 0.5) * crop + 0.5).rgb; }

void main() {
  vec2 px = uv * size;
  mat2 slant = mat2(0.866, 0.5, -0.5, 0.866);
  vec2 grid = slant * px / cell;
  vec2 middle = (floor(grid) + 0.5) * cell * slant;
  float light = dot(look(middle / size), vec3(0.299, 0.587, 0.114));
  float radius = 0.68 * sqrt(1.0 - light);
  float dotted = smoothstep(radius + 0.09, radius - 0.09, length(fract(grid) - 0.5));
  vec3 lime = mix(vec3(0.82, 0.957, 0.345), vec3(0.608, 0.765, 0.012), 1.0 - uv.y);
  vec3 print = mix(lime, vec3(0.16, 0.173, 0.157), dotted);

  float front = (middle.x / size.x + 1.0 - middle.y / size.y) * 0.5;
  float clear = smoothstep(front, front + 0.16, reveal * 1.16);
  float near = smoothstep(cell * 17.0, cell * 11.0, distance(middle, pointer * size));
  // Each dot shrinks away on its own, so the edge stays crisp.
  float keep = max(1.0 - clear, near * lens);
  float hole = step(length(fract(grid) - 0.5), keep * 0.75);
  gl_FragColor = vec4(mix(look(uv), print, hole), 1.0);
}`;

/** @param {HTMLCanvasElement} canvas @param {HTMLImageElement} image */
function createPrint(canvas, image) {
  const gl = canvas.getContext('webgl', { antialias: false });
  if (!gl) return null;
  const program = /** @type {WebGLProgram} */ (gl.createProgram());
  for (const [type, source] of /** @type {const} */ ([[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]])) {
    const shader = /** @type {WebGLShader} */ (gl.createShader(type));
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, 'p');
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
  for (const [key, value] of [
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
  ]) gl.texParameteri(gl.TEXTURE_2D, key, value);
  const at = (/** @type {string} */ name) => gl.getUniformLocation(program, name);
  const spots = { size: at('size'), crop: at('crop'), pointer: at('pointer'), reveal: at('reveal'), lens: at('lens'), cell: at('cell') };

  const draw = (/** @type {{ reveal: number, lens: number, x: number, y: number }} */ state) => {
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    // The same crop as object-fit: cover
    const fit = width / height / (image.naturalWidth / image.naturalHeight);
    gl.viewport(0, 0, width, height);
    gl.uniform2f(spots.size, width, height);
    gl.uniform2f(spots.crop, Math.min(1, fit), Math.min(1, 1 / fit));
    gl.uniform2f(spots.pointer, state.x, state.y);
    gl.uniform1f(spots.reveal, state.reveal);
    gl.uniform1f(spots.lens, state.lens);
    gl.uniform1f(spots.cell, 7 * ratio);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  // Browsers allow only a few contexts. Give this one back when the photo goes.
  const release = () => gl.getExtension('WEBGL_lose_context')?.loseContext();
  return { draw, release };
}

/** @param {{ src: string, alt: string, className?: string }} props */
export default function HalftonePhoto({ src, alt, className = '' }) {
  const imageRef = useRef(/** @type {HTMLImageElement | null} */ (null));
  const canvasRef = useRef(/** @type {HTMLCanvasElement | null} */ (null));
  const still = useReducedMotion();

  useEffect(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    const frameBox = canvas?.parentElement;
    if (still || !image || !canvas || !frameBox) return;

    const state = { reveal: 0, lens: 0, x: 0.5, y: 0.5 };
    let wantLens = 0;
    let inView = false;
    let near = false;
    let frame = 0;
    let previous = 0;
    /** @type {ReturnType<typeof createPrint>} */
    let print = null;

    const render = (/** @type {number} */ now) => {
      frame = 0;
      if (!print) return;
      const step = Math.min(0.05, (now - (previous || now)) / 1000);
      previous = now;
      if (inView) state.reveal = Math.min(1, state.reveal + step / 1.3);
      state.lens += (wantLens - state.lens) * (1 - Math.exp(-step * 9));
      if (!wantLens && state.lens < 0.01) state.lens = 0;
      print.draw(state);
      // At rest, show the real photo and stop.
      const resting = state.reveal === 1 && state.lens === 0 && !wantLens;
      canvas.style.visibility = resting ? 'hidden' : 'visible';
      if (!resting && (inView || state.lens)) wake();
      else previous = 0;
    };
    const wake = () => {
      frame ||= requestAnimationFrame(render);
    };

    // A context and a texture cost time, so make them only for a photo near the screen.
    const start = () => {
      if (!near || print || !image.complete || !image.naturalWidth) return;
      try {
        print = createPrint(canvas, image);
      } catch {
        print = null; // The browser does not let this page read the photo.
      }
      wake();
    };
    image.addEventListener('load', start);

    const nearby = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near = true;
        nearby.disconnect();
        start();
      },
      { rootMargin: '200px' },
    );
    nearby.observe(frameBox);

    const watcher = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) wake();
      },
      { threshold: 0.35 },
    );
    watcher.observe(frameBox);

    const move = (/** @type {PointerEvent} */ e) => {
      if (e.pointerType === 'touch') return;
      const box = canvas.getBoundingClientRect();
      state.x = (e.clientX - box.left) / box.width;
      state.y = 1 - (e.clientY - box.top) / box.height;
      wantLens = 1;
      wake();
    };
    const leave = () => {
      wantLens = 0;
      wake();
    };
    frameBox.addEventListener('pointermove', move);
    frameBox.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      nearby.disconnect();
      print?.release();
      image.removeEventListener('load', start);
      frameBox.removeEventListener('pointermove', move);
      frameBox.removeEventListener('pointerleave', leave);
    };
  }, [still, src]);

  return (
    <div className={`${styles.photo} ${className}`}>
      <img ref={imageRef} src={src} alt={alt} loading="lazy" />
      {/* A released context cannot come back, so each run gets a new canvas. */}
      <canvas key={`${src}|${still}`} ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
