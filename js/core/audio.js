/* ระบบเสียงเอฟเฟกต์ (Web Audio API) และอ่านออกเสียงภาษาไทย (Web Speech API) */
window.ScienceAudio = (function () {
  let ctx = null;
  let soundEnabled = true;

  function ensureCtx() {
    if (!soundEnabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, type, duration, delay = 0, gainVal = 0.14) {
    const audio = ensureCtx();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isEnabled() {
      return soundEnabled;
    },
    toggle() {
      soundEnabled = !soundEnabled;
      if (soundEnabled) this.playClick();
      if (!soundEnabled && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      return soundEnabled;
    },
    playClick() {
      playTone(520, 'sine', 0.07, 0, 0.1);
    },
    playCorrect() {
      playTone(523.25, 'triangle', 0.13, 0, 0.16);
      playTone(659.25, 'triangle', 0.15, 0.09, 0.16);
      playTone(783.99, 'triangle', 0.22, 0.18, 0.18);
    },
    playWrong() {
      playTone(260, 'sawtooth', 0.14, 0, 0.09);
      playTone(210, 'sawtooth', 0.2, 0.11, 0.09);
    },
    playFanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(n, 'triangle', 0.22, idx * 0.1, 0.16);
      });
    },
    speakThai(text) {
      if (!('speechSynthesis' in window)) return false;
      window.speechSynthesis.cancel();
      const clean = String(text).replace(/[\u{1F300}-\u{1FAFF}]/gu, '');
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = 'th-TH';
      utter.rate = 0.95;
      const voices = window.speechSynthesis.getVoices();
      const thaiVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('th'));
      if (thaiVoice) utter.voice = thaiVoice;
      window.speechSynthesis.speak(utter);
      return true;
    },
    stopSpeak() {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
  };
})();
