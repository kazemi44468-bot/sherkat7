from pathlib import Path
import requests, re, html, os
from bs4 import BeautifulSoup, NavigableString, Tag
import arabic_reshaper
from bidi.algorithm import get_display
from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT, TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle, KeepTogether
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

BASE = "https://raw.githubusercontent.com/kazemi44468-bot/sherkat7/main/"
PAGES = [
 ("index.html","معرفی و مأموریت مرکز اشراف"),
 ("issue-system.html","نظام مسائل معاونت"),
 ("performance-plan.html","طرح جامع نظام اشراف عملکرد"),
 ("design-repository.html","ساختار و تعاملات معاونت"),
 ("data-banks-intro.html","معرفی و راهبری بانک‌های داده"),
 ("data-banks.html","فهرست و مدیریت بانک‌های داده"),
 ("workbooks-intro.html","معرفی بانک کاربرگ، صورتجلسه و فرم"),
 ("workbooks.html","بانک کاربرگ‌ها، صورتجلسه‌ها و فرم‌ها"),
 ("decision-support-system.html","نظام تصمیم‌سازی و پشتیبانی تصمیم"),
 ("executive-decision-needs.html","نیازسنجی تصمیم‌گیری معاون"),
 ("executive-dashboard-plan.html","طرح داشبورد مدیریتی معاون"),
 ("topic-followups.html","موضوعات پیگیری"),
 ("management-01.html","اداره ۰۱"),
 ("management-02.html","اداره ۰۲"),
 ("management-03.html","اداره ۰۳"),
 ("management-04.html","اداره ۰۴"),
 ("management-05.html","اداره ۰۵"),
 ("management-06.html","اداره ۰۶"),
 ("management-07.html","اداره ۰۷"),
 ("management-08.html","اداره ۰۸"),
]
OUT = Path("center-of-awareness-complete.pdf")
FONT_DIR = Path("assets/fonts")
FONT_DIR.mkdir(parents=True, exist_ok=True)
for fn in ["Vazirmatn-Regular.ttf","Vazirmatn-Bold.ttf"]:
    p = FONT_DIR / fn
    if not p.exists():
        u = BASE + "assets/fonts/" + fn
        r = requests.get(u, timeout=45); r.raise_for_status(); p.write_bytes(r.content)

pdfmetrics.registerFont(TTFont("Vazir", str(FONT_DIR/"Vazirmatn-Regular.ttf")))
pdfmetrics.registerFont(TTFont("Vazir-Bold", str(FONT_DIR/"Vazirmatn-Bold.ttf")))

def fa(s):
    s = re.sub(r"\s+", " ", str(s or "")).strip()
    if not s: return ""
    try: return get_display(arabic_reshaper.reshape(s))
    except Exception: return s

def plain(node):
    return re.sub(r"\s+", " ", node.get_text(" ", strip=True)).strip()

def fetch_page(filename):
    url = BASE + "pages/command-center/" + filename
    r = requests.get(url, timeout=60); r.raise_for_status()
    soup = BeautifulSoup(r.text, "html.parser")
    for x in soup.select("script,style,nav,header,footer,button,form,svg,noscript,template,.portal-page-nav,.sidebar,.mobile-nav,.overlay,.modal,.toast"):
        x.decompose()
    root = soup.find("main") or soup.body or soup
    title = plain(root.find("h1")) if root.find("h1") else plain(soup.title) or filename
    blocks = []
    def walk(node):
        if isinstance(node, NavigableString): return
        if not isinstance(node, Tag): return
        name = node.name.lower()
        if name in ("h1","h2","h3","h4","h5","h6"):
            t=plain(node)
            if t: blocks.append(("h"+name[1],t))
            return
        if name == "p":
            t=plain(node)
            if t: blocks.append(("p",t))
            return
        if name in ("ul","ol"):
            for li in node.find_all("li", recursive=False):
                t=plain(li)
                if t: blocks.append(("li",t))
            return
        if name == "table":
            rows=[]
            for tr in node.find_all("tr"):
                cells=[plain(c) for c in tr.find_all(["th","td"], recursive=False)]
                if any(cells): rows.append(cells)
            if rows: blocks.append(("table",rows))
            return
        if name in ("img","input","select","textarea","iframe"): return
        children=list(node.children)
        before=len(blocks)
        for ch in children: walk(ch)
        if len(blocks)==before and name in ("article","div","section","blockquote","dl"):
            t=plain(node)
            if t and len(t)>8: blocks.append(("p",t))
    walk(root)
    # Remove adjacent duplicates caused by repeated visual labels.
    compact=[]
    prev=None
    for b in blocks:
        key=(b[0],str(b[1])[:180])
        if key!=prev: compact.append(b)
        prev=key
    return title, compact

NAVY=colors.HexColor("#43584c")
GOLD=colors.HexColor("#ad9565")
INK=colors.HexColor("#303a34")
MUTED=colors.HexColor("#69746d")
LINE=colors.HexColor("#e1e5df")
PALE=colors.HexColor("#f6f7f3")

styles=getSampleStyleSheet()
cover_title=ParagraphStyle("CoverTitle",fontName="Vazir-Bold",fontSize=25,leading=38,textColor=NAVY,alignment=TA_CENTER,spaceAfter=12)
cover_sub=ParagraphStyle("CoverSub",fontName="Vazir",fontSize=12,leading=23,textColor=MUTED,alignment=TA_CENTER)
h1=ParagraphStyle("DocH1",fontName="Vazir-Bold",fontSize=17,leading=27,textColor=NAVY,alignment=TA_RIGHT,spaceBefore=4,spaceAfter=12)
h2=ParagraphStyle("DocH2",fontName="Vazir-Bold",fontSize=13,leading=21,textColor=NAVY,alignment=TA_RIGHT,spaceBefore=12,spaceAfter=6,keepWithNext=True)
h3=ParagraphStyle("DocH3",fontName="Vazir-Bold",fontSize=11,leading=18,textColor=GOLD,alignment=TA_RIGHT,spaceBefore=8,spaceAfter=4,keepWithNext=True)
body=ParagraphStyle("DocBody",fontName="Vazir",fontSize=9.2,leading=17,textColor=INK,alignment=TA_RIGHT,spaceAfter=5,wordWrap="RTL")
bullet=ParagraphStyle("DocBullet",parent=body,leftIndent=8,rightIndent=9,firstLineIndent=0,spaceAfter=3)
small=ParagraphStyle("Small",fontName="Vazir",fontSize=8.5,leading=15,textColor=MUTED,alignment=TA_RIGHT)
tocstyle=ParagraphStyle("TOC",fontName="Vazir",fontSize=10.5,leading=20,textColor=INK,alignment=TA_RIGHT)
story=[]
story += [Spacer(1,48*mm),Paragraph(fa("معاونت هفت | شرکت هفت"),cover_sub),Spacer(1,10*mm),
          Paragraph(fa("مجموعه یکپارچه صفحات مرکز اشراف، راهبری و بهبود عملکرد"),cover_title),
          Paragraph(fa("نسخه گردآوری‌شده از صفحات منتشرشده در مخزن اصلی"),cover_sub),
          Spacer(1,12*mm)]
coverbox=Table([[Paragraph(fa("۲۰ صفحه وب در یک سند پیوسته"),ParagraphStyle("coverbox",fontName="Vazir-Bold",fontSize=11,leading=20,textColor=NAVY,alignment=TA_CENTER))]],colWidths=[150*mm])
coverbox.setStyle(TableStyle([("BACKGROUND",(0,0),(-1,-1),PALE),("BOX",(0,0),(-1,-1),0.7,LINE),("ROUNDEDCORNERS",[8,8,8,8]),("TOPPADDING",(0,0),(-1,-1),12),("BOTTOMPADDING",(0,0),(-1,-1),12)]))
story += [coverbox,Spacer(1,40*mm),Paragraph(fa("ترتیب صفحات مطابق ساختار مرکز و گروه‌بندی موضوعی آن تنظیم شده است."),cover_sub),PageBreak()]
story += [Paragraph(fa("فهرست مطالب"),h1),Spacer(1,5*mm)]
pages_data=[]
for filename,label in PAGES:
    title, blocks=fetch_page(filename)
    pages_data.append((filename,label,title,blocks))
for i,(_,label,title,blocks) in enumerate(pages_data,1):
    story.append(Paragraph(fa(f"{i:02d}  |  {label}"),tocstyle))
story.append(PageBreak())

for i,(filename,label,title,blocks) in enumerate(pages_data,1):
    story.append(Paragraph(fa(f"{i:02d}  |  {label}"),h1))
    story.append(Paragraph(fa(title),ParagraphStyle("PageLead",fontName="Vazir-Bold",fontSize=10,leading=18,textColor=GOLD,alignment=TA_RIGHT,spaceAfter=10)))
    if not blocks:
        story.append(Paragraph(fa("محتوای متنی ایستا در فایل صفحه محدود است؛ داده‌های پویا ممکن است در زمان اجرا از مخزن محلی دریافت شوند."),body))
    for typ,val in blocks:
        if typ=="table":
            data=[]
            for row in val:
                data.append([Paragraph(fa(cell),small) for cell in row[::-1]])
            if data:
                widths=[(174*mm)/max(1,len(data[0]))]*len(data[0])
                tb=Table(data,colWidths=widths,repeatRows=1,hAlign="RIGHT")
                tb.setStyle(TableStyle([
                    ("BACKGROUND",(0,0),(-1,0),PALE),("TEXTCOLOR",(0,0),(-1,0),NAVY),
                    ("GRID",(0,0),(-1,-1),0.35,LINE),("VALIGN",(0,0),(-1,-1),"MIDDLE"),
                    ("LEFTPADDING",(0,0),(-1,-1),5),("RIGHTPADDING",(0,0),(-1,-1),5),
                    ("TOPPADDING",(0,0),(-1,-1),5),("BOTTOMPADDING",(0,0),(-1,-1),5)
                ]))
                story += [Spacer(1,3),tb,Spacer(1,6)]
        elif typ=="h2": story.append(Paragraph(fa(val),h2))
        elif typ in ("h3","h4","h5","h6"): story.append(Paragraph(fa(val),h3))
        elif typ=="li": story.append(Paragraph(fa("•  "+val),bullet))
        else: story.append(Paragraph(fa(val),body))
    if i<len(pages_data): story.append(PageBreak())

def decorate(canvas,doc):
    canvas.saveState()
    w,h=A4
    if doc.page>1:
        canvas.setStrokeColor(LINE); canvas.setLineWidth(.5)
        canvas.line(18*mm,h-13*mm,w-18*mm,h-13*mm)
        canvas.setFont("Vazir",7)
        canvas.setFillColor(MUTED)
        canvas.drawRightString(w-18*mm,h-10*mm,fa("مرکز اشراف، راهبری و بهبود عملکرد | معاونت هفت"))
        canvas.line(18*mm,13*mm,w-18*mm,13*mm)
        canvas.drawCentredString(w/2,8*mm,fa(f"صفحه {doc.page}"))
    canvas.restoreState()

doc=SimpleDocTemplate(str(OUT),pagesize=A4,rightMargin=18*mm,leftMargin=18*mm,topMargin=20*mm,bottomMargin=19*mm,title="مجموعه صفحات مرکز اشراف معاونت هفت",author="شرکت هفت")
doc.build(story,onFirstPage=decorate,onLaterPages=decorate)
print(f"created {OUT} ({OUT.stat().st_size} bytes), {len(pages_data)} pages included")
