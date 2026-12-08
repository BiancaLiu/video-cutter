// 語音辨識背景程式：在瀏覽器裡跑 Whisper，聲音不會離開這台電腦（只會下載模型）
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';
import { Converter } from './vendor/opencc-cn2t.js';

env.allowLocalModels = false;
const toTW = Converter({ from: 'cn', to: 'twp' });
let asr = null, loaded = '';

async function load(model) {
  if (asr && loaded === model) return;
  asr = null;
  const files = {};
  const progress_callback = p => {
    if (p.status === 'progress' && p.total) {
      files[p.file] = [p.loaded, p.total];
      let a = 0, b = 0; for (const [x, y] of Object.values(files)) { a += x; b += y; }
      postMessage({ type: 'dl', loaded: a, total: b });
    }
  };
  let device = 'wasm';
  if (self.navigator?.gpu) {
    try { if (await navigator.gpu.requestAdapter()) device = 'webgpu'; } catch (e) {}
  }
  try {
    asr = await pipeline('automatic-speech-recognition', model, device === 'webgpu'
      ? { device, dtype: { encoder_model: 'fp32', decoder_model_merged: 'q4' }, progress_callback }
      : { device: 'wasm', dtype: 'q8', progress_callback });
  } catch (e) {
    if (device !== 'webgpu') throw e;
    device = 'wasm';
    asr = await pipeline('automatic-speech-recognition', model, { device: 'wasm', dtype: 'q8', progress_callback });
  }
  loaded = model;
  postMessage({ type: 'ready', device });
}

self.onmessage = async ({ data: m }) => {
  try {
    if (m.type === 'load') { await load(m.model); return; }
    if (m.type === 'run') {
      const out = await asr(m.audio, { language: m.lang, task: m.task, return_timestamps: true });
      const segs = (out.chunks || [{ timestamp: [0, m.audio.length / 16000], text: out.text }]).map(c => {
        let t = (c.text || '').trim();
        if (m.task === 'transcribe' && m.lang === 'zh') t = toTW(t);
        const s = c.timestamp?.[0] ?? 0, e = c.timestamp?.[1] ?? m.audio.length / 16000;
        return { s, e, t };
      });
      postMessage({ type: 'result', id: m.id, segs });
    }
  } catch (e) {
    postMessage({ type: 'error', id: m.id, message: String(e?.message || e) });
  }
};
