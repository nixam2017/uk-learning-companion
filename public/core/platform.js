/**
 * PlatformBridge isolates browser / future native-shell capabilities from core & modules.
 */

let sequenceTimer = null;
let sequenceToken = 0;

function pickBritishVoice(lang = 'en-GB') {
  try {
    const voices = window.speechSynthesis.getVoices?.() || [];
    if (!voices.length) return null;
    const norm = lang.toLowerCase();
    return (
      voices.find(v => v.lang?.toLowerCase() === norm && /serena|kate|daniel|martha|oliver|libby|sonia|ryan|google uk/i.test(v.name || '')) ||
      voices.find(v => v.lang?.toLowerCase() === norm) ||
      voices.find(v => v.lang?.toLowerCase().startsWith('en-gb')) ||
      voices.find(v => v.lang?.toLowerCase().startsWith('en')) ||
      null
    );
  } catch {
    return null;
  }
}

export const platform = {
  now() {
    return Date.now();
  },

  hasSpeechSynthesis() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  },

  speakText(text, { rate = 0.93, lang = 'en-GB' } = {}) {
    if (!text || !this.hasSpeechSynthesis()) return false;
    try {
      this.stopSpeech();
      const utter = new SpeechSynthesisUtterance(String(text));
      utter.lang = lang;
      utter.rate = Math.max(0.65, Math.min(1.2, Number(rate) || 0.93));
      const voice = pickBritishVoice(lang);
      if (voice) utter.voice = voice;
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Speaks multiple segments in order with silent pauses between them
   * (used for the DfE KS2 SATs Paper 2 three-step dictation cadence).
   */
  speakSequence(segments = [], { rate = 0.92, pauseMs = 850, lang = 'en-GB' } = {}) {
    const items = (segments || []).map(s => String(s || '').trim()).filter(Boolean);
    if (!items.length || !this.hasSpeechSynthesis()) return false;
    try {
      this.stopSpeech();
      const myToken = sequenceToken;
      const safeRate = Math.max(0.65, Math.min(1.2, Number(rate) || 0.92));
      const voice = pickBritishVoice(lang);

      const playAt = idx => {
        if (myToken !== sequenceToken || idx >= items.length) return;
        const utter = new SpeechSynthesisUtterance(items[idx]);
        utter.lang = lang;
        utter.rate = idx === 1 ? Math.max(0.7, safeRate - 0.08) : safeRate;
        if (voice) utter.voice = voice;
        utter.onend = () => {
          if (myToken !== sequenceToken || idx + 1 >= items.length) return;
          sequenceTimer = setTimeout(() => playAt(idx + 1), pauseMs);
        };
        utter.onerror = () => {
          if (myToken !== sequenceToken || idx + 1 >= items.length) return;
          sequenceTimer = setTimeout(() => playAt(idx + 1), 200);
        };
        window.speechSynthesis.speak(utter);
      };

      playAt(0);
      return true;
    } catch {
      return false;
    }
  },

  stopSpeech() {
    sequenceToken += 1;
    if (sequenceTimer) {
      clearTimeout(sequenceTimer);
      sequenceTimer = null;
    }
    if (!this.hasSpeechSynthesis()) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speech cleanup errors
    }
  },

  printDocument() {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
      return true;
    }
    return false;
  },

  isStandalonePWA() {
    if (typeof window === 'undefined') return false;
    return Boolean(
      window.matchMedia?.('(display-mode: standalone)').matches ||
      window.navigator?.standalone
    );
  }
};
