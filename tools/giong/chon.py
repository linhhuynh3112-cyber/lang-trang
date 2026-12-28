"""Nghe lại mọi lượt thu bằng máy nhận dạng tiếng Việt, chọn lượt đúng chữ nhất, chỉnh giọng, xuất mp3.
python3 chon.py loi.json <thư mục thô> <thư mục ra> <thư mục mô hình sherpa-onnx tiếng Việt>"""
import sys, os, json, glob, re, subprocess, unicodedata
import numpy as np, soundfile as sf, sherpa_onnx
loi, tho, ra, mo = sys.argv[1:5]; d = json.load(open(loi)); os.makedirs(ra, exist_ok=True)
nghe = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=glob.glob(mo + '/encoder*')[0], decoder=glob.glob(mo + '/decoder*')[0], joiner=glob.glob(mo + '/joiner*')[0], tokens=mo + '/tokens.txt', num_threads=2)
SO = 'không một hai ba bốn năm sáu bảy tám chín'.split()
def chu(s): return re.findall(r'\w+', unicodedata.normalize('NFC', s.lower()))
def lech(a, b):
    p = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        q = [i]
        for j, y in enumerate(b, 1): q.append(min(p[j] + 1, q[-1] + 1, p[j - 1] + (x != y)))
        p = q
    return p[-1]
bao = []; muc = {}
for l in d['lines']:
    t = []
    for f in sorted(glob.glob(f"{tho}/{l['id']}.*.flac")):
        x, sr = sf.read(f, dtype='float32'); s = nghe.create_stream(); s.accept_waveform(sr, x); nghe.decode_stream(s)
        a, b = chu(l.get('doc', l['text'])), chu(s.result.text); to = np.where(np.abs(x) > .02)[0]; lang = np.max(np.diff(to)) / sr if len(to) > 1 else 9
        nhip = len(a) / (len(x) / sr); t.append((lech(a, b) / len(a) + max(0, lang - .9) * .5 + max(0, abs(nhip - 4) - 1.4) * .15, f, ' '.join(b), round(nhip, 1)))
    diem, f, nghe_ra, nhip = min(t); giong, cung, nhanh = d['voices'][l['who']]
    loc = 'silenceremove=start_periods=1:start_threshold=-46dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-46dB:start_silence=0.08,areverse,'
    loc += f'rubberband=pitch={2 ** (cung / 12):.4f}:tempo={nhanh}:formant=shifted,' if cung or nhanh != 1 else ''
    loc += 'highpass=f=80,acompressor=threshold=0.12:ratio=2.5:attack=8:release=120:makeup=1.6,loudnorm=I=-16:TP=-1.5:LRA=7,aresample=32000'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-af', loc, '-ac', '1', '-ar', '32000', '-c:a', 'libmp3lame', '-b:a', '48k', '-map_metadata', '-1', f"{ra}/{l['id']}.mp3"], check=True)
    y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f"{ra}/{l['id']}.mp3", '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout, dtype=np.float32)
    # Độ mở miệng: mười sáu mức mỗi giây, một chữ số cho mỗi mức.
    n = 1000; e = np.array([np.sqrt(np.mean(y[i:i + n] ** 2)) for i in range(0, len(y), n)]); e = np.clip(e / (np.percentile(e, 92) + 1e-6), 0, 1)
    muc[l['id']] = [l['text'], ''.join(str(int(round(v * 9))) for v in e)]
    if diem > .12: bao.append((round(diem, 2), l['id'], l['who'], l['text'], '→', nghe_ra, nhip))
open(os.path.dirname(os.path.dirname(ra.rstrip('/'))) + '/voice-lines.js', 'w').write('// Made by tools/giong/chon.py. For every recording: the words it says and how wide the\n// mouth is, sixteen times a second.\nexport const spoken=' + json.dumps(muc, ensure_ascii=False, indent=0) + ';\n')
for b in sorted(bao, reverse=True): print(*b)
print(len(muc), 'câu,', len(bao), 'câu cần xem lại')
