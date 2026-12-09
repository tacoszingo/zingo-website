"""Prerender Zingo site: bakes content.js text into HTML + adds structured data, robots, sitemap, llms.txt."""
import json, os, shutil, subprocess, sys, time, html
from playwright.sync_api import sync_playwright
SRC, OUT, PORT = sys.argv[1], sys.argv[2], 8790
if os.path.exists(OUT): shutil.rmtree(OUT)
shutil.copytree(SRC, OUT)
os.makedirs(os.path.join(OUT, "es"), exist_ok=True)
for n in ["index", "catering", "markets", "contact", "account"]:
    shutil.copy(os.path.join(SRC, n + ".html"), os.path.join(OUT, "es", n + ".html"))
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)], cwd=OUT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
pages = {"index": "", "catering": "catering", "markets": "markets", "contact": "contact", "account": "account"}
PRIVATE = {"account"}   # portal pages: built, but kept out of sitemap, llms.txt and search
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        pg.route("**/fonts.googleapis.com/**", lambda r: r.abort())
        pg.goto(f"http://localhost:{PORT}/index.html"); pg.wait_for_timeout(400)
        Z = pg.evaluate("ZINGO")
        for lang, name in [(l, n) for l in ("en", "es") for n in pages]:
            prefix = "/es" if lang == "es" else ""
            pg.goto(f"http://localhost:{PORT}{prefix}/{name}.html"); pg.wait_for_timeout(500)
            Z = pg.evaluate("window.ZINGO_ACTIVE")
            doc = "<!DOCTYPE html>\n" + pg.evaluate("document.documentElement.outerHTML")
            # structured data
            base = Z["siteUrl"].rstrip("/")
            rest = {
                "@context": "https://schema.org", "@type": "Restaurant", "@id": base + "/#restaurant",
                "name": "Zingo Tacos", "alternateName": Z["name"], "description": Z["description"], "url": base + "/",
                "logo": base + "/logo.png", "image": base + "/logo.png",
                "telephone": "+1-" + "-".join([Z["phone"][1:4], Z["phone"][6:9], Z["phone"][10:]]),
                "address": {"@type": "PostalAddress", "streetAddress": Z["address"], "addressLocality": "Los Angeles",
                            "addressRegion": "CA", "postalCode": Z["city"].split()[-1], "addressCountry": "US"},
                "areaServed": "Los Angeles County", "servesCuisine": ["Mexican", "Tacos"], "foundingDate": "1992",
                "openingHours": [h["code"] for h in Z["hours"] if h.get("code")],
                "hasMenu": Z["orderLink"], "acceptsReservations": False,
                "potentialAction": {"@type": "OrderAction", "target": Z["orderLink"]},
                "sameAs": [u for u in [Z.get("instagram"), Z["orderLink"]] if u and u.rstrip("/") != "https://www.instagram.com"],
            }
            blocks = [] if name in PRIVATE else [rest]
            if name == "catering":
                C = Z["catering"]; flat = lambda t: " ".join(str(t).split())
                blocks.append({"@context": "https://schema.org", "@type": "FAQPage",
                    "mainEntity": [{"@type": "Question", "name": f["q"], "acceptedAnswer": {"@type": "Answer", "text": flat(f["a"])}} for f in C["faqs"]]})
                o = C["options"]
                services = [
                    ("Full-Service Taquiza", flat(o[0]["text"])),
                    ("On-Site Taco Catering", "Tacos and quesadillas grilled on-site by the Zingo Tacos team. " + o[0]["subtitle"].capitalize() + "."),
                    (o[1]["name"] + " (ready-to-serve taco bar catering)", flat(o[1]["text"])),
                    ("Burrito Box Catering", flat(o[2]["text"])),
                    ("Breakfast Burrito Catering", "Individually wrapped breakfast burritos, labeled by filling, for breakfast meetings and morning events."),
                    ("Corporate Catering", "Taquiza To-Go taco bars and burrito boxes for office lunches, meetings and company events."),
                    ("Wedding Catering", "Full-service taquiza catering for weddings, with tacos and quesadillas prepared on-site."),
                ]
                blocks.append({"@context": "https://schema.org", "@type": "Service", "name": C["title"], "serviceType": "Mexican catering",
                    "provider": {"@id": base + "/#restaurant"}, "areaServed": {"@type": "AdministrativeArea", "name": "Los Angeles County"},
                    "url": base + prefix + "/catering",
                    "availableChannel": {"@type": "ServiceChannel", "servicePhone": {"@type": "ContactPoint", "telephone": "+1-323-970-8409", "contactType": "catering"}},
                    "hasOfferCatalog": {"@type": "OfferCatalog", "name": C["optionsTitle"],
                        "itemListElement": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": n, "description": d}} for n, d in services]}})
            if name == "markets":
                blocks.append({"@context": "https://schema.org", "@type": "ItemList", "name": "Zingo Tacos al Carbón farmers market locations",
                    "itemListElement": [{"@type": "ListItem", "position": i+1, "name": m["name"], "description": m["address"] + " · " + m["when"]} for i, m in enumerate(Z["markets"]["list"])]})
            ld = "".join('<script type="application/ld+json">' + json.dumps(x, ensure_ascii=False) + "</script>\n" for x in blocks)
            pth = pages[name]
            canon = (f'<link rel="canonical" href="{base}{prefix}/{pth}">\n'
                     f'<link rel="alternate" hreflang="en" href="{base}/{pth}">\n'
                     f'<link rel="alternate" hreflang="es" href="{base}/es/{pth}">\n'
                     f'<link rel="alternate" hreflang="x-default" href="{base}/{pth}">\n')
            if name in PRIVATE: canon = ""
            doc = doc.replace("</head>", canon + ld + "</head>", 1)
            open(os.path.join(OUT, prefix.strip("/"), name + ".html"), "w").write(doc)
        pg.goto(f"http://localhost:{PORT}/index.html"); pg.wait_for_timeout(300)
        ZEN = pg.evaluate("window.ZINGO_ACTIVE")
        b.close()
finally:
    srv.terminate()
Z = ZEN
base = Z["siteUrl"].rstrip("/")
open(os.path.join(OUT, "robots.txt"), "w").write(f"User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: {base}/sitemap.xml\n")
open(os.path.join(OUT, "sitemap.xml"), "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    "".join(f"  <url><loc>{base}{pre}/{p}</loc></url>\n" for pre in ("", "/es") for n, p in pages.items() if n not in PRIVATE) + "</urlset>\n")
L = [f"# {Z['name']}", "", f"> {Z['description']}", "",
     f"- Address: {Z['address']}, {Z['city']}", f"- Phone: {Z['phone']}",
     "- Hours: " + "; ".join(h["days"] + " " + h["time"] for h in Z["hours"]),
     f"- Order online: {Z['orderLink']}", "",
     "## Mexican catering in Los Angeles County", Z["catering"]["intro"], "", "Catering phone (last-minute requests): (323) 970-8409", ""]
L += [f"- {o['name']} ({o['subtitle']}): {' '.join(o['text'].split())}" for o in Z["catering"]["options"]]
L += ["", "### Catering FAQs"] + [f"- {f['q']} {' '.join(f['a'].split())}" for f in Z["catering"]["faqs"]]
L += ["", "## Farmers markets"] + [f"- {m['name']}: {m['address']} · {m['when']}" for m in Z["markets"]["list"]]
Z = ZEN
L += ["", "## Pages", f"- [Home]({base}/)", f"- [En español]({base}/es/)", f"- [Catering]({base}/catering)", f"- [Farmers markets]({base}/markets)", f"- [Contact]({base}/contact)", ""]
open(os.path.join(OUT, "llms.txt"), "w").write("\n".join(L))
print("built", OUT)
