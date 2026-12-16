"""Assemble provider speech with actual word timestamps; no ASR text is used as copy."""
import difflib
import json
import re
import subprocess
import unicodedata
from pathlib import Path
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
AUDIO = ROOT / 'public' / 'audio'
CACHE = ROOT / '.cache' / 'audio'
CACHE.mkdir(parents=True, exist_ok=True)
PHRASES = json.loads((ROOT / 'voice-phrases.json').read_text(encoding='utf-8'))
TIMELINE = [(0, 8), (8, 10), (18, 10), (28, 10)]


def run(*args):
    return subprocess.run(args, check=True, capture_output=True, text=True).stdout


def norm(word):
    return ''.join(c for c in unicodedata.normalize('NFKD', word.lower()) if c.isalnum())


def stamp(seconds):
    ms = round(seconds * 1000)
    return f'{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}'


captions = []
report = []
for i, ((start, length), phrases) in enumerate(zip(TIMELINE, PHRASES)):
    source = json.loads((CACHE / f'provider-{i}.json').read_text(encoding='utf-8'))
    audio = source['audio'][0]
    mp3 = CACHE / f'final-voice-{i}.mp3'
    if not mp3.exists() or mp3.stat().st_size == 0:
        with urlopen(audio['url'], timeout=90) as response:
            mp3.write_bytes(response.read())
    duration = float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', str(mp3)).strip())
    # At most mild retiming, preserve pitch; fill most of each scene with speech.
    speed = max(0.86, min(1.12, duration / (length - 0.65)))
    if duration / speed > length - 0.4:
        raise ValueError(f'Voice {i} exceeds scene: {duration:.2f}s')
    words = [w for w in audio['utterances'] if norm(w['text']) and w['text'] != 'sp']
    expected = [norm(word) for phrase, _ in phrases for word in phrase.split() if norm(word)]
    recognized = [norm(w['text']) for w in words]
    matches = difflib.SequenceMatcher(None, expected, recognized, autojunk=False)
    mapping = {}
    for block in matches.get_matching_blocks():
        for offset in range(block.size):
            mapping[block.a + offset] = block.b + offset
    cursor = 0
    for spoken, display in phrases:
        count = len([word for word in spoken.split() if norm(word)])
        aligned = [mapping[k] for k in range(cursor, cursor + count) if k in mapping]
        if not aligned:
            raise ValueError(f'Cannot align caption: {display}')
        begin = start + 0.25 + words[min(aligned)]['start_ms'] / 1000 / speed
        end = min(start + length - 0.10, start + 0.25 + words[max(aligned)]['end_ms'] / 1000 / speed + 0.06)
        captions.append({'from': round(begin * 30), 'duration': max(1, round((end - begin) * 30)), 'text': display})
        cursor += count
    run('ffmpeg', '-y', '-v', 'error', '-i', str(mp3), '-af', f'atempo={speed},loudnorm=I=-17:TP=-2:LRA=7,aresample=24000,adelay=250,apad=whole_len={length * 24000},atrim=end_sample={length * 24000}', '-ar', '24000', '-ac', '1', str(CACHE / f'segment-{i}.wav'))
    report.append({'scene': i, 'provider': 'CapCut', 'voice': 'Anh Dũng / BV560_streaming', 'durationSeconds': duration, 'playbackRate': speed, 'alignmentCoverage': len(mapping) / len(expected), 'text': ' '.join(p[1] for p in phrases)})
    print(f'Scene {i}: {duration:.2f}s, speed {speed:.3f}, alignment {len(mapping)}/{len(expected)}', flush=True)
concat = CACHE / 'voice-concat.txt'
concat.write_text('\n'.join(f"file 'segment-{i}.wav'" for i in range(4)), encoding='ascii')
run('ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', str(concat), '-c', 'copy', str(AUDIO / 'voice.wav'))
(ROOT / 'src' / 'captions.json').write_text(json.dumps(captions, ensure_ascii=False, indent=2), encoding='utf-8')
(ROOT / 'narration.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
srt = '\n\n'.join(f"{i + 1}\n{stamp(c['from'] / 30)} --> {stamp((c['from'] + c['duration']) / 30)}\n{c['text']}" for i, c in enumerate(captions))
(ROOT / 'out' / 'captions-vi.srt').write_text(srt, encoding='utf-8')
