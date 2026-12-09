let audioContext: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (audioContext) return audioContext;
  const Ctor =
    window.AudioContext ??
    (window as Window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctor) return null;
  audioContext = new Ctor();
  return audioContext;
}

/**
 * One shared AudioContext for the whole app. Must be called from a user
 * gesture at least once; browsers will keep it suspended otherwise.
 */
export function playKeyTone(enabled: boolean): void {
  if (!enabled) return;
  try {
    const context = getContext();
    if (!context) return;
    if (context.state === "suspended") void context.resume();

    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(620, context.currentTime);
    gain.gain.setValueAtTime(0.035, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      context.currentTime + 0.05,
    );
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.05);
  } catch {
    // Audio is optional; a failed context must never break typing.
  }
}

export function disposeAudio(): void {
  if (!audioContext) return;
  void audioContext.close().catch(() => undefined);
  audioContext = null;
}
