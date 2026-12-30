const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Rain-DLKAf2Up.js","./rolldown-runtime-BLXQ4ufn.js","./events-e51d7528.esm-DBl79KTJ.js","./index-Cb0VaDqz.js","./index-KwwuBqF7.css","./three.core-lnTAXZ0T.js","./engine-DpkYXjtX.js","./lamps-RgR6eb5E.js","./flatBoxes-D-rX_EXI.js","./sky-kBO6lQsu.js","./hill-DzX24gVY.js","./light-CZU6gW1K.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Au as t,f as o,ku as n,m as i,r as a,t as r}from"./index-Cb0VaDqz.js";import{$ as s,Bt as c,Dr as l,E as u,Fr as d,Hn as f,Ir as p,L,Li as h,Lt as g,Mo as _,O as v,Qi as y,Rn as b,U as x,Wi as S,Wr as C,Yt as ee,ar as w,ct as T,do as E,ea as te,ft as D,io as O,ir as ne,j as re,ja as ie,jr as k,mr as ae,mt as oe,or as A,pa as j,qa as se,qt as M,ro as N,sn as ce,ta as P,tr as F,zi as I}from"./three.core-lnTAXZ0T.js";import{_ as le,a as ue,b as de,c as et,f as tt,i as nt,l as rt,m as it,n as at,o as ot,p as st,r as ct,s as lt,t as ut,u as B,v as dt,y as en}from"./events-e51d7528.esm-DBl79KTJ.js";import{_ as R,a as tn,b as nn,c as z,d as rn,h as an,i as on,l as sn,m,o as cn,p as ln,r as V,s as un,t as dn,u as er,v as tr,x as H,y as nr}from"./sky-kBO6lQsu.js";import"./hill-DzX24gVY.js";import{_ as rr,a as ir,b as ar,c as or,d as sr,f as cr,i as U,l as W,m as lr,n as ur,o as dr,p as ei,r as ti,t as ni,u as ri,v as ii,x as ai,y as oi}from"./flatBoxes-D-rX_EXI.js";import{a as G,i as si,n as K,o as q,r as ci}from"./lamps-RgR6eb5E.js";import{t as J}from"./light-CZU6gW1K.js";var Y=e(t(),1),X=e(t());function li(e,t){let n;return(...r)=>{window.clearTimeout(n),n=window.setTimeout(()=>e(...r),t)}}function ui({debounce:e,scroll:t,polyfill:n,offsetSize:r}={debounce:0,scroll:!1,offsetSize:!1}){let i=n||(typeof window>`u`?class{}:window.ResizeObserver);if(!i)throw Error(`This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills`);let[a,o]=Y.useState({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),s=Y.useRef({element:null,scrollContainers:null,resizeObserver:null,lastBounds:a,orientationHandler:null}),c=e?typeof e==`number`?e:e.scroll:null,l=e?typeof e==`number`?e:e.resize:null,u=Y.useRef(!1);Y.useEffect(()=>(u.current=!0,()=>void(u.current=!1)));let[d,f,p]=Y.useMemo(()=>{let e=()=>{if(!s.current.element)return;let{left:e,top:t,width:n,height:i,bottom:a,right:c,x:l,y:d}=s.current.element.getBoundingClientRect(),f={left:e,top:t,width:n,height:i,bottom:a,right:c,x:l,y:d};s.current.element instanceof HTMLElement&&r&&(f.height=s.current.element.offsetHeight,f.width=s.current.element.offsetWidth),Object.freeze(f),u.current&&!ta(s.current.lastBounds,f)&&o(s.current.lastBounds=f)};return[e,l?li(e,l):e,c?li(e,c):e]},[o,r,c,l]);function L(){s.current.scrollContainers&&(s.current.scrollContainers.forEach(e=>e.removeEventListener(`scroll`,p,!0)),s.current.scrollContainers=null),s.current.resizeObserver&&(s.current.resizeObserver.disconnect(),s.current.resizeObserver=null),s.current.orientationHandler&&(`orientation`in screen&&`removeEventListener`in screen.orientation?screen.orientation.removeEventListener(`change`,s.current.orientationHandler):`onorientationchange`in window&&window.removeEventListener(`orientationchange`,s.current.orientationHandler))}function h(){s.current.element&&(s.current.resizeObserver=new i(p),s.current.resizeObserver.observe(s.current.element),t&&s.current.scrollContainers&&s.current.scrollContainers.forEach(e=>e.addEventListener(`scroll`,p,{capture:!0,passive:!0})),s.current.orientationHandler=()=>{p()},`orientation`in screen&&`addEventListener`in screen.orientation?screen.orientation.addEventListener(`change`,s.current.orientationHandler):`onorientationchange`in window&&window.addEventListener(`orientationchange`,s.current.orientationHandler))}return function(e,t){Y.useEffect(()=>{if(t){let t=e;return window.addEventListener(`scroll`,t,{capture:!0,passive:!0}),()=>void window.removeEventListener(`scroll`,t,!0)}},[e,t])}(p,!!t),function(e){Y.useEffect(()=>{let t=e;return window.addEventListener(`resize`,t),()=>void window.removeEventListener(`resize`,t)},[e])}(f),Y.useEffect(()=>{L(),h()},[t,p,f]),Y.useEffect(()=>L,[]),[e=>{!e||e===s.current.element||(L(),s.current.element=e,s.current.scrollContainers=di(e),h())},a,d]}function di(e){let t=[];if(!e||e===document.body)return t;let{overflow:n,overflowX:r,overflowY:i}=window.getComputedStyle(e);return[n,r,i].some(e=>e===`auto`||e===`scroll`)&&t.push(e),[...t,...di(e.parentElement)]}var ea=[`x`,`y`,`top`,`bottom`,`left`,`right`,`width`,`height`],ta=(e,t)=>ea.every(n=>e[n]===t[n]),Z=r();n();function na({ref:e,children:t,fallback:n,resize:r,style:i,gl:a,events:o=ct,eventSource:s,eventPrefix:c,shadows:l,linear:u,flat:d,legacy:f,orthographic:p,frameloop:L,dpr:h,performance:g,raycaster:_,camera:v,scene:y,onPointerMissed:b,onCreated:x,...S}){X.useMemo(()=>ue(de),[]);let C=lt(),[ee,w]=ui({scroll:!0,debounce:{scroll:50,resize:0},...r}),T=X.useRef(null),E=X.useRef(null);X.useImperativeHandle(e,()=>T.current);let te=tt(b),D=X.useCallback(e=>te.current==null?void 0:te.current(e),[te]),[O,ne]=X.useState(!1),[re,ie]=X.useState(!1);if(O)throw O;if(re)throw re;let k=X.useRef(null),[ae,oe]=rt(),A=X.useRef(null),j=()=>s?ot(s)?s.current:s:E.current;return X.useInsertionEffect(()=>()=>{let e=k.current;k.current=null,e?.unmount()},[]),B(()=>{let e=T.current;w.width>0&&w.height>0&&e&&(k.current||=nt(e),k.current.configure({gl:a,scene:y,events:o,shadows:l,linear:u,flat:d,legacy:f,orthographic:p,frameloop:L,dpr:h,performance:g,raycaster:_,camera:v,size:w,onPointerMissed:D,onCreated:e=>{A.current=e,e.events.connect==null||e.events.connect(j()??E.current),c&&e.setEvents({compute:(e,t)=>{let n=e[c+`X`],r=e[c+`Y`];t.pointer.set(n/t.size.width*2-1,-(r/t.size.height)*2+1),t.raycaster.setFromCamera(t.pointer,t.camera)}}),x?.(e)}}).catch(ie),k.current.ready.status===`fulfilled`?k.current.render(Z.jsx(C,{children:Z.jsx(at,{set:ie,children:Z.jsx(X.Suspense,{fallback:Z.jsx(ut,{set:ne}),children:t??null})})})):k.current.ready.status===`pending`&&oe(k.current.ready))}),X.useEffect(()=>{let e=A.current?.get(),t=j();e&&t&&e.events.connected!==t&&(e.events.connect==null||e.events.connect(t))}),X.useEffect(()=>{let e=T.current;return()=>{var t;e.isConnected||(t=k.current)==null||t.unmount()}},[]),Z.jsxs(`div`,{ref:E,style:{position:`relative`,width:`100%`,height:`100%`,overflow:`hidden`,pointerEvents:s?`none`:`auto`,...i},...S,children:[Z.jsx(`div`,{ref:ee,style:{width:`100%`,height:`100%`},children:Z.jsx(`canvas`,{ref:T,style:{display:`block`},children:n})}),ae]})}function ra(e){return Z.jsx(it,{children:Z.jsx(na,{...e})})}var ia=[{shadows:!0,shadowExtent:18,sky:256,env:!0,contact:!0,spots:2,points:4,lampShadow:512,halos:!0,drops:1500},{shadows:!0,shadowExtent:18,sky:128,env:!0,contact:!0,spots:1,points:2,lampShadow:256,halos:!0,drops:700},{shadows:!1,shadowExtent:18,sky:0,env:!1,contact:!0,spots:0,points:1,lampShadow:0,halos:!1,drops:300}],aa=[{shadows:!0,shadowExtent:10,sky:128,env:!1,contact:!0,spots:0,points:2,lampShadow:0,halos:!0,drops:300},{shadows:!0,shadowExtent:10,sky:64,env:!1,contact:!0,spots:0,points:1,lampShadow:0,halos:!1,drops:200},{shadows:!1,shadowExtent:10,sky:0,env:!1,contact:!0,spots:0,points:1,lampShadow:0,halos:!0,drops:200}],oa=matchMedia(`(pointer: coarse)`).matches,sa=oa?1/30:1/60;function ca({setStep:e}){let t=Y.useRef({wait:an,time:0,frames:[],judge:null});return et((n,r)=>{let i=t.current;if(!i.judge){let e=m();i.judge=nr(e?.step??ua(),e?.floor??0)}if(r<=0||r>1)return;if(i.wait>0)return void(i.wait-=r);if(i.time+=r,i.frames.push(r),i.time<1)return;let a=i.judge.step,o=R(i.judge,i.frames,sa);i.time=0,i.frames=[],ln(o,i.judge.floor),o!==a&&(i.wait=an,e(o,i.judge.badly))}),null}var la=()=>m()?.step??ua();function ua(){let e=document.createElement(`canvas`).getContext(`webgl2`),t=e?.getExtension(`WEBGL_debug_renderer_info`),n=String(t&&e.getParameter(t.UNMASKED_RENDERER_WEBGL)||``);return e?.getExtension(`WEBGL_lose_context`)?.loseContext(),tr({phone:oa,gpu:n,memory:navigator.deviceMemory})}function da({paused:e,shadows:t}){let{gl:n,scene:r,camera:i,size:a,viewport:o}=st();return Y.useEffect(()=>{if(!e)return;let t=requestAnimationFrame(()=>n.render(r,i));return()=>cancelAnimationFrame(t)},[e,t,n,r,i,a,o.dpr]),null}function eo(){let{gl:e,scene:t,camera:n}=st();return Y.useEffect(()=>{window.leiScene={gl:e,scene:t,camera:n},window.leiPicture={get sharpness(){return e.getPixelRatio()},get shadows(){return!!t.getObjectsByProperty(`castShadow`,!0).find(e=>`isDirectionalLight`in e)},get cameraHeight(){return n.position.y}}},[e,t,n]),null}var to=[0,.08,.2,.45,.9],no=(e,t)=>(.5-.5*e/Math.hypot(e,t))*(1-e/to[to.length-1]);function ro(e){return e.isMesh&&!e.isInstancedMesh&&e.geometry.type===`BoxGeometry`&&e.name!==`edge`&&e.name!==`lens`&&(e.receiveShadow||function(e){let t=e.parent;for(let e=0;t&&e<5;e++,t=t.parent)if(t.name===`level`)return!0;return!1}(e))}function io(e){let t=[];return e.updateMatrixWorld(),e.traverse(e=>{ro(e)&&Math.abs(e.quaternion.x)<.01&&Math.abs(e.parent?.quaternion.x??0)<.01&&t.push(new u().setFromObject(e))}),t}var ao=512,oo=new O,so=class e extends w{constructor(){let t=e.SkyShader,n=new P({name:t.name,uniforms:se.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new v(1,1,1),n),function(e,t){let n=e.value;Object.defineProperty(e,"value",{get:()=>n,set:e=>{_(t),n=e}})}(n.uniforms.turbidity,`Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.`),this.isSky=!0,this._noiseTarget=new E(ao,ao,{type:ee,format:I,depthBuffer:!1,generateMipmaps:!0,minFilter:f,magFilter:b,wrapS:S,wrapT:S});let r=new re;r.setAttribute(`position`,new g([-1,3,0,-1,-1,0,3,-1,0],3)),r.setAttribute(`uv`,new g([0,2,0,0,2,0],2)),this._noiseMesh=new w(r,new P({name:co.name,vertexShader:co.vertexShader,fragmentShader:co.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let i=new l(-1,1,1,-1,0,1),a=this._noiseTarget,o=this._noiseMesh,s=!0;n.uniforms.noiseMap.value=a.texture,n.onBeforeRender=function(e,t,r){s===!0&&(s=!1,function(e,t){let n=e.getRenderTarget(),r=e.getActiveCubeFace(),s=e.getActiveMipmapLevel(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(a),e.render(o,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(n,r,s);let u=t.viewport;u!==void 0&&e.state.viewport(u)}(e,r)),e.getCurrentViewport(oo),n.uniforms.pixelAngle.value=2/(r.projectionMatrix.elements[5]*oo.w),n.uniforms.cameraDirection.value.setFromMatrixColumn(r.matrixWorld,2).negate()}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},co={name:`SkyNoiseShader`,vertexShader:`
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

		}`};so.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new x(.451084,.681483,1)},mieAlbedo:{value:new x(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new x(.3125,1,.04375)},sunPosition:{value:new N},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new N(0,0,-1)}},vertexShader:`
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

		const float NOISE_SIZE = ${ao}.0;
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

		}`};var lo=new P({side:1,depthWrite:!1,depthTest:!1,transparent:!0,uniforms:{sunDir:{value:new N(0,1,0)},haze:{value:1},cover:{value:1}},vertexShader:`varying vec3 v; void main() { v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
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
    }`}),uo=.22,es=.35,ts=2700,ns={low:2.1,fill:.3,point:.5,bake:5.5},rs=[1.6,2.6,5.2],is={clear:.9,cloud:1.6},as=4100,os={brighter:.4,darker:2},ss=.45,cs=1.6,ls={overcast:{zenith:[.93,.97,1.04],horizon:[.31,.323,.347],sunward:[.31,.323,.347]},twilight:{zenith:[.2,.19,.4],horizon:[.33,.24,.31],sunward:[1,.8,.5]},blueHour:{zenith:[.03,.06,.2],horizon:[.09,.11,.3],sunward:[.09,.11,.3]},night:{zenith:[.036,.024,.013],horizon:[.085,.045,.018],sunward:[.085,.045,.018]},cloudNight:{zenith:[.2,.16,.17],horizon:[.45,.3,.22],sunward:[.45,.3,.22]}},us={clear:{rayleigh:1.2,mie:.004,g:.8},hazy:{rayleigh:1.5,mie:.02,g:.8}};function ds(e){let t=Math.floor(e/2.7+.3*Math.sin(e*.9));return .45+.75*(Math.abs(Math.sin(t*91.7)*43758.5)%1)+.04*Math.sin(e*23)}var ec={day:{slope:1.25,power:1.15,saturation:1.25},night:{slope:1.08,power:1.1,saturation:.6},grey:{slope:1.58,power:1.44,saturation:.8},greyNight:{slope:1.12,power:1.1,saturation:.45}},tc={phone:.55,deep:.8,walls:.55,fill:[.75,.75,.76],ground:[.8,.8,.8]},nc=.06,rc=.1,ic=2.5,ac=new P({side:1,depthWrite:!1,transparent:!0,uniforms:{zenith:{value:new x},horizon:{value:new x},glow:{value:new x},sunDir:{value:new N},curve:{value:.5},clouds:{value:0},cover:{value:1}},vertexShader:`varying vec3 v; void main() { v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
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
    }`});function oc(){let e=new te,t=new so;t.scale.setScalar(50);let n=new w(new j(20,32,16),ac);n.renderOrder=1;let r=new w(new j(21,32,16),lo);r.renderOrder=.5,t.renderOrder=0,e.add(t,r,n);let i=ac.uniforms,a=t.material.uniforms;a.showSunDisc.value=0,a.cloudCoverage.value=0;let o=new x;function s(e,t){i.zenith.value.lerp(o.setRGB(...e.zenith),t),i.horizon.value.lerp(o.setRGB(...e.horizon),t),i.glow.value.lerp(o.setRGB(...e.sunward),t)}return{scene:e,set:function({altitude:e,sunDir:o,weather:c}){let l=c===`overcast`||c===`rain`,u=c===`hazy`;a.sunPosition.value.copy(o);let d=u?us.hazy:us.clear;a.rayleigh.value=d.rayleigh,a.mieCoefficient.value=d.mie,a.mieDirectionalG.value=d.g,i.sunDir.value.copy(o);let f=l?0:1-F.smoothstep(e,8,20);r.visible=f>0&&e>-12,lo.uniforms.sunDir.value.copy(o),lo.uniforms.haze.value=u?4:1,lo.uniforms.cover.value=f,t.visible=!l&&f<1,i.curve.value=l?1:.5,i.clouds.value=l?.35:0;let p=l?e<-8?.8:0:1-F.smoothstep(e,-10,-4);if(i.cover.value=l?1:p,n.visible=i.cover.value>0,s(ls.overcast,1),c===`rain`)for(let e of[i.zenith,i.horizon,i.glow])e.value.multiplyScalar(.85);l?p>0&&s(ls.cloudNight,p):s(ls.blueHour,1),l||s(ls.night,1-F.smoothstep(e,-16,-10))}}}var sc=new URL(`clouds-QnIBzmFA.webp`,import.meta.url).href,cc=[[-18,`#070d20`,`#0c142c`,`#232032`,`#3a2c2c`,`#1e1e2e`,`#0c1020`],[-10,`#102252`,`#182c62`,`#30345c`,`#4c3a4a`,`#303454`,`#161e3e`],[-5,`#224696`,`#2d55a5`,`#505582`,`#c8785a`,`#826487`,`#343a64`],[0,`#486294`,`#8282af`,`#b4828c`,`#ff8c46`,`#ff966e`,`#685a80`],[5,`#50709e`,`#8ca8c8`,`#cdbca5`,`#ffc478`,`#ffce96`,`#8482a0`],[14,`#4270a6`,`#76a0ca`,`#bec4ce`,`#ece4d6`,`#fff6e4`,`#9eaac2`],[40,`#3a6ca8`,`#6898c8`,`#b8c6d6`,`#cddeec`,`#fffffc`,`#aab8cc`]],lc=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),uc=cc.map(([e,...t])=>({at:e,c:t.map(lc)}));function dc(){let e=()=>({value:new N}),t={map:{value:function(){let e=new Uint8Array(65536),t=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};for(let n=0;n<5;n++){let r=4<<n,i=140/(1<<n),a=Float32Array.from({length:r*r},(e,i)=>t(i%r,Math.floor(i/r),n));for(let t=0;t<256;t++){let n=t/256*r,o=Math.floor(n),s=(n-o)**2*(3-2*(n-o));for(let n=0;n<256;n++){let c=n/256*r,l=Math.floor(c),u=(c-l)**2*(3-2*(c-l)),d=(e,t)=>a[t%r*r+e%r],f=d(l,o)*(1-u)+d(l+1,o)*u,p=d(l,o+1)*(1-u)+d(l+1,o+1)*u;e[t*256+n]+=i*(f*(1-s)+p*s)}}}let n=new D(e,256,256,I);return n.wrapS=n.wrapT=S,n.magFilter=b,n.minFilter=f,n.generateMipmaps=!0,n.needsUpdate=!0,n}()},photo:{value:function(){let e=new ie;return e.wrapS=S,e.minFilter=e.magFilter=b,e.generateMipmaps=!1,e.flipY=!1,o(fetch(sc).then(e=>e.blob()).then(e=>createImageBitmap(e,{colorSpaceConversion:`none`})).then(t=>void(e.image=t,e.needsUpdate=!0))),e}()},zenith:e(),middle:e(),horizon:e(),sunward:e(),lit:e(),shade:e(),sunDir:{value:new N(0,1,0)},day:{value:0},haze:{value:0},drift:{value:0},over:{value:0},dark:{value:0}},n=new P({uniforms:t,transparent:!0,depthWrite:!1,toneMapped:!1,side:1,vertexShader:`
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
    `}),r=new w(new j(1,32,16),n);r.name=`day-sky`,r.frustumCulled=!1,r.renderOrder=-100;let i=new x,a=new N;return{mesh:r,uniforms:t,hour:function(e){let n=uc.findIndex(t=>t.at>=e);n<0&&(n=uc.length-1);let r=uc[Math.max(n-1,0)],o=uc[n],s=F.clamp((e-r.at)/(o.at-r.at||1),0,1);[t.zenith,t.middle,t.horizon,t.sunward,t.lit,t.shade].forEach((e,t)=>e.value.fromArray(r.c[t]).lerp(a.fromArray(o.c[t]),s));let c=t.horizon.value,l=t.middle.value;return i.setRGB(c.x*.45+l.x*.55,c.y*.45+l.y*.55,c.z*.45+l.z*.55,y)}}}var el=30,tl=JSON.parse(`{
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
}`),nl={x0:-104,x1:178,z0:18,z1:62},rl=-103,Q=e=>Math.abs(Math.sin(e*91.73)*43758.5453)%1,il=new x(1,.72,.52),al=e=>e.kind===`street`,$=sr===`rio`;function ol(e,t){let n=new ne,r=new N,i=new x,a=new ce(new j(1,10,6),new A,e.filter(e=>e.kind!==`tv`&&e.kind!==`room`).length),o=0;for(let t of e){if(t.kind===`tv`||t.kind===`room`)continue;let e=t.kind===`bulb`?[.04,.05,.04]:[.16,.06,.12];a.setMatrixAt(o,n.makeScale(e[0],e[1],e[2]).setPosition(...t.at)),a.setColorAt(o++,i.setRGB(...z(t.kelvin)))}let s=new ce(new k(1,1),new A,t.length);t.forEach((e,t)=>{n.makeRotationY(Math.atan2(e.face[0],e.face[1])),n.scale(r.set(e.size[0],e.size[1],1)).setPosition(...e.at),s.setMatrixAt(t,n),s.setColorAt(t,i.setRGB(...z(e.kelvin)).multiplyScalar(e.nits/100))});let c=e.filter(al),l=new ce(new T(.09,.12,1,8),new ae({color:`#6f6d69`,roughness:.9}),c.length);c.forEach((e,t)=>l.setMatrixAt(t,n.makeScale(1,e.at[1],1).setPosition(e.at[0]+.2,e.at[1]/2,e.at[2])));let u=new re;u.setAttribute(`position`,new g(e.filter(e=>e.kind!==`tv`&&e.kind!==`room`).flatMap(e=>e.at),3)),u.setAttribute(`color`,new g(e.filter(e=>e.kind!==`tv`&&e.kind!==`room`).flatMap(e=>z(e.kelvin)),3));let f=document.createElement(`canvas`);f.width=f.height=64;let h=f.getContext(`2d`),_=h.createRadialGradient(32,32,0,32,32,32);_.addColorStop(0,`rgba(255,255,255,1)`),_.addColorStop($?.18:.15,`rgba(255,255,255,${$?.6:.35})`),$&&_.addColorStop(.45,`rgba(255,255,255,0.2)`),_.addColorStop(1,`rgba(255,255,255,0)`),h.fillStyle=_,h.fillRect(0,0,64,64);let v=new p({map:new L(f),size:$?4.6:1.4,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,opacity:$?1:.5});return $&&(v.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <fog_vertex>`,`gl_Position = projectionMatrix * vec4( mvPosition.xyz * ( 1.0 - min( 0.45 / length( mvPosition.xyz ), 0.5 ) ), 1.0 );
gl_PointSize = clamp( gl_PointSize, 6.0, 100.0 );
#include <fog_vertex>`)}),v.toneMapped=!$,{heads:a,panes:s,poles:l,halos:new d(u,v)}}function sl(e){for(let t of[...e.children]){e.remove(t),t.geometry.dispose();let n=t.material;n.map?.dispose(),n.dispose()}}function cl({level:e,exposure:t}){let n=st(e=>e.camera),r=Y.useRef([]),i=Y.useRef([]),a=Y.useRef(0),o=Y.useRef({down:[],round:[]}),s=Y.useMemo(()=>new N,[]),c=Y.useMemo(()=>({group:new M,of:K,panes:G,now:ol(K,G)}),[]);Y.useEffect(()=>(c.group.add(...Object.values(c.now)),()=>void sl(c.group)),[c]);let l=Y.useMemo(()=>new x,[]);return et(({clock:u},d)=>{(c.of!==K||c.panes!==G)&&(sl(c.group),Object.assign(c,{of:K,panes:G,now:ol(K,G)}),c.group.add(...Object.values(c.now)));let{heads:f,panes:p,poles:L,halos:h}=c.now;if(L.visible=h.visible=e.halos,a.current-=d,a.current<=0){a.current=.25,n.getWorldDirection(s).multiplyScalar(3).add(n.position);let t=e=>q(e)/(4+s.distanceToSquared(new N(...e.at))),r=[...K].sort((e,n)=>t(n)-t(e));o.current={down:r.filter(al).slice(0,e.spots),round:r.filter(t=>!e.spots||!al(t)).slice(0,e.points)}}let g=t.current,_=(e,t)=>{if(e){if(!t)return void(e.intensity=0);e.position.set(...t.at),e.color.setRGB(...z(t.kelvin)),e.intensity=q(t)*g*(U?ns.point:1)*(t.kind===`tv`?ds(u.elapsedTime):1),`target`in e&&(e.target.position.set(t.at[0],t.at[1]-1,t.at[2]),e.target.updateMatrixWorld())}};r.current.forEach((e,t)=>_(e,o.current.down[t])),i.current.forEach((e,t)=>_(e,o.current.round[t])),f.material.color.setScalar(Math.min(3,ci*g)),p.material.color.setScalar(Math.min(1.5,100*g*3)),G.forEach((e,t)=>{e.tv&&p.setColorAt(t,l.setRGB(...z(e.kelvin)).multiplyScalar(ds(u.elapsedTime+t*7.3)*e.nits/100))}),p.instanceColor&&(p.instanceColor.needsUpdate=!0)}),Z.jsxs(Z.Fragment,{children:[Z.jsx(`primitive`,{object:c.group}),Array.from({length:e.spots},(t,n)=>Z.jsx(`spotLight`,{ref:e=>void(r.current[n]=e),angle:1.3,penumbra:.6,decay:2,distance:25,castShadow:n===0&&e.lampShadow>0,"shadow-mapSize":[e.lampShadow||256,e.lampShadow||256],"shadow-bias":-.002,"shadow-normalBias":.03,"shadow-radius":3,"shadow-camera-near":.2},`${e.spots}-${n}`)),Array.from({length:e.points},(t,n)=>Z.jsx(`pointLight`,{ref:e=>void(i.current[n]=e),decay:2,distance:18},`${e.points}-${n}`))]})}function ll(e){let t=0,n=0;for(let r of e.children){t++,n+=r.id;for(let e of r.children)t++,n+=e.id}return`${e.id} ${t} ${n}`}function ul(e){let t,n=``,r=ni(),i=[],a=[],o=new h,s=new N,c=new N;return{ready:function(){if(t?.parent||(t=e.getObjectByName(`level`)),!t)return!1;let o=ll(t);if(o===n)return!0;n=o;let s=[];return i=[],a=[],t.traverse(e=>{if(e.isMesh&&e.name!==`late`&&e.name!==`lens`){if(e.raycast!==ur)return void a.push(e);e.updateWorldMatrix(!0,!1),s.push(new u(new N(-.5,-.5,-.5),new N(.5,.5,.5)).applyMatrix4(e.matrixWorld)),i.push(e.name)}}),r.set(s),!0},hit(e,t,n){let l=r.hit(e,t,n);if(this.name=r.last<0?``:i[r.last],a.length){o.set(c.copy(e),s.copy(t)),o.far=l;let n=o.intersectObjects(a,!1)[0];n&&(l=n.distance,this.name=n.object.name)}return l},crossed(e,t,n,i){let l=r.crossed(e,t,n,i);return a.length&&l<i&&(o.set(c.copy(e),s.copy(t)),o.far=n,l+=new Set(o.intersectObjects(a,!1).map(e=>e.object)).size),Math.min(i,l)},name:``}}dt.fog_fragment=dt.fog_fragment.replace(`float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );`,`float fogFactor = 1.0 - exp( - fogDensity * vFogDepth );`);var dl=120,eu=Y.lazy(()=>a(()=>import(`./Rain-DLKAf2Up.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11]),import.meta.url)),tu=()=>{},nu=!1,ru={fill:[1.1,1,.86],ground:[1.1,.98,.86]},iu=e=>e===`overcast`||e===`rain`,au=(e,t,n)=>.2126*e+.7152*t+.0722*n,ou=e=>`vec3( ${e.slope.toFixed(3)}, ${e.power.toFixed(3)}, ${e.saturation.toFixed(3)} )`;dt.tonemapping_pars_fragment=dt.tonemapping_pars_fragment.replace(/color \*= toneMappingExposure;(\s*color = LINEAR_SRGB_TO_LINEAR_REC2020)/,`float agxGrey = step( 1.5, toneMappingExposure - 1.0 );
	float agxDay = clamp( toneMappingExposure - 1.0 - 2.0 * agxGrey, 0.0, 1.0 );$1`).replace(`color = agxDefaultContrastApprox( color );`,`color = agxDefaultContrastApprox( color );
	vec3 greyLook = ${ou(ec.grey)};
	vec3 look = mix( mix( ${ou(ec.night)}, ${ou(ec.greyNight)}, agxGrey ), mix( ${ou(ec.day)}, greyLook, agxGrey ), agxDay );
	// the look's gain, rolled off where it would pass white: a tiled wall or a white shirt keeps its shape
	color = max( color * look.x, 0.0 );
	color = mix( color, 0.8 + ${.19999999999999996.toFixed(2)} * ( 1.0 - exp( ( 0.8 - color ) / ${.19999999999999996.toFixed(2)} ) ), step( 0.8, color ) );
	color = pow( color, vec3( look.y ) );
	float grey = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
	color = grey + look.z * ( color - grey );`);function su({altitude:e,azimuth:t}){let n=F.degToRad(e),r=F.degToRad(t);return new N(Math.cos(n)*Math.sin(r),Math.sin(n),-Math.cos(n)*Math.cos(r))}function cu(e=J.get().day*1440+J.get().minute){let{weather:t}=J.get(),n=Math.floor(e/1440),r=e-n*1440,i=er(n,r),a=cn(n,r),o=V(i.altitude,t),s=un(a.altitude,a.fraction,t),c=o.direct<=s&&i.altitude<0,l=su(c?a:i),u=su(i),d=c?s:o.direct,f=o.sky+sn(t);return{day:n,minute:r,weather:t,sun:i,moon:a,night:c,direction:l,sunDir:u,direct:d,sky:f,flat:f+d*Math.max(0,l.y)}}function lu({level:e,shadowMap:t}){let n=(U?aa:ia)[e],{gl:r,scene:a,camera:l}=st(),d=Y.useSyncExternalStore(J.subscribe,J.get),[f,p]=Y.useState(d.weather===`rain`);d.weather===`rain`&&!f&&p(!0),d.weather===`rain`&&!nu&&!i.shown&&(nu=!0,o(new Promise(e=>tu=e)));let _=Y.useRef(null),v=Y.useRef(null),b=Y.useRef(0),S=Y.useMemo(oc,[]),T=Y.useMemo(dc,[]),[E,te]=Y.useState(!1),D=Y.useRef({now:cu(),follow:function(){let e=NaN,t=NaN,n=0,r=0;return(i,a)=>{r+=a,Number.isNaN(e)||Math.abs(i-e)>el?(e=t=i,n=r=0):i!==t&&(n=(i-e)/Math.min(5,Math.max(a,r)),t=i,r=0);let o=n*a;return e=Math.abs(t-e)<=Math.abs(o)?t:e+o}}(),baked:``,skyLux:1,horizon:new x,up:new x,open:1,night:``,lampBake:null,windows:null,lamps:K,look:0,log:NaN,shade:null,boxes:-1,testGround:!1,level:void 0,walls:``,stale:0,solids:0,others:[]});Y.useEffect(()=>{r.toneMapping=6,r.debug.checkShaderErrors=!1},[r]);let O=Y.useMemo(()=>{let e=new en(n.sky||16,{type:ee}),t=new en(32,{type:ee});return{small:t,meter:new s(.1,100,t),cube:e,camera:new s(.1,100,e),pmrem:new le(r),env:null}},[r,n.sky]);Y.useEffect(()=>()=>{a.environment=a.background=null,O.cube.dispose(),O.small.dispose(),O.env?.dispose(),O.pmrem.dispose(),D.current.baked=``},[O,a]),Y.useEffect(()=>{D.current.baked=``,D.current.boxes=-1},[n]);let ie=Y.useMemo(()=>new h,[]),ae=Y.useMemo(()=>ni(),[]),se=Y.useMemo(()=>[[0,1,0],[1,1,0],[-1,1,0],[0,1,1],[0,1,-1],[1,.4,1],[-1,.4,1],[1,.4,-1],[-1,.4,-1]].map(e=>new N(...e).normalize()),[]),M=Y.useMemo(()=>({a:new N,b:new N,c:new N,m:new ne,q:new ne}),[]);et((e,s)=>{let d=D.current,f=J.get(),p=d.now=cu(d.follow(f.day*1440+f.minute,s)),h=Math.abs(p.sun.altitude)<10,ee=[p.weather,Math.round(p.sun.altitude*(h?2:1))/(h?2:1),Math.round(p.sun.azimuth/3),n.sky,n.env,d.boxes>dl].join();if(ee!==d.baked&&(function(e){let t=D.current;S.set({altitude:e.sun.altitude,sunDir:e.sunDir,weather:e.weather});let{cube:i,camera:a,small:o,meter:s,pmrem:c}=O;s.update(r,S.scene);let l=o.width,u=new Uint16Array(l*l*4),d=new N,f=new N,p=0,L=0;for(let e of[0,1,2,4,5]){r.readRenderTargetPixels(o,0,0,l,l,u,e);for(let t=0;t<l;t+=1)for(let n=0;n<l;n+=1){let r=2*(n+.5)/l-1,i=2*(t+.5)/l-1,a=1+r*r+i*i,o=e===2?1/Math.sqrt(a):-i/Math.sqrt(a);if(o<=0)continue;let s=(t*l+n)*4,c=[0,1,2].map(e=>Math.min(100,oe.fromHalfFloat(u[s+e]))),h=o*4/(l*l*a**1.5);p+=au(c[0],c[1],c[2])*h,d.x+=c[0]*h,d.y+=c[1]*h,d.z+=c[2]*h,e!==2&&o<.15&&(f.x+=c[0],f.y+=c[1],f.z+=c[2],L++)}}if(t.skyLux=Math.max(p,1e-4),f.divideScalar(L||1),t.horizon.setRGB(f.x,f.y,f.z),d.divideScalar(Math.PI*t.skyLux),t.up.setRGB(d.x,d.y,d.z),!n.env)return void(n.sky&&a.update(r,S.scene));let h=uo*e.flat/Math.PI*(t.skyLux/e.sky),g=new w(new j(10,16,8,0,Math.PI*2,Math.PI*.56,Math.PI*.44),new A({side:1,depthTest:!1}));g.renderOrder=2,g.material.transparent=!0;let _=e.night?tn(2700):iu(e.weather)?[1,1,1]:[1.15,.98,.82];g.material.color.setRGB(_[0]*h,_[1]*h,_[2]*h);let v=new w(new j(9,16,12),new A({side:1,depthTest:!1,transparent:!0,opacity:.7}));v.renderOrder=3,v.visible=t.boxes>dl;let y=.75*t.skyLux/Math.PI;iu(e.weather)?v.material.color.setScalar(y*tc.walls):v.material.color.setRGB(1.12*y,y,.84*y),S.scene.add(g,v),a.update(r,S.scene),S.scene.remove(g,v),v.geometry.dispose(),v.material.dispose(),g.geometry.dispose(),g.material.dispose(),O.env=c.fromCubemap(i.texture,O.env)}(p),(!d.baked.startsWith(p.weather)||Math.abs(Number(d.baked.split(`,`)[1])-p.sun.altitude)>2)&&(d.log=NaN),d.baked=ee),rr.alone=U||!n.shadows,i.shown||or(a,n.contact),d.look-=s,d.look<=0){d.look=.3;let e=0,t=d.level?.parent?d.level:d.level=a.getObjectByName(`level`),r=t?ll(t):``;if(r!==d.walls||(d.stale-=.3)<=0){d.walls=r,d.stale=3;let e=[];d.others=[],d.solids=0,d.testGround=!1,a.traverse(t=>{if(d.testGround||=t.type===`GridHelper`,ro(t)){if(d.solids++,t.raycast!==ur)return void d.others.push(t);t.updateWorldMatrix(!0,!1),e.push(new u(new N(-.5,-.5,-.5),new N(.5,.5,.5)).applyMatrix4(t.matrixWorld))}}),ae.set(e)}let i=d.solids;for(let t of se)ae.crossed(l.position,t,1/0,1)||(ie.set(l.position,t),d.others.length&&ie.intersectObjects(d.others,!1).length)||e++;if(d.open=i?e/se.length:1,i!==d.boxes&&(d.boxes=i,d.shade&&=(a.remove(d.shade),d.shade.geometry.dispose(),null),i&&i<=dl&&n.contact)){a.add(d.shade=function(e){let t=io(e),n=(e,n,r)=>{let i=-1/0;for(let a of t)e>a.min.x&&e<a.max.x&&n>a.min.z&&n<a.max.z&&a.max.y<r&&a.max.y>i&&(i=a.max.y);return i},r=(e,n,r)=>t.some(t=>e>t.min.x&&e<t.max.x&&r>t.min.z&&r<t.max.z&&n>t.min.y&&n<t.max.y),i=[],a=[],o=(e,t)=>{for(let n of[0,1,2,2,1,3])i.push(...e[n]),a.push(0,0,0,t[n])};for(let e of t){let{min:t,max:i}=e;for(let[e,a,s,c,l,u]of[[t.x,i.z,i.x,i.z,0,1],[i.x,t.z,t.x,t.z,0,-1],[i.x,i.z,i.x,t.z,1,0],[t.x,t.z,t.x,i.z,-1,0]]){let d=Math.hypot(s-e,c-a),f=Math.ceil(d/.4);for(let d=0;d<f;d++){let p=t=>[e+(s-e)*t,a+(c-a)*t],[L,h]=p(d/f),[g,_]=p((d+1)/f),[v,y]=p((d+.5)/f),b=n(v+l*.02,y+u*.02,i.y-.1);if(b===-1/0||t.y>b+.05)continue;let x=i.y-b;for(let e=1;e<to.length;e++){let t=to[e-1],a=to[e];if(r(v+l*a,b+.02,y+u*a)||n(v+l*a,y+u*a,i.y-.1)<b-.01)break;let s=b+.003+e*2e-4;o([[L+l*t,s,h+u*t],[g+l*t,s,_+u*t],[L+l*a,s,h+u*a],[g+l*a,s,_+u*a]],[no(t,x),no(t,x),no(a,x),no(a,x)])}let S=Math.min(.4,x),C=.003;o([[L+l*C,b,h+u*C],[g+l*C,b,_+u*C],[L+l*C,b+S,h+u*C],[g+l*C,b+S,_+u*C]],[.35,.35,0,0])}}}let s=new re;s.setAttribute(`position`,new g(i,3)),s.setAttribute(`color`,new g(a,4));let c=new A({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-1}),l=new w(s,c);return l.name=`contact-shade`,l}(a)),ir(io(a));let e=ai(io(a));e&&ri(e)}if(si&&i>dl&&d.lamps!==K){d.lamps=K;let e=lr();if(e!==d.night){d.night=e;let t=io(a);d.windows&&(a.remove(d.windows),function(e){for(let t of[e,e.children[0]])t.material.map?.dispose(),t.material.dispose(),t.dispose();e.geometry.dispose()}(d.windows)),a.add(d.windows=function(e){let t=function(e){let t=[],n=new N,r=t=>!e.some(e=>e.containsPoint(t)),i=0;for(let a of e){let{min:e,max:o}=a;if(!(o.y-e.y<2.4||o.y<1.5))for(let[a,s,c]of[[`x`,-1,-Math.PI/2],[`x`,1,Math.PI/2],[`z`,-1,Math.PI],[`z`,1,0]]){let l=a===`x`?`z`:`x`;if(o[l]-e[l]<2)continue;let u=s>0?o[a]:e[a];for(let d=Math.max(e.y,0)+1.5;d<o.y-.7;d+=2.75)for(let f=e[l]+1.1;f<o[l]-.7;f+=1.9){if(i++,Q(i)>.3+.45*Q(Math.floor(f/5)*7+Math.floor(d/3)+u))continue;let p=new N;if(p[a]=u+s*.1,p[l]=f+(Q(i+1)-.5)*.5,p.y=d,p.x>nl.x0&&p.x<nl.x1&&p.z>nl.z0&&p.z<nl.z1||G.some(e=>Math.abs(e.at[0]-p.x)<2.2&&Math.abs(e.at[2]-p.z)<2.2&&Math.abs(e.at[1]-p.y)<1.8)||Math.abs(p.x)<11&&p.z<9||p.y<3.4&&Math.abs(p.x)<22&&p.z>6&&p.z<34||p.x>20&&p.x<38.3&&p.z>20.8&&p.z<26.9||(n.copy(p),n[a]+=s*.6,!r(n)))continue;let L=[2*Math.min(p[l]-e[l],o[l]-p[l]),2*Math.min(p.y-Math.max(e.y,0),o.y-p.y+.15)];t.push({at:p,turn:c,w:.55+.6*Q(i+2),h:.6+.5*Q(i+3),k:i,room:L})}}}return t}(e),n=new ce(new k(1,1),new A({map:function(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=(e,n,r,i,a)=>(t.fillStyle=`rgb(${e},${e},${e})`,t.fillRect(n,r,i,a));n(235,0,0,64,64),n(150,0,0,26,64),n(190,0,0,64,12);for(let e=8;e<64;e+=11)n(70,e,0,2,64);n(30,30,0,4,64),t.strokeStyle=`#141210`,t.lineWidth=7,t.strokeRect(0,0,64,64);let r=new L(e);return r.colorSpace=y,r}()}),t.length),r=new ne,i=new C,a=new x,o=new N,s=new N(0,1,0),c=G.filter(e=>e.at[1]>3.4&&e.nits<150),l=new ce(n.geometry,new A({map:function(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,36,4,32,36,28);n.addColorStop(0,`rgb(255,255,255)`),n.addColorStop(.35,`rgb(120,120,120)`),n.addColorStop(1,`rgb(0,0,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new L(e);return r.colorSpace=y,r}(),transparent:!0,depthWrite:!1,blending:2}),t.length+c.length),u=l.instanceMatrix.array,d=(e,t,n,r,i,a,o,s)=>{let c=Math.sin(i),l=Math.cos(i);u.set([l*o,0,-c*o,0,0,s,0,0,c,0,l,0,t+c*a,n,r+l*a,1],e*16)};return t.forEach((e,t)=>{i.setFromAxisAngle(s,e.turn),n.setMatrixAt(t,r.compose(e.at,i,o.set(e.w,e.h,1)));let c=Q(e.k+4),u=c<.68?2400:c<.9?3e3:c<.97?5e3:9e3;a.setRGB(...z(u)).multiplyScalar(.55+1.3*Q(e.k+5)**2),n.setColorAt(t,a),d(t,e.at.x,e.at.y,e.at.z,e.turn,-.04,Math.min(e.w*3.6,e.room[0]),Math.min(e.h*3,e.room[1])),l.setColorAt(t,a.multiply(il))}),c.forEach((e,n)=>{d(t.length+n,e.at[0],e.at[1],e.at[2],Math.atan2(e.face[0],e.face[1]),.05,e.size[0]*3.2,e.size[1]*2.8),l.setColorAt(t.length+n,a.setRGB(...z(e.kelvin)).multiply(il).multiplyScalar(Math.min(1.2,e.nits/60)))}),l.name=`night-spill`,l.computeBoundingSphere(),n.add(l),n.name=`night-windows`,n.visible=!1,n.computeBoundingSphere(),n}(t)),o(ei(t,(e,t,n)=>{d.lampBake?.dispose(),d.lampBake=e,W.nightMin.value.fromArray(t),W.nightSize.value.fromArray(n)}))}}or(a,n.contact)}let P=p.flat<20,I=P&&(d.testGround||si);I!==E&&te(I);let le=U||rr.map.value!==null,ue=le?ii(l.position):1,de=p.direct*Math.max(0,p.direction.y),et=.3+.7*ue,tt=sr===`rio`&&!I?(1-F.smoothstep(ue,.25,.55))*F.smoothstep(p.sun.altitude,3,10)*(1-F.smoothstep(l.position.y,32,44)):0,nt=le?p.sky+de*F.lerp(et,nc,tt):p.flat,rt=I?30:P?10:0,it=nt*(.15+.85*d.open)+rt,at=1+rc*tt,ot=tt>0?on(uo*it/Math.PI)/on(uo*((p.sky+de*et)*(.15+.85*d.open)+rt)/Math.PI)*at:1,st=F.smoothstep(p.sun.altitude,-5,-1)*(1-F.smoothstep(p.sun.altitude,3,12)),ct=I&&nn.lit;nn.settled+=(+!!ct-nn.settled)*(i.shown?1-Math.exp(-Math.min(s,.1)/os.brighter):1);let lt=U&&!I&&nn.lit?cs:1,ut=Math.log(on(uo*it/Math.PI)*(1-.5*st)*(ct?ss:1)*lt*at);Number.isNaN(d.log)||!i.shown?d.log=ut:d.log+=(ut-d.log)*(1-Math.exp(-Math.min(s,.1)/(ut<d.log?os.brighter:os.darker)));let B=b.current=Math.exp(d.log),dt=(p.sky+p.direct*Math.max(0,p.direction.y))*(.15+.85*d.open),en=B/ot/(on(uo*Math.max(dt,.001)/Math.PI)*(1-.5*st));W.shadeHeld.value=ot**-ic,H.held=F.lerp(1,F.clamp(en**-.7,.6,1),F.smoothstep(p.sun.altitude,3,12))/ot;let R=iu(p.weather);W.skyDeep.value=R?tc.deep:0,r.toneMapping===6&&(r.toneMappingExposure=1+(R?2:0)+Math.max(F.smoothstep(p.sun.altitude,-6,6),nn.settled));let an=p.sky*B/d.skyLux,sn=p.sun.altitude<-4?p.weather===`overcast`||p.weather===`rain`?is.cloud:is.clear:0,m=Math.max(an,sn*B*Math.PI/d.skyLux),cn=1-(U&&!iu(p.weather)?1-es:0)*F.smoothstep(p.sun.altitude,0,12),ln=d.horizon.clone().multiplyScalar(m*(.5+.5*cn));a.fog??=new c(0,0);let V=a.fog,un=p.weather===`clear`?1:p.weather===`hazy`?.8:0,er=R?F.smoothstep(p.sun.altitude,2,11):+(un>0),tr=T.hour(p.sun.altitude);V.color.copy(ln),R?V.color.lerp(du,er):V.color.lerp(tr,un*F.smoothstep(p.sun.altitude,-8,4)),H.horizon.copy(V.color),R||H.horizon.lerp(tr,un),T.uniforms.over.value=+!!R,T.uniforms.dark.value=+(p.weather===`rain`),T.mesh.visible=er>0&&a.visible,T.uniforms.day.value=er,T.uniforms.haze.value=p.weather===`hazy`?.55:0,T.uniforms.sunDir.value.copy(p.sunDir),T.uniforms.drift.value=p.minute*9e-4+(R?performance.now()/1e3*.0015:0),V.density=3.912/dn[p.weather],n.sky||U?(a.background=n.sky?O.cube.texture:a.visible?O.small.texture:null,a.backgroundIntensity=m*cn,er>=1&&(a.background=null)):(a.background instanceof x||(a.background=new x),a.background.copy(ln).lerp(td.copy(d.up).multiplyScalar(p.sky*B/Math.PI),.4)),a.environment=n.env?O.env?.texture??null:null;let nr=d.boxes>dl&&!(ti&&n.contact)?.2+.8*d.open:1;if(a.environmentIntensity=m*nr,v.current){v.current.color.copy(d.up),d.boxes>dl&&v.current.color.lerp(td.setRGB(...R?tc.fill:ru.fill).multiplyScalar((d.up.r+d.up.g+d.up.b)/3),.6),v.current.groundColor.setRGB(...R?tc.ground:ru.ground).multiplyScalar(uo*p.flat/p.sky);let e=n.env?0:ns.low*F.smoothstep(p.sun.altitude,-6,-1)*(1-F.smoothstep(p.sun.altitude,3,14));if(v.current.intensity=p.sky*B*(m/an)*nr*(1+e)*(R&&!n.env?1+tc.phone:1),I&&!n.spots){let e=5*(U?ns.fill:1),t=v.current.intensity+e*B,n=td.setRGB(...z(ts)).multiplyScalar(e*B/t);v.current.color.multiplyScalar(v.current.intensity/t).add(n),v.current.groundColor.copy(v.current.color).multiplyScalar(.6),v.current.intensity=t}}dr(p.minute);let ni=p.night?0:p.direct*B,q=p.weather===`clear`||p.weather===`hazy`?.2*p.sky*B*F.smoothstep(p.sun.altitude,-5,0)*(1-F.smoothstep(p.sun.altitude,4,14)):0,ci=rn(p.sun.altitude,p.weather);W.bounceLight.value.setRGB(ci[0]*ar[0]*ni,ci[1]*ar[1]*ni,ci[2]*ar[2]*ni);let Y=I?d.lampBake:null;W.nightMap.value!==Y&&(W.nightMap.value?.dispose(),W.nightMap.value=Y),W.nightGain.value=I&&W.nightMap.value?cr*B*.13*(U?ns.bake:1.8):0,H.sunDir.copy(p.direction),H.sun.setRGB(...p.night?tn(as):ci).multiplyScalar(p.direct*B).add(td.setRGB(...rn(0,p.weather)).multiplyScalar(3*q)),q>0&&H.sunDir.setY(Math.max(H.sunDir.y,.09)).normalize(),H.sky.copy(d.up).multiplyScalar(Math.PI*p.sky*B*m/an),H.night=1-F.smoothstep(Math.log10(Math.max(p.flat,.01)),Math.log10(20),Math.log10(600)),H.nits=Math.min(.015,3*B),H.eye=B,H.windows=1-F.smoothstep(Math.log10(Math.max(p.flat,.01)),Math.log10(600),Math.log10(8e3)),H.minute=p.minute,W.townLight.value.setRGB(...rs).multiplyScalar(B*H.night),d.windows&&function(e,t,n){e.visible=n,e.material.color.setScalar(t),e.children[0].material.color.setScalar(t*.2)}(d.windows,100*H.nits*H.windows,H.windows>.3),(U||rr.map.value)&&oi(M.b.copy(p.direction).setY(Math.max(p.direction.y,q>0?.09:.02)).normalize(),!i.shown);let X=_.current;if(X){if(X.color.setRGB(...p.night?tn(as):rn(p.sun.altitude,p.weather)),X.intensity=p.direct*B,q>0){let e=rn(0,p.weather),t=X.intensity+3*q;X.color.multiplyScalar(X.intensity/t).add(td.setRGB(...e).multiplyScalar(3*q/t)),X.intensity=t}let e=n.shadowExtent;l.getWorldDirection(M.a).multiplyScalar(e*.5).add(l.position),M.a.y=l.position.y-1.6,M.b.copy(q>0?p.sunDir:p.direction),q>0&&M.b.setY(Math.max(M.b.y,.09)).normalize(),M.m.lookAt(M.b,uu,ed),M.q.copy(M.m).invert();let r=2*e/t;M.a.applyMatrix4(M.q),M.a.x=Math.round(M.a.x/r)*r,M.a.y=Math.round(M.a.y/r)*r,M.a.applyMatrix4(M.m),X.target.position.copy(M.a),X.target.updateMatrixWorld(),X.position.copy(q>0?M.c.copy(p.sunDir).setY(Math.max(p.sunDir.y,.09)).normalize():p.direction).multiplyScalar(60).add(M.a)}d.shade&&(d.shade.material.opacity=.55+.45*(p.sky/Math.max(p.flat,1e-6)))}),Y.useEffect(()=>{window.leiMeasure=e=>(r.toneMapping=1,r.toneMappingExposure=.25,e.map(e=>{let t=new N(...e).project(l);return[(t.x+1)/2,(1-t.y)/2]})),window.leiSettle=()=>void(D.current.log=NaN),window.leiLight=()=>{let t=D.current;return{...J.get(),level:e,sun:t.now.sun,lux:t.now.flat,direct:t.now.direct,exposure:b.current,lamps:t.now.flat<20,shown:t.now.day*1440+t.now.minute,shadows:n.shadows,sky:n.sky,env:n.env,draws:r.info.render.calls,textures:r.info.memory.textures,programs:r.info.programs?.length??0}}},[r,l,e,n]);let P=e===2,I=d.weather!==`overcast`&&d.weather!==`rain`&&!(P&&E);return Z.jsxs(Z.Fragment,{children:[Z.jsx(`hemisphereLight`,{ref:v,visible:!n.env}),Z.jsx(`primitive`,{object:T.mesh}),I&&Z.jsx(`directionalLight`,{ref:_,castShadow:n.shadows,"shadow-mapSize":[t,t],"shadow-bias":-2e-4,"shadow-normalBias":.02,"shadow-radius":2,children:Z.jsx(`orthographicCamera`,{attach:`shadow-camera`,args:[-n.shadowExtent,n.shadowExtent,n.shadowExtent,-n.shadowExtent,1,120]})},t),E&&Z.jsx(cl,{level:n,exposure:b}),f&&Z.jsx(Y.Suspense,{fallback:null,children:Z.jsx(eu,{level:n,exposure:b,onSoaked:()=>tu()})})]})}var uu=new N,du=new x(.52,.55,.6),ed=new N(0,1,0),td=new x;export{tl as a,da as c,rl as i,la as l,ll as n,ca as o,ul as r,eo as s,lu as t,ra as u};