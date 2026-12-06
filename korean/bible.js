// 聖經書卷韓文：66 卷書名、縮寫、章數，與「○장 ○절」讀法產生器
// 書卷 [中文, 中文縮寫, 韓文, 韓文縮寫, 實際發音(同拼寫留空), 羅馬拼音, 章數, 名稱提示]
window.BIBLE_OT=[
["創世記","創","창세기","창","","chang-se-gi",50,"創世記"],
["出埃及記","出","출애굽기","출","[추래굽끼]","chu-rae-gup-kki",40,"出＋애굽(埃及)＋記"],
["利未記","利","레위기","레","","re-wi-gi",27,"레위(利未)＋記"],
["民數記","民","민수기","민","","min-su-gi",36,"民數記"],
["申命記","申","신명기","신","","sin-myeong-gi",34,"申命記"],
["約書亞記","書","여호수아","수","","yeo-ho-su-a",24,"音譯 Joshua（無「記」）"],
["士師記","士","사사기","삿","","sa-sa-gi",21,"士師記"],
["路得記","得","룻기","룻","[룯끼]","rut-kki",4,"룻(Ruth)＋記"],
["撒母耳記上","撒上","사무엘상","삼상","","sa-mu-el-sang",31,"사무엘(Samuel)＋上"],
["撒母耳記下","撒下","사무엘하","삼하","","sa-mu-el-ha",24,"사무엘(Samuel)＋下"],
["列王紀上","王上","열왕기상","왕상","[여랑기상]","yeo-rang-gi-sang",22,"列王紀上"],
["列王紀下","王下","열왕기하","왕하","[여랑기하]","yeo-rang-gi-ha",25,"列王紀下"],
["歷代志上","代上","역대상","대상","[역때상]","yeok-ttae-sang",29,"歷代上"],
["歷代志下","代下","역대하","대하","[역때하]","yeok-ttae-ha",36,"歷代下"],
["以斯拉記","拉","에스라","스","","e-seu-ra",10,"音譯 Ezra"],
["尼希米記","尼","느헤미야","느","","neu-he-mi-ya",13,"音譯 Nehemiah"],
["以斯帖記","斯","에스더","에","","e-seu-deo",10,"音譯 Esther"],
["約伯記","伯","욥기","욥","[욥끼]","yop-kki",42,"욥(Job)＋記"],
["詩篇","詩","시편","시","","si-pyeon",150,"詩篇"],
["箴言","箴","잠언","잠","[자먼]","ja-meon",31,"箴言"],
["傳道書","傳","전도서","전","","jeon-do-seo",12,"傳道書"],
["雅歌","歌","아가","아","","a-ga",8,"雅歌"],
["以賽亞書","賽","이사야","사","","i-sa-ya",66,"音譯 Isaiah"],
["耶利米書","耶","예레미야","렘","","ye-re-mi-ya",52,"音譯 Jeremiah"],
["耶利米哀歌","哀","예레미야애가","애","","ye-re-mi-ya-ae-ga",5,"예레미야＋哀歌"],
["以西結書","結","에스겔","겔","","e-seu-gel",48,"音譯 Ezekiel"],
["但以理書","但","다니엘","단","","da-ni-el",12,"音譯 Daniel"],
["何西阿書","何","호세아","호","","ho-se-a",14,"音譯 Hosea"],
["約珥書","珥","요엘","욜","","yo-el",3,"音譯 Joel"],
["阿摩司書","摩","아모스","암","","a-mo-seu",9,"音譯 Amos"],
["俄巴底亞書","俄","오바댜","옵","","o-ba-dya",1,"音譯 Obadiah"],
["約拿書","拿","요나","욘","","yo-na",4,"音譯 Jonah"],
["彌迦書","彌","미가","미","","mi-ga",7,"音譯 Micah"],
["那鴻書","鴻","나훔","나","","na-hum",3,"音譯 Nahum"],
["哈巴谷書","哈","하박국","합","[하박꾹]","ha-bak-kkuk",3,"音譯 Habakkuk"],
["西番雅書","番","스바냐","습","","seu-ba-nya",3,"音譯 Zephaniah"],
["哈該書","該","학개","학","[학깨]","hak-kkae",2,"音譯 Haggai"],
["撒迦利亞書","亞","스가랴","슥","","seu-ga-rya",14,"音譯 Zechariah"],
["瑪拉基書","瑪","말라기","말","","mal-la-gi",4,"音譯 Malachi"]];
window.BIBLE_NT=[
["馬太福音","太","마태복음","마","[마태보금]","ma-tae-bo-geum",28,"마태(馬太)＋福音"],
["馬可福音","可","마가복음","막","[마가보금]","ma-ga-bo-geum",16,"마가(Mark)＋福音"],
["路加福音","路","누가복음","눅","[누가보금]","nu-ga-bo-geum",24,"누가(Luke)＋福音"],
["約翰福音","約","요한복음","요","[요한보금]","yo-han-bo-geum",21,"요한(約翰)＋福音"],
["使徒行傳","徒","사도행전","행","","sa-do-haeng-jeon",28,"使徒行傳"],
["羅馬書","羅","로마서","롬","","ro-ma-seo",16,"로마(羅馬)＋書"],
["哥林多前書","林前","고린도전서","고전","","go-rin-do-jeon-seo",16,"고린도(哥林多)＋前書"],
["哥林多後書","林後","고린도후서","고후","","go-rin-do-hu-seo",13,"고린도(哥林多)＋後書"],
["加拉太書","加","갈라디아서","갈","","gal-la-di-a-seo",6,"갈라디아(加拉太)＋書"],
["以弗所書","弗","에베소서","엡","","e-be-so-seo",6,"에베소(以弗所)＋書"],
["腓立比書","腓","빌립보서","빌","[빌립뽀서]","bil-lip-ppo-seo",4,"빌립보(腓立比)＋書"],
["歌羅西書","西","골로새서","골","","gol-lo-sae-seo",4,"골로새(歌羅西)＋書"],
["帖撒羅尼迦前書","帖前","데살로니가전서","살전","","de-sal-lo-ni-ga-jeon-seo",5,"데살로니가＋前書"],
["帖撒羅尼迦後書","帖後","데살로니가후서","살후","","de-sal-lo-ni-ga-hu-seo",3,"데살로니가＋後書"],
["提摩太前書","提前","디모데전서","딤전","","di-mo-de-jeon-seo",6,"디모데(提摩太)＋前書"],
["提摩太後書","提後","디모데후서","딤후","","di-mo-de-hu-seo",4,"디모데(提摩太)＋後書"],
["提多書","多","디도서","딛","","di-do-seo",3,"디도(提多)＋書"],
["腓利門書","門","빌레몬서","몬","","bil-le-mon-seo",1,"빌레몬(腓利門)＋書"],
["希伯來書","來","히브리서","히","","hi-beu-ri-seo",13,"히브리(希伯來)＋書"],
["雅各書","雅","야고보서","약","","ya-go-bo-seo",5,"야고보(雅各)＋書"],
["彼得前書","彼前","베드로전서","벧전","","be-deu-ro-jeon-seo",5,"베드로(彼得)＋前書"],
["彼得後書","彼後","베드로후서","벧후","","be-deu-ro-hu-seo",3,"베드로(彼得)＋後書"],
["約翰一書","約壹","요한일서","요일","[요하닐써]","yo-ha-nil-sseo",5,"요한＋一書"],
["約翰二書","約貳","요한이서","요이","[요하니서]","yo-ha-ni-seo",1,"요한＋二書"],
["約翰三書","約參","요한삼서","요삼","","yo-han-sam-seo",1,"요한＋三書"],
["猶大書","猶","유다서","유","","yu-da-seo",1,"유다(猶大)＋書"],
["啟示錄","啟","요한계시록","계","[요한게시록]","yo-han-ge-si-rok",22,"요한＋啟示錄"]];
// 讀經聚會常用語 [韓文, 中文, 羅馬拼音]
window.BIBLE_PHRASES=[
["성경 몇 장 몇 절이에요?","是聖經第幾章第幾節？","seong-gyeong myeot jjang myeot jjeo-ri-e-yo?"],
["요한복음 3장 16절을 펴 주세요.","請翻到約翰福音三章十六節。","yo-han-bo-geum sam-jang sim-nyuk-jjeo-reul pyeo ju-se-yo"],
["1절부터 3절까지 같이 읽겠습니다.","我們一起讀一到三節。","il-jjeol-bu-teo sam-jeol-kka-ji ga-chi il-kket-sseum-ni-da"],
["16절 상반절을 보세요.","請看十六節上半節。","sim-nyuk-jjeol sang-ban-jeo-reul bo-se-yo"],
["하반절","下半節","ha-ban-jeol"],
["구약","舊約","gu-yak"],
["신약","新約","si-nyak"],
["장","章（漢字 章）","jang"],
["절","節（漢字 節）","jeol"],
["다 같이 기도로 읽어요.","大家一起禱讀。","da ga-chi gi-do-ro il-geo-yo"],
["오늘 아침 부흥 말씀은 어디예요?","今天晨興的經文在哪裡？","o-neul a-chim bu-heung mal-sseu-meun eo-di-ye-yo?"]];

(function(){
// ---- 韓文發音引擎（數字＋장/절） ----
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'.split(''),JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'.split(''),JONG=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const dec=ch=>{const c=ch.charCodeAt(0)-0xAC00;return[CHO[Math.floor(c/588)],JUNG[Math.floor(c%588/28)],JONG[c%28]];};
const com=([i,v,f])=>String.fromCharCode(0xAC00+CHO.indexOf(i)*588+JUNG.indexOf(v)*28+JONG.indexOf(f));
const TENSE={'ㄱ':'ㄲ','ㄷ':'ㄸ','ㅂ':'ㅃ','ㅅ':'ㅆ','ㅈ':'ㅉ'};
function pron(word){ // word: 連在一起的漢字數字＋장/절
  const s=[...word].map(dec);
  for(let k=1;k<s.length;k++){
    const p=s[k-1],c=s[k];
    if(p[2]&&c[0]==='ㅇ'&&c[1]==='ㅠ'){c[0]='ㄴ';}                 // ㄴ 添加：십육→십뉵
    if(p[2]&&c[0]==='ㅇ'){c[0]=p[2];p[2]='';continue;}             // 連音：십일→시빌
    if((p[2]==='ㅂ'||p[2]==='ㄱ')&&(c[0]==='ㄴ'||c[0]==='ㅁ')){p[2]=p[2]==='ㅂ'?'ㅁ':'ㅇ';} // 鼻音化：십뉵→심뉵
    if((p[2]==='ㅂ'||p[2]==='ㄱ')&&TENSE[c[0]])c[0]=TENSE[c[0]];   // 緊音化：십삼→십쌈
    else if(p[2]==='ㄹ'&&'ㄷㅅㅈ'.includes(c[0]))c[0]=TENSE[c[0]];  // ㄹ 後漢字詞緊音：일절→일쩔
  }
  return s.map(com).join('');
}
const RI={'ㄱ':'g','ㄲ':'kk','ㄴ':'n','ㄷ':'d','ㄸ':'tt','ㄹ':'r','ㅁ':'m','ㅂ':'b','ㅃ':'pp','ㅅ':'s','ㅆ':'ss','ㅇ':'','ㅈ':'j','ㅉ':'jj','ㅊ':'ch','ㅋ':'k','ㅌ':'t','ㅍ':'p','ㅎ':'h'};
const RV={'ㅏ':'a','ㅐ':'ae','ㅑ':'ya','ㅒ':'yae','ㅓ':'eo','ㅔ':'e','ㅕ':'yeo','ㅖ':'ye','ㅗ':'o','ㅘ':'wa','ㅙ':'wae','ㅚ':'oe','ㅛ':'yo','ㅜ':'u','ㅝ':'wo','ㅞ':'we','ㅟ':'wi','ㅠ':'yu','ㅡ':'eu','ㅢ':'ui','ㅣ':'i'};
const RF={'':'','ㄱ':'k','ㄴ':'n','ㄹ':'l','ㅁ':'m','ㅂ':'p','ㅇ':'ng'};
function rom(p){const s=[...p].map(dec);return s.map((x,k)=>{let i=RI[x[0]];if(x[0]==='ㄹ'&&k&&s[k-1][2]==='ㄹ')i='l';return i+RV[x[1]]+(RF[x[2]]??'');}).join('-');}
const D=['','일','이','삼','사','오','육','칠','팔','구'];
function sino(n){let h=Math.floor(n/100),t=Math.floor(n%100/10),o=n%10,s='';if(h)s+=(h>1?D[h]:'')+'백';if(t)s+=(t>1?D[t]:'')+'십';if(o)s+=D[o];return s;}
window.bibleNum=function(n,unit){const w=sino(n)+unit,p=pron(w);return{w,p,r:rom(p)};};

// ---- 頁面 ----
const ALL=()=>window.BIBLE_OT.map((b,i)=>({b,t:'舊約',i})).concat(window.BIBLE_NT.map((b,i)=>({b,t:'新約',i:i+39})));
let st={bk:42,ch:3,vs:16};
try{const x=JSON.parse(localStorage.getItem('ko-bible')||'null');if(x&&x.bk!=null)st=x;}catch(e){}
const saveSt=()=>{try{localStorage.setItem('ko-bible',JSON.stringify(st));}catch(e){}};
const PRE=[["約 3:16",42,3,16],["創 1:1",0,1,1],["詩 23:1",18,23,1],["羅 8:28",44,8,28],["弗 1:23",48,1,23],["約 15:5",42,15,5],["詩 119:105",18,119,105],["啟 22:20",65,22,20]];
window.bibleView=function(){
  const opt=(arr,t,off)=>`<optgroup label="${t}">${arr.map((b,i)=>`<option value="${i+off}">${b[0]}　${b[2]}</option>`).join('')}</optgroup>`;
  let h=tabs('bi')+`<h2>聖經書卷韓文</h2><p style="color:#666">新舊約 66 卷書名、韓文縮寫，以及「第幾章第幾節」的韓文說法。章、節都用漢字數字：<b>장</b>＝章、<b>절</b>＝節，例如 ${ko('요한복음 3장 16절')}。</p>`;
  h+=`<div class="bgen"><h3 style="margin-top:0">🔢 章節產生器</h3>
  <div class="bform"><label>書卷<select id="bBk">${opt(BIBLE_OT,'舊約 39 卷',0)}${opt(BIBLE_NT,'新約 27 卷',39)}</select></label>
  <label>章<input id="bCh" type="number" min="1" inputmode="numeric"></label><label>節<input id="bVs" type="number" min="1" max="176" inputmode="numeric"></label></div>
  <div class="bpre">${PRE.map(p=>`<button class="chip" data-pre="${p[1]},${p[2]},${p[3]}">${p[0]}</button>`).join('')}</div>
  <div id="bOut"></div></div>`;
  h+=`<h3>📐 章節數字讀法</h3><div class="box">章、節的數字一律用<b>漢字數字</b>（일 이 삼…），不用固有數字（하나 둘 셋）。唸的時候數字和 장/절 連在一起，會出現音變：<ul>
  <li><b>連音</b>：11 십일 →［시빌］、15 십오 →［시보］</li>
  <li><b>ㄴ 添加＋鼻音化</b>：16 십육 →［심뉵］、106 백육 →［뱅뉵］</li>
  <li><b>緊音化</b>：13 십삼 →［십쌈］、6장 육장 →［육짱］、10절 십절 →［십쩔］</li>
  <li><b>ㄹ 後緊音</b>：1절 일절 →［일쩔］、7장 칠장 →［칠짱］、70 칠십 →［칠씹］</li></ul>
  ${['1장','2장','3장','10장','11장','16장','20장','23장','100장','150장','1절','5절','6절','8절','12절','16절','28절','105절'].map(x=>{const n=parseInt(x),u=x.endsWith('장')?'장':'절',r=bibleNum(n,u);return `<span class="bnum">${x}　${ko(r.w)}<small>［${r.p}］${r.r}</small></span>`;}).join('')}</div>`;
  h+=`<h3>🗣️ 讀經時常用的話</h3><div class="wrap"><table class="tbl"><tbody>${BIBLE_PHRASES.map(r=>`<tr><td>${ko(r[0])}<span class="sub">${esc(r[2])}</span>${window.scanHTML?scanHTML(r[0]):''}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table></div>`;
  [['舊約 39 卷（구약）',BIBLE_OT,0],['新約 27 卷（신약）',BIBLE_NT,39]].forEach(([t,arr,off])=>{
    h+=`<h3>📖 ${t}</h3><div class="wrap"><table class="tbl btbl"><thead><tr><th>中文</th><th>韓文書名</th><th>縮寫</th><th>發音／拼音</th><th>名稱由來</th><th>章數</th></tr></thead><tbody>${arr.map((b,i)=>`<tr data-bk="${i+off}" title="點一下帶入章節產生器"><td><b>${b[0]}</b><span class="sub">${b[1]}</span></td><td>${ko(b[2])}</td><td>${ko(b[3])}</td><td class="pr">${b[4]?esc(b[4])+' ':''}<span class="rom">${b[5]}</span></td><td style="color:#8a4b14;font-size:14px">${esc(b[7])}</td><td style="text-align:right">${b[6]}</td></tr>`).join('')}</tbody></table></div>`;
  });
  h+=`<p class="hint">書名依韓文《개역개정》聖經常用譯名；召會使用的《회복역》書名相同。音譯名多半來自英文或希臘文發音，「복음（福音）、서（書）、전서/후서（前書/後書）、기（記）」是漢字詞。</p>`;
  app.innerHTML=h;
  const bk=document.getElementById('bBk'),ch=document.getElementById('bCh'),vs=document.getElementById('bVs');
  bk.value=st.bk;ch.value=st.ch;vs.value=st.vs;
  const upd=()=>{const all=ALL(),b=all[+bk.value].b;ch.max=b[6];let c=Math.min(Math.max(1,+ch.value||1),b[6]),v=Math.min(Math.max(1,+vs.value||1),176);
    st={bk:+bk.value,ch:c,vs:v};saveSt();
    const C=bibleNum(c,'장'),V=bibleNum(v,'절'),full=`${b[2]} ${c}장 ${v}절`,read=`${b[2]} ${C.w} ${V.w}`;
    document.getElementById('bOut').innerHTML=`<div class="bres"><div class="bbig">${ko(full,read)}</div>
    <div class="bline"><span>中文</span>${esc(b[0])} ${c} 章 ${v} 節（${esc(b[1])} ${c}:${v}）</div>
    <div class="bline"><span>怎麼唸</span><b class="kor">${esc(read)}</b></div>
    <div class="bline"><span>實際發音</span><b class="kor">［${esc(b[4]?b[4].replace(/[\[\]]/g,''):b[2])} ${esc(C.p)} ${esc(V.p)}］</b></div>
    <div class="bline"><span>羅馬拼音</span><span class="rom">${esc(b[5])} ${C.r} ${V.r}</span></div>
    <div class="bline"><span>縮寫</span>${ko(b[3]+' '+c+':'+v,read)}　<small style="color:#888">本書共 ${b[6]} 章</small></div></div>`;};
  [bk,ch,vs].forEach(x=>x.addEventListener('input',upd));
  document.querySelectorAll('[data-pre]').forEach(x=>x.onclick=()=>{const p=x.dataset.pre.split(',');bk.value=p[0];ch.value=p[1];vs.value=p[2];upd();});
  document.querySelectorAll('[data-bk]').forEach(r=>r.addEventListener('click',e=>{if(e.target.closest('.ko'))return;bk.value=r.dataset.bk;ch.value=1;vs.value=1;upd();document.querySelector('.bgen').scrollIntoView({behavior:'smooth'});}));
  upd();window.scrollTo(0,0);
};
})();
