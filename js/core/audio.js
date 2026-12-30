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
    playMagnet() {
      playTone(320, 'sine', 0.08, 0, 0.12);
      playTone(620, 'triangle', 0.14, 0.06, 0.15);
      playTone(880, 'sine', 0.12, 0.14, 0.12);
    },
    playHandPick() {
      playTone(460, 'sine', 0.08, 0, 0.13);
      playTone(680, 'sine', 0.11, 0.07, 0.13);
    },
    playSieve() {
      playTone(420, 'triangle', 0.06, 0, 0.1);
      playTone(510, 'triangle', 0.06, 0.06, 0.1);
      playTone(600, 'triangle', 0.09, 0.12, 0.12);
    },
    playFilter() {
      playTone(580, 'sine', 0.09, 0, 0.1);
      playTone(740, 'sine', 0.12, 0.09, 0.12);
      playTone(960, 'sine', 0.14, 0.17, 0.11);
    },
    playAlum() {
      playTone(392, 'sine', 0.12, 0, 0.11);
      playTone(523.25, 'sine', 0.14, 0.09, 0.13);
      playTone(783.99, 'triangle', 0.2, 0.18, 0.14);
    },
    playCombo() {
      const notes = [587.33, 739.99, 880, 1174.66];
      notes.forEach((n, idx) => {
        playTone(n, 'triangle', 0.16, idx * 0.065, 0.15);
      });
    },
    playTickWarn() {
      playTone(880, 'square', 0.05, 0, 0.05);
    },
    playMagmaForge() {
      playTone(180, 'sawtooth', 0.14, 0, 0.1);
      playTone(260, 'triangle', 0.18, 0.09, 0.12);
      playTone(440, 'sine', 0.2, 0.18, 0.13);
    },
    playPressCrunch() {
      playTone(150, 'square', 0.1, 0, 0.09);
      playTone(220, 'triangle', 0.14, 0.08, 0.12);
      playTone(540, 'triangle', 0.18, 0.16, 0.14);
    },
    playHammerHit() {
      playTone(210, 'triangle', 0.07, 0, 0.14);
      playTone(130, 'sawtooth', 0.06, 0.03, 0.08);
    },
    playBrushSweep() {
      playTone(640, 'sine', 0.05, 0, 0.06);
      playTone(760, 'sine', 0.06, 0.04, 0.05);
    },
    playFossilReveal() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(n, 'sine', 0.18, idx * 0.075, 0.14);
      });
    },
    playWindWhoosh() {
      playTone(340, 'sine', 0.14, 0, 0.08);
      playTone(520, 'sine', 0.18, 0.08, 0.11);
      playTone(680, 'triangle', 0.18, 0.16, 0.1);
    },
    playDisasterAlert() {
      playTone(720, 'triangle', 0.12, 0, 0.11);
      playTone(540, 'triangle', 0.12, 0.13, 0.11);
      playTone(720, 'triangle', 0.14, 0.26, 0.11);
    },
    playEcoUpgrade() {
      const notes = [440, 554.37, 659.25, 880];
      notes.forEach((n, idx) => {
        playTone(n, 'triangle', 0.16, idx * 0.065, 0.13);
      });
    },
    playShutterSnap() {
      playTone(980, 'triangle', 0.05, 0, 0.14);
      playTone(620, 'sine', 0.07, 0.04, 0.11);
    },
    playRocketLaunch() {
      playTone(180, 'sawtooth', 0.18, 0, 0.09);
      playTone(320, 'triangle', 0.22, 0.1, 0.11);
      playTone(540, 'sine', 0.24, 0.2, 0.12);
    },
    playRadarPing() {
      playTone(1046.5, 'sine', 0.14, 0, 0.11);
      playTone(1318.5, 'sine', 0.18, 0.12, 0.09);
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
