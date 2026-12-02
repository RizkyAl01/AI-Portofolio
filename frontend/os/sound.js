/**
 * RizkyOS XP - Windows XP Era Web Audio Synthesizer & Sound Manager
 * Lazy AudioContext unlocked on first user gesture; completely safe if blocked.
 */

const STORAGE_KEY = 'rizkyos_sound_muted';

let audioCtx = null;
let gestureUnlocked = false;
let muted = readStoredMute();

function readStoredMute() {
  try {
    return typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function writeStoredMute(val) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, val ? 'true' : 'false');
    }
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

function getContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  try {
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function unlockAudio() {
  if (gestureUnlocked) return;
  gestureUnlocked = true;
  const ctx = getContext();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
}

if (typeof window !== 'undefined') {
  const opts = { capture: true, passive: true, once: true };
  window.addEventListener('pointerdown', unlockAudio, opts);
  window.addEventListener('keydown', unlockAudio, opts);
  window.addEventListener('touchstart', unlockAudio, opts);
}

/**
 * Play a shaped synth note safely.
 */
function playTone(ctx, {
  freq = 440,
  endFreq = null,
  type = 'sine',
  startOffset = 0,
  duration = 0.12,
  gain = 0.08,
  attack = 0.008,
}) {
  try {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gain, now + Math.min(attack, duration * 0.4));
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio scheduling errors
  }
}

function emitSoundChange() {
  try {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('rizkyos:soundchange', { detail: { muted } }));
    }
  } catch {
    // Ignore
  }
}

export const sound = {
  /**
   * Gentle Windows XP inspired startup chime (Eb5 -> Bb4 -> F4 -> Bb4 over warm Eb major pad).
   */
  playStartup() {
    if (muted) return;
    const ctx = getContext();
    if (!ctx) return;

    const notes = [
      // Warm sustained Eb major pad
      { freq: 155.56, type: 'sine',     startOffset: 0.0,  duration: 1.55, gain: 0.045, attack: 0.10 },
      { freq: 233.08, type: 'triangle', startOffset: 0.02, duration: 1.45, gain: 0.032, attack: 0.10 },
      { freq: 311.13, type: 'sine',     startOffset: 0.05, duration: 1.35, gain: 0.036, attack: 0.09 },
      // Iconic 4-note XP bell motif: Eb5 -> Bb4 -> F4 -> Bb4
      { freq: 622.25, type: 'sine',     startOffset: 0.0,  duration: 0.55, gain: 0.06,  attack: 0.012 },
      { freq: 1244.5, type: 'sine',     startOffset: 0.0,  duration: 0.30, gain: 0.018, attack: 0.010 },
      { freq: 466.16, type: 'sine',     startOffset: 0.24, duration: 0.52, gain: 0.055, attack: 0.012 },
      { freq: 349.23, type: 'triangle', startOffset: 0.48, duration: 0.60, gain: 0.05,  attack: 0.015 },
      { freq: 466.16, type: 'sine',     startOffset: 0.72, duration: 0.95, gain: 0.06,  attack: 0.020 },
      // Shimmering Eb5 + G5 resolution
      { freq: 622.25, type: 'sine',     startOffset: 0.80, duration: 0.90, gain: 0.038, attack: 0.040 },
      { freq: 783.99, type: 'sine',     startOffset: 0.86, duration: 0.85, gain: 0.028, attack: 0.050 },
    ];

    for (const n of notes) {
      playTone(ctx, n);
    }
  },

  /**
   * Classic Windows XP Explorer soft tactile click.
   */
  playClick() {
    if (muted) return;
    const ctx = getContext();
    if (!ctx) return;
    playTone(ctx, {
      freq: 1450,
      endFreq: 580,
      type: 'triangle',
      duration: 0.02,
      gain: 0.045,
      attack: 0.002,
    });
  },

  /**
   * Soft ascending window open tone.
   */
  playOpen() {
    if (muted) return;
    const ctx = getContext();
    if (!ctx) return;
    playTone(ctx, { freq: 466.16, type: 'sine', startOffset: 0,     duration: 0.06, gain: 0.04, attack: 0.005 });
    playTone(ctx, { freq: 698.46, type: 'sine', startOffset: 0.038, duration: 0.08, gain: 0.04, attack: 0.005 });
  },

  /**
   * Soft descending window close tone.
   */
  playClose() {
    if (muted) return;
    const ctx = getContext();
    if (!ctx) return;
    playTone(ctx, { freq: 587.33, type: 'sine', startOffset: 0,     duration: 0.055, gain: 0.04,  attack: 0.004 });
    playTone(ctx, { freq: 392.00, type: 'sine', startOffset: 0.038, duration: 0.075, gain: 0.036, attack: 0.004 });
  },

  /**
   * Classic MSN / Windows Live Messenger incoming message chime.
   */
  playMessage() {
    if (muted) return;
    const ctx = getContext();
    if (!ctx) return;
    playTone(ctx, { freq: 783.99,  type: 'sine',     startOffset: 0,     duration: 0.09, gain: 0.052, attack: 0.005 });
    playTone(ctx, { freq: 1046.50, type: 'triangle', startOffset: 0.075, duration: 0.14, gain: 0.052, attack: 0.005 });
    playTone(ctx, { freq: 1318.51, type: 'sine',     startOffset: 0.14,  duration: 0.16, gain: 0.038, attack: 0.006 });
  },

  /**
   * Iconic Windows XP Critical Stop error chord.
   */
  playError() {
    if (muted) return;
    const ctx = getContext();
    if (!ctx) return;
    playTone(ctx, { freq: 185.00, type: 'sawtooth', startOffset: 0,     duration: 0.22, gain: 0.04,  attack: 0.005 });
    playTone(ctx, { freq: 246.94, type: 'triangle', startOffset: 0.008, duration: 0.24, gain: 0.048, attack: 0.006 });
    playTone(ctx, { freq: 293.66, type: 'sine',     startOffset: 0.014, duration: 0.26, gain: 0.048, attack: 0.006 });
  },

  /**
   * Classic PC-speaker / arcade beep (used by BIOS POST, cmd.exe, and games).
   * @param {number} [freq=800]
   * @param {number} [duration=0.08]
   */
  playBeep(freq = 800, duration = 0.08) {
    if (muted) return;
    const ctx = getContext();
    if (!ctx) return;
    const safeFreq = Number.isFinite(freq) ? Math.max(40, Math.min(8000, freq)) : 800;
    const safeDur = Number.isFinite(duration) ? Math.max(0.015, Math.min(2, duration)) : 0.08;
    playTone(ctx, {
      freq: safeFreq,
      type: 'square',
      duration: safeDur,
      gain: 0.038,
      attack: 0.003,
    });
  },

  /**
   * @returns {boolean}
   */
  isMuted() {
    return muted;
  },

  /**
   * Toggle mute state, persist in localStorage, and notify listeners.
   * @returns {boolean} new muted state
   */
  toggleMute() {
    muted = !muted;
    writeStoredMute(muted);
    emitSoundChange();
    if (!muted) {
      this.playClick();
    }
    return muted;
  },

  /**
   * Explicitly set mute state.
   * @param {boolean} val
   * @returns {boolean}
   */
  setMuted(val) {
    muted = Boolean(val);
    writeStoredMute(muted);
    emitSoundChange();
    return muted;
  },
};
