/* Sınava çalış motoru: açık uçlu yazılı soruları için.
   İçerik window.SINAV'dan gelir (sinav-7.js, sinav-8.js). Stil: ders-ing.css */
(function(){
'use strict';
const X=window.SINAV;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* Büyük harf, Türkçe İ, kesme işareti ve noktalama fark etmesin */
const norm=s=>String(s).replace(/[İI]/g,'i').toLowerCase().replace(/ı/g,'i').replace(/[’‘`´]/g,"'").replace(/[^a-z0-9çğöşü' ]+/g,' ').replace(/\s+/g,' ').trim();
const hit=(txt,keys)=>keys.every(k=>new RegExp(k).test(norm(txt)));
const ORD=['First','Next','Then','After that','Finally'];

const src=(t,sheet)=>(t.text?`<div class="text"${sheet?' data-dd-audio="1"':''}>${t.text.map(esc).join('<br>')}</div>`:'')+(t.card?`<div class="guide"><div class="guide-h">${esc(t.cardTitle)}</div><table><tbody>${t.card.map(r=>`<tr><td style="width:40%">${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table></div>`:'');

/* ---------- Alıştırma türleri ---------- */
const TYPES={
/* Yazarak cevaplanan sorular: [soru, örnek cevap, aranan anahtarlar, ipucu] */
qa:{
 html:t=>`${src(t)}${t.qs.map((q,i)=>`<div class="q" data-i="${i}"><p>${i+1}. ${esc(q[0])}</p><div class="ctrl"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(q[0])}" placeholder="İngilizce yaz…" style="flex:1 1 260px;width:auto"><button type="button" class="go" data-ck>Kontrol et</button><button type="button" class="go ghost" data-sh>Cevabı göster</button></div><div class="fb" aria-live="polite"></div></div>`).join('')}`,
 init(el,t){
  const check=(box,show)=>{const q=t.qs[+box.dataset.i],inp=box.querySelector('input'),fb=box.querySelector('.fb'),v=inp.value.trim();
   const model='Örnek cevap: '+q[1];
   if(show){fb.textContent='👉 '+model;return}
   if(!v){fb.textContent='✏️ Önce cevabını yaz.';return}
   if(hit(v,q[2])){fb.textContent='✅ Güzel, doğru bilgiyi yazdın. '+model;inp.style.borderColor='var(--ok)'}
   else{fb.textContent='🔎 Bir daha bak. '+(q[3]||'Cevap metnin içinde.');inp.style.borderColor='var(--bad)'}};
  el.addEventListener('click',e=>{const c=e.target.closest('[data-ck],[data-sh]');if(c)check(c.closest('.q'),c.hasAttribute('data-sh'))});
  el.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')check(e.target.closest('.q'),false)});
 },
 sheet:t=>`${src(t,true)}<ol>${t.qs.map(q=>`<li>${esc(q[0].replace(/…{3,}/,'………………………………'))}${/…{3}/.test(q[0])?'':'<span class="ln"></span>'}</li>`).join('')}</ol>`,
 key:t=>t.qs.map((q,i)=>`${i+1}. ${esc(q[1])}`).join(' ')
},
/* Gruplara ayırma: [ad, doğru grup, başka doğru gruplar] */
sort:{
 html:()=>'<div class="game-stage"></div>',
 init(el,t){const box=el.querySelector('.game-stage');let deck,k,ok,lock;
  const start=()=>{deck=shuf(t.items);k=0;ok=0;draw()};
  const draw=()=>{lock=false;if(k>=deck.length){box.innerHTML=`<h3>${ok} / ${deck.length} doğru! ${ok===deck.length?'🏆':'💪'}</h3><button type="button" class="go" data-re>Tekrar oyna ↻</button>`;return}
   box.innerHTML=`<div class="game-hud"><span>${k+1} / ${deck.length}</span><span>⭐ ${ok}</span></div><div class="sEn">${esc(deck[k][0])}</div><div class="game-btns">${t.cats.map((c,i)=>`<button type="button" class="opt" data-c="${i}">${esc(c[0])}<br><small>${esc(c[1])}</small></button>`).join('')}</div><div class="fb" style="margin-top:12px;min-height:26px"></div>`};
  box.addEventListener('click',e=>{if(e.target.closest('[data-re]')){start();return}
   const b=e.target.closest('[data-c]');if(!b||lock)return;lock=true;
   const it=deck[k],c=+b.dataset.c,main=c===it[1],also=(it[2]||[]).indexOf(c)>=0;if(main||also)ok++;
   box.querySelectorAll('[data-c]').forEach(x=>{x.disabled=true;if(+x.dataset.c===it[1])x.classList.add('right')});
   b.classList.add(main||also?'right':'wrong');
   const fb=box.querySelector('.fb'),name=t.cats[it[1]][0];
   fb.textContent=main?`🎉 Doğru! ${it[0]} → ${name}`:also?`✅ Bu da doğru! ${it[0]} aynı zamanda ${name}.`:`❌ Doğrusu: ${name}`;
   window.DD.next(fb,()=>{k++;draw()},k===deck.length-1)});
  start()},
 sheet:t=>`<table><thead><tr>${t.cats.map(c=>`<th>${esc(c[0].toUpperCase())}</th>`).join('')}</tr></thead><tbody>${'<tr>'.concat('<td>…………………</td>'.repeat(t.cats.length),'</tr>').repeat(2)}</tbody></table>`,
 key:t=>t.cats.map((c,i)=>`${esc(c[0])}: ${t.items.filter(x=>x[1]===i).map(x=>esc(x[0])).join(', ')}`).join(' · ')
},
/* Sıraya dizme: adımlar doğru sırada yazılır */
order:{
 html:t=>`<div class="game-stage"><h3 style="margin-top:0">${esc(t.title)}</h3><p>Adımlara doğru sırayla dokun.</p><div class="ord"></div><div class="fb" style="min-height:26px" aria-live="polite"></div></div>`,
 init(el,t){const box=el.querySelector('.ord'),fb=el.querySelector('.fb');let n,mix;
  const start=()=>{n=0;mix=shuf(t.steps.map((s,i)=>[s,i]));fb.textContent='';draw()};
  const draw=()=>{box.innerHTML=mix.map(([s,i])=>`<button type="button" class="opt" data-s="${i}" style="display:block;width:100%;margin:0 0 8px">${i<n?`<b>${ORD[i]},</b> `:'▫️ '}${esc(s)}</button>`).join('')+(n===t.steps.length?'<button type="button" class="go" data-re>Baştan ↻</button>':'');box.querySelectorAll('[data-s]').forEach(b=>{if(+b.dataset.s<n)b.classList.add('right')})};
  box.addEventListener('click',e=>{if(e.target.closest('[data-re]')){start();return}const b=e.target.closest('[data-s]');if(!b||+b.dataset.s<n)return;
   if(+b.dataset.s===n){n++;if(n===t.steps.length){mix.sort((a,c)=>a[1]-c[1]);fb.textContent='🏆 Tarif tamam! Şimdi baştan sesli oku.'}else fb.textContent='✅ Doğru, devam!';draw()}
   else{b.classList.add('wrong');fb.textContent='❌ Ondan önce yapılacak bir iş var.'}});
  start()},
 sheet:t=>`<p>${esc(t.title)}</p><p>${mixed(t).map(i=>`(……………) ${esc(t.steps[i])}`).join('<br>')}</p>`,
 key:t=>mixed(t).map(i=>ORD[i]).join(', ')
},
/* Yazma: öğrenci yazdıkça kontrol listesi işaretlenir */
write:{
 html:t=>`<h3>Cümle kalıpları</h3><div class="text" data-dd-audio="1">${t.frame.map(esc).join('<br>')}</div>
  <h3>Şimdi sen yaz</h3><p>${esc(t.prompt)}</p><textarea rows="7" spellcheck="false" aria-label="${esc(t.prompt)}" style="width:100%;font:700 18px/1.6 Nunito,sans-serif;padding:12px 14px;border-radius:14px;border:3px solid var(--line);background:var(--card);color:var(--ink)"></textarea>
  <ul class="wl" style="list-style:none;padding:0;margin:10px 0"></ul>
  <button type="button" class="go ghost" data-m>Örnek yazıyı göster</button><div hidden><h3>Örnek</h3><div class="text">${esc(t.model)}</div></div>`,
 init(el,t){const ta=el.querySelector('textarea'),ul=el.querySelector('.wl');
  const draw=()=>{const v=ta.value,sen=v.split(/[.!?\n]+/).filter(s=>s.trim().split(/\s+/).length>2).length;
   ul.innerHTML=[[`En az ${t.min} cümle (şu an ${sen})`,sen>=t.min]].concat(t.checks.map(c=>[c[0],new RegExp(c[1]).test(norm(v))])).map(c=>`<li style="font-weight:700;padding:3px 0">${c[1]?'✅':'⬜'} ${esc(c[0])}</li>`).join('')};
  ta.addEventListener('input',draw);draw();
  el.querySelector('[data-m]').addEventListener('click',e=>{const d=e.target.nextElementSibling;d.hidden=!d.hidden;e.target.textContent=d.hidden?'Örnek yazıyı göster':'Örneği gizle'})},
 sheet:t=>`<p>${esc(t.prompt)}</p>${'<span class="ln"></span>'.repeat(t.lines||7)}`,
 key:t=>'Örnek: '+esc(t.model)
}};
/* Kâğıtta sabit karışım: anahtarla hep aynı kalsın */
const mixed=t=>t.steps.map((_,i)=>(i*2+3)%t.steps.length);

/* ---------- Bölümler ---------- */
const plan={id:'plan',name:'🎯 Ne Çalışayım?',title:X.title,kick:X.kick,
 html:()=>`<p>Bu sınavda cevapları <b>yazarak</b> vereceksin. Her bölümde önce kısa notu oku, sonra cevabını yaz ve kontrol et.</p>
 <table><thead><tr><th>Konu</th><th>Sınavda ne yapabilmelisin?</th></tr></thead><tbody>${X.topics.map(t=>`<tr><td><a href="#${t.id}" style="color:inherit;font-weight:800">${esc(t.name)}</a></td><td>${esc(t.can)}</td></tr>`).join('')}</tbody></table>
 <div class="rules"><div class="rule y"><b>📝 Yazılıda puan kaybetme</b>Soruyu iki kez oku. Tam cümle kur. Büyük harfle başla, nokta koy. Boş bırakma, bildiğin kadarını yaz.</div><div class="rule b"><b>🔑 Soru kelimeleri</b>${X.wh}</div></div>`};
const topic=t=>({id:t.id,name:t.name,title:t.title,kick:t.can,
 html:()=>`${t.note}${t.words?`<details style="margin:12px 0"><summary style="font-weight:800;cursor:pointer;padding:8px 0">📚 Bilmen gereken kelimeler (${t.words.length})</summary><table><tbody>${t.words.map(w=>`<tr><td><b>${esc(w[0])}</b></td><td>${esc(w[1])}</td></tr>`).join('')}</tbody></table></details>`:''}
 <h3>Alıştırma</h3>${t.tasks.length>1?`<div class="chips" id="tk">${t.tasks.map((k,i)=>`<button type="button" class="chip" aria-pressed="${i===0}" data-k="${i}">${i+1}. ${esc(k.tab)}</button>`).join('')}</div>`:''}<div id="tv"></div>`,
 init(){const show=i=>{const k=t.tasks[i],d=document.createElement('div');d.innerHTML=TYPES[k.t].html(k);const v=$('tv');v.innerHTML='';v.appendChild(d);TYPES[k.t].init(d,k)};
  if($('tk'))$('tk').addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;document.querySelectorAll('#tk .chip').forEach(x=>x.setAttribute('aria-pressed',x===c));show(+c.dataset.k)});
  show(0)}});
const mock=[];X.topics.forEach(t=>t.tasks.forEach(k=>{if(k.mock)mock.push(k)}));
const paper={id:'deneme',name:'🖨️ Deneme Yazılısı',title:'Deneme Yazılısı',kick:'Yazdır, süre tut, kitaba bakmadan çöz',
 html:()=>`<div class="ctrl noprint"><button type="button" class="go" id="pr">🖨️ Yazdır / PDF kaydet</button><label class="tog"><input type="checkbox" id="ky"> Cevap anahtarını göster (ayrı sayfa)</label></div>
 <div class="sheet"><div class="top"><span>${esc(X.sheetTitle)}</span><span>Ad Soyad: ……………………………… Sınıf: ………</span></div>${mock.map((k,i)=>`<section style="break-inside:avoid"><h3>${i+1}) ${esc(k.mock)}</h3>${TYPES[k.t].sheet(k)}</section>`).join('')}
 <div class="key" id="key" hidden><h3>Cevap Anahtarı</h3>${mock.map((k,i)=>`<p><b>${i+1})</b> ${TYPES[k.t].key(k)}</p>`).join('')}</div></div>`,
 init(){$('pr').addEventListener('click',()=>print());$('ky').addEventListener('change',e=>{$('key').hidden=!e.target.checked})}};
const SEC=[plan].concat(X.topics.map(topic),paper);

const nav=$('steps'),lvl=$('lvl');
nav.innerHTML=SEC.map(l=>`<a href="#${l.id}">${esc(l.name)}</a>`).join('');
function open(){
  const cur=Math.max(0,SEC.findIndex(l=>l.id===location.hash.slice(1))),L=SEC[cur],links=nav.querySelectorAll('a');
  links.forEach((a,i)=>a.setAttribute('aria-current',i===cur));
  links[cur].scrollIntoView({block:'nearest',inline:'nearest'});
  lvl.innerHTML=`<p class="kick">${esc(L.kick)}</p><h2>${esc(L.title)}</h2>${L.html()}<div class="nav">${cur>0?`<a class="go ghost" href="#${SEC[cur-1].id}">← Geri</a>`:'<span></span>'}${cur<SEC.length-1?`<a class="go" href="#${SEC[cur+1].id}">${cur===0?'Çalışmaya başla':'Sonraki konu'} →</a>`:''}</div>`;
  if(L.init)L.init();
}
addEventListener('hashchange',()=>{open();document.querySelector('.wrap').scrollIntoView({block:'start'})});
window.DD_UNIT={key:X.key,label:X.label,total:SEC.length};
open();
})();
