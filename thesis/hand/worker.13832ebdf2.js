// 손 인식은 작업자에서 돌려 화면을 막지 않는다. 같은 사이트 말고는 접속하지 않는다
const realFetch = self.fetch.bind(self);
self.fetch = (u, i) => { const s = String(u && u.url || u); return /^(blob|data):/.test(s) || new URL(s, location.href).origin === location.origin ? realFetch(u, i) : Promise.reject(new TypeError('blocked')); };
self.XMLHttpRequest = undefined;
let lm = null, make, dg, blank;
async function use(want) {
  const old = lm; lm = null; if (old) old.close();
  try { const n = await make(want); n.detectForVideo(blank, 1); lm = n; dg = want; } catch (e) { if (want === 'CPU') throw e; lm = await make('CPU'); lm.detectForVideo(blank, 1); dg = 'CPU'; }
  postMessage({ ready: true, dg });
}
let base = 0;
self.onmessage = async e => {
  const m = e.data;
  try {
    if (m.init) {
      const url = (b, type) => URL.createObjectURL(new Blob([b], { type })), mod = { exports: {} };
      new Function('exports', 'module', m.bundle)(mod.exports, mod);
      const loader = url(m.loader, 'text/javascript'), wasm = url(m.wasm, 'application/wasm');
      make = d => mod.exports.HandLandmarker.createFromOptions({ wasmLoaderPath: loader, wasmBinaryPath: wasm },
        { baseOptions: { modelAssetBuffer: m.model.slice(), delegate: d }, runningMode: 'VIDEO', numHands: 2, minHandDetectionConfidence: .4, minHandPresenceConfidence: .5, minTrackingConfidence: .5 });
      blank = new OffscreenCanvas(64, 64); blank.getContext('2d').fillRect(0, 0, 64, 64); await use(m.dg);
    } else if (m.use) await use(m.use);
    else {
      if (!lm) { m.frame.close(); return postMessage({ skip: 1 }); }
      const t0 = performance.now(), r = lm.detectForVideo(m.frame, m.t), ms = performance.now() - t0; m.frame.close();
      postMessage({ roi: m.roi, ms, t: m.t, dg, p: r.landmarks, w: r.worldLandmarks, h: (r.handedness || r.handednesses).map(x => x[0].categoryName) });
    }
  } catch (err) {
    if (m.frame) m.frame.close(); const error = String(err && err.message || err);
    if (!m.init && !m.use && dg === 'GPU') { try { await use('CPU'); } catch {} postMessage({ skip: 1, error }); } else postMessage({ error, fatal: !!(m.init || m.use) });
  }
};
