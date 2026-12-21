# names.py OUTDIR [voice]  -> speaks every animal name with Kokoro, trims silence, matches loudness, writes AAC.
# Needs: pip install "kokoro>=0.9.4" soundfile "torch<2.10", plus ffmpeg. Run from the project folder.
import os, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from kokoro import KPipeline

out = sys.argv[1]
voice = sys.argv[2] if len(sys.argv) > 2 else 'af_heart'
SR = 24000
names = re.findall(r"\{ id: '(\w+)',.*?name: '([^']+)'", open('js/animals.js').read())
assert len(names) == 20, len(names)
pipe = KPipeline(lang_code=voice[0], repo_id='hexgrad/Kokoro-82M')
for id, name in names:
    parts = list(pipe(name.capitalize() + '!', voice=voice, speed=0.95))
    a = np.concatenate([np.asarray(p.audio) for p in parts])
    # trim: low threshold and generous padding so soft starts (f, s, h) survive
    n = SR // 100
    rms = np.array([np.sqrt(np.mean(a[i:i+n] ** 2)) for i in range(0, len(a) - n, n)])
    loud = np.where(rms > rms.max() * 0.012)[0]
    s, e = max(0, loud[0] * n - int(.04 * SR)), min(len(a), (loud[-1] + 1) * n + int(.10 * SR))
    a = a[s:e].copy()
    f = int(.01 * SR); a[:f] *= np.linspace(0, 1, f)
    f = int(.05 * SR); a[-f:] *= np.linspace(1, 0, f)
    # level on the voiced part only; clips are too short for LUFS metering
    v = rms[rms > rms.max() * 0.2]
    a *= 10 ** (-15 / 20) / np.sqrt(np.mean(v ** 2))  # peaks are caught by the limiter below
    with tempfile.TemporaryDirectory() as t:
        sf.write(f'{t}/a.wav', a, SR, subtype='FLOAT')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{t}/a.wav', '-af', 'alimiter=limit=0.84:attack=2:release=50:level=false', '-ar', '44100', '-ac', '1', '-c:a', 'aac', '-b:a', '96k', f'{out}/{id}.m4a'], check=True)
    print(f"{name:<11} /{' '.join(p.phonemes for p in parts)}/  {len(a)/SR:.2f}s")
