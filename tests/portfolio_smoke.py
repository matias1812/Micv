from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import os
base=Path(__file__).resolve().parents[1]/'dist'
srv=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(base)));Thread(target=srv.serve_forever,daemon=True).start()
url=os.environ.get('TEST_URL','http://127.0.0.1:'+str(srv.server_port))
args=['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']
proxy={'server':os.environ['HTTPS_PROXY']} if url.startswith('https:') else None
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'),headless=True,args=args,proxy=proxy)
 c=b.new_context(viewport={'width':1440,'height':900},ignore_https_errors=bool(proxy));page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url);page.locator('#projects').scroll_into_view_if_needed();assert page.locator('.showcase-card').count()==3
 page.evaluate("document.querySelectorAll('.showcase-card img').forEach(i=>i.loading='eager')")
 page.wait_for_function("[...document.querySelectorAll('.showcase-card img')].every(i=>i.complete&&i.naturalWidth>0)")
 for bad in ['Teletubbie','Barbería','Paintball Manzanar','Menú Web','Dataionic Mining']:assert page.locator('#projects').get_by_text(bad,exact=True).count()==0
 page.screenshot(path='/tmp/micv-project-cards.png')
 page.locator('#skills').scroll_into_view_if_needed();assert page.locator('.tech-track').count()==2
 page.locator('.tech-pause').click();assert page.locator('.tech-pause').get_attribute('aria-pressed')=='true'
 page.locator('.tech-pause').click();assert page.locator('.tech-pause').get_attribute('aria-pressed')=='false'
 page.screenshot(path='/tmp/micv-tech-carousel.png')
 page.locator('#recommendations').scroll_into_view_if_needed(); dimensions=page.locator('.quote').evaluate_all("els=>els.map(e=>[e.offsetHeight,e.querySelector('.quote-scroll').offsetHeight,e.querySelector('.quote-head').offsetHeight,e.querySelector('.quote-footer').offsetTop-e.offsetTop])");assert dimensions[0]==dimensions[1],dimensions
 page.screenshot(path='/tmp/micv-quotes.png')
 for slug,domain in [('vyneural','https://www.vyneural.cl/'),('aphanes-lab','https://aphanes-lab.vercel.app/'),('ocaranza','https://ocaranza.vercel.app/')]:
  page.goto(url);page.locator(f'.showcase-card[href="/proyectos/{slug}/"]').click()
  assert page.locator('header.case-header a.action.primary').get_attribute('href')==domain
  assert all(link.get_attribute('href')==domain for link in page.locator('.project-detail a.action.primary').all())
  assert page.locator('.gallery-slide:visible').count()==1
  assert page.locator('.gallery-slide:visible img').evaluate('i=>i.complete&&i.naturalWidth>0') or page.locator('.gallery-slide:visible img').evaluate("i=>i.decode().then(()=>i.naturalWidth>0)")
  page.locator('.gallery-next').click();assert page.locator('.gallery-count').inner_text().startswith('2 /');assert page.locator('.gallery-slide:visible').count()==1
  page.wait_for_function("document.querySelector('.gallery-slide:not([hidden]) img').naturalWidth>0")
  page.locator('.gallery-prev').click();assert page.locator('.gallery-count').inner_text().startswith('1 /')
  if slug=='vyneural':assert page.get_by_role('link',name='Google Play ↗').get_attribute('href')=='https://play.google.com/store/apps/details?id=com.vyneural.bineural'
  page.locator('#language-toggle').click();assert page.locator('html').get_attribute('lang')=='en';assert page.get_by_text('About the project').is_visible()
  page.screenshot(path=f'/tmp/micv-detail-{slug}.png');page.locator('#language-toggle').click()
 page.goto(url+'/blog/');assert page.get_by_text('Vyneural SpA: de la idea al producto').is_visible();page.get_by_text('Vyneural SpA: de la idea al producto').click()
 assert page.get_by_role('link',name='Google Play',exact=True).is_visible()
 page.locator('#language-toggle').click();assert page.get_by_text('Vyneural SpA: from idea to product').is_visible()
 m=b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,reduced_motion='reduce',ignore_https_errors=bool(proxy)).new_page()
 m.goto(url);assert m.evaluate('document.documentElement.scrollWidth<=innerWidth');assert m.locator('.tech-track').first.evaluate("e=>getComputedStyle(e).animationName")=='none'
 m.locator('.showcase-card[href="/proyectos/ocaranza/"]').click();assert m.evaluate('document.documentElement.scrollWidth<=innerWidth')
 m.locator('.gallery-next').click();assert m.locator('.gallery-slide:visible').count()==1; m.wait_for_function("document.querySelector('.gallery-slide:not([hidden]) img').naturalWidth>0")
 m.screenshot(path='/tmp/micv-detail-mobile.png')
 assert not errors,errors
 b.close()
srv.shutdown()
print('3 project cards, 3 bilingual galleries, logos/captures, Play link, article, tech pause/reduced motion and mobile layout verified')
