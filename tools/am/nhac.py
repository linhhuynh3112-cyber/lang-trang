"""Tám bản nhạc của game. Giai điệu soạn mới trên thang năm âm.
python3 tools/am/nhac.py <thư mục ra>"""
import sys, os, json, subprocess
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(__file__))
import dan; from dan import *
BAC = [0, 2, 4, 7, 9]; NAM = [0, 3, 5, 7, 10]; TRANG = [0, 2, 5, 7, 9]
def cao(goc, thang, b): return goc * 2 ** ((thang[b % 5] + 12 * (b // 5)) / 12)
def cau(s):
    """'5 6. 7- r' : bậc âm; . nửa phách, - hai phách, = ba phách, _ bốn phách, không dấu một phách."""
    ra = []; t = 0
    for w in s.split():
        d = {'.': .5, ',': .25, '-': 2, '=': 3, '_': 4}.get(w[-1]); w = w[:-1] if d else w; d = d or 1
        if w != 'r': ra.append((t, int(w), d))
        t += d
    return ra, t
def ve(B, nhac, s, tu, goc, thang, pan=0, am=1, luyen=False, ngan=1):
    c, dai = cau(s); truoc = None
    for t, b, d in c:
        v = (.92 if t % 4 == 0 else .82 if t % 2 == 0 else .72) * rng.uniform(.93, 1.05); f = cao(goc, thang, b)
        kw = {'tu': np.clip((truoc - b) * 2, -2, 2)} if luyen and truoc is not None else {}
        B.dat(nhac(f, d * B.b * ngan, v, **kw), tu + t, pan, am * 1.4); truoc = b
    return dai
def vuot(B, tu, goc, thang, a, b, pan, am):
    """Tiếng 'á' của đàn tranh: vuốt nhanh qua nhiều dây."""
    n = abs(b - a) + 1
    for i in range(n): B.dat(tranh(cao(goc, thang, a + (i if b > a else -i)), .6, .45 + .4 * i / n), tu + i * .085, pan, am)
def rai(B, tu, so, goc, hop, mau, nhac, pan, am, buoc=.5):
    for k in range(so):
        h = hop[k % len(hop)]
        for i, m in enumerate(mau):
            if m is None: continue
            B.dat(nhac(goc * 2 ** (h[m % len(h)] / 12 + m // len(h)), buoc * B.b * 1.6, .55 if i % 4 else .7), tu + k * 4 + i * buoc, pan, am)
def day(B, tu, goc, hop, am=.3, bass=.55, nhun=True):
    for k, h in enumerate(hop):
        for s in h[:3]: B.dat(nen(goc * 2 ** (s / 12), 4 * B.b, 1), tu + k * 4, (-.4, .4, 0)[h.index(s) % 3], am * .5)
        g = goc / 2 * 2 ** (h[0] / 12)
        B.dat(tram(g, 2 * B.b, .9), tu + k * 4, 0, bass * .62)
        if nhun: B.dat(tram(g * 1.5 if k % 2 else g, 1.4 * B.b, .7), tu + k * 4 + 2.5, 0, bass * .5)
def go(B, tu, so, trongs='', coms='', phachs='', sens='', am=.5):
    for k in range(so):
        for chuoi, f, pan, a in ((trongs, trong, 0, 1), (coms, trongcom, .25, .55), (phachs, phach, -.35, .3), (sens, sen, .4, .5)):
            for i, c in enumerate(chuoi):
                if c != '.': B.dat(f({'X': 1, 'x': .6, 'o': .35}[c]), tu + k * 4 + i * 4 / len(chuoi), pan, am * a)
I, IV, V, vi, ii = [0, 4, 7], [5, 9, 12], [-5, -1, 2], [-3, 0, 4], [2, 5, 9]
def que():
    B = Ban(92, 96); g = 293.66
    A1 = '2 3 4- 3. 4. 5 4- 3 2 1- 2. 1. 0 2-'; A2 = '2 3 4- 5. 6. 7 6- 5 4 3- 4. 3. 2 0-'
    B1 = '7= 6. 5. 6- 4- 5= 4. 3. 4_'; B2 = '7= 8. 7. 6- 5- 4. 5. 3 2 1 0_'
    for t, nhac, am in ((0, tranh, .62), (64, tranh, .55)):
        vuot(B, t, g, BAC, 0, 7, -.2, .3); ve(B, nhac, A1, t, g, BAC, -.15, am); ve(B, nhac, A2, t + 16, g, BAC, -.15, am)
    ve(B, sao, B1, 32, g, BAC, .2, .5, True); ve(B, sao, B2, 48, g, BAC, .2, .5, True)
    ve(B, sao, '7- 9- 7_ 6- 5- 4_ 7- 9- 10_ 9- 7- 5_', 64, g, BAC, .25, .24, True)
    hop = [I, vi, IV, V, I, vi, V, I]
    for t in (0, 32, 64): day(B, t, g, hop, .24, .5)
    rai(B, 32, 8, g, hop, [0, 1, 2, 3, 2, 1, 2, 1], tranh, -.4, .3); rai(B, 64, 8, g, hop, [None, 4, None, 3, None, 5, None, 4], trung, .45, .3)
    go(B, 0, 8, '', '', 'x...o...', '', .5); go(B, 32, 8, 'x.....o.', '..x...x.', 'x...o.o.', '', .45); go(B, 64, 8, 'X..o..x.', '..x...xx', 'x.o.o.o.', '.x.x.x.x', .45)
    return B, .2
def dem():
    B = Ban(66, 64); g = 261.63; hop = [vi, IV, I, V, vi, IV, V, I]
    ve(B, bau, '4= 3 2_ 3= 4 5_ 6- 5- 4= 3 2- 1- 0_', 0, g, BAC, -.1, .5, True)
    ve(B, sao, '7_ 6- 4- 5= 4 3_ 4- 5- 7= 6 5- 3- 2_', 32, g, BAC, .25, .32, True)
    for t in (0, 32): day(B, t, g, hop, .34, .38, False); rai(B, t, 8, g, hop, [0, None, 2, None, 4, None, 2, None], tranh, -.4, .24)
    rai(B, 32, 8, g * 2, hop, [None, None, None, 2, None, None, None, None], chuong, .5, .12); return B, .34
def trang():
    B = Ban(72, 80); g = 329.63 / 2; hop = [[0, 7, 14], [-3, 4, 12], [5, 12, 16], [-5, 2, 9]]
    ve(B, chuong, '10 r 8 7- r 5. 7. 8- r- 10 r 12 10- r 8. 7. 5- r-', 0, g * 2, TRANG, .2, .42); ve(B, chuong, '10 r 8 7- r 5. 7. 8- r- 7 r 5 3- r 2. 3. 5- r-', 48, g * 2, TRANG, .2, .4)
    ve(B, bau, '5_ 7= 8 7- 5- 3_', 24, g * 2, TRANG, -.1, .44, True); ve(B, sao, '10_ 8= 7 8- 10- 7_', 40, g, TRANG, 0, .3, True)
    for t in range(0, 80, 16): day(B, t, g * 2, hop, .34, .42, False); rai(B, t, 4, g * 2, hop, [0, 1, 2, 4, 5, 4, 2, 1], trung if t in (32, 64) else tranh, -.45, .2)
    return B, .42
def hoa():
    B = Ban(100, 96); g = 220; i, VI, VII, v = [0, 3, 7], [-4, 0, 3], [-2, 2, 5], [-5, -2, 2]; hop = [i, i, VII, i, VI, VII, v, i]
    A = '0 0. 3. 4- 3. 4. 5 4- 3. 4. 3 2- 0. 2. 3 0-'; C = '5- 7- 6. 5. 4 3- 5- 4- 3. 2. 1 0-'
    ve(B, tranh, A, 0, g, NAM, -.15, .6); ve(B, tranh, A, 16, g, NAM, -.15, .6); ve(B, bau, C, 32, g * 2, NAM, .1, .46, True); ve(B, sao, C, 48, g * 2, NAM, .2, .4, True)
    ve(B, tranh, A, 64, g * 2, NAM, -.15, .5); ve(B, tranh, A, 80, g * 2, NAM, -.15, .5); ve(B, bau, '5_ 4_ 3_ 5_', 64, g, NAM, .2, .3, True); ve(B, bau, '7_ 5_ 3_ 5_', 80, g, NAM, .2, .3, True)
    for t in (0, 32, 64): day(B, t, g, hop, .26, .55); rai(B, t, 8, g, hop, [0, 2, 1, 2, 3, 2, 1, 2], trung if t else tranh, .4, .24)
    for t in (0, 32, 64): go(B, t, 8, 'X..x..x.' if t else 'x...x...', '..xx..xo', 'x..x..x.', '.x.x.x.x' if t == 64 else '', .5)
    return B, .22
def hoi():
    B = Ban(126, 128); g = 293.66
    A = '4. 5. 7 5. 4. 5 4. 3. 2 4- 4. 5. 7 8. 7. 5 4. 5. 4. 3. 2-'; C = '7 7. 8. 9- 8. 7. 5. 7. 8- 7 7. 5. 4 5. 4. 3. 4. 2 0-'
    for t, n, am in ((0, tranh, .6), (16, tranh, .6), (64, tranh, .55), (80, sao, .42)): ve(B, n, A, t, g, BAC, -.12, am)
    for t, n, am in ((32, sao, .5), (48, sao, .5), (96, sao, .48), (112, tranh, .6)): ve(B, n, C, t, g, BAC, .15, am)
    ve(B, tranh, C, 96, g, BAC, -.2, .35)
    hop = [I, I, IV, V, I, vi, V, I]
    for t in range(0, 128, 32): day(B, t, g, hop, .2, .55); rai(B, t, 8, g, hop, [0, 2, 3, 2, 4, 2, 3, 2], trung, .42, .28)
    go(B, 0, 32, 'X..xX.x.', '..xo..xx', 'x.xxx.xx', '.x.x.x.x', .52)
    for t in range(0, 128, 32): B.dat(chieng(.5, 147, 3), t, 0, .5)
    return B, .2
def diu():
    B = Ban(76, 64); g = 293.66; hop = [I, V, vi, IV, I, IV, V, I]
    ve(B, tranh, '2- 4- 5_ 4- 2- 3_ 4- 5- 7_ 5- 4- 2_', 0, g, BAC, -.1, .5); ve(B, sao, '7= 5 4_ 5= 4 2_ 4- 5- 7= 5 4- 1- 0_', 32, g, BAC, .2, .36, True)
    for t in (0, 32): day(B, t, g, hop, .36, .4, False); rai(B, t, 8, g, hop, [0, 1, 2, 3, None, 2, 1, None], tranh, -.4, .24)
    return B, .32
def bi():
    B = Ban(62, 48); g = 220; hop = [[0, 3, 7], [-2, 5, 7], [-4, 0, 7], [-5, 2, 7], [0, 3, 7], [-4, 3, 7]]
    ve(B, bau, '5= 4 3_ 4= 3 1_ 3- 4- 5= 7 5- 4- 3_', 0, g, NAM, 0, .5, True); ve(B, chuong, 'r_ r- 12- r_ r- 10- r_ 12- r- r_ 8_ r_ 10_ r_', 0, g, NAM, .5, .16)
    day(B, 0, g, hop * 2, .42, .42, False)
    for t in range(0, 48, 8): B.dat(trong(.45, 58, 1.6), t, 0, .5); B.dat(trong(.3, 58, 1.6), t + .7, 0, .5)
    return B, .42
def khai():
    B = Ban(104, 64); g = 293.66; hop = [I, IV, vi, V, I, IV, V, I]
    M = '4- 5. 7. 9- 8. 7. 8 7- 5. 4. 5- 7- 4- 4- 5. 7. 9- 10. 9. 8 7- 8. 9. 10- 9- 7-'
    for t, n, am in ((0, sao, .5), (32, sao, .5)): ve(B, n, M, t, g, BAC, .1, am, True)
    ve(B, tranh, M, 32, g, BAC, -.2, .45); vuot(B, 0, g, BAC, 0, 9, -.2, .3); vuot(B, 32, g, BAC, 0, 9, -.2, .3)
    for t in (0, 32): day(B, t, g, hop, .36, .6); rai(B, t, 8, g, hop, [0, 2, 3, 4, 5, 4, 3, 2], tranh if t else trung, .42, .28); go(B, t, 8, 'X..xX.xx', '..xx..xx', 'x.x.x.x.', '.x.x.x.x' if t else '', .5)
    for t in (0, 16, 32, 48): B.dat(chieng(.7, 131, 4), t, 0, .55)
    return B, .26
def tet():
    B = Ban(112, 96); g = 293.66; hop = [I, IV, V, I, vi, IV, V, I]
    A = '4 5. 7. 7- 8 7. 5. 4- 5. 4. 2. 4. 5- 7 5 4-'; C = '9 9. 8. 7 9 10- 9- 8. 7. 5 7. 8. 9- 7_'
    for t, n, am in ((0, tranh, .6), (16, tranh, .6), (48, tranh, .55), (80, sao, .48)): ve(B, n, A, t, g, BAC, -.12, am)
    for t, n, am in ((32, sao, .5), (64, sao, .5)): ve(B, n, C, t, g, BAC, .15, am)
    ve(B, chuong, '9- r- 7- r- 10- r- 9- r-', 32, g * 2, BAC, .45, .16); ve(B, tranh, C, 64, g, BAC, -.2, .34); vuot(B, 0, g, BAC, 0, 9, -.2, .3); vuot(B, 48, g, BAC, 2, 10, -.2, .3)
    for t in (0, 32, 64): day(B, t, g, hop, .22, .55); rai(B, t, 8, g, hop, [0, 2, 3, 2, 4, 3, 2, 3], trung, .42, .28)
    go(B, 0, 24, 'X..x..X.', '..xx.xx.', 'x.x.xxx.', '.x.x.x.x', .5)
    for t in (0, 32, 64): B.dat(chieng(.45, 147, 3), t, 0, .5)
    return B, .22
def dongdao():
    B = Ban(98, 96); g = 329.63; hop = [I, I, vi, V, IV, I, V, I]
    A = '4 4. 5. 4 2 3- 2- 4 4. 5. 7 5 4_'; C = '7 7. 5. 4 5 7- 8- 7. 5. 4. 2. 3 2 0_'
    for t, n, am in ((0, trung, .62), (16, trung, .62), (48, trung, .5), (80, trung, .6)): ve(B, n, A, t, g, BAC, -.1, am)
    for t, n, am in ((32, sao, .46), (64, sao, .46)): ve(B, n, C, t, g, BAC, .2, am, True)
    ve(B, tranh, A, 48, g, BAC, .25, .4); ve(B, bau, '4_ 5_ 7_ 4_', 80, g, BAC, .2, .28, True)
    for t in (0, 32, 64): day(B, t, g / 2, hop, .24, .5); rai(B, t, 8, g / 2, hop, [0, None, 2, 3, None, 2, 1, None], tranh, -.42, .28)
    go(B, 0, 8, '', '..x...x.', 'x...x...', '', .42); go(B, 32, 16, 'x...o.x.', '..x..xx.', 'x.o.x.o.', '.x...x..', .42)
    return B, .2
BAI = dict(tet=tet, dongdao=dongdao, que=que, dem=dem, trang=trang, hoa=hoa, hoi=hoi, diu=diu, bi=bi, khai=khai)
if __name__ == '__main__':
    ra = sys.argv[1]; os.makedirs(ra, exist_ok=True); dai = {}
    for ten, f in BAI.items():
        if sys.argv[2:] and ten not in sys.argv[2:]: continue
        dan.rng = globals()['rng'] = np.random.default_rng(len(ten) * 31 + ord(ten[0])); B, uot = f(); x = vang(B.x, uot, 1.9)
        x = np.array([hp(k, 45) for k in x]); rms = np.sqrt(np.mean(x[:, :int(B.dai * SR)] ** 2)); x = np.tanh(x * (.115 / rms) * 1.05); n = int(.6 * SR); x[:, -n:] *= np.linspace(1, 0, n)
        sf.write('/tmp/am/t.wav', x.T, SR); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/am/t.wav', '-c:a', 'libmp3lame', '-b:a', '80k', '-ar', '32000', '-map_metadata', '-1', f'{ra}/{ten}.mp3'], check=True)
        dai[ten] = round(B.dai, 3); print(ten, dai[ten], 'đỉnh', round(float(np.abs(x).max()), 2), os.path.getsize(f'{ra}/{ten}.mp3') // 1024, 'KB')
    print(json.dumps(dai))
