(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const base = document.querySelector('header a').getAttribute('href');
  const go = async (page) => { document.querySelector(`header nav a[href="${base}${page}"]`).click(); await wait(900); };
  const scrollThrough = async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo({ top: y, behavior: 'instant' }); await wait(120); }
    await wait(800);
  };

  const seen = { contexts: new Set(), textures: 0, mosaics: 0, cutouts: 0 };
  const spy = (proto, method, note) => {
    const original = proto[method];
    proto[method] = function (...args) { const out = original.apply(this, args); note(out, args); return out; };
  };
  spy(HTMLCanvasElement.prototype, 'getContext', (gl, [type]) => { if (gl && type.startsWith('webgl')) seen.contexts.add(gl); });
  spy(WebGLRenderingContext.prototype, 'texImage2D', () => seen.textures++);
  spy(CanvasRenderingContext2D.prototype, 'getImageData', (_, [, , width]) => {
    if (width === 200) seen.mosaics++;
    if (width === 604) seen.cutouts++;
  });

  const results = [];
  const check = (id, pass, detail) => results.push({ id, pass, detail });

  await go('about/'); await go(''); await scrollThrough();
  check('PERF-02', seen.contexts.size > 0, `${seen.contexts.size} contexts after scroll`);
  check('PERF-05b', seen.cutouts > 0, `${seen.cutouts} cut-outs after scroll`);

  await go('about/');
  const before = { contexts: seen.contexts.size, textures: seen.textures, mosaics: seen.mosaics, cutouts: seen.cutouts };
  const tasks = [0];
  const observer = new PerformanceObserver((l) => tasks.push(...l.getEntries().map((e) => e.duration)));
  observer.observe({ type: 'longtask' });
  await go('');
  await wait(1000);
  observer.disconnect();
  // The hero makes one context. Photos must make none.
  check('PERF-01', seen.contexts.size - before.contexts <= 1 && seen.textures === before.textures,
    `${seen.contexts.size - before.contexts} contexts, ${seen.textures - before.textures} textures`);
  check('PERF-04', seen.mosaics === before.mosaics, `${seen.mosaics - before.mosaics} mosaic reads`);
  check('PERF-05', seen.cutouts === before.cutouts, `${seen.cutouts - before.cutouts} cut-outs`);
  check('PERF-06', Math.max(...tasks) <= 50, `longest task ${Math.round(Math.max(...tasks))} ms`);

  for (let i = 0; i < 3; i++) { await go('explore/'); await scrollThrough(); await go(''); }
  const leaked = [...seen.contexts].filter((gl) => !gl.canvas.isConnected && !gl.isContextLost());
  check('PERF-03', leaked.length === 0, `${leaked.length} contexts not released`);

  await go('album/');
  const sliders = () => [...document.querySelectorAll('[aria-roledescription="carousel"]')];
  const loaded = (s) => s.querySelectorAll('img[src]').length;
  const arrival = sliders().map(loaded);
  const eager = document.querySelectorAll('[aria-roledescription="carousel"] img[loading="eager"]').length;
  sliders()[0].querySelector('[aria-label="Next slide"]').click(); await wait(300);
  const afterNext = loaded(sliders()[0]);
  await go('about/'); await go('album/');
  sliders()[0].querySelector('[aria-label="Previous slide"]').click(); await wait(300);
  const images = sliders()[0].querySelectorAll('img');
  const wraps = images[images.length - 1].hasAttribute('src');
  check('PERF-07', arrival.every((n) => n <= 3) && afterNext <= 4 && wraps && eager === 0,
    `arrival ${arrival}, after next ${afterNext}, wraps ${wraps}, eager ${eager}`);

  console.table(results);
})();
