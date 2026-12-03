"""Check the generated pages, asset graph, article anchors and font coverage."""
from pathlib import Path
from bs4 import BeautifulSoup
import json, re, sys, subprocess
ROOT=Path(__file__).resolve().parents[1]
OUTPUT=ROOT/'.local-data/performance-candidate'
PREVIEW=ROOT/'performance-preview'
sys.path[:0]=[str(ROOT/'.tools/font-hotfix'),str(ROOT/'.tools/python')]
from fontTools.ttLib import TTFont
manifest=json.loads((OUTPUT/'assets-manifest.json').read_text(encoding='utf-8'))
report=json.loads((ROOT/'performance/verification.json').read_text(encoding='utf-8'))
errors=[]; interactive=0; articles=0; templates=0
for path in PREVIEW.glob('*.html'):
    soup=BeautifulSoup(path.read_text(encoding='utf-8'),'html.parser')
    if not soup.select_one('#root'):continue
    interactive+=1
    for script in soup.select('script[src]'):
        errors.append(f'{path.name}: unexpected external script {script["src"]}')
    assert soup.html.get('data-hf-preview')=='true'
    assert not soup.select_one('[data-theme-toggle],[data-hf-theme]'), f'{path.name}: removed theme control still present'
    assert 'hf_theme' not in ''.join(script.get_text() for script in soup.select('script')), f'{path.name}: removed theme persistence still present'
    assert soup.select_one('script:not([type="application/ld+json"])')
    for element in soup.select('[src],[href],[srcset],[data-video-desktop]'):
        if element.name=='a':
            href=element.get('href','')
            if href.startswith(('https:','http:','mailto:','tel:','#')) or not href:continue
            filename,_,fragment=href.partition('#')
            if filename.startswith('/'):errors.append(f'{path.name}: root-absolute local link {href}')
            elif not (PREVIEW/filename).exists():errors.append(f'{path.name}: missing local page {href}')
            continue
        for key in ['src','href','data-video-desktop','data-video-mobile']:
            value=element.get(key,'')
            if value.startswith('assets/') and not (PREVIEW/value).exists():errors.append(f'{path.name}: missing asset {value}')
        for candidate in element.get('srcset','').split(','):
            value=candidate.strip().split(' ')[0]
            if value.startswith('/assets/'):errors.append(f'{path.name}: root-absolute responsive image {value}')
            if value.startswith('assets/') and not (PREVIEW/value).exists():errors.append(f'{path.name}: missing responsive asset {value}')
    for template in soup.select('template[id^="hf-process-"]'):
        templates+=1
        assert template.select_one('#investment-process-panel')
    for template in soup.select('template'):template.decompose()
    ids=[tag['id'] for tag in soup.select('[id]')]
    if len(ids)!=len(set(ids)):errors.append(f'{path.name}: duplicate active IDs')
    for button in soup.select('[aria-controls]'):
        if button['aria-controls'] not in ids:errors.append(f'{path.name}: missing aria-controls target')
    article=soup.select_one('.views-detail,.research-article')
    if article:
        articles+=1
        assert soup.select_one('[data-reading-progress]')
        assert soup.select_one('[data-print-report]')
        assert soup.select_one('.hf-toc a')
        assert soup.select_one('.hf-toc details[open]'), f'{path.name}: contents should start expanded'
        assert soup.select_one('.hf-toc-jump[href="#article-contents"]'), f'{path.name}: missing visible contents entry'
        assert soup.select_one('.hf-reading-layout>.hf-toc'), f'{path.name}: contents not beside article body'
        assert len(soup.select('.hf-toc a'))==len(article.select('.views-reading h2,.views-reading h3,.article-body h2,.article-body h3'))
        for link in soup.select('.hf-toc a'):
            if link['href'][1:] not in ids:errors.append(f'{path.name}: broken article anchor')
        alternate=soup.select_one('.lang a')
        if not alternate or not (PREVIEW/alternate['href']).exists():errors.append(f'{path.name}: broken article translation')
    if soup.select_one('.hero'):
        assert len(soup.select('.hf-latest-card'))==3
        assert len(soup.select('#selected-research'))==1
        assert soup.select_one('.hero').find_next_sibling().get('id')=='about', f'{path.name}: research still interrupts homepage introduction'
        assert len(soup.select('.hf-latest-feature .hf-latest-card'))==1
        assert len(soup.select('.hf-latest-list .hf-latest-card'))==2
        assert soup.select_one('.hf-latest-image img')
        assert len(soup.select('.hf-research-paths nav a'))==3
        assert soup.select_one('[data-video-desktop]')['data-video-desktop'].endswith('v4.mp4')
    for button in soup.select('[data-copy-email]'):
        control=button.parent
        assert 'hf-email-control' in control.get('class',[])
        assert control.select_one('a[href="mailto:'+button['data-copy-email']+'"]')
        assert control.select_one('[data-copy-status][role="status"]')
        assert button.select_one('.hf-copy-icon') and button.select_one('.hf-copy-check')
    font_styles=''.join(tag.get_text() for tag in soup.select('style[data-subset-fonts]'))
    urls=re.findall(r'url\("(assets/fonts/hf-serif-[^"]+)"\)',font_styles)
    cmap=TTFont(PREVIEW/urls[0]).getBestCmap()
    missing={ord(c) for c in soup.get_text() if '\u3400'<=c<='\u9fff'}-cmap.keys()
    if missing:errors.append(f'{path.name}: missing CJK glyphs {sorted(missing)}')
for file in (ROOT/'performance/browser').glob('*.js'):
    check=subprocess.run(['node','--check',str(file)],capture_output=True,text=True)
    if check.returncode:errors.append(check.stderr)
result={'interactivePagesChecked':interactive,'articlePagesChecked':articles,'processTemplatesChecked':templates,'errors':errors,'browserVisualQA':'未完成：离线体验改版未做完整浏览器视觉验收。','onlineVideo':'官网v4压缩资源和技术优化已发布；线上验收及缓存边界见deployment-20261204.json。'}
(ROOT/'performance/checks.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(result,ensure_ascii=False))
if errors:raise SystemExit(1)
