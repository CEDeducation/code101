"""Next.js production Chromium smoke test; requires npm run build or FABREADY_TEST_URL."""
import os, subprocess, sys, time, socket, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
base=os.environ.get('FABREADY_TEST_URL','').rstrip('/')
server=None
try:
 if not base:
  with socket.socket() as s:
   s.bind(('127.0.0.1',0)); port=s.getsockname()[1]
  base=f'http://127.0.0.1:{port}'
  server=subprocess.Popen(['node',str(root/'node_modules/next/dist/bin/next'),'start','--hostname','127.0.0.1','--port',str(port)],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
  for _ in range(100):
   if server.poll() is not None: raise RuntimeError('Next production server exited; run npm run build first')
   try:
    with urllib.request.urlopen(base+'/api/health',timeout=1) as r:
     if r.status==200: break
   except OSError: time.sleep(.2)
  else: raise RuntimeError('Next production server unavailable')
 with sync_playwright() as p:
  browser=p.chromium.launch(**({'executable_path':os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}),args=['--no-sandbox'])
  page=browser.new_page(viewport={'width':1440,'height':1000}); errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  # React hydration problems can be logged without an uncaught page exception.
  page.on('console',lambda m: errors.append('console '+m.type+': '+m.text) if m.type=='error' or (m.type=='warning' and any(k in m.text.lower() for k in ('hydration','hydrate','did not match','server rendered'))) else None)
  assert page.request.get(base+'/api/health').json()['framework']=='nextjs'
  assert page.request.get(base+'/api/tutor').status==405
  page.goto(base+'/#coding',wait_until='domcontentloaded')
  page.get_by_role('heading',name='Learn to code yourself.').wait_for()
  page.get_by_role('button',name='Independent · no hints or solutions').click()
  assert page.get_by_role('button',name='Reveal reference').count()==0
  page.locator('[data-action="coding-pick"][data-index="18"]').click()
  page.locator('#coding-editor').fill('function double(n){return n*2;}')
  page.get_by_role('button',name='Run tests →').click()
  page.get_by_text('PASS · All programmed assertions passed.',exact=False).wait_for(timeout=10000)
  assert page.evaluate("JSON.parse(localStorage.getItem('fabready.v2')).codingResults.j01.independent")
  page.locator('[data-action="coding-pick"][data-index="20"]').click()
  page.get_by_role('button',name='Run tests →').click()
  page.get_by_text('NOT PASSED · Read the first error',exact=False).wait_for(timeout=10000)
  page.reload(wait_until='domcontentloaded'); page.get_by_text('1/30 challenges passed',exact=False).wait_for()
  page.get_by_role('button',name='Start from absolute zero →').click();page.get_by_role('heading',name='Files, folders and the terminal').wait_for()
  page.set_viewport_size({'width':390,'height':844});page.goto(base+'/#coding',wait_until='domcontentloaded');page.get_by_role('heading',name='Learn to code yourself.').wait_for()
  assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 2'), 'Mobile horizontal overflow'
  page.goto(base+'/diagnostics.html',wait_until='domcontentloaded')
  assert page.url.rstrip('/').endswith('/diagnostics')
  page.get_by_role('heading',name='Check this browser').wait_for()
  page.get_by_role('button',name='Run checks').click()
  page.get_by_text('5/5 browser diagnostic checks passed',exact=False).wait_for(timeout=150000)
  page.get_by_role('link',name='← Back to Developer Studio').click()
  page.get_by_role('heading',name='Your coding workspace').wait_for()
  assert not errors,errors
  browser.close()
  print('PASS: Chromium desktop/mobile, JS worker pass and fail, independent mode, saved progress, navigation, no page errors.')
finally:
 if server: server.terminate();server.wait(timeout=5)
