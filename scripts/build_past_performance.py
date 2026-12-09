#!/usr/bin/env python3
"""Generate /past-performance/ in the site design from content/past-performance.json.

Content comes from the original Manus-era PastPerformance.tsx (extracted Dec 8, 2026), with
the Northrop Grumman award worded to match Northrop Grumman's official 2014 release.
Run:  python3 scripts/build_past_performance.py   (requires pandoc via build_content)
"""
import json, os, sys, html

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_content as bc  # reuses the shared header, footer and schema helpers

e = html.escape
ROOT = bc.ROOT
D = json.load(open(os.path.join(ROOT, "content", "past-performance.json")))

STATS = [("25+", "Years of operations"), ("100", "Countries served"), ("248", "UN CTBTO sites installed"),
         ("50M+", "Emergency calls a year · Lagos 767"), ("2014", "Northrop Grumman Supplier Excellence Award"),
         ("7 yrs", "US Army Blue Force Tracking contractor")]

ORGS = ["Northrop Grumman", "US Army", "Comtech", "ViaSat", "United Nations CTBTO", "Hughes Network Systems", "SpaceX",
        "Shell", "Vivo Energy", "Trafigura", "DynCorp International", "Louis Berger Group", "Parsons", "Lucent Technologies",
        "Marathon Oil", "Addax Petroleum", "Wood Group", "Halliburton", "Baker Hughes", "Transocean", "The World Bank",
        "African Development Bank", "BOAD", "Lagos State Government", "Intelsat", "Ericsson", "Bechtel", "Ciena", "Cisco",
        "Microsoft", "AltiGen", "Lambda Energy", "Frontera Resources", "Trinity College Dublin", "Howard County, Maryland",
        "Middle East Broadcasting Company", "Skye Bank", "Speedcast"]

FOOTPRINT = [
    ("Middle East", "#f59e0b", ["Iraq (Baghdad, Tallil, Green Zone)", "Saudi Arabia", "Jordan", "UAE"], "US Army BFT · DynCorp · Louis Berger · Parsons"),
    ("West Africa", "#22c55e", ["Nigeria (Lagos, Uyo, Abuja)", "Gabon (Libreville, Port Gentil)", "Congo (Brazzaville, Pointe-Noire)", "Equatorial Guinea (Malabo)"], "SpaceX · Lagos 767 · Trafigura · DynCorp · BOAD"),
    ("East & Horn of Africa", "#22c55e", ["Somaliland (Berbera)", "Malawi", "Ghana", "East Africa (UN fleet)"], "Port of Berbera · SomTel · Malawi Telecom · UN GPS"),
    ("Global (UN CTBTO)", "#8b5cf6", ["100 countries", "Arctic stations", "Pacific islands", "Extreme remote sites"], "248 monitoring stations · 100 countries · long-term maintenance contract"),
]

CAPS = [
    ("VSAT consulting services", "Decades of satellite expertise. Business strategists, top engineers and technical experts solving complex connectivity challenges worldwide."),
    ("Wireless engineering", "Complete field deployment services including site acquisition, network design, radio engineering and installation in extreme environments."),
    ("Converged solutions", "Voice, data and video integration, from simple telephone systems to advanced IP PBX with 24/7 emergency response capabilities."),
    ("Video systems", "Video conferencing, streaming and IP security cameras optimized for satellite and wireless networks."),
    ("Project management", "A disciplined process from planning through deployment, operation and maintenance, proven in hundreds of global projects."),
    ("International expertise", "A deep understanding of the social, economic and political conditions in each region, and of local telecommunications infrastructure."),
]

AWARD_IMG = "/media/northrop-grumman-system-integrator-award-enhanced-v2_a75ece94.png"


def fix_claims(s):
    s = s.replace("99.999% Uptime", "99.99% Uptime")
    return s


def build():
    stats = "".join(f'<div class="pp-stat"><b>{e(v)}</b><span>{e(l)}</span></div>' for v, l in STATS)
    award = f'''<section class="section shell pp-award" id="northrop-grumman-award" aria-labelledby="pp-award-h">
<div class="pp-award-text">
<div class="eyebrow"><span aria-hidden="true" class="signal"></span>INDUSTRY RECOGNITION</div>
<h2 id="pp-award-h">Northrop Grumman <span>Supplier Excellence</span> Award</h2>
<p>In 2014, Northrop Grumman Information Systems named IPX International Systems, Inc. one of 26 recipients of its Supplier Excellence Award. More than 3,000 Information Systems suppliers were eligible that year, judged on schedule, management, technical, financial and quality performance. The recognition followed IPX's work on the US Army Blue Force Tracking (BFT) program.</p>
<p>Blue Force Tracking is a military command-and-control system that gives commanders real-time situational awareness. It combines GPS, satellite communications, onboard computers and mapping software to show friendly forces and operating conditions on a digital map. IPX was chosen by <strong>Northrop Grumman, Comtech and ViaSat</strong> for the initial installation of <strong>17 earth stations worldwide</strong> supporting the BFT network, on a 7×24×365 support model.</p>
<div class="pp-metrics"><div><b>7</b><span>Years contracted</span></div><div><b>26</b><span>2014 award recipients</span></div><div><b>99.99%</b><span>Network uptime</span></div></div>
</div>
<figure class="pp-trophy"><img src="{AWARD_IMG}" alt="Northrop Grumman Supplier Excellence Award presented to IPX International Systems, Inc." width="1840" height="2480" loading="lazy"/><figcaption>Supplier Excellence Award · Northrop Grumman · 2014</figcaption></figure>
</section>'''
    tl = "".join(
        f'<li class="pp-year" style="--c:{t["color"]}"><div class="pp-y"><b>{e(t["year"])}</b><span>{e(t["era"])}</span></div><ul>'
        + "".join(f"<li>{e(fix_claims(ev))}</li>" for ev in t["events"]) + "</ul></li>" for t in D["timeline"])
    timeline = f'''<section class="section shell" id="timeline" aria-labelledby="pp-tl-h">
<div class="eyebrow"><span aria-hidden="true" class="signal"></span>2001 — PRESENT</div>
<h2 id="pp-tl-h" class="pp-h2">25 years of <span>global deployments</span></h2>
<p class="pp-sub">A year-by-year record of IPXCOM's mission-critical deployments across five continents.</p>
<ol class="pp-timeline">{tl}</ol></section>'''
    cards = "".join(
        f'''<article class="pp-card" id="{e(c["anchor"])}" style="--c:{c["regionColor"]}"><span class="pp-reg">{e(c["region"])} · {e(c["period"])}</span><h3>{e(c["client"])}</h3><p class="pp-proj">{e(c["project"])}</p><p>{e(fix_claims(c["scope"]))}</p><div class="pp-tech">{"".join(f"<span>{e(fix_claims(t))}</span>" for t in c["tech"])}</div>{f'<p class="pp-aw">★ Northrop Grumman Supplier Excellence Award, 2014</p>' if c.get("award") else ""}</article>'''
        for c in D["projectCards"])
    projects = f'''<section class="section shell" id="projects" aria-labelledby="pp-pr-h">
<h2 id="pp-pr-h" class="pp-h2">Signature <span>projects</span></h2>
<p class="pp-sub">Profiles of IPXCOM's most significant deployments across defense, energy, government and humanitarian sectors.</p>
<div class="pp-cards">{cards}</div></section>'''
    orgs = f'''<section class="section shell" id="clients" aria-labelledby="pp-or-h">
<div class="eyebrow"><span aria-hidden="true" class="signal"></span>CLIENTS &amp; PARTNERS · 25 YEARS</div>
<h2 id="pp-or-h" class="pp-h2">Organizations we've <span>served</span></h2>
<p class="pp-sub">From US Army defense contracts to United Nations global monitoring, from SpaceX telemetry to West African emergency services: customers, prime contractors and technology partners across five continents.</p>
<ul class="pp-orgs">{"".join(f"<li>{e(o)}</li>" for o in ORGS)}</ul></section>'''
    fp = "".join(f'<div class="pp-fp" style="--c:{c}"><h3>{e(r)}</h3><ul>{"".join(f"<li>{e(x)}</li>" for x in cs)}</ul><p>{e(h)}</p></div>' for r, c, cs, h in FOOTPRINT)
    footprint = f'''<section class="section shell" id="footprint" aria-labelledby="pp-fp-h"><h2 id="pp-fp-h" class="pp-h2">Global <span>footprint</span></h2><div class="pp-fps">{fp}</div></section>'''
    caps = "".join(f'<div class="pp-cap"><h3>{e(t)}</h3><p>{e(d)}</p></div>' for t, d in CAPS)
    capabilities = f'''<section class="section shell" id="capabilities" aria-labelledby="pp-cap-h"><h2 id="pp-cap-h" class="pp-h2">Core <span>capabilities</span></h2>
<p class="pp-sub">Systems integration services refined over 25 years in the world's most challenging environments.</p><div class="pp-caps">{caps}</div></section>'''
    cta = '''<section class="section shell pp-cta"><h2>Ready to add your project <span>to this record?</span></h2><p>25 years of proven performance in the world's most demanding environments. Let's discuss your mission-critical communications requirement.</p><div><a class="button" href="/contact/">Start a conversation <span aria-hidden="true">→</span></a> <a class="button secondary" href="tel:+17132999928">Call 713-299-9928</a> <a class="pp-lib" href="/library/">Past-performance papers in the Engineering Library →</a></div></section>'''
    jump = '<nav class="shell pp-jump" aria-label="On this page"><a href="#northrop-grumman-award">Northrop Grumman award</a><a href="#timeline">25-year timeline</a><a href="#projects">Signature projects</a><a href="#clients">Organizations served</a><a href="#footprint">Global footprint</a><a href="#capabilities">Capabilities</a></nav>'
    hero = bc.intro("EST. 2001 · 25 YEARS OF MISSION-CRITICAL OPERATIONS", 'Past<br/><span>Performance.</span>',
                    "From Baghdad reconstruction to SpaceX telemetry in Gabon, from UN nuclear-test monitoring to Lagos emergency services, IPXCOM has delivered mission-critical communications in the world's most demanding environments for over 25 years.")
    feature = ('<a class="pp-feature" href="#lambda-energy"><span class="pp-feature-k">FEATURED PROJECT</span>'
               '<strong>Lambda Energy Resources</strong><em>SCADA online databases</em>'
               '<img src="/media/legacy/ipxcom-scada-online-databases.webp?v=2" alt="SCADA hub linking oil wells, tanks, radio towers, satellite and solar field assets" width="1200" height="675"/>'
               '<span class="pp-feature-p">After the Merit Energy acquisition, IPXCOM moved Lambda\'s SCADA monitoring, field data and operating systems into AWS-hosted online databases, and its programming team has maintained them since.</span>'
               '<span class="pp-feature-l">Read the project →</span></a>')
    hero = hero.replace('<section class="page-intro shell">', '<section class="page-intro shell pp-hero"><div>', 1).replace('</section>', '</div>' + feature + '</section>', 1)
    main = hero + \
        f'<div class="shell pp-stats">{stats}</div>' + jump + award + timeline + projects + orgs + footprint + capabilities + cta
    head = bc.ld({"@context": "https://schema.org", "@graph": [bc.ORG, bc.crumbs([("Home", "/"), ("Past Performance", "/past-performance/")]),
                  {"@type": "ItemList", "name": "IPXCOM signature projects", "itemListElement": [
                      {"@type": "ListItem", "position": i + 1, "name": f'{c["client"]}: {c["project"]}', "url": f'{bc.SITE}/past-performance/#{c["anchor"]}'}
                      for i, c in enumerate(D["projectCards"])]}]})
    bc.write("/past-performance/", bc.page(
        "Past Performance: 25 Years of Mission-Critical Communications | IPXCOM",
        "IPXCOM past performance since 2001: 248 UN CTBTO monitoring sites, SpaceX telemetry in Gabon, Lagos 767 emergency services, Baghdad reconstruction and a 2014 Northrop Grumman Supplier Excellence Award.",
        "/past-performance/", main, head, og_image=AWARD_IMG, nav="/past-performance/"))


if __name__ == "__main__":
    build()
    print("built /past-performance/")
