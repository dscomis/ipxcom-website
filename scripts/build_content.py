#!/usr/bin/env python3
"""Generate the Engineering Library, Blog, FAQ, Privacy, Terms and 404 pages.

Source data: content/eng-library/docs.json (27 ENG-LIB-2026 papers with blog briefs and FAQs).
PDF/DOCX downloads live in client/public/library/ and images in client/public/media/library/.
Run:  python3 scripts/build_content.py   (requires pandoc)
"""
import html, json, os, re, subprocess
from urllib.parse import quote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, "client", "public")
SITE = "https://www.ipxcom.com"
DATE = "2026-12-06"
DATE_H = "December 6, 2026"
V = "content-20261208b"
docs = json.load(open(os.path.join(ROOT, "content", "eng-library", "docs.json")))
CATS = ["AI & Cyber Security", "SCADA & Monitoring", "Field Communications", "Inspection & Mapping",
        "Security & Site Awareness", "AI & Operational Data", "Systems Integration", "Local Workforce & Support", "Past Performance"]
SERVICE = {
    "AI & Cyber Security": ("/cyber/", "Explore AI cyber defense"),
    "AI & Operational Data": ("/cyber/", "Explore AI cyber defense"),
    "SCADA & Monitoring": ("/solutions/", "See recovery solutions"),
    "Field Communications": ("/vsat/", "See the VSAT network"),
    "Inspection & Mapping": ("/solutions/", "See recovery solutions"),
    "Security & Site Awareness": ("/cyber/", "Explore AI cyber defense"),
    "Systems Integration": ("/solutions/", "See recovery solutions"),
    "Local Workforce & Support": ("/infrastructure/", "Explore infrastructure recovery"),
    "Past Performance": ("/past-performance/", "See past performance"),
}
e = html.escape


def md2html(md):
    out = subprocess.run(["pandoc", "-f", "markdown-implicit_figures", "-t", "html5", "--wrap=none"], input=md,
                         capture_output=True, text=True, check=True).stdout
    return out


def fix_links(txt, d):
    pdf = f"/library/{d['slug']}.pdf"
    o = d["old_url"]
    for v in {o, o.replace(" ", "%20"), quote(o)}:
        txt = txt.replace(SITE + v, pdf).replace("(" + v + ")", "(" + pdf + ")")
    return txt


def body_md(md):
    md = re.sub(r"(?m)^([^\n-].*)\n(- )", r"\1\n\n\2", md)
    return re.sub(r"(?m)^# ", "## ", md)


def page(title, desc, path, main, extra_head="", og_image="/media/b00cf9633f-hero_23add95d_90fdb100.webp", robots="index,follow,max-image-preview:large", nav=None):
    url = SITE + path
    navs = [("/infrastructure/", "Recovery"), ("/vsat/", "VSAT Network"), ("/solutions/", "Solutions"), ("/telecom/", "Telecom"),
            ("/cyber/", "Cyber Security"), ("/library/", "Engineering Library"), ("/blog/", "Blog"), ("/past-performance/", "Past Performance")]
    nav_html = "".join(f'<a{" aria-current=\"page\"" if nav == h else ""} href="{h}">{t}</a>' for h, t in navs)
    nav_html = nav_html.replace('href="/infrastructure/">Recovery</a>', 'href="/infrastructure/">Recovery</a><a class="nav-power" href="/power/"><span aria-hidden="true">⚡</span> Power</a>', 1)
    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"/><meta content="width=device-width, initial-scale=1" name="viewport"/><title>{e(title)}</title><meta content="{e(desc)}" name="description"/><meta content="#0f1419" name="theme-color"/><meta content="website" property="og:type"/><meta content="IPXCOM" property="og:site_name"/><meta content="{e(title)}" property="og:title"/><meta content="{e(desc)}" property="og:description"/><meta content="{SITE}{og_image}" property="og:image"/><meta property="og:url" content="{url}"/><meta content="summary_large_image" name="twitter:card"/><meta content="{e(title)}" name="twitter:title"/><meta content="{e(desc)}" name="twitter:description"/><meta content="{SITE}{og_image}" name="twitter:image"/><link rel="canonical" href="{url}"/><meta name="robots" content="{robots}"/><link href="/favicon.svg" rel="icon"/><link href="https://fonts.googleapis.com" rel="preconnect"/><link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/><link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700;800;900&amp;family=Roboto:wght@400;500;700&amp;family=Fira+Code:wght@400;500&amp;display=swap" rel="stylesheet"/><link href="/styles.css?v=nav-power-20261208c" rel="stylesheet"/><link href="/update.css?v=homepage-8-slides-20261118" rel="stylesheet"/><link href="/content.css?v={V}" rel="stylesheet"/><script defer="" src="/site.js?v=f2c143fe661e"></script><script defer="" src="/i18n.js?v=fork-cyber-20261206d"></script>{extra_head}</head><body><a class="skip-link" href="#main">Skip to content</a><div class="topbar"><div class="shell"><span>FIELD ENGINEERING <b>·</b> SYSTEMS INTEGRATION <b>·</b> GLOBAL SUPPORT</span><div><a href="mailto:Sales@IPXCOM.COM">Sales@IPXCOM.COM</a><a href="tel:+17132999928">Call IPXCOM 713 299 9928</a></div></div></div><header class="site-header"><div class="shell header-inner"><a aria-label="IPXCOM Home" class="brand" href="/"><span class="brand-name">IPXCOM</span><span class="brand-caption">OPERATIONAL INFRASTRUCTURE</span></a><button aria-controls="main-nav" aria-expanded="false" aria-label="Open navigation" class="menu-toggle"><span></span><span></span><span></span></button><nav aria-label="Main navigation" id="main-nav">{nav_html}<a class="button" href="/contact/">Get in touch <span aria-hidden="true">→</span></a></nav></div></header><main id="main">{main}</main>{FOOTER}
</body></html>
"""


FOOTER = """<footer><div class="shell footer-main"><div><a class="brand" href="/"><span class="brand-name">IPXCOM</span><span class="brand-caption">OPERATIONAL INFRASTRUCTURE</span></a><p>Field technology and engineering integration for the infrastructure reliable operations depend on.</p><a href="mailto:Sales@IPXCOM.COM">Email Sales@IPXCOM.COM</a><br/><a href="tel:+17132999928">Call IPXCOM 713 299 9928</a></div><div><h3>Recovery platform</h3><a href="/solutions/">Eleven recovery solutions</a><a href="/cyber/">Cyber security &amp; AI defense</a><a href="/library/">Engineering library</a><a href="/blog/">Blog</a><a href="/faq/">FAQ</a><a href="/past-performance/">Past performance</a><a href="/contact/">Request an assessment</a></div><div><h3>IPXCOM</h3><a href="/about/">About the company</a><a href="/oil-gas/">Oil &amp; gas capabilities</a><a href="/privacy/">Privacy policy</a><a href="/terms/">Terms of use</a><p>2100 West Loop South, Suite 800<br/>Houston, Texas 77027</p></div></div><div class="shell footer-bottom"><span>© 2026 IPXCOM · Energy Infrastructure Recovery · <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></span><span>ASSESS → STABILIZE → REPAIR → RECONNECT → MONITOR → OPERATE</span></div></footer>"""

ORG = {"@type": "Organization", "@id": SITE + "/#organization", "name": "IPXCOM", "url": SITE + "/",
       "logo": SITE + "/media/logo_699bdf4a.png", "email": "Sales@IPXCOM.COM", "telephone": "+1-713-299-9928",
       "address": {"@type": "PostalAddress", "streetAddress": "2100 West Loop South, Suite 800", "addressLocality": "Houston",
                   "addressRegion": "TX", "postalCode": "77027", "addressCountry": "US"}}


def ld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False).replace("</", "<\\/") + "</script>"


def crumbs(items):
    return {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + u} for i, (n, u) in enumerate(items)]}


def write(path, txt):
    p = os.path.join(PUB, path.strip("/"), "index.html") if not path.endswith(".html") else os.path.join(PUB, path.strip("/"))
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w").write(txt)


def img(key):
    return f"/media/library/{key}.webp"


def intro(eyebrow, h1, lede):
    return f'<section class="page-intro shell"><div class="eyebrow"><span aria-hidden="true" class="signal"></span>{eyebrow}</div><h1>{h1}</h1><p class="lede">{lede}</p></section>'


# ---------------------------------------------------------------- library
def build_library():
    cards = []
    for d in docs:
        pdf, docx = f"/library/{d['slug']}.pdf", f"/library/{d['slug']}.docx"
        search = " ".join([d["title"], d["kicker"], d["category"], d["blog"]["meta"], d["id"]]).lower()
        cards.append(f'''<article class="document-card lib-card" data-category="{e(d['category'])}" data-search="{e(search)}"><a class="lib-thumb" href="/blog/{d['post']}/" tabindex="-1" aria-hidden="true"><img src="{img(d['cover'])}" alt="" loading="lazy" width="640" height="300"/></a><div class="doc-top"><span>{e(d['category'])}</span><span class="file-type">{d['id'][-3:]}</span></div><h2>{e(d['title'])}</h2><p>{e(d['blog']['meta'])}</p><div class="lib-actions"><a class="lib-primary" href="{pdf}" target="_blank" rel="noopener" aria-label="Download {e(d['title'])} PDF">PDF <span aria-hidden="true">↓</span></a><a href="{docx}" aria-label="Download {e(d['title'])} Word file">Word <span aria-hidden="true">↓</span></a><a href="/blog/{d['post']}/">Read the article <span aria-hidden="true">→</span></a></div></article>''')
    opts = "".join(f'<option value="{e(c)}">{e(c)}</option>' for c in CATS)
    main = intro("IPXCOM · ENGINEERING LIBRARY", 'The engineering<br/><span>behind the solutions.</span>',
                 "27 engineering papers on SCADA, fiber, satellite, LoRaWAN, drones, security and AI, updated for 2026. Download any paper as a PDF or Word file, or read the short version on the IPXCOM blog.") + \
        '<div class="shell contact-rail"><p>Talk to IPXCOM about your next practical step.</p><div><a href="tel:+17132999928">Call IPXCOM 713 299 9928 ↗</a><a href="mailto:Sales@IPXCOM.COM">Email Sales@IPXCOM.COM ↗</a></div></div>' + \
        f'''<section class="section shell library-section"><div class="library-toolbar"><label class="search-box"><span class="micro">SEARCH THE LIBRARY</span><input autocomplete="off" id="document-search" placeholder="Search SCADA, fiber, drones, AI…" type="search"/></label><label class="category-box"><span class="micro">FILTER BY DISCIPLINE</span><select id="document-category"><option value="">All disciplines</option>{opts}</select></label></div><div class="library-info"><p aria-live="polite" id="document-count">27 documents</p><button class="text-button" id="clear-filters" type="button">Reset filters <span aria-hidden="true">↺</span></button></div><div class="document-grid">{"".join(cards)}</div><p class="lib-note">December 2026 editions. Questions about a paper? See the <a href="/faq/">FAQ</a> or <a href="/contact/">contact IPXCOM</a>.</p></section>'''
    head = ld({"@context": "https://schema.org", "@graph": [ORG, crumbs([("Home", "/"), ("Engineering Library", "/library/")]),
              {"@type": "CollectionPage", "name": "IPXCOM Engineering Library", "url": SITE + "/library/",
               "hasPart": [{"@type": "TechArticle", "headline": d["title"], "url": SITE + f"/library/{d['slug']}.pdf", "identifier": d["id"]} for d in docs]}]})
    write("/library/", page("Engineering Library: SCADA, Fiber, VSAT, Drones & AI Papers | IPXCOM",
                            "27 free IPXCOM engineering papers on oilfield SCADA, fiber, VSAT, LoRaWAN, drones, security and AI, updated December 2026. Download PDF or Word.",
                            "/library/", main, head, nav="/library/"))


# ---------------------------------------------------------------- blog
def build_blog():
    by_cat = {}
    for d in docs:
        by_cat.setdefault(d["category"], []).append(d)
    for d in docs:
        b = d["blog"]
        body = md2html(fix_links(body_md(b["body"]), d))
        body = re.sub(r'<a href="(https?://)', r'<a rel="noopener" target="_blank" href="\1', body)
        svc, svc_t = SERVICE[d["category"]]
        related = [x for x in by_cat[d["category"]] if x is not d][:3]
        rel = "".join(f'<a class="post-card" href="/blog/{x["post"]}/"><img src="{img(x["cover"])}" alt="" loading="lazy" width="640" height="300"/><span>{e(x["category"])}</span><strong>{e(x["blog"]["title"])}</strong></a>' for x in related)
        faqs = d["faq"][:3]
        faq_html = "".join(f'<details><summary>{e(f["q"])}</summary>{md2html(fix_links(f["a"], d))}</details>' for f in faqs)
        main = f'''<article class="post shell"><nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog/">Blog</a> / <span>{e(d['category'])}</span></nav>
<header class="post-head"><div class="eyebrow"><span aria-hidden="true" class="signal"></span>{e(d['category'].upper())} · {DATE_H.upper()}</div><h1>{e(b['title'])}</h1><p class="lede">{e(b['meta'])}</p></header>
<figure class="post-hero"><img src="{img(d['cover'])}" alt="{e(d['title'])}" width="1600" height="700"/></figure>
<div class="post-grid"><div class="post-body">{body}</div>
<aside class="post-aside"><div class="aside-box"><span class="micro">FULL ENGINEERING PAPER</span><strong>{e(d['title'])}</strong><p>{d['id']} · December 2026 edition</p><a class="button" href="/library/{d['slug']}.pdf" target="_blank" rel="noopener">Download PDF ↓</a><a class="aside-link" href="/library/{d['slug']}.docx">Word version ↓</a></div><div class="aside-box"><span class="micro">WORK WITH IPXCOM</span><p>25 years of field engineering in more than 100 countries.</p><a class="aside-link" href="{svc}">{svc_t} →</a><a class="aside-link" href="/contact/">Request an assessment →</a><a class="aside-link" href="tel:+17132999928">Call 713 299 9928</a></div></aside></div>
{f'<section class="post-faq"><h2>Common questions</h2>{faq_html}<p><a class="aside-link" href="/faq/#{slugify(d["category"])}">More {e(d["category"])} questions →</a></p></section>' if faqs else ''}
{f'<section class="post-related"><h2>Related articles</h2><div class="post-cards">{rel}</div></section>' if rel else ''}
</article>'''
        path = f"/blog/{d['post']}/"
        head = ld({"@context": "https://schema.org", "@graph": [ORG, crumbs([("Home", "/"), ("Blog", "/blog/"), (b["title"], path)]),
                  {"@type": "BlogPosting", "headline": b["title"], "description": b["meta"], "image": SITE + img(d["cover"]),
                   "datePublished": DATE, "dateModified": DATE, "url": SITE + path, "mainEntityOfPage": SITE + path,
                   "author": {"@id": SITE + "/#organization"}, "publisher": {"@id": SITE + "/#organization"},
                   "articleSection": d["category"], "isBasedOn": SITE + f"/library/{d['slug']}.pdf"}]})
        write(path, page(f"{b['title']} | IPXCOM", b["meta"], path, main, head, og_image=img(d["cover"]), nav="/blog/"))
    # index
    feat = docs[0]
    chips = '<a class="chip is-on" href="#all" data-cat="">All</a>' + "".join(f'<a class="chip" href="#{slugify(c)}" data-cat="{e(c)}">{e(c)}</a>' for c in CATS)
    cards = "".join(f'<a class="post-card" data-category="{e(d["category"])}" href="/blog/{d["post"]}/"><img src="{img(d["cover"])}" alt="" loading="lazy" width="640" height="300"/><span>{e(d["category"])}</span><strong>{e(d["blog"]["title"])}</strong><p>{e(d["blog"]["meta"])}</p></a>' for d in docs)
    main = intro("IPXCOM · BLOG", 'Field engineering,<br/><span>explained.</span>',
                 "Practical articles from IPXCOM engineers on SCADA, fiber, satellite, LoRaWAN, drones, AI cyber defense and 25 years of delivering infrastructure in hard places. Each article links to the full engineering paper.") + \
        f'<section class="section shell"><div class="chips" role="group" aria-label="Filter articles by topic">{chips}</div><div class="post-cards post-cards-index">{cards}</div></section>' + \
        '<script>document.addEventListener("DOMContentLoaded",function(){var c=document.querySelectorAll(".chip"),p=document.querySelectorAll(".post-cards-index .post-card");c.forEach(function(b){b.addEventListener("click",function(ev){ev.preventDefault();c.forEach(function(x){x.classList.remove("is-on")});b.classList.add("is-on");var k=b.getAttribute("data-cat");p.forEach(function(a){a.hidden=!!k&&a.getAttribute("data-category")!==k})})})});</script>'
    head = ld({"@context": "https://schema.org", "@graph": [ORG, crumbs([("Home", "/"), ("Blog", "/blog/")]),
              {"@type": "Blog", "name": "IPXCOM Blog", "url": SITE + "/blog/", "publisher": {"@id": SITE + "/#organization"},
               "blogPost": [{"@type": "BlogPosting", "headline": d["blog"]["title"], "url": SITE + f"/blog/{d['post']}/", "datePublished": DATE} for d in docs]}]})
    write("/blog/", page("Blog: Oilfield SCADA, VSAT, Fiber, Drones & AI Cyber Defense | IPXCOM",
                         "Practical field-engineering articles from IPXCOM on oilfield SCADA, VSAT, fiber, LoRaWAN, drones, AI cyber defense and 25 years of past performance.",
                         "/blog/", main, head, nav="/blog/"))


def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


# ---------------------------------------------------------------- FAQ
GENERAL = [
    ("What does IPXCOM do?", "IPXCOM is a Houston-based field engineering and systems integration company. It builds, restores and maintains critical communications infrastructure (oilfield telecom, VSAT satellite networks, fiber, SCADA, radio and towers) and provides AI cyber defense, managed security services and clean ransomware recovery."),
    ("Where is IPXCOM located and where does it work?", 'IPXCOM is headquartered at 2100 West Loop South, Suite 800, Houston, Texas 77027. Its teams have delivered work in more than 100 countries, including across Africa, the Middle East and Latin America. See <a href="/past-performance/">past performance</a>.'),
    ("How long has IPXCOM been in business?", "IPXCOM has delivered communications infrastructure since 2001: 25 years of field engineering, including 248 installations for a United Nations-related global monitoring network."),
    ("What cyber security services does IPXCOM offer?", 'IPXCOM provides AI cyber defense and AI firewall solutions, software and hardware, managed security services, AI training, and clean recovery from ransomware. See <a href="/cyber/">Cyber Security</a>.'),
    ("Can IPXCOM restore a damaged or offline oilfield site?", 'Yes. IPXCOM assesses, stabilizes, repairs, reconnects and monitors damaged infrastructure: communications, SCADA, power and field networks. See <a href="/infrastructure/">infrastructure recovery</a>.'),
    ("How do I request an assessment or quote?", 'Use the <a href="/contact/">contact page</a>, email <a href="mailto:Sales@IPXCOM.COM">Sales@IPXCOM.COM</a> or call <a href="tel:+17132999928">+1 713-299-9928</a>. Tell us the site, the systems involved and your timeline, and an engineer will follow up.'),
    ("Are the engineering library papers free?", 'Yes. All 27 papers in the <a href="/library/">Engineering Library</a> are free to download as PDF or Word files.'),
]


def build_faq():
    groups = [("Company & services", "company", [(q, f"<p>{a}</p>") for q, a in GENERAL], None)]
    for c in CATS:
        items = []
        for d in docs:
            if d["category"] != c:
                continue
            for f in d["faq"]:
                a = md2html(fix_links(f["a"], d))
                a = re.sub(r'<a href="(https?://)', r'<a rel="noopener" target="_blank" href="\1', a)
                items.append((f["q"], a + f'<p class="faq-src">From: <a href="/blog/{d["post"]}/">{e(d["blog"]["title"])}</a></p>'))
        groups.append((c, slugify(c), items, None))
    toc = "".join(f'<a href="#{s}">{e(n)} <span>{len(i)}</span></a>' for n, s, i, _ in groups)
    secs = "".join(f'<section class="faq-group" id="{s}"><h2>{e(n)}</h2>' + "".join(f'<details><summary>{e(q)}</summary>{a}</details>' for q, a in i) + "</section>" for n, s, i, _ in groups)
    total = sum(len(i) for _, _, i, _ in groups)
    main = intro("IPXCOM · FREQUENTLY ASKED QUESTIONS", 'Questions,<br/><span>answered by engineers.</span>',
                 f"{total} answers on IPXCOM services, oilfield SCADA, field communications, inspection, security, AI and our past performance. Can't find yours? Call +1 713-299-9928 or email Sales@IPXCOM.COM.") + \
        f'<div class="shell faq-wrap"><nav class="faq-toc" aria-label="FAQ topics">{toc}</nav><div class="faq-list">{secs}</div></div>'
    strip = lambda h: re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", h)).strip()
    head = ld({"@context": "https://schema.org", "@graph": [ORG, crumbs([("Home", "/"), ("FAQ", "/faq/")]),
              {"@type": "FAQPage", "url": SITE + "/faq/", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": html.unescape(strip(a))}} for _, _, i, _ in groups for q, a in i]}]})
    write("/faq/", page("FAQ: Oilfield Telecom, SCADA, VSAT & AI Cyber Defense | IPXCOM",
                        f"{total} answers from IPXCOM engineers on oilfield telecom, SCADA, VSAT, fiber, drones, AI cyber defense, ransomware recovery and how to work with IPXCOM.",
                        "/faq/", main, head))
    return total


# ---------------------------------------------------------------- legal
def legal(path, title, desc, h1, sections):
    body = "".join(f"<h2>{e(h)}</h2>{t}" for h, t in sections)
    main = f'<article class="legal shell"><div class="eyebrow"><span aria-hidden="true" class="signal"></span>IPXCOM · LEGAL</div><h1>{h1}</h1><p class="legal-date">Effective {DATE_H}</p>{body}</article>'
    write(path, page(title, desc, path, main, ld({"@context": "https://schema.org", "@graph": [ORG, crumbs([("Home", "/"), (h1, path)])]})))


CONTACT = '<p>IPXCOM<br/>2100 West Loop South, Suite 800<br/>Houston, Texas 77027, USA<br/>Email: <a href="mailto:Sales@IPXCOM.COM">Sales@IPXCOM.COM</a><br/>Phone: <a href="tel:+17132999928">+1 713-299-9928</a></p>'

PRIVACY = [
    ("Who we are", "<p>This policy explains how IPXCOM (“IPXCOM”, “we”, “us”) handles information when you visit www.ipxcom.com (the “Site”) or contact us. IPXCOM is a field engineering, systems integration and cyber security company based in Houston, Texas.</p>"),
    ("Information you give us", "<p>The Site does not have user accounts and does not store form submissions. When you use the contact form, it opens a pre-filled email in your own email program; nothing is sent until you send that email. When you email or call us, we receive the information you choose to share, such as your name, company, email address, phone number and details of your project.</p>"),
    ("Information collected automatically", "<p>Like most websites, our hosting and delivery providers process technical data needed to deliver and protect the Site: your IP address, browser and device type, the pages requested, the referring page and the time of the request. The Site is hosted on Cloudflare, which processes this data to serve pages and block attacks. The Site loads fonts from Google Fonts, which receives your IP address when the fonts are requested.</p>"),
    ("Cookies, analytics and advertising", "<p>The Site does not set its own cookies for tracking. We may advertise through Google Ads and may use Google tags to measure ad performance (for example, whether a visit from an ad led to a contact request) and to show IPXCOM ads to people who have visited the Site (remarketing). If we enable these tools, Google may set cookies or use similar technologies and process information about your visit under <a href=\"https://policies.google.com/privacy\" target=\"_blank\" rel=\"noopener\">Google's Privacy Policy</a>. You can control personalized ads at <a href=\"https://adssettings.google.com\" target=\"_blank\" rel=\"noopener\">Google Ad Settings</a> or through <a href=\"https://optout.aboutads.info\" target=\"_blank\" rel=\"noopener\">aboutads.info</a>, and you can block or delete cookies in your browser settings.</p>"),
    ("How we use information", "<ul><li>to respond to your enquiry and provide quotes, assessments and services</li><li>to operate, secure and improve the Site</li><li>to measure and improve our advertising</li><li>to meet legal, accounting and contractual obligations</li></ul><p>We do not sell your personal information, and we do not share it for third parties' own marketing.</p>"),
    ("Sharing", "<p>We share information only with service providers that help us run our business (such as website hosting, email and advertising providers), with partners or subcontractors when needed to deliver a project you have asked about, or when required by law or to protect our rights and the security of our systems.</p>"),
    ("Retention and security", "<p>We keep enquiry and customer information for as long as needed for the purposes above and for our legal and accounting obligations. We protect it with administrative, technical and physical safeguards appropriate to the information we hold.</p>"),
    ("Your choices and rights", "<p>You can ask us to access, correct or delete personal information we hold about you, or to stop sending you marketing emails, by contacting us below. Depending on where you live, you may have additional rights under local law (for example, in the European Union, the United Kingdom or certain US states), and we will honor requests as those laws require.</p>"),
    ("International visitors", "<p>IPXCOM is based in the United States, and information may be processed in the United States and other countries where we or our providers operate.</p>"),
    ("Children", "<p>The Site is intended for business users and is not directed to children under 13. We do not knowingly collect information from children.</p>"),
    ("Changes", "<p>We may update this policy from time to time. The effective date above shows when it last changed.</p>"),
    ("Contact", CONTACT),
]

TERMS = [
    ("Acceptance", "<p>By using www.ipxcom.com (the “Site”), you agree to these terms. If you do not agree, please do not use the Site.</p>"),
    ("Information only", "<p>Site content, including Engineering Library papers, blog articles and FAQs, is general information about engineering practice and IPXCOM services. It is not professional advice for a specific site or system. Designs, safety decisions and regulatory compliance require a qualified assessment of your actual conditions. Vendor products, standards and regulations named on the Site belong to their owners and may change; check current versions before relying on them.</p>"),
    ("Services", "<p>IPXCOM services are provided under a separate written proposal or agreement. Nothing on the Site is an offer that can be accepted to form a contract.</p>"),
    ("Intellectual property", "<p>The Site and its content are owned by IPXCOM or its licensors. You may download and share Engineering Library papers for your own internal, non-commercial use with attribution to IPXCOM. You may not resell them, alter them or present them as your own. Third-party names and trademarks are used only to identify their owners' products or organizations.</p>"),
    ("Acceptable use", "<p>Do not attempt to disrupt, probe or gain unauthorized access to the Site or any IPXCOM system, or use the Site to send unlawful or harmful content.</p>"),
    ("Links", "<p>The Site links to third-party websites for reference. IPXCOM is not responsible for their content or practices.</p>"),
    ("Disclaimer and limitation of liability", "<p>The Site is provided “as is” without warranties of any kind. To the fullest extent permitted by law, IPXCOM is not liable for any indirect, incidental or consequential damages arising from use of the Site or reliance on its content.</p>"),
    ("Governing law", "<p>These terms are governed by the laws of the State of Texas, USA, and any dispute will be handled by the courts located in Harris County, Texas.</p>"),
    ("Changes and contact", "<p>We may update these terms; the effective date above shows the latest version.</p>" + CONTACT),
]


def build_legal():
    legal("/privacy/", "Privacy Policy | IPXCOM", "How IPXCOM collects, uses and protects information from website visitors and customers, including cookies and advertising choices.", "Privacy Policy", PRIVACY)
    legal("/terms/", "Terms of Use | IPXCOM", "Terms of use for www.ipxcom.com, including use of the IPXCOM Engineering Library, blog and FAQ content.", "Terms of Use", TERMS)


def build_404():
    main = intro("ERROR 404 · PAGE NOT FOUND", 'This page has<br/><span>moved or retired.</span>',
                 "The link you followed may be from an earlier version of ipxcom.com. These are the best places to continue.") + \
        '<section class="shell nf-links"><a href="/">Home →</a><a href="/infrastructure/">Infrastructure recovery →</a><a href="/cyber/">Cyber security →</a><a href="/library/">Engineering library →</a><a href="/blog/">Blog →</a><a href="/faq/">FAQ →</a><a href="/contact/">Contact IPXCOM →</a></section>'
    write("/404.html", page("Page not found | IPXCOM", "The page you requested could not be found.", "/404.html", main, robots="noindex,follow"))


if __name__ == "__main__":
    build_library(); build_blog(); n = build_faq(); build_legal(); build_404()
    print("library + blog", len(docs), "faq", n)
