from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import time,os
base=Path(__file__).resolve().parents[1]/'dist'
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(base),**kwargs)
 def do_GET(self):
  if self.path.startswith('/missing-test'):
   data=(base/'404.html').read_bytes();self.send_response(404);self.send_header('Content-Type','text/html; charset=utf-8');self.send_header('Content-Length',str(len(data)));self.end_headers();self.wfile.write(data);return
  if self.path.startswith('/projects/vyneural-home.webp'):time.sleep(1.4)
  super().do_GET()
srv=ThreadingHTTPServer(('127.0.0.1',0),Handler);Thread(target=srv.serve_forever,daemon=True).start()
url=os.environ.get('TEST_URL','http://127.0.0.1:'+str(srv.server_port));proxy={'server':os.environ['HTTPS_PROXY']} if url.startswith('https:') else None
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'],proxy=proxy)
 c=b.new_context(viewport={'width':1440,'height':900},ignore_https_errors=bool(proxy));page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 # All images real, galleries work and lightbox navigates.
 for slug,num in [('vyneural',5),('aphanes-lab',4),('ocaranza',5)]:
  page.goto(url+'/proyectos/'+slug+'/',wait_until='domcontentloaded')
  if slug=='vyneural' and not proxy:
   page.wait_for_function("document.documentElement.dataset.portfolioLoading==='true' && document.querySelector('#webgl-background').dataset.scene==='loading'",timeout=2000)
   page.screenshot(path='/tmp/micv3-loading.png',timeout=2500)
  page.wait_for_function("!document.documentElement.dataset.portfolioLoading");assert page.locator('.case-module-grid article').count()==5
  assert page.locator('.gallery-thumb').count()==num
  page.locator('.gallery-expand:visible').click();assert page.locator('.gallery-dialog').is_visible()
  page.locator('.gallery-dialog-next').click();assert page.locator('.gallery-dialog-count').inner_text().startswith('2 /')
  page.wait_for_function("document.querySelector('.gallery-dialog-image').naturalWidth>0")
  page.keyboard.press('Escape');assert not page.locator('.gallery-dialog').is_visible()
  for i in range(num):
   page.locator('.gallery-thumb').nth(i).click();page.wait_for_function("document.querySelector('.gallery-slide:not([hidden]) img').complete && document.querySelector('.gallery-slide:not([hidden]) img').naturalWidth>0")
  page.locator('.gallery-thumb').first.click();page.locator('.project-detail-header').scroll_into_view_if_needed();page.screenshot(path=f'/tmp/micv3-{slug}.png')
  page.locator('#language-toggle').click();assert page.get_by_text('What I developed',exact=True).is_visible();page.locator('#language-toggle').click()
  page.locator('#theme-toggle').click();assert page.locator('html').get_attribute('data-theme')=='light';page.locator('#theme-toggle').click()
 res=page.goto(url+'/missing-test-2026/');assert res.status==404,res.status;page.wait_for_function("document.querySelector('#webgl-background').dataset.scene==='error' && !document.documentElement.dataset.portfolioLoading")
 assert page.get_by_text('Fuera de').is_visible();page.screenshot(path='/tmp/micv3-404.png')
 page.locator('#language-toggle').click();assert page.get_by_text('Out of',exact=True).is_visible()
 page.get_by_role('link',name='← Back to home').click();page.wait_for_function("!document.documentElement.dataset.portfolioLoading");assert page.url.rstrip('/')==url
 m=b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,reduced_motion='reduce',ignore_https_errors=bool(proxy)).new_page()
 m.goto(url+'/missing-test-2026/');m.wait_for_function("!document.documentElement.dataset.portfolioLoading");assert not m.locator('#webgl-background').is_visible();assert m.evaluate('document.documentElement.scrollWidth<=innerWidth');m.screenshot(path='/tmp/micv3-404-mobile.png')
 m.goto(url+'/proyectos/ocaranza/');m.wait_for_function("!document.documentElement.dataset.portfolioLoading");assert m.evaluate('document.documentElement.scrollWidth<=innerWidth');m.locator('.gallery-thumb').nth(4).click();m.wait_for_function("document.querySelector('.gallery-slide:not([hidden]) img').naturalWidth>0");m.screenshot(path='/tmp/micv3-ocaranza-mobile.png')
 nojs=b.new_context(java_script_enabled=False,ignore_https_errors=bool(proxy)).new_page()
 nojs.goto(url+'/missing-test-2026/');assert nojs.get_by_text('Fuera de').is_visible();assert not nojs.locator('.portfolio-loader').is_visible()
 assert not errors,errors
 b.close()
srv.shutdown()
print('14 images, 3 case studies, enlarged galleries, language, theme, WebGL loading/error, real 404, accessible mobile and no-JS verified.')
