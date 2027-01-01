/* Yazılı provası motoru. İçerik window.YAZILI'dan gelir (yazili-7-icerik.js, yazili-8-icerik.js).
   Cevaplar anahtar kelimeyle denetlenir; öğrenci örnek cevaba bakıp "doğru say" diyebilir. */
(function(){
'use strict';
const Y=window.YAZILI,$=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=n=>String(n).replace('.',',');
/* Türkçe klavye, kesme işareti ve büyük harf farkını siler */
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/['’‘`´]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const SEQ=['First','Next','Then','After that','Finally'];

/* ---------- Kayıt ---------- */
const KEY='dd_yazili2_'+Y.key;
let store={};try{store=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}};
const st=(x,s)=>{const k=x+s;if(!store[k])store[k]={v:{},done:false,own:{}};return store[k]};

/* ---------- Bölümdeki cevap kutuları ---------- */
function slots(S){
  if(S.type==='qa')return S.items.map(q=>({q:q[0],model:q[1],keys:q[2]}));
  if(S.type==='order')return S.items.map(q=>({q:q[0],model:SEQ[q[1]-1],seq:true}));
  if(S.type==='sets'){const a=[];S.sets.forEach((g,gi)=>{for(let i=0;i<g.n;i++)a.push({q:g.name+' '+(i+1),model:g.model[i],set:gi})});return a}
  return S.checks.map(c=>({q:c,check:true}));
}
const max=S=>slots(S).length*S.pts;
function findWord(v,list){
  const w=' '+norm(v)+' ';
  for(let i=0;i<list.length;i++){const a=norm(list[i]),f=[a,a+'s',a+'es',a.replace(/y$/,'ies'),a.replace(/f$/,'ves')];
    if(f.some(x=>w.indexOf(' '+x+' ')>-1))return a}
  return '';
}
/* Her kutu için 0, 0.5 ya da 1 */
function grade(S,state){
  const L=slots(S),seen={};
  return L.map((s,i)=>{
    const v=state.v[i]||'';let r=0;
    if(s.check)return v?1:0;
    if(s.seq)r=v===s.model?1:0;
    else if(s.set!==undefined){const w=findWord(v,S.sets[s.set].ok),k=s.set+w;if(w&&!seen[k]){seen[k]=1;r=1}}
    else if(v.trim()){const t=norm(v),h=s.keys.filter(k=>new RegExp(k).test(t)).length;r=h===s.keys.length?1:h?.5:0}
    return state.own[i]?1:r;
  });
}
const secScore=(x,S)=>{const s=st(x,S.id);return s.done?grade(S,s).reduce((a,b)=>a+b,0)*S.pts:0};

/* ---------- Okuma kutusu ---------- */
function source(S,print){
  let h='';
  if(S.text)h+=`<div class="${print?'rd':'text'}">${S.textTitle?`<b>${esc(S.textTitle)}</b><br>`:''}${esc(S.text)}</div>`;
  if(S.card)h+=`<table class="card">${S.card.map(r=>`<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join('')}</table>`;
  if(S.steps)h+=`<div class="${print?'rd':'text'} steps-t"><b>${esc(S.textTitle2)}</b>${S.steps.map(x=>`<div>▸ ${esc(x)} </div>`).join('')}</div>`;
  if(S.talk)h+=`<div class="${print?'rd':'text'} steps-t">${S.talk.map(x=>`<div><b>${esc(x[0])}:</b> ${esc(x[1])} </div>`).join('')}</div>`;
  if(S.pics)h+=`<div class="pics">${S.pics.map((p,i)=>`<div><span>${p[0]}</span>${i+1}. ${esc(p[1])}</div>`).join('')}</div>`;
  if(S.prompts)h+=`<div class="prompts">${S.prompts.map((p,i)=>`<div><b>${i+1}.</b> ${esc(p)}</div>`).join('')}</div>`;
  return h;
}

/* ---------- Etkileşimli sınav ---------- */
const lvl=$('lvl'),nav=$('steps');
function secHtml(x,S){
  const s=st(x,S.id),L=slots(S),g=s.done?grade(S,s):[];
  const mark=i=>g[i]===1?'ok':g[i]?'half':'bad';
  const after=(o,i)=>!s.done||o.check?'':`<div class="ans ${mark(i)}">${s.own[i]?'✋ Sen doğru saydın.':g[i]===1?'✅ Doğru.':g[i]?'🟡 Az kaldı.':'❌ Bir daha bak.'} <span>Örnek cevap: <b>${esc(o.model)}</b></span>${g[i]<1&&!o.seq&&(s.v[i]||'').trim()?` <button type="button" class="own" data-own="${i}">Benimki de doğru, say</button>`:''}</div>`;
  const inp=(o,i)=>`<input type="text" data-i="${i}" value="${esc(s.v[i]||'')}" aria-label="${esc(o.q)}" autocomplete="off" autocapitalize="off" spellcheck="false"${s.done?' disabled':''}>`;
  let body='';
  if(S.type==='qa')body=L.map((o,i)=>`<div class="yq"><p>${i+1}. ${esc(o.q)}</p>${inp(o,i)}${after(o,i)}</div>`).join('');
  if(S.type==='order')body=L.map((o,i)=>`<div class="yq row"><select data-i="${i}" aria-label="Sıra kelimesi"${s.done?' disabled':''}><option value="">Seç…</option>${SEQ.map((w,k)=>`<option value="${w}"${s.v[i]===w?' selected':''}>${k+1}. ${w}</option>`).join('')}</select><p>, ${esc(o.q)}</p>${after(o,i)}</div>`).join('');
  if(S.type==='sets'){let i=0;body='<div class="sets">'+S.sets.map(k=>{let h=`<div class="yq"><p>${esc(k.name)}</p>`;for(let n=0;n<k.n;n++,i++)h+=inp(L[i],i)+after(L[i],i);return h+'</div>'}).join('')+'</div>'}
  if(S.type==='write')body=`<textarea data-t rows="7" aria-label="Cevabın" placeholder="Buraya yaz…"${s.done?' readonly':''}>${esc(s.t||'')}</textarea>${s.done?`<div class="ans ok"><span><b>Örnek cevap:</b> ${esc(S.model)}</span></div><p><b>Kendi yazını puanla:</b> Yazında olanları işaretle.</p>${L.map((o,i)=>`<label class="tog"><input type="checkbox" data-c="${i}"${s.v[i]?' checked':''}> ${esc(o.q)} (${S.pts} puan)</label>`).join('')}`:''}`;
  return `<section class="ys" id="s-${S.id}"><div class="yh"><h3>${S.label||S.id}) ${esc(S.title)}</h3><span>${s.done?`<b>${num(secScore(x,S))}</b> / `:''}${max(S)} puan</span></div><p class="mean">${esc(S.tr)}</p>
  ${Y.notes[S.id]?`<details${s.note?' open':''}><summary>📌 Takıldıysan: kısa hatırlatma</summary><div>${Y.notes[S.id]}</div></details>`:''}
  ${source(S)}${body}<p class="warn" role="status"></p>
  <div class="ctrl">${s.done?`<button type="button" class="go ghost" data-redo="${S.id}">↻ Bu bölümü yeniden çöz</button>`:`<button type="button" class="go" data-check="${S.id}">${S.type==='write'?'Bitirdim, örneği göster':'Cevaplarımı kontrol et'}</button>`}</div></section>`;
}
const total=x=>Y.exams[x].reduce((a,S)=>a+secScore(x,S),0);
function bar(x){
  const E=Y.exams[x],d=E.filter(S=>st(x,S.id).done).length,t=total(x),end=d===E.length;
  $('ybar').innerHTML=`<b>${num(t)} / 100</b><span>${d} / ${E.length} bölüm bitti${end?' · '+(t>=85?'Yazılıya hazırsın! 🏆':t>=70?'Çok iyi! Eksik bölümlere bir daha bak. 🌟':t>=50?'İyi gidiyorsun, hatırlatmaları oku ve yeniden çöz. 💪':'Hatırlatmaları oku, bölüm bölüm yeniden dene. 💪'):''}</span>`;
}
function exam(x){
  lvl.innerHTML=`<p class="kick">Cevaplarını İngilizce yaz · Süre: 40 dakika (alttaki Sayaç'ı kullanabilirsin)</p><h2>Prova ${x+1}</h2><p>Her bölümü bitirince kontrol et. Bilgisayar anahtar kelimelere bakar; cevabın örnekle aynı anlamdaysa <b>“Benimki de doğru, say”</b>a bas. Yazdıkların bu cihazda saklanır.</p>
  <div class="ybar" id="ybar"></div><div id="yb">${Y.exams[x].map(S=>secHtml(x,S)).join('')}</div>
  <div class="nav"><button type="button" class="go ghost" id="reset">Provayı sıfırla</button><a class="go" href="#kagit-${x+1}">🖨️ Kâğıt hâli →</a></div>`;
  bar(x);
  const S=id=>Y.exams[x].filter(s=>s.id===id)[0];
  const redraw=id=>{const el=$('s-'+id),d=document.createElement('div');d.innerHTML=secHtml(x,S(id));el.parentNode.replaceChild(d.firstElementChild,el);bar(x);save()};
  const of=t=>t.closest('.ys').id.slice(2);
  const box=$('yb');
  box.addEventListener('input',e=>{const t=e.target,s=st(x,of(t));
    if(t.dataset.i!==undefined)s.v[t.dataset.i]=t.value;
    else if(t.dataset.t!==undefined)s.t=t.value;
    save()});
  box.addEventListener('change',e=>{const t=e.target;if(t.dataset.c!==undefined){const id=of(t),s=st(x,id);s.v[t.dataset.c]=t.checked?1:'';save();bar(x);$('s-'+id).querySelector('.yh span').innerHTML=`<b>${num(secScore(x,S(id)))}</b> / ${max(S(id))} puan`}
    else if(t.tagName==='SELECT'){st(x,of(t)).v[t.dataset.i]=t.value;save()}});
  box.addEventListener('click',e=>{const t=e.target;
    const c=t.closest('[data-check]'),r=t.closest('[data-redo]'),o=t.closest('[data-own]');
    if(c){const id=c.dataset.check,s=st(x,id),sec=S(id),any=sec.type==='write'?(s.t||'').trim():Object.keys(s.v).some(k=>String(s.v[k]).trim());
      if(!any){$('s-'+id).querySelector('.warn').textContent='Önce cevabını yaz, sonra kontrol et.';return}
      s.done=true;redraw(id)}
    else if(r){const id=r.dataset.redo;if(S(id).type==='write'){const k=st(x,id).t;store[x+id]={v:{},done:false,own:{},t:k}}else delete store[x+id];redraw(id)}
    else if(o){const id=of(o);st(x,id).own[o.dataset.own]=1;redraw(id)}});
  let sure=false;
  $('reset').addEventListener('click',e=>{if(!sure){sure=true;e.target.textContent='Emin misin? Cevapların silinir';return}
    Y.exams[x].forEach(s=>{delete store[x+s.id]});save();exam(x);scrollTo(0,0)});
}

/* ---------- Yazdırılan kâğıt ---------- */
function paper(x){
  const ln=n=>'<span class="ln"></span>'.repeat(n),E=Y.exams[x];
  const sec=S=>{const L=slots(S);let b='';
    if(S.type==='qa')b=`<ol class="qa">${L.map(o=>`<li>${/…/.test(o.q)?esc(o.q).replace(/: …$/,': …………………………………………'):`<div><span>${/^Resim|cümlen:$/.test(o.q)?'':esc(o.q)}</span>${ln(1)}</div>`}</li>`).join('')}</ol>`;
    if(S.type==='order')b=`<div class="wbox">${SEQ.map((w,k)=>k+1+'. '+w).join(' &nbsp;&nbsp; ')}</div>${L.map(o=>`<div class="or">……………………… , ${esc(o.q)}</div>`).join('')}`;
    if(S.type==='sets')b=`<table class="gr"><tr>${S.sets.map(k=>`<th>${esc(k.name)}</th>`).join('')}</tr>${S.sets.length>1?[0,1].map(n=>`<tr>${S.sets.map(()=>`<td>${n+1}.</td>`).join('')}</tr>`).join(''):`<tr><td>${[1,2,3,4,5].map(n=>n+'. ……………………').join(' &nbsp; ')}</td></tr>`}</table>`;
    if(S.type==='write')b=ln(6);
    return `<div class="ps${S.page?' pg':''}"><h3>${S.label||S.id}) ${esc(S.title)} <small>${L.length} × ${S.pts} = ${max(S)} puan</small></h3><p class="ptr">${esc(S.tr)}</p>${source(S,true)}${b}</div>`};
  const key=S=>`<p><b>${S.label||S.id})</b> ${S.type==='write'?esc(S.model)+' <i>(Örnek cevaptır. Puanlama: '+S.checks.map(c=>esc(c)+' '+S.pts+' p').join(', ')+')</i>':slots(S).map((o,i)=>`${S.type==='sets'&&S.sets.length>1?esc(o.q):i+1+'.'} ${esc(o.model)}`).join(' &nbsp;·&nbsp; ')}</p>`;
  const on=/anahtar/.test(location.search);
  lvl.innerHTML=`<p class="kick">Yazdır ya da hazır PDF'yi indir</p><h2>Prova ${x+1}: Kâğıt</h2><div class="ctrl noprint"><button type="button" class="go" id="pr">🖨️ Yazdır</button><a class="go ghost" href="${Y.pdf}${x+1}.pdf" target="_blank">📄 PDF (cevap anahtarlı)</a><label class="tog"><input type="checkbox" id="ky"${on?' checked':''}> Cevap anahtarını ekle (ayrı sayfa)</label></div>
  <div class="sheet exam"><div class="top"><span>${esc(Y.sheetTitle)} · Prova ${x+1}</span><span>Puan: ……… / 100</span></div><p class="nm">Ad Soyad: ………………………………………………… Numara: ………… Sınıf: …………</p>${E.map(sec).join('')}<div class="key" id="key"${on?'':' hidden'}><h3>Cevap Anahtarı · Prova ${x+1}</h3>${E.map(key).join('')}<p>Aynı anlama gelen farklı doğru cevaplar da kabul edilir.</p></div></div>
  <div class="nav"><a class="go ghost" href="#prova-${x+1}">← Etkileşimli prova</a></div>`;
  $('pr').addEventListener('click',()=>print());
  $('ky').addEventListener('change',e=>{$('key').hidden=!e.target.checked});
}

const SEC=[];Y.exams.forEach((e,i)=>SEC.push({id:'prova-'+(i+1),name:'✍️ Prova '+(i+1),go:()=>exam(i)}));
Y.exams.forEach((e,i)=>SEC.push({id:'kagit-'+(i+1),name:'🖨️ Kâğıt '+(i+1),go:()=>paper(i)}));
nav.innerHTML=SEC.map(s=>`<a href="#${s.id}">${s.name}</a>`).join('');
function open(){const cur=Math.max(0,SEC.findIndex(s=>s.id===location.hash.slice(1)));
  nav.querySelectorAll('a').forEach((a,i)=>a.setAttribute('aria-current',i===cur));SEC[cur].go()}
addEventListener('hashchange',()=>{open();scrollTo(0,0)});
window.DD_UNIT={key:Y.key,label:Y.label,total:SEC.length};
open();
})();
