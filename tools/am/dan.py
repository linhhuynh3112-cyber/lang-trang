"""Nhạc cụ của làng, dựng bằng toán: đàn tranh, đàn bầu, sáo trúc, t'rưng, trống, chiêng.
Không dùng bản thu hay mẫu tiếng của ai, nên game được dùng tự do."""
import numpy as np
from scipy.signal import lfilter, butter, sosfilt, fftconvolve
SR = 44100
rng = np.random.default_rng(7)
def tt(d): return np.arange(int(d * SR)) / SR
def bp(x, lo, hi, n=2): return sosfilt(butter(n, [lo, min(hi, SR * .47)], 'band', fs=SR, output='sos'), x)
def lp(x, f, n=2): return sosfilt(butter(n, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, n=2): return sosfilt(butter(n, f, 'high', fs=SR, output='sos'), x)
def nat(x):
    p = np.max(np.abs(x)) + 1e-9
    return x / p
def tranh(f, d, v=1, sang=.55):
    """Dây gảy: Karplus-Strong, thêm chút rung ở đuôi như tay nhấn."""
    d = max(d, .5) + 1.1; n = int(d * SR); N = SR / f; k = int(N - .5); fr = N - .5 - k
    x = np.zeros(n); b = rng.uniform(-1, 1, k + 1)
    b = lfilter([sang], [1, sang - 1], b); m = max(1, int(k * .13)); b = b - np.roll(b, m)
    x[:k + 1] = b * (.5 + .5 * v)
    g = .5 ** (1 / (f * (1.25 if f < 300 else .75)))
    a = np.zeros(k + 3); a[0] = 1; w = np.convolve([.5, .5], [1 - fr, fr]) * g; a[k:k + 3] -= w
    y = lfilter([1], a, x); t = tt(d)[:n]
    vib = .0016 * np.sin(2 * np.pi * 5.3 * t) * np.clip((t - .22) * 4, 0, 1) * SR / 6
    y = np.interp(np.arange(n) - vib * .25, np.arange(n), y)
    than = bp(y, 180, 620) * .5 + y
    return nat(than) * v * (max(f, 200) / 200) ** .42 * .8 * np.minimum(1, (d - t) / .25)
def bau(f, d, v=1, tu=0):
    """Đàn bầu: một dây, luyến từ nốt trước, rung sâu."""
    d += .7; t = tt(d); luy = 2 ** (tu / 12 * np.exp(-t * 9))
    r = 1 + .011 * np.sin(2 * np.pi * 5.1 * t) * np.clip((t - .2) * 2.5, 0, 1)
    p = 2 * np.pi * np.cumsum(f * luy * r) / SR
    y = sum(a * np.sin(k * p) * np.exp(-t * (1.0 + .55 * k)) for k, a in [(1, 1), (2, .42), (3, .2), (4, .1), (5, .05)])
    return y * v * .75 * np.minimum(1, t / .006) * np.minimum(1, (d - t) / .2)
def sao(f, d, v=1, tu=0):
    """Sáo trúc: hơi thở trước, tiếng sau, rung dần."""
    d += .12; t = tt(d); n = len(t)
    r = 1 + .007 * np.sin(2 * np.pi * 5.2 * t + .4) * np.clip((t - .25) * 3, 0, 1)
    p = 2 * np.pi * np.cumsum(f * 2 ** (tu / 12 * np.exp(-t * 16)) * r) / SR
    e = np.minimum(1, t / .055) * np.minimum(1, (d - t) / .12)
    hoi = bp(rng.normal(size=n), f * .9, f * 2.4, 1); hoi /= np.std(hoi) + 1e-9
    y = np.sin(p) + .26 * np.sin(2 * p) + .11 * np.sin(3 * p) + .035 * np.sin(4 * p)
    y *= 1 + .06 * np.sin(2 * np.pi * 5.2 * t)
    return (y + hoi * (.045 + .22 * np.exp(-t * 34))) * e * v * .62
def trung(f, d, v=1):
    t = tt(.9); y = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * c) for k, a, c in [(1, 1, 7), (2.76, .3, 17), (5.4, .13, 34)])
    go = bp(rng.normal(size=len(t)), 700, 3200) * np.exp(-t * 160) * .5
    return (y + go) * v * .7
def chuong(f, d, v=1):
    t = tt(max(d, 2.4)); return sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * c) for k, a, c in [(1, .8, 1.5), (2.01, .4, 2.3), (3.02, .16, 3.5), (4.17, .1, 5)]) * v * .6 * np.minimum(1, t / .003) * np.minimum(1, (t[-1] - t) / .3)
def tram(f, d, v=1):
    d += .35; t = tt(d); y = np.sin(2 * np.pi * f * t) + .34 * np.sin(4 * np.pi * f * t) + .1 * np.sin(6 * np.pi * f * t)
    return y * np.exp(-t * 1.7) * np.minimum(1, t / .008) * np.minimum(1, (d - t) / .15) * v * .8
def nen(f, d, v=1):
    """Lớp dây kéo rất nhẹ ở phía sau."""
    d += .9; t = tt(d); y = 0
    for c in (-.08, -.03, .04, .09):
        p = 2 * np.pi * f * 2 ** (c / 12) * t + rng.uniform(0, 6)
        y = y + sum(np.sin(k * p) / k ** 1.5 for k in range(1, 7))
    return lp(y, min(1500, f * 5)) * .2 * v * np.minimum(1, t / .8) * np.minimum(1, (d - t) / .85)
def trong(v=1, f=78, d=.9):
    t = tt(d); p = 2 * np.pi * np.cumsum(f * (1 + 1.1 * np.exp(-t * 38))) / SR
    y = np.sin(p) * np.exp(-t * 6.5) + .4 * np.sin(1.59 * p) * np.exp(-t * 11) + .2 * np.sin(2.14 * p) * np.exp(-t * 15)
    return (y + bp(rng.normal(size=len(t)), 200, 1600) * np.exp(-t * 70) * .7) * v
def trongcom(v=1): return trong(v, 190, .4)
def phach(v=1, f=1500):
    t = tt(.16); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 60) + .5 * np.sin(2 * np.pi * f * 1.51 * t) * np.exp(-t * 85) + bp(rng.normal(size=len(t)), 1500, 6000) * np.exp(-t * 190) * .6) * v * .6
def chieng(v=1, f=132, d=4.2):
    """Trống đồng, chiêng: kim loại ngân dài."""
    t = tt(d); y = 0
    for k, a, c in [(1, 1, .9), (1.483, .7, 1.2), (2.07, .55, 1.5), (2.71, .4, 2), (3.33, .32, 2.6), (4.41, .2, 3.6), (5.72, .12, 5)]:
        y = y + a * np.sin(2 * np.pi * f * k * t + k) * np.exp(-t * c) * (1 + .12 * np.sin(2 * np.pi * (1.3 + k * .4) * t))
    return nat(y + trong(1.4, f * .52, d) + bp(rng.normal(size=len(t)), 300, 2400) * np.exp(-t * 45)) * v * np.minimum(1, (d - t) / .5)
def sen(v=1):
    t = tt(.1); return hp(rng.normal(size=len(t)), 5200) * np.exp(-t * 55) * v * .35
def vang(x, uot=.2, dai=1.5):
    """Tiếng vang của một sân đình, hai tai khác nhau."""
    t = tt(dai); ra = []
    for tai in range(2):
        ir = lp(rng.normal(size=len(t)), 5200) * np.exp(-t * 6.9 / dai) * np.minimum(1, t / .012); ir /= np.sqrt(np.sum(ir ** 2))
        ra.append(fftconvolve(x[tai], ir)[:x.shape[1]])
    return x * (1 - uot * .35) + np.array(ra) * uot
class Ban:
    def __init__(s, bpm, nhip, duoi=2.6): s.b = 60 / bpm; s.dai = nhip * s.b; s.x = np.zeros((2, int((s.dai + duoi) * SR)))
    def dat(s, y, nhip, pan=0, am=1):
        i = int(max(0, nhip * s.b + rng.normal(0, .005)) * SR); y = y[:s.x.shape[1] - i]
        a = (pan + 1) * np.pi / 4; s.x[0, i:i + len(y)] += y * np.cos(a) * am * 1.2; s.x[1, i:i + len(y)] += y * np.sin(a) * am * 1.2
