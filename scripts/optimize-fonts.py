"""Subset previously downloaded open fonts locally. Does not use the network."""
from pathlib import Path
import sys
sys.path.insert(0, str(Path('.tools/python').resolve()))
from fontTools import subset
from fontTools.ttLib import TTFont

text = ''.join(Path(p).read_text(encoding='utf-8') for p in ['src/App.jsx', 'src/content.js', 'src/InstitutionalPages.jsx', 'src/ContactForm.jsx', 'src/researchContent.js', 'src/investmentPerspective.js', 'src/ResearchArticle.jsx', 'design/index.html'])
text += ''.join(chr(c) for c in range(32, 127)) + '©→↑↓×·，。；：、！？“”‘’（）—–'
for name in ['noto-serif-sc', 'cormorant-garamond']:
    path = Path(f'public/assets/fonts/{name}.woff2')
    before = path.stat().st_size
    cached = Path(f'.tools/fonts/{name}.font')
    font = TTFont(cached if cached.exists() else path)
    options = subset.Options()
    options.flavor = 'woff2'
    options.name_IDs = ['*']
    options.name_legacy = True
    options.name_languages = ['*']
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(text=text)
    subsetter.subset(font)
    font.flavor = 'woff2'
    font.save(path)
    print(f'{name}: {before:,} -> {path.stat().st_size:,} bytes (local subset)')
