import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Nl as t,Pl as n,c as i,t as r,u as a}from"./index-DGlCOaCd.js";import{$ as o,A as s,Bt as c,Dr as l,E as u,Fr as d,Hn as f,Ir as p,L as m,Li as h,Ln as g,Lt as _,Mn as v,Mo as y,O as b,Qi as x,Rn as S,U as C,Wi as w,Wr as ee,Yt as T,ar as E,ct as te,do as ne,ea as D,io as O,ir as re,j as ie,jr as k,mr as ae,mt as oe,or as A,pa as se,qa as ce,qt as le,ro as j,sn,ta as M,tr as N,ut,zi as et}from"./three.core-BrRNXXlp.js";import{Ct as tt,Dt as P,Et as F,Mt as nt,Nt as rt,Ot as it,Pt as at,St as ot,_t as st,b as ct,bt as I,g as lt,gt as L,h as de,ht as dt,jt as en,m as tn,vt as nn,wt as rn,x as an,xt as on,y as ue,yt as cn}from"./clips-7Cm-_Xmw.js";var R=e(n(),1),z=e(n());function ln(e,t){let n;return(...r)=>{window.clearTimeout(n),n=window.setTimeout(()=>e(...r),t)}}function un({debounce:e,scroll:t,polyfill:n,offsetSize:r}={debounce:0,scroll:!1,offsetSize:!1}){let i=n||(typeof window>`u`?class{}:window.ResizeObserver);if(!i)throw Error(`This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills`);let[a,o]=R.useState({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),s=R.useRef({element:null,scrollContainers:null,resizeObserver:null,lastBounds:a,orientationHandler:null}),c=e?typeof e==`number`?e:e.scroll:null,l=e?typeof e==`number`?e:e.resize:null,u=R.useRef(!1);R.useEffect(()=>(u.current=!0,()=>void(u.current=!1)));let[d,f,p]=R.useMemo(()=>{let e=()=>{if(!s.current.element)return;let{left:e,top:t,width:n,height:i,bottom:a,right:c,x:l,y:d}=s.current.element.getBoundingClientRect(),f={left:e,top:t,width:n,height:i,bottom:a,right:c,x:l,y:d};s.current.element instanceof HTMLElement&&r&&(f.height=s.current.element.offsetHeight,f.width=s.current.element.offsetWidth),Object.freeze(f),u.current&&!tr(s.current.lastBounds,f)&&o(s.current.lastBounds=f)};return[e,l?ln(e,l):e,c?ln(e,c):e]},[o,r,c,l]);function m(){s.current.scrollContainers&&(s.current.scrollContainers.forEach(e=>e.removeEventListener(`scroll`,p,!0)),s.current.scrollContainers=null),s.current.resizeObserver&&(s.current.resizeObserver.disconnect(),s.current.resizeObserver=null),s.current.orientationHandler&&(`orientation`in screen&&`removeEventListener`in screen.orientation?screen.orientation.removeEventListener(`change`,s.current.orientationHandler):`onorientationchange`in window&&window.removeEventListener(`orientationchange`,s.current.orientationHandler))}function h(){s.current.element&&(s.current.resizeObserver=new i(p),s.current.resizeObserver.observe(s.current.element),t&&s.current.scrollContainers&&s.current.scrollContainers.forEach(e=>e.addEventListener(`scroll`,p,{capture:!0,passive:!0})),s.current.orientationHandler=()=>{p()},`orientation`in screen&&`addEventListener`in screen.orientation?screen.orientation.addEventListener(`change`,s.current.orientationHandler):`onorientationchange`in window&&window.addEventListener(`orientationchange`,s.current.orientationHandler))}return function(e,t){R.useEffect(()=>{if(t){let t=e;return window.addEventListener(`scroll`,t,{capture:!0,passive:!0}),()=>void window.removeEventListener(`scroll`,t,!0)}},[e,t])}(p,!!t),function(e){R.useEffect(()=>{let t=e;return window.addEventListener(`resize`,t),()=>void window.removeEventListener(`resize`,t)},[e])}(f),R.useEffect(()=>{m(),h()},[t,p,f]),R.useEffect(()=>m,[]),[e=>{!e||e===s.current.element||(m(),s.current.element=e,s.current.scrollContainers=dn(e),h())},a,d]}function dn(e){let t=[];if(!e||e===document.body)return t;let{overflow:n,overflowX:r,overflowY:i}=window.getComputedStyle(e);return[n,r,i].some(e=>e===`auto`||e===`scroll`)&&t.push(e),[...t,...dn(e.parentElement)]}var er=[`x`,`y`,`top`,`bottom`,`left`,`right`,`width`,`height`],tr=(e,t)=>er.every(n=>e[n]===t[n]),B=r();t();function nr({ref:e,children:t,fallback:n,resize:r,style:i,gl:a,events:o=st,eventSource:s,eventPrefix:c,shadows:l,linear:u,flat:d,legacy:f,orthographic:p,frameloop:m,dpr:h,performance:g,raycaster:_,camera:v,scene:y,onPointerMissed:b,onCreated:x,...S}){z.useMemo(()=>cn(at),[]);let C=on(),[w,ee]=un({scroll:!0,debounce:{scroll:50,resize:0},...r}),T=z.useRef(null),E=z.useRef(null);z.useImperativeHandle(e,()=>T.current);let te=F(b),ne=z.useCallback(e=>te.current==null?void 0:te.current(e),[te]),[D,O]=z.useState(!1),[re,ie]=z.useState(!1);if(D)throw D;if(re)throw re;let k=z.useRef(null),[ae,oe]=tt(),A=z.useRef(null),se=()=>s?I(s)?s.current:s:E.current;return z.useInsertionEffect(()=>()=>{let e=k.current;k.current=null,e?.unmount()},[]),rn(()=>{let e=T.current;ee.width>0&&ee.height>0&&e&&(k.current||=nn(e),k.current.configure({gl:a,scene:y,events:o,shadows:l,linear:u,flat:d,legacy:f,orthographic:p,frameloop:m,dpr:h,performance:g,raycaster:_,camera:v,size:ee,onPointerMissed:ne,onCreated:e=>{A.current=e,e.events.connect==null||e.events.connect(se()??E.current),c&&e.setEvents({compute:(e,t)=>{let n=e[c+`X`],r=e[c+`Y`];t.pointer.set(n/t.size.width*2-1,-(r/t.size.height)*2+1),t.raycaster.setFromCamera(t.pointer,t.camera)}}),x?.(e)}}).catch(ie),k.current.ready.status===`fulfilled`?k.current.render(B.jsx(C,{children:B.jsx(L,{set:ie,children:B.jsx(z.Suspense,{fallback:B.jsx(dt,{set:O}),children:t??null})})})):k.current.ready.status===`pending`&&oe(k.current.ready))}),z.useEffect(()=>{let e=A.current?.get(),t=se();e&&t&&e.events.connected!==t&&(e.events.connect==null||e.events.connect(t))}),z.useEffect(()=>{let e=T.current;return()=>{var t;e.isConnected||(t=k.current)==null||t.unmount()}},[]),B.jsxs(`div`,{ref:E,style:{position:`relative`,width:`100%`,height:`100%`,overflow:`hidden`,pointerEvents:s?`none`:`auto`,...i},...S,children:[B.jsx(`div`,{ref:w,style:{width:`100%`,height:`100%`},children:B.jsx(`canvas`,{ref:T,style:{display:`block`},children:n})}),ae]})}function rr(e){return B.jsx(it,{children:B.jsx(nr,{...e})})}var ir=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},ar=5.24,or=20.28,sr=1.6,cr=e=>Math.round((or+ar*e)*100)/100,lr=e=>-60-8*e,ur=e=>Math.max(0,Math.min(14,Math.floor((-60-e-1e-6)/8))),dr={k:7,x0:-9.5,x1:9.5},ei={x0:-7,x1:9},ti=[-.6,2.4,-2.4,1,3,-1,2,.4,-3,1.6,-1.6,3,0,-2],ni=[-27,-26.6,-27.4,-27,-26.4,-27,-27.6,-27,-26.6,-27.2,-27,-26.4,-27,-27],ri=[12,16,11,15,10.5,14.5,11.5,16,11,15,12,16,11,14],ii=[-18.6,-12.4,-18,-11.8,-18.8,-13,-18.4,-19,-12,-18.2,-12.6,-18.8,-13,-17.6],ai={escadao:2.4,ingreme:1.3,beco:1.6,telhado:7.5},oi=Array.from({length:14},(e,t)=>{let n=(e,n)=>({way:e,k:t,x0:n-ai[e]/2,x1:n+ai[e]/2});return[n(`escadao`,ti[t]),n(`ingreme`,ni[t]),n(`beco`,ri[t]),{way:`telhado`,k:t,x0:ii[t],x1:ii[t]+ai.telhado}]}).flat(),si=[`#2f9c95`,`#d9577a`,`#fbeed3`,`#b9c3e6`,`#c9582e`,`#e0a526`,`#7fb069`,`#e8e4d8`,`#6f9fd0`];function ci(e,t,n,r,i){let a=t;for(let t=0;a<n-.3;t++){let o=r*37+t,s=3.6+2.6*ir(o);n-a-s<2.8&&(s=n-a);let c=Math.round((a+s)*100)/100,l=(a+c)/2,u=e===13&&l>ei.x0&&l<ei.x1,d=e===dr.k-1&&c>dr.x0&&a<dr.x1||e===13,f=u?1:!d&&ir(o+1)<.55?3:2,p=s>3?Math.round(ir(o+2)*4)/10:0,m=lr(e)-sr-p,h=Array.from({length:f},(e,t)=>{let n=ir(o*7+t);return t===0&&n<.2?`s`:n<.42?null:n<.62?`r`:si[Math.floor(ir(o*3+t)*si.length)]});i.push({k:e,x0:a,x1:c,front:m,depth:Math.round((m-lr(e+1))*100)/100,y:cr(e),floors:f,seed:o%89,finish:h}),a=c}}var li=(()=>{let e=[];for(let t=0;t<14;t++){let n=[...oi.filter(e=>e.k===t).map(e=>[e.x0,e.x1]),...t===dr.k?[[dr.x0,dr.x1]]:[]].sort((e,t)=>e[0]-t[0]),r=-60;n.forEach(([n,i],a)=>{n>r&&ci(t,r,n,t*10+a,e),r=Math.max(r,i)}),ci(t,r,60,t*10+9,e)}return e})(),ui=[[`o`,-60],[`m`,-20],[`l`,20]],di=[1,2,3],ea=(e,t)=>`h${e}${t}`,ta=(e,t)=>[e,-60-40*t],na=e=>/^h[oml]\d$/.test(e),ra=[{shadows:!0,shadowExtent:18,sky:256,env:!0,contact:!0,spots:2,points:4,lampShadow:512,halos:!0,drops:1500},{shadows:!0,shadowExtent:18,sky:128,env:!0,contact:!0,spots:1,points:2,lampShadow:256,halos:!0,drops:700},{shadows:!1,shadowExtent:18,sky:0,env:!1,contact:!0,spots:0,points:1,lampShadow:0,halos:!1,drops:300}],ia=[{shadows:!0,shadowExtent:10,sky:128,env:!1,contact:!0,spots:0,points:2,lampShadow:0,halos:!0,drops:300},{shadows:!0,shadowExtent:10,sky:64,env:!1,contact:!0,spots:0,points:1,lampShadow:0,halos:!1,drops:200},{shadows:!1,shadowExtent:10,sky:0,env:!1,contact:!0,spots:0,points:1,lampShadow:0,halos:!1,drops:200}],aa=matchMedia(`(pointer: coarse)`).matches,oa=aa?1/30:1/60;function sa({setStep:e}){let t=R.useRef({wait:lt,time:0,frames:[],judge:null});return ot((n,r)=>{let i=t.current;if(!i.judge){let e=de();i.judge=an(e?.step??la(),e?.floor??0)}if(r<=0||r>1)return;if(i.wait>0)return void(i.wait-=r);if(i.time+=r,i.frames.push(r),i.time<2.5)return;let a=i.judge.step,o=ue(i.judge,i.frames,oa);i.time=0,i.frames=[],tn(o,i.judge.floor),o!==a&&(i.wait=lt,e(o,i.judge.badly))}),null}var ca=()=>de()?.step??la();function la(){let e=document.createElement(`canvas`).getContext(`webgl2`),t=e?.getExtension(`WEBGL_debug_renderer_info`),n=String(t&&e.getParameter(t.UNMASKED_RENDERER_WEBGL)||``);return e?.getExtension(`WEBGL_lose_context`)?.loseContext(),ct({phone:aa,gpu:n,memory:navigator.deviceMemory})}function ua({paused:e,shadows:t}){let{gl:n,scene:r,camera:i,size:a,viewport:o}=P();return R.useEffect(()=>{if(!e)return;let t=requestAnimationFrame(()=>n.render(r,i));return()=>cancelAnimationFrame(t)},[e,t,n,r,i,a,o.dpr]),null}function da(){let{gl:e,scene:t,camera:n}=P();return R.useEffect(()=>{window.leiScene={gl:e,scene:t,camera:n},window.leiPicture={get sharpness(){return e.getPixelRatio()},get shadows(){return!!t.getObjectsByProperty(`castShadow`,!0).find(e=>`isDirectionalLight`in e)},get cameraHeight(){return n.position.y}}},[e,t,n]),null}var eo=[0,.08,.2,.45,.9],to=(e,t)=>(.5-.5*e/Math.hypot(e,t))*(1-e/eo[eo.length-1]);function no(e){return e.isMesh&&!e.isInstancedMesh&&e.geometry.type===`BoxGeometry`&&e.name!==`edge`&&(e.receiveShadow||function(e){let t=e.parent;for(let e=0;t&&e<5;e++,t=t.parent)if(t.name===`level`)return!0;return!1}(e))}function ro(e){let t=[];return e.updateMatrixWorld(),e.traverse(e=>{no(e)&&Math.abs(e.quaternion.x)<.01&&Math.abs(e.parent?.quaternion.x??0)<.01&&t.push(new u().setFromObject(e))}),t}var{PI:io,sin:V,cos:H,tan:ao,asin:oo,atan2:so,acos:co,sqrt:lo,abs:uo,round:es,floor:ts}=Math,U=io/180,ns=864e5,rs=2440588,is=2451545,as=6378.14;function os(e){return e.valueOf()/ns-.5+rs-is}function ss(e){return e+function(e){let t=2e3+e/365.2425,n;return t<1920?(n=t-1900,-2.79+n*(1.494119+n*(-.0598939+n*(.0061966-n*197e-6)))):t<1941?(n=t-1920,21.2+n*(.84493+n*(-.0761+n*.0020936))):t<1961?(n=t-1950,29.07+n*(.407+n*(-1/233+n/2547))):t<1986?(n=t-1975,45.45+n*(1.067+n*(-1/260-n/718))):t<2005?(n=t-2e3,63.86+n*(.3345+n*(-.060374+n*(.0017275+n*(651814e-9+n*2373599e-11))))):t<2050?(n=t-2e3,62.92+n*(.32217+n*.005589)):(n=(t-1820)/100,-20+32*n*n-.5628*(2150-t))}(e)/86400}function cs(e,t,n){return(so(V(e),H(e)*V(t)-ao(n)*H(t))/U+540)%360}function ls(e,t,n){return oo(V(t)*V(n)+H(t)*H(n)*H(e))}function us(e,t){return U*(280.46061837+360.98564736629*e)-t}function ds(e){return e<0&&(e=0),2967e-7/ao(e+.00312536/(e+.08901179))}function ec(e){let t=e/36525,n=U*(280.46646+t*(36000.76983+t*3032e-7)),r=U*(357.52911+t*(35999.05029-t*1537e-7)),i=V(r),a=H(r),o=U*((1.914602-t*(.004817+t*14e-6))*i+(.019993-101e-6*t)*2*i*a+289e-6*i*(3-4*i*i)),s=U*(125.04-1934.136*t),c=n+o-U*(.00569+.00478*V(s)),l=U*(23.439291-t*(.0130042+t*(16e-8-t*504e-9)))+U*.00256*H(s);return{ra:so(H(l)*V(c),H(c)),dec:oo(V(l)*V(c)),lon:c}}var tc=new Int32Array([0,0,1,0,6288774,-20905355,2,0,-1,0,1274027,-3699111,2,0,0,0,658314,-2955968,0,0,2,0,213618,-569925,0,1,0,0,-185116,48888,0,0,0,2,-114332,-3149,2,0,-2,0,58793,246158,2,-1,-1,0,57066,-152138,2,0,1,0,53322,-170733,2,-1,0,0,45758,-204586,0,1,-1,0,-40923,-129620,1,0,0,0,-34720,108743,0,1,1,0,-30383,104755,2,0,0,-2,15327,10321,0,0,1,2,-12528,0,0,0,1,-2,10980,79661,4,0,-1,0,10675,-34782,0,0,3,0,10034,-23210,4,0,-2,0,8548,-21636,2,1,-1,0,-7888,24208,2,1,0,0,-6766,30824,1,0,-1,0,-5163,-8379,1,1,0,0,4987,-16675,2,-1,1,0,4036,-12831,2,0,2,0,3994,-10445,4,0,0,0,3861,-11650,2,0,-3,0,3665,14403,0,1,-2,0,-2689,-7003,2,0,-1,2,-2602,0,2,-1,-2,0,2390,10056,1,0,1,0,-2348,6322,2,-2,0,0,2236,-9884,0,1,2,0,-2120,5751,0,2,0,0,-2069,0,2,-2,-1,0,2048,-4950,2,0,1,-2,-1773,4130,2,0,0,2,-1595,0,4,-1,-1,0,1215,-3958,0,0,2,2,-1110,0,3,0,-1,0,-892,3258,2,1,1,0,-810,2616,4,-1,-2,0,759,-1897,0,2,-1,0,-713,-2117,2,2,-1,0,-700,2354,2,1,-2,0,691,0,2,-1,0,-2,596,0,4,0,1,0,549,-1423,0,0,4,0,537,-1117,4,-1,0,0,520,-1571,1,0,-2,0,-487,-1739,2,1,0,-2,-399,0,0,0,2,-2,-381,-4421,1,1,1,0,351,0,3,0,-2,0,-340,0,4,0,-3,0,330,0,2,-1,2,0,327,0,0,2,1,0,-323,1165,1,1,-1,0,299,0,2,0,3,0,294,0,2,0,-1,-2,0,8752]),nc=new Int32Array([0,0,0,1,5128122,0,0,1,1,280602,0,0,1,-1,277693,2,0,0,-1,173237,2,0,-1,1,55413,2,0,-1,-1,46271,2,0,0,1,32573,0,0,2,1,17198,2,0,1,-1,9266,0,0,2,-1,8822,2,-1,0,-1,8216,2,0,-2,-1,4324,2,0,1,1,4200,2,1,0,-1,-3359,2,-1,-1,1,2463,2,-1,0,1,2211,2,-1,-1,-1,2065,0,1,-1,-1,-1870,4,0,-1,-1,1828,0,1,0,1,-1794,0,0,0,3,-1749,0,1,-1,1,-1565,1,0,0,1,-1491,0,1,1,1,-1475,0,1,1,-1,-1410,0,1,0,-1,-1344,1,0,0,-1,-1335,0,0,3,1,1107,4,0,0,-1,1021,4,0,-1,1,833,0,0,1,-3,777,4,0,-2,1,671,2,0,0,-3,607,2,0,2,-1,596,2,-1,1,-1,491,2,0,-2,1,-451,0,0,3,-1,439,2,0,2,1,422,2,0,-3,-1,421,2,1,-1,1,-366,2,1,0,1,-351,4,0,0,1,331,2,-1,1,1,315,2,-2,0,-1,302,0,0,1,3,-283,2,1,1,-1,-229,1,1,0,-1,223,1,1,0,1,223,0,1,-2,-1,-220,2,1,-1,-1,-220,1,0,1,1,-185,2,-1,-2,-1,181,0,1,2,1,-177,4,0,-2,-1,176,4,-1,-1,-1,166,1,0,1,-1,-164,4,0,1,-1,132,1,0,-1,-1,-119,4,-1,0,-1,115,2,-2,0,1,107]);function rc(e){let t=e/36525,n=218.3164477+t*(481267.88123421+t*(-.0015786+t*(1/538841-t/65194e3))),r=297.8501921+t*(445267.1114034+t*(-.0018819+t*(1/545868-t/113065e3))),i=357.5291092+t*(35999.0502909+t*(-1536e-7+t/2449e4)),a=134.9633964+t*(477198.8675055+t*(.0087414+t*(1/69699-t/14712e3))),o=93.272095+t*(483202.0175233+t*(-.0036539+t*(-1/3526e3+t/86331e4))),s=119.75+131.849*t,c=53.09+479264.29*t,l=313.45+481266.484*t,u=1-t*(.002516+t*74e-7),d=U*r,f=U*i,p=U*a,m=U*o,h=0,g=0,_=0;for(let e=0;e<tc.length;e+=6){let t=tc[e+1],n=tc[e]*d+t*f+tc[e+2]*p+tc[e+3]*m,r=t===1||t===-1?u:t===2||t===-2?u*u:1;h+=tc[e+4]*r*V(n),g+=tc[e+5]*r*H(n)}for(let e=0;e<nc.length;e+=5){let t=nc[e+1],n=nc[e]*d+t*f+nc[e+2]*p+nc[e+3]*m,r=t===1||t===-1?u:t===2||t===-2?u*u:1;_+=nc[e+4]*r*V(n)}let v=U*s,y=U*n;h+=3958*V(v)+1962*V(y-m)+318*V(U*c),_+=-2235*V(y)+382*V(U*l)+175*V(v-m)+175*V(v+m)+127*V(y-p)-115*V(y+p);let{dpsi:b,eps:x}=function(e){let t=U*(125.04452-1934.136261*e),n=U*(280.4665+36000.7698*e),r=U*(218.3165+481267.8813*e),i=(-17.2*V(t)-1.32*V(2*n)-.23*V(2*r)+.21*V(2*t))/3600,a=(9.2*H(t)+.57*H(2*n)+.1*H(2*r)-.09*H(2*t))/3600;return{dpsi:i,eps:U*(23.439291-e*(.0130042+e*(16e-8-e*504e-9))+a)}}(t),S=U*(n+h/1e6+b),C=_/1e6*U;return{ra:so(V(S)*H(x)-ao(C)*V(x),H(S)),dec:oo(V(C)*H(x)+H(C)*V(x)*V(S)),dist:385000.56+g/1e3,lon:S}}function ic(e=new Date){let t=ss(os(e)),n=ec(t),r=rc(t),i=co(V(n.dec)*V(r.dec)+H(n.dec)*H(r.dec)*H(n.ra-r.ra)),a=so(149598e3*V(i),r.dist-149598e3*H(i)),o=so(H(n.dec)*V(n.ra-r.ra),V(n.dec)*H(r.dec)-H(n.dec)*V(r.dec)*H(n.ra-r.ra)),s=((r.lon-n.lon)/(2*io)%1+1)%1,c=s<.5;return{fraction:(1+H(a))/2,phase:s,angle:o/U,waxing:c}}var ac=[`clear`,`hazy`,`overcast`,`rain`],oc={latitude:-23,longitude:-43.2,utcOffset:-3};function sc(e,t){return new Date(Date.UTC(2026,0,e,0,t-oc.utcOffset*60))}var cc=(e,t)=>function(e,t,n){let r=U*-n,i=U*t,a=os(e),o=ec(ss(a)),s=us(a,r)-o.ra,c=ls(s,i,o.dec);return{azimuth:cs(s,i,o.dec),altitude:(c+ds(c))/U}}(sc(e,t),oc.latitude,oc.longitude),lc=127500,uc={clear:{c:.21,A:800,B:15500,C:.5,scale:1},hazy:{c:.8,A:300,B:45e3,C:1,scale:1},overcast:{c:1/0,A:300,B:21e3,C:1,scale:1},rain:{c:1/0,A:300,B:21e3,C:1,scale:.64}},dc=e=>{let t=Math.max(e,0);return 1/(Math.sin(t*Math.PI/180)+.50572*(t+6.07995)**-1.6364)},el=[[-18,6e-4],[-12,.008],[-6,3.4],[0,800]],tl=e=>e===`overcast`||e===`rain`?.15:.05,nl=[[0,2e3],[5,2800],[15,3600],[25,4400],[45,5400],[90,5800]];function rl(e,t){let n=Math.max(0,e),r=Math.max(1,nl.findIndex(([e])=>e>=n)),[i,a]=nl[r-1],[o,s]=nl[r],c=il(5500),l=il(a+(s-a)*(n-i)/(o-i)-(t===`hazy`?300:0)).map((e,t)=>e/c[t]),u=.2126*l[0]+.7152*l[1]+.0722*l[2];return l.map(e=>e/u)}function il(e){let t=e<4e3?-0xfdcba7c/e**3-234358/e**2+877.6956/e+.17991:-0xb45ac274/e**3+2107037.9/e**2+222.6347/e+.24039,n=e<2222?-1.1063814*t**3-1.3481102*t**2+2.18555832*t-.20219683:e<4e3?-.9549476*t**3-1.37418593*t**2+2.09137015*t-.16748867:3.081758*t**3-5.8733867*t**2+3.75112997*t-.37001483,r=t/n,i=(1-t-n)/n,a=[3.2406*r-1.5372-.4986*i,-.9689*r+1.8758+.0415*i,.0557*r-.204+1.057*i].map(e=>Math.max(0,e)),o=.2126*a[0]+.7152*a[1]+.0722*a[2];return a.map(e=>e/o)}var al={clear:25e3,hazy:6e3,overcast:15e3,rain:4e3};function W(e){let t=il(3e3);return il(e).map((e,n)=>e/Math.sqrt(t[n]))}var G=[8,12,16],ol=80,sl=[.27,.21,.16].map(e=>e/(1-e)),cl=[90,-90,0,180].map(e=>[-35,0,35].flatMap(t=>[-55,-20,12,45].map(n=>{let r=N.degToRad(e+t),i=N.degToRad(n);return[Math.sin(r)*Math.cos(i),Math.sin(i),Math.cos(r)*Math.cos(i)]}))),K=6,ll=24,ul=4;function dl(e,t=1,n=e){let r=e.filter(e=>e.max.y>.05);if(!r.length)return null;let i=r.reduce((e,t)=>e.union(t),new u),a=i.min.clone().addScalar(-1).setY(0),o=i.max.clone().addScalar(1),s=new j(t,t*1.2,t);for(;(o.x-a.x)/s.x*((o.y-a.y)/s.y)*((o.z-a.z)/s.z)>6e4;)s.multiplyScalar(1.15);let[c,l,d]=[Math.ceil((o.x-a.x)/s.x),Math.ceil((o.y-a.y)/s.y),Math.ceil((o.z-a.z)/s.z)],f=new Map;for(let e of r)for(let t=Math.floor(e.min.x/K);t<=Math.floor(e.max.x/K);t++)for(let n=Math.floor(e.min.z/K);n<=Math.floor(e.max.z/K);n++){let r=`${t},${n}`;f.has(r)||f.set(r,[]),f.get(r).push(e)}let p={t:0,axis:0,sign:0};function m(e,t,n,r,i,a,o){let s=i<0?-t/i:1/0;p.axis=1,p.sign=1;let c=``;for(let l=0;l<Math.min(s,o)+K/2;l+=K/2){let o=`${Math.floor((e+r*l)/K)},${Math.floor((n+a*l)/K)}`;if(o!==c){c=o;for(let c of f.get(o)??[]){let o=(c.min.x-e)/r,l=(c.max.x-e)/r,u=(c.min.y-t)/i,d=(c.max.y-t)/i,f=(c.min.z-n)/a,m=(c.max.z-n)/a,h=Math.min(o,l),g=Math.min(u,d),_=Math.max(h,g,Math.min(f,m));_<=0||_>=s||Math.min(Math.max(o,l),Math.max(u,d),Math.max(f,m))<_||(s=_,p.axis=_===h?0:_===g?1:2,p.sign=-Math.sign(p.axis===0?r:p.axis===1?i:a))}}}return p.t=s,s<=o}let h=G.map(e=>{let{altitude:t,azimuth:n}=cc(ol,e*60),r=N.degToRad(n),i=N.degToRad(Math.max(t,1));return[Math.cos(i)*Math.sin(r),Math.sin(i),-Math.cos(i)*Math.cos(r)]}),g=new Map;function _(e,t,n,r,i){let a=`${Math.round(e*2)},${Math.round(t*2)},${Math.round(n*2)},${r}${i}`,o=g.get(a);if(!o){let s=[0,0,0];s[r]=i,o=h.map(([r,i,a])=>{let o=s[0]*r+s[1]*i+s[2]*a;return o>0&&!m(e+s[0]*.05,t+s[1]*.05,n+s[2]*.05,r,i,a,48)?o:0}),g.set(a,o)}return o}let v=G.length,y=new Uint8Array(c*l*d*v*4),b=new Uint8Array(c*l*d);for(let e=0;e<d;e++)for(let t=0;t<c;t++){let i=a.x+(t+.5)*s.x,o=a.z+(e+.5)*s.z,u=r.filter(e=>i>e.min.x-4&&i<e.max.x+4&&o>e.min.z-4&&o<e.max.z+4);if(u.length&&n.some(e=>i>e.min.x-ul&&i<e.max.x+ul&&o>e.min.z-ul&&o<e.max.z+ul))for(let n=0;n<l;n++){let r=a.y+(n+.5)*s.y;u.some(e=>i>e.min.x&&i<e.max.x&&r>e.min.y&&r<e.max.y&&o>e.min.z&&o<e.max.z)?b[t+c*(n+l*e)]=1:cl.forEach((a,s)=>{let u=Array(v).fill(0);for(let[e,t,n]of a){if(!m(i,r,o,e,t,n,ll))continue;let a=p.t;_(i+e*a,r+t*a,o+n*a,p.axis,p.sign).forEach((e,t)=>u[t]+=e)}u.forEach((r,i)=>y[(t+c*(n+l*(e+d*i)))*4+s]=Math.round(255*r/a.length))})}}let x=[1,-1,c,-c,c*l,-c*l];for(let e=0;e<b.length;e++){if(!b[e])continue;let t=x.map(t=>e+t).filter(e=>e>=0&&e<b.length&&!b[e]);for(let n=0;n<v;n++)for(let r=0;r<4;r++)y[(e+n*b.length)*4+r]=t.length?t.reduce((e,t)=>e+y[(t+n*b.length)*4+r],0)/t.length:0}return{data:y,cells:[c,l,d],min:a.toArray(),size:[c*s.x,l*s.y,d*s.z]}}var eu=new j(.4,.6,.4),tu=4e5,nu=3,ru=[0,1,2,3].map(e=>[-30,0,30].flatMap(t=>[15,40,68].map(n=>{let r=N.degToRad([90,-90,0,180][e]+t),i=N.degToRad(n);return[Math.sin(r)*Math.cos(i),Math.sin(i),Math.cos(r)*Math.cos(i)]}))),q={skyVis:{value:null},skyVisMin:{value:new j},skyVisSize:{value:new j(1,1,1)},bounceMap:{value:null},bakeMap:{value:null},bounceMin:{value:new j},bounceSize:{value:new j(1,1,1)},bounceSlice:{value:new j(0,1,0)},bounceLight:{value:new C(0,0,0)},nightMap:{value:null},nightMin:{value:new j},nightSize:{value:new j(1,1,1)},nightGain:{value:0},townLight:{value:new C(0,0,0)}},iu=`
  #if defined( RE_IndirectDiffuse )
    irradiance += townLight;
    if ( nightGain > 0.0 ) {
      vec3 lampAt = ( ( -vViewPosition ) * mat3( viewMatrix ) + cameraPosition + inverseTransformDirection( geometryNormal, viewMatrix ) * 0.55 - nightMin ) / nightSize;
      if ( all( greaterThan( lampAt, vec3( 0.0 ) ) ) && all( lessThan( lampAt, vec3( 1.0 ) ) ) ) {
        vec3 lamp = texture( nightMap, lampAt ).rgb;
        irradiance += lamp * lamp * nightGain;
      }
    }
  #endif
`,au=`uniform highp sampler3D nightMap;
uniform vec3 nightMin, nightSize;
uniform float nightGain;
uniform vec3 townLight;`,J=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches,Y=null,ou=null;function su(){if(!Y||!ou)return;let[e,t,n]=ou.cells,[r,i,a]=Y.cells,o=q.bakeMap.value??=new ut(new Uint8Array(e*t*n*4),e,t,n),s=o.image.data,{x:c,y:l,z:u}=q.bounceSlice.value,d=(e,t,n,r,i)=>{let a=ou.min[n]+(e+.5)/t*ou.size[n],o=Math.floor((a-i.min[n])/i.size[n]*r);return o>=0&&o<r?o:-1};for(let o=0;o<n;o++)for(let f=0;f<t;f++)for(let p=0;p<e;p++){let m=p+e*(f+t*o),h=d(p,e,0,r,Y),g=d(f,t,1,i,Y),_=d(o,n,2,a,Y),v=255;if(h>=0&&g>=0&&_>=0){let e=(h+r*(g+i*_))*4;v=(Y.data[e]+Y.data[e+1]+Y.data[e+2]+Y.data[e+3])/4}let y=0;for(let r=0;r<4;r++)y+=ou.data[(m+c*e*t*n)*4+r]*(1-u)+ou.data[(m+l*e*t*n)*4+r]*u;s[m*4]=v,s[m*4+1]=y/4}o.minFilter=o.magFilter=S,o.needsUpdate=!0}function cu({data:e,cells:t,min:n,size:r}){ou={data:e,cells:t,min:n,size:r};let i=new ut(e,t[0],t[1],t[2]*G.length);i.minFilter=i.magFilter=S,i.needsUpdate=!0,q.bounceMap.value?.dispose(),q.bounceMap.value=i,q.bounceMin.value.fromArray(n),q.bounceSize.value.fromArray(r),J&&su()}function lu(e,t=e){let n=e.filter(e=>e.max.y>.05);if(!n.length)return null;let r=n.reduce((e,t)=>e.union(t),new u),i=r.min.clone().addScalar(-1.2).setY(0),a=r.max.clone().addScalar(1.2).sub(i),o=eu.clone();for(;a.x/o.x*(a.y/o.y)*(a.z/o.z)>tu;)o.multiplyScalar(1.25);let[s,c,l]=[Math.ceil(a.x/o.x),Math.ceil(a.y/o.y),Math.ceil(a.z/o.z)];a.set(s*o.x,c*o.y,l*o.z);let d=new Uint8Array(s*c*l*4).fill(255),f=new Uint8Array(s*c*l);for(let e=0;e<l;e++)for(let r=0;r<s;r++){let a=i.x+(r+.5)*o.x,l=i.z+(e+.5)*o.z,u=n.filter(e=>a>e.min.x-6&&a<e.max.x+6&&l>e.min.z-6&&l<e.max.z+6);if(u.some(e=>a>e.min.x-nu&&a<e.max.x+nu&&l>e.min.z-nu&&l<e.max.z+nu)&&t.some(e=>a>e.min.x-4&&a<e.max.x+4&&l>e.min.z-4&&l<e.max.z+4))for(let t=0;t<c;t++){let n=i.y+(t+.5)*o.y,p=r+s*(t+c*e);u.some(e=>a>e.min.x&&a<e.max.x&&n>e.min.y&&n<e.max.y&&l>e.min.z&&l<e.max.z)?f[p]=1:ru.forEach((e,t)=>{let r=0;for(let[t,i,o]of e)u.some(e=>{let r=(e.min.x-a)/t,s=(e.max.x-a)/t,c=(e.min.y-n)/i,u=(e.max.y-n)/i,d=(e.min.z-l)/o,f=(e.max.z-l)/o;return Math.min(Math.max(r,s),Math.max(c,u),Math.max(d,f))>Math.max(Math.max(Math.min(r,s),Math.min(c,u),Math.min(d,f)),0)})||r++;let i=r/e.length;d[p*4+t]=Math.round(255*i/(1-.35*(1-i)))})}}let p=[1,-1,s,-s,s*c,-s*c];for(let e=0;e<f.length;e++)if(f[e])for(let t=0;t<4;t++){let n=0,r=0;for(let i of p)f[e+i]===0&&(n+=d[(e+i)*4+t],r++);d[e*4+t]=r?n/r:128}return{data:d,cells:[s,c,l],min:i.toArray(),size:a.toArray()}}function uu({data:e,cells:t,min:n,size:r}){Y={data:e,cells:t,min:n,size:r};let i=new ut(e,...t);i.minFilter=i.magFilter=S,i.needsUpdate=!0,q.skyVis.value?.dispose(),q.skyVis.value=i,q.skyVisMin.value.fromArray(n),q.skyVisSize.value.fromArray(r)}var du=!1;async function ed(e){let t=await fetch(e).then(t=>{if(!t.ok)throw Error(`${e}: ${t.status}`);return t.arrayBuffer()}),n=new Uint8Array(t,0,2),r=n[0]===31&&n[1]===139?await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():t,i=Array.from(new Float32Array(r,0,9));return{cells:i.slice(0,3),min:i.slice(3,6),size:i.slice(6),data:new Uint8Array(r,36)}}async function td(e,t){let[n,r]=await Promise.all([ed(e),ed(t)]);uu(n),cu(r),du=!0}var nd=`
  #if defined( RE_IndirectDiffuse )
    vec3 bakeAt = ( ( -vViewPosition ) * mat3( viewMatrix ) + cameraPosition + inverseTransformDirection( geometryNormal, viewMatrix ) * 0.4 - bounceMin ) / bounceSize;
    if ( all( greaterThan( bakeAt, vec3( 0.0 ) ) ) && all( lessThan( bakeAt, vec3( 1.0 ) ) ) ) {
      vec2 baked = texture( bakeMap, bakeAt ).rg;
      irradiance = irradiance * ( 0.12 + 0.88 * baked.r ) + bounceLight * baked.g;
    }
  #endif
`,rd=`
  vec3 skyN = inverseTransformDirection( geometryNormal, viewMatrix );
  vec3 skyP = ( -vViewPosition ) * mat3( viewMatrix ) + cameraPosition;
  vec3 skyAt = ( skyP + skyN * 0.3 - skyVisMin ) / skyVisSize;
  float skySeen = 1.0;
  if ( all( greaterThan( skyAt, vec3( 0.0 ) ) ) && all( lessThan( skyAt, vec3( 1.0 ) ) ) ) {
    vec4 v = texture( skyVis, skyAt );
    vec3 w = skyN * skyN;
    skySeen = w.x * ( skyN.x > 0.0 ? v.r : v.g ) + w.z * ( skyN.z > 0.0 ? v.b : v.a ) + w.y * dot( v, vec4( 0.25 ) );
  }
  // Even where no sky shows, light bounces down between the walls: about an eighth.
  skySeen = 0.12 + 0.88 * skySeen;
  #if defined( RE_IndirectDiffuse )
    irradiance *= skySeen;
    vec3 bounceAt = ( skyP + skyN * 0.45 - bounceMin ) / bounceSize;
    if ( all( greaterThan( bounceAt, vec3( 0.0 ) ) ) && all( lessThan( bounceAt, vec3( 1.0 ) ) ) ) {
      float deep = float( textureSize( bounceMap, 0 ).z ) / HOURS_BAKED;
      float z = clamp( bounceAt.z, 0.5 / deep, 1.0 - 0.5 / deep );
      vec4 b = mix( texture( bounceMap, vec3( bounceAt.xy, ( bounceSlice.x + z ) / HOURS_BAKED ) ),
                    texture( bounceMap, vec3( bounceAt.xy, ( bounceSlice.y + z ) / HOURS_BAKED ) ), bounceSlice.z );
      vec3 bw = skyN * skyN;
      float got = bw.x * ( skyN.x > 0.0 ? b.r : b.g ) + bw.z * ( skyN.z > 0.0 ? b.b : b.a ) + bw.y * dot( b, vec4( 0.25 ) );
      irradiance += bounceLight * got;
    }
  #endif
  #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
    radiance *= skySeen;
  #endif
`;function id(e,t){let n=t&&(J?q.bakeMap.value:q.skyVis.value)!==null;e.traverse(e=>{let t=e.material;if(!t?.isMeshStandardMaterial||!!t.userData.occluded===n)return;t.userData.occluded=n;let r=t.userData.own??={compile:t.onBeforeCompile,key:t.customProgramCacheKey};t.onBeforeCompile=n?(e,n)=>{r.compile.call(t,e,n),Object.assign(e.uniforms,q);let[i,a]=J?[`uniform highp sampler3D bakeMap;
uniform vec3 bounceMin, bounceSize, bounceLight;`,nd]:[`uniform highp sampler3D skyVis, bounceMap;
uniform vec3 skyVisMin, skyVisSize, bounceMin, bounceSize, bounceSlice, bounceLight;`,rd.replaceAll(`HOURS_BAKED`,G.length.toFixed(1))];e.fragmentShader=e.fragmentShader.replace(`void main() {`,`${i}
${au}
void main() {`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
`+a+iu)}:r.compile,t.customProgramCacheKey=()=>r.key.call(t)+(n?`sky-seen`:``),t.needsUpdate=!0})}var ad=512,od=new O,sd=class e extends E{constructor(){let t=e.SkyShader,n=new M({name:t.name,uniforms:ce.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new b(1,1,1),n),function(e,t){let n=e.value;Object.defineProperty(e,"value",{get:()=>n,set:e=>{y(t),n=e}})}(n.uniforms.turbidity,`Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.`),this.isSky=!0,this._noiseTarget=new ne(ad,ad,{type:T,format:et,depthBuffer:!1,generateMipmaps:!0,minFilter:f,magFilter:S,wrapS:w,wrapT:w});let r=new ie;r.setAttribute(`position`,new _([-1,3,0,-1,-1,0,3,-1,0],3)),r.setAttribute(`uv`,new _([0,2,0,0,2,0],2)),this._noiseMesh=new E(r,new M({name:cd.name,vertexShader:cd.vertexShader,fragmentShader:cd.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let i=new l(-1,1,1,-1,0,1),a=this._noiseTarget,o=this._noiseMesh,s=!0;n.uniforms.noiseMap.value=a.texture,n.onBeforeRender=function(e,t,r){s===!0&&(s=!1,function(e,t){let n=e.getRenderTarget(),r=e.getActiveCubeFace(),s=e.getActiveMipmapLevel(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(a),e.render(o,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(n,r,s);let u=t.viewport;u!==void 0&&e.state.viewport(u)}(e,r)),e.getCurrentViewport(od),n.uniforms.pixelAngle.value=2/(r.projectionMatrix.elements[5]*od.w),n.uniforms.cameraDirection.value.setFromMatrixColumn(r.matrixWorld,2).negate()}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},cd={name:`SkyNoiseShader`,vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = 32.0;

		// gradient at a lattice corner, wrapped so the texture tiles; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( mod( i, NOISE_CELLS ).xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		void main() {

			gl_FragColor = vec4( noise( vUv * NOISE_CELLS ), 0.0, 0.0, 1.0 );

		}`};sd.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new C(.451084,.681483,1)},mieAlbedo:{value:new C(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new C(.3125,1,.04375)},sunPosition:{value:new j},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new j(0,0,-1)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 mieColor;
		uniform vec3 mieAlbedo;
		uniform float absorptionScale;
		uniform vec3 absorptionColor;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const float MieConst = 4.0790479543861094E14;

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;
		const float ozoneExtinction = 0.016;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - exp( -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		float totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#ifdef USE_REVERSED_DEPTH_BUFFER

				gl_Position.z = 0.0; // set z to camera.far

			#else

				gl_Position.z = gl_Position.w; // set z to camera.far

			#endif

			vSunDirection = normalize( sunPosition );

			// stratospheric ozone (Chappuis band) absorption along incoming sun path
			float sunCos = max( 0.0, vSunDirection.y );
			float sunOzoneAirMass = 1.0 / sqrt( sunCos * sunCos + 0.004 );
			vSunE = sunIntensity( vSunDirection.y ) * exp( -( absorptionScale * ozoneExtinction ) * absorptionColor * sunOzoneAirMass );

			float sunfade = 1.0 - clamp( 1.0 - exp( vSunDirection.y ), 0.0, 1.0 );

			float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - sunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients, the aerosols scatter mieAlbedo of the light they extinguish
			vBetaMExt = totalMie( turbidity ) * mieCoefficient * mieColor;
			vBetaM = vBetaMExt * mieAlbedo;

			// sun-path transmittance through lower troposphere to cloud altitude (~2km)
			float sunCloudCos = max( 0.0, vSunDirection.y + 0.03 );
			float sunCloudAirMass = 2.0 / ( sunCloudCos + sqrt( sunCloudCos * sunCloudCos + 0.012 ) );
			vSunFex = exp( -( ( vBetaR * 4600.0 + vBetaMExt * 190.0 ) * sunCloudAirMass ) );

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		uniform float mieDirectionalG;
		uniform float mieDirectionalGSpread;
		uniform float sunSize;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;
		uniform sampler2D noiseMap;
		uniform float pixelAngle;
		uniform vec3 cameraDirection;

		const float NOISE_SIZE = ${ad}.0;
		const float NOISE_CELLS = 32.0;
		const float OCTAVE_LEVEL = 1.0566; // log2( 2.08 ), the mipmap step between noise octaves

		// gradient noise baked into a tiling texture; level picks the mipmap that fits the pixel footprint
		float noise( vec2 p, float level ) {
			return textureLod( noiseMap, p / NOISE_CELLS, level ).r;
		}

		// Fast scalar value noise for low-frequency macro weather modulation
		float hash( vec2 i ) {
			vec3 p = fract( vec3( i.xyx ) * 0.1031 );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.x + p.y ) * p.z );
		}

		float vnoise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * ( 3.0 - 2.0 * f );
			return mix(
				mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), u.x ),
				mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), u.x ),
				u.y
			) * 2.0 - 1.0;
		}

		// Advance one rotated FBM octave (3-4-5 Pythagorean rotation avoids grid alignment)
		vec2 nextOctave( vec2 p, float drift ) {
			return vec2( p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6 ) * 2.08 + drift;
		}

		// 2-octave turret field for directional sun self-shadowing
		float cloudShadow( vec2 uv, float drift, float level ) {
			vec2 p = uv * 600.0;
			float base = 0.58 * noise( p, level );
			p = nextOctave( p, drift );
			base += 0.32 * noise( p, level + OCTAVE_LEVEL );
			return base * 0.72 + 0.5;
		}

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// angular radius of the sun disc in radians
		const float sunAngularRadius = 0.009308389071322325;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + cosTheta * cosTheta );
		}

		vec3 hgPhase( float cosTheta, vec3 g ) {
			vec3 g2 = g * g;
			vec3 invSqrt = inversesqrt( max( vec3( 1e-4 ), 1.0 - 2.0 * g * cosTheta + g2 ) );
			return ONE_OVER_FOURPI * ( 1.0 - g2 ) * ( invSqrt * invSqrt * invSqrt );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length (rational Kasten-Young air mass fit, <0.06% error on [0, 1])
			float cosZenith = max( 0.0, direction.y );
			float inverse = 1.0 / ( cosZenith + 0.02739 / ( 1.0 + cosZenith * ( 18.6 + 26.0 * cosZenith ) ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaMExt * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );
			float horizonMask = smoothstep( -0.15, 0.0, direction.y );

			float rPhase = rayleighPhase( ( cosTheta * horizonMask ) * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			// shorter wavelengths can scatter more strongly forward
			vec3 g = clamp( mieDirectionalG + mieDirectionalGSpread * vec3( -1.0, 0.0, 1.0 ), -0.99, 0.99 );
			vec3 mPhase = hgPhase( cosTheta, g ) * smoothstep( -0.06, 0.0, direction.y );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 betaScatOverExt = ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaMExt );
			vec3 LinBase = max( vec3( 0.0 ), vSunE * betaScatOverExt * ( 1.0 - Fex ) );
			vec3 Lin = LinBase * sqrt( LinBase );
			float sunHorizon = clamp( 1.0 - vSunDirection.y, 0.0, 1.0 );
			float sunHorizon2 = sunHorizon * sunHorizon;
			Lin *= mix( vec3( 1.0 ), sqrt( max( vec3( 0.0 ), vSunE * betaScatOverExt * Fex ) ), sunHorizon2 * sunHorizon2 * sunHorizon );

			// nightsky
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc with photospheric limb darkening: a linear law per channel
			// ( u ~ 0.54, 0.62, 0.73 ), normalized so the disc keeps its average color
			// small angles: 1 - cos( x ) = x * x / 2
			float sunRadius = sunAngularRadius * sunSize;
			float mu2 = clamp( 1.0 - 2.0 * ( 1.0 - cosTheta ) / ( sunRadius * sunRadius ), 0.0, 1.0 );
			float mu = sqrt( mu2 );
			vec3 sundisc = smoothstep( 0.0, 0.1, mu2 ) * ( vec3( 0.561, 0.479, 0.3568 ) + vec3( 0.6585, 0.7815, 0.9648 ) * mu ) * showSunDisc * smoothstep( -0.002, 0.002, direction.y );
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 skyInscatter = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );
			vec3 texColor = skyInscatter + L0 * 0.04 + sundiscColor;

			// Volumetric Cloud Slab
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Intersect view ray with base and top of a curved planetary cloud slab
				float elevation = mix( 1.0, 0.1, cloudElevation );
				float slabThickness = 0.26 * mix( 0.45, 1.0, smoothstep( 0.02, 0.20, direction.y ) );
				float shellBase = 2.0 / ( sqrt( direction.y * direction.y + 0.015 ) + direction.y );
				float shellTop = 2.0 * ( 1.0 + slabThickness ) / ( sqrt( direction.y * direction.y + 0.015 * ( 1.0 + slabThickness ) ) + direction.y );

				vec2 driftUV = vec2( time * cloudSpeed );
				vec2 uvBase = direction.xz * ( shellBase / elevation ) * cloudScale + driftUV;
				vec2 uvTop = direction.xz * ( shellTop / elevation ) * cloudScale + driftUV + vec2( 0.75, 0.3 ) * cloudScale;

				// mipmap level of the cloud noise, from the footprint of one pixel on the cloud layer:
				// the larger of the tangential and radial rates at which the shell coordinates change with view angle
				float shell = sqrt( direction.y * direction.y + 0.015 );
				float tangentialRate = 0.5 * shellBase;
				float radialRate = direction.y * tangentialRate + ( 1.0 - direction.y * direction.y ) * tangentialRate * tangentialRate * ( 1.0 + direction.y / shell );
				float footprint = pixelAngle * max( dot( direction, cameraDirection ), 0.05 ) * max( tangentialRate, radialRate );
				float noiseLevel = log2( footprint * cloudScale * ( 1200.0 * NOISE_SIZE / NOISE_CELLS ) / elevation + 1e-8 );

				float evolve = time * cloudSpeed * 200.0;
				float covEnv = cloudCoverage * ( 1.0 - cloudCoverage );
				float minThreshold = 1.0 - min( 1.0, cloudCoverage + covEnv * 0.75 );

				// Evaluate 2-octave macro field at slab base first to reject clear sky in 2 noise calls
				vec2 pBase = uvBase * 600.0;
				float macroBase = 0.55 * noise( pBase, noiseLevel );
				pBase = nextOctave( pBase, evolve );
				macroBase = ( macroBase + 0.275 * noise( pBase, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

				if ( macroBase + 0.34 > minThreshold ) {

					// Subtle large-scale weather modulation for natural cloud banks and storm breaks
					float weather = covEnv > 0.005 ? vnoise( ( uvBase + uvTop ) * 75.0 + vec2( 2.1, 1.3 ) ) : 0.0;
					float localCov = clamp( cloudCoverage + weather * covEnv * 0.65, 0.0, 1.0 );
					float threshold = 1.0 - localCov;

					if ( localCov > 0.005 && macroBase + 0.34 > threshold ) {

						vec2 pTop = uvTop * 600.0;
						float macroTop = 0.55 * noise( pTop, noiseLevel );
						pTop = nextOctave( pTop, evolve );
						macroTop = ( macroTop + 0.275 * noise( pTop, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

						if ( max( macroBase, macroTop ) + 0.24 > threshold ) {

							// Estimate smooth front-surface hit height to sample turret & billow detail once in 3D
							float baseHit = smoothstep( threshold - 0.12, threshold + 0.18, macroBase );
							float slopeDiff = macroTop - macroBase;
							float hPeak = clamp( 0.5 + 0.45 * slopeDiff / ( abs( slopeDiff ) + 0.12 ), 0.15, 0.82 );
							float hProbe = mix( hPeak, 0.18, baseHit * 0.80 );

							vec2 pHit = nextOctave( mix( pBase, pTop, hProbe ), evolve );
							float n3 = noise( pHit, noiseLevel + 2.0 * OCTAVE_LEVEL );
							pHit = nextOctave( pHit, evolve );
							float n4 = noise( pHit, noiseLevel + 3.0 * OCTAVE_LEVEL );

							// Feathery fractal wisps at fringes, transitioning to cauliflower billows on cumulus bodies
							float detailFade = smoothstep( 0.025, 0.24, direction.y );
							float micro = 0.0;
							float midMax = max( macroBase, macroTop ) + 0.12 * n3 + 0.06 * n4 * detailFade;

							if ( detailFade > 0.01 && midMax + 0.10 > threshold ) {

								pHit = nextOctave( pHit, evolve );
								float n5 = noise( pHit, noiseLevel + 4.0 * OCTAVE_LEVEL );
								vec2 ep = vec2( pHit.x * 0.8 + pHit.y * 0.6, pHit.y * 0.8 - pHit.x * 0.6 ) * 2.15 - evolve * 0.7;
								float n6 = noise( ep, noiseLevel + 4.0 * OCTAVE_LEVEL + 1.1043 ); // ep is scaled by 2.15, log2( 2.15 ) = 1.1043

								float wispy = 0.65 * n5 + 0.35 * n6;
								float billow = ( 0.66 * abs( n5 ) + 0.34 * abs( n6 ) - 0.46 ) * 1.45;
								float bodyMask = smoothstep( threshold - 0.01, threshold + 0.15, midMax );
								micro = mix( wispy * 0.09, billow * 0.16, bodyMask );

							}

							float sculpt = 0.12 * n3 + ( 0.06 * n4 + micro ) * detailFade;
							float fieldBase = clamp( macroBase + sculpt * mix( 0.90, 0.60, clamp( macroBase, 0.0, 1.0 ) ), 0.0, 1.0 );
							float fieldTop = clamp( macroTop + sculpt * mix( 1.20, 0.80, clamp( macroTop, 0.0, 1.0 ) ), 0.0, 1.0 );

							if ( max( fieldBase, fieldTop ) > threshold ) {

								float depthNorm = max( 0.18, 0.88 - threshold * 0.88 );
								float pathStretch = 1.0 / max( direction.y, 0.28 );
								float stepSigma = cloudDensity * ( 22.0 / 4.0 ) * mix( 1.0, pathStretch, 0.55 );

								float vis = 1.0;
								float densitySum = 0.0;
								float accumH = 0.0;
								float accumTower = 0.0;
								float accumField = 0.0;

								// Branchless 4-step slab integration (zero noise, sqrt, or exp inside loop)
								for ( int i = 0; i < 4; i ++ ) {

									float h = ( float( i ) + 0.5 ) * 0.25;
									float colNoise = mix( fieldBase, fieldTop, h );
									float colClamped = clamp( ( colNoise - threshold ) / depthNorm, 0.0, 1.0 );
									float towerHeight = ( 2.25 * colClamped ) / ( 1.0 + 1.25 * colClamped );

									float baseShape = smoothstep( 0.0, 0.13, h );
									float crownCap = smoothstep( 0.0, 0.32, towerHeight - h + 0.07 );
									float localDensity = colClamped * ( 0.45 + 0.75 * baseShape ) * crownCap;

									float x = localDensity * stepSigma;
									float stepTrans = 1.0 / ( 1.0 + x + 0.5 * x * x );
									float w = vis * ( 1.0 - stepTrans );
									accumH += w * h;
									accumTower += w * towerHeight;
									accumField += w * colNoise;
									vis *= stepTrans;
									densitySum += localDensity;

								}

								float horizonFade = smoothstep( 0.0, 0.015 + 0.03 * cloudElevation, direction.y );
								float alpha = ( 1.0 - exp( -densitySum * stepSigma ) ) * horizonFade;

								if ( alpha > 0.001 ) {

									float invW = 1.0 / max( 1.0 - vis, 1e-4 );
									float hEff = accumH * invW;
									float towerEff = accumTower * invW;
									float fieldEff = accumField * invW;

									// Project from 3D scattering point toward the sun for turret & belly self-shadowing
									vec2 uvHit = mix( uvBase, uvTop, hEff );
									float sunDist = mix( 0.95, 0.50, max( 0.0, vSunDirection.y ) ) * ( 1.15 - 0.50 * hEff );
									vec2 sunStep = vSunDirection.xz * ( ( sunDist / elevation ) * cloudScale );
									float sunRaw = cloudShadow( uvHit + sunStep, evolve, noiseLevel );
									float sunColDepth = clamp( ( sunRaw - threshold ) / depthNorm, 0.0, 1.0 );
									float sunTower = ( 2.25 * sunColDepth ) / ( 1.0 + 1.25 * sunColDepth );

									float sunRise = max( 0.0, vSunDirection.y ) * 0.26;
									float shadow3D = max( 0.0, sunTower - ( hEff + sunRise ) );
									float slopeShadow = max( 0.0, sunRaw - fieldEff );
									float overheadDepth = max( 0.0, towerEff - hEff );
									float densityExt = cloudDensity * ( 0.70 + 1.30 * cloudDensity );
									float tau = densityExt * ( shadow3D * 3.8 + slopeShadow * 6.0 + overheadDepth * mix( 0.8, 3.0, max( 0.0, vSunDirection.y ) ) + sunColDepth * 0.8 );

									// Dual-lobe Henyey-Greenstein phase + Beer-powder multiple scattering
									float fwdInv = inversesqrt( 1.5184 - 1.44 * cosTheta );
									float hgFwd = min( 0.4816 * fwdInv * fwdInv * fwdInv, 4.5 );
									float backInv = inversesqrt( 1.0625 + 0.5 * cosTheta );
									float hgBack = 0.9375 * backInv * backInv * backInv;
									float phase = mix( hgBack, hgFwd, 0.6 );

									float optDepth = densitySum * stepSigma;
									float powder = mix( 1.0 - 0.36 * exp( -optDepth * 1.3 ), 1.0, max( 0.0, cosTheta ) );
									// direct sunlight fades exponentially with depth; multiply scattered sunlight
									// fades with the slower two-stream law, which keeps thick clouds gray
									float scatter = exp( -tau ) * phase * powder
										+ 0.48 / ( 1.0 + 0.32 * tau ) * mix( 1.0, min( phase, 1.3 ), 0.28 );

									// Attenuate overhead sky ambient through column above hEff to shade flat cloud bases
									float dayFactor = max( smoothstep( -0.1, 0.02, vSunDirection.y ), 0.03 );
									vec3 sunColor = vSunE * vSunFex * mix( 0.011, 0.028, smoothstep( 0.0, 0.5, vSunDirection.y ) );
									vec3 ambientScat = ( vBetaR * ( THREE_OVER_SIXTEENPI * 1.5 ) + vBetaM * ONE_OVER_FOURPI ) / ( vBetaR + vBetaMExt );
									vec3 ambientBase = max( vec3( 0.0 ), vSunE * ambientScat * ( 1.0 - Fex ) );
									vec3 skyAmbientTop = ambientBase * sqrt( ambientBase ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

									float baseAlbedo = mix( 0.42, 0.20, cloudDensity );
									float skyAccess = exp( -overheadDepth * ( 0.65 + 1.65 * cloudDensity ) );
									float heightBounce = baseAlbedo + ( 1.08 - baseAlbedo ) * skyAccess * mix( 0.72, 1.0, hEff );
									vec3 cloudColor = ( skyAmbientTop * heightBounce + sunColor * scatter ) * dayFactor;

									// Composite through sub-cloud airlight while occluding solar disc and nightsky behind clouds
									float airFraction = mix( 0.35, 0.08, cloudElevation );
									float cloudOpticalDepth = dot( vBetaR * sR * airFraction + vBetaMExt * sM * min( 1.0, airFraction * 2.5 ), vec3( 0.2126, 0.7152, 0.0722 ) );
									float cloudTransmittance = exp( -cloudOpticalDepth );
									vec3 aerialCloud = mix( skyInscatter, cloudColor, cloudTransmittance );
									texColor = mix( texColor, aerialCloud, alpha );

								}

							}

						}

					}

				}

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var ld=new M({side:1,depthWrite:!1,depthTest:!1,transparent:!0,uniforms:{sunDir:{value:new j(0,1,0)},haze:{value:1},cover:{value:1}},vertexShader:`varying vec3 v; void main() { v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform vec3 sunDir; uniform float haze, cover; varying vec3 v;
    const float GROUND = 6360.0, TOP = 6460.0; // km
    const vec3 RAYLEIGH = vec3(5.802e-3, 13.558e-3, 33.1e-3), OZONE = vec3(0.650e-3, 1.881e-3, 0.085e-3);
    const float MIE = 3.996e-3, MIE_OUT = 4.40e-3, G = 0.8;
    // metres of each along the way: rayleigh, mie, ozone
    vec3 air(float r) {
      float h = max(r - GROUND, 0.0);
      return vec3(exp(-h / 8.0), exp(-h / 1.2) * haze, max(0.0, 1.0 - abs(h - 25.0) / 15.0));
    }
    vec3 through(vec3 d) { return exp(-(RAYLEIGH * d.x + MIE_OUT * d.y + OZONE * d.z)); }
    float leave(vec3 p, vec3 d, float radius) {
      float b = dot(p, d), c = dot(p, p) - radius * radius;
      return -b + sqrt(max(b * b - c, 0.0));
    }
    void main() {
      vec3 d = normalize(v);
      d.y = max(d.y, 0.004);
      d = normalize(d);
      vec3 eye = vec3(0.0, GROUND + 0.2, 0.0);
      vec3 sun = normalize(sunDir);
      float far = leave(eye, d, TOP);
      float mu = dot(d, sun);
      float pr = 0.0596831 * (1.0 + mu * mu);
      float pm = 0.1193662 * (1.0 - G * G) * (1.0 + mu * mu) / ((2.0 + G * G) * pow(1.0 + G * G - 2.0 * G * mu, 1.5));
      vec3 depth = vec3(0.0), sum = vec3(0.0);
      float before = 0.0;
      for (int i = 1; i <= 28; i++) {
        float t = far * pow(float(i) / 28.0, 2.0);
        float step_ = t - before;
        vec3 p = eye + d * (before + step_ * 0.5);
        before = t;
        float r = length(p);
        vec3 here = air(r);
        depth += here * step_;
        // is the sun hidden behind the earth from here?
        float b = dot(p, sun);
        if (b < 0.0 && b * b - (r * r - GROUND * GROUND) > 0.0) continue;
        float out_ = leave(p, sun, TOP);
        vec3 toSun = vec3(0.0);
        for (int j = 0; j < 8; j++) toSun += air(length(p + sun * out_ * (float(j) + 0.5) / 8.0)) * (out_ / 8.0);
        vec3 lit = through(depth - here * step_ * 0.5 + toSun);
        // air scatters what it has already scattered too: a tenth, evenly, keeps the far side from black
        sum += lit * step_ * (RAYLEIGH * here.x * (pr + 0.008) + MIE * here.y * (pm + 0.008));
      }
      gl_FragColor = vec4(sum * 20.0, cover);
    }`}),ud=.22,dd=2700,ef={low:2.1,fill:1.6,point:.4,bake:.5},tf={clear:.9,cloud:1.6},nf=4100,rf={brighter:.4,darker:2},af={overcast:{zenith:[.93,.97,1.04],horizon:[.31,.323,.347],sunward:[.31,.323,.347]},twilight:{zenith:[.2,.19,.4],horizon:[.33,.24,.31],sunward:[1,.8,.5]},blueHour:{zenith:[.03,.06,.2],horizon:[.09,.11,.3],sunward:[.09,.11,.3]},night:{zenith:[.036,.024,.013],horizon:[.085,.045,.018],sunward:[.085,.045,.018]},cloudNight:{zenith:[.2,.16,.17],horizon:[.45,.3,.22],sunward:[.45,.3,.22]}},of={clear:{rayleigh:1.2,mie:.004,g:.8},hazy:{rayleigh:1.5,mie:.02,g:.8}};function sf(e){let t=Math.floor(e/2.7+.3*Math.sin(e*.9));return .45+.75*(Math.abs(Math.sin(t*91.7)*43758.5)%1)+.04*Math.sin(e*23)}var cf={day:{slope:1.25,power:1.15,saturation:1.25},night:{slope:1.08,power:1.1,saturation:.6}},lf=new M({side:1,depthWrite:!1,transparent:!0,uniforms:{zenith:{value:new C},horizon:{value:new C},glow:{value:new C},sunDir:{value:new j},curve:{value:.5},clouds:{value:0},cover:{value:1}},vertexShader:`varying vec3 v; void main() { v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform vec3 zenith, horizon, glow, sunDir; uniform float curve, clouds, cover; varying vec3 v;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y); }
    void main() {
      vec3 d = normalize(v);
      float up = max(d.y, 0.0);
      float toSun = pow(max(dot(normalize(d.xz + 1e-5), normalize(sunDir.xz + 1e-5)) * 0.5 + 0.5, 0.0), 3.0);
      vec3 c = mix(mix(horizon, glow, toSun * (1.0 - smoothstep(0.0, 0.35, up))), zenith, pow(up, curve));
      vec2 p = d.xz / (up + 0.25) * 2.0;
      float n = noise(p) * 0.6 + noise(p * 2.7) * 0.3 + noise(p * 7.0) * 0.1;
      c *= 1.0 + clouds * (n - 0.5);
      gl_FragColor = vec4(c, cover);
    }`});function uf(){let e=new D,t=new sd;t.scale.setScalar(50);let n=new E(new se(20,32,16),lf);n.renderOrder=1;let r=new E(new se(21,32,16),ld);r.renderOrder=.5,t.renderOrder=0,e.add(t,r,n);let i=lf.uniforms,a=t.material.uniforms;a.showSunDisc.value=0,a.cloudCoverage.value=0;let o=new C;function s(e,t){i.zenith.value.lerp(o.setRGB(...e.zenith),t),i.horizon.value.lerp(o.setRGB(...e.horizon),t),i.glow.value.lerp(o.setRGB(...e.sunward),t)}return{scene:e,set:function({altitude:e,sunDir:o,weather:c}){let l=c===`overcast`||c===`rain`,u=c===`hazy`;a.sunPosition.value.copy(o);let d=u?of.hazy:of.clear;a.rayleigh.value=d.rayleigh,a.mieCoefficient.value=d.mie,a.mieDirectionalG.value=d.g,i.sunDir.value.copy(o);let f=l?0:1-N.smoothstep(e,8,20);r.visible=f>0&&e>-12,ld.uniforms.sunDir.value.copy(o),ld.uniforms.haze.value=u?4:1,ld.uniforms.cover.value=f,t.visible=!l&&f<1,i.curve.value=l?1:.5,i.clouds.value=l?.35:0;let p=l?e<-8?.8:0:1-N.smoothstep(e,-10,-4);if(i.cover.value=l?1:p,n.visible=i.cover.value>0,s(af.overcast,1),c===`rain`)for(let e of[i.zenith,i.horizon,i.glow])e.value.multiplyScalar(.85);l?p>0&&s(af.cloudNight,p):s(af.blueHour,1),l||s(af.night,1-N.smoothstep(e,-16,-10))}}}var df=30,ep={day:80,minute:1020,weather:`clear`},tp=new Set,X={set(e){ep={...ep,...e},tp.forEach(e=>e())},get:()=>ep,subscribe(e){return tp.add(e),()=>void tp.delete(e)}};function np(){let e=new URLSearchParams(location.hash.slice(1)),t={},n=Number.parseFloat(e.get(`hora`)??``),r=Number.parseInt(e.get(`dia`)??``,10),i=e.get(`tempo`);n>=0&&n<=24&&(t.minute=n*60),r>=1&&r<=366&&(t.day=r),ac.includes(i)&&(t.weather=i),Object.keys(t).length&&X.set(t)}typeof window<`u`&&(np(),addEventListener(`hashchange`,np),Object.assign(window,{light:X}));var Z=[{kind:`street`,at:[2.6,5.5,1.5],lumens:6600,kelvin:2e3},{kind:`street`,at:[-10,5.5,2],lumens:7e3,kelvin:4e3},{kind:`street`,at:[8,6,9],lumens:7e3,kelvin:4e3},{kind:`street`,at:[-6,5.5,12],lumens:6600,kelvin:2e3},{kind:`street`,at:[14,6,-8],lumens:6600,kelvin:2e3},{kind:`wall`,at:[-6.65,2.6,-4.5],lumens:3e3,kelvin:2e3},{kind:`wall`,at:[-9.5,2.6,-9.8],lumens:3e3,kelvin:4e3},{kind:`bulb`,at:[-15.28,3.05,-1.6],lumens:800,kelvin:6500},{kind:`wall`,at:[-16.55,3.6,-6.5],lumens:1500,kelvin:2e3},{kind:`tv`,at:[-7.35,1.5,-3.4],lumens:120,kelvin:9e3},{kind:`room`,at:[-6.65,1.5,-6.5],lumens:250,kelvin:2700}],rp=[{at:[-7.495,1.5,-3.4],face:[1,0],size:[.8,.7],kelvin:9e3,nits:180,tv:!0},{at:[-6.505,1.5,-6.5],face:[-1,0],size:[.9,.8],kelvin:2700,nits:90},{at:[-6.505,2.1,-2.8],face:[-1,0],size:[.6,.6],kelvin:6500,nits:60},{at:[-14.605,2.6,-.4],face:[-1,0],size:[.6,.7],kelvin:3e3,nits:70},{at:[-14.605,4.9,-2.9],face:[-1,0],size:[.6,.7],kelvin:6500,nits:60},{at:[-10.6,2,-9.995],face:[0,1],size:[.9,.8],kelvin:4e3,nits:70}],ip=e=>e.kind===`street`?e.lumens/Math.PI:e.lumens/(4*Math.PI),ap=2e4,op=!1;function sp(e,t=[]){Z=e,rp=t,op=!0}var Q={sunDir:new j(0,1,0),sun:new C(0,0,0),sky:new C(0,0,0),night:0,nits:0,windows:0,minute:720},cp=[-44,-1,-52],lp=[44,27,40],up=1e3;function dp(){let e=[],t=e=>e.every((e,t)=>e>cp[t]-8&&e<lp[t]+8);for(let n of Z){if(n.kind===`tv`||n.kind===`room`||!t(n.at))continue;let r=n.kind===`street`,[i,a,o]=n.at;e.push({x:i,y:a,z:o,colour:W(n.kelvin),reach:r?16:8,candela:r?.3*n.lumens/Math.PI:n.lumens/(4*Math.PI),face:r?[0,-1,0]:void 0})}for(let n of rp){if(!t(n.at))continue;let[r,i]=n.face;n.size[1]<=.1&&n.nits>=150?e.push({x:n.at[0]+r*.6,y:n.at[1],z:n.at[2]+i*.6,colour:W(5e3),reach:9,candela:18e3/Math.PI,face:[r,-.35,i],wrap:.6}):e.push({x:n.at[0]+r*.3,y:n.at[1],z:n.at[2]+i*.3,colour:W(n.kelvin),reach:5,candela:n.nits*n.size[0]*n.size[1],face:[r,0,i]})}return e}var em=()=>dp().reduce((e,t)=>e+t.x*3.1+t.y*1.7+t.z+t.candela,0).toFixed(1),tm,nm=0,rm=JSON.parse(`{
 "source": "AWS Terrain Tiles (Mapzen) terrarium z15; SRTM data courtesy of the U.S. Geological Survey (public domain)",
 "built_by": "art/map/build_land.py",
 "format": "uint16 little-endian, centimetres, rows from south to north, columns west to east",
 "cell_m": 4.0,
 "cols": 301,
 "rows": 301,
 "west_m": -600,
 "south_m": -48,
 "road_z": 4.0,
 "road_width_m": 7.0,
 "top_m": 217.3,
 "quarry": {
  "u": 30,
  "n": 555,
  "width_m": 130,
  "depth_m": 64,
  "floor_m": 50.25,
  "face_top_m": 88.6
 },
 "morros": [
  {
   "name": "Morro do Alto",
   "source": "santamarta",
   "centre": [
    20,
    780
   ],
   "radius_m": 470,
   "height_m": 190,
   "turn_deg": 200,
   "mirrored": false,
   "real_relief_m": 268,
   "vertical_scale": 0.71
  },
  {
   "name": "Morro do Oeste",
   "source": "rocinha",
   "centre": [
    -370,
    520
   ],
   "radius_m": 370,
   "height_m": 130,
   "turn_deg": 90,
   "mirrored": true,
   "real_relief_m": 163,
   "vertical_scale": 0.8
  },
  {
   "name": "Morro do Leste",
   "source": "borel",
   "centre": [
    380,
    560
   ],
   "radius_m": 360,
   "height_m": 145,
   "turn_deg": 250,
   "mirrored": false,
   "real_relief_m": 136,
   "vertical_scale": 1.07
  },
  {
   "name": "Baixada (paulista)",
   "source": "brasilandia",
   "centre": [
    -330,
    180
   ],
   "radius_m": 270,
   "height_m": 55,
   "turn_deg": 0,
   "mirrored": false,
   "real_relief_m": 50,
   "vertical_scale": 1.09
  },
  {
   "name": "Morro da Pedra",
   "source": "babilonia",
   "centre": [
    310,
    210
   ],
   "radius_m": 260,
   "height_m": 72,
   "turn_deg": 180,
   "mirrored": true,
   "real_relief_m": 208,
   "vertical_scale": 0.35
  }
 ],
 "slopes": {
  "land_without_road_and_quarry": {
   "median_deg": 22.7,
   "p90_deg": 42.9,
   "p99_deg": 54.1,
   "over_30_pct": 31.1
  },
  "real": {
   "santamarta": {
    "median_deg": 17.2,
    "p90_deg": 39.5,
    "p99_deg": 60.4,
    "over_30_pct": 22.7
   },
   "rocinha": {
    "median_deg": 22.0,
    "p90_deg": 40.9,
    "p99_deg": 60.5,
    "over_30_pct": 26.7
   },
   "borel": {
    "median_deg": 13.8,
    "p90_deg": 29.7,
    "p99_deg": 45.6,
    "over_30_pct": 9.6
   },
   "brasilandia": {
    "median_deg": 11.5,
    "p90_deg": 20.4,
    "p99_deg": 29.9,
    "over_30_pct": 1.0
   },
   "babilonia": {
    "median_deg": 14.2,
    "p90_deg": 36.6,
    "p99_deg": 63.6,
    "over_30_pct": 17.7
   }
  }
 }
}`),im={x0:-104,x1:178,z0:18,z1:62},am=-103,om=e=>Math.abs(Math.sin(e*91.73)*43758.5453)%1,sm=new C(1,.72,.52),cm=e=>e.kind===`street`;function lm({level:e,exposure:t}){let n=P(e=>e.camera),r=R.useRef([]),i=R.useRef([]),a=R.useRef(0),o=R.useRef({down:[],round:[]}),s=R.useMemo(()=>new j,[]),{heads:c,panes:l,poles:u,halos:f}=R.useMemo(()=>{let e=new re,t=new C,n=new sn(new se(1,10,6),new A,Z.filter(e=>e.kind!==`tv`&&e.kind!==`room`).length),r=0;for(let i of Z){if(i.kind===`tv`||i.kind===`room`)continue;let a=i.kind===`bulb`?[.04,.05,.04]:[.16,.06,.12];n.setMatrixAt(r,e.makeScale(a[0],a[1],a[2]).setPosition(...i.at)),n.setColorAt(r++,t.setRGB(...W(i.kelvin)))}let i=new sn(new k(1,1),new A,rp.length);rp.forEach((n,r)=>{e.makeRotationY(Math.atan2(n.face[0],n.face[1])),e.scale(s.set(n.size[0],n.size[1],1)).setPosition(...n.at),i.setMatrixAt(r,e),i.setColorAt(r,t.setRGB(...W(n.kelvin)).multiplyScalar(n.nits/100))});let a=Z.filter(cm),o=new sn(new te(.09,.12,1,8),new ae({color:`#6f6d69`,roughness:.9}),a.length);a.forEach((t,n)=>o.setMatrixAt(n,e.makeScale(1,t.at[1],1).setPosition(t.at[0]+.2,t.at[1]/2,t.at[2])));let c=new ie;c.setAttribute(`position`,new _(Z.filter(e=>e.kind!==`tv`&&e.kind!==`room`).flatMap(e=>e.at),3)),c.setAttribute(`color`,new _(Z.filter(e=>e.kind!==`tv`&&e.kind!==`room`).flatMap(e=>W(e.kelvin)),3));let l=document.createElement(`canvas`);l.width=l.height=64;let u=l.getContext(`2d`),f=u.createRadialGradient(32,32,0,32,32,32);return f.addColorStop(0,`rgba(255,255,255,1)`),f.addColorStop(.15,`rgba(255,255,255,0.35)`),f.addColorStop(1,`rgba(255,255,255,0)`),u.fillStyle=f,u.fillRect(0,0,64,64),{heads:n,panes:i,poles:o,halos:new d(c,new p({map:new m(l),size:1.4,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,opacity:.5}))}},[s]);R.useEffect(()=>()=>{for(let e of[c,l,u,f])e.geometry.dispose(),e.material.dispose()},[c,l,u,f]);let h=R.useMemo(()=>new C,[]);return ot(({clock:u},d)=>{if(a.current-=d,a.current<=0){a.current=.25,n.getWorldDirection(s).multiplyScalar(3).add(n.position);let t=e=>ip(e)/(4+s.distanceToSquared(new j(...e.at))),r=[...Z].sort((e,n)=>t(n)-t(e));o.current={down:r.filter(cm).slice(0,e.spots),round:r.filter(t=>!e.spots||!cm(t)).slice(0,e.points)}}let f=t.current,p=(e,t)=>{if(e){if(!t)return void(e.intensity=0);e.position.set(...t.at),e.color.setRGB(...W(t.kelvin)),e.intensity=ip(t)*f*(J?ef.point:1)*(t.kind===`tv`?sf(u.elapsedTime):1),`target`in e&&(e.target.position.set(t.at[0],t.at[1]-1,t.at[2]),e.target.updateMatrixWorld())}};r.current.forEach((e,t)=>p(e,o.current.down[t])),i.current.forEach((e,t)=>p(e,o.current.round[t])),c.material.color.setScalar(Math.min(3,ap*f)),l.material.color.setScalar(Math.min(1.5,100*f*3)),rp.forEach((e,t)=>{e.tv&&l.setColorAt(t,h.setRGB(...W(e.kelvin)).multiplyScalar(sf(u.elapsedTime+t*7.3)*e.nits/100))}),l.instanceColor&&(l.instanceColor.needsUpdate=!0)}),B.jsxs(B.Fragment,{children:[B.jsx(`primitive`,{object:c}),B.jsx(`primitive`,{object:l}),e.halos&&B.jsx(`primitive`,{object:u}),e.halos&&B.jsx(`primitive`,{object:f}),Array.from({length:e.spots},(t,n)=>B.jsx(`spotLight`,{ref:e=>void(r.current[n]=e),angle:1.3,penumbra:.6,decay:2,distance:25,castShadow:n===0&&e.lampShadow>0,"shadow-mapSize":[e.lampShadow||256,e.lampShadow||256],"shadow-bias":-.002,"shadow-normalBias":.03,"shadow-radius":3,"shadow-camera-near":.2},`${e.spots}-${n}`)),Array.from({length:e.points},(t,n)=>B.jsx(`pointLight`,{ref:e=>void(i.current[n]=e),decay:2,distance:18},`${e.points}-${n}`))]})}function um(e,t){e.traverse(e=>{let n=e.material;if(!e.isMesh||!n?.isMeshStandardMaterial)return;let r=n.userData.dry??={roughness:n.roughness,color:n.color.clone()};n.roughness=t?.3:r.roughness,n.color.copy(r.color).multiplyScalar(t?.6:1)})}var $=12,dm=6.5;function eh({drops:e}){let t=P(e=>e.camera),n=R.useMemo(()=>{let t=new Float32Array(e*6);for(let n=0;n<e;n++){let e=e=>Math.abs(Math.sin((n+1)*e)*43758.5453)%1,r=e(12.9)*$-$/2,i=e(78.2)*$,a=e(37.7)*$-$/2;t.set([r,i,a,r,i+.13,a],n*6)}let n=new ie;n.setAttribute(`position`,new s(t,3));let r=new g(n,new v({color:`#aab4bd`,transparent:!0,opacity:.35,depthWrite:!1}));return r.frustumCulled=!1,r},[e]),r=R.useMemo(()=>{let e=n.clone();return e.position.y=$,new le().add(n,e)},[n]);return ot(({clock:e})=>{let n=e.elapsedTime*dm%$;r.position.set(t.position.x,t.position.y-$/2-n,t.position.z)}),B.jsx(`primitive`,{object:r})}nt.fog_fragment=nt.fog_fragment.replace(`float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );`,`float fogFactor = 1.0 - exp( - fogDensity * vFogDepth );`);var th=120,nh=(e,t,n)=>.2126*e+.7152*t+.0722*n,rh=e=>`vec3( ${e.slope.toFixed(3)}, ${e.power.toFixed(3)}, ${e.saturation.toFixed(3)} )`;nt.tonemapping_pars_fragment=nt.tonemapping_pars_fragment.replace(/color \*= toneMappingExposure;(\s*color = LINEAR_SRGB_TO_LINEAR_REC2020)/,`float agxDay = clamp( toneMappingExposure - 1.0, 0.0, 1.0 );$1`).replace(`color = agxDefaultContrastApprox( color );`,`color = agxDefaultContrastApprox( color );
	vec3 look = mix( ${rh(cf.night)}, ${rh(cf.day)}, agxDay );
	color = pow( max( color * look.x, 0.0 ), vec3( look.y ) );
	float grey = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
	color = grey + look.z * ( color - grey );`);function ih({altitude:e,azimuth:t}){let n=N.degToRad(e),r=N.degToRad(t);return new j(Math.cos(n)*Math.sin(r),Math.sin(n),-Math.cos(n)*Math.cos(r))}function ah(e=X.get().day*1440+X.get().minute){let{weather:t}=X.get(),n=Math.floor(e/1440),r=e-n*1440,i=cc(n,r),a=function(e,t){let n=sc(e,t);return{...function(e,t,n){let r=U*-n,i=U*t,a=os(e),o=rc(ss(a)),s=us(a,r)-o.ra,c=ls(s,i,o.dec),l=c-oo(as/o.dist*H(c)),u=so(V(s),ao(i)*H(o.dec)-V(o.dec)*H(s));return{azimuth:cs(s,i,o.dec),altitude:(l+ds(l))/U,distance:o.dist,parallacticAngle:u/U}}(n,oc.latitude,oc.longitude),fraction:ic(n).fraction}}(n,r),o=function(e,t){let n=uc[t];if(e>=0){let t=Math.sin(e*Math.PI/180),r=Math.min(1,e/2);return{direct:n.c===1/0?0:lc*Math.exp(-n.c*dc(e))*r,sky:(n.A+n.B*t**n.C)*n.scale}}let r=Math.max(1,el.findIndex(([t])=>t>=e)),[i,a]=el[r-1],[o,s]=el[r],c=Math.max(0,(e-i)/(o-i));return{direct:0,sky:Math.exp(Math.log(a)+(Math.log(s)-Math.log(a))*c)*(n.A*n.scale/800)}}(i.altitude,t),s=function(e,t,n){return n===`overcast`||n===`rain`?0:.25*t**3*Math.max(0,Math.sin(e*Math.PI/180))}(a.altitude,a.fraction,t),c=o.direct<=s&&i.altitude<0,l=ih(c?a:i),u=ih(i),d=c?s:o.direct,f=o.sky+tl(t);return{day:n,minute:r,weather:t,sun:i,moon:a,night:c,direction:l,sunDir:u,direct:d,sky:f,flat:f+d*Math.max(0,l.y)}}function oh({level:e,shadowMap:t}){let n=(J?ia:ra)[e],{gl:r,scene:s,camera:l}=P(),u=R.useSyncExternalStore(X.subscribe,X.get),d=R.useRef(null),f=R.useRef(null),p=R.useRef(0),g=R.useMemo(uf,[]),[v,y]=R.useState(!1),b=R.useRef({now:ah(),follow:function(){let e=NaN,t=NaN,n=0,r=0;return(i,a)=>{r+=a,Number.isNaN(e)||Math.abs(i-e)>df?(e=t=i,n=r=0):i!==t&&(n=(i-e)/Math.min(5,Math.max(a,r)),t=i,r=0);let o=n*a;return e=Math.abs(t-e)<=Math.abs(o)?t:e+o}}(),baked:``,skyLux:1,horizon:new C,up:new C,open:1,night:``,windows:null,lamps:Z,look:0,log:NaN,shade:null,boxes:-1,testGround:!1});R.useEffect(()=>{r.toneMapping=6,r.debug.checkShaderErrors=!1},[r]);let w=R.useMemo(()=>{let e=new rt(n.sky||16,{type:T}),t=new rt(32,{type:T});return{small:t,meter:new o(.1,100,t),cube:e,camera:new o(.1,100,e),pmrem:new en(r),env:null}},[r,n.sky]);R.useEffect(()=>()=>{s.environment=s.background=null,w.cube.dispose(),w.small.dispose(),w.env?.dispose(),w.pmrem.dispose(),b.current.baked=``},[w,s]),R.useEffect(()=>{b.current.baked=``,b.current.boxes=-1},[n]);let te=R.useMemo(()=>new h,[]),ne=R.useMemo(()=>[[0,1,0],[1,1,0],[-1,1,0],[0,1,1],[0,1,-1],[1,.4,1],[-1,.4,1],[1,.4,-1],[-1,.4,-1]].map(e=>new j(...e).normalize()),[]),D=R.useMemo(()=>({a:new j,b:new j,c:new j,m:new re,q:new re}),[]);ot((e,o)=>{var u;let h=b.current,T=X.get(),O=h.now=ah(h.follow(T.day*1440+T.minute,o)),ae=Math.abs(O.sun.altitude)<10,ce=[O.weather,Math.round(O.sun.altitude*(ae?2:1))/(ae?2:1),Math.round(O.sun.azimuth/3),n.sky,n.env,h.boxes>th].join();if(ce!==h.baked&&(function(e){let t=b.current;g.set({altitude:e.sun.altitude,sunDir:e.sunDir,weather:e.weather});let{cube:i,camera:a,small:o,meter:s,pmrem:c}=w;s.update(r,g.scene);let l=o.width,u=new Uint16Array(l*l*4),d=new j,f=new j,p=0,m=0;for(let e of[0,1,2,4,5]){r.readRenderTargetPixels(o,0,0,l,l,u,e);for(let t=0;t<l;t+=1)for(let n=0;n<l;n+=1){let r=2*(n+.5)/l-1,i=2*(t+.5)/l-1,a=1+r*r+i*i,o=e===2?1/Math.sqrt(a):-i/Math.sqrt(a);if(o<=0)continue;let s=(t*l+n)*4,c=[0,1,2].map(e=>Math.min(100,oe.fromHalfFloat(u[s+e]))),h=o*4/(l*l*a**1.5);p+=nh(c[0],c[1],c[2])*h,d.x+=c[0]*h,d.y+=c[1]*h,d.z+=c[2]*h,e!==2&&o<.15&&(f.x+=c[0],f.y+=c[1],f.z+=c[2],m++)}}if(t.skyLux=Math.max(p,1e-4),f.divideScalar(m||1),t.horizon.setRGB(f.x,f.y,f.z),d.divideScalar(Math.PI*t.skyLux),t.up.setRGB(d.x,d.y,d.z),!n.env)return void(n.sky&&a.update(r,g.scene));let h=ud*e.flat/Math.PI*(t.skyLux/e.sky),_=new E(new se(10,16,8,0,Math.PI*2,Math.PI*.56,Math.PI*.44),new A({side:1,depthTest:!1}));_.renderOrder=2,_.material.transparent=!0;let v=e.night?il(2700):[1.15,.98,.82];_.material.color.setRGB(v[0]*h,v[1]*h,v[2]*h);let y=new E(new se(9,16,12),new A({side:1,depthTest:!1,transparent:!0,opacity:.7}));y.renderOrder=3,y.visible=t.boxes>th;let x=.75*t.skyLux/Math.PI;y.material.color.setRGB(1.12*x,x,.84*x),g.scene.add(_,y),a.update(r,g.scene),g.scene.remove(_,y),y.geometry.dispose(),y.material.dispose(),_.geometry.dispose(),_.material.dispose(),w.env=c.fromCubemap(i.texture,w.env)}(O),(!h.baked.startsWith(O.weather)||Math.abs(Number(h.baked.split(`,`)[1])-O.sun.altitude)>2)&&(h.log=NaN),h.baked=ce,um(s,O.weather===`rain`)),a.shown||id(s,n.contact),h.look-=o,h.look<=0){h.look=.3;let e=0,t=[],r=0,a=!1;s.traverse(e=>{a||=e.type===`GridHelper`,no(e)&&(t.push(e),r++)});for(let n of ne)te.set(l.position,n),te.intersectObjects(t,!1).length||e++;if(h.testGround=a,h.open=t.length?e/ne.length:1,r!==h.boxes&&(h.boxes=r,um(s,O.weather===`rain`),h.shade&&=(s.remove(h.shade),h.shade.geometry.dispose(),null),r&&r<=th&&n.contact)){s.add(h.shade=function(e){let t=ro(e),n=(e,n,r)=>{let i=-1/0;for(let a of t)e>a.min.x&&e<a.max.x&&n>a.min.z&&n<a.max.z&&a.max.y<r&&a.max.y>i&&(i=a.max.y);return i},r=(e,n,r)=>t.some(t=>e>t.min.x&&e<t.max.x&&r>t.min.z&&r<t.max.z&&n>t.min.y&&n<t.max.y),i=[],a=[],o=(e,t)=>{for(let n of[0,1,2,2,1,3])i.push(...e[n]),a.push(0,0,0,t[n])};for(let e of t){let{min:t,max:i}=e;for(let[e,a,s,c,l,u]of[[t.x,i.z,i.x,i.z,0,1],[i.x,t.z,t.x,t.z,0,-1],[i.x,i.z,i.x,t.z,1,0],[t.x,t.z,t.x,i.z,-1,0]]){let d=Math.hypot(s-e,c-a),f=Math.ceil(d/.4);for(let d=0;d<f;d++){let p=t=>[e+(s-e)*t,a+(c-a)*t],[m,h]=p(d/f),[g,_]=p((d+1)/f),[v,y]=p((d+.5)/f),b=n(v+l*.02,y+u*.02,i.y-.1);if(b===-1/0||t.y>b+.05)continue;let x=i.y-b;for(let e=1;e<eo.length;e++){let t=eo[e-1],a=eo[e];if(r(v+l*a,b+.02,y+u*a)||n(v+l*a,y+u*a,i.y-.1)<b-.01)break;let s=b+.003+e*2e-4;o([[m+l*t,s,h+u*t],[g+l*t,s,_+u*t],[m+l*a,s,h+u*a],[g+l*a,s,_+u*a]],[to(t,x),to(t,x),to(a,x),to(a,x)])}let S=Math.min(.4,x),C=.003;o([[m+l*C,b,h+u*C],[g+l*C,b,_+u*C],[m+l*C,b+S,h+u*C],[g+l*C,b+S,_+u*C]],[.35,.35,0,0])}}}let s=new ie;s.setAttribute(`position`,new _(i,3)),s.setAttribute(`color`,new _(a,4));let c=new A({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-1}),l=new E(s,c);return l.name=`contact-shade`,l}(s)),function(e){let t=lu(e);t&&uu(t)}(ro(s));let e=dl(ro(s));e&&cu(e)}if(op&&r>th&&h.lamps!==Z){h.lamps=Z;let e=em();if(e!==h.night){h.night=e;let t=ro(s);h.windows&&(s.remove(h.windows),function(e){for(let t of[e,e.children[0]])t.material.map?.dispose(),t.material.dispose(),t.dispose();e.geometry.dispose()}(h.windows)),s.add(h.windows=function(e){let t=function(e){let t=[],n=new j,r=t=>!e.some(e=>e.containsPoint(t)),i=0;for(let a of e){let{min:e,max:o}=a;if(!(o.y-e.y<2.4||o.y<1.5))for(let[a,s,c]of[[`x`,-1,-Math.PI/2],[`x`,1,Math.PI/2],[`z`,-1,Math.PI],[`z`,1,0]]){let l=a===`x`?`z`:`x`;if(o[l]-e[l]<2)continue;let u=s>0?o[a]:e[a];for(let d=Math.max(e.y,0)+1.5;d<o.y-.7;d+=2.75)for(let f=e[l]+1.1;f<o[l]-.7;f+=1.9){if(i++,om(i)>.3+.45*om(Math.floor(f/5)*7+Math.floor(d/3)+u))continue;let p=new j;if(p[a]=u+s*.1,p[l]=f+(om(i+1)-.5)*.5,p.y=d,p.x>im.x0&&p.x<im.x1&&p.z>im.z0&&p.z<im.z1||rp.some(e=>Math.abs(e.at[0]-p.x)<2.2&&Math.abs(e.at[2]-p.z)<2.2&&Math.abs(e.at[1]-p.y)<1.8)||Math.abs(p.x)<11&&p.z<9||p.y<3.4&&Math.abs(p.x)<22&&p.z>6&&p.z<34||(n.copy(p),n[a]+=s*.6,!r(n)))continue;let m=[2*Math.min(p[l]-e[l],o[l]-p[l]),2*Math.min(p.y-Math.max(e.y,0),o.y-p.y+.15)];t.push({at:p,turn:c,w:.55+.6*om(i+2),h:.6+.5*om(i+3),k:i,room:m})}}}return t}(e),n=new sn(new k(1,1),new A({map:function(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=(e,n,r,i,a)=>(t.fillStyle=`rgb(${e},${e},${e})`,t.fillRect(n,r,i,a));n(235,0,0,64,64),n(150,0,0,26,64),n(190,0,0,64,12);for(let e=8;e<64;e+=11)n(70,e,0,2,64);n(30,30,0,4,64),t.strokeStyle=`#141210`,t.lineWidth=7,t.strokeRect(0,0,64,64);let r=new m(e);return r.colorSpace=x,r}()}),t.length),r=new re,i=new ee,a=new C,o=new j,s=new j,c=new j(0,1,0),l=rp.filter(e=>e.at[1]>3.4&&e.nits<150),u=new sn(n.geometry,new A({map:function(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,36,4,32,36,28);n.addColorStop(0,`rgb(255,255,255)`),n.addColorStop(.35,`rgb(120,120,120)`),n.addColorStop(1,`rgb(0,0,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new m(e);return r.colorSpace=x,r}(),transparent:!0,depthWrite:!1,blending:2}),t.length+l.length);return t.forEach((e,t)=>{i.setFromAxisAngle(c,e.turn),n.setMatrixAt(t,r.compose(e.at,i,o.set(e.w,e.h,1)));let l=om(e.k+4),d=l<.68?2400:l<.9?3e3:l<.97?5e3:9e3;a.setRGB(...W(d)).multiplyScalar(.55+1.3*om(e.k+5)**2),n.setColorAt(t,a),s.set(0,0,-.04).applyQuaternion(i).add(e.at),u.setMatrixAt(t,r.compose(s,i,o.set(Math.min(e.w*3.6,e.room[0]),Math.min(e.h*3,e.room[1]),1))),u.setColorAt(t,a.multiply(sm))}),l.forEach((e,n)=>{i.setFromAxisAngle(c,Math.atan2(e.face[0],e.face[1])),s.set(e.face[0],0,e.face[1]).multiplyScalar(.05).add(o.fromArray(e.at)),u.setMatrixAt(t.length+n,r.compose(s,i,o.set(e.size[0]*3.2,e.size[1]*2.8,1))),u.setColorAt(t.length+n,a.setRGB(...W(e.kelvin)).multiply(sm).multiplyScalar(Math.min(1.2,e.nits/60)))}),u.name=`night-spill`,u.computeBoundingSphere(),n.add(u),n.name=`night-windows`,n.visible=!1,n.computeBoundingSphere(),n}(t)),i(function(e,t){let n=new Float32Array(e.length*6);e.forEach((e,t)=>n.set([e.min.x,e.min.y,e.min.z,e.max.x,e.max.y,e.max.z],t*6)),tm??=new Worker(new URL(new URL(`nightBake.worker-CyMNPvZh.js`,import.meta.url).href,``+import.meta.url),{type:`module`});let r=++nm,i=tm;return new Promise((e,a)=>{let o=({data:n})=>{if(n.n===r){if(i.removeEventListener(`message`,o),r===nm){let{bake:e}=n,r=new ut(e.data,...e.n);r.minFilter=r.magFilter=S,r.needsUpdate=!0,t(r,e.min,e.size)}e()}};i.addEventListener(`message`,o),i.addEventListener(`error`,e=>a(Error(`lamp light: ${e.message}`)),{once:!0}),i.postMessage({n:r,boxes:n,lit:dp()},[n.buffer])})}(t,(e,t,n)=>{q.nightMap.value?.dispose(),q.nightMap.value=e,q.nightMin.value.fromArray(t),q.nightSize.value.fromArray(n)}))}}id(s,n.contact)}let le=O.flat<20,M=le&&(h.testGround||op);M!==v&&y(M);let et=O.flat*(.15+.85*h.open)+(M?30:le?10:0),tt=N.smoothstep(O.sun.altitude,-5,-1)*(1-N.smoothstep(O.sun.altitude,3,12)),P=Math.log((u=ud*et/Math.PI,.48*(1.03-2/(2+Math.log10(u+1)))/u*(1-.5*tt)));Number.isNaN(h.log)||!a.shown?h.log=P:h.log+=(P-h.log)*(1-Math.exp(-Math.min(o,.1)/(P<h.log?rf.brighter:rf.darker)));let F=p.current=Math.exp(h.log);r.toneMapping===6&&(r.toneMappingExposure=1+N.smoothstep(O.sun.altitude,-6,6));let nt=O.sky*F/h.skyLux,rt=O.sun.altitude<-4?O.weather===`overcast`||O.weather===`rain`?tf.cloud:tf.clear:0,it=Math.max(nt,rt*F*Math.PI/h.skyLux),at=h.horizon.clone().multiplyScalar(it);s.fog??=new c(0,0);let ot=s.fog;ot.color.copy(at),ot.density=3.912/al[O.weather],n.sky||J?(s.background=n.sky?w.cube.texture:s.visible?w.small.texture:null,s.backgroundIntensity=it):(s.background instanceof C||(s.background=new C),s.background.copy(at).lerp(lh.copy(h.up).multiplyScalar(O.sky*F/Math.PI),.4)),s.environment=n.env?w.env?.texture??null:null;let st=h.boxes>th&&!(du&&n.contact)?.2+.8*h.open:1;if(s.environmentIntensity=it*st,f.current){f.current.color.copy(h.up),h.boxes>th&&f.current.color.lerp(lh.setRGB(1.1,1,.86).multiplyScalar((h.up.r+h.up.g+h.up.b)/3),.6),f.current.groundColor.setRGB(1.1,.98,.86).multiplyScalar(ud*O.flat/O.sky);let e=n.env?0:ef.low*N.smoothstep(O.sun.altitude,-6,-1)*(1-N.smoothstep(O.sun.altitude,3,14));if(f.current.intensity=O.sky*F*(it/nt)*st*(1+e),M&&!n.spots){let e=5*(J?ef.fill:1),t=f.current.intensity+e*F,n=lh.setRGB(...W(dd)).multiplyScalar(e*F/t);f.current.color.multiplyScalar(f.current.intensity/t).add(n),f.current.groundColor.copy(f.current.color).multiplyScalar(.6),f.current.intensity=t}}{let e=O.minute,t=N.clamp((e/60-G[0])/(G[1]-G[0]),0,G.length-1),n=Math.min(Math.floor(t),G.length-2),r=Math.round((t-n)*16)/16,i=q.bounceSlice.value;(i.x!==n||i.z!==r)&&(i.set(n,n+1,r),J&&su())}let ct=O.night?0:O.direct*F,I=O.weather===`clear`||O.weather===`hazy`?.2*O.sky*F*N.smoothstep(O.sun.altitude,-5,0)*(1-N.smoothstep(O.sun.altitude,4,14)):0,lt=rl(O.sun.altitude,O.weather);q.bounceLight.value.setRGB(lt[0]*sl[0]*ct,lt[1]*sl[1]*ct,lt[2]*sl[2]*ct),q.nightGain.value=M&&q.nightMap.value?up*F*.1*(J?ef.bake:1):0,Q.sunDir.copy(O.direction),Q.sun.setRGB(...O.night?il(nf):lt).multiplyScalar(O.direct*F).add(lh.setRGB(...rl(0,O.weather)).multiplyScalar(3*I)),I>0&&Q.sunDir.setY(Math.max(Q.sunDir.y,.09)).normalize(),Q.sky.copy(h.up).multiplyScalar(Math.PI*O.sky*F*it/nt),Q.night=1-N.smoothstep(Math.log10(Math.max(O.flat,.01)),Math.log10(20),Math.log10(600)),Q.nits=Math.min(.015,3*F),Q.windows=1-N.smoothstep(Math.log10(Math.max(O.flat,.01)),Math.log10(600),Math.log10(8e3)),Q.minute=O.minute,q.townLight.value.setRGB(5,2.9,1.2).multiplyScalar(F*Q.night),h.windows&&function(e,t,n){e.visible=n,e.material.color.setScalar(t),e.children[0].material.color.setScalar(t*.2)}(h.windows,100*Q.nits*Q.windows,Q.windows>.3);let L=d.current;if(L){if(L.color.setRGB(...O.night?il(nf):rl(O.sun.altitude,O.weather)),L.intensity=O.direct*F,I>0){let e=rl(0,O.weather),t=L.intensity+3*I;L.color.multiplyScalar(L.intensity/t).add(lh.setRGB(...e).multiplyScalar(3*I/t)),L.intensity=t}let e=n.shadowExtent;l.getWorldDirection(D.a).multiplyScalar(e*.5).add(l.position),D.a.y=l.position.y-1.6,D.b.copy(I>0?O.sunDir:O.direction),I>0&&D.b.setY(Math.max(D.b.y,.09)).normalize(),D.m.lookAt(D.b,sh,ch),D.q.copy(D.m).invert();let r=2*e/t;D.a.applyMatrix4(D.q),D.a.x=Math.round(D.a.x/r)*r,D.a.y=Math.round(D.a.y/r)*r,D.a.applyMatrix4(D.m),L.target.position.copy(D.a),L.target.updateMatrixWorld(),L.position.copy(I>0?D.c.copy(O.sunDir).setY(Math.max(O.sunDir.y,.09)).normalize():O.direction).multiplyScalar(60).add(D.a)}h.shade&&(h.shade.material.opacity=.55+.45*(O.sky/Math.max(O.flat,1e-6)))}),R.useEffect(()=>{window.leiMeasure=e=>(r.toneMapping=1,r.toneMappingExposure=.25,e.map(e=>{let t=new j(...e).project(l);return[(t.x+1)/2,(1-t.y)/2]})),window.leiSettle=()=>void(b.current.log=NaN),window.leiLight=()=>{let t=b.current;return{...X.get(),level:e,sun:t.now.sun,lux:t.now.flat,direct:t.now.direct,exposure:p.current,lamps:t.now.flat<20,shown:t.now.day*1440+t.now.minute,shadows:n.shadows,sky:n.sky,env:n.env,draws:r.info.render.calls,textures:r.info.memory.textures,programs:r.info.programs?.length??0}}},[r,l,e,n]);let O=e===2,ae=u.weather!==`overcast`&&u.weather!==`rain`&&!(O&&v);return B.jsxs(B.Fragment,{children:[B.jsx(`hemisphereLight`,{ref:f,visible:!n.env}),ae&&B.jsx(`directionalLight`,{ref:d,castShadow:n.shadows,"shadow-mapSize":[t,t],"shadow-bias":-2e-4,"shadow-normalBias":.02,"shadow-radius":2,children:B.jsx(`orthographicCamera`,{attach:`shadow-camera`,args:[-n.shadowExtent,n.shadowExtent,n.shadowExtent,-n.shadowExtent,1,120]})},t),v&&B.jsx(lm,{level:n,exposure:p}),u.weather===`rain`&&B.jsx(eh,{drops:n.drops})]})}var sh=new j,ch=new j(0,1,0),lh=new C;export{ta as C,lr as D,cr as E,rr as O,ea as S,ur as T,li as _,sp as a,di as b,id as c,da as d,ua as f,ar as g,ui as h,Q as i,W as l,sr as m,am as n,X as o,ca as p,rm as r,td as s,oh as t,sa as u,dr as v,na as w,oi as x,ei as y};