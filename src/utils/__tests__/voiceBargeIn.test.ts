/**
 * @file src/utils/__tests__/voiceBargeIn.test.ts
 * @description Testes unitários para o detector de barge-in vocal (< 150ms), cálculo de RMS, rejeição de cliques, cooldown e ciclo de vida do monitor.
 * @exports none
 */
import { describe, expect, it, vi } from 'vitest';
import {
  computeRmsEnergy,
  createInitialBargeInState,
  createVoiceBargeInMonitor,
  evaluateBargeInFrame,
} from '../voiceBargeIn';

describe('voiceBargeIn', () => {
  it('calcula energia RMS corretamente para silêncio, buffer vazio e onda constante', () => {
    expect(computeRmsEnergy(new Float32Array(0))).toBe(0);
    expect(computeRmsEnergy(new Float32Array([0, 0, 0, 0]))).toBe(0);
    expect(computeRmsEnergy(new Float32Array([0.1, -0.1, 0.1, -0.1]))).toBeCloseTo(
      0.1,
      5,
    );
  });

  it('não dispara em clique único (single-frame) e dispara em fala sustentada < 150ms', () => {
    let state = createInitialBargeInState();

    // Frame 1: clique isolado acima do limiar
    const clickFrame = evaluateBargeInFrame(0.12, state, 100);
    expect(clickFrame.triggered).toBe(false);
    state = clickFrame.nextState;

    // Frame 2: silêncio logo após -> reseta janela de sustentação
    const quietFrame = evaluateBargeInFrame(0.01, state, 130);
    expect(quietFrame.triggered).toBe(false);
    expect(quietFrame.nextState.speechStartedAtMs).toBeNull();
    state = quietFrame.nextState;

    // Fala sustentada: t=200 -> t=250 -> t=295 (95ms < 150ms)
    const f1 = evaluateBargeInFrame(0.08, state, 200);
    expect(f1.triggered).toBe(false);
    const f2 = evaluateBargeInFrame(0.09, f1.nextState, 250);
    expect(f2.triggered).toBe(false);
    const f3 = evaluateBargeInFrame(0.085, f2.nextState, 295);
    expect(f3.triggered).toBe(true);
    expect(f3.nextState.lastTriggeredAtMs).toBe(295);
  });

  it('respeita cooldown após disparo antes de permitir novo barge-in', () => {
    let state = createInitialBargeInState();
    state = evaluateBargeInFrame(0.1, state, 1000).nextState;
    const triggered = evaluateBargeInFrame(0.1, state, 1095);
    expect(triggered.triggered).toBe(true);
    state = triggered.nextState;

    // Dentro do cooldown (700ms): mesmo com fala contínua, não dispara
    const duringCooldown1 = evaluateBargeInFrame(0.1, state, 1300);
    expect(duringCooldown1.triggered).toBe(false);
    const duringCooldown2 = evaluateBargeInFrame(0.1, duringCooldown1.nextState, 1500);
    expect(duringCooldown2.triggered).toBe(false);

    // Após cooldown (>= 1795ms): precisa cumprir holdMs novamente e então dispara
    const afterCooldownStart = evaluateBargeInFrame(
      0.1,
      duringCooldown2.nextState,
      1800,
    );
    expect(afterCooldownStart.triggered).toBe(false);
    const afterCooldownFire = evaluateBargeInFrame(
      0.1,
      afterCooldownStart.nextState,
      1895,
    );
    expect(afterCooldownFire.triggered).toBe(true);
  });

  it('gerencia start/stop do monitor com AudioContext mockado e cleanup seguro', async () => {
    const disconnectSpy = vi.fn();
    const closeSpy = vi.fn().mockResolvedValue(undefined);
    const getFloatTimeDomainData = vi.fn((arr: Float32Array) => {
      arr.fill(0.1);
    });

    class MockAudioContext {
      state = 'running';
      resume = vi.fn().mockResolvedValue(undefined);
      close = closeSpy;
      createAnalyser() {
        return {
          fftSize: 512,
          disconnect: disconnectSpy,
          getFloatTimeDomainData,
        };
      }
      createMediaStreamSource() {
        return {
          connect: vi.fn(),
          disconnect: disconnectSpy,
        };
      }
    }

    vi.stubGlobal('window', { AudioContext: MockAudioContext });
    vi.stubGlobal('requestAnimationFrame', vi.fn(() => 42));
    vi.stubGlobal('cancelAnimationFrame', vi.fn());

    try {
      const monitor = createVoiceBargeInMonitor({
        stream: {} as MediaStream,
        onBargeIn: vi.fn(),
      });
      const started = await monitor.start();
      expect(started).toBe(true);
      monitor.stop();
      expect(disconnectSpy).toHaveBeenCalled();
      expect(closeSpy).toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
