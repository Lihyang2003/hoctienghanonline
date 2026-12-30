"""Tạo giọng đọc tiếng Hàn cho Hàn Du Ký bằng edge-tts, gộp thành tệp mp3 theo vùng.

Chạy: node tools/voice_lines.js > tools/voice_lines.json
      python tools/gen_voice.py
Ra:   game/audio/voice.json  và  game/audio/v_<vùng>.mp3, v_<vùng>_s.mp3 (bản đọc chậm)
Cần:  pip install edge-tts, ffmpeg trên PATH. Mỗi câu gửi lên dịch vụ đọc của Microsoft (chỉ câu tiếng Hàn trong bài).
"""
import asyncio, json, os, subprocess, sys, hashlib, array
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, 'tools', 'voice_cache')
OUT = os.path.join(ROOT, 'game', 'audio')
SR = 24000
GAP = int(SR * .25)

F, M, H = 'ko-KR-SunHiNeural', 'ko-KR-InJoonNeural', 'ko-KR-HyunsuMultilingualNeural'
# giọng của từng người: (giọng, tốc độ %, cao độ Hz)
VOICES = {
    '': (F, -6, 0),
    'kim': (F, -14, -14), 'minjun': (M, 0, 4), 'jiwoo': (F, 4, 28), 'ajumma': (F, -4, -6), 'ijang': (H, -10, -10),
    'tteok': (M, -14, -18), 'fruit': (F, 4, -8), 'soyeon': (F, 4, 12), 'sikdang': (M, -4, -6), 'choi': (H, -6, -4),
    'lee': (F, -2, 2), 'guard': (M, -8, -14), 'yuki': (F, 2, 18), 'junho': (M, 2, 8), 'kang': (H, -12, -16),
    'oh': (H, -14, -20), 'hyun': (M, 4, 6), 'nurse': (F, 0, 8), 'sora': (F, 6, 22), 'min': (F, -2, -4),
    'yuna': (F, 4, 10), 'park': (M, 0, -2), 'jung': (M, -6, -10), 'dami': (F, 10, 34), 'captain': (H, -16, -22),
    'hana': (F, 2, 6), 'yoon': (M, 2, 0), 'cho': (M, -8, -12), 'ara': (F, 6, 16), 'shin': (H, -14, -18),
    'sunja': (F, -8, -16), 'oksun': (F, 0, -4), 'jiho': (F, 8, 24), 'han': (M, -10, -14), 'bae': (H, -6, -8),
    'dohyun': (M, 4, 4), 'seo': (F, -2, 0), 'mira': (F, 4, 10), 'taeho': (M, -4, -8), 'haenyeo': (F, -12, -20),
    'jang': (H, -6, -10), 'yuri': (F, 6, 14), 'song': (F, -4, -2), 'ryu': (M, 6, 8), 'gyosu': (H, -10, -12),
    'hwang': (F, -10, -16), 'woojin': (M, 4, 6), 'moon': (H, -4, -6), 'eunji': (F, 4, 8), 'baek': (M, -2, -4),
    'seokjin': (M, 2, 2), 'bora': (F, 2, 4), 'chagran': (F, -12, -18), 'taeyang': (H, 6, 8), 'na': (F, -4, -6),
    'kwon': (F, 0, 2), 'jaewon': (H, 0, -2), 'sumin': (F, 6, 10), 'gobujang': (M, -10, -14), 'yang': (F, -8, -10),
    'seoguide': (F, 2, 4), 'moongr': (M, -14, -16), 'dohyunv': (H, 4, 4), 'yerin': (F, 4, 6), 'gwanjang': (M, -6, -8), 'nari': (F, 4, 6), 'taehow': (H, 0, 2), 'ryubird': (M, -10, -12), 'ohfarm': (F, -12, -14), 'hanjang': (F, -4, -6), 'jangofc': (H, -2, -2), 'drlim': (M, 0, 0), 'soheevol': (F, 6, 8), 'minjiair': (F, 2, 2), 'kwonjang': (M, -8, -10),
    'reporterha': (F, 4, 4), 'pdkang': (H, 2, 0), 'minaad': (F, 6, 12), 'junyt': (M, 8, 10), 'baedir': (H, -10, -12),
    'drnoh': (H, 0, -6), 'engyoon': (F, 2, 6), 'astrosong': (F, -2, 0), 'labmin': (M, 4, 2), 'profseok': (H, -6, -10),
    'painterkim': (F, 2, 4), 'cafehan': (F, 6, 8), 'yerinfr': (F, 0, 10), 'bridehana': (F, 4, 14), 'elderpark': (F, -10, -18),
    'festjeon': (M, 6, 6), 'fansua': (F, 8, 10), 'frontkang': (F, 0, 4), 'rescuejo': (M, 4, -2), 'yachtchoi': (H, -8, -12),
    'grandokja': (F, -12, -20), 'elderryu': (H, -14, -16), 'talminjae': (M, 8, 4), 'hanuiheo': (F, -2, 2), 'ferryjang': (M, -10, -14),
    'bankseo': (F, 2, 4), 'guidekang': (H, 6, 4), 'driveback': (M, -4, -8), 'teacherim': (F, 0, 2), 'principal': (M, -12, -14),
    'founderyoon': (F, 4, 6), 'remotekim': (H, 2, 0), 'secondpark': (F, 6, 8), 'dogjung': (M, 4, 2), 'shoemakeroh': (M, -12, -16),
    'drseo': (F, 0, 2), 'trainerbae': (H, 6, 4), 'counselmin': (F, -4, -2), 'shelterkang': (M, -2, -6), 'herbmaster': (M, -16, -20),
    'rangerchoi': (H, 4, 2), 'climateyoon': (F, 2, 4), 'cleanerjo': (M, -6, -10), 'pensionlee': (F, -4, -4), 'abaigran': (F, -14, -20),
    'deskjin': (H, 2, 6), 'minwonyu': (F, 4, 2), 'palacehan': (M, -4, -8), 'shareoh': (F, -6, -6), 'sumunjang': (M, -2, -14),
    'teamaster': (F, -2, -4), 'farmerkang': (M, 6, 4), 'grandmajeong': (F, -14, -20), 'livepark': (F, 8, 10), 'icecreamkim': (H, 4, 2),
    'editoryoo': (F, 0, 2), 'authorbaek': (H, 2, 0), 'bookcafeshin': (F, 6, 8), 'latebloomer': (M, -12, -16), 'printerjung': (M, -2, -6),
    'ecojoo': (F, 2, 4), 'safetykwak': (M, -8, -12), 'engineerseol': (M, 2, 4), 'riverbong': (F, -4, -2), 'whalego': (H, -14, -18),
    'officerhan': (F, 0, 2), 'lawyernam': (M, 0, -2), 'momyoon': (F, 4, 6), 'linguistkang': (F, -2, -4), 'bikejeon': (H, -12, -16),
    'curatorbaek': (F, 2, 6), 'poetmoon': (F, -4, -2), 'singerim': (F, -10, -18), 'profkwon': (M, -4, -6), 'gogumaoh': (H, -8, -12),
    'doctorseong': (M, 0, 2), 'counselorna': (F, -2, -4), 'researcherpyo': (M, 4, 6), 'guidejin': (F, -8, -14), 'sweeperguk': (H, -6, -10),
    'diplomatyoo': (F, -6, -10), 'mentorthu': (F, 2, 4), 'fisherseo': (H, -4, -8), 'teacherbang': (M, 0, 2), 'captainmo': (H, -2, -6),
    'rocketeerok': (F, 4, 2), 'mentortak': (M, 4, 4), 'rescuechiefma': (F, 0, -8), 'teachergeum': (H, 2, 2), 'directorban': (M, -6, -10),
}
SLOW = -34  # đọc chậm: giảm thêm


def pct(v): return f'{v:+d}%'
def hz(v): return f'{v:+d}Hz'


async def synth(sem, text, who, slow, path):
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return
    v, r, p = VOICES.get(who, VOICES[''])
    if slow:
        r += SLOW
    async with sem:
        for attempt in range(4):
            try:
                await edge_tts.Communicate(text, v, rate=pct(r), pitch=hz(p)).save(path + '.part')
                os.replace(path + '.part', path)
                return
            except Exception as e:
                if attempt == 3:
                    print('FAIL', who, text, e, file=sys.stderr)
                await asyncio.sleep(1.5 * (attempt + 1))


def pcm(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    a = array.array('h'); a.frombytes(raw)
    # cắt khoảng lặng đầu và cuối, chừa 40 ms
    th, pad = 350, int(SR * .04)
    i = 0
    while i < len(a) and abs(a[i]) < th: i += 1
    j = len(a) - 1
    while j > i and abs(a[j]) < th: j -= 1
    return a[max(0, i - pad): min(len(a), j + pad)]


def pack(clips, name, kbps):
    buf = array.array('h', [0] * GAP)
    pos = {}
    for key, path in clips:
        a = pcm(path)
        pos[key] = (round(len(buf) / SR, 3), round(len(a) / SR, 3))
        buf.extend(a); buf.extend([0] * GAP)
    rawp = os.path.join(CACHE, name + '.raw')
    with open(rawp, 'wb') as f: f.write(buf.tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', rawp, '-codec:a', 'libmp3lame', '-b:a', f'{kbps}k', os.path.join(OUT, name + '.mp3')], check=True)
    os.remove(rawp)
    return pos


async def main():
    lines = json.load(open(os.path.join(ROOT, 'tools', 'voice_lines.json'), encoding='utf-8'))
    # `gen_voice.py --only goheung`: chỉ tạo và ghép các vùng nêu tên, giữ nguyên giọng của vùng khác
    only = sys.argv[sys.argv.index('--only') + 1:] if '--only' in sys.argv else []
    if only: lines = [ln for ln in lines if ln['region'] in only]
    os.makedirs(CACHE, exist_ok=True); os.makedirs(OUT, exist_ok=True)
    sem = asyncio.Semaphore(6)
    jobs = []
    for ln in lines:
        v = VOICES.get(ln['who'], VOICES[''])
        for slow in (False, True):
            h = hashlib.md5(f"{v}|{slow}|{ln['text']}".encode()).hexdigest()[:16]
            ln['s' if slow else 'n'] = os.path.join(CACHE, h + '.mp3')
            jobs.append(synth(sem, ln['text'], ln['who'], slow, ln['s' if slow else 'n']))
    print('tts jobs', len(jobs))
    await asyncio.gather(*jobs)
    files, reg, clips = [], {}, {}
    if only:
        old = json.load(open(os.path.join(OUT, 'voice.json'), encoding='utf-8'))
        files, reg, clips = old['f'], old['reg'], old['c']
    for R in sorted({ln['region'] for ln in lines}):
        group = [ln for ln in lines if ln['region'] == R and os.path.exists(ln['n']) and os.path.exists(ln['s'])]
        if f'v_{R}.mp3' not in files: files += [f'v_{R}.mp3', f'v_{R}_s.mp3']
        fn = files.index(f'v_{R}.mp3'); fs = fn + 1
        reg[R] = [fn]
        pn = pack([(ln['key'], ln['n']) for ln in group], f'v_{R}', 40)
        ps = pack([(ln['key'], ln['s']) for ln in group], f'v_{R}_s', 32)
        for ln in group:
            clips[ln['key']] = [fn, *pn[ln['key']], fs, *ps[ln['key']]]
        print(R, len(group), 'clips')
    json.dump({'f': files, 'reg': reg, 'c': clips}, open(os.path.join(OUT, 'voice.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    for f in files: print(f, os.path.getsize(os.path.join(OUT, f)) // 1024, 'KB')


asyncio.run(main())
