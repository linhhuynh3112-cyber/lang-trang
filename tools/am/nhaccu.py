"""Một nốt cho mỗi nhạc cụ trong Dàn nhạc làng. python3 tools/am/nhaccu.py <thư mục ra>"""
import sys, os, subprocess
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(__file__))
import dan; from dan import *
D = 293.66
NOT = dict(tranh=lambda: tranh(D, 1.6, 1), bau=lambda: bau(D, 1.5, 1, 1), sao=lambda: sao(D * 2, .8, 1), trung=lambda: trung(D, 1.1, 1), com=lambda: trongcom(1), chieng=lambda: chieng(1, 132, 2.6))
ra = sys.argv[1]; os.makedirs(ra, exist_ok=True); os.makedirs('/tmp/am', exist_ok=True)
for ten, f in NOT.items():
    dan.rng = np.random.default_rng(sum(map(ord, ten))); x = f(); x = vang(np.array([x, x]), .12, .8); x = x / np.abs(x).max() * .85; n = int(.08 * SR); x[:, -n:] *= np.linspace(1, 0, n)
    sf.write('/tmp/am/n.wav', x.T, SR); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/am/n.wav', '-c:a', 'libmp3lame', '-b:a', '64k', '-ar', '32000', '-ac', '1', '-map_metadata', '-1', f'{ra}/{ten}.mp3'], check=True); print(ten, round(x.shape[1] / SR, 2))
