/**
 * PlatformBridge isolates browser / future native-shell capabilities from core & modules.
 */

export const platform = {
  now() {
    return Date.now();
  },

  hasSpeechSynthesis() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  },

  speakText(text) {
    if (!text || !this.hasSpeechSynthesis()) return false;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(String(text));
      utter.lang = 'en-GB';
      utter.rate = 0.93;
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      return false;
    }
  },

  stopSpeech() {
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
