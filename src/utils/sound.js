let audioCtx = null;
let mutedState = false;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(frequency, duration, startTimeOffset = 0, type = "sine", volume = 0.12) {
  if (mutedState) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startTimeOffset;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  oscillator.connect(gain);
  gain.connect(ctx.destination);

  oscillator.start(now);
  oscillator.stop(now + duration + 0.02);
}

export function setAudioMuted(muted) {
  mutedState = Boolean(muted);
  if (mutedState) {
    stopSpeaking();
  }
}

export function playClick() {
  playTone(540, 0.07, 0, "triangle", 0.08);
}

export function playCorrect() {
  playTone(523.25, 0.14, 0, "sine", 0.13);     // C5
  playTone(659.25, 0.14, 0.09, "sine", 0.13);  // E5
  playTone(783.99, 0.24, 0.18, "sine", 0.15);  // G5
}

export function playWrong() {
  playTone(310, 0.15, 0, "triangle", 0.1);
  playTone(250, 0.22, 0.12, "triangle", 0.09);
}

export function playVictory() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(freq, idx === notes.length - 1 ? 0.36 : 0.14, idx * 0.1, "triangle", 0.14);
  });
}

export function playBadge() {
  playTone(783.99, 0.12, 0, "sine", 0.12);
  playTone(987.77, 0.12, 0.08, "sine", 0.12);
  playTone(1318.5, 0.28, 0.16, "sine", 0.14);
}

function getIndonesianVoice() {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  return (
    voices.find((v) => v.lang.toLowerCase().startsWith("id")) ||
    voices.find((v) => v.name.toLowerCase().includes("indonesia")) ||
    null
  );
}

export function stopSpeaking() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
}

export function speak(text, { rate = 0.88, pitch = 1.12, onEnd } = {}) {
  if (mutedState) {
    if (onEnd) onEnd();
    return;
  }

  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    if (onEnd) onEnd();
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "id-ID";
  utterance.rate = rate;
  utterance.pitch = pitch;
  utterance.volume = 1;

  const voice = getIndonesianVoice();
  if (voice) {
    utterance.voice = voice;
  }

  if (onEnd) {
    utterance.onend = () => onEnd();
    utterance.onerror = () => onEnd();
  }

  window.speechSynthesis.speak(utterance);
}
