window.APO=(()=>{
 const lum=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
 const ctr=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
 const hex=h=>{h=h.replace('#','');if(h.length===3)h=[...h].map(c=>c+c).join('');return [0,2,4].map(i=>parseInt(h.substr(i,2),16))};
 const css=c=>{c=String(c).trim();if(c[0]==='#')return hex(c);return c.match(/[\d.]+/g).slice(0,3).map(Number)};
 const hsl=([r,g,b])=>{r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m;let h=0,l=(M+m)/2,s=d?d/(1-Math.abs(2*l-1)):0;if(d){h=M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}return [h,s,l]};
 const rgbDe=([h,s,l])=>{const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2,[r,g,b]=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return [r,g,b].map(v=>Math.round((v+m)*255))};
 const fond=el=>{for(;el;el=el.parentElement){const c=getComputedStyle(el).backgroundColor,m=c.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>.5))return m.slice(0,3).map(Number)}return [255,255,255]};
 const adapte=(couleur,F)=>{let [h,s,l]=hsl(css(couleur)),c=rgbDe([h,s,l]),sombre=lum(F)<.4,n=0;
   while(ctr(c,F)<4.5&&n++<80){l=Math.min(.96,Math.max(.04,l+(sombre?.01:-.01)));c=rgbDe([h,s,l])} return 'rgb('+c.join(',')+')'};
 const colore=(el,couleur)=>{el.classList.add('pseudo');el.style.color=couleur};
 const adaptePseudos=()=>document.querySelectorAll('.pseudo').forEach(e=>{if(!e.dataset.orig)e.dataset.orig=e.style.color; e.style.color=adapte(e.dataset.orig,fond(e))});
 new MutationObserver(()=>setTimeout(adaptePseudos,420)).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 const tip=document.createElement('div');tip.className='apo-tip';tip.setAttribute('role','tooltip');document.addEventListener('DOMContentLoaded',()=>document.body.append(tip));
 const ouvre=e=>{const t=e.target.closest&&e.target.closest('[data-pseudo]');if(!t)return;tip.textContent=t.dataset.pseudo;
   if(t.dataset.gc)tip.style.color=adapte(t.dataset.gc,fond(tip)); else tip.style.color='';
   const r=t.getBoundingClientRect();tip.classList.add('on');const w=tip.offsetWidth,h=tip.offsetHeight;
   tip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';tip.style.top=(r.top-h-10<8?r.bottom+10:r.top-h-10)+'px'};
 const ferme=()=>tip.classList.remove('on');
 document.addEventListener('pointerover',ouvre);document.addEventListener('pointerout',e=>{if(e.target.closest&&e.target.closest('[data-pseudo]'))ferme()});
 document.addEventListener('pointerdown',ferme);addEventListener('scroll',ferme,{passive:true});
 const pseudoSur=(el,nom,couleur)=>{el.dataset.pseudo=nom;if(couleur)el.dataset.gc=couleur;el.setAttribute('aria-label',nom)};
 return {adapte,fond,colore,adaptePseudos,pseudoSur}})();
(function(){var R=document.documentElement;function init(){var b=document.querySelector('[data-theme-toggle]');if(!b)return;
 function maj(){var n=R.dataset.theme==='dark';b.setAttribute('aria-pressed',n);b.dataset.tip=n?'Thème clair':'Thème sombre'}
 b.onclick=function(){var t=R.dataset.theme==='dark'?'light':'dark';R.dataset.theme=t;
  try{document.cookie='apo-theme='+t+'; max-age=31536000; path=/; SameSite=Lax'}catch(e){e=null}try{localStorage.setItem('apo-theme',t)}catch(e){e=null}maj()};maj()}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();
