"""Arma public/mezcla.wav: voz grabada + música y efectos originales (sintetizados acá).

Necesita numpy y ffmpeg. Las grabaciones van en audio/voz-1.mp3 y audio/voz-2.mp3.
"""
import subprocess
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
SR = 48000
FPS = 30
N = int(1170 / FPS * SR)
rng = np.random.default_rng(7)


def read_voice(name, start, end):
    chain = 'adeclip,highpass=f=75,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=160:makeup=2,loudnorm=I=-16:TP=-2:LRA=9'
    raw = subprocess.run(
        ['ffmpeg', '-v', 'error', '-i', str(ROOT / 'audio' / name), '-af', f'atrim={start}:{end},asetpts=PTS-STARTPTS,{chain}',
         '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32).copy()
    f = int(0.02 * SR)
    x[:f] *= np.linspace(0, 1, f)
    x[-f:] *= np.linspace(1, 0, f)
    return x


def place(track, x, t, gain=1.0):
    i = int(t * SR)
    if i < 0:
        x, i = x[-i:], 0
    if i >= len(track):
        return
    x = x[: len(track) - i]
    track[i:i + len(x)] += x * gain


def t_(d):
    return np.arange(int(d * SR)) / SR


def lowpass(x, hz):
    # filtro de un polo, aplicado en el dominio de la frecuencia
    f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(np.fft.rfft(x) / np.sqrt(1 + (f / hz) ** 4), len(x))


def highpass(x, hz):
    return x - lowpass(x, hz)


# ---------- efectos ----------
def whoosh(d=0.45):
    t = t_(d)
    n = rng.standard_normal(len(t))
    env = np.sin(np.pi * t / d) ** 2.2
    low, high = lowpass(n, 700), highpass(lowpass(n, 5000), 900)
    k = t / d
    return (low * (1 - k) + high * k) * env * 0.5


def impact():
    t = t_(0.7)
    body = np.sin(2 * np.pi * (48 * t + 55 * (1 - np.exp(-t * 18)) / 18)) * np.exp(-t * 6)
    click = lowpass(rng.standard_normal(len(t)), 2500) * np.exp(-t * 45)
    return body * 0.9 + click * 0.5


def pop(f=520):
    t = t_(0.13)
    return np.sin(2 * np.pi * f * t * (1 + 1.6 * t)) * np.exp(-t * 34) * np.minimum(1, t * 800)


def tick():
    t = t_(0.05)
    return highpass(rng.standard_normal(len(t)), 2500) * np.exp(-t * 130) * 0.6


def ding(f=880):
    t = t_(0.55)
    return (np.sin(2 * np.pi * f * t) + 0.45 * np.sin(2 * np.pi * f * 1.5 * t)) * np.exp(-t * 9) * np.minimum(1, t * 400) * 0.6


# ---------- música: base suave a 96 bpm ----------
def music():
    out = np.zeros(N)
    beat = 60 / 96
    chords = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 59, 64], [55, 59, 62, 64]]
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    bar = beat * 4
    for b in range(int(N / SR / bar) + 1):
        notes = chords[b % 4]
        t = t_(bar + 0.3)
        env = np.minimum(1, t / 0.25) * np.clip((bar + 0.3 - t) / 0.3, 0, 1)
        pad = sum(np.sin(2 * np.pi * hz(m) * t) + 0.25 * np.sin(2 * np.pi * hz(m) * 2.003 * t) for m in notes)
        place(out, pad * env * 0.05, b * bar)
        for s in range(8):  # arpegio
            tt = t_(beat / 2)
            f = hz(notes[[0, 2, 1, 3, 2, 3, 1, 2][s]] + 12)
            place(out, np.sin(2 * np.pi * f * tt) * np.exp(-tt * 11) * 0.09, b * bar + s * beat / 2)
        for s in (0, 2.5):  # bajo
            tt = t_(beat * 1.2)
            place(out, np.sin(2 * np.pi * hz(notes[0] - 12) * tt) * np.exp(-tt * 3) * np.minimum(1, tt * 90) * 0.22, b * bar + s * beat)
    kt = t_(0.25)
    kick = np.sin(2 * np.pi * (50 * kt + 40 * (1 - np.exp(-kt * 30)) / 30)) * np.exp(-kt * 16)
    for i in range(int(N / SR / beat)):
        t = i * beat
        if 5.75 <= t < 24.8 or 30.6 <= t < 37.5:  # la batería descansa en la reflexión
            place(out, kick, t, 0.33 if i % 2 == 0 else 0.0)
            place(out, tick(), t + beat / 2, 0.14)
            if i % 2 == 1:
                place(out, highpass(lowpass(rng.standard_normal(int(0.14 * SR)), 4000), 1200) * np.exp(-t_(0.14) * 30), t, 0.12)
    return out


def sfx():
    out = np.zeros(N)
    at = lambda frame, x, g: place(out, x, frame / FPS, g)
    # gancho
    at(3, impact(), 0.8)
    at(5, whoosh(0.4), 0.5)
    for i, fr in enumerate((18, 21, 23, 28)):
        at(fr, pop(420 + i * 70), 0.35)
    at(34, impact(), 0.45)
    for fr in range(39, 55, 3):
        at(fr, tick(), 0.45)
    for i, fr in enumerate((58, 63, 68)):
        at(fr, pop(600 + i * 110), 0.35)
    # transiciones (el whoosh tiene su pico en el corte)
    for cut in (172, 344, 543, 746, 920):
        at(cut - 9, whoosh(0.55), 0.6)
    # 01: preguntas que caen, orden y respuestas
    for i in range(11):
        at(172 + 4 + i * 8 + 4, pop(360 + (i % 4) * 90), 0.28)
    at(172 + 112, whoosh(0.7), 0.55)
    for i in range(4):
        at(172 + 115 + 3 + i * 5 + 9, ding(660 * 2 ** (i / 6)), 0.2)
    at(172 + 145, ding(1320), 0.3)
    at(172 + 138, pop(300), 0.3)
    # 02: pasan los días, sin respuesta, detección y pasos
    ys = np.linspace(0, 1, 2000)
    bez = lambda u, a, b: 3 * (1 - u) ** 2 * u * a + 3 * (1 - u) * u ** 2 * b + u ** 3
    xs, es = bez(ys, 0.7, 0.2), bez(ys, 0.0, 1.0)
    for d in range(1, 5):
        u = np.interp(d / 4.99, es, xs)
        at(344 + 14 + u * (127 - 8 - 14), tick(), 0.8)
        at(344 + 14 + u * (127 - 8 - 14), pop(240), 0.22)
    u = np.interp(0.5, es, xs)
    at(344 + 14 + u * (127 - 8 - 14), impact(), 0.3)
    at(344 + 119, whoosh(0.6), 0.45)
    for i in range(3):
        at(344 + 135 + i * 13, ding(700 + i * 180), 0.25)
    at(344 + 160, pop(300), 0.3)
    # 03: tarjetas, orden y tildes
    for i in range(5):
        at(543 + 3 + i * 5 + 3, pop(330 + i * 40), 0.3)
    at(543 + 84, whoosh(0.6), 0.55)
    for i in range(5):
        at(543 + 87 + 17 + i * 16, ding(620 * 2 ** (i / 7)), 0.22)
        at(543 + 87 + 17 + i * 16, tick(), 0.5)
    at(543 + 171, pop(300), 0.3)
    # reflexión
    at(739 + 75, ding(523), 0.22)
    at(739 + 142, ding(659), 0.25)
    # cierre
    at(913 + 8, impact(), 0.4)
    at(913 + 126, whoosh(0.5), 0.45)
    at(913 + 134, ding(880), 0.3)
    at(913 + 144, pop(440), 0.35)
    at(1091, ding(1175), 0.25)  # «escribime»
    return out


def main():
    voice = np.zeros(N)
    # grabación 1: la voz arranca a 0,35 s · grabación 2: «Primero» a 5,95 s
    place(voice, read_voice('voz-1.mp3', 0.30, 5.85), 0.21)
    place(voice, read_voice('voz-2.mp3', 0.30, 31.45), 5.85)

    # la música baja cuando hay voz
    win = int(0.25 * SR)
    level = np.convolve(np.abs(voice), np.ones(win) / win, 'same')
    duck = 1 - 0.55 * np.clip(level / 0.04, 0, 1)
    bed = music()
    t = np.arange(N) / SR
    bed *= duck * np.clip(t / 0.6, 0, 1) * np.clip((N / SR - t) / 1.4, 0, 1)

    mix = voice + bed * 0.34 + sfx() * 0.30
    mix = np.tanh(mix * 1.05) / 1.05  # limitador suave

    out = ROOT / 'public' / 'mezcla.wav'
    tmp = out.with_suffix('.tmp.wav')
    with wave.open(str(tmp), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,volume=1.6dB', '-ar', str(SR), '-ac', '2', str(out)], check=True)
    tmp.unlink()


if __name__ == '__main__':
    main()
