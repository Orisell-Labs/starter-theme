/* Orisell starter: product page script (sections/product-detail.html + section-product-detail.css). Written compactly because the whole theme shares an 8 KiB script budget.
   Optional: without it the page is a swipe strip + variant dropdown + plain form. Does: thumbnails/arrows, option pickers -> variant (live price, stock, button, image, ?variant=),
   quantity buttons, sticky bar, full screen viewer with click-to-zoom, copy link. Strings come from data-t-* attributes. Variant data sits in the hidden select's <option> data-* (o values, p/c price, pct, a available, q stock, m image, s sku). */
(()=>{const q=(s,r=document)=>r.querySelector(s),Q=(s,r=document)=>[...r.querySelectorAll(s)],E=(n,c,x)=>{const e=document.createElement(n);e.className=c;e.textContent=x;return e},T=(s,o)=>s.replace(/\{(\w+)\}/g,(m,k)=>o[k]);
Q('[data-pd]').forEach(R=>{const d=R.dataset,S=R.parentElement,st=q('.pd-slides',R),sl=Q('.pd-slide',R),th=Q('.pd-thumb',R),pv=q('.is-prev',R),nx=q('.is-next',R);let c=0;R.classList.add('is-js');
/* gallery */
const mk=i=>{c=i;th.forEach((b,n)=>b.setAttribute('aria-current',n==i));if(pv){pv.disabled=i<1;nx.disabled=i>=sl.length-1}},
go=i=>{i=Math.max(0,Math.min(sl.length-1,i));if(sl[i])sl[i].scrollIntoView({block:'nearest',inline:'start'});mk(i)};
if(st){let h;st.onscroll=()=>{clearTimeout(h);h=setTimeout(()=>st.scrollWidth>st.clientWidth+4&&mk(Math.round(Math.abs(st.scrollLeft)/st.clientWidth)),80)}}
th.forEach((b,i)=>b.onclick=()=>go(i));if(pv){pv.onclick=()=>go(c-1);nx.onclick=()=>go(c+1);mk(0)}
/* variants */
const se=q('[data-pd-var]',R),vs=se?Q('option',se):[],G=Q('.pd-opt',R),v=g=>(q('input:checked',g)||q('select',g)||{}).value,f=k=>vs.find(o=>o.dataset.o==k),
A=Q('[data-pd-add],[data-pd-add2]',S),AT=Q('[data-pd-add-t],[data-pd-add-t2]',S),nw=q('[data-pd-now]',R),
ap=(o,p)=>{const D=o&&o.dataset,ok=!!D&&D.a=='1',n=D?+D.q:0,lo=ok&&n>0&&n<+d.low;
if(o){se.value=o.value;const e=q('[data-pd-price]',R),b=q('[data-pd-badge]',R);e.textContent='';e.append(E('span','price'+(D.c?' price-sale':''),D.p));if(D.c)e.append(E('s','price-compare',D.c));
Q('[data-pd-bar-price]',S).forEach(e=>e.textContent=D.p);Q('[data-pd-sku]',R).forEach(e=>e.textContent=D.s);
if(b){b.hidden=!+D.pct;b.textContent=T(d.tSave,{n:D.pct})}
if(D.m)go(+D.m);if(p){const u=new URL(location);u.searchParams.set('variant',o.value);history.replaceState(null,'',u)}}
const s=q('[data-pd-stock]',R);if(s){s.className='pd-stock'+(ok?lo?' is-low':'':' is-out');q('[data-pd-stock-text]',s).textContent=!o?d.tNa:!ok?d.tOut:lo?T(d.tLow,{n}):d.tIn}
A.forEach(b=>{b.disabled=!ok;b.setAttribute('aria-disabled',!ok)});AT.forEach(e=>e.textContent=ok?d.tAdd:o?d.tSold:d.tNa);if(nw)nw.hidden=!ok;Q('.pd-qty',R).forEach(e=>e.hidden=!ok)},
na=()=>G.forEach((g,i)=>Q('input',g).forEach(x=>{const o=f(G.map((h,j)=>j==i?x.value:v(h)).join('||'));x.parentNode.classList.toggle('is-na',!o||o.dataset.a!='1')}));
G.forEach(g=>g.addEventListener('change',()=>{ap(f(G.map(v).join('||')),1);na()}));na();
const o0=vs.find(o=>o.selected);if(o0&&+o0.dataset.m>0)go(+o0.dataset.m);
Q('.pd-qty-btn',R).forEach(b=>b.onclick=()=>{const i=q('.pd-qty input',R);i.value=Math.max(1,Math.min(999,(+i.value||1)+ +b.dataset.d))});
/* sticky bar: on once the main button is above the viewport */
const bar=q('[data-pd-bar]',S),m=q('[data-pd-add]',R);
if(bar&&m&&window.IntersectionObserver){bar.classList.add('is-ready');new IntersectionObserver(([e])=>{const on=!e.isIntersecting&&e.boundingClientRect.top<0;bar.classList.toggle('is-on',on);bar.inert=!on}).observe(m)}
/* full screen viewer (native dialog: Esc, focus trap and focus return are the browser's) */
const lb=q('[data-pd-lb]',S);
if(lb){const im=q('.pd-lb-img',lb),ct=q('.pd-lb-count',lb);let n=0;
const sh=i=>{n=(i+sl.length)%sl.length;im.src=sl[n].dataset.zoom;im.alt=q('img',sl[n]).alt;lb.classList.remove('is-zoom');ct.textContent=T(d.tCount,{n:n+1,total:sl.length})};
Q('.pd-zoom',R).forEach((b,i)=>b.onclick=()=>{sh(i);lb.showModal()});
lb.onclick=e=>{const a=e.target.closest('[data-act]'),t=e.target;
if(a)a.dataset.act=='close'?lb.close():sh(n+ +a.dataset.act);
else if(t==im){const r=im.getBoundingClientRect();lb.style.setProperty('--ox',(e.clientX-r.left)/r.width*100+'%');lb.style.setProperty('--oy',(e.clientY-r.top)/r.height*100+'%');lb.classList.toggle('is-zoom')}
else if(t==lb)lb.close()};
lb.onkeydown=e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k&&sl.length>1)sh(n+(getComputedStyle(R).direction=='rtl'?-k:k))}}
/* copy link */
const cp=q('[data-pd-copy]',R);
if(cp)cp.onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(location.href.split('#')[0]).then(()=>{const x=q('[data-pd-copied]',R);x.textContent=d.tCopied;setTimeout(()=>x.textContent='',3000)});
})})();
