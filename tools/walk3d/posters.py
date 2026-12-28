import sys
from playwright.sync_api import sync_playwright
from PIL import Image
R='../../public/'
J={'atelier':('commerce-considered',.355,.2),'estate':('modern-estate',.0,.0)}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for s in sys.argv[1:]:
        slug,td,tm=J[s]
        for kind,w,h,t in (('poster',1600,900,0),('desktop',1440,780,td),('mobile',410,729,tm)):
            g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=1.2 if kind!='poster' else 1);g.goto(f'http://localhost:3200/{s}-walk-in/index.html');g.evaluate('window.__hold=true');g.wait_for_function("document.body.classList.contains('ready')",timeout=120000);g.wait_for_timeout(1500);g.evaluate(f'__walk.at({t})')
            if kind=='poster':g.add_style_tag(content='header,.cap,#rail,#dots,#shade,.panel{display:none!important}')
            g.wait_for_timeout(1200);g.screenshot(path='tmp.png');im=Image.open('tmp.png').convert('RGB')
            if kind=='poster':im.save(R+s+'-walk-in/poster.jpg',quality=84,progressive=True)
            elif kind=='desktop':im.resize((1440,780),3).save(R+f'concept-shots/{slug}-desktop.jpg',quality=86)
            else:im.resize((492,875),3).save(R+f'concept-shots/{slug}-mobile.jpg',quality=86)
            g.close()
    b.close()
