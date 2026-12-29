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
