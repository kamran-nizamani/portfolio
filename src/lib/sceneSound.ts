import { worldFor } from '../data/worlds';

type WaterCue = 'ripple' | 'surface' | 'dive';
type Scene = {
  bus: GainNode;
  active?: Set<AudioBufferSourceNode>;
  stop: (time: number) => void;
};

// Synthesise a short wash of water with a trail of rising air bubbles.
// Keep the three samples in memory only after the visitor enables sound.
function makeSplash(context: AudioContext, type: WaterCue) {
  const rate = 32000;
  const [duration, pitch, bubbles] = {
    ripple: [0.52, 1.37, 58],
    surface: [0.81, 1.14, 127],
    dive: [1.23, 0.93, 222]
  }[type];
  const tap = type === "ripple";
  const buffer = context.createBuffer(1, Math.ceil(duration * rate), rate);
  const samples = buffer.getChannelData(0);
  const random = Math.random;
  let low = 0, mid = 0, high = 0, drift = 0, wave = 0;
  for (let i=0; i<samples.length; i++) {
    const t = i / rate;
    const s = t / duration;
    const w = random()*2 - 1;
    low += .052 * pitch * (w-low);
    mid += .21 * pitch * (w-mid);
    high += .63 * (w-high);
    drift += .0042 * (random()-.5-drift);
    wave += .011 * pitch * (w-wave);
    const froth = .72 + .13*Math.sin(37*s) + .095*Math.sin(52*s+.3) + drift*7.6;
    const attack = Math.min(1,t/(tap ? .008 : .028));
    const wash = (mid-low)*.68 + (high-mid)*.14;
    samples[i] = attack * (1-s)**2 * (tap ? .19 : .84) * (
      (low*.81 + wave*1.32) * Math.exp(-7*s) +
      wash * froth * (.21 + 2.9*Math.sqrt(s)) * Math.exp(-1.37*s)
    );
  }
  for (let b=0; b<bubbles; b++) {
    const size = random();
    const start = Math.floor((.006+.91*random()**1.65)*samples.length);
    const freq = pitch * (265 + 2930*size**2 + start/samples.length*285);
    const life = .0035 + .010*(1-size);
    const volume = (.028+random()*.067) * (1-start/samples.length)**.84;
    let phase = 0;
    const end = Math.min(samples.length, start+Math.ceil(life*rate*4.4));
    for(let i=start;i<end;i++){
      const t = (i-start)/rate;
      phase += 2*Math.PI*freq/rate * (1+.027*t/life);
      samples[i] += volume * Math.sin(phase) * Math.min(1, t/.002) * Math.exp(-t/life);
    }
  }
  // A larger air pocket at the impact, then a few separated droplets.
  for (let j=0; j<5; j++) {
    const start = Math.floor([.01,.14,.41,.58,.71][j]*samples.length);
    const freq = [236,489,714,438,918][j]*pitch*(.9+.2*random());
    const life = j===0 ? .031 : .011 + random()*.008;
    const amp = [.33,.145,.091,.086,.041][j];
    for(let i=start;i<Math.min(samples.length, start+rate*life*5);i++){
      const t = (i-start)/rate;
      samples[i] += amp*Math.min(1,t/.004)*Math.exp(-t/life)*
        Math.sin(2*Math.PI*freq*t*(1+.045*t/life));
    }
  }
  let peak = 0;
  for (const v of samples) peak = Math.max(peak, Math.abs(v));
  for (let i=0;i<samples.length;i++) samples[i] *= .8/peak;
  return buffer;
}
// Older engines can mix to mono and keep the animation running.
function panAt(ctx: AudioContext, value: number) {
  if (!ctx.createStereoPanner) return ctx.createGain();
  const pan = ctx.createStereoPanner();
  pan.pan.value = value;
  return pan;
}

// Notes belong to the same scale so the tails blend across navigation.
const themes: Record<string, [number, number, number]> = {
  portrait: [50,57,64], rings: [45,52,59], spiral: [47,54,62],
  comet: [43,50,59], constellation: [50,59,66], orbits: [52,59,66],
  phases: [47,57,62], transmission: [45,57,64], launch: [43,55,62],
  compass: [50,54,61], neurons: [47,54,64], slingshot: [45,52,62],
  singularity: [40,47,54], station: [52,57,64], shield: [43,50,62],
  pulsar: [47,59,66], radar: [45,54,64], atlas: [43,52,59],
  binary: [50,57,66], helix: [40,52,59], eclipse: [40,47,59]
};
function playSky(ctx: AudioContext, out: GainNode, key: string) {
  const now = ctx.currentTime;
  const voices: OscillatorNode[] = [];
  const hz = (note: number) => 440 * 2 ** ((note - 69)/12);
  const notes = themes[key] || themes.eclipse;
  const sine = (freq: number, when: number, target: AudioNode) => {
    const source = ctx.createOscillator();
    source.frequency.value = freq;
    source.connect(target);
    source.start(when);
    voices.push(source);
    return source;
  };
  notes.forEach((note,i) => {
    const frequency = hz(note);
    const amp = [.017,.011,.006][i];
    const pad = ctx.createGain();
    pad.gain.value = amp;
    const drift = ctx.createGain();
    drift.gain.value = amp*.66;
    drift.connect(pad.gain);
    sine(.046+i*.025, now, drift);
    const balance = panAt(ctx, [0,-.39,.39][i]);
    balance.connect(out);
    pad.connect(balance);
    sine(frequency, now, pad);
    sine(frequency*1.0022,now,pad);
    const haze = ctx.createGain();
    haze.gain.value = .21;
    haze.connect(pad);
    sine(frequency*3.006,now,haze);

    // A brief, airy three-note arrival, followed only by the quiet pad.
    const slot = (i + (notes[1] % 3)) % 3;
    const at = now + .02 + [0,.31,.84][slot];
    const chime = ctx.createGain();
    chime.gain.setValueAtTime(0,at);
    chime.gain.linearRampToValueAtTime(.037-i*.006,at+.055);
    chime.gain.exponentialRampToValueAtTime(.00001,at+3.6);
    chime.connect(balance);
    const partial = sine(frequency*(i===0 ? 4 : 2),at,chime);
    partial.stop(at+3.65);
    const glint = ctx.createGain();
    glint.gain.value = .17;
    glint.connect(chime);
    sine(frequency*6.01,at,glint).stop(at+3.65);
  });
  return (time: number) => voices.forEach(v => v.stop(time));
}

const AudioEngine = window.AudioContext || window.webkitAudioContext;
const samples = new Map<WaterCue, AudioBuffer>();
let context: AudioContext | undefined;
let scene: Scene | undefined;
let world = 'river';
let enabled = false;
let explicitlyMuted = false;
let lastTap = -1;
const listeners = new Set<() => void>();

export const canPlay = Boolean(AudioEngine);
export const isEnabled = () => enabled;

function fadeOut(immediate = false) {
  if (!scene || !context) return;
  const {bus, stop} = scene;
  scene = undefined;
  const now = context.currentTime;
  bus.gain.cancelScheduledValues(now);
  if (immediate) {
    bus.disconnect();
    stop(now);
  } else {
    bus.gain.setTargetAtTime(0, now, .072);
    stop(now + .48);
  }
}

function begin() {
  if (!context || !enabled || document.hidden || scene) return;
  const bus = context.createGain();
  bus.connect(context.destination);
  if (world === 'river') {
    bus.gain.value = .78;
    lastTap = -1;
    const active = new Set<AudioBufferSourceNode>();
    scene = { bus, active, stop: time => active.forEach(node => node.stop(time)) };
  } else {
    const now = context.currentTime;
    bus.gain.setValueAtTime(0, now);
    bus.gain.setTargetAtTime(.60, now, .14);
    scene = { bus, stop: playSky(context, bus, world) };
  }
}

export function changeWorld(path: string) {
  const next = worldFor(path) || (path === '/' ? 'river' : 'portrait');
  if (world === next) return;
  fadeOut();
  world = next;
  begin();
}

function silent() {
  enabled = false;
  explicitlyMuted = true;
  fadeOut(true);
  context?.suspend().catch(() => {});
  listeners.forEach(notify => notify());
}

function unlock() {
  if (!AudioEngine || document.hidden) return;
  try {
    context ??= new AudioEngine({latencyHint:'interactive'});
    if (context.state !== 'running') context.resume().catch(silent);
    explicitlyMuted = false;
    enabled = true;
    begin();
    listeners.forEach(notify => notify());
  } catch {
    silent();
  }
}

function visibility() {
  if (!enabled || !context) return;
  if (document.hidden) {
    fadeOut(true);
    context.suspend().catch(() => {});
  } else {
    context.resume().catch(silent);
    begin();
  }
}

export function subscribe(notify: () => void) {
  listeners.add(notify);
  document.addEventListener('visibilitychange',visibility);
  return () => {
    listeners.delete(notify);
    if (listeners.size) return;
    document.removeEventListener('visibilitychange',visibility);
    fadeOut(true);
    context?.close().catch(() => {});
    context = undefined;
    samples.clear();
    enabled = false;
  };
}

export function toggleSound() {
  if (enabled) return silent();
  unlock();
  if (world === 'river') water('ripple', .5);
}

// An explicit mute takes precedence over automatic unlock on a river tap.
export function water(type: WaterCue, position: number, direct = false) {
  if (world !== 'river' || document.hidden) return;
  if (direct && !explicitlyMuted && (!enabled || context?.state !== 'running')) unlock();
  if (!enabled || !context || !scene?.active) return;
  const time = context.currentTime;
  if (type === 'ripple') {
    if (time - lastTap < .085) return;
    lastTap = time;
  }
  const sound = samples.get(type) ?? makeSplash(context,type);
  samples.set(type, sound);
  const source = context.createBufferSource();
  source.buffer = sound;
  source.playbackRate.value = .93 + Math.random()*.15;
  const pan = panAt(context, Math.max(-.65,Math.min(.65,(position-.5)*1.3)));
  const gain = context.createGain();
  gain.gain.value = type === 'ripple' ? .235 : type === 'surface' ? .38 : .56;
  const {active, bus} = scene;
  source.connect(gain).connect(pan).connect(bus);
  active.add(source);
  source.onended = () => active.delete(source);
  source.start();
}
