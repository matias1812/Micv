from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import os, fitz
base=Path(__file__).resolve().parents[1]/'dist'
handler=partial(SimpleHTTPRequestHandler,directory=str(base))
srv=ThreadingHTTPServer(('127.0.0.1',0),handler); Thread(target=srv.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(srv.server_port)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 ctx=b.new_context(viewport={'width':1440,'height':900},accept_downloads=True)
 page=ctx.new_page(); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url);page.wait_for_function("document.querySelector('#webgl-background').dataset.renderer==='webgl'")
 assert page.locator('html').get_attribute('lang')=='es'
 assert page.get_by_text('Hola, soy Matías.').is_visible()
 page.screenshot(path='/tmp/micv-desktop-dark.png')
 page.locator('#language-toggle').click()
 assert page.locator('html').get_attribute('lang')=='en'
 assert page.get_by_text('Hi, I’m Matías.').is_visible()
 assert not page.get_by_text('Hola, soy Matías.').is_visible()
 with page.expect_download() as info:
  page.get_by_role('link',name='Download resume (English)').click()
 download=info.value; data=Path(download.path()).read_bytes(); assert data== (base/'Matias_Torres_Resume.pdf').read_bytes()
 pdf=fitz.open(stream=data,filetype='pdf'); assert len(pdf)==1 and len(pdf[0].get_text().split())>=300
 page.locator('#theme-toggle').click(); assert page.locator('html').get_attribute('data-theme')=='light'
 page.reload(); assert page.locator('html').get_attribute('lang')=='en'; assert page.locator('html').get_attribute('data-theme')=='light'
 page.screenshot(path='/tmp/micv-desktop-light.png')
 for route,needle in [('/certificados/','My certificates'),('/certificados/0/','Back'),('/blog/','My blog'),('/blog/mi-enfoque/','My focus'),('/contact/','Contact me'),('/projectos/projects/','My projects')]:
  res=page.goto(url+route); assert res.status==200,(route,res.status); assert page.get_by_text(needle,exact=False).first.is_visible(),route
  assert page.locator('html').get_attribute('lang')=='en'
 page.goto(url+'/certificados/'); assert page.locator('img').count()==8; page.evaluate("document.querySelectorAll('img').forEach(i=>i.loading='eager')"); page.wait_for_function("[...document.images].every(i=>i.complete&&i.naturalWidth>0)")
 print('desktop: WebGL active; language and theme persisted; English PDF download and six existing routes verified')
 mobile=b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,reduced_motion='reduce')
 m=mobile.new_page();m.goto(url);assert m.locator('html').get_attribute('lang')=='es'
 assert m.evaluate("document.documentElement.scrollWidth <= innerWidth"),m.evaluate("({scroll:document.documentElement.scrollWidth,width:innerWidth})")
 assert not m.locator('#webgl-background').is_visible()
 m.screenshot(path='/tmp/micv-mobile.png')
 m.locator('#menu-toggle').click(); assert m.get_by_role('link',name='Certificados',exact=True).is_visible()
 m.get_by_role('link',name='Certificados',exact=True).click();assert 'certificados' in m.url
 assert m.evaluate("document.documentElement.scrollWidth <= innerWidth")
 assert not errors,errors
 print('mobile: menu, reduced motion and no horizontal overflow; no JS exceptions')
 b.close()
srv.shutdown()
