"""Check report content, embedded Chinese fonts, destinations, and page geometry."""
from pathlib import Path
import json, re
import fitz
from pypdf import PdfReader
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'design/research-pdf'


def compact(text):
    return re.sub(r'\s+', '', text)


def verify():
    sample = OUT / 'Hengfeng-Research-Sample-v1.pdf'
    doc = fitz.open(sample)
    expected = json.loads((OUT / 'sample-content-check.json').read_text(encoding='utf-8'))
    body = compact(''.join(page.get_text(clip=fitz.Rect(0, 88, page.rect.width, page.rect.height-55)) for page in doc))
    missing = [text for text in expected['paragraphs'] if compact(text) not in body]
    assert not missing, f'{len(missing)} original paragraphs missing'
    assert len(doc) == 9, f'Unexpected sample pagination: {len(doc)}'
    assert len(doc.get_toc()) == 13, 'Missing PDF bookmarks'
    assert len(doc[7].get_text()) > 800, 'Orphaned final body page'
    assert '资料来源与重要说明' in doc[8].get_text()
    assert '\ufffd' not in ''.join(p.get_text() for p in doc), 'Replacement characters in PDF'
    overflow = []
    for index, page in enumerate(doc):
        for block in page.get_text('dict')['blocks']:
            for line in block.get('lines', []):
                for span in line['spans']:
                    x0,y0,x1,y1 = span['bbox']
                    if x0 < -1 or y0 < -1 or x1 > page.rect.width+1 or y1 > page.rect.height+1:
                        overflow.append((index+1, span['text']))
    assert not overflow, f'Text outside page: {overflow}'
    reader = PdfReader(sample)
    destinations = []
    for annot_ref in reader.pages[1]['/Annots']:
        dest = annot_ref.get_object()['/Dest']
        page_number = reader.get_page_number(dest[0].get_object()) + 1
        assert 3 <= page_number <= 9
        destinations.append(page_number)
    assert len(destinations) == 22, 'Each TOC row needs a title and page-number destination'
    for font in doc[2].get_fonts():
        if font[1] == 'ttf':
            assert len(doc.extract_font(font[0])[3]) > 0, 'Unembedded font'
    external = [link['uri'] for page in doc for link in page.get_links() if link['kind'] == fitz.LINK_URI]
    assert len(external) == 8
    images = []
    for index, page in enumerate(doc):
        file = OUT / f'page-{index+1:02d}.png'
        page.get_pixmap(matrix=fitz.Matrix(1.3,1.3), alpha=False).save(file)
        im = Image.open(file).convert('RGB')
        im.thumbnail((350,495))
        images.append(im.copy())
    sheet = Image.new('RGB',(1146,3*537),(234,234,232))
    draw = ImageDraw.Draw(sheet)
    for index, im in enumerate(images):
        x,y = 16+(index%3)*382,12+(index//3)*537
        sheet.paste(im,(x,y))
        draw.text((x,y+500),f'{index+1:02d}',fill=(60,60,60))
    sheet.save(OUT/'contact-sheet.png')
    guide = fitz.open(OUT/'Hengfeng-Research-Style-v1.pdf')
    assert len(guide) == 1
    guide[0].get_pixmap(matrix=fitz.Matrix(1.3,1.3),alpha=False).save(OUT/'style-guide.png')
    result = {'samplePages':len(doc),'guidePages':len(guide),'originalParagraphsChecked':len(expected['paragraphs']),'missingParagraphs':len(missing),'sections':expected['sections'],'bookmarks':len(doc.get_toc()),'contentsLinkDestinations':destinations,'externalLinks':len(external),'textOutsidePage':len(overflow),'originalDate':expected['date'],'published':False}
    (OUT/'validation.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
    print(json.dumps(result,ensure_ascii=False))


if __name__ == '__main__':
    verify()
