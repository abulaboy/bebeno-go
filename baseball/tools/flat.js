/* 球衣設計圖（平面、分層）→ PNG。之後交給 cloth.py 做成布。用法：node flat.js <輸出資料夾> [球衣id...] */
const fs=require('fs'),path=require('path'),vm=require('vm'),{Resvg}=require('@resvg/resvg-js');
const BB=process.env.BB||__dirname+'/..',REF=process.env.REF||__dirname;
let src=fs.readFileSync(BB+'/kit.js','utf8');
src=src.replace(/\}\)\((window|this)[^)]*\);?\s*$/,m=>'W.X={word,num,logoInner,RAINBOW,PURPLE,ORANGE,CREAM,TEAL,CORAL,YELLOW};'+m);
const w={};w.window=w;vm.runInNewContext(src,w);vm.runInNewContext(fs.readFileSync(BB+'/data.js','utf8'),w);
const {word,num,logoInner,RAINBOW,PURPLE,ORANGE,CREAM,TEAL,CORAL,YELLOW}=w.X;
const S=1.5,WD=1200,HT=1240,out=process.argv[2],only=process.argv.slice(3);fs.mkdirSync(out,{recursive:true});
const save=(n,inner,defs)=>{const s=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${WD} ${HT}" width="${WD}" height="${HT}"><defs>${defs||''}</defs>${inner}</svg>`;
 fs.writeFileSync(path.join(out,n+'.png'),new Resvg(s,{fitTo:{mode:'zoom',value:S},font:{loadSystemFonts:true}}).render().asPng())};
/* 版型 */
const HALF='C294,840 286,940 280,1052 C322,1096 440,1150 600,1154 C760,1150 878,1096 920,1052 C914,940 906,840 906,700 C906,600 908,520 914,446 C892,380 884,270 886,176 C834,146 780,124 720,106';
const ARM='C308,270 308,380 286,446 C292,520 294,600 294,700';
const G={
 front:`M480,106 C420,124 366,146 314,176 C316,270 308,380 286,446 C292,520 294,600 294,700 ${HALF} C700,176 664,238 600,276 C536,238 500,176 480,106 Z`,
 back:`M480,106 C420,124 366,146 314,176 C316,270 308,380 286,446 C292,520 294,600 294,700 ${HALF} C660,146 540,146 480,106 Z`,
 inner:'M480,106 C540,138 660,138 720,106 C700,176 664,238 600,276 C536,238 500,176 480,106 Z',
 slv:'M322,172 C252,206 214,262 176,338 C146,398 104,470 60,540 C104,580 172,618 236,636 C256,580 276,520 300,440 C318,360 322,260 322,172 Z',
 cuff:'M60,540 C104,580 172,618 236,636 L257,572 C196,554 138,520 95,483 Z'};
const NECKF='M480,106 C500,176 536,238 600,276 C664,238 700,176 720,106';
/* 底紋（比網頁版更細） */
function mandala(id,c){let s='';const R=(n,f)=>{let r='';for(let k=0;k<n;k++)r+=`<g transform="rotate(${k*360/n})">${f}</g>`;return r};
 const big=R(16,'<path d="M0,-70 C9,-58 9,-46 0,-38 C-9,-46 -9,-58 0,-70Z M0,-62 V-46"/>')+R(8,'<path d="M0,-36 C10,-28 10,-16 0,-9 C-10,-16 -10,-28 0,-36Z M0,-29 C4,-24 4,-18 0,-14 C-4,-18 -4,-24 0,-29Z"/>')+'<circle r="7"/><circle r="3"/><circle r="37"/><circle r="72"/><circle r="76" stroke-dasharray="1 5" stroke-width="2.6" stroke-linecap="round"/>'+R(16,'<circle cy="-82" r="3"/>');
 const sm=R(8,'<path d="M0,-34 C6,-26 6,-16 0,-8 C-6,-16 -6,-26 0,-34Z"/>')+'<circle r="5"/><circle r="36"/>'+R(12,'<circle cy="-41" r="2.2"/>');
 return `<pattern id="${id}" width="180" height="180" patternUnits="userSpaceOnUse" patternTransform="scale(.72)"><g fill="none" stroke="${c}" stroke-width="1.7"><g transform="translate(90,90)">${big}</g>${[[0,0],[180,0],[0,180],[180,180]].map(q=>`<g transform="translate(${q})">${sm}</g>`).join('')}<path d="M90,0 q9,9 0,18 q-9,-9 0,-18 M90,162 q9,9 0,18 q-9,-9 0,-18 M0,90 q9,9 18,0 q-9,-9 -18,0 M162,90 q9,9 18,0 q-9,-9 -18,0"/></g></pattern>`}
function pat(id,p){const c=p.c;
 if(p.t==='mandala')return mandala(id,c);
 if(p.t==='pin')return `<pattern id="${id}" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M18,0V36" stroke="${c}" stroke-width="2.6"/></pattern>`;
 if(p.t==='grid')return `<pattern id="${id}" width="96" height="96" patternUnits="userSpaceOnUse"><path d="M0,48H96M48,0V96" stroke="${c}" stroke-width="1.8" fill="none"/><path d="M0,0H96M0,0V96" stroke="${c}" stroke-width="1.6" stroke-dasharray="3 7" fill="none"/><path d="M44,0h8M44,24h8M44,72h8M0,44v8M24,44v8M72,44v8" stroke="${c}" stroke-width="1.6"/></pattern>`;
 const cs=p.cs||[c];let s='';
 if(only_snow)[[20,24,9],[96,54,6],[140,16,10],[52,104,7],[122,122,9],[24,146,5],[82,156,8],[156,86,6]].forEach(q=>{let f='';for(let k=0;k<6;k++)f+=`<path transform="rotate(${k*60})" d="M0,0V${-q[2]}M0,${-q[2]*.55}l${q[2]*.3},${-q[2]*.3}M0,${-q[2]*.55}l${-q[2]*.3},${-q[2]*.3}"/>`;s+=`<g transform="translate(${q[0]},${q[1]})" stroke="${cs[0]}" stroke-width="1.7" stroke-linecap="round" fill="none">${f}</g>`});
 else [[16,20,6],[80,44,4.6],[120,12,7],[44,88,5.4],[104,104,6],[20,124,4],[68,132,6.6],[132,72,4.6]].forEach((q,i)=>s+=`<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="${cs[i%cs.length]}"/>`);
 return `<pattern id="${id}" width="${only_snow?170:144}" height="${only_snow?170:144}" patternUnits="userSpaceOnUse">${s}</pattern>`}
let only_snow=false;
/* 袖口花邊：單元 128×70 */
function trim(cf){const a=cf.a||TEAL,b=cf.b||'#f4a92c',c=cf.c||'#e8607f',d=cf.d||PURPLE,e=cf.e||'#1f9187';let s='';
 if(cf.t==='stripe')return `<rect width="128" height="70" fill="${b}"/><rect y="8" width="128" height="17" fill="${a}"/><rect y="33" width="128" height="17" fill="${cf.c||a}"/><rect y="58" width="128" height="5" fill="${a}"/>`;
 if(cf.t==='solid')return `<rect width="128" height="70" fill="${a}"/><rect y="52" width="128" height="8" fill="${b}"/>`;
 s=`<rect width="128" height="70" fill="${b}"/><rect width="128" height="13" fill="${a}"/><rect y="57" width="128" height="13" fill="${a}"/><path d="M0,14.5H128M0,55.5H128" stroke="${d}" stroke-width="3"/>`;
 for(let x=5;x<128;x+=10.67)s+=`<circle cx="${x}" cy="6.3" r="2.3" fill="${b}"/><circle cx="${x}" cy="63.7" r="2.3" fill="${b}"/>`;
 for(const m of[1,-1])s+=`<g transform="translate(64,35) scale(${m},1)"><path d="M17,0 C24,-14 36,-15 42,-13 C38,-4 28,1 17,0Z M17,2 C24,14 36,15 42,13 C38,5 28,1 17,2Z" fill="${e}"/><path d="M20,-1.5 L37,-10 M20,3 L37,10" stroke="${b}" stroke-width="1.1"/></g>`;
 let f='';for(let k=0;k<8;k++)f+=`<path transform="rotate(${k*45})" d="M0,-4 C6,-8 6.5,-16 0,-18 C-6.5,-16 -6,-8 0,-4Z" fill="${c}" stroke="${d}" stroke-width=".9"/>`;
 s+=`<g transform="translate(64,35)">${f}<circle r="5.4" fill="${b}" stroke="${d}" stroke-width="2"/></g>`;
 for(const x of[0,128])s+=`<g transform="translate(${x},35)"><path d="M-16,0 L0,-17 L16,0 L0,17Z" fill="${d}"/><path d="M-10,0 L0,-11 L10,0 L0,11Z" fill="${a}"/><circle r="3.4" fill="${b}"/></g>`;
 return s}
const rng=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const HC=['#ff3f92','#f9c22e','#0fb0a4','#8a4fd0','#f57f17','#76d04b','#2f98ff'];
function splash(r,n,x0,x1,y0,y1){let s='';for(let k=0;k<n;k++){const x=x0+((k*.618+r()*.18)%1)*(x1-x0),y=y0+(k+r())/n*(y1-y0),R=26+r()*62,c=HC[Math.floor(r()*6.99)];const m=22,Q=[];for(let i=0;i<m;i++){const a=i/m*6.2832,q=R*(i%2?.62+.22*r():.8+.62*r()*r()+.05);Q.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}let d='';Q.forEach((p,i)=>{const n=Q[(i+1)%m],e=[(p[0]+n[0])/2,(p[1]+n[1])/2].map(v=>v.toFixed(1));if(!i){const l=Q[m-1];d='M'+[(p[0]+l[0])/2,(p[1]+l[1])/2].map(v=>v.toFixed(1))}d+='Q'+p.map(v=>v.toFixed(1))+' '+e});
  s+=`<path d="${d}Z" fill="${c}" stroke="${c}" stroke-width="14" stroke-linejoin="round" opacity=".72"/>`;
  for(let i=0;i<22;i++){const a=r()*6.283,q=R*(1+r()*1.1),z=1+r()*r()*8;s+=`<circle cx="${(x+Math.cos(a)*q).toFixed(0)}" cy="${(y+Math.sin(a)*q).toFixed(0)}" r="${z.toFixed(1)}" fill="${c}" opacity=".85"/>`}}return s}
const mir=s=>`<g transform="translate(1200,0) scale(-1,1)">${s}</g>`;
const dk=h=>{const n=parseInt(h.slice(1),16),l=(.3*(n>>16)+.59*(n>>8&255)+.11*(n&255));return l<110};
const st=(d,c,o)=>`<path d="${d}" fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="1.8" stroke-dasharray="6.5 4"/>`;
const fit=(m,cx,cy,W,H,bh,pad)=>{const s=Math.min(W/(m.w+pad),H/(bh+pad));return `translate(${cx-m.w*s/2},${cy-bh*s/2}) scale(${s})`};
const champ=fs.readFileSync(REF+'/champions.svg','utf8').replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').replace(/<title>.*?<\/title>/,'');
const pill='data:image/png;base64,'+fs.readFileSync(__dirname+'/pill_cut.png').toString('base64');
for(const U of w.BB_UNIFORMS){if(only.length&&!only.includes(U.id))continue;
 const u=U.spec,body=u.body,sl=u.sleeve||body,pipe=u.pipe,id=U.id,sc=dk(body)?'#ffffff':'#3a2c18',ssc=dk(sl)?'#ffffff':'#3a2c18',p=u.pat;only_snow=u.extra==='knit';
 const po=p?Math.min(1,(p.o||.6)*(p.t==='mandala'?1.25:1.05)):0;
 let defs=p?pat('p',p):'';defs+=`<linearGradient id="f" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${(p&&p.from||215)*2.1}" y2="${(p&&p.to||455)*2.25}"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="1240"><rect width="1200" height="1240" fill="url(#f)"/></mask><linearGradient id="sf" gradientUnits="userSpaceOnUse" x1="290" x2="120" y1="200" y2="470"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="sm" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="1240"><rect width="1200" height="1240" fill="url(#sf)"/></mask><clipPath id="s"><path d="${G.slv}"/></clipPath><clipPath id="c"><path d="${G.cuff}"/></clipPath>`;
 const cf=u.cuff||{t:'floral'};
 const slv=seed=>{const r=rng(seed);let s=`<path d="${G.slv}" fill="${sl}"/>`;if(p&&p.sleeve!==false)s+=`<path d="${G.slv}" fill="url(#p)" opacity="${po}" ${p.t==='mandala'?'mask="url(#sm)"':''}/>`;
  if(u.extra==='holi')s+=`<g clip-path="url(#s)">${splash(r,9,60,320,200,620)}</g>`;
  if(cf.t!=='none'){let tr='';for(let i=-1;i<3;i++)tr+=`<g transform="translate(${i*128},0)">${trim(cf)}</g>`;s+=`<g clip-path="url(#c)"><g transform="matrix(.87,.47,.45,-.86,52,548)">${tr}</g></g>`}
  return s+st('M99,475 C142,512 200,545 262,564',ssc,.5)+st('M66,530 C110,568 174,604 238,622',cf.t==='floral'?'#2a1a10':ssc,.45)};
 save(id+'.slvL',slv(5),defs);save(id+'.slvR',mir(slv(23)),defs);
 save(id+'.inner',`<path d="${G.inner}" fill="${u.inner||body}"/><path d="M480,106 C540,138 660,138 720,106 L716,126 C660,156 540,156 484,126 Z" fill="${pipe}"/><g transform="translate(562,160) scale(.63)"><rect x="-4" y="-4" width="128" height="88" rx="8" fill="#fff"/>${logoInner()}</g>`,defs);
 for(const v of['front','back']){const bk=v==='back';let s=`<path d="${G[v]}" fill="${body}"/>`;
  if(p)s+=`<rect width="1200" height="1240" fill="url(#p)" opacity="${po}" ${p.fade?'mask="url(#m)"':''}/>`;
  if(u.extra==='holi')s+=splash(rng(bk?77:u.seed||11),26,270,930,130,1140);
  if(u.extra==='map'){s+=`<g fill="none" stroke="${CREAM}" stroke-linecap="round"><path d="M330,940 C470,730 660,1080 868,860" stroke-width="5" stroke-dasharray="1 13"/><path d="M350,1070 C520,970 700,1130 846,1020" stroke-width="4" stroke-dasharray="1 13" opacity=".7"/></g>`;
   for(const q of[[330,940,ORANGE],[868,860,YELLOW],[846,1020,CORAL]])s+=`<ellipse cx="${q[0]+5}" cy="${q[1]+2}" rx="13" ry="4" opacity=".3"/><path transform="translate(${q[0]},${q[1]}) scale(2.3)" d="M0,0 C-7,-9 -10,-13 -10,-19 a10,10 0 1 1 20,0 C10,-13 7,-9 0,0Z" fill="${q[2]}" stroke="#06262c" stroke-width="1"/><circle cx="${q[0]}" cy="${q[1]-43}" r="9" fill="#fff"/>`}
  if(u.extra==='diya'){for(let k=0;k<11;k++){if(k===5)continue;const x=318+k*56.4,y=1052+Math.round(34*Math.sin(k/10*Math.PI));s+=`<g transform="translate(${x},${y}) scale(2.5)"><circle cy="-13" r="17" fill="#ffd45c" opacity=".08"/><circle cy="-13" r="11" fill="#ffd45c" opacity=".14"/><path d="M0,-4 C-6,-11 -2,-17 0,-23 C2,-17 6,-11 0,-4Z" fill="#ffb52e"/><path d="M0,-6 C-2.5,-10 -1,-13 0,-17 C1,-13 2.5,-10 0,-6Z" fill="#fff6c8"/><path d="M-11,-3 Q0,10 11,-3 Z" fill="${u.xc}"/><path d="M-11,-3 H11" stroke="#ffd45c" stroke-width="1.4"/><path d="M-6,1 h12" stroke="#fff3c4" stroke-width=".8" stroke-dasharray="1.2 1.6"/></g>`}
   s+='<path d="M286,1078 C340,1112 450,1150 600,1152 C750,1150 860,1112 914,1078" fill="none" stroke="#e9b949" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round"/>'}
  if(u.extra==='knit'){const px=9,rows=['1000000010000000','1100000111000001','0110001101100011','0011011000110110','0001110000011100','0000100000001000'],T=(x,y,c)=>`<rect x="${x}" y="${y}" width="${px+.3}" height="${px+.3}" fill="${c}"/>`;let k='<rect x="270" y="868" width="660" height="150" fill="#1f6b46"/><path d="M270,866H930M270,1020H930" stroke="#fff" stroke-width="7"/>';
   for(let x=0;x<74;x++)for(let y=0;y<6;y++){if(rows[y][x%16]==='1'){k+=T(268+x*px,882+y*px,'#fff')+T(268+x*px,996-y*px,'#fff')}}
   for(let x=0;x<74;x++)if(x%8===4)for(const q of[[0,-1],[0,1],[1,0],[-1,0],[0,0]])k+=T(268+(x+q[0])*px,939+q[1]*px,'#ffd45c');
   s+=k}
  /* 車縫線 */
  s+=st('M283,1036 C324,1078 440,1132 600,1136 C760,1132 876,1078 917,1036',sc,.42)+st('M326,180 C328,270 320,380 298,446',sc,.38)+st('M874,180 C872,270 880,380 902,446',sc,.38);
  if(!bk)s+=st('M562,268 V1140',sc,.34)+st('M638,268 V1140',sc,.34)+`<path d="M626,262 V1152" stroke="#000" stroke-opacity=".32" stroke-width="2.4"/>`;
  save(`${id}.${v}`,`<g clip-path="url(#b)">${s}</g>`,defs+`<clipPath id="b"><path d="${G[v]}"/></clipPath>`);
  /* 滾邊 */
  const line=(d,W,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${W}"/>`;let pp='';
  if(bk)pp=line('M466,110 C540,166 660,166 734,110',15,pipe)+(u.pipe2?line('M466,110 C540,166 660,166 734,110',4,u.pipe2):'');
  else for(const d of['M470,108 C492,184 526,246 582,284 V1156','M730,108 C708,184 674,246 618,284 V1156'])pp+=line(d,14,pipe)+(u.pipe2?line(d,4,u.pipe2):'');
  save(`${id}.${v}.pipe`,`<g clip-path="url(#b)">${pp}</g>`,`<clipPath id="b"><path d="${G[v]}"/></clipPath>`);
  /* 臂章 */
  if(u.patch!==false){const c=`<g transform="scale(.1) translate(-700,-440)">${champ}</g>`,g=`<image href="${pill}" x="-68" y="-23.5" width="136" height="47"/>`,L=bk?g:c,R=bk?c:g;
   save(`${id}.${v}.patch`,`<g transform="translate(226,386) rotate(24)">${L}</g><g transform="translate(974,386) rotate(-24)">${R}</g>`)}
 }
 /* 貼布字：外框、內線、面，一層一檔 */
 const nm=u.numc||{},no={fill:nm.f||ORANGE,outline:nm.o||u.wo||PURPLE,inline:nm.i||'#fff'},wc=u.wc||RAINBOW;
 const tiers=(m,tr)=>{const parts=m.svg.replace(/^<g[^>]*>/,'').replace(/<\/g>$/,'');const gs=parts.match(/<g [\s\S]*?<\/g>/g);const open=m.svg.match(/^<g[^>]*>/)[0];return gs.map(x=>`<g transform="${tr}">${open}${x}</g></g>`)};
 const W=(t,o,cx,cy,mw,mh)=>{const m=word(t,Object.assign({outline:u.wo||PURPLE,shine:false},o));return tiers(m,fit(m,cx,cy,mw,mh,70,36))};
 const N=(n,cx,cy,mw,mh)=>{const m=num(n,no);return tiers(m,fit(m,cx,cy,mw,mh,100,40))};
 const wd=u.word||'BEBENO',long=wd.length>7;
 const a=W(wd,{colors:wc,arch:long?13:18,tilt:long?6:7,sw:19,ow:7},600,430,long?560:548,170),b=N(89,772,634,200,124);
 /* 胸前字沿門襟切成左右兩片，中間露出扣子那條布 */
 const gap=long?4:wd.length%2?2:13,cut=q=>`<svg x="0" y="0" width="${600-gap}" height="1240" viewBox="0 0 ${600-gap} 1240" overflow="hidden"><g transform="translate(${-gap},0)">${q}</g></svg><svg x="${600+gap}" y="0" width="${600-gap}" height="1240" viewBox="${600+gap} 0 ${600-gap} 1240" overflow="hidden"><g transform="translate(${gap},0)">${q}</g></svg>`;
 a[0]=cut(a[0]);a[1]=cut(a[1]);
 save(`${id}.front.t0`,a[0]+b[0]);save(`${id}.front.t1`,b[1]);save(`${id}.front.t2`,a[1]+b[2]);
 for(const P of w.BB_PLAYERS){if(P.num===89)continue;const n=N(P.num,772,634,200,124);save(`${id}.front-${P.id}.t0`,a[0]+n[0]);save(`${id}.front-${P.id}.t1`,n[1]);save(`${id}.front-${P.id}.t2`,a[1]+n[2])}
 for(const P of w.BB_PLAYERS){const n=P.en.name.toUpperCase(),x=W(n,{colors:u.nc||wc,arch:12,tilt:7,sw:19,ow:7},600,318,430,118),y=N(P.num,600,582,470,330);
  save(`${id}.back-${P.id}.t0`,x[0]+y[0]);save(`${id}.back-${P.id}.t1`,y[1]);save(`${id}.back-${P.id}.t2`,x[1]+y[2])}
 save(`${id}.crest`,`<g transform="translate(564,196) scale(.6)">${logoInner()}</g>`);
 save(`${id}.btn`,[300,548,676,804,932,1060].map(y=>`<g transform="translate(600,${y})"><circle cy="4" cx="2" r="14.5" opacity=".3"/><circle r="13.6" fill="${u.btn||body}"/><circle r="13.6" fill="url(#bg)"/><circle r="9" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="1.6"/><g fill="#000" fill-opacity=".6"><circle cx="-3.4" cy="-3.4" r="1.9"/><circle cx="3.4" cy="-3.4" r="1.9"/><circle cx="-3.4" cy="3.4" r="1.9"/><circle cx="3.4" cy="3.4" r="1.9"/></g><path d="M-3.4,-3.4L3.4,3.4M3.4,-3.4L-3.4,3.4" stroke="${pipe}" stroke-width="2"/></g>`).join(''),'<radialGradient id="bg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".65"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-opacity=".35"/></radialGradient>');
}
for(const k of['front','back','inner'])save('mask.'+k,`<path d="${G[k]}" fill="#fff"/>`);
save('mask.slvL',`<path d="${G.slv}" fill="#fff"/>`);save('mask.slvR',mir(`<path d="${G.slv}" fill="#fff"/>`));
