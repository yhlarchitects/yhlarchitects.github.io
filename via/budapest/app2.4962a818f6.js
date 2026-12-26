
/* v1 연결 없이 쓰기: 서비스 워커가 화면·글꼴·본 사진·본 지도 조각을 기기에 둔다 */
(function(){
  var IMGC='bpv-1-img',BASE='../budapest/images/',PH=window.__ph||[],busy=false;
  if('serviceWorker' in navigator)addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
  function have(){if(!window.caches)return Promise.resolve(-1);return caches.open(IMGC).then(function(c){return Promise.all(PH.map(function(f){return c.match(new URL(BASE+f,location.href).href)})).then(function(r){return r.filter(Boolean).length})}).catch(function(){return -1})}
  function paint(n){var s=document.getElementById('offS'),b=document.getElementById('offB');if(!s||!b)return;
    if(n<0){b.disabled=true;s.textContent='Not available in this browser.';return}
    b.classList.remove('busy');if(n>=PH.length){b.disabled=true;b.textContent='Photos saved ✓';s.textContent='All '+PH.length+' photos are on this device. Maps keep only the areas you have viewed.'}
    else if(!busy){b.disabled=false;b.textContent='Save photos';s.textContent=n+' of '+PH.length+' photos saved · about '+window.__phMB+' MB in all'}}
  function grab(){if(busy||!window.caches)return;busy=true;var b=document.getElementById('offB');if(b){b.disabled=true;b.classList.add('busy');b.textContent='Saving'}
    caches.open(IMGC).then(function(c){var i=0,ok=0,bad=0;
      function st(){var s=document.getElementById('offS');if(s)s.textContent=(ok+bad)+' / '+PH.length}
      function next(){if(i>=PH.length){busy=false;have().then(function(n){paint(n);if(bad){var s=document.getElementById('offS');if(s)s.textContent=bad+' photos could not be saved. Check the connection and tap again.'}});return}
        var u=new URL(BASE+PH[i++],location.href).href;
        c.match(u).then(function(m){if(m){ok++;st();next();return}
          return fetch(u).then(function(r){if(!r.ok)throw 0;return c.put(u,r)}).then(function(){ok++;st();next()})}).catch(function(){bad++;st();next()})}
      st();next()}).catch(function(){busy=false;paint(-1)})}
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#offB');if(b&&!b.disabled)grab()});
  var sin=document.getElementById('sheetIn');
  if(sin)new MutationObserver(function(){if(document.getElementById('offB')&&!busy)have().then(paint)}).observe(sin,{childList:true});
})();
