const img = k => 'assets/img/' + k;
const eur = n => '€' + n.toFixed(2);
const FREE_SHIP = 40;
const IG = 'https://www.instagram.com/fleurdemer_mt/';

/* ---------- state ---------- */
let cart = [];  // {id,qty}
let filt = {coll:null, colour:null, style:null, sort:'feat'};
let ship = 'local', giftwrap = false, pq = 1, lastOrder = null;

const P = id => PRODUCTS.find(p => p.id == id);
const cartCount = () => cart.reduce((a, c) => a + c.qty, 0);
const subtotal = () => cart.reduce((a, c) => a + P(c.id).price * c.qty, 0);
const hex = k => COLOURS[k].hex;

/* ---------- art ---------- */
const I = {
  search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  arrow:'<svg class="arr" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  ig:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
  lock:'<svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  hand:'<svg viewBox="0 0 24 24"><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-6.5a1.5 1.5 0 0 1 3 0V11m0-5a1.5 1.5 0 0 1 3 0v7c0 4.5-2.5 8-7 8-3 0-4.5-1.5-6-4l-2.2-3.6a1.5 1.5 0 0 1 2.5-1.6L8 13"/></svg>',
  feather:'<svg viewBox="0 0 24 24"><path d="M20 4C10 4 5 10 5 19M5 19l3-3M20 4c0 8-5 13-12 12M9 9h6M7 13h7"/></svg>',
  gift:'<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8S10.5 3 8 3.5 7 8 12 8zm0 0s1.5-5 4-4.5S17 8 12 8z"/></svg>',
  truck:'<svg viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>',
  ret:'<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  spark:'<svg viewBox="0 0 24 24"><path d="M12 2c.8 5.2 3.8 8.2 10 10-6.2 1.8-9.2 4.8-10 10-.8-5.2-3.8-8.2-10-10 6.2-1.8 9.2-4.8 10-10z"/></svg>',
};
/* one continuous-line face, drawn in on load */
const FACE = (cls='') => `<svg class="lineface ${cls}" viewBox="0 0 320 420" fill="none">
  <path pathLength="1" d="M206 28C140 26 98 82 100 148c1 26-10 42-24 58 10 8 20 9 26 16-8 6-12 14-4 20-6 6-4 14 6 18-2 22 8 44 38 48 32 4 52 26 50 84"/>
  <path pathLength="1" d="M118 152c12 12 32 12 44-1M112 126c18-10 40-8 56 4"/>
  <path pathLength="1" d="M206 28c66 6 92 80 64 150-20 50-12 110 30 170"/>
  <circle pathLength="1" cx="220" cy="160" r="38"/>
  <path pathLength="1" d="M40 400c40-60 90-80 140-74"/>
</svg>`;
const FLOWER = `<svg viewBox="0 0 24 24" class="fl"><path d="M12 22V12M12 12c-4-1-6-4-6-8 2 1 4 3 6 5 2-2 4-4 6-5 0 4-2 7-6 8zM8 3l2 4M16 3l-2 4M12 1v6"/></svg>`;

/* ---------- chrome ---------- */
function header(){
  return `
  <div class="announce"><div class="track">${Array(2).fill(`<span>Free Malta & Gozo delivery over €${FREE_SHIP}</span><i>✿</i><span>Every pair hand-shaped, baked & gilded in Malta</span><i>✿</i><span>Gift-wrapped as standard</span><i>✿</i><span>Hypoallergenic posts & hooks</span><i>✿</i>`).join('')}</div></div>
  <header class="site" id="hdr"><div class="wrap hdr">
    <nav class="hnav">
      <a href="#/shop/all">Shop all</a>
      <a href="#/shop/faces">Faces & Lines</a>
      <a href="#/shop/stone">Stone & Gold</a>
      <a href="#/shop/colour">Colour</a>
      <a href="#/story">Studio</a>
    </nav>
    <a class="logo" href="#/" aria-label="Fleur de Mer home"><img src="${img('logo.png')}" alt="Fleur de Mer"></a>
    <div class="hdr-right">
      <button class="icon-btn" title="Search" onclick="openSearch()">${I.search}</button>
      <button class="icon-btn hide-s" title="Wishlist" onclick="toast('Wishlist coming soon ✿')">${I.heart}</button>
      <button class="icon-btn bag-btn" title="Bag" onclick="openCart()">${I.bag}${cartCount()?`<span class="badge">${cartCount()}</span>`:''}</button>
    </div>
  </div></header>`;
}
function footer(){
  return `<footer><div class="wrap">
    <div class="f-big">Wear something <em>nobody else</em> has.</div>
    <div class="cols">
      <div><img class="f-logo" src="${img('logo-cream.png')}" alt="Fleur de Mer">
        <p>Polymer clay earrings, sculpted, baked, sanded and gilded by hand in Malta. Small batches, often one of a kind.</p></div>
      <div><h5>Shop</h5><a href="#/shop/all">All earrings</a>${Object.entries(COLLECTIONS).map(([k,v])=>`<a href="#/shop/${k}">${v.name}</a>`).join('')}</div>
      <div><h5>Help</h5><a href="#/story">About the studio</a><a>Delivery & returns</a><a>Caring for clay jewellery</a><a>Custom & bridal orders</a><a>Stockists</a></div>
      <div><h5>Follow</h5><a href="${IG}" target="_blank" rel="noopener">${I.ig} @fleurdemer_mt</a>
        <h5 style="margin-top:26px">Studio</h5><p>Malta<br><span class="muted">[address & hours to confirm]</span></p></div>
    </div>
    <div class="bottom"><span>© 2026 Fleur de Mer · Handmade in Malta</span><span>Demo storefront — no real orders or payments</span></div>
  </div></footer>`;
}
function cardHTML(p, i=0){
  const c = COLLECTIONS[p.coll];
  return `<article class="card reveal" style="--a:${hex(p.accent)};--b:${hex(c.accent2)};--d:${(i%4)*70}ms" onclick="go('#/p/${p.id}')">
    <div class="ph">
      <div class="frame"><img src="${img(p.img)}" alt="${p.name}" loading="lazy"></div>
      ${p.tag?`<span class="tag">${p.tag}</span>`:''}
      <button class="quick" onclick="event.stopPropagation();add('${p.id}')">+ Add</button>
    </div>
    <div class="info">
      <div><div class="nm">${p.name}</div><div class="sub">${p.tagline}</div></div>
      <div class="pr">${eur(p.price)}</div>
    </div>
    <div class="dots">${p.colours.map(k=>`<i style="background:${hex(k)}" title="${COLOURS[k].name}"></i>`).join('')}</div>
  </article>`;
}

/* ---------- views ---------- */
function vHome(){
  const feat = ['verde','grotto','mosaic','profile','rosa','marea','lagoon','muse'].map(P);
  return header()+`
  <section class="hero">
    <div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <div class="eyebrow">${FLOWER} Polymer clay · Handmade in Malta</div>
        <h1>Little <em>sculptures</em><br>for your ears.</h1>
        <p class="lead">Bold, feather-light earrings shaped by hand — continuous-line faces, gilded geodes and colour that refuses to whisper.</p>
        <div class="ctas"><a class="btn btn-ink" href="#/shop/all">Shop the collection ${I.arrow}</a><a class="btn btn-line" href="#/story">Meet the studio</a></div>
      </div>
      <div class="hero-art">
        ${FACE('hf')}
        <a class="hp p1" href="#/p/verde"><img src="${img('verde-face.jpg')}" alt="Verde Face Hooks"></a>
        <a class="hp p2" href="#/p/mosaic"><img src="${img('mosaic-hex.jpg')}" alt="Mosaic Colour-Block Hex"></a>
        <a class="hp p3" href="#/p/grotto"><img src="${img('geode-drops.jpg')}" alt="Grotto Geode Drops"></a>
        <div class="seal"><svg viewBox="0 0 200 200"><defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs><text><textPath href="#circ">fleur de mer ✿ flower of the sea ✿ malta ✿ </textPath></text></svg><span>✿</span></div>
        <div class="price-note"><b>Verde Face Hooks</b><span>${eur(P('verde').price)} · Bestseller</span></div>
      </div>
    </div>
  </section>

  <div class="marquee"><div class="track">${Array(2).fill(['One of a kind','✿','Hand-gilded','✿','Feather-light','✿','Hypoallergenic','✿','Small batch','✿','Wearable art','✿']).flat().map(t=>`<span>${t}</span>`).join('')}</div></div>

  <section class="block"><div class="wrap">
    <div class="sec-head reveal"><div><div class="eyebrow">The palette</div><h2>Shop by <em>colour</em></h2></div><p>Every pair starts with a colour story. Pick yours.</p></div>
    <div class="swatches reveal">${Object.entries(COLOURS).map(([k,v])=>`<button class="sw" onclick="go('#/colour/${k}')" style="--c:${v.hex}"><span class="disc ${k=='gold'?'gold':''}"></span><small>${v.name}</small></button>`).join('')}</div>
  </div></section>

  <section class="block" style="padding-top:0"><div class="wrap">
    <div class="sec-head reveal"><div><div class="eyebrow">Fresh from the oven</div><h2>The <em>current</em> drop</h2></div><a class="link" href="#/shop/all">See every pair ${I.arrow}</a></div>
    <div class="grid-p stagger">${feat.map(cardHTML).join('')}</div>
  </div></section>

  <section class="colls"><div class="wrap">
    <div class="sec-head reveal light"><div><div class="eyebrow">Collections</div><h2>Four moods, <em>one hand</em></h2></div></div>
    <div class="coll-grid">${Object.entries(COLLECTIONS).map(([k,v],i)=>`
      <a class="coll reveal" href="#/shop/${k}" style="--a:${hex(v.accent)};--b:${hex(v.accent2)};--d:${i*90}ms">
        <div class="cimg"><img src="${img(v.img)}" alt="" loading="lazy"></div>
        <div class="ctext"><small>0${i+1} · ${PRODUCTS.filter(p=>p.coll==k).length} designs</small><h3>${v.name}</h3><p>${v.line}</p><span class="go">${I.arrow}</span></div>
      </a>`).join('')}</div>
  </div></section>

  <section class="block process"><div class="wrap">
    <div class="proc-grid">
      <div class="reveal">
        <div class="eyebrow">From clay to ear</div>
        <h2>Made slowly, <em>on purpose.</em></h2>
        <p class="lead">No moulds from a factory, no two pairs identical. Each piece passes through the same five pairs of hands — well, one pair, five times.</p>
        <img class="layers" src="${img('mb-layers.jpg')}" alt="Clay, resin, gold leaf and paper textures">
      </div>
      <ol class="steps">${[
        ['Condition','Clay is warmed, mixed and rolled into colour — marbled, layered or built into canes.'],
        ['Shape','Cut freehand or with hand-made cutters. Faces are drawn in one continuous line of clay.'],
        ['Bake','Cured low and slow so every piece is strong yet barely-there light.'],
        ['Sand & gild','Edges are sanded smooth and finished with gold leaf paint by hand.'],
        ['Assemble','Hypoallergenic posts, gold-filled rings, a final check — then into its gift box.'],
      ].map(([t,d],i)=>`<li class="reveal" style="--d:${i*80}ms"><span class="n">0${i+1}</span><div><h4>${t}</h4><p>${d}</p></div></li>`).join('')}</ol>
    </div>
  </div></section>

  <section class="block wrapgift"><div class="wrap gift-grid">
    <div class="gimgs reveal"><img src="${img('mb-box.jpg')}" alt="Fleur de Mer gift box concept"><img src="${img('mb-pouch.jpg')}" alt="Line-art cotton pouch concept"></div>
    <div class="reveal">
      <div class="eyebrow">Gift-ready, always</div>
      <h2>Arrives like a <em>small exhibition.</em></h2>
      <p class="lead">Every order comes in a colour-blocked keepsake box with a line-art cotton pouch — ready to give, or to keep for yourself (we won't tell).</p>
      <ul class="ticks"><li>${I.gift} Free gift wrap & handwritten note</li><li>${I.truck} Free Malta & Gozo delivery over €${FREE_SHIP}</li><li>${I.ret} 14-day returns on unworn pairs</li></ul>
      <small class="muted">Packaging shown is a design concept.</small>
    </div>
  </div></section>

  <section class="block" style="padding-top:0"><div class="wrap">
    <div class="sec-head reveal"><div><div class="eyebrow">@fleurdemer_mt</div><h2>Seen on <em>Instagram</em></h2></div><a class="link" href="${IG}" target="_blank" rel="noopener">Follow along ${I.arrow}</a></div>
    <div class="ig">${['rosa-ovals.jpg','profile-studs.jpg','lagoon-hoops.jpg','marea-marble.jpg','muse-hex.jpg','geode-drops.jpg'].map((f,i)=>`<a class="reveal" style="--d:${i*60}ms" href="${IG}" target="_blank" rel="noopener"><img src="${img(f)}" alt="" loading="lazy"><span>${I.ig}</span></a>`).join('')}</div>
  </div></section>

  <div class="wrap"><div class="news reveal">
    ${FACE('nf')}
    <div><div class="eyebrow">Join the sea garden</div><h2>First dibs on <em>every drop.</em></h2><p>New collections sell out in hours. Get them a day early, plus 10% off your first pair.</p></div>
    <form onsubmit="event.preventDefault();this.reset();toast('You\\'re in — welcome to the sea garden ✿')"><input type="email" required placeholder="Your email"><button class="btn btn-gold">Sign me up</button></form>
  </div></div>
  `+footer();
}

function filtered(base){
  let l = base.filter(p => (!filt.colour || p.colours.includes(filt.colour)) && (!filt.style || p.style == filt.style));
  if (filt.sort=='low') l=[...l].sort((a,b)=>a.price-b.price);
  if (filt.sort=='high') l=[...l].sort((a,b)=>b.price-a.price);
  if (filt.sort=='new') l=[...l].sort((a,b)=>(b.tag=='New')-(a.tag=='New'));
  return l;
}
function vShop(coll){
  const c = COLLECTIONS[coll];
  const base = c ? PRODUCTS.filter(p=>p.coll==coll) : PRODUCTS;
  const list = filtered(base);
  const title = c ? c.name : filt.colour ? COLOURS[filt.colour].name : 'All earrings';
  const blurb = c ? c.blurb : filt.colour ? `Every pair with a touch of ${COLOURS[filt.colour].name.toLowerCase()}.` : 'Every pair currently in the studio. Small batches — when they\'re gone, they\'re gone.';
  const a = c ? hex(c.accent) : filt.colour ? hex(filt.colour) : hex('emerald');
  return header()+`
  <section class="page-head" style="--a:${a}"><div class="wrap">
    <div class="crumbs"><a href="#/">Home</a> / ${title}</div>
    <h1>${c?c.name.replace(/& (\w+)/,'& <em>$1</em>'):title}</h1>
    <p>${blurb}</p>
    <div class="chips">
      <a class="chip ${!c&&!filt.colour?'on':''}" href="#/shop/all">All</a>
      ${Object.entries(COLLECTIONS).map(([k,v])=>`<a class="chip ${k==coll?'on':''}" href="#/shop/${k}">${v.name}</a>`).join('')}
    </div>
  </div>${FACE('ph-face')}</section>
  <div class="wrap">
    <div class="toolbar">
      <div class="tb-swatches">${Object.entries(COLOURS).map(([k,v])=>`<button class="mini-sw ${filt.colour==k?'on':''} ${k=='gold'?'gold':''}" style="--c:${v.hex}" title="${v.name}" onclick="setF('colour','${k}')"></button>`).join('')}</div>
      <div class="tb-right">
        <div class="seg">${Object.entries(STYLES).map(([k,v])=>`<button class="${filt.style==k?'on':''}" onclick="setF('style','${k}')">${v}</button>`).join('')}</div>
        <select onchange="filt.sort=this.value;render()">${[['feat','Featured'],['new','Newest'],['low','Price: low–high'],['high','Price: high–low']].map(([k,l])=>`<option value="${k}" ${filt.sort==k?'selected':''}>${l}</option>`).join('')}</select>
      </div>
    </div>
    <div class="count">${list.length} ${list.length==1?'design':'designs'}${filt.colour||filt.style?` · <a class="link" onclick="filt.colour=null;filt.style=null;render()">clear filters</a>`:''}</div>
    ${list.length?`<div class="grid-p stagger">${list.map(cardHTML).join('')}</div>`:`<div class="empty">${FACE()}<p>Nothing in that combination — yet. <a class="link" onclick="filt.colour=null;filt.style=null;render()">Clear filters</a></p></div>`}
  </div>`+footer();
}

function vProduct(id){
  const p = P(id); if(!p) return vHome();
  const c = COLLECTIONS[p.coll];
  const rel = PRODUCTS.filter(x=>x.id!=p.id).sort((a,b)=>(b.coll==p.coll)-(a.coll==p.coll)||b.colours.filter(k=>p.colours.includes(k)).length-a.colours.filter(k=>p.colours.includes(k)).length).slice(0,4);
  return header()+`<div class="wrap">
    <div class="crumbs" style="padding-top:30px"><a href="#/">Home</a> / <a href="#/shop/${p.coll}">${c.name}</a> / ${p.name}</div>
    <div class="pdp" style="--a:${hex(p.accent)};--b:${hex(c.accent2)}">
      <div class="gallery">
        <div class="big" onmousemove="zoom(event,this)" onmouseleave="this.firstElementChild.style.transform=''"><img src="${img(p.img)}" alt="${p.name}"></div>
        ${FACE('pdp-face')}
      </div>
      <div class="pinfo">
        <div class="eyebrow">${c.name}${p.tag?` · <span class="gold-t">${p.tag}</span>`:''}</div>
        <h1>${p.name}</h1>
        <p class="tl">${p.tagline}</p>
        <div class="price">${eur(p.price)}</div>
        <p class="desc">${p.desc}</p>
        <div class="pal"><span>Palette</span>${p.colours.map(k=>`<a href="#/colour/${k}" class="${k=='gold'?'gold':''}" style="--c:${hex(k)}" title="${COLOURS[k].name}"></a>`).join('')}</div>
        <div class="stock"><i></i>${p.stock<=3?`Only ${p.stock} pairs left in this batch`:'In stock'} · ships in 1–2 working days</div>
        <div class="buy">
          <div class="qty"><button onclick="pq=Math.max(1,pq-1);this.nextElementSibling.textContent=pq">−</button><span>${pq}</span><button onclick="pq=Math.min(${p.stock},pq+1);this.previousElementSibling.textContent=pq">+</button></div>
          <button class="btn btn-ink grow" onclick="add('${p.id}',pq)">Add to bag — ${eur(p.price)}</button>
        </div>
        <div class="perks"><div>${I.feather}Feather-light</div><div>${I.hand}Made by hand</div><div>${I.gift}Gift-boxed</div></div>
        <details open><summary>Details & size</summary><p>${p.size}<br>${p.mat}</p></details>
        <details><summary>Caring for your pair</summary><p>Polymer clay is strong and water-resistant, but keep it away from perfume, hairspray and swimming pools. Store flat in the pouch, and wipe gently with a soft dry cloth.</p></details>
        <details><summary>Delivery & returns</summary><p>Malta & Gozo €3.50, free over €${FREE_SHIP} · 1–2 working days. EU tracked €8 · 3–6 days. Unworn pairs can be returned within 14 days (studs excepted, for hygiene).</p></details>
        <details><summary>Every pair is unique</summary><p>Because each piece is shaped by hand, colours, marbling and gilding will vary slightly from the photo. That's the whole point.</p></details>
      </div>
    </div>
    <div class="sec-head" style="margin-top:40px"><div><div class="eyebrow">Keep looking</div><h2>You might <em>also</em> love</h2></div></div>
    <div class="grid-p">${rel.map(cardHTML).join('')}</div>
  </div>`+footer();
}

function vStory(){
  return header()+`
  <section class="story-hero"><div class="wrap">
    <div class="eyebrow">${FLOWER} The studio</div>
    <h1><em>Fleur de mer</em> — flower of the sea.</h1>
    <p class="lead">A tiny polymer clay studio in Malta, making earrings that sit somewhere between jewellery and sculpture.</p>
  </div>${FACE('st-face')}</section>
  <div class="wrap story-grid">
    <div class="reveal"><img src="${img('marea-marble.jpg')}" alt=""></div>
    <div class="reveal">
      <h2>Why <em>clay?</em></h2>
      <p>Because it can be anything: marble, stone, a rose, a face drawn in one breath. Polymer clay lets bold, sculptural shapes stay light enough to wear from morning coffee to the last ferry home.</p>
      <p>Our name comes from the sea that surrounds us — the colours of the water at the Blue Grotto, the gold of limestone at sunset, the wild flowers that grow on the cliffs. Our logo's flower is a little nod to them.</p>
      <p>Everything is designed, shaped, baked, sanded, gilded and assembled by hand, in small batches. When a design sells out, it may come back a little different — or not at all.</p>
      <a class="btn btn-ink" href="#/shop/all">Shop the collection ${I.arrow}</a>
    </div>
  </div>
  <div class="wrap"><div class="facts">${[['100%','handmade in Malta'],['~5 g','average weight per earring'],['0','nickel in our posts & hooks'],['1','pair of hands']].map(([n,l])=>`<div class="reveal"><b>${n}</b><span>${l}</span></div>`).join('')}</div></div>
  <div class="wrap"><div class="custom reveal">
    <div><div class="eyebrow">Custom & bridal</div><h2>Want something <em>made just for you?</em></h2><p>Bridesmaid sets, colour-matched pairs, one-off commissions — send a message on Instagram and we'll sketch something together.</p></div>
    <a class="btn btn-gold" href="${IG}" target="_blank" rel="noopener">${I.ig} Message on Instagram</a>
  </div></div>`+footer();
}

/* ---------- checkout ---------- */
function shipCost(){const s=subtotal();return ship=='collect'?0:ship=='eu'?8:(s>=FREE_SHIP?0:3.5)}
function lines(items){return items.map(c=>{const p=P(c.id);return `<div class="sum-item"><div class="th"><img src="${img(p.img)}" alt=""><span class="q">${c.qty}</span></div><div><div class="nm">${p.name}</div><small>${COLLECTIONS[p.coll].name}</small></div><div>${eur(p.price*c.qty)}</div></div>`}).join('')}
function vCheckout(){
  if(!cart.length) return header()+`<div class="wrap"><div class="success">${FACE()}<h2>Your bag is empty</h2><p class="muted">Find a pair that feels like you.</p><a class="btn btn-ink" href="#/shop/all">Browse earrings</a></div></div>`+footer();
  const s=subtotal(), sh=shipCost(), tot=s+sh;
  const opt=(k,t,sub,pr)=>`<div class="opt ${ship==k?'on':''}" onclick="keepForm(()=>ship='${k}')"><span class="rad"></span><span class="t">${t}<small>${sub}</small></span><span class="p">${pr}</span></div>`;
  const up = PRODUCTS.filter(p=>!cart.some(c=>c.id==p.id)).slice(0,2);
  return `<div class="co-head"><div class="wrap"><a href="#/"><img src="${img('logo.png')}" alt="Fleur de Mer"></a><div class="secure">${I.lock} Secure checkout</div></div></div>
  <div class="wrap co">
    <div class="co-main">
      <div class="demo-note">✿ <span><b>Demo checkout.</b> Nothing you type is sent or stored, and no payment is taken.</span></div>
      <div class="exp-row"><button class="ap" onclick="place()">Apple Pay</button><button class="gp" onclick="place()">G Pay</button></div>
      <div class="or">or pay with card</div>
      <h2>Contact</h2>
      <div class="field"><label>Email</label><input autocomplete="off" placeholder="you@example.com"></div>
      <h2>Delivery</h2>
      ${opt('local','Malta & Gozo','1–2 working days',s>=FREE_SHIP?'Free':'€3.50')}
      ${opt('collect','Collect in person','We\'ll message you to arrange','Free')}
      ${opt('eu','EU — tracked','3–6 working days','€8.00')}
      ${ship!='collect'?`<div class="two"><div class="field"><label>First name</label><input autocomplete="off"></div><div class="field"><label>Last name</label><input autocomplete="off"></div></div>
      <div class="field"><label>Address</label><input autocomplete="off"></div>
      <div class="two"><div class="field"><label>Locality</label><input autocomplete="off"></div><div class="field"><label>Postcode</label><input autocomplete="off"></div></div>`
      :`<div class="two"><div class="field"><label>Full name</label><input autocomplete="off"></div><div class="field"><label>Phone</label><input autocomplete="off" placeholder="+356"></div></div>`}
      <label class="check"><input type="checkbox" ${giftwrap?'checked':''} onchange="giftwrap=this.checked"> This is a gift — add a handwritten note & hide prices</label>
      <h2>Payment</h2>
      <div class="card-box">
        <div class="field"><label>Card number</label><input autocomplete="off" placeholder="1234 1234 1234 1234"></div>
        <div class="two"><div class="field"><label>Expiry</label><input autocomplete="off" placeholder="MM / YY"></div><div class="field"><label>CVC</label><input autocomplete="off" placeholder="CVC"></div></div>
      </div>
      <button class="btn btn-ink block pay" onclick="place()">${I.lock} Pay ${eur(tot)}</button>
    </div>
    <aside class="co-side">
      <h3>Your order</h3>
      ${lines(cart)}
      ${up.length?`<div class="co-up"><small class="eyebrow">Pairs well with</small>${up.map(p=>`<div class="up-item"><img src="${img(p.img)}" alt=""><div><b>${p.name}</b><small>${eur(p.price)}</small></div><button onclick="keepForm(()=>{const c=cart.find(c=>c.id=='${p.id}');c?c.qty++:cart.push({id:'${p.id}',qty:1})});toast('Added ✿')">+ Add</button></div>`).join('')}</div>`:''}
      <div class="disc"><input placeholder="Discount code"><button onclick="toast('Code applied (demo)')">Apply</button></div>
      <div class="row"><span>Subtotal</span><span>${eur(s)}</span></div>
      <div class="row"><span>Delivery</span><span>${sh?eur(sh):'Free'}</span></div>
      <div class="row total"><span>Total</span><span>${eur(tot)}</span></div>
    </aside>
  </div>`;
}
function vSuccess(){
  const o=lastOrder; if(!o) return vHome();
  return header()+`<div class="wrap"><div class="success">
    ${FACE()}
    <div class="eyebrow">Order FDM-${o.no}</div>
    <h1>Thank you — <em>it's being wrapped.</em></h1>
    <p class="muted">A confirmation is on its way to your inbox (well, it would be — this is a demo).</p>
    <div class="box">${lines(o.items)}<div class="row total"><span>Paid</span><span>${eur(o.total)}</span></div></div>
    <a class="btn btn-ink" href="#/">Back to the shop</a>
  </div></div>`+footer();
}

/* ---------- cart drawer ---------- */
function drawerHTML(){
  const s=subtotal(), left=Math.max(0,FREE_SHIP-s);
  return `<div class="dr-head"><h3>Your bag <small>(${cartCount()})</small></h3><button class="icon-btn" onclick="closeCart()">${I.x}</button></div>
  ${cart.length?`<div class="ship-bar">${left>0?`<b>${eur(left)}</b> away from free Malta & Gozo delivery`:'✿ You\'ve unlocked <b>free delivery</b>'}<div class="bar"><i style="width:${Math.min(100,s/FREE_SHIP*100)}%"></i></div></div>`:''}
  <div class="dr-items">${cart.length?cart.map(c=>{const p=P(c.id);return `<div class="line-item"><img src="${img(p.img)}" alt=""><div><div class="nm">${p.name}</div><small>${COLLECTIONS[p.coll].name}</small><div class="mini-qty"><button onclick="qty('${p.id}',-1)">−</button><span>${c.qty}</span><button onclick="qty('${p.id}',1)">+</button></div></div><div class="lp">${eur(p.price*c.qty)}<a onclick="qty('${p.id}',-999)">Remove</a></div></div>`}).join(''):`<div class="dr-empty">${FACE()}<p>Your bag is empty.</p><a class="btn btn-line" onclick="closeCart();go('#/shop/all')">Start shopping</a></div>`}</div>
  ${cart.length?`<div class="dr-foot"><div class="row"><span>Subtotal</span><span>${eur(s)}</span></div><small class="muted">Gift box included · delivery at checkout</small>
  <button class="btn btn-ink block" onclick="closeCart();go('#/checkout')">Checkout · ${eur(s)}</button></div>`:''}`;
}
function openCart(){drawer.innerHTML=drawerHTML();drawer.classList.add('on');scrim.classList.add('on')}
function closeCart(){drawer.classList.remove('on');scrim.classList.remove('on')}
scrim.onclick=()=>{closeCart();searchOv.classList.remove('on')};

/* ---------- search ---------- */
function openSearch(){
  searchOv.classList.add('on');
  searchOv.innerHTML=`<div class="wrap"><div class="s-top"><div class="eyebrow">Search</div><button class="icon-btn" onclick="searchOv.classList.remove('on')">${I.x}</button></div>
  <input id="q" placeholder="Faces, gold, marble…" oninput="doSearch(this.value)">
  <div class="chips">${['Faces','Gold','Marble','Rose','Studs','Green'].map(s=>`<button class="chip" onclick="q.value='${s}';doSearch('${s}')">${s}</button>`).join('')}</div>
  <div id="sres" class="grid-p"></div></div>`;
  setTimeout(()=>q.focus(),30);
}
function doSearch(v){
  v=v.toLowerCase().trim();
  const r=v?PRODUCTS.filter(p=>[p.name,p.tagline,p.desc,p.style,COLLECTIONS[p.coll].name,...p.colours.map(k=>COLOURS[k].name)].join(' ').toLowerCase().includes(v)):[];
  sres.innerHTML=r.map(cardHTML).join('').replaceAll(`onclick="go(`,`onclick="searchOv.classList.remove('on');go(`)||(v?'<p class="muted">No matches — try a colour.</p>':'');
  sres.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'));
}

/* ---------- actions ---------- */
function add(id,n=1){const c=cart.find(c=>c.id==id);c?c.qty+=n:cart.push({id,qty:n});pq=1;refreshBadge();openCart()}
function qty(id,d){const c=cart.find(c=>c.id==id);c.qty+=d;if(c.qty<1)cart=cart.filter(x=>x!==c);drawer.innerHTML=drawerHTML();refreshBadge()}
function refreshBadge(){const b=document.querySelector('.bag-btn');if(b){b.innerHTML=I.bag+(cartCount()?`<span class="badge">${cartCount()}</span>`:'');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}}
/* re-rendering checkout rebuilds the form, so carry over what was typed */
function keepForm(fn){
  const sel='.co-main input';const keep=[...document.querySelectorAll(sel)].map(e=>e.type=='checkbox'?e.checked:e.value);
  fn();render();
  document.querySelectorAll(sel).forEach((e,i)=>{if(i in keep&&typeof keep[i]==(e.type=='checkbox'?'boolean':'string')){e.type=='checkbox'?e.checked=keep[i]:e.value=keep[i]}});
}
function place(){lastOrder={no:Math.floor(10000+Math.random()*89999),items:cart.map(c=>({...c})),total:subtotal()+shipCost()};cart=[];go('#/success')}
function setF(k,v){filt[k]=filt[k]==v?null:v;render()}
function zoom(e,el){const r=el.getBoundingClientRect();const im=el.firstElementChild;im.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`;im.style.transform='scale(1.8)'}
function toast(t){const e=document.getElementById('toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200)}
function go(h){location.hash=h}

/* ---------- motion ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
function wireMotion(){
  document.querySelectorAll('.reveal:not(.in)').forEach(e=>io.observe(e));
  const h=document.getElementById('hdr'); if(h) h.classList.toggle('scrolled',scrollY>40);
}
addEventListener('scroll',()=>{const h=document.getElementById('hdr');if(h)h.classList.toggle('scrolled',scrollY>40);
  const art=document.querySelector('.hero-art');if(art&&scrollY<900){art.style.setProperty('--sy',scrollY)}},{passive:true});
/* soft gold cursor ring on devices with a mouse */
if(matchMedia('(pointer:fine)').matches){
  const cur=document.getElementById('cursor');let x=0,y=0,cx=0,cy=0;
  addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;cur.classList.add('on');
    cur.classList.toggle('big',!!e.target.closest('a,button,.card,.sw,select,input,summary'))});
  (function loop(){cx+=(x-cx)*.18;cy+=(y-cy)*.18;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)})();
}

/* ---------- router ---------- */
let lastRoute='';
function render(){
  const [a,b]=(location.hash.slice(2)||'').split('/');
  const route=a+'/'+(b||'');
  const changed=lastRoute!==route;
  let html;
  if(a=='shop'){if(changed){filt.colour=null;filt.style=null}html=vShop(b||'all')}
  else if(a=='colour'){if(changed){filt.style=null;filt.colour=COLOURS[b]?b:null}html=vShop('all')}
  else if(a=='p'){if(changed)pq=1;html=vProduct(b)}
  else if(a=='story')html=vStory();
  else if(a=='checkout')html=vCheckout();
  else if(a=='success')html=vSuccess();
  else html=vHome();
  lastRoute=route;
  app.innerHTML=html;
  document.body.dataset.view=a||'home';
  if(changed)scrollTo(0,0);
  // product cards already on screen after a filter change shouldn't re-animate
  if(!changed)document.querySelectorAll('.card.reveal').forEach(e=>e.classList.add('in'));
  wireMotion();
}
addEventListener('hashchange',render);
render();
