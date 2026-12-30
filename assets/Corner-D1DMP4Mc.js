import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{c as t,p}from"./events-e51d7528.esm-BJ34P7mx.js";import{U as r,io as i,mr as a,ro as o}from"./three.core-lnTAXZ0T.js";import{Ou as s,t as h,u}from"./index-CPIEWWaK.js";import{t as f}from"./Warm-DQhNw88I.js";import{x}from"./sky-BWGJAq0n.js";import{l}from"./flatBoxes-B_705tbR.js";import{c,l as m,n}from"./load-DhWMCBLh.js";import{kt as g}from"./music-C8M0nMM9.js";var _=e(s(),1),v=h(),y=new o(0,1.5,-1);async function b(e){let t=await n(e),{m:p,set:o}=function(e){let t=new a({map:null,roughness:.92,metalness:0,side:2}),p={leiColour:{value:e.colour},leiLight:{value:e.light},leiGrit:{value:e.grit},shadeSky:{value:new r},shadeSun:{value:x.sun},leiNear:{value:[0,1].map(()=>new i)},leiLamps:{value:0},leiTown:l.townLight};t.onBeforeCompile=e=>{Object.assign(e.uniforms,p),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 tile;
attribute vec2 lit;
varying vec2 vTile;
varying vec2 vLit;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vTile = tile * 0.0005;
vLit = lit;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D leiColour, leiGrit;
uniform mediump sampler2DArray leiLight;
uniform vec3 shadeSky, shadeSun, leiTown;
uniform vec4 leiNear[ 2 ];
uniform float leiLamps;
varying vec2 vTile;
varying vec2 vLit;`).replace(`#include <map_fragment>`,`diffuseColor.rgb = texture2D( leiColour, vLit ).rgb * ( 0.45 + 1.1 * texture2D( leiGrit, vTile * 1.7 ).g );`).replace(`#include <lights_fragment_maps>`,`
        #if defined( RE_IndirectDiffuse )
          vec3 leiS = texture( leiLight, vec3( vLit, 0.0 ) ).rgb;
          irradiance = shadeSky * leiS * leiS + leiTown;
          if ( leiLamps > 0.0 ) { vec3 t = texture( leiLight, vec3( vLit, 1.0 ) ).rgb; irradiance += t * t * leiLamps; }
          else for ( int i = 0; i < 2; i ++ ) { vec3 t = texture( leiLight, vec3( vLit, leiNear[ i ].x + 2.0 ) ).rgb; irradiance += shadeSun * t * t * leiNear[ i ].y; }
        #endif`)},t.customProgramCacheKey=()=>`corner-lite`;let o=c(e.head,2);return{m:t,set:()=>{o(p.leiNear.value),m(p.shadeSky.value),p.leiLamps.value=l.nightGain.value/100*e.head.night*.6}}}(t);return{...t,set:o,parts:[{name:`corner`,shape:`body`,material:p,shade:!0}]}}function d({phone:e}){let t=p(e=>e.gl),r=p(e=>e.camera),[i,a]=_.useState(null),[o,s]=_.useState(!1);return _.useEffect(()=>{window.leiCorner={ready:!1};let t=setInterval(()=>r.position.distanceTo(y)<(e?30:60)&&(s(!0),clearInterval(t)),500);return()=>{clearInterval(t),delete window.leiCorner}},[r,e]),_.useEffect(()=>{if(!o)return;let e=!0;return u.then(()=>b(t)).then(t=>e&&a(t),e=>console.warn(`corner:`,e)),()=>void(e=!1)},[o,t]),i&&v.jsx(f,{children:v.jsx(S,{made:i})})}function S({made:e}){let[p,r]=_.useState(null);t(()=>{if(e.set(),!p||g.get())return;let t=!0;for(let e=p;e;e=e.parent)t&&=e.visible;t&&(g.set(e.head.takes),window.leiCorner={ready:!0})}),_.useEffect(()=>()=>g.set(null),[]);let{mid:i,half:a}=e.head;return v.jsx(`group`,{ref:r,children:e.parts.map(t=>v.jsx(`mesh`,{name:t.name,geometry:e.shapes[t.shape],material:t.material,position:i,scale:a,castShadow:t.shade,receiveShadow:!0,...t.shade?function(e){let[t,p]=e.userData.shade;return{onBeforeShadow:()=>e.setDrawRange(t,p),onAfterShadow:()=>e.setDrawRange(0,t)}}(e.shapes[t.shape]):{}},t.shape))})}export{d as Corner};