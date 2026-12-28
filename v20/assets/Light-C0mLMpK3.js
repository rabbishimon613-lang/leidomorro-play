const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Rain-CGVgcbld.js","./rolldown-runtime-BLXQ4ufn.js","./light-BMbTs_81.js","./index-BnriwKaY.js","./index-Cd8xw0f3.css","./three.core-lnTAXZ0T.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$l as t,eu as n,f as o,m as i,r as a,t as r}from"./index-BnriwKaY.js";import{$ as s,$n as c,$r as l,Bt as u,Dr as d,E as f,Fr as p,Hn as m,Ir as h,L as g,Li as _,Lt as v,Mo as y,O as b,Qi as x,Rn as S,U as C,Wi as w,Wr as ee,Yt as T,ar as E,ct as te,do as ne,ea as D,ft as O,io as re,ir as ie,j,ja as ae,jr as oe,mr as se,mt as ce,or as A,pa as le,qa as k,ro as M,sn as ue,ta as N,tr as P,ut as de,zi as F}from"./three.core-lnTAXZ0T.js";import{$t as et,G as tt,J as nt,Jt as rt,Kt as it,Qt as I,U as L,W as at,X as ot,Xt as st,Y as ct,Yt as lt,Z,Zt as ut,a as dt,an as en,c as z,cn as tn,d as nn,dn as rn,en as an,i as on,in as sn,l as cn,ln as B,n as ln,o as un,q,qt as dn,r as er,rn as tr,s as nr,t as H,tn as rr,u as ir,un as ar}from"./light-BMbTs_81.js";var U=e(n(),1),W=e(n());function or(e,t){let n;return(...r)=>{window.clearTimeout(n),n=window.setTimeout(()=>e(...r),t)}}function sr({debounce:e,scroll:t,polyfill:n,offsetSize:r}={debounce:0,scroll:!1,offsetSize:!1}){let i=n||(typeof window>`u`?class{}:window.ResizeObserver);if(!i)throw Error(`This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills`);let[a,o]=U.useState({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),s=U.useRef({element:null,scrollContainers:null,resizeObserver:null,lastBounds:a,orientationHandler:null}),c=e?typeof e==`number`?e:e.scroll:null,l=e?typeof e==`number`?e:e.resize:null,u=U.useRef(!1);U.useEffect(()=>(u.current=!0,()=>void(u.current=!1)));let[d,f,p]=U.useMemo(()=>{let e=()=>{if(!s.current.element)return;let{left:e,top:t,width:n,height:i,bottom:a,right:c,x:l,y:d}=s.current.element.getBoundingClientRect(),f={left:e,top:t,width:n,height:i,bottom:a,right:c,x:l,y:d};s.current.element instanceof HTMLElement&&r&&(f.height=s.current.element.offsetHeight,f.width=s.current.element.offsetWidth),Object.freeze(f),u.current&&!ur(s.current.lastBounds,f)&&o(s.current.lastBounds=f)};return[e,l?or(e,l):e,c?or(e,c):e]},[o,r,c,l]);function m(){s.current.scrollContainers&&(s.current.scrollContainers.forEach(e=>e.removeEventListener(`scroll`,p,!0)),s.current.scrollContainers=null),s.current.resizeObserver&&(s.current.resizeObserver.disconnect(),s.current.resizeObserver=null),s.current.orientationHandler&&(`orientation`in screen&&`removeEventListener`in screen.orientation?screen.orientation.removeEventListener(`change`,s.current.orientationHandler):`onorientationchange`in window&&window.removeEventListener(`orientationchange`,s.current.orientationHandler))}function h(){s.current.element&&(s.current.resizeObserver=new i(p),s.current.resizeObserver.observe(s.current.element),t&&s.current.scrollContainers&&s.current.scrollContainers.forEach(e=>e.addEventListener(`scroll`,p,{capture:!0,passive:!0})),s.current.orientationHandler=()=>{p()},`orientation`in screen&&`addEventListener`in screen.orientation?screen.orientation.addEventListener(`change`,s.current.orientationHandler):`onorientationchange`in window&&window.addEventListener(`orientationchange`,s.current.orientationHandler))}return function(e,t){U.useEffect(()=>{if(t){let t=e;return window.addEventListener(`scroll`,t,{capture:!0,passive:!0}),()=>void window.removeEventListener(`scroll`,t,!0)}},[e,t])}(p,!!t),function(e){U.useEffect(()=>{let t=e;return window.addEventListener(`resize`,t),()=>void window.removeEventListener(`resize`,t)},[e])}(f),U.useEffect(()=>{m(),h()},[t,p,f]),U.useEffect(()=>m,[]),[e=>{!e||e===s.current.element||(m(),s.current.element=e,s.current.scrollContainers=cr(e),h())},a,d]}function cr(e){let t=[];if(!e||e===document.body)return t;let{overflow:n,overflowX:r,overflowY:i}=window.getComputedStyle(e);return[n,r,i].some(e=>e===`auto`||e===`scroll`)&&t.push(e),[...t,...cr(e.parentElement)]}var lr=[`x`,`y`,`top`,`bottom`,`left`,`right`,`width`,`height`],ur=(e,t)=>lr.every(n=>e[n]===t[n]),G=r();t();function dr({ref:e,children:t,fallback:n,resize:r,style:i,gl:a,events:o=rt,eventSource:s,eventPrefix:c,shadows:l,linear:u,flat:d,legacy:f,orthographic:p,frameloop:m,dpr:h,performance:g,raycaster:_,camera:v,scene:y,onPointerMissed:b,onCreated:x,...S}){W.useMemo(()=>st(rn),[]);let C=I(),[w,ee]=sr({scroll:!0,debounce:{scroll:50,resize:0},...r}),T=W.useRef(null),E=W.useRef(null);W.useImperativeHandle(e,()=>T.current);let te=tr(b),ne=W.useCallback(e=>te.current==null?void 0:te.current(e),[te]),[D,O]=W.useState(!1),[re,ie]=W.useState(!1);if(D)throw D;if(re)throw re;let j=W.useRef(null),[ae,oe]=an(),se=W.useRef(null),ce=()=>s?ut(s)?s.current:s:E.current;return W.useInsertionEffect(()=>()=>{let e=j.current;j.current=null,e?.unmount()},[]),rr(()=>{let e=T.current;ee.width>0&&ee.height>0&&e&&(j.current||=lt(e),j.current.configure({gl:a,scene:y,events:o,shadows:l,linear:u,flat:d,legacy:f,orthographic:p,frameloop:m,dpr:h,performance:g,raycaster:_,camera:v,size:ee,onPointerMissed:ne,onCreated:e=>{se.current=e,e.events.connect==null||e.events.connect(ce()??E.current),c&&e.setEvents({compute:(e,t)=>{let n=e[c+`X`],r=e[c+`Y`];t.pointer.set(n/t.size.width*2-1,-(r/t.size.height)*2+1),t.raycaster.setFromCamera(t.pointer,t.camera)}}),x?.(e)}}).catch(ie),j.current.ready.status===`fulfilled`?j.current.render(G.jsx(C,{children:G.jsx(dn,{set:ie,children:G.jsx(W.Suspense,{fallback:G.jsx(it,{set:O}),children:t??null})})})):j.current.ready.status===`pending`&&oe(j.current.ready))}),W.useEffect(()=>{let e=se.current?.get(),t=ce();e&&t&&e.events.connected!==t&&(e.events.connect==null||e.events.connect(t))}),W.useEffect(()=>{let e=T.current;return()=>{var t;e.isConnected||(t=j.current)==null||t.unmount()}},[]),G.jsxs(`div`,{ref:E,style:{position:`relative`,width:`100%`,height:`100%`,overflow:`hidden`,pointerEvents:s?`none`:`auto`,...i},...S,children:[G.jsx(`div`,{ref:w,style:{width:`100%`,height:`100%`},children:G.jsx(`canvas`,{ref:T,style:{display:`block`},children:n})}),ae]})}function ei(e){return G.jsx(en,{children:G.jsx(dr,{...e})})}var ti={sodium:2e3,mercury:4200,bulb:2700,dimBulb:2300,tube:5e3,metalHalide:5700,television:9e3},K=[{kind:`street`,at:[2.6,5.5,1.5],lumens:6600,kelvin:2e3},{kind:`street`,at:[-10,5.5,2],lumens:7e3,kelvin:4e3},{kind:`street`,at:[8,6,9],lumens:7e3,kelvin:4e3},{kind:`street`,at:[-6,5.5,12],lumens:6600,kelvin:2e3},{kind:`street`,at:[14,6,-8],lumens:6600,kelvin:2e3},{kind:`wall`,at:[-6.65,2.6,-4.5],lumens:3e3,kelvin:2e3},{kind:`wall`,at:[-9.5,2.6,-9.8],lumens:3e3,kelvin:4e3},{kind:`bulb`,at:[-15.28,3.05,-1.6],lumens:800,kelvin:6500},{kind:`wall`,at:[-16.55,3.6,-6.5],lumens:1500,kelvin:2e3},{kind:`tv`,at:[-7.35,1.5,-3.4],lumens:120,kelvin:9e3},{kind:`room`,at:[-6.65,1.5,-6.5],lumens:250,kelvin:2700}],V=[{at:[-7.495,1.5,-3.4],face:[1,0],size:[.8,.7],kelvin:9e3,nits:180,tv:!0},{at:[-6.505,1.5,-6.5],face:[-1,0],size:[.9,.8],kelvin:2700,nits:90},{at:[-6.505,2.1,-2.8],face:[-1,0],size:[.6,.6],kelvin:6500,nits:60},{at:[-14.605,2.6,-.4],face:[-1,0],size:[.6,.7],kelvin:3e3,nits:70},{at:[-14.605,4.9,-2.9],face:[-1,0],size:[.6,.7],kelvin:6500,nits:60},{at:[-10.6,2,-9.995],face:[0,1],size:[.9,.8],kelvin:4e3,nits:70}],ni=e=>e.kind===`street`?e.lumens/Math.PI:e.lumens/(4*Math.PI),ri=2e4,ii=!1;function ai(e,t=[]){K=e,V=t,ii=!0}var oi=[{shadows:!0,shadowExtent:18,sky:256,env:!0,contact:!0,spots:2,points:4,lampShadow:512,halos:!0,drops:1500},{shadows:!0,shadowExtent:18,sky:128,env:!0,contact:!0,spots:1,points:2,lampShadow:256,halos:!0,drops:700},{shadows:!1,shadowExtent:18,sky:0,env:!1,contact:!0,spots:0,points:1,lampShadow:0,halos:!1,drops:300}],si=[{shadows:!0,shadowExtent:10,sky:128,env:!1,contact:!0,spots:0,points:2,lampShadow:0,halos:!0,drops:300},{shadows:!0,shadowExtent:10,sky:64,env:!1,contact:!0,spots:0,points:1,lampShadow:0,halos:!1,drops:200},{shadows:!1,shadowExtent:10,sky:0,env:!1,contact:!0,spots:0,points:1,lampShadow:0,halos:!0,drops:200}],ci=matchMedia(`(pointer: coarse)`).matches,li=ci?1/30:1/60;function ui({setStep:e}){let t=U.useRef({wait:tt,time:0,frames:[],judge:null});return et((n,r)=>{let i=t.current;if(!i.judge){let e=at();i.judge=ct(e?.step??ea(),e?.floor??0)}if(r<=0||r>1)return;if(i.wait>0)return void(i.wait-=r);if(i.time+=r,i.frames.push(r),i.time<1)return;let a=i.judge.step,o=q(i.judge,i.frames,li);i.time=0,i.frames=[],L(o,i.judge.floor),o!==a&&(i.wait=tt,e(o,i.judge.badly))}),null}var di=()=>at()?.step??ea();function ea(){let e=document.createElement(`canvas`).getContext(`webgl2`),t=e?.getExtension(`WEBGL_debug_renderer_info`),n=String(t&&e.getParameter(t.UNMASKED_RENDERER_WEBGL)||``);return e?.getExtension(`WEBGL_lose_context`)?.loseContext(),nt({phone:ci,gpu:n,memory:navigator.deviceMemory})}function ta({paused:e,shadows:t}){let{gl:n,scene:r,camera:i,size:a,viewport:o}=sn();return U.useEffect(()=>{if(!e)return;let t=requestAnimationFrame(()=>n.render(r,i));return()=>cancelAnimationFrame(t)},[e,t,n,r,i,a,o.dpr]),null}function na(){let{gl:e,scene:t,camera:n}=sn();return U.useEffect(()=>{window.leiScene={gl:e,scene:t,camera:n},window.leiPicture={get sharpness(){return e.getPixelRatio()},get shadows(){return!!t.getObjectsByProperty(`castShadow`,!0).find(e=>`isDirectionalLight`in e)},get cameraHeight(){return n.position.y}}},[e,t,n]),null}var ra=[0,.08,.2,.45,.9],ia=(e,t)=>(.5-.5*e/Math.hypot(e,t))*(1-e/ra[ra.length-1]);function aa(e){return e.isMesh&&!e.isInstancedMesh&&e.geometry.type===`BoxGeometry`&&e.name!==`edge`&&(e.receiveShadow||function(e){let t=e.parent;for(let e=0;t&&e<5;e++,t=t.parent)if(t.name===`level`)return!0;return!1}(e))}function oa(e){let t=[];return e.updateMatrixWorld(),e.traverse(e=>{aa(e)&&Math.abs(e.quaternion.x)<.01&&Math.abs(e.parent?.quaternion.x??0)<.01&&t.push(new f().setFromObject(e))}),t}var J=[8,12,16],sa=80,ca=[.27,.21,.16].map(e=>e/(1-e)),la=[90,-90,0,180].map(e=>[-35,0,35].flatMap(t=>[-55,-20,12,45].map(n=>{let r=P.degToRad(e+t),i=P.degToRad(n);return[Math.sin(r)*Math.cos(i),Math.sin(i),Math.cos(r)*Math.cos(i)]}))),Y=6,ua=24,da=4;function eo(e,t=1,n=e){let r=e.filter(e=>e.max.y>.05);if(!r.length)return null;let i=r.reduce((e,t)=>e.union(t),new f),a=i.min.clone().addScalar(-1).setY(0),o=i.max.clone().addScalar(1),s=new M(t,t*1.2,t);for(;(o.x-a.x)/s.x*((o.y-a.y)/s.y)*((o.z-a.z)/s.z)>6e4;)s.multiplyScalar(1.15);let[c,l,u]=[Math.ceil((o.x-a.x)/s.x),Math.ceil((o.y-a.y)/s.y),Math.ceil((o.z-a.z)/s.z)],d=new Map;for(let e of r)for(let t=Math.floor(e.min.x/Y);t<=Math.floor(e.max.x/Y);t++)for(let n=Math.floor(e.min.z/Y);n<=Math.floor(e.max.z/Y);n++){let r=`${t},${n}`;d.has(r)||d.set(r,[]),d.get(r).push(e)}let p={t:0,axis:0,sign:0};function m(e,t,n,r,i,a,o){let s=i<0?-t/i:1/0;p.axis=1,p.sign=1;let c=``;for(let l=0;l<Math.min(s,o)+Y/2;l+=Y/2){let o=`${Math.floor((e+r*l)/Y)},${Math.floor((n+a*l)/Y)}`;if(o!==c){c=o;for(let c of d.get(o)??[]){let o=(c.min.x-e)/r,l=(c.max.x-e)/r,u=(c.min.y-t)/i,d=(c.max.y-t)/i,f=(c.min.z-n)/a,m=(c.max.z-n)/a,h=Math.min(o,l),g=Math.min(u,d),_=Math.max(h,g,Math.min(f,m));_<=0||_>=s||Math.min(Math.max(o,l),Math.max(u,d),Math.max(f,m))<_||(s=_,p.axis=_===h?0:_===g?1:2,p.sign=-Math.sign(p.axis===0?r:p.axis===1?i:a))}}}return p.t=s,s<=o}let h=J.map(e=>{let{altitude:t,azimuth:n}=ir(sa,e*60),r=P.degToRad(n),i=P.degToRad(Math.max(t,1));return[Math.cos(i)*Math.sin(r),Math.sin(i),-Math.cos(i)*Math.cos(r)]}),g=new Map;function _(e,t,n,r,i){let a=`${Math.round(e*2)},${Math.round(t*2)},${Math.round(n*2)},${r}${i}`,o=g.get(a);if(!o){let s=[0,0,0];s[r]=i,o=h.map(([r,i,a])=>{let o=s[0]*r+s[1]*i+s[2]*a;return o>0&&!m(e+s[0]*.05,t+s[1]*.05,n+s[2]*.05,r,i,a,48)?o:0}),g.set(a,o)}return o}let v=J.length,y=new Uint8Array(c*l*u*v*4),b=new Uint8Array(c*l*u);for(let e=0;e<u;e++)for(let t=0;t<c;t++){let i=a.x+(t+.5)*s.x,o=a.z+(e+.5)*s.z,d=r.filter(e=>i>e.min.x-4&&i<e.max.x+4&&o>e.min.z-4&&o<e.max.z+4);if(d.length&&n.some(e=>i>e.min.x-da&&i<e.max.x+da&&o>e.min.z-da&&o<e.max.z+da))for(let n=0;n<l;n++){let r=a.y+(n+.5)*s.y;d.some(e=>i>e.min.x&&i<e.max.x&&r>e.min.y&&r<e.max.y&&o>e.min.z&&o<e.max.z)?b[t+c*(n+l*e)]=1:la.forEach((a,s)=>{let d=Array(v).fill(0);for(let[e,t,n]of a){if(!m(i,r,o,e,t,n,ua))continue;let a=p.t;_(i+e*a,r+t*a,o+n*a,p.axis,p.sign).forEach((e,t)=>d[t]+=e)}d.forEach((r,i)=>y[(t+c*(n+l*(e+u*i)))*4+s]=Math.round(255*r/a.length))})}}let x=[1,-1,c,-c,c*l,-c*l];for(let e=0;e<b.length;e++){if(!b[e])continue;let t=x.map(t=>e+t).filter(e=>e>=0&&e<b.length&&!b[e]);for(let n=0;n<v;n++)for(let r=0;r<4;r++)y[(e+n*b.length)*4+r]=t.length?t.reduce((e,t)=>e+y[(t+n*b.length)*4+r],0)/t.length:0}return{data:y,cells:[c,l,u],min:a.toArray(),size:[c*s.x,l*s.y,u*s.z]}}B.lights_pars_begin=`float leiSun = 1.0;
`+B.lights_pars_begin,B.lights_fragment_begin=B.lights_fragment_begin.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight );
		directLight.color *= leiSun;`);var to={map:{value:null},at:{value:new re(0,0,0,0)}},no=null,ro=new M,io=ce.toHalfFloat;async function ao(e){let t=await fetch(e).then(t=>{if(!t.ok)throw Error(`${e}: ${t.status}`);return t.arrayBuffer()}),n=new Uint8Array(t,0,2),r=n[0]===31&&n[1]===139?await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():t,[i,a,o,s,c,u]=new Float32Array(r,0,6),d=new Uint16Array(r,24),f=new Uint16Array(i*a);for(let e=0;e<f.length;e++)f[e]=d[e]+(e>=i?f[e-i]:0);let p=Float32Array.from(f,e=>e/u),m=new Uint16Array(i*a*4),h=new Float32Array(p.length),g=new Float32Array(p.length);for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=1/0;for(let r=-2;r<=2;r++)n=Math.min(n,p[e*i+Math.min(i-1,Math.max(0,t+r))]);h[e*i+t]=n}for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=1/0;for(let r=-2;r<=2;r++)n=Math.min(n,h[Math.min(a-1,Math.max(0,e+r))*i+t]);g[e*i+t]=n}let _=[];for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)(t||e)&&_.push([t,e,1/Math.hypot(t,e)**1.5]);let v=_.reduce((e,t)=>e+t[2],0);for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=e*i+t,r=0;for(let[o,s,c]of _){let l=t+o,u=e+s;l>=0&&u>=0&&l<i&&u<a&&p[u*i+l]>p[n]+.4&&(r+=c)}m[n*4+1]=io(g[n]),m[n*4+2]=io(Math.min(1,2*r/v)),m[n*4+3]=io(1)}let y=new O(m,i,a,l,T);y.minFilter=y.magFilter=S,y.needsUpdate=!0,no={nx:i,nz:a,x0:o,z0:s,cell:c,h:p,shade:new Float32Array(i*a),data:m},to.map.value?.dispose(),to.map.value=y,to.at.value.set(o,s,1/(i*c),1/(a*c)),ro=new M,X=null}var X=null,oo=40;function so({nx:e,nz:t,cell:n,h:r,shade:i,data:a},o){let s=Math.hypot(o.x,o.z),c=Math.abs(o.x)>Math.abs(o.z),l=c?o.x:o.z,u=c?o.z:o.x,d=c?e:t,f=c?t:e,p=l>0?1:-1,m=s>1e-6?u/Math.abs(l):0,h=s>1e-6?n*Math.hypot(1,m)*Math.max(o.y,.02)/s:1e3,g=c?1:e,_=c?e:1;return{n:0,lines:d,line:e=>{let t=p>0?d-1-e:e,n=t+p;for(let e=0;e<f;e++){let o=t*g+e*_,s=-100;if(n>=0&&n<d){let t=e+m,a=Math.floor(t),o=t-a;if(a>=0&&a+1<f){let e=n*g+a*_,t=e+_;s=Math.max(r[e],i[e])*(1-o)+Math.max(r[t],i[t])*o-h}}i[o]=s,a[o*4]=io(s)}}}}var co=`uniform highp sampler2D leiSunMap;
uniform vec4 leiSunAt;`,lo=`
  float leiContact = 1.0;
  {
    vec3 n = inverseTransformDirection( normal, viewMatrix );
    vec3 p = ( -vViewPosition ) * mat3( viewMatrix ) + cameraPosition;
    vec2 uv = ( p.xz + n.xz * 0.3 - leiSunAt.xy ) * leiSunAt.zw;
    if ( all( greaterThan( uv, vec2( 0.0 ) ) ) && all( lessThan( uv, vec2( 1.0 ) ) ) ) {
      vec3 f = texture( leiSunMap, uv ).rgb;
      leiSun = smoothstep( -${.35.toFixed(2)}, ${.35.toFixed(2)}, p.y + 0.15 - f.r );
      float upright = 1.0 - abs( n.y );
      leiContact = 1.0 - 0.5 * upright * ( 1.0 - smoothstep( 0.0, 0.7, p.y - f.g ) ) * step( -0.3, p.y - f.g )
        - 0.6 * max( n.y, 0.0 ) * f.b * step( p.y - f.g, 0.6 );
    }
  }
`,uo=[-44,-7,-176],es=[44,27,40],ts=e=>e>8?0:e>-60?(8-e)*.2982:20.28+(-60-e)*.655,ns=1e3;function rs(){let e=[],t=e=>[e[0],e[1]-ts(e[2]),e[2]].every((e,t)=>e>uo[t]-8&&e<es[t]+8);for(let n of K){if(n.kind===`tv`||n.kind===`room`||!t(n.at))continue;let r=n.kind===`street`,[i,a,o]=n.at,s=n.kind===`bulb`;e.push({x:i,y:a,z:o,colour:z(n.kelvin),reach:r?16:s?4.5:8,candela:r?.3*n.lumens/Math.PI:(s?1.6:1)*n.lumens/(4*Math.PI),face:r?[0,-1,0]:void 0})}for(let n of V){if(!t(n.at))continue;let[r,i]=n.face;n.size[1]<=.1&&n.nits>=150?e.push({x:n.at[0]+r*.6,y:n.at[1],z:n.at[2]+i*.6,colour:z(ti.tube),reach:9,candela:18e3/Math.PI,face:[r,-.35,i],wrap:.6}):e.push({x:n.at[0]+r*.3,y:n.at[1],z:n.at[2]+i*.3,colour:z(n.kelvin),reach:5,candela:n.nits*n.size[0]*n.size[1],face:[r,0,i]})}return e}var is=()=>rs().reduce((e,t)=>e+t.x*3.1+t.y*1.7+t.z+t.candela,0).toFixed(1),as,os=0,ss=new M(.4,.6,.4),cs=4e5,ls=3,us=[0,1,2,3].map(e=>[-30,0,30].flatMap(t=>[15,40,68].map(n=>{let r=P.degToRad([90,-90,0,180][e]+t),i=P.degToRad(n);return[Math.sin(r)*Math.cos(i),Math.sin(i),Math.cos(r)*Math.cos(i)]}))),R={skyVis:{value:null},skyVisMin:{value:new M},skyVisSize:{value:new M(1,1,1)},bounceMap:{value:null},bakeMap:{value:null},bounceMin:{value:new M},bounceSize:{value:new M(1,1,1)},bounceSlice:{value:new M(0,1,0)},bounceLight:{value:new C(0,0,0)},nightMap:{value:null},nightMin:{value:new M},nightSize:{value:new M(1,1,1)},nightGain:{value:0},townLight:{value:new C(0,0,0)},skyDeep:{value:0}},ds=`
  #if defined( RE_IndirectDiffuse )
    irradiance += townLight;
    if ( nightGain > 0.0 ) {
      vec3 lampAt = ( -vViewPosition ) * mat3( viewMatrix ) + cameraPosition + inverseTransformDirection( geometryNormal, viewMatrix ) * 0.55;
      // the volume is laid along the hill (nightBake.ts)
      float z = lampAt.z;
      lampAt.y -= ( z > 8.0 ? 0.0 : z > -60.0 ? ( 8.0 - z ) * 0.2982 : 20.28 + ( -60.0 - z ) * 0.655 );
      lampAt = ( lampAt - nightMin ) / nightSize;
      if ( all( greaterThan( lampAt, vec3( 0.0 ) ) ) && all( lessThan( lampAt, vec3( 1.0 ) ) ) ) {
        vec3 lamp = texture( nightMap, lampAt ).rgb;
        irradiance += lamp * lamp * nightGain;
        // on paint and glass the lamps about also show as a gleam, most where the surface mirrors what is overhead
        #if defined( RE_IndirectSpecular )
          float overhead = max( inverseTransformDirection( reflect( - geometryViewDir, geometryNormal ), viewMatrix ).y, 0.0 );
          radiance += lamp * lamp * nightGain * RECIPROCAL_PI * ( 1.0 - smoothstep( 0.25, 0.65, material.roughness ) ) * ( 0.15 + 3.0 * pow( overhead, 10.0 ) );
        #endif
      }
    }
  #endif
`,ec=`uniform highp sampler3D nightMap;
uniform vec3 nightMin, nightSize;
uniform float nightGain;
uniform vec3 townLight;`,Q=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches,$=null,tc=null;function nc(){if(!$||!tc)return;let[e,t,n]=tc.cells,[r,i,a]=$.cells,o=R.bakeMap.value??=new de(new Uint8Array(e*t*n*4),e,t,n),s=o.image.data,{x:c,y:l,z:u}=R.bounceSlice.value,d=(e,t,n,r,i)=>{let a=tc.min[n]+(e+.5)/t*tc.size[n],o=Math.floor((a-i.min[n])/i.size[n]*r);return o>=0&&o<r?o:-1};for(let o=0;o<n;o++)for(let f=0;f<t;f++)for(let p=0;p<e;p++){let m=p+e*(f+t*o),h=d(p,e,0,r,$),g=d(f,t,1,i,$),_=d(o,n,2,a,$),v=255;if(h>=0&&g>=0&&_>=0){let e=(h+r*(g+i*_))*4;v=($.data[e]+$.data[e+1]+$.data[e+2]+$.data[e+3])/4}let y=[0,1,2,3].map(r=>tc.data[(m+c*e*t*n)*4+r]*(1-u)+tc.data[(m+l*e*t*n)*4+r]*u);s[m*4]=v,s[m*4+1]=(y[0]+y[1]+y[2]+y[3])/4,s[m*4+2]=128+(y[0]-y[1])/2,s[m*4+3]=128+(y[2]-y[3])/2}o.minFilter=o.magFilter=S,o.needsUpdate=!0}function rc({data:e,cells:t,min:n,size:r}){tc={data:e,cells:t,min:n,size:r};let i=new de(e,t[0],t[1],t[2]*J.length);i.minFilter=i.magFilter=S,i.needsUpdate=!0,R.bounceMap.value?.dispose(),R.bounceMap.value=i,R.bounceMin.value.fromArray(n),R.bounceSize.value.fromArray(r),Q&&nc()}function ic(e,t=e){let n=e.filter(e=>e.max.y>.05);if(!n.length)return null;let r=n.reduce((e,t)=>e.union(t),new f),i=r.min.clone().addScalar(-1.2).setY(0),a=r.max.clone().addScalar(1.2).sub(i),o=ss.clone();for(;a.x/o.x*(a.y/o.y)*(a.z/o.z)>cs;)o.multiplyScalar(1.25);let[s,c,l]=[Math.ceil(a.x/o.x),Math.ceil(a.y/o.y),Math.ceil(a.z/o.z)];a.set(s*o.x,c*o.y,l*o.z);let u=new Uint8Array(s*c*l*4).fill(255),d=new Uint8Array(s*c*l);for(let e=0;e<l;e++)for(let r=0;r<s;r++){let a=i.x+(r+.5)*o.x,l=i.z+(e+.5)*o.z,f=n.filter(e=>a>e.min.x-6&&a<e.max.x+6&&l>e.min.z-6&&l<e.max.z+6);if(f.some(e=>a>e.min.x-ls&&a<e.max.x+ls&&l>e.min.z-ls&&l<e.max.z+ls)&&t.some(e=>a>e.min.x-4&&a<e.max.x+4&&l>e.min.z-4&&l<e.max.z+4))for(let t=0;t<c;t++){let n=i.y+(t+.5)*o.y,p=r+s*(t+c*e);f.some(e=>a>e.min.x&&a<e.max.x&&n>e.min.y&&n<e.max.y&&l>e.min.z&&l<e.max.z)?d[p]=1:us.forEach((e,t)=>{let r=0;for(let[t,i,o]of e)f.some(e=>{let r=(e.min.x-a)/t,s=(e.max.x-a)/t,c=(e.min.y-n)/i,u=(e.max.y-n)/i,d=(e.min.z-l)/o,f=(e.max.z-l)/o;return Math.min(Math.max(r,s),Math.max(c,u),Math.max(d,f))>Math.max(Math.max(Math.min(r,s),Math.min(c,u),Math.min(d,f)),0)})||r++;let i=r/e.length;u[p*4+t]=Math.round(255*i/(1-.35*(1-i)))})}}let p=[1,-1,s,-s,s*c,-s*c];for(let e=0;e<d.length;e++)if(d[e])for(let t=0;t<4;t++){let n=0,r=0;for(let i of p)d[e+i]===0&&(n+=u[(e+i)*4+t],r++);u[e*4+t]=r?n/r:128}return{data:u,cells:[s,c,l],min:i.toArray(),size:a.toArray()}}function ac({data:e,cells:t,min:n,size:r}){$={data:e,cells:t,min:n,size:r};let i=new de(e,...t);i.minFilter=i.magFilter=S,i.needsUpdate=!0,R.skyVis.value?.dispose(),R.skyVis.value=i,R.skyVisMin.value.fromArray(n),R.skyVisSize.value.fromArray(r)}var oc=!1;async function sc(e){let t=await fetch(e).then(t=>{if(!t.ok)throw Error(`${e}: ${t.status}`);return t.arrayBuffer()}),n=new Uint8Array(t,0,2),r=n[0]===31&&n[1]===139?await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():t,i=Array.from(new Float32Array(r,0,9));return{cells:i.slice(0,3),min:i.slice(3,6),size:i.slice(6),data:new Uint8Array(r,36)}}async function cc(e,t){let[n,r]=await Promise.all([sc(e),sc(t)]);ac(n),rc(r),oc=!0}var lc=`
  float leiOpen = 1.0;
  #if defined( RE_IndirectDiffuse )
    vec3 bakeAt = ( ( -vViewPosition ) * mat3( viewMatrix ) + cameraPosition + inverseTransformDirection( geometryNormal, viewMatrix ) * 0.4 - bounceMin ) / bounceSize;
    if ( all( greaterThan( bakeAt, vec3( 0.0 ) ) ) && all( lessThan( bakeAt, vec3( 1.0 ) ) ) ) {
      vec4 baked = texture( bakeMap, bakeAt );
      // the sunlit wall across lights the side that faces it, in its own colour; the other side gets little
      vec3 face = inverseTransformDirection( geometryNormal, viewMatrix );
      float back = max( baked.g + 1.6 * dot( face.xz, baked.ba - 0.5 ), 0.15 * baked.g );
      // (the bake follows each ray to one surface: light goes on round a narrow way, and the photographs' shade
      // is open. Twice what it found, and a quarter of the sky's light where none shows; under cloud, deeper.)
      float seen = mix( baked.r, baked.r * baked.r, skyDeep );
      irradiance = irradiance * ( 0.25 - 0.13 * skyDeep + ( 0.75 + 0.13 * skyDeep ) * seen ) + bounceLight * back * 2.2;
      leiOpen = 0.12 + 0.88 * seen;
    }
  #endif
  // What a shiny thing shows with no environment map: the sky over the roofs, the walls across the way, the
  // ground. No texture read.
  #if defined( RE_IndirectSpecular ) && NUM_HEMI_LIGHTS > 0
    {
      vec3 r = inverseTransformDirection( normalize( mix( reflect( - geometryViewDir, geometryNormal ), geometryNormal, material.roughness * material.roughness ) ), viewMatrix );
      vec3 up = hemisphereLights[ 0 ].skyColor, down = hemisphereLights[ 0 ].groundColor;
      // the houses across: each front its own height and tone, so a pane or a car door shows shapes, not a wash
      float round_ = atan( r.x, r.z ) * 6.0;
      float house = fract( sin( floor( round_ ) * 91.7 ) * 43758.5453 );
      float eaves = 0.12 + 0.4 * house;
      // (in a narrow way the wall across is itself in shade)
      vec3 walls = 0.4 * ( up + down ) * leiOpen * ( 0.15 + 0.85 * fract( house * 7.3 ) );
      vec3 around = mix( mix( down, walls, smoothstep( -0.25, 0.05, r.y ) ), 1.6 * up, smoothstep( eaves - 0.02, eaves + 0.02, r.y ) );
      // smooth things only: on rough ground seen at a slant it was a grey veil over the warm shade
      radiance += around * RECIPROCAL_PI * leiOpen * ( 1.0 - smoothstep( 0.3, 0.7, material.roughness ) );
    }
  #endif
`,uc=`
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
  skySeen = 0.12 + 0.88 * mix( skySeen, skySeen * skySeen, skyDeep );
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
`;function dc(e,t){let n=t&&(Q?R.bakeMap.value:R.skyVis.value)!==null,r=n&&Q&&to.map.value!==null,i=n?r?2:1:0;e.traverse(e=>{let t=e.material;if(!t?.isMeshStandardMaterial||(t.userData.occluded??0)===i)return;t.userData.occluded=i;let n=t.userData.own??={compile:t.onBeforeCompile,key:t.customProgramCacheKey};t.onBeforeCompile=i?(e,i)=>{n.compile.call(t,e,i),Object.assign(e.uniforms,R),r&&(Object.assign(e.uniforms,{leiSunMap:to.map,leiSunAt:to.at}),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`${co}
void main() {`).replace(`#include <lights_fragment_begin>`,lo+`#include <lights_fragment_begin>`));let[a,o]=Q?[`uniform highp sampler3D bakeMap;
uniform vec3 bounceMin, bounceSize, bounceLight;
uniform float skyDeep;`,lc]:[`uniform highp sampler3D skyVis, bounceMap;
uniform vec3 skyVisMin, skyVisSize, bounceMin, bounceSize, bounceSlice, bounceLight;
uniform float skyDeep;`,uc.replaceAll(`HOURS_BAKED`,J.length.toFixed(1))];e.fragmentShader=e.fragmentShader.replace(`void main() {`,`${a}
${ec}
void main() {`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
  reflectedLight.directSpecular *= 1.0 - 0.7 * smoothstep( 0.5, 0.85, material.roughness );`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
`+o+(r?`  irradiance *= leiContact;
`:``)+ds)}:n.compile,t.customProgramCacheKey=()=>(n.key===c.prototype.customProgramCacheKey?n.compile.toString():n.key.call(t))+(i?r?`sky-sun`:`sky-seen`:``),t.needsUpdate=!0})}var el=512,tl=new re,nl=class e extends E{constructor(){let t=e.SkyShader,n=new N({name:t.name,uniforms:k.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new b(1,1,1),n),function(e,t){let n=e.value;Object.defineProperty(e,"value",{get:()=>n,set:e=>{y(t),n=e}})}(n.uniforms.turbidity,`Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.`),this.isSky=!0,this._noiseTarget=new ne(el,el,{type:T,format:F,depthBuffer:!1,generateMipmaps:!0,minFilter:m,magFilter:S,wrapS:w,wrapT:w});let r=new j;r.setAttribute(`position`,new v([-1,3,0,-1,-1,0,3,-1,0],3)),r.setAttribute(`uv`,new v([0,2,0,0,2,0],2)),this._noiseMesh=new E(r,new N({name:rl.name,vertexShader:rl.vertexShader,fragmentShader:rl.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let i=new d(-1,1,1,-1,0,1),a=this._noiseTarget,o=this._noiseMesh,s=!0;n.uniforms.noiseMap.value=a.texture,n.onBeforeRender=function(e,t,r){s===!0&&(s=!1,function(e,t){let n=e.getRenderTarget(),r=e.getActiveCubeFace(),s=e.getActiveMipmapLevel(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(a),e.render(o,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(n,r,s);let u=t.viewport;u!==void 0&&e.state.viewport(u)}(e,r)),e.getCurrentViewport(tl),n.uniforms.pixelAngle.value=2/(r.projectionMatrix.elements[5]*tl.w),n.uniforms.cameraDirection.value.setFromMatrixColumn(r.matrixWorld,2).negate()}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},rl={name:`SkyNoiseShader`,vertexShader:`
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

		}`};nl.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new C(.451084,.681483,1)},mieAlbedo:{value:new C(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new C(.3125,1,.04375)},sunPosition:{value:new M},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new M(0,0,-1)}},vertexShader:`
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

		const float NOISE_SIZE = ${el}.0;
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

		}`};var il=new N({side:1,depthWrite:!1,depthTest:!1,transparent:!0,uniforms:{sunDir:{value:new M(0,1,0)},haze:{value:1},cover:{value:1}},vertexShader:`varying vec3 v; void main() { v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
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
    }`}),al=.22,ol=.35,sl=2700,cl={low:2.1,fill:.3,point:.5,bake:5.5},ll=[1.6,2.6,5.2],ul={clear:.9,cloud:1.6},dl=4100,eu={brighter:.4,darker:2},tu=.45,nu=1.6,ru={overcast:{zenith:[.93,.97,1.04],horizon:[.31,.323,.347],sunward:[.31,.323,.347]},twilight:{zenith:[.2,.19,.4],horizon:[.33,.24,.31],sunward:[1,.8,.5]},blueHour:{zenith:[.03,.06,.2],horizon:[.09,.11,.3],sunward:[.09,.11,.3]},night:{zenith:[.036,.024,.013],horizon:[.085,.045,.018],sunward:[.085,.045,.018]},cloudNight:{zenith:[.2,.16,.17],horizon:[.45,.3,.22],sunward:[.45,.3,.22]}},iu={clear:{rayleigh:1.2,mie:.004,g:.8},hazy:{rayleigh:1.5,mie:.02,g:.8}};function au(e){let t=Math.floor(e/2.7+.3*Math.sin(e*.9));return .45+.75*(Math.abs(Math.sin(t*91.7)*43758.5)%1)+.04*Math.sin(e*23)}var ou={day:{slope:1.25,power:1.15,saturation:1.25},night:{slope:1.08,power:1.1,saturation:.6},grey:{slope:1.58,power:1.44,saturation:.8},greyNight:{slope:1.12,power:1.1,saturation:.45}},su={phone:.55,deep:.8,walls:.55,fill:[.75,.75,.76],ground:[.8,.8,.8]},cu=new N({side:1,depthWrite:!1,transparent:!0,uniforms:{zenith:{value:new C},horizon:{value:new C},glow:{value:new C},sunDir:{value:new M},curve:{value:.5},clouds:{value:0},cover:{value:1}},vertexShader:`varying vec3 v; void main() { v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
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
    }`});function lu(){let e=new D,t=new nl;t.scale.setScalar(50);let n=new E(new le(20,32,16),cu);n.renderOrder=1;let r=new E(new le(21,32,16),il);r.renderOrder=.5,t.renderOrder=0,e.add(t,r,n);let i=cu.uniforms,a=t.material.uniforms;a.showSunDisc.value=0,a.cloudCoverage.value=0;let o=new C;function s(e,t){i.zenith.value.lerp(o.setRGB(...e.zenith),t),i.horizon.value.lerp(o.setRGB(...e.horizon),t),i.glow.value.lerp(o.setRGB(...e.sunward),t)}return{scene:e,set:function({altitude:e,sunDir:o,weather:c}){let l=c===`overcast`||c===`rain`,u=c===`hazy`;a.sunPosition.value.copy(o);let d=u?iu.hazy:iu.clear;a.rayleigh.value=d.rayleigh,a.mieCoefficient.value=d.mie,a.mieDirectionalG.value=d.g,i.sunDir.value.copy(o);let f=l?0:1-P.smoothstep(e,8,20);r.visible=f>0&&e>-12,il.uniforms.sunDir.value.copy(o),il.uniforms.haze.value=u?4:1,il.uniforms.cover.value=f,t.visible=!l&&f<1,i.curve.value=l?1:.5,i.clouds.value=l?.35:0;let p=l?e<-8?.8:0:1-P.smoothstep(e,-10,-4);if(i.cover.value=l?1:p,n.visible=i.cover.value>0,s(ru.overcast,1),c===`rain`)for(let e of[i.zenith,i.horizon,i.glow])e.value.multiplyScalar(.85);l?p>0&&s(ru.cloudNight,p):s(ru.blueHour,1),l||s(ru.night,1-P.smoothstep(e,-16,-10))}}}var uu=new URL(`clouds-QnIBzmFA.webp`,import.meta.url).href,du=[[-18,`#070d20`,`#0c142c`,`#232032`,`#3a2c2c`,`#1e1e2e`,`#0c1020`],[-10,`#102252`,`#182c62`,`#30345c`,`#4c3a4a`,`#303454`,`#161e3e`],[-5,`#224696`,`#2d55a5`,`#505582`,`#c8785a`,`#826487`,`#343a64`],[0,`#486294`,`#8282af`,`#b4828c`,`#ff8c46`,`#ff966e`,`#685a80`],[5,`#50709e`,`#8ca8c8`,`#cdbca5`,`#ffc478`,`#ffce96`,`#8482a0`],[14,`#4270a6`,`#76a0ca`,`#bec4ce`,`#ece4d6`,`#fff6e4`,`#9eaac2`],[40,`#3a6ca8`,`#6898c8`,`#b8c6d6`,`#cddeec`,`#fffffc`,`#aab8cc`]],ed=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),td=du.map(([e,...t])=>({at:e,c:t.map(ed)}));function nd(){let e=()=>({value:new M}),t={map:{value:function(){let e=new Uint8Array(65536),t=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};for(let n=0;n<5;n++){let r=4<<n,i=140/(1<<n),a=Float32Array.from({length:r*r},(e,i)=>t(i%r,Math.floor(i/r),n));for(let t=0;t<256;t++){let n=t/256*r,o=Math.floor(n),s=(n-o)**2*(3-2*(n-o));for(let n=0;n<256;n++){let c=n/256*r,l=Math.floor(c),u=(c-l)**2*(3-2*(c-l)),d=(e,t)=>a[t%r*r+e%r],f=d(l,o)*(1-u)+d(l+1,o)*u,p=d(l,o+1)*(1-u)+d(l+1,o+1)*u;e[t*256+n]+=i*(f*(1-s)+p*s)}}}let n=new O(e,256,256,F);return n.wrapS=n.wrapT=w,n.magFilter=S,n.minFilter=m,n.generateMipmaps=!0,n.needsUpdate=!0,n}()},photo:{value:function(){let e=new ae;return e.wrapS=w,e.minFilter=e.magFilter=S,e.generateMipmaps=!1,e.flipY=!1,o(fetch(uu).then(e=>e.blob()).then(e=>createImageBitmap(e,{colorSpaceConversion:`none`})).then(t=>void(e.image=t,e.needsUpdate=!0))),e}()},zenith:e(),middle:e(),horizon:e(),sunward:e(),lit:e(),shade:e(),sunDir:{value:new M(0,1,0)},day:{value:0},haze:{value:0},drift:{value:0},over:{value:0},dark:{value:0}},n=new N({uniforms:t,transparent:!0,depthWrite:!1,toneMapped:!1,side:1,vertexShader:`
      varying vec3 v;
      void main() {
        v = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
        gl_Position.z = gl_Position.w * 0.99999; // behind everything
      }
    `,fragmentShader:`
      uniform sampler2D map, photo;
      uniform vec3 sunDir, zenith, middle, horizon, sunward, lit, shade;
      uniform float day, haze, drift, over, dark;
      varying vec3 v;
      void main() {
        vec3 d = normalize(v);
        float up = abs(d.y);
        if (over > 0.5) {
          // Low grey cloud: a sheet with thicker masses, and ragged scud under it that runs faster. Two reads.
          // Greys as in the overcast and rain photographs of tests/look-photos.json.
          vec2 q = d.xz / (up + 0.12);
          float sheet = texture2D(map, q * 0.17 + vec2(drift * 1.5, 0.31)).r;
          float scud = texture2D(map, q * 0.43 + vec2(drift * 3.3, 0.71)).r;
          vec3 g = mix(vec3(0.86, 0.87, 0.89), vec3(0.73, 0.75, 0.78), smoothstep(0.4, 0.62, sheet));
          g = mix(g, vec3(0.56, 0.59, 0.63), smoothstep(0.52, 0.74, sheet * 0.55 + scud * 0.45) * (0.45 + 0.55 * dark));
          g *= 1.0 - 0.07 * dark;
          // far off the masses close up into one pale band over the roofs
          g = mix(vec3(0.76, 0.78, 0.80) - 0.05 * dark, g, smoothstep(0.0, 0.16, up));
          gl_FragColor = vec4(g, day);
          return;
        }
        vec3 c = mix(horizon, middle, smoothstep(-0.01, 0.13, up));
        c = mix(c, zenith, smoothstep(0.1, 0.7, up));
        c = mix(c, vec3(0.72, 0.77, 0.80) * horizon / max(horizon.b, 0.01), haze);
        // towards the sun the air is bright, and at its setting orange
        float near = max(dot(normalize(d.xz + 1e-5), normalize(sunDir.xz + 1e-5)) * 0.5 + 0.5, 0.0);
        float low = 1.0 - smoothstep(0.15, 0.55, sunDir.y);
        float glow = near * near * near * near;
        glow *= glow;
        // (once the sun is well down what is left of its side hugs the horizon, as a town's glow does)
        c = mix(c, sunward, glow * low * (1.0 - smoothstep(0.0, mix(0.1, 0.4, smoothstep(-0.2, 0.0, sunDir.y)), up)));
        float sun = max(dot(d, sunDir), 0.0);
        c += sunward * (pow(sun, 60.0) * 0.18 + pow(sun, 900.0) * 0.8) * smoothstep(-0.05, 0.05, sunDir.y);
        // cloud, photographed: how much there is, and how bright
        vec2 at = vec2(atan(d.x, d.z) * 0.15915 + drift * 0.02, asin(min(up, 1.0)) * 0.95493);
        vec2 cloud = texture2D(photo, at).rg;
        // (the smallest amounts are the picture's own packing, not cloud: they showed as upright stripes)
        float thick = smoothstep(0.08, 1.0, cloud.r) * (1.0 - smoothstep(0.82, 1.0, at.y)) * (1.0 - haze * 0.6);
        vec3 stuff = mix(shade, lit, clamp(cloud.g + glow * low * 0.35, 0.0, 1.0));
        c = mix(c, stuff, thick * 0.94);
        // a step of the screen's own colours is seen as a band across a smooth sky: a grain under it hides it
        c += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
        gl_FragColor = vec4(c, day);
      }
    `}),r=new E(new le(1,32,16),n);r.name=`day-sky`,r.frustumCulled=!1,r.renderOrder=-100;let i=new C,a=new M;return{mesh:r,uniforms:t,hour:function(e){let n=td.findIndex(t=>t.at>=e);n<0&&(n=td.length-1);let r=td[Math.max(n-1,0)],o=td[n],s=P.clamp((e-r.at)/(o.at-r.at||1),0,1);[t.zenith,t.middle,t.horizon,t.sunward,t.lit,t.shade].forEach((e,t)=>e.value.fromArray(r.c[t]).lerp(a.fromArray(o.c[t]),s));let c=t.horizon.value,l=t.middle.value;return i.setRGB(c.x*.45+l.x*.55,c.y*.45+l.y*.55,c.z*.45+l.z*.55,x)}}}var rd=30,id=JSON.parse(`{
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
}`),ad={x0:-104,x1:178,z0:18,z1:62},od=-103,sd=e=>Math.abs(Math.sin(e*91.73)*43758.5453)%1,cd=new C(1,.72,.52),ld=e=>e.kind===`street`;function ud({level:e,exposure:t}){let n=sn(e=>e.camera),r=U.useRef([]),i=U.useRef([]),a=U.useRef(0),o=U.useRef({down:[],round:[]}),s=U.useMemo(()=>new M,[]),{heads:c,panes:l,poles:u,halos:d}=U.useMemo(()=>{let e=new ie,t=new C,n=new ue(new le(1,10,6),new A,K.filter(e=>e.kind!==`tv`&&e.kind!==`room`).length),r=0;for(let i of K){if(i.kind===`tv`||i.kind===`room`)continue;let a=i.kind===`bulb`?[.04,.05,.04]:[.16,.06,.12];n.setMatrixAt(r,e.makeScale(a[0],a[1],a[2]).setPosition(...i.at)),n.setColorAt(r++,t.setRGB(...z(i.kelvin)))}let i=new ue(new oe(1,1),new A,V.length);V.forEach((n,r)=>{e.makeRotationY(Math.atan2(n.face[0],n.face[1])),e.scale(s.set(n.size[0],n.size[1],1)).setPosition(...n.at),i.setMatrixAt(r,e),i.setColorAt(r,t.setRGB(...z(n.kelvin)).multiplyScalar(n.nits/100))});let a=K.filter(ld),o=new ue(new te(.09,.12,1,8),new se({color:`#6f6d69`,roughness:.9}),a.length);a.forEach((t,n)=>o.setMatrixAt(n,e.makeScale(1,t.at[1],1).setPosition(t.at[0]+.2,t.at[1]/2,t.at[2])));let c=new j;c.setAttribute(`position`,new v(K.filter(e=>e.kind!==`tv`&&e.kind!==`room`).flatMap(e=>e.at),3)),c.setAttribute(`color`,new v(K.filter(e=>e.kind!==`tv`&&e.kind!==`room`).flatMap(e=>z(e.kelvin)),3));let l=document.createElement(`canvas`);l.width=l.height=64;let u=l.getContext(`2d`),d=u.createRadialGradient(32,32,0,32,32,32);return d.addColorStop(0,`rgba(255,255,255,1)`),d.addColorStop(.15,`rgba(255,255,255,0.35)`),d.addColorStop(1,`rgba(255,255,255,0)`),u.fillStyle=d,u.fillRect(0,0,64,64),{heads:n,panes:i,poles:o,halos:new p(c,new h({map:new g(l),size:1.4,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,opacity:.5}))}},[s]);U.useEffect(()=>()=>{for(let e of[c,l,u,d])e.geometry.dispose(),e.material.dispose()},[c,l,u,d]);let f=U.useMemo(()=>new C,[]);return et(({clock:u},d)=>{if(a.current-=d,a.current<=0){a.current=.25,n.getWorldDirection(s).multiplyScalar(3).add(n.position);let t=e=>ni(e)/(4+s.distanceToSquared(new M(...e.at))),r=[...K].sort((e,n)=>t(n)-t(e));o.current={down:r.filter(ld).slice(0,e.spots),round:r.filter(t=>!e.spots||!ld(t)).slice(0,e.points)}}let p=t.current,m=(e,t)=>{if(e){if(!t)return void(e.intensity=0);e.position.set(...t.at),e.color.setRGB(...z(t.kelvin)),e.intensity=ni(t)*p*(Q?cl.point:1)*(t.kind===`tv`?au(u.elapsedTime):1),`target`in e&&(e.target.position.set(t.at[0],t.at[1]-1,t.at[2]),e.target.updateMatrixWorld())}};r.current.forEach((e,t)=>m(e,o.current.down[t])),i.current.forEach((e,t)=>m(e,o.current.round[t])),c.material.color.setScalar(Math.min(3,ri*p)),l.material.color.setScalar(Math.min(1.5,100*p*3)),V.forEach((e,t)=>{e.tv&&l.setColorAt(t,f.setRGB(...z(e.kelvin)).multiplyScalar(au(u.elapsedTime+t*7.3)*e.nits/100))}),l.instanceColor&&(l.instanceColor.needsUpdate=!0)}),G.jsxs(G.Fragment,{children:[G.jsx(`primitive`,{object:c}),G.jsx(`primitive`,{object:l}),e.halos&&G.jsx(`primitive`,{object:u}),e.halos&&G.jsx(`primitive`,{object:d}),Array.from({length:e.spots},(t,n)=>G.jsx(`spotLight`,{ref:e=>void(r.current[n]=e),angle:1.3,penumbra:.6,decay:2,distance:25,castShadow:n===0&&e.lampShadow>0,"shadow-mapSize":[e.lampShadow||256,e.lampShadow||256],"shadow-bias":-.002,"shadow-normalBias":.03,"shadow-radius":3,"shadow-camera-near":.2},`${e.spots}-${n}`)),Array.from({length:e.points},(t,n)=>G.jsx(`pointLight`,{ref:e=>void(i.current[n]=e),decay:2,distance:18},`${e.points}-${n}`))]})}var dd=new M;function ef(e,t){let n=this.userData.box;n||=(this.updateWorldMatrix(!0,!1),this.userData.box=new f(new M(-.5,-.5,-.5),new M(.5,.5,.5)).applyMatrix4(this.matrixWorld));let{ray:r,near:i,far:a}=e;if(n.distanceToPoint(r.origin)>a||n.containsPoint(r.origin)||!r.intersectBox(n,dd))return;let o=r.origin.distanceTo(dd);if(o<i||o>a)return;let s=[`x`,`y`,`z`].find(e=>Math.abs(dd[e]-n.min[e])<1e-4||Math.abs(dd[e]-n.max[e])<1e-4)??`y`,c=new M;c[s]=Math.abs(dd[s]-n.max[s])<1e-4?1:-1,t.push({distance:o,point:dd.clone(),object:this,face:{a:0,b:1,c:2,normal:c,materialIndex:0}})}function tf(e=[]){let t=new Float64Array,n=new Float64Array,r=new Int32Array,i=0,a=null,o={x:0,y:0,z:0};function s(e,t,r,i,a,o,s){let c=e*6,l=n[c],u=n[c+1],d=n[c+2],f=n[c+3],p=n[c+4],m=n[c+5];if(t>=l&&t<=f&&r>=u&&r<=p&&i>=d&&i<=m)return-1;let h=((a>=0?l:f)-t)*a,g=((a>=0?f:l)-t)*a,_=((o>=0?u:p)-r)*o,v=((o>=0?p:u)-r)*o;if(h>v||_>g)return-1;(_>h||h!==h)&&(h=_),(v<g||g!==g)&&(g=v);let y=((s>=0?d:m)-i)*s,b=((s>=0?m:d)-i)*s;return h>b||y>g?-1:((y>h||h!==h)&&(h=y),(b<g||g!==g)&&(g=b),g>=0&&h>=0?h:-1)}let c={set(e){t=new Float64Array(e.length*6),e.forEach((e,n)=>t.set([e.min.x,e.min.y,e.min.z,e.max.x,e.max.y,e.max.z],n*6)),n=t.slice(),r=Int32Array.from(e,(e,t)=>t),i=e.length,a=null},around(e,s,c){if(!(a&&Math.abs(e.x-o.x)<c&&Math.abs(e.y-o.y)<c&&Math.abs(e.z-o.z)<c)){a=o,o.x=e.x,o.y=e.y,o.z=e.z,i=0;for(let a=0;a<t.length;a+=6){if(t[a]>e.x+s||t[a+3]<e.x-s||t[a+1]>e.y+s||t[a+4]<e.y-s||t[a+2]>e.z+s||t[a+5]<e.z-s)continue;let o=i*6;for(let e=0;e<6;e++)n[o+e]=t[a+e];r[i++]=a/6}}},hit(e,t,n){let a=1/t.x,o=1/t.y,l=1/t.z,u=n;c.last=-1;for(let t=0;t<i;t++){let n=s(t,e.x,e.y,e.z,a,o,l);n>=0&&(n<u||n===u&&c.last<0)&&(u=n,c.last=r[t])}return u},crossed(e,t,n,r){let a=1/t.x,o=1/t.y,c=1/t.z,l=0;for(let t=0;t<i&&l<r;t++){let r=s(t,e.x,e.y,e.z,a,o,c);r>=0&&r<=n&&l++}return l},last:-1};return c.set(e),c}function nf(e){let t=0,n=0;for(let r of e.children){t++,n+=r.id;for(let e of r.children)t++,n+=e.id}return`${e.id} ${t} ${n}`}function rf(e){let t,n=``,r=tf(),i=[],a=[],o=new _,s=new M,c=new M;return{ready:function(){if(t?.parent||(t=e.getObjectByName(`level`)),!t)return!1;let o=nf(t);if(o===n)return!0;n=o;let s=[];return i=[],a=[],t.traverse(e=>{if(e.isMesh&&e.name!==`late`){if(e.raycast!==ef)return void a.push(e);e.updateWorldMatrix(!0,!1),s.push(new f(new M(-.5,-.5,-.5),new M(.5,.5,.5)).applyMatrix4(e.matrixWorld)),i.push(e.name)}}),r.set(s),!0},hit(e,t,n){let l=r.hit(e,t,n);if(this.name=r.last<0?``:i[r.last],a.length){o.set(c.copy(e),s.copy(t)),o.far=l;let n=o.intersectObjects(a,!1)[0];n&&(l=n.distance,this.name=n.object.name)}return l},crossed(e,t,n,i){let l=r.crossed(e,t,n,i);return a.length&&l<i&&(o.set(c.copy(e),s.copy(t)),o.far=n,l+=new Set(o.intersectObjects(a,!1).map(e=>e.object)).size),Math.min(i,l)},name:``}}B.fog_fragment=B.fog_fragment.replace(`float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );`,`float fogFactor = 1.0 - exp( - fogDensity * vFogDepth );`);var af=120,of=U.lazy(()=>a(()=>import(`./Rain-CGVgcbld.js`),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url)),sf=()=>{},cf=!1,lf={fill:[1.1,1,.86],ground:[1.1,.98,.86]},uf=e=>e===`overcast`||e===`rain`,df=(e,t,n)=>.2126*e+.7152*t+.0722*n,ep=e=>`vec3( ${e.slope.toFixed(3)}, ${e.power.toFixed(3)}, ${e.saturation.toFixed(3)} )`;B.tonemapping_pars_fragment=B.tonemapping_pars_fragment.replace(/color \*= toneMappingExposure;(\s*color = LINEAR_SRGB_TO_LINEAR_REC2020)/,`float agxGrey = step( 1.5, toneMappingExposure - 1.0 );
	float agxDay = clamp( toneMappingExposure - 1.0 - 2.0 * agxGrey, 0.0, 1.0 );$1`).replace(`color = agxDefaultContrastApprox( color );`,`color = agxDefaultContrastApprox( color );
	vec3 greyLook = ${ep(ou.grey)};
	vec3 look = mix( mix( ${ep(ou.night)}, ${ep(ou.greyNight)}, agxGrey ), mix( ${ep(ou.day)}, greyLook, agxGrey ), agxDay );
	// the look's gain, rolled off where it would pass white: a tiled wall or a white shirt keeps its shape
	color = max( color * look.x, 0.0 );
	color = mix( color, 0.8 + ${.19999999999999996.toFixed(2)} * ( 1.0 - exp( ( 0.8 - color ) / ${.19999999999999996.toFixed(2)} ) ), step( 0.8, color ) );
	color = pow( color, vec3( look.y ) );
	float grey = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
	color = grey + look.z * ( color - grey );`);function tp({altitude:e,azimuth:t}){let n=P.degToRad(e),r=P.degToRad(t);return new M(Math.cos(n)*Math.sin(r),Math.sin(n),-Math.cos(n)*Math.cos(r))}function np(e=H.get().day*1440+H.get().minute){let{weather:t}=H.get(),n=Math.floor(e/1440),r=e-n*1440,i=ir(n,r),a=un(n,r),o=er(i.altitude,t),s=nr(a.altitude,a.fraction,t),c=o.direct<=s&&i.altitude<0,l=tp(c?a:i),u=tp(i),d=c?s:o.direct,f=o.sky+cn(t);return{day:n,minute:r,weather:t,sun:i,moon:a,night:c,direction:l,sunDir:u,direct:d,sky:f,flat:f+d*Math.max(0,l.y)}}function rp({level:e,shadowMap:t}){let n=(Q?si:oi)[e],{gl:r,scene:a,camera:c}=sn(),l=U.useSyncExternalStore(H.subscribe,H.get),[d,p]=U.useState(l.weather===`rain`);l.weather===`rain`&&!d&&p(!0),l.weather===`rain`&&!cf&&!i.shown&&(cf=!0,o(new Promise(e=>sf=e)));let m=U.useRef(null),h=U.useRef(null),y=U.useRef(0),b=U.useMemo(lu,[]),w=U.useMemo(nd,[]),[te,ne]=U.useState(!1),D=U.useRef({now:np(),follow:function(){let e=NaN,t=NaN,n=0,r=0;return(i,a)=>{r+=a,Number.isNaN(e)||Math.abs(i-e)>rd?(e=t=i,n=r=0):i!==t&&(n=(i-e)/Math.min(5,Math.max(a,r)),t=i,r=0);let o=n*a;return e=Math.abs(t-e)<=Math.abs(o)?t:e+o}}(),baked:``,skyLux:1,horizon:new C,up:new C,open:1,night:``,windows:null,lamps:K,look:0,log:NaN,shade:null,boxes:-1,testGround:!1,level:void 0,walls:``,stale:0,solids:0,others:[]});U.useEffect(()=>{r.toneMapping=6,r.debug.checkShaderErrors=!1},[r]);let O=U.useMemo(()=>{let e=new ar(n.sky||16,{type:T}),t=new ar(32,{type:T});return{small:t,meter:new s(.1,100,t),cube:e,camera:new s(.1,100,e),pmrem:new tn(r),env:null}},[r,n.sky]);U.useEffect(()=>()=>{a.environment=a.background=null,O.cube.dispose(),O.small.dispose(),O.env?.dispose(),O.pmrem.dispose(),D.current.baked=``},[O,a]),U.useEffect(()=>{D.current.baked=``,D.current.boxes=-1},[n]);let re=U.useMemo(()=>new _,[]),ae=U.useMemo(()=>tf(),[]),se=U.useMemo(()=>[[0,1,0],[1,1,0],[-1,1,0],[0,1,1],[0,1,-1],[1,.4,1],[-1,.4,1],[1,.4,-1],[-1,.4,-1]].map(e=>new M(...e).normalize()),[]),k=U.useMemo(()=>({a:new M,b:new M,c:new M,m:new ie,q:new ie}),[]);et((e,s)=>{let l=D.current,d=H.get(),p=l.now=np(l.follow(d.day*1440+d.minute,s)),_=Math.abs(p.sun.altitude)<10,T=[p.weather,Math.round(p.sun.altitude*(_?2:1))/(_?2:1),Math.round(p.sun.azimuth/3),n.sky,n.env,l.boxes>af].join();if(T!==l.baked&&(function(e){let t=D.current;b.set({altitude:e.sun.altitude,sunDir:e.sunDir,weather:e.weather});let{cube:i,camera:a,small:o,meter:s,pmrem:c}=O;s.update(r,b.scene);let l=o.width,u=new Uint16Array(l*l*4),d=new M,f=new M,p=0,m=0;for(let e of[0,1,2,4,5]){r.readRenderTargetPixels(o,0,0,l,l,u,e);for(let t=0;t<l;t+=1)for(let n=0;n<l;n+=1){let r=2*(n+.5)/l-1,i=2*(t+.5)/l-1,a=1+r*r+i*i,o=e===2?1/Math.sqrt(a):-i/Math.sqrt(a);if(o<=0)continue;let s=(t*l+n)*4,c=[0,1,2].map(e=>Math.min(100,ce.fromHalfFloat(u[s+e]))),h=o*4/(l*l*a**1.5);p+=df(c[0],c[1],c[2])*h,d.x+=c[0]*h,d.y+=c[1]*h,d.z+=c[2]*h,e!==2&&o<.15&&(f.x+=c[0],f.y+=c[1],f.z+=c[2],m++)}}if(t.skyLux=Math.max(p,1e-4),f.divideScalar(m||1),t.horizon.setRGB(f.x,f.y,f.z),d.divideScalar(Math.PI*t.skyLux),t.up.setRGB(d.x,d.y,d.z),!n.env)return void(n.sky&&a.update(r,b.scene));let h=al*e.flat/Math.PI*(t.skyLux/e.sky),g=new E(new le(10,16,8,0,Math.PI*2,Math.PI*.56,Math.PI*.44),new A({side:1,depthTest:!1}));g.renderOrder=2,g.material.transparent=!0;let _=e.night?dt(2700):uf(e.weather)?[1,1,1]:[1.15,.98,.82];g.material.color.setRGB(_[0]*h,_[1]*h,_[2]*h);let v=new E(new le(9,16,12),new A({side:1,depthTest:!1,transparent:!0,opacity:.7}));v.renderOrder=3,v.visible=t.boxes>af;let y=.75*t.skyLux/Math.PI;uf(e.weather)?v.material.color.setScalar(y*su.walls):v.material.color.setRGB(1.12*y,y,.84*y),b.scene.add(g,v),a.update(r,b.scene),b.scene.remove(g,v),v.geometry.dispose(),v.material.dispose(),g.geometry.dispose(),g.material.dispose(),O.env=c.fromCubemap(i.texture,O.env)}(p),(!l.baked.startsWith(p.weather)||Math.abs(Number(l.baked.split(`,`)[1])-p.sun.altitude)>2)&&(l.log=NaN),l.baked=T),i.shown||dc(a,n.contact),l.look-=s,l.look<=0){l.look=.3;let e=0,t=l.level?.parent?l.level:l.level=a.getObjectByName(`level`),r=t?nf(t):``;if(r!==l.walls||(l.stale-=.3)<=0){l.walls=r,l.stale=3;let e=[];l.others=[],l.solids=0,l.testGround=!1,a.traverse(t=>{if(l.testGround||=t.type===`GridHelper`,aa(t)){if(l.solids++,t.raycast!==ef)return void l.others.push(t);t.updateWorldMatrix(!0,!1),e.push(new f(new M(-.5,-.5,-.5),new M(.5,.5,.5)).applyMatrix4(t.matrixWorld))}}),ae.set(e)}let i=l.solids;for(let t of se)ae.crossed(c.position,t,1/0,1)||(re.set(c.position,t),l.others.length&&re.intersectObjects(l.others,!1).length)||e++;if(l.open=i?e/se.length:1,i!==l.boxes&&(l.boxes=i,l.shade&&=(a.remove(l.shade),l.shade.geometry.dispose(),null),i&&i<=af&&n.contact)){a.add(l.shade=function(e){let t=oa(e),n=(e,n,r)=>{let i=-1/0;for(let a of t)e>a.min.x&&e<a.max.x&&n>a.min.z&&n<a.max.z&&a.max.y<r&&a.max.y>i&&(i=a.max.y);return i},r=(e,n,r)=>t.some(t=>e>t.min.x&&e<t.max.x&&r>t.min.z&&r<t.max.z&&n>t.min.y&&n<t.max.y),i=[],a=[],o=(e,t)=>{for(let n of[0,1,2,2,1,3])i.push(...e[n]),a.push(0,0,0,t[n])};for(let e of t){let{min:t,max:i}=e;for(let[e,a,s,c,l,u]of[[t.x,i.z,i.x,i.z,0,1],[i.x,t.z,t.x,t.z,0,-1],[i.x,i.z,i.x,t.z,1,0],[t.x,t.z,t.x,i.z,-1,0]]){let d=Math.hypot(s-e,c-a),f=Math.ceil(d/.4);for(let d=0;d<f;d++){let p=t=>[e+(s-e)*t,a+(c-a)*t],[m,h]=p(d/f),[g,_]=p((d+1)/f),[v,y]=p((d+.5)/f),b=n(v+l*.02,y+u*.02,i.y-.1);if(b===-1/0||t.y>b+.05)continue;let x=i.y-b;for(let e=1;e<ra.length;e++){let t=ra[e-1],a=ra[e];if(r(v+l*a,b+.02,y+u*a)||n(v+l*a,y+u*a,i.y-.1)<b-.01)break;let s=b+.003+e*2e-4;o([[m+l*t,s,h+u*t],[g+l*t,s,_+u*t],[m+l*a,s,h+u*a],[g+l*a,s,_+u*a]],[ia(t,x),ia(t,x),ia(a,x),ia(a,x)])}let S=Math.min(.4,x),C=.003;o([[m+l*C,b,h+u*C],[g+l*C,b,_+u*C],[m+l*C,b+S,h+u*C],[g+l*C,b+S,_+u*C]],[.35,.35,0,0])}}}let s=new j;s.setAttribute(`position`,new v(i,3)),s.setAttribute(`color`,new v(a,4));let c=new A({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-1}),l=new E(s,c);return l.name=`contact-shade`,l}(a)),function(e){let t=ic(e);t&&ac(t)}(oa(a));let e=eo(oa(a));e&&rc(e)}if(ii&&i>af&&l.lamps!==K){l.lamps=K;let e=is();if(e!==l.night){l.night=e;let t=oa(a);l.windows&&(a.remove(l.windows),function(e){for(let t of[e,e.children[0]])t.material.map?.dispose(),t.material.dispose(),t.dispose();e.geometry.dispose()}(l.windows)),a.add(l.windows=function(e){let t=function(e){let t=[],n=new M,r=t=>!e.some(e=>e.containsPoint(t)),i=0;for(let a of e){let{min:e,max:o}=a;if(!(o.y-e.y<2.4||o.y<1.5))for(let[a,s,c]of[[`x`,-1,-Math.PI/2],[`x`,1,Math.PI/2],[`z`,-1,Math.PI],[`z`,1,0]]){let l=a===`x`?`z`:`x`;if(o[l]-e[l]<2)continue;let u=s>0?o[a]:e[a];for(let d=Math.max(e.y,0)+1.5;d<o.y-.7;d+=2.75)for(let f=e[l]+1.1;f<o[l]-.7;f+=1.9){if(i++,sd(i)>.3+.45*sd(Math.floor(f/5)*7+Math.floor(d/3)+u))continue;let p=new M;if(p[a]=u+s*.1,p[l]=f+(sd(i+1)-.5)*.5,p.y=d,p.x>ad.x0&&p.x<ad.x1&&p.z>ad.z0&&p.z<ad.z1||V.some(e=>Math.abs(e.at[0]-p.x)<2.2&&Math.abs(e.at[2]-p.z)<2.2&&Math.abs(e.at[1]-p.y)<1.8)||Math.abs(p.x)<11&&p.z<9||p.y<3.4&&Math.abs(p.x)<22&&p.z>6&&p.z<34||p.x>20&&p.x<38.3&&p.z>20.8&&p.z<26.9||(n.copy(p),n[a]+=s*.6,!r(n)))continue;let m=[2*Math.min(p[l]-e[l],o[l]-p[l]),2*Math.min(p.y-Math.max(e.y,0),o.y-p.y+.15)];t.push({at:p,turn:c,w:.55+.6*sd(i+2),h:.6+.5*sd(i+3),k:i,room:m})}}}return t}(e),n=new ue(new oe(1,1),new A({map:function(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=(e,n,r,i,a)=>(t.fillStyle=`rgb(${e},${e},${e})`,t.fillRect(n,r,i,a));n(235,0,0,64,64),n(150,0,0,26,64),n(190,0,0,64,12);for(let e=8;e<64;e+=11)n(70,e,0,2,64);n(30,30,0,4,64),t.strokeStyle=`#141210`,t.lineWidth=7,t.strokeRect(0,0,64,64);let r=new g(e);return r.colorSpace=x,r}()}),t.length),r=new ie,i=new ee,a=new C,o=new M,s=new M(0,1,0),c=V.filter(e=>e.at[1]>3.4&&e.nits<150),l=new ue(n.geometry,new A({map:function(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,36,4,32,36,28);n.addColorStop(0,`rgb(255,255,255)`),n.addColorStop(.35,`rgb(120,120,120)`),n.addColorStop(1,`rgb(0,0,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new g(e);return r.colorSpace=x,r}(),transparent:!0,depthWrite:!1,blending:2}),t.length+c.length),u=l.instanceMatrix.array,d=(e,t,n,r,i,a,o,s)=>{let c=Math.sin(i),l=Math.cos(i);u.set([l*o,0,-c*o,0,0,s,0,0,c,0,l,0,t+c*a,n,r+l*a,1],e*16)};return t.forEach((e,t)=>{i.setFromAxisAngle(s,e.turn),n.setMatrixAt(t,r.compose(e.at,i,o.set(e.w,e.h,1)));let c=sd(e.k+4),u=c<.68?2400:c<.9?3e3:c<.97?5e3:9e3;a.setRGB(...z(u)).multiplyScalar(.55+1.3*sd(e.k+5)**2),n.setColorAt(t,a),d(t,e.at.x,e.at.y,e.at.z,e.turn,-.04,Math.min(e.w*3.6,e.room[0]),Math.min(e.h*3,e.room[1])),l.setColorAt(t,a.multiply(cd))}),c.forEach((e,n)=>{d(t.length+n,e.at[0],e.at[1],e.at[2],Math.atan2(e.face[0],e.face[1]),.05,e.size[0]*3.2,e.size[1]*2.8),l.setColorAt(t.length+n,a.setRGB(...z(e.kelvin)).multiply(cd).multiplyScalar(Math.min(1.2,e.nits/60)))}),l.name=`night-spill`,l.computeBoundingSphere(),n.add(l),n.name=`night-windows`,n.visible=!1,n.computeBoundingSphere(),n}(t)),o(function(e,t){let n=new Float32Array(e.length*6);e.forEach((e,t)=>n.set([e.min.x,e.min.y,e.min.z,e.max.x,e.max.y,e.max.z],t*6)),as??=new Worker(new URL(new URL(`nightBake.worker-fT13UuqX.js`,import.meta.url).href,``+import.meta.url),{type:`module`});let r=++os,i=as;return new Promise((e,a)=>{let o=e=>a(Error(`lamp light: ${e.message}`)),s=({data:n})=>{if(n.n===r){if(i.removeEventListener(`message`,s),i.removeEventListener(`error`,o),r===os){let{bake:e}=n,r=new de(e.data,...e.n);r.minFilter=r.magFilter=S,r.needsUpdate=!0,t(r,e.min,e.size)}e()}};i.addEventListener(`message`,s),i.addEventListener(`error`,o),i.postMessage({n:r,boxes:n,lit:rs()},[n.buffer])})}(t,(e,t,n)=>{R.nightMap.value?.dispose(),R.nightMap.value=e,R.nightMin.value.fromArray(t),R.nightSize.value.fromArray(n)}))}}dc(a,n.contact)}let N=p.flat<20,F=N&&(l.testGround||ii);F!==te&&ne(F);let et=(Q?p.sky+p.direct*Math.max(0,p.direction.y)*(.3+.7*function(e){if(!no)return 1;let{nx:t,nz:n,x0:r,z0:i,cell:a,shade:o}=no,s=0,c=0;for(let l=-6;l<=6;l+=3)for(let u=-6;u<=6;u+=3){let d=Math.floor((e.x+u-r)/a),f=Math.floor((e.z+l-i)/a);d<0||f<0||d>=t||f>=n||(c++,o[f*t+d]<e.y&&s++)}return c?s/c:1}(c.position)):p.flat)*(.15+.85*l.open)+(F?30:N?10:0),tt=P.smoothstep(p.sun.altitude,-5,-1)*(1-P.smoothstep(p.sun.altitude,3,12)),nt=F&&ot.lit;ot.settled+=(+!!nt-ot.settled)*(i.shown?1-Math.exp(-Math.min(s,.1)/eu.brighter):1);let rt=Q&&!F&&ot.lit?nu:1,it=Math.log(on(al*et/Math.PI)*(1-.5*tt)*(nt?tu:1)*rt);Number.isNaN(l.log)||!i.shown?l.log=it:l.log+=(it-l.log)*(1-Math.exp(-Math.min(s,.1)/(it<l.log?eu.brighter:eu.darker)));let I=y.current=Math.exp(l.log),L=uf(p.weather);R.skyDeep.value=L?su.deep:0,r.toneMapping===6&&(r.toneMappingExposure=1+(L?2:0)+Math.max(P.smoothstep(p.sun.altitude,-6,6),ot.settled));let at=p.sky*I/l.skyLux,st=p.sun.altitude<-4?p.weather===`overcast`||p.weather===`rain`?ul.cloud:ul.clear:0,ct=Math.max(at,st*I*Math.PI/l.skyLux),lt=1-(Q&&!uf(p.weather)?1-ol:0)*P.smoothstep(p.sun.altitude,0,12),ut=l.horizon.clone().multiplyScalar(ct*(.5+.5*lt));a.fog??=new u(0,0);let en=a.fog,tn=p.weather===`clear`?1:p.weather===`hazy`?.8:0,rn=L?P.smoothstep(p.sun.altitude,2,11):+(tn>0),an=w.hour(p.sun.altitude);en.color.copy(ut),L?en.color.lerp(ap,rn):en.color.lerp(an,tn*P.smoothstep(p.sun.altitude,-8,4)),w.uniforms.over.value=+!!L,w.uniforms.dark.value=+(p.weather===`rain`),w.mesh.visible=rn>0&&a.visible,w.uniforms.day.value=rn,w.uniforms.haze.value=p.weather===`hazy`?.55:0,w.uniforms.sunDir.value.copy(p.sunDir),w.uniforms.drift.value=p.minute*9e-4+(L?performance.now()/1e3*.0015:0),en.density=3.912/ln[p.weather],n.sky||Q?(a.background=n.sky?O.cube.texture:a.visible?O.small.texture:null,a.backgroundIntensity=ct*lt,rn>=1&&(a.background=null)):(a.background instanceof C||(a.background=new C),a.background.copy(ut).lerp(sp.copy(l.up).multiplyScalar(p.sky*I/Math.PI),.4)),a.environment=n.env?O.env?.texture??null:null;let sn=l.boxes>af&&!(oc&&n.contact)?.2+.8*l.open:1;if(a.environmentIntensity=ct*sn,h.current){h.current.color.copy(l.up),l.boxes>af&&h.current.color.lerp(sp.setRGB(...L?su.fill:lf.fill).multiplyScalar((l.up.r+l.up.g+l.up.b)/3),.6),h.current.groundColor.setRGB(...L?su.ground:lf.ground).multiplyScalar(al*p.flat/p.sky);let e=n.env?0:cl.low*P.smoothstep(p.sun.altitude,-6,-1)*(1-P.smoothstep(p.sun.altitude,3,14));if(h.current.intensity=p.sky*I*(ct/at)*sn*(1+e)*(L&&!n.env?1+su.phone:1),F&&!n.spots){let e=5*(Q?cl.fill:1),t=h.current.intensity+e*I,n=sp.setRGB(...z(sl)).multiplyScalar(e*I/t);h.current.color.multiplyScalar(h.current.intensity/t).add(n),h.current.groundColor.copy(h.current.color).multiplyScalar(.6),h.current.intensity=t}}{let e=p.minute,t=P.clamp((e/60-J[0])/(J[1]-J[0]),0,J.length-1),n=Math.min(Math.floor(t),J.length-2),r=Math.round((t-n)*16)/16,i=R.bounceSlice.value;(i.x!==n||i.z!==r)&&(i.set(n,n+1,r),Q&&nc())}let cn=p.night?0:p.direct*I,B=p.weather===`clear`||p.weather===`hazy`?.2*p.sky*I*P.smoothstep(p.sun.altitude,-5,0)*(1-P.smoothstep(p.sun.altitude,4,14)):0,un=nn(p.sun.altitude,p.weather);R.bounceLight.value.setRGB(un[0]*ca[0]*cn,un[1]*ca[1]*cn,un[2]*ca[2]*cn),R.nightGain.value=F&&R.nightMap.value?ns*I*.13*(Q?cl.bake:1.8):0,Z.sunDir.copy(p.direction),Z.sun.setRGB(...p.night?dt(dl):un).multiplyScalar(p.direct*I).add(sp.setRGB(...nn(0,p.weather)).multiplyScalar(3*B)),B>0&&Z.sunDir.setY(Math.max(Z.sunDir.y,.09)).normalize(),Z.sky.copy(l.up).multiplyScalar(Math.PI*p.sky*I*ct/at),Z.night=1-P.smoothstep(Math.log10(Math.max(p.flat,.01)),Math.log10(20),Math.log10(600)),Z.nits=Math.min(.015,3*I),Z.windows=1-P.smoothstep(Math.log10(Math.max(p.flat,.01)),Math.log10(600),Math.log10(8e3)),Z.minute=p.minute,R.townLight.value.setRGB(...ll).multiplyScalar(I*Z.night),l.windows&&function(e,t,n){e.visible=n,e.material.color.setScalar(t),e.children[0].material.color.setScalar(t*.2)}(l.windows,100*Z.nits*Z.windows,Z.windows>.3),Q&&function(e,t){if(!no)return;let n=ro.dot(e);if(n<.99985&&(!X||n<.99)&&(t||=n<.99,ro.copy(e),X=so(no,e)),X){for(let e=t?X.lines:Math.min(X.lines,X.n+oo);X.n<e;X.n++)X.line(X.n);X.n<X.lines||(X=null,to.map.value.needsUpdate=!0)}}(k.b.copy(p.direction).setY(Math.max(p.direction.y,B>0?.09:.02)).normalize(),!i.shown);let q=m.current;if(q){if(q.color.setRGB(...p.night?dt(dl):nn(p.sun.altitude,p.weather)),q.intensity=p.direct*I,B>0){let e=nn(0,p.weather),t=q.intensity+3*B;q.color.multiplyScalar(q.intensity/t).add(sp.setRGB(...e).multiplyScalar(3*B/t)),q.intensity=t}let e=n.shadowExtent;c.getWorldDirection(k.a).multiplyScalar(e*.5).add(c.position),k.a.y=c.position.y-1.6,k.b.copy(B>0?p.sunDir:p.direction),B>0&&k.b.setY(Math.max(k.b.y,.09)).normalize(),k.m.lookAt(k.b,ip,op),k.q.copy(k.m).invert();let r=2*e/t;k.a.applyMatrix4(k.q),k.a.x=Math.round(k.a.x/r)*r,k.a.y=Math.round(k.a.y/r)*r,k.a.applyMatrix4(k.m),q.target.position.copy(k.a),q.target.updateMatrixWorld(),q.position.copy(B>0?k.c.copy(p.sunDir).setY(Math.max(p.sunDir.y,.09)).normalize():p.direction).multiplyScalar(60).add(k.a)}l.shade&&(l.shade.material.opacity=.55+.45*(p.sky/Math.max(p.flat,1e-6)))}),U.useEffect(()=>{window.leiMeasure=e=>(r.toneMapping=1,r.toneMappingExposure=.25,e.map(e=>{let t=new M(...e).project(c);return[(t.x+1)/2,(1-t.y)/2]})),window.leiSettle=()=>void(D.current.log=NaN),window.leiLight=()=>{let t=D.current;return{...H.get(),level:e,sun:t.now.sun,lux:t.now.flat,direct:t.now.direct,exposure:y.current,lamps:t.now.flat<20,shown:t.now.day*1440+t.now.minute,shadows:n.shadows,sky:n.sky,env:n.env,draws:r.info.render.calls,textures:r.info.memory.textures,programs:r.info.programs?.length??0}}},[r,c,e,n]);let N=e===2,F=l.weather!==`overcast`&&l.weather!==`rain`&&!(N&&te);return G.jsxs(G.Fragment,{children:[G.jsx(`hemisphereLight`,{ref:h,visible:!n.env}),G.jsx(`primitive`,{object:w.mesh}),F&&G.jsx(`directionalLight`,{ref:m,castShadow:n.shadows,"shadow-mapSize":[t,t],"shadow-bias":-2e-4,"shadow-normalBias":.02,"shadow-radius":2,children:G.jsx(`orthographicCamera`,{attach:`shadow-camera`,args:[-n.shadowExtent,n.shadowExtent,n.shadowExtent,-n.shadowExtent,1,120]})},t),te&&G.jsx(ud,{level:n,exposure:y}),d&&G.jsx(U.Suspense,{fallback:null,children:G.jsx(of,{level:n,exposure:y,onSoaked:()=>sf()})})]})}var ip=new M,ap=new C(.52,.55,.6),op=new M(0,1,0),sp=new C;export{ei as S,ti as _,ef as a,ni as b,Q as c,rs as d,ao as f,di as g,ta as h,tf as i,cc as l,na as m,nf as n,od as o,ui as p,rf as r,id as s,rp as t,dc as u,K as v,ai as x,ri as y};