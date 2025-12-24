// Sound Effects Service - Creates interactive audio feedback
class SoundService {
  constructor() {
    this.audioContext = null;
    this.masterVolume = 0.5;
    this.soundEnabled = true;
    this.loadUserPreferences();
  }

  // Initialize audio context
  initAudioContext() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return this.audioContext;
  }

  // Load user sound preferences
  loadUserPreferences() {
    const saved = localStorage.getItem('soundSettings');
    if (saved) {
      const settings = JSON.parse(saved);
      this.soundEnabled = settings.enabled !== false;
      this.masterVolume = settings.volume || 0.5;
    }
  }

  // Save user sound preferences
  savePreferences() {
    localStorage.setItem('soundSettings', JSON.stringify({
      enabled: this.soundEnabled,
      volume: this.masterVolume
    }));
  }

  // Toggle sound on/off
  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    this.savePreferences();
    return this.soundEnabled;
  }

  // Set master volume (0-1)
  setVolume(volume) {
    this.masterVolume = Math.max(0, Math.min(1, volume));
    this.savePreferences();
  }

  // Click sound - soft beep
  playClickSound() {
    if (!this.soundEnabled) return;
    const ctx = this.initAudioContext();
    const now = ctx.currentTime;
    
    // Create oscillator
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.1);
    
    gain.gain.setValueAtTime(0.3 * this.masterVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
    
    osc.start(now);
    osc.stop(now + 0.1);
  }

  // Success sound - uplifting chime
  playSuccessSound() {
    if (!this.soundEnabled) return;
    const ctx = this.initAudioContext();
    const now = ctx.currentTime;
    
    // Play three ascending notes
    const frequencies = [523.25, 659.25, 783.99]; // C, E, G
    frequencies.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      const startTime = now + (index * 0.1);
      osc.frequency.setValueAtTime(freq, startTime);
      
      gain.gain.setValueAtTime(0.3 * this.masterVolume, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.2);
      
      osc.start(startTime);
      osc.stop(startTime + 0.2);
    });
  }

  // Error sound - warning tone
  playErrorSound() {
    if (!this.soundEnabled) return;
    const ctx = this.initAudioContext();
    const now = ctx.currentTime;
    
    // Low frequency warning beep
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.15);
    
    gain.gain.setValueAtTime(0.4 * this.masterVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
    
    osc.start(now);
    osc.stop(now + 0.15);
    
    // Second beep
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    
    osc2.frequency.setValueAtTime(400, now + 0.2);
    osc2.frequency.exponentialRampToValueAtTime(300, now + 0.35);
    
    gain2.gain.setValueAtTime(0.4 * this.masterVolume, now + 0.2);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
    
    osc2.start(now + 0.2);
    osc2.stop(now + 0.35);
  }

  // Hover sound - subtle high pitch
  playHoverSound() {
    if (!this.soundEnabled) return;
    const ctx = this.initAudioContext();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.frequency.setValueAtTime(900, now);
    osc.frequency.exponentialRampToValueAtTime(1000, now + 0.05);
    
    gain.gain.setValueAtTime(0.15 * this.masterVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
    
    osc.start(now);
    osc.stop(now + 0.05);
  }

  // Form submission sound - satisfying
  playSubmitSound() {
    if (!this.soundEnabled) return;
    const ctx = this.initAudioContext();
    const now = ctx.currentTime;
    
    // Sweep up sound
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(800, now + 0.3);
    
    gain.gain.setValueAtTime(0.3 * this.masterVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    
    osc.start(now);
    osc.stop(now + 0.3);
  }

  // Data processing sound - futuristic
  playProcessingSound() {
    if (!this.soundEnabled) return;
    const ctx = this.initAudioContext();
    const now = ctx.currentTime;
    
    // Play wobbling tone
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const lfo = ctx.createOscillator();
    
    lfo.frequency.setValueAtTime(4, now); // 4 Hz wobble
    lfo.connect(osc.frequency);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.frequency.setValueAtTime(600, now);
    lfo.frequency.setValueAtTime(4, now);
    
    gain.gain.setValueAtTime(0.2 * this.masterVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
    
    osc.start(now);
    lfo.start(now);
    osc.stop(now + 0.4);
    lfo.stop(now + 0.4);
  }

  // Alert sound - attention getter
  playAlertSound() {
    if (!this.soundEnabled) return;
    const ctx = this.initAudioContext();
    const now = ctx.currentTime;
    
    // Two-tone alert
    [440, 550].forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      const startTime = now + (index * 0.1);
      osc.frequency.setValueAtTime(freq, startTime);
      
      gain.gain.setValueAtTime(0.35 * this.masterVolume, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.15);
      
      osc.start(startTime);
      osc.stop(startTime + 0.15);
    });
  }

  // Notification sound - gentle chime
  playNotificationSound() {
    if (!this.soundEnabled) return;
    const ctx = this.initAudioContext();
    const now = ctx.currentTime;
    
    const frequencies = [659.25, 783.99]; // E, G
    frequencies.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      const startTime = now + (index * 0.08);
      osc.frequency.setValueAtTime(freq, startTime);
      
      gain.gain.setValueAtTime(0.25 * this.masterVolume, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.2);
      
      osc.start(startTime);
      osc.stop(startTime + 0.2);
    });
  }

  // Page transition sound
  playTransitionSound() {
    if (!this.soundEnabled) return;
    const ctx = this.initAudioContext();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.2);
    
    gain.gain.setValueAtTime(0.2 * this.masterVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
    
    osc.start(now);
    osc.stop(now + 0.2);
  }

  // Loading sound - continuous loop
  playLoadingSound() {
    if (!this.soundEnabled) return;
    const ctx = this.initAudioContext();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.frequency.setValueAtTime(500, now);
    osc.frequency.setValueAtTime(600, now + 0.2);
    osc.frequency.setValueAtTime(500, now + 0.4);
    
    gain.gain.setValueAtTime(0.15 * this.masterVolume, now);
    gain.gain.linearRampToValueAtTime(0.01, now + 0.4);
    
    osc.start(now);
    osc.stop(now + 0.4);
  }

  // Health check complete sound
  playHealthCheckCompleteSound() {
    if (!this.soundEnabled) return;
    const ctx = this.initAudioContext();
    const now = ctx.currentTime;
    
    // Ascending three-tone melody
    const frequencies = [400, 500, 600, 700];
    frequencies.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      const startTime = now + (index * 0.12);
      osc.frequency.setValueAtTime(freq, startTime);
      
      gain.gain.setValueAtTime(0.25 * this.masterVolume, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.25);
      
      osc.start(startTime);
      osc.stop(startTime + 0.25);
    });
  }
}

// Create singleton instance
const soundService = new SoundService();

export default soundService;
