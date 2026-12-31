/* DersDinliyorum Shared Classroom & Student Kit (ders-kit.js) */
(function(){
'use strict';

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/,'');

/* ---------- 1. THEME & TAHTA MODU ---------- */
/* Tarayıcı belleği kapalıysa (ör. kilitli tahta) sayfa yine çalışsın */
const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
};
const savedTheme = store.get('dd_theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  document.documentElement.dataset.theme = savedTheme;
}
const savedBoard = store.get('dd_board') === '1';
if (savedBoard) document.body.classList.add('board-mode');

/* ---------- 2. SPEECH SYNTHESIS (TTS) ---------- */
let enVoice = null;
function pickVoice(){
  if (!('speechSynthesis' in window)) return null;
  const vs = speechSynthesis.getVoices();
  enVoice = vs.find(v => /en[-_]GB/i.test(v.lang) && /Daniel|Martha|Google|Samantha/i.test(v.name))
         || vs.find(v => /en[-_]US/i.test(v.lang) && /Samantha|Google|Alex/i.test(v.name))
         || vs.find(v => /^en/i.test(v.lang)) || null;
  return enVoice;
}
if ('speechSynthesis' in window) {
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
}

function speak(text, rate = 1){
  if (!('speechSynthesis' in window)) { alert('Tarayıcınız sesli okumayı desteklemiyor.'); return; }
  const clean = String(text || '').replace(/\s+/g, ' ').replace(/[🦁🦒🐘🐆🦓🐯🐼🦍🐍🦅🦈🐋🐬🐪🐻‍❄️🐧🦤🐅🦣🦖📞📱⚠️✅❌🔊🐢]/g, '').trim();
  if (!clean) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = 'en-US';
    u.rate = rate;
    if (enVoice || pickVoice()) u.voice = enVoice;
    speechSynthesis.speak(u);
  } catch (e) {}
}

/* ---------- 3. PROGRESS & MISTAKES STORAGE ---------- */
const UNIT_META = {
  'zaman-makinesi':   { key:'u3_past',  label:'7. Sınıf · Zaman Makinesi', total:7 },
  'biyografi':        { key:'u3_bio',   label:'7. Sınıf · Biographies', total:6 },
  'hayvanat-bahcesi': { key:'u4_zoo',   label:'7. Sınıf · Hayvanat Bahçesi', total:8 },
  'on-the-phone':     { key:'u8_phone', label:'8. Sınıf · On The Phone', total:6 },
  'ahlak-vatandaslik':{ key:'u6_ahlak', label:'6. Sınıf · Ahlak ve Vatandaşlık', total:13 },
  'afet-bilinci':     { key:'u5_afet',  label:'5. Sınıf · Afet Bilinci', total:15 }
};

/* Yeni İngilizce üniteleri adını ders-ing.js üzerinden verir */
if (window.DD_UNIT) UNIT_META[page] = window.DD_UNIT;

function getProg(){ try { return JSON.parse(localStorage.getItem('dd_progress') || '{}'); } catch(e){ return {}; } }
function saveProg(p){ try { localStorage.setItem('dd_progress', JSON.stringify(p)); } catch(e){} }

function trackVisit(){
  const m = UNIT_META[page];
  if (!m) return;
  const p = getProg();
  const arr = Array.isArray(p[m.key]) ? p[m.key] : [];
  const sec = location.hash.slice(1) || 'start';
  if (!arr.includes(sec)) {
    arr.push(sec);
    p[m.key] = arr;
    saveProg(p);
  }
}
trackVisit();
addEventListener('hashchange', trackVisit);

function getMistakes(){ try { return JSON.parse(localStorage.getItem('dd_mistakes') || '[]'); } catch(e){ return []; } }
function saveMistakes(list){ try { localStorage.setItem('dd_mistakes', JSON.stringify(list)); } catch(e){} }
function addMistake(qText, ans, tip){
  const m = UNIT_META[page];
  const unit = m ? m.label : 'Genel';
  const list = getMistakes();
  if (list.some(x => x.q === qText)) return;
  list.unshift({ id: Date.now() + Math.random(), unit, q: qText, a: ans, tip: tip || '' });
  if (list.length > 40) list.pop();
  saveMistakes(list);
  updateMistakeBadge();
}

/* Capture wrong quiz answers automatically across all pages */
document.addEventListener('click', e => {
  const opt = e.target.closest('.q .opt');
  if (!opt) return;
  setTimeout(() => {
    if (!opt.classList.contains('wrong')) return;
    const box = opt.closest('.q');
    if (!box) return;
    const qEl = box.querySelector('p');
    const rightEl = box.querySelector('.opt.right');
    const fbEl = box.querySelector('.fb');
    if (qEl && rightEl) {
      addMistake(qEl.textContent.replace(/^\d+\.\s*/, '').trim(), rightEl.textContent.trim(), fbEl ? fbEl.textContent.trim() : '');
    }
  }, 30);
});

/* ---------- 4. AUTO-INJECT AUDIO BUTTONS ---------- */
function enhanceAudio(){
  if (page === 'ahlak-vatandaslik' || page === 'afet-bilinci') return;
  // 1) Slide mode (.slide)
  document.querySelectorAll('.slide').forEach(sl => {
    if (sl.dataset.ddAudio) return;
    const en = sl.querySelector('.sEn');
    if (!en) return;
    sl.dataset.ddAudio = '1';
    const row = document.createElement('div');
    row.className = 'dd-tts-row';
    row.style.justifyContent = 'center';
    row.innerHTML = `<button type="button" class="dd-tts" data-say="${esc(en.textContent)}" data-rate="1">🔊 Dinle</button><button type="button" class="dd-tts" data-say="${esc(en.textContent)}" data-rate="0.72">🐢 Yavaş</button>`;
    en.insertAdjacentElement('afterend', row);
  });

  // 2) Flip cards (.vc)
  document.querySelectorAll('.vc').forEach(vc => {
    if (vc.querySelector('.dd-tts-mini')) return;
    const word = vc.dataset.en || vc.textContent;
    const b = document.createElement('span');
    b.className = 'dd-tts-mini';
    b.title = 'İngilizce telaffuzu dinle';
    b.textContent = '🔊';
    b.setAttribute('role', 'button');
    b.setAttribute('aria-label', word + ' telaffuzunu dinle');
    b.addEventListener('click', ev => { ev.stopPropagation(); ev.preventDefault(); speak(word, 0.95); });
    vc.appendChild(b);
  });

  // 3) Animal Passport (.pass-bio)
  document.querySelectorAll('.pass-bio').forEach(pb => {
    if (pb.dataset.ddAudio) return;
    pb.dataset.ddAudio = '1';
    const clone = pb.cloneNode(true);
    clone.querySelectorAll('div,hr').forEach(el => el.remove());
    const txt = clone.textContent.trim();
    if (!txt) return;
    const row = document.createElement('div');
    row.className = 'dd-tts-row';
    row.innerHTML = `<button type="button" class="dd-tts" data-say="${esc(txt)}" data-rate="0.95">🔊 İngilizce Dinle</button><button type="button" class="dd-tts" data-say="${esc(txt)}" data-rate="0.72">🐢 Yavaş Dinle</button>`;
    pb.insertAdjacentElement('afterbegin', row);
  });

  // 4) Reading texts (.text)
  document.querySelectorAll('.text').forEach(tx => {
    if (tx.dataset.ddAudio) return;
    tx.dataset.ddAudio = '1';
    const txt = tx.textContent.trim();
    if (!txt) return;
    const row = document.createElement('div');
    row.className = 'dd-tts-row';
    row.style.marginBottom = '8px';
    row.innerHTML = `<button type="button" class="dd-tts" data-say="${esc(txt)}" data-rate="0.95">🔊 Parçayı Dinle</button><button type="button" class="dd-tts" data-say="${esc(txt)}" data-rate="0.72">🐢 Yavaş</button>`;
    tx.insertAdjacentElement('afterbegin', row);
  });

  // 5) Phone simulator bubbles (.bub)
  document.querySelectorAll('.bub').forEach(bub => {
    if (bub.querySelector('.dd-tts-mini')) return;
    const clone = bub.cloneNode(true);
    clone.querySelectorAll('small').forEach(el => el.remove());
    const txt = clone.textContent.replace(/\*.*?\*/g, '').trim();
    if (!txt) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'dd-tts-mini';
    b.title = 'Dinle';
    b.textContent = '🔊';
    b.addEventListener('click', ev => { ev.stopPropagation(); speak(txt, 0.95); });
    bub.appendChild(b);
  });
}

document.addEventListener('click', e => {
  const btn = e.target.closest('.dd-tts[data-say]');
  if (btn) { e.stopPropagation(); speak(btn.dataset.say, parseFloat(btn.dataset.rate || '1')); }
});

/* ---------- 5. RENDER PROGRESS BARS ON HOME PAGE ---------- */
function renderHomeProgress(){
  const p = getProg();
  document.querySelectorAll('[data-prog-keys]').forEach(el => {
    const keys = el.dataset.progKeys.split(',');
    let done = 0, total = 0;
    keys.forEach(k => {
      const meta = Object.values(UNIT_META).find(m => m.key === k);
      if (!meta) return;
      total += meta.total;
      done += Math.min(meta.total, (p[k] || []).length);
    });
    const pct = total ? Math.round((done / total) * 100) : 0;
    el.innerHTML = `<div class="dd-prog"><div class="dd-prog-top"><span>📊 İlerleme</span><span>%${pct} ${pct >= 100 ? '🏆' : pct >= 50 ? '🌟' : ''}</span></div><div class="dd-prog-track"><i style="width:${pct}%"></i></div></div>`;
  });
}

/* ---------- 6. FLOATING TOOLBAR, TIMER, HIGHLIGHTER, MISTAKES ---------- */
function mountToolbar(){
  const bar = document.createElement('div');
  bar.className = 'dd-bar';
  bar.setAttribute('aria-label', 'Ders araç çubuğu');
  bar.innerHTML = `
    <button type="button" class="dd-btn" id="ddTheme" title="Açık / Koyu Tema">☀️<span class="dd-lbl">Tema</span></button>
    <button type="button" class="dd-btn" id="ddBoard" aria-pressed="${savedBoard}" title="Akıllı Tahta (Büyük Yazı)">🖥️<span class="dd-lbl">Tahta</span></button>
    <button type="button" class="dd-btn" id="ddDraw" aria-pressed="false" title="Fosforlu Kalem">🖍️<span class="dd-lbl">Kalem</span></button>
    <button type="button" class="dd-btn" id="ddTimerBtn" aria-pressed="false" title="Sınıf Sayacı">⏱️<span class="dd-lbl" id="ddTimerLbl">Sayaç</span></button>
    <button type="button" class="dd-btn" id="ddMisBtn" aria-pressed="false" title="Yanlışlarım Tekrar Kutusu">❌<span class="dd-lbl">Yanlışlarım</span><span class="dd-badge" id="ddMisCnt" style="display:none">0</span></button>
  `;
  document.body.appendChild(bar);

  // Timer Popover
  const tPop = document.createElement('div');
  tPop.className = 'dd-pop';
  tPop.id = 'ddTimerPop';
  tPop.innerHTML = `
    <h4><span>⏱️ Sınıf Sayacı</span><button type="button" class="dd-close" data-close>✕</button></h4>
    <div class="dd-time-big" id="ddTimeDisp">02:00</div>
    <div class="dd-row">
      <button type="button" class="dd-pill" data-sec="60">1 dk</button>
      <button type="button" class="dd-pill" data-sec="120">2 dk</button>
      <button type="button" class="dd-pill" data-sec="180">3 dk</button>
      <button type="button" class="dd-pill" data-sec="300">5 dk</button>
    </div>
    <div class="dd-row" style="margin-top:10px">
      <button type="button" class="dd-pill primary" id="ddTStart">▶ Başlat</button>
      <button type="button" class="dd-pill" id="ddTReset">↻ Sıfırla</button>
    </div>
  `;
  document.body.appendChild(tPop);

  // Mistakes Popover
  const mPop = document.createElement('div');
  mPop.className = 'dd-pop';
  mPop.id = 'ddMisPop';
  mPop.innerHTML = `<h4><span>❌ Yanlışlarım</span><button type="button" class="dd-close" data-close>✕</button></h4><div id="ddMisBody"></div>`;
  document.body.appendChild(mPop);

  // Draw Canvas & Palette
  const cvs = document.createElement('canvas');
  cvs.id = 'ddCanvas';
  document.body.appendChild(cvs);

  const dBar = document.createElement('div');
  dBar.className = 'dd-draw-bar';
  dBar.innerHTML = `
    <span>🖍️ Çizim:</span>
    <button type="button" class="dd-dot" data-col="rgba(255,212,0,0.45)" data-w="18" aria-pressed="true" style="background:#ffd400" title="Sarı Fosforlu"></button>
    <button type="button" class="dd-dot" data-col="#ef4444" data-w="4" aria-pressed="false" style="background:#ef4444" title="Kırmızı Kalem"></button>
    <button type="button" class="dd-dot" data-col="#38bdf8" data-w="4" aria-pressed="false" style="background:#38bdf8" title="Mavi Kalem"></button>
    <button type="button" class="dd-pill" id="ddClearCvs" style="padding:4px 10px;font-size:12px">🧹 Temizle</button>
    <button type="button" class="dd-pill primary" id="ddExitDraw" style="padding:4px 10px;font-size:12px">✕ Bitti</button>
  `;
  document.body.appendChild(dBar);

  // Theme logic
  const themeBtn = document.getElementById('ddTheme');
  const syncThemeIcon = () => {
    const isDark = document.documentElement.dataset.theme === 'dark' || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme:dark)').matches);
    themeBtn.innerHTML = (isDark ? '☀️' : '🌙') + '<span class="dd-lbl">' + (isDark ? 'Açık' : 'Koyu') + '</span>';
  };
  syncThemeIcon();
  themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.dataset.theme === 'dark' || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme:dark)').matches);
    const next = isDark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    store.set('dd_theme', next);
    syncThemeIcon();
  });

  // Board mode logic
  const boardBtn = document.getElementById('ddBoard');
  boardBtn.addEventListener('click', () => {
    const on = document.body.classList.toggle('board-mode');
    boardBtn.setAttribute('aria-pressed', on);
    store.set('dd_board', on ? '1' : '0');
  });

  // Popover toggles
  const closePops = () => {
    tPop.classList.remove('open'); mPop.classList.remove('open');
    document.getElementById('ddTimerBtn').setAttribute('aria-pressed', 'false');
    document.getElementById('ddMisBtn').setAttribute('aria-pressed', 'false');
  };
  document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closePops));

  document.getElementById('ddTimerBtn').addEventListener('click', () => {
    const was = tPop.classList.contains('open');
    closePops();
    if (!was) { tPop.classList.add('open'); document.getElementById('ddTimerBtn').setAttribute('aria-pressed', 'true'); }
  });

  document.getElementById('ddMisBtn').addEventListener('click', () => {
    const was = mPop.classList.contains('open');
    closePops();
    if (!was) { renderMistakes(); mPop.classList.add('open'); document.getElementById('ddMisBtn').setAttribute('aria-pressed', 'true'); }
  });

  // Timer engine
  let tTotal = 120, tLeft = 120, tInt = null;
  const fmt = s => String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0');
  const syncT = () => {
    document.getElementById('ddTimeDisp').textContent = fmt(tLeft);
    document.getElementById('ddTimerLbl').textContent = tInt ? fmt(tLeft) : 'Sayaç';
    document.getElementById('ddTStart').textContent = tInt ? '⏸ Duraklat' : '▶ Başlat';
  };
  function chime(){
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = freq;
        g.gain.setValueAtTime(0.18, ctx.currentTime + i*0.18);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i*0.18 + 0.45);
        o.connect(g); g.connect(ctx.destination);
        o.start(ctx.currentTime + i*0.18); o.stop(ctx.currentTime + i*0.18 + 0.45);
      });
    } catch(e){}
  }
  tPop.addEventListener('click', e => {
    const p = e.target.closest('[data-sec]');
    if (p) { clearInterval(tInt); tInt = null; tTotal = +p.dataset.sec; tLeft = tTotal; syncT(); }
    if (e.target.id === 'ddTStart') {
      if (tInt) { clearInterval(tInt); tInt = null; syncT(); return; }
      if (tLeft <= 0) tLeft = tTotal;
      tInt = setInterval(() => {
        tLeft--; syncT();
        if (tLeft <= 0) { clearInterval(tInt); tInt = null; syncT(); chime(); }
      }, 1000);
      syncT();
    }
    if (e.target.id === 'ddTReset') { clearInterval(tInt); tInt = null; tLeft = tTotal; syncT(); }
  });

  // Highlighter canvas engine
  const ctx = cvs.getContext('2d');
  let drawing = false, drawCol = 'rgba(255,212,0,0.45)', drawW = 18;
  const resizeCvs = () => {
    const img = cvs.width ? ctx.getImageData(0, 0, cvs.width, cvs.height) : null;
    cvs.width = innerWidth; cvs.height = innerHeight;
    if (img) ctx.putImageData(img, 0, 0);
  };
  resizeCvs();
  addEventListener('resize', resizeCvs);

  const setDrawMode = on => {
    cvs.classList.toggle('active', on);
    dBar.classList.toggle('open', on);
    document.getElementById('ddDraw').setAttribute('aria-pressed', on);
  };
  document.getElementById('ddDraw').addEventListener('click', () => setDrawMode(!cvs.classList.contains('active')));
  document.getElementById('ddExitDraw').addEventListener('click', () => setDrawMode(false));
  document.getElementById('ddClearCvs').addEventListener('click', () => ctx.clearRect(0, 0, cvs.width, cvs.height));
  dBar.addEventListener('click', e => {
    const d = e.target.closest('.dd-dot'); if (!d) return;
    drawCol = d.dataset.col; drawW = +d.dataset.w;
    dBar.querySelectorAll('.dd-dot').forEach(x => x.setAttribute('aria-pressed', x === d));
  });
  cvs.addEventListener('pointerdown', e => {
    drawing = true; cvs.setPointerCapture(e.pointerId);
    ctx.beginPath(); ctx.moveTo(e.clientX, e.clientY);
    ctx.strokeStyle = drawCol; ctx.lineWidth = drawW; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  });
  cvs.addEventListener('pointermove', e => { if (!drawing) return; ctx.lineTo(e.clientX, e.clientY); ctx.stroke(); });
  cvs.addEventListener('pointerup', () => { drawing = false; });
  addEventListener('keydown', e => { if (e.key === 'Escape') { setDrawMode(false); closePops(); } });

  updateMistakeBadge();
}

function updateMistakeBadge(){
  const cnt = getMistakes().length;
  const el = document.getElementById('ddMisCnt');
  if (!el) return;
  el.textContent = cnt;
  el.style.display = cnt ? 'inline-block' : 'none';
}

function renderMistakes(){
  const body = document.getElementById('ddMisBody');
  const list = getMistakes();
  if (!list.length) {
    body.innerHTML = `<p style="margin:6px 0;color:var(--soft);font-weight:700">🎉 Harika! Şu an kayıtlı yanlışın yok. Testlerde yanlış yaptığın sorular burada otomatik birikir.</p>`;
    return;
  }
  body.innerHTML = `<p style="margin:0 0 8px;font-size:13px;color:var(--soft);font-weight:700">${list.length} soru tekrar bekliyor. Kendini dene, öğrendikçe listeden çıkar!</p>`
    + list.map(m => `<div class="dd-mitem" data-mid="${m.id}">
        <small style="color:var(--soft);font-weight:800">${esc(m.unit)}</small>
        <b>${esc(m.q)}</b>
        <div class="dd-mans" style="display:none">✅ ${esc(m.a)}</div>
        <div class="dd-mact">
          <button type="button" class="dd-pill" data-show>👁️ Cevabı Gör</button>
          <button type="button" class="dd-pill primary" data-ok>✅ Öğrendim</button>
        </div>
      </div>`).join('')
    + `<div class="dd-row"><button type="button" class="dd-pill" id="ddClearMis">🗑️ Hepsini Temizle</button></div>`;
}

document.addEventListener('click', e => {
  if (e.target.id === 'ddClearMis') { saveMistakes([]); updateMistakeBadge(); renderMistakes(); return; }
  const item = e.target.closest('.dd-mitem');
  if (!item) return;
  if (e.target.closest('[data-show]')) {
    item.querySelector('.dd-mans').style.display = 'block';
    e.target.remove();
  }
  if (e.target.closest('[data-ok]')) {
    const id = +item.dataset.mid;
    saveMistakes(getMistakes().filter(x => x.id !== id));
    updateMistakeBadge();
    renderMistakes();
  }
});

/* ---------- 7. INIT & OBSERVER ---------- */
mountToolbar();
enhanceAudio();
renderHomeProgress();
const obs = new MutationObserver(() => enhanceAudio());
obs.observe(document.body, { childList: true, subtree: true });

/* Oyunlarda soru kendiliğinden geçmez; öğretmen açıklamasını bitirince basar */
function next(fbEl, go, last){
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'go dd-next';
  b.textContent = last ? 'Sonucu gör →' : 'Sonraki →';
  b.addEventListener('click', go, { once: true });
  fbEl.insertAdjacentElement('afterend', b);
  b.focus({ preventScroll: true });
}

window.DD = { speak, next };
})();
