/* FlowerMad theme injector. Hosted externally; Ecwid only holds the small loader.
   No dependency on flowermad-banner.pages.dev (DNS unverified). Hero is native. */
(function () {
  'use strict';
  if (window.__fmTheme) return; window.__fmTheme = true;
  var BASE = window.__fmBase || ''; // set by loader, e.g. GitHub Pages / jsDelivr
  var LOGO = BASE + 'logo.png';
  var WA = 'https://wa.me/201030448000';
  var isHome = /^\/(index\.html)?$/.test(location.pathname) || location.pathname === '';

  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }

  var header = el(
    '<div class="fm fm-shell">' +
    '<div class="fm-top">Fresh flowers delivered in 2-4 hours</div>' +
    '<header class="fm-head">' +
      '<a class="fm-logo" href="/" aria-label="FlowerMad home"><img src="' + LOGO + '" alt="FlowerMad"></a>' +
      '<nav class="fm-nav">' +
        '<a href="/">Home</a><a href="/products/all-products">Shop</a>' +
        '<a href="/products/happy-birthday">Birthday</a>' +
        '<a href="/products/i-love-you-192278451">Love</a>' +
        '<a href="/products/congratulations">Congratulations</a>' +
      '</nav>' +
      '<a class="fm-wa" href="' + WA + '" target="_blank" rel="noopener">Order on WhatsApp</a>' +
    '</header></div>');

  var petals = '';
  for (var i = 0; i < 14; i++) {
    petals += '<span class="fm-petal" style="left:' + (i * 7 + 2) + '%;animation-duration:' +
      (7 + (i % 5) * 1.7) + 's;animation-delay:-' + (i * 0.9) + 's"></span>';
  }

  var hero = el(
    '<div class="fm fm-home">' +
    '<section class="fm-hero"><div class="fm-sparkle"></div>' + petals +
      '<div class="fm-hero-in">' +
        '<div class="fm-copy">' +
          '<div class="fm-eyebrow">FlowerMad &bull; Luxury Flowers in Egypt</div>' +
          '<h1>Happy<br>New Year<br><em>in Bloom</em></h1>' +
          '<p>Start the year with something beautiful. Hand-tied bouquets of premium fresh roses, delivered in 2-4 hours.</p>' +
          '<div class="fm-actions"><a class="fm-btn" href="/products/all-products">Shop Now &rarr;</a>' +
          '<a class="fm-link" href="/products/i-love-you-192278451">Explore Love &rarr;</a></div>' +
          '<div class="fm-rate"><span class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span> 4.8 &bull; 400+ reviews</div>' +
          '<div class="fm-trust">' +
            '<span><b>Same-Day Delivery</b>In 2-4 hours</span>' +
            '<span><b>Premium Fresh</b>Hand-picked daily</span>' +
            '<span><b>Luxury Wrapping</b>Signature box</span>' +
          '</div>' +
        '</div>' +
        '<div class="fm-photo">' +
          '<img src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1400&q=85" alt="Christmas and New Year flowers and gifts">' +
          '<div class="fm-pill">Christmas &amp; New Year<small>Fresh flowers, hand-picked daily</small></div>' +
        '</div>' +
      '</div>' +
    '</section>' +
    '<section class="fm-occ">' +
      '<div class="fm-eyebrow">Shop by Occasion</div>' +
      '<h2>Perfect for <em>Every Moment</em></h2>' +
      '<div class="fm-grid">' +
        '<a class="fm-occ-card" href="/products/happy-birthday"><img src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=85" alt="Birthday flowers"><div><h3>Birthday</h3><p>Make their day unforgettable</p><span class="fm-price">Shop Birthday &rarr;</span></div></a>' +
        '<a class="fm-occ-card" href="/products/i-love-you-192278451"><img src="https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=85" alt="Love flowers"><div><h3>Love</h3><p>Romantic bouquets for someone special</p><span class="fm-price">Shop Love &rarr;</span></div></a>' +
        '<a class="fm-occ-card" href="/products/congratulations"><img src="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=85" alt="Congratulations flowers"><div><h3>Congratulations</h3><p>Celebrate new beginnings in style</p><span class="fm-price">Shop Congratulations &rarr;</span></div></a>' +
      '</div>' +
    '</section>' +
    '<div class="fm-bar">' +
      '<span><b>Fast Delivery</b>Fresh in 2-4 hours</span>' +
      '<span><b>Luxury Packaging</b>Signature wrapping</span>' +
      '<span><b>Freshness Guaranteed</b>Hand-picked daily</span>' +
      '<span><b>Dedicated Support</b>On WhatsApp</span>' +
    '</div></div>');

  function mount() {
    if (!document.body) return setTimeout(mount, 50);
    document.body.classList.add('fm-on');
    document.body.insertBefore(header, document.body.firstChild);
    if (isHome) header.after(hero);
    fixBuyNow();
    // Ecwid re-renders grids on navigation/filter: keep labels English.
    new MutationObserver(fixBuyNow).observe(document.body, { childList: true, subtree: true });
  }

  var fixing = false;
  function fixBuyNow() {
    if (fixing) return; fixing = true;
    document.querySelectorAll('.grid-product__buy-now button,.grid-product__button button,button').forEach(function (b) {
      if (/شراء الآن|اشتري الآن/.test(b.textContent)) b.textContent = 'Buy Now';
    });
    fixing = false;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
(function(){function orig(l){var bs=document.querySelectorAll('button');for(var i=0;i<bs.length;i++){var a=(bs[i].getAttribute('aria-label')||'').toLowerCase();if(!bs[i].closest('.fm-head')&&a.indexOf(l)>-1)return bs[i];}return null;}function hideDup(){var b=orig('search');if(!b)return;var n=b,c=null;while(n.parentElement&&n.parentElement!==document.body){n=n.parentElement;if(n.querySelector('h1'))break;if(n.offsetHeight>0&&n.offsetHeight<=190&&n.querySelector('img'))c=n;}if(c&&c.style.display!=='none')c.style.display='none';}function go(){var h=document.querySelector('.fm-head');if(!h)return setTimeout(go,100);if(!h.querySelector('.fm-icons')){var d=document.createElement('div');d.className='fm-icons';d.innerHTML='<button type="button" class="fm-icon" data-fm="search" aria-label="Search">\uD83D\uDD0D</button><button type="button" class="fm-icon" data-fm="account" aria-label="Account">\uD83D\uDC64</button><button type="button" class="fm-icon" data-fm="cart" aria-label="Cart">\uD83D\uDED2</button>';h.insertBefore(d,h.querySelector('.fm-wa'));d.addEventListener('click',function(e){var k=e.target.getAttribute('data-fm');if(!k)return;var b=orig(k);if(b){b.click();return;}if(k==='account')location.href='/products/account';if(k==='cart')location.href='/products/cart';});}hideDup();}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});})();
(function(){var occ=[['I Love You','/products/i-love-you','\u2764\uFE0F','linear-gradient(135deg,#ff5f8f,#c9184a)','Say it with roses'],['Happy Birthday','/products/happy-birthday','\uD83C\uDF82','linear-gradient(135deg,#ffb703,#fb8500)','Celebrate their day'],['Graduation','/products/graduation','\uD83C\uDF93','linear-gradient(135deg,#4361ee,#7209b7)','Proud moment, fresh blooms'],['Congratulations','/products/congratulations','\uD83C\uDF89','linear-gradient(135deg,#06d6a0,#118ab2)','Cheers to good news'],['Get Well Soon','/products/get-well-soon','\u2600\uFE0F','linear-gradient(135deg,#8ecae6,#219ebc)','A brighter recovery'],['Baby Girl','/products/baby-girl','\uD83C\uDF80','linear-gradient(135deg,#ffc8dd,#ff8fab)','Welcome, little one'],['Baby Boy','/products/baby-boy','\uD83E\uDDF8','linear-gradient(135deg,#a2d2ff,#4361ee)','Welcome, little one'],['Funeral','/products/funeral','\uD83D\uDD4A\uFE0F','linear-gradient(135deg,#6c757d,#343a40)','With deepest sympathy']];function cards(){var g=document.querySelector('.fm-occ-grid');if(g&&!g.dataset.done){g.dataset.done=1;g.innerHTML=occ.map(function(o){return '<a class="fm-occ-card" href="'+o[1]+'" style="background:'+o[3]+'"><span class="fm-occ-ico">'+o[2]+'</span><h3>'+o[0]+'</h3><p>'+o[4]+'</p><span class="fm-occ-go">Shop \u2192</span></a>';}).join('');}document.querySelectorAll('main h1,main h2,main h3').forEach(function(h){if(h.textContent.trim()==='Shop by Occasion'&&!h.closest('.fm-occ')){var n=h;for(var i=0;i<6&&n.parentElement;i++){n=n.parentElement;if(n.querySelectorAll('a').length>=8&&n.offsetHeight<700){n.style.display='none';break;}}}});}function hideNative(){document.querySelectorAll('header,.site-header,.header').forEach(function(e){if(!e.closest('.fm-head')&&!e.classList.contains('fm-head'))e.style.setProperty('display','none','important');});var imgs=document.querySelectorAll('main img');imgs.forEach(function(im){if(im.closest('.fm-head,.fm-hero,.fm-occ'))return;var r=im.getBoundingClientRect();if(r.top<260&&r.width>40&&r.width<220&&im.closest('button')){var n=im;for(var i=0;i<7&&n.parentElement;i++){n=n.parentElement;if(n.querySelector('h1'))break;if(n.offsetHeight>30&&n.offsetHeight<=220&&n.querySelectorAll('button').length>=3)n.style.setProperty('display','none','important');}}});}function menu(){var h=document.querySelector('.fm-head');if(h&&!h.querySelector('.fm-menu-btn')){var b=document.createElement('button');b.type='button';b.className='fm-menu-btn';b.setAttribute('aria-label','Menu');b.textContent='\u2630';h.insertBefore(b,h.querySelector('.fm-icons'));b.addEventListener('click',function(){var nav=h.querySelector('.fm-nav');if(nav)nav.classList.toggle('open');});}}function go(){cards();hideNative();menu();}go();new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});})();
(function(){var occ=[['I Love You','/products/i-love-you','\u2764\uFE0F','linear-gradient(135deg,#ff5f8f,#c9184a)','Say it with roses'],['Happy Birthday','/products/happy-birthday','\uD83C\uDF82','linear-gradient(135deg,#ffb703,#fb8500)','Celebrate their day'],['Graduation','/products/graduation','\uD83C\uDF93','linear-gradient(135deg,#4361ee,#7209b7)','Proud moment, fresh blooms'],['Congratulations','/products/congratulations','\uD83C\uDF89','linear-gradient(135deg,#06d6a0,#118ab2)','Cheers to good news'],['Get Well Soon','/products/get-well-soon','\u2600\uFE0F','linear-gradient(135deg,#8ecae6,#219ebc)','A brighter recovery'],['Baby Girl','/products/baby-girl','\uD83C\uDF80','linear-gradient(135deg,#ffc8dd,#ff8fab)','Welcome, little one'],['Baby Boy','/products/baby-boy','\uD83E\uDDF8','linear-gradient(135deg,#a2d2ff,#4361ee)','Welcome, little one'],['Funeral','/products/funeral','\uD83D\uDD4A\uFE0F','linear-gradient(135deg,#6c757d,#343a40)','With deepest sympathy']];function go(){var g=document.querySelector('.fm-occ .fm-grid');if(g&&!g.dataset.done){g.dataset.done=1;g.classList.add('fm-occ-grid');g.innerHTML=occ.map(function(o){return '<a class="fm-occ-card" href="'+o[1]+'" style="background:'+o[3]+'"><span class="fm-occ-ico">'+o[2]+'</span><h3>'+o[0]+'</h3><p>'+o[4]+'</p><span class="fm-occ-go">Shop \u2192</span></a>';}).join('');}}go();new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});})();
/* English Ecwid UI labels only (exact-match dictionary; user content untouched). */
(function(){var D={'الصفحة الرئيسية':'Home','المتجر':'Store','تخفيضات':'SALE','وفر':'Save','قم بإدخال النص':'Enter text','متوفر في المتجر':'In stock','غير متوفر':'Out of stock','أضف الى عربة التسوق':'Add to Bag','أضف إلى عربة التسوق':'Add to Bag','أضف إلى السلة':'Add to Bag','تفاصيل المنتج':'Product details','إظهار المزيد':'Show more','إظهار أقل':'Show less','البحث عن المنتجات':'Search products','حسابي':'My account','تتبع الطلبات':'Track orders','سلة التسوق':'Shopping bag','الترتيب حسب':'Sort by','التحسين حسب':'Filter by','الكمية':'Quantity','اشتري الآن':'Buy Now','اشترِ الآن':'Buy Now','الدفع':'Checkout','متابعة التسوق':'Continue shopping','المجموع':'Total','المجموع الفرعي':'Subtotal','الشحن':'Shipping','الخصم':'Discount','إغلاق':'Close','بحث':'Search','تسجيل الدخول':'Sign in','إنشاء حساب':'Create account','منتجات ذات صلة':'Related products','قد يعجبك أيضًا':'You may also like','الوصف':'Description','السعر':'Price','اختر':'Choose','مطلوب':'Required','إضافة':'Add','إزالة':'Remove','تطبيق':'Apply','إلغاء':'Cancel','رجوع':'Back','التالي':'Next','المنتجات':'Products'};function tr(root){if(!root)return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){var t=n.nodeValue.trim();if(D[t])n.nodeValue=n.nodeValue.replace(t,D[t]);}root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(function(e){['placeholder','title','aria-label'].forEach(function(a){var v=e.getAttribute(a);if(v&&D[v.trim()])e.setAttribute(a,D[v.trim()]);});});}function go(){tr(document.querySelector('main'));}go();new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});})();
/* Instant search overlay (native Ecwid search lives in hidden header). */
(function(){function open(){var o=document.querySelector('.fm-search-ov');if(!o){o=document.createElement('div');o.className='fm-search-ov';o.innerHTML='<form class="fm-search-box" action="/products/search" method="get"><input type="search" name="keyword" placeholder="Search flowers, bouquets, gifts..." aria-label="Search products" autocomplete="off"><button type="submit">Search</button><button type="button" class="fm-search-x" aria-label="Close">\u00D7</button></form>';document.body.appendChild(o);o.addEventListener('click',function(e){if(e.target===o||e.target.classList.contains('fm-search-x'))o.classList.remove('open');});document.addEventListener('keydown',function(e){if(e.key==='Escape')o.classList.remove('open');});}o.classList.add('open');var i=o.querySelector('input');i.value='';setTimeout(function(){i.focus();},30);}document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.fm-icon[data-fm="search"]');if(b){e.preventDefault();e.stopPropagation();open();}},true);})();
(function(){var D={'مرشحات':'Filters','مسح الكل':'Clear all','مسح':'Clear','من':'From','إلى':'To','الفئة':'Category','البحث في المنتجات':'Search products','البحث':'Search','نتيجة':'results'};function go(){var m=document.querySelector('main');if(!m)return;var w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){var t=n.nodeValue.trim();if(D[t])n.nodeValue=n.nodeValue.replace(t,D[t]);else if(t.indexOf('البحث:')>-1)n.nodeValue=n.nodeValue.replace('البحث:','Search:').replace('نتيجة','results');}}go();new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});})();
/* Correct occasion links + small SKU on product cards. */
(function(){var fix={'/products/i-love-you':'/products/i-love-you-192278451','/products/get-well-soon':'/products/get-well-soon-192278452','/products/funeral':'/products/funeral-flowers'};function links(){document.querySelectorAll('a[href]').forEach(function(a){var p=a.getAttribute('href');if(fix[p])a.setAttribute('href',fix[p]);});}var cache={};try{cache=JSON.parse(localStorage.getItem('fmSku')||'{}');}catch(e){}function skuFor(url,cb){var id=(url.match(/-(\d+)(?:[?#]|$)/)||[])[1];if(!id)return;if(cache[id])return cb(cache[id]);fetch(url,{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(t){var m=t.match(/SKU\s*([0-9A-Za-z-]+)/)||t.match(/"sku"\s*:\s*"([^"]+)"/);if(m){cache[id]=m[1];try{localStorage.setItem('fmSku',JSON.stringify(cache));}catch(e){}cb(m[1]);}}).catch(function(){});}function cards(){document.querySelectorAll('main a[href*="/products/"]').forEach(function(a){if(a.closest('.fm-occ,.fm-head,footer')||!a.querySelector('img'))return;var card=a;for(var i=0;i<5&&card.parentElement;i++){card=card.parentElement;if(card.querySelectorAll('a').length>=1&&/Egp/.test(card.textContent)&&card.offsetHeight>120)break;}if(!card||card.querySelector('.fm-sku')||card.dataset.fmSku)return;card.dataset.fmSku=1;skuFor(a.getAttribute('href'),function(s){if(card.querySelector('.fm-sku'))return;var d=document.createElement('div');d.className='fm-sku';d.textContent='SKU '+s;var t=card.querySelector('h3,h4,[class*=title],[class*=name]');if(t&&t.parentElement)t.parentElement.insertBefore(d,t.nextSibling);else card.appendChild(d);});});}function go(){links();cards();}go();new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});})();
(function(){var D={'نحن ننصح بـ':'Recommended','منتجات جديده':'Newest','السعر: من الأقل إلى الأعلى':'Price: low to high','السعر: من الأعلى إلى الأقل':'Price: high to low','الاسم: من الألف إلى الياء':'Name: A to Z','الاسم: من الياء إلى الألف':'Name: Z to A'};function go(){document.querySelectorAll('option').forEach(function(o){var t=o.textContent.trim();if(D[t])o.textContent=D[t];});}go();new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});})();
(function(){var D={'السعر: الأقل إلى الأعلى':'Price: low to high','السعر: الأعلى إلى الأقل':'Price: high to low','الإسم: من الياء إلى الألف':'Name: Z to A'};function go(){document.querySelectorAll('option').forEach(function(o){var t=o.textContent.trim();if(D[t])o.textContent=D[t];});}go();new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});})();
