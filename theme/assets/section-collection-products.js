/* Orisell starter: catalogue script (collection, search, featured and related products). Compact: the theme shares an 8 KiB script budget.
   Optional upgrades of working HTML: sort menu submits on change, "In stock only" switch, "Load more" (a real next-page link that appends the next products),
   carousel arrows for [data-cc-carousel]. The only request is a same-origin GET of the link the button already points to. */
(()=>{const q=(s,r=document)=>r.querySelector(s),Q=(s,r=document)=>[...r.querySelectorAll(s)];
Q('[data-cc-col]').forEach(c=>{c.classList.add('is-js');
const so=q('[data-cc-sort]',c),sk=q('[data-cc-stock]',c),g=q('[data-cc-grid]',c),s=q('[data-cc-status]',c),mo=q('[data-cc-more]',c);
if(so)so.onchange=()=>so.form.submit();
if(sk)sk.onchange=()=>c.classList.toggle('is-hide-out',sk.checked);
if(g&&mo)mo.onclick=async e=>{e.preventDefault();mo.setAttribute('aria-busy','true');
try{const r=await fetch(mo.href,{credentials:'same-origin'}),d=new DOMParser().parseFromString(await r.text(),'text/html'),it=Q('[data-cc-grid]>*',d),n=q('[data-cc-more]',d);
if(!r.ok||!it.length)throw 0;g.append(...it);if(n)mo.href=n.href;else mo.parentNode.hidden=true;if(s)s.textContent=s.dataset.t.replace('{n}',it.length)}
catch(_){location.href=mo.href}mo.removeAttribute('aria-busy')}});
Q('[data-cc-carousel]').forEach(w=>{const t=q('[data-cc-track]',w),b=Q('.cc-arrow',w),r=getComputedStyle(w).direction=='rtl'?-1:1,y=()=>{const x=Math.abs(t.scrollLeft);b[0].disabled=x<2;b[1].disabled=x>=t.scrollWidth-t.clientWidth-2};
w.classList.add('is-js');b.forEach(a=>a.onclick=()=>t.scrollBy({left:a.dataset.dir*r*t.clientWidth*.9}));t.addEventListener('scroll',y,{passive:true});y()});
})();
