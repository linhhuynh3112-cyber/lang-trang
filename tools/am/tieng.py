"""Tiếng động của game, cùng bộ nhạc cụ với nhạc nền. python3 tools/am/tieng.py <thư mục ra>"""
import sys, os, subprocess
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(__file__))
import dan; from dan import *
D = 293.66; h = lambda s: D * 2 ** (s / 12)
def ghep(dai, *phan):
    x = np.zeros(int(dai * SR))
    for t, y in phan:
        i = int(t * SR); y = y[:len(x) - i]; x[i:i + len(y)] += y
    return x
def quet(d, f0, f1, v=1):
    n = int(d * SR); t = tt(d)[:n]; x = rng.normal(size=n); ra = np.zeros(n); k = 1024
    for i in range(0, n - k, k // 2):
        f = f0 * (f1 / f0) ** (i / n); ra[i:i + k] += bp(x[i:i + k], f * .7, f * 1.5, 1) * np.hanning(k)
    return ra * np.sin(np.pi * t / d) * v
def nuoc(f=520, v=1):
    t = tt(.16); return np.sin(2 * np.pi * np.cumsum(f * (1 + 1.4 * t / .16)) / SR) * np.exp(-t * 26) * np.minimum(1, t / .004) * v
def reo(d, v=1):
    """Tiếng reo: nhiều nguyên âm chồng nhau, lên cao rồi hạ."""
    t = tt(d); y = np.zeros(len(t))
    for i in range(14):
        f = rng.uniform(230, 520) * (1 + .22 * np.sin(np.pi * np.clip(t / d * 1.2, 0, 1))) * (1 + .012 * np.sin(2 * np.pi * rng.uniform(4, 7) * t + i)); p = 2 * np.pi * np.cumsum(f) / SR
        s = sum(np.sin(k * p) / k for k in range(1, 9)); y += (bp(s, 650, 1150) + .5 * bp(s, 1200, 2100)) * np.clip((t - rng.uniform(0, .18)) * 9, 0, 1) * rng.uniform(.5, 1)
    return nat(y * np.minimum(1, (d - t) / (d * .55)) ** 1.4) * v
def vo(d, n, v=1):
    x = np.zeros(int(d * SR))
    for i in range(n):
        t = tt(.05); y = bp(rng.normal(size=len(t)), 900, 3600) * np.exp(-t * 130); a = int(rng.beta(1.6, 2.4) * (d - .06) * SR); x[a:a + len(y)] += y * rng.uniform(.3, 1)
    return nat(x) * v
def gru(d, f=74, len_=1.5):
    """Ba sừng: cổ họng rung, lên giọng ở cuối."""
    t = tt(d); g = f * (1 + (len_ - 1) * (t / d) ** 2) * (1 + .03 * np.sin(2 * np.pi * 23 * t)); p = 2 * np.pi * np.cumsum(g) / SR
    s = np.sign(np.sin(p)) * .4 + np.sin(p) + rng.normal(size=len(t)) * .25; y = bp(s, 190, 460) + .6 * bp(s, 700, 1200) + .5 * lp(s, 220)
    return nat(y * (1 + .5 * np.sin(2 * np.pi * 27 * t)) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** .6)
def op(f=170):
    t = tt(.24); p = 2 * np.pi * np.cumsum(f * (1 + 1.3 * np.exp(-((t - .15) / .06) ** 2))) / SR; s = sum(np.sin(k * p) / k for k in range(1, 12))
    return nat((bp(s, 330, 760) + .4 * bp(s, 1100, 1700)) * np.minimum(1, t / .012) * np.exp(-np.clip(t - .13, 0, 1) * 30))
def vit(f=310, v=1):
    """Kèn vịt: Bé Tễu trêu, không chê."""
    t = tt(.2); g = f * (1 + .35 * np.exp(-((t - .05) / .03) ** 2)) * (1 - .5 * t); p = 2 * np.pi * np.cumsum(g) / SR
    s = np.clip(sum(np.sin(k * p) / k ** .6 for k in range(1, 16)), -2, 2); return nat((bp(s, 700, 1300) + .6 * bp(s, 1800, 2700)) * np.minimum(1, t / .01) * np.minimum(1, (.2 - t) / .06)) * v
def phaogiay(n, d, v=1):
    x = np.zeros(int((d + .3) * SR))
    for i in range(n):
        t = tt(.09); y = hp(rng.normal(size=len(t)), 700) * np.exp(-t * 70) + np.sin(2 * np.pi * 120 * t) * np.exp(-t * 50); a = int((i / n * d + rng.uniform(0, .03)) * SR); x[a:a + len(y)] += y * rng.uniform(.4, 1)
    return nat(x) * v
def noi(i):
    """Mỗi câu đúng liền nhau cao thêm một bậc trong thang năm cung."""
    b = (12, 14, 16, 19, 21, 24, 26, 28); a = b[i:i + 4]
    return ghep(1.6, *[(k * .075, tranh(h(s), .35, .55 + k * .12)) for k, s in enumerate(a)], (.225, chuong(h(a[-1] + 12), .9, .25)), *([(.0, trong(.7, 110, .5)), (.225, trong(.9, 90, .6))] if i > 1 else []), *([(.25, phaogiay(9, .4, .3))] if i > 3 else []))
dong = lambda n, buoc=.42: ghep(n * buoc + 3.4, *[(i * buoc, chieng(.75 + .25 * i / max(1, n - 1), 118, 3.3)) for i in range(n)])
TIENG = dict(
 cham=lambda: phach(.55, 880), giay=lambda: quet(.2, 1500, 4200, .8),
 dung=lambda: ghep(1.5, (0, tranh(h(12), .3, .7)), (.09, tranh(h(16), .3, .8)), (.18, tranh(h(19), .6, 1)), (.18, chuong(h(31), .8, .25))),
 sai=lambda: ghep(.9, (0, trung(h(4), 1, .8)), (.13, trung(h(2), 1, .7)), (.28, trung(h(7), 1, .6))),
 go=lambda: ghep(.5, (0, phach(.9, 620)), (.012, trong(.55, 150, .3))),
 xay=lambda: ghep(1.5, (0, phach(.9, 620)), (.17, phach(.9, 700)), (.34, phach(1, 640)), (.34, trong(.8, 110, .6)), (.5, tranh(h(12), .3, .6)), (.58, tranh(h(19), .6, .7))),
 xu=lambda: ghep(.8, *[(i * .055, chuong(h(31 + s), .4, .5 - i * .06)[:int(.6 * SR)]) for i, s in enumerate((0, 5, 7, 12))]),
 vui=lambda: ghep(2.4, *[(i * .075, tranh(h(s), .4, .5 + i * .06)) for i, s in enumerate((0, 4, 7, 12, 16, 19, 24))], (.5, chieng(.6, 147, 1.8)), (.42, reo(1.5, .5)), (.5, vo(1.6, 90, .35))),
 hoi=lambda: ghep(3.4, *[(t, trong(v, 92, .6)) for t, v in ((0, .7), (.16, .5), (.32, .8), (.44, .5), (.52, .6), (.6, .7), (.68, .85))], (.8, chieng(.8, 131, 2.5)), (.8, trong(1, 80, .9)), (.8, reo(2.2, .6)), (.9, vo(2.3, 170, .45)), *[(.82 + i * .07, tranh(h(s), .5, .6)) for i, s in enumerate((12, 16, 19, 24, 28))]),
 banh=lambda: ghep(.6, (0, phach(.6, 420)), (.1, phach(.5, 360)), (.2, phach(.6, 420)), (.02, quet(.4, 300, 700, .5))),
 sup=lambda: ghep(.9, *[(t, nuoc(f, v)) for t, f, v in ((0, 420, .8), (.09, 620, .7), (.21, 500, .8), (.36, 760, .6), (.5, 560, .5))]),
 mo=lambda: ghep(2, *[(i * .06, tranh(h(s), .4, .4 + i * .05)) for i, s in enumerate((0, 2, 4, 7, 9, 12, 14, 16, 19))], (.55, chuong(h(24), 1.3, .5))),
 **{f'noi{i + 1}': (lambda i=i: noi(i)) for i in range(5)},
 truot=lambda: ghep(1, *[(i * .06, trung(h(16 - i * 2), .5, .8 - i * .05)) for i in range(8)], (.56, trong(.7, 150, .3))),
 vit=lambda: ghep(.7, (0, vit(330)), (.24, vit(270, .9))),
 dau=lambda: ghep(.7, (0, quet(.14, 900, 300, .4)), (.13, trong(1, 74, .5)), (.13, phach(.8, 340))),
 phao=lambda: ghep(2.6, (0, phaogiay(46, 1.5)), (1.5, phaogiay(4, .1, 1)), (1.55, reo(1, .35))),
 cap=lambda: ghep(3.8, *[(t, trong(v, 92, .6)) for t, v in ((0, .6), (.12, .6), (.24, .7), (.36, .9))], *[(.45 + i * .09, tranh(h(s), .5, .6)) for i, s in enumerate((0, 4, 7, 12, 16, 19, 24))], (1.08, chieng(1, 118, 2.7)), (1.08, trong(1, 74, .9)), *[(t, sao(h(s), d, .5)) for t, s, d in ((1.1, 19, .24), (1.34, 21, .24), (1.58, 24, .9))], (1.6, vo(1.8, 120, .35)), (1.6, chuong(h(36), 1.6, .3))),
 teu=lambda: ghep(.8, *[(t, trong(v, f, .25)) for t, v, f in ((0, .7, 210), (.1, .6, 260), (.2, .9, 210))], (.3, sao(h(24), .12, .5)), (.42, sao(h(28), .22, .5))),
 tung1=lambda: dong(1), tung2=lambda: dong(2), tung3=lambda: dong(3), tung4=lambda: dong(4), tung5=lambda: dong(5, .38),
 coc=lambda: ghep(.75, (0, op(165)), (.3, op(190))), gru=lambda: ghep(1.5, (0, gru(.75, 78, 1.25)), (.85, gru(.28, 150, 1.5) * .8), (1.16, gru(.24, 175, 1.5) * .7)),
)
if __name__ == '__main__':
    ra = sys.argv[1]; os.makedirs(ra, exist_ok=True)
    for ten, f in TIENG.items():
        dan.rng = globals()['rng'] = np.random.default_rng(sum(map(ord, ten))); x = f(); x = np.array([x, x])
        x = vang(x, .3 if ten.startswith('tung') else .1, 1.6 if ten.startswith('tung') else .7)
        muc = {'cham': .4, 'giay': .3, 'go': .6, 'sai': .5, 'coc': .7, 'vit': .5, 'truot': .55, 'teu': .5, 'dau': .8}.get(ten, .85); x = x / np.abs(x).max() * muc; n = int(.03 * SR); x[:, -n:] *= np.linspace(1, 0, n)
        sf.write('/tmp/am/t.wav', x.T, SR); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/am/t.wav', '-c:a', 'libmp3lame', '-b:a', '64k', '-ar', '32000', '-ac', '1', '-map_metadata', '-1', f'{ra}/{ten}.mp3'], check=True)
        print(ten, round(x.shape[1] / SR, 2), os.path.getsize(f'{ra}/{ten}.mp3') // 1024, 'KB', end=' · ')
