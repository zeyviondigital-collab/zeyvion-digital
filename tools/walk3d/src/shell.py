import json
def page(slug,title,desc,logo,sub,head,caps,panels,road,sorry,poster):
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex,follow">
<meta name="theme-color" content="#0f0c09">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:image" content="https://www.zeyviondigital.com/{slug}/poster.jpg"><meta property="og:type" content="website">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='12' fill='%230c1230'/%3E%3Cpath d='M14 16h20L14 33h20' fill='none' stroke='%232ad8ff' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E">
<link rel="preload" as="image" href="/{slug}/poster.jpg">
<link rel="stylesheet" href="/walk3d/walk.css">
<style>#stage{{background-image:url(/{slug}/poster.jpg)}}#road{{height:{road}vh}}</style>
</head>
<body>
<div id="stage" aria-hidden="true"></div><div id="shade"></div><div id="load"><div id="bar"></div></div>
<header><a class="logo" href="#" data-go="0">{logo}<small>{sub}</small></a>{head}</header>
<main id="road">{caps}</main>
<div id="dots"></div><nav id="rail" aria-label="Stops on the walk"></nav>
{panels}
<div id="toast" role="status"></div>
<section id="sorry">{sorry}</section>
<script type="module" src="/{slug}/main.js"></script>
</body>
</html>'''
cap=lambda at,h,p,row='',tag='h2':f'<section class="cap" data-at="{at}"><{tag}>{h}</{tag}><p>{p}</p>{f"""<div class="row">{row}</div>""" if row else ""}</section>'
wa=lambda t:'https://wa.me/13073461753?text='+__import__('urllib.parse',fromlist=['q']).quote(f'Hi Zeyvion, I\'d like something similar to your concept "{t}" for my business.')
import os
O='../../public/';[os.makedirs(O+d,exist_ok=True) for d in ('atelier-walk-in','estate-walk-in','walk3d/tex')]
open(O+'atelier-walk-in/index.html','w').write(page('atelier-walk-in','Atelier, a 3D walk-in store by Zeyvion Digital','Walk through a 3D boutique, change the finish of each piece and add it to your bag. An e-commerce concept by Zeyvion Digital.','ATELIER','3D store concept by Zeyvion Digital',
 '<a class="btn line back" href="/portfolio" aria-label="All concepts"><span>All concepts</span></a><button class="btn line" id="bagBtn">Bag <span id="count">0</span></button><a class="btn go wide" href="/?concept=commerce-considered#contact">Get a store like this</a>',
 cap('-1,-.5,.05,.085','Step inside.','A 3D boutique you can walk through. Pick up a piece, change its finish, add it to your bag.','<button class="btn go" data-go=".2">Enter the store</button><span class="hint">or scroll to walk</span>','h1')
 +cap('.14,.17,.225,.25','A light in the doorway.','The Ember Candle, poured wax in smoked glass. Tap a white dot to look closer.')
 +cap('.31,.34,.4,.43','Sit a while.','The Sora sofa in soft tan leather, under the Arc pendant.')
 +cap('.46,.485,.53,.56','Quiet company.','The Line side table and the Dune lamp, for reading and late work.')
 +cap('.62,.645,.69,.715','Made to be looked at.','The Forma accent chair, with a soft buttoned back.')
 +cap('.735,.76,.8,.835','For long dinners.','The Morrow dining chair, in olive, rust or cream.'),
 '<aside class="panel" id="detail" aria-live="polite"></aside><aside class="panel" id="bag" aria-label="Your bag"></aside>',1000,
 '<h1>Step inside.</h1><p>This device cannot show the 3D store. The full shop works everywhere.</p><a class="btn go" href="/demos/ecommerce">Open the store</a>',''))
open(O+'estate-walk-in/index.html','w').write(page('estate-walk-in','The Azure Residence, a 3D villa walk-through by Zeyvion Digital','Walk through a 3D villa by day or by evening, from the pool to the sea terrace. A real estate concept by Zeyvion Digital.','AZURE','3D villa concept by Zeyvion Digital',
 '<a class="btn line back" href="/portfolio" aria-label="All concepts"><span>All concepts</span></a><div class="mode" role="group" aria-label="Time of day"><button data-mode="1" aria-pressed="false">Day</button><button data-mode="0" aria-pressed="true">Evening</button></div><a class="btn go wide" href="/?concept=modern-estate#contact">Get a site like this</a>',
 cap('-1,-.5,.06,.1','The Azure Residence.','Walk from the pool to the sea terrace. Switch between day and evening whenever you like.','<button class="btn go" data-go=".28">Enter the villa</button><span class="hint">or scroll to walk</span>','h1')
 +cap('.225,.25,.31,.335','Six metres of light.','A double-height living room in oak, travertine and dark marble. Tap a white dot to look closer.')
 +cap('.35,.37,.4,.425','Around the fire.','Boucle sofas, a low stone table and a long, quiet fire.')
 +cap('.485,.505,.54,.56','A kitchen to gather in.','One long marble island, walnut fronts and seats for four.')
 +cap('.575,.592,.62,.645','Dinner for eight.','A walnut table along the garden glass.')
 +cap('.705,.725,.76,.79','The main suite.','Walnut, linen and a door that opens to the sea.')
 +cap('.86,.885,.925,.945','And then, the view.',''.strip() or 'The city across the water, from your own terrace.'),
 '<aside class="panel" id="detail" aria-live="polite"></aside><aside class="panel" id="final" aria-label="About this home"><h2>The Azure Residence</h2><p class="price">USD 2,450,000</p><dl><div><dt>Bedrooms</dt><dd>5</dd></div><div><dt>Bathrooms</dt><dd>6</dd></div><div><dt>Area</dt><dd>5,200 sq ft</dd></div><div><dt>Outside</dt><dd>Private pool and sea terrace</dd></div></dl><div class="row"><a class="btn go" href="/?concept=modern-estate#contact">Get a site like this</a><a class="btn line" target="_blank" rel="noopener" href="'+wa('The Modern Estate')+'">Ask on WhatsApp</a></div><div class="row" style="margin-top:10px"><a class="btn line" href="/demos/real-estate">See all homes</a><button class="btn line" data-go="0">Walk again</button></div><small>A Zeyvion Digital concept. The home, price and details are made up to show what we can build for your properties.</small></aside>',1150,
 '<h1>The Azure Residence.</h1><p>This device cannot show the 3D villa. The full property site works everywhere.</p><a class="btn go" href="/demos/real-estate">See the homes</a>',''))
