/* DersDinliyorum · Sınıfça oynanan etkinlikler (ders-olay.js)
   Ahlak ve Afet sayfaları kullanır. Sayfa betiğinden ÖNCE yüklenir; internet gerektirmez. */
(function(){
'use strict';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const el = id => document.getElementById(id);
const tabs = (items, cur, attr) => `<div class="chips">${items.map((t, i) => `<button type="button" class="chip" aria-pressed="${i === cur}" data-${attr}="${i}">${esc(t)}</button>`).join('')}</div>`;
const L = ['A', 'B', 'C', 'D'];

/* 1) DALLANAN OLAY
   story: {tab,title,intro,q,opts:[{t,r,q,opts:[{t,end,tone}]}],ask}
   tone: 'ok' | 'risk' | '' (boşsa renk verilmez; ahlak olaylarında yargı yoktur) */
function story(id, list, o){
  o = o || {};
  const root = el(id), seen = list.map(() => new Set());
  let s = 0, a = -1, b = -1, votes = [0, 0, 0];
  const total = st => st.opts.reduce((n, x) => n + x.opts.length, 0);
  const reset = () => { a = -1; b = -1; votes = [0, 0, 0]; };
  const voteRow = opts => {
    const sum = votes.reduce((x, y) => x + y, 0);
    return `<div class="ol-opts">${opts.map((x, i) => `<div class="ol-opt">
        <p><b>${L[i]}</b> ${esc(x.t)}</p>
        <div class="ol-act"><button type="button" class="chip" data-vote="${i}" aria-label="${L[i]} seçeneğine bir oy ekle">✋ +1 <b>${votes[i]}</b></button><button type="button" class="go" data-pick="${i}">Bu yolu seç →</button></div>
        <div class="ol-bar" aria-hidden="true"><i style="width:${sum ? votes[i] / sum * 100 : 0}%"></i></div>
      </div>`).join('')}</div>`;
  };
  const draw = () => {
    const st = list[s], A = st.opts[a], B = A && A.opts[b];
    let h = tabs(list.map(x => x.tab), s, 'st') + `<div class="dil-stage"><div class="game-hud ol-hud"><span>${a < 0 ? '1. karar' : b < 0 ? '2. karar' : 'Son'}</span><span>🗺️ Bulunan son: ${seen[s].size} / ${total(st)}</span></div>
      <h3 class="ol-title">${esc(st.title)}</h3><p class="ol-text">${esc(st.intro)}</p>`;
    if (A) h += `<div class="ol-step"><b>Seçtiniz:</b> ${esc(A.t)}</div><p class="ol-text">${esc(A.r)}</p>`;
    if (B) {
      const cls = B.tone === 'ok' ? ' ok' : B.tone === 'risk' ? ' risk' : '';
      h += `<div class="ol-step"><b>Sonra:</b> ${esc(B.t)}</div><div class="ol-end${cls}"><b>${B.tone === 'ok' ? '🛡️ Güvenli son' : B.tone === 'risk' ? '⚠️ Riskli son' : '🎬 Son'}</b>${esc(B.end)}</div>
        <div class="discuss-x"><b>💬 Konuşalım</b>${esc(st.ask)}</div>
        <div class="nav"><button type="button" class="go ghost" data-back>↩ Son kararı değiştir</button><button type="button" class="go" data-re>Başka yolu dene ↻</button></div>`;
    } else {
      h += `<p class="ol-q">${esc(A ? A.q : st.q)}</p>${voteRow(A ? A.opts : st.opts)}`;
      if (A) h += `<div class="nav"><button type="button" class="go ghost" data-re>↻ Baştan başla</button></div>`;
    }
    root.innerHTML = (o.note ? `<p class="mean">${esc(o.note)}</p>` : '') + h + '</div>';
  };
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    const d = t.dataset;
    if (d.st) { s = +d.st; reset(); }
    else if (d.vote) votes[+d.vote]++;
    else if (d.pick) { if (a < 0) a = +d.pick; else { b = +d.pick; seen[s].add(a + '-' + b); } votes = [0, 0, 0]; }
    else if ('back' in d) { b = -1; votes = [0, 0, 0]; }
    else if ('re' in d) reset();
    else return;
    draw();
    if (d.vote) root.querySelector(`[data-vote="${d.vote}"]`).focus({preventScroll: true});
    else if (d.pick) [...root.querySelectorAll('.ol-step')].pop().scrollIntoView({block: 'start'});
  });
  draw();
}

/* 2) SAHNE OYNATICI — script: {t,roles,lines:[[kim,söz]|['DUR',soru]],ask} */
function stage(id, list, labels){
  const root = el(id);
  let s = 0, i = -1;               // i = -1: tüm metin, 0+: sahne modu
  const line = ([w, tx], big) => w === 'DUR'
    ? `<div class="sc-dur${big ? ' big' : ''}"><b>✋ DUR!</b> ${esc(tx)}</div>`
    : `<div class="sc-line${big ? ' big' : ''}"><b>${esc(w)}</b><span>${esc(tx)}</span></div>`;
  const draw = () => {
    const p = list[s];
    let h = tabs(labels, s, 'sc') + `<div class="ol-card"><h4 class="ol-title">${esc(p.t)}</h4><p class="mean"><b>🎭 Roller:</b> ${esc(p.roles)}</p>`;
    if (i < 0) h += `<div class="nav" style="margin:0 0 12px"><button type="button" class="go" data-play>🎬 Sahne modu (replik replik)</button></div>${p.lines.map(x => line(x)).join('')}`;
    else if (i < p.lines.length) h += `<div class="game-hud ol-hud"><span>Replik ${i + 1} / ${p.lines.length}</span></div>${line(p.lines[i], true)}`;
    if (p.ask && (i < 0 || i >= p.lines.length)) h += `<div class="discuss-x"><b>Oyundan sonra</b>${esc(p.ask)}</div>`;
    if (i >= 0) h += `<div class="nav"><button type="button" class="go ghost" data-prev${i ? '' : ' disabled'}>← Geri</button><button type="button" class="go ghost" data-all>📜 Tüm metin</button>${i < p.lines.length ? '<button type="button" class="go" data-next>Sonraki replik →</button>' : '<button type="button" class="go" data-play>↻ Baştan oyna</button>'}</div>`;
    root.innerHTML = h + '</div>';
  };
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    const d = t.dataset;
    if (d.sc) { s = +d.sc; i = -1; }
    else if ('play' in d) i = 0;
    else if ('next' in d) i++;
    else if ('prev' in d) i--;
    else if ('all' in d) i = -1;
    else return;
    draw();
    const f = root.querySelector('[data-next]'); if (f) f.focus({preventScroll: true});
  });
  draw();
}

/* 3) KİMİN GÖZÜNDEN? — {tab,event,who:[[ad,emoji,düşünce]x3],ask} */
function eyes(id, list){
  const root = el(id);
  let s = 0, order, done, hold, msg;
  const start = () => { order = shuf([0, 1, 2]); done = {}; hold = -1; msg = 'Bir düşünceye dokunun, sonra onu düşünen kişiyi seçin.'; };
  const draw = () => {
    const x = list[s], all = Object.keys(done).length === 3;
    root.innerHTML = tabs(list.map(y => y.tab), s, 'ey') + `<div class="dil-stage"><p class="ol-text"><b>Olay:</b> ${esc(x.event)}</p>
      <div class="ey-grid">${order.map(k => `<button type="button" class="ey-say${done[k] ? ' ok' : ''}" data-say="${k}" aria-pressed="${hold === k}"${done[k] ? ' disabled' : ''}>💭 ${esc(x.who[k][2])}</button>`).join('')}</div>
      <div class="ey-who">${x.who.map((w, k) => `<button type="button" class="ey-p${done[k] ? ' ok' : ''}" data-who="${k}"${done[k] ? ' disabled' : ''}><span>${w[1]}</span>${esc(w[0])}</button>`).join('')}</div>
      <p class="ol-msg" role="status">${esc(msg)}</p>
      ${all ? `<div class="discuss-x"><b>💬 Konuşalım</b>${esc(x.ask)}</div><div class="nav"><button type="button" class="go ghost" data-re>↻ Yeniden</button></div>` : ''}</div>`;
  };
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    const d = t.dataset;
    if (d.ey) { s = +d.ey; start(); }
    else if (d.say) { hold = +d.say; msg = 'Peki bunu kim düşünüyor?'; }
    else if (d.who) {
      if (hold < 0) msg = 'Önce yukarıdan bir düşünce seçin.';
      else if (hold === +d.who) { done[hold] = 1; hold = -1; msg = Object.keys(done).length === 3 ? '🎉 Üç bakışı da buldunuz!' : '✅ Evet, onun gözünden böyle görünüyor.'; }
      else msg = `🤔 ${list[s].who[+d.who][0]} için bir daha düşünün.`;
    }
    else if ('re' in d) start();
    else return;
    draw();
  });
  start(); draw();
}

/* 4) ADIMLARI SIRALA — {tab,title,steps:[...doğru sıra],why} */
function order(id, list){
  const root = el(id);
  let s = 0, mix, n, bad, miss;
  const start = () => { const k = list[s].steps.map((_, i) => i); do { mix = shuf(k); } while (mix.every((v, i) => v === i)); n = 0; bad = -1; miss = 0; };
  const draw = () => {
    const x = list[s], fin = n === x.steps.length;
    root.innerHTML = tabs(list.map(y => y.tab), s, 'or') + `<div class="dil-stage"><h3 class="ol-title">${esc(x.title)}</h3>
      <ol class="or-done">${x.steps.slice(0, n).map(t => `<li>${esc(t)}</li>`).join('')}</ol>
      ${fin ? `<div class="ol-end ok"><b>🏅 Sıralama tamam${miss ? ` · ${miss} yanlış deneme` : ', hem de hatasız'}</b>${esc(x.why)}</div><div class="nav"><button type="button" class="go ghost" data-re>↻ Yeniden</button></div>`
        : `<p class="ol-q">${n + 1}. adım hangisi?</p><div class="ey-grid">${mix.filter(k => k >= n).map(k => `<button type="button" class="ey-say${bad === k ? ' no' : ''}" data-k="${k}">${esc(x.steps[k])}</button>`).join('')}</div><p class="ol-msg" role="status">${bad >= 0 ? '🤔 Ondan önce yapılması gereken bir şey var.' : ''}</p>`}</div>`;
  };
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    const d = t.dataset;
    if (d.or) { s = +d.or; start(); }
    else if (d.k) { if (+d.k === n) { n++; bad = -1; } else { bad = +d.k; miss++; } }
    else if ('re' in d) start();
    else return;
    draw();
  });
  start(); draw();
}

/* 5) TEHLİKE AVI — {tab,title,svg,spots:[{x,y,w,h,n,risk,t}]} ; konumlar yüzde */
function hunt(id, list){
  const root = el(id);
  let s = 0, hit, msg;
  const start = () => { hit = new Set(); msg = 'Resimde tehlikeli olabilecek yerlere dokunun.'; };
  const draw = () => {
    const x = list[s], risks = x.spots.filter(p => p.risk).length, got = [...hit].filter(i => x.spots[i].risk).length;
    root.innerHTML = tabs(list.map(y => y.tab), s, 'hu') + `<div class="dil-stage"><div class="game-hud ol-hud"><span>${esc(x.title)}</span><span>🔎 ${got} / ${risks}</span></div>
      <div class="hu-room">${x.svg}${x.spots.map((p, i) => `<button type="button" class="hu-spot${hit.has(i) ? (p.risk ? ' risk' : ' safe') : ''}" data-i="${i}" aria-label="${esc(p.n)}" style="left:${p.x}%;top:${p.y}%;width:${p.w}%;height:${p.h}%">${hit.has(i) ? `<span>${p.risk ? '⚠️' : '✅'}</span>` : ''}</button>`).join('')}</div>
      <p class="ol-msg" role="status">${esc(got === risks ? '🏅 Hepsini buldunuz! ' + msg : msg)}</p>
      ${hit.size ? `<ul class="hu-list">${[...hit].map(i => x.spots[i]).map(p => `<li><b>${p.risk ? '⚠️' : '✅'} ${esc(p.n)}:</b> ${esc(p.t)}</li>`).join('')}</ul>` : ''}
      <div class="nav"><button type="button" class="go ghost" data-re>↻ Yeniden</button>${got < risks ? '<button type="button" class="go ghost" data-tip>💡 Bir ipucu</button>' : ''}</div></div>`;
  };
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    const d = t.dataset, x = list[s];
    if (d.hu) { s = +d.hu; start(); }
    else if (d.i) { const p = x.spots[+d.i]; hit.add(+d.i); msg = (p.risk ? '⚠️ ' : '✅ Burası iyi: ') + p.n + '. ' + p.t; }
    else if ('tip' in d) { const p = x.spots.find((q, i) => q.risk && !hit.has(i)); msg = '💡 Şuna bir bakın: ' + p.n.toLocaleLowerCase('tr') + '.'; }
    else if ('re' in d) start();
    else return;
    draw();
  });
  start(); draw();
}

/* 6) HABER DEDEKTİFİ — [mesaj, kimden, paylaşılır mı, neden] */
function rumor(id, list){
  const root = el(id);
  let deck, i, ok, ans;
  const start = () => { deck = shuf(list); i = 0; ok = 0; ans = null; };
  const draw = () => {
    if (i >= deck.length) { root.innerHTML = `<div class="dil-stage" style="text-align:center"><h3 class="ol-title">🕵️ ${ok} / ${deck.length} mesajı doğru değerlendirdiniz</h3><p class="ol-text">Altın kural: Kaynağı resmî değilse paylaşma, önce AFAD, Meteoroloji ya da Valilik duyurusuna bak.</p><button type="button" class="go" data-re>Tekrar oyna ↻</button></div>`; return; }
    const m = deck[i];
    root.innerHTML = `<div class="dil-stage"><div class="game-hud ol-hud"><span>Mesaj ${i + 1} / ${deck.length}</span><span>⭐ ${ok}</span></div>
      <div class="ru-msg"><small>${esc(m[1])}</small>${esc(m[0])}</div>
      ${ans === null ? `<div class="game-btns ol-center"><button type="button" class="go" data-a="1">📤 Güvenilir, paylaş</button><button type="button" class="go" data-a="0">🛑 Dur, doğrula</button></div>`
        : `<div class="ol-end ${ans ? 'ok' : 'risk'}"><b>${ans ? '✅ İyi dedektiflik!' : '🤔 Bir daha bakalım'}</b>${esc(m[3])}</div><div class="nav"><span></span><button type="button" class="go" data-n>Sonraki mesaj →</button></div>`}</div>`;
  };
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    const d = t.dataset;
    if (d.a) { ans = (d.a === '1') === deck[i][2]; if (ans) ok++; }
    else if ('n' in d) { i++; ans = null; }
    else if ('re' in d) start();
    else return;
    draw();
  });
  start(); draw();
}

/* 7) AYAĞA KALK — [ad, kural, kartlar[]] ; 20 saniyelik sayaç */
function move(id, list){
  const root = el(id);
  let s = 0, deck = shuf(list[0][2]), i = 0, left = 0, tick = null;
  const stop = () => { clearInterval(tick); tick = null; left = 0; };
  const draw = () => {
    const x = list[s], [q, a] = deck[i].split('? ');
    root.innerHTML = tabs(list.map(y => y[0]), s, 'mv') + `<div class="dil-stage" style="text-align:center"><p class="ol-text" style="margin-inline:auto">${esc(x[1])}</p>
      <div class="mv-card">${a ? esc(q) + `?<div class="mv-four">${a.split(' · ').map(t => `<span>${esc(t)}</span>`).join('')}</div>` : esc(deck[i])}</div>
      <div class="ol-center"><button type="button" class="go" data-new>🎲 Yeni kart</button><button type="button" class="go ghost" data-go>${tick ? `⏳ <span class="mv-t">${left}</span>` : '⏱️ 20 saniye başlat'}</button></div></div>`;
  };
  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    const d = t.dataset;
    if (d.mv) { stop(); s = +d.mv; deck = shuf(list[s][2]); i = 0; }
    else if ('new' in d) { stop(); if (++i >= deck.length) { deck = shuf(deck); i = 0; } }
    else if ('go' in d) {
      if (tick) stop();
      else { left = 20; tick = setInterval(() => { const n = root.querySelector('.mv-t'); if (!n) { stop(); return; } if (--left <= 0) { stop(); draw(); root.querySelector('[data-go]').textContent = '🔔 Süre doldu!'; } else n.textContent = left; }, 1000); }
    }
    else return;
    draw();
  });
  draw();
}

window.DDO = { story, stage, eyes, order, hunt, rumor, move };
})();
