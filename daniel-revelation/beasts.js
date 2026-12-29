/* 獸和角的圖。每張畫布 360×260，BEASTART[id] 是 svg 內容；BEASTART.defs 只放一次。
   全部用程式畫：sp 是平滑曲線（點後加 ! 是尖角），limb 是漸細的肢體，其餘是頭、翅膀、角、冠冕。 */
const BEASTART=(function(){
const R=n=>Math.round(n*10)/10,rad=a=>a*Math.PI/180;
/* 色：亮、中、暗、刻線 */
const PAL={gold:["#ffe9a8","#d9a437","#7a4e10","#2b1b02"],silver:["#f2f6f9","#a3b3c0","#4f606e","#141c23"],bronze:["#ffd0a0","#bf7638","#5c2f12","#200e04"],
 iron:["#b6c7d4","#5d7080","#25323d","#070c11"],irond:["#5a6772","#36424d","#1a232b","#070c11"],claw:["#ffd9a8","#c98545","#6b3a18","#200e04"],red:["#ff9a80","#c23a2c","#5c0f10","#200304"],scar:["#ff8d86","#cf2f3a","#660d1d","#240207"],
 sea:["#d9cf9a","#8b8a52","#2f4139","#0a1412"],clay:["#f3c4ad","#b9715a","#5d2d22","#1f0c07"],bone:["#fffaf0","#e6dac0","#a08e6c","#3a2f1c"],wool:["#ffffff","#d6ece8","#7fb0a8","#17332f"],horn:["#fff2d2","#c9ad7a","#6d5430","#241806"]};
const defs="<defs>"+Object.entries(PAL).map(([k,c])=>`<linearGradient id="k-${k}" x1=".2" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".42" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient><linearGradient id="k-${k}-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[1]}"/><stop offset=".5" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient>`).join("")
 +'<radialGradient id="k-gl"><stop offset="0" stop-color="#9fe3d6" stop-opacity=".55"/><stop offset="1" stop-color="#9fe3d6" stop-opacity="0"/></radialGradient><radialGradient id="k-fire"><stop offset="0" stop-color="#ff7a45" stop-opacity=".6"/><stop offset="1" stop-color="#ff7a45" stop-opacity="0"/></radialGradient><linearGradient id="k-wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f8ba0"/><stop offset="1" stop-color="#0f2a38"/></linearGradient></defs>';
const pts=s=>typeof s==="string"?s.trim().split(/\s+/).map(p=>{const k=p.endsWith("!"),[x,y]=p.replace("!","").split(",").map(Number);return[x,y,k]}):s;
function sp(s,open){const p=pts(s),n=p.length,at=i=>open?p[Math.max(0,Math.min(n-1,i))]:p[(i+n)%n];let d=`M${R(p[0][0])} ${R(p[0][1])}`;
 for(let i=0;i<(open?n-1:n);i++){const a=at(i-1),b=at(i),c=at(i+1),e=at(i+2),t=6;
  const x1=b[2]?b[0]:b[0]+(c[0]-a[0])/t,y1=b[2]?b[1]:b[1]+(c[1]-a[1])/t,x2=c[2]?c[0]:c[0]-(e[0]-b[0])/t,y2=c[2]?c[1]:c[1]-(e[1]-b[1])/t;
  d+=`C${R(x1)} ${R(y1)} ${R(x2)} ${R(y2)} ${R(c[0])} ${R(c[1])}`}
 return d+(open?"":"Z")}
let P="gold";const use=(p,fn)=>{const o=P;P=p;const r=fn();P=o;return r};
const fill=(d,dark,w=1.1)=>`<path d="${d}" fill="url(#k-${P}${dark?"-d":""})" stroke="${PAL[P][3]}" stroke-width="${w}" stroke-linejoin="round"/>`;
const F=(s,dark,w)=>fill(sp(s),dark,w);
const ln=(s,w=1.2,o=.6)=>`<path d="${sp(s,1)}" fill="none" stroke="${PAL[P][3]}" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round"/>`;
const hl=(s,w=1.6,o=.45)=>`<path d="${sp(s,1)}" fill="none" stroke="${PAL[P][0]}" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round"/>`;
const G=(x,y,s,r,c,flip)=>`<g transform="translate(${R(x)} ${R(y)}) rotate(${R(r)}) scale(${flip?-s:s} ${s})">${c}</g>`;
/* 肢體：[x,y,半寬] */
function limbD(a){if(a[0][2]>13){const[p,q]=a,dx=p[0]-q[0],dy=p[1]-q[1],m=Math.hypot(dx,dy)||1,w=p[2];a=[[p[0]+dx/m*w*.75,p[1]+dy/m*w*.75,w*.55],...a]}const L=[],Q=[];a.forEach((p,i)=>{const b=a[Math.max(0,i-1)],c=a[Math.min(a.length-1,i+1)],dx=c[0]-b[0],dy=c[1]-b[1],m=Math.hypot(dx,dy)||1,nx=-dy/m*p[2],ny=dx/m*p[2];L.push([p[0]+nx,p[1]+ny,p[2]<.6]);Q.unshift([p[0]-nx,p[1]-ny,p[2]<.6])});return sp(L.concat(Q))}
const limb=(a,dark,w)=>fill(limbD(a),dark,w);
/* 角：由根部往 ang 方向長，bend 是總彎度 */
function hornP(len,ang,bend,w,n=8){const a=[];let x=0,y=0;for(let i=0;i<=n;i++){const t=i/n;a.push([x,y,w*(1-t)**.8+(i===n?0:.7)]);const g=rad(ang+bend*t);x+=Math.cos(g)*len/n;y-=Math.sin(g)*len/n}a[n][2]=.1;return a}
function horn(x,y,len,ang,bend,w,pal="horn",crown){return use(pal,()=>{const a=hornP(len,ang,bend,w);let s=limb(a,0,1);
 a.slice(1,-2).forEach((p,i)=>{const q=a[i+2],g=Math.atan2(q[1]-p[1],q[0]-p[0])+Math.PI/2,c=Math.cos(g)*p[2]*.92,d=Math.sin(g)*p[2]*.92,b=q[0]-p[0],e=q[1]-p[1];s+=`<path d="M${R(p[0]-c)} ${R(p[1]-d)}Q${R(p[0]+b*.35)} ${R(p[1]+e*.35)} ${R(p[0]+c)} ${R(p[1]+d)}" fill="none" stroke="${PAL[P][3]}" stroke-opacity=".5" stroke-width="${Math.max(.7,w*.11)}"/>`});
 if(crown){const p=a[3],q=a[4];s+=G(p[0],p[1],crown,Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI+90,diadem())}
 return `<g transform="translate(${R(x)} ${R(y)})">${s}</g>`})}
const diadem=()=>use("gold",()=>fill("M-10 4L-12 -8L-6 -2L0 -12L6 -2L12 -8L10 4Q0 8 -10 4Z",0,1)+'<circle cx="0" cy="1.500" r="1.700" fill="#9fe3d6"/><circle cx="-6" cy="1" r="1.200" fill="#c23a2c"/><circle cx="6" cy="1" r="1.200" fill="#c23a2c"/>');
/* 眼：深眼窩、淺刻瞳孔，像石像 */
const eye=(x,y,s=1,glow)=>G(x,y,s,8,`<path d="M-9 0Q0 -8 9 1Q0 6 -9 0Z" fill="${PAL[P][3]}" fill-opacity=".75"/><path d="M-6 0Q0 -5 6 .6Q0 4 -6 0Z" fill="${glow||PAL[P][0]}"/><circle cx="1" cy="-.4" r="1.900" fill="${PAL[P][3]}"/>`+`<path d="M-11 -4Q0 -13 11 -3" fill="none" stroke="${PAL[P][3]}" stroke-width="2.200" stroke-linecap="round" stroke-opacity=".75"/>`);
const tooth=(x,y,h,w=3)=>`<path d="M${x-w} ${y}Q${x} ${y+h*.4} ${x+.6} ${y+h}Q${x+w*.7} ${y+h*.4} ${x+w} ${y}Z" fill="#fff8e6" stroke="#3a2f1c" stroke-width=".6"/>`;
const ironT=(x,y,h,w=3)=>`<path d="M${x-w} ${y}L${x} ${y+h}L${x+w} ${y}Z" fill="#dfe9f0" stroke="#0a1016" stroke-width=".8"/>`;
const maw=(d)=>`<path d="${d}" fill="#3a0a0a"/>`;
/* 頭，朝右，原點在頸根 */
const HEAD={
 cat(o={}){return maw("M18 2L56 -2L50 18L18 16Z")+use("red",()=>limb([[20,10,4],[36,12,3.5],[47,9,2.5]],0,.6))+F("14,6! 28,13 46,12! 51,19 42,28 20,29 -4,22 -20,10 -14,-6")+tooth(45,13,-9,2.6)+tooth(38,14,-4,2)
  +F("-24,2 -22,-26 -4,-42 18,-40 34,-28 54,-23 63,-15 61,-4 53,2! 40,0 26,7! 4,14")+tooth(50,0,11,3)+tooth(41,0,5,2)
  +F("-16,-30 -20,-46 -8,-54 4,-44 2,-34",0)+F("-12,-34 -14,-44 -7,-48 -1,-41 -3,-35",1,.7)
  +`<path d="M55 -23Q66 -20 63 -11Q57 -11 55 -23Z" fill="${PAL[P][3]}"/>`+eye(26,-23,.95,o.eye)+ln("60,-10 52,-6 40,-8 28,2",1.3)+ln("8,-8 14,4 8,18",1.4)+ln("38,-26 46,-18 44,-10",1,.4)+[[50,-9],[45,-6],[48,-4]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r=".9" fill="${PAL[P][3]}"/>`).join("")+hl("10,-38 20,-34 32,-27 52,-20",2)},
 bear(o={}){return maw("M22 2L58 -3L52 13L20 12Z")+F("14,6! 30,11 50,9! 54,15 44,23 22,25 -4,24 -24,14 -18,-4")+tooth(47,10,-7,2.4)+(o.ribs||"")
  +F("-30,4 -28,-26 -8,-44 14,-42 28,-28 48,-25 63,-19 65,-9 58,-1! 42,-1 24,5! 2,14")+tooth(53,-2,9,2.6)+tooth(44,-1,4,1.8)
  +F("-18,-34 -22,-48 -10,-56 2,-50 0,-38")+F("-14,-38 -15,-47 -9,-50 -3,-45 -5,-39",1,.7)+`<path d="M54 -23Q68 -22 66 -13Q58 -11 54 -23Z" fill="${PAL[P][3]}"/>`+eye(24,-24,.75)+ln("62,-8 50,-6 36,-7 24,2",1.2)
  +[[-20,-10],[-12,-20],[-10,0],[0,-8],[-2,12],[10,18],[-16,10]].map(p=>ln(`${p[0]},${p[1]} ${p[0]-3},${p[1]+5} ${p[0]-9},${p[1]+8}`,1.2,.5)).join("")+hl("8,-40 18,-34 28,-26 48,-22",2)},
 drake(o={}){const T=o.iron?ironT:tooth;return [[-22,6,200],[-20,-8,185],[-16,-22,165]].map(h=>horn(h[0],h[1],20,h[2],-25,4,P)).join("")+maw("M16 2L64 -5L56 18L14 14Z")+use("red",()=>limb([[18,9,3.5],[40,9,3],[56,4,1.8],[70,8,.2]],0,.6))
  +F("10,6! 30,13 52,11! 60,14! 54,23 38,27 14,25 -8,20 -20,8 -12,-4")+[22,30,38,46,53].map((x,i)=>T(x,13-(i>2?1:0),-6-(i%2)*2,2.4)).join("")
  +F("-26,2 -22,-22 -6,-33 14,-33 26,-24 48,-25 64,-24 72,-15 69,-5 58,-2! 40,-1 22,6! 0,14")+[28,36,44,52,60].map((x,i)=>T(x,0-i*.5,8+(i%2)*3,2.6)).join("")+(o.iron?T(64,-4,13,3):"")
  +F("2,-31 18,-38 32,-28! 20,-24")+`<path d="M62 -20Q69 -20 67 -14Q62 -14 62 -20Z" fill="${PAL[P][3]}"/>`+eye(20,-19,.85,o.eye||"#ffd76a")+ln("68,-9 52,-8 36,-9 22,1",1.2)+ln("-4,-14 4,0 0,14",1.4)+ln("-14,-14 -6,0 -10,12",1.1,.45)+ln("36,-22 44,-16 56,-18",1,.45)+hl("-16,-24 0,-30 12,-31",1.8)},
 goat(o={}){return F("-26,4 -22,-22 -4,-36 14,-32 28,-18 44,-2 55,10 55,20 46,25 32,21 14,18 -4,22")+(o.sheep?"":F("18,18 30,24 44,22 42,36 36,50 27,62! 22,48 18,34",0,1)+ln("26,24 26,40 27,56",1,.5)+ln("33,25 33,38 30,52",1,.5)+ln("39,24 38,36 34,46",1,.5))
  +limb([[-10,-20,5],[-24,-20,8],[-42,-10,.2]],0,1)+ln("-12,-19 -24,-18 -36,-12",1,.5)+ln("54,19 44,17 36,20",1.6,.8)+`<path d="M48 7Q55 9 54 15Q49 13 48 7Z" fill="${PAL[P][3]}"/>`+eye(14,-15,.85,o.eye)+ln("20,-6 30,6 28,16",1.2,.45)+ln("0,-10 6,4 0,16",1.2,.45)+hl("0,-32 14,-29 28,-15 44,1",2)}
};
/* 腳 */
const paw=(x,y,s,dark,claws)=>G(x,y,s,0,F("-10,-6 2,-11 14,-6 22,2 21,8 6,9 -9,8",dark)+ln("8,-6 12,2 11,8",1,.6)+ln("14,-4 17,2 16,8",1,.6)+(claws?use(claws,()=>[9,15,21].map(k=>limb([[k,4,2.2],[k+5,5,1.8],[k+8,10,.1]],0,.7)).join("")):""));
const hoof=(x,y,s,r,dark)=>G(x,y,s,r,use("iron",()=>fill("M-6 -7L5 -7L10 7L-8 7Z",dark))+'<path d="M2 -4L4 7" stroke="#070c11" stroke-width="1"/>');
/* 走獸身體。o.foot: paw/hoof；run: 騰空 */
function body(o){const s=o.fat||0,cl=o.claw,ps=o.ps||1;const A=o.leg==="run"?{hf:[[104,132,22],[92,158,13],[66,170,8],[44,186,6]],ff:[[220,130,18],[250,152,10],[276,150,7],[296,160,5]],hn:[[92,130,26],[74,158,15],[48,158,8],[24,172,6]],fn:[[226,130,20],[262,140,11],[292,130,7],[314,138,5]]}
  :{hf:[[116,138,24+s],[134,168,14+s/2],[130,194,9+s/2],[142,214,7+s/2],[146,228,7+s/2]],ff:[[212,140,20+s],[206,174,13+s/2],[202,204,8+s/2],[194,228,7+s/2]],hn:[[92,136,30+s],[100,168,18+s/2],[82,194,10+s/2],[86,214,8+s/2],[90,228,8+s/2]],fn:[[230,136,24+s],[240,170,14+s/2],[248,200,9+s/2],[256,228,8+s/2]]};
 const hs=o.hoof,ft=(a,d)=>{const e=a[a.length-1];return hs?hoof(e[0]+(o.leg==="run"?2:0),e[1]+(o.leg==="run"?2:4),.95,o.leg==="run"?-35:0,d):paw(e[0],e[1]+3,ps,d,cl)};
 const thin=a=>hs?a.map((p,i)=>[p[0],p[1],p[2]*(i?.72:.9)]):a;
 return ft(A.hf,1)+limb(thin(A.hf),1)+ft(A.ff,1)+limb(thin(A.ff),1)+(o.back||"")
  +F(o.torso||"66,124 92,104 140,107 190,100 232,100 256,126 250,160 220,176 170,168 128,164 90,170 66,150")+(o.skin||"")
  +ft(A.hn)+limb(thin(A.hn))+ft(A.fn)+limb(thin(A.fn))
  +(o.leg==="run"?"":ln("110,112 122,136 112,164",1.6,.5)+ln("208,112 204,140 216,164",1.6,.5)+[148,162,176,190].map((x,i)=>ln(`${x},${128+i} ${x-5},${144+i} ${x},${158+i}`,1.1,.35)).join("")+hl("84,112 104,108 140,111 186,105",2.4,.5)+hl("80,126 78,142 88,160",2,.35)+hl("220,122 222,142 232,166",2,.35))}
const tail=(a,tuft)=>limb(a)+(tuft?(()=>{const e=a[a.length-1];return [-40,-10,20,50].map(d=>G(e[0],e[1],1,d+(tuft===1?0:tuft),limb([[0,0,3],[-9,-3,5],[-22,2,.1]],0,.8))).join("")})():"");
const spots=(l,r=5)=>l.map(([x,y],i)=>{const k=r*(.8+(i%3)*.18);return `<g transform="translate(${x} ${y}) rotate(${i*47%180})"><path d="M${R(-k)} ${R(-k*.3)}A${R(k)} ${R(k*.8)} 0 0 1 ${R(k*.6)} ${R(-k*.6)}M${R(k)} ${R(k*.1)}A${R(k)} ${R(k*.8)} 0 0 1 ${R(-k*.7)} ${R(k*.6)}" fill="none" stroke="${PAL[P][3]}" stroke-width="${R(k*.55)}" stroke-linecap="round" stroke-opacity=".8"/></g>`}).join("");
const BSP=[[80,122],[94,134],[84,148],[104,120],[104,148],[118,114],[124,130],[136,118],[140,142],[152,114],[154,130],[168,122],[170,146],[184,114],[186,134],[200,116],[202,150],[216,112],[220,132],[234,118],[238,142],[98,164],[222,156],[126,152]];
/* 翅膀，向後上方展開 */
function wing(x,y,s,r,dark){let o="";for(let i=8;i>=0;i--){const a=96+i*9.5,l=128-i*7,g=rad(a),bx=-i*4.5,by=-6+i*1.5,ex=bx+Math.cos(g)*l,ey=by-Math.sin(g)*l,mx=bx+Math.cos(g-.1)*l*.55,my=by-Math.sin(g-.1)*l*.55;o+=limb([[bx,by,4],[mx,my,8.5],[ex-(ex-mx)*.12,ey-(ey-my)*.12,5.5],[ex-6,ey+2,.2]],dark,.9)+ln(`${R(bx)},${R(by)} ${R(mx)},${R(my)} ${R(ex-4)},${R(ey+4)}`,.8,.45)}
 for(let i=7;i>=0;i--){const g=rad(92+i*11),l=62-i*3,bx=2-i*4,by=-2+i;o+=limb([[bx,by,4],[bx+Math.cos(g)*l*.6,by-Math.sin(g)*l*.6,7],[bx+Math.cos(g+.1)*l,by-Math.sin(g+.1)*l,.2]],dark,.8)}
 for(let i=5;i>=0;i--){const g=rad(88+i*15),l=32;o+=limb([[2-i*4,0,3],[2-i*4+Math.cos(g)*18,-Math.sin(g)*18,6],[2-i*4+Math.cos(g)*l,-Math.sin(g)*l,.2]],dark,.8)}
 return G(x,y,s,r,o)}
function mane(x,y,s=1){let o="";[[50,17,8],[38,15,7.5],[25,12,6.5]].forEach(([r,n,w],k)=>{for(let i=0;i<n;i++){const a=70+i*(250/(n-1)),g=rad(a),c=Math.cos(g),d=-Math.sin(g);o+=limb([[c*(r-24),d*(r-24),w*.7],[c*(r-8),d*(r-8),w],[c*(r+10)-6,d*(r+10)+5,.2]],k===0&&i%2,.8)}});return G(x,y,s,0,o)}
const ground=(c="#0b1a22",o=.8)=>`<ellipse cx="176" cy="240" rx="150" ry="9" fill="#000" fill-opacity="${o*.5}"/>`;
const rock='<path d="M10 246L40 238L92 241L150 237L214 242L280 238L350 246" fill="none" stroke="#2f4250" stroke-width="1.500"/>';
const neck=(a)=>limb(a);
/* 七頭：回傳頸與頭。cr: 0 無冠，1 頭上有冠，2 角上有冠 */
const HN=[1,1,2,2,2,1,1];
function seven(x,y,type,cr,o={}){const A=[152,134,115,96,75,52,29],LN=[106,116,122,124,120,112,92];const idx=[0,6,1,5,2,4,3];
 return idx.map(i=>{const g=rad(A[i]),L=LN[i]*(o.k||1),ex=x+Math.cos(g)*L,ey=y-Math.sin(g)*L*.93,fl=A[i]>96,mx=x+Math.cos(g)*L*.55+(fl?-9:9),my=y-Math.sin(g)*L*.5-4;const S=o.s||.56;
  const n=HN[i],hx=fl?1:-1;const hs=(n===2?[[-3,-35,100],[12,-36,72]]:[[4,-36,86]]).map(h=>horn(h[0],h[1],50,h[2],-16,7,o.pal&&o.pal(i)==="irond"?"irond":"horn",cr===2?.95:0)).join("");
  const crown=cr===1?G(4,-38,1.25,-6,diadem()):"";
  return use(o.pal?o.pal(i):P,()=>"<g>"+limb([[x+(i-3)*-3,y,15],[mx,my,10],[ex,ey,10]])+[.35,.5,.65,.8].map(t=>{const px=x+(ex-x)*t+(fl?-6:6)*Math.sin(t*3),py=y+(ey-y)*t;return ln(`${R(px-8)},${R(py+2)} ${R(px)},${R(py+5)} ${R(px+8)},${R(py+1)}`,1.1,.45)}).join("")
   +G(ex,ey,S,fl?6:-4,hs+HEAD[type](o)+crown,fl)+"</g>")}).join("")}
const waves=(y,o=1)=>[0,1,2].map(k=>{let d=`M-10 ${y+k*14}`;for(let x=-10;x<370;x+=36)d+=`q9 ${-12+k*2} 18 0t18 0`;return `<path d="${d}V270H-10Z" fill="url(#k-wat)" fill-opacity="${o*(.62+k*.12)}" stroke="#a7dbe6" stroke-opacity="${.7-k*.18}" stroke-width="1.500"/>`}).join("");
const star=(x,y,r,o=1)=>`<path d="M${x} ${y-r}L${x+r*.28} ${y-r*.28}L${x+r} ${y}L${x+r*.28} ${y+r*.28}L${x} ${y+r}L${x-r*.28} ${y+r*.28}L${x-r} ${y}L${x-r*.28} ${y-r*.28}Z" fill="#ffe9a8" fill-opacity="${o}"/>`;
const wool=(l,r=8)=>l.map(([x,y])=>`<path d="M${x-r} ${y}a${r} ${r} 0 1 1 ${r*1.5} ${r*.7}a${r*.5} ${r*.5} 0 1 1 -${r*.6} -${r*.8}" fill="none" stroke="${PAL[P][3]}" stroke-opacity=".5" stroke-width="1.300" stroke-linecap="round"/>`).join("");
const WL=[];for(let r=0;r<4;r++)for(let i=0;i<10;i++){const x=78+i*18+(r%2)*9,y=114+r*16;if(x<250&&!(r===3&&(x<92||x>236)))WL.push([x,y])}
const fleece="58,128 66,108 84,106 98,96 116,102 132,95 150,102 168,95 186,101 204,93 222,98 240,98 252,114 262,126 256,144 258,160 242,168 232,180 214,174 198,180 180,172 162,178 146,171 128,177 110,170 92,176 76,168 64,158 66,142";
const a={defs};
/* 但以理七章 */
a.lion=use("gold",()=>ground()+rock+wing(196,112,.98,-14,1)+tail([[70,122,6],[44,120,5],[26,96,4],[34,68,3.5],[52,60,3]],100)+body({back:""})+wing(206,118,1.02,0)+mane(262,98,1.06)+G(268,98,1.02,0,HEAD.cat()));
a.bear=use("silver",()=>{const fur=[];for(let i=0;i<44;i++){const x=74+(i*37)%180,y=112+(i*23)%54;fur.push(ln(`${x},${y} ${x-4},${y+6} ${x-11},${y+9}`,1.2,.42))}
 return ground()+rock+G(0,0,1,0,tail([[64,122,9],[52,126,7],[46,134,3]])+body({fat:7,ps:1.2,claw:"iron",torso:"56,128 78,98 124,92 172,88 214,62 248,72 268,108 262,158 226,184 170,180 122,176 84,176 58,156",skin:fur.join("")})+limb([[232,104,36],[256,94,32],[272,92,26]])+[[226,84],[240,96],[232,112],[250,112],[222,126],[244,128]].map(p=>ln(`${p[0]},${p[1]} ${p[0]-5},${p[1]+7} ${p[0]-13},${p[1]+10}`,1.3,.5)).join("")+hl("214,66 236,68 254,78",2.6,.5)+G(278,92,1.02,4,HEAD.bear({ribs:use("bone",()=>[0,1,2].map(i=>limb([[30+i*10,-6,2.4],[37+i*10,14,3.4],[35+i*10,32,3.2],[24+i*10,48,1.4]],0,.9)).join(""))})))});
a.leo=use("bronze",()=>{const nk=(p,x,y,s,r)=>neck(p)+spots(p.slice(1).map(q=>[q[0]-3,q[1]+2]).concat([[ (p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2]]),4)+G(x,y,s,r,HEAD.cat()+spots([[-12,-14],[-2,-24],[2,-2],[10,-32],[-8,8]],3.6));
 return ground()+rock+wing(150,110,.8,-34,1)+wing(190,106,.72,-14,1)+tail([[68,122,6],[40,130,5],[22,110,4.5],[26,82,4],[40,66,2]])+spots([[40,127],[25,108],[27,84]],3)+body({skin:spots(BSP),torso:"66,124 92,107 140,110 190,103 232,102 254,126 248,154 220,170 170,160 128,156 90,166 66,150"})+spots([[92,150],[102,168],[232,150],[240,172],[88,196],[248,196]],4.4)
 +nk([[214,118,17],[206,86,12],[216,58,11]],222,58,.62,-10)+nk([[226,118,17],[238,84,12],[262,56,11]],266,54,.62,-6)+wing(150,118,.78,-30)+wing(192,120,.7,-16)+nk([[236,128,18],[262,126,13],[284,130,12]],288,132,.66,8)+nk([[230,120,19],[254,102,14],[278,92,13]],284,92,.72,0)});
const ironBody=(x="")=>body({fat:4,ps:1.15,claw:"claw",torso:"58,126 84,102 138,100 190,92 234,92 262,120 256,160 222,180 170,172 126,168 86,174 60,154",skin:[[96,104],[122,101],[148,99],[174,95],[200,93]].map(([x,y])=>`<path d="M${x-14} ${y}Q${x-22} ${y+34} ${x-6} ${y+66}" fill="none" stroke="#070c11" stroke-width="2" stroke-opacity=".7"/><path d="M${x-11} ${y+2}Q${x-19} ${y+34} ${x-4} ${y+64}" fill="none" stroke="#b6c7d4" stroke-width="1" stroke-opacity=".45"/>`+[14,32,50].map(k=>`<circle cx="${x-10}" cy="${y+k}" r="2" fill="#b6c7d4" stroke="#070c11" stroke-width=".7"/>`).join("")).join(""),back:x+[74,96,118,140,162,184,206].map((q,i)=>horn(q,106-i*2,22,110,20,7,"iron")).join("")});
/* 十角扇形 */
const ten=(k=1,o={})=>[...Array(10)].map((_,i)=>i).sort((p,q)=>Math.abs(q-4.5)-Math.abs(p-4.5)).map(i=>o.skip&&o.skip.includes(i)?"":horn(-24+i*5.2,-22-Math.sin((i+.5)/10*Math.PI)*14,(o.len||46)*k,140-i*10.5,i<5?14:-14,o.w||4.6,o.pal||"claw",o.cr)).join("");
a.b4=use("iron",()=>ground()+rock+tail([[64,126,9],[38,130,7],[20,112,5.5],[22,84,4],[40,66,.2]])+ironBody()+limb([[230,122,30],[254,100,24],[268,92,22]])+ln("236,94 246,114 238,140",2,.7)+ln("252,86 262,104 254,128",2,.7)+G(272,94,1.06,0,ten()+HEAD.drake({iron:1,eye:"#ff8a5a"})));
/* 近看：獸頭與十角 */
const bust=(c)=>limb([[70,262,64],[104,206,50],[140,170,42]])+[0,1,2,3].map(i=>ln(`${46+i*24},${226-i*20} ${78+i*20},${234-i*18} ${106+i*17},${250-i*20}`,2.2,.6)).join("")+c;
a.d10=use("iron",()=>bust(G(150,176,2.02,0,ten(1,{len:52,w:4.8})+HEAD.drake({iron:1,eye:"#ff8a5a"}))));
a.lh7=use("iron",()=>{const lh=horn(0,0,50,84,-8,8.5,"clay")+G(2,-17,.42,0,use("clay",()=>eye(-9,-3,.8,"#fff")+eye(9,-3,.8,"#fff")))+'<path d="M-3 -8Q3 -12 9 -8Q3 -1 -3 -8Z" fill="#3a0a0a" stroke="#1f0c07" stroke-width=".8"/>';
 return bust(G(150,176,2.02,0,ten(1,{len:50,w:4.8,skip:[5,6,7]})+G(8,-33,1.08,0,lh)+HEAD.drake({iron:1,eye:"#ff8a5a"})))+[[262,40,20,-30],[306,84,70,24],[318,34,-10,20]].map(h=>G(h[0],h[1],1.6,h[2],horn(0,0,34,90,-14,4.8,"claw")+use("claw",()=>`<path d="M-5 0L-3 5L0 1L3 6L5 0Z" fill="#6b3a18"/>`))).join("")+[[206,40],[216,30],[226,24]].map((p,i)=>`<path d="M${p[0]} ${p[1]+14}q8 -10 18 -12" fill="none" stroke="#cf7f62" stroke-opacity=".6" stroke-width="1.500" stroke-dasharray="3 4"/>`).join("")});
/* 但以理八章 */
a.ram=use("silver",()=>ground()+rock+tail([[66,120,8],[52,132,7],[50,148,4]])+body({hoof:1,torso:fleece,skin:wool(WL)})+limb([[230,122,27],[252,98,20],[266,86,18]])+wool([[230,112],[242,96],[246,122],[256,104]],7)+horn(262,62,58,112,64,8,"horn")+G(274,82,.98,6,HEAD.goat({sheep:1}))+horn(272,58,84,98,52,9.5,"horn"));
const goatHead=(h)=>h+HEAD.goat();
a.goat=use("bronze",()=>{const hair=[];for(let i=0;i<30;i++){const x=88+(i*41)%150,y=112+(i*19)%44;hair.push(ln(`${x},${y} ${x-9},${y+3} ${x-17},${y+2}`,1.2,.45))}
 return [[8,206,74],[30,222,60],[4,236,96],[150,214,44],[186,226,70]].map(l=>`<path d="M${l[0]} ${l[1]}h${l[2]}" stroke="#d08a52" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>`).join("")
 +`<path d="M20 248H340" stroke="#2f4250" stroke-width="1.500"/><ellipse cx="180" cy="248" rx="110" ry="5" fill="#000" fill-opacity=".45"/>`
 +tail([[72,114,7],[54,102,7],[42,104,.2]])+body({hoof:1,leg:"run",torso:"66,122 90,102 140,104 190,96 230,96 254,118 246,146 214,162 170,154 128,150 90,156 66,142",skin:hair.join("")})+ln("110,110 118,130 106,150",1.5,.5)+hl("88,107 140,109 190,101 224,101",2.4)
 +limb([[228,120,25],[256,96,18],[272,82,17]])+[[238,104],[250,94],[244,118],[258,106]].map(p=>ln(`${p[0]},${p[1]} ${p[0]-8},${p[1]+6} ${p[0]-12},${p[1]+14}`,1.2,.5)).join("")+G(280,80,.94,2,horn(12,-28,82,74,-22,9.5,"horn")+HEAD.goat())
 +'<circle cx="50" cy="22" r="50" fill="#0c1218" stroke="#5c3a22" stroke-width="1.500"/>'+G(38,36,.72,0,[[-12,-26,128,16],[-3,-32,106,8],[14,-30,72,-8],[22,-22,50,-16]].map(h=>horn(h[0],h[1],40,h[2],h[3],5.5)).join("")+HEAD.goat()+use("horn",()=>fill("M1 -28L3 -40L6 -36L9 -42L11 -28Z",0,.9)))});
a.lh8=use("bronze",()=>bust(G(158,172,1.95,-6,horn(-12,-26,50,130,18,7)+horn(-3,-32,56,108,8,7)+horn(12,-31,56,76,-8,7)+horn(21,-23,50,38,-12,7)+HEAD.goat()+use("horn",()=>fill("M0 -29L2 -38L5 -34L8 -39L10 -29Z",0,.9))+G(20,-60,1,0,horn(0,0,40,22,62,5,"clay")))));
/* 撒迦利亞：四角 */
const HZ=[["h1","gold"],["h2","silver"],["h3","bronze"],["h4","iron"]];
const four=(on)=>rock+HZ.map(([i,p],k)=>`<g opacity="${on===i?1:.34}">${on===i?`<ellipse cx="${66+k*76}" cy="150" rx="58" ry="100" fill="url(#k-gl)" opacity=".5"/>`:""}${horn(52+k*76,226,on===i?196:158,96,-34,on===i?25:20,p)}${use(p,()=>F(`${26+k*76},228 ${36+k*76},216 ${52+k*76},212 ${70+k*76},217 ${80+k*76},229 ${66+k*76},236 ${38+k*76},236`))}</g>`).join("");
HZ.forEach(([i])=>a[i]=four(i));
a.smith4=rock+use("iron",()=>fill("M70 234Q62 180 80 122L88 104L94 118L102 96L108 116L118 104L120 122Q112 176 126 232Q98 246 70 234Z",0)+[0,1,2,3,4].map(k=>ln(`${72+k*2},${212-k*19} 96,${221-k*19} ${121-k},${210-k*19}`,2,.5)).join(""))+use("iron",()=>[[150,86,30],[60,92,-40],[176,122,70],[42,136,200]].map(s=>G(s[0],s[1],1,s[2],fill("M-9 5L-3 -9L10 -4L6 8Z"))).join(""))+[-70,-45,-20,5,30].map(d=>`<path d="M118 100l${R(Math.cos(rad(d-70))*38)} ${R(Math.sin(rad(d-70))*38)}" stroke="#9fe3d6" stroke-width="2" stroke-opacity=".7" stroke-dasharray="8 6"/>`).join("")+G(196,92,1.25,-38,use("bronze",()=>limb([[0,-10,6],[4,50,6.5],[0,118,8]])+ln("-4,70 6,74",2)+ln("-4,80 6,84",2)+ln("-5,90 6,94",2))+use("wool",()=>fill("M-46 -34L30 -34Q42 -22 42 -14Q42 -4 30 8L-46 8Q-50 -14 -46 -34Z",0,1.4)+ln("-34,-34 -36,-14 -34,8",1.6)+ln("24,-34 28,-14 24,8",1.6)+hl("-30,-28 0,-28 20,-28",3,.9)));
/* 啟示錄 */
a.heads=use("iron",()=>{const hills=[...Array(7)].map((_,i)=>{const x=6+i*50;return `<path d="M${x-14} 262Q${x+6} ${206-(i%3)*10} ${x+26} ${200-(i%2)*14}Q${x+48} ${208} ${x+66} 262Z" fill="${i%2?"#1c2a34":"#243542"}" stroke="#3d5464" stroke-width="1.500"/>`}).join("");
 return `<g transform="translate(0 6)">${seven(180,206,"drake",0,{k:1.28,s:.62,iron:1,eye:"#ff8a5a",pal:i=>i<5?"irond":i===6?"red":"iron"})}</g>`+hills});
const DSC=[];for(let r=0;r<4;r++)for(let i=0;i<9;i++)DSC.push([84+i*19+(r%2)*9,114+r*15]);
const scales=l=>l.map(([x,y])=>`<path d="M${x-8} ${y-3}Q${x} ${y+11} ${x+8} ${y-3}" fill="none" stroke="${PAL[P][3]}" stroke-opacity=".5" stroke-width="1.300"/>`).join("");
a.drag=use("red",()=>[[20,22,5],[60,14,3],[330,20,4],[346,120,5],[24,60,3]].map(s=>star(...s,.7)).join("")+`<g transform="translate(-6 0)">`+tail([[80,160,20],[46,176,16],[22,156,12],[20,122,9],[40,98,6],[30,74,.2]])+[[46,84,7],[8,92,6],[60,112,6],[2,130,5],[44,140,5],[10,60,4.5]].map(s=>star(...s)).join("")
 +seven(208,146,"drake",1,{k:1.02,s:.52})+body({fat:3,claw:"iron",torso:"62,148 88,124 136,124 184,112 226,112 252,134 248,164 218,178 170,176 126,176 86,182 62,170",skin:scales(DSC.filter(p=>p[1]>126))})+[88,108,128,148].map((q,i)=>horn(q,130-i*3,18,112,20,6,"red")).join("")+"</g>");
a.sea=use("sea",()=>`<circle cx="180" cy="120" r="130" fill="url(#k-gl)" opacity=".25"/>`+seven(204,146,"cat",2,{k:1.02,s:.52})+body({fat:5,ps:1.2,claw:"iron",torso:"50,150 80,122 136,122 184,110 226,110 254,134 250,168 218,184 170,180 126,180 86,184 56,176",skin:spots(BSP.map(p=>[p[0],p[1]+16]))})+waves(206));
a.scar=use("scar",()=>`<ellipse cx="180" cy="246" rx="170" ry="40" fill="url(#k-fire)"/>`+tail([[66,144,9],[40,150,7],[22,130,5.5],[26,104,4],[44,92,.2]])+seven(206,146,"cat",0,{k:1.02,s:.54,eye:"#ffd76a"})+body({fat:4,claw:"iron",torso:"56,146 84,122 136,122 184,112 226,112 254,134 250,166 218,182 170,178 126,178 86,184 58,170",skin:scales(DSC.filter(p=>p[1]>126))})+'<path d="M0 240L36 230L58 242L96 232L120 246L170 238L206 248L246 234L284 244L318 230L360 240V262H0Z" fill="#160a0c" stroke="#7a2a22" stroke-width="1.500"/>');
a.r10=use("sea",()=>`<circle cx="180" cy="110" r="120" fill="url(#k-gl)" opacity=".22"/>`+[4.5,0].map(()=>"").join("")+[...Array(10)].map((_,i)=>i).sort((p,q)=>Math.abs(q-4.5)-Math.abs(p-4.5)).map(i=>horn(58+i*27,214-Math.sin((i+.5)/10*Math.PI)*24,138,112-i*4.900,i<5?-10:10,11.5,"horn",1.15)).join("")+F("20,262 30,222 64,206 110,194 180,186 250,194 296,206 330,222 340,262")+spots([[60,232],[86,216],[112,236],[136,208],[160,230],[186,206],[208,234],[232,212],[256,236],[282,218],[306,238]],8));
a.earth=use("clay",()=>ground()+'<path d="M0 240L50 234L84 242L130 236L190 243L250 235L300 242L360 236V262H0Z" fill="#1d1512" stroke="#6b4638" stroke-width="1.500"/>'+tail([[66,122,8],[46,128,6],[32,150,5],[40,172,.2]])+body({hoof:1,torso:fleece,skin:wool(WL)})+limb([[230,122,27],[252,98,20],[266,88,18]])+wool([[230,112],[242,96],[246,122],[256,104]],7)+G(272,90,1.04,0,horn(-8,-28,34,122,40,6.5)+HEAD.drake({eye:"#ffd76a"}).replace(/^/,"")+horn(6,-32,36,100,34,7))+wool([[256,62],[266,56]],7));
a.lamb=use("wool",()=>`<circle cx="190" cy="120" r="140" fill="url(#k-gl)"/>`+[...Array(24)].map((_,i)=>{const g=rad(i*15);return `<path d="M${R(276+Math.cos(g)*74)} ${R(84+Math.sin(g)*74)}L${R(276+Math.cos(g)*(i%2?88:98))} ${R(84+Math.sin(g)*(i%2?88:98))}" stroke="#9fe3d6" stroke-opacity=".5" stroke-width="1.500"/>`}).join("")+ground()+rock+tail([[66,120,8],[52,132,7],[50,148,4]])+body({hoof:1,torso:fleece,skin:wool(WL)})+limb([[230,122,27],[250,100,20],[262,88,18]])+wool([[230,112],[242,96],[256,104]],7)
 +'<path d="M238 128q8 8 18 6" fill="none" stroke="#b5383a" stroke-width="3" stroke-linecap="round"/>'
 +G(270,84,1.06,4,[0,1,2,3,4,5,6].map(i=>horn(-16+i*6.200,-24-Math.sin((i+.5)/7*Math.PI)*12,40,140-i*15,i<3?12:i>3?-12:0,5,"gold")).join("")+HEAD.goat({sheep:1,eye:"#fff"}).replace(/<g transform="translate\(14 -15\)[\s\S]*?<\/g>/,"")+[[2,-22],[13,-23],[8,-14],[19,-15],[14,-6],[25,-7],[33,2]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="4.300" ry="3" fill="#fff" stroke="#17332f" stroke-width="1"/><circle cx="${p[0]+.5}" cy="${p[1]}" r="1.600" fill="#1f7f74"/>`).join("")));
return a})();
