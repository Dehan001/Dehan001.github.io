/* Original schematic illustrations. Every coordinate is generated locally.
   These are not data-derived maps, scores, language labels, or study participants. */
const PI=Math.PI, TAU=2*PI, sin=Math.sin, cos=Math.cos, exp=Math.exp;
const sample=(length,fn)=>Array.from({length},(_,i)=>fn(i));
const fix=v=>String(Math.round(v*10)/10);
const point=p=>p.map(fix).join(' ');
const curve=(ps,closed=false)=>'M'+ps.map(point).join('L')+(closed?'Z':'');
const path=(d,style='')=>'<path d="'+d+'" '+style+'/>';
const circle=(x,y,r,fill,extra='')=>'<circle cx="'+fix(x)+'" cy="'+fix(y)+'" r="'+fix(r)+'" fill="'+fill+'" '+extra+'/>';
const rect=(x,y,w,h,fill,rx=0,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" '+extra+'/>';
const wrap=(w,h,inside,extra='')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" '+extra+'>'+inside+'</svg>';
const axis='stroke-linecap="round" stroke-linejoin="round"';

// A closed, smoothly deformed loft through a volume. u travels along its length;
// a travels round a ring. The same function constructs both mesh and probe views.
const well=(u,c,s)=>exp(-(((u-c)/s)**2));
function center(u){
  const cy=14*sin(u*TAU*.85+.25)-14*well(u,.55,.21)+4;
  return [100+450*u,171+16*sin(u*TAU+1.1)-.205*(100+450*u-325)+cy*.85];
}
function surface(u,a){
  const profile=Math.max(.006,sin(PI*u))**.50;
  const left=well(u,.205,.121), right=well(u,.78,.145), lilt=well(u,.43,.09);
  const ry=profile*(49+43*left+39*right+20*lilt);
  const rz=profile*(45+36*left+26*right+9*lilt);
  const twist=sin(u*TAU+.35)*.35+u*2.25;
  const bump=1+.195*cos(3*a+twist)+.09*sin(2*a-twist*1.16)
             +.058*cos(5*a+1.04-u*4.4)+.055*sin(a-u*4.9);
  const y=ry*sin(a)*bump,z=rz*cos(a)*bump,c=center(u);
  return [c[0]+.48*z+.042*y,c[1]+.87*y-.24*z];
}
const outline=(u,k=50)=>sample(k,i=>surface(u,TAU*i/k));
function gauge(){
  let d='';
  for(let x=37;x<618;x+=18)d+='M'+x+' 292v'+((x-37)%54?'3':'6');
  for(let y=42;y<278;y+=16)d+='M34 '+y+'h'+((y-42)%48?'3':'6');
  return '<g fill="none" stroke="#5182aa" opacity=".62" stroke-width=".8">'+path(d)+
    path('M34 27v-6h6M610 21h6v6M616 299v7h-7M40 306h-6v-7')+
    '</g><g stroke="#ffc178" fill="none">'+path('M52 279l15-3m-15 3 3-14m-3 14-9-8')+'</g>';
}
function mesh(){
  let out='';
  const n=52, steps=23;
  // Front and back contour halves have different illumination; the visible side
  // has its own shaded occlusion bands, rather than both sides bleeding through.
  out+='<g fill="none" '+axis+' stroke="#357cc7" opacity=".35">';
  for(let i=0;i<n;i++){
    const u=.003+.994*i/(n-1);
    out+=path(curve(sample(steps+1,j=>surface(u,PI/2+PI*j/steps))));
  }out+='</g>';
  const m=44;
  for(let k=0;k<13;k++){
    const a=-PI/2+k*PI/13, b=-PI/2+(k+1)*PI/13;
    const ps=sample(m,i=>surface(.002+.996*i/(m-1),a))
      .concat(sample(m,i=>surface(.002+.996*(1-i/(m-1)),b)));
    const shade=['#1b477c','#20528c','#215888','#1d5281','#1c4776','#173f70',
      '#153a66','#12365e','#12345c','#102f52','#102d4f','#0f2946','#102840'][k];
    out+=path(curve(ps,true),'fill="'+shade+'" stroke="'+shade+'" stroke-width=".45"');
  }
  out+='<g fill="none" '+axis+' stroke="url(#atlas-wire)" stroke-width="1">';
  for(let i=0;i<n;i++){
    const u=.003+.994*i/(n-1), pts=sample(steps+1,j=>surface(u,-PI/2+PI*j/steps));
    out+=path(curve(pts),'opacity="'+(i%5===0?'.96':'.75')+'"');
  }out+='</g>';
  out+='<g fill="none" '+axis+' stroke="url(#atlas-rim)">';
  for(let k=0;k<=18;k++){
    const a=-PI/2+k*PI/18;
    out+=path(curve(sample(58,i=>surface(.002+.996*i/57,a))),
      'opacity="'+(k%3===0?'.91':'.66')+'" stroke-width="'+(k%3===0?'1':'.67')+'"');
  }
  out+='</g>';
  return out;
}
function slice(u){
  const [x,y]=center(u);
  return [
    curve([[x-59,y-74],[x+14,y-91],[x+59,y+70],[x-14,y+87]],true),
    curve(outline(u,48),true)
  ];
}
/** Returns exact geometry for art-driven interactivity. 0..100, with 50 at center.
    When using this helper, change the three [data-slice-plane]/[data-slice-outline]
    path d attributes only, leaving the main layer untransformed. */
export function plateSlice(value=50){
  const n=Number(value), pct=Number.isFinite(n)?Math.max(0,Math.min(100,n)):50;
  const u=.12+.76*pct/100;
  const [plane,ring]=slice(u);
  return {plane,ring,center:center(u).map(v=>Math.round(v*10)/10)};
}
/** Press-ready standalone SVG; also safe to embed inline and control from a range. */
export function makePlate(){
  const defs='<defs>'+
    '<radialGradient id="atlas-halo" gradientUnits="userSpaceOnUse" cx="325" cy="150" r="325"><stop stop-color="#223d6b"/><stop offset=".67" stop-color="#102542"/><stop offset="1" stop-color="#0c1935"/></radialGradient>'+
    '<linearGradient id="atlas-wire" gradientUnits="userSpaceOnUse" x1="102" y1="240" x2="502" y2="77"><stop stop-color="#53c7f3"/><stop offset=".30" stop-color="#429aff"/><stop offset=".62" stop-color="#71d7ff"/><stop offset="1" stop-color="#62e8ed"/></linearGradient>'+
    '<linearGradient id="atlas-rim" gradientUnits="userSpaceOnUse" x1="200" y1="225" x2="319" y2="78"><stop stop-color="#5d9ef3"/><stop offset=".58" stop-color="#66cdec"/><stop offset="1" stop-color="#b4f6ff"/></linearGradient>'+
    '<pattern id="atlas-dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r=".64" fill="#95bdf1" opacity=".38"/></pattern>'+
    '</defs>';
  const bg=rect(0,0,650,340,'#0c1935')+rect(0,0,650,340,'url(#atlas-halo)')+rect(0,0,650,340,'url(#atlas-dots)');
  const frame='<g fill="none" stroke="#6387ad" stroke-width=".85" '+axis+' opacity=".48">'+
    path('M66 107L448 39 581 110 199 180ZM66 226 448 158 581 229 199 298Z','stroke-dasharray="3 6"')+
    path('M66 111v116m133-44v112m249-252v113m133-42v112','opacity=".7"')+'</g>';
  const s=plateSlice(50);
  const move='<g data-slice-layer="" '+axis+'>'+
    path(s.plane,'data-slice-plane="" fill="#ffa13f" fill-opacity=".105" stroke="#ffc17f" stroke-opacity=".82" stroke-width="1"')+
    path(s.ring,'data-slice-outline="" fill="none" stroke="#ff923d" stroke-opacity=".32" stroke-width="7"')+
    path(s.ring,'data-slice-outline="" fill="#ffa34e" fill-opacity=".15" stroke="#ffc379" stroke-width="2.45"')+
    '</g>';
  return wrap(650,340,defs+bg+frame+mesh()+move+gauge(),'preserveAspectRatio="xMidYMid meet" aria-hidden="true"');
}
function cardBase(bg, dot){
  const id='atlas-card-'+bg.slice(1);
  return '<defs><pattern id="'+id+'" width="15" height="15" patternUnits="userSpaceOnUse">'+circle(10,7,.65,dot)+'</pattern></defs>'+rect(0,0,360,145,bg)+rect(0,0,360,145,'url(#'+id+')',0,'opacity=".38"');
}
function densityCard(){
  const loops=[],count=22;
  for(let i=0;i<count;i++){
    const v=(i+.8)/(count+.3);
    const pts=sample(51,k=>{const a=TAU*k/51,r=(1+.19*cos(3*a-v*2)+.11*sin(2*a+v)+.06*cos(5*a+2*v))*(.3+.7*v);
      return [177+139*r*cos(a)-13*r*sin(a)+26*(1-v),78+41*r*sin(a)-21*r*cos(a)-7*(1-v)];});
    loops.push(path(curve(pts,true),'stroke="'+(i%4===0?'#2052b8':'#507ec5')+'" stroke-width="'+(i%4===0?'1.6':'1')+'"'));
  }
  const call='<g '+axis+'>'+path('M195 64l32-32h48','fill="none" stroke="#c75229" stroke-width="1.4"')+circle(195,64,4.2,'#fd8b50','stroke="#94351d"')+rect(257,25,31,13,'#ffb374',6,'stroke="#d57544"')+'</g>';
  return cardBase('#e5efff','#7e9fcd')+'<g fill="none">'+loops.join('')+'</g>'+call;
}
function contextCard(){
  const chips=[[29,81,68],[113,81,61],[191,81,73],[280,81,50]];
  let out='<g fill="none" stroke="#a13329" stroke-linecap="round">';
  out+=path('M62 80C63 22 224 15 227 80','stroke-width="2"')+path('M144 80C147 35 221 34 227 80','stroke-width="2"')+
      path('M227 80C231 44 303 46 305 80','stroke-width="2"')+path('M63 97Q129 143 226 98','stroke-dasharray="3 4" stroke-width="1.2"')+'</g>';
  chips.forEach(([x,y,w],i)=>{out+=rect(x,y,w,20,i===2?'#ffac70':'#fff3e9',5,'stroke="'+(i===2?'#a74126':'#cf7f60')+'" stroke-width="1.4"');
    const k=i===2?3:2;for(let j=0;j<k;j++)out+=rect(x+9+j*(w-16)/k,y+8,(w-18)/k-3,3,i===2?'#6d3022':'#a75848',1.5);});
  [[63,80],[144,80],[227,80],[305,80]].forEach(([x,y],i)=>{out+=circle(x,y,3,i===2?'#c04a23':'#fff0e5','stroke="#a13329" stroke-width="1.6"');});
  return cardBase('#fff0e7','#d89172')+out;
}
function filamentCard(){
  const tracks=['M-20 116C20 92 55 105 88 80S132 23 176 36 223 95 264 90 306 45 380 55',
    'M-18 128C36 109 70 122 95 96S134 45 165 54 215 115 261 108 322 60 378 78',
    'M-24 59C16 22 69 10 99 42S126 105 163 110 224 60 258 52 309 62 382 22',
    'M-21 44C32 3 78 2 108 34S134 92 162 93 218 45 251 37 319 49 382 13'];
  let rs='';tracks.forEach((d,i)=>{rs+=path(d,'stroke="#153f55" stroke-width="'+(i<2?8:6)+'" opacity=".82"')+
    path(d,'stroke="'+['#64cebc','#9ae0c2','#7eafdb','#93cae2'][i]+'" stroke-width="'+(i<2?5:3.8)+'"')+
    path(d,'stroke="#f1fffc" stroke-width="1" stroke-dasharray="3 7"');});
  const picked='M88 80C116 64 132 23 176 36';
  rs+=path(picked,'stroke="#a7441f" stroke-width="6"')+path(picked,'stroke="#ff9d57" stroke-width="3.5"')+
    circle(88,80,4,'#ffb15f','stroke="#91421f" stroke-width="1.5"')+circle(176,36,4,'#ffb15f','stroke="#91421f" stroke-width="1.5"');
  return cardBase('#dcf1ed','#69a399')+'<g fill="none" '+axis+'>'+rs+'</g>';
}
function graphCard(){
  const coords=[[133,28],[151,83],[216,43],[230,103],[277,63],[289,119],[185,119],[191,72]];
  const docs=[[66,45],[79,102]];
  const edges=[[0,1],[0,2],[0,7],[1,7],[1,6],[2,4],[2,7],[2,3],[3,4],[3,5],[3,6],[3,7],[4,5],[6,7]];
  let edgesSVG='',nodes='';
  for(const [l,r] of edges)edgesSVG+=path(curve([coords[l],coords[r]]),'stroke="'+(l===1||r===7?'#3d75bb':'#8b9dc1')+'"');
  [[0,0],[0,1],[0,7],[1,1],[1,6]].forEach(([a,b])=>{edgesSVG+=path(curve([docs[a],coords[b]]),'stroke="#7790b6" stroke-dasharray="3 3"');});
  docs.forEach(([x,y],i)=>{nodes+=path('M'+(x-12)+' '+(y-14)+'h17l7 7v21h-24z','fill="#fbfdff" stroke="#3d69a3" stroke-width="1.5"')+path('M'+(x+5)+' '+(y-14)+'v7h7m-20 3h15m-15 5h11','stroke="#3c71a9" fill="none"');});
  coords.forEach(([x,y],i)=>{nodes+=circle(x,y,i===7?12:i===2?9:6.5,i===7?'#ffae72':i===2?'#3d73ba':'#d2e5fa','stroke="'+(i===7?'#a75834':'#4374b7')+'" stroke-width="1.6"');});
  nodes+=path('M184.5 73l4 3.5 8-8','fill="none" stroke="#8b4226" stroke-width="1.75" '+axis);
  return cardBase('#edf2fc','#889fbe')+'<g fill="none" stroke-width="1.25">'+edgesSVG+'</g>'+nodes;
}
export function projectArt(kind){
  const draw={density:densityCard,context:contextCard,filament:filamentCard,bangla:graphCard}[kind];
  if(!draw)throw new Error('Unknown research illustration: '+kind);
  return wrap(360,145,draw(),'aria-hidden="true" preserveAspectRatio="xMidYMid slice"');
}
