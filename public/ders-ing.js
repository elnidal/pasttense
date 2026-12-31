/* Ortak İngilizce ders motoru.
   Yeni ünite = içerik dosyası (window.UNITE) + küçük bir sayfa. Örnek: unite-7-5.js ve television.html */
(function(){
'use strict';
const U=window.UNITE;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const SEQ=[];U.vocab.forEach(([g,list])=>list.forEach(v=>SEQ.push([v[0],v[1],g])));

/* ---------- Test ---------- */
function mountQuiz(id,gen,msg){
  const el=$(id);let items,ok,done;
  const fresh=typeof gen==='function';
  const render=()=>{items=fresh?gen():gen;ok=0;done=0;
    el.innerHTML=items.map((q,i)=>`<div class="q" data-i="${i}"><p>${i+1}. ${esc(q[0])}</p><div>${shuf(q[1]).map(o=>`<button type="button" class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="fb"></div></div>`).join('')+`<div class="score"></div><div class="nav" style="justify-content:center"><button type="button" class="go ghost" data-again>${fresh?'Yeni sorular':'Baştan çöz'}</button></div>`};
  el.addEventListener('click',e=>{
    if(e.target.closest('[data-again]')){render();el.scrollIntoView({block:'start'});return}
    const b=e.target.closest('.opt');if(!b)return;
    const box=b.closest('.q');if(box.dataset.done)return;box.dataset.done=1;done++;
    const q=items[+box.dataset.i],right=b.dataset.o===q[1][0];if(right)ok++;
    box.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(x.dataset.o===q[1][0])x.classList.add('right')});
    if(!right)b.classList.add('wrong');
    box.querySelector('.fb').textContent=(right?'✅ Doğru! ':'❌ Doğrusu: '+q[1][0]+'. ')+q[2];
    if(done===items.length){const r=ok/items.length;el.querySelector('.score').textContent=`${ok} / ${items.length} · ${r===1?(msg||'Harikasın, hepsi doğru! 🏆'):r>=.75?'Çok iyi! 🌟':r>=.5?'İyi gidiyorsun! 💪':'Bir tur daha deneyelim!'}`}
  });
  render();
}
/* Yanlış şıklar önce aynı gruptan gelir ki soru fazla kolay olmasın */
const vocabQ=n=>shuf(SEQ).slice(0,n).map(([en,tr,g])=>{
  const w=shuf(SEQ.filter(v=>v[2]===g&&v[1]!==tr)).slice(0,2).map(v=>v[1]);
  return [`"${en}" ne demek?`,[tr,...w],`${en} = ${tr}`]});

/* ---------- Bölümler ---------- */
let keyH=null;
const T=U.titles||{};
const SEC=[
{id:'kelimeler',name:'🃏 Kelimeler',title:'Ünite Kelimeleri',kick:SEQ.length+' kelime ve kalıp',
 html:()=>`<div class="chips" id="vm"><button type="button" class="chip" aria-pressed="true" data-m="seq">📽️ Slayt (Tahta)</button><button type="button" class="chip" aria-pressed="false" data-m="flip">🃏 Çevirmeli Kartlar</button><button type="button" class="chip" aria-pressed="false" data-m="list">📋 Tam Liste</button></div><div id="vBody"></div>`,
 init(){let i=0,hide=false,mode='seq';const body=$('vBody');
  const V={
   seq(){const v=SEQ[i];body.innerHTML=`<div class="slide"><div class="sTop"><span>${esc(v[2])}</span><b>${i+1} / ${SEQ.length}</b></div><div class="sEn">${esc(v[0])}</div><div class="sTr${hide?'':' on'}">${hide?'<button type="button" class="go ghost" id="reveal">Anlamı göster</button>':esc(v[1])}</div><div class="bar"><i style="width:${(i+1)/SEQ.length*100}%"></i></div></div>
   <div class="nav"><button type="button" class="go ghost" id="prev"${i===0?' disabled':''}>← Önceki</button><label class="tog"><input type="checkbox" id="hide"${hide?' checked':''}> Anlamı gizle</label><button type="button" class="go" id="next"${i===SEQ.length-1?' disabled':''}>Sonraki →</button></div>
   <label style="max-width:360px;margin-top:12px">Gruba atla<select id="jump">${U.vocab.map(([g])=>`<option${v[2]===g?' selected':''}>${esc(g)}</option>`).join('')}</select></label>`},
   flip(){body.innerHTML='<p>Karta dokun, Türkçesini gör.</p>'+U.vocab.map(([g,l])=>`<h3>${esc(g)}</h3><div class="vgrid">${l.map(v=>`<button type="button" class="vc" aria-pressed="false" data-en="${esc(v[0])}" data-tr="${esc(v[1])}">${esc(v[0])}</button>`).join('')}</div>`).join('')},
   list(){let n=0;body.innerHTML=U.vocab.map(([g,l])=>`<h3>${esc(g)}</h3><table><thead><tr><th>#</th><th>İngilizce</th><th>Türkçe</th></tr></thead><tbody>${l.map(v=>`<tr><td>${++n}</td><td><b>${esc(v[0])}</b></td><td>${esc(v[1])}</td></tr>`).join('')}</tbody></table>`).join('')}
  };
  const draw=()=>V[mode](),go=d=>{const k=i+d;if(k>=0&&k<SEQ.length){i=k;draw()}};
  body.addEventListener('click',e=>{const t=e.target;
   if(t.closest('#prev'))go(-1);else if(t.closest('#next'))go(1);
   else if(t.closest('#reveal')){const s=t.closest('.sTr');s.classList.add('on');s.textContent=SEQ[i][1]}
   const c=t.closest('.vc');if(c){const on=c.getAttribute('aria-pressed')!=='true';c.setAttribute('aria-pressed',on);c.innerHTML=on?`${esc(c.dataset.tr)}<small>${esc(c.dataset.en)}</small>`:esc(c.dataset.en)}});
  body.addEventListener('change',e=>{if(e.target.id==='hide'){hide=e.target.checked;draw()}if(e.target.id==='jump'){i=SEQ.findIndex(v=>v[2]===e.target.value);draw()}});
  $('vm').addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;mode=c.dataset.m;document.querySelectorAll('#vm .chip').forEach(x=>x.setAttribute('aria-pressed',x===c));draw()});
  keyH=e=>{if(mode!=='seq'||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};
  addEventListener('keydown',keyH);draw()},
 ex:()=>vocabQ(8)},

{id:'konu',name:'📖 Konu',title:T.konu||'Konu Anlatımı',kick:'Kısa kurallar ve örnekler',html:()=>U.grammar,ex:U.grammarQ},

{id:'okuma',name:'📰 Okuma',title:'Okuma',kick:'Oku, dinle, soruları cevapla',
 html:()=>`<div class="chips" id="rt">${U.reading.map((r,i)=>`<button type="button" class="chip" aria-pressed="${i===0}" data-r="${i}">${esc(r.tab)}</button>`).join('')}</div><div id="rv"></div>`,
 init(){
  const show=k=>{const r=U.reading[k];
   $('rv').innerHTML=`<h3>${esc(r.title)}</h3>${r.guide?guideHtml(r):`<div class="text">${esc(r.text)}</div><button type="button" class="go ghost" id="rTr" style="margin-top:10px">Türkçesini göster</button><div class="text tr" id="rTrT" data-dd-audio="1" hidden>${esc(r.tr)}</div>`}<h3>Sorular</h3><div id="rq"></div>`;
   if(!r.guide)$('rTr').addEventListener('click',()=>{const h=!$('rTrT').hidden;$('rTrT').hidden=h;$('rTr').textContent=h?'Türkçesini göster':'Türkçesini gizle'});
   mountQuiz('rq',r.q)};
  $('rt').addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;document.querySelectorAll('#rt .chip').forEach(x=>x.setAttribute('aria-pressed',x===c));show(+c.dataset.r)});
  show(0)}},

/* Takım oyunu: az ipucuyla bilen çok puan alır */
{id:'ipucu',name:'🔍 İpucu Oyunu',title:T.ipucu||'İpucu Oyunu',kick:'İki takım, sırayla. Az ipucuyla bil, çok puan al!',
 html:()=>`<p>Sıradaki takım ilk ipucunu okur. Bilirse <b>3 puan</b>. İkinci ipucuyla <b>2</b>, üçüncüyle <b>1 puan</b>. Yanlış cevap puan getirmez.</p><div id="rg"></div>`,
 init(){
  const box=$('rg'),N=['🔴 A Takımı','🔵 B Takımı'];let deck,k,shown,pts,locked;
  const start=()=>{deck=shuf(U.riddles).slice(0,10).map(r=>({a:r.opts[0],opts:shuf(r.opts),clues:r.clues}));k=0;pts=[0,0];turn()};
  const turn=()=>{shown=1;locked=false;draw()};
  const teams=t=>`<div class="teams">${N.map((n,i)=>`<span class="team${t===i?' on':''}">${n}: ${pts[i]}</span>`).join('')}</div>`;
  const draw=()=>{
   if(k>=deck.length){box.innerHTML=`<div class="game-stage">${teams(-1)}<h3>${pts[0]===pts[1]?'🤝 Berabere!':'🏆 Kazanan: '+N[pts[0]>pts[1]?0:1]}</h3><button type="button" class="go" id="rAg">Tekrar oyna ↻</button></div>`;return}
   const r=deck[k];
   box.innerHTML=`<div class="game-stage">${teams(k%2)}<div class="game-hud"><span>Soru ${k+1} / ${deck.length}</span><span>Bu soru ${4-shown} puan</span></div>
    <ul class="clues">${r.clues.slice(0,shown).map(c=>`<li>${esc(c)}</li>`).join('')}</ul>
    <button type="button" class="go ghost" id="rMore"${shown>2?' disabled':''}>💡 Bir ipucu daha</button>
    <div class="game-btns">${r.opts.map(o=>`<button type="button" class="opt" data-p="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="fb" id="rFb" style="margin-top:12px;min-height:26px"></div></div>`};
  box.addEventListener('click',e=>{
   if(e.target.closest('#rAg')){start();return}
   if(e.target.closest('#rMore')){if(!locked&&shown<3){shown++;draw()}return}
   const b=e.target.closest('[data-p]');if(!b||locked)return;locked=true;
   const r=deck[k],ok=b.dataset.p===r.a,p=4-shown;if(ok)pts[k%2]+=p;
   box.querySelectorAll('[data-p]').forEach(x=>{x.disabled=true;if(x.dataset.p===r.a)x.classList.add('right')});if(!ok)b.classList.add('wrong');
   $('rMore').disabled=true;
   box.querySelectorAll('.team')[k%2].textContent=`${N[k%2]}: ${pts[k%2]}`;
   $('rFb').textContent=ok?`🎉 Doğru! +${p} puan`:`❌ Doğrusu: ${r.a}`;
   window.DD.next($('rFb'),()=>{k++;turn()},k===deck.length-1)});
  start()}},

/* El kaldırma oylaması: sınıfın sonucu İngilizce cümleye döner */
{id:'oylama',name:'✋ Sınıf Oylaması',title:T.oylama||'Sınıf Oylaması',kick:'Which do you prefer? El kaldır, sınıfın sonucunu İngilizce söyle!',
 html:()=>`<p>Öğretmen soruyu okur, sınıf el kaldırır. Eller sayılıp <b>+</b> ile girilir. Sonra bir öğrenci sonucu İngilizce söyler, cümleyi açıp kontrol edersiniz.</p><div id="vt"></div>`,
 init(){
  const box=$('vt');let k=0,n=[0,0],open=false;
  const cap=s=>s[0].toUpperCase()+s.slice(1);
  const line=(c,a,b)=>c===0?`Nobody prefers ${a} to ${b}.`:c===1?`One student prefers ${a} to ${b}.`:`${c} students prefer ${a} to ${b}.`;
  const draw=()=>{const p=U.votes[k],[a,b]=p,s=[line(n[0],a[1],b[1]),line(n[1],b[1],a[1])];
   const w=n[0]===n[1]?'It is a tie!':`${cap(n[0]>n[1]?a[1]:b[1])} ${(n[0]>n[1]?a:b)[2]?'is':'are'} more popular in our class.`;
   box.innerHTML=`<div class="game-stage"><div class="game-hud"><span>Oylama ${k+1} / ${U.votes.length}</span></div><div class="big-prompt" style="font:800 clamp(22px,4vw,34px)/1.2 'Baloo 2',sans-serif">Which do you prefer, ${esc(a[1])} or ${esc(b[1])}?</div>
   <div class="vote">${p.map((x,i)=>`<div class="vbox"><div class="ve">${x[0]}</div><b>${esc(x[1])}</b><div class="vnum">${n[i]}</div><div class="ctrl" style="justify-content:center"><button type="button" class="go ghost" data-v="${i}" data-d="-1" aria-label="${esc(x[1])} bir azalt">−</button><button type="button" class="go" data-v="${i}" data-d="1" aria-label="${esc(x[1])} bir artır">✋ +1</button><button type="button" class="go" data-v="${i}" data-d="5" aria-label="${esc(x[1])} beş artır">+5</button></div></div>`).join('')}</div>
   ${open?`<div class="say">${s.map(esc).join('<br>')}<br>${esc(w)}<br><button type="button" class="dd-tts" data-say="${esc(s.join(' ')+' '+w)}" data-rate="0.9" style="margin-top:10px">🔊 Dinle</button><small>Sıra sende: I prefer ${esc(a[1])} to ${esc(b[1])} <b>because</b> …</small></div>`:`<button type="button" class="go" id="vShow"${n[0]+n[1]?'':' disabled'}>Sonucu İngilizce göster</button>`}
   <div class="nav"><button type="button" class="go ghost" id="vP"${k===0?' disabled':''}>← Önceki</button><button type="button" class="go ghost" id="vN"${k===U.votes.length-1?' disabled':''}>Sonraki oylama →</button></div></div>`};
  box.addEventListener('click',e=>{const t=e.target,v=t.closest('[data-v]');
   if(v){n[+v.dataset.v]=Math.max(0,n[+v.dataset.v]+ +v.dataset.d);draw()}
   else if(t.closest('#vShow')){open=true;draw()}
   else if(t.closest('#vP')||t.closest('#vN')){k+=t.closest('#vN')?1:-1;n=[0,0];open=false;draw()}});
  draw()}},

{id:'test',name:'🏆 Test',title:'Ünite Testi',kick:U.test.length+' soru',html:()=>'<div id="ft"></div>',init(){mountQuiz('ft',()=>shuf(U.test),U.win)}},

/* Aynı içerikten yazdırılan kâğıt */
{id:'kagit',name:'🖨️ Çalışma Kâğıdı',title:'Çalışma Kâğıdı',kick:'Yazdır ya da PDF olarak kaydet',
 html:()=>`<div class="ctrl noprint"><button type="button" class="go" id="pr">🖨️ Yazdır / PDF kaydet</button><label class="tog"><input type="checkbox" id="ky"> Cevap anahtarını ekle (ayrı sayfa)</label></div>${sheet()}`,
 init(){$('pr').addEventListener('click',()=>print());$('ky').addEventListener('change',e=>{$('key').hidden=!e.target.checked})}}
];

function guideHtml(r){return `<div class="guide"><div class="guide-h">📺 ${esc(r.guide.name)}</div><table><tbody>${r.guide.rows.map(x=>`<tr><td>${esc(x[0])}</td><td><b>${esc(x[1])}</b></td><td>${esc(x[2])}</td></tr>`).join('')}</tbody></table></div>`}

function sheet(){
  const S=U.sheet,L='abcdefghijkl',m=S.match,ln=n=>'<span class="ln"></span>'.repeat(n);
  /* Sabit karışım: kâğıt ve anahtar her zaman aynı */
  const ord=m.map((_,i)=>(i*3+2)%m.length),g=U.reading.filter(r=>r.guide)[0];
  return `<div class="sheet"><div class="top"><span>${esc(U.sheetTitle)}</span><span>Ad Soyad: ……………………………… Sınıf: ………</span></div>
  <h3>A) Match the words with their meanings.</h3><div class="two">${m.map((v,i)=>`<span>(….) ${i+1}. ${esc(v[0])}</span><span>${L[i]}) ${esc(m[ord[i]][1])}</span>`).join('')}</div>
  <h3>B) Fill in the blanks. Use the words in the box.</h3><div class="wbox">${S.box.map(esc).join(' &nbsp;•&nbsp; ')}</div><ol>${S.fill.map(f=>`<li>${esc(f[0])}</li>`).join('')}</ol>
  <h3>C) Circle the correct option.</h3><ol>${S.circle.map(f=>`<li>${esc(f[0]).replace(/\[(.+?)\]/,'<b>$1</b>')}</li>`).join('')}</ol>
  ${g?`<h3 class="pg">D) Look at the TV guide and answer the questions.</h3><table><tbody>${g.guide.rows.map(x=>`<tr><td>${esc(x[0])}</td><td>${esc(x[1])}</td><td>${esc(x[2])}</td></tr>`).join('')}</tbody></table>`:''}<ol>${S.guideQ.map(f=>`<li>${esc(f[0])}${ln(1)}</li>`).join('')}</ol>
  <h3>E) ${esc(S.write)}</h3>${ln(9)}
  <div class="key" id="key" hidden><h3>Cevap Anahtarı</h3><p><b>A)</b> ${m.map((_,i)=>`${i+1}-${L[ord.indexOf(i)]}`).join(', ')}</p><p><b>B)</b> ${S.fill.map((f,i)=>`${i+1}. ${esc(f[1])}`).join(', ')}</p><p><b>C)</b> ${S.circle.map((f,i)=>`${i+1}. ${esc(f[1])}`).join(', ')}</p><p><b>D)</b> ${S.guideQ.map((f,i)=>`${i+1}. ${esc(f[1])}`).join(' ')}</p><p><b>E)</b> Öğrenciye göre değişir.</p></div></div>`;
}

/* ---------- Sayfa ---------- */
const nav=$('steps'),lvl=$('lvl');
nav.innerHTML=SEC.map((l,i)=>`<a href="#${l.id}">${i+1}. ${esc(l.name)}</a>`).join('');
function open(){
  if(keyH){removeEventListener('keydown',keyH);keyH=null}
  const cur=Math.max(0,SEC.findIndex(l=>l.id===location.hash.slice(1))),L=SEC[cur],links=nav.querySelectorAll('a');
  links.forEach((a,i)=>a.setAttribute('aria-current',i===cur));
  links[cur].scrollIntoView({block:'nearest',inline:'nearest'});
  lvl.innerHTML=`<p class="kick">${esc(L.kick)}</p><h2>${esc(L.title)}</h2>${L.html()}${L.ex?'<section><h2 style="margin-top:28px">Alıştırma</h2><div id="qz"></div></section>':''}<div class="nav">${cur>0?`<a class="go ghost" href="#${SEC[cur-1].id}">← Geri</a>`:'<span></span>'}${cur<SEC.length-1?`<a class="go" href="#${SEC[cur+1].id}">Sonraki bölüm →</a>`:''}</div>`;
  if(L.init)L.init();
  if(L.ex)mountQuiz('qz',L.ex);
}
addEventListener('hashchange',()=>{open();document.querySelector('.wrap').scrollIntoView({block:'start'})});
/* Araç çubuğu (ders-kit.js) ünite adını buradan alır */
window.DD_UNIT={key:U.key,label:U.label,total:SEC.length};
open();
})();
