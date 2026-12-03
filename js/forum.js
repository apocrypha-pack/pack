(function(){
 var M={jan:0,fev:1,mar:2,avr:3,mai:4,jui:5,juil:6,aou:7,sep:8,oct:9,nov:10,dec:11};
 function relatif(s){
  var n=new Date(),m,d,mn;
  if(m=s.match(/Aujourd.hui.*?(\d{1,2}):(\d{2})/i)){d=new Date(n.getFullYear(),n.getMonth(),n.getDate(),+m[1],+m[2]);mn=Math.round((n-d)/6e4);
   return mn<1?"\u00e0 l'instant":mn<60?'il y a '+mn+' min':'il y a '+Math.floor(mn/60)+' h'}
  if(/Hier/i.test(s))return 'hier';
  if(m=s.match(/(\d{1,2})\s+([A-Za-z\u00e0-\u00ff]+)\.?,?\s+(\d{4})(?:\D+(\d{1,2}):(\d{2}))?/)){
   var k=m[2].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),mo=M[k.slice(0,4)]!==undefined?M[k.slice(0,4)]:M[k.slice(0,3)];
   if(mo===undefined)return s;
   d=new Date(+m[3],mo,+m[1],+(m[4]||0),+(m[5]||0));var j=Math.floor((n-d)/864e5);
   if(j<1)return n.getDate()===d.getDate()?'il y a '+Math.max(1,Math.floor((n-d)/36e5))+' h':'hier';
   if(j<2)return 'hier';if(j<7)return 'il y a '+j+' jours';
   if(j<30)return 'il y a '+Math.floor(j/7)+(j<14?' semaine':' semaines');
   if(j<365){var ms=Math.floor(j/30);return 'il y a '+ms+' mois'}
   var a=Math.floor(j/365);return 'il y a '+a+(a>1?' ans':' an')}
  return s}
 window.APO_relatif=relatif})();
(function(){
 function ready(f){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f()}
 ready(function(){
  document.querySelectorAll('.cat .card').forEach(function(c){
   var l=c.querySelector('.flink'),m=l&&l.getAttribute('href').match(/\/f(\d+)-/);
   if(m){c.dataset.fid=m[1];c.classList.add('f'+m[1])}
   var ps=c.querySelector('.pills'),tp=ps&&ps.querySelector('.pill:not(.who)'),wh=ps&&ps.querySelector('.who'),lp=wh&&wh.querySelector('.lp');
   if(ps&&(!tp||!tp.textContent.trim()))ps.innerHTML='<div class="pill sk" role="img" aria-label="Aucun message"><i class="l1"></i></div><div class="pill who sk"><i class="l1"></i><i class="l2"></i><i class="a"></i></div>';
   else if(wh&&!(lp&&lp.textContent.trim()))wh.remove();
  });
  document.querySelectorAll('.cat').forEach(function(c){
   var f=c.querySelector('.card[data-fid]');if(f)c.classList.add('cat-f'+f.dataset.fid);
   c.querySelectorAll('.tab h2').forEach(function(h){h.replaceWith.apply(h,h.childNodes)});
  });
  document.querySelectorAll('.pill.who .lp').forEach(function(l){
   var dn=l.firstChild,brk=l.querySelector('br');if(!dn||dn.nodeType!==3||!brk)return;
   var txt=dn.nodeValue.trim(),au=document.createElement('span'),dt=document.createElement('span'),x=brk.nextSibling;
   au.className='au';dt.className='dt';dt.textContent=APO_relatif(txt);dt.title=txt;
   while(x){var nx=x.nextSibling;if(!(x.nodeType===1&&x.querySelector&&x.querySelector('img')))au.appendChild(x);x=nx}
   l.textContent='';l.appendChild(au);l.appendChild(dt);
  });
  document.querySelectorAll('.usr_grp_clr').forEach(function(e){e.classList.add('pseudo')});
  var qc=function(id,re){var e=document.getElementById(id);if(e)e.innerHTML=e.innerHTML.replace(re,'')};
  qc('newest_user',/L'utilisateur enregistr\u00e9 le plus r\u00e9cent est/);
  qc('qeel_posts',/Nos membres ont post\u00e9 un total de/);
  qc('qeel_members',/Nous avons/);
  qc('total_users',/Il y a en tout/);
  var u=document.querySelector('#fa_usermenu img'),r=document.querySelector('.rav');
  if(u&&r){r.querySelector('i').style.backgroundImage='url("'+u.src+'")'}
  var pf=document.querySelector('#fa_menulist a[href*="/u"]');
  if(pf&&r)r.href=pf.href;
  var n=document.getElementById('fa_ranktitle');
  if(n&&r)r.dataset.tip=n.textContent.trim();
  if(window.APO)APO.adaptePseudos();
 });
})();
