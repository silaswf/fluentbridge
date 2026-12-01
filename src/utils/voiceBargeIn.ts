/**
 * @file src/utils/voiceBargeIn.ts
 * @description Detector de barge-in vocal full-duplex (< 150 ms) baseado em energia RMS, janela de sustentação e cooldown, com monitor Web Audio API.
 * @exports BargeInConfig, BargeInDetectorState, BargeInEvaluationResult, VoiceBargeInMonitorOptions, VoiceBargeInMonitor, DEFAULT_BARGE_IN_CONFIG, createInitialBargeInState, computeRmsEnergy, evaluateBargeInFrame, createVoiceBargeInMonitor
 */

export interface BargeInConfig {
  thresholdRms: number;
  holdMs: number;
  cooldownMs: number;
}

export interface BargeInDetectorState {
  speechStartedAtMs: number | null;
  lastTriggeredAtMs: number | null;
}

export interface BargeInEvaluationResult {
  triggered: boolean;
  nextState: BargeInDetectorState;
}

export interface VoiceBargeInMonitorOptions {
  stream?: MediaStream;
  onBargeIn: () => void;
  config?: Partial<BargeInConfig>;
}

export interface VoiceBargeInMonitor {
  start: () => Promise<boolean>;
  stop: () => void;
}

export const DEFAULT_BARGE_IN_CONFIG: BargeInConfig = {
  thresholdRms: 0.045,
  holdMs: 90,
  cooldownMs: 700,
};

export function createInitialBargeInState(): BargeInDetectorState {
  return {
    speechStartedAtMs: null,
    lastTriggeredAtMs: null,
  };
}

/**
 * Calcula a energia RMS (Root Mean Square) de um buffer PCM normalizado [-1, 1].
 */
export function computeRmsEnergy(samples: Float32Array): number {
  if (!samples || samples.length === 0) return 0;
  let sumSq = 0;
  for (let i = 0; i < samples.length; i += 1) {
    const s = samples[i];
    if (Number.isFinite(s)) {
      sumSq += s * s;
    }
  }
  return Math.sqrt(sumSq / samples.length);
}

/**
 * Avalia um quadro de áudio quanto a fala sustentada para disparar barge-in
 * sem falsos positivos de cliques curtos e respeitando o cooldown.
 */
export function evaluateBargeInFrame(
  rms: number,
  state: BargeInDetectorState,
  nowMs: number,
  config?: Partial<BargeInConfig>,
): BargeInEvaluationResult {
  const thresholdRms = config?.thresholdRms ?? DEFAULT_BARGE_IN_CONFIG.thresholdRms;
  const holdMs = config?.holdMs ?? DEFAULT_BARGE_IN_CONFIG.holdMs;
  const cooldownMs = config?.cooldownMs ?? DEFAULT_BARGE_IN_CONFIG.cooldownMs;

  const safeRms = Number.isFinite(rms) ? rms : 0;

  if (
    state.lastTriggeredAtMs !== null &&
    nowMs - state.lastTriggeredAtMs < cooldownMs
  ) {
    return {
      triggered: false,
      nextState: {
        speechStartedAtMs: null,
        lastTriggeredAtMs: state.lastTriggeredAtMs,
      },
    };
  }

  if (safeRms < thresholdRms) {
    return {
      triggered: false,
      nextState: {
        speechStartedAtMs: null,
        lastTriggeredAtMs: state.lastTriggeredAtMs,
      },
    };
  }

  const startedAt = state.speechStartedAtMs ?? nowMs;
  if (nowMs - startedAt >= holdMs) {
    return {
      triggered: true,
      nextState: {
        speechStartedAtMs: null,
        lastTriggeredAtMs: nowMs,
      },
    };
  }

  return {
    triggered: false,
    nextState: {
      speechStartedAtMs: startedAt,
      lastTriggeredAtMs: state.lastTriggeredAtMs,
    },
  };
}

/**
 * Cria um monitor contínuo via AudioContext + AnalyserNode + requestAnimationFrame
 * para detectar interrupções de voz do aluno durante a fala do tutor.
 */
export function createVoiceBargeInMonitor(
  options: VoiceBargeInMonitorOptions,
): VoiceBargeInMonitor {
  let active = false;
  let rafId: number | null = null;
  let audioCtx: AudioContext | null = null;
  let sourceNode: MediaStreamAudioSourceNode | null = null;
  let analyserNode: AnalyserNode | null = null;
  let ownedStream: MediaStream | null = null;
  let detectorState = createInitialBargeInState();

  const stop = (): void => {
    active = false;
    if (rafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    try {
      sourceNode?.disconnect();
    } catch {
      // Ignore disconnect errors during teardown.
    }
    try {
      analyserNode?.disconnect();
    } catch {
      // Ignore disconnect errors during teardown.
    }
    sourceNode = null;
    analyserNode = null;

    if (ownedStream) {
      for (const track of ownedStream.getTracks()) {
        try {
          track.stop();
        } catch {
          // Ignore track stop errors.
        }
      }
      ownedStream = null;
    }

    if (audioCtx) {
      void audioCtx.close().catch(() => undefined);
      audioCtx = null;
    }
    detectorState = createInitialBargeInState();
  };

  const start = async (): Promise<boolean> => {
    if (active) return true;
    if (typeof window === 'undefined') return false;

    const AudioCtxCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtxCtor) return false;

    let stream = options.stream;
    if (!stream) {
      if (!navigator?.mediaDevices?.getUserMedia) return false;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        ownedStream = stream;
      } catch {
        return false;
      }
    }

    try {
      audioCtx = new AudioCtxCtor();
      if (audioCtx.state === 'suspended') {
        await audioCtx.resume();
      }
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      analyserNode = analyser;
      const source = audioCtx.createMediaStreamSource(stream);
      sourceNode = source;
      source.connect(analyser);

      const buffer = new Float32Array(analyser.fftSize);
      active = true;
      detectorState = createInitialBargeInState();

      const tick = () => {
        if (!active || !analyserNode) return;
        analyserNode.getFloatTimeDomainData(buffer);
        const rms = computeRmsEnergy(buffer);
        const nowMs =
          typeof performance !== 'undefined' ? performance.now() : Date.now();
        const result = evaluateBargeInFrame(
          rms,
          detectorState,
          nowMs,
          options.config,
        );
        detectorState = result.nextState;
        if (result.triggered) {
          try {
            options.onBargeIn();
          } catch {
            // Keep monitor resilient if callback throws.
          }
        }
        if (active && typeof requestAnimationFrame === 'function') {
          rafId = requestAnimationFrame(tick);
        }
      };

      if (typeof requestAnimationFrame === 'function') {
        rafId = requestAnimationFrame(tick);
      }
      return true;
    } catch {
      stop();
      return false;
    }
  };

  return { start, stop };
}
