# clip.py IN OUT maxlen [start|-] [extra ffmpeg filter]  -> trims a call, matches loudness to -16 LUFS, writes AAC
import sys, subprocess, array, math
inp, out, L = sys.argv[1], sys.argv[2], float(sys.argv[3])
forced = float(sys.argv[4]) if len(sys.argv) > 4 and sys.argv[4] != '-' else None
SR, F = 8000, 0.05
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", inp, "-ac", "1", "-ar", str(SR), "-af", "highpass=f=80", "-f", "s16le", "-"], capture_output=True).stdout
a = array.array("h", pcm); n = int(SR * F)
db = []
for i in range(0, len(a) - n, n):
    s = 0
    for v in a[i:i+n:4]: s += v * v
    db.append(10 * math.log10(s / (n / 4) + 1e-9) - 90.3)
dur = len(db) * F
srt = sorted(db); floor = srt[len(srt) // 5]
W = max(1, int(L / F))
if forced is None:
    best, bi = -1, 0
    for i in range(0, max(1, len(db) - W + 1)):
        sc = sum(max(0, d - floor - 6) for d in db[i:i+W])
        if sc > best: best, bi = sc, i
    win = db[bi:bi+W]; peak = max(win)
    first = next(k for k, d in enumerate(win) if d > max(floor + 10, peak - 18))
    start = max(0, (bi + first) * F - 0.12)
else:
    start = forced
i0 = int(start / F); win = db[i0:i0+W]; peak = max(win)
if forced is None:
    last = max(k for k, d in enumerate(win) if d > max(floor + 8, peak - 24))
    length = min(L, (last + 1) * F + 0.35, dur - start)
else:
    length = min(L, dur - start)
length = max(length, min(1.2, dur - start))
fo = min(0.4, length * 0.25)
import tempfile, os, re
tmp = tempfile.mktemp(suffix=".wav")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{start:.2f}", "-t", f"{length:.2f}", "-i", inp,
  "-af", f"highpass=f=60,{(sys.argv[5] + ',') if len(sys.argv) > 5 else ''}afade=t=in:d=0.04,afade=t=out:st={length - fo:.2f}:d={fo:.2f},aresample=44100", "-ac", "1", tmp], check=True)
m = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", tmp, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", m)[-1]); P = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", m)[-1])
gain = -16.0 - I
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", f"volume={gain:.2f}dB,alimiter=limit=0.84:attack=3:release=60:level=false",
  "-c:a", "aac", "-b:a", "96k", out], check=True)
os.remove(tmp)
print(f"{out.split('/')[-1]}: file {dur:.1f}s -> start {start:.2f}s len {length:.2f}s  (was {I:.1f} LUFS, gain {gain:+.1f} dB)")
