#!/usr/bin/env python3
"""Genera lo que lee Google: una página fija por fiesta (/fiesta/<slug>/) con datos de evento,
el bloque de enlaces de la portada, sitemap.xml y robots.txt. Lo corre GitHub cada hora."""
import json, re, html, urllib.request, datetime, pathlib
from zoneinfo import ZoneInfo

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SITIO = 'https://fiestayperreo.nl/'
MARCA = 'Fiesta y Perreo'
API = re.search(r"const API = '([^']+)'", (RAIZ / 'app.js').read_text()).group(1)
AMS = ZoneInfo('Europe/Amsterdam')
DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo']
MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
e_ = lambda s: html.escape(str(s or ''), quote=True)


def eventos():
    req = urllib.request.Request(API, data=b'{"pub":"events"}', headers={'Content-Type': 'text/plain'})
    d = json.load(urllib.request.urlopen(req, timeout=60))
    if not d.get('ok'): raise SystemExit('API: ' + str(d))
    evs = [e for e in d['events'] if e.get('state') != 'oculta' and e.get('slug')]
    for e in evs: e['cover'] = portada(e)
    return evs


def portada(e):
    # los carteles subidos desde el panel viven en el servidor (base64); se guardan como archivo para que WhatsApp/Instagram los vean
    c = str(e.get('cover') or '')
    if not c.startswith('v'): return c
    f = RAIZ / 'covers' / f"{e['slug']}-{c}.jpg"
    if not f.exists():
        req = urllib.request.Request(API, data=json.dumps({'pub': 'cover', 'slug': e['slug']}).encode(), headers={'Content-Type': 'text/plain'})
        d = json.load(urllib.request.urlopen(req, timeout=60))
        if not (d.get('ok') and str(d.get('data', '')).startswith('data:image/jpeg;base64,')): return ''
        import base64; f.write_bytes(base64.b64decode(d['data'].split(',', 1)[1]))
    return f'covers/{f.name}'


def iso(s): return datetime.datetime.fromisoformat(s).replace(tzinfo=AMS).isoformat()
def fecha(s): d = datetime.datetime.fromisoformat(s); return f"{DIAS[d.weekday()]} {d.day} de {MESES[d.month - 1]}"
def ciudad(e): return 'Ámsterdam'


def ld(e, url):
    djs = [x.strip() for x in str(e.get('djs') or '').split(',') if x.strip()]
    o = {'@context': 'https://schema.org', '@type': 'MusicEvent', 'name': e['title'], 'startDate': iso(e['start']), 'endDate': iso(e['end']),
         'eventStatus': 'https://schema.org/EventScheduled', 'eventAttendanceMode': 'https://schema.org/OfflineEventAttendanceMode',
         'location': {'@type': 'NightClub', 'name': e['place'], 'address': {'@type': 'PostalAddress', 'streetAddress': str(e.get('address') or '').split(',')[0].strip(), 'addressLocality': 'Amsterdam', 'addressCountry': 'NL'}},
         'description': f"{e['title']}: reggaeton y perreo en {e['place']}, Ámsterdam. " + (str(e.get('text') or '')[:200]),
         'url': url, 'organizer': {'@type': 'Organization', 'name': MARCA, 'url': SITIO}, 'inLanguage': ['es', 'en', 'nl'],
         'offers': [{'@type': 'Offer', 'name': 'Lista de invitados gratis', 'price': 0, 'priceCurrency': 'EUR', 'url': SITIO + '?e=' + e['slug'],
                     'availability': 'https://schema.org/SoldOut' if e.get('full') else 'https://schema.org/InStock'}]}
    if e.get('cover'): o['image'] = [SITIO + e['cover']]
    if djs: o['performer'] = [{'@type': 'Person', 'name': x} for x in djs]
    if str(e.get('tickets') or '').startswith('https://'):
        o['offers'].append({'@type': 'Offer', 'name': 'Entrada', 'url': e['tickets'], 'availability': 'https://schema.org/InStock', 'priceCurrency': 'EUR'})
    return json.dumps(o, ensure_ascii=False)


def pagina(e):
    url = f"{SITIO}fiesta/{e['slug']}/"
    d0 = datetime.datetime.fromisoformat(e['start']); d1 = datetime.datetime.fromisoformat(e['end'])
    tit = f"{e['title']} — {fecha(e['start'])} en {e['place']}, Ámsterdam"
    desc = f"Reggaeton y perreo en Ámsterdam: {e['title']}, {fecha(e['start'])} de {d0:%H:%M} a {d1:%H:%M} en {e['place']}." + (f" DJs: {e['djs']}." if e.get('djs') else '') + " Lista gratis y entradas."
    img = SITIO + e['cover'] if e.get('cover') else SITIO + 'icon-512.png'
    buy = f'<a class="btn ghost full" style="margin-top:10px" href="{e_(e["tickets"])}" rel="noopener">Comprar entrada · Buy ticket · Ticket kopen</a>' if str(e.get('tickets') or '').startswith('https://') else ''
    return f"""<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e_(tit)} | {MARCA}</title><meta name="description" content="{e_(desc[:160])}"><link rel="canonical" href="{url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="{MARCA}"><meta property="og:title" content="{e_(tit)}"><meta property="og:description" content="{e_(desc[:200])}"><meta property="og:image" content="{e_(img)}"><meta property="og:url" content="{url}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icon-192.png"><link rel="stylesheet" href="/style.css"><meta name="theme-color" content="#0c0c0d">
<script>if(/[?&]r=/.test(location.search))location.replace('/?e={e_(e['slug'])}&'+location.search.slice(1))</script>
<script type="application/ld+json">{ld(e, url)}</script>
<script type="application/ld+json">{json.dumps({'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Fiestas de reggaeton en Ámsterdam', 'item': SITIO}, {'@type': 'ListItem', 'position': 2, 'name': e['title'], 'item': url}]}, ensure_ascii=False)}</script>
</head><body>
<header class="nav"><div class="in"><nav><a href="/" class="name">{MARCA}</a></nav></div></header>
<main class="seo-ev" style="max-width:640px;margin:0 auto;padding:24px 16px 60px">
{f'<img src="/{e_(e["cover"])}" alt="Flyer de {e_(e["title"])}" width="864" height="1080" style="width:100%;height:auto;border-radius:16px;margin-bottom:18px">' if e.get('cover') else ''}
<h1>{e_(e['title'])}</h1>
<p><b>{e_(fecha(e['start']).capitalize())}, {d0:%H:%M}–{d1:%H:%M}</b></p>
<p>{e_(e['place'])}, {e_(e.get('address'))}</p>
{f"<p>DJs: {e_(e['djs'])}</p>" if e.get('djs') else ''}
<p>{e_(e.get('text'))}</p>
<p>Fiesta de reggaeton y perreo en Ámsterdam: {e_(e['title'])} en {e_(e['place'])}. Lista de invitados gratis y entradas.</p>
<p lang="en">Reggaeton party in Amsterdam: {e_(e['title'])} at {e_(e['place'])}, {d0:%d-%m-%Y} from {d0:%H:%M} to {d1:%H:%M}. Free guest list and tickets.</p>
<p lang="nl">Reggaetonfeest in Amsterdam: {e_(e['title'])} in {e_(e['place'])}, {d0:%d-%m-%Y} van {d0:%H:%M} tot {d1:%H:%M}. Gratis gastenlijst en tickets.</p>
<a class="btn full" style="margin-top:18px" href="/?e={e_(e['slug'])}">Apúntate gratis a la lista · Free guest list · Gratis op de lijst</a>
{buy}
<p style="margin-top:28px"><a href="/">Todas las fiestas de reggaeton en Ámsterdam</a></p>
</main></body></html>
"""


def main():
    evs = sorted(eventos(), key=lambda e: e['start'])
    hoy = datetime.datetime.now(AMS).strftime('%Y-%m-%dT%H:%M')
    # copia de la lista para la primera visita: la web la pinta al instante mientras responde la hoja
    (RAIZ / 'eventos.json').write_text(json.dumps(evs, ensure_ascii=False))
    base = RAIZ / 'fiesta'; base.mkdir(exist_ok=True)
    vivos = set()
    for e in evs:
        d = base / e['slug']; d.mkdir(exist_ok=True); (d / 'index.html').write_text(pagina(e)); vivos.add(e['slug'])
    # las paginas de fiestas que ya no existen se quedan (Google no quiere 404 de golpe), solo salen del sitemap
    prox = [e for e in evs if e['end'] >= hoy]
    hoyd = datetime.date.today().isoformat()
    urls = [(SITIO, 'hourly', '1.0')] + [(f"{SITIO}fiesta/{e['slug']}/", 'daily', '0.9' if e['end'] >= hoy else '0.3') for e in evs]
    (RAIZ / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{u}</loc><lastmod>{hoyd}</lastmod><changefreq>{c}</changefreq><priority>{p}</priority></url>\n' for u, c, p in urls) + '</urlset>\n')
    (RAIZ / 'robots.txt').write_text(f"User-agent: *\nAllow: /\nDisallow: /panel/\nDisallow: /puerta/\n\nSitemap: {SITIO}sitemap.xml\n")
    # bloque fijo de la portada: lo lee Google aunque no ejecute JavaScript
    lista = ''.join(f'<li><a href="/fiesta/{e_(e["slug"])}/">{e_(e["title"])}</a> — {e_(fecha(e["start"]))}, {e_(e["place"])}</li>' for e in prox) or '<li>Pronto, nuevas fiestas.</li>'
    bloque = (f'<!--seo--><section class="seo"><h1>Fiestas de reggaeton y perreo en Ámsterdam</h1>'
              '<p>Fiesta y Perreo reúne las fiestas de reggaeton de Ámsterdam: clásicos y old school, perreo, dembow y lo nuevo, '
              'en salas como Club Royal (Rembrandtplein) y Basement Amsterdam. Apúntate gratis a la lista de invitados o compra tu entrada.</p>'
              f'<h2>Próximas fiestas</h2><ul>{lista}</ul>'
              '<h2 lang="en">Reggaeton parties in Amsterdam</h2><p lang="en">The best reggaeton and Latin parties in Amsterdam: old school classics, perreo and new hits. '
              'Free guest list and tickets for every party.</p>'
              '<h2 lang="nl">Reggaetonfeesten in Amsterdam</h2><p lang="nl">De beste reggaeton- en Latin feesten in Amsterdam: oude klassiekers, perreo en nieuwe hits. '
              'Gratis gastenlijst en tickets voor elk feest.</p></section><!--/seo-->')
    idx = RAIZ / 'index.html'; s = idx.read_text()
    s = re.sub(r'<!--seo-->.*?<!--/seo-->', bloque, s, flags=re.S) if '<!--seo-->' in s else s.replace('<div class="toast"', bloque + '\n<div class="toast"', 1)
    idx.write_text(s)
    print(len(evs), 'fiestas,', len(prox), 'próximas')


if __name__ == '__main__': main()
