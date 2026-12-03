"""Build a local, offline review from the last published HTML, without rebuilding unpublished copy."""
from pathlib import Path
from bs4 import BeautifulSoup
from copy import deepcopy
import subprocess, json, hashlib, re, shutil, math, sys

ROOT = Path(__file__).resolve().parents[1]
RELEASE = ROOT.parent / 'hengfeng-capital-release-seo-20261112'
OUTPUT = ROOT / '.local-data' / 'performance-candidate'
PREVIEW = ROOT / 'performance-preview'
BASE = 'f79e5771ac4edb1ffa0414952c61467de176445a'
sys.path[:0] = [str(ROOT / '.tools/font-hotfix'), str(ROOT / '.tools/python')]
from fontTools import subset
from fontTools.ttLib import TTFont

for folder in [OUTPUT, PREVIEW]:
    (folder / 'assets/fonts').mkdir(parents=True, exist_ok=True)

def git(*args):
    return subprocess.check_output(['git', '-c', f'safe.directory={RELEASE.as_posix()}', '-C', str(RELEASE), *args])

paths = [name for name in git('ls-tree', '-r', '--name-only', BASE).decode().splitlines() if name.endswith('.html')]
pages = {name: BeautifulSoup(git('show', f'{BASE}:{name}').decode('utf-8'), 'html.parser') for name in paths}
classes = sorted({c for soup in pages.values() for tag in soup.find_all(class_=True) for c in tag.get('class', [])})
image_set = {img['src'] for soup in pages.values() for img in soup.select('img[src]') if img['src'].startswith('/assets/') and 'logo' not in img['src']}
image_set.update(source['srcset'] for soup in pages.values() for source in soup.select('picture source[srcset]') if source['srcset'].startswith('/assets/') and ',' not in source['srcset'] and ' ' not in source['srcset'])
images = sorted(image_set)
config = {'release': str(RELEASE), 'output': str(OUTPUT), 'css': str(RELEASE / 'assets/index-RUghSXzB.css'), 'classes': classes, 'images': images}
config_path = OUTPUT / 'build-input.json'
config_path.write_text(json.dumps(config), encoding='utf-8')
subprocess.run(['node', str(ROOT / 'performance/build-assets.mjs'), str(config_path)], cwd=ROOT, check=True)
manifest = json.loads((OUTPUT / 'assets-manifest.json').read_text(encoding='utf-8'))
stages = json.loads((OUTPUT / 'process-data.json').read_text(encoding='utf-8'))

def add_html(soup, target, html):
    fragment = BeautifulSoup(html, 'html.parser')
    for item in list(fragment.contents):
        target.append(item)

def group_for(name):
    if name.startswith('en/'):
        return 'en'
    if name == 'index.html' or name in ['zh/index.html']:
        return 'home'
    parts = name.split('/')
    return parts[1] if len(parts) > 2 and parts[1] in ['about', 'strategies', 'philosophy', 'responsibility', 'contact', 'legal'] else 'articles'

def local_name(name):
    return 'index.html' if name == 'index.html' else name.replace('/index.html', '').replace('/', '-') + '.html'

def route_url(name):
    return '/' if name == 'index.html' else '/' + name.removesuffix('index.html')

route_map = {route_url(name): local_name(name) for name in paths}
asset_set = set()

def copy_asset(url):
    relative = url.lstrip('/')
    if relative in asset_set: return
    source = OUTPUT / relative
    if not source.exists():
        source = RELEASE / relative
        if not source.exists():
            raise RuntimeError(f'Missing referenced asset: {url}')
        destination = OUTPUT / relative
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, destination)
    asset_set.add(relative)

for name, soup in pages.items():
    if not soup.select_one('#root'):
        continue
    zh = not soup.html.get('lang', '').startswith('en')
    # Remove the whole-app hydration bundle; existing HTML remains the source of page content.
    for script in soup.select('script[src]'):
        script.decompose()
    for link in list(soup.select('link[rel]')):
        rel = link.get('rel', [])
        if 'stylesheet' in rel or 'prefetch' in rel or 'modulepreload' in rel or ('preload' in rel and link.get('as') == 'image'):
            link.decompose()
    css_link = soup.new_tag('link', rel='stylesheet', href=manifest['css'])
    soup.head.append(css_link)
    script = soup.new_tag('script', type='module', src=manifest['entry'])
    soup.body.append(script)
    # Theme and return-to-top are lightweight shared controls.
    controls = soup.select_one('#main-navigation') or soup.select_one('.header .wrap')
    if controls:
        button = soup.new_tag('button', type='button', attrs={'class': 'hf-theme-toggle', 'data-theme-toggle': '', 'aria-pressed': 'false', 'aria-label': '切换深浅色模式' if zh else 'Toggle light and dark mode'})
        button.string = '深色' if zh else 'Dark'
        controls.append(button)
    if not soup.select_one('.back-top'):
        add_html(soup, soup.body, '<a class="back-top" href="#top" hidden aria-label="' + ('返回顶部' if zh else 'Back to top') + '"><span aria-hidden="true">↑</span></a>')
    # Declarative video configuration is independent from page text and React.
    for host in soup.select('.hero-media,.views-film'):
        for video in host.select('video'): video.decompose()
        home = 'hero-media' in host.get('class', [])
        host['data-video-desktop'] = '/assets/video/hengfeng-desktop-loop-v4.mp4' if home else '/assets/video/views-originals-loop-v5.mp4'
        host['data-video-mobile'] = '/assets/video/hengfeng-mobile-loop-v4.mp4' if home else '/assets/video/views-originals-mobile-v5.mp4'
    # Match image sizes to the layout while retaining original large assets as fallbacks.
    for img in soup.select('img[src]'):
        image = img['src']
        data = manifest['images'].get(image)
        if data:
            img['srcset'] = ', '.join(f"{v['url']} {v['width']}w" for v in data['variants'])
            img['sizes'] = '(min-width: 1000px) 33vw, 100vw' if img.find_parent(class_='view-card') else '(min-width: 1500px) 1440px, 100vw'
            if 'hero-poster' in img.get('class', []):
                img['sizes'] = '100vw'
            img['width'], img['height'] = str(data['width']), str(data['height'])
        img['decoding'] = 'async'
        img['draggable'] = 'false'
    for source in soup.select('picture source[srcset]'):
        data = manifest['images'].get(source['srcset'])
        if data:
            source['srcset'] = ', '.join(f"{v['url']} {v['width']}w" for v in data['variants'])
            source['sizes'] = '100vw'
    primary = soup.select_one('.hero-poster,.culture-hero-background,.views-film-poster,.views-hero img')
    if primary:
        primary['loading'] = 'eager'; primary['fetchpriority'] = 'high'
        preload = soup.new_tag('link', rel='preload', attrs={'as': 'image', 'href': primary['src'], 'fetchpriority': 'high'})
        if primary.get('srcset'):
            preload['imagesrcset'], preload['imagesizes'] = primary['srcset'], primary['sizes']
        soup.head.append(preload)
    # Latest research comes from the published article list, not unreleased drafts.
    if soup.select_one('section.hero'):
        listing = pages.get(f"{'zh' if zh else 'en'}/views/index.html")
        cards = sorted(listing.select('.view-card'), key=lambda card: card.select_one('time').get('datetime', ''), reverse=True)[:3]
        section = soup.new_tag('section', attrs={'class': 'hf-latest', 'aria-labelledby': 'hf-latest-title'})
        add_html(soup, section, '<div class="hf-latest-heading"><h2 id="hf-latest-title">' + ('最新研究' if zh else 'Latest Research') + '</h2><a href="/' + ('zh' if zh else 'en') + '/views/">' + ('浏览全部观点' if zh else 'All perspectives') + '</a></div><div class="hf-latest-grid"></div>')
        for original in cards:
            card = deepcopy(original); card['class'] = ['hf-latest-card']
            for item in card.select('.view-image,.view-card-arrow'): item.decompose()
            section.select_one('.hf-latest-grid').append(card)
        soup.select_one('section.hero').insert_after(section)
    # All four process stages become HTML templates with a tiny tab controller.
    panel = soup.select_one('#investment-process-panel')
    if panel:
        locale = 'zh' if zh else 'en'
        original_summary = panel.select_one('.process-panel-summary').get_text(strip=True)
        assert original_summary == stages[locale][0]['summary'], 'Published process differs from local data; do not overwrite it'
        paths_by_page = {'macro': 'research/global-macro', 'quant': 'research/quantitative-equity', 'strategies': 'strategies', 'philosophy': 'philosophy'}
        for index, stage in enumerate(stages[locale]):
            clone = deepcopy(panel); clone['aria-labelledby'] = 'process-' + stage['id'] + '-button'
            clone.select_one('h3').string = stage['title']
            clone.select_one('.process-panel-summary').string = stage['summary']
            checks = clone.select_one('.process-checks'); checks.clear()
            for label, description in stage['checks']:
                row = soup.new_tag('div'); dt = soup.new_tag('dt'); dt.string = label; dd = soup.new_tag('dd'); dd.string = description
                row.extend([dt, dd]); checks.append(row)
            clone.select('.process-outcome p')[-1].string = stage['outcome']
            clone.select_one('.process-research-link')['href'] = '/' + locale + '/' + paths_by_page[stage['page']] + '/' + stage.get('anchor', '')
            for i, form in enumerate(clone.select('.research-field-form')):
                form['class'] = ['research-field-form'] + (['is-active'] if i == stage['mode'] else [])
            for tag in clone.select('[id]'):
                if tag is not clone: tag['id'] += f'-stage-{index}'
            # SVG definitions are namespaced per template to avoid duplicate IDs.
            for tag in clone.select('[fill]'):
                if tag['fill'].startswith('url(#'): tag['fill'] = tag['fill'].replace(')', f'-stage-{index})')
            template = soup.new_tag('template', id=f'hf-process-{index}'); template.append(clone); soup.body.append(template)
    # Reading aids preserve article copy and add stable matching anchors in both languages.
    article = soup.select_one('.views-detail,.research-article')
    if article:
        text = article.get_text(' ', strip=True)
        cjk = len(re.findall(r'[\u3400-\u9fff]', text)); english = len(re.findall(r'[A-Za-z]+', text))
        minutes = max(1, math.ceil(cjk / 350 + english / 200))
        heading = article.select_one('.views-heading,.article-heading')
        tools = soup.new_tag('div', attrs={'class': 'hf-reading-tools'})
        estimate = soup.new_tag('span'); estimate.string = f'预计阅读约 {minutes} 分钟' if zh else f'About {minutes} min read'; tools.append(estimate)
        button = soup.new_tag('button', type='button', attrs={'class': 'hf-print', 'data-print-report': ''}); button.string = '打印 / 保存 PDF' if zh else 'Print / Save PDF'; tools.append(button)
        details = soup.new_tag('details', attrs={'class': 'hf-toc'}); summary = soup.new_tag('summary'); summary.string = '文章目录与快速跳转' if zh else 'Contents and quick navigation'; details.append(summary)
        navigation = soup.new_tag('nav', attrs={'aria-label': '文章目录' if zh else 'Article contents'})
        for index, h2 in enumerate(article.select('h2')):
            if not h2.get('id'): h2['id'] = f'article-section-{index}'
            link = soup.new_tag('a', href='#' + h2['id']); link.string = h2.get_text(' ', strip=True); navigation.append(link)
        details.append(navigation); tools.append(details); heading.append(tools)
        progress = soup.new_tag('div', attrs={'class':'hf-reading-progress','role':'progressbar','aria-label':'阅读进度' if zh else 'Reading progress','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':'0'})
        progress.append(soup.new_tag('span', attrs={'data-reading-progress':''})); soup.body.append(progress)
        print_header = soup.new_tag('div', attrs={'class':'hf-print-header'}); print_header.string = 'HENGFENG CAPITAL · 恒峰资本'; article.insert(0, print_header)
    for link in soup.select('main a[href^="mailto:"]'):
        email = link['href'].split(':',1)[1].split('?',1)[0]
        button = soup.new_tag('button', type='button', attrs={'class':'hf-copy','data-copy-email':email,'aria-label':('复制邮箱 ' if zh else 'Copy email ') + email})
        button.string = '复制' if zh else 'Copy'; link.insert_after(button)
    if soup.select_one('[data-copy-email]'):
        status = soup.new_tag('p', attrs={'class':'hf-copy-status','data-copy-status':'','role':'status','aria-live':'polite'}); soup.select_one('main').append(status)
    soup.html['data-performance-version'] = 'local-review-20261204'

# One CJK subset per page group; same font file is reused by both legacy family aliases.
extra = '最新研究浏览全部观点预计阅读约分钟文章目录与快速跳转打印保存复制邮箱地址深浅色本地预览表单校验通过未发送任何信息正在提交暂时无法请稍后重试感谢您的关注已收到隐私说明关闭'
extra += ''.join(path.read_text(encoding='utf-8') for path in (ROOT/'performance/browser').glob('*.js'))
groups = {}
for name, soup in pages.items(): groups.setdefault(group_for(name), set()).update(''.join(soup.find_all(string=True)))
font_sizes = {}
for group, chars in groups.items():
    text = ''.join(chars) + extra + ''.join(chr(c) for c in range(32,127)) + '©→↑↓×·，。；：、！？“”‘’（）−'
    font = TTFont(ROOT / '.tools/fonts/noto-serif-sc.font')
    missing = {ord(c) for c in text if '\u3400' <= c <= '\u9fff'} - font.getBestCmap().keys()
    assert not missing, f'Missing CJK glyphs: {missing}'
    options = subset.Options(); options.flavor = 'woff2'; options.recalc_timestamp = False
    worker = subset.Subsetter(options=options); worker.populate(text=text); worker.subset(font); font.flavor = 'woff2'
    temp = OUTPUT / f'assets/fonts/hf-serif-{group}.woff2'; font.save(temp)
    content = temp.read_bytes(); filename = f'hf-serif-{group}-{hashlib.sha256(content).hexdigest()[:8]}.woff2'; temp.replace(temp.with_name(filename))
    font_sizes[group] = {'file':filename,'bytes':len(content)}

# Convert the sole TTF face to WOFF2 without changing its family or metrics.
prata = TTFont(RELEASE / 'assets/fonts/prata-regular.ttf'); prata.flavor = 'woff2'
prata_path = OUTPUT / 'assets/fonts/hf-prata.woff2'; prata.save(prata_path)
asset_set.add('assets/fonts/hf-prata.woff2')
copy_asset('/assets/fonts/cormorant-garamond.woff2')
runtime = (OUTPUT / 'preview-runtime.js').read_text(encoding='utf-8')
css = (OUTPUT / manifest['css'].lstrip('/')).read_text(encoding='utf-8')

for name, soup in pages.items():
    group = group_for(name); font_url = '/assets/fonts/' + font_sizes[group]['file']
    font_css = ''.join('@font-face{font-family:"'+family+'";font-style:normal;font-weight:400;font-display:swap;src:url("'+font_url+'") format("woff2")}' for family in ['Noto Serif SC','Noto Serif SC Complete'])
    font_css += '@font-face{font-family:"Cormorant Garamond";font-weight:400;font-style:normal;font-display:swap;src:url("/assets/fonts/cormorant-garamond.woff2") format("woff2")}@font-face{font-family:Prata;font-weight:400;font-style:normal;font-display:swap;src:url("/assets/fonts/hf-prata.woff2") format("woff2")}'
    style = soup.new_tag('style', attrs={'data-subset-fonts':''}); style.string=font_css; soup.head.append(style)
    asset_set.add(font_url.lstrip('/'))
    # Collect images, source sets, videos and icon resources for an offline local preview.
    for element in soup.select('[src],[href],[srcset],[data-video-desktop]'):
        for attribute in ['src','href','data-video-desktop','data-video-mobile']:
            value=element.get(attribute,'')
            if value.startswith('/assets/') and not value.endswith('.js') and not value.endswith('.css'): copy_asset(value)
        for variant in element.get('srcset','').split(','):
            value=variant.strip().split(' ')[0]
            if value.startswith('/assets/'): copy_asset(value)
    for url in re.findall(r'url\(["\']?(/assets/[^)"\']+)',css): copy_asset(url)
    destination=OUTPUT/name; destination.parent.mkdir(parents=True,exist_ok=True); destination.write_text(str(soup),encoding='utf-8')
    preview=deepcopy(soup); preview.html['data-hf-preview']='true'
    for tag in preview.select('script[src]'): tag.decompose()
    for tag in preview.select('link[rel="stylesheet"]'): tag.decompose()
    base_style=preview.new_tag('style'); base_style.string=css; preview.head.append(base_style)
    preview_script=preview.new_tag('script'); preview_script.string=runtime; preview.body.append(preview_script)
    for a in preview.select('a[href]'):
        value=a['href']; path_value,sep,fragment=value.partition('#')
        if path_value in route_map:a['href']=route_map[path_value]+(sep+fragment if sep else '')
    # All local preview pages live at one directory level, so no server is required.
    content=str(preview).replace('"/assets/','"assets/').replace("'/assets/","'assets/")
    content=content.replace('url(/assets/','url(assets/')
    content=content.replace('href="/favicon.ico"','href="favicon.ico"')
    (PREVIEW/local_name(name)).write_text(content,encoding='utf-8')

for relative in asset_set:
    source=OUTPUT/relative
    if source.exists():
        target=PREVIEW/relative; target.parent.mkdir(parents=True,exist_ok=True); shutil.copyfile(source,target)
report={'pages':len(pages),'initialJsBytes':manifest['jsBytes'],'oldJsBytes':(RELEASE/'assets/index-BrXdjh-y.js').stat().st_size,'cssBefore':manifest['cssBefore'],'cssAfter':manifest['cssAfter'],'removedRules':manifest['removedRules'],'fonts':font_sizes,'previewDirectory':str(PREVIEW),'productionPublished':False}
shutil.copyfile(RELEASE/'favicon.ico',PREVIEW/'favicon.ico')
(ROOT/'performance/verification.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(report,ensure_ascii=False))
