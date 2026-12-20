import { ANIMALS } from './animals.js';

const $ = (s, el = document) => el.querySelector(s);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const byId = Object.fromEntries(ANIMALS.map((a) => [a.id, a]));

const grid = $('#grid');
const stage = $('#stage');
const backdrop = $('.backdrop', stage);
const card = $('#card');
const frontArt = $('.front .art', card);
const labels = card.querySelectorAll('.label');
const photo = $('.photo', card);

/* ---------------- Settings ---------------- */

const settings = Object.assign(
  { sayName: true, showPhoto: true },
  JSON.parse(localStorage.getItem('settings') || '{}'),
);
const saveSettings = () => localStorage.setItem('settings', JSON.stringify(settings));

/* ---------------- Audio ---------------- */

const AC = window.AudioContext || window.webkitAudioContext;
const ctx = new AC();
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
const master = ctx.createGain();
master.connect(ctx.destination);

const decode = (data) => new Promise((res, rej) => ctx.decodeAudioData(data, res, rej));

async function loadBuffer(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return decode(await res.arrayBuffer());
}

// id -> { name: Promise<AudioBuffer>, call: Promise<AudioBuffer> }
const clips = {};
for (const a of ANIMALS) {
  clips[a.id] = {
    name: loadBuffer(`media/names/${a.id}.m4a`).catch(() => null),
    call: loadBuffer(`media/calls/${a.id}.m4a`).catch(() => null),
  };
}

const customVoice = {}; // id -> AudioBuffer recorded by a grown-up

function unlockAudio() {
  if (ctx.state !== 'running') {
    ctx.resume();
    // a silent blip inside the gesture makes older iOS fully unlock
    const b = ctx.createBuffer(1, 1, 22050);
    const s = ctx.createBufferSource();
    s.buffer = b;
    s.connect(master);
    s.start(0);
  }
}

let voices = [];
function stopAll(fade = 0.08) {
  const t = ctx.currentTime;
  for (const v of voices) {
    try {
      v.gain.gain.cancelScheduledValues(t);
      v.gain.gain.setValueAtTime(v.gain.gain.value, t);
      v.gain.gain.linearRampToValueAtTime(0, t + fade);
      v.src.stop(t + fade + 0.02);
    } catch {}
  }
  voices = [];
}

function play(buffer) {
  return new Promise((resolve) => {
    if (!buffer) return resolve(false);
    const src = ctx.createBufferSource();
    const gain = ctx.createGain();
    src.buffer = buffer;
    src.connect(gain).connect(master);
    const v = { src, gain };
    src.onended = () => {
      voices = voices.filter((x) => x !== v);
      resolve(true);
    };
    voices.push(v);
    src.start();
  });
}

// Trim silence and even out the level of a home recording.
function tidy(buf) {
  const n = buf.length;
  const sr = buf.sampleRate;
  const mono = new Float32Array(n);
  for (let c = 0; c < buf.numberOfChannels; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < n; i++) mono[i] += d[i] / buf.numberOfChannels;
  }
  let peak = 0;
  for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(mono[i]));
  if (peak < 0.003) return buf;
  const th = Math.max(0.015, peak * 0.1);
  let s = 0;
  while (s < n && Math.abs(mono[s]) < th) s++;
  let e = n - 1;
  while (e > s && Math.abs(mono[e]) < th) e--;
  s = Math.max(0, s - Math.round(sr * 0.05));
  e = Math.min(n, e + Math.round(sr * 0.15));
  const len = Math.max(1, e - s);
  const out = ctx.createBuffer(1, len, sr);
  const o = out.getChannelData(0);
  const g = Math.min(6, 0.85 / peak);
  const fade = Math.round(sr * 0.012);
  for (let i = 0; i < len; i++) {
    let k = 1;
    if (i < fade) k = i / fade;
    else if (i > len - fade) k = (len - i) / fade;
    o[i] = mono[s + i] * g * k;
  }
  return out;
}

/* ---------------- Saved recordings (IndexedDB) ---------------- */

let dbp;
const db = () => (dbp ||= new Promise((res, rej) => {
  const r = indexedDB.open('wild-animal-sounds', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('voices');
  r.onsuccess = () => res(r.result);
  r.onerror = () => rej(r.error);
}));

async function store(mode, fn) {
  const d = await db();
  return new Promise((res, rej) => {
    const tx = d.transaction('voices', mode);
    const req = fn(tx.objectStore('voices'));
    tx.oncomplete = () => res(req && req.result);
    tx.onerror = () => rej(tx.error);
  });
}
const voiceGet = (id) => store('readonly', (s) => s.get(id));
const voicePut = (id, v) => store('readwrite', (s) => s.put(v, id));
const voiceDel = (id) => store('readwrite', (s) => s.delete(id));
const voiceKeys = () => store('readonly', (s) => s.getAllKeys());

async function loadCustom(id, data) {
  try {
    customVoice[id] = tidy(await decode(data.slice(0)));
  } catch {
    delete customVoice[id];
  }
}

(async () => {
  try {
    for (const id of await voiceKeys()) {
      const v = await voiceGet(id);
      if (v && v.data) await loadCustom(id, v.data);
    }
  } catch {}
})();

/* ---------------- Grid ---------------- */

grid.innerHTML = ANIMALS.map((a, i) => `
  <button class="tile" data-id="${a.id}" style="--bg:${a.bg};--i:${i}" aria-label="${a.name}">
    <div class="art">${a.svg}</div>
    <div class="label">${a.name}</div>
  </button>`).join('');

// Warm the photo cache so the flip is instant.
const photos = {};
window.addEventListener('load', () => {
  ANIMALS.forEach((a, i) => setTimeout(() => {
    const img = new Image();
    img.decoding = 'async';
    img.src = `media/photos/${a.id}.jpg`;
    photos[a.id] = img;
  }, 300 + i * 60));
});

grid.addEventListener('pointerdown', (e) => {
  unlockAudio();
  const tile = e.target.closest('.tile');
  if (!tile || state.open || state.opening) return;
  state.opening = true;
  tile.classList.add('pressed');
  setTimeout(() => {
    tile.classList.remove('pressed');
    openAnimal(byId[tile.dataset.id], tile);
  }, 110);
});

/* ---------------- Stage ---------------- */

const state = { open: null, tile: null, opening: false, openedAt: 0, box: null };
let session = 0;   // bumps on every open/close, cancels stale sequences
let callRun = 0;   // bumps on every call replay
let closeTimer = 0;

function cardBox(aspect) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let h = vh * 0.84;
  let w = h * aspect;
  if (w > vw * 0.9) { w = vw * 0.9; h = w / aspect; }
  return { w, h, x: (vw - w) / 2, y: (vh - h) / 2 };
}

function fromTransform(tile, box) {
  const r = tile.getBoundingClientRect();
  return `translate(${r.left - box.x}px, ${r.top - box.y}px) scale(${r.width / box.w})`;
}

async function openAnimal(a, tile) {
  const run = ++session;
  state.open = a;
  state.tile = tile;
  state.openedAt = performance.now();

  card.style.setProperty('--bg', a.bg);
  frontArt.innerHTML = a.svg;
  labels.forEach((l) => (l.textContent = a.name));
  card.classList.remove('flipped', 'calling', 'speaking', 'closing');
  photo.src = `media/photos/${a.id}.jpg`;
  photo.style.objectPosition = a.focus || '50% 50%';

  const r = tile.getBoundingClientRect();
  const box = (state.box = cardBox(r.width / r.height));
  Object.assign(card.style, {
    left: `${box.x}px`, top: `${box.y}px`, width: `${box.w}px`, height: `${box.h}px`,
  });

  stage.hidden = false;
  tile.classList.add('hidden-source');
  backdrop.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, fill: 'both' });
  card.animate(
    [{ transform: fromTransform(tile, box) }, { transform: 'none' }],
    { duration: 640, easing: 'cubic-bezier(.3, 1.22, .45, 1)' },
  );
  state.opening = false;

  await sleep(160);
  if (run !== session) return;

  if (settings.sayName) {
    const nameBuf = customVoice[a.id] || (await clips[a.id].name);
    if (run !== session) return;
    if (nameBuf) {
      card.classList.add('speaking');
      await play(nameBuf);
      card.classList.remove('speaking');
      if (run !== session) return;
      await sleep(160);
    }
  } else {
    await sleep(280);
  }
  if (run !== session) return;

  if (settings.showPhoto) {
    try { await photo.decode(); } catch {}
    if (run !== session) return;
    if (photo.naturalWidth) card.classList.add('flipped');
  }
  playCall(run);
}

async function playCall(run) {
  const me = ++callRun;
  clearTimeout(closeTimer);
  const buf = await clips[state.open.id].call;
  if (run !== session || me !== callRun) return;
  stopAll(0.05);
  card.classList.add('calling');
  await play(buf);
  if (run !== session || me !== callRun) return;
  card.classList.remove('calling');
  closeTimer = setTimeout(closeAnimal, 1500);
}

function closeAnimal({ instant = false } = {}) {
  if (!state.open) return;
  session++;
  callRun++;
  clearTimeout(closeTimer);
  stopAll(0.3);
  const { tile, box } = state;
  state.open = null;

  const finish = () => {
    stage.hidden = true;
    tile.classList.remove('hidden-source');
    card.getAnimations().forEach((an) => an.cancel());
    backdrop.getAnimations().forEach((an) => an.cancel());
    card.classList.remove('flipped', 'calling', 'speaking', 'closing');
  };
  if (instant) return finish();

  card.classList.add('closing');
  card.classList.remove('flipped', 'calling', 'speaking');
  backdrop.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, fill: 'both' });
  const an = card.animate(
    [{ transform: 'none' }, { transform: fromTransform(tile, box) }],
    { duration: 520, easing: 'cubic-bezier(.45, 0, .2, 1)', fill: 'forwards' },
  );
  an.onfinish = finish;
}

stage.addEventListener('pointerdown', (e) => {
  unlockAudio();
  if (!state.open || performance.now() - state.openedAt < 400) return;
  if (card.contains(e.target)) {
    // tap the animal again → hear it again
    card.classList.remove('bump');
    void card.offsetWidth;
    card.classList.add('bump');
    if (!card.classList.contains('speaking')) playCall(session);
  } else {
    closeAnimal();
  }
});

window.addEventListener('resize', () => closeAnimal({ instant: true }));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) closeAnimal({ instant: true });
});

/* ---------------- Toddler-proofing ---------------- */

['gesturestart', 'gesturechange', 'dblclick', 'contextmenu', 'selectstart'].forEach((t) =>
  document.addEventListener(t, (e) => {
    if (!e.target.closest || !e.target.closest('.sheet-body')) e.preventDefault();
  }, { passive: false }));
document.addEventListener('touchmove', (e) => {
  if (!e.target.closest('.sheet-body')) e.preventDefault();
}, { passive: false });

/* ---------------- Grown-ups gate ---------------- */

const parentBtn = $('#parentBtn');
const holdHint = $('#holdHint');
let holdTimer = 0;
const cancelHold = () => {
  clearTimeout(holdTimer);
  parentBtn.classList.remove('holding');
  holdHint.classList.remove('show');
};
parentBtn.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  parentBtn.setPointerCapture?.(e.pointerId);
  parentBtn.classList.add('holding');
  holdHint.classList.add('show');
  holdTimer = setTimeout(() => { cancelHold(); openPanel(); }, 2000);
});
['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => parentBtn.addEventListener(t, cancelHold));

/* ---------------- Grown-ups panel ---------------- */

const panel = $('#panel');
const voiceList = $('#voiceList');
const optName = $('#optName');
const optPhoto = $('#optPhoto');

optName.checked = settings.sayName;
optPhoto.checked = settings.showPhoto;
optName.addEventListener('change', () => { settings.sayName = optName.checked; saveSettings(); });
optPhoto.addEventListener('change', () => { settings.showPhoto = optPhoto.checked; saveSettings(); });

function renderVoiceRow(a) {
  const li = voiceList.querySelector(`[data-id="${a.id}"]`) || document.createElement('li');
  li.dataset.id = a.id;
  const mine = !!customVoice[a.id];
  const recording = rec && rec.id === a.id;
  li.innerHTML = `
    <div class="thumb" style="background:${a.bg}">${a.svg}</div>
    <div class="vname">${a.name}<small>${recording ? 'Recording… tap Stop' : mine ? 'Your voice' : 'Built-in voice'}</small></div>
    <div class="actions">
      <button class="btn" data-act="play" aria-label="Play ${a.name}">▶︎</button>
      <button class="btn rec ${recording ? 'on' : ''}" data-act="rec">${recording ? 'Stop' : mine ? 'Redo' : 'Record'}</button>
      <button class="btn ghost" data-act="reset" ${mine ? '' : 'disabled'} aria-label="Use built-in voice">Reset</button>
    </div>`;
  return li;
}

function renderVoices() {
  voiceList.replaceChildren(...ANIMALS.map(renderVoiceRow));
}

voiceList.addEventListener('click', async (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  unlockAudio();
  const id = btn.closest('li').dataset.id;
  const act = btn.dataset.act;
  if (act === 'play') {
    stopAll();
    play(customVoice[id] || (await clips[id].name));
  } else if (act === 'rec') {
    toggleRecord(id);
  } else if (act === 'reset') {
    await voiceDel(id);
    delete customVoice[id];
    renderVoiceRow(byId[id]);
  }
});

let rec = null;
async function toggleRecord(id) {
  if (rec) {
    const same = rec.id === id;
    rec.stop();
    if (same) return;
    await sleep(150);
  }
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true },
    });
  } catch {
    alert('To record, allow microphone access for this app (Settings → Safari → Microphone), then try again.');
    return;
  }
  const types = ['audio/mp4', 'audio/aac', 'audio/webm;codecs=opus', 'audio/webm'];
  const mime = types.find((t) => window.MediaRecorder && MediaRecorder.isTypeSupported?.(t)) || '';
  const mr = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
  const chunks = [];
  let auto = 0;
  mr.ondataavailable = (ev) => ev.data && ev.data.size && chunks.push(ev.data);
  mr.onstop = async () => {
    clearTimeout(auto);
    stream.getTracks().forEach((t) => t.stop());
    if (rec && rec.mr === mr) rec = null;
    const blob = new Blob(chunks, { type: mr.mimeType || mime || 'audio/mp4' });
    const data = await blob.arrayBuffer();
    if (data.byteLength > 1000) {
      await voicePut(id, { type: blob.type, data });
      await loadCustom(id, data);
    }
    renderVoiceRow(byId[id]);
    if (customVoice[id]) { await sleep(250); stopAll(); play(customVoice[id]); }
  };
  rec = { id, mr, stop: () => mr.state !== 'inactive' && mr.stop() };
  mr.start();
  auto = setTimeout(() => rec && rec.mr === mr && rec.stop(), 4000);
  renderVoiceRow(byId[id]);
}

let creditsLoaded = false;
async function loadCredits() {
  if (creditsLoaded) return;
  try {
    const list = await (await fetch('media/credits.json')).json();
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    $('#credits').innerHTML = list.map((c) => `
      <li><b>${esc(c.animal)} · ${esc(c.kind)}</b> — “${esc(c.title)}” by ${esc(c.author)}, ${esc(c.license)}.
      <a href="${esc(c.source)}" target="_blank" rel="noopener">Source</a></li>`).join('');
    creditsLoaded = true;
  } catch {}
}

function openPanel() {
  closeAnimal({ instant: true });
  renderVoices();
  loadCredits();
  panel.hidden = false;
}
function closePanel() {
  if (rec) rec.stop();
  panel.hidden = true;
}
$('#panelDone').addEventListener('click', closePanel);
panel.addEventListener('pointerdown', (e) => { if (e.target === panel) closePanel(); });

/* ---------------- Offline ---------------- */

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
