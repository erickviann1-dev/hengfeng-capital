from pathlib import Path
import hashlib
import sys

sys.path.insert(0, str(Path('.tools/font-hotfix').resolve()))
from fontTools import subset
from fontTools.ttLib import TTFont

original = TTFont('.tools/fonts/noto-serif-sc.font')
assert 0x547D in original.getBestCmap(), 'Original font must cover the missing mission glyph'
text = ''.join(p.read_text(encoding='utf-8') for p in Path('src').rglob('*') if p.suffix in ('.jsx', '.js'))
text += ''.join(chr(c) for c in range(32, 127)) + '©→↗↑↓×·，。；：、！？“”‘’（）—–'
options = subset.Options()
options.name_IDs = ['*']
options.name_legacy = True
options.name_languages = ['*']
subsetter = subset.Subsetter(options=options)
subsetter.populate(text=text)
subsetter.subset(original)
original.flavor = 'woff2'
temporary = Path('design/cjk-font-complete.woff2')
original.save(temporary)
data = temporary.read_bytes()
name = 'noto-serif-sc-complete-' + hashlib.sha256(data).hexdigest()[:8] + '.woff2'
Path('public/assets/fonts', name).write_bytes(data)
font = TTFont(temporary)
cmap = font.getBestCmap()
missing = sorted({ord(c) for c in text if 0x3400 <= ord(c) <= 0x9fff} - cmap.keys())
if missing:
    raise RuntimeError(f'Missing CJK codepoints: {missing}')
print(name, len(data), 'bytes; all', len(cmap), 'requested glyphs covered')
