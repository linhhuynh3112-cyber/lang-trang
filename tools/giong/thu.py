"""Thu giọng cho cốt truyện bằng VieNeu-TTS v3 Turbo, mỗi câu vài lượt để chọn.
python3 thu.py loi.json <thư mục ra> [số lượt] [mã câu, ...]"""
import json, os, sys, time
import numpy as np
from vieneu.v3turbo import V3TurboVieNeuTTS as TTS
import soundfile as sf
d = json.load(open(sys.argv[1])); ra = sys.argv[2]; luot = int(sys.argv[3]) if len(sys.argv) > 3 else 3
chi = set(sys.argv[4].split(',')) if len(sys.argv) > 4 else None
os.makedirs(ra, exist_ok=True); tts = TTS(); t0 = time.time()
for l in d['lines']:
    if chi and l['id'] not in chi: continue
    giong = d['voices'][l['who']][0]
    for k in range(luot):
        f = f"{ra}/{l['id']}.{k}.wav"
        if os.path.exists(f): continue
        w = np.asarray(tts.infer(l.get('doc', l['text']).lstrip('…'), voice=giong, temperature=.7))
        sf.write(f + '.tmp', w, 48000, format='WAV'); os.replace(f + '.tmp', f)
print('xong', round(time.time() - t0), flush=True)
