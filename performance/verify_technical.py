"""Check content preservation and all assets before publishing the technical build."""
from pathlib import Path
import sys, json, subprocess, shutil

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / '.tools/python'))
from bs4 import BeautifulSoup

output = ROOT / '.local-data/technical-release'
release = ROOT.parent / 'hengfeng-capital-release-seo-20261112'
errors, pages = [], []
for path in output.rglob('*.html'):
    soup = BeautifulSoup(path.read_text(encoding='utf-8'), 'html.parser')
    if not soup.select_one('#root'):
        continue
    relative = path.relative_to(output).as_posix()
    original = BeautifulSoup(subprocess.check_output(['git', '-c', f'safe.directory={release.as_posix()}', '-C', str(release), 'show', f'f79e577:{relative}']).decode(), 'html.parser')
    for selector in ['main', 'header.header', 'footer.footer']:
        if soup.select_one(selector).get_text(' ', strip=True) != original.select_one(selector).get_text(' ', strip=True):
            errors.append(f'{relative}: published text changed in {selector}')
    for selector in ['title', 'meta[name="description"]', 'link[rel="canonical"]', 'script[type="application/ld+json"]']:
        actual, expected = soup.select_one(selector), original.select_one(selector)
        if actual.attrs != expected.attrs or (actual.name not in ['link', 'meta'] and actual.get_text() != expected.get_text()):
            errors.append(f'{relative}: SEO changed {selector}')
    assert not soup.select_one('[data-theme-toggle],.hf-latest,.hf-toc,[data-copy-email]')
    assert soup.select_one('script[type="module"][src]')
    for tag in soup.select('[src],[href],[srcset]'):
        urls = [tag.get('src', ''), tag.get('href', '')]
        urls += [v.strip().split(' ')[0] for v in tag.get('srcset', '').split(',')]
        for url in urls:
            if url.startswith('/assets/') and not (output / url.lstrip('/')).is_file():
                errors.append(f'{relative}: missing asset {url}')
    pages.append(relative)
manifest = json.loads((output / 'assets-manifest.json').read_text(encoding='utf-8'))
modules = [output / 'assets' / name for name in manifest['chunks']]
assets = [p for p in (output / 'assets').rglob('*') if p.is_file() and not (release / 'assets' / p.relative_to(output / 'assets')).exists()]
result = {'pages': sorted(pages), 'newAssets': [str(p.resolve()) for p in assets], 'allModuleBytes': sum(p.stat().st_size for p in modules), 'moduleCount': len(modules), 'errors': errors}
(ROOT / 'performance/technical-checks.json').write_text(json.dumps(result, indent=2, ensure_ascii=False), encoding='utf-8')
assert not errors, errors
staging = ROOT / '.local-data/technical-upload'
for path in assets + [output / relative for relative in pages]:
    target = staging / path.relative_to(output)
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(path, target)
print(json.dumps({'pages': len(pages), 'newAssets': len(assets), 'allModuleBytes': result['allModuleBytes'], 'moduleCount': len(modules), 'errors': errors, 'staging': str(staging)}, ensure_ascii=False))
