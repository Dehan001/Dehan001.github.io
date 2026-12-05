"""Optional PDF refresh: python -m pip install reportlab pillow; python scripts/make-public-cv.py

Requires Node 20+, as the website does. Pages ships the verified PDF directly,
without Python, remote fonts, external services, or the private input CV.
"""
import json
import subprocess
from pathlib import Path
from xml.sax.saxutils import escape, quoteattr
from datetime import date
import reportlab
from PIL import Image, ImageDraw, ImageFont, features
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

ROOT=Path(__file__).resolve().parents[1]
data=json.loads(subprocess.check_output(["node","--input-type=module","-e",
    "import * as data from './data/portfolio.mjs';console.log(JSON.stringify(data));"],cwd=ROOT))
me,papers=data["person"],data["papers"]
out=ROOT/"site"/me["cvFile"]
fontdir=Path(reportlab.__file__).parent/"fonts"
for name,file in [("Vera","Vera.ttf"),("Vera-Bold","VeraBd.ttf"),("Vera-Italic","VeraIt.ttf")]:
    pdfmetrics.registerFont(TTFont(name,str(fontdir/file)))
pdfmetrics.registerFontFamily("Vera",normal="Vera",bold="Vera-Bold",italic="Vera-Italic",boldItalic="Vera-Bold")
pdfmetrics.registerFont(TTFont("NameUnicode",str(ROOT/"site/media/noto-serif-bengali.ttf")))
W,H=letter; L,R=49,49; WIDTH=W-L-R
navy="#132342"; body="#283951"; muted="#495974"; blue="#2549ba"; orange="#d75f27"; line="#d2dced"; white="#ffffff"
c=Canvas(str(out),pagesize=letter,pageCompression=1,invariant=True,lang="en-US")
c.setTitle(me["name"]+" | Academic CV");c.setAuthor(me["name"]);c.setSubject("Public academic curriculum vitae — "+me["reviewed"])
c.setCreator("Farhan Noor Dehan · Research portfolio")
def hexcolor(s): return colors.HexColor(s)
def label(x,y,t,size=8.3,color=blue,font="Vera-Bold"):
    c.setFont(font,size);c.setFillColor(hexcolor(color));c.drawString(x,H-y,t)
def rule(x,y,w,color=line,weight=.7):
    c.setStrokeColor(hexcolor(color));c.setLineWidth(weight);c.line(x,H-y,x+w,H-y)
def paragraph(markup,top,x=None,w=None,size=9.5,leading=13,color=body,font="Vera"):
    if x is None:x=L
    if w is None:w=WIDTH-(x-L)
    p=Paragraph(markup,ParagraphStyle("cv",fontName=font,fontSize=size,leading=leading,textColor=hexcolor(color),spaceBefore=0,spaceAfter=0,allowWidows=0,splitLongWords=True))
    _,h=p.wrap(w,1000);p.drawOn(c,x,H-top-h);return top+h
def textline(text,top,**kwargs):return paragraph(escape(text),top,**kwargs)
def link(url,txt):return '<link color="'+blue+'" href='+quoteattr(url)+'>'+escape(txt)+'</link>'
def section(name,y):
    rule(L,y,WIDTH);label(L,y+17,name.upper(),8.9);return y+24
def entry(item,y,width=WIDTH):
    years,title,org,desc=item;x=L+121
    yd=textline(years,y+1,x=L,w=110,size=8.4,leading=11.6,color=muted,font="Vera")
    yr=textline(title,y,x=x,w=width-121,size=10.2,leading=13,font="Vera-Bold",color=navy)
    yr=textline(org,yr+.5,x=x,w=width-121,size=9.0,leading=12,color=muted)
    if desc:yr=textline(desc,yr+1,x=x,w=width-121,size=9.2,leading=12.5)
    return max(yd,yr)+8
def skillsrow(k,v,y):
    textline(k,y,x=L,w=109,size=8.8,leading=12,font="Vera-Bold",color=navy)
    return textline(v,y,x=L+121,w=WIDTH-121,size=9.15,leading=12.2)+4
def frame(num,topic):
    c.bookmarkPage("p"+str(num));c.addOutlineEntry(topic,"p"+str(num),0)
    rule(L,40,WIDTH,navy,1.0);rule(L,40,44,orange,2.6)
    label(L,32,me["name"]+"  /  Academic CV",8.5,navy)
    c.setFont("Vera",8.4);c.setFillColor(hexcolor(muted));c.drawRightString(W-R,H-32,topic)
def end(num,last):
    if last>738:raise ValueError(f"Content on page {num} reaches {last:.1f} pt; split before the footer.")
    rule(L,748,WIDTH);label(L,763,"Updated "+date.fromisoformat(me["reviewed"]).strftime("%B %d, %Y").replace(" 0"," "),8,muted,"Vera")
    c.setFillColor(hexcolor(muted));c.setFont("Vera",8);c.drawRightString(W-R,H-763,f"{num} / 3");c.showPage()
def bangla(top):
    # RAQM shapes vowel signs/conjuncts. ActualText preserves a Unicode equivalent.
    if not features.check('raqm'):raise RuntimeError("Pillow with RAQM is required to render the Bangla name accurately.")
    t=me["bangla"];font=ImageFont.truetype(str(ROOT/"site/media/noto-serif-bengali.ttf"),74,layout_engine=ImageFont.Layout.RAQM)
    xy=font.getbbox(t,language='bn');im=Image.new("RGBA",(xy[2]-xy[0]+10,xy[3]-xy[1]+10),(255,255,255,0));dr=ImageDraw.Draw(im)
    dr.text((5-xy[0],5-xy[1]),t,font=font,language='bn',fill=blue)
    h=19;w=h*im.width/im.height
    c.addLiteral('/Artifact BMC');c.drawImage(ImageReader(im),L,H-top-h,width=w,height=h,mask='auto');c.addLiteral("EMC")
    # Isolate invisible search text; PDF text render mode otherwise persists into later paragraphs.
    c.saveState()
    c.addLiteral('/Span << /Lang (bn) /ActualText <FEFF'+t.encode('utf-16-be').hex().upper()+'> >> BDC')
    logical=c.beginText(L,H-top-h+2);logical.setFont("NameUnicode",13);logical.setTextRenderMode(3)
    logical.textOut(t);logical.setTextRenderMode(0);c.drawText(logical);c.addLiteral("EMC");c.restoreState()
    return top+h

frame(1,"Academic profile")
label(L,87,me["name"],30,navy,"Vera-Bold");y=bangla(99)
y=paragraph(escape(me["place"]+", USA")+" &nbsp; | &nbsp; "+link("mailto:"+me["email"],me["email"]),y+9,size=9.3,leading=13)
links=[('Portfolio',me['url']),*[(n,me['profiles'][n]) for n in ('Google Scholar','LinkedIn','GitHub','DBLP')]]
y=paragraph(' &nbsp; / &nbsp; '.join(link(u,n) for n,u in links),y+3,size=9.2,leading=12)+16
y=section("Research profile",y)
y=textline("I study how machine-learning models use structure and context: the density around a fitted protein sheet, or the words around a reference in mental-health discourse. My work spans cryo-EM and cryo-ET, clinical and social NLP, and low-resource Bangla NLP.",y,size=10,leading=14.2)+14
y=section("Education",y)
for item in data["education"]:y=entry(item,y)
y=section("Research & teaching",y+4)
for item in data["experience"]:y=entry(item,y)
end(1,y)

def paperrow(p,y):
    url=p.get("url") or "https://doi.org/"+p["doi"]
    if "doi" in p:url="https://doi.org/"+p["doi"]
    year=p.get("citeYear",p['date'][:4])
    y=paragraph(link(url,p["title"]),y,size=10.0,leading=13.15,font="Vera-Bold",color=navy)
    authors=[]
    for author in p["authors"]:
        token=escape(author)+('*' if author in p.get('equal',[]) else '')
        authors.append('<b>'+token+'</b>' if author==me['name'] else token)
    y=paragraph(', '.join(authors),y+1,size=8.8,leading=11.7,color=body)
    return textline(p['venue']+'  ·  '+year+'  ·  '+p['type'],y+.5,size=8.25,leading=10.9,color=muted)+8
def largeheading(name,y=62):
    return textline(name,y,size=21,leading=26,font="Vera-Bold",color=navy)+10
frame(2,"Research output")
y=largeheading("Peer-reviewed publications")
y=textline("Titles link to publisher or conference records.  * Equal contribution.",y,size=9,leading=12,color=muted)+14
for p in papers:
    if p.get("group")!="accepted" and p["type"]!="Preprint": y=paperrow(p,y)
end(2,y)
frame(3,"Preprints, presentations & service")
y=largeheading("Additional research output")
y=section("Accepted conference paper",y+2)
for p in papers:
    if p.get("group")=="accepted":y=paperrow(p,y)
y=textline("First author; accepted full paper, Multidisciplinary Track (paper 335). Oral presentation delivered virtually.",y-3,size=9.1,leading=12.3)+12
y=section("Preprint",y)
for p in papers:
    if p["type"]=="Preprint":y=paperrow(p,y)
y=textline("Posted December 2, 2026. Not peer reviewed.",y-3,size=9.1,leading=12.3)+12
y=section("Conference presentations",y)
for years,title,org,description in data["presentations"]:
    y=paragraph('<b>'+escape(title)+'</b> · '+escape(org),y,size=9.1,leading=12.3)
    y=textline(years+' — '+description,y+.5,size=8.7,leading=11.7,color=muted)+5
y=section("Honors & service",y+4)
for years,title,org,desc in data["distinctions"]:
    y=paragraph('<b>'+escape(title)+'</b> · '+escape(org),y,size=9.1,leading=12.3)
    y=textline(years+' — '+desc,y+.5,size=8.7,leading=11.7,color=muted)+5
y=section("Skills & languages",y+4)
for name,values in data["skillGroups"]:y=skillsrow(name,values,y)
end(3,y);c.save()
print("Built public CV:",out.name)
