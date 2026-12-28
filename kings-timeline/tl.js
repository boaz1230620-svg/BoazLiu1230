(()=>{
const T=window.TL,C=window.CFG,$=s=>document.querySelector(s);
// 經節連結：台灣福音書房 聖經恢復本線上版（逐卷一頁，章為錨點）
const BK={創:[1,"Gen"],撒上:[9,"1Sam"],撒下:[10,"2Sam"],王上:[11,"1Kgs"],王下:[12,"2Kgs"],代上:[13,"1Chr"],代下:[14,"2Chr"],拉:[15,"Ezra"],尼:[16,"Neh"],斯:[17,"Esth"],詩:[19,"Ps"],箴:[20,"Prov"],傳:[21,"Eccl"],歌:[22,"Song"],賽:[23,"Isa"],耶:[24,"Jer"],哀:[25,"Lam"],結:[26,"Ezek"],但:[27,"Dan"],何:[28,"Hos"],珥:[29,"Joel"],摩:[30,"Amos"],俄:[31,"Obad"],拿:[32,"Jonah"],彌:[33,"Mic"],鴻:[34,"Nah"],哈:[35,"Hab"],番:[36,"Zeph"],該:[37,"Hag"],亞:[38,"Zech"],瑪:[39,"Mal"],太:[40,"Matt"],路:[42,"Luke"]};
const refs=s=>s.split(";").map(r=>{const m=r.match(/^([^\d]+)(\d+)/),b=BK[m[1]];return `<a href="https://line.twgbr.org/recoveryversion/bible/${String(b[0]).padStart(2,"0")}.html#C${m[2]}${b[1]}" target="_blank" rel="noopener">${r.replace("-","–")}</a>`}).join("");
const all={};
T.kings.forEach(x=>all[x.id]={...x,type:"K"});
T.prophets.forEach(x=>{if(!x.to)all[x.id]={...x,type:"O"}});
T.people.forEach(x=>all[x.id]={...x,type:"H"});
const nm=x=>x.n+(x.sfx||"");
const cls=x=>x.type==="O"?"O":x.type==="H"?"H":x.k;
const chip=(id,extra)=>{const x=all[id];return `<button class="chip ${cls(x)}" data-id="${id}">${nm(x)}${extra?`<small>${extra}</small>`:""}</button>`};
const vb=x=>x.v?`<span class="v ${x.v==="善"?"g":x.v==="惡"?"e":"m"}">${x.v}</span>`:"";

// 聯合王國時期
const uni=$("#united");
if(uni)uni.innerHTML=T.kings.filter(k=>k.k==="U").map(k=>{
  const o=T.prophets.filter(p=>!p.to&&p.u===k.id).map(p=>p.id);
  const pp=k.p.filter(i=>k.id!=="david"||!REL.nodes[i]&&i!=="zeruiah");
  return `<div class="uni"><button data-id="${k.id}"><b>${k.n}</b>${vb(k)}<span>${k.noage?k.y:`主前 ${k.a}–${k.b}`}</span><em>${k.t}</em></button>
  ${k.id==="david"?`<a class="next" href="#v3">看大衛家的關係</a>`:""}
  ${pp.length+o.length?`<details><summary>人物和申言者（${pp.length+o.length}）</summary><div class="chips">${[...pp,...o].map(i=>chip(i)).join("")}</div></details>`:""}</div>`}).join("");
if($("#split"))$("#split").innerHTML=[
 ["solomon","所羅門年老時隨從外邦妃嬪的神，耶和華說要將國奪回","王上11:1-13"],
 ["ahijah","申言者亞希雅把衣服撕成十二片，十片給耶羅波安","王上11:29-39"],
 ["rehoboam","羅波安不聽老年人的勸告，要加重百姓的軛","王上12:1-15;代下10:1-15"],
 ["jeroboam1","十個支派立耶羅波安作王；猶大和便雅憫歸羅波安","王上12:16-21"],
 ["shemaiah","神人示瑪雅攔阻羅波安出兵：這事出於神","王上12:22-24;代下11:1-4"]
].map(v=>`<li class="ev"><button class="chip ${cls(all[v[0]])}" data-id="${v[0]}">${all[v[0]].n}</button> ${v[1]}<div class="r">${refs(v[2])}</div></li>`).join("");

// 對照圖：y 軸依年代排列，短的在位年日撐到可以點的高度
const bars=T.kings.filter(k=>k.k!=="U").map(k=>({k,a:k.la??k.a,b:k.lb??k.b}));
const H=C.h||50,S=2.1,ys=[...new Set(bars.flatMap(b=>[b.a,b.b]))].sort((x,y)=>y-x),Y=new Map();
ys.forEach((yr,i)=>{let v=i?Y.get(ys[i-1])+(ys[i-1]-yr)*S:14;bars.forEach(b=>{if(b.b===yr)v=Math.max(v,Y.get(b.a)+H)});Y.set(yr,v)});
const at=yr=>{if(yr>=ys[0])return Y.get(ys[0]);for(let i=1;i<ys.length;i++)if(yr>=ys[i]){const a=ys[i-1],b=ys[i];return Y.get(a)+(a-yr)/(a-b)*(Y.get(b)-Y.get(a))}return Y.get(ys.at(-1))};
const pro=T.prophets.filter(p=>p.a).map(p=>({p,y:at(p.a),h:Math.max(at(p.b)-at(p.a),p.n.length*17+(p.bk?36:16)+(p.q?17:0))}));
if(C.dup)pro.push(...C.dup.map(d=>{const p=T.prophets.find(q=>q.id===d.id);return{p,e:d.a-1,y:at(d.a),h:p.n.length*17+53}}));
pro.sort((a,b)=>a.y-b.y);
const ends=[];pro.forEach(o=>{let l=ends.findIndex(e=>e<=o.y);if(l<0)l=ends.length;ends[l]=o.y+o.h+5;o.l=l});
const LN=ends.length;let RG=C.ranges?C.ranges[0]:[0,0,ys[0],ys.at(-1)];
function draw(){
  const W=$("#chart").clientWidth;if(!W)return;const y0=at(RG[2])-14,y1=RG[3]===ys.at(-1)?1e9:at(RG[3]),cl=(y,h)=>{const a=Math.max(y,y0+14),b=Math.min(y+h,y1);return b-a>12?[a-y0,b-a]:null},ax=36,lw=W<600?25:36,ow=LN*(lw+3),cw=(W-ax-ow-12)/2;
  $(".heads").style.gridTemplateColumns=`${ax}px ${cw}px ${cw}px 1fr`;$(".heads").style.columnGap="4px";
  const h=Math.min(y1,Math.max(Y.get(ys.at(-1)),...pro.map(o=>o.y+o.h)))-y0+16;
  let s="";
  for(let t=Math.floor(RG[2]/25)*25;t>=RG[3];t-=25)s+=`<div class="tick" style="top:${at(t)-y0}px"><span>${t}</span></div>`;
  bars.forEach(({k,a,b})=>{const c=k.k===C.cols[0]?0:1,z=cl(Y.get(a),Y.get(b)-Y.get(a)-3);if(!z)return;const[y,hh]=z;
    s+=`<button class="bar c${c}${k.x?" x":""}" data-id="${k.id}" style="top:${y}px;height:${hh}px;left:${ax+4+c*(cw+4)}px;width:${cw}px"><b>${k.n}${k.sfx?`<small>${k.sfx}</small>`:""}</b><i>${k.a===k.b?k.a:k.a+"–"+k.b}${hh>64&&k.y&&/^\d+ [年日個]/.test(k.y)&&cw>105?"・"+k.y.match(/^\d+ (年|日|個月)/)[0]:""}${C.verdict?vb(k).replace("先善後惡","善→惡"):""}</i></button>`});
  pro.forEach(o=>{const nh=o.p.n.length*17+(o.p.bk?32:14);if(o.y>y1-30||o.y+o.h<=y0+14)return;if((o.e??o.p.b)>=RG[2]&&RG[2]<ys[0])return;const tp=Math.max(o.y,y0+14),z=[tp-y0,Math.max(nh,Math.min(o.y+o.h,y1)-tp)];s+=`<button class="pro${o.p.bk?"":" nb"}" data-id="${o.p.to||o.p.id}" style="top:${z[0]}px;height:${z[1]}px;width:${lw}px;left:${W-ow+o.l*(lw+3)+3}px">${o.p.bk?`<span class="bk">${o.p.bk}</span>`:""}<span>${o.p.n}${o.p.q||""}</span></button>`});
  $("#chart").style.height=h+"px";$("#chart").innerHTML=s;
}
if(C.ranges){const seg=()=>{$("#ranges").innerHTML=C.ranges.map((g,i)=>`<button data-g="${i}" aria-pressed="${g===RG}">${g[0]}${g[1]?`<small>${g[1]}</small>`:""}</button>`).join("")};seg();$("#ranges").addEventListener("click",e=>{const b=e.target.closest("[data-g]");if(b){RG=C.ranges[b.dataset.g];seg();draw()}})}
draw();let rw=innerWidth;addEventListener("resize",()=>{if(innerWidth!==rw){rw=innerWidth;draw()}});

// 人物總表
if($("#pg")){
  const PP=T.people.filter(p=>!(p.id in REL.nodes)&&p.id!=="zeruiah"),gs=[...new Set(PP.map(p=>p.g))];
  const dp=g=>{$("#pg").innerHTML=gs.map(x=>`<button data-pg="${x}" aria-pressed="${x===g}">${x}<small>${PP.filter(p=>p.g===x).length} 位</small></button>`).join("");
    $("#people").innerHTML=g?PP.filter(p=>p.g===g).map(p=>`<button class="pc" data-id="${p.id}"><b>${p.n}</b><span>${p.r}</span></button>`).join(""):""};
  dp("");$("#pg").addEventListener("click",e=>{const b=e.target.closest("[data-pg]");if(b)dp(b.dataset.pg)});
}else{const gs=[...new Set(T.people.map(p=>p.g))];
$("#people").innerHTML=gs.map(g=>`<div class="grp">${g}</div><div class="chips">${T.people.filter(p=>p.g===g).map(p=>chip(p.id)).join("")}</div>`).join("")}
if($("#other"))$("#other").innerHTML=T.other.map(o=>`<li class="ev"><b>${o[0]}</b>　${o[1]}<div class="r">${refs(o[2])}</div></li>`).join("");

// 搜尋
$("#q").addEventListener("input",e=>{const q=e.target.value.trim();
  if(!q){$("#hits").innerHTML="";return}
  const r=Object.values(all).map(x=>[x,[x.n,x.al].join(" ").includes(q)?0:[x.t,x.r,x.d,...(x.ev||[]).map(v=>v[0]+v[1])].join(" ").includes(q)?1:9]).filter(v=>v[1]<9).sort((a,b)=>a[1]-b[1]).slice(0,24);
  $("#hits").innerHTML=r.length?`<div class="chips">${r.map(([x])=>chip(x.id,{K:x.k==="J"?"猶大王":x.k==="I"?"以色列王":"",O:"申言者",H:x.g}[x.type])).join("")}</div>`:"找不到，試試別的名字，例如「約押」。"});

// 詳細內容
const D=$("#sheet");
const sect=(t,ids)=>ids.length?`<h3>${t}</h3><div class="chips">${ids.map(i=>chip(i)).join("")}</div>`:"";
function render(id){
  const x=all[id];let f=[],m="",sub=x.t||x.r||"";
  if(x.type==="K"){
    const side={J:"南國猶大",I:"北國以色列"}[x.k];
    sub=[!x.x&&side,x.em,x.t,x.dy].filter(Boolean).join("・");
    if(x.al)f.push(["又名",x.al]);
    if(!x.noage)f.push([x.x||x.k==="E"?"時間":"在位",`主前 ${x.a===x.b?x.a:x.a+"–"+x.b}`]);
    if(x.m&&x.m!=="—")f.push(["近代學者",/^[\d約]/.test(x.m)&&!x.m.startsWith("約")?"約 "+x.m:x.m]);
    if(x.age)f.push(["登基時",x.age]);
    if(x.y)f.push([x.k==="E"?"記載":x.x||x.noage?"說明":"作王",x.y]);
    if(x.v)f.push(["評語",vb(x)+(x.vn?` ${x.vn}`:"")]);
    if(x.base)f.push(["主要經文",x.base]);
    if(!x.noage){
      const o=T.prophets.filter(p=>(p.kg||[]).includes(id)).map(p=>p.id);
      m+=sect("這時期的申言者",o);
      if(x.k!=="U"){const ov=bars.filter(b=>b.k.k!==x.k&&!b.k.x&&Math.min(x.la??x.a,b.a)-Math.max(x.lb??x.b,b.b)>0).map(b=>b.k.id);
        m+=sect(C.ov[x.k]||"同時期",ov)}
    }
    m+=sect("相關人物",x.p||[]);
    if(x.go)m+=`<a class="next" href="${x.go[0]}">${x.go[1]}</a>`;
  }else if(x.type==="O"){
    sub=x.bk?`${x.bk}申言者書・${x.n==="耶利米"?"耶利米書、耶利米哀歌":x.n+"書"}`:"申言者（沒有以他為名的書卷）";
    f.push([x.bk||x.src?"盡職時間":"身分",x.d]);if(x.to2)f.push(["對象",x.to2]);if(x.kn)f.push(["對應說明",x.kn]);
    if(x.src)f.push(["參考",`<a href="${x.src[0]}" target="_blank" rel="noopener">${x.src[1]}</a>`]);
    m+=sect(C.okg||"所對應的王",x.kg||[]);
  }else{
    const ks=T.kings.filter(k=>(k.p||[]).includes(id)).map(k=>k.id);if(x.go)ks.push(x.go);
    m+=sect("相關人物",x.p||[])+sect("出現在",[...new Set(ks)]);
  }
  if(window.REL&&(REL.nodes[id]||id==="zeruiah")){
    const rs=REL.edges.filter(e=>e[0]===id||e[1]===id);
    if(rs.length&&id!=="david")m+=`<h3>和其他人的關係</h3><ul class="ev">${rs.map(e=>`<li><span class="rt ${e[2]}">${{f:"親屬",m:"婚姻",y:"同盟",x:"衝突"}[e[2]]}</span>${e[3]}<div class="r">${refs(e[4])}</div></li>`).join("")}</ul>`;
    m+=`<a class="next" href="#r-${id==="zeruiah"?"zer":id}">看人物關係圖</a>`}
  let pn="";if(x.type==="K"){const L=T.kings.filter(k=>k.k===x.k),i=L.findIndex(k=>k.id===id),b=(k,t)=>k?`<button data-id="${k.id}">${t(nm(k))}</button>`:"<span></span>";pn=`<div class="pn">${b(L[i-1],n=>"‹ "+n)}${b(L[i+1],n=>n+" ›")}</div>`}
  D.innerHTML=`<div class="dh ${x.type==="K"?(x.k===C.cols[1]?"c1":x.k):cls(x)}"><div><h2 id="dt">${nm(x)}</h2><p>${sub}</p></div><button data-close aria-label="關閉">✕</button></div>
  <div class="db">${f.length?`<dl class="facts">${f.map(v=>`<dt>${v[0]}</dt><dd>${v[1]}</dd>`).join("")}</dl>`:""}
  <ul class="ev">${x.ev.map(e=>`<li>${e[0]}${e[2]?'<span class="ch">歷代志獨有</span>':""}<div class="r">${refs(e[1])}</div></li>`).join("")}</ul>${m}${pn}</div>`;
  if(!D.open)D.showModal();D.querySelector(".db").scrollTop=0;D.querySelector("[data-close]").focus({preventScroll:true});
}
let view="",relGo;
const setView=v=>{view=v;document.querySelectorAll(".view").forEach(x=>x.hidden=x.id!=="view"+v);document.querySelectorAll("#menu a").forEach(a=>a.dataset.view===v?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"));$("#menu").classList.toggle("mini",!!v);
  if(v==="2")draw();if(v==="3"&&!relGo)relGo=mountRel($("#rel"),refs,i=>!!all[i])};
const sync=()=>{const id=decodeURIComponent(location.hash.slice(1));if(all[id]){render(id);return}if(D.open)D.close();if(!$("#menu"))return;
  const m=id.match(/^v([1-4])$/);if(m){if(view!==m[1])setView(m[1])}else if(id.startsWith("r-")){setView("3");relGo(id.slice(2));$("#view3").scrollIntoView()}else setView("")};
const shut=()=>{history.replaceState(null,"",view?"#v"+view:location.pathname+location.search);D.close()};
document.addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b){history.pushState(null,"","#"+b.dataset.id);render(b.dataset.id);return}if(e.target.closest("[data-close]")||e.target===D)shut()});
D.addEventListener("cancel",e=>{e.preventDefault();shut()});
addEventListener("popstate",sync);addEventListener("hashchange",sync);sync();
})();
