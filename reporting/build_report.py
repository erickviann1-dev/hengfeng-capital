"""Generate the Hengfeng research PDF sample and its reusable one-page style sheet."""
from pathlib import Path
from html import escape
from urllib.parse import urlparse
import json, re, sys

ROOT = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(ROOT / '.tools/python'), str(ROOT / '.tools/font-hotfix')]
from bs4 import BeautifulSoup, NavigableString
from PIL import Image
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, PageBreak, NextPageTemplate, Table, TableStyle, KeepTogether
from reportlab.platypus.tableofcontents import TableOfContents
from reportlab.lib.utils import ImageReader

CONFIG = json.loads((ROOT / 'reporting/template.json').read_text(encoding='utf-8'))
COLORS = {k: HexColor(v) for k, v in CONFIG['colors'].items()}
OUT = ROOT / 'design/research-pdf'
CACHE = ROOT / '.local-data/pdf-assets'
OUT.mkdir(parents=True, exist_ok=True)
CACHE.mkdir(parents=True, exist_ok=True)
W, H = A4
LEFT = CONFIG['margin_mm']['left'] * mm
RIGHT = W - CONFIG['margin_mm']['right'] * mm
CONTENT = RIGHT - LEFT
TOP = H - CONFIG['margin_mm']['top'] * mm
BOTTOM = CONFIG['margin_mm']['bottom'] * mm
SOURCE = ROOT / 'reporting/sample-article.html'
PAGE_URL = 'https://hengfengcap.com/zh/views/rmb-equity-repricing/'


def load_fonts():
    pdfmetrics.registerFont(TTFont('HFSerif', str(ROOT / '.tools/fonts/noto-serif-sc.font')))
    pdfmetrics.registerFont(TTFont('HFEnglish', str(ROOT / '.tools/fonts/cormorant-garamond.font')))
    for name, file in [('HFUI', 'msyh.ttc'), ('HFUIB', 'msyhbd.ttc')]:
        path = Path('C:/Windows/Fonts') / file
        if not path.is_file():
            raise FileNotFoundError(f'Required Chinese UI font: {path}')
        pdfmetrics.registerFont(TTFont(name, str(path), subfontIndex=0))
    pdfmetrics.registerFontFamily('HFSerif', normal='HFSerif', bold='HFUIB', italic='HFSerif', boldItalic='HFUIB')
    pdfmetrics.registerFontFamily('HFUI', normal='HFUI', bold='HFUIB', italic='HFUI', boldItalic='HFUIB')


def prepare_images():
    logo = CACHE / 'hengfeng-mark.png'
    photo = CACHE / 'rmb-cover.jpg'
    Image.open(ROOT / 'public/assets/logo-mark-header.webp').save(logo)
    Image.open(ROOT / 'public/assets/global-macro-port.webp').convert('RGB').save(photo, quality=94, subsampling=0)
    return logo, photo


def xml_text(tag):
    """Preserve article emphasis and links, without importing browser controls."""
    if isinstance(tag, NavigableString):
        return escape(str(tag))
    content = ''.join(xml_text(child) for child in tag.children)
    if tag.name in ['strong', 'b']:
        return '<b>' + content + '</b>'
    if tag.name == 'br':
        return '<br/>'
    if tag.name == 'a' and tag.get('href', '').startswith('https://'):
        return '<link href="' + escape(tag['href'], quote=True) + '" color="#756249">' + content + '</link>'
    return content


def style(name, **kwargs):
    base = dict(fontName='HFSerif', fontSize=10.5, leading=18, textColor=COLORS['body'], wordWrap='CJK', spaceAfter=9, allowWidows=0, allowOrphans=0)
    base.update(kwargs)
    return ParagraphStyle(name, **base)


STYLES = {
    'body': style('Body', spaceAfter=7),
    'lead': style('Lead', fontSize=12.2, leading=22, textColor=COLORS['ink'], spaceAfter=22),
    'title': style('PageTitle', fontName='HFUIB', fontSize=22, leading=33, textColor=COLORS['ink'], spaceAfter=12),
    'section': style('Section', fontName='HFUIB', fontSize=13.2, leading=22, textColor=COLORS['ink'], spaceBefore=16, spaceAfter=11, keepWithNext=True),
    'label': style('Label', fontName='HFUI', fontSize=9, leading=15, textColor=COLORS['bronze'], spaceAfter=10),
    'meta': style('Metadata', fontName='HFUI', fontSize=8.8, leading=15, textColor=COLORS['muted'], spaceAfter=13),
    'note': style('Note', fontName='HFUI', fontSize=9, leading=16.5, textColor=COLORS['muted'], spaceAfter=12),
    'source': style('Source', fontName='HFUI', fontSize=9.6, leading=17, textColor=COLORS['ink'], spaceAfter=0),
}


def tracked(canvas, text, x, y, font, size, spacing=1.3, color=None):
    canvas.saveState()
    obj = canvas.beginText(x, y)
    obj.setFont(font, size)
    obj.setCharSpace(spacing)
    obj.setFillColor(color or COLORS['ink'])
    obj.textOut(text)
    canvas.drawText(obj)
    canvas.restoreState()


def paragraph_at(canvas, text, x, y_top, width, paragraph_style):
    p = Paragraph(text, paragraph_style)
    _, height = p.wrap(width, H)
    p.drawOn(canvas, x, y_top - height)
    return height


def photo_crop(canvas, path, x, y, width, height):
    with Image.open(path) as im:
        iw, ih = im.size
    scale = max(width / iw, height / ih)
    canvas.saveState()
    shape = canvas.beginPath()
    shape.rect(x, y, width, height)
    canvas.clipPath(shape, stroke=0, fill=0)
    canvas.drawImage(str(path), x + (width - iw * scale) / 2, y + (height - ih * scale) / 2, width=iw * scale, height=ih * scale)
    canvas.restoreState()


class ResearchDoc(BaseDocTemplate):
    def afterFlowable(self, flowable):
        key = getattr(flowable, 'hf_key', None)
        if key:
            title = flowable.hf_title
            self.canv.bookmarkPage(key)
            self.canv.addOutlineEntry(title, key, level=0)
            if getattr(flowable, 'hf_contents', True):
                self.notify('TOCEntry', (0, title, self.page, key))


def keyed(text, key, title=None, contents=True, paragraph_style=None):
    p = Paragraph(text, paragraph_style or STYLES['section'])
    p.hf_key, p.hf_title, p.hf_contents = key, title or re.sub('<[^>]+>', '', text), contents
    return p


def draw_brand(canvas, logo, y, compact=False):
    width = 34 if compact else 45
    height = width * 478 / 1160
    canvas.drawImage(str(logo), LEFT, y - 3, width=width, height=height, mask='auto')
    x = LEFT + width + (12 if compact else 16)
    tracked(canvas, 'HENGFENG CAPITAL', x, y + (6 if compact else 7), 'Helvetica-Bold', 8.7 if compact else 11.2, 1.05 if compact else 1.2)
    canvas.setFont('HFUI', 7 if compact else 8.5)
    canvas.setFillColor(COLORS['muted'])
    canvas.drawString(x, y - 7, '恒峰资本')


def build_sample():
    soup = BeautifulSoup(SOURCE.read_text(encoding='utf-8'), 'html.parser')
    article = soup.select_one('.views-detail')
    title = article.select_one('h1').get_text(' ', strip=True)
    date = article.select_one('time').get_text(' ', strip=True)
    category = article.select_one('.views-heading>.eyebrow').get_text(strip=True)
    body = article.select_one('.views-reading')
    thesis = body.select_one('.views-thesis p')
    sections = body.select('.views-article-section')
    logo, photo = prepare_images()

    def cover(canvas, doc):
        canvas.saveState()
        canvas.setTitle(title + ' | 恒峰资本研究报告版式样稿')
        canvas.setAuthor('恒峰资本 HENGFENG CAPITAL')
        canvas.setSubject('研究报告版式样稿 V1；正文沿用2026年11月9日官网文章')
        canvas.setFillColor(COLORS['paper'])
        canvas.rect(0, 0, W, H, fill=1, stroke=0)
        canvas.bookmarkPage('cover')
        canvas.addOutlineEntry('封面', 'cover', level=0)
        draw_brand(canvas, logo, H - 65)
        canvas.setStrokeColor(COLORS['line'])
        canvas.setLineWidth(.55)
        canvas.roundRect(RIGHT - 89, H - 72, 89, 22, 0, stroke=1, fill=0)
        canvas.setFont('HFUI', 8)
        canvas.setFillColor(COLORS['bronze'])
        canvas.drawCentredString(RIGHT - 44.5, H - 65, CONFIG['sample_label'])
        tracked(canvas, 'RESEARCH PERSPECTIVES', LEFT, 697, 'Helvetica', 9, 1.6, COLORS['bronze'])
        canvas.setStrokeColor(COLORS['bronze'])
        canvas.setLineWidth(1.15)
        canvas.line(LEFT, 677, LEFT + 30, 677)
        paragraph_at(canvas, '人民币升值、产业升级<br/>与权益市场的再定价', LEFT, 651, CONTENT, style('CoverTitle', fontName='HFUIB', fontSize=26, leading=40, textColor=COLORS['ink']))
        paragraph_at(canvas, 'Renminbi Appreciation, Industrial Upgrading<br/>and Equity Repricing', LEFT, 554, CONTENT, style('CoverEnglish', fontName='HFEnglish', fontSize=15.5, leading=20, textColor=COLORS['muted']))
        canvas.setFont('HFUI', 8.2)
        canvas.setFillColor(COLORS['muted'])
        canvas.drawString(LEFT, 484, '研究类别')
        canvas.drawString(LEFT + 180, 484, '原文发布日期')
        canvas.setFillColor(COLORS['ink'])
        canvas.setFont('HFUI', 10)
        canvas.drawString(LEFT, 463, '研究观点 · ' + category)
        canvas.drawString(LEFT + 180, 463, date)
        photo_crop(canvas, photo, LEFT, 205, CONTENT, 229)
        canvas.setFont('HFUI', 7.5)
        canvas.setFillColor(COLORS['muted'])
        canvas.drawString(LEFT, 189, '港口的集装箱和装卸吊机')
        canvas.setFont('HFSerif', 13.5)
        canvas.setFillColor(COLORS['ink'])
        canvas.drawString(LEFT, 125, '洞察周期，笃行致远')
        canvas.setFont('HFEnglish', 11.5)
        canvas.setFillColor(COLORS['muted'])
        canvas.drawString(LEFT, 104, 'Insight Through Cycles. Conviction for the Long Term.')
        canvas.setStrokeColor(COLORS['line'])
        canvas.setLineWidth(.5)
        canvas.line(LEFT, 76, RIGHT, 76)
        canvas.setFont('Helvetica', 8)
        canvas.drawString(LEFT, 58, 'hengfengcap.com')
        canvas.setFont('HFUI', 7.5)
        canvas.drawRightString(RIGHT, 58, '版式样稿 · 正文沿用官网原文')
        canvas.restoreState()

    def running(canvas, doc):
        canvas.saveState()
        draw_brand(canvas, logo, H - 48, compact=True)
        canvas.setFont('HFUI', 8)
        canvas.setFillColor(COLORS['muted'])
        canvas.drawRightString(RIGHT, H - 42, '研究观点  /  ' + category)
        canvas.setStrokeColor(COLORS['line'])
        canvas.setLineWidth(.45)
        canvas.line(LEFT, H - 76, RIGHT, H - 76)
        canvas.line(LEFT, 48, RIGHT, 48)
        canvas.setFont('HFUI', 7.2)
        canvas.drawString(LEFT, 33, '恒峰资本 · 研究观点  |  请参阅文末重要说明')
        canvas.setFillColor(COLORS['muted'])
        canvas.drawCentredString(W / 2 + 76, 33, '版式样稿 V1')
        canvas.setFillColor(COLORS['bronze'])
        canvas.setFont('Helvetica', 9)
        canvas.drawRightString(RIGHT, 32, f'{doc.page:02d}')
        canvas.restoreState()

    file = OUT / 'Hengfeng-Research-Sample-v1.pdf'
    doc = ResearchDoc(str(file), pagesize=A4, leftMargin=LEFT, rightMargin=W - RIGHT, topMargin=H - TOP, bottomMargin=BOTTOM, title=title, author='恒峰资本 HENGFENG CAPITAL', pageCompression=1, allowSplitting=1)
    cover_frame = Frame(LEFT, BOTTOM, CONTENT, TOP - BOTTOM, leftPadding=0, bottomPadding=0, rightPadding=0, topPadding=0, id='cover-frame')
    body_frame = Frame(LEFT, BOTTOM, CONTENT, TOP - BOTTOM, leftPadding=0, bottomPadding=0, rightPadding=0, topPadding=0, id='body-frame')
    doc.addPageTemplates([PageTemplate(id='Cover', frames=cover_frame, onPage=cover), PageTemplate(id='Report', frames=body_frame, onPage=running)])
    story = [Spacer(1, 1), NextPageTemplate('Report'), PageBreak()]
    story.append(keyed('阅读导览', 'overview', '核心判断与目录', False, STYLES['title']))
    story.append(Paragraph('RESEARCH OVERVIEW', STYLES['label']))
    panel = Table([[Paragraph('核心判断', STYLES['label'])], [Paragraph(xml_text(thesis), style('Thesis', fontSize=11, leading=20, textColor=COLORS['ink'], spaceAfter=0))]], colWidths=[CONTENT])
    panel.setStyle(TableStyle([('BACKGROUND', (0,0), (-1,-1), COLORS['paper']), ('LINEBEFORE', (0,0), (0,-1), 1.8, COLORS['bronze']), ('LEFTPADDING',(0,0),(-1,-1),17),('RIGHTPADDING',(0,0),(-1,-1),17),('TOPPADDING',(0,0),(-1,0),14),('BOTTOMPADDING',(0,0),(-1,0),0),('TOPPADDING',(0,1),(-1,1),0),('BOTTOMPADDING',(0,1),(-1,1),15)]))
    story.extend([panel, Spacer(1, 24), Paragraph('内容目录', style('ContentsLabel', fontName='HFUIB', fontSize=12, leading=20, textColor=COLORS['ink'], spaceAfter=7))])
    toc = TableOfContents()
    toc.levelStyles = [style('TOC', fontName='HFUI', fontSize=9.5, leading=15.3, textColor=COLORS['body'], leftIndent=0, firstLineIndent=0, rightIndent=16, spaceBefore=7, spaceAfter=0)]
    toc.dotsMinLevel = 0
    story.extend([toc, Spacer(1, 19), Paragraph('点击目录或左侧书签可跳转至相应章节。', STYLES['meta']), PageBreak()])
    story.extend([Paragraph('研究正文', STYLES['title']), Paragraph(xml_text(body.select_one('.views-lead')), STYLES['lead'])])
    opening = body.select_one('.views-opening')
    for para in opening.find_all('p', recursive=False):
        if 'views-lead' not in para.get('class', []):
            story.append(Paragraph(xml_text(para), STYLES['body']))
    for number, section in enumerate(sections, 1):
        heading = section.select_one('h2').get_text(' ', strip=True)
        story.append(keyed(f'<font color="#756249">{number:02d}</font>  ' + escape(heading), 'section-' + str(number), f'{number:02d}  ' + heading))
        for para in section.find_all('p', recursive=False):
            story.append(Paragraph(xml_text(para), STYLES['body']))
    story.append(PageBreak())
    story.append(keyed('资料来源与重要说明', 'sources', '资料来源与重要说明', True, STYLES['title']))
    story.append(Paragraph('原文列示的资料来源', STYLES['label']))
    source_rows = []
    for number, link in enumerate(body.select('.views-sources li a'), 1):
        domain = urlparse(link['href']).netloc
        text = '<link href="' + escape(link['href'], quote=True) + '">' + escape(link.get_text(' ', strip=True)) + '</link><br/><font size="8" color="#75736D">' + escape(domain) + '</font>'
        source_rows.append([Paragraph(f'{number:02d}', STYLES['label']), Paragraph(text, STYLES['source'])])
    source_table = Table(source_rows, colWidths=[29, CONTENT - 29], hAlign='LEFT')
    source_table.setStyle(TableStyle([('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),0),('RIGHTPADDING',(0,0),(-1,-1),0),('TOPPADDING',(0,0),(-1,-1),9),('BOTTOMPADDING',(0,0),(-1,-1),10),('LINEBELOW',(0,0),(-1,-1),.4,COLORS['line'])]))
    story.extend([source_table, Spacer(1,25), Paragraph('重要说明', STYLES['section']), Paragraph(xml_text(body.select_one('.views-disclosure')), STYLES['note']), Paragraph('投资涉及风险；过往表现、研究观点及模拟结果（如有）不代表未来表现。', STYLES['note']), Paragraph('本文件为 PDF 版式样稿，正文及数据来源沿用已发布文章，未作数据更新，仅供版式评审。', STYLES['note']), Spacer(1, 13), Paragraph('恒峰资本  HENGFENG CAPITAL', style('ContactBrand', fontName='HFUIB', fontSize=10, leading=18, textColor=COLORS['ink'], spaceAfter=7)), Paragraph('<link href="https://hengfengcap.com">hengfengcap.com</link>  ·  <link href="mailto:contact@hengfengcap.com">contact@hengfengcap.com</link>', STYLES['note']), Paragraph('<link href="' + PAGE_URL + '" color="#756249">阅读官网原文</link>', STYLES['note'])])
    doc.multiBuild(story)
    expected = [p.get_text(' ', strip=True) for p in body.select('p')]
    expected += [a.get_text(' ', strip=True) for a in body.select('.views-sources a')]
    (OUT / 'sample-content-check.json').write_text(json.dumps({'source':str(SOURCE),'sourceUrl':PAGE_URL,'title':title,'date':date,'sections':len(sections),'paragraphs':expected},ensure_ascii=False,indent=2),encoding='utf-8')
    return file


def build_guide():
    file = OUT / 'Hengfeng-Research-Style-v1.pdf'
    logo, _ = prepare_images()
    c = Canvas(str(file), pagesize=A4, pageCompression=1)
    c.setTitle('恒峰资本研究报告版式规范 V1')
    c.setAuthor('恒峰资本 HENGFENG CAPITAL')
    draw_brand(c, logo, H - 63)
    paragraph_at(c, '研究报告版式规范', LEFT, H - 115, CONTENT, STYLES['title'])
    tracked(c, 'DESIGN SYSTEM / V1', LEFT, H - 166, 'Helvetica', 9, 1.4, COLORS['bronze'])
    y = H - 202
    rows = [
        ('01', '页面与版心', 'A4 竖版，正文单栏。左右边距 22 mm，上边距 35 mm，下边距 23 mm。封面独立设计，正文保留固定页眉与页脚。'),
        ('02', '字体与层级', '封面标题 26 pt；章节标题 13.2 pt；正文 10.5 pt，行距 18 pt。标题用微软雅黑粗体，正文用思源宋体，英文衬线用 Cormorant Garamond。'),
        ('03', '固定结构', '封面 → 核心判断与目录 → 研究正文 → 资料来源与重要说明。目录、PDF 书签及来源链接可点击；页码从文档起始页顺序计算。'),
        ('04', '内容规则', '保留文章标题、原文发布日期、正文、重点标记和来源。封面注明研究类别；样稿清楚标注版本，不补写未经确认的分析师姓名或评级。'),
    ]
    for index, title, copy in rows:
        c.setStrokeColor(COLORS['line']); c.setLineWidth(.45); c.line(LEFT, y+5, RIGHT, y+5)
        c.setFont('Helvetica', 10); c.setFillColor(COLORS['bronze']); c.drawString(LEFT,y-17,index)
        paragraph_at(c, title, LEFT+34,y-3,CONTENT-34,style('GuideHeading'+index,fontName='HFUIB',fontSize=11,leading=19,textColor=COLORS['ink']))
        h = paragraph_at(c,copy,LEFT+34,y-30,CONTENT-34,style('GuideCopy'+index,fontName='HFUI',fontSize=9.6,leading=17))
        y -= h + 53
    c.setFont('HFUIB',11);c.setFillColor(COLORS['ink']);c.drawString(LEFT,y-10,'品牌用色')
    y -= 30
    palette=[('石墨灰','ink'),('正文灰','body'),('古铜色','bronze'),('暖白','paper')]
    block=(CONTENT-3*13)/4
    for i,(label,key) in enumerate(palette):
        x=LEFT+i*(block+13)
        c.setFillColor(COLORS[key]);c.rect(x,y-32,block,32,fill=1,stroke=0)
        c.setFont('HFUI',8.5);c.setFillColor(COLORS['ink']);c.drawString(x,y-49,label)
        c.setFont('Helvetica',8);c.setFillColor(COLORS['muted']);c.drawString(x,y-64,CONFIG['colors'][key].upper())
    paragraph_at(c,'替换文章、日期及封面配图后，继续沿用同一套纸张、文字层级、目录、页眉页脚与来源格式。',LEFT,120,CONTENT,STYLES['note'])
    c.setStrokeColor(COLORS['line']);c.line(LEFT,63,RIGHT,63)
    c.setFont('HFUI',7.5);c.setFillColor(COLORS['muted']);c.drawString(LEFT,45,'恒峰资本 · 机构研究报告格式');c.drawRightString(RIGHT,45,'2026年12月5日  /  V1')
    c.showPage();c.save()
    return file


if __name__ == '__main__':
    load_fonts()
    for file in [build_sample(), build_guide()]:
        print(json.dumps({'file':str(file),'bytes':file.stat().st_size},ensure_ascii=False))
