/* 大人像的圖。每一部分都以身體中線 x=0 畫右半，再鏡射成左半；改文字或消息不用動這個檔案。
   STATUE[部分] = {body:圖, out:外框, y:標示線高度, x:標示線起點} */
const STATUE=(function(){
const R=n=>Math.round(n*10)/10,
 both=s=>`<g>${s}</g><g transform="scale(-1 1)">${s}</g>`,
 f=(d,m,x="")=>`<path d="${d}" fill="url(#g-${m})" ${x}/>`,
 l=(d,w=1,o=.6)=>`<path d="${d}" fill="none" stroke="#0b0f13" stroke-width="${w}" stroke-opacity="${o}" stroke-linecap="round" stroke-linejoin="round"/>`,
 hi=(d,w=1,o=.5)=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-opacity="${o}" stroke-linecap="round"/>`,
 dot=(x,y,r,m)=>`<circle cx="${R(x)}" cy="${R(y)}" r="${r}" fill="url(#g-${m})" stroke="#0b0f13" stroke-opacity=".6" stroke-width=".8"/>`,
 ros=(x,y,r,m)=>dot(x,y,r,m)+[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return l(`M${R(x)} ${R(y)}L${R(x+Math.cos(a)*r*.8)} ${R(y+Math.sin(a)*r*.8)}`,.6,.55)}).join("")+`<circle cx="${R(x)}" cy="${R(y)}" r="${R(r*.28)}" fill="#fff" fill-opacity=".55"/>`,
 curl=(x,y,r)=>l(`M${R(x-r)} ${R(y+r*.4)}A${r} ${r} 0 1 1 ${R(x+r*.7)} ${R(y+r*.7)}A${R(r*.6)} ${R(r*.6)} 0 1 1 ${R(x)} ${R(y-r*.2)}`,.9,.62);
/* 金頭：高冠、捲髮、長鬚 */
const crown="M0 30Q14 30 25 35Q29 62 33 94L0 98Z",hair="M31 90Q47 98 47 126Q50 150 45 176L27 180Q30 132 31 90Z",face="M0 92L32 91Q35 116 29 140L0 150Z",beard="M30 118Q34 146 29 170Q28 194 23 207Q11 213 0 213L0 143Q8 144 13 139Q21 131 30 118Z";
let hc="",bc="";
for(let y=108;y<178;y+=10)for(let x=35;x<46;x+=8)hc+=curl(x+(y%20?0:1.5),y,3.6);
for(let y=156,k=0;y<208;y+=9,k++)for(let x=k%2?4:0;x<27-(y-156)*.09;x+=8)bc+=curl(x+1,y,3.5);
let cf="",cr="";for(let x=5;x<28;x+=6)cf+=l(`M${x} 46Q${x+1} 62 ${R(x*1.12)} 78`,.8,.4);for(let x=0;x<30;x+=9.4)cr+=ros(x,87,4.2,"gold");
/* 眼睛照古代石像：眼窩凹下，眼瞼厚而突起，眼球是同一材質，只淺刻虹膜；兩眉在鼻樑相連，刻人字紋 */
const brow=f("M0 104.500Q5 104 9 100.500Q18 96.500 30 105.500L30.500 109Q18 101.500 10 105.500Q5 108.500 0 109Z","gold")+l("M0 109Q5 108.500 10 105.500Q18 101.500 30.500 109",1.1,.7)+l("M0 104.500Q5 104 9 100.500Q18 96.500 30 105.500",.8,.5)+[2.5,6,9.5,13,16.5,20,23.5,27].map((x,k)=>{const y=[106.7,105.8,103.2,101.4,100.9,101.6,103.4,105.8][k];return l(`M${x-1.2} ${y-1.700}L${x+.9} ${y}L${x-1.2} ${y+1.700}`,.7,.5)}).join(""),
 eye=`<path d="M4 116Q14 104.500 28 115.500Q15 126.500 4 116Z" fill="#5a3a08" fill-opacity=".55"/>`
 +f("M4.500 116Q14 105.500 27.500 115.500Q15 125.500 4.500 116Z","gold")+`<path d="M7.500 116Q15 109 24.500 115.500Q15.500 122.500 7.500 116Z" fill="url(#g-eye)" stroke="#2b1b02" stroke-opacity=".8" stroke-width="1.100"/>`
 +`<circle cx="15.800" cy="115.600" r="3.700" fill="none" stroke="#2b1b02" stroke-opacity=".5" stroke-width=".800"/><circle cx="15.800" cy="115.600" r="1" fill="#2b1b02" fill-opacity=".45"/>`
 +hi("M8 112Q15 106.800 23.500 111.800",.9,.6)+l("M8 121.500Q16 126 25 119.500",.8,.4)+l("M27.500 115.500L30 117",.9,.5);
const head='<path d="M-1.500 31H1.500V212H-1.500Z" fill="#f6da90"/>'+both(f(hair,"gold")+hc+f(face,"gold2")+f(crown,"gold")+l("M0 45L26.5 45",1.2)+l("M0 40L26 40",.8)+cf+l("M0 79L31 78",1.2)+l("M0 96L33 94",1.4)+cr
 +f("M33 112Q40 108 39 119Q38 128 33 127Z","gold2")+l("M35 114Q38 116 35 123",.8)
 +brow+eye
 +l("M4 110Q3 124 7 131Q5 135 0 135",1.1,.6)+hi("M1 108L1 130",1.6,.55)
 +f(beard,"gold")+bc+l("M0 139Q9 136 18 143Q12 145 6 142",1.6,.6)+`<path d="M0 146Q7 144 11 147Q6 151 0 151Z" fill="#8f6414"/>`+l("M0 148L10 147",.9,.8));
/* 銀胸和膀臂 */
const torso="M0 184L28 178Q52 181 68 190Q71 222 62 256Q55 290 53 322L0 328Z",arm="M56 184Q88 183 96 214Q103 250 97 286Q101 330 93 384L73 384Q73 336 74 300Q64 262 64 230Z",hand="M72 382L94 382Q100 402 95 420Q92 434 82 434Q74 432 73 418Q68 402 72 382Z";
const chest=both(f(torso,"silver")+l("M4 246Q32 270 61 238",1.8,.55)+hi("M8 240Q32 260 56 234",1,.35)+l("M12 270Q30 278 50 266",1,.35)+l("M12 288Q30 296 52 284",1,.35)+l("M12 306Q30 313 51 302",1,.35)
 +f("M0 226Q30 222 47 186L30 180Q22 204 0 208Z","silver2")+l("M0 214Q25 210 35 182",.9)+l("M0 220Q28 216 41 184",.9)+[0,1,2,3].map(i=>dot([3,17,27,35][i],[217,213,204,193][i],2.1,"silver")).join("")
 +f(arm,"silver")+l("M66 200Q78 194 92 212",1,.35)+l("M70 232Q82 244 97 236",1,.4)+hi("M86 196Q94 214 94 240",1.6,.4)+l("M74 298Q84 306 96 292",1.1,.45)+l("M82 312Q86 340 82 366",.9,.35)
 +f("M66 256L99.500 254L98.500 270L69 272Z","silver2")+l("M67 260L99 258",.8)+l("M69 268L98.500 266",.8)+ros(83,263,5,"silver")
 +f("M73 362L96 362L94 382L72.500 382Z","silver2")+l("M73 367L95.500 367",.8)+l("M73 377L94.500 377",.8)+ros(84,372,4.4,"silver")
 +f(hand,"silver")+l("M76 404Q86 399 96 404",1,.5)+l("M79 405L79 430",1,.55)+l("M85 403L85 433",1,.55)+l("M91 403L91 430",1,.55)+f("M72 392Q66 402 70 414Q75 418 78 410L77 396Z","silver2"))+l("M0 230L0 324",1.4,.5)+ros(0,226,7,"silver");
/* 銅腹和腰股：肌肉甲與垂條 */
const abs="M0 326L53 320Q48 348 52 380L0 384Z";let st1="",st2="";
for(let i=0;i<5;i++){const a=i*11.6,b=a+11.6,k=1.17;st2+=f(`M${R(a)} 396L${R(b)} 396L${R(b*k)} 494Q${R((a+b)/2*k)} 506 ${R(a*k)} 494Z`,"bronze2")+l(`M${R((a+b)/2)} 440L${R((a+b)/2*k)} 486`,.8,.4)+dot((a+b)/2*k,490,2.2,"bronze");
 st1+=f(`M${R(a)} 392L${R(b)} 391L${R(b*1.07)} 436Q${R((a+b)/2*1.07)} 446 ${R(a*1.07)} 436Z`,"bronze")+l(`M${R(a+3)} 398L${R(a*1.07+3)} 433`,.7,.35)+ros((a+b)/2*1.06,431,3,"bronze")}
const belly=both(f(abs,"bronze")+l("M4 332Q18 328 25 334Q27 344 20 347L3 347",1.2,.5)+l("M3 351L21 351Q27 356 23 366L3 367",1.2,.5)+hi("M6 334Q15 332 21 336",1,.45)+hi("M6 354L19 354",1,.45)+l("M32 330Q42 346 34 372",1.1,.45)+l("M41 330Q48 346 43 368",.9,.35)
 +st2+st1+f("M0 376L55 373L58 395L0 398Z","bronze2")+l("M0 381L56 378",1)+l("M0 393L57.500 390",1)+[16,31,46].map(x=>ros(x,386-x*.04,4.6,"bronze")).join(""))+l("M0 330L0 374",1.3,.55)+dot(0,360,1.8,"bronze2")+ros(0,387,9.500,"bronze");
/* 鐵腿：護膝與脛甲 */
const leg="M5 486L64 486Q66 528 56 552Q66 588 56 640Q50 674 49 706L17 706Q17 668 12 632Q5 590 12 552Q4 522 5 486Z";let riv="";
for(let y=582;y<690;y+=17)riv+=dot(17-(y>640?-2:0),y,1.6,"iron2")+dot(56-(y-582)*.075,y,1.6,"iron2");
const legs=both(f(leg,"iron")+l("M20 500Q24 520 18 536",1,.4)+l("M50 500Q48 520 52 536",1,.4)+f("M14 566Q34 580 56 566Q62 594 54 632Q49 664 48 694L19 694Q19 660 15 630Q9 594 14 566Z","iron2")+l("M34 576L33 690",1.6,.6)+hi("M31 580L30.500 686",1.2,.4)+l("M17 600Q34 612 58 600",.9,.4)+l("M17 640Q34 650 53 640",.9,.4)+l("M20 680Q34 686 48 680",1.1,.5)+riv
 +f("M13 540Q34 520 57 540Q60 562 35 576Q10 562 13 540Z","iron")+l("M19 543Q35 530 51 543",1,.5)+ros(35,552,7,"iron2")+hi("M20 538Q34 527 48 536",1.2,.45));
/* 半鐵半泥的腳：鐵中摻泥，有裂縫 */
const foot="M16 704L50 704Q53 722 66 738Q72 746 71 756L6 756Q5 742 11 732Q17 720 16 704Z",
 clay=(d)=>`<path d="${d}" fill="url(#g-clay)" stroke="#0b0f13" stroke-width="1" stroke-opacity=".7"/>`;
const crackR=l("M30 704L27 716L34 724L28 737L33 756",1.3,.8)+l("M34 724L48 729L52 742L64 745",1.1,.75)+l("M28 737L15 741",1,.7);
const feet=`<g>${f(foot,"iron")}${clay("M30 704L50 704Q52 718 60 731L48 729L34 724L27 716Z")}${clay("M28 737L33 756L6 756Q5 746 8 738L15 741Z")}${clay("M52 742L64 745L71 756L50 756Z")}${crackR}${dot(40,714,1,"clay")}${dot(17,749,1.1,"clay")}</g>
 <g transform="scale(-1 1)">${f(foot,"iron")}${clay("M16 704L30 704L27 716L34 724L28 737L15 741L8 738Q17 722 16 704Z")}${clay("M34 724L48 729L52 742L50 756L33 756L28 737Z")}${crackR}${dot(20,728,1.1,"clay")}${dot(42,742,1.2,"clay")}</g>`+both(hi("M20 708L46 708",1.2,.35));
/* 十個腳指頭：鐵與泥相間 */
const tw=[[5,16],[22,12.5],[35.5,11.5],[48,10.5],[59.5,10]];
const toe=(i,cl)=>{const[x,w]=tw[i],h=[24,22,20,18,16][i],d=`M${x} 755L${x+w} 755Q${R(x+w+1.5)} ${755+h*.7} ${R(x+w-1)} ${755+h-3}Q${R(x+w/2)} ${755+h+3} ${x+1} ${755+h-3}Q${x-1.5} ${755+h*.7} ${x} 755Z`;
 return `<path d="${d}" fill="url(#g-${cl?"clay":"iron"})" stroke="#0b0f13" stroke-width="1.100"/><path d="M${x+w*.24} ${755+h-10}Q${x+w/2} ${755+h-13} ${x+w*.76} ${755+h-10}L${x+w*.7} ${755+h-3}L${x+w*.3} ${755+h-3}Z" fill="#fff" fill-opacity="${cl?.24:.32}" stroke="#0b0f13" stroke-opacity=".5" stroke-width=".700"/>`+(cl?l(`M${x+w*.6} 756L${x+w*.45} 762L${x+w*.62} 766`,.9,.6):"")};
const T=[0,1,2,3,4],toes=`<g>${T.map(i=>toe(i,i%2)).join("")}</g><g transform="scale(-1 1)">${T.map(i=>toe(i,(i+1)%2)).join("")}</g>`;
/* 非人手鑿出的石頭 */
const SO="M-176 704L-166 676L-142 662L-114 668L-98 690L-96 716L-112 738L-142 746L-168 732Z";
const stone=`<g fill="none" stroke="#9fe3d6" stroke-linecap="round"><path d="M-186 610L-164 656" stroke-opacity=".35" stroke-width="2"/><path d="M-168 594L-140 646" stroke-opacity=".6" stroke-width="2.500"/><path d="M-146 598L-120 652" stroke-opacity=".35" stroke-width="2"/></g>
 <path d="${SO}" fill="#8fd3c6"/><g stroke="#0b0f13" stroke-opacity=".45" stroke-width="1"><path d="M-166 676L-142 662L-114 668L-134 690Z" fill="#dcfaf3"/><path d="M-176 704L-166 676L-134 690L-150 714Z" fill="#a9e6da"/><path d="M-114 668L-98 690L-112 706L-134 690Z" fill="#b9efe4"/><path d="M-150 714L-134 690L-112 706L-122 728Z" fill="#7cc3b5"/><path d="M-98 690L-96 716L-112 738L-122 728L-112 706Z" fill="#5a9f92"/><path d="M-176 704L-150 714L-142 746L-168 732Z" fill="#66ac9f"/><path d="M-150 714L-122 728L-112 738L-142 746Z" fill="#438175"/></g>`;
const mir=(...a)=>a.map(d=>`<path d="${d}"/><path d="${d}" transform="scale(-1 1)"/>`).join("");
const G=(id,a,b,c,d)=>`<linearGradient id="g-${id}" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="${a}"/><stop offset=".35" stop-color="${b}"/><stop offset=".8" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient>`;
return {
 defs:"<defs>"+G("gold","#fff0b8","#e9bd55","#a87418","#6e480b")+G("gold2","#ffe9a6","#efc766","#c48e2b","#8a5e14")+G("silver","#f7fafc","#c6d1da","#7f8e9b","#4e5b67")+G("silver2","#ffffff","#dbe4ea","#9caab6","#66747f")+G("bronze","#f2be8c","#c97f45","#8a4b20","#542a10")+G("bronze2","#e3a46c","#ad6733","#713a17","#45210c")+G("iron","#b4c3cf","#758795","#414f5b","#252e36")+G("iron2","#cad6df","#8d9fac","#53626e","#303b44")+G("clay","#eeb296","#cf7f62","#99523a","#6b3423")
  +'<radialGradient id="g-eye" cx=".45" cy=".4"><stop offset="0" stop-color="#fff0bd"/><stop offset=".7" stop-color="#dcae4c"/><stop offset="1" stop-color="#8f6419"/></radialGradient><radialGradient id="g-gl"><stop offset="0" stop-color="#9fe3d6" stop-opacity=".2"/><stop offset="1" stop-color="#9fe3d6" stop-opacity="0"/></radialGradient></defs>',
 back:'<path d="M-190 772L-150 640L-118 600L-92 632L-60 560L-20 500L22 566L52 540L96 640L128 620L176 772Z" fill="#9fe3d6" fill-opacity=".045"/><ellipse cx="0" cy="784" rx="112" ry="9" fill="#000" fill-opacity=".5"/><path d="M-190 782H200" stroke="#2a3946"/><path d="M-96 782L-84 789L-70 784L-58 792M80 782L92 790L104 785" fill="none" stroke="#2a3946" stroke-width="1.500"/><circle cx="-136" cy="704" r="66" fill="url(#g-gl)"/>',
 order:["stone","legs","feet","toes","belly","chest","head"],
 head:{body:head,out:mir(crown,hair,face,beard),x:48,y:120},
 chest:{body:chest,out:mir(torso,arm,hand,"M72 392Q66 402 70 414Q75 418 78 410L77 396Z","M66 256L99.500 254L98.500 270L69 272Z"),x:99,y:232},
 belly:{body:belly,out:mir(abs,"M0 376L55 373L58 395L70 498L66 504L0 506Z"),x:66,y:462},
 legs:{body:legs,out:mir(leg),x:60,y:604},
 feet:{body:feet,out:mir(foot),x:60,y:724},
 toes:{body:toes,out:mir("M4 755L70 755Q72 768 66 772L22 782L5 782Z"),x:71,y:764},
 stone:{body:stone,out:`<path d="${SO}"/>`,x:-136,y:768}
};
})();
