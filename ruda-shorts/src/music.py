"""새해 숏츠용 배경음악을 직접 합성한다 (저작권 걱정 없는 자작 음원).

부드러운 피아노/벨 소리로 I - V - vi - IV 진행을 반복하고, 끝에서 서서히 줄인다.
사용법: python3 music.py out.wav 길이초 에피소드id
"""
import sys
import wave

import numpy as np

SR = 44100


def note_freq(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


def tone(freq, dur, amp, bright=1.0):
    t = np.arange(int(SR * dur)) / SR
    env = np.exp(-t * 2.6) * (1 - np.exp(-t * 180))
    partials = [(1, 1.0), (2, 0.42 * bright), (3, 0.18 * bright), (4, 0.08 * bright)]
    sig = sum(a * np.sin(2 * np.pi * freq * k * t) for k, a in partials)
    return amp * env * sig


def main():
    out, total, ep = sys.argv[1], float(sys.argv[2]), sys.argv[3]
    keys = {'ep01': 62, 'ep02': 60, 'ep03': 65, 'ep04': 62, 'ep05': 60, 'ep06': 63, 'ep07': 65, 'ep08': 67}
    root = keys.get(ep, 62)
    bpm = 84
    beat = 60 / bpm
    prog = [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]]  # I V vi IV
    n = int(SR * (total + 2))
    mix = np.zeros(n)

    def place(sig, start):
        i = int(start * SR)
        if i >= n:
            return
        j = min(n, i + len(sig))
        mix[i:j] += sig[: j - i]

    bar = 4 * beat
    bars = int(total / bar) + 2
    for b in range(bars):
        chord = prog[b % 4]
        t0 = b * bar
        # 왼손: 근음과 5도
        place(tone(note_freq(root - 12 + chord[0]), bar * 1.2, 0.20, 0.6), t0)
        place(tone(note_freq(root - 5 + chord[0]), bar * 1.0, 0.10, 0.6), t0 + 2 * beat)
        # 오른손: 아르페지오
        pattern = [0, 1, 2, 1, 0, 2, 1, 2]
        for s, idx in enumerate(pattern):
            midi = root + 12 + chord[idx] - (12 if chord[idx] > 12 else 0)
            place(tone(note_freq(midi), beat * 1.6, 0.075, 1.0), t0 + s * beat / 2)
        # 반짝이는 벨 (2마디마다)
        if b % 2 == 1:
            place(tone(note_freq(root + 24 + chord[2] % 12), beat * 3, 0.05, 1.4), t0 + 3 * beat)

    # 간단한 잔향
    delay = int(0.21 * SR)
    wet = np.zeros_like(mix)
    wet[delay:] = mix[:-delay] * 0.28
    wet[2 * delay:] += mix[: -2 * delay] * 0.12
    mix = mix + wet

    mix = mix[: int(SR * total)]
    t = np.arange(len(mix)) / SR
    fade = np.clip(t / 0.8, 0, 1) * np.clip((total - t) / 2.2, 0, 1)
    mix *= fade
    mix /= max(1e-9, np.max(np.abs(mix))) / 0.6
    pcm = (mix * 32767).astype(np.int16)
    stereo = np.column_stack([pcm, pcm]).ravel()
    with wave.open(out, 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(stereo.tobytes())


if __name__ == '__main__':
    main()
