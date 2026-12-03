/* 外語句子 → 國際音標（寬式，規則自動產生，只供跟讀參考；詞彙表的音標為人工標注並含重音） */
(function(){
var VOW='aeiouyɛɔɤəɨɒøɐɪʊ';
function tok(s,map){ // 最長匹配
  var keys=Object.keys(map).sort(function(a,b){return b.length-a.length;}),out='',i=0;
  while(i<s.length){var hit=false;
    for(var k=0;k<keys.length;k++){var g=keys[k];if(s.substr(i,g.length)===g){out+=map[g];i+=g.length;hit=true;break;}}
    if(!hit){out+=s[i];i++;}}
  return out;}
function words(s,f){return s.replace(/[^\s,.;:!?¿¡"„“”«»()\-–—…]+/g,f);}
var DEV={'b':'p','d':'t','ɡ':'k','v':'f','z':'s','ʒ':'ʃ','ʐ':'ʂ','ʑ':'ɕ','d͡z':'t͡s','d͡ʒ':'t͡ʃ','d͡ʑ':'t͡ɕ','d͡ʐ':'t͡ʂ','ɣ':'x'};
function devoice(w){return w.replace(/(d͡[zʒʑʐ]|[bdɡvzʒʐʑɣ])$/,function(c){return DEV[c]||c;});}
function nuclei(w){var r=[],re=new RegExp('['+VOW+']','g'),m;while((m=re.exec(w)))r.push(m.index);
  // 合併相鄰母音字元（長音、鼻化、雙母音）
  return r.filter(function(p,i){return i===0||p!==r[i-1]+1;});}
function stress(w,which){ // which: 0 首音節, -2 倒數第二, -3 倒數第三
  var n=nuclei(w);if(n.length<2)return w;
  var idx=which===0?0:Math.max(0,n.length+which);var p=n[idx];if(idx===0)return 'ˈ'+w;
  // 音節首：母音前的最後一個子音（含 t͡s 連字、ʲ）
  var prev=n[idx-1],q=p-1;if(q>prev&&w[q]==='ʲ')q--;if(q-1>prev&&w[q-1]==='͡')q-=2;if(q<=prev||/[ːˈ]/.test(w[q]))q=p;
  else if(/[rlwjʋɫ]/.test(w[q])&&q-1>prev&&/[pbtdkɡfvszxʃʒʂʐɕʑ]/.test(w[q-1]))q--;
  return w.slice(0,q)+'ˈ'+w.slice(q);}
var I={};
// 保加利亞語
I.bg=function(s){s=s.toLowerCase();
  s=s.replace(/([бвгдзклмнпрстфхцчшщжй])ьо/g,'$1ʲo').replace(/([бвгдзклмнпрстфхцчшщж])([юя])/g,function(m,c,v){return c+(v==='ю'?'ʲu':'ʲa');});
  return words(s,function(w){w=tok(w,{'дж':'d͡ʒ','дз':'d͡z','а':'a','б':'b','в':'v','г':'ɡ','д':'d','е':'ɛ','ж':'ʒ','з':'z','и':'i','й':'j','к':'k','л':'l','м':'m','н':'n','о':'ɔ','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'x','ц':'t͡s','ч':'t͡ʃ','ш':'ʃ','щ':'ʃt','ъ':'ɤ','ь':'ʲ','ю':'ju','я':'ja','ʲo':'ʲɔ'});
    w=w.replace(/[bdɡvzʒ](?=[ptkfsʃx])/g,function(c){return DEV[c];});return devoice(w);});};
// 馬其頓語（重音在倒數第三音節）
I.mk=function(s){s=s.toLowerCase();
  return words(s,function(w){w=tok(w,{'а':'a','б':'b','в':'v','г':'ɡ','д':'d','ѓ':'ɟ','е':'ɛ','ж':'ʒ','з':'z','ѕ':'d͡z','и':'i','ј':'j','к':'k','л':'ɫ','љ':'ʎ','м':'m','н':'n','њ':'ɲ','о':'ɔ','п':'p','р':'r','с':'s','т':'t','ќ':'c','у':'u','ф':'f','х':'x','ц':'t͡s','ч':'t͡ʃ','џ':'d͡ʒ','ш':'ʃ','ѐ':'ɛ','ѝ':'i'});
    w=w.replace(/ɫ(?=[ɛi])/g,'l');w=devoice(w);return stress(w,-3);});};
// 塞爾維亞–克羅埃西亞–波士尼亞–蒙特內哥羅語（拉丁字母；西里爾字母先轉寫）
var SRC={'а':'a','б':'b','в':'v','г':'g','д':'d','ђ':'đ','е':'e','ж':'ž','з':'z','и':'i','ј':'j','к':'k','л':'l','љ':'lj','м':'m','н':'n','њ':'nj','о':'o','п':'p','р':'r','с':'s','т':'t','ћ':'ć','у':'u','ф':'f','х':'h','ц':'c','ч':'č','џ':'dž','ш':'š'};
var SH={'a':'a','b':'b','c':'t͡s','č':'t͡ʃ','ć':'t͡ɕ','d':'d','dž':'d͡ʒ','đ':'d͡ʑ','e':'e','f':'f','g':'ɡ','h':'x','i':'i','j':'j','k':'k','l':'l','lj':'ʎ','m':'m','n':'n','nj':'ɲ','o':'o','p':'p','r':'r','s':'s','š':'ʃ','t':'t','u':'u','v':'ʋ','z':'z','ž':'ʒ','ś':'ɕ','ź':'ʑ'};
I.sh=function(s){s=s.toLowerCase().replace(/[а-яђјљњћџ]/g,function(c){return SRC[c]||c;});
  return words(s,function(w){w=tok(w,SH);return w.replace(/([^aeiou])r(?=[^aeiou]|$)/g,'$1r̩').replace(/^r(?=[^aeiou])/,'r̩');});};
I.sr=I.sh;I.hr=I.sh;I.bs=I.sh;I.me=I.sh;
// 斯洛維尼亞語
I.sl=function(s){s=s.toLowerCase();
  return words(s,function(w){w=tok(w,{'a':'a','b':'b','c':'t͡s','č':'t͡ʃ','d':'d','dž':'d͡ʒ','e':'e','f':'f','g':'ɡ','h':'x','i':'i','j':'j','k':'k','l':'l','lj':'ʎ','m':'m','n':'n','nj':'ɲ','o':'o','p':'p','r':'r','s':'s','š':'ʃ','t':'t','u':'u','v':'ʋ','z':'z','ž':'ʒ'});
    w=w.replace(/([aeiou])ʋ(?=[^aeiou]|$)/g,'$1u̯').replace(/([aeiou])l$/,'$1u̯').replace(/([^aeiou])r(?=[^aeiou]|$)/g,'$1ər').replace(/^r(?=[^aeiou])/,'ər');
    w=w.replace(/[bdɡzʒ](?=[ptkfsʃx])/g,function(c){return DEV[c];});return devoice(w);});};
// 波蘭語（重音在倒數第二音節）
I.pl=function(s){s=s.toLowerCase();
  s=s.replace(/dzi(?=[aąeęioóuy])/g,'Ď').replace(/ci(?=[aąeęioóuy])/g,'Ć').replace(/si(?=[aąeęioóuy])/g,'Ś').replace(/zi(?=[aąeęioóuy])/g,'Ź').replace(/ni(?=[aąeęioóuy])/g,'Ń');
  return words(s,function(w){w=tok(w,{'Ď':'d͡ʑ','Ć':'t͡ɕ','Ś':'ɕ','Ź':'ʑ','Ń':'ɲ','dzi':'d͡ʑi','dź':'d͡ʑ','dż':'d͡ʐ','dz':'d͡z','ch':'x','cz':'t͡ʂ','rz':'ʐ','sz':'ʂ','a':'a','ą':'ɔ̃','b':'b','c':'t͡s','ć':'t͡ɕ','d':'d','e':'ɛ','ę':'ɛ̃','f':'f','g':'ɡ','h':'x','i':'i','j':'j','k':'k','l':'l','ł':'w','m':'m','n':'n','ń':'ɲ','o':'ɔ','ó':'u','p':'p','r':'r','s':'s','ś':'ɕ','t':'t','u':'u','w':'v','y':'ɨ','z':'z','ź':'ʑ','ż':'ʐ'});
    w=w.replace(/ɛ̃$/,'ɛ').replace(/([ptkfsʂɕx])ʐ/g,'$1ʂ').replace(/([ptkfsʂɕx])v/g,'$1f').replace(/[bdɡvzʐʑ](?=[ptkfsʂɕx])/g,function(c){return DEV[c];});
    w=devoice(w);return stress(w,-2);});};
// 匈牙利語（重音在第一音節）
I.hu=function(s){s=s.toLowerCase();
  return words(s,function(w){
    w=w.replace(/(ccs|ssz|zzs|ggy|tty|nny|lly|ddz)/g,function(m){return m.slice(1)+'ː';});
    w=tok(w,{'dzs':'d͡ʒ','dz':'d͡z','cs':'t͡ʃ','gy':'ɟ','ly':'j','ny':'ɲ','sz':'s','ty':'c','zs':'ʒ','cz':'t͡s','a':'ɒ','á':'aː','b':'b','c':'t͡s','d':'d','e':'ɛ','é':'eː','f':'f','g':'ɡ','h':'h','i':'i','í':'iː','j':'j','k':'k','l':'l','m':'m','n':'n','o':'o','ó':'oː','ö':'ø','ő':'øː','p':'p','r':'r','s':'ʃ','t':'t','u':'u','ú':'uː','ü':'y','ű':'yː','v':'v','w':'v','x':'ks','y':'i','z':'z'});
    w=w.replace(/([^ːaeiouyɒɛø])\1/g,'$1ː').replace(/(t͡ʃ|t͡s|d͡ʒ)ː?\1/g,'$1ː');return stress(w,0);});};
// 立陶宛語
I.lt=function(s){s=s.toLowerCase();
  return words(s,function(w){
    w=w.replace(/([bcčdfghjklmnprsštvzž])i(?=[aąouųū])/g,'$1ʲ');
    w=tok(w,{'dž':'d͡ʒ','dz':'d͡z','ch':'x','ie':'iɛ','uo':'uɔ','ai':'ɐi','ei':'ɛi','ui':'ʊi','au':'ɐu','a':'a','ą':'aː','b':'b','c':'t͡s','č':'t͡ʃ','d':'d','e':'ɛ','ę':'ɛː','ė':'eː','f':'f','g':'ɡ','h':'ɣ','i':'ɪ','į':'iː','y':'iː','j':'j','k':'k','l':'l','m':'m','n':'n','o':'oː','p':'p','r':'r','s':'s','š':'ʃ','t':'t','u':'ʊ','ų':'uː','ū':'uː','v':'ʋ','z':'z','ž':'ʒ'});
    w=w.replace(/[bdɡzʒ](?=[ptkfsʃx])/g,function(c){return DEV[c];});return devoice(w);});};
// 阿爾巴尼亞語
I.sq=function(s){s=s.toLowerCase();
  return words(s,function(w){w=tok(w,{'dh':'ð','gj':'ɟ','ll':'ɫ','nj':'ɲ','rr':'r','sh':'ʃ','th':'θ','xh':'d͡ʒ','zh':'ʒ','a':'a','b':'b','c':'t͡s','ç':'t͡ʃ','d':'d','e':'ɛ','ë':'ə','f':'f','g':'ɡ','h':'h','i':'i','j':'j','k':'k','l':'l','m':'m','n':'n','o':'ɔ','p':'p','q':'c','r':'ɾ','s':'s','t':'t','u':'u','v':'v','x':'d͡z','y':'y','z':'z'});
    return w.length>2?w.replace(/ə$/,'(ə)'):w;});};
window.IPA=function(text,lang){if(!text||!I[lang])return '';try{return '/'+I[lang](String(text)).replace(/\s+/g,' ').replace(/[„“”«»"]/g,'').trim()+'/';}catch(e){return '';}};
})();
