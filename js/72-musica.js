'use strict';
/* ============ Música por ciudad: instrumentos, ritmos y ánimo de cada lugar ============
   Cada canción (SONGS[z]) dice el tempo, la forma (secciones A, B...), los acordes por compás y sus pistas:
   - mel:  melodías escritas nota por nota  «NOTA/duración» (la duración va en semicorcheas; «-» es silencio)
   - comp: acompañamiento con los acordes del compás; el patrón marca dónde suena («x», «X» con acento)
   - bass: bajo; r = tónica, f = quinta, t = tercera, o = octava, s = séptima
   - perc: percusión, un patrón de 16 pasos por instrumento
   Los instrumentos se arman con osciladores y ruido (no hay archivos de sonido). Las ciudades sin canción
   propia siguen usando la música anterior. */
const SONGS = {};
const MUS = (() => {
  const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const midiOf = s => { const m = /^([A-G])([#b]?)(-?\d)$/.exec(s); return m ? 12 * (+m[3] + 1) + NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) : null; };
  const QUAL = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], 5: [0, 7], dim: [0, 3, 6], sus: [0, 5, 7], 6: [0, 4, 7, 9], m6: [0, 3, 7, 9] };
  const chordOf = sym => { const m = /^([A-G])([#b]?)(.*)$/.exec(sym), pc = (NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? 11 : 0)) % 12, iv = QUAL[m[3]] || QUAL['']; return { pc, iv }; };
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  // melodía «E5/2 -/2 D5/1 ...» → eventos {s: paso, m: nota, l: largo}
  const parseMel = (str, total, name) => { const ev = []; let s = 0; for (const tk of str.replace(/\|/g, ' ').split(/\s+/).filter(Boolean)) { const [n, l] = tk.split('/'), len = +l || 1; if (n !== '-') { const m = midiOf(n); if (m == null) console.warn('nota rara', tk, name); else ev.push({ s, m, l: len }); } s += len; } if (s !== total) console.warn('melodía de ' + s + ' pasos, esperaba ' + total, name); return ev; };

  /* ---------- instrumentos ---------- */
  let noiseBuf = null;
  const noise = ctx => { if (!noiseBuf || noiseBuf.sampleRate !== ctx.sampleRate) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseBuf.getChannelData(0); let sd = 12345; for (let i = 0; i < d.length; i++) { sd = (sd * 1103515245 + 12345) & 0x7fffffff; d[i] = sd / 0x3fffffff - 1; } } const n = ctx.createBufferSource(); n.buffer = noiseBuf; n.loop = true; return n; };
  const osc = (ctx, type, f, det, t, end) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; if (det) o.detune.value = det; o.start(t); o.stop(end); return o; };
  const gain = (ctx, v) => { const g = ctx.createGain(); g.gain.value = v; return g; };
  const lp = (ctx, f, q) => { const b = ctx.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = f; if (q) b.Q.value = q; return b; };
  const vib = (ctx, targets, rate, cents, t, delay, end) => { const l = osc(ctx, 'sine', rate, 0, t, end), g = gain(ctx, 0); g.gain.setValueAtTime(0, t + delay); g.gain.linearRampToValueAtTime(cents, t + delay + .25); l.connect(g); for (const o of targets) g.connect(o.detune); };
  // sostenido: ataque, se mantiene, suelta al final
  const hold = (ctx, t, dur, vel, a, r) => { const g = gain(ctx, 0); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + a); g.gain.linearRampToValueAtTime(vel * .8, t + max(a + .01, dur)); g.gain.linearRampToValueAtTime(0, t + max(a + .01, dur) + r); return g; };
  // pulsado: ataque seco y caída
  const pluck = (ctx, t, vel, a, d) => { const g = gain(ctx, 0); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); return g; };
  const INST = {
    bandoneon(ctx, out, f, t, dur, vel) { const end = t + dur + .12, fl2 = lp(ctx, 2300, .8), e = hold(ctx, t, dur, vel, .028, .07); for (const [ty, m, det, lv] of [['sawtooth', 1, -7, .5], ['square', 1, 7, .32], ['sawtooth', 2, 3, .16]]) { const g = gain(ctx, lv); osc(ctx, ty, f * m, det, t, end).connect(g).connect(fl2); } fl2.connect(e).connect(out); },
    acordeon(ctx, out, f, t, dur, vel) { const end = t + dur + .1, fl2 = lp(ctx, 3300, .6), e = hold(ctx, t, dur, vel, .014, .05); for (const [ty, m, det, lv] of [['square', 1, -9, .36], ['sawtooth', 1, 9, .4], ['square', 2, 0, .12]]) { const g = gain(ctx, lv); osc(ctx, ty, f * m, det, t, end).connect(g).connect(fl2); } fl2.connect(e).connect(out); },
    violin(ctx, out, f, t, dur, vel) { const end = t + dur + .2, fl2 = lp(ctx, 3000, .7), e = hold(ctx, t, dur, vel, .075, .13), a = osc(ctx, 'sawtooth', f, -4, t, end), b = osc(ctx, 'sawtooth', f, 5, t, end), g = gain(ctx, .5); a.connect(g); b.connect(g); g.connect(fl2).connect(e).connect(out); vib(ctx, [a, b], 5.6, 13, t, .16, end); },
    piano(ctx, out, f, t, dur, vel) { const d = max(.45, dur * 1.3), end = t + d + .05, e = pluck(ctx, t, vel, .004, d), fl2 = lp(ctx, 3600); for (const [ty, m, lv] of [['triangle', 1, .7], ['sine', 2, .22], ['sine', 3, .09]]) { const g = gain(ctx, lv); osc(ctx, ty, f * m, 0, t, end).connect(g).connect(fl2); } fl2.connect(e).connect(out); },
    nylon(ctx, out, f, t, dur, vel) { const d = max(.5, dur * 1.2), end = t + d + .05, e = pluck(ctx, t, vel, .003, d), fl2 = lp(ctx, 3000, 1); fl2.frequency.setValueAtTime(3000, t); fl2.frequency.exponentialRampToValueAtTime(900, t + .25); for (const [ty, m, lv] of [['triangle', 1, .7], ['sine', 2, .28], ['square', 1, .06]]) { const g = gain(ctx, lv); osc(ctx, ty, f * m, 0, t, end).connect(g).connect(fl2); } fl2.connect(e).connect(out); },
    cavaco(ctx, out, f, t, dur, vel) { const end = t + .2, e = pluck(ctx, t, vel, .002, .13), fl2 = lp(ctx, 4200), g = gain(ctx, .5); osc(ctx, 'square', f, 0, t, end).connect(g).connect(fl2).connect(e).connect(out); },
    koto(ctx, out, f, t, dur, vel) { const d = max(1.1, dur * 1.3), end = t + d + .05, e = pluck(ctx, t, vel, .002, d), fl2 = lp(ctx, 5000, 2.2); fl2.frequency.setValueAtTime(5200, t); fl2.frequency.exponentialRampToValueAtTime(1100, t + .2); const a = osc(ctx, 'sawtooth', f, 0, t, end), b = osc(ctx, 'triangle', f * 2, 0, t, end), g1 = gain(ctx, .5), g2 = gain(ctx, .25); for (const o of [a, b]) { o.detune.setValueAtTime(38, t); o.detune.exponentialRampToValueAtTime(.01, t + .06); } a.connect(g1).connect(fl2); b.connect(g2).connect(fl2); fl2.connect(e).connect(out); },
    shaku(ctx, out, f, t, dur, vel) { const end = t + dur + .25, e = hold(ctx, t, dur, vel, .1, .16), a = osc(ctx, 'sine', f, 0, t, end), b = osc(ctx, 'sine', f * 2, 0, t, end), g2 = gain(ctx, .12); for (const o of [a, b]) { o.detune.setValueAtTime(-65, t); o.detune.linearRampToValueAtTime(0, t + .13); } a.connect(e); b.connect(g2).connect(e); const n = noise(ctx), bp = ctx.createBiquadFilter(), gn = gain(ctx, .07); bp.type = 'bandpass'; bp.frequency.value = f * 2; bp.Q.value = 1.2; n.connect(bp).connect(gn).connect(e); n.start(t); n.stop(end); e.connect(out); vib(ctx, [a, b], 4.6, 15, t, .4, end); },
    flauta(ctx, out, f, t, dur, vel) { const end = t + dur + .15, e = hold(ctx, t, dur, vel, .035, .07), a = osc(ctx, 'sine', f, 0, t, end), b = osc(ctx, 'triangle', f, 0, t, end), c = osc(ctx, 'sine', f * 2, 0, t, end), gb = gain(ctx, .28), gc = gain(ctx, .1); a.connect(e); b.connect(gb).connect(e); c.connect(gc).connect(e); const n = noise(ctx), bp = ctx.createBiquadFilter(), gn = gain(ctx, .035); bp.type = 'bandpass'; bp.frequency.value = f * 3; n.connect(bp).connect(gn).connect(e); n.start(t); n.stop(end); e.connect(out); vib(ctx, [a, b, c], 5.2, 9, t, .2, end); },
    trompeta(ctx, out, f, t, dur, vel) { const end = t + dur + .15, fl2 = lp(ctx, 900, 1.2), e = hold(ctx, t, dur, vel, .035, .06), a = osc(ctx, 'sawtooth', f, 0, t, end), g = gain(ctx, .55); fl2.frequency.setValueAtTime(700, t); fl2.frequency.linearRampToValueAtTime(3200, t + .06); fl2.frequency.linearRampToValueAtTime(2200, t + .06 + dur); a.connect(g).connect(fl2).connect(e).connect(out); vib(ctx, [a], 5.4, 10, t, .22, end); },
    clarinete(ctx, out, f, t, dur, vel) { const end = t + dur + .15, fl2 = lp(ctx, 1900, .8), e = hold(ctx, t, dur, vel, .03, .07), a = osc(ctx, 'square', f, 0, t, end), b = osc(ctx, 'triangle', f, 0, t, end), g = gain(ctx, .4), g2 = gain(ctx, .5); a.connect(g).connect(fl2); b.connect(g2).connect(fl2); fl2.connect(e).connect(out); vib(ctx, [a, b], 5, 8, t, .25, end); },
    tuba(ctx, out, f, t, dur, vel) { const end = t + dur + .1, fl2 = lp(ctx, 520), e = hold(ctx, t, min(dur, .32), vel, .03, .06); osc(ctx, 'sawtooth', f, 0, t, end).connect(fl2); osc(ctx, 'triangle', f, 0, t, end).connect(fl2); fl2.connect(e).connect(out); },
    organo(ctx, out, f, t, dur, vel) { const end = t + dur + .1, e = hold(ctx, t, dur, vel, .012, .04), os = []; for (const [m, lv] of [[1, .5], [2, .3], [3, .14], [4, .1]]) { const o = osc(ctx, 'sine', f * m, 0, t, end), g = gain(ctx, lv); o.connect(g).connect(e); os.push(o); } e.connect(out); vib(ctx, os, 6.2, 7, t, 0, end); },
    rhodes(ctx, out, f, t, dur, vel) { const d = max(.7, dur * 1.2), end = t + d + .05, e = pluck(ctx, t, vel, .004, d), b = pluck(ctx, t, .5, .002, .12); osc(ctx, 'sine', f, 0, t, end).connect(e); osc(ctx, 'sine', f * 4, 0, t, end).connect(b).connect(e); const g2 = gain(ctx, .2); osc(ctx, 'triangle', f, 4, t, end).connect(g2).connect(e); e.connect(out); },
    marimba(ctx, out, f, t, dur, vel) { const end = t + .5, e = pluck(ctx, t, vel, .002, .34), g2 = pluck(ctx, t, .3, .001, .08); osc(ctx, 'sine', f, 0, t, end).connect(e); osc(ctx, 'sine', f * 4, 0, t, end).connect(g2).connect(e); e.connect(out); },
    campanas(ctx, out, f, t, dur, vel) { const end = t + 1.1, e = pluck(ctx, t, vel, .002, .95); for (const [m, lv] of [[1, .6], [2.76, .22], [5.4, .1]]) { const g = gain(ctx, lv); osc(ctx, 'sine', f * m, 0, t, end).connect(g).connect(e); } e.connect(out); },
    mandolina(ctx, out, f, t, dur, vel) { const n = dur > .26 ? max(1, rd(dur / .085)) : 1; for (let i = 0; i < n; i++) { const tt = t + i * dur / n, end = tt + .32, e = pluck(ctx, tt, vel * (i ? .78 : 1), .002, .24), fl2 = lp(ctx, 4600), g = gain(ctx, .45); osc(ctx, 'sawtooth', f, i % 2 ? 5 : -5, tt, end).connect(g).connect(fl2); osc(ctx, 'square', f * 2, 0, tt, end).connect(gain(ctx, .1)).connect(fl2); fl2.connect(e).connect(out); } }, // en las notas largas repica, como el trémolo
    banjo(ctx, out, f, t, dur, vel) { const end = t + .3, e = pluck(ctx, t, vel, .001, .2), b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = min(6000, f * 3); b.Q.value = .8; osc(ctx, 'sawtooth', f, 0, t, end).connect(b); osc(ctx, 'square', f, 0, t, end).connect(gain(ctx, .3)).connect(b); b.connect(e).connect(out); },
    oud(ctx, out, f, t, dur, vel) { const d = max(.55, dur * 1.1), end = t + d + .05, e = pluck(ctx, t, vel, .003, d), fl2 = lp(ctx, 2600, 1.5); fl2.frequency.setValueAtTime(2800, t); fl2.frequency.exponentialRampToValueAtTime(800, t + .3); for (const det of [-7, 7]) { osc(ctx, 'sawtooth', f, det, t, end).connect(gain(ctx, .3)).connect(fl2); osc(ctx, 'triangle', f, det, t, end).connect(gain(ctx, .4)).connect(fl2); } fl2.connect(e).connect(out); },
    sitar(ctx, out, f, t, dur, vel) { const d = max(1, dur * 1.3), end = t + d + .05, e = pluck(ctx, t, vel, .002, d), fl2 = lp(ctx, 6000, 7); fl2.frequency.setValueAtTime(6500, t); fl2.frequency.exponentialRampToValueAtTime(1400, t + .35); for (const det of [0, 9]) { const o = osc(ctx, 'sawtooth', f, det, t, end); o.detune.setValueAtTime(det + 55, t); o.detune.exponentialRampToValueAtTime(det + .01, t + .08); o.connect(gain(ctx, .32)).connect(fl2); } fl2.connect(e).connect(out); },
    erhu(ctx, out, f, t, dur, vel) { const end = t + dur + .2, b = ctx.createBiquadFilter(), e = hold(ctx, t, dur, vel, .06, .1), a = osc(ctx, 'sawtooth', f, 0, t, end); b.type = 'bandpass'; b.frequency.value = min(5000, f * 2.2); b.Q.value = .9; a.detune.setValueAtTime(-90, t); a.detune.linearRampToValueAtTime(0, t + .09); a.connect(b).connect(e).connect(out); vib(ctx, [a], 6, 16, t, .14, end); },
    synth(ctx, out, f, t, dur, vel) { const end = t + dur + .1, fl2 = lp(ctx, 2900, 2), e = hold(ctx, t, dur, vel, .008, .06); fl2.frequency.setValueAtTime(3600, t); fl2.frequency.exponentialRampToValueAtTime(1500, t + .25); for (const [ty, det, lv] of [['square', -6, .3], ['sawtooth', 6, .3]]) osc(ctx, ty, f, det, t, end).connect(gain(ctx, lv)).connect(fl2); fl2.connect(e).connect(out); },
    pad(ctx, out, f, t, dur, vel) { const end = t + dur + .5, fl2 = lp(ctx, 1500), e = hold(ctx, t, dur, vel, .25, .4); for (const det of [-9, 0, 9]) osc(ctx, 'sawtooth', f, det, t, end).connect(gain(ctx, .25)).connect(fl2); fl2.connect(e).connect(out); },
    surf(ctx, out, f, t, dur, vel) { const d = max(.5, dur * 1.2), end = t + d + .05, e = pluck(ctx, t, vel, .002, d), fl2 = lp(ctx, 2700, 1.5), tr = gain(ctx, .75), l = osc(ctx, 'sine', 6.5, 0, t, end), lg = gain(ctx, .25); l.connect(lg).connect(tr.gain); osc(ctx, 'sawtooth', f, 0, t, end).connect(gain(ctx, .5)).connect(fl2); osc(ctx, 'square', f, 5, t, end).connect(gain(ctx, .15)).connect(fl2); fl2.connect(tr).connect(e).connect(out); },
    uke(ctx, out, f, t, dur, vel) { const end = t + .5, e = pluck(ctx, t, vel, .002, .38), fl2 = lp(ctx, 3600); osc(ctx, 'triangle', f, 0, t, end).connect(gain(ctx, .7)).connect(fl2); osc(ctx, 'square', f, 0, t, end).connect(gain(ctx, .1)).connect(fl2); fl2.connect(e).connect(out); },
    steel(ctx, out, f, t, dur, vel) { const end = t + dur + .3, e = hold(ctx, t, dur, vel, .03, .25), a = osc(ctx, 'sine', f, 0, t, end), b = osc(ctx, 'triangle', f, 0, t, end); for (const o of [a, b]) { o.detune.setValueAtTime(-190, t); o.detune.linearRampToValueAtTime(0, t + .16); } a.connect(e); b.connect(gain(ctx, .35)).connect(e); e.connect(out); vib(ctx, [a, b], 5, 18, t, .3, end); },
    armonica(ctx, out, f, t, dur, vel) { const end = t + dur + .12, b = ctx.createBiquadFilter(), e = hold(ctx, t, dur, vel, .03, .06), a = osc(ctx, 'square', f, 0, t, end), c = osc(ctx, 'sawtooth', f, 7, t, end); b.type = 'bandpass'; b.frequency.value = min(5000, f * 2); b.Q.value = 1.1; a.connect(gain(ctx, .4)).connect(b); c.connect(gain(ctx, .4)).connect(b); b.connect(e).connect(out); vib(ctx, [a, c], 5.8, 12, t, .12, end); },
    quena(ctx, out, f, t, dur, vel) { const end = t + dur + .15, e = hold(ctx, t, dur, vel, .05, .08), a = osc(ctx, 'sine', f, 0, t, end), b = osc(ctx, 'triangle', f, 0, t, end); a.connect(e); b.connect(gain(ctx, .2)).connect(e); const n = noise(ctx), bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f * 2; bp.Q.value = .8; n.connect(bp).connect(gain(ctx, .11)).connect(e); n.start(t); n.stop(end); e.connect(out); vib(ctx, [a, b], 5, 11, t, .18, end); },
    arpa(ctx, out, f, t, dur, vel) { const d = max(.9, dur * 1.2), end = t + d + .05, e = pluck(ctx, t, vel, .003, d); osc(ctx, 'triangle', f, 0, t, end).connect(gain(ctx, .7)).connect(e); osc(ctx, 'sine', f * 2, 0, t, end).connect(gain(ctx, .2)).connect(e); e.connect(out); },
    clave(ctx, out, f, t, dur, vel) { const end = t + .5, e = pluck(ctx, t, vel, .001, .4), fl2 = lp(ctx, 5200); osc(ctx, 'sawtooth', f, -4, t, end).connect(gain(ctx, .35)).connect(fl2); osc(ctx, 'square', f * 2, 4, t, end).connect(gain(ctx, .16)).connect(fl2); fl2.connect(e).connect(out); },
    theremin(ctx, out, f, t, dur, vel) { const end = t + dur + .3, e = hold(ctx, t, dur, vel, .12, .2), a = osc(ctx, 'sine', f, 0, t, end); a.detune.setValueAtTime(-150, t); a.detune.linearRampToValueAtTime(0, t + .2); a.connect(e).connect(out); vib(ctx, [a], 6.5, 30, t, .05, end); },
    didge(ctx, out, f, t, dur, vel) { const end = t + dur + .2, fl2 = lp(ctx, 300, 6), e = hold(ctx, t, dur, vel, .1, .15), l = osc(ctx, 'sine', 1.7, 0, t, end), lg = gain(ctx, 180); l.connect(lg).connect(fl2.frequency); osc(ctx, 'sawtooth', f, 0, t, end).connect(fl2).connect(e).connect(out); },
    bajo(ctx, out, f, t, dur, vel) { const d = max(.22, dur * 1.05), end = t + d + .05, e = pluck(ctx, t, vel, .006, d), fl2 = lp(ctx, 700); for (const ty of ['triangle', 'sine']) osc(ctx, ty, f, 0, t, end).connect(fl2); fl2.connect(e).connect(out); }
  };
  // versión liviana para los acompañamientos: un solo oscilador por nota (sintetizar acordes completos con cada
  // instrumento entero costaba demasiado para un teléfono). [forma de onda, caída en segundos; 0 = sostenido]
  const LITE = { nylon: ['triangle', .45], cavaco: ['triangle', .11], piano: ['triangle', .5], rhodes: ['sine', .7], koto: ['triangle', .9], uke: ['triangle', .32], oud: ['triangle', .5], arpa: ['triangle', .9], banjo: ['triangle', .16], mandolina: ['triangle', .22], clave: ['triangle', .35], marimba: ['sine', .3], campanas: ['sine', .8], organo: ['sine', 0], clarinete: ['triangle', 0], pad: ['triangle', 0], bandoneon: ['triangle', 0], acordeon: ['triangle', 0], synth: ['triangle', 0], violin: ['triangle', 0] };
  const lite = (ctx, out, f, t, dur, vel, [type, d]) => { const e = d ? pluck(ctx, t, vel * 1.15, .003, d) : hold(ctx, t, dur, vel, .03, .08); osc(ctx, type, f, 0, t, t + (d || dur) + .12).connect(e).connect(out); };
  /* ---------- percusión ---------- */
  const tone = (ctx, out, t, f0, f1, d, vel, type = 'sine') => { const o = ctx.createOscillator(), e = pluck(ctx, t, vel, .002, d); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(max(20, f1), t + d * .7); o.connect(e).connect(out); o.start(t); o.stop(t + d + .03); };
  const hiss = (ctx, out, t, d, vel, type, f, q, a = .001) => { const n = noise(ctx), b = ctx.createBiquadFilter(), e = pluck(ctx, t, vel, a, d); b.type = type; b.frequency.value = f; if (q) b.Q.value = q; n.connect(b).connect(e).connect(out); n.start(t); n.stop(t + d + a + .03); };
  const PERC = {
    kick: (c, o, t, v) => tone(c, o, t, 125, 45, .17, v * 1.2), surdo: (c, o, t, v) => tone(c, o, t, 92, 58, .34, v * 1.25), surdoM: (c, o, t, v) => tone(c, o, t, 98, 70, .09, v * .8),
    snare: (c, o, t, v) => { hiss(c, o, t, .11, v * .8, 'bandpass', 2200, .7); tone(c, o, t, 190, 150, .07, v * .5, 'triangle'); },
    hat: (c, o, t, v) => hiss(c, o, t, .03, v * .5, 'highpass', 7000), shaker: (c, o, t, v) => hiss(c, o, t, .045, v * .42, 'bandpass', 6200, 1.4, .012),
    tamborim: (c, o, t, v) => { hiss(c, o, t, .035, v * .5, 'bandpass', 3400, 2); tone(c, o, t, 760, 700, .04, v * .35, 'triangle'); },
    agogoH: (c, o, t, v) => tone(c, o, t, 1180, 1170, .12, v * .45, 'triangle'), agogoL: (c, o, t, v) => tone(c, o, t, 790, 784, .13, v * .45, 'triangle'),
    rim: (c, o, t, v) => tone(c, o, t, 1750, 1700, .03, v * .5, 'triangle'), wood: (c, o, t, v) => tone(c, o, t, 1250, 1200, .05, v * .6, 'triangle'),
    guiro: (c, o, t, v) => hiss(c, o, t, .06, v * .4, 'bandpass', 4200, 3, .02), conga: (c, o, t, v) => tone(c, o, t, 260, 205, .14, v * .8),
    taiko: (c, o, t, v) => { tone(c, o, t, 112, 62, .5, v * 1.3); hiss(c, o, t, .06, v * .3, 'lowpass', 500); },
    clap: (c, o, t, v) => { for (const d of [0, .012, .024]) hiss(c, o, t + d, .05, v * .45, 'bandpass', 1500, 1.2); }, dum: (c, o, t, v) => tone(c, o, t, 150, 80, .2, v * 1.1), tek: (c, o, t, v) => { tone(c, o, t, 900, 700, .05, v * .5, 'triangle'); hiss(c, o, t, .03, v * .3, 'highpass', 4000); },
    tablaL: (c, o, t, v) => tone(c, o, t, 95, 140, .22, v * 1.1), tablaH: (c, o, t, v) => tone(c, o, t, 420, 400, .09, v * .7), cowbell: (c, o, t, v) => { tone(c, o, t, 800, 795, .09, v * .4, 'square'); tone(c, o, t, 540, 538, .09, v * .3, 'square'); },
    ride: (c, o, t, v) => { hiss(c, o, t, .16, v * .3, 'highpass', 6500); tone(c, o, t, 5200, 5100, .12, v * .07); }, congaH: (c, o, t, v) => tone(c, o, t, 380, 320, .1, v * .75), bombo: (c, o, t, v) => { tone(c, o, t, 95, 48, .3, v * 1.3); hiss(c, o, t, .04, v * .2, 'lowpass', 400); },
    log: (c, o, t, v) => tone(c, o, t, 330, 270, .1, v * .8, 'triangle'), logL: (c, o, t, v) => tone(c, o, t, 210, 170, .13, v * .85, 'triangle'), tri: (c, o, t, v) => tone(c, o, t, 4200, 4190, .3, v * .22), pandereta: (c, o, t, v) => { hiss(c, o, t, .07, v * .45, 'highpass', 5500); tone(c, o, t, 6800, 6700, .06, v * .05); },
    sleigh: (c, o, t, v) => { for (const f of [5200, 6100, 7300]) tone(c, o, t, f, f - 30, .09, v * .09); hiss(c, o, t, .05, v * .2, 'highpass', 7000); },
    chime: (c, o, t, v) => { for (const f of [2093, 2637, 3136]) tone(c, o, t + (f - 2093) / 9000, f, f, .9, v * .16); }
  };

  /* ---------- armado y agenda ---------- */
  // devuelve { run(hasta) } : agenda todas las notas hasta ese momento del reloj de audio
  function build(ctx, song, out, t0) {
    const spb = song.spb || 16, step = 60 / (song.bpm * (song.div || 4)), form = song.form || 'A', sec = {}, bars = []; // spb: pasos por compás; div: pasos por pulso
    for (const k of new Set(form)) { const ch = song.chords[k], n = ch.length; sec[k] = { n, ch: ch.map(b => b.split(' ').map(chordOf)), mel: (song.mel || []).map(tr => tr[k] ? parseMel(tr[k], n * spb, (song.name || '') + ' ' + tr.inst + ' ' + k) : []) }; }
    for (const k of form) for (let b = 0; b < sec[k].n; b++) bars.push([k, b]);
    const dry = gain(ctx, 1), wet = gain(ctx, 1); dry.connect(out);
    if (song.echo) { const d = ctx.createDelay(1), fb = gain(ctx, song.echo[1]), f2 = lp(ctx, 1900), mix = gain(ctx, song.echo[2]); d.delayTime.value = song.echo[0]; wet.connect(d); d.connect(f2).connect(fb).connect(d); f2.connect(mix).connect(out); }
    const both = gain(ctx, 1); both.connect(dry); both.connect(wet); const dest = tr => tr.fx && song.echo ? both : dry; // las pistas con fx van también al eco
    const pat = (p, k, b) => { const q = p && (p[k] !== undefined ? p[k] : p.all); return Array.isArray(q) ? q[b % q.length] : q; };
    let n = 0, at = t0, rs = 7;
    const rnd = () => { rs = (rs * 16807) % 2147483647; return rs / 2147483647; };
    function one() {
      const [k, b] = bars[fl(n / spb) % bars.length], j = n % spb, S = sec[k], cho = S.ch[b], ch = cho.length > 1 && j >= spb / 2 ? cho[1] : cho[0];
      const t = at + (j % 2 ? (song.swing || 0) * step : 0) + (song.swing8 && j % 4 >= 2 ? song.swing8 * step * (j % 4 === 2 ? 2 : 1) : 0), hum = () => .88 + rnd() * .2; // swing8: la corchea débil llega tarde, como en el jazz
      (song.mel || []).forEach((tr, i) => { for (const e of S.mel[i]) if (e.s === b * spb + j) INST[tr.inst](ctx, dest(tr), hz(e.m + (tr.oct || 0) * 12), t, e.l * step * (tr.leg || .92), (tr.vol || .05) * hum()); });
      for (const tr of song.comp || []) { const p = pat(tr.pat, k, b), c = p && p[j]; if (!c || c === '.') continue; const lt2 = !tr.full && LITE[tr.inst], voice = lt2 ? (cx, o, f, tt, d, v) => lite(cx, o, f, tt, d, v, lt2) : INST[tr.inst]; const acc = c === 'X' ? 1.3 : 1, lo = tr.lo || 55; if (c >= '0' && c <= '9') { const q = +c, nn = ch.iv.length; let m = ch.pc + ch.iv[q % nn]; while (m < lo) m += 12; while (m >= lo + 12) m -= 12; voice(ctx, dest(tr), hz(m + 12 * fl(q / nn)), t, (tr.len || 1.6) * step, (tr.vol || .03) * hum()); continue; } ch.iv.forEach((iv, q) => { let m = ch.pc + iv; while (m < lo) m += 12; while (m >= lo + 12) m -= 12; voice(ctx, dest(tr), hz(m), t + q * (tr.strum || 0), (tr.len || 1.6) * step, (tr.vol || .03) * acc * hum()); }); }
      for (const tr of song.bass || []) { const p = pat(tr.pat, k, b), c = p && p[j]; if (!c || c === '.') continue; let m = 36 + (ch.pc + 12 - 0) % 12; if (m > 45) m -= 12; const third = ch.iv[1] === 5 ? 7 : ch.iv[1]; m += c === 'f' ? 7 : c === 't' ? third : c === 'o' ? 12 : c === 's' ? (ch.iv[3] || 10) : 0; if (m > 50) m -= 12; INST[tr.inst || 'bajo'](ctx, dest(tr), hz(m), t, (tr.len || 3) * step, (tr.vol || .1) * hum()); }
      const pc = song.perc && (song.perc[k] || song.perc.all); if (pc) for (const name in pc) { const p = Array.isArray(pc[name]) ? pc[name][b % pc[name].length] : pc[name], c = p[j]; if (c && c !== '.') PERC[name](ctx, dry, t, (song.pvol || .09) * (c === 'X' ? 1.35 : c === 'o' ? .55 : 1) * hum()); }
      at += step; n++;
    }
    return { run(until) { while (at < until) one(); }, late(now) { if (at < now) at = now + .02; } };
  }
  // en vivo, dentro del juego
  function play(audio, song) {
    const bus = audio.createGain(); bus.gain.value = .0001; bus.gain.linearRampToValueAtTime(song.gain || .8, audio.currentTime + .3);
    bus.connect(audio.destination); const b = build(audio, song, bus, audio.currentTime + .06);
    const tick = () => { b.late(audio.currentTime); b.run(audio.currentTime + .16); }; tick();
    return { bus, timer: setInterval(tick, 60) };
  }
  return { play, build, midiOf };
})();

/* ================== canciones ================== */
/* ---- 8 · Buenos Aires: tango. Bandoneón y violín, marcato en cuatro, sin batería. Dramático ---- */
SONGS[8] = {
  name: 'Tango', bpm: 118, form: 'AABA', gain: .5,
  chords: { A: ['Am', 'Am', 'Dm', 'Am', 'E7', 'E7', 'Am', 'E7 Am'], B: ['Dm', 'Am', 'E7', 'Am', 'Dm', 'Am', 'E7', 'Am'] },
  mel: [
    { inst: 'bandoneon', vol: .05, leg: .8, A: 'E5/2 -/2 E5/1 D5/1 C5/2 B4/2 C5/2 A4/4 | -/2 A4/2 C5/2 E5/2 A5/4 G#5/2 A5/2 | F5/2 -/2 F5/1 E5/1 D5/2 C#5/2 D5/2 A4/4 | -/2 E5/2 D5/2 C5/2 B4/4 A4/4 | G#4/2 B4/2 D5/2 E5/2 F5/3 E5/1 D5/2 B4/2 | E5/4 -/2 D5/2 C5/2 B4/2 G#4/4 | A4/2 C5/2 E5/2 A5/2 C6/4 B5/2 A5/2 | G#5/2 E5/2 B4/2 G#4/2 A4/4 -/4' },
    { inst: 'violin', vol: .05, leg: 1, B: 'A5/6 G5/2 F5/4 E5/2 D5/2 | E5/6 D5/2 C5/4 B4/2 A4/2 | B4/4 D5/4 F5/4 E5/2 D5/2 | C5/8 -/4 E5/2 A5/2 | A5/6 G5/2 F5/4 A5/4 | E5/6 C5/2 A4/4 C5/4 | B4/2 C5/2 D5/2 E5/2 G#5/4 B5/4 | A5/8 -/8' }
  ],
  comp: [
    { inst: 'piano', vol: .034, len: 1.2, lo: 57, pat: { A: ['X...x...x...x...', 'X...x...x...x...', 'X...x...x...x...', 'X..x..x.x...x...'], B: ['X...x...x...x...'] } },
    { inst: 'bandoneon', vol: .018, len: 1.1, lo: 60, pat: { B: ['x...x..xx...x...', 'x...x...x..x..x.'] } }
  ],
  bass: [{ vol: .12, len: 2.4, pat: { A: ['r...f...r...f...', 'r...t...f...o...', 'r...f...r...f...', 'r..r..f.r...f...'], B: ['r...t...f...t...', 'r...f...r...f...'] } }]
};
/* ---- 14 · Río de Janeiro: samba. Guitarra, cavaquinho, flauta y batería de samba. Alegre ---- */
SONGS[14] = {
  name: 'Samba', bpm: 100, form: 'AABA', swing: .08, gain: .38, pvol: .075,
  chords: { A: ['Dmaj7', 'Em7 A7', 'Dmaj7', 'B7', 'Em7', 'A7', 'Dmaj7', 'A7 D'], B: ['G', 'Gm', 'D', 'B7', 'Em7', 'A7', 'D', 'D'] },
  mel: [{ inst: 'flauta', vol: .055, leg: .86,
    A: 'F#5/3 A5/3 F#5/2 E5/3 D5/3 E5/2 | G5/3 B5/3 G5/2 E5/3 C#5/3 E5/2 | F#5/2 -/1 F#5/1 A5/2 D6/4 C#6/2 A5/4 | B5/3 A5/3 F#5/2 D#5/4 -/4 | G5/3 B5/3 G5/2 E5/3 G5/3 B5/2 | A5/3 G5/3 E5/2 C#5/3 E5/3 G5/2 | F#5/2 A5/2 D6/2 F#6/2 E6/3 D6/3 A5/2 | -/2 A5/2 B5/2 C#6/2 D6/4 -/4',
    B: 'B5/4 D6/4 B5/2 G5/2 B5/4 | Bb5/4 D6/4 Bb5/2 G5/2 Bb5/4 | A5/3 F#5/3 A5/2 D6/4 A5/4 | F#5/2 A5/2 B5/2 D#6/2 F#6/4 -/4 | E6/3 D6/3 B5/2 G5/3 B5/3 E5/2 | C#6/3 B5/3 A5/2 G5/3 E5/3 C#5/2 | D5/2 F#5/2 A5/2 D6/2 F#6/4 D6/4 | D6/8 -/8' }],
  comp: [
    { inst: 'nylon', vol: .03, len: 2.2, lo: 54, strum: .012, pat: { all: ['x..x..x...x..x..', 'x..x..x...x.x...'] } },
    { inst: 'cavaco', vol: .012, lo: 66, pat: { all: 'x.xx.xx.x.xx.xx.' } }
  ],
  bass: [{ vol: .11, len: 3, pat: { all: ['r.......f.....r.', 'r.......f...f.r.'] } }],
  perc: { all: { surdoM: 'x.......x.......', surdo: '....X.......X...', tamborim: 'x.x.xx.x.x.xx.x.', shaker: 'XooxXooxXooxXoox', agogoH: ['x.x.....x.x.....', 'x.x.....x.x..x..'], agogoL: ['....x.x.....x.x.', '....x.x......x..'] } }
};
/* ---- 0 · Kioto: koto y flauta de festival, pentatónica mayor, con tambor y maderas. Alegre y liviano ---- */
SONGS[0] = {
  name: 'Koto', bpm: 98, form: 'AABA', gain: .72, echo: [.3, .22, .18], pvol: .075,
  chords: { A: ['D', 'D', 'G', 'D', 'Bm', 'G', 'A', 'D'], B: ['G', 'D', 'A', 'Bm', 'G', 'D', 'A', 'D'] },
  mel: [
    { inst: 'koto', vol: .07, fx: 1, A: 'A4/2 B4/2 D5/2 E5/2 F#5/4 E5/2 D5/2 | B4/2 D5/2 E5/2 F#5/2 A5/4 F#5/4 | B5/2 A5/2 F#5/2 E5/2 D5/4 B4/4 | A4/2 D5/2 F#5/2 A5/2 F#5/8 | B4/2 D5/2 F#5/2 B5/2 A5/4 F#5/4 | E5/2 F#5/2 A5/2 B5/2 D6/4 B5/4 | A5/2 F#5/2 E5/2 D5/2 E5/4 A5/4 | F#5/2 E5/2 D5/2 B4/2 D5/8' },
    { inst: 'flauta', vol: .05, fx: 1, leg: .9, B: 'B5/4 D6/4 B5/2 A5/2 B5/4 | A5/4 F#5/4 A5/2 B5/2 D6/4 | E6/4 D6/4 B5/2 A5/2 E5/4 | F#5/4 B5/4 D6/8 | B5/2 D6/2 E6/2 D6/2 B5/4 A5/4 | F#5/2 A5/2 D6/2 A5/2 F#5/4 D5/4 | E5/2 A5/2 B5/2 A5/2 E6/4 D6/2 B5/2 | D6/8 -/8' }
  ],
  comp: [{ inst: 'koto', vol: .03, fx: 1, lo: 57, len: 3, pat: { A: '....0.....1.....', B: '0.1.2.1.0.2.1.2.' } }, { inst: 'banjo', vol: .014, lo: 62, pat: { all: '..x...x...x...x.' } }],
  bass: [{ vol: .085, len: 3, pat: { all: ['r.......f.......', 'r.......f...r...'] } }],
  perc: { all: { taiko: ['x.....x.x.......', 'x.....x.x...o.o.'], wood: '....x.......x...', shaker: 'o.o.o.o.o.o.o.o.', chime: ['................', '................', '................', 'x...............'] } }
};
/* ---- 13 · Córdoba: cuarteto. Piano «tunga-tunga», acordeón y güiro. Fiesta ---- */
SONGS[13] = {
  name: 'Cuarteto', bpm: 152, form: 'AAB', gain: .8, pvol: .07,
  chords: { A: ['C', 'C', 'G7', 'G7', 'G7', 'G7', 'C', 'C'], B: ['F', 'F', 'C', 'C', 'G7', 'G7', 'C', 'C'] },
  mel: [{ inst: 'acordeon', vol: .046, leg: .8,
    A: 'E5/2 G5/2 C6/2 G5/2 E5/2 G5/2 C6/4 | B5/2 C6/2 D6/2 C6/2 G5/4 E5/4 | D5/2 G5/2 B5/2 G5/2 D5/2 G5/2 B5/4 | A5/2 B5/2 C6/2 B5/2 G5/4 D5/4 | F5/2 G5/2 B5/2 D6/2 F6/4 D6/4 | E6/2 D6/2 B5/2 G5/2 F5/4 D5/4 | E5/2 G5/2 C6/2 E6/2 D6/2 C6/2 G5/4 | C6/4 -/4 G5/2 E5/2 C5/4',
    B: 'A5/4 C6/4 A5/2 F5/2 A5/4 | C6/2 A5/2 F5/2 A5/2 C6/4 F6/4 | G5/4 C6/4 G5/2 E5/2 G5/4 | E6/2 C6/2 G5/2 C6/2 E6/4 G6/4 | F6/2 D6/2 B5/2 D6/2 F6/4 D6/4 | B5/2 G5/2 D5/2 G5/2 B5/4 D6/4 | C6/2 E6/2 G6/2 E6/2 C6/2 G5/2 E5/4 | C5/4 E5/4 C6/8' }],
  comp: [{ inst: 'piano', vol: .034, len: 1.3, lo: 60, pat: { all: '..x...x...x...x.' } }],
  bass: [{ inst: 'piano', vol: .09, len: 1.6, pat: { all: ['r...f...r...f...', 'r...f...r...t...'] } }],
  perc: { all: { kick: 'x...x...x...x...', hat: '..x...x...x...x.', guiro: 'X.ooX.ooX.ooX.oo', snare: ['................', '............o.x.'] } }
};

/* ============ tanda 2: las diez ciudades más conocidas ============ */
const _P4 = 'x...x...x...x...', _OFF = '..x...x...x...x.', _BK = '....x.......x...', _H8 = 'x.x.x.x.x.x.x.x.';
/* ---- 3 · Nueva York: swing. Vibráfono y trompeta, bajo caminando, platillo con swing. Canchero ---- */
SONGS[3] = {
  name: 'Swing', bpm: 132, form: 'AABA', swing8: .3, gain: .5, pvol: .07,
  chords: { A: ['F6', 'Dm7', 'Gm7', 'C7', 'F6', 'Dm7', 'Gm7 C7', 'F6'], B: ['Bb', 'Bbm', 'F6', 'D7', 'Gm7', 'C7', 'F6', 'C7'] },
  mel: [{ inst: 'campanas', vol: .06, A: 'C5/2 D5/2 F5/2 A5/2 C6/4 A5/4 | F5/2 A5/2 C6/2 D6/2 C6/4 A5/4 | Bb5/2 A5/2 G5/2 F5/2 D5/4 F5/4 | E5/2 G5/2 Bb5/2 G5/2 E5/4 -/4 | C5/2 D5/2 F5/2 A5/2 D6/4 C6/4 | A5/2 F5/2 D5/2 F5/2 A5/6 -/2 | G5/2 Bb5/2 D6/2 Bb5/2 E5/2 G5/2 Bb5/2 C6/2 | A5/4 F5/4 -/8' },
    { inst: 'trompeta', vol: .042, leg: .85, B: 'D5/4 F5/4 Bb5/6 -/2 | Db5/4 F5/4 Bb5/6 -/2 | C5/2 F5/2 A5/2 C6/2 D6/4 C6/4 | F#5/2 A5/2 C6/2 A5/2 F#5/4 D5/4 | G5/4 Bb5/4 D6/4 Bb5/4 | E5/4 G5/4 Bb5/4 C6/4 | A5/2 C6/2 F6/2 C6/2 A5/4 F5/4 | G5/2 E5/2 C5/2 E5/2 G5/8' }],
  comp: [{ inst: 'rhodes', vol: .026, len: 2, lo: 55, pat: { all: ['..x.....x.x.....', '....x.x.....x...'] } }],
  bass: [{ vol: .105, len: 3.4, pat: { all: ['r...t...f...s...', 'r...f...t...f...'] } }],
  perc: { all: { ride: 'x...x.x.x...x.x.', hat: _BK, kick: ['x...............', 'x.........o.....'] } }
};
/* ---- 1 · París: vals musette. Acordeón y guitarra, en tres tiempos. Romántico y risueño ---- */
SONGS[1] = {
  name: 'Vals musette', bpm: 156, spb: 12, form: 'AABA', gain: .75, pvol: .05,
  chords: { A: ['C', 'C', 'G7', 'G7', 'G7', 'G7', 'C', 'C'], B: ['F', 'F', 'C', 'C', 'D7', 'D7', 'G7', 'G7'] },
  mel: [{ inst: 'acordeon', vol: .046, leg: .88, A: 'E5/4 G5/4 C6/4 | B5/2 C6/2 D6/2 C6/2 G5/4 | D5/4 G5/4 B5/4 | A5/2 B5/2 C6/2 B5/2 G5/4 | F5/4 B5/4 D6/4 | F6/2 E6/2 D6/2 B5/2 G5/4 | E5/2 G5/2 C6/2 E6/2 G6/4 | E6/4 C6/8',
    B: 'A5/4 C6/4 F6/4 | E6/2 F6/2 E6/2 C6/2 A5/4 | G5/4 C6/4 E6/4 | D6/2 E6/2 D6/2 C6/2 G5/4 | F#5/4 A5/4 D6/4 | C6/2 D6/2 C6/2 A5/2 F#5/4 | G5/4 B5/4 D6/4 | G6/8 -/4' }],
  comp: [{ inst: 'nylon', vol: .03, len: 2, lo: 57, strum: .01, pat: { all: '....x...x...' } }],
  bass: [{ vol: .1, len: 3.5, pat: { all: ['r...........', 'f...........'] } }],
  perc: { all: { hat: '....o...o...', tri: ['............', '............', '............', 'x...........'] } }
};
/* ---- 37 · Londres: banda de bronces. Trompeta, tuba y redoblante de desfile. Pomposo y simpático ---- */
SONGS[37] = {
  name: 'Marcha', bpm: 112, form: 'AABA', gain: .31, pvol: .06,
  chords: { A: ['F', 'F', 'C7', 'C7', 'C7', 'C7', 'F', 'F'], B: ['Bb', 'Bb', 'F', 'F', 'G7', 'G7', 'C7', 'C7'] },
  mel: [{ inst: 'trompeta', vol: .044, leg: .82, A: 'C5/2 F5/2 A5/2 C6/2 A5/4 F5/4 | A5/3 G5/1 F5/2 A5/2 C6/8 | Bb5/2 G5/2 E5/2 G5/2 Bb5/4 G5/4 | E5/3 G5/1 Bb5/2 G5/2 C6/8 | C6/2 Bb5/2 G5/2 E5/2 C5/4 E5/4 | G5/3 A5/1 Bb5/2 G5/2 E5/8 | F5/2 A5/2 C6/2 A5/2 F5/2 A5/2 C6/2 D6/2 | C6/4 A5/4 F5/8',
    B: 'D5/4 F5/4 Bb5/8 | A5/2 Bb5/2 C6/2 Bb5/2 F5/8 | C5/4 F5/4 A5/8 | G5/2 A5/2 Bb5/2 A5/2 F5/8 | D5/4 G5/4 B5/8 | A5/2 B5/2 D6/2 B5/2 G5/8 | E5/4 G5/4 C6/4 Bb5/4 | G5/4 E5/4 C5/8' }],
  comp: [{ inst: 'clarinete', vol: .018, len: 1.2, lo: 60, pat: { all: _OFF } }],
  bass: [{ inst: 'tuba', vol: .1, len: 2, pat: { all: ['r...f...r...f...', 'r...f...r...t...'] } }],
  perc: { all: { kick: 'x.......x.......', snare: ['....o.oo....o.oo', '....o.oo..o.oooo'], hat: '................' } }
};
/* ---- 21 · Tokio: pop de ciudad. Sintetizador, piano eléctrico y batería. Brillante y moderno ---- */
SONGS[21] = {
  name: 'City pop', bpm: 122, form: 'AABA', gain: .52, pvol: .07,
  chords: { A: ['Amaj7', 'G#m7', 'F#m7', 'B7', 'Amaj7', 'G#m7', 'C#m7', 'B7'], B: ['F#m7', 'B7', 'Emaj7', 'C#m7', 'F#m7', 'B7', 'Emaj7', 'Emaj7'] },
  mel: [{ inst: 'synth', vol: .04, leg: .85, A: 'C#5/2 E5/2 G#5/2 E5/2 C#6/4 B5/4 | B5/2 G#5/2 D#5/2 G#5/2 B5/4 F#5/4 | A5/2 F#5/2 C#5/2 F#5/2 A5/4 C#6/4 | B5/3 A5/3 F#5/2 D#5/4 -/4 | C#5/2 E5/2 G#5/2 E5/2 C#6/4 E6/4 | D#6/2 B5/2 G#5/2 B5/2 D#6/4 B5/4 | C#6/2 G#5/2 E5/2 G#5/2 C#6/4 E6/4 | D#6/2 B5/2 F#5/2 B5/2 D#6/4 -/4',
    B: 'A5/4 C#6/4 A5/2 F#5/2 A5/4 | B5/4 D#6/4 B5/2 F#5/2 B5/4 | G#5/3 B5/3 E6/2 D#6/4 B5/4 | E6/2 C#6/2 G#5/2 C#6/2 E6/8 | F#5/2 A5/2 C#6/2 A5/2 F#6/4 E6/4 | D#6/2 B5/2 A5/2 F#5/2 B5/8 | E5/2 G#5/2 B5/2 E6/2 G#6/4 E6/4 | E6/8 -/8' }],
  comp: [{ inst: 'rhodes', vol: .024, len: 2, lo: 56, pat: { all: ['x..x..x.....x.x.', 'x..x..x...x.....'] } }],
  bass: [{ vol: .1, len: 1.6, pat: { all: ['r.o.r.o.r.o.r.ro', 'r.o.r.o.r.o.f.t.'] } }],
  perc: { all: { kick: 'x.....x.x.......', clap: _BK, hat: 'x.x.x.x.x.x.x.xx' } }
};
/* ---- 6 · Roma: tarantela. Mandolina, guitarra y pandereta, en 6/8. Fiesta de pueblo ---- */
SONGS[6] = {
  name: 'Tarantela', bpm: 138, spb: 6, div: 3, form: 'ABA', gain: .55, pvol: .07,
  chords: { A: ['Am', 'Am', 'E7', 'E7', 'E7', 'E7', 'Am', 'Am', 'Am', 'Am', 'Dm', 'Dm', 'E7', 'E7', 'Am', 'Am'], B: ['C', 'C', 'G7', 'G7', 'G7', 'G7', 'C', 'E7', 'C', 'C', 'G7', 'G7', 'G7', 'G7', 'C', 'E7'] },
  mel: [{ inst: 'mandolina', vol: .05, A: 'E5/1 A5/1 C6/1 B5/1 A5/1 G#5/1 | A5/2 E5/1 A5/3 | D5/1 G#5/1 B5/1 A5/1 G#5/1 F5/1 | E5/3 -/3 | E5/1 G#5/1 B5/1 D6/1 C6/1 B5/1 | C6/2 B5/1 G#5/3 | A5/1 C6/1 E6/1 D6/1 C6/1 B5/1 | A5/3 -/3 | E5/1 A5/1 C6/1 B5/1 A5/1 G#5/1 | A5/2 C6/1 E6/3 | F6/1 E6/1 D6/1 C6/1 D6/1 E6/1 | F6/2 D6/1 A5/3 | E6/1 D6/1 C6/1 B5/1 C6/1 D6/1 | E6/2 B5/1 G#5/3 | A5/1 B5/1 C6/1 B5/1 A5/1 G#5/1 | A5/3 -/3',
    B: 'G5/1 C6/1 E6/1 D6/1 C6/1 B5/1 | C6/2 G5/1 E5/3 | F5/1 B5/1 D6/1 C6/1 B5/1 A5/1 | G5/3 -/3 | G5/1 B5/1 D6/1 F6/1 E6/1 D6/1 | E6/2 D6/1 B5/3 | C6/1 E6/1 G6/1 E6/1 C6/1 G5/1 | E5/2 G#5/1 B5/3 | G5/1 C6/1 E6/1 D6/1 C6/1 B5/1 | C6/2 G5/1 E5/3 | F5/1 B5/1 D6/1 C6/1 B5/1 A5/1 | G5/3 -/3 | G5/1 B5/1 D6/1 F6/1 E6/1 D6/1 | E6/2 D6/1 B5/3 | C6/1 E6/1 G6/1 E6/1 C6/1 G5/1 | E5/2 G#5/1 B5/3' }],
  comp: [{ inst: 'nylon', vol: .026, len: 1.2, lo: 57, strum: .008, pat: { all: 'X.xX.x' } }],
  bass: [{ vol: .1, len: 2.4, pat: { all: ['r..f..', 'r..t..'] } }],
  perc: { all: { pandereta: 'X.ox.o', kick: 'x.....' } }
};
/* ---- 44 · Venecia: barcarola. Mandolina con trémolo y arpa, mecida lenta en 6/8. Soñador ---- */
SONGS[44] = {
  name: 'Barcarola', bpm: 62, spb: 6, div: 3, form: 'AABA', gain: .45, echo: [.3, .25, .2],
  chords: { A: ['G', 'G', 'D7', 'D7', 'D7', 'D7', 'G', 'G'], B: ['C', 'G', 'D7', 'G', 'C', 'G', 'D7', 'G'] },
  mel: [{ inst: 'mandolina', vol: .042, fx: 1, A: 'B5/3 D6/3 | B5/2 A5/1 G5/3 | A5/3 C6/3 | A5/2 G5/1 F#5/3 | D5/1 F#5/1 A5/1 C6/3 | B5/2 A5/1 F#5/3 | G5/1 B5/1 D6/1 G6/3 | D6/6',
    B: 'E6/3 C6/3 | D6/2 B5/1 G5/3 | F#5/1 A5/1 C6/1 E6/3 | D6/6 | E6/2 D6/1 C6/3 | B5/2 A5/1 G5/3 | A5/1 B5/1 C6/1 D6/2 F#5/1 | G5/6' }],
  comp: [{ inst: 'arpa', vol: .034, fx: 1, len: 3, lo: 55, pat: { all: '012012' } }],
  bass: [{ vol: .09, len: 5, pat: { all: 'r..f..' } }]
};
/* ---- 20 · Ámsterdam: organillo callejero. Órgano de feria en polca. Juguetón ---- */
SONGS[20] = {
  name: 'Organillo', bpm: 118, form: 'AABA', gain: .78, pvol: .055,
  chords: { A: ['C', 'G7', 'C', 'G7', 'C', 'F', 'G7', 'C'], B: ['F', 'C', 'G7', 'C', 'F', 'C', 'D7', 'G7'] },
  mel: [{ inst: 'organo', vol: .046, leg: .78, A: 'E5/2 G5/2 C6/2 G5/2 E6/4 C6/4 | D6/2 B5/2 G5/2 B5/2 D6/4 F6/4 | E6/2 C6/2 G5/2 C6/2 E6/4 G6/4 | F6/2 D6/2 B5/2 D6/2 G5/8 | E5/2 G5/2 C6/2 E6/2 G6/4 E6/4 | F6/2 A5/2 C6/2 F6/2 A6/4 F6/4 | G6/2 F6/2 D6/2 B5/2 G5/2 B5/2 D6/4 | C6/4 E6/4 C6/8',
    B: 'A5/4 C6/4 F6/8 | G5/4 C6/4 E6/8 | F5/2 G5/2 B5/2 D6/2 F6/4 D6/4 | E6/4 C6/4 G5/8 | A5/2 C6/2 F6/2 C6/2 A5/4 F5/4 | G5/2 C6/2 E6/2 C6/2 G5/4 E5/4 | F#5/2 A5/2 D6/2 A5/2 F#6/4 D6/4 | G6/4 D6/4 B5/8' }],
  comp: [{ inst: 'organo', vol: .016, len: 1, lo: 60, pat: { all: _OFF } }],
  bass: [{ inst: 'organo', vol: .07, len: 1.6, pat: { all: ['r...f...r...f...', 'r...f...r...t...'] } }],
  perc: { all: { kick: 'x.......x.......', snare: '....o.......o...', tri: '..x...x...x...x.' } }
};
/* ---- 9 · Sídney: rock de playa. Guitarra con trémolo, bajo en corcheas y batería. Sol y olas ---- */
SONGS[9] = {
  name: 'Surf', bpm: 148, form: 'AABA', gain: .48, pvol: .07,
  chords: { A: ['E', 'E', 'A', 'A', 'E', 'E', 'B7', 'B7'], B: ['A', 'A', 'E', 'E', 'A', 'A', 'B7', 'B7'] },
  mel: [{ inst: 'surf', vol: .05, oct: -1, A: 'E5/2 G#5/2 B5/2 G#5/2 E5/2 G#5/2 B5/4 | C#6/2 B5/2 G#5/2 E5/2 G#5/8 | A5/2 C#6/2 E6/2 C#6/2 A5/2 C#6/2 E6/4 | F#6/2 E6/2 C#6/2 A5/2 C#6/8 | E5/2 G#5/2 B5/2 E6/2 G#6/4 E6/4 | B5/2 G#5/2 E5/2 G#5/2 B5/8 | B5/2 D#6/2 F#6/2 D#6/2 B5/2 A5/2 F#5/4 | D#5/2 F#5/2 A5/2 B5/2 D#6/8',
    B: 'C#6/4 A5/4 E6/8 | C#6/2 E6/2 A6/2 E6/2 C#6/8 | B5/4 G#5/4 E6/8 | B5/2 E6/2 G#6/2 E6/2 B5/8 | A5/2 C#6/2 E6/2 A6/2 E6/4 C#6/4 | A5/4 C#6/4 E6/8 | F#6/2 D#6/2 B5/2 D#6/2 F#6/4 A6/4 | B6/4 F#6/4 D#6/8' }],
  comp: [{ inst: 'uke', vol: .016, lo: 59, strum: .006, pat: { all: 'x.x.xxx.x.x.xxx.' } }],
  bass: [{ vol: .1, len: 1.6, pat: { all: ['r.r.r.r.r.r.r.r.', 'r.r.r.r.f.f.t.t.'] } }, { inst: 'didge', vol: .03, len: 15, pat: { all: 'r...............' } }],
  perc: { all: { kick: 'x.....x.x.......', snare: _BK, hat: _H8 } }
};
/* ---- 46 · Dubái: pop del Golfo. Laúd, colchón de cuerdas y darbuka. Festivo y brillante ---- */
SONGS[46] = {
  name: 'Khaliji', bpm: 104, form: 'AABA', gain: .6, pvol: .075,
  chords: { A: ['D', 'D', 'Gm', 'Gm', 'Cm', 'Cm', 'D', 'D'], B: ['Gm', 'Gm', 'D', 'D', 'Eb', 'Eb', 'D', 'D'] },
  mel: [{ inst: 'oud', vol: .07, oct: -1, A: 'D5/2 Eb5/2 F#5/2 G5/2 A5/4 G5/2 F#5/2 | Eb5/2 F#5/2 G5/2 F#5/2 Eb5/2 D5/2 D5/4 | G5/2 A5/2 Bb5/2 A5/2 G5/4 Bb5/4 | D6/4 C6/2 Bb5/2 A5/4 G5/4 | C6/2 Bb5/2 A5/2 G5/2 Eb5/4 G5/4 | C6/2 D6/2 Eb6/2 D6/2 C6/4 Bb5/4 | A5/2 F#5/2 Eb5/2 F#5/2 A5/2 Bb5/2 A5/2 F#5/2 | D5/8 -/8',
    B: 'Bb5/4 A5/2 G5/2 Bb5/4 D6/4 | C6/2 Bb5/2 A5/2 G5/2 A5/8 | F#5/2 A5/2 D6/2 A5/2 F#6/4 D6/4 | Eb6/2 D6/2 C6/2 Bb5/2 A5/8 | G5/2 Bb5/2 Eb6/2 Bb5/2 G6/4 Eb6/4 | F6/2 Eb6/2 D6/2 C6/2 Bb5/4 G5/4 | A5/2 Bb5/2 C6/2 D6/2 Eb6/2 D6/2 C6/2 Bb5/2 | D6/8 -/8' }],
  comp: [{ inst: 'pad', vol: .012, len: 14, lo: 58, pat: { all: 'x...............' } }],
  bass: [{ vol: .1, len: 2.4, pat: { all: ['r.....r.f.......', 'r.....r.f...r...'] } }],
  perc: { all: { dum: 'x.......x.x.....', tek: '..x...x.....x.x.', clap: _BK, pandereta: 'o.o.o.o.o.o.o.o.' } }
};
/* ---- 45 · Estambul: aire turco. Clarinete, laúd rasgueado y darbuka. Vivo y bailable ---- */
SONGS[45] = {
  name: 'Aire turco', bpm: 116, form: 'AABA', gain: .51, pvol: .075,
  chords: { A: ['Am', 'Am', 'G', 'G', 'F', 'F', 'E', 'E'], B: ['C', 'G', 'F', 'E', 'C', 'G', 'F E', 'Am'] },
  mel: [{ inst: 'clarinete', vol: .05, leg: .85, A: 'A5/2 B5/2 C6/2 B5/2 A5/4 E5/4 | A5/2 C6/2 E6/2 C6/2 A5/8 | G5/2 A5/2 B5/2 A5/2 G5/4 D5/4 | G5/2 B5/2 D6/2 B5/2 G5/8 | F5/2 G5/2 A5/2 G5/2 F5/4 C5/4 | F5/2 A5/2 C6/2 A5/2 F5/8 | E5/2 F5/2 G#5/2 A5/2 B5/2 A5/2 G#5/2 F5/2 | E5/8 -/8',
    B: 'C6/2 E6/2 G6/2 E6/2 C6/4 G5/4 | B5/2 D6/2 G6/2 D6/2 B5/4 G5/4 | A5/2 C6/2 F6/2 C6/2 A5/4 F5/4 | G#5/2 B5/2 E6/2 B5/2 G#5/8 | C6/2 E6/2 G6/2 E6/2 C6/4 E6/4 | D6/2 B5/2 G5/2 B5/2 D6/4 B5/4 | C6/2 A5/2 F5/2 A5/2 B5/2 G#5/2 E5/4 | A5/8 -/8' }],
  comp: [{ inst: 'oud', vol: .022, len: 1.4, lo: 55, strum: .008, pat: { all: 'x..x..x.x..x..x.' } }],
  bass: [{ vol: .1, len: 2.4, pat: { all: ['r.....f.r.......', 'r.....f.r...f...'] } }],
  perc: { all: { dum: 'x.....x.x.......', tek: '..x.x.....x.x.x.', pandereta: '....o.......o...' } }
};

/* ============ tanda 3 ============ */
/* ---- 17 · Madrid: rumba flamenca. Guitarra, palmas y cajón. Con duende ---- */
SONGS[17] = {
  name: 'Rumba flamenca', bpm: 112, form: 'AABA', gain: .62, pvol: .07,
  chords: { A: ['Am', 'G', 'F', 'E', 'Am', 'G', 'F', 'E'], B: ['C', 'G', 'Am', 'E', 'C', 'G', 'F', 'E'] },
  mel: [{ inst: 'nylon', vol: .075, A: 'A5/2 C6/2 B5/2 A5/2 G5/2 A5/2 E5/4 | G5/2 B5/2 A5/2 G5/2 F5/2 G5/2 D5/4 | F5/2 A5/2 G5/2 F5/2 E5/2 F5/2 C5/4 | E5/2 F5/2 G#5/2 A5/2 B5/4 G#5/4 | A5/2 E6/2 D6/2 C6/2 B5/2 C6/2 A5/4 | G5/2 D6/2 C6/2 B5/2 A5/2 B5/2 G5/4 | F5/2 C6/2 B5/2 A5/2 G5/2 A5/2 F5/4 | E5/2 G#5/2 B5/2 E6/2 E6/8',
    B: 'C6/4 E6/4 G6/4 E6/4 | D6/2 B5/2 G5/2 B5/2 D6/8 | C6/2 A5/2 E5/2 A5/2 C6/4 E6/4 | B5/2 G#5/2 E5/2 G#5/2 B5/8 | E6/2 C6/2 G5/2 C6/2 E6/4 G6/4 | D6/2 B5/2 G5/2 D6/2 B5/8 | A5/2 C6/2 F6/2 C6/2 A5/4 F5/4 | E5/2 G#5/2 B5/2 G#5/2 E5/8' }],
  comp: [{ inst: 'nylon', vol: .026, len: 1.4, lo: 55, strum: .009, pat: { all: 'X..x..x.x.x.x.x.' } }],
  bass: [{ vol: .1, len: 2.6, pat: { all: ['r.....r.f.......', 'r.....r.f...f...'] } }],
  perc: { all: { clap: 'x..x..x...x.x...', kick: 'x.......x.......', snare: '....o.......o..o' } }
};
/* ---- 18 · Barcelona: rumba mediterránea. Trompeta, guitarra «ventilador» y congas. Soleado ---- */
SONGS[18] = {
  name: 'Rumba catalana', bpm: 126, form: 'AABA', gain: .6, pvol: .065,
  chords: { A: ['D', 'D', 'G', 'A', 'D', 'Bm', 'G', 'A'], B: ['G', 'D', 'A', 'Bm', 'G', 'D', 'A', 'D'] },
  mel: [{ inst: 'trompeta', vol: .042, leg: .84, A: 'F#5/2 A5/2 D6/2 A5/2 F#5/4 A5/4 | D6/2 C#6/2 B5/2 A5/2 F#5/8 | G5/2 B5/2 D6/2 B5/2 G5/4 B5/4 | A5/2 C#6/2 E6/2 C#6/2 A5/8 | F#5/2 A5/2 D6/2 F#6/2 E6/4 D6/4 | B5/2 D6/2 F#6/2 D6/2 B5/8 | G5/2 B5/2 D6/2 G6/2 F#6/4 D6/4 | E6/2 C#6/2 A5/2 C#6/2 E6/8',
    B: 'B5/4 D6/4 G6/8 | A5/4 D6/4 F#6/8 | E6/2 C#6/2 A5/2 C#6/2 E6/4 C#6/4 | D6/2 B5/2 F#5/2 B5/2 D6/8 | B5/2 D6/2 G6/2 D6/2 B5/4 G5/4 | A5/2 D6/2 F#6/2 D6/2 A5/4 F#5/4 | G5/2 A5/2 C#6/2 E6/2 G6/4 E6/4 | D6/8 -/8' }],
  comp: [{ inst: 'nylon', vol: .024, len: 1.2, lo: 57, strum: .008, pat: { all: 'x..x..x.x.x.x.x.' } }],
  bass: [{ vol: .1, len: 2.4, pat: { all: ['r.....f.r...f...', 'r.....f.r...t...'] } }],
  perc: { all: { clap: _BK, conga: 'x...o.x.x...o.x.', congaH: '..x......x......', shaker: 'o.o.o.o.o.o.o.o.', kick: 'x.......x.......' } }
};
/* ---- 39 · Los Ángeles: pop de la costa oeste. Sintetizador, piano eléctrico y ritmo relajado. Soleado y canchero ---- */
SONGS[39] = {
  name: 'Costa oeste', bpm: 96, form: 'AABA', gain: .55, pvol: .075,
  chords: { A: ['Fmaj7', 'Em7', 'Dm7', 'G7', 'Fmaj7', 'Em7', 'Am7', 'G7'], B: ['Am7', 'G', 'Fmaj7', 'G7', 'Am7', 'G', 'Fmaj7', 'G7 C'] },
  mel: [{ inst: 'synth', vol: .04, leg: .86, A: 'E5/3 G5/3 A5/2 C6/4 A5/4 | G5/3 B5/3 D6/2 B5/4 G5/4 | F5/3 A5/3 C6/2 A5/4 F5/4 | D5/2 F5/2 A5/2 B5/2 D6/4 -/4 | E5/3 A5/3 C6/2 E6/4 C6/4 | D6/3 B5/3 G5/2 E5/4 G5/4 | A5/3 C6/3 E6/2 C6/4 A5/4 | B5/2 G5/2 D5/2 G5/2 B5/8',
    B: 'C6/4 E6/4 C6/2 A5/2 C6/4 | B5/4 D6/4 B5/2 G5/2 B5/4 | A5/4 C6/4 E6/2 C6/2 A5/4 | G5/2 B5/2 D6/2 F6/2 D6/8 | E6/4 C6/4 A5/2 C6/2 E6/4 | D6/4 B5/4 G5/2 B5/2 D6/4 | C6/2 A5/2 F5/2 A5/2 C6/4 E6/4 | D6/4 B5/4 C6/8' }],
  comp: [{ inst: 'rhodes', vol: .026, len: 3, lo: 55, pat: { all: ['x.....x..x......', 'x.....x.....x...'] } }],
  bass: [{ vol: .105, len: 2.2, pat: { all: ['r..r....f.r.....', 'r..r....f...t.f.'] } }],
  perc: { all: { kick: 'x..x......x.....', snare: _BK, hat: _H8 } }
};
/* ---- 16 · San Francisco: ragtime. Piano saltarín con bajo y acorde alternados. Travieso ---- */
SONGS[16] = {
  name: 'Ragtime', bpm: 104, form: 'AABA', gain: 1.2, pvol: .05,
  chords: { A: ['C', 'E7', 'A7', 'D7', 'G7', 'G7', 'C', 'G7'], B: ['F', 'C', 'G7', 'C', 'F', 'C', 'D7', 'G7'] },
  mel: [{ inst: 'piano', vol: .06, A: 'E5/1 G5/2 E5/1 G5/2 C6/2 -/2 E6/2 C6/4 | E5/1 G#5/2 E5/1 G#5/2 B5/2 -/2 E6/2 B5/4 | C#5/1 E5/2 C#5/1 E5/2 A5/2 -/2 G5/2 E5/4 | D5/1 F#5/2 D5/1 F#5/2 A5/2 -/2 C6/2 A5/4 | D5/1 G5/2 D5/1 G5/2 B5/2 -/2 D6/2 B5/4 | F5/2 G5/2 B5/2 D6/2 F6/4 D6/4 | E6/1 C6/2 E6/1 C6/2 G5/2 -/2 E5/2 G5/4 | B5/2 G5/2 D5/2 G5/2 B5/8',
    B: 'A5/2 C6/2 F6/2 C6/2 A5/4 F5/4 | G5/2 C6/2 E6/2 C6/2 G5/4 E5/4 | F5/2 G5/2 B5/2 D6/2 F6/4 D6/4 | E6/4 C6/4 G5/8 | A5/1 C6/2 A5/1 C6/2 F6/2 -/2 A5/2 C6/4 | G5/1 C6/2 G5/1 C6/2 E6/2 -/2 G5/2 C6/4 | F#5/2 A5/2 D6/2 A5/2 F#6/4 D6/4 | G6/4 D6/4 B5/8' }],
  comp: [{ inst: 'piano', vol: .03, len: 1, lo: 57, pat: { all: _OFF } }],
  bass: [{ inst: 'piano', vol: .085, len: 1.6, pat: { all: ['r...f...r...f...', 'r...f...r...t...'] } }],
  perc: { all: { hat: '....o.......o...' } }
};
/* ---- 11 · Pekín: violín chino y cítara, pentatónica mayor. Luminoso ---- */
SONGS[11] = {
  name: 'Jardín', bpm: 108, form: 'AABA', gain: .63, echo: [.28, .2, .15], pvol: .06,
  chords: { A: ['G', 'G', 'Em', 'Em', 'C', 'D', 'G', 'G'], B: ['C', 'G', 'Em', 'D', 'C', 'G', 'D', 'G'] },
  mel: [{ inst: 'erhu', vol: .07, fx: 1, leg: .9, A: 'D5/2 E5/2 G5/2 A5/2 B5/4 A5/2 G5/2 | E5/2 G5/2 A5/2 B5/2 D6/4 B5/4 | E6/2 D6/2 B5/2 A5/2 G5/4 E5/4 | G5/2 A5/2 B5/2 G5/2 E5/8 | E5/2 G5/2 A5/2 G5/2 E6/4 D6/4 | A5/2 B5/2 D6/2 E6/2 D6/4 B5/4 | D6/2 B5/2 A5/2 G5/2 A5/2 B5/2 D6/4 | G5/8 -/8' },
    { inst: 'koto', vol: .06, fx: 1, B: 'E5/2 G5/2 C6/2 G5/2 E6/4 D6/4 | D6/2 B5/2 G5/2 B5/2 D6/8 | E6/2 B5/2 G5/2 B5/2 E6/4 G6/4 | A5/2 D6/2 F#6/2 D6/2 A5/8 | G5/2 C6/2 E6/2 C6/2 G6/4 E6/4 | D6/2 B5/2 G5/2 D5/2 G5/4 B5/4 | A5/2 B5/2 D6/2 E6/2 F#6/4 D6/4 | G6/8 -/8' }],
  comp: [{ inst: 'koto', vol: .026, len: 3, lo: 55, pat: { all: '0.1.2.1.0.1.2.1.' } }],
  bass: [{ vol: .09, len: 4, pat: { all: 'r.......f.......' } }],
  perc: { all: { wood: '..x...x...x...x.', taiko: ['x...............', 'x.......o.o.....'], tri: '........x.......' } }
};
/* ---- 34 · Bangkok: xilófono tailandés y flauta, pentatónica. Chispeante ---- */
SONGS[34] = {
  name: 'Ranat', bpm: 126, form: 'AABA', gain: .62, pvol: .06,
  chords: { A: ['C', 'C', 'Am', 'Am', 'F', 'G', 'C', 'C'], B: ['F', 'C', 'Am', 'G', 'F', 'C', 'G', 'C'] },
  mel: [{ inst: 'marimba', vol: .085, A: 'C5/2 D5/2 E5/2 G5/2 A5/2 G5/2 E5/2 G5/2 | A5/2 C6/2 A5/2 G5/2 E5/2 G5/2 A5/4 | A5/2 C6/2 D6/2 C6/2 A5/2 G5/2 E5/2 G5/2 | A5/2 G5/2 E5/2 D5/2 E5/8 | C6/2 A5/2 G5/2 A5/2 C6/2 D6/2 E6/4 | D6/2 E6/2 D6/2 C6/2 A5/2 G5/2 D5/4 | E5/2 G5/2 A5/2 C6/2 D6/2 C6/2 A5/2 G5/2 | C6/4 G5/4 C5/8' },
    { inst: 'flauta', vol: .05, leg: .9, B: 'A5/4 C6/4 A5/2 G5/2 A5/4 | G5/4 E5/4 G5/2 A5/2 C6/4 | E6/4 D6/4 C6/2 A5/2 C6/4 | D6/4 A5/4 G5/8 | A5/2 C6/2 D6/2 C6/2 A5/4 G5/4 | E5/2 G5/2 C6/2 G5/2 E5/4 C5/4 | D5/2 G5/2 A5/2 G5/2 D6/4 C6/2 A5/2 | C6/8 -/8' }],
  comp: [{ inst: 'marimba', vol: .03, lo: 60, pat: { all: _OFF } }],
  bass: [{ vol: .09, len: 3, pat: { all: ['r.......f.......', 'r.......f...r...'] } }],
  perc: { all: { tri: 'x...o...x...o...', log: 'x..x..x.x..x..x.', logL: '....x.......x...' } }
};
/* ---- 2 · El Cairo: baladí. Flauta de caña, laúd y darbuka. Misterioso pero festivo ---- */
SONGS[2] = {
  name: 'Baladí', bpm: 100, form: 'AABA', gain: .45, pvol: .075,
  chords: { A: ['A', 'A', 'Dm', 'Dm', 'Gm', 'Gm', 'A', 'A'], B: ['Dm', 'Dm', 'A', 'A', 'Bb', 'Bb', 'A', 'A'] },
  mel: [{ inst: 'quena', vol: .05, leg: .9, A: 'A5/4 Bb5/2 C#6/2 D6/4 C#6/2 Bb5/2 | A5/2 Bb5/2 C#6/2 Bb5/2 A5/8 | D6/4 E6/2 F6/2 E6/4 D6/4 | F6/2 E6/2 D6/2 C#6/2 D6/8 | G5/2 A5/2 Bb5/2 D6/2 Bb5/4 A5/2 G5/2 | Bb5/2 A5/2 G5/2 F5/2 G5/8 | A5/2 C#6/2 E6/2 C#6/2 Bb5/2 A5/2 G5/2 Bb5/2 | A5/8 -/8' },
    { inst: 'oud', vol: .075, oct: -1, B: 'F5/2 A5/2 D6/2 A5/2 F6/4 D6/4 | E6/2 D6/2 C#6/2 D6/2 A5/8 | C#6/2 E6/2 A6/2 E6/2 C#6/4 A5/4 | Bb5/2 C#6/2 E6/2 C#6/2 A5/8 | D6/2 F6/2 Bb6/2 F6/2 D6/4 Bb5/4 | A5/2 Bb5/2 D6/2 F6/2 E6/4 D6/4 | C#6/2 Bb5/2 A5/2 G5/2 A5/2 Bb5/2 C#6/4 | A5/8 -/8' }],
  comp: [{ inst: 'oud', vol: .024, len: 2, lo: 52, strum: .01, pat: { all: 'x.....x.x.......' } }],
  bass: [{ vol: .1, len: 3, pat: { all: 'r.......r.f.....' } }],
  perc: { all: { dum: 'x.......x.......', tek: '..x...x.....x...', pandereta: '..o.o.o...o.o.o.' } }
};
/* ---- 5 · Ciudad de México: mariachi. Trompeta, violín, guitarrón y vihuela. Orgulloso y fiestero ---- */
SONGS[5] = {
  name: 'Mariachi', bpm: 124, form: 'AABA', gain: .54,
  chords: { A: ['G', 'G', 'D7', 'D7', 'D7', 'D7', 'G', 'G'], B: ['C', 'C', 'G', 'G', 'D7', 'D7', 'G', 'G'] },
  mel: [{ inst: 'trompeta', vol: .044, leg: .82, A: 'B5/2 B5/2 D6/4 B5/2 G5/2 B5/4 | D6/2 E6/2 D6/2 B5/2 G5/8 | A5/2 A5/2 C6/4 A5/2 F#5/2 A5/4 | C6/2 D6/2 C6/2 A5/2 F#5/8 | D5/2 F#5/2 A5/2 C6/2 E6/4 D6/4 | C6/2 A5/2 F#5/2 A5/2 D6/8 | B5/2 D6/2 G6/2 D6/2 B5/2 D6/2 B5/2 A5/2 | G5/4 B5/4 G5/8' },
    { inst: 'violin', vol: .045, B: 'E6/4 C6/4 G5/4 C6/4 | E6/2 D6/2 C6/2 D6/2 E6/8 | D6/4 B5/4 G5/4 B5/4 | D6/2 C6/2 B5/2 C6/2 D6/8 | C6/4 A5/4 F#5/4 A5/4 | C6/2 B5/2 A5/2 B5/2 C6/4 E6/4 | D6/2 B5/2 G5/2 B5/2 D6/4 G6/4 | G6/8 -/8' }],
  comp: [{ inst: 'uke', vol: .024, lo: 59, strum: .006, pat: { all: '..xx..xx..xx..xx' } }],
  bass: [{ vol: .115, len: 2.6, pat: { all: ['r...f...r...f...', 'r...f...r...t...'] } }]
};
/* ---- 7 · Lisboa: marcha popular. Guitarra portuguesa, guitarra y pandereta. Risueño ---- */
SONGS[7] = {
  name: 'Marcha', bpm: 116, form: 'AABA', gain: .6, pvol: .055,
  chords: { A: ['D', 'A7', 'A7', 'D', 'D', 'G', 'A7', 'D'], B: ['G', 'D', 'A7', 'D', 'G', 'D', 'E7', 'A7'] },
  mel: [{ inst: 'mandolina', vol: .05, oct: -1, A: 'A5/2 D6/2 F#6/2 D6/2 A5/4 F#5/4 | G5/2 C#6/2 E6/2 C#6/2 A5/4 E5/4 | G5/2 A5/2 C#6/2 E6/2 G6/4 E6/4 | F#6/2 D6/2 A5/2 D6/2 F#6/8 | A5/2 D6/2 F#6/2 A6/2 F#6/4 D6/4 | B5/2 D6/2 G6/2 D6/2 B5/4 G5/4 | A5/2 C#6/2 E6/2 G6/2 E6/2 C#6/2 A5/4 | D6/8 -/8',
    B: 'B5/4 D6/4 G6/8 | A5/4 D6/4 F#6/8 | G5/2 A5/2 C#6/2 E6/2 G6/4 E6/4 | F#6/4 D6/4 A5/8 | B5/2 D6/2 G6/2 B5/2 D6/4 G6/4 | A5/2 D6/2 F#6/2 A5/2 D6/4 F#6/4 | G#5/2 B5/2 E6/2 B5/2 G#5/4 E5/4 | A5/2 C#6/2 E6/2 C#6/2 A5/8' }],
  comp: [{ inst: 'nylon', vol: .026, len: 1.4, lo: 57, strum: .008, pat: { all: 'x...x.x.x...x.x.' } }],
  bass: [{ vol: .1, len: 2.6, pat: { all: ['r...f...r...f...', 'r...f...r...t...'] } }],
  perc: { all: { pandereta: _OFF, tri: 'x.......x.......' } }
};
/* ---- 12 · Moscú: balalaica y acordeón en polca. Enérgico ---- */
SONGS[12] = {
  name: 'Polca rusa', bpm: 132, form: 'AABA', gain: .65, pvol: .06,
  chords: { A: ['Em', 'Em', 'B7', 'B7', 'B7', 'B7', 'Em', 'Em'], B: ['G', 'G', 'D7', 'D7', 'D7', 'D7', 'G', 'B7'] },
  mel: [{ inst: 'mandolina', vol: .05, A: 'E5/2 E5/2 G5/2 E5/2 B5/4 G5/4 | E5/2 G5/2 B5/2 E6/2 B5/8 | F#5/2 F#5/2 A5/2 F#5/2 B5/4 A5/4 | F#5/2 A5/2 B5/2 D#6/2 B5/8 | B5/2 A5/2 F#5/2 D#5/2 F#5/4 A5/4 | B5/2 D#6/2 F#6/2 D#6/2 B5/8 | E6/2 D6/2 B5/2 G5/2 E5/2 G5/2 B5/4 | E5/4 B5/4 E5/8' },
    { inst: 'acordeon', vol: .042, leg: .84, B: 'B5/4 D6/4 G6/4 D6/4 | B5/2 D6/2 B5/2 G5/2 D5/8 | A5/4 C6/4 F#6/4 C6/4 | A5/2 C6/2 A5/2 F#5/2 D5/8 | D6/2 C6/2 A5/2 F#5/2 A5/4 C6/4 | D6/2 F#6/2 A6/2 F#6/2 D6/8 | G6/2 D6/2 B5/2 D6/2 G5/2 B5/2 D6/4 | B5/2 D#6/2 F#6/2 D#6/2 B5/8' }],
  comp: [{ inst: 'acordeon', vol: .018, len: 1, lo: 59, pat: { all: _OFF } }],
  bass: [{ vol: .105, len: 2.2, pat: { all: ['r...f...r...f...', 'r...f...r...t...'] } }],
  perc: { all: { kick: 'x.......x.......', pandereta: _OFF, clap: ['................', '....x.......x...'] } }
};
/* ---- 15 · Miami: pop latino. Marimba, órgano y ritmo de reguetón suave. Playero ---- */
SONGS[15] = {
  name: 'Pop latino', bpm: 96, form: 'AABA', gain: .49, pvol: .075,
  chords: { A: ['F', 'G', 'Am', 'Am', 'F', 'G', 'C', 'C'], B: ['Dm', 'G', 'C', 'Am', 'Dm', 'G', 'C', 'C'] },
  mel: [{ inst: 'marimba', vol: .085, A: 'A5/2 C6/2 A5/1 C6/1 F6/2 E6/2 C6/2 A5/4 | B5/2 D6/2 B5/1 D6/1 G6/2 F6/2 D6/2 B5/4 | C6/2 E6/2 C6/1 E6/1 A6/2 G6/2 E6/2 C6/4 | E6/2 C6/2 A5/2 C6/2 E6/8 | A5/2 C6/2 A5/1 C6/1 F6/2 E6/2 C6/2 F6/4 | G6/2 D6/2 B5/1 D6/1 G6/2 F6/2 D6/2 B5/4 | C6/2 E6/2 G6/2 E6/2 C6/2 G5/2 E5/4 | C6/8 -/8' },
    { inst: 'synth', vol: .036, leg: .86, B: 'F5/4 A5/4 D6/4 A5/4 | G5/4 B5/4 D6/4 B5/4 | E5/2 G5/2 C6/2 E6/2 G6/4 E6/4 | C6/2 A5/2 E5/2 A5/2 C6/8 | D6/2 F6/2 A6/2 F6/2 D6/4 A5/4 | B5/2 D6/2 G6/2 D6/2 B5/4 G5/4 | C6/2 E6/2 G6/2 C6/2 E6/4 G6/4 | C6/8 -/8' }],
  comp: [{ inst: 'organo', vol: .02, len: 1, lo: 57, pat: { all: 'x..x..x...x.x...' } }],
  bass: [{ vol: .11, len: 2, pat: { all: ['r..r..r.r..r..f.', 'r..r..r.r..r..t.'] } }],
  perc: { all: { kick: _P4, snare: '...o..x....o..x.', hat: 'o.o.o.o.o.o.o.o.' } }
};
/* ---- 32 · Berlín: electropop. Sintetizadores en arpegio y bombo en cuatro. Bailable ---- */
SONGS[32] = {
  name: 'Electropop', bpm: 126, form: 'AABA', gain: .7, pvol: .075,
  chords: { A: ['C', 'C', 'Am', 'Am', 'F', 'F', 'G', 'G'], B: ['Am', 'F', 'C', 'G', 'Am', 'F', 'G', 'G'] },
  mel: [{ inst: 'synth', vol: .04, leg: .7, A: 'E5/2 G5/2 C6/2 G5/2 E5/2 G5/2 C6/2 E6/2 | D6/2 C6/2 G5/2 C6/2 D6/4 E6/4 | E5/2 A5/2 C6/2 A5/2 E5/2 A5/2 C6/2 E6/2 | D6/2 C6/2 A5/2 C6/2 B5/4 A5/4 | F5/2 A5/2 C6/2 A5/2 F5/2 A5/2 C6/2 F6/2 | E6/2 C6/2 A5/2 C6/2 E6/4 F6/4 | G5/2 B5/2 D6/2 B5/2 G5/2 B5/2 D6/2 G6/2 | F6/2 D6/2 B5/2 D6/2 G5/8',
    B: 'A5/4 C6/4 E6/4 C6/4 | A5/4 C6/4 F6/4 C6/4 | G5/4 C6/4 E6/4 G6/4 | D6/2 B5/2 G5/2 B5/2 D6/8 | E6/4 C6/4 A5/4 C6/4 | F6/4 C6/4 A5/4 C6/4 | G6/2 D6/2 B5/2 D6/2 G6/4 B5/4 | D6/8 -/8' }],
  comp: [{ inst: 'synth', vol: .02, len: 1, lo: 60, pat: { all: '0.1.2.1.0.1.2.1.' } }, { inst: 'pad', vol: .012, len: 15, lo: 55, pat: { B: 'x...............' } }],
  bass: [{ vol: .1, len: 1.4, pat: { all: '..r...r...r...r.' } }],
  perc: { all: { kick: _P4, clap: _BK, hat: '..x...x...x...x.' } }
};
/* ---- 36 · Florencia: danza renacentista. Flauta dulce, laúd, arpa y pandero. De corte y de feria ---- */
SONGS[36] = {
  name: 'Danza', bpm: 104, form: 'AABA', gain: .43, pvol: .06,
  chords: { A: ['G', 'D', 'Em', 'Bm', 'C', 'G', 'Am D', 'G'], B: ['Em', 'Bm', 'C', 'G', 'Em', 'Bm', 'C D', 'G'] },
  mel: [{ inst: 'flauta', vol: .055, leg: .88, A: 'D5/2 G5/2 A5/2 B5/2 A5/4 G5/4 | F#5/2 A5/2 D6/2 A5/2 F#5/8 | G5/2 B5/2 E6/2 B5/2 G5/4 E5/4 | F#5/2 B5/2 D6/2 B5/2 F#5/8 | E5/2 G5/2 C6/2 G5/2 E6/4 C6/4 | D6/2 B5/2 G5/2 B5/2 D6/8 | C6/2 A5/2 E5/2 A5/2 D6/2 A5/2 F#5/4 | G5/8 -/8' },
    { inst: 'mandolina', vol: .05, oct: -1, B: 'B5/4 G5/4 E5/4 G5/4 | B5/2 D6/2 F#6/2 D6/2 B5/8 | C6/4 G5/4 E5/4 G5/4 | D6/2 B5/2 G5/2 B5/2 D6/8 | E6/2 B5/2 G5/2 B5/2 E6/4 G6/4 | F#6/2 D6/2 B5/2 D6/2 F#6/8 | E6/2 C6/2 G5/2 C6/2 D6/2 A5/2 F#5/4 | G5/8 -/8' }],
  comp: [{ inst: 'arpa', vol: .03, len: 3, lo: 55, pat: { all: '0.1.2.1.0.1.2.1.' } }],
  bass: [{ vol: .09, len: 4, pat: { all: 'r.......f.......' } }],
  perc: { all: { pandereta: '....x.......x.x.', conga: 'x.....x.x.......' } }
};
/* ---- 43 · Atenas: baile de taberna. Buzuki con trémolo y guitarra. De menor a mayor, cada vez más alegre ---- */
SONGS[43] = {
  name: 'Taberna', bpm: 118, form: 'AABA', gain: .64, pvol: .06,
  chords: { A: ['Dm', 'Dm', 'A7', 'A7', 'A7', 'A7', 'Dm', 'Dm'], B: ['F', 'F', 'C7', 'C7', 'Gm', 'A7', 'Dm', 'Dm'] },
  mel: [{ inst: 'mandolina', vol: .05, oct: -1, A: 'A5/2 D6/2 F6/2 D6/2 A5/2 D6/2 F6/4 | E6/2 F6/2 E6/2 D6/2 A5/8 | G5/2 C#6/2 E6/2 C#6/2 G5/2 C#6/2 E6/4 | D6/2 E6/2 D6/2 C#6/2 A5/8 | A5/2 C#6/2 E6/2 G6/2 F6/4 E6/4 | D6/2 C#6/2 Bb5/2 A5/2 G5/4 E5/4 | F5/2 A5/2 D6/2 F6/2 E6/2 D6/2 A5/4 | D6/4 A5/4 D5/8',
    B: 'C6/4 A5/4 F5/4 A5/4 | C6/2 D6/2 C6/2 A5/2 F5/8 | Bb5/4 G5/4 E5/4 G5/4 | Bb5/2 C6/2 Bb5/2 G5/2 E5/8 | D6/2 Bb5/2 G5/2 Bb5/2 D6/4 G6/4 | E6/2 C#6/2 A5/2 C#6/2 E6/8 | F6/2 D6/2 A5/2 D6/2 F6/2 E6/2 D6/4 | D6/8 -/8' }],
  comp: [{ inst: 'nylon', vol: .028, len: 1.2, lo: 57, strum: .008, pat: { all: _OFF } }],
  bass: [{ vol: .105, len: 2.4, pat: { all: ['r...f...r...f...', 'r...f...r...t...'] } }],
  perc: { all: { kick: 'x.......x.......', tek: '..x...x...x...x.' } }
};

/* ============ tanda 4 ============ */
/* ---- 33 · Seúl: pop coreano con cítara. Cítara tradicional, sintetizador y batería. Brillante ---- */
SONGS[33] = {
  name: 'Pop coreano', bpm: 120, form: 'AABA', gain: .63, pvol: .07,
  chords: { A: ['C', 'G', 'Am', 'F', 'C', 'G', 'F', 'G'], B: ['Am', 'F', 'C', 'G', 'Am', 'F', 'G', 'G'] },
  mel: [{ inst: 'koto', vol: .075, A: 'E5/2 G5/2 C6/2 D6/2 E6/4 D6/2 C6/2 | D6/2 B5/2 G5/2 B5/2 D6/4 G5/4 | C6/2 A5/2 E5/2 A5/2 C6/4 E6/4 | A5/2 C6/2 F6/2 C6/2 A5/8 | E5/2 G5/2 C6/2 E6/2 G6/4 E6/4 | D6/2 G5/2 B5/2 D6/2 G6/4 D6/4 | F6/2 C6/2 A5/2 C6/2 F6/4 A5/4 | G5/2 B5/2 D6/2 B5/2 G5/8' },
    { inst: 'synth', vol: .038, leg: .86, B: 'A5/3 C6/3 E6/2 C6/4 A5/4 | A5/3 C6/3 F6/2 C6/4 A5/4 | G5/3 C6/3 E6/2 G6/4 E6/4 | D6/2 B5/2 G5/2 B5/2 D6/8 | E6/3 C6/3 A5/2 C6/4 E6/4 | F6/3 C6/3 A5/2 C6/4 F6/4 | G6/2 D6/2 B5/2 D6/2 G6/4 B5/4 | D6/8 -/8' }],
  comp: [{ inst: 'rhodes', vol: .024, len: 2.4, lo: 57, pat: { all: ['x..x..x.....x...', 'x..x..x...x.....'] } }],
  bass: [{ vol: .1, len: 1.8, pat: { all: ['r.....r.r...f...', 'r.....r.r...t.f.'] } }],
  perc: { all: { kick: 'x.....x.x.......', clap: _BK, hat: 'o.o.o.o.o.o.o.o.' } }
};
/* ---- 42 · Mumbai: de película. Sitar, armonio y tabla. Colorido y bailable ---- */
SONGS[42] = {
  name: 'Filmi', bpm: 116, form: 'AABA', gain: .56, echo: [.26, .18, .12], pvol: .075,
  chords: { A: ['D', 'D', 'G', 'D', 'C', 'G', 'D', 'D'], B: ['G', 'D', 'C', 'D', 'G', 'D', 'A', 'D'] },
  mel: [{ inst: 'sitar', vol: .06, fx: 1, A: 'D5/2 F#5/2 A5/2 B5/2 A5/4 F#5/2 E5/2 | D5/2 E5/2 F#5/2 A5/2 D6/8 | B5/2 D6/2 B5/2 A5/2 G5/4 B5/4 | A5/2 F#5/2 D5/2 F#5/2 A5/8 | C6/2 B5/2 A5/2 G5/2 E5/4 G5/4 | B5/2 D6/2 G6/2 D6/2 B5/4 G5/4 | A5/2 B5/2 C6/2 B5/2 A5/2 F#5/2 E5/2 F#5/2 | D5/8 -/8' },
    { inst: 'acordeon', vol: .04, leg: .9, B: 'B5/4 D6/4 G6/4 D6/4 | A5/2 D6/2 F#6/2 D6/2 A5/8 | G5/2 C6/2 E6/2 C6/2 G5/4 E5/4 | F#5/2 A5/2 D6/2 A5/2 F#5/8 | B5/2 D6/2 G6/2 B5/2 D6/4 G6/4 | A5/2 D6/2 F#6/2 A5/2 D6/4 F#6/4 | E6/2 C#6/2 A5/2 C#6/2 E6/4 A5/4 | D6/8 -/8' }],
  comp: [{ inst: 'arpa', vol: .026, len: 3, lo: 57, pat: { all: '0...2...1...2...' } }],
  bass: [{ vol: .09, len: 14, pat: { all: 'r...............' } }],
  perc: { all: { tablaL: 'x.....x...x.....', tablaH: '..x.x..x.x..x.xx', pandereta: '....o.......o...' } }
};
/* ---- 23 · La Habana: son cubano. Trompeta, piano en montuno, congas y clave. Sabroso ---- */
SONGS[23] = {
  name: 'Son', bpm: 104, form: 'AABA', gain: .71, pvol: .065,
  chords: { A: ['C', 'F', 'G7', 'C', 'C', 'F', 'G7', 'C'], B: ['Am', 'Dm', 'G7', 'C', 'Am', 'Dm', 'G7', 'C'] },
  mel: [{ inst: 'trompeta', vol: .044, leg: .84, A: 'E5/3 G5/3 C6/2 E6/4 C6/4 | F5/3 A5/3 C6/2 F6/4 C6/4 | D5/3 G5/3 B5/2 D6/4 F6/4 | E6/2 C6/2 G5/2 C6/2 E6/8 | G5/3 C6/3 E6/2 G6/4 E6/4 | A5/3 C6/3 F6/2 C6/4 A5/4 | B5/3 D6/3 F6/2 D6/4 B5/4 | C6/8 -/8' },
    { inst: 'piano', vol: .06, B: 'A5/2 C6/2 E6/2 C6/2 A5/2 C6/2 E6/4 | F5/2 A5/2 D6/2 A5/2 F6/4 D6/4 | G5/2 B5/2 D6/2 F6/2 D6/2 B5/2 G5/4 | E5/2 G5/2 C6/2 E6/2 C6/8 | A5/2 C6/2 E6/2 A5/2 C6/4 E6/4 | D6/2 F6/2 A5/2 D6/2 F6/8 | G6/2 F6/2 D6/2 B5/2 G5/2 B5/2 D6/4 | C6/8 -/8' }],
  comp: [{ inst: 'piano', vol: .03, len: 1.4, lo: 60, pat: { all: '0..1.2.1..0.2.1.' } }],
  bass: [{ vol: .11, len: 2.4, pat: { all: ['r.....f.....o...', '......f.....r...'] } }],
  perc: { all: { wood: 'x..x..x...x.x...', conga: '..o...xx..o...xx', congaH: 'x...x...x...x...', shaker: 'o.o.o.o.o.o.o.o.' }, B: { wood: 'x..x..x...x.x...', conga: '..o...xx..o...xx', cowbell: 'x...x...x...x...', shaker: 'o.o.o.o.o.o.o.o.' } }
};
/* ---- 38 · Hawái: ukelele y guitarra hawaiana que se desliza. Brisa y hamaca ---- */
SONGS[38] = {
  name: 'Aloha', bpm: 88, form: 'AABA', swing: .1, gain: .38, pvol: .05,
  chords: { A: ['F', 'F', 'Bb', 'F', 'F', 'D7', 'G7', 'C7'], B: ['Bb', 'F', 'C7', 'F', 'Bb', 'F', 'G7', 'C7'] },
  mel: [{ inst: 'steel', vol: .055, A: 'C5/4 F5/4 A5/6 G5/2 | F5/4 A5/4 C6/8 | D6/4 Bb5/4 F5/4 Bb5/4 | A5/4 F5/4 C5/8 | C5/4 F5/4 A5/4 C6/4 | D6/4 C6/4 A5/4 F#5/4 | G5/4 B5/4 D6/4 B5/4 | C6/8 E5/8' },
    { inst: 'uke', vol: .08, B: 'D5/2 F5/2 Bb5/2 D6/2 Bb5/4 F5/4 | C5/2 F5/2 A5/2 C6/2 A5/4 F5/4 | E5/2 G5/2 Bb5/2 C6/2 E6/4 C6/4 | A5/2 F5/2 C5/2 F5/2 A5/8 | D5/2 F5/2 Bb5/2 D6/2 F6/4 D6/4 | C6/2 A5/2 F5/2 A5/2 C6/8 | B5/2 G5/2 D5/2 G5/2 B5/4 D6/4 | C6/4 G5/4 E5/8' }],
  comp: [{ inst: 'uke', vol: .024, lo: 60, strum: .012, pat: { all: 'x...x.xxx...x.xx' } }],
  bass: [{ vol: .1, len: 4, pat: { all: ['r.......f.......', 'r.......f...r...'] } }],
  perc: { all: { shaker: 'o...o.o.o...o.o.', log: 'x.........x.....' } }
};
/* ---- 4 · Santorini: baile de las islas. Violín, laúd griego y palmas. Fresco y saltarín ---- */
SONGS[4] = {
  name: 'Isleña', bpm: 124, form: 'AABA', gain: .58, pvol: .055,
  chords: { A: ['D', 'D', 'A7', 'A7', 'A7', 'A7', 'D', 'D'], B: ['G', 'D', 'A7', 'D', 'G', 'D', 'A7', 'D'] },
  mel: [{ inst: 'violin', vol: .05, leg: .82, A: 'F#5/2 A5/2 D6/2 F#6/2 E6/2 D6/2 A5/4 | F#5/2 A5/2 D6/2 A5/2 F#5/8 | E5/2 A5/2 C#6/2 E6/2 D6/2 C#6/2 A5/4 | G5/2 A5/2 C#6/2 A5/2 E5/8 | A5/2 C#6/2 E6/2 G6/2 F#6/2 E6/2 C#6/4 | E6/2 C#6/2 A5/2 C#6/2 E6/8 | D6/2 F#6/2 A6/2 F#6/2 D6/2 A5/2 F#5/4 | D6/4 A5/4 D5/8' },
    { inst: 'mandolina', vol: .05, oct: -1, B: 'B5/4 D6/4 G6/4 D6/4 | A5/2 D6/2 F#6/2 D6/2 A5/8 | G5/2 A5/2 C#6/2 E6/2 G6/4 E6/4 | F#6/4 D6/4 A5/8 | B5/2 D6/2 G6/2 B5/2 D6/4 B5/4 | A5/2 F#5/2 D5/2 F#5/2 A5/4 D6/4 | C#6/2 E6/2 A5/2 C#6/2 E6/2 C#6/2 A5/4 | D6/8 -/8' }],
  comp: [{ inst: 'nylon', vol: .026, len: 1.2, lo: 57, strum: .008, pat: { all: _OFF } }],
  bass: [{ vol: .1, len: 2.4, pat: { all: ['r...f...r...f...', 'r...f...r...t...'] } }],
  perc: { all: { tek: '..x...x...x...x.', clap: ['................', '....x.......x...'], kick: 'x.......x.......' } }
};
/* ---- 19 · Toronto: reel de violín. Violín, armónica, guitarra y zapateo. Campestre ---- */
SONGS[19] = {
  name: 'Reel', bpm: 120, form: 'AABA', gain: .56, pvol: .06,
  chords: { A: ['D', 'D', 'G', 'A', 'D', 'D', 'G A', 'D'], B: ['Bm', 'G', 'D', 'A', 'Bm', 'G', 'A', 'D'] },
  mel: [{ inst: 'violin', vol: .05, leg: .8, A: 'D5/2 F#5/2 A5/2 F#5/2 D6/2 A5/2 F#5/2 A5/2 | D5/2 F#5/2 A5/2 D6/2 F#6/4 D6/4 | B5/2 G5/2 D5/2 G5/2 B5/2 D6/2 B5/2 G5/2 | A5/2 C#6/2 E6/2 C#6/2 A5/8 | D5/2 F#5/2 A5/2 F#5/2 D6/2 A5/2 F#5/2 A5/2 | D6/2 E6/2 F#6/2 E6/2 D6/4 A5/4 | B5/2 D6/2 G6/2 D6/2 C#6/2 E6/2 A5/4 | D6/4 A5/4 D5/8' },
    { inst: 'armonica', vol: .04, leg: .88, B: 'B5/4 D6/4 F#6/4 D6/4 | B5/2 D6/2 G6/2 D6/2 B5/8 | A5/4 D6/4 F#6/4 D6/4 | E6/2 C#6/2 A5/2 C#6/2 E6/8 | F#6/2 D6/2 B5/2 D6/2 F#6/4 B5/4 | G6/2 D6/2 B5/2 D6/2 G5/4 B5/4 | A5/2 C#6/2 E6/2 A5/2 C#6/4 E6/4 | D6/8 -/8' }],
  comp: [{ inst: 'nylon', vol: .024, len: 1.2, lo: 57, strum: .008, pat: { all: 'x.x.xxx.x.x.xxx.' } }],
  bass: [{ vol: .1, len: 2.4, pat: { all: ['r...f...r...f...', 'r...f...r...t...'] } }],
  perc: { all: { kick: 'x.......x.......', clap: _BK, shaker: 'o.o.o.o.o.o.o.o.' } }
};
/* ---- 10 · Ciudad del Cabo: jive de barrio. Flautín, marimba y bajo saltarín. Pura alegría ---- */
SONGS[10] = {
  name: 'Kwela', bpm: 132, form: 'AABA', gain: .4, pvol: .06,
  chords: { A: ['G', 'C', 'D', 'G', 'G', 'C', 'D', 'G'], B: ['C', 'G', 'D', 'G', 'C', 'G', 'D', 'D'] },
  mel: [{ inst: 'flauta', vol: .05, leg: .8, A: 'B5/2 D6/2 G6/2 D6/2 B5/2 D6/2 G6/4 | E6/2 G6/2 E6/2 C6/2 G5/4 C6/4 | F#6/2 D6/2 A5/2 D6/2 F#6/2 A5/2 D6/4 | B5/2 D6/2 G6/2 D6/2 B5/8 | G5/2 B5/2 D6/2 B5/2 G6/4 D6/4 | C6/2 E6/2 G6/2 E6/2 C6/4 G5/4 | A5/2 D6/2 F#6/2 D6/2 A5/2 F#5/2 A5/4 | G5/8 -/8' },
    { inst: 'marimba', vol: .085, B: 'E5/2 G5/2 C6/2 E6/2 C6/2 G5/2 E5/4 | D5/2 G5/2 B5/2 D6/2 B5/2 G5/2 D5/4 | F#5/2 A5/2 D6/2 F#6/2 D6/2 A5/2 F#5/4 | G5/2 B5/2 D6/2 G6/2 D6/8 | E6/2 C6/2 G5/2 C6/2 E6/4 G6/4 | D6/2 B5/2 G5/2 B5/2 D6/4 G6/4 | F#6/2 D6/2 A5/2 D6/2 F#6/4 A5/4 | D6/8 -/8' }],
  comp: [{ inst: 'marimba', vol: .028, lo: 60, pat: { all: 'x..x..x.x..x..x.' } }, { inst: 'nylon', vol: .018, len: 1, lo: 57, pat: { all: _OFF } }],
  bass: [{ vol: .105, len: 1.8, pat: { all: ['r..r..f.r..r..t.', 'r..r..f.r..f..r.'] } }],
  perc: { all: { kick: _P4, shaker: 'XooxXooxXooxXoox', log: '....x.......x.x.' } }
};
/* ---- 41 · Cuzco: huayno. Quena, charango y bombo. De altura y de fiesta ---- */
SONGS[41] = {
  name: 'Huayno', bpm: 110, form: 'AABA', gain: .46, pvol: .07,
  chords: { A: ['Am', 'C', 'G', 'Am', 'Am', 'C', 'E7', 'Am'], B: ['C', 'G', 'Am', 'E7', 'C', 'G', 'E7', 'Am'] },
  mel: [{ inst: 'quena', vol: .05, leg: .86, A: 'A5/2 C6/2 E6/2 C6/2 A5/4 E5/4 | G5/2 C6/2 E6/2 G6/2 E6/4 C6/4 | D6/2 B5/2 G5/2 B5/2 D6/4 B5/4 | C6/2 A5/2 E5/2 A5/2 A5/8 | A5/2 C6/2 E6/2 C6/2 G6/4 E6/4 | E6/2 C6/2 G5/2 C6/2 E6/4 G5/4 | E5/2 G#5/2 B5/2 D6/2 B5/4 G#5/4 | A5/8 -/8' },
    { inst: 'mandolina', vol: .05, B: 'E6/2 C6/2 G5/2 C6/2 E6/4 G6/4 | D6/2 B5/2 G5/2 B5/2 D6/8 | C6/2 A5/2 E5/2 A5/2 C6/4 E6/4 | B5/2 G#5/2 E5/2 G#5/2 B5/8 | G6/2 E6/2 C6/2 E6/2 G6/4 E6/4 | D6/2 G6/2 D6/2 B5/2 G5/8 | E6/2 D6/2 B5/2 G#5/2 E5/4 G#5/4 | A5/8 -/8' }],
  comp: [{ inst: 'uke', vol: .022, lo: 60, strum: .006, pat: { all: 'x.xxx.xxx.xxx.xx' } }],
  bass: [{ vol: .1, len: 3, pat: { all: ['r.......f.......', 'r.......f...r...'] } }],
  perc: { all: { bombo: 'x...x.x.x...x.x.', shaker: 'o.x.o.x.o.x.o.x.' } }
};
/* ---- 40 · Santiago: cueca. Acordeón, guitarra, palmas y pandero, en 6/8. Dieciochera ---- */
SONGS[40] = {
  name: 'Cueca', bpm: 108, spb: 6, div: 3, form: 'AB', gain: .54, pvol: .065,
  chords: { A: ['G', 'G', 'D7', 'D7', 'D7', 'D7', 'G', 'G', 'C', 'C', 'G', 'G', 'D7', 'D7', 'G', 'G'], B: ['Em', 'Em', 'C', 'C', 'D7', 'D7', 'G', 'G'] },
  mel: [{ inst: 'acordeon', vol: .046, leg: .86, A: 'D5/1 G5/1 B5/1 D6/2 B5/1 | G5/1 B5/1 D6/1 G6/3 | F#5/1 A5/1 C6/1 E6/2 C6/1 | A5/1 C6/1 E6/1 F#6/3 | D6/1 C6/1 A5/1 F#5/2 A5/1 | C6/1 A5/1 F#5/1 D5/3 | G5/1 B5/1 D6/1 B5/1 G5/1 B5/1 | D6/3 -/3 | E5/1 G5/1 C6/1 E6/2 C6/1 | G5/1 C6/1 E6/1 G6/3 | D5/1 G5/1 B5/1 D6/2 B5/1 | G5/1 B5/1 D6/1 G6/3 | F#6/1 E6/1 C6/1 A5/2 C6/1 | E6/1 C6/1 A5/1 F#5/3 | G5/1 B5/1 D6/1 G6/1 D6/1 B5/1 | G5/3 -/3' },
    { inst: 'violin', vol: .05, B: 'E5/1 G5/1 B5/1 E6/3 | D6/1 B5/1 G5/1 E5/3 | E5/1 G5/1 C6/1 E6/3 | D6/1 C6/1 G5/1 E5/3 | F#5/1 A5/1 C6/1 E6/1 D6/1 C6/1 | A5/1 C6/1 F#6/1 E6/3 | D6/1 B5/1 G5/1 B5/1 D6/1 G6/1 | G6/3 -/3' }],
  comp: [{ inst: 'nylon', vol: .026, len: 1.2, lo: 57, strum: .008, pat: { all: 'X.xx.x' } }],
  bass: [{ vol: .1, len: 2.4, pat: { all: ['r..f..', 'r..t..'] } }],
  perc: { all: { clap: 'x.xx.x', pandereta: 'o..o..', kick: 'x.....' } }
};
/* ---- 31 · Dallas: country de dos pasos. Banjo, violín y bajo «bum-chic». De rodeo ---- */
SONGS[31] = {
  name: 'Country', bpm: 120, form: 'AABA', gain: .6, pvol: .06,
  chords: { A: ['A', 'A', 'D', 'D', 'A', 'A', 'E7', 'E7'], B: ['D', 'D', 'A', 'A', 'E7', 'E7', 'A', 'A'] },
  mel: [{ inst: 'banjo', vol: .075, A: 'A4/2 C#5/2 E5/2 A5/2 E5/2 C#5/2 E5/2 A5/2 | C#6/2 A5/2 E5/2 A5/2 C#6/4 A5/4 | D5/2 F#5/2 A5/2 D6/2 A5/2 F#5/2 A5/2 D6/2 | F#6/2 D6/2 A5/2 D6/2 F#6/4 D6/4 | A5/2 C#6/2 E6/2 C#6/2 A5/2 E5/2 A5/2 C#6/2 | E6/2 C#6/2 A5/2 C#6/2 E6/8 | E5/2 G#5/2 B5/2 D6/2 B5/2 G#5/2 B5/2 E6/2 | D6/2 B5/2 G#5/2 B5/2 E5/8' },
    { inst: 'violin', vol: .05, leg: .85, B: 'F#5/4 A5/4 D6/4 A5/4 | F#6/2 E6/2 D6/2 A5/2 F#5/8 | E5/4 A5/4 C#6/4 A5/4 | E6/2 C#6/2 A5/2 C#6/2 E6/8 | G#5/2 B5/2 E6/2 B5/2 G#5/4 E5/4 | B5/2 D6/2 E6/2 D6/2 B5/8 | A5/2 C#6/2 E6/2 A6/2 E6/2 C#6/2 A5/4 | A5/8 -/8' }],
  comp: [{ inst: 'nylon', vol: .026, len: 1, lo: 57, strum: .006, pat: { all: _OFF } }],
  bass: [{ vol: .105, len: 2.2, pat: { all: ['r...f...r...f...', 'r...f...r...t...'] } }],
  perc: { all: { kick: 'x.......x.......', shaker: '..x...x...x...x.' } }
};
/* ---- 35 · Auckland: aire del Pacífico. Ukelele, flauta y tambores de tronco. Abierto y luminoso ---- */
SONGS[35] = {
  name: 'Pacífico', bpm: 104, form: 'AABA', gain: .68, pvol: .065,
  chords: { A: ['G', 'Em', 'C', 'D', 'G', 'Em', 'C', 'D'], B: ['C', 'G', 'D', 'Em', 'C', 'G', 'D', 'G'] },
  mel: [{ inst: 'uke', vol: .085, A: 'B5/2 D6/2 G6/2 D6/2 B5/4 G5/4 | G5/2 B5/2 E6/2 B5/2 G5/4 E5/4 | E5/2 G5/2 C6/2 E6/2 G6/4 E6/4 | F#6/2 D6/2 A5/2 D6/2 F#6/8 | G5/2 B5/2 D6/2 G6/2 B5/4 D6/4 | E6/2 B5/2 G5/2 B5/2 E6/8 | C6/2 E6/2 G6/2 E6/2 C6/4 G5/4 | A5/2 D6/2 F#6/2 D6/2 A5/8' },
    { inst: 'flauta', vol: .05, leg: .9, B: 'E6/4 C6/4 G5/4 C6/4 | D6/4 B5/4 G5/8 | F#5/4 A5/4 D6/4 F#6/4 | E6/2 B5/2 G5/2 B5/2 E6/8 | G6/4 E6/4 C6/4 E6/4 | D6/2 B5/2 G5/2 B5/2 D6/8 | A5/2 D6/2 F#6/2 A5/2 D6/4 F#6/4 | G6/8 -/8' }],
  comp: [{ inst: 'nylon', vol: .024, len: 1.4, lo: 57, strum: .009, pat: { all: 'x..x.xx.x..x.xx.' } }],
  bass: [{ vol: .1, len: 3, pat: { all: ['r.......f.......', 'r.......f...r...'] } }],
  perc: { all: { log: 'x..x..x...x.x...', logL: 'x.......x.......', shaker: 'o.o.o.o.o.o.o.o.' } }
};
/* ---- 22 · Bergen: danza nórdica. Violín con bordón, flauta y arpa. Aire de fiordo ---- */
SONGS[22] = {
  name: 'Danza nórdica', bpm: 100, form: 'AABA', gain: .62, echo: [.3, .2, .14], pvol: .06,
  chords: { A: ['D', 'D', 'G', 'D', 'D', 'A', 'G', 'D'], B: ['Bm', 'G', 'D', 'A', 'Bm', 'G', 'A', 'D'] },
  mel: [{ inst: 'violin', vol: .05, fx: 1, leg: .85, A: 'D5/2 A5/2 D6/2 E6/2 F#6/4 E6/2 D6/2 | A5/2 D6/2 F#6/2 D6/2 A5/8 | B5/2 D6/2 G6/2 D6/2 B5/4 G5/4 | A5/2 F#5/2 D5/2 F#5/2 A5/8 | D5/2 A5/2 D6/2 F#6/2 E6/4 D6/4 | C#6/2 E6/2 A5/2 C#6/2 E6/8 | D6/2 B5/2 G5/2 B5/2 D6/2 E6/2 D6/2 B5/2 | D6/4 A5/4 D5/8' },
    { inst: 'flauta', vol: .05, fx: 1, leg: .9, B: 'F#6/4 D6/4 B5/4 D6/4 | G6/2 D6/2 B5/2 D6/2 G5/8 | F#5/4 A5/4 D6/4 F#6/4 | E6/2 C#6/2 A5/2 C#6/2 E6/8 | D6/2 F#6/2 B5/2 D6/2 F#6/4 B5/4 | B5/2 D6/2 G6/2 D6/2 B5/8 | C#6/2 E6/2 A5/2 C#6/2 E6/2 C#6/2 A5/4 | D6/8 -/8' }],
  comp: [{ inst: 'arpa', vol: .03, len: 3, lo: 57, pat: { all: '0...2...1...2...' } }],
  bass: [{ vol: .09, len: 7, pat: { all: 'r.......f.......' } }],
  perc: { all: { conga: 'x.....x.x...x...', tri: '....x.......x...' } }
};
/* ---- 47 · Tallin: danza medieval. Flauta dulce, laúd y tambor. De feria antigua ---- */
SONGS[47] = {
  name: 'Danza medieval', bpm: 112, form: 'AABA', gain: .42, pvol: .065,
  chords: { A: ['Dm', 'C', 'Dm', 'C', 'Dm', 'C', 'Am', 'Dm'], B: ['F', 'C', 'Dm', 'Am', 'F', 'C', 'Am', 'Dm'] },
  mel: [{ inst: 'flauta', vol: .055, leg: .86, A: 'D5/2 F5/2 A5/2 G5/2 F5/2 E5/2 D5/4 | E5/2 G5/2 C6/2 G5/2 E5/8 | D5/2 F5/2 A5/2 D6/2 C6/2 A5/2 F5/4 | G5/2 E5/2 C5/2 E5/2 G5/8 | A5/2 D6/2 F6/2 D6/2 A5/4 F5/4 | G5/2 C6/2 E6/2 C6/2 G5/4 E5/4 | A5/2 C6/2 E6/2 C6/2 A5/2 G5/2 E5/4 | D5/8 -/8' },
    { inst: 'mandolina', vol: .05, oct: -1, B: 'C6/4 A5/4 F5/4 A5/4 | C6/2 E6/2 G6/2 E6/2 C6/8 | D6/4 A5/4 F5/4 A5/4 | E6/2 C6/2 A5/2 C6/2 E6/8 | F6/2 C6/2 A5/2 C6/2 F6/4 A5/4 | G6/2 E6/2 C6/2 E6/2 G5/4 C6/4 | A5/2 C6/2 E6/2 A5/2 C6/2 A5/2 E5/4 | D5/8 -/8' }],
  comp: [{ inst: 'arpa', vol: .03, len: 2.4, lo: 55, strum: .012, pat: { all: 'x.....x.x.....x.' } }],
  bass: [{ vol: .09, len: 4, pat: { all: 'r.......f.......' } }],
  perc: { all: { conga: 'x..x..x.x..x..x.', pandereta: '....x.......x...' } }
};

/* ---- portada y menú: el tema de Michi Run. Marimba, flauta, ukelele y palmas. Pegadizo y viajero ---- */
SONGS.menu = {
  name: 'Tema', bpm: 122, form: 'AABA', gain: .54, pvol: .06,
  chords: { A: ['C', 'G', 'Am', 'F', 'C', 'G', 'F G', 'C'], B: ['F', 'C', 'G', 'Am', 'F', 'C', 'D7', 'G'] },
  mel: [{ inst: 'marimba', vol: .085, A: 'E5/2 G5/2 C6/4 E5/2 G5/2 C6/4 | D5/2 G5/2 B5/4 D6/2 B5/2 G5/4 | C6/2 A5/2 E5/2 A5/2 C6/4 E6/4 | F6/2 E6/2 C6/2 A5/2 F5/8 | E5/2 G5/2 C6/4 E6/2 G6/2 E6/4 | D6/2 B5/2 G5/2 B5/2 D6/4 G6/4 | A5/2 C6/2 F6/2 C6/2 B5/2 D6/2 G6/4 | C6/4 G5/4 C6/8' },
    { inst: 'flauta', vol: .05, leg: .88, B: 'A5/4 C6/4 F6/6 E6/2 | G5/4 C6/4 E6/6 D6/2 | G5/2 B5/2 D6/2 G6/2 F#6/2 G6/2 D6/4 | C6/2 E6/2 A5/2 C6/2 E6/8 | A5/2 C6/2 F6/2 A5/2 C6/4 F6/4 | G5/2 C6/2 E6/2 G5/2 C6/4 E6/4 | F#5/2 A5/2 D6/2 F#6/2 A5/2 D6/2 F#6/4 | G6/4 D6/4 B5/2 D6/2 G5/4' },
    { inst: 'campanas', vol: .03, A: '-/8 G6/4 -/4 | -/8 G6/4 -/4 | -/8 A6/4 -/4 | -/16 | -/8 C7/4 -/4 | -/8 B6/4 -/4 | -/16 | -/4 E6/4 G6/8' }],
  comp: [{ inst: 'uke', vol: .024, lo: 60, strum: .008, pat: { all: 'x.x.xxx.x.x.xxx.' } }],
  bass: [{ vol: .1, len: 2.2, pat: { all: ['r.....r.f.......', 'r.....r.f...t.f.'] } }],
  perc: { all: { kick: 'x.....x.x.......', clap: '....x.......x...', shaker: 'o.o.o.o.o.o.o.o.', tri: ['................', 'x...............'] } }
};

/* ============ mundos secretos ============ */
/* ---- 24 · Órbita violeta: sintetizadores espaciales con eco. Flotante ---- */
SONGS[24] = {
  name: 'Órbita', bpm: 108, form: 'AABA', gain: .7, echo: [.28, .3, .22], pvol: .055,
  chords: { A: ['Am', 'F', 'C', 'G', 'Am', 'F', 'G', 'G'], B: ['F', 'G', 'Am', 'Am', 'F', 'G', 'C', 'C'] },
  mel: [{ inst: 'campanas', vol: .06, fx: 1, A: 'E6/4 C6/4 A5/8 | F6/4 C6/4 A5/8 | G6/4 E6/4 C6/8 | D6/4 B5/4 G5/8 | E6/2 A5/2 C6/2 E6/2 A6/8 | F6/2 A5/2 C6/2 F6/2 A6/8 | G6/2 B5/2 D6/2 G6/2 B6/4 G6/4 | D6/8 -/8' },
    { inst: 'synth', vol: .036, fx: 1, leg: .9, B: 'A5/4 C6/4 F6/8 | B5/4 D6/4 G6/8 | C6/4 E6/4 A6/8 | E6/2 C6/2 A5/2 C6/2 E6/8 | A5/2 C6/2 F6/2 C6/2 A5/4 F5/4 | B5/2 D6/2 G6/2 D6/2 B5/4 G5/4 | C6/2 E6/2 G6/2 E6/2 C6/4 G5/4 | C6/8 -/8' }],
  comp: [{ inst: 'synth', vol: .018, len: 1, lo: 60, pat: { all: '0.1.2.3.2.1.0.1.' } }, { inst: 'pad', vol: .012, len: 15, lo: 52, pat: { all: 'x...............' } }],
  bass: [{ vol: .09, len: 3, pat: { all: 'r.......r...r...' } }],
  perc: { all: { kick: 'x.......x.......', hat: '..o...o...o...o.' } }
};
/* ---- 25 · Bahía coral: calipso bajo el agua. Marimba, flauta y burbujas de eco. Mecido ---- */
SONGS[25] = {
  name: 'Coral', bpm: 100, form: 'AABA', gain: .6, echo: [.24, .25, .2], pvol: .055,
  chords: { A: ['C', 'F', 'G', 'C', 'C', 'F', 'G', 'C'], B: ['Am', 'F', 'C', 'G', 'Am', 'F', 'G', 'C'] },
  mel: [{ inst: 'marimba', vol: .085, fx: 1, A: 'E5/2 G5/2 C6/2 E6/2 D6/2 C6/2 G5/4 | F5/2 A5/2 C6/2 F6/2 E6/2 C6/2 A5/4 | G5/2 B5/2 D6/2 G6/2 F6/2 D6/2 B5/4 | C6/4 G5/4 E5/8 | E5/2 G5/2 C6/2 E6/2 G6/4 E6/4 | F6/2 C6/2 A5/2 C6/2 F6/4 A5/4 | G6/2 D6/2 B5/2 D6/2 G5/4 B5/4 | C6/8 -/8' },
    { inst: 'flauta', vol: .05, fx: 1, leg: .9, B: 'A5/4 C6/4 E6/8 | A5/4 C6/4 F6/8 | G5/4 C6/4 E6/8 | D6/2 B5/2 G5/2 B5/2 D6/8 | E6/4 C6/4 A5/8 | F6/4 C6/4 A5/8 | G6/2 D6/2 B5/2 D6/2 G6/4 B5/4 | C6/8 -/8' }],
  comp: [{ inst: 'marimba', vol: .026, lo: 57, pat: { all: 'x..x..x.x..x..x.' } }],
  bass: [{ vol: .1, len: 2.6, pat: { all: 'r..r....f..f....' } }],
  perc: { all: { shaker: 'o.o.o.o.o.o.o.o.', conga: '....x.....x.x...', log: 'x.........x.....' } }
};
/* ---- 26 · Islas resorte: polca de circo, todo a los saltitos. Payasesco ---- */
SONGS[26] = {
  name: 'Resortes', bpm: 138, form: 'AABA', gain: .29, pvol: .06,
  chords: { A: ['C', 'C', 'G7', 'C', 'F', 'C', 'G7', 'C'], B: ['F', 'F', 'C', 'C', 'G7', 'G7', 'C', 'C'] },
  mel: [{ inst: 'clarinete', vol: .05, leg: .5, A: 'C6/2 E6/2 G6/2 E6/2 C6/2 E6/2 G6/4 | A6/2 G6/2 E6/2 C6/2 G5/8 | B5/2 D6/2 G6/2 D6/2 B5/2 D6/2 F6/4 | E6/2 C6/2 G5/2 C6/2 E6/8 | A5/2 C6/2 F6/2 C6/2 A5/2 C6/2 F6/4 | G6/2 E6/2 C6/2 E6/2 G5/8 | F6/2 D6/2 B5/2 D6/2 G5/2 B5/2 D6/4 | C6/4 G5/4 C6/8' },
    { inst: 'campanas', vol: .06, B: 'A5/4 F5/4 C6/8 | A5/2 C6/2 F6/2 C6/2 A5/8 | G5/4 E5/4 C6/8 | G5/2 C6/2 E6/2 C6/2 G5/8 | B5/4 G5/4 D6/8 | B5/2 D6/2 F6/2 D6/2 B5/8 | C6/2 E6/2 G6/2 E6/2 C6/2 G5/2 E5/4 | C6/8 -/8' }],
  comp: [{ inst: 'piano', vol: .026, len: 1, lo: 60, pat: { all: _OFF } }],
  bass: [{ inst: 'tuba', vol: .1, len: 2, pat: { all: ['r...f...r...f...', 'r...f...r...t...'] } }],
  perc: { all: { kick: 'x.......x.......', snare: '....o.......o.o.', log: ['................', '..............x.'] } }
};
/* ---- 27 · Picos de hielo: vals de invierno. Campanitas, flauta y arpa, en tres tiempos. Cristalino ---- */
SONGS[27] = {
  name: 'Vals de nieve', bpm: 132, spb: 12, form: 'AABA', gain: .74, echo: [.3, .25, .2], pvol: .05,
  chords: { A: ['D', 'D', 'A7', 'A7', 'A7', 'A7', 'D', 'D'], B: ['G', 'G', 'D', 'D', 'E7', 'E7', 'A7', 'A7'] },
  mel: [{ inst: 'campanas', vol: .065, fx: 1, A: 'F#5/4 A5/4 D6/4 | F#6/8 D6/4 | E5/4 A5/4 C#6/4 | E6/8 C#6/4 | G5/4 A5/4 C#6/4 | E6/4 G6/4 E6/4 | F#6/4 D6/4 A5/4 | D6/8 -/4' },
    { inst: 'flauta', vol: .05, fx: 1, leg: .9, B: 'B5/4 D6/4 G6/4 | B5/8 G5/4 | A5/4 D6/4 F#6/4 | A5/8 F#5/4 | G#5/4 B5/4 E6/4 | D6/4 B5/4 G#5/4 | A5/4 C#6/4 E6/4 | A6/8 -/4' }],
  comp: [{ inst: 'arpa', vol: .03, len: 3, lo: 57, strum: .012, pat: { all: '....x...x...' } }],
  bass: [{ vol: .09, len: 5, pat: { all: ['r...........', 'f...........'] } }],
  perc: { all: { sleigh: '....o...o...', tri: ['x...........', '............'] } }
};
/* ---- 28 · Valle de caramelo: cajita de música con chicle. Campanitas agudas y marimba. Dulcísimo ---- */
SONGS[28] = {
  name: 'Caramelo', bpm: 128, form: 'AABA', gain: .64, pvol: .055,
  chords: { A: ['G', 'D', 'Em', 'C', 'G', 'D', 'C D', 'G'], B: ['C', 'G', 'D', 'Em', 'C', 'G', 'D', 'D'] },
  mel: [{ inst: 'campanas', vol: .06, A: 'G6/2 D6/2 B5/2 D6/2 G6/4 B6/4 | A6/2 F#6/2 D6/2 F#6/2 A6/8 | B6/2 G6/2 E6/2 G6/2 B6/4 G6/4 | E6/2 G6/2 C7/2 G6/2 E6/8 | D6/2 G6/2 B6/2 G6/2 D7/4 B6/4 | A6/2 D6/2 F#6/2 A6/2 D7/8 | C7/2 G6/2 E6/2 G6/2 A6/2 F#6/2 D6/4 | G6/8 -/8' },
    { inst: 'marimba', vol: .085, B: 'E5/2 G5/2 C6/2 E6/2 C6/2 G5/2 E5/4 | D5/2 G5/2 B5/2 D6/2 B5/2 G5/2 D5/4 | F#5/2 A5/2 D6/2 F#6/2 D6/2 A5/2 F#5/4 | G5/2 B5/2 E6/2 B5/2 G5/8 | C6/2 E6/2 G6/2 E6/2 C6/4 G5/4 | B5/2 D6/2 G6/2 D6/2 B5/4 G5/4 | A5/2 D6/2 F#6/2 D6/2 A5/4 F#5/4 | D6/8 -/8' }],
  comp: [{ inst: 'marimba', vol: .028, lo: 60, pat: { all: _OFF } }],
  bass: [{ vol: .1, len: 2, pat: { all: ['r...f...r...f...', 'r...f...r...t...'] } }],
  perc: { all: { kick: _P4, clap: _BK, tri: '..x...x...x...x.' } }
};
/* ---- 29 · Mansión del susto: clave y teremín. El único tema oscuro, pero de susto de dibujito ---- */
SONGS[29] = {
  name: 'Susto', bpm: 112, form: 'AABA', gain: .65, echo: [.3, .28, .2], pvol: .06,
  chords: { A: ['Dm', 'Dm', 'A7', 'A7', 'Gm', 'Dm', 'A7', 'Dm'], B: ['Bb', 'A7', 'Dm', 'Dm', 'Gm', 'Dm', 'E7', 'A7'] },
  mel: [{ inst: 'clave', vol: .055, A: 'D5/2 F5/2 A5/2 D6/2 C#6/2 D6/2 A5/4 | F5/2 A5/2 D6/2 F6/2 E6/2 F6/2 D6/4 | E5/2 G5/2 C#6/2 E6/2 D6/2 E6/2 C#6/4 | A5/2 C#6/2 E6/2 G6/2 E6/8 | G5/2 Bb5/2 D6/2 G6/2 F6/2 D6/2 Bb5/4 | A5/2 D6/2 F6/2 A6/2 F6/8 | E6/2 C#6/2 A5/2 C#6/2 E6/2 G6/2 E6/4 | D6/8 -/8' },
    { inst: 'theremin', vol: .045, fx: 1, B: 'D6/8 F6/8 | E6/8 C#6/8 | D6/4 A5/4 F5/8 | A5/16 | Bb5/8 D6/8 | A5/8 F5/8 | G#5/8 B5/8 | A5/16' }],
  comp: [{ inst: 'organo', vol: .016, len: 1.2, lo: 57, pat: { all: _OFF } }],
  bass: [{ vol: .1, len: 2.4, pat: { all: ['r...f...r...f...', 'r...f...r...t...'] } }],
  perc: { all: { wood: 'x.....x.x.......', hat: '....o.......o...' } }
};
/* ---- 30 · Villa Navidad: paseo en trineo. Campanitas, flauta y cascabeles. Festivo ---- */
SONGS[30] = {
  name: 'Trineo', bpm: 132, form: 'AABA', gain: .62, pvol: .06,
  chords: { A: ['F', 'F', 'C7', 'C7', 'C7', 'C7', 'F', 'F'], B: ['Bb', 'F', 'C7', 'F', 'Bb', 'F', 'G7', 'C7'] },
  mel: [{ inst: 'campanas', vol: .06, A: 'A5/2 C6/2 F6/2 C6/2 A5/2 C6/2 F6/4 | A6/2 G6/2 F6/2 C6/2 A5/8 | G5/2 Bb5/2 E6/2 Bb5/2 G5/2 Bb5/2 E6/4 | G6/2 E6/2 C6/2 Bb5/2 G5/8 | C6/2 E6/2 G6/2 E6/2 Bb6/4 G6/4 | E6/2 G6/2 Bb6/2 G6/2 E6/8 | F6/2 A6/2 C7/2 A6/2 F6/2 C6/2 A5/4 | F6/4 C6/4 F5/8' },
    { inst: 'flauta', vol: .05, leg: .88, B: 'D6/4 F6/4 Bb6/8 | C6/4 F6/4 A6/8 | Bb5/2 C6/2 E6/2 G6/2 Bb6/4 G6/4 | A6/4 F6/4 C6/8 | D6/2 F6/2 Bb6/2 F6/2 D6/4 Bb5/4 | C6/2 F6/2 A6/2 F6/2 C6/4 A5/4 | B5/2 D6/2 G6/2 D6/2 B5/4 G5/4 | C6/2 E6/2 G6/2 E6/2 C6/8' }],
  comp: [{ inst: 'piano', vol: .026, len: 1, lo: 60, pat: { all: _OFF } }],
  bass: [{ vol: .1, len: 2.2, pat: { all: ['r...f...r...f...', 'r...f...r...t...'] } }],
  perc: { all: { sleigh: 'x.o.x.o.x.o.x.o.', kick: 'x.......x.......' } }
};
/* ---- 48 · Castillo Arcano: arpa y celesta. Misterio de biblioteca encantada, pero amable ---- */
SONGS[48] = {
  name: 'Hechizo', bpm: 96, form: 'AABA', gain: .6, echo: [.32, .28, .22], pvol: .05,
  chords: { A: ['Em', 'C', 'G', 'B7', 'Em', 'C', 'Am B7', 'Em'], B: ['G', 'D', 'Em', 'B7', 'C', 'G', 'Am', 'B7'] },
  mel: [{ inst: 'campanas', vol: .06, fx: 1, A: 'E5/2 G5/2 B5/2 E6/2 D#6/2 E6/2 B5/4 | C6/2 E6/2 G6/2 E6/2 C6/8 | D6/2 B5/2 G5/2 B5/2 D6/4 G6/4 | F#6/2 D#6/2 B5/2 D#6/2 F#6/8 | E6/2 B5/2 G5/2 B5/2 E6/4 G6/4 | E6/2 C6/2 G5/2 C6/2 E6/8 | C6/2 A5/2 E5/2 A5/2 D#6/2 B5/2 F#5/4 | E5/8 -/8' },
    { inst: 'flauta', vol: .05, fx: 1, leg: .9, B: 'D6/4 B5/4 G5/8 | D6/2 F#6/2 A6/2 F#6/2 D6/8 | E6/4 B5/4 G5/8 | D#6/2 F#6/2 B5/2 D#6/2 F#6/8 | E6/2 G6/2 C6/2 E6/2 G6/4 E6/4 | D6/2 B5/2 G5/2 B5/2 D6/8 | C6/2 E6/2 A5/2 C6/2 E6/4 A5/4 | B5/2 D#6/2 F#6/2 D#6/2 B5/8' }],
  comp: [{ inst: 'arpa', vol: .03, len: 3, lo: 55, pat: { all: '0.1.2.3.2.1.2.1.' } }],
  bass: [{ vol: .09, len: 6, pat: { all: 'r.......f.......' } }],
  perc: { all: { tri: '....x.......x...', chime: ['x...............', '................', '................', '................'] } }
};
/* ---- 49 · Selva Jurásica: tambores de tronco, marimba y quena. Aventura en la jungla ---- */
SONGS[49] = {
  name: 'Jungla', bpm: 116, form: 'AABA', gain: .48, pvol: .075,
  chords: { A: ['Am', 'Am', 'G', 'G', 'F', 'G', 'Am', 'Am'], B: ['C', 'G', 'Am', 'Am', 'F', 'G', 'Am', 'Am'] },
  mel: [{ inst: 'marimba', vol: .085, A: 'A5/2 C6/2 E6/2 C6/2 A5/2 G5/2 E5/4 | A5/2 C6/2 D6/2 E6/2 G6/4 E6/4 | G5/2 B5/2 D6/2 B5/2 G5/2 D5/2 G5/4 | D6/2 E6/2 G6/2 E6/2 D6/8 | F5/2 A5/2 C6/2 A5/2 F6/4 C6/4 | G5/2 B5/2 D6/2 B5/2 G6/4 D6/4 | A5/2 E6/2 D6/2 C6/2 A5/2 G5/2 E5/4 | A5/8 -/8' },
    { inst: 'quena', vol: .05, leg: .9, B: 'E6/4 C6/4 G5/8 | D6/4 B5/4 G5/8 | E6/2 C6/2 A5/2 C6/2 E6/8 | A5/2 C6/2 E6/2 A5/2 C6/8 | C6/4 A5/4 F5/8 | D6/4 B5/4 G5/8 | A5/2 C6/2 E6/2 G6/2 E6/4 C6/4 | A5/8 -/8' }],
  comp: [{ inst: 'marimba', vol: .026, lo: 52, pat: { all: 'x..x..x.x..x..x.' } }],
  bass: [{ vol: .105, len: 2, pat: { all: 'r..r..r.f..f..r.' } }],
  perc: { all: { bombo: 'x..x..x...x.x...', log: 'x.xx.x.xx.xx.x.x', logL: '....x.......x...', shaker: 'o.o.o.o.o.o.o.o.' } }
};

// Salón Michington. Swing de ocho corcheas por compás, forma A A' B A'.
SONGS.shop = {
  name:'Salón Michington', bpm:126, div:2, spb:8, swing:.30, form:'ACBC', gain:.56,
  chords:{
    A:['F6','D7','Gm7','C7','Am7','D7','Gm7','C7'],
    C:['F6','F7','Bb6','Bdim','F6 D7','Gm7 C7','F6','Gm7 C7'],
    B:['Bbmaj7','Bb6','Bbm6','F6','A7','Dm7','G7','C7']
  },
  mel:[
    {inst:'piano',leg:.72,vol:.075,
      A:'-/2 A4 C5 D5/2 C5 A4 | F#4/2 A4 C5 - A4 F#4 D4 | G4/2 Bb4 D5 F5/2 D5 Bb4 | E5/3 D5 C5/2 -/2 | - E5 G5 A5 - G5 E5 C5 | D5/2 C5 A4 F#4/2 A4 C5 | Bb4 D5 - F5 - D5 C5 Bb4 | G4/2 E4/2 - G4 A4 Bb4',
      C:'C5/2 A4 C5 D5/2 - A4 | C5 Eb5 - C5 A4/2 F4 A4 | Bb4/2 D5 F5 G5/2 F5 D5 | F5/2 D5 B4 - D5 F5 Ab5 | A5/2 G5 F5 F#5/2 E5 D5 | Bb4 D5 - F5 E5/2 G4 Bb4 | A4 C5 - D5 C5/2 F4/2 | -/4 G4 Bb4 C5 E5'},
    {inst:'clarinete',vol:.042,leg:.94,
      B:'D5/3 F5 A5/2 G5 F5 | G5/2 F5 D5 Bb4/4 | Db5/3 F5 G5/2 F5 Db5 | C5/4 - A4 C5 D5 | E5/2 C#5 E5 G5/2 E5 C#5 | D5/3 A4 F4/2 A4 C5 | B4/2 D5 F5 - D5 B4 G4 | G5/2 E5/2 C5/2 -/2'},
    {inst:'campanas',vol:.019,
      A:'-/30 G5 C6 -/30 E5 G5',C:'-/14 C6 A5 -/32 -/6 A5 C6 -/8',
      B:'-/30 C6 A5 -/30 E5 G5'}
  ],
  bass:[{vol:.112,len:1.85,pat:{all:['r.t.f.s.','r.f.o.t.'],C:['r.t.f.o.','r.f.s.t.','r.t.f.o.','r.f.t.f.','r.f.r.f.','r.f.r.t.','r.t.f.o.','r.f.r.t.']}}],
  comp:[{inst:'rhodes',lo:52,len:1.1,vol:.023,pat:{all:['..x..x..','.x....x.','..x...x.','...x..x.']}}],
  pvol:.049,perc:{all:{ride:'x.Xox.Xo',kick:'x...o...',rim:'..o...x.'}}
};
