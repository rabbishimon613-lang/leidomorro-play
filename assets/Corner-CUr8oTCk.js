import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{kt as t,wt as h,x}from"./sky-DCQvo0h-.js";import{U as i,io as a,mr as o,ro as s}from"./three.core-lnTAXZ0T.js";import{t as p,u,xu as f}from"./index-CFfVToed.js";import{t as d}from"./Warm-BtPnpRtz.js";import{l}from"./flatBoxes-CiDJ1wwY.js";import{c,l as m,n}from"./load-Dlj1cJtc.js";import{dt as g}from"./loads-BNfsf5UF.js";var _=e(f(),1),v=p(),y=new s(0,1.5,-1);async function b(e){let t=await n(e),{m:h,set:s}=function(e){let t=new o({map:null,roughness:.92,metalness:0,side:2}),h={leiColour:{value:e.colour},leiLight:{value:e.light},leiGrit:{value:e.grit},shadeSky:{value:new i},shadeSun:{value:x.sun},leiNear:{value:[0,1].map(()=>new a)},leiLamps:{value:0},leiTown:l.townLight};t.onBeforeCompile=e=>{Object.assign(e.uniforms,h),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        #endif`)},t.customProgramCacheKey=()=>`corner-lite`;let s=c(e.head,2);return{m:t,set:()=>{s(h.leiNear.value),m(h.shadeSky.value),h.leiLamps.value=l.nightGain.value/100*e.head.night*.6}}}(t);return{...t,set:s,parts:[{name:`corner`,shape:`body`,material:h,shade:!0}]}}function r({phone:e}){let h=t(e=>e.gl),x=t(e=>e.camera),[i,a]=_.useState(null),[o,s]=_.useState(!1);return _.useEffect(()=>{window.leiCorner={ready:!1};let t=setInterval(()=>x.position.distanceTo(y)<(e?30:60)&&(s(!0),clearInterval(t)),500);return()=>{clearInterval(t),delete window.leiCorner}},[x,e]),_.useEffect(()=>{if(!o)return;let e=!0;return u.then(()=>b(h)).then(t=>e&&a(t),e=>console.warn(`corner:`,e)),()=>void(e=!1)},[o,h]),i&&v.jsx(d,{children:v.jsx(S,{made:i})})}function S({made:e}){let[t,x]=_.useState(null);h(()=>{if(e.set(),!t||g.get())return;let h=!0;for(let e=t;e;e=e.parent)h&&=e.visible;h&&(g.set(e.head.takes),window.leiCorner={ready:!0})}),_.useEffect(()=>()=>g.set(null),[]);let{mid:i,half:a}=e.head;return v.jsx(`group`,{ref:x,children:e.parts.map(t=>v.jsx(`mesh`,{name:t.name,geometry:e.shapes[t.shape],material:t.material,position:i,scale:a,castShadow:t.shade,receiveShadow:!0,...t.shade?function(e){let[t,h]=e.userData.shade;return{onBeforeShadow:()=>e.setDrawRange(t,h),onAfterShadow:()=>e.setDrawRange(0,t)}}(e.shapes[t.shape]):{}},t.shape))})}export{r as Corner};