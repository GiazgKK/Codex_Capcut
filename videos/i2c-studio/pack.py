from zipfile import ZipFile,ZIP_DEFLATED
from pathlib import Path
files=[Path(n) for n in ['package.json','README.md','DESIGN.md','storyboard.md','LICENSE','example.c','prepare.py','voice.json','render.mjs','verify.mjs','audio_check.py','pack.py','out/I2C.srt','REVIEW.md']]
for directory in ['src','voice','public']:
    files.extend(sorted(p for p in Path(directory).rglob('*') if p.is_file()))
with ZipFile('out/I2C-source.zip','w',ZIP_DEFLATED,compresslevel=4) as z:
    for p in files:
        if p.exists():z.write(p,p.as_posix())
with ZipFile('out/I2C-source.zip') as z:
    assert z.testzip() is None
    assert len([p for p in z.namelist() if p.startswith('voice/')])==20
    print(len(z.namelist()),'files')
