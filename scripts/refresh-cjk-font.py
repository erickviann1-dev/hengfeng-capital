from pathlib import Path
import hashlib
import re
import sys

sys.path.insert(0, str(Path('.tools/font-hotfix').resolve()))
from fontTools import subset
from fontTools.ttLib import TTFont

original = TTFont('.tools/fonts/noto-serif-sc.font')
text = ''.join(
    p.read_text(encoding='utf-8')
    for p in Path('src').rglob('*')
    if p.suffix in ('.jsx', '.js', '.css', '.html')
)
if Path('index.html').exists():
    text += Path('index.html').read_text(encoding='utf-8')
text += ''.join(chr(c) for c in range(32, 127)) + '©→↗↑↓←×·•…，。；：、！？“”‘’（）【】《》—–‐‑℃％¥$€£'

options = subset.Options()
options.name_IDs = ['*']
options.name_legacy = True
options.name_languages = ['*']
subsetter = subset.Subsetter(options=options)
subsetter.populate(text=text)
subsetter.subset(original)
original.flavor = 'woff2'

temporary = Path('design/cjk-font-complete.woff2')
temporary.parent.mkdir(parents=True, exist_ok=True)
original.save(temporary)
data = temporary.read_bytes()
name = 'noto-serif-sc-complete-' + hashlib.sha256(data).hexdigest()[:8] + '.woff2'

Path('public/assets/fonts', name).write_bytes(data)
Path('public/assets/fonts/noto-serif-sc.woff2').write_bytes(data)

css_path = Path('src/mobile-font-refinements.css')
css = css_path.read_text(encoding='utf-8')
css = re.sub(r'noto-serif-sc-complete-[a-f0-9]+\.woff2', name, css)
css_path.write_text(css, encoding='utf-8')

font = TTFont(temporary)
cmap = set(font.getBestCmap().keys())
missing = sorted({ord(c) for c in text if 0x3400 <= ord(c) <= 0x9fff} - cmap)
if missing:
    raise RuntimeError(f'Missing CJK codepoints: {missing}')
print(name, len(data), 'bytes; all', len(cmap), 'requested glyphs covered')
