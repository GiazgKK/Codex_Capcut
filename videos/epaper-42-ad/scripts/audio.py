"""Create Vietnamese speech, speech-timed captions, and original ambient audio.

Run with this project's .venv/Scripts/python.exe. Requires edge-tts and ffmpeg.
Product reference photographs are never modified by this script.
"""
import asyncio
import array
import json
import math
from pathlib import Path
import subprocess
import wave

import edge_tts

ROOT = Path(__file__).resolve().parents[1]
AUDIO = ROOT / 'public' / 'audio'
SEGMENTS = [
    (0, 8, 'Hiển thị sắc nét, tiết kiệm điện. E-Paper bốn phẩy hai inch, bốn trăm nhân ba trăm pixel, ba màu đen, trắng, đỏ.'),
    (8, 10, 'Qua mạch điều khiển tương thích, SPI truyền lệnh và dữ liệu bằng CS, SCK, MOSI, DC. BUSY cho biết trạng thái cập nhật.'),
    (18, 10, 'Không cần đèn nền. Sau khi cập nhật hoàn tất, màn hình vẫn giữ ảnh khi ngắt nguồn. Lý tưởng cho nội dung ít thay đổi.'),
    (28, 10, 'Từ bảng giá điện tử đến thông tin IoT và thiết bị nhúng. E-Paper bốn phẩy hai inch, tiết kiệm năng lượng. Liên hệ tư vấn ngay!'),
]


def run(*args):
    return subprocess.run(args, check=True, capture_output=True, text=True).stdout


def write_wav(path, samples, rate=24000):
    pcm = array.array('h', (round(max(-1, min(1, x)) * 32767) for x in samples))
    with wave.open(str(path), 'wb') as out:
        out.setparams((1, 2, rate, 0, 'NONE', 'not compressed'))
        out.writeframes(pcm.tobytes())


def make_music():
    sr = 24000
    music = []
    signals = []
    cues = [0.3, 2.5, 4.3, 6.0, 8.0, 9.4, 11.0, 13.4, 15.7, 18.0, 22.9, 28.0, 30.0, 32.0, 34.0]
    notes = [55.0, 65.406, 73.416, 65.406]
    for n in range(38 * sr):
        t = n / sr
        bass = notes[min(3, int(t / 10))]
        beat = t % (2 / 3)
        kick = math.sin(2 * math.pi * (45 * beat + 9 * (1 - math.exp(-beat * 35)))) * math.exp(-beat * 22)
        pad = sum(math.sin(2 * math.pi * bass * harmonic * t + 0.12 * math.sin(t * 0.4)) / (j + 2) for j, harmonic in enumerate([2, 3, 4, 5]))
        envelope = min(1, t / 1.5, (38 - t) / 1.8)
        value = (0.15 * math.sin(2 * math.pi * bass * t) + 0.085 * pad + 0.18 * kick) * envelope
        if 22.5 <= t < 25:
            value *= 0.6
        music.append(value)
        signal = 0
        for cue in cues:
            dt = t - cue
            if 0 <= dt < 0.32:
                signal += 0.16 * math.sin(2 * math.pi * (540 * dt + 450 * dt * dt)) * math.exp(-dt * 19)
        off = t - 23.15
        if 0 <= off < 0.6:
            signal += 0.12 * math.sin(2 * math.pi * (600 * off - 350 * off * off)) * math.exp(-off * 8)
        signals.append(signal)
    write_wav(AUDIO / 'music.wav', music)
    write_wav(AUDIO / 'signals.wav', signals)


def srt_time(seconds):
    ms = round(seconds * 1000)
    return f'{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}'


async def speech():
    captions = []
    details = []
    for index, (start, length, text) in enumerate(SEGMENTS):
        mp3 = AUDIO / f'voice-{index}.mp3'
        boundary_file = AUDIO / f'voice-{index}-boundaries.json'
        if not mp3.exists() or not boundary_file.exists():
            boundaries = []
            communicate = edge_tts.Communicate(text, 'vi-VN-NamMinhNeural', rate='+0%', boundary='WordBoundary')
            with mp3.open('wb') as out:
                async for item in communicate.stream():
                    if item['type'] == 'audio':
                        out.write(item['data'])
                    elif item['type'] in ('WordBoundary', 'SentenceBoundary'):
                        boundaries.append(item)
            boundary_file.write_text(json.dumps(boundaries, ensure_ascii=False), encoding='utf-8')
        boundaries = json.loads(boundary_file.read_text(encoding='utf-8'))
        seconds = float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', str(mp3)).strip())
        speed = max(1, seconds / (length - 0.55))
        if speed > 1.18:
            raise ValueError(f'Segment {index} needs shorter copy: {seconds:.2f}s for {length}s slot (speed {speed:.2f}).')
        run('ffmpeg', '-y', '-v', 'error', '-i', str(mp3), '-af', f'atempo={speed},loudnorm=I=-17:TP=-2:LRA=7,adelay=250,apad,atrim=duration={length}', '-ar', '24000', '-ac', '1', str(AUDIO / f'segment-{index}.wav'))
        group = []
        for word in boundaries:
            if group and (len(' '.join(w['text'] for w in group)) + len(word['text']) > 46 or len(group) >= 9):
                captions.append(make_caption(group, start, speed, length))
                group = []
            group.append(word)
        if group:
            captions.append(make_caption(group, start, speed, length))
        details.append({'start': start, 'length': length, 'text': text, 'sourceSeconds': seconds, 'speed': speed, 'voice': 'vi-VN-NamMinhNeural'})
        print(f'Speech {index + 1}/4: {seconds:.2f}s; playback {speed:.3f}', flush=True)
    concat = AUDIO / 'voice-concat.txt'
    concat.write_text('\n'.join(f"file 'segment-{i}.wav'" for i in range(4)), encoding='ascii')
    run('ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', str(concat), '-c', 'copy', str(AUDIO / 'voice.wav'))
    (ROOT / 'src' / 'captions.json').write_text(json.dumps(captions, ensure_ascii=False, indent=2), encoding='utf-8')
    (ROOT / 'narration.json').write_text(json.dumps(details, ensure_ascii=False, indent=2), encoding='utf-8')
    srt = '\n\n'.join(f"{i + 1}\n{srt_time(c['from'] / 30)} --> {srt_time((c['from'] + c['duration']) / 30)}\n{c['text']}" for i, c in enumerate(captions))
    (ROOT / 'out' / 'captions-vi.srt').write_text(srt, encoding='utf-8')


def make_caption(words, start, speed, length):
    begin = start + 0.25 + words[0]['offset'] / 10000000 / speed
    last = words[-1]
    end = min(start + length - 0.15, start + 0.25 + (last['offset'] + last['duration']) / 10000000 / speed + 0.09)
    return {'from': round(begin * 30), 'duration': max(1, round((end - begin) * 30)), 'text': ' '.join(w['text'] for w in words)}


if __name__ == '__main__':
    AUDIO.mkdir(parents=True, exist_ok=True)
    make_music()
    asyncio.run(speech())
