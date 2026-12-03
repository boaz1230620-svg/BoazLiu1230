/* 中歐語言課程共用程式：入門／初級／中級各 8 堂、專題對話 10 堂，每堂 45 分鐘。
   詞彙 v：[外語, 中文, 轉寫, 中文近似音, 國際音標]；例句 s：[外語, 中文, 轉寫]；會話 d：[角色, 外語, 中文, 轉寫]
   例句與會話的音標、近似音由 ipa.js、approx.js 自動產生；x：補充表 {c 標題, h 表頭, r 列} */
(function(){
const CFG=window.CFG,LESSONS=window.LESSONS||[],LEVELS=CFG.levels,CNT=CFG.counts||[8,8,8,10],TOTAL=LESSONS.length;
const START=CNT.map((c,i)=>CNT.slice(0,i).reduce((a,b)=>a+b,0));
const lvOf=n=>{for(let i=CNT.length-1;i>=0;i--)if(n-1>=START[i])return i;return 0;};
const app=document.getElementById('app');
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let voice=null,rate=0.8;
function pickVoice(){if(!('speechSynthesis' in window))return;
  const all=speechSynthesis.getVoices(),re=new RegExp(CFG.vre,'i'),vs=all.filter(v=>re.test(v.lang));
  const pri=CFG.lang.slice(0,2);vs.sort((a,b)=>(b.lang.slice(0,2)===pri)-(a.lang.slice(0,2)===pri));
  voice=vs.find(v=>v.lang.slice(0,2)===pri&&/google/i.test(v.name))||vs[0]||null;}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice;}
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.style.display='block';clearTimeout(t._h);t._h=setTimeout(()=>t.style.display='none',3500);}
function speak(text){
  if(!('speechSynthesis' in window)){toast('這個瀏覽器不支援語音朗讀');return;}
  speechSynthesis.cancel();
  const t=text.replace(/[（(][^)）]*[)）]/g,' ').replace(/[「」『』…○]/g,' ').replace(/\s*[\/／]\s*/g,', ');
  const u=new SpeechSynthesisUtterance(t);u.lang=(voice&&voice.lang)||CFG.lang;u.rate=rate;if(voice)u.voice=voice;
  if(!voice)toast('找不到'+CFG.short+'語音，請在裝置語言設定中安裝'+(CFG.voiceHint||''));
  else if(voice.lang.slice(0,2)!==CFG.lang.slice(0,2))toast('裝置沒有'+CFG.short+'語音，暫用相近語言（'+voice.lang+'）朗讀');
  speechSynthesis.speak(u);}
document.querySelectorAll('.speed button').forEach(b=>b.onclick=()=>{rate=+b.dataset.r;document.querySelectorAll('.speed button').forEach(x=>x.classList.toggle('on',x===b));});
app.addEventListener('click',e=>{const v=e.target.closest('.ko');if(v)speak(v.dataset.say||v.textContent);});
const zy=t=>{const a=window.APPROX?window.APPROX(t,CFG.ap):'';return a?`<span class="zy">${esc(a)}</span>`:'';};
const ip=t=>{const a=window.IPA?window.IPA(t,CFG.ip):'';return a?`<span class="ip">${esc(a)}</span>`:'';};
const ko=(t,say,cls)=>`<span class="ko${cls?' '+cls:''}" data-say="${esc(say||t)}">${esc(t)}</span>`;
const sec=L=>L.tag=='召會生活';
function home(lv){
  let h=`<div class="tabs">${LEVELS.map((l,i)=>`<button class="tab${i==lv?' on':''}" onclick="go('#lv${i}')">${l[0]}</button>`).join('')}</div>`;
  if(lv==0)h+=`<h2>學習計畫總覽</h2><div class="plan">${LEVELS.map((l,i)=>`<div><b>${l[0]}</b>（第 ${START[i]+1}–${START[i]+CNT[i]} 堂）<br>${esc(l[1])}<br><span style="color:#555">→ ${esc(l[2])}</span></div>`).join('')}</div><div class="box" style="margin-bottom:24px">${CFG.plan}</div>`;
  h+=`<h2>${LEVELS[lv][0]}</h2><p style="color:#666">第 ${START[lv]+1}–${START[lv]+CNT[lv]} 堂：${esc(LEVELS[lv][1])}（目標：${esc(LEVELS[lv][2])}）</p>`;
  if(lv==0)h+=alphaTables();
  h+=`<div class="grid">`;
  for(let i=START[lv];i<START[lv]+CNT[lv];i++){const L=LESSONS[i];if(!L)continue;
    h+=`<div class="card${sec(L)?' sec':''}" onclick="go('#L${i+1}')"><div class="k">第 ${i+1} 堂${L.tag?'・'+L.tag:''}</div><div class="t">${esc(L.t)}</div><div class="d">${esc(L.g)}</div></div>`;}
  h+=`</div>`;app.innerHTML=h;window.scrollTo(0,0);}
function table(T){
  return `<h3>${esc(T.c)}</h3><div class="wrap"><table class="tbl"><thead><tr>${T.h.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${T.r.map(r=>`<tr>${r.map((x,j)=>`<td${(T.ic||[]).includes(j)?' class="ipa"':(T.rc||[]).includes(j)?' class="rom"':(T.pc||[]).includes(j)?' class="pr"':''}>${(T.k||[]).includes(j)&&x?ko(x,null,'sm'):esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${T.n?`<p style="color:#666;font-size:14px">${esc(T.n)}</p>`:''}`;}
function alphaTables(){return (window.ALPHA||[]).map(table).join('')+'<br>';}
function lesson(n){
  const L=LESSONS[n-1];if(!L)return home(0);const lv=lvOf(n);
  let h=`<p><a class="back" href="#lv${lv}">← ${LEVELS[lv][0]}課程列表</a></p>`;
  h+=`<h2>第 ${n} 堂　${esc(L.t)}</h2><div class="box"><b>學習目標：</b>${esc(L.g)}<br><b>時間：</b>45 分鐘　<b>程度：</b>${LEVELS[lv][0]}${L.tag?'（'+L.tag+'）':''}</div>`;
  h+=`<h3>時間分配</h3><div class="time">${CFG.time.map((t,i)=>`<div style="flex:${CFG.w[i]}">${t[0]} 分<br>${t[1]}</div>`).join('')}</div>`;
  const warm=L.w||(n==1?`介紹本課程：入門、初級、中級各 8 堂，專題對話 10 堂，共 ${TOTAL} 堂，每堂 45 分鐘。先聽老師用${CFG.short}打招呼，猜猜看是什麼意思。`:`複習第 ${n-1} 堂的詞彙卡片（看中文說${CFG.short}），抽 3 人用上一堂的句型口頭回答，檢查回家作業。`);
  h+=`<h3>一、暖身複習（5 分鐘）</h3><div class="box">${esc(warm)}${L.c?`<div class="note"><b>文化小知識：</b>${esc(L.c)}</div>`:''}</div>`;
  h+=`<h3>二、發音／句型重點（10 分鐘）</h3><div class="box"><ul>${L.f.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;
  if(L.x)h+=table(L.x);
  const rom=L.v.some(r=>r[2]);
  h+=`<h3>三、詞彙（10 分鐘）</h3><div class="wrap"><table class="tbl"><thead><tr><th>${CFG.short}</th><th>中文意思</th>${rom?'<th>拉丁轉寫</th>':''}<th>國際音標</th><th>中文近似音</th></tr></thead><tbody>${L.v.map(r=>`<tr><td>${ko(r[0])}</td><td>${esc(r[1])}</td>${rom?`<td class="rom">${esc(r[2]||'')}</td>`:''}<td class="ipa">${esc(r[4]||'')}</td><td class="pr">${esc(r[3]||'')}</td></tr>`).join('')}</tbody></table></div><p style="color:#666;font-size:14px">詞彙的音標為人工標注，ˈ 表示重音在後面那個音節；點外語就能聽發音。</p>`;
  h+=`<h3>四、例句（6 分鐘）</h3><div class="wrap"><table class="tbl"><thead><tr><th>${CFG.short}</th><th>中文</th></tr></thead><tbody>${L.s.map(r=>`<tr><td>${ko(r[0])}${r[2]?`<span class="sub">${esc(r[2])}</span>`:''}${ip(r[0])}${zy(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table></div>`;
  h+=`<h3>五、會話練習（9 分鐘）</h3><div class="wrap"><table class="tbl"><thead><tr><th>角色</th><th>${CFG.short}</th><th>中文</th></tr></thead><tbody>${L.d.map(r=>`<tr><td style="white-space:nowrap"><span class="spk">${esc(r[0])}</span></td><td>${ko(r[1])}${r[3]?`<span class="sub">${esc(r[3])}</span>`:''}${ip(r[1])}${zy(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table></div><p style="color:#666;font-size:14px">先聽兩遍、全體跟讀一遍，再兩人一組分角色對話；熟了以後換掉關鍵字（名字、地點、數字）再說一次。</p>`;
  h+=`<h3>六、練習與作業（5 分鐘）</h3><div class="box"><b>課堂練習</b><ul>${L.p.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><b>回家作業：</b>${esc(L.h)}</div>`;
  h+=`<div class="nav"><button class="btn" ${n==1?'disabled':''} onclick="go('#L${n-1}')">← 上一堂</button><button class="btn" ${n==TOTAL?'disabled':''} onclick="go('#L${n+1}')">下一堂 →</button></div>`;
  app.innerHTML=h;window.scrollTo(0,0);}
window.go=h=>{location.hash=h;};
function route(){const h=location.hash;let m;
  if((m=h.match(/^#L(\d+)$/)))lesson(+m[1]);else if((m=h.match(/^#lv(\d)$/)))home(+m[1]);else home(0);}
window.addEventListener('hashchange',route);route();
})();
