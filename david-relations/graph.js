// 人物關係圖：mountRel(容器, 經節連結函式, 可看事蹟的id判斷)
window.mountRel=(box,refs,bio)=>{
const R=REL,N=R.nodes,T={f:"親屬",m:"婚姻",y:"同盟",x:"衝突"};
const E=R.edges.map(e=>({a:e[0],b:e[1],t:e[2],s:e[3],r:e[4],k:e[5],ar:e[6].a,l:e[7]}));
const w=id=>id==="david"?72:N[id][0].length*15+16,h=id=>id==="david"?42:N[id][1]?40:32,LW=e=>e.l.length*12+8;
let st={v:"D"};
box.innerHTML=`<div class="rv"></div><div class="rb"></div><p class="rs"></p><svg class="rm" role="group" aria-label="人物關係圖"></svg><div class="rk"><span><i class="f"></i>親屬</span><span><i class="m"></i>婚姻</span><span><i class="y"></i>同盟、忠心</span><span><i class="x"></i>衝突、殺害</span></div><details class="rl"><summary>經節與說明</summary><ul></ul></details>`;
const q=s=>box.querySelector(s);
const defs=`<defs>${["x","y"].map(t=>`<marker id="ra${t}" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path class="${t}" d="M0 0L8 4L0 8Z"/></marker>`).join("")}</defs>`;
const node=(id,x,y,c="")=>{const[n,s]=N[id],W=w(id),H=h(id);return `<g class="nd${id==="david"?" big":""} ${c}" data-n="${id}" tabindex="0" role="button" aria-label="${n}${s||""}"><rect x="${x-W/2}" y="${y-H/2}" width="${W}" height="${H}" rx="9"/><text x="${x}" y="${s?y+1:y+(id==="david"?7:5.5)}">${n}</text>${s?`<text class="s" x="${x}" y="${y+14}">${s}</text>`:""}</g>`};
const lab=(e,x,y)=>`<g class="lb ${e.t}"><rect x="${x-LW(e)/2}" y="${y-9}" width="${LW(e)}" height="18" rx="5"/><text x="${x}" y="${y+4.3}">${e.l}</text></g>`;
// 固定位置的圖：線彎開避免穿過別人，標籤沿線找空位
function net(S,P){
  const ids=Object.keys(P),done=[];let ln="",lb="";
  const box2=(x,y,W,H)=>[x-W/2,y-H/2,x+W/2,y+H/2],ov=(p,q)=>Math.max(0,Math.min(p[2],q[2])-Math.max(p[0],q[0]))*Math.max(0,Math.min(p[3],q[3])-Math.max(p[1],q[1]));
  const nb=ids.map(i=>box2(P[i][0],P[i][1],w(i)+4,h(i)+4));
  const C=S.map(e=>{const[x1,y1]=P[e.a],[x2,y2]=P[e.b],dx=x2-x1,dy=y2-y1,D=Math.hypot(dx,dy),sg=e.a<e.b?1:-1,at=(c,t)=>{const cx=(x1+x2)/2-dy/D*c*sg,cy=(y1+y2)/2+dx/D*c*sg,u=1-t;return[u*u*x1+2*u*t*cx+t*t*x2,u*u*y1+2*u*t*cy+t*t*y2,cx,cy]};
    const tw=S.filter(o=>(o.a===e.a&&o.b===e.b)||(o.a===e.b&&o.b===e.a)),i=tw.indexOf(e);let b=0,bs=1e9;
    for(const c of [0,26,-26,50,-50,80,-80,115,-115]){let n=0;ids.forEach((id,j)=>{if(id===e.a||id===e.b)return;for(let t=.05;t<1;t+=.05){const[x,y]=at(c,t),r=nb[j];if(x>r[0]&&x<r[2]&&y>r[1]&&y<r[3]){n++;break}}});const v=n*60+Math.abs(c)*.3;if(v<bs){bs=v;b=c}}
    if(tw.length>1)b+=(i-(tw.length-1)/2)*64;
    return{e,at:t=>at(b,t),x1,y1,x2,y2}});
  C.forEach(({e,at,x1,y1,x2,y2})=>{const[,,cx,cy]=at(.5),ed=(id,x,y,m)=>{const l=Math.hypot(cx-x,cy-y)||1,ux=(cx-x)/l,uy=(cy-y)/l,k=Math.min(ux?(w(id)/2+m)/Math.abs(ux):1e9,uy?(h(id)/2+m)/Math.abs(uy):1e9);return[x+ux*k,y+uy*k]},p=ed(e.a,x1,y1,2),r=ed(e.b,x2,y2,e.ar?4:2);
    ln+=`<path class="ln ${e.t}" d="M${p}Q${cx} ${cy} ${r}"${e.ar?` marker-end="url(#ra${e.t})"`:""}/>`});
  C.slice().sort((p,q)=>Math.hypot(p.x1-p.x2,p.y1-p.y2)-Math.hypot(q.x1-q.x2,q.y1-q.y2)).forEach(({e,at})=>{let bs=1e9,bp;
    for(const t of [.5,.45,.55,.4,.6,.35,.65,.3,.7,.25,.75]){const[x0,y]=at(t),x=Math.max(LW(e)/2+2,Math.min(388-LW(e)/2,x0)),r=box2(x,y,LW(e)+4,22);let v=Math.abs(t-.5)*60;nb.forEach(o=>v+=ov(r,o)*3);done.forEach(o=>v+=ov(r,o)*3);
      C.forEach(o=>{if(o.e!==e)for(let u=.05;u<1;u+=.05){const[X,Y]=o.at(u);if(X>r[0]&&X<r[2]&&Y>r[1]&&Y<r[3])v+=6}});if(v<bs){bs=v;bp=[x,y,r]}}
    done.push(bp[2]);lb+=lab(e,bp[0],bp[1])});
  return ln+lb+ids.map(i=>node(i,...P[i])).join("")}
// 以一個人為中心：兩邊列人，關係寫在各自的橫線上
function ego(S,id){
  const m=new Map();S.forEach(e=>{const o=e.a===id?e.b:e.a;m.has(o)?m.get(o).push(e):m.set(o,[e])});
  const ord="fmyx",L=[...m].sort((a,b)=>ord.indexOf(a[1][0].t)-ord.indexOf(b[1][0].t)),rh=o=>Math.max(46,o[1].length*23+18),tot=L.reduce((s,o)=>s+rh(o),0),A=[[],[]];let s0=0;
  L.forEach(o=>{const c=L.length<4?0:s0<tot/2?0:1;A[c].push(o);s0+=rh(o)});
  const hs=A.map(a=>a.reduce((s,o)=>s+rh(o),0)),H=Math.max(...hs,90)+16,cy=H/2,one=!A[1].length,cx=one?325:195;let ln="",lb="",nd="";
  A.forEach((a,c)=>{let y=(H-hs[c])/2;const f=c?-1:1;a.forEach(o=>{const r=rh(o),n=o[1].length;y+=r/2;const X=c?390-w(o[0])/2-2:w(o[0])/2+2,x1=X+f*(w(o[0])/2+2),xm=c?250:one?200:140,xe=cx-f*(w(id)/2+4);
    o[1].forEach((e,i)=>{const yy=y+(i-(n-1)/2)*23,out=e.b!==id;ln+=`<path class="ln ${e.t}" d="M${x1} ${y+(i-(n-1)/2)*8}L${x1+f*7} ${yy}H${xm}Q${xm+f*8} ${yy} ${xe} ${cy+(yy-cy)*.09}"${e.ar?` marker-${out?"start":"end"}="url(#ra${e.t})"`:""}/>`;lb+=lab(e,x1+f*(12+LW(e)/2),yy)});
    nd+=node(o[0],X,y);y+=r/2})});
  return[H,ln+lb+nd+node(id,cx,cy,"sel")]}
function draw(){
  const V=R.views.find(v=>v[0]===st.v),S=st.id?E.filter(e=>e.a===st.id||e.b===st.id):E.filter(e=>e.k.includes(st.v));let H=V[3],g;
  if(st.id)[H,g]=ego(S,st.id);else if(V[4])g=net(S,V[4]);else[H,g]=ego(S,"david");
  q(".rv").innerHTML=R.views.map(v=>`<button data-v="${v[0]}" aria-pressed="${!st.id&&v[0]===st.v}">${v[1]}</button>`).join("");
  q(".rb").innerHTML=st.id?`<button data-back>‹ 回到「${V[1]}」</button><b>${N[st.id][0]}${N[st.id][1]?`（${N[st.id][1]}）`:""}的關係</b>${bio(st.id)?`<button data-id="${st.id}">看事蹟</button>`:""}`:"";
  q(".rs").textContent=st.id?"":V[2];
  const m=q(".rm");m.setAttribute("viewBox",`0 0 390 ${H}`);m.innerHTML=defs+g;
  q(".rl ul").innerHTML=S.map(e=>`<li><span class="rt ${e.t}">${T[e.t]}</span>${e.s}<div class="r">${refs(e.r)}</div></li>`).join("")}
const go=(s,sc)=>{st={...st,...s};draw();if(sc){const t=q(".rb").getBoundingClientRect().top;if(t<0||t>innerHeight*.6)box.scrollIntoView({behavior:"smooth"})}};
box.addEventListener("click",e=>{const n=e.target.closest("[data-n]"),v=e.target.closest("[data-v]");if(n){if(n.dataset.n!==st.id)go({id:n.dataset.n},1)}else if(v)go({v:v.dataset.v,id:null});else if(e.target.closest("[data-back]"))go({id:null})});
box.addEventListener("keydown",e=>{const n=e.target.closest("[data-n]");if(n&&(e.key==="Enter"||e.key===" ")){e.preventDefault();go({id:n.dataset.n},1);const f=q(".nd.sel");f&&f.focus()}});
draw();return id=>N[id]&&go({id})};
