/* Boaz禾場 語言課加強（對話圖、句子結構拆解、複習）
   用法：在語言頁 </body> 前加 <script src="../learn-plus/learn-plus.js" data-lang="en"></script>
   句子結構資料放在 grammar-<lang>.js，每天一點一點加。 */
(function(){
'use strict';
const me=document.currentScript;
const LANG=me.dataset.lang;
const BASE=me.src.replace(/learn-plus\.js[^/]*$/,'');
const C={
  en:{cls:'en',vz:1,vr:v=>v[2]?'/'+v[2]+'/':'',sr:-1,dr:-1},
  es:{cls:'es',vz:1,vr:v=>v[3]||'',sr:2,dr:-1},
  de:{cls:'de',vz:1,vr:v=>v[3]||'',sr:2,dr:-1},
  ja:{cls:'ja',vz:3,vr:v=>[v[1],v[2]].filter(Boolean).join(' · '),sr:3,dr:4},
  ko:{cls:'ko',vz:1,vr:v=>v[3]||'',sr:2,dr:3},
  th:{cls:'th',vz:1,vr:v=>[v[2],v[3]?v[3]+'調':''].filter(Boolean).join(' · '),sr:2,dr:3},
  vi:{cls:'vi',vz:1,vr:v=>v[2]||'',sr:-1,dr:-1}
}[LANG];
if(!C)return;
const PART=LANG==='ja'||LANG==='ko'?'助詞':'介系詞';
const ROLE={S:'主詞',V:'動詞',O:'受詞',C:'補語',AUX:'助動詞',NEG:'否定',M:'時間地點方式',Q:'疑問詞',P:PART,CJ:'連接詞',X:'語氣／其他'};

const lk=document.createElement('link');lk.rel='stylesheet';lk.href=BASE+'learn-plus.css';document.head.appendChild(lk);
window.LP_GRAMMAR=window.LP_GRAMMAR||{};
const gs=document.createElement('script');gs.src=BASE+'grammar-'+LANG+'.js';gs.onload=()=>run();document.head.appendChild(gs);

const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS=()=>{try{return LESSONS;}catch(e){return window.LESSONS||[];}};
const say=t=>{try{speak(t);}catch(e){}};
const sp=t=>`<span class="${C.cls} fx" data-say="${esc(t)}">${esc(t)}</span>`;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const today=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5);};

/* ---------- 複習紀錄（存在這台裝置的瀏覽器） ---------- */
const KEY='lp:'+LANG;
const load=()=>{try{return Object.assign({cards:{},days:[],seen:{}},JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){return {cards:{},days:[],seen:{}};}};
const save=s=>{try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}};
const INT=[0,1,3,7,14,30];
function rate(n,w,good){const s=load(),id=n+'|'+w,c=s.cards[id]||{b:0};
  c.b=good?Math.min(c.b+1,5):0;c.due=today()+INT[c.b];s.cards[id]=c;
  const t=today();if(s.days[s.days.length-1]!==t)s.days.push(t);if(s.days.length>400)s.days=s.days.slice(-400);save(s);}
function streak(s){let k=0,t=today();const d=new Set(s.days);if(!d.has(t))t--;while(d.has(t)){k++;t--;}return k;}
function markDay(){const s=load(),t=today();if(s.days[s.days.length-1]!==t){s.days.push(t);save(s);}}


/* ---------- 情境背景（各語言共用） ---------- */
const SC={
 classroom:'<rect width="600" height="130" fill="#EAF3E6"/><rect y="104" width="600" height="26" fill="#C9A77C"/><rect x="150" y="16" width="300" height="70" rx="6" fill="#2F5D46" stroke="#8B6B43" stroke-width="6"/><text x="200" y="62" font-size="30" fill="#e9f5ec" font-family="Comic Sans MS,cursive">A B C</text><text x="330" y="60" font-size="22" fill="#cfe9d8" font-family="Comic Sans MS,cursive">Hello!</text><circle cx="520" cy="38" r="18" fill="#fff" stroke="#555" stroke-width="3"/><path d="M520 38V27M520 38h8" stroke="#555" stroke-width="2.5"/><rect x="40" y="70" width="70" height="8" fill="#9C7A52"/><rect x="46" y="78" width="6" height="26" fill="#9C7A52"/><rect x="98" y="78" width="6" height="26" fill="#9C7A52"/><rect x="58" y="58" width="20" height="12" fill="#E36A5A"/>',
 park:'<rect width="600" height="130" fill="#DDF0FF"/><circle cx="530" cy="30" r="18" fill="#FFD54A"/><ellipse cx="120" cy="30" rx="34" ry="12" fill="#fff"/><ellipse cx="300" cy="22" rx="28" ry="10" fill="#fff"/><path d="M0 100Q150 70 300 96T600 92V130H0z" fill="#8CCB6A"/><rect y="112" width="600" height="18" fill="#7CB65B"/><rect x="58" y="60" width="8" height="40" fill="#8B5E3C"/><circle cx="62" cy="52" r="24" fill="#4E9E45"/><rect x="458" y="56" width="8" height="44" fill="#8B5E3C"/><circle cx="462" cy="48" r="26" fill="#5DAE4F"/><rect x="250" y="78" width="70" height="26" rx="6" fill="#F2B233"/><rect x="258" y="84" width="14" height="10" fill="#cfe8ff"/><rect x="278" y="84" width="14" height="10" fill="#cfe8ff"/><circle cx="264" cy="106" r="6" fill="#333"/><circle cx="306" cy="106" r="6" fill="#333"/>',
 home:'<rect width="600" height="130" fill="#FFF3E2"/><rect y="106" width="600" height="24" fill="#D9B48C"/><rect x="250" y="14" width="100" height="62" fill="#CDE8FA" stroke="#fff" stroke-width="6"/><path d="M300 14v62M250 45h100" stroke="#fff" stroke-width="4"/><path d="M238 10h20v74h-20zM342 10h20v74h-20z" fill="#E8907A"/><rect x="40" y="76" width="120" height="30" rx="10" fill="#7A9CC6"/><rect x="40" y="62" width="120" height="20" rx="8" fill="#8FB0D8"/><rect x="500" y="40" width="4" height="66" fill="#777"/><path d="M486 40h32l-8-22h-16z" fill="#F6D67A"/><rect x="420" y="88" width="20" height="18" fill="#B5734A"/><circle cx="430" cy="78" r="13" fill="#5DAE4F"/>',
 shop:'<rect width="600" height="130" fill="#F2ECF8"/><rect y="108" width="600" height="22" fill="#CDBBA0"/><rect x="30" y="18" width="170" height="6" fill="#A98B6A"/><rect x="30" y="52" width="170" height="6" fill="#A98B6A"/><rect x="40" y="2" width="20" height="16" fill="#E36A5A"/><rect x="66" y="6" width="22" height="12" fill="#5B9BD5"/><rect x="96" y="0" width="18" height="18" fill="#F2B233"/><rect x="40" y="36" width="24" height="16" fill="#6BBF8A"/><rect x="72" y="32" width="18" height="20" fill="#B07CD8"/><rect x="100" y="38" width="26" height="14" fill="#E36A5A"/><path d="M400 20h160" stroke="#888" stroke-width="3"/><path d="M420 20l-12 12h10v30h24V32h10l-12-12z" fill="#5B9BD5"/><path d="M480 20l-12 12h10v30h24V32h10l-12-12z" fill="#ddd"/><path d="M540 20l-12 12h10v30h24V32h10l-12-12z" fill="#999"/><rect x="230" y="74" width="140" height="34" fill="#B98B5E"/><rect x="250" y="62" width="30" height="12" fill="#444"/>',
 cafe:'<rect width="600" height="130" fill="#FBEEE2"/><rect y="106" width="600" height="24" fill="#B58863"/><rect x="230" y="12" width="140" height="56" rx="6" fill="#3F3A36"/><text x="250" y="34" font-size="14" fill="#fff">MENU</text><path d="M250 44h100M250 56h80" stroke="#ddd" stroke-width="3"/><path d="M90 0v24M510 0v24" stroke="#555" stroke-width="2"/><path d="M76 24h28l-6 12H82zM496 24h28l-6 12h-16z" fill="#F2B233"/><rect x="40" y="78" width="520" height="10" fill="#8B5E3C"/><rect x="120" y="64" width="16" height="14" rx="3" fill="#fff" stroke="#8B5E3C" stroke-width="2"/><rect x="460" y="64" width="16" height="14" rx="3" fill="#fff" stroke="#8B5E3C" stroke-width="2"/>',
 street:'<rect width="600" height="130" fill="#E3EEF9"/><rect x="20" y="30" width="90" height="80" fill="#C8D3E0"/><rect x="120" y="10" width="70" height="100" fill="#B4C3D6"/><rect x="420" y="24" width="80" height="86" fill="#C8D3E0"/><rect x="510" y="44" width="70" height="66" fill="#D6C2B0"/><g fill="#fff"><rect x="34" y="44" width="14" height="12"/><rect x="66" y="44" width="14" height="12"/><rect x="134" y="24" width="14" height="12"/><rect x="160" y="24" width="14" height="12"/><rect x="134" y="52" width="14" height="12"/><rect x="160" y="52" width="14" height="12"/><rect x="436" y="40" width="14" height="12"/><rect x="470" y="40" width="14" height="12"/></g><rect y="110" width="600" height="20" fill="#9AA4AE"/><path d="M0 120h600" stroke="#fff" stroke-width="2" stroke-dasharray="18 14"/><rect x="300" y="50" width="6" height="60" fill="#666"/><rect x="284" y="40" width="38" height="18" rx="4" fill="#2E9E5B"/>',
 bedroom:'<rect width="600" height="130" fill="#E8ECF8"/><rect y="108" width="600" height="22" fill="#C9B79C"/><rect x="250" y="14" width="100" height="58" fill="#FFE1B0" stroke="#fff" stroke-width="6"/><circle cx="300" cy="62" r="16" fill="#FFB347"/><path d="M300 14v58" stroke="#fff" stroke-width="4"/><rect x="40" y="70" width="150" height="38" rx="6" fill="#8FA7D8"/><rect x="40" y="58" width="40" height="20" rx="8" fill="#fff"/><rect x="36" y="48" width="8" height="60" fill="#8B6B43"/><rect x="470" y="80" width="50" height="28" fill="#B5734A"/><circle cx="495" cy="68" r="12" fill="#fff" stroke="#E36A5A" stroke-width="3"/><path d="M495 68v-7M495 68h5" stroke="#333" stroke-width="2"/>'
};
const sceneSVG=k=>SC[k]?`<svg class="lp-bg" viewBox="0 0 600 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${SC[k]}</svg>`:'';

/* ---------- 對話圖 ---------- */
const PAL=[['#F2C9A0','#3b2a20','#2F7BD9'],['#E8B48A','#1a1a1a','#E0782F'],['#F5D3B3','#7a4a22','#2E9E5B'],['#D9A27A','#333','#8E5BD9'],['#F0C8A8','#a0522d','#D63F8C']];
function person(i){const [sk,hr,sh]=PAL[i%PAL.length];
  return `<svg viewBox="0 0 54 64" aria-hidden="true"><path d="M7 64c0-14 9-22 20-22s20 8 20 22z" fill="${sh}"/><circle cx="27" cy="25" r="14" fill="${sk}"/><path d="M12 24c0-11 6-17 15-17s15 6 15 17c-3-6-8-8-15-8s-12 2-15 8z" fill="${hr}"/><circle cx="22" cy="26" r="1.7" fill="#333"/><circle cx="32" cy="26" r="1.7" fill="#333"/><path d="M23 32q4 3 8 0" stroke="#a0522d" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>`;}
function chatHTML(L,n){
  const roles=[...new Set(L.d.map(r=>r[0]))],sk=(window.LP_SCENES||{})[n];
  let h=`<div class="lp-chat"><div class="lp-scene${sk?' has':''}">${sceneSVG(sk)}<div class="lp-cast">${roles.map((r,i)=>`<div class="lp-who" data-role="${esc(r)}">${person(i)}<span>${esc(r)}</span></div>`).join('')}</div><div class="lp-ttl">💬 ${esc(L.t)}<br>點人物＝我來演他</div></div>`;
  L.d.forEach(r=>{const i=roles.indexOf(r[0]),rd=C.dr>=0?(r[C.dr]||''):'';
    h+=`<div class="lp-row${i%2?' r':''}" data-role="${esc(r[0])}"><div class="av">${person(i)}</div><div class="lp-b"><div class="nm">${esc(r[0])}</div>${sp(r[1])}${rd?`<span class="rd">${esc(rd)}</span>`:''}<span class="zh">${esc(r[2])}</span><span class="ask">👀 想好了，點我看答案</span></div></div>`;});
  h+=`</div>`;
  return {roles,html:h};
}
function chatBar(roles){
  return `<div class="lp-bar"><button class="lp-btn lp-play">▶ 依序朗讀</button><button class="lp-btn lp-zh on">顯示中文</button><span>角色扮演：</span>${roles.map(r=>`<button class="lp-btn lp-me" data-role="${esc(r)}">我演 ${esc(r)}</button>`).join('')}</div><p class="lp-tip">先聽一遍跟讀，再選「我演」：你的台詞只留中文提示，先自己說出口，再點開看答案。</p>`;
}
let playing=null;
function playSeq(box,btn){
  if(playing){playing.stop=true;playing=null;btn.textContent='▶ 依序朗讀';btn.classList.remove('on');return;}
  const rows=[...box.querySelectorAll('.lp-row')],st={stop:false};playing=st;btn.textContent='■ 停止';btn.classList.add('on');
  let i=0;
  const next=()=>{rows.forEach(r=>r.querySelector('.lp-b').style.outline='');
    if(st.stop||i>=rows.length||!document.body.contains(box)){if(playing===st){playing=null;btn.textContent='▶ 依序朗讀';btn.classList.remove('on');}return;}
    const r=rows[i++],t=r.querySelector('.fx').dataset.say;r.querySelector('.lp-b').style.outline='3px solid #FFD54A';r.scrollIntoView({block:'nearest',behavior:'smooth'});
    say(t);const t0=Date.now();
    const wait=()=>{if(st.stop)return next();const ss=window.speechSynthesis;
      if(Date.now()-t0<500||(ss&&(ss.speaking||ss.pending)))return setTimeout(wait,200);
      if(!ss&&Date.now()-t0<1500+t.length*90)return setTimeout(wait,200);
      setTimeout(next,450);};
    setTimeout(wait,300);};
  next();
}
function setupChat(app,L,n){
  const hd=[...app.querySelectorAll('h3')].find(h=>/對話/.test(h.textContent));
  const ex=app.querySelector('.lp-chat');
  if(ex){const sc=ex.querySelector('.lp-scene'),sk=(window.LP_SCENES||{})[n];if(sc&&sk&&!sc.classList.contains('has')){sc.classList.add('has');sc.insertAdjacentHTML('afterbegin',sceneSVG(sk));}return hd;}
  if(!hd||!L.d||!L.d.length)return hd;
  let wrap=hd.nextElementSibling;while(wrap&&!wrap.classList.contains('wrap')&&wrap.tagName!=='H3')wrap=wrap.nextElementSibling;
  const {roles,html}=chatHTML(L,n);
  const holder=document.createElement('div');holder.innerHTML=chatBar(roles)+html;
  const box=holder.querySelector('.lp-chat');
  hd.after(...holder.childNodes);
  if(wrap&&wrap.classList.contains('wrap')){const det=document.createElement('details');det.className='lp-tbl';det.innerHTML='<summary>看表格版</summary>';box.after(det);det.appendChild(wrap);}
  let meRole=null;
  const setMe=r=>{meRole=meRole===r?null:r;
    app.querySelectorAll('.lp-me').forEach(b=>b.classList.toggle('on',b.dataset.role===meRole));
    box.querySelectorAll('.lp-who').forEach(b=>b.classList.toggle('me',b.dataset.role===meRole));
    box.querySelectorAll('.lp-row').forEach(rw=>rw.querySelector('.lp-b').classList.toggle('mask',rw.dataset.role===meRole));};
  app.querySelectorAll('.lp-me').forEach(b=>b.onclick=()=>setMe(b.dataset.role));
  box.querySelectorAll('.lp-who').forEach(b=>b.onclick=()=>setMe(b.dataset.role));
  box.querySelectorAll('.ask').forEach(a=>a.onclick=e=>{e.stopPropagation();const b=a.closest('.lp-b');b.classList.remove('mask');say(b.querySelector('.fx').dataset.say);});
  const zb=app.querySelector('.lp-zh');zb.onclick=()=>{const on=!zb.classList.contains('on');zb.classList.toggle('on',on);app.classList.toggle('hidezh',!on);};
  const pb=app.querySelector('.lp-play');pb.onclick=()=>playSeq(box,pb);
  return hd;
}

/* ---------- 句子結構拆解 ---------- */
function parseG(g){return String(g.c).split(' / ').map(x=>{const k=x.lastIndexOf('=');return [x.slice(0,k).trim(),x.slice(k+1).trim()];});}
function gramHTML(items){
  const used=new Set();items.forEach(it=>parseG(it.g).forEach(p=>used.add(p[1])));
  let h=`<div class="lp-key">${Object.keys(ROLE).filter(k=>used.has(k)).map(k=>`<span class="r-${k}">${ROLE[k]}</span>`).join('')}</div><div class="lp-gs">`;
  items.forEach(it=>{const ch=parseG(it.g);
    h+=`<div class="lp-g">${it.g.e?`<span class="lp-em">${esc(it.g.e)}</span>`:''}${sp(it.s)}<div class="lp-gz">${esc(it.z)}</div><div class="lp-chunks" style="margin-top:8px">${ch.map(p=>`<span class="lp-ch r-${esc(p[1])}" data-say="${esc(p[0])}"><span class="w">${esc(p[0])}</span><span class="t">${ROLE[p[1]]||esc(p[1])}</span></span>`).join('')}</div>`;
    h+=`<div class="lp-pat">句型：<b>${ch.map(p=>ROLE[p[1]]||p[1]).join(' ＋ ')}</b></div>${it.g.n?`<div class="lp-gn">💡 ${esc(it.g.n)}</div>`:''}</div>`;});
  return h+`</div>`;
}
function setupGrammar(app,L,hd){
  if(app.querySelector('.lp-gwrap'))return;
  const G=window.LP_GRAMMAR,items=[],seen=new Set();
  (L.s||[]).forEach(r=>{if(G[r[0]]&&!seen.has(r[0])){seen.add(r[0]);items.push({s:r[0],z:r[1],g:G[r[0]]});}});
  (L.d||[]).forEach(r=>{if(G[r[1]]&&!seen.has(r[1])){seen.add(r[1]);items.push({s:r[1],z:r[2],g:G[r[1]]});}});
  if(!items.length)return;
  const w=document.createElement('div');w.className='lp-gwrap';
  w.innerHTML=`<h3>🧩 句子結構拆解</h3><p class="lp-tip">每個顏色是一個句子成分，點色塊可以聽那一段。先看懂骨架，再換掉單字造自己的句子。</p>`+gramHTML(items);
  if(hd)hd.before(w);else{const nav=app.querySelector('.nav');nav?nav.before(w):app.appendChild(w);}
  w.querySelectorAll('.lp-ch').forEach(c=>c.onclick=()=>say(c.dataset.say));
}

/* ---------- 複習 ---------- */
function flash(el,items,done){ // items:[{n,w,r,z}]
  let q=shuf(items),i=0,known=0,total=items.length;const again=[];
  const show=()=>{
    if(i>=q.length){if(again.length){q=again.splice(0);i=0;}else return done(known,total);}
    const it=q[i];
    el.innerHTML=`<div class="lp-card"><div class="big">${esc(it.w)}</div><div class="hint">想一想意思，再點卡片翻面</div></div><div class="lp-acts"><button class="lp-btn lp-say">🔊 聽發音</button></div><div class="lp-prog"><i style="width:${Math.round(known/total*100)}%"></i></div><div class="lp-cnt">記住 ${known} / ${total}</div>`;
    const card=el.querySelector('.lp-card');el.querySelector('.lp-say').onclick=()=>say(it.w);
    card.onclick=()=>{say(it.w);card.innerHTML=`<div class="big">${esc(it.w)}</div>${it.r?`<div class="sm">${esc(it.r)}</div>`:''}<div class="zh">${esc(it.z)}</div>`;
      el.querySelector('.lp-acts').innerHTML=`<button class="lp-btn lp-no">😅 還不熟</button><button class="lp-btn lp-ok">😊 記住了</button>`;
      el.querySelector('.lp-no').onclick=()=>{rate(it.n,it.w,false);again.push(it);i++;show();};
      el.querySelector('.lp-ok').onclick=()=>{rate(it.n,it.w,true);known++;i++;show();};};
  };show();
}
function quiz(el,pool,done){ // pool:[{w,z}]
  const qs=shuf(pool).slice(0,Math.min(6,pool.length));let i=0,ok=0;
  const show=()=>{if(i>=qs.length)return done(ok,qs.length);const it=qs[i];
    const wrong=shuf(pool.filter(p=>p.z!==it.z)).slice(0,3).map(p=>p.z);
    const opts=shuf([it.z,...new Set(wrong)]);
    el.innerHTML=`<div class="lp-q">第 ${i+1} / ${qs.length} 題：聽聽看，是什麼意思？<br><button class="lp-btn lp-say" style="margin-top:8px">🔊 再聽一次</button></div><div class="lp-opts">${opts.map(o=>`<button class="lp-opt">${esc(o)}</button>`).join('')}</div><div class="lp-cnt" style="margin-top:10px"></div>`;
    el.querySelector('.lp-say').onclick=()=>say(it.w);say(it.w);
    el.querySelectorAll('.lp-opt').forEach(b=>b.onclick=()=>{const right=b.textContent===it.z;if(right)ok++;
      el.querySelectorAll('.lp-opt').forEach(x=>{x.disabled=true;if(x.textContent===it.z)x.classList.add('ok');});if(!right)b.classList.add('no');
      el.querySelector('.lp-cnt').innerHTML=`${right?'答對了！':'正確答案已標出來。'}　${sp(it.w)}　<button class="lp-btn lp-nx">下一題 →</button>`;
      el.querySelector('.lp-nx').onclick=()=>{i++;show();};});};show();
}
const toks=s=>s.trim().split(/\s+/);
function order(el,pool,done){ // pool:[{w,z}]
  const qs=shuf(pool).slice(0,Math.min(5,pool.length));let i=0,ok=0;
  const show=()=>{if(i>=qs.length)return done(ok,qs.length);const it=qs[i],tk=toks(it.w);let pick=[];
    let mix=shuf(tk.map((t,k)=>({t,k})));if(mix.every((m,k)=>m.k===k))mix.reverse();
    el.innerHTML=`<div class="lp-q">第 ${i+1} / ${qs.length} 題：把字排成這句話<br><b>${esc(it.z)}</b></div><div class="lp-ans"></div><div style="text-align:center">${mix.map(m=>`<span class="lp-tok" data-k="${m.k}">${esc(m.t)}</span>`).join('')}</div><div class="lp-acts"><button class="lp-btn lp-rs">重來</button><button class="lp-btn lp-ck">檢查</button></div>`;
    const ans=el.querySelector('.lp-ans');
    const draw=()=>{ans.innerHTML=pick.map(m=>`<span class="lp-tok">${esc(m.t)}</span>`).join('');};
    el.querySelectorAll('.lp-tok[data-k]').forEach(b=>b.onclick=()=>{pick.push({t:b.textContent});b.classList.add('used');draw();});
    el.querySelector('.lp-rs').onclick=()=>{pick=[];el.querySelectorAll('.lp-tok.used').forEach(b=>b.classList.remove('used'));ans.className='lp-ans';draw();};
    el.querySelector('.lp-ck').onclick=()=>{const right=pick.map(m=>m.t).join(' ')===tk.join(' ');ans.className='lp-ans '+(right?'ok':'no');
      if(right)ok++;say(it.w);
      el.querySelector('.lp-acts').innerHTML=`<div style="width:100%;text-align:center">${right?'排對了！':'正確順序：'} ${sp(it.w)}</div><button class="lp-btn lp-nx">下一題 →</button>`;
      el.querySelector('.lp-nx').onclick=()=>{i++;show();};};};show();
}
function cheer(ok,total,what){const r=total?ok/total:0,s=load();markDay();const k=streak(load());
  const msg=r>=.9?'太棒了，這一課你已經很熟！':r>=.6?'很好，再複習一次就穩了。':'每多練一次就更熟，明天再來一次會進步很多。';
  return `<div class="lp-done">${what} ${ok} / ${total}<br>${msg}<br><span style="font-size:15px;color:#777">已連續學習 ${k||1} 天 · 這台裝置會記住進度，到期的單字會出現在課程首頁的「今日複習」。</span></div>`;}
function setupReview(app,L,n){
  if(app.querySelector('.lp-rvwrap'))return;
  const vocab=(L.v||[]).filter(v=>v[0]&&v[C.vz]).map(v=>({n,w:v[0],r:C.vr(v),z:v[C.vz]}));
  const sents=[...(L.s||[]).map(r=>({w:r[0],z:r[1]})),...(L.d||[]).map(r=>({w:r[1],z:r[2]}))].filter(x=>x.w&&x.z);
  const listen=vocab.length>=4?vocab:sents;
  const ord=LANG==='th'?[]:sents.filter(x=>{const k=toks(x.w).length;return k>=3&&k<=10;});
  if(!vocab.length&&!sents.length)return;
  const s=load(),mastered=vocab.filter(v=>(s.cards[n+'|'+v.w]||{}).b>=2).length;
  const w=document.createElement('div');w.className='lp-rvwrap';
  w.innerHTML=`<h3>🔁 本課複習</h3><div class="lp-rv"><div class="lp-tabs">${vocab.length?'<button class="lp-btn" data-m="f">🃏 單字卡</button>':''}${listen.length>=4?'<button class="lp-btn" data-m="q">👂 聽音選意思</button>':''}${ord.length?'<button class="lp-btn" data-m="o">🧱 句子重組</button>':''}</div><div class="lp-stage"><p class="lp-tip" style="margin:0">上完課馬上複習一次，記得最牢。${vocab.length?`本課單字已掌握 <b>${mastered} / ${vocab.length}</b>。`:''}選一種方式開始：單字卡練記憶，聽音練耳朵，句子重組練語序。</p></div></div>`;
  const nav=app.querySelector('.nav');nav?nav.before(w):app.appendChild(w);
  const st=w.querySelector('.lp-stage');
  w.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{w.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x===b));
    const m=b.dataset.m;
    if(m==='f')flash(st,vocab,(k,t)=>{st.innerHTML=cheer(k,t,'第一輪就記住');});
    if(m==='q')quiz(st,listen,(k,t)=>{st.innerHTML=cheer(k,t,'答對');});
    if(m==='o')order(st,ord,(k,t)=>{st.innerHTML=cheer(k,t,'排對');});});
}

/* ---------- 課程首頁：今日複習 ---------- */
function dueCards(){const s=load(),L=LS(),t=today(),out=[];
  for(const id in s.cards){const c=s.cards[id];if((c.due||0)>t)continue;const k=id.indexOf('|'),n=+id.slice(0,k),w=id.slice(k+1),l=L[n-1];if(!l||!l.v)continue;
    const v=l.v.find(x=>x[0]===w);if(v)out.push({n,w,r:C.vr(v),z:v[C.vz]});}
  return out;}
function setupHome(app){
  if(app.querySelector('.lp-home'))return;
  const s=load(),due=dueCards(),mast=Object.values(s.cards).filter(c=>c.b>=3).length,k=streak(s),seen=Object.keys(s.seen).length;
  const w=document.createElement('div');w.className='lp-home';
  w.innerHTML=`<div><div style="font-size:18px;font-weight:700;margin-bottom:6px">🔁 今日複習</div><div class="st"><div><b>${due.length}</b>到期單字</div><div><b>${mast}</b>已掌握</div><div><b>${k}</b>連續天數</div><div><b>${seen}</b>上過的課</div></div></div>${due.length?'<button class="lp-btn on" style="font-size:16px;padding:8px 20px">開始複習</button>':`<div class="lp-tip" style="max-width:340px;margin:0">${Object.keys(s.cards).length?'今天的複習都完成了，做得好！':'在任何一課最下面用「單字卡」練過的單字，會依記憶曲線自動排到這裡複習。'}</div>`}`;
  const tabs=app.querySelector('.tabs');tabs?tabs.after(w):app.prepend(w);
  const b=w.querySelector('button');if(b)b.onclick=()=>{const m=document.createElement('div');m.className='lp-modal lp';m.style.setProperty('--lp',getComputedStyle(app).getPropertyValue('--lp'));
    m.innerHTML='<div><button class="lp-x" aria-label="關閉">×</button><h3 style="margin-top:0">今日複習</h3><div class="lp-stage"></div></div>';document.body.appendChild(m);
    const close=()=>{m.remove();w.remove();setupHome(app);};m.querySelector('.lp-x').onclick=close;m.onclick=e=>{if(e.target===m)close();};
    flash(m.querySelector('.lp-stage'),due,(kk,t)=>{m.querySelector('.lp-stage').innerHTML=cheer(kk,t,'第一輪就記住')+'<div class="lp-acts"><button class="lp-btn on lp-cl">完成</button></div>';m.querySelector('.lp-cl').onclick=close;});};
}

/* ---------- 掛上頁面 ---------- */
function run(){
  const app=document.getElementById('app');if(!app)return;
  app.classList.add('lp');
  const hdr=document.querySelector('header');
  if(hdr){const c=getComputedStyle(hdr).borderBottomColor;if(c&&c!=='rgba(0, 0, 0, 0)')app.style.setProperty('--lp',c);}
  const m=location.hash.match(/^#L(\d+)$/);
  if(m){const n=+m[1],L=LS()[n-1];if(!L)return;
    const s=load();if(!s.seen[n]){s.seen[n]=1;save(s);}
    const hd=setupChat(app,L,n);setupGrammar(app,L,hd);setupReview(app,L,n);}
  else if(app.querySelector('.tabs'))setupHome(app);
}
window.addEventListener('hashchange',()=>{if(playing){playing.stop=true;playing=null;}setTimeout(run,0);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
