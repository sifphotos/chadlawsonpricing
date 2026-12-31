#!/usr/bin/env python3
"""Builds ../index.html. All package math comes from the rates below."""
P,A,LT,ED,G=300,25,750,40,150
m=lambda n:f"${n:,.0f}"
h=lambda n:f"{n:g} hrs"
MAIL="mailto:booking@chadlawson.info"
packs=[
 dict(id="solo",name="solo session.",hrs=1.5,a=0,lt=0,e=5,want=650,img="solo.jpg",peek=["solo.jpg","work-2.jpg","work-1.jpg"],
  crew="just me",best="1 to 2 models",blurb="camera-ready, one or two clear looks.",
  intro="the easiest way to work with me. a focused 1.5-hour session with just me behind the camera: no crew, no production build, just clean, polished images. think of it as a photo session, not a production day.",
  yes=["you're camera-ready, no warmup needed","one or two clear looks","1 to 2 models","a short, focused shot list"],
  no=["you need a crew or assistants","lots of looks or wardrobe changes","dramatic or complex lighting","a big shot list"]),
 dict(id="essentials",name="essentials.",hrs=3,a=1,lt=0,e=10,want=1400,img="essentials.jpg",peek=["cover-1.jpg","essentials.jpg","work-3.jpg"],
  crew="me + 1 assistant",best="1 to 3 models",blurb="clean concepts, short shot lists.",
  intro="high quality and cost-effective for simple, focused shoots. three hours with me and one assistant, ideal for clean concepts and short shot lists.",
  yes=["clean, professional visuals","a simple, efficient concept","1 to 3 models","minimal lighting changes"],
  no=["lots of hair and makeup changes","a complex or technical concept","several dramatic lighting setups","a large shot list"]),
 dict(id="elevated",name="elevated.",hrs=4,a=2,lt=0,e=10,want=1850,img="elevated.jpg",peek=["gallery-1.jpg","elevated.jpg","gallery-5.jpg"],
  crew="me + 2 assistants",best="1 to 4 models",blurb="more looks, smoother flow on set.",
  intro="more time and a smoother flow on set. four hours with me and two assistants, for polished concepts, moderate shot lists, and more looks without going full production.",
  yes=["you need more than 3 hours","a clean concept with more refinement","1 to 4 models","smoother pacing, fewer bottlenecks"],
  no=["advanced, highly technical lighting builds","multiple locations or backdrops","a campaign-level, complex shoot"]),
 dict(id="full-production",name="full production.",hrs=8,a=2,lt=1,e=10,want=4000,img="full-production.jpg",peek=["cover-4.jpg","full-production.jpg","work-4.jpg"],
  crew="me + 2 assistants + lighting tech",best="multiple setups",blurb="campaign-level, a full day.",
  intro="full-scale production for complex concepts and big shot lists. a full 8-hour day with me, two assistants, and a dedicated lighting tech, built for campaign-level content.",
  yes=["a full day with multiple glam + wardrobe changes","several lighting setups or set changes","a large, detailed shot list","maximum control on set"],
  no=["the shoot fits in half a day","you don't need lighting management","no need for full production support"]),
]
for p in packs:
    base=p["hrs"]*P+p["a"]*(p["hrs"]+1)*A+p["lt"]*LT
    p["pro"]=base+p["e"]*ED; p["gal"]=base+p["hrs"]*G; p["both"]=p["pro"]+p["hrs"]*G; p["xh"]=P+p["a"]*A
    assert p["pro"]==p["want"],p["id"]

li=lambda xs:"".join(f"<li>{x}</li>" for x in xs)
led=lambda rows:'<ul class="ledger">'+"".join(f'<li{" class=total" if len(r)>3 else ""}><span>{r[0]}{f"<small>{r[1]}</small>" if r[1] else ""}</span><b>{r[2]}</b></li>' for r in rows)+"</ul>"

def item(num,idv,name,blurb,right,inner,peek=""):
    pk='<span class="peek" aria-hidden="true">'+"".join(f'<img src="img/{x}" alt="" loading="lazy">' for x in peek)+"</span>" if peek else ""
    n=f'<span class="num">{num}</span>' if num else ""
    b=f'<span class="blurb">{blurb}</span>' if blurb else ""
    r=f'<span class="price">{right}</span>' if right else ""
    return f'''<div class="item" id="{idv}"><h3><button class="row" aria-expanded="false" aria-controls="{idv}-p">{n}<span class="name">{name}</span>{b}{r}<span class="sign" aria-hidden="true">+</span>{pk}</button></h3><div class="panel" id="{idv}-p"><div>{inner}</div></div></div>'''

def pack(i,p):
    rows=[("photographer",f'{h(p["hrs"])} × $300',m(p["hrs"]*P))]
    if p["a"]: rows.append(("photo assistant" if p["a"]==1 else "photo assistants (2)",f'{p["a"]} × {h(p["hrs"]+1)} × $25. includes setup',m(p["a"]*(p["hrs"]+1)*A)))
    if p["lt"]: rows.append(("lighting technician","flat rate for the day",m(LT)))
    rows.append(("pro edits",f'{p["e"]} images × $40. suggested, change anytime',m(p["e"]*ED)))
    if p["a"]: rows.append(("digi cam bts photos + 4k bts footage","shot by your assistant, on your drive at wrap","included"))
    rows.append(("30 min prep time","in my studio","included"))
    rows.append(("package total","",m(p["pro"]),1))
    short=p["name"].rstrip(".")
    inner=f'''<div class="inner"><div class="col-a"><img class="shot" src="img/{p["img"]}" alt="{short} example" loading="lazy">
<a class="cta" href="{MAIL}?subject=Booking%20inquiry%3A%20{short.replace(" ","%20")}">book {short} <span aria-hidden="true">→</span></a></div>
<div class="col-b"><p class="intro">{p["intro"]}</p>
<h4>where every dollar goes</h4>{led(rows)}
<h4>choose how your photos come back</h4>
<div class="opts"><div><b>{m(p["pro"])}</b><span>pro edits<small>{p["e"]} fully retouched images</small></span></div><div><b>{m(p["gal"])}</b><span>full gallery<small>instead of the edits</small></span></div><div><b>{m(p["both"])}</b><span>both<small>edits + full gallery</small></span></div></div>
<div class="two"><div><h4>this is for you if</h4><ul class="plain">{li(p["yes"])}</ul></div><div><h4>look elsewhere if</h4><ul class="plain no">{li(p["no"])}</ul></div></div>
<h4>make it yours</h4><p class="small">add an hour for <b>+{m(p["xh"])}</b> (+$150 more with the gallery). add or remove pro edits at <b>$40 each</b>. rush editing is available, priced by how many images and how detailed.</p></div></div>'''
    return item(f"0{i}",p["id"],p["name"],f'{h(p["hrs"])}. {p["crew"]}.<em>{p["blurb"]}</em>',m(p["pro"]),inner,p["peek"])
packs_html="".join(pack(i+1,p) for i,p in enumerate(packs))

def crow(label,sub,vals,strong=False):
    return f'<tr{" class=strong" if strong else ""}><th scope="row">{label}{f"<small>{sub}</small>" if sub else ""}</th>'+"".join(f"<td>{v}</td>" for v in vals)+"</tr>"
cmp_html='<table class="cmp"><thead><tr><td></td>'+"".join(f'<th scope="col">{n}</th>' for n in("solo","essentials","elevated","full")) +"</tr></thead><tbody>"+\
 crow("shoot time","",[h(p["hrs"]) for p in packs])+\
 crow("team","",["just me","+ 1 assistant","+ 2 assistants","+ 2 assistants + lighting tech"])+\
 crow("best for","",[p["best"] for p in packs])+\
 crow("pro edits","suggested starting point",[p["e"] for p in packs])+\
 crow("with pro edits","the package as listed",[m(p["pro"]) for p in packs],1)+\
 crow("with full gallery","instead of pro edits",[m(p["gal"]) for p in packs],1)+\
 crow("with both","pro edits + full gallery",[m(p["both"]) for p in packs],1)+\
 crow("each extra hour","me + the package team",["+"+m(p["xh"]) for p in packs])+\
 crow("+ gallery hour","only if you chose the gallery",["+$150"]*4)+"</tbody></table>"

yn=[("quick preset color grade on every image, or kept natural",1,0),("detailed color + lighting correction, graded to your shoot's mood",0,1),("blemish touch-up: bumps, breakouts, small marks",1,1),("every keeper from the shoot, no picking",1,0),("detailed skin retouching",0,1),("background cleanup: scuffed cyc wall, seams, dirty backdrop",0,1),("stray hair removal",0,1),("wardrobe fixes: wrinkles, lint, tags, fit",0,1),("body shaping or slimming",0,1)]
yc=lambda v:'<td class="y">yes</td>' if v else '<td class="n">no</td>'
yn_html='<table class="yn"><thead><tr><th scope="col">what you get</th><th scope="col">full gallery</th><th scope="col">pro edits</th></tr></thead><tbody>'+"".join(f'<tr><th scope="row">{a}</th>{yc(b)}{yc(c)}</tr>' for a,b,c in yn)+"</tbody></table>"

faqs=[("what usage rights are included?","basic usage: social media, your website, press, and digital promo. merch, billboards, book covers, album or single art, stock, and resale are licensed separately after a quick consult."),
("how do i choose my pro edits?",'you\'ll get a watermarked proofing gallery 1 to 2 business days after the shoot. favorite your picks and email them to <a href="mailto:proofs@chadlawson.info">proofs@chadlawson.info</a>. edits take 7 to 10 business days from there.'),
("can i get the RAW files?","yes. $10 per file, or $1,000 flat for every JPEG and RAW from the session, handed to you on a flash drive at the end of the day."),
("is creative direction included?","every shoot includes a pre-production call. full creative direction (moodboard, creative deck, shot list, call sheet) is an add-on, quoted per project."),
("do you have hair and makeup?",'i can refer MUAs and hairstylists i trust for both skill and punctuality. see who i work with on <a href="https://thelist.chadlawson.photos">the list</a>.'),
("what about the bts footage?","shoots of 3 hours or more with a photo assistant include digi cam bts photos and unedited 4k bts footage, since your assistant is the one capturing it. the solo session has no assistant, so no bts. footage goes onto your hard drive on the spot at wrap. it isn't sent electronically or held after the shoot.")]
faq_html="".join(item("",f"faq-{i+1}",q,"","",f'<p class="ans">{a}</p>') for i,(q,a) in enumerate(faqs))

steps=[("inquire.","email me your date, idea, and which package (or custom build) you're leaning toward."),("quote.","you get a clear, itemized quote. adjust anything until it fits."),("lock it in.","sign the contract and pay the 50% non-refundable retainer. until then, dates are first come, first served."),("pre-pro call.","we lock in vision, wardrobe, and the shot list."),("shoot day.","the remaining 50% is due day-of. we shoot, you review live, and if bts is included, it goes on your drive."),("proofing gallery.","your watermarked gallery lands 1 to 2 business days after the shoot."),("final images.","pro edits in 7 to 10 business days from your picks. full gallery on the same timeline.")]
steps_html="".join(f'<li><span class="num">0{i+1}</span><b class="name">{a}</b><p>{b}</p></li>' for i,(a,b) in enumerate(steps))
menu=[("time + team",[("photographer","1.5 hr minimum","$300 / hr"),("photo assistant","shoot time + 1 hr","$25 / hr"),("lighting technician","per shoot day","$750 flat"),("digital tech, set design, creative direction","per project","quoted")]),
("photos",[("pro edit","full retouch","$40 each"),("ecom edit","light edit + background cleanup + light wrinkle removal","$25 each"),("ecom gallery add-on","every good photo, light edit, ecom shoots only","$75 / shoot hr"),("full gallery, light retouch","every keeper","$150 / shoot hr"),("single RAW or high-res file","unedited","$10 each"),("full session, every JPEG + RAW","flash drive at wrap","$1,000 flat")]),
("speed, space + extras",[("rush editing","by image count + detail, just ask","varies"),("3,000 sq ft production studio","glam room + client lounge","$100 / hr"),("hard drive for bts footage","if you don't bring one","$105"),("short video, extended usage","after a quick call","quoted")])]
menu_html="".join(f"<div><h4>{t}</h4>{led(r)}</div>" for t,r in menu)
strip=lambda pre,n,alt:'<div class="strip" tabindex="0" role="group" aria-label="'+alt+'">'+"".join(f'<img src="img/{pre}-{i}.jpg" alt="{alt}" loading="lazy">' for i in range(1,n+1))+"</div>"
step=lambda k,label,sub,d:f'<div class="field"><span>{label}<small>{sub}</small></span><div class="step"><button type="button" data-k="{k}" data-d="-{d}" aria-label="less: {label}">−</button><output id="o-{k}"></output><button type="button" data-k="{k}" data-d="{d}" aria-label="more: {label}">+</button></div></div>'
tog=lambda k,label,sub:f'<div class="field"><span>{label}<small>{sub}</small></span><button type="button" class="tog" data-t="{k}" aria-pressed="false">add</button></div>'

T=open("template.html").read()
import glob
ctx=dict(PACKS=packs_html,CMP=cmp_html,YN=yn_html,FAQ=faq_html,STEPS=steps_html,MENU=menu_html,
 FLAWLESS=strip("flawless",len(glob.glob("../img/flawless-*.jpg")),"flawless finish examples"),NATURAL=strip("natural",len(glob.glob("../img/natural-*.jpg")),"natural finish examples"),
 GALLERY=strip("gallery",5,"light retouch examples, shot on location"),
 FIELDS=step("hrs","shoot time","1.5 hr minimum, half-hour steps",0.5)+step("ast","photo assistants","shoot time + 1 hr each. 1.5 hr sessions are solo",1)+tog("lt","lighting technician","$750 flat for the day")+step("ed","pro edits","$40 each, never a minimum",1)+tog("gal","full gallery","$150 per shoot hour")+tog("st","production studio","3,000 sq ft, $100 / hr")+tog("raw","every JPEG + RAW","flash drive at wrap, $1,000 flat"))
ctx.update(GCSS=open("guide.css").read(),GUIDE=open("guide.html").read(),LJS=open("lead.js").read(),GJS=open("guide.js").read())
for k,v in ctx.items(): T=T.replace("{{"+k+"}}",v)
assert "{{" not in T and "\u2014" not in T
open("../index.html","w").write(T); print(len(T))
