"use client";

class FocusAudioEngine {
  private ctx: AudioContext | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private gainNode: GainNode | null = null;
  private isPlayingNoise = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public toggleRainNoise(targetState?: boolean): boolean {
    const next = targetState ?? !this.isPlayingNoise;
    if (next === this.isPlayingNoise) return this.isPlayingNoise;

    if (next) {
      const ctx = this.ensureContext();
      if (!ctx) return false;

      // Generate 3 seconds of warm brown noise filtered softly like gentle rain
      const bufferSize = ctx.sampleRate * 3;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 2.4;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 650;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.09, ctx.currentTime + 0.8);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();

      this.noiseSource = source;
      this.gainNode = gain;
      this.isPlayingNoise = true;
      return true;
    } else {
      this.stopRainNoise();
      return false;
    }
  }

  public stopRainNoise() {
    if (this.noiseSource && this.ctx && this.gainNode) {
      try {
        const now = this.ctx.currentTime;
        this.gainNode.gain.setValueAtTime(this.gainNode.gain.value, now);
        this.gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
        const src = this.noiseSource;
        setTimeout(() => {
          try {
            src.stop();
            src.disconnect();
          } catch {
            // ignore cleanup errors
          }
        }, 280);
      } catch {
        // ignore
      }
    }
    this.noiseSource = null;
    this.gainNode = null;
    this.isPlayingNoise = false;
  }

  public playSuccessChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const freqs = [523.25, 659.25]; // C5 -> E5 gentle interval
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.11);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.11 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 0.36);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.11);
        osc.stop(now + idx * 0.11 + 0.38);
      });
    } catch {
      // ignore audio errors
    }
  }
}

export const audioEngine = new FocusAudioEngine();

export interface SpeakOptions {
  rate?: number;
  lang?: "en-GB" | "en-US" | "en-AU";
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function stopSpeaking() {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakEnglish(text: string, opts: SpeakOptions = {}) {
  if (!isSpeechSupported()) {
    opts.onError?.();
    return;
  }

  try {
    const synth = window.speechSynthesis;
    const wasBusy = synth.speaking || synth.pending;
    if (wasBusy) {
      synth.cancel();
    }

    const doSpeak = () => {
      const utterance = new SpeechSynthesisUtterance(text);
      const targetLang = opts.lang ?? "en-GB";
      utterance.lang = targetLang;
      utterance.rate = opts.rate ?? 0.95;
      utterance.pitch = 1.0;

      const voices = synth.getVoices();
      const matched =
        voices.find((v) => v.lang === targetLang) ||
        voices.find((v) => v.lang.startsWith(targetLang.split("-")[0]));
      if (matched) {
        utterance.voice = matched;
      }

      utterance.onstart = () => opts.onStart?.();
      utterance.onend = () => opts.onEnd?.();
      utterance.onerror = () => opts.onError?.();

      synth.speak(utterance);
    };

    // iOS Safari can swallow the utterance if cancel() and speak() fire in the same tick
    if (wasBusy) {
      setTimeout(doSpeak, 50);
    } else {
      doSpeak();
    }
  } catch {
    opts.onError?.();
  }
}
