// Zene és hangok, mind helyben előállítva. A böngésző csak érintés után enged hangot, ezért minden érintés ébreszti.
const A = (() => {
  let ac, out, mus, fx, rev, nb, on = true, mode = 'calm', want = 'calm', step = 0, next = 0, timer = null; const hz = n => 220 * 2 ** (n / 12);
  function wake() {
    try {
      if (!ac) {
        try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
        ac = new (window.AudioContext || window.webkitAudioContext)(); const c = ac.createDynamicsCompressor(); c.threshold.value = -16; out = ac.createGain(); out.gain.value = on ? 1.5 : 0; out.connect(c); c.connect(ac.destination);
        mus = ac.createGain(); mus.gain.value = vm; mus.connect(out); fx = ac.createGain(); fx.gain.value = vf; fx.connect(out);
        const n = ac.sampleRate * 2.4, b = ac.createBuffer(2, n, ac.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2.6; } rev = ac.createConvolver(); rev.buffer = b; const w = ac.createGain(); w.gain.value = .4; rev.connect(w); w.connect(out);
        nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        chain(); next = ac.currentTime + .1; timer = setInterval(sched, 60);
      }
      if (ac.state !== 'running') { const p = ac.resume(); if (p) p.catch(() => {}); }
    } catch (e) {}
  }
  for (const n of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(n, wake, true);
  addEventListener('visibilitychange', () => { if (ac && document.hidden) ac.suspend().catch(() => {}); });
  function env(t, a, d, v, to, send = 0) { const g = ac.createGain(); g.gain.value = .0001; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); g.connect(to); if (send) { const s = ac.createGain(); s.gain.value = send; g.connect(s); s.connect(rev); } return g; }
  function osc(type, f, t, a, d, v, to = fx, f2 = f, send = .3, cut = 0) { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2 !== f) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + a + d); let g = env(t, a, d, v, to, send); if (cut) { const q = ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = cut; q.connect(g); g = q; } o.connect(g); o.start(t); o.stop(t + a + d + .05); }
  function noise(f, f2, q, t, a, d, v, type = 'bandpass', to = fx, send = .2) { const s = ac.createBufferSource(); s.buffer = nb; s.loop = true; const b = ac.createBiquadFilter(); b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t + a + d); s.connect(b); b.connect(env(t, a, d, v, to, send)); s.start(t, Math.random() * .5); s.stop(t + a + d + .05); }
  /* ---- zene: három saját stílus (lo-fi, phonk, synthwave), nyolcütemes A és B résszel ---- */
  let duckG, filt, style = 'mix', vm = .6, vf = .6, lo; const PICK = ['mix', 'lofi', 'phonk', 'synth', 'off'];
  function chain() { // ének nélküli sáv: lábdobra lélegző hangerő, tompítható szűrő
    duckG = ac.createGain(); filt = ac.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 15000; const mk = ac.createGain(); mk.gain.value = 2.3; duckG.connect(filt); filt.connect(mk); mk.connect(mus);
    const d = ac.createWaveShaper(), c = new Float32Array(1024); for (let i = 0; i < 1024; i++) c[i] = Math.tanh((i / 512 - 1) * 2.6); d.curve = c; lo = ac.createGain(); lo.gain.value = 1; lo.connect(d); const g = ac.createGain(); g.gain.value = .55; d.connect(g); g.connect(mus);
  }
  const duck = (t, k, r = .22) => { duckG.gain.cancelScheduledValues(t); duckG.gain.setValueAtTime(k, t); duckG.gain.linearRampToValueAtTime(1, t + r); };
  const kick = (t, v = .8) => { osc('sine', 140, t, .003, .19, v * .55, mus, 44, 0); noise(1800, 500, .7, t, .001, .012, v * .3, 'lowpass', mus, 0); };
  const snare = (t, v = .3, soft) => { noise(soft ? 1500 : 2100, 1100, .6, t, .002, soft ? .11 : .15, v * 1.9, 'bandpass', mus, .12); osc('triangle', 205, t, .002, .08, v * .6, mus, 150, 0); };
  const hat = (t, v = .06, d = .03) => noise(8500, 7500, .8, t, .001, d, v * 2.2, 'highpass', mus, 0);
  const ep = (n, t, d, v) => { osc('sine', hz(n), t, .008, d, v, duckG, undefined, .22); osc('sine', hz(n + 12), t, .004, d * .35, v * .22, duckG, undefined, 0); osc('triangle', hz(n) * 1.003, t, .012, d * .7, v * .3, duckG, undefined, 0, 1100); };
  const sub = (n, t, d, v) => { osc('sine', hz(n), t, .008, d, v * .5, mus, undefined, 0); osc('triangle', hz(n + 12), t, .008, d * .8, v * .2, mus, undefined, 0, 600); };
  const b808 = (n, t, d, v, to = n) => { osc('sine', hz(n), t, .004, d, v * .55, lo, hz(to), 0); osc('sawtooth', hz(n + 12), t, .004, d * .7, v * .09, lo, hz(to + 12), 0, 900); };
  const bell = (n, t, v) => { const b = ac.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = hz(n) * 1.9; b.Q.value = .9; b.connect(duckG); osc('square', hz(n), t, .002, .2, v, b, undefined, .16); osc('square', hz(n) * 1.483, t, .002, .13, v * .55, b, undefined, .1); };
  const saw = (n, t, d, v, cut, a = .01, send = .2) => { osc('sawtooth', hz(n) * 1.004, t, a, d, v, duckG, undefined, send, cut); osc('sawtooth', hz(n) * .996, t, a, d, v, duckG, undefined, send, cut); };
  // akkordok: [basszus, hangok]
  const Am = [-24, [3, 7, 10, 14]], F = [-28, [0, 3, 7, 10]], Dm = [-19, [-4, 0, 3, 7]], Gd = [-26, [-4, 2, 5, 7]], Em = [-29, [-2, 2, 5, 10]];
  const LOFI = [[Am, F, Dm, Gd, Am, F, Dm, Em], [F, Em, Am, Am, F, Gd, Am, Em]];
  const LM = [{ 6: 14, 8: 12, 11: 10 }, {}, { 4: 7, 6: 10, 8: 12 }, { 10: 7 }, { 2: 15, 4: 14, 8: 10 }, {}, { 6: 12, 7: 14, 10: 7 }, {}];
  const PM = [{ 0: 12, 3: 12, 6: 15, 8: 14, 11: 12, 14: 10 }, { 0: 12, 3: 12, 6: 10, 8: 7, 11: 8, 14: 10 }, { 0: 8, 3: 8, 6: 12, 8: 10, 11: 8, 14: 7 }, { 0: 7, 3: 10, 6: 7, 10: 5, 12: 7 }], PB = [-24, -24, -28, -26];
  const SW = [[-24, [0, 3, 7]], [-28, [-4, 0, 3]], [-21, [-2, 3, 7]], [-26, [-2, 2, 5]]], SL = [{ 0: 12, 6: 15, 12: 14 }, { 0: 12, 8: 7 }, { 0: 10, 6: 12, 12: 15 }, { 0: 14, 8: 10 }];
  const STY = {
    lofi: { sp: .183, f(i, bar, t, k, sec) { // k: 0 séta, 1 harc, 2 főellenség
      const [b, c] = LOFI[sec % 2][bar], sw = i % 2 ? .045 : 0; t += sw; const T2 = 16 * .183;
      if (i === 0) c.forEach((n, q) => ep(n, t + q * .018, T2 * .62, .085)); if (i === 10 && bar % 2) c.slice(1).forEach((n, q) => ep(n, t + q * .012, .7, .055));
      if (i === 0) sub(b + 12, t, T2 * .4, .24); if (i === 7 || i === 10) sub(b + (i === 10 ? 19 : 12), t, .35, .17);
      const br = bar === 7 && i > 11; if ((i === 0 || i === 7 || i === 10) && !br && (sec % 4 || k)) { kick(t, .5 + k * .12); duck(t, .72); } if (i === 4 || i === 12) snare(t, .13 + k * .05, 1); if (i % 2 === 0 && (sec > 0 || bar > 3 || k)) hat(t, i % 4 ? .035 : .022); if (k && i % 2) hat(t, .02); if (k > 1 && i === 14) hat(t, .05, .12);
      const m = LM[bar][i]; if (m !== undefined && sec % 3) osc('triangle', hz(m), t, .02, .55, .06, duckG, undefined, .45, 1500); } },
    phonk: { sp: .115, f(i, bar, t, k, sec) {
      const q = bar % 4, b = PB[q], big = k > 0; if (i === 0) saw(b + 24, t, 16 * .115 * .8, .02, 420, .3, .3);
      if (!big) { if (i % 4 === 0 && bar % 2 === 0) ep([0, 7, 3, 10][i / 4] + (q > 1 ? -2 : 0), t, .9, .06); if (i === 0 || i === 10) b808(b + 12, t, .6, .2); if (i === 8) snare(t, .1, 1); if (i % 4 === 2) hat(t, .025); return; }
      if ([0, 3, 6, 10].includes(i)) { b808(b + 12 + (i === 6 ? 3 : 0), t, i === 10 ? .55 : .26, .5, i === 10 ? b + 7 : undefined); } if (i === 0 || i === 6 || i === 10 || (k > 1 && i === 3)) { kick(t, .75); duck(t, .5, .16); } if (i === 4 || i === 12) snare(t, .32); if (i % 2 === 0) hat(t, .05); if (bar % 2 && i > 11) { hat(t, .04); hat(t + .0575, .03); } if (i === 14) hat(t, .05, .14);
      if (sec % 3 !== 1 || k > 1) { const n = PM[q][i]; if (n !== undefined && !(sec % 2 && bar > 3 && i > 8)) bell(n, t, .13); } else if (i % 8 === 0) ep(PM[q][0] - 12, t, .8, .09); } },
    synth: { sp: .127, f(i, bar, t, k, sec) {
      const [b, c] = SW[bar % 4], up = k > 0; if (i === 0) c.forEach(n => saw(n, t, 16 * .127 * .8, .022, up ? 1300 : 800, .12, .35));
      if (i % 2 === 0) { osc('sawtooth', hz(b + (i % 4 === 2 ? 24 : 12)), t, .005, .15, up ? .15 : .09, duckG, undefined, 0, up ? 650 : 420); } if (up ? i % 4 === 0 : i === 0 || i === 8) { kick(t, up ? .75 : .4); duck(t, up ? .45 : .7, .2); } if (i === 4 || i === 12) snare(t, up ? .3 : .12, !up); if (i % 4 === 2 && (up || sec)) hat(t, up ? .07 : .03, .06); if (up && i % 2) hat(t, .025);
      if ((sec % 2 || k > 1) && (up || i % 2 === 0)) osc('triangle', hz(c[[0, 1, 2, 1][i % 4]] + 12 + (i % 8 > 3 ? 12 : 0)), t, .004, .16, up ? .05 : .035, duckG, undefined, .35, 2600); const n = SL[bar % 4][i]; if (n !== undefined && (sec % 4 > 1 || k > 1)) saw(n, t, .55, .032, 2000, .03, .5); } }
  };
  const styleFor = m => style !== 'mix' ? style : m === 'boss' ? 'synth' : m === 'fight' ? 'phonk' : 'lofi';
  function put(t) { const m = mode, i = step % 16, st = STY[styleFor(m)]; if (i === 0) { filt.frequency.setTargetAtTime(m === 'spirit' ? 1500 : 15000, t, .3); } st.f(i, Math.floor(step / 16) % 8, t, m === 'boss' ? 2 : m === 'fight' ? 1 : 0, Math.floor(step / 128)); step++; return st.sp; }
  function sched() {
    if (ac.state !== 'running') return; if (style === 'off') { next = ac.currentTime + .1; return; } if (next < ac.currentTime - .4) next = ac.currentTime + .05;
    while (next < ac.currentTime + .22) { if (step % 8 === 0 && mode !== want) { const a = styleFor(mode), hot = x => x === 'fight' || x === 'boss'; if (a !== styleFor(want) || hot(want)) step = 128 * ((hot(want) ? 0 : 1) + (Math.floor(step / 128) % 3)); mode = want; } next += put(next); }
  }
  const S = {
    swing: k => { const t = ac.currentTime; noise(380 + k * 90, 1500 + k * 180, 1.1, t, .05, .12, .22); }, heavy: () => { const t = ac.currentTime; noise(300, 1800, 1.2, t, .1, .3, .5); osc('sawtooth', 90, t, .05, .3, .12, fx, 160, .3, 500); },
    hit: () => { const t = ac.currentTime; osc('sine', 170, t, .003, .16, .8, fx, 48); noise(1800, 350, .8, t, .002, .11, .5);  }, stone: () => { const t = ac.currentTime; noise(700, 90, .7, t, .004, .35, .8, 'lowpass'); osc('sine', 85, t, .004, .4, .9, fx, 30); },
    clang: () => { const t = ac.currentTime; [620, 930, 1390].forEach(f => osc('triangle', f, t, .001, .16, .06, fx, f * .97, .25)); noise(2400, 1200, 1, t, .001, .06, .22); }, hurt: () => { const t = ac.currentTime; osc('sawtooth', 210, t, .01, .22, .22, fx, 90, .1, 900); noise(700, 200, .8, t, .004, .15, .5); },
    die: () => { const t = ac.currentTime; osc('sawtooth', 320, t, .02, .7, .12, fx, 55, .6, 1200); noise(1500, 200, .8, t, .02, .6, .22); }, roll: () => noise(350, 900, .8, ac.currentTime, .05, .2, .22), step: () => noise(220 + Math.random() * 120, 90, .8, ac.currentTime, .004, .06, .08, 'lowpass', fx, 0),
    wave: () => { const t = ac.currentTime; osc('sawtooth', 700, t, .02, .5, .12, fx, 180, .6, 2600); noise(1200, 4200, 1, t, .06, .4, .3); }, rage: () => { const t = ac.currentTime; osc('sawtooth', 70, t, .3, 1.4, .3, fx, 190, .6, 900); [0, 7, 12].forEach((n, i) => osc('triangle', hz(n), t + i * .1, .05, 1.4, .13, fx, undefined, .8)); },
    fire: () => { const t = ac.currentTime; noise(900, 260, .7, t, .05, .45, .4); osc('sine', 240, t, .02, .3, .2, fx, 90); }, roar: () => { const t = ac.currentTime; for (const f of [62, 79, 97]) osc('sawtooth', f, t, .25, 1.5, .24, fx, f * .62, .7, 650); noise(420, 140, .9, t, .2, 1.5, .6); },
    howl: () => osc('triangle', 330, ac.currentTime, .3, .8, .1, fx, 520, .8), chime: () => [0, 7, 12, 19].forEach((n, i) => osc('sine', hz(n + 12), ac.currentTime + i * .09, .01, 1.1, .13, fx, undefined, .9)), gate: () => { const t = ac.currentTime; noise(160, 60, .7, t, .3, 1.8, .8, 'lowpass'); [0, 3, 7, 12, 15].forEach((n, i) => osc('triangle', hz(n), t + .2 + i * .12, .03, 1.8, .13, fx, undefined, .9)); },
    tick: () => osc('triangle', 660, ac.currentTime, .004, .08, .13), place: () => { osc('triangle', 440, ac.currentTime, .004, .1, .18, fx, 620); }, hop: () => osc('sine', 520, ac.currentTime, .005, .16, .16, fx, 780, .6), light: () => osc('sine', 880, ac.currentTime, .01, .7, .18, fx, 1320, .9), bad: () => { osc('sawtooth', 170, ac.currentTime, .01, .4, .17, fx, 75, .3, 700); }, heal: () => [0, 4, 7].forEach((n, i) => osc('sine', hz(n + 12), ac.currentTime + i * .06, .01, .4, .1, fx, undefined, .6)), win: () => [0, 3, 7, 12, 10, 12, 15, 19].forEach((n, i) => osc('triangle', hz(n), ac.currentTime + i * .16, .02, 1.6, .16, fx, undefined, .9))
  };
  return { wake, play: (n, ...a) => { if (ac && on && ac.state === 'running') try { S[n](...a); } catch (e) { console.error(e); } }, music: m => { want = m; }, get on() { return on; }, get style() { return style; }, setStyle: v => { if (PICK.includes(v)) style = v; step = 128; }, vol: (m, f) => { vm = m; vf = f; if (ac) { mus.gain.setTargetAtTime(m, ac.currentTime, .05); fx.gain.setTargetAtTime(f, ac.currentTime, .05); } },
    render: async (sty, m, sec) => { const o = new OfflineAudioContext(1, 44100 * sec, 44100), sv = [ac, mus, rev, nb, style, mode, step, duckG, filt, lo]; ac = o; mus = o.createGain(); mus.gain.value = 1; mus.connect(o.destination); const n = 44100, b = o.createBuffer(2, n * 2, n); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n * 2; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n / 2) ** 2.6; } rev = o.createConvolver(); rev.buffer = b; const w = o.createGain(); w.gain.value = .4; rev.connect(w); w.connect(mus); nb = o.createBuffer(1, n, n); const d = nb.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; style = sty; mode = m; step = 128; chain(); let t = .05; while (t < sec - .3) t += put(t); const r = await o.startRendering(); [ac, mus, rev, nb, style, mode, step, duckG, filt, lo] = sv; return r.getChannelData(0); },
    toggle: () => { on = !on; wake(); if (out) out.gain.setTargetAtTime(on ? 1.5 : 0, ac.currentTime, .05); return on; }, get ctx() { return ac; }, get out() { return out; }, get names() { return Object.keys(S); } };
})();
