import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{G,c as ee,kt as Z,wt as i,x}from"./sky-DuDRyvNC.js";import{$n as E,Dr as s,Lt as c,Rn as l,U,Wi as d,_r as f,an as p,ar as C,do as h,ft as g,in as _,io as v,qt as y,ro as b,ta as a,tr as S}from"./three.core-lnTAXZ0T.js";import{m,t,xu as n}from"./index-DQvfO7NK.js";import{n as T,o}from"./lamps-RgR6eb5E.js";import{i as D,m as O}from"./flatBoxes-B6yTE62T.js";import{t as k}from"./light-B6yPyIHM.js";var A=e(n(),1),j={rain:{value:0},damp:{value:0},pool:{value:0},time:{value:0},map:{value:null},box:{value:new v(0,0,1,0)},zenith:{value:new U},horizon:{value:new U},lampAt:{value:Array.from({length:8},()=>new v)},lampGlow:{value:Array.from({length:8},()=>new U(0,0,0))}},M=`
  uniform highp sampler2D rainMap;
  uniform vec4 rainBox;
  // the height of the highest thing over p, or far below where the map does not reach
  float rainTop( vec2 p ) {
    vec2 uv = ( p - rainBox.xy ) / rainBox.z;
    if ( any( lessThan( uv, vec2( 0.0 ) ) ) || any( greaterThan( uv, vec2( 1.0 ) ) ) ) return -1e4;
    vec2 h = texture( rainMap, vec2( uv.x, 1.0 - uv.y ) ).rg;
    return rainBox.w + ( h.r + h.g / 255.0 ) * ${64 .toFixed(1)};
  }
`,N=6.5;function P(e){let t=new p;t.setAttribute(`position`,new c([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),t.setIndex([0,1,2,0,2,3]);let n=new Float32Array(e*3);for(let t=0;t<e;t++)for(let e=0;e<3;e++)n[t*3+e]=Math.abs(Math.sin((t+1)*[12.9898,78.233,37.719][e])*43758.5453)%1;return t.setAttribute(`seed`,new _(n,3)),t.instanceCount=e,t}var F=(e,t,n)=>new a({transparent:!0,depthWrite:!1,side:2,uniforms:{rainTime:j.time,rainMap:j.map,rainBox:j.box,...n},vertexShader:`attribute vec3 seed; uniform float rainTime; varying vec2 vUv; varying float vShow;
${M}
${e}`,fragmentShader:`uniform vec3 tint; varying vec2 vUv; varying float vShow;
void main() {
${t}
#include <colorspace_fragment>
}`}),I={value:new U(.5,.55,.6)},L={value:new U(.5,.55,.6)},R=44,z=new a({side:2,uniforms:{base:{value:0}},vertexShader:`varying float h; void main() {
    vec4 p = vec4( position, 1.0 );
    #ifdef USE_INSTANCING
      p = instanceMatrix * p;
    #endif
    vec4 w = modelMatrix * p;
    h = w.y;
    gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float base; varying float h; void main() {
    float v = clamp( ( h - base ) / ${64 .toFixed(1)}, 0.0, 0.999 ) * 255.0;
    gl_FragColor = vec4( floor( v ) / 255.0, fract( v ), 0.0, 1.0 ); }`}),B=(()=>{let e=new Uint8Array(65536),t=(e,t)=>Math.abs(Math.sin(e*127.1+t*311.7)*43758.5453)%1;for(let n=0;n<2;n++){let r=n?32:8;for(let i=0;i<128;i++)for(let x=0;x<128;x++){let E=x/128*r,s=i/128*r,c=Math.floor(E),l=Math.floor(s),U=e=>e*e*(3-2*e),d=(e,i)=>t(e%r+n*17,i%r),f=S.lerp(S.lerp(d(c,l),d(c+1,l),U(E-c)),S.lerp(d(c,l+1),d(c+1,l+1),U(E-c)),U(s-l));e[(i*128+x)*4+n]=f*255}}let n=new g(e,128,128);return n.wrapS=n.wrapT=d,n.magFilter=n.minFilter=l,n.needsUpdate=!0,n})(),V=`
  uniform float rainNow, rainDamp, rainPool, rainTime;
  uniform sampler2D rainNoise;
  uniform vec3 rainHorizon;
  uniform vec4 rainLampAt[ 8 ];
  uniform vec3 rainLampGlow[ 8 ];
  ${M}
  // one drop's rings in each cell of a grid: xy is the slope of the water
  vec2 rainRings( vec2 p, float t ) {
    vec2 cell = floor( p ), f = fract( p ) - 0.5;
    vec2 r = fract( sin( vec2( dot( cell, vec2( 127.1, 311.7 ) ), dot( cell, vec2( 269.5, 183.3 ) ) ) ) * 43758.5453 );
    float age = fract( t + r.x );
    vec2 d = f - ( r - 0.5 ) * 0.4;
    float far = length( d );
    float wave = sin( ( far - age * 0.45 ) * 55.0 ) * smoothstep( 0.09, 0.0, abs( far - age * 0.45 ) ) * ( 1.0 - age );
    return d / max( far, 1e-3 ) * wave;
  }
`,H=`
  float rainShine = 0.0, rainGround = 0.0, rainStill = 0.0;
  vec3 rainN = vec3( 0.0, 1.0, 0.0 ), rainP = vec3( 0.0 );
  if ( rainDamp + rainPool > 0.0 ) {
    rainP = ( -vViewPosition ) * mat3( viewMatrix ) + cameraPosition;
    vec3 face = inverseTransformDirection( nonPerturbedNormal, viewMatrix );
    float level = smoothstep( 0.7, 0.95, face.y );
    // under a roof or an awning it stays dry; a wall asks just in front of itself
    vec2 ask = rainP.xz + face.xz * 0.3;
    // two looks a hand apart, so that a string of flags or a wire keeps nothing dry
    float above = min( rainTop( ask + 0.17 ), rainTop( ask - 0.17 ) );
    float open = 1.0 - smoothstep( 0.12, 0.3, above - rainP.y );
    float damp = rainDamp * open * mix( 0.8, 1.0, level );
    float porous = smoothstep( 0.15, 0.6, roughnessFactor ) * ( 1.0 - metalnessFactor );
    // water runs down walls in tongues
    float run = texture2D( rainNoise, vec2( ( rainP.x + rainP.z ) * 0.19, rainP.y * 0.02 + rainTime * 0.004 ) ).g;
    damp *= mix( mix( 0.55, 1.0, smoothstep( 0.3, 0.65, run ) ), 1.0, level );
    #ifdef RAIN_PHONE
      // wet stone and cement get darker and richer (the water fills the roughness that whitened them)
      diffuseColor.rgb = max( mix( vec3( dot( diffuseColor.rgb, vec3( 0.21, 0.72, 0.07 ) ) ), diffuseColor.rgb, 1.0 + 0.35 * damp ), 0.0 );
      diffuseColor.rgb *= 1.0 - damp * mix( 0.6, 1.0, porous ) * ( 1.0 - metalnessFactor ) * 0.48;
      rainGround = damp * level;
    #else
      diffuseColor.rgb *= 1.0 - damp * mix( 0.55, 1.0, porous ) * ( 1.0 - metalnessFactor ) * 0.55;
    #endif
    roughnessFactor = mix( roughnessFactor, mix( 0.45, 0.44, level ), damp );
    rainShine = damp * ( 0.1 + 0.14 * level ); // a rough wet face mirrors little
    rainN = face;
    #ifdef RAIN_LEAF
      level = 0.0; // a leaf darkens and no more: no puddle, no mirror, nothing that could whiten it
      rainShine = 0.0;
      roughnessFactor = mix( roughnessFactor, 0.6, damp );
    #endif
    if ( level > 0.0 ) {
      // what stands higher beside this spot holds water against it; what steps down lets it run
      float e = rainTop( rainP.xz + vec2( 0.3, 0.0 ) ), w = rainTop( rainP.xz - vec2( 0.3, 0.0 ) );
      float s = rainTop( rainP.xz + vec2( 0.0, 0.3 ) ), n = rainTop( rainP.xz - vec2( 0.0, 0.3 ) );
      vec4 rise = vec4( e, w, s, n ) - rainP.y;
      vec4 bank = step( vec4( 0.05 ), rise ) * step( rise, vec4( 1.2 ) );
      float held = max( max( bank.x, bank.y ), max( bank.z, bank.w ) );
      vec2 fall = vec2( w - e, n - s ); // downhill
      vec2 small = step( abs( fall ), vec2( 0.75 ) );
      fall *= small;
      float flight = smoothstep( 0.1, 0.2, length( fall ) ) * open;
      float hollow = texture2D( rainNoise, rainP.xz * 0.045 ).r * 0.75 + texture2D( rainNoise, rainP.xz * 0.17 ).g * 0.25;
      float deep = hollow + 0.17 * held - 0.3 * flight;
      float puddle = smoothstep( -0.02, 0.09, deep - mix( 0.95, 0.56, rainPool ) ) * open * level * step( 0.001, rainPool );
      // the rim of a puddle is soaked, its middle a mirror
      #ifdef RAIN_PHONE
        diffuseColor.rgb *= 1.0 - 0.4 * puddle;
      #else
        diffuseColor.rgb *= 1.0 - 0.6 * puddle;
      #endif
      roughnessFactor = mix( roughnessFactor, 0.06, puddle );
      rainShine = max( rainShine, puddle * 0.6 );
      rainStill = puddle;
      vec3 up = vec3( 0.0, 1.0, 0.0 );
      vec2 slope = vec2( 0.0 );
      float near = 1.0 - smoothstep( 9.0, 16.0, length( vViewPosition ) );
      if ( rainNow > 0.0 && near > 0.0 && damp + puddle > 0.0 )
        slope += ( rainRings( rainP.xz * 3.1, rainTime * 1.7 ) + rainRings( rainP.xz * 4.7 + 9.3, rainTime * 1.3 ) ) * rainNow * near * open * ( 0.05 + 0.3 * puddle );
      if ( flight > 0.0 && rainPool > 0.0 ) {
        vec2 d = normalize( fall );
        vec2 q = vec2( dot( rainP.xz, vec2( -d.y, d.x ) ) * 3.0, dot( rainP.xz, d ) * 0.9 - rainTime * 1.1 );
        float stream = texture2D( rainNoise, q * 0.25 ).g;
        float thread = smoothstep( 0.6, 0.78, stream ) * flight * rainPool;
        slope += vec2( -d.y, d.x ) * ( stream - 0.6 ) * flight * rainPool * 0.7;
        roughnessFactor = mix( roughnessFactor, 0.16, thread );
        #ifndef RAIN_PHONE
          diffuseColor.rgb += thread * 0.025; // broken water is a little white
        #endif
        rainShine = max( rainShine, thread );
      }
      // standing water is never still: small waves, from the wind and the drops, drift across it and break up
      // what it mirrors
      if ( puddle > 0.0 || damp > 0.0 ) {
        vec2 a = rainP.xz * 0.9 + vec2( rainTime * 0.07, rainTime * 0.03 ), b = rainP.zx * 2.3 - vec2( rainTime * 0.05, rainTime * 0.11 );
        vec2 wave = vec2( texture2D( rainNoise, a ).g, texture2D( rainNoise, a + 0.37 ).g ) + 0.6 * vec2( texture2D( rainNoise, b * 0.5 ).g, texture2D( rainNoise, b * 0.5 + 0.61 ).g ) - 0.8;
        slope += wave * near * ( 0.04 + 0.05 * rainNow ) * max( puddle, damp * 0.4 );
      }
      #ifdef RAIN_PHONE
        slope *= 0.45; // on a small screen every tipped drop is a white dot: the water lies flatter
      #endif
      vec3 water = normalize( up + vec3( slope.x, 0.0, slope.y ) );
      rainN = normalize( mix( face, water, max( puddle, flight * rainPool ) ) + vec3( slope.x, 0.0, slope.y ) );
      normal = normalize( mix( normal, ( viewMatrix * vec4( rainN, 0.0 ) ).xyz, clamp( puddle + flight * rainPool + length( slope ) * 3.0, 0.0, 1.0 ) * level ) );
    }
  }
`,u=`
  #ifdef RAIN_LEAF
    reflectedLight.indirectSpecular *= 1.0 - 0.85 * rainDamp; // or a wet tuft seen low turns white
  #endif
  if ( rainShine > 0.0 ) {
    vec3 gaze = normalize( rainP - cameraPosition );
    float high = abs( reflect( gaze, rainN ).y );
    #ifdef RAIN_PHONE
      // A phone has no sky map, and what stands in for one mirrored the whole sky at every angle: a grey veil
      // over the stone. Water mirrors little until seen low (Fresnel, 2 % head on).
      float low = 0.02 + 0.98 * pow( 1.0 - clamp( -dot( gaze, rainN ), 0.0, 1.0 ), 5.0 );
      vec3 about = rainHorizon * mix( 0.3, 1.1, smoothstep( 0.08, 0.6, high ) );
      reflectedLight.indirectSpecular = mix( reflectedLight.indirectSpecular, about * low * mix( 0.35, 1.0, min( rainShine * 1.8, 1.0 ) ), min( rainDamp * 4.0, 1.0 ) );
    #else
      reflectedLight.indirectSpecular *= mix( 1.0, mix( 0.16, 0.8, smoothstep( 0.04, 0.45, high ) ), min( rainShine * 2.0, 1.0 ) );
    #endif
  }
`,W=`
  if ( rainShine + rainGround > 0.0 ) {
    vec3 look = normalize( rainP - cameraPosition );
    vec3 back = reflect( look, rainN );
    back.y = abs( back.y );
    float fresnel = 0.02 + 0.98 * pow( 1.0 - clamp( -dot( look, rainN ), 0.0, 1.0 ), 5.0 );
    vec3 seen = vec3( 0.0 );
    seen += rainHorizon * 0.05; // a glint between walls; the sky itself is mirrored by the lights above
    #ifdef RAIN_PHONE
      // The shops' fronts and the lamps, mirrored in wet ground from where they are known to be: no second view.
      // Stretched towards the eye, and broken where the stones and the ripples tip the water.
      // (the waves and breaks are a hand across: finer ones are frost on a small screen)
      float wob = texture2D( rainNoise, rainP.xz * 0.3 + vec2( rainTime * 0.03, rainTime * 0.017 ) ).g - 0.5;
      float broke = 0.45 + 0.9 * smoothstep( 0.36, 0.68, texture2D( rainNoise, rainP.xz * vec2( 0.13, 0.33 ) - rainTime * 0.008 ).g );
      // (off level water: the drops' rings would shatter the picture into glitter; the wobble below breaks it)
      vec3 flatBack = reflect( look, vec3( 0.0, 1.0, 0.0 ) );
      vec2 flat_ = normalize( flatBack.xz + 1e-5 );
      vec3 lit = vec3( 0.0 );
      for ( int i = 0; i < LAMPS_USED; i++ ) {
        vec3 to = rainLampAt[ i ].xyz - rainP;
        float far = max( length( to ), 0.5 );
        vec3 l = to / far;
        float wide = rainLampAt[ i ].w / far;
        float side = flat_.x * l.z - flat_.y * l.x + wob * 0.09, along = abs( flatBack.y ) - l.y + wob * 0.16;
        float lengthwise = 1.0 + along * along / 0.06;
        lit += rainLampGlow[ i ] * ( exp( -side * side / ( wide * wide + 0.0015 ) ) / ( lengthwise * lengthwise ) ) * smoothstep( 0.0, 0.3, dot( flat_, l.xz ) );
      }
      // (the level water's share, not each stone's: that was grain)
      float mirrored = 0.06 + 0.98 * pow( 1.0 - clamp( -look.y, 0.0, 1.0 ), 5.0 );
      outgoingLight += lit * broke * mirrored * rainGround * ( 0.35 + 0.9 * rainStill );
      outgoingLight += seen * fresnel * rainShine;
    #else
    // a lamp in rough water is a streak: narrow from side to side, long from top to bottom
    for ( int i = 0; i < LAMPS_USED; i++ ) {
      vec3 l = normalize( rainLampAt[ i ].xyz - rainP );
      vec2 flat_ = normalize( back.xz + 1e-5 );
      float side = flat_.x * l.z - flat_.y * l.x;
      float along = back.y - l.y;
      float rough = 0.02 + roughnessFactor * 0.25;
      // soft across, and fading along its length with a long tail: no edge anywhere
      float across = side * side / ( rough * rough * 0.5 ), lengthwise = 1.0 + along * along / ( rough * 0.25 );
      seen += rainLampGlow[ i ] * ( exp( -across ) / ( lengthwise * lengthwise ) ) * smoothstep( 0.0, 0.3, dot( flat_, l.xz ) );
    }
    outgoingLight += seen * fresnel * rainShine;
    #endif
  }
`;function w(e,t){if(K(e))return;let n=`#define LAMPS_USED ${t?6:8}
${t?`#define RAIN_PHONE
`:``}${e.alphaTest>0?`#define RAIN_LEAF
`:``}`,r=e.onBeforeCompile,i=e.customProgramCacheKey;e.onBeforeCompile=(t,i)=>{r.call(e,t,i),t.fragmentShader.includes(`rainShine`)||[`#include <lights_physical_fragment>`,`#include <aomap_fragment>`,`#include <opaque_fragment>`].every(e=>t.fragmentShader.includes(e))&&(Object.assign(t.uniforms,{rainNow:j.rain,rainDamp:j.damp,rainPool:j.pool,rainTime:j.time,rainNoise:{value:B},rainHorizon:j.horizon,rainLampAt:j.lampAt,rainLampGlow:j.lampGlow,rainMap:j.map,rainBox:j.box}),t.fragmentShader=t.fragmentShader.replace(`void main() {`,`${n}${V}
void main() {`).replace(`#include <lights_physical_fragment>`,`${H}
#include <lights_physical_fragment>`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
${u}`).replace(`#include <opaque_fragment>`,`${W}
#include <opaque_fragment>`))},e.customProgramCacheKey=()=>(i===E.prototype.customProgramCacheKey?r.toString():i.call(e))+`rain`+n,e.userData.soaked=e.onBeforeCompile,e.needsUpdate=!0}var K=e=>e.userData.soaked===e.onBeforeCompile,q=t(),J={rain:[90,60],damp:[50,240],pool:[170,420]},Y=(e,t,[n,r],i)=>e.value=S.clamp(e.value+(t?i/n:-i/r),0,1);function X(e,t){Y(j.rain,e,J.rain,t),Y(j.damp,j.rain.value>.15,J.damp,t),Y(j.pool,j.rain.value>.5,J.pool,t)}function r({level:e,exposure:t,onSoaked:n}){let{gl:r,scene:E,camera:c}=Z(),l=A.useMemo(()=>function(e){let t=new h(e,e,{minFilter:f,magFilter:f}),n=new s(-22,R/2,R/2,-22,0,64);n.rotation.x=-Math.PI/2;let r=new b(1e9,0,0),i=[],x=new U,E=``;return{update(s,c,l,U){if(U===E&&Math.abs(l.x-r.x)<6&&Math.abs(l.z-r.z)<6&&Math.abs(l.y-r.y)<6)return;E=U,r.copy(l);let d=R/e,f=Math.round(l.x/d)*d,p=Math.round(l.z/d)*d,C=Math.floor(l.y)-32;n.position.set(f,C+64,p),n.updateMatrixWorld(),z.uniforms.base.value=C,c.traverseVisible(e=>{if(!(e.isMesh||e.isPoints||e.isLine))return;let t=e.material;(e.isSkinnedMesh||!e.isMesh||t.transparent||t.visible===!1||t.side===1||e.isBatchedMesh||e.geometry.attributes.skinIndex||e.name===`cable`||e.name===`rain`)&&i.push(e)});for(let e of i)e.visible=!1;let h={target:s.getRenderTarget(),material:c.overrideMaterial,background:c.background,auto:s.shadowMap.autoUpdate,alpha:s.getClearAlpha()};s.getClearColor(x);let g=x.clone();c.overrideMaterial=z,c.background=null,s.shadowMap.autoUpdate=!1,s.setRenderTarget(t),s.setClearColor(0,1),s.clear(),s.render(c,n),s.setRenderTarget(h.target),s.setClearColor(g,h.alpha),c.overrideMaterial=h.material,c.background=h.background,s.shadowMap.autoUpdate=h.auto;for(let e of i)e.visible=!0;i.length=0,j.map.value=t.texture,j.box.value.set(f-R/2,p-R/2,R,C)},dispose(){t.dispose(),j.map.value=null}}}(D?384:768),[]),d=A.useMemo(()=>function(e,t){let n=t?5:1,r=[{box:10,tall:8,share:.55,width:t?.004:.006,alpha:t?.6:.5},{box:34,tall:16,share:.45,width:t?.014:.022,alpha:t?.36:.22}].map(t=>{let r=Math.round(e*2*t.share*n),i=new C(P(r),F(`uniform float box, tall, wide;
        void main() {
          vec3 wind = vec3( 0.24, -1.0, 0.1 ); // the wind leans it
          float fall = rainTime * ${N.toFixed(1)} * ( 0.85 + 0.3 * seed.y );
          vec3 corner = cameraPosition - vec3( box, tall, box ) * 0.5;
          vec3 p = seed.xzy * vec3( box, tall, box ) + wind * fall;
          p = corner + mod( p - corner, vec3( box, tall, box ) );
          vShow = step( rainTop( p.xz ), p.y );
          vec3 along = normalize( wind );
          vec3 side = normalize( cross( along, p - cameraPosition ) );
          p += side * position.x * max( wide, distance( p, cameraPosition ) * 0.0015 ) - along * position.y * ( 0.14 + 0.14 * seed.x );
          vUv = vec2( position.x + 0.5, position.y );
          // none across the lens
          vShow *= smoothstep( 0.5, 1.5, distance( p, cameraPosition ) );
          gl_Position = projectionMatrix * viewMatrix * vec4( p, 1.0 );
        }`,`float a = vShow * sin( 3.1416 * vUv.x ) * sin( 3.1416 * vUv.y ) * alpha;
        if ( a < 0.004 ) discard;
        gl_FragColor = vec4( tint, a );`,{box:{value:t.box},tall:{value:t.tall},wide:{value:t.width},tint:I,alpha:{value:t.alpha}}));return i.material.fragmentShader=`uniform float alpha;
`+i.material.fragmentShader,{mesh:i,n:r}}),i=Math.round(e*.7*(t?2:1)),x=new C(P(i),F(`void main() {
        float life = rainTime * 3.2 + seed.z;
        float turn = floor( life ), age = fract( life );
        vec2 r = fract( seed.xy + turn * vec2( 0.618, 0.414 ) );
        vec3 ahead = cameraPosition - vec3( viewMatrix[0][2], 0.0, viewMatrix[2][2] ) * 6.0;
        vec3 p = vec3( ahead.x + ( r.x - 0.5 ) * 16.0, 0.0, ahead.z + ( r.y - 0.5 ) * 16.0 );
        p.y = rainTop( p.xz ) + 0.005;
        vShow = step( -1000.0, p.y ) * step( p.y, cameraPosition.y + 3.0 ) * ( 1.0 - age );
        vec3 side = normalize( vec3( viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0] ) );
        float size = 0.04 + 0.07 * age;
        p += side * position.x * size + vec3( 0.0, position.y * size * 0.5, 0.0 );
        vUv = vec2( position.x * 2.0, position.y );
        gl_Position = projectionMatrix * viewMatrix * vec4( p, 1.0 );
      }`,`float ring = smoothstep( 0.35, 0.0, abs( length( vec2( vUv.x, ( vUv.y - 0.1 ) * 1.6 ) ) - 0.7 ) );
      float beads = step( 0.45, fract( vUv.x * 3.7 + vUv.y * 2.3 ) );
      float a = ring * beads * vShow * 0.55;
      if ( a < 0.01 ) discard;
      gl_FragColor = vec4( tint, a );`,{tint:L})),E=Math.round(e*.8),s=new C(P(E),F(`uniform float edges;
      void main() {
        // a spot near the eye; from there, step along one way until the roof under it ends
        vec3 ahead = cameraPosition - vec3( viewMatrix[0][2], 0.0, viewMatrix[2][2] ) * 5.0;
        vec2 cell = floor( ahead.xz / 14.0 + 0.5 - seed.xy ) + seed.xy;
        vec2 at = cell * 14.0;
        float way = floor( seed.z * 4.0 );
        vec2 d = way < 1.0 ? vec2( 1, 0 ) : way < 2.0 ? vec2( -1, 0 ) : way < 3.0 ? vec2( 0, 1 ) : vec2( 0, -1 );
        float roof = rainTop( at ), under = -1e4;
        vec2 edge = at;
        for ( int i = 1; i <= 8; i++ ) {
          vec2 q = at + d * 0.22 * float( i );
          float h = rainTop( q );
          if ( roof - h > 1.2 ) { under = h; edge = q - d * 0.2; break; }
          roof = h;
        }
        float fall = roof - under;
        float t = fract( rainTime * ( 0.7 + 0.5 * seed.x ) + seed.z * 7.0 );
        float secs = t * sqrt( 2.0 * fall / 9.8 );
        float y = roof - 4.9 * secs * secs;
        float len = clamp( 9.8 * secs * 0.02, 0.03, 0.16 );
        vec3 p = vec3( edge.x, y, edge.y );
        vShow = step( -1000.0, under ) * step( fall, 12.0 ) * edges;
        vec3 side = normalize( cross( vec3( 0, 1, 0 ), p - cameraPosition ) );
        p += side * position.x * 0.012 + vec3( 0.0, position.y * len, 0.0 );
        vUv = vec2( position.x + 0.5, position.y );
        gl_Position = projectionMatrix * viewMatrix * vec4( p, 1.0 );
      }`,`float a = vShow * sin( 3.1416 * vUv.x ) * 0.7;
      if ( a < 0.01 ) discard;
      gl_FragColor = vec4( tint, a );`,{tint:I,edges:{value:0}})),c=new y().add(...r.map(e=>e.mesh),x,s);return c.name=`rain`,c.traverse(e=>(e.frustumCulled=!1,e.name=`rain`)),{group:c,update(e,t){for(let t of r)t.mesh.geometry.instanceCount=Math.round(t.n*e),t.mesh.visible=e>.01;x.geometry.instanceCount=Math.round(i*e),x.visible=e>.01,s.visible=t>.05,s.material.uniforms.edges.value=t},dispose(){for(let e of c.children)e.geometry.dispose(),e.material.dispose()}}}(e.drops,D),[e.drops]),p=A.useRef({look:0,meshes:``,corners:0,queue:[],lamps:[],fronts:[]});return A.useEffect(()=>()=>l.dispose(),[l]),A.useEffect(()=>()=>d.dispose(),[d]),A.useEffect(()=>{window.leiRain=(e=+(k.get().weather===`rain`))=>(j.rain.value=j.damp.value=j.pool.value=e,{rain:e,waiting:p.current.queue.length,box:j.box.value.toArray()}),window.leiRainPass=e=>{let t=k.get().weather===`rain`;for(let n=0;n<e;n+=.5)X(t,Math.min(.5,e-n));return{rain:j.rain.value,damp:j.damp.value,pool:j.pool.value}}},[]),i((e,i)=>{let s=p.current,U=k.get().weather===`rain`;m.shown||(j.rain.value=j.damp.value=j.pool.value=+!!U),X(U,Math.min(i,.1)),j.time.value=(j.time.value+i)%3600;let f=Math.max(j.rain.value,j.pool.value*j.damp.value);if(G.setRain(j.rain.value>.02,j.rain.value,Math.max(j.rain.value,j.pool.value*j.damp.value*.6)),d.update(j.rain.value,f),j.damp.value+j.pool.value+j.rain.value!==0){if(s.look-=i,s.look<=0){s.look=.5;let e=0;E.traverse(t=>{if(!t.isMesh||t.isSkinnedMesh||t.geometry.attributes.skinIndex)return;let n=!t.isBatchedMesh&&!t.isInstancedMesh;for(let r of[t.material].flat())r.transparent||(n&&(e+=t.geometry.index?.count??t.geometry.attributes.position?.count??0),r.isMeshStandardMaterial&&!K(r)&&!s.queue.includes(r)&&s.queue.push(r))}),s.meshes=`${Math.round(e/3e4)}`,s.corners=e,c.getWorldDirection(Q).multiplyScalar(6).add(c.position);let t=e=>o(e)/(9+Q.distanceToSquared($.set(...e.at)));s.lamps=!D&&x.night>0?[...T].filter(e=>e.kind!==`tv`).sort((e,n)=>t(n)-t(e)).slice(0,8):[];let n=e=>e.candela/(9+Q.distanceToSquared($.set(e.x,e.y,e.z)));s.fronts=D&&x.night>0?O().sort((e,t)=>n(t)-n(e)).slice(0,6):[]}do{let e=s.queue.shift();if(!e)break;w(e,D)}while(!m.shown);if(l.update(r,E,c.position,s.meshes),s.look>0&&s.corners>1e5&&!s.queue.length&&n(),D)for(let e=0;e<8;e++){let n=s.fronts[e];if(!n)j.lampGlow.value[e].setRGB(0,0,0);else{let r=!!n.wrap;j.lampAt.value[e].set(n.x,r?n.y-.6:n.y,n.z,r?.7:.12),j.lampGlow.value[e].setRGB(...n.colour).multiply(te).multiplyScalar(x.night*(r?1.1:Math.min(6,n.candela*t.current*1.8)))}}else for(let e=0;e<8;e++){let n=s.lamps[e];n?(j.lampAt.value[e].set(n.at[0],n.at[1],n.at[2],0),j.lampGlow.value[e].setRGB(...ee(n.kelvin)).multiplyScalar(x.night*Math.min(9,o(n)*t.current*1.8))):j.lampGlow.value[e].setRGB(0,0,0)}j.zenith.value.copy(x.sky).multiplyScalar(1/Math.PI),j.horizon.value.copy(j.zenith.value).multiplyScalar(.45),I.value.copy(j.zenith.value).multiplyScalar(.8).addScalar(.09*x.night),L.value.copy(I.value).multiplyScalar(D?.45:1)}}),q.jsx(`primitive`,{object:d.group})}var Q=new b,$=new b,te=new U(1.1,.95,.75);export{r as default};