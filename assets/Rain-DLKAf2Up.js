import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{c,p}from"./events-e51d7528.esm-DBl79KTJ.js";import{$n as ee,Dr as i,Lt as a,Rn as T,U as s,Wi as b,_r as l,an as u,ar as d,do as f,ft as S,in as A,io as E,qt as g,ro as _,ta as v,tr as y}from"./three.core-lnTAXZ0T.js";import{Au as t,m,t as n}from"./index-Cb0VaDqz.js";import{w}from"./engine-DpkYXjtX.js";import{n as C,o}from"./lamps-RgR6eb5E.js";import{h,i as D}from"./flatBoxes-D-rX_EXI.js";import{t as O}from"./light-CZU6gW1K.js";import{c as k,x}from"./sky-kBO6lQsu.js";var j=e(t(),1),M={rain:{value:0},damp:{value:0},pool:{value:0},time:{value:0},map:{value:null},box:{value:new E(0,0,1,0)},zenith:{value:new s},horizon:{value:new s},lampAt:{value:Array.from({length:8},()=>new E)},lampGlow:{value:Array.from({length:8},()=>new s(0,0,0))}},N=`
  uniform highp sampler2D rainMap;
  uniform vec4 rainBox;
  // the height of the highest thing over p, or far below where the map does not reach
  float rainTop( vec2 p ) {
    vec2 uv = ( p - rainBox.xy ) / rainBox.z;
    if ( any( lessThan( uv, vec2( 0.0 ) ) ) || any( greaterThan( uv, vec2( 1.0 ) ) ) ) return -1e4;
    vec2 h = texture( rainMap, vec2( uv.x, 1.0 - uv.y ) ).rg;
    return rainBox.w + ( h.r + h.g / 255.0 ) * ${64 .toFixed(1)};
  }
`,P=6.5;function F(e){let t=new u;t.setAttribute(`position`,new a([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),t.setIndex([0,1,2,0,2,3]);let n=new Float32Array(e*3);for(let t=0;t<e;t++)for(let e=0;e<3;e++)n[t*3+e]=Math.abs(Math.sin((t+1)*[12.9898,78.233,37.719][e])*43758.5453)%1;return t.setAttribute(`seed`,new A(n,3)),t.instanceCount=e,t}var I=(e,t,n)=>new v({transparent:!0,depthWrite:!1,side:2,uniforms:{rainTime:M.time,rainMap:M.map,rainBox:M.box,...n},vertexShader:`attribute vec3 seed; uniform float rainTime; varying vec2 vUv; varying float vShow;
${N}
${e}`,fragmentShader:`uniform vec3 tint; varying vec2 vUv; varying float vShow;
void main() {
${t}
#include <colorspace_fragment>
}`}),L={value:new s(.5,.55,.6)},R={value:new s(.5,.55,.6)},z=44,B=new v({side:2,uniforms:{base:{value:0}},vertexShader:`varying float h; void main() {
    vec4 p = vec4( position, 1.0 );
    #ifdef USE_INSTANCING
      p = instanceMatrix * p;
    #endif
    vec4 w = modelMatrix * p;
    h = w.y;
    gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float base; varying float h; void main() {
    float v = clamp( ( h - base ) / ${64 .toFixed(1)}, 0.0, 0.999 ) * 255.0;
    gl_FragColor = vec4( floor( v ) / 255.0, fract( v ), 0.0, 1.0 ); }`}),V=(()=>{let e=new Uint8Array(65536),t=(e,t)=>Math.abs(Math.sin(e*127.1+t*311.7)*43758.5453)%1;for(let n=0;n<2;n++){let r=n?32:8;for(let i=0;i<128;i++)for(let a=0;a<128;a++){let T=a/128*r,s=i/128*r,b=Math.floor(T),l=Math.floor(s),u=e=>e*e*(3-2*e),d=(e,i)=>t(e%r+n*17,i%r),f=y.lerp(y.lerp(d(b,l),d(b+1,l),u(T-b)),y.lerp(d(b,l+1),d(b+1,l+1),u(T-b)),u(s-l));e[(i*128+a)*4+n]=f*255}}let n=new S(e,128,128);return n.wrapS=n.wrapT=b,n.magFilter=n.minFilter=T,n.needsUpdate=!0,n})(),H=`
  uniform float rainNow, rainDamp, rainPool, rainTime;
  uniform sampler2D rainNoise;
  uniform vec3 rainHorizon;
  uniform vec4 rainLampAt[ 8 ];
  uniform vec3 rainLampGlow[ 8 ];
  ${N}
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
`,U=`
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
`,W=`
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
`,G=`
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
`;function K(e,t){if(q(e))return;let n=`#define LAMPS_USED ${t?6:8}
${t?`#define RAIN_PHONE
`:``}${e.alphaTest>0?`#define RAIN_LEAF
`:``}`,r=e.onBeforeCompile,i=e.customProgramCacheKey;e.onBeforeCompile=(t,i)=>{r.call(e,t,i),t.fragmentShader.includes(`rainShine`)||[`#include <lights_physical_fragment>`,`#include <aomap_fragment>`,`#include <opaque_fragment>`].every(e=>t.fragmentShader.includes(e))&&(Object.assign(t.uniforms,{rainNow:M.rain,rainDamp:M.damp,rainPool:M.pool,rainTime:M.time,rainNoise:{value:V},rainHorizon:M.horizon,rainLampAt:M.lampAt,rainLampGlow:M.lampGlow,rainMap:M.map,rainBox:M.box}),t.fragmentShader=t.fragmentShader.replace(`void main() {`,`${n}${H}
void main() {`).replace(`#include <lights_physical_fragment>`,`${U}
#include <lights_physical_fragment>`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
${W}`).replace(`#include <opaque_fragment>`,`${G}
#include <opaque_fragment>`))},e.customProgramCacheKey=()=>(i===ee.prototype.customProgramCacheKey?r.toString():i.call(e))+`rain`+n,e.userData.soaked=e.onBeforeCompile,e.needsUpdate=!0}var q=e=>e.userData.soaked===e.onBeforeCompile,J=n(),Y={rain:[90,60],damp:[50,240],pool:[170,420]},X=(e,t,[n,r],i)=>e.value=y.clamp(e.value+(t?i/n:-i/r),0,1);function Z(e,t){X(M.rain,e,Y.rain,t),X(M.damp,M.rain.value>.15,Y.damp,t),X(M.pool,M.rain.value>.5,Y.pool,t)}function r({level:e,exposure:t,onSoaked:n}){let{gl:r,scene:a,camera:T}=p(),b=j.useMemo(()=>function(e){let t=new f(e,e,{minFilter:l,magFilter:l}),n=new i(-22,z/2,z/2,-22,0,64);n.rotation.x=-Math.PI/2;let r=new _(1e9,0,0),a=[],T=new s,b=``;return{update(i,s,l,u){if(u===b&&Math.abs(l.x-r.x)<6&&Math.abs(l.z-r.z)<6&&Math.abs(l.y-r.y)<6)return;b=u,r.copy(l);let d=z/e,f=Math.round(l.x/d)*d,S=Math.round(l.z/d)*d,A=Math.floor(l.y)-32;n.position.set(f,A+64,S),n.updateMatrixWorld(),B.uniforms.base.value=A,s.traverseVisible(e=>{if(!(e.isMesh||e.isPoints||e.isLine))return;let t=e.material;(e.isSkinnedMesh||!e.isMesh||t.transparent||t.visible===!1||t.side===1||e.isBatchedMesh||e.geometry.attributes.skinIndex||e.name===`cable`||e.name===`rain`)&&a.push(e)});for(let e of a)e.visible=!1;let E={target:i.getRenderTarget(),material:s.overrideMaterial,background:s.background,auto:i.shadowMap.autoUpdate,alpha:i.getClearAlpha()};i.getClearColor(T);let g=T.clone();s.overrideMaterial=B,s.background=null,i.shadowMap.autoUpdate=!1,i.setRenderTarget(t),i.setClearColor(0,1),i.clear(),i.render(s,n),i.setRenderTarget(E.target),i.setClearColor(g,E.alpha),s.overrideMaterial=E.material,s.background=E.background,i.shadowMap.autoUpdate=E.auto;for(let e of a)e.visible=!0;a.length=0,M.map.value=t.texture,M.box.value.set(f-z/2,S-z/2,z,A)},dispose(){t.dispose(),M.map.value=null}}}(D?384:768),[]),u=j.useMemo(()=>function(e,t){let n=t?5:1,r=[{box:10,tall:8,share:.55,width:t?.004:.006,alpha:t?.6:.5},{box:34,tall:16,share:.45,width:t?.014:.022,alpha:t?.36:.22}].map(t=>{let r=Math.round(e*2*t.share*n),i=new d(F(r),I(`uniform float box, tall, wide;
        void main() {
          vec3 wind = vec3( 0.24, -1.0, 0.1 ); // the wind leans it
          float fall = rainTime * ${P.toFixed(1)} * ( 0.85 + 0.3 * seed.y );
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
        gl_FragColor = vec4( tint, a );`,{box:{value:t.box},tall:{value:t.tall},wide:{value:t.width},tint:L,alpha:{value:t.alpha}}));return i.material.fragmentShader=`uniform float alpha;
`+i.material.fragmentShader,{mesh:i,n:r}}),i=Math.round(e*.7*(t?2:1)),a=new d(F(i),I(`void main() {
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
      gl_FragColor = vec4( tint, a );`,{tint:R})),T=Math.round(e*.8),s=new d(F(T),I(`uniform float edges;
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
      gl_FragColor = vec4( tint, a );`,{tint:L,edges:{value:0}})),b=new g().add(...r.map(e=>e.mesh),a,s);return b.name=`rain`,b.traverse(e=>(e.frustumCulled=!1,e.name=`rain`)),{group:b,update(e,t){for(let t of r)t.mesh.geometry.instanceCount=Math.round(t.n*e),t.mesh.visible=e>.01;a.geometry.instanceCount=Math.round(i*e),a.visible=e>.01,s.visible=t>.05,s.material.uniforms.edges.value=t},dispose(){for(let e of b.children)e.geometry.dispose(),e.material.dispose()}}}(e.drops,D),[e.drops]),S=j.useRef({look:0,meshes:``,corners:0,queue:[],lamps:[],fronts:[]});return j.useEffect(()=>()=>b.dispose(),[b]),j.useEffect(()=>()=>u.dispose(),[u]),j.useEffect(()=>{window.leiRain=(e=+(O.get().weather===`rain`))=>(M.rain.value=M.damp.value=M.pool.value=e,{rain:e,waiting:S.current.queue.length,box:M.box.value.toArray()}),window.leiRainPass=e=>{let t=O.get().weather===`rain`;for(let n=0;n<e;n+=.5)Z(t,Math.min(.5,e-n));return{rain:M.rain.value,damp:M.damp.value,pool:M.pool.value}}},[]),c((e,i)=>{let s=S.current,l=O.get().weather===`rain`;m.shown||(M.rain.value=M.damp.value=M.pool.value=+!!l),Z(l,Math.min(i,.1)),M.time.value=(M.time.value+i)%3600;let d=Math.max(M.rain.value,M.pool.value*M.damp.value);if(w.setRain(M.rain.value>.02,M.rain.value,Math.max(M.rain.value,M.pool.value*M.damp.value*.6)),u.update(M.rain.value,d),M.damp.value+M.pool.value+M.rain.value!==0){if(s.look-=i,s.look<=0){s.look=.5;let e=0;a.traverse(t=>{if(!t.isMesh||t.isSkinnedMesh||t.geometry.attributes.skinIndex)return;let n=!t.isBatchedMesh&&!t.isInstancedMesh;for(let r of[t.material].flat())r.transparent||(n&&(e+=t.geometry.index?.count??t.geometry.attributes.position?.count??0),r.isMeshStandardMaterial&&!q(r)&&!s.queue.includes(r)&&s.queue.push(r))}),s.meshes=`${Math.round(e/3e4)}`,s.corners=e,T.getWorldDirection(Q).multiplyScalar(6).add(T.position);let t=e=>o(e)/(9+Q.distanceToSquared($.set(...e.at)));s.lamps=!D&&x.night>0?[...C].filter(e=>e.kind!==`tv`).sort((e,n)=>t(n)-t(e)).slice(0,8):[];let n=e=>e.candela/(9+Q.distanceToSquared($.set(e.x,e.y,e.z)));s.fronts=D&&x.night>0?h().sort((e,t)=>n(t)-n(e)).slice(0,6):[]}do{let e=s.queue.shift();if(!e)break;K(e,D)}while(!m.shown);if(b.update(r,a,T.position,s.meshes),s.look>0&&s.corners>1e5&&!s.queue.length&&n(),D)for(let e=0;e<8;e++){let n=s.fronts[e];if(!n)M.lampGlow.value[e].setRGB(0,0,0);else{let r=!!n.wrap;M.lampAt.value[e].set(n.x,r?n.y-.6:n.y,n.z,r?.7:.12),M.lampGlow.value[e].setRGB(...n.colour).multiply(te).multiplyScalar(x.night*(r?1.1:Math.min(6,n.candela*t.current*1.8)))}}else for(let e=0;e<8;e++){let n=s.lamps[e];n?(M.lampAt.value[e].set(n.at[0],n.at[1],n.at[2],0),M.lampGlow.value[e].setRGB(...k(n.kelvin)).multiplyScalar(x.night*Math.min(9,o(n)*t.current*1.8))):M.lampGlow.value[e].setRGB(0,0,0)}M.zenith.value.copy(x.sky).multiplyScalar(1/Math.PI),M.horizon.value.copy(M.zenith.value).multiplyScalar(.45),L.value.copy(M.zenith.value).multiplyScalar(.8).addScalar(.09*x.night),R.value.copy(L.value).multiplyScalar(D?.45:1)}}),J.jsx(`primitive`,{object:u.group})}var Q=new _,$=new _,te=new s(1.1,.95,.75);export{r as default};