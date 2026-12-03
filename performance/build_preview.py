"""Build a local, offline review from the last published HTML, without rebuilding unpublished copy."""
from pathlib import Path
from bs4 import BeautifulSoup
from copy import deepcopy
import subprocess, json, hashlib, re, shutil, math, sys

ROOT = Path(__file__).resolve().parents[1]
RELEASE = ROOT.parent / 'hengfeng-capital-release-seo-20261112'
TECHNICAL = '--technical-only' in sys.argv
OUTPUT = ROOT / '.local-data' / ('technical-release' if TECHNICAL else 'performance-candidate')
PREVIEW = ROOT / '.local-data' / 'technical-preview' if TECHNICAL else ROOT / 'performance-preview'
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
config = {'release': str(RELEASE), 'output': str(OUTPUT), 'css': str(RELEASE / 'assets/index-RUghSXzB.css'), 'classes': classes, 'images': images, 'technicalOnly': TECHNICAL}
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
    # Keep the original visual palette. Theme switching was removed after review.
    if not TECHNICAL and not soup.select_one('.back-top'):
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
    # Keep the homepage introduction uninterrupted and retain the existing research links.
    if not TECHNICAL and soup.select_one('section.hero'):
        listing = pages.get(f"{'zh' if zh else 'en'}/views/index.html")
        cards = sorted(listing.select('.view-card'), key=lambda card: card.select_one('time').get('datetime', ''), reverse=True)[:3]
        old = soup.select_one('#selected-research')
        section = soup.new_tag('section', id='selected-research', attrs={'class': 'hf-latest', 'aria-labelledby': 'hf-latest-title'})
        arrow = '<svg viewBox="0 0 32 16" aria-hidden="true" focusable="false"><path d="M0 8h29M23 2l6 6-6 6"/></svg>'
        add_html(soup, section, '<div class="wrap"><div class="hf-latest-heading"><div><p class="section-kicker eyebrow">RESEARCH &amp; PERSPECTIVES</p><h2 id="hf-latest-title">' + ('最新研究' if zh else 'Latest Research') + '</h2></div><a class="hf-latest-all" href="/' + ('zh' if zh else 'en') + '/views/">' + ('浏览全部观点' if zh else 'All perspectives') + arrow + '</a></div><div class="hf-latest-layout"><div class="hf-latest-feature"></div><div class="hf-latest-list"></div></div></div>')
        for index, original in enumerate(cards):
            card = soup.new_tag('article', attrs={'class': 'hf-latest-card' + (' hf-latest-card--feature' if index == 0 else '')})
            link = soup.new_tag('a', href=original.select_one('a')['href'], attrs={'class': 'hf-latest-link'})
            if index == 0:
                image = deepcopy(original.select_one('.view-image img'))
                image['sizes'] = '(min-width: 1100px) 52vw, (min-width: 760px) 55vw, 100vw'
                figure = soup.new_tag('figure', attrs={'class': 'hf-latest-image'}); figure.append(image); link.append(figure)
            copy = soup.new_tag('div', attrs={'class': 'hf-latest-copy'})
            meta = soup.new_tag('div', attrs={'class': 'hf-latest-meta'})
            category = soup.new_tag('span'); category.string = original.select_one('.eyebrow').get_text(strip=True)
            meta.extend([category, deepcopy(original.select_one('time'))]); copy.append(meta)
            title = deepcopy(original.select_one('h3')); copy.append(title)
            subtitle = original.select_one('.view-card-subtitle')
            if subtitle:
                line = deepcopy(subtitle); line['class'] = ['hf-latest-subtitle']; copy.append(line)
            summary = deepcopy(original.select_one('.view-summary')); summary['class'] = ['hf-latest-summary']; copy.append(summary)
            add_html(soup, copy, '<span class="hf-latest-read">' + ('阅读全文' if zh else 'Read perspective') + arrow + '</span>')
            link.append(copy); card.append(link)
            section.select_one('.hf-latest-feature' if index == 0 else '.hf-latest-list').append(card)
        if old:
            framework = soup.new_tag('div', attrs={'class': 'hf-research-paths'})
            label = soup.new_tag('p'); label.string = '研究专题与框架' if zh else 'Research themes & frameworks'; framework.append(label)
            navigation = soup.new_tag('nav', attrs={'aria-label': '研究专题与框架' if zh else 'Research themes and frameworks'})
            for entry in old.select('.research-entry'):
                link = soup.new_tag('a', href=entry['href']); link.string = entry.select_one('h3').get_text(' ', strip=True); navigation.append(link)
            framework.append(navigation); section.select_one('.wrap').append(framework); old.replace_with(section)
        else:
            soup.select_one('main').append(section)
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
    if article and not TECHNICAL:
        text = article.get_text(' ', strip=True)
        cjk = len(re.findall(r'[\u3400-\u9fff]', text)); english = len(re.findall(r'[A-Za-z]+', text))
        minutes = max(1, math.ceil(cjk / 350 + english / 200))
        heading = article.select_one('.views-heading,.article-heading')
        tools = soup.new_tag('div', attrs={'class': 'hf-reading-tools'})
        estimate = soup.new_tag('span'); estimate.string = f'预计阅读约 {minutes} 分钟' if zh else f'About {minutes} min read'; tools.append(estimate)
        button = soup.new_tag('button', type='button', attrs={'class': 'hf-print', 'data-print-report': ''}); button.string = '打印 / 保存 PDF' if zh else 'Print / Save PDF'; tools.append(button)
        toc_jump = soup.new_tag('a', href='#article-contents', attrs={'class': 'hf-toc-jump'})
        toc_jump.string = '文章目录' if zh else 'Contents'; tools.insert(0, toc_jump); heading.append(tools)
        aside = soup.new_tag('aside', id='article-contents', attrs={'class': 'hf-toc', 'aria-label': '文章目录' if zh else 'Article contents'})
        details = soup.new_tag('details', open='')
        summary = soup.new_tag('summary'); summary.string = '文章目录' if zh else 'On this page'; details.append(summary)
        navigation = soup.new_tag('nav', attrs={'aria-label': '章节跳转' if zh else 'Article sections'})
        contents = soup.new_tag('ol')
        body = article.select_one('.views-reading,.article-body')
        section_number = 0
        for index, h in enumerate(body.select('h2,h3')):
            if not h.get('id'): h['id'] = f'article-section-{index}'
            if h.name == 'h2': section_number += 1
            row = soup.new_tag('li', attrs={'class': 'hf-toc-subitem' if h.name == 'h3' else 'hf-toc-item'})
            link = soup.new_tag('a', href='#' + h['id'])
            marker = soup.new_tag('span', attrs={'class': 'hf-toc-number', 'aria-hidden': 'true'}); marker.string = f'{section_number:02d}' if h.name == 'h2' else '·'
            label = soup.new_tag('span'); label.string = h.get_text(' ', strip=True)
            link.extend([marker,label]); row.append(link); contents.append(row)
        navigation.append(contents); details.append(navigation); aside.append(details)
        layout = soup.new_tag('div', attrs={'class': 'hf-reading-layout'})
        body.insert_before(layout); layout.extend([aside, body.extract()])
        progress = soup.new_tag('div', attrs={'class':'hf-reading-progress','role':'progressbar','aria-label':'阅读进度' if zh else 'Reading progress','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':'0'})
        progress.append(soup.new_tag('span', attrs={'data-reading-progress':''})); soup.body.append(progress)
        print_header = soup.new_tag('div', attrs={'class':'hf-print-header'}); print_header.string = 'HENGFENG CAPITAL · 恒峰资本'; article.insert(0, print_header)
    for link in soup.select('main a[href^="mailto:"]') if not TECHNICAL else []:
        email = link['href'].split(':',1)[1].split('?',1)[0]
        control = soup.new_tag('span', attrs={'class': 'hf-email-control'})
        link.wrap(control)
        button = soup.new_tag('button', type='button', attrs={'class':'hf-copy','data-copy-email':email,'aria-label':('复制邮箱 ' if zh else 'Copy email ') + email,'title':'复制邮箱' if zh else 'Copy email'})
        add_html(soup, button, '<svg class="hf-copy-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/></svg><svg class="hf-copy-check" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m5 12 4 4L19 6"/></svg>')
        control.append(button)
        status = soup.new_tag('span', attrs={'class':'hf-copy-feedback','data-copy-status':'','role':'status','aria-live':'polite','aria-atomic':'true'}); control.append(status)
    soup.html['data-performance-version'] = 'technical-20261204' if TECHNICAL else 'local-review-20261204-r2'

# One CJK subset per page group; same font file is reused by both legacy family aliases.
extra = '最新研究浏览全部观点阅读全文研究专题与框架预计阅读约分钟文章目录章节跳转打印保存复制邮箱地址本地预览表单校验通过未发送任何信息正在提交暂时无法请稍后重试感谢您的关注已收到隐私说明关闭'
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
    content=content.replace('url(/assets/','url(assets/').replace(', /assets/', ', assets/')
    content=content.replace('href="/favicon.ico"','href="favicon.ico"')
    (PREVIEW/local_name(name)).write_text(content,encoding='utf-8')

for relative in asset_set:
    source=OUTPUT/relative
    if source.exists():
        target=PREVIEW/relative; target.parent.mkdir(parents=True,exist_ok=True); shutil.copyfile(source,target)
report={'pages':len(pages),'initialJsBytes':manifest['jsBytes'],'oldJsBytes':(RELEASE/'assets/index-BrXdjh-y.js').stat().st_size,'cssBefore':manifest['cssBefore'],'cssAfter':manifest['cssAfter'],'removedRules':manifest['removedRules'],'fonts':font_sizes,'previewDirectory':str(PREVIEW),'productionPublished':False}
shutil.copyfile(RELEASE/'favicon.ico',PREVIEW/'favicon.ico')
(ROOT/'performance'/('technical-verification.json' if TECHNICAL else 'verification.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(report,ensure_ascii=False))
