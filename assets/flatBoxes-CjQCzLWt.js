const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./sunBake-BmltgHaw.js","./three.core-lnTAXZ0T.js"])))=>i.map(i=>d[i]);
import{i as l}from"./index-C9nbkAyO.js";import{$n as p,$r as x,E,Rn as i,U as a,Yt as o,ft as s,io as c,mt as e,ro as u,tr as d,ut as f}from"./three.core-lnTAXZ0T.js";import{v as t}from"./events-e51d7528.esm-BJDlOZgY.js";import{c as m,u as h}from"./sky-kBO6lQsu.js";import{a as g,n as _,t as v}from"./lamps-RgR6eb5E.js";function y(e,t){if(!e.userData.unseen){t(e);for(let n of e.children)y(n,t)}}var b=[8,12,16],ee=80,n=[.27,.21,.16].map(e=>e/(1-e)),te=[90,-90,0,180].map(e=>[-35,0,35].flatMap(t=>[-55,-20,12,45].map(n=>{let r=d.degToRad(e+t),i=d.degToRad(n);return[Math.sin(r)*Math.cos(i),Math.sin(i),Math.cos(r)*Math.cos(i)]}))),S=6,ne=24,C=4;function r(e,t=1,n=e){let r=e.filter(e=>e.max.y>.05);if(!r.length)return null;let i=r.reduce((e,t)=>e.union(t),new E),a=i.min.clone().addScalar(-1).setY(0),o=i.max.clone().addScalar(1),s=new u(t,t*1.2,t);for(;(o.x-a.x)/s.x*((o.y-a.y)/s.y)*((o.z-a.z)/s.z)>6e4;)s.multiplyScalar(1.15);let[c,l,f]=[Math.ceil((o.x-a.x)/s.x),Math.ceil((o.y-a.y)/s.y),Math.ceil((o.z-a.z)/s.z)],p=new Map;for(let e of r)for(let t=Math.floor(e.min.x/S);t<=Math.floor(e.max.x/S);t++)for(let n=Math.floor(e.min.z/S);n<=Math.floor(e.max.z/S);n++){let r=`${t},${n}`;p.has(r)||p.set(r,[]),p.get(r).push(e)}let m={t:0,axis:0,sign:0};function g(e,t,n,r,i,a,o){let s=i<0?-t/i:1/0;m.axis=1,m.sign=1;let c=``;for(let l=0;l<Math.min(s,o)+S/2;l+=S/2){let o=`${Math.floor((e+r*l)/S)},${Math.floor((n+a*l)/S)}`;if(o!==c){c=o;for(let c of p.get(o)??[]){let o=(c.min.x-e)/r,l=(c.max.x-e)/r,u=(c.min.y-t)/i,d=(c.max.y-t)/i,f=(c.min.z-n)/a,p=(c.max.z-n)/a,h=Math.min(o,l),g=Math.min(u,d),_=Math.max(h,g,Math.min(f,p));_<=0||_>=s||Math.min(Math.max(o,l),Math.max(u,d),Math.max(f,p))<_||(s=_,m.axis=_===h?0:_===g?1:2,m.sign=-Math.sign(m.axis===0?r:m.axis===1?i:a))}}}return m.t=s,s<=o}let _=b.map(e=>{let{altitude:t,azimuth:n}=h(ee,e*60),r=d.degToRad(n),i=d.degToRad(Math.max(t,1));return[Math.cos(i)*Math.sin(r),Math.sin(i),-Math.cos(i)*Math.cos(r)]}),v=new Map;function y(e,t,n,r,i){let a=`${Math.round(e*2)},${Math.round(t*2)},${Math.round(n*2)},${r}${i}`,o=v.get(a);if(!o){let s=[0,0,0];s[r]=i,o=_.map(([r,i,a])=>{let o=s[0]*r+s[1]*i+s[2]*a;return o>0&&!g(e+s[0]*.05,t+s[1]*.05,n+s[2]*.05,r,i,a,48)?o:0}),v.set(a,o)}return o}let x=b.length,T=new Uint8Array(c*l*f*x*4),w=new Uint8Array(c*l*f);for(let e=0;e<f;e++)for(let t=0;t<c;t++){let i=a.x+(t+.5)*s.x,o=a.z+(e+.5)*s.z,u=r.filter(e=>i>e.min.x-4&&i<e.max.x+4&&o>e.min.z-4&&o<e.max.z+4);if(u.length&&n.some(e=>i>e.min.x-C&&i<e.max.x+C&&o>e.min.z-C&&o<e.max.z+C))for(let n=0;n<l;n++){let r=a.y+(n+.5)*s.y;u.some(e=>i>e.min.x&&i<e.max.x&&r>e.min.y&&r<e.max.y&&o>e.min.z&&o<e.max.z)?w[t+c*(n+l*e)]=1:te.forEach((a,s)=>{let u=Array(x).fill(0);for(let[e,t,n]of a){if(!g(i,r,o,e,t,n,ne))continue;let a=m.t;y(i+e*a,r+t*a,o+n*a,m.axis,m.sign).forEach((e,t)=>u[t]+=e)}u.forEach((r,i)=>T[(t+c*(n+l*(e+f*i)))*4+s]=Math.round(255*r/a.length))})}}let D=[1,-1,c,-c,c*l,-c*l];for(let e=0;e<w.length;e++){if(!w[e])continue;let t=D.map(t=>e+t).filter(e=>e>=0&&e<w.length&&!w[e]);for(let n=0;n<x;n++)for(let r=0;r<4;r++)T[(e+n*w.length)*4+r]=t.length?t.reduce((e,t)=>e+T[(t+n*w.length)*4+r],0)/t.length:0}return{data:T,cells:[c,l,f],min:a.toArray(),size:[c*s.x,l*s.y,f*s.z]}}t.lights_pars_begin=`float leiSun = 1.0;
`+t.lights_pars_begin,t.lights_fragment_begin=t.lights_fragment_begin.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight );
		directLight.color *= leiSun;`);var T={alone:!1,map:{value:null},at:{value:new c(0,0,0,0)}},w=null,D=new u,O=e.toHalfFloat;async function k(e){let t=await fetch(e).then(t=>{if(!t.ok)throw Error(`${e}: ${t.status}`);return t.arrayBuffer()}),n=new Uint8Array(t,0,2),{nx:r,nz:a,x0:c,z0:d,cell:f,h:p,data:m}=await function(e){let t=()=>l(()=>import(`./sunBake-BmltgHaw.js`).then(t=>()=>t.bakeSun(e)),__vite__mapDeps([0,1]),import.meta.url);return new Promise((n,r)=>{try{let i=new Worker(new URL(new URL(`sunBake.worker-BRfxFpNP.js`,import.meta.url).href,``+import.meta.url),{type:`module`});i.onmessage=e=>(i.terminate(),n(e.data)),i.onerror=()=>(i.terminate(),t().then(n,r)),i.postMessage(e)}catch{t().then(n,r)}})}(n[0]===31&&n[1]===139?await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():t),h=new s(m,r,a,x,o);h.minFilter=h.magFilter=i,h.needsUpdate=!0,w={nx:r,nz:a,x0:c,z0:d,cell:f,h:p,shade:new Float32Array(r*a),data:m},T.map.value?.dispose(),T.map.value=h,T.at.value.set(c,d,1/(r*f),1/(a*f)),D=new u,A=null}var A=null,re=40;function ie(e,t){if(!w)return;let n=D.dot(e);if(n<.99985&&(!A||n<.99)&&(t||=n<.99,D.copy(e),A=ae(w,e)),A){for(let e=t?A.lines:Math.min(A.lines,A.n+re);A.n<e;A.n++)A.line(A.n);A.n<A.lines||(A=null,T.map.value.needsUpdate=!0)}}function ae({nx:e,nz:t,cell:n,h:r,shade:i,data:a},o){let s=Math.hypot(o.x,o.z),c=Math.abs(o.x)>Math.abs(o.z),l=c?o.x:o.z,u=c?o.z:o.x,d=c?e:t,f=c?t:e,p=l>0?1:-1,m=s>1e-6?u/Math.abs(l):0,h=s>1e-6?n*Math.hypot(1,m)*Math.max(o.y,.02)/s:1e3,g=c?1:e,_=c?e:1;return{n:0,lines:d,line:e=>{let t=p>0?d-1-e:e,n=t+p;for(let e=0;e<f;e++){let o=t*g+e*_,s=-100;if(n>=0&&n<d){let t=e+m,a=Math.floor(t),o=t-a;if(a>=0&&a+1<f){let e=n*g+a*_,t=e+_;s=Math.max(r[e],i[e])*(1-o)+Math.max(r[t],i[t])*o-h}}i[o]=s,a[o*4]=O(s)}}}}function oe(e){if(!w)return 1;let{nx:t,nz:n,x0:r,z0:i,cell:a,shade:o}=w,s=0,c=0;for(let l=-6;l<=6;l+=3)for(let u=-6;u<=6;u+=3){let d=Math.floor((e.x+u-r)/a),f=Math.floor((e.z+l-i)/a);d<0||f<0||d>=t||f>=n||(c++,o[f*t+d]<e.y&&s++)}return c?s/c:1}var se=`uniform highp sampler2D leiSunMap;
uniform vec4 leiSunAt;`,ce=`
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
`,j={district:{min:[-44,-7,-176],max:[44,27,40],cell:1,slope:e=>e>8?0:e>-60?(8-e)*.2982:20.28+(-60-e)*.655,glsl:`( z > 8.0 ? 0.0 : z > -60.0 ? ( 8.0 - z ) * 0.2982 : 20.28 + ( -60.0 - z ) * 0.655 )`},rio:{min:[-182,-6,-125],max:[28,36,92],cell:1.5,slope:e=>4+.35*Math.min(80,Math.max(0,40-e))+.675*Math.max(0,-40-e),glsl:`( 4.0 + 0.35 * clamp( 40.0 - z, 0.0, 80.0 ) + 0.675 * max( -40.0 - z, 0.0 ) )`}},M=typeof location<`u`&&location.hash.startsWith(`#rio`)?`rio`:`district`,N=j[M].glsl,le=1e3;function P(){let{min:e,max:t,slope:n}=j[M],r=[],i=r=>[r[0],r[1]-n(r[2]),r[2]].every((n,r)=>n>e[r]-8&&n<t[r]+8);for(let e of _){if(e.kind===`tv`||e.kind===`room`||!i(e.at))continue;let t=e.kind===`street`,[n,a,o]=e.at,s=e.kind===`bulb`;r.push({x:n,y:a,z:o,colour:m(e.kelvin),reach:t?16:s?4.5:8,candela:t?.3*e.lumens/Math.PI:(s?1.6:1)*e.lumens/(4*Math.PI),face:t?[0,-1,0]:void 0})}for(let e of g){if(!i(e.at))continue;let[t,n]=e.face;e.size[1]<=.1&&e.nits>=150?r.push({x:e.at[0]+t*.6,y:e.at[1],z:e.at[2]+n*.6,colour:m(v.tube),reach:9,candela:18e3/Math.PI,face:[t,-.35,n],wrap:.6}):r.push({x:e.at[0]+t*.3,y:e.at[1],z:e.at[2]+n*.3,colour:m(e.kelvin),reach:5,candela:e.nits*e.size[0]*e.size[1],face:[t,0,n]})}return r}var ue=()=>P().reduce((e,t)=>e+t.x*3.1+t.y*1.7+t.z+t.candela,0).toFixed(1),F,I=0;function L(e,t){let n=new Float32Array(e.length*6);e.forEach((e,t)=>n.set([e.min.x,e.min.y,e.min.z,e.max.x,e.max.y,e.max.z],t*6)),F??=new Worker(new URL(new URL(`nightBake.worker-DpcLRDO1.js`,import.meta.url).href,``+import.meta.url),{type:`module`});let r=++I,a=F;return new Promise((e,o)=>{let s=e=>o(Error(`lamp light: ${e.message}`)),c=({data:n})=>{if(n.n===r){if(a.removeEventListener(`message`,c),a.removeEventListener(`error`,s),r===I){let{bake:e}=n,r=new f(e.data,...e.n);r.minFilter=r.magFilter=i,r.needsUpdate=!0,t(r,e.min,e.size)}e()}};a.addEventListener(`message`,c),a.addEventListener(`error`,s),a.postMessage({n:r,boxes:n,lit:P(),area:M},[n.buffer])})}var R=new u(.4,.6,.4),z=4e5,B=3,V=[0,1,2,3].map(e=>[-30,0,30].flatMap(t=>[15,40,68].map(n=>{let r=d.degToRad([90,-90,0,180][e]+t),i=d.degToRad(n);return[Math.sin(r)*Math.cos(i),Math.sin(i),Math.cos(r)*Math.cos(i)]}))),H={skyVis:{value:null},skyVisMin:{value:new u},skyVisSize:{value:new u(1,1,1)},bounceMap:{value:null},bakeMap:{value:null},bounceMin:{value:new u},bounceSize:{value:new u(1,1,1)},bounceSlice:{value:new u(0,1,0)},bounceLight:{value:new a(0,0,0)},nightMap:{value:null},nightMin:{value:new u},nightSize:{value:new u(1,1,1)},nightGain:{value:0},townLight:{value:new a(0,0,0)},faceLamps:{value:Array.from({length:4},()=>new c)},faceTints:{value:Array.from({length:4},()=>new a(0,0,0))},skyDeep:{value:0},shadeHeld:{value:1}},U=`
  #if defined( RE_IndirectDiffuse )
    irradiance += townLight;
    if ( nightGain > 0.0 ) {
      vec3 lampAt = ( -vViewPosition ) * mat3( viewMatrix ) + cameraPosition + inverseTransformDirection( geometryNormal, viewMatrix ) * 0.55;
      // the volume is laid along the hill (nightBake.ts)
      float z = lampAt.z;
      lampAt.y -= ${N};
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
`,de=`uniform highp sampler3D nightMap;
uniform vec3 nightMin, nightSize;
uniform float nightGain;
uniform vec3 townLight;`,et=`  #if defined( RE_IndirectDiffuse )
    irradiance += vec3( dot( townLight, vec3( 0.3, 0.55, 0.15 ) ) ) * 3.0;
  #endif

  #if defined( RE_IndirectDiffuse )
    {
      vec3 at = ( -vViewPosition ) * mat3( viewMatrix ) + cameraPosition, n = inverseTransformDirection( geometryNormal, viewMatrix );
      for ( int i = 0; i < 4; i ++ ) {
        if ( faceLamps[ i ].w <= 0.0 ) continue;
        vec3 to = faceLamps[ i ].xyz - at;
        float d = length( to ), fall = max( 0.0, 1.0 - d / faceLamps[ i ].w );
        irradiance += faceTints[ i ] * max( 0.12, dot( n, to / d ) ) * fall * fall;
      }
    }
  #endif
`,tt=`
uniform vec4 faceLamps[ 4 ];
uniform vec3 faceTints[ 4 ];`,W=/^(traffic|road-car)$/,nt=`  #if defined( RE_IndirectDiffuse )
    irradiance *= shadeHeld;
  #endif
`,rt=e=>e.name===`person`||e.name===`people far`||e.customProgramCacheKey.call(e).startsWith(`crowd`),G=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches,K=null,q=null;function J(){if(!K||!q)return;let[e,t,n]=q.cells,[r,a,o]=K.cells,s=H.bakeMap.value??=new f(new Uint8Array(e*t*n*4),e,t,n),c=s.image.data,{x:l,y:u,z:d}=H.bounceSlice.value,p=(e,t,n,r,i)=>{let a=q.min[n]+(e+.5)/t*q.size[n],o=Math.floor((a-i.min[n])/i.size[n]*r);return o>=0&&o<r?o:-1};for(let i=0;i<n;i++)for(let s=0;s<t;s++)for(let f=0;f<e;f++){let m=f+e*(s+t*i),h=p(f,e,0,r,K),g=p(s,t,1,a,K),_=p(i,n,2,o,K),v=255;if(h>=0&&g>=0&&_>=0){let e=(h+r*(g+a*_))*4;v=(K.data[e]+K.data[e+1]+K.data[e+2]+K.data[e+3])/4}let y=[0,1,2,3].map(r=>q.data[(m+l*e*t*n)*4+r]*(1-d)+q.data[(m+u*e*t*n)*4+r]*d);c[m*4]=v,c[m*4+1]=(y[0]+y[1]+y[2]+y[3])/4,c[m*4+2]=128+(y[0]-y[1])/2,c[m*4+3]=128+(y[2]-y[3])/2}s.minFilter=s.magFilter=i,s.needsUpdate=!0}function Y({data:e,cells:t,min:n,size:r}){q={data:e,cells:t,min:n,size:r};let a=new f(e,t[0],t[1],t[2]*b.length);a.minFilter=a.magFilter=i,a.needsUpdate=!0,H.bounceMap.value?.dispose(),H.bounceMap.value=a,H.bounceMin.value.fromArray(n),H.bounceSize.value.fromArray(r),G&&J()}function it(e){let t=d.clamp((e/60-b[0])/(b[1]-b[0]),0,b.length-1),n=Math.min(Math.floor(t),b.length-2),r=Math.round((t-n)*16)/16,i=H.bounceSlice.value;(i.x!==n||i.z!==r)&&(i.set(n,n+1,r),G&&J())}function at(e){let t=ot(e);t&&X(t)}function ot(e,t=e){let n=e.filter(e=>e.max.y>.05);if(!n.length)return null;let r=n.reduce((e,t)=>e.union(t),new E),i=r.min.clone().addScalar(-1.2).setY(0),a=r.max.clone().addScalar(1.2).sub(i),o=R.clone();for(;a.x/o.x*(a.y/o.y)*(a.z/o.z)>z;)o.multiplyScalar(1.25);let[s,c,l]=[Math.ceil(a.x/o.x),Math.ceil(a.y/o.y),Math.ceil(a.z/o.z)];a.set(s*o.x,c*o.y,l*o.z);let u=new Uint8Array(s*c*l*4).fill(255),d=new Uint8Array(s*c*l);for(let e=0;e<l;e++)for(let r=0;r<s;r++){let a=i.x+(r+.5)*o.x,l=i.z+(e+.5)*o.z,f=n.filter(e=>a>e.min.x-6&&a<e.max.x+6&&l>e.min.z-6&&l<e.max.z+6);if(f.some(e=>a>e.min.x-B&&a<e.max.x+B&&l>e.min.z-B&&l<e.max.z+B)&&t.some(e=>a>e.min.x-4&&a<e.max.x+4&&l>e.min.z-4&&l<e.max.z+4))for(let t=0;t<c;t++){let n=i.y+(t+.5)*o.y,p=r+s*(t+c*e);f.some(e=>a>e.min.x&&a<e.max.x&&n>e.min.y&&n<e.max.y&&l>e.min.z&&l<e.max.z)?d[p]=1:V.forEach((e,t)=>{let r=0;for(let[t,i,o]of e)f.some(e=>{let r=(e.min.x-a)/t,s=(e.max.x-a)/t,c=(e.min.y-n)/i,u=(e.max.y-n)/i,d=(e.min.z-l)/o,f=(e.max.z-l)/o;return Math.min(Math.max(r,s),Math.max(c,u),Math.max(d,f))>Math.max(Math.max(Math.min(r,s),Math.min(c,u),Math.min(d,f)),0)})||r++;let i=r/e.length;u[p*4+t]=Math.round(255*i/(1-.35*(1-i)))})}}let f=[1,-1,s,-s,s*c,-s*c];for(let e=0;e<d.length;e++)if(d[e])for(let t=0;t<4;t++){let n=0,r=0;for(let i of f)d[e+i]===0&&(n+=u[(e+i)*4+t],r++);u[e*4+t]=r?n/r:128}return{data:u,cells:[s,c,l],min:i.toArray(),size:a.toArray()}}function X({data:e,cells:t,min:n,size:r}){K={data:e,cells:t,min:n,size:r};let a=new f(e,...t);a.minFilter=a.magFilter=i,a.needsUpdate=!0,H.skyVis.value?.dispose(),H.skyVis.value=a,H.skyVisMin.value.fromArray(n),H.skyVisSize.value.fromArray(r)}var Z=!1;async function Q(e){let t=await fetch(e).then(t=>{if(!t.ok)throw Error(`${e}: ${t.status}`);return t.arrayBuffer()}),n=new Uint8Array(t,0,2),r=n[0]===31&&n[1]===139?await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():t,i=Array.from(new Float32Array(r,0,9));return{cells:i.slice(0,3),min:i.slice(3,6),size:i.slice(6),data:new Uint8Array(r,36)}}async function st(e,t){let[n,r]=await Promise.all([Q(e),Q(t)]);X(n),Y(r),Z=!0}var ct=`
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
`,lt=`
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
`;function ut(e,t){let n=t&&(G?H.bakeMap.value:H.skyVis.value)!==null,r=n&&(G||T.alone)&&T.map.value!==null,i=n?r?2:1:0;y(e,e=>{let t=e.material;if(!t?.isMeshStandardMaterial)return;let n=i>0&&M===`rio`&&W.test(e.name);if((t.userData.occluded??0)===i&&(!n||t.userData.car))return;t.userData.occluded=i,n&&(t.userData.car=!0);let a=M===`rio`&&rt(t),o=a||!!t.userData.car,s=t.userData.own??={compile:t.onBeforeCompile,key:t.customProgramCacheKey};t.onBeforeCompile=i?(e,n)=>{s.compile.call(t,e,n),Object.assign(e.uniforms,H),r&&(Object.assign(e.uniforms,{leiSunMap:T.map,leiSunAt:T.at}),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`${se}
void main() {`).replace(`#include <lights_fragment_begin>`,ce+`#include <lights_fragment_begin>`));let[i,c]=G?[`uniform highp sampler3D bakeMap;
uniform vec3 bounceMin, bounceSize, bounceLight;
uniform float skyDeep;`,ct]:[`uniform highp sampler3D skyVis, bounceMap;
uniform vec3 skyVisMin, skyVisSize, bounceMin, bounceSize, bounceSlice, bounceLight;
uniform float skyDeep;`,lt.replaceAll(`HOURS_BAKED`,b.length.toFixed(1))];e.fragmentShader=e.fragmentShader.replace(`void main() {`,`${i}
${de}${a?tt:``}${o?`
uniform float shadeHeld;`:``}
void main() {`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
  reflectedLight.directSpecular *= 1.0 - 0.7 * smoothstep( 0.5, 0.85, material.roughness );`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
`+c+(r&&G?`  irradiance *= leiContact;
`:``)+U+(a?et:``)+(o?nt:``))}:s.compile,t.customProgramCacheKey=()=>(s.key===p.prototype.customProgramCacheKey?s.compile.toString():s.key.call(t))+(i?(r?`sky-sun`:`sky-seen`)+(a?`-face`:``)+(o?`-held`:``):``),t.needsUpdate=!0})}var $=new u;function dt(e,t){let n=this.userData.box;n||=(this.updateWorldMatrix(!0,!1),this.userData.box=new E(new u(-.5,-.5,-.5),new u(.5,.5,.5)).applyMatrix4(this.matrixWorld));let{ray:r,near:i,far:a}=e;if(n.distanceToPoint(r.origin)>a||n.containsPoint(r.origin)||!r.intersectBox(n,$))return;let o=r.origin.distanceTo($);if(o<i||o>a)return;let s=[`x`,`y`,`z`].find(e=>Math.abs($[e]-n.min[e])<1e-4||Math.abs($[e]-n.max[e])<1e-4)??`y`,c=new u;c[s]=Math.abs($[s]-n.max[s])<1e-4?1:-1,t.push({distance:o,point:$.clone(),object:this,face:{a:0,b:1,c:2,normal:c,materialIndex:0}})}function en(e=[]){let t=new Float64Array,n=new Float64Array,r=new Int32Array,i=0,a=null,o={x:0,y:0,z:0};function s(e,t,r,i,a,o,s){let c=e*6,l=n[c],u=n[c+1],d=n[c+2],f=n[c+3],p=n[c+4],m=n[c+5];if(t>=l&&t<=f&&r>=u&&r<=p&&i>=d&&i<=m)return-1;let h=((a>=0?l:f)-t)*a,g=((a>=0?f:l)-t)*a,_=((o>=0?u:p)-r)*o,v=((o>=0?p:u)-r)*o;if(h>v||_>g)return-1;(_>h||h!==h)&&(h=_),(v<g||g!==g)&&(g=v);let y=((s>=0?d:m)-i)*s,b=((s>=0?m:d)-i)*s;return h>b||y>g?-1:((y>h||h!==h)&&(h=y),(b<g||g!==g)&&(g=b),g>=0&&h>=0?h:-1)}let c={set(e){t=new Float64Array(e.length*6),e.forEach((e,n)=>t.set([e.min.x,e.min.y,e.min.z,e.max.x,e.max.y,e.max.z],n*6)),n=t.slice(),r=Int32Array.from(e,(e,t)=>t),i=e.length,a=null},around(e,s,c){if(!(a&&Math.abs(e.x-o.x)<c&&Math.abs(e.y-o.y)<c&&Math.abs(e.z-o.z)<c)){a=o,o.x=e.x,o.y=e.y,o.z=e.z,i=0;for(let a=0;a<t.length;a+=6){if(t[a]>e.x+s||t[a+3]<e.x-s||t[a+1]>e.y+s||t[a+4]<e.y-s||t[a+2]>e.z+s||t[a+5]<e.z-s)continue;let o=i*6;for(let e=0;e<6;e++)n[o+e]=t[a+e];r[i++]=a/6}}},hit(e,t,n){let a=1/t.x,o=1/t.y,l=1/t.z,u=n;c.last=-1;for(let t=0;t<i;t++){let n=s(t,e.x,e.y,e.z,a,o,l);n>=0&&(n<u||n===u&&c.last<0)&&(u=n,c.last=r[t])}return u},crossed(e,t,n,r){let a=1/t.x,o=1/t.y,c=1/t.z,l=0;for(let t=0;t<i&&l<r;t++){let r=s(t,e.x,e.y,e.z,a,o,c);r>=0&&r<=n&&l++}return l},last:-1};return c.set(e),c}export{y as S,T as _,at as a,n as b,ut as c,M as d,le as f,k as g,P as h,G as i,H as l,ue as m,dt as n,it as o,L as p,Z as r,st as s,en as t,Y as u,oe as v,r as x,ie as y};