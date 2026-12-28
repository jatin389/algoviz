var Dd=Object.defineProperty;var Ld=(e,t,n)=>t in e?Dd(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var dn=(e,t,n)=>Ld(e,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();/**
* @vue/shared v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function zr(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const Ce={},bs=[],rn=()=>{},ic=()=>!1,ra=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),ia=e=>e.startsWith("onUpdate:"),tt=Object.assign,Ur=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},Nd=Object.prototype.hasOwnProperty,Ie=(e,t)=>Nd.call(e,t),ve=Array.isArray,vs=e=>uo(e)==="[object Map]",la=e=>uo(e)==="[object Set]",Ci=e=>uo(e)==="[object Date]",xe=e=>typeof e=="function",Be=e=>typeof e=="string",Kt=e=>typeof e=="symbol",je=e=>e!==null&&typeof e=="object",lc=e=>(je(e)||xe(e))&&xe(e.then)&&xe(e.catch),cc=Object.prototype.toString,uo=e=>cc.call(e),Pd=e=>uo(e).slice(8,-1),uc=e=>uo(e)==="[object Object]",qr=e=>Be(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Us=zr(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),ca=e=>{const t=Object.create(null);return n=>t[n]||(t[n]=e(n))},Fd=/-\w/g,ft=ca(e=>e.replace(Fd,t=>t.slice(1).toUpperCase())),Bd=/\B([A-Z])/g,Cn=ca(e=>e.replace(Bd,"-$1").toLowerCase()),ua=ca(e=>e.charAt(0).toUpperCase()+e.slice(1)),Ea=ca(e=>e?`on${ua(e)}`:""),ot=(e,t)=>!Object.is(e,t),Lo=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},dc=(e,t,n,s=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:s,value:n})},da=e=>{const t=parseFloat(e);return isNaN(t)?e:t};let Ai;const ha=()=>Ai||(Ai=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function wt(e){if(ve(e)){const t={};for(let n=0;n<e.length;n++){const s=e[n],o=Be(s)?Ud(s):wt(s);if(o)for(const a in o)t[a]=o[a]}return t}else if(Be(e)||je(e))return e}const Hd=/;(?![^(]*\))/g,Vd=/:([^]+)/,zd=/\/\*[^]*?\*\//g;function Ud(e){const t={};return e.replace(zd,"").split(Hd).forEach(n=>{if(n){const s=n.split(Vd);s.length>1&&(t[s[0].trim()]=s[1].trim())}}),t}function J(e){let t="";if(Be(e))t=e;else if(ve(e))for(let n=0;n<e.length;n++){const s=J(e[n]);s&&(t+=s+" ")}else if(je(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const qd="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Kd=zr(qd);function hc(e){return!!e||e===""}function Wd(e,t){if(e.length!==t.length)return!1;let n=!0;for(let s=0;n&&s<e.length;s++)n=ho(e[s],t[s]);return n}function ho(e,t){if(e===t)return!0;let n=Ci(e),s=Ci(t);if(n||s)return n&&s?e.getTime()===t.getTime():!1;if(n=Kt(e),s=Kt(t),n||s)return e===t;if(n=ve(e),s=ve(t),n||s)return n&&s?Wd(e,t):!1;if(n=je(e),s=je(t),n||s){if(!n||!s)return!1;const o=Object.keys(e).length,a=Object.keys(t).length;if(o!==a)return!1;for(const r in e){const i=e.hasOwnProperty(r),l=t.hasOwnProperty(r);if(i&&!l||!i&&l||!ho(e[r],t[r]))return!1}}return String(e)===String(t)}function Gd(e,t){return e.findIndex(n=>ho(n,t))}const pc=e=>!!(e&&e.__v_isRef===!0),O=e=>Be(e)?e:e==null?"":ve(e)||je(e)&&(e.toString===cc||!xe(e.toString))?pc(e)?O(e.value):JSON.stringify(e,fc,2):String(e),fc=(e,t)=>pc(t)?fc(e,t.value):vs(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[s,o],a)=>(n[Ca(s,a)+" =>"]=o,n),{})}:la(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>Ca(n))}:Kt(t)?Ca(t):je(t)&&!ve(t)&&!uc(t)?String(t):t,Ca=(e,t="")=>{var n;return Kt(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let We;class Yd{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&We&&(We.active?(this.parent=We,this.index=(We.scopes||(We.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const s=this.scopes.slice();for(t=0,n=s.length;t<n;t++)s[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const o=this.scopes.slice();for(t=0,n=o.length;t<n;t++)o[t].resume()}const s=this.effects.slice();for(t=0,n=s.length;t<n;t++)s[t].resume()}}run(t){if(this._active){const n=We;try{return We=this,t()}finally{We=n}}}on(){++this._on===1&&(this.prevScope=We,We=this)}off(){if(this._on>0&&--this._on===0){if(We===this)We=this.prevScope;else{let t=We;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const o=this.scopes.slice();for(n=0,s=o.length;n<s;n++)o[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}}function Xd(){return We}function mc(e,t=!1){We&&We.cleanups.push(e)}let Le;const Aa=new WeakSet;class gc{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,We&&(We.active?We.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Aa.has(this)&&(Aa.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||vc(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Oi(this),yc(this);const t=Le,n=Vt;Le=this,Vt=!0;try{return this.fn()}finally{wc(this),Le=t,Vt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Gr(t);this.deps=this.depsTail=void 0,Oi(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Aa.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){sr(this)&&this.run()}get dirty(){return sr(this)}}let bc=0,qs,Ks;function vc(e,t=!1){if(e.flags|=8,t){e.next=Ks,Ks=e;return}e.next=qs,qs=e}function Kr(){bc++}function Wr(){if(--bc>0)return;if(Ks){let t=Ks;for(Ks=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;qs;){let t=qs;for(qs=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(s){e||(e=s)}t=n}}if(e)throw e}function yc(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function wc(e){let t,n=e.depsTail,s=n;for(;s;){const o=s.prevDep;s.version===-1?(s===n&&(n=o),Gr(s),Jd(s)):t=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=o}e.deps=t,e.depsTail=n}function sr(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(xc(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function xc(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===eo)||(e.globalVersion=eo,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!sr(e))))return;e.flags|=2;const t=e.dep,n=Le,s=Vt;Le=e,Vt=!0;try{yc(e);const o=e.fn(e._value);(t.version===0||ot(o,e._value))&&(e.flags|=128,e._value=o,t.version++)}catch(o){throw t.version++,o}finally{Le=n,Vt=s,wc(e),e.flags&=-3}}function Gr(e,t=!1){const{dep:n,prevSub:s,nextSub:o}=e;if(s&&(s.nextSub=o,e.prevSub=void 0),o&&(o.prevSub=s,e.nextSub=void 0),n.subs===e&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let a=n.computed.deps;a;a=a.nextDep)Gr(a,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Jd(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Vt=!0;const kc=[];function xn(){kc.push(Vt),Vt=!1}function kn(){const e=kc.pop();Vt=e===void 0?!0:e}function Oi(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=Le;Le=void 0;try{t()}finally{Le=n}}}let eo=0;class Qd{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class pa{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Le||!Vt||Le===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Le)n=this.activeLink=new Qd(Le,this),Le.deps?(n.prevDep=Le.depsTail,Le.depsTail.nextDep=n,Le.depsTail=n):Le.deps=Le.depsTail=n,$c(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Le.depsTail,n.nextDep=void 0,Le.depsTail.nextDep=n,Le.depsTail=n,Le.deps===n&&(Le.deps=s)}return n}trigger(t){this.version++,eo++,this.notify(t)}notify(t){Kr();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Wr()}}}function $c(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let s=t.deps;s;s=s.nextDep)$c(s)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const or=new WeakMap,Qn=Symbol(""),ar=Symbol(""),to=Symbol("");function ct(e,t,n){if(Vt&&Le){let s=or.get(e);s||or.set(e,s=new Map);let o=s.get(n);o||(s.set(n,o=new pa),o.map=s,o.key=n),o.track()}}function bn(e,t,n,s,o,a){const r=or.get(e);if(!r){eo++;return}const i=l=>{l&&l.trigger()};if(Kr(),t==="clear")r.forEach(i);else{const l=ve(e),c=l&&qr(n);if(l&&n==="length"){const u=Number(s);r.forEach((d,h)=>{(h==="length"||h===to||!Kt(h)&&h>=u)&&i(d)})}else switch((n!==void 0||r.has(void 0))&&i(r.get(n)),c&&i(r.get(to)),t){case"add":l?c&&i(r.get("length")):(i(r.get(Qn)),vs(e)&&i(r.get(ar)));break;case"delete":l||(i(r.get(Qn)),vs(e)&&i(r.get(ar)));break;case"set":vs(e)&&i(r.get(Qn));break}}Wr()}function is(e){const t=Me(e);return t===e?t:(ct(t,"iterate",to),Rt(e)?t:t.map(Wt))}function fa(e){return ct(e=Me(e),"iterate",to),e}function sn(e,t){return $n(e)?_s(Zn(e)?Wt(t):t):Wt(t)}const Zd={__proto__:null,[Symbol.iterator](){return Oa(this,Symbol.iterator,e=>sn(this,e))},concat(...e){return is(this).concat(...e.map(t=>ve(t)?is(t):t))},entries(){return Oa(this,"entries",e=>(e[1]=sn(this,e[1]),e))},every(e,t){return hn(this,"every",e,t,void 0,arguments)},filter(e,t){return hn(this,"filter",e,t,n=>n.map(s=>sn(this,s)),arguments)},find(e,t){return hn(this,"find",e,t,n=>sn(this,n),arguments)},findIndex(e,t){return hn(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return hn(this,"findLast",e,t,n=>sn(this,n),arguments)},findLastIndex(e,t){return hn(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return hn(this,"forEach",e,t,void 0,arguments)},includes(...e){return Ta(this,"includes",e)},indexOf(...e){return Ta(this,"indexOf",e)},join(e){return is(this).join(e)},lastIndexOf(...e){return Ta(this,"lastIndexOf",e)},map(e,t){return hn(this,"map",e,t,void 0,arguments)},pop(){return Ls(this,"pop")},push(...e){return Ls(this,"push",e)},reduce(e,...t){return Ti(this,"reduce",e,t)},reduceRight(e,...t){return Ti(this,"reduceRight",e,t)},shift(){return Ls(this,"shift")},some(e,t){return hn(this,"some",e,t,void 0,arguments)},splice(...e){return Ls(this,"splice",e)},toReversed(){return is(this).toReversed()},toSorted(e){return is(this).toSorted(e)},toSpliced(...e){return is(this).toSpliced(...e)},unshift(...e){return Ls(this,"unshift",e)},values(){return Oa(this,"values",e=>sn(this,e))}};function Oa(e,t,n){const s=fa(e),o=s[t]();return s!==e&&!Rt(e)&&(o._next=o.next,o.next=()=>{const a=o._next();return a.done||(a.value=n(a.value)),a}),o}const eh=Array.prototype;function hn(e,t,n,s,o,a){const r=fa(e),i=r!==e&&!Rt(e),l=r[t];if(l!==eh[t]){const d=l.apply(e,a);return i?Wt(d):d}let c=n;r!==e&&(i?c=function(d,h){return n.call(this,sn(e,d),h,e)}:n.length>2&&(c=function(d,h){return n.call(this,d,h,e)}));const u=l.call(r,c,s);return i&&o?o(u):u}function Ti(e,t,n,s){const o=fa(e),a=o!==e&&!Rt(e);let r=n,i=!1;o!==e&&(a?(i=s.length===0,r=function(c,u,d){return i&&(i=!1,c=sn(e,c)),n.call(this,c,sn(e,u),d,e)}):n.length>3&&(r=function(c,u,d){return n.call(this,c,u,d,e)}));const l=o[t](r,...s);return i?sn(e,l):l}function Ta(e,t,n){const s=Me(e);ct(s,"iterate",to);const o=s[t](...n);return(o===-1||o===!1)&&Jr(n[0])?(n[0]=Me(n[0]),s[t](...n)):o}function Ls(e,t,n=[]){xn(),Kr();const s=Me(e)[t].apply(e,n);return Wr(),kn(),s}const th=zr("__proto__,__v_isRef,__isVue"),Sc=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Kt));function nh(e){Kt(e)||(e=String(e));const t=Me(this);return ct(t,"has",e),t.hasOwnProperty(e)}class _c{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,s){if(n==="__v_skip")return t.__v_skip;const o=this._isReadonly,a=this._isShallow;if(n==="__v_isReactive")return!o;if(n==="__v_isReadonly")return o;if(n==="__v_isShallow")return a;if(n==="__v_raw")return s===(o?a?hh:Oc:a?Ac:Cc).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(s)?t:void 0;const r=ve(t);if(!o){let l;if(r&&(l=Zd[n]))return l;if(n==="hasOwnProperty")return nh}const i=Reflect.get(t,n,mt(t)?t:s);if((Kt(n)?Sc.has(n):th(n))||(o||ct(t,"get",n),a))return i;if(mt(i)){const l=r&&qr(n)?i:i.value;return o&&je(l)?ir(l):l}return je(i)?o?ir(i):Pe(i):i}}class Ec extends _c{constructor(t=!1){super(!1,t)}set(t,n,s,o){let a=t[n];const r=ve(t)&&qr(n);if(!this._isShallow){const c=$n(a);if(!Rt(s)&&!$n(s)&&(a=Me(a),s=Me(s)),!r&&mt(a)&&!mt(s))return c||(a.value=s),!0}const i=r?Number(n)<t.length:Ie(t,n),l=Reflect.set(t,n,s,mt(t)?t:o);return t===Me(o)&&l&&(i?ot(s,a)&&bn(t,"set",n,s):bn(t,"add",n,s)),l}deleteProperty(t,n){const s=Ie(t,n);t[n];const o=Reflect.deleteProperty(t,n);return o&&s&&bn(t,"delete",n,void 0),o}has(t,n){const s=Reflect.has(t,n);return(!Kt(n)||!Sc.has(n))&&ct(t,"has",n),s}ownKeys(t){return ct(t,"iterate",ve(t)?"length":Qn),Reflect.ownKeys(t)}}class sh extends _c{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const oh=new Ec,ah=new sh,rh=new Ec(!0);const rr=e=>e,$o=e=>Reflect.getPrototypeOf(e);function ih(e,t,n){return function(...s){const o=this.__v_raw,a=Me(o),r=vs(a),i=e==="entries"||e===Symbol.iterator&&r,l=e==="keys"&&r,c=o[e](...s),u=n?rr:t?_s:Wt;return!t&&ct(a,"iterate",l?ar:Qn),tt(Object.create(c),{next(){const{value:d,done:h}=c.next();return h?{value:d,done:h}:{value:i?[u(d[0]),u(d[1])]:u(d),done:h}}})}}function So(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function lh(e,t){const n={get(o){const a=this.__v_raw,r=Me(a),i=Me(o);e||(ot(o,i)&&ct(r,"get",o),ct(r,"get",i));const{has:l}=$o(r),c=t?rr:e?_s:Wt;if(l.call(r,o))return c(a.get(o));if(l.call(r,i))return c(a.get(i));a!==r&&a.get(o)},get size(){const o=this.__v_raw;return!e&&ct(Me(o),"iterate",Qn),o.size},has(o){const a=this.__v_raw,r=Me(a),i=Me(o);return e||(ot(o,i)&&ct(r,"has",o),ct(r,"has",i)),o===i?a.has(o):a.has(o)||a.has(i)},forEach(o,a){const r=this,i=r.__v_raw,l=Me(i),c=t?rr:e?_s:Wt;return!e&&ct(l,"iterate",Qn),i.forEach((u,d)=>o.call(a,c(u),c(d),r))}};return tt(n,e?{add:So("add"),set:So("set"),delete:So("delete"),clear:So("clear")}:{add(o){const a=Me(this),r=$o(a),i=Me(o),l=!t&&!Rt(o)&&!$n(o)?i:o;return r.has.call(a,l)||ot(o,l)&&r.has.call(a,o)||ot(i,l)&&r.has.call(a,i)||(a.add(l),bn(a,"add",l,l)),this},set(o,a){!t&&!Rt(a)&&!$n(a)&&(a=Me(a));const r=Me(this),{has:i,get:l}=$o(r);let c=i.call(r,o);c||(o=Me(o),c=i.call(r,o));const u=l.call(r,o);return r.set(o,a),c?ot(a,u)&&bn(r,"set",o,a):bn(r,"add",o,a),this},delete(o){const a=Me(this),{has:r,get:i}=$o(a);let l=r.call(a,o);l||(o=Me(o),l=r.call(a,o)),i&&i.call(a,o);const c=a.delete(o);return l&&bn(a,"delete",o,void 0),c},clear(){const o=Me(this),a=o.size!==0,r=o.clear();return a&&bn(o,"clear",void 0,void 0),r}}),["keys","values","entries",Symbol.iterator].forEach(o=>{n[o]=ih(o,e,t)}),n}function Yr(e,t){const n=lh(e,t);return(s,o,a)=>o==="__v_isReactive"?!e:o==="__v_isReadonly"?e:o==="__v_raw"?s:Reflect.get(Ie(n,o)&&o in s?n:s,o,a)}const ch={get:Yr(!1,!1)},uh={get:Yr(!1,!0)},dh={get:Yr(!0,!1)};const Cc=new WeakMap,Ac=new WeakMap,Oc=new WeakMap,hh=new WeakMap;function ph(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Pe(e){return $n(e)?e:Xr(e,!1,oh,ch,Cc)}function Tc(e){return Xr(e,!1,rh,uh,Ac)}function ir(e){return Xr(e,!0,ah,dh,Oc)}function Xr(e,t,n,s,o){if(!je(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const a=o.get(e);if(a)return a;const r=ph(Pd(e));if(r===0)return e;const i=new Proxy(e,r===2?s:n);return o.set(e,i),i}function Zn(e){return $n(e)?Zn(e.__v_raw):!!(e&&e.__v_isReactive)}function $n(e){return!!(e&&e.__v_isReadonly)}function Rt(e){return!!(e&&e.__v_isShallow)}function Jr(e){return e?!!e.__v_raw:!1}function Me(e){const t=e&&e.__v_raw;return t?Me(t):e}function fh(e){return!Ie(e,"__v_skip")&&Object.isExtensible(e)&&dc(e,"__v_skip",!0),e}const Wt=e=>je(e)?Pe(e):e,_s=e=>je(e)?ir(e):e;function mt(e){return e?e.__v_isRef===!0:!1}function L(e){return Mc(e,!1)}function Yn(e){return Mc(e,!0)}function Mc(e,t){return mt(e)?e:new mh(e,t)}class mh{constructor(t,n){this.dep=new pa,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Me(t),this._value=n?t:Wt(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,s=this.__v_isShallow||Rt(t)||$n(t);t=s?t:Me(t),ot(t,n)&&(this._rawValue=t,this._value=s?t:Wt(t),this.dep.trigger())}}function m(e){return mt(e)?e.value:e}const gh={get:(e,t,n)=>t==="__v_raw"?e:m(Reflect.get(e,t,n)),set:(e,t,n,s)=>{const o=e[t];return mt(o)&&!mt(n)?(o.value=n,!0):Reflect.set(e,t,n,s)}};function Ic(e){return Zn(e)?e:new Proxy(e,gh)}class bh{constructor(t){this.__v_isRef=!0,this._value=void 0;const n=this.dep=new pa,{get:s,set:o}=t(n.track.bind(n),n.trigger.bind(n));this._get=s,this._set=o}get value(){return this._value=this._get()}set value(t){this._set(t)}}function vh(e){return new bh(e)}class yh{constructor(t,n,s){this.fn=t,this.setter=n,this._value=void 0,this.dep=new pa(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=eo-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Le!==this)return vc(this,!0),!0}get value(){const t=this.dep.track();return xc(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function wh(e,t,n=!1){let s,o;return xe(e)?s=e:(s=e.get,o=e.set),new yh(s,o,n)}const _o={},Ho=new WeakMap;let Wn;function xh(e,t=!1,n=Wn){if(n){let s=Ho.get(n);s||Ho.set(n,s=[]),s.push(e)}}function kh(e,t,n=Ce){const{immediate:s,deep:o,once:a,scheduler:r,augmentJob:i,call:l}=n,c=E=>o?E:Rt(E)||o===!1||o===0?vn(E,1):vn(E);let u,d,h,p,g=!1,b=!1;if(mt(e)?(d=()=>e.value,g=Rt(e)):Zn(e)?(d=()=>c(e),g=!0):ve(e)?(b=!0,g=e.some(E=>Zn(E)||Rt(E)),d=()=>e.map(E=>{if(mt(E))return E.value;if(Zn(E))return c(E);if(xe(E))return l?l(E,2):E()})):xe(e)?t?d=l?()=>l(e,2):e:d=()=>{if(h){xn();try{h()}finally{kn()}}const E=Wn;Wn=u;try{return l?l(e,3,[p]):e(p)}finally{Wn=E}}:d=rn,t&&o){const E=d,D=o===!0?1/0:o;d=()=>vn(E(),D)}const w=Xd(),v=()=>{u.stop(),w&&w.active&&Ur(w.effects,u)};if(a&&t){const E=t;t=(...D)=>{const X=E(...D);return v(),X}}let x=b?new Array(e.length).fill(_o):_o;const $=E=>{if(!(!(u.flags&1)||!u.dirty&&!E))if(t){const D=u.run();if(E||o||g||(b?D.some((X,le)=>ot(X,x[le])):ot(D,x))){h&&h();const X=Wn;Wn=u;try{const le=[D,x===_o?void 0:b&&x[0]===_o?[]:x,p];x=D,l?l(t,3,le):t(...le)}finally{Wn=X}}}else u.run()};return i&&i($),u=new gc(d),u.scheduler=r?()=>r($,!1):$,p=E=>xh(E,!1,u),h=u.onStop=()=>{const E=Ho.get(u);if(E){if(l)l(E,4);else for(const D of E)D();Ho.delete(u)}},t?s?$(!0):x=u.run():r?r($.bind(null,!0),!0):u.run(),v.pause=u.pause.bind(u),v.resume=u.resume.bind(u),v.stop=v,v}function vn(e,t=1/0,n){if(t<=0||!je(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,mt(e))vn(e.value,t,n);else if(ve(e))for(let s=0;s<e.length;s++)vn(e[s],t,n);else if(la(e)||vs(e))e.forEach(s=>{vn(s,t,n)});else if(uc(e)){for(const s in e)vn(e[s],t,n);for(const s of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,s)&&vn(e[s],t,n)}return e}/**
* @vue/runtime-core v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function po(e,t,n,s){try{return s?e(...s):e()}catch(o){ma(o,t,n)}}function Gt(e,t,n,s){if(xe(e)){const o=po(e,t,n,s);return o&&lc(o)&&o.catch(a=>{ma(a,t,n)}),o}if(ve(e)){const o=[];for(let a=0;a<e.length;a++)o.push(Gt(e[a],t,n,s));return o}}function ma(e,t,n,s=!0){const o=t?t.vnode:null,{errorHandler:a,throwUnhandledErrorInProduction:r}=t&&t.appContext.config||Ce;if(t){let i=t.parent;const l=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;i;){const u=i.ec;if(u){for(let d=0;d<u.length;d++)if(u[d](e,l,c)===!1)return}i=i.parent}if(a){xn(),po(a,null,10,[e,l,c]),kn();return}}$h(e,n,o,s,r)}function $h(e,t,n,s=!0,o=!1){if(o)throw e;console.error(e)}const yt=[];let nn=-1;const ys=[];let Dn=null,hs=0;const jc=Promise.resolve();let Vo=null;function os(e){const t=Vo||jc;return e?t.then(this?e.bind(this):e):t}function Sh(e){let t=nn+1,n=yt.length;for(;t<n;){const s=t+n>>>1,o=yt[s],a=no(o);a<e||a===e&&o.flags&2?t=s+1:n=s}return t}function Qr(e){if(!(e.flags&1)){const t=no(e),n=yt[yt.length-1];!n||!(e.flags&2)&&t>=no(n)?yt.push(e):yt.splice(Sh(t),0,e),e.flags|=1,Rc()}}function Rc(){Vo||(Vo=jc.then(Lc))}function _h(e){ve(e)?ys.push(...e):Dn&&e.id===-1?Dn.splice(hs+1,0,e):e.flags&1||(ys.push(e),e.flags|=1),Rc()}function Mi(e,t,n=nn+1){for(;n<yt.length;n++){const s=yt[n];if(s&&s.flags&2){if(e&&s.id!==e.uid)continue;yt.splice(n,1),n--,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function Dc(e){if(ys.length){const t=[...new Set(ys)].sort((n,s)=>no(n)-no(s));if(ys.length=0,Dn){Dn.push(...t);return}for(Dn=t,hs=0;hs<Dn.length;hs++){const n=Dn[hs];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Dn=null,hs=0}}const no=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Lc(e){try{for(nn=0;nn<yt.length;nn++){const t=yt[nn];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),po(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;nn<yt.length;nn++){const t=yt[nn];t&&(t.flags&=-2)}nn=-1,yt.length=0,Dc(),Vo=null,(yt.length||ys.length)&&Lc()}}let it=null,Nc=null;function zo(e){const t=it;return it=e,Nc=e&&e.type.__scopeId||null,t}function T(e,t=it,n){if(!t||e._n)return e;const s=(...o)=>{s._d&&Wo(-1);const a=zo(t),r=wn.length;let i;try{i=e(...o)}finally{for(let l=wn.length;l>r;l--)oi();zo(a),s._d&&Wo(1)}return i};return s._n=!0,s._c=!0,s._d=!0,s}function ws(e,t){if(it===null)return e;const n=wa(it),s=e.dirs||(e.dirs=[]);for(let o=0;o<t.length;o++){let[a,r,i,l=Ce]=t[o];a&&(xe(a)&&(a={mounted:a,updated:a}),a.deep&&vn(r),s.push({dir:a,instance:n,value:r,oldValue:void 0,arg:i,modifiers:l}))}return e}function zn(e,t,n,s){const o=e.dirs,a=t&&t.dirs;for(let r=0;r<o.length;r++){const i=o[r];a&&(i.oldValue=a[r].value);let l=i.dir[s];l&&(xn(),Gt(l,n,8,[e.el,i,e,t]),kn())}}function No(e,t){if(ut){let n=ut.provides;const s=ut.parent&&ut.parent.provides;s===n&&(n=ut.provides=Object.create(s)),n[e]=t}}function zt(e,t,n=!1){const s=du();if(s||ks){let o=ks?ks._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(o&&e in o)return o[e];if(arguments.length>1)return n&&xe(t)?t.call(s&&s.proxy):t}}const Eh=Symbol.for("v-scx"),Ch=()=>zt(Eh);function Ah(e,t){return Zr(e,null,{flush:"sync"})}function Ae(e,t,n){return Zr(e,t,n)}function Zr(e,t,n=Ce){const{immediate:s,deep:o,flush:a,once:r}=n,i=tt({},n),l=t&&s||!t&&a!=="post";let c;if(ao){if(a==="sync"){const p=Ch();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){const p=()=>{};return p.stop=rn,p.resume=rn,p.pause=rn,p}}const u=ut;i.call=(p,g,b)=>Gt(p,u,g,b);let d=!1;a==="post"?i.scheduler=p=>{xt(p,u&&u.suspense)}:a!=="sync"&&(d=!0,i.scheduler=(p,g)=>{g?p():Qr(p)}),i.augmentJob=p=>{t&&(p.flags|=4),d&&(p.flags|=2,u&&(p.id=u.uid,p.i=u))};const h=kh(e,t,i);return ao&&(c?c.push(h):l&&h()),h}function Oh(e,t,n){const s=this.proxy,o=Be(e)?e.includes(".")?Pc(s,e):()=>s[e]:e.bind(s,s);let a;xe(t)?a=t:(a=t.handler,n=t);const r=fo(this),i=Zr(o,a.bind(s),n);return r(),i}function Pc(e,t){const n=t.split(".");return()=>{let s=e;for(let o=0;o<n.length&&s;o++)s=s[n[o]];return s}}const Th=Symbol("_vte"),Mh=e=>e.__isTeleport,Ma=Symbol("_leaveCb");function ei(e,t){e.shapeFlag&6&&e.component?(e.transition=t,ei(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function Q(e,t){return xe(e)?tt({name:e.name},t,{setup:e}):e}function Fc(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Ii(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const Uo=new WeakMap;function Ws(e,t,n,s,o=!1){if(ve(e)){e.forEach((b,w)=>Ws(b,t&&(ve(t)?t[w]:t),n,s,o));return}if(xs(s)&&!o){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Ws(e,t,n,s.component.subTree);return}const a=s.shapeFlag&4?wa(s.component):s.el,r=o?null:a,{i,r:l}=e,c=t&&t.r,u=i.refs===Ce?i.refs={}:i.refs,d=i.setupState,h=Me(d),p=d===Ce?ic:b=>Ii(u,b)?!1:Ie(h,b),g=(b,w)=>!(w&&Ii(u,w));if(c!=null&&c!==l){if(ji(t),Be(c))u[c]=null,p(c)&&(d[c]=null);else if(mt(c)){const b=t;g(c,b.k)&&(c.value=null),b.k&&(u[b.k]=null)}}if(xe(l))po(l,i,12,[r,u]);else{const b=Be(l),w=mt(l);if(b||w){const v=()=>{if(e.f){const x=b?p(l)?d[l]:u[l]:g()||!e.k?l.value:u[e.k];if(o)ve(x)&&Ur(x,a);else if(ve(x))x.includes(a)||x.push(a);else if(b)u[l]=[a],p(l)&&(d[l]=u[l]);else{const $=[a];g(l,e.k)&&(l.value=$),e.k&&(u[e.k]=$)}}else b?(u[l]=r,p(l)&&(d[l]=r)):w&&(g(l,e.k)&&(l.value=r),e.k&&(u[e.k]=r))};if(r){const x=()=>{v(),Uo.delete(e)};x.id=-1,Uo.set(e,x),xt(x,n)}else ji(e),v()}}}function ji(e){const t=Uo.get(e);t&&(t.flags|=8,Uo.delete(e))}ha().requestIdleCallback;ha().cancelIdleCallback;const xs=e=>!!e.type.__asyncLoader,Bc=e=>e.type.__isKeepAlive;function Ih(e,t){Hc(e,"a",t)}function jh(e,t){Hc(e,"da",t)}function Hc(e,t,n=ut){const s=e.__wdc||(e.__wdc=()=>{let o=n;for(;o;){if(o.isDeactivated)return;o=o.parent}return e()});if(ga(t,s,n),n){let o=n.parent;for(;o&&o.parent;)Bc(o.parent.vnode)&&Rh(s,t,n,o),o=o.parent}}function Rh(e,t,n,s){const o=ga(t,e,s,!0);ti(()=>{Ur(s[t],o)},n)}function ga(e,t,n=ut,s=!1){if(n){const o=n[e]||(n[e]=[]),a=t.__weh||(t.__weh=(...r)=>{xn();const i=fo(n),l=Gt(t,n,e,r);return i(),kn(),l});return s?o.unshift(a):o.push(a),a}}const An=e=>(t,n=ut)=>{(!ao||e==="sp")&&ga(e,(...s)=>t(...s),n)},Dh=An("bm"),Os=An("m"),Lh=An("bu"),Nh=An("u"),ba=An("bum"),ti=An("um"),Ph=An("sp"),Fh=An("rtg"),Bh=An("rtc");function Hh(e,t=ut){ga("ec",e,t)}const Vh="components",Vc=Symbol.for("v-ndc");function zc(e){return Be(e)?zh(Vh,e,!1)||e:e||Vc}function zh(e,t,n=!0,s=!1){const o=it||ut;if(o){const a=o.type;{const i=_p(a,!1);if(i&&(i===t||i===ft(t)||i===ua(ft(t))))return a}const r=Ri(o[e]||a[e],t)||Ri(o.appContext[e],t);return!r&&s?a:r}}function Ri(e,t){return e&&(e[t]||e[ft(t)]||e[ua(ft(t))])}function oe(e,t,n,s){let o;const a=n,r=ve(e);if(r||Be(e)){const i=r&&Zn(e);let l=!1,c=!1;i&&(l=!Rt(e),c=$n(e),e=fa(e)),o=new Array(e.length);for(let u=0,d=e.length;u<d;u++)o[u]=t(l?c?_s(Wt(e[u])):Wt(e[u]):e[u],u,void 0,a)}else if(typeof e=="number"){o=new Array(e);for(let i=0;i<e;i++)o[i]=t(i+1,i,void 0,a)}else if(je(e))if(e[Symbol.iterator])o=Array.from(e,(i,l)=>t(i,l,void 0,a));else{const i=Object.keys(e);o=new Array(i.length);for(let l=0,c=i.length;l<c;l++){const u=i[l];o[l]=t(e[u],u,l,a)}}else o=[];return o}function yn(e,t,n={},s,o,a){if(it.ce||it.parent&&xs(it.parent)&&it.parent.ce){const c=n,u=Object.keys(c).length>0;return t!=="default"&&(c.name=t),y(),G(W,null,[A("slot",c,s)],u?-2:64)}let r=e[t];r&&r._c&&(r._d=!1);const i=wn.length;y();let l;try{const c=r&&Uc(r(n)),u=n.key||a||c&&c.key;l=G(W,{key:(u&&!Kt(u)?u:`_${t}`)+(!c&&s?"_fb":"")},c||(s?s():[]),c&&e._===1?64:-2)}catch(c){for(let u=wn.length;u>i;u--)oi();throw c}finally{r&&r._c&&(r._d=!0)}return l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),l}function Uc(e){return e.some(t=>oo(t)?!(t.type===_n||t.type===W&&!Uc(t.children)):!0)?e:null}const lr=e=>e?hu(e)?wa(e):lr(e.parent):null,Gs=tt(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>lr(e.parent),$root:e=>lr(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Kc(e),$forceUpdate:e=>e.f||(e.f=()=>{Qr(e.update)}),$nextTick:e=>e.n||(e.n=os.bind(e.proxy)),$watch:e=>Oh.bind(e)}),Ia=(e,t)=>e!==Ce&&!e.__isScriptSetup&&Ie(e,t),Uh={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:s,data:o,props:a,accessCache:r,type:i,appContext:l}=e;if(t[0]!=="$"){const h=r[t];if(h!==void 0)switch(h){case 1:return s[t];case 2:return o[t];case 4:return n[t];case 3:return a[t]}else{if(Ia(s,t))return r[t]=1,s[t];if(o!==Ce&&Ie(o,t))return r[t]=2,o[t];if(Ie(a,t))return r[t]=3,a[t];if(n!==Ce&&Ie(n,t))return r[t]=4,n[t];cr&&(r[t]=0)}}const c=Gs[t];let u,d;if(c)return t==="$attrs"&&ct(e.attrs,"get",""),c(e);if((u=i.__cssModules)&&(u=u[t]))return u;if(n!==Ce&&Ie(n,t))return r[t]=4,n[t];if(d=l.config.globalProperties,Ie(d,t))return d[t]},set({_:e},t,n){const{data:s,setupState:o,ctx:a}=e;return Ia(o,t)?(o[t]=n,!0):s!==Ce&&Ie(s,t)?(s[t]=n,!0):Ie(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(a[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:s,appContext:o,props:a,type:r}},i){let l;return!!(n[i]||e!==Ce&&i[0]!=="$"&&Ie(e,i)||Ia(t,i)||Ie(a,i)||Ie(s,i)||Ie(Gs,i)||Ie(o.config.globalProperties,i)||(l=r.__cssModules)&&l[i])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:Ie(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function qo(e){return ve(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}function Sn(e,t){return!e||!t?e||t:ve(e)&&ve(t)?e.concat(t):tt({},qo(e),qo(t))}let cr=!0;function qh(e){const t=Kc(e),n=e.proxy,s=e.ctx;cr=!1,t.beforeCreate&&Di(t.beforeCreate,e,"bc");const{data:o,computed:a,methods:r,watch:i,provide:l,inject:c,created:u,beforeMount:d,mounted:h,beforeUpdate:p,updated:g,activated:b,deactivated:w,beforeDestroy:v,beforeUnmount:x,destroyed:$,unmounted:E,render:D,renderTracked:X,renderTriggered:le,errorCaptured:z,serverPrefetch:B,expose:P,inheritAttrs:I,components:re,directives:V,filters:ne}=t;if(c&&Kh(c,s,null),r)for(const he in r){const K=r[he];xe(K)&&(s[he]=K.bind(n))}if(o){const he=o.call(n,n);je(he)&&(e.data=Pe(he))}if(cr=!0,a)for(const he in a){const K=a[he],ue=xe(K)?K.bind(n,n):xe(K.get)?K.get.bind(n,n):rn,Se=!xe(K)&&xe(K.set)?K.set.bind(n):rn,nt=S({get:ue,set:Se});Object.defineProperty(s,he,{enumerable:!0,configurable:!0,get:()=>nt.value,set:Y=>nt.value=Y})}if(i)for(const he in i)qc(i[he],s,n,he);if(l){const he=xe(l)?l.call(n):l;Reflect.ownKeys(he).forEach(K=>{No(K,he[K])})}u&&Di(u,e,"c");function Z(he,K){ve(K)?K.forEach(ue=>he(ue.bind(n))):K&&he(K.bind(n))}if(Z(Dh,d),Z(Os,h),Z(Lh,p),Z(Nh,g),Z(Ih,b),Z(jh,w),Z(Hh,z),Z(Bh,X),Z(Fh,le),Z(ba,x),Z(ti,E),Z(Ph,B),ve(P))if(P.length){const he=e.exposed||(e.exposed={});P.forEach(K=>{Object.defineProperty(he,K,{get:()=>n[K],set:ue=>n[K]=ue,enumerable:!0})})}else e.exposed||(e.exposed={});D&&e.render===rn&&(e.render=D),I!=null&&(e.inheritAttrs=I),re&&(e.components=re),V&&(e.directives=V),B&&Fc(e)}function Kh(e,t,n=rn){ve(e)&&(e=ur(e));for(const s in e){const o=e[s];let a;je(o)?"default"in o?a=zt(o.from||s,o.default,!0):a=zt(o.from||s):a=zt(o),mt(a)?Object.defineProperty(t,s,{enumerable:!0,configurable:!0,get:()=>a.value,set:r=>a.value=r}):t[s]=a}}function Di(e,t,n){Gt(ve(e)?e.map(s=>s.bind(t.proxy)):e.bind(t.proxy),t,n)}function qc(e,t,n,s){let o=s.includes(".")?Pc(n,s):()=>n[s];if(Be(e)){const a=t[e];xe(a)&&Ae(o,a)}else if(xe(e))Ae(o,e.bind(n));else if(je(e))if(ve(e))e.forEach(a=>qc(a,t,n,s));else{const a=xe(e.handler)?e.handler.bind(n):t[e.handler];xe(a)&&Ae(o,a,e)}}function Kc(e){const t=e.type,{mixins:n,extends:s}=t,{mixins:o,optionsCache:a,config:{optionMergeStrategies:r}}=e.appContext,i=a.get(t);let l;return i?l=i:!o.length&&!n&&!s?l=t:(l={},o.length&&o.forEach(c=>Ko(l,c,r,!0)),Ko(l,t,r)),je(t)&&a.set(t,l),l}function Ko(e,t,n,s=!1){const{mixins:o,extends:a}=t;a&&Ko(e,a,n,!0),o&&o.forEach(r=>Ko(e,r,n,!0));for(const r in t)if(!(s&&r==="expose")){const i=Wh[r]||n&&n[r];e[r]=i?i(e[r],t[r]):t[r]}return e}const Wh={data:Li,props:Ni,emits:Ni,methods:Hs,computed:Hs,beforeCreate:gt,created:gt,beforeMount:gt,mounted:gt,beforeUpdate:gt,updated:gt,beforeDestroy:gt,beforeUnmount:gt,destroyed:gt,unmounted:gt,activated:gt,deactivated:gt,errorCaptured:gt,serverPrefetch:gt,components:Hs,directives:Hs,watch:Yh,provide:Li,inject:Gh};function Li(e,t){return t?e?function(){return tt(xe(e)?e.call(this,this):e,xe(t)?t.call(this,this):t)}:t:e}function Gh(e,t){return Hs(ur(e),ur(t))}function ur(e){if(ve(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function gt(e,t){return e?[...new Set([].concat(e,t))]:t}function Hs(e,t){return e?tt(Object.create(null),e,t):t}function Ni(e,t){return e?ve(e)&&ve(t)?[...new Set([...e,...t])]:tt(Object.create(null),qo(e),qo(t??{})):t}function Yh(e,t){if(!e)return t;if(!t)return e;const n=tt(Object.create(null),e);for(const s in t)n[s]=gt(e[s],t[s]);return n}function Wc(){return{app:null,config:{isNativeTag:ic,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Xh=0;function Jh(e,t){return function(s,o=null){xe(s)||(s=tt({},s)),o!=null&&!je(o)&&(o=null);const a=Wc(),r=new WeakSet,i=[];let l=!1;const c=a.app={_uid:Xh++,_component:s,_props:o,_container:null,_context:a,_instance:null,version:Cp,get config(){return a.config},set config(u){},use(u,...d){return r.has(u)||(u&&xe(u.install)?(r.add(u),u.install(c,...d)):xe(u)&&(r.add(u),u(c,...d))),c},mixin(u){return a.mixins.includes(u)||a.mixins.push(u),c},component(u,d){return d?(a.components[u]=d,c):a.components[u]},directive(u,d){return d?(a.directives[u]=d,c):a.directives[u]},mount(u,d,h){if(!l){const p=c._ceVNode||A(s,o);return p.appContext=a,h===!0?h="svg":h===!1&&(h=void 0),e(p,u,h),l=!0,c._container=u,u.__vue_app__=c,wa(p.component)}},onUnmount(u){i.push(u)},unmount(){l&&(Gt(i,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(u,d){return a.provides[u]=d,c},runWithContext(u){const d=ks;ks=c;try{return u()}finally{ks=d}}};return c}}let ks=null;function as(e,t,n=Ce){const s=du(),o=ft(t),a=Cn(t),r=Gc(e,o),i=vh((l,c)=>{let u,d=Ce,h;return Ah(()=>{const p=e[o];ot(u,p)&&(u=p,c())}),{get(){return l(),n.get?n.get(u):u},set(p){const g=n.set?n.set(p):p;if(!ot(g,u)&&!(d!==Ce&&ot(p,d)))return;const b=s.vnode.props,w=!!(b&&(t in b||o in b||a in b)&&(`onUpdate:${t}`in b||`onUpdate:${o}`in b||`onUpdate:${a}`in b));w||(u=p,c()),s.emit(`update:${t}`,g),ot(p,d)&&(ot(p,g)&&!ot(g,h)||w&&d!==Ce&&!ot(g,u))&&c(),d=p,h=g}}});return i[Symbol.iterator]=()=>{let l=0;return{next(){return l<2?{value:l++?r||Ce:i,done:!1}:{done:!0}}}},i}const Gc=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${ft(t)}Modifiers`]||e[`${Cn(t)}Modifiers`];function Qh(e,t,...n){if(e.isUnmounted)return;const s=e.vnode.props||Ce;let o=n;const a=t.startsWith("update:"),r=a&&Gc(s,t.slice(7));r&&(r.trim&&(o=n.map(u=>Be(u)?u.trim():u)),r.number&&(o=n.map(da)));let i,l=s[i=Ea(t)]||s[i=Ea(ft(t))];!l&&a&&(l=s[i=Ea(Cn(t))]),l&&Gt(l,e,6,o);const c=s[i+"Once"];if(c){if(!e.emitted)e.emitted={};else if(e.emitted[i])return;e.emitted[i]=!0,Gt(c,e,6,o)}}const Zh=new WeakMap;function Yc(e,t,n=!1){const s=n?Zh:t.emitsCache,o=s.get(e);if(o!==void 0)return o;const a=e.emits;let r={},i=!1;if(!xe(e)){const l=c=>{const u=Yc(c,t,!0);u&&(i=!0,tt(r,u))};!n&&t.mixins.length&&t.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!a&&!i?(je(e)&&s.set(e,null),null):(ve(a)?a.forEach(l=>r[l]=null):tt(r,a),je(e)&&s.set(e,r),r)}function va(e,t){return!e||!ra(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),Ie(e,t[0].toLowerCase()+t.slice(1))||Ie(e,Cn(t))||Ie(e,t))}function Pi(e){const{type:t,vnode:n,proxy:s,withProxy:o,propsOptions:[a],slots:r,attrs:i,emit:l,render:c,renderCache:u,props:d,data:h,setupState:p,ctx:g,inheritAttrs:b}=e,w=zo(e);let v,x;try{if(n.shapeFlag&4){const E=o||s,D=E;v=on(c.call(D,E,u,d,p,h,g)),x=i}else{const E=t;v=on(E.length>1?E(d,{attrs:i,slots:r,emit:l}):E(d,null)),x=t.props?i:ep(i)}}catch(E){wn.length=0,ma(E,e,1),v=A(_n)}let $=v;if(x&&b!==!1){const E=Object.keys(x),{shapeFlag:D}=$;E.length&&D&7&&(a&&E.some(ia)&&(x=tp(x,a)),$=Es($,x,!1,!0))}return n.dirs&&($=Es($,null,!1,!0),$.dirs=$.dirs?$.dirs.concat(n.dirs):n.dirs),n.transition&&ei($,n.transition),v=$,zo(w),v}const ep=e=>{let t;for(const n in e)(n==="class"||n==="style"||ra(n))&&((t||(t={}))[n]=e[n]);return t},tp=(e,t)=>{const n={};for(const s in e)(!ia(s)||!(s.slice(9)in t))&&(n[s]=e[s]);return n};function np(e,t,n){const{props:s,children:o,component:a}=e,{props:r,children:i,patchFlag:l}=t,c=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return s?Fi(s,r,c):!!r;if(l&8){const u=t.dynamicProps;for(let d=0;d<u.length;d++){const h=u[d];if(Xc(r,s,h)&&!va(c,h))return!0}}}else return(o||i)&&(!i||!i.$stable)?!0:s===r?!1:s?r?Fi(s,r,c):!0:!!r;return!1}function Fi(e,t,n){const s=Object.keys(t);if(s.length!==Object.keys(e).length)return!0;for(let o=0;o<s.length;o++){const a=s[o];if(Xc(t,e,a)&&!va(n,a))return!0}return!1}function Xc(e,t,n){const s=e[n],o=t[n];return n==="style"&&je(s)&&je(o)?!ho(s,o):s!==o}function sp({vnode:e,parent:t,suspense:n},s){for(;t;){const o=t.subTree;if(o.suspense&&o.suspense.activeBranch===e&&(o.suspense.vnode.el=o.el=s,e=o),o===e)(e=t.vnode).el=s,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=s)}const Jc={},Qc=()=>Object.create(Jc),Zc=e=>Object.getPrototypeOf(e)===Jc;function op(e,t,n,s=!1){const o={},a=Qc();e.propsDefaults=Object.create(null),eu(e,t,o,a);for(const r in e.propsOptions[0])r in o||(o[r]=void 0);n?e.props=s?o:Tc(o):e.type.props?e.props=o:e.props=a,e.attrs=a}function ap(e,t,n,s){const{props:o,attrs:a,vnode:{patchFlag:r}}=e,i=Me(o),[l]=e.propsOptions;let c=!1;if((s||r>0)&&!(r&16)){if(r&8){const u=e.vnode.dynamicProps;for(let d=0;d<u.length;d++){let h=u[d];if(va(e.emitsOptions,h))continue;const p=t[h];if(l)if(Ie(a,h))p!==a[h]&&(a[h]=p,c=!0);else{const g=ft(h);o[g]=dr(l,i,g,p,e,!1)}else p!==a[h]&&(a[h]=p,c=!0)}}}else{eu(e,t,o,a)&&(c=!0);let u;for(const d in i)(!t||!Ie(t,d)&&((u=Cn(d))===d||!Ie(t,u)))&&(l?n&&(n[d]!==void 0||n[u]!==void 0)&&(o[d]=dr(l,i,d,void 0,e,!0)):delete o[d]);if(a!==i)for(const d in a)(!t||!Ie(t,d))&&(delete a[d],c=!0)}c&&bn(e.attrs,"set","")}function eu(e,t,n,s){const[o,a]=e.propsOptions;let r=!1,i;if(t)for(let l in t){if(Us(l))continue;const c=t[l];let u;o&&Ie(o,u=ft(l))?!a||!a.includes(u)?n[u]=c:(i||(i={}))[u]=c:va(e.emitsOptions,l)||(!(l in s)||c!==s[l])&&(s[l]=c,r=!0)}if(a){const l=Me(n),c=i||Ce;for(let u=0;u<a.length;u++){const d=a[u];n[d]=dr(o,l,d,c[d],e,!Ie(c,d))}}return r}function dr(e,t,n,s,o,a){const r=e[n];if(r!=null){const i=Ie(r,"default");if(i&&s===void 0){const l=r.default;if(r.type!==Function&&!r.skipFactory&&xe(l)){const{propsDefaults:c}=o;if(n in c)s=c[n];else{const u=fo(o);s=c[n]=l.call(null,t),u()}}else s=l;o.ce&&o.ce._setProp(n,s)}r[0]&&(a&&!i?s=!1:r[1]&&(s===""||s===Cn(n))&&(s=!0))}return s}const rp=new WeakMap;function tu(e,t,n=!1){const s=n?rp:t.propsCache,o=s.get(e);if(o)return o;const a=e.props,r={},i=[];let l=!1;if(!xe(e)){const u=d=>{l=!0;const[h,p]=tu(d,t,!0);tt(r,h),p&&i.push(...p)};!n&&t.mixins.length&&t.mixins.forEach(u),e.extends&&u(e.extends),e.mixins&&e.mixins.forEach(u)}if(!a&&!l)return je(e)&&s.set(e,bs),bs;if(ve(a))for(let u=0;u<a.length;u++){const d=ft(a[u]);Bi(d)&&(r[d]=Ce)}else if(a)for(const u in a){const d=ft(u);if(Bi(d)){const h=a[u],p=r[d]=ve(h)||xe(h)?{type:h}:tt({},h),g=p.type;let b=!1,w=!0;if(ve(g))for(let v=0;v<g.length;++v){const x=g[v],$=xe(x)&&x.name;if($==="Boolean"){b=!0;break}else $==="String"&&(w=!1)}else b=xe(g)&&g.name==="Boolean";p[0]=b,p[1]=w,(b||Ie(p,"default"))&&i.push(d)}}const c=[r,i];return je(e)&&s.set(e,c),c}function Bi(e){return e[0]!=="$"&&!Us(e)}const ni=e=>e==="_"||e==="_ctx"||e==="$stable",si=e=>ve(e)?e.map(on):[on(e)],ip=(e,t,n)=>{if(t._n)return t;const s=T((...o)=>si(t(...o)),n);return s._c=!1,s},nu=(e,t,n)=>{const s=e._ctx;for(const o in e){if(ni(o))continue;const a=e[o];if(xe(a))t[o]=ip(o,a,s);else if(a!=null){const r=si(a);t[o]=()=>r}}},su=(e,t)=>{const n=si(t);e.slots.default=()=>n},ou=(e,t,n)=>{for(const s in t)(n||!ni(s))&&(e[s]=t[s])},lp=(e,t,n)=>{const s=e.slots=Qc();if(e.vnode.shapeFlag&32){const o=t._;o?(ou(s,t,n),n&&dc(s,"_",o,!0)):nu(t,s)}else t&&su(e,t)},cp=(e,t,n)=>{const{vnode:s,slots:o}=e;let a=!0,r=Ce;if(s.shapeFlag&32){const i=t._;i?n&&i===1?a=!1:ou(o,t,n):(a=!t.$stable,nu(t,o)),r=t}else t&&(su(e,t),r={default:1});if(a)for(const i in o)!ni(i)&&r[i]==null&&delete o[i]},xt=fp;function up(e){return dp(e)}function dp(e,t){const n=ha();n.__VUE__=!0;const{insert:s,remove:o,patchProp:a,createElement:r,createText:i,createComment:l,setText:c,setElementText:u,parentNode:d,nextSibling:h,setScopeId:p=rn,insertStaticContent:g}=e,b=(_,C,M,F=null,U=null,N=null,ae=void 0,se=null,ee=!!C.dynamicChildren)=>{if(_===C)return;_&&!Ns(_,C)&&(F=H(_),Y(_,U,N,!0),_=null),C.patchFlag===-2&&(ee=!1,C.dynamicChildren=null);const{type:q,ref:ge,shapeFlag:ce}=C;switch(q){case ya:w(_,C,M,F);break;case _n:v(_,C,M,F);break;case Ra:_==null&&x(C,M,F,ae);break;case W:re(_,C,M,F,U,N,ae,se,ee);break;default:ce&1?D(_,C,M,F,U,N,ae,se,ee):ce&6?V(_,C,M,F,U,N,ae,se,ee):(ce&64||ce&128)&&q.process(_,C,M,F,U,N,ae,se,ee,fe)}ge!=null&&U?Ws(ge,_&&_.ref,N,C||_,!C):ge==null&&_&&_.ref!=null&&Ws(_.ref,null,N,_,!0)},w=(_,C,M,F)=>{if(_==null)s(C.el=i(C.children),M,F);else{const U=C.el=_.el;C.children!==_.children&&c(U,C.children)}},v=(_,C,M,F)=>{_==null?s(C.el=l(C.children||""),M,F):C.el=_.el},x=(_,C,M,F)=>{[_.el,_.anchor]=g(_.children,C,M,F,_.el,_.anchor)},$=({el:_,anchor:C},M,F)=>{let U;for(;_&&_!==C;)U=h(_),s(_,M,F),_=U;s(C,M,F)},E=({el:_,anchor:C})=>{let M;for(;_&&_!==C;)M=h(_),o(_),_=M;o(C)},D=(_,C,M,F,U,N,ae,se,ee)=>{if(C.type==="svg"?ae="svg":C.type==="math"&&(ae="mathml"),_==null)X(C,M,F,U,N,ae,se,ee);else{const q=_.el&&_.el._isVueCE?_.el:null;try{q&&q._beginPatch(),B(_,C,U,N,ae,se,ee)}finally{q&&q._endPatch()}}},X=(_,C,M,F,U,N,ae,se)=>{let ee,q;const{props:ge,shapeFlag:ce,transition:me,dirs:ye}=_;if(ee=_.el=r(_.type,N,ge&&ge.is,ge),ce&8?u(ee,_.children):ce&16&&z(_.children,ee,null,F,U,ja(_,N),ae,se),ye&&zn(_,null,F,"created"),le(ee,_,_.scopeId,ae,F),ge){for(const De in ge)De!=="value"&&!Us(De)&&a(ee,De,null,ge[De],N,F);"value"in ge&&a(ee,"value",null,ge.value,N),(q=ge.onVnodeBeforeMount)&&tn(q,F,_)}ye&&zn(_,null,F,"beforeMount");const _e=hp(U,me);_e&&me.beforeEnter(ee),s(ee,C,M),((q=ge&&ge.onVnodeMounted)||_e||ye)&&xt(()=>{try{q&&tn(q,F,_),_e&&me.enter(ee),ye&&zn(_,null,F,"mounted")}finally{}},U)},le=(_,C,M,F,U)=>{if(M&&p(_,M),F)for(let N=0;N<F.length;N++)p(_,F[N]);if(U){let N=U.subTree;if(C===N||lu(N.type)&&(N.ssContent===C||N.ssFallback===C)){const ae=U.vnode;le(_,ae,ae.scopeId,ae.slotScopeIds,U.parent)}}},z=(_,C,M,F,U,N,ae,se,ee=0)=>{for(let q=ee;q<_.length;q++){const ge=_[q]=se?gn(_[q]):on(_[q]);b(null,ge,C,M,F,U,N,ae,se)}},B=(_,C,M,F,U,N,ae)=>{const se=C.el=_.el;let{patchFlag:ee,dynamicChildren:q,dirs:ge}=C;ee|=_.patchFlag&16;const ce=_.props||Ce,me=C.props||Ce;let ye;if(M&&Un(M,!1),(ye=me.onVnodeBeforeUpdate)&&tn(ye,M,C,_),ge&&zn(C,_,M,"beforeUpdate"),M&&Un(M,!0),q&&(!_.dynamicChildren||_.dynamicChildren.length!==q.length)&&(ee=0,ae=!1,q=null),(ce.innerHTML&&me.innerHTML==null||ce.textContent&&me.textContent==null)&&u(se,""),q?P(_.dynamicChildren,q,se,M,F,ja(C,U),N):ae||K(_,C,se,null,M,F,ja(C,U),N,!1),ee>0){if(ee&16)I(se,ce,me,M,U);else if(ee&2&&ce.class!==me.class&&a(se,"class",null,me.class,U),ee&4&&a(se,"style",ce.style,me.style,U),ee&8){const _e=C.dynamicProps;for(let De=0;De<_e.length;De++){const Re=_e[De],ze=ce[Re],st=me[Re];(st!==ze||Re==="value")&&a(se,Re,ze,st,U,M)}}ee&1&&_.children!==C.children&&u(se,C.children)}else!ae&&q==null&&I(se,ce,me,M,U);((ye=me.onVnodeUpdated)||ge)&&xt(()=>{ye&&tn(ye,M,C,_),ge&&zn(C,_,M,"updated")},F)},P=(_,C,M,F,U,N,ae)=>{for(let se=0;se<C.length;se++){const ee=_[se],q=C[se],ge=ee.el&&(ee.type===W||!Ns(ee,q)||ee.shapeFlag&198)?d(ee.el):M;b(ee,q,ge,null,F,U,N,ae,!0)}},I=(_,C,M,F,U)=>{if(C!==M){if(C!==Ce)for(const N in C)!Us(N)&&!(N in M)&&a(_,N,C[N],null,U,F);for(const N in M){if(Us(N))continue;const ae=M[N],se=C[N];ae!==se&&N!=="value"&&a(_,N,se,ae,U,F)}"value"in M&&a(_,"value",C.value,M.value,U)}},re=(_,C,M,F,U,N,ae,se,ee)=>{const q=C.el=_?_.el:i(""),ge=C.anchor=_?_.anchor:i("");let{patchFlag:ce,dynamicChildren:me,slotScopeIds:ye}=C;ye&&(se=se?se.concat(ye):ye),_==null?(s(q,M,F),s(ge,M,F),z(C.children||[],M,ge,U,N,ae,se,ee)):ce>0&&ce&64&&me&&_.dynamicChildren&&_.dynamicChildren.length===me.length?(P(_.dynamicChildren,me,M,U,N,ae,se),(C.key!=null||U&&C===U.subTree)&&au(_,C,!0)):K(_,C,M,ge,U,N,ae,se,ee)},V=(_,C,M,F,U,N,ae,se,ee)=>{C.slotScopeIds=se,_==null?C.shapeFlag&512?U.ctx.activate(C,M,F,ae,ee):ne(C,M,F,U,N,ae,ee):R(_,C,ee)},ne=(_,C,M,F,U,N,ae)=>{const se=_.component=wp(_,F,U);if(Bc(_)&&(se.ctx.renderer=fe),xp(se,!1,ae),se.asyncDep){if(U&&U.registerDep(se,Z,ae),!_.el){const ee=se.subTree=A(_n);v(null,ee,C,M),_.placeholder=ee.el}}else Z(se,_,C,M,U,N,ae)},R=(_,C,M)=>{const F=C.component=_.component;if(np(_,C,M))if(F.asyncDep&&!F.asyncResolved){he(F,C,M);return}else F.next=C,F.update();else C.el=_.el,F.vnode=C},Z=(_,C,M,F,U,N,ae)=>{const se=()=>{if(_.isMounted){let{next:ce,bu:me,u:ye,parent:_e,vnode:De}=_;{const Zt=ru(_);if(Zt){ce&&(ce.el=De.el,he(_,ce,ae)),Zt.asyncDep.then(()=>{xt(()=>{_.isUnmounted||q()},U)});return}}let Re=ce,ze;Un(_,!1),ce?(ce.el=De.el,he(_,ce,ae)):ce=De,me&&Lo(me),(ze=ce.props&&ce.props.onVnodeBeforeUpdate)&&tn(ze,_e,ce,De),Un(_,!0);const st=Pi(_),Qt=_.subTree;_.subTree=st,b(Qt,st,d(Qt.el),H(Qt),_,U,N),ce.el=st.el,Re===null&&sp(_,st.el),ye&&xt(ye,U),(ze=ce.props&&ce.props.onVnodeUpdated)&&xt(()=>tn(ze,_e,ce,De),U)}else{let ce;const{el:me,props:ye}=C,{bm:_e,m:De,parent:Re,root:ze,type:st}=_,Qt=xs(C);Un(_,!1),_e&&Lo(_e),!Qt&&(ce=ye&&ye.onVnodeBeforeMount)&&tn(ce,Re,C),Un(_,!0);{ze.ce&&ze.ce._hasShadowRoot()&&ze.ce._injectChildStyle(st,_.parent?_.parent.type:void 0);const Zt=_.subTree=Pi(_);b(null,Zt,M,F,_,U,N),C.el=Zt.el}if(De&&xt(De,U),!Qt&&(ce=ye&&ye.onVnodeMounted)){const Zt=C;xt(()=>tn(ce,Re,Zt),U)}(C.shapeFlag&256||Re&&xs(Re.vnode)&&Re.vnode.shapeFlag&256)&&_.a&&xt(_.a,U),_.isMounted=!0,C=M=F=null}};_.scope.on();const ee=_.effect=new gc(se);_.scope.off();const q=_.update=ee.run.bind(ee),ge=_.job=ee.runIfDirty.bind(ee);ge.i=_,ge.id=_.uid,ee.scheduler=()=>Qr(ge),Un(_,!0),q()},he=(_,C,M)=>{C.component=_;const F=_.vnode.props;_.vnode=C,_.next=null,ap(_,C.props,F,M),cp(_,C.children,M),xn(),Mi(_),kn()},K=(_,C,M,F,U,N,ae,se,ee=!1)=>{const q=_&&_.children,ge=_?_.shapeFlag:0,ce=C.children,{patchFlag:me,shapeFlag:ye}=C;if(me>0){if(me&128){Se(q,ce,M,F,U,N,ae,se,ee);return}else if(me&256){ue(q,ce,M,F,U,N,ae,se,ee);return}}ye&8?(ge&16&&lt(q,U,N),ce!==q&&u(M,ce)):ge&16?ye&16?Se(q,ce,M,F,U,N,ae,se,ee):lt(q,U,N,!0):(ge&8&&u(M,""),ye&16&&z(ce,M,F,U,N,ae,se,ee))},ue=(_,C,M,F,U,N,ae,se,ee)=>{_=_||bs,C=C||bs;const q=_.length,ge=C.length,ce=Math.min(q,ge);let me;for(me=0;me<ce;me++){const ye=C[me]=ee?gn(C[me]):on(C[me]);b(_[me],ye,M,null,U,N,ae,se,ee)}q>ge?lt(_,U,N,!0,!1,ce):z(C,M,F,U,N,ae,se,ee,ce)},Se=(_,C,M,F,U,N,ae,se,ee)=>{let q=0;const ge=C.length;let ce=_.length-1,me=ge-1;for(;q<=ce&&q<=me;){const ye=_[q],_e=C[q]=ee?gn(C[q]):on(C[q]);if(Ns(ye,_e))b(ye,_e,M,null,U,N,ae,se,ee);else break;q++}for(;q<=ce&&q<=me;){const ye=_[ce],_e=C[me]=ee?gn(C[me]):on(C[me]);if(Ns(ye,_e))b(ye,_e,M,null,U,N,ae,se,ee);else break;ce--,me--}if(q>ce){if(q<=me){const ye=me+1,_e=ye<ge?C[ye].el:F;for(;q<=me;)b(null,C[q]=ee?gn(C[q]):on(C[q]),M,_e,U,N,ae,se,ee),q++}}else if(q>me)for(;q<=ce;)Y(_[q],U,N,!0),q++;else{const ye=q,_e=q,De=new Map;for(q=_e;q<=me;q++){const _t=C[q]=ee?gn(C[q]):on(C[q]);_t.key!=null&&De.set(_t.key,q)}let Re,ze=0;const st=me-_e+1;let Qt=!1,Zt=0;const Ds=new Array(st);for(q=0;q<st;q++)Ds[q]=0;for(q=ye;q<=ce;q++){const _t=_[q];if(ze>=st){Y(_t,U,N,!0);continue}let en;if(_t.key!=null)en=De.get(_t.key);else for(Re=_e;Re<=me;Re++)if(Ds[Re-_e]===0&&Ns(_t,C[Re])){en=Re;break}en===void 0?Y(_t,U,N,!0):(Ds[en-_e]=q+1,en>=Zt?Zt=en:Qt=!0,b(_t,C[en],M,null,U,N,ae,se,ee),ze++)}const Si=Qt?pp(Ds):bs;for(Re=Si.length-1,q=st-1;q>=0;q--){const _t=_e+q,en=C[_t],_i=C[_t+1],Ei=_t+1<ge?_i.el||iu(_i):F;Ds[q]===0?b(null,en,M,Ei,U,N,ae,se,ee):Qt&&(Re<0||q!==Si[Re]?nt(en,M,Ei,2):Re--)}}},nt=(_,C,M,F,U=null)=>{const{el:N,type:ae,transition:se,children:ee,shapeFlag:q}=_;if(q&6){nt(_.component.subTree,C,M,F);return}if(q&128){_.suspense.move(C,M,F);return}if(q&64){ae.move(_,C,M,fe);return}if(ae===W){s(N,C,M);for(let ce=0;ce<ee.length;ce++)nt(ee[ce],C,M,F);s(_.anchor,C,M);return}if(ae===Ra){$(_,C,M);return}if(F!==2&&q&1&&se)if(F===0)se.persisted&&!N[Ma]?s(N,C,M):(se.beforeEnter(N),s(N,C,M),xt(()=>se.enter(N),U));else{const{leave:ce,delayLeave:me,afterLeave:ye}=se,_e=()=>{_.ctx.isUnmounted?o(N):s(N,C,M)},De=()=>{const Re=N._isLeaving||!!N[Ma];N._isLeaving&&N[Ma](!0),se.persisted&&!Re?_e():ce(N,()=>{_e(),ye&&ye()})};me?me(N,_e,De):De()}else s(N,C,M)},Y=(_,C,M,F=!1,U=!1)=>{const{type:N,props:ae,ref:se,children:ee,dynamicChildren:q,shapeFlag:ge,patchFlag:ce,dirs:me,cacheIndex:ye,memo:_e}=_;if(ce===-2&&(U=!1),se!=null&&(xn(),Ws(se,null,M,_,!0),kn()),ye!=null&&(C.renderCache[ye]=void 0),ge&256){C.ctx.deactivate(_);return}const De=ge&1&&me,Re=!xs(_);let ze;if(Re&&(ze=ae&&ae.onVnodeBeforeUnmount)&&tn(ze,C,_),ge&6)qe(_.component,M,F);else{if(ge&128){_.suspense.unmount(M,F);return}De&&zn(_,null,C,"beforeUnmount"),ge&64?_.type.remove(_,C,M,fe,F):q&&!q.hasOnce&&(N!==W||ce>0&&ce&64)?lt(q,C,M,!1,!0):(N===W&&ce&384||!U&&ge&16)&&lt(ee,C,M),F&&be(_)}const st=_e!=null&&ye==null;(Re&&(ze=ae&&ae.onVnodeUnmounted)||De||st)&&xt(()=>{ze&&tn(ze,C,_),De&&zn(_,null,C,"unmounted"),st&&(_.el=null)},M)},be=_=>{const{type:C,el:M,anchor:F,transition:U}=_;if(C===W){Oe(M,F);return}if(C===Ra){E(_);return}const N=()=>{o(M),U&&!U.persisted&&U.afterLeave&&U.afterLeave()};if(_.shapeFlag&1&&U&&!U.persisted){const{leave:ae,delayLeave:se}=U,ee=()=>ae(M,N);se?se(_.el,N,ee):ee()}else N()},Oe=(_,C)=>{let M;for(;_!==C;)M=h(_),o(_),_=M;o(C)},qe=(_,C,M)=>{const{bum:F,scope:U,job:N,subTree:ae,um:se,m:ee,a:q}=_;Hi(ee),Hi(q),F&&Lo(F),U.stop(),N&&(N.flags|=8,Y(ae,_,C,M)),se&&xt(se,C),xt(()=>{_.isUnmounted=!0},C)},lt=(_,C,M,F=!1,U=!1,N=0)=>{for(let ae=N;ae<_.length;ae++)Y(_[ae],C,M,F,U)},H=_=>{if(_.shapeFlag&6)return H(_.component.subTree);if(_.shapeFlag&128)return _.suspense.next();const C=h(_.anchor||_.el),M=C&&C[Th];return M?h(M):C};let de=!1;const ie=(_,C,M)=>{let F;_==null?C._vnode&&(Y(C._vnode,null,null,!0),F=C._vnode.component):b(C._vnode||null,_,C,null,null,null,M),C._vnode=_,de||(de=!0,Mi(F),Dc(),de=!1)},fe={p:b,um:Y,m:nt,r:be,mt:ne,mc:z,pc:K,pbc:P,n:H,o:e};return{render:ie,hydrate:void 0,createApp:Jh(ie)}}function ja({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Un({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function hp(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function au(e,t,n=!1){const s=e.children,o=t.children;if(ve(s)&&ve(o))for(let a=0;a<s.length;a++){const r=s[a];let i=o[a];i.shapeFlag&1&&!i.dynamicChildren&&((i.patchFlag<=0||i.patchFlag===32)&&(i=o[a]=gn(o[a]),i.el=r.el),!n&&i.patchFlag!==-2&&au(r,i)),i.type===ya&&(i.patchFlag===-1&&(i=o[a]=gn(i)),i.el=r.el),i.type===_n&&!i.el&&(i.el=r.el)}}function pp(e){const t=e.slice(),n=[0];let s,o,a,r,i;const l=e.length;for(s=0;s<l;s++){const c=e[s];if(c!==0){if(o=n[n.length-1],e[o]<c){t[s]=o,n.push(s);continue}for(a=0,r=n.length-1;a<r;)i=a+r>>1,e[n[i]]<c?a=i+1:r=i;c<e[n[a]]&&(a>0&&(t[s]=n[a-1]),n[a]=s)}}for(a=n.length,r=n[a-1];a-- >0;)n[a]=r,r=t[r];return n}function ru(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:ru(t)}function Hi(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function iu(e){if(e.placeholder)return e.placeholder;const t=e.component;return t?iu(t.subTree):null}const lu=e=>e.__isSuspense;function fp(e,t){t&&t.pendingBranch?ve(e)?t.effects.push(...e):t.effects.push(e):_h(e)}const W=Symbol.for("v-fgt"),ya=Symbol.for("v-txt"),_n=Symbol.for("v-cmt"),Ra=Symbol.for("v-stc"),wn=[];let Ot=null;function y(e=!1){wn.push(Ot=e?null:[])}function oi(){wn.pop(),Ot=wn[wn.length-1]||null}let so=1;function Wo(e,t=!1){so+=e,e<0&&Ot&&t&&(Ot.hasOnce=!0)}function cu(e){return e.dynamicChildren=so>0?Ot||bs:null,oi(),so>0&&Ot&&Ot.push(e),e}function k(e,t,n,s,o,a){return cu(f(e,t,n,s,o,a,!0))}function G(e,t,n,s,o){return cu(A(e,t,n,s,o,!0))}function oo(e){return e?e.__v_isVNode===!0:!1}function Ns(e,t){return e.type===t.type&&e.key===t.key}const uu=({key:e})=>e??null,Po=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?Be(e)||mt(e)||xe(e)?{i:it,r:e,k:t,f:!!n}:e:null);function f(e,t=null,n=null,s=0,o=null,a=e===W?0:1,r=!1,i=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&uu(t),ref:t&&Po(t),scopeId:Nc,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:s,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:it};return i?(Go(l,n),a&128&&e.normalize(l)):n&&(l.shapeFlag|=Be(n)?8:16),so>0&&!r&&Ot&&(l.patchFlag>0||a&6)&&l.patchFlag!==32&&Ot.push(l),l}const A=mp;function mp(e,t=null,n=null,s=0,o=null,a=!1){if((!e||e===Vc)&&(e=_n),oo(e)){const i=Es(e,t,!0);return n&&Go(i,n),so>0&&!a&&Ot&&(i.shapeFlag&6?Ot[Ot.indexOf(e)]=i:Ot.push(i)),i.patchFlag=-2,i}if(Ep(e)&&(e=e.__vccOpts),t){t=gp(t);let{class:i,style:l}=t;i&&!Be(i)&&(t.class=J(i)),je(l)&&(Jr(l)&&!ve(l)&&(l=tt({},l)),t.style=wt(l))}const r=Be(e)?1:lu(e)?128:Mh(e)?64:je(e)?4:xe(e)?2:0;return f(e,t,n,s,o,r,a,!0)}function gp(e){return e?Jr(e)||Zc(e)?tt({},e):e:null}function Es(e,t,n=!1,s=!1){const{props:o,ref:a,patchFlag:r,children:i,transition:l}=e,c=t?bp(o||{},t):o,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:c,key:c&&uu(c),ref:t&&t.ref?n&&a?ve(a)?a.concat(Po(t)):[a,Po(t)]:Po(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:i,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==W?r===-1?16:r|16:r,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Es(e.ssContent),ssFallback:e.ssFallback&&Es(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return l&&s&&ei(u,l.clone(u)),u}function j(e=" ",t=0){return A(ya,null,e,t)}function te(e="",t=!1){return t?(y(),G(_n,null,e)):A(_n,null,e)}function on(e){return e==null||typeof e=="boolean"?A(_n):ve(e)?A(W,null,e.slice()):oo(e)?gn(e):A(ya,null,String(e))}function gn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Es(e)}function Go(e,t){let n=0;const{shapeFlag:s}=e;if(t==null)t=null;else if(ve(t))n=16;else if(typeof t=="object")if(s&65){const o=t.default;o&&(o._c&&(o._d=!1),Go(e,o()),o._c&&(o._d=!0));return}else{n=32;const o=t._;!o&&!Zc(t)?t._ctx=it:o===3&&it&&(it.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(xe(t)){if(s&65){Go(e,{default:t});return}t={default:t,_ctx:it},n=32}else t=String(t),s&64?(n=16,t=[j(t)]):n=8;e.children=t,e.shapeFlag|=n}function bp(...e){const t={};for(let n=0;n<e.length;n++){const s=e[n];for(const o in s)if(o==="class")t.class!==s.class&&(t.class=J([t.class,s.class]));else if(o==="style")t.style=wt([t.style,s.style]);else if(ra(o)){const a=t[o],r=s[o];r&&a!==r&&!(ve(a)&&a.includes(r))?t[o]=a?[].concat(a,r):r:r==null&&a==null&&!ia(o)&&(t[o]=r)}else o!==""&&(t[o]=s[o])}return t}function tn(e,t,n,s=null){Gt(e,t,7,[n,s])}const vp=Wc();let yp=0;function wp(e,t,n){const s=e.type,o=(t?t.appContext:e.appContext)||vp,a={uid:yp++,vnode:e,type:s,parent:t,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Yd(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(o.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:tu(s,o),emitsOptions:Yc(s,o),emit:null,emitted:null,propsDefaults:Ce,inheritAttrs:s.inheritAttrs,ctx:Ce,data:Ce,props:Ce,attrs:Ce,slots:Ce,refs:Ce,setupState:Ce,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=t?t.root:a,a.emit=Qh.bind(null,a),e.ce&&e.ce(a),a}let ut=null;const du=()=>ut||it;let Yo,hr;{const e=ha(),t=(n,s)=>{let o;return(o=e[n])||(o=e[n]=[]),o.push(s),a=>{o.length>1?o.forEach(r=>r(a)):o[0](a)}};Yo=t("__VUE_INSTANCE_SETTERS__",n=>ut=n),hr=t("__VUE_SSR_SETTERS__",n=>ao=n)}const fo=e=>{const t=ut;return Yo(e),e.scope.on(),()=>{e.scope.off(),Yo(t)}},Vi=()=>{ut&&ut.scope.off(),Yo(null)};function hu(e){return e.vnode.shapeFlag&4}let ao=!1;function xp(e,t=!1,n=!1){t&&hr(t);const{props:s,children:o}=e.vnode,a=hu(e);op(e,s,a,t),lp(e,o,n||t);const r=a?kp(e,t):void 0;return t&&hr(!1),r}function kp(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Uh);const{setup:s}=n;if(s){xn();const o=e.setupContext=s.length>1?Sp(e):null,a=fo(e),r=po(s,e,0,[e.props,o]),i=lc(r);if(kn(),a(),(i||e.sp)&&!xs(e)&&Fc(e),i){if(r.then(Vi,Vi),t)return r.then(l=>{zi(e,l)}).catch(l=>{ma(l,e,0)});e.asyncDep=r}else zi(e,r)}else pu(e)}function zi(e,t,n){xe(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:je(t)&&(e.setupState=Ic(t)),pu(e)}function pu(e,t,n){const s=e.type;e.render||(e.render=s.render||rn);{const o=fo(e);xn();try{qh(e)}finally{kn(),o()}}}const $p={get(e,t){return ct(e,"get",""),e[t]}};function Sp(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,$p),slots:e.slots,emit:e.emit,expose:t}}function wa(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Ic(fh(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Gs)return Gs[n](e)},has(t,n){return n in t||n in Gs}})):e.proxy}function _p(e,t=!0){return xe(e)?e.displayName||e.name:e.name||t&&e.__name}function Ep(e){return xe(e)&&"__vccOpts"in e}const S=(e,t)=>wh(e,t,ao);function fu(e,t,n){try{Wo(-1);const s=arguments.length;return s===2?je(t)&&!ve(t)?oo(t)?A(e,null,[t]):A(e,t):A(e,null,t):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&oo(n)&&(n=[n]),A(e,t,n))}finally{Wo(1)}}const Cp="3.5.40";/**
* @vue/runtime-dom v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let pr;const Ui=typeof window<"u"&&window.trustedTypes;if(Ui)try{pr=Ui.createPolicy("vue",{createHTML:e=>e})}catch{}const mu=pr?e=>pr.createHTML(e):e=>e,Ap="http://www.w3.org/2000/svg",Op="http://www.w3.org/1998/Math/MathML",mn=typeof document<"u"?document:null,qi=mn&&mn.createElement("template"),Tp={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,s)=>{const o=t==="svg"?mn.createElementNS(Ap,e):t==="mathml"?mn.createElementNS(Op,e):n?mn.createElement(e,{is:n}):mn.createElement(e);return e==="select"&&s&&s.multiple!=null&&o.setAttribute("multiple",s.multiple),o},createText:e=>mn.createTextNode(e),createComment:e=>mn.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>mn.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,s,o,a){const r=n?n.previousSibling:t.lastChild;if(o&&(o===a||o.nextSibling))for(;t.insertBefore(o.cloneNode(!0),n),!(o===a||!(o=o.nextSibling)););else{qi.innerHTML=mu(s==="svg"?`<svg>${e}</svg>`:s==="mathml"?`<math>${e}</math>`:e);const i=qi.content;if(s==="svg"||s==="mathml"){const l=i.firstChild;for(;l.firstChild;)i.appendChild(l.firstChild);i.removeChild(l)}t.insertBefore(i,n)}return[r?r.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Mp=Symbol("_vtc");function Ip(e,t,n){const s=e[Mp];s&&(t=(t?[t,...s]:[...s]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Ki=Symbol("_vod"),jp=Symbol("_vsh"),Rp=Symbol(""),Dp=/(?:^|;)\s*display\s*:/;function Lp(e,t,n){const s=e.style,o=Be(n);let a=!1;if(n&&!o){if(t)if(Be(t))for(const r of t.split(";")){const i=r.slice(0,r.indexOf(":")).trim();n[i]==null&&Vs(s,i,"")}else for(const r in t)n[r]==null&&Vs(s,r,"");for(const r in n){r==="display"&&(a=!0);const i=n[r];i!=null?Pp(e,r,!Be(t)&&t?t[r]:void 0,i)||Vs(s,r,i):Vs(s,r,"")}}else if(o){if(t!==n){const r=s[Rp];r&&(n+=";"+r),s.cssText=n,a=Dp.test(n)}}else t&&e.removeAttribute("style");Ki in e&&(e[Ki]=a?s.display:"",e[jp]&&(s.display="none"))}const Wi=/\s*!important$/;function Vs(e,t,n){if(ve(n))n.forEach(s=>Vs(e,t,s));else if(n==null&&(n=""),t.startsWith("--"))e.setProperty(t,n);else{const s=Np(e,t);Wi.test(n)?e.setProperty(Cn(s),n.replace(Wi,""),"important"):e[s]=n}}const Gi=["Webkit","Moz","ms"],Da={};function Np(e,t){const n=Da[t];if(n)return n;let s=ft(t);if(s!=="filter"&&s in e)return Da[t]=s;s=ua(s);for(let o=0;o<Gi.length;o++){const a=Gi[o]+s;if(a in e)return Da[t]=a}return t}function Pp(e,t,n,s){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Be(s)&&n===s}const Yi="http://www.w3.org/1999/xlink";function Xi(e,t,n,s,o,a=Kd(t)){s&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Yi,t.slice(6,t.length)):e.setAttributeNS(Yi,t,n):n==null||a&&!hc(n)?e.removeAttribute(t):e.setAttribute(t,a?"":Kt(n)?String(n):n)}function Ji(e,t,n,s,o){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?mu(n):n);return}const a=e.tagName;if(t==="value"&&a!=="PROGRESS"&&!a.includes("-")){const i=a==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(i!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(t),e._value=n;return}let r=!1;if(n===""||n==null){const i=typeof e[t];i==="boolean"?n=hc(n):n==null&&i==="string"?(n="",r=!0):i==="number"&&(n=0,r=!0)}try{e[t]=n}catch{}r&&e.removeAttribute(o||t)}function Gn(e,t,n,s){e.addEventListener(t,n,s)}function Fp(e,t,n,s){e.removeEventListener(t,n,s)}const Qi=Symbol("_vei");function Bp(e,t,n,s,o=null){const a=e[Qi]||(e[Qi]={}),r=a[t];if(s&&r)r.value=s;else{const[i,l]=zp(t);if(s){const c=a[t]=Kp(s,o);Gn(e,i,c,l)}else r&&(Fp(e,i,r,l),a[t]=void 0)}}const Hp=/(Once|Passive|Capture)$/,Vp=/^on:?(?:Once|Passive|Capture)$/;function zp(e){let t,n;for(;(n=e.match(Hp))&&!Vp.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):Cn(e.slice(2)),t]}let La=0;const Up=Promise.resolve(),qp=()=>La||(Up.then(()=>La=0),La=Date.now());function Kp(e,t){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const o=n.value;if(ve(o)){const a=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{a.call(s),s._stopped=!0};const r=o.slice(),i=[s];for(let l=0;l<r.length&&!s._stopped;l++){const c=r[l];c&&Gt(c,t,5,i)}}else Gt(o,t,5,[s])};return n.value=e,n.attached=qp(),n}const Zi=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Wp=(e,t,n,s,o,a)=>{const r=o==="svg";t==="class"?Ip(e,s,r):t==="style"?Lp(e,n,s):ra(t)?ia(t)||Bp(e,t,n,s,a):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Gp(e,t,s,r))?(Ji(e,t,s),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Xi(e,t,s,r,a,t!=="value")):e._isVueCE&&(Yp(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!Be(s)))?Ji(e,ft(t),s,a,t):(t==="true-value"?e._trueValue=s:t==="false-value"&&(e._falseValue=s),Xi(e,t,s,r))};function Gp(e,t,n,s){if(s)return!!(t==="innerHTML"||t==="textContent"||t in e&&Zi(t)&&xe(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const o=e.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return Zi(t)&&Be(n)?!1:t in e}function Yp(e,t){const n=e._def.props;if(!n)return!1;const s=ft(t);return Array.isArray(n)?n.some(o=>ft(o)===s):Object.keys(n).some(o=>ft(o)===s)}const Xo=e=>{const t=e.props["onUpdate:modelValue"]||!1;return ve(t)?n=>Lo(t,n):t};function Xp(e){e.target.composing=!0}function el(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const $s=Symbol("_assign");function tl(e,t,n){return t&&(e=e.trim()),n&&(e=da(e)),e}const ro={created(e,{modifiers:{lazy:t,trim:n,number:s}},o){e[$s]=Xo(o);const a=s||o.props&&o.props.type==="number";Gn(e,t?"change":"input",r=>{r.target.composing||e[$s](tl(e.value,n,a))}),(n||a)&&Gn(e,"change",()=>{e.value=tl(e.value,n,a)}),t||(Gn(e,"compositionstart",Xp),Gn(e,"compositionend",el),Gn(e,"change",el))},mounted(e,{value:t}){e.value=t??""},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:s,trim:o,number:a}},r){if(e[$s]=Xo(r),e.composing)return;const i=(a||e.type==="number")&&!/^0\d/.test(e.value)?da(e.value):e.value,l=t??"";if(i===l)return;const c=e.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===e&&e.type!=="range"&&(s&&t===n||o&&e.value.trim()===l)||(e.value=l)}},Jp={deep:!0,created(e,{value:t,modifiers:{number:n}},s){e._modelValue=t,Gn(e,"change",()=>{const o=Array.prototype.filter.call(e.options,a=>a.selected).map(a=>n?da(Jo(a)):Jo(a));e[$s](e.multiple?la(e._modelValue)?new Set(o):o:o[0]),e._assigning=!0,os(()=>{e._assigning=!1})}),e[$s]=Xo(s)},mounted(e,{value:t}){nl(e,t)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[$s]=Xo(n)},updated(e,{value:t}){e._assigning||nl(e,t)}};function nl(e,t){const n=e.multiple,s=ve(t);if(!(n&&!s&&!la(t))){for(let o=0,a=e.options.length;o<a;o++){const r=e.options[o],i=Jo(r);if(n)if(s){const l=typeof i;l==="string"||l==="number"?r.selected=t.some(c=>String(c)===String(i)):r.selected=Gd(t,i)>-1}else r.selected=t.has(i);else if(ho(Jo(r),t)){e.selectedIndex!==o&&(e.selectedIndex=o);return}}!n&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function Jo(e){return"_value"in e?e._value:e.value}const Qp=["ctrl","shift","alt","meta"],Zp={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>Qp.some(n=>e[`${n}Key`]&&!t.includes(n))},Ft=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),s=t.join(".");return n[s]||(n[s]=(o,...a)=>{for(let r=0;r<t.length;r++){const i=Zp[t[r]];if(i&&i(o,t))return}return e(o,...a)})},ef={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Ct=(e,t)=>{const n=e._withKeys||(e._withKeys={}),s=t.join(".");return n[s]||(n[s]=o=>{if(!("key"in o))return;const a=Cn(o.key);if(t.some(r=>r===a||ef[r]===a))return e(o)})},tf=tt({patchProp:Wp},Tp);let sl;function nf(){return sl||(sl=up(tf))}const sf=(...e)=>{const t=nf().createApp(...e),{mount:n}=t;return t.mount=s=>{const o=af(s);if(!o)return;const a=t._component;!xe(a)&&!a.render&&!a.template&&(a.template=o.innerHTML),o.nodeType===1&&(o.textContent="");const r=n(o,!1,of(o));return o instanceof Element&&(o.removeAttribute("v-cloak"),o.setAttribute("data-v-app","")),r},t};function of(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function af(e){return Be(e)?document.querySelector(e):e}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const ps=typeof document<"u";function gu(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function rf(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&gu(e.default)}const Te=Object.assign;function Na(e,t){const n={};for(const s in t){const o=t[s];n[s]=Yt(o)?o.map(e):e(o)}return n}const Ys=()=>{},Yt=Array.isArray;function ol(e,t){const n={};for(const s in e)n[s]=s in t?t[s]:e[s];return n}const bu=/#/g,lf=/&/g,cf=/\//g,uf=/=/g,df=/\?/g,vu=/\+/g,hf=/%5B/g,pf=/%5D/g,yu=/%5E/g,ff=/%60/g,wu=/%7B/g,mf=/%7C/g,xu=/%7D/g,gf=/%20/g;function ai(e){return e==null?"":encodeURI(""+e).replace(mf,"|").replace(hf,"[").replace(pf,"]")}function bf(e){return ai(e).replace(wu,"{").replace(xu,"}").replace(yu,"^")}function fr(e){return ai(e).replace(vu,"%2B").replace(gf,"+").replace(bu,"%23").replace(lf,"%26").replace(ff,"`").replace(wu,"{").replace(xu,"}").replace(yu,"^")}function vf(e){return fr(e).replace(uf,"%3D")}function yf(e){return ai(e).replace(bu,"%23").replace(df,"%3F")}function wf(e){return yf(e).replace(cf,"%2F")}function io(e){if(e==null)return null;try{return decodeURIComponent(""+e)}catch{}return""+e}const xf=/\/$/,kf=e=>e.replace(xf,"");function Pa(e,t,n="/"){let s,o={},a="",r="";const i=t.indexOf("#");let l=t.indexOf("?");return l=i>=0&&l>i?-1:l,l>=0&&(s=t.slice(0,l),a=t.slice(l,i>0?i:t.length),o=e(a.slice(1))),i>=0&&(s=s||t.slice(0,i),r=t.slice(i,t.length)),s=Ef(s??t,n),{fullPath:s+a+r,path:s,query:o,hash:io(r)}}function $f(e,t){const n=t.query?e(t.query):"";return t.path+(n&&"?")+n+(t.hash||"")}function al(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||"/"}function Sf(e,t,n){const s=t.matched.length-1,o=n.matched.length-1;return s>-1&&s===o&&Cs(t.matched[s],n.matched[o])&&ku(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function Cs(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function ku(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!_f(e[n],t[n]))return!1;return!0}function _f(e,t){return Yt(e)?rl(e,t):Yt(t)?rl(t,e):(e==null?void 0:e.valueOf())===(t==null?void 0:t.valueOf())}function rl(e,t){return Yt(t)?e.length===t.length&&e.every((n,s)=>n===t[s]):e.length===1&&e[0]===t}function Ef(e,t){if(e.startsWith("/"))return e;if(!e)return t;const n=t.split("/"),s=e.split("/"),o=s[s.length-1];(o===".."||o===".")&&s.push("");let a=n.length-1,r,i;for(r=0;r<s.length;r++)if(i=s[r],i!==".")if(i==="..")a>1&&a--;else break;return n.slice(0,a).join("/")+"/"+s.slice(r).join("/")}const jn={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let mr=function(e){return e.pop="pop",e.push="push",e}({}),Fa=function(e){return e.back="back",e.forward="forward",e.unknown="",e}({});function Cf(e){if(!e)if(ps){const t=document.querySelector("base");e=t&&t.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),kf(e)}const Af=/^[^#]+#/;function Of(e,t){return e.replace(Af,"#")+t}function Tf(e,t){const n=document.documentElement.getBoundingClientRect(),s=e.getBoundingClientRect();return{behavior:t.behavior,left:s.left-n.left-(t.left||0),top:s.top-n.top-(t.top||0)}}const xa=()=>({left:window.scrollX,top:window.scrollY});function Mf(e){let t;if("el"in e){const n=e.el,s=typeof n=="string"&&n.startsWith("#"),o=typeof n=="string"?s?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!o)return;t=Tf(o,e)}else t=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left!=null?t.left:window.scrollX,t.top!=null?t.top:window.scrollY)}function il(e,t){return(history.state?history.state.position-t:-1)+e}const gr=new Map;function If(e,t){gr.set(e,t)}function jf(e){const t=gr.get(e);return gr.delete(e),t}function Rf(e){return typeof e=="string"||e&&typeof e=="object"}function $u(e){return typeof e=="string"||typeof e=="symbol"}let Ve=function(e){return e[e.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",e[e.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",e[e.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",e[e.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",e[e.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",e}({});const Su=Symbol("");Ve.MATCHER_NOT_FOUND+"",Ve.NAVIGATION_GUARD_REDIRECT+"",Ve.NAVIGATION_ABORTED+"",Ve.NAVIGATION_CANCELLED+"",Ve.NAVIGATION_DUPLICATED+"";function As(e,t){return Te(new Error,{type:e,[Su]:!0},t)}function pn(e,t){return e instanceof Error&&Su in e&&(t==null||!!(e.type&t))}const Df=["params","query","hash"];function Lf(e){if(typeof e=="string")return e;if(e.path!=null)return e.path;const t={};for(const n of Df)n in e&&(t[n]=e[n]);return JSON.stringify(t,null,2)}function Nf(e){const t={};if(e===""||e==="?")return t;const n=(e[0]==="?"?e.slice(1):e).split("&");for(let s=0;s<n.length;++s){const o=n[s].replace(vu," "),a=o.indexOf("="),r=io(a<0?o:o.slice(0,a)),i=a<0?null:io(o.slice(a+1));if(r in t){let l=t[r];Yt(l)||(l=t[r]=[l]),l.push(i)}else t[r]=i}return t}function ll(e){let t="";for(let n in e){const s=e[n];if(n=vf(n),s==null){s!==void 0&&(t+=(t.length?"&":"")+n);continue}(Yt(s)?s.map(o=>o&&fr(o)):[s&&fr(s)]).forEach(o=>{o!==void 0&&(t+=(t.length?"&":"")+n,o!=null&&(t+="="+o))})}return t}function Pf(e){const t={};for(const n in e){const s=e[n];s!==void 0&&(t[n]=Yt(s)?s.map(o=>o==null?null:""+o):s==null?s:""+s)}return t}const Ff=Symbol(""),cl=Symbol(""),ka=Symbol(""),ri=Symbol(""),br=Symbol("");function Ps(){let e=[];function t(s){return e.push(s),()=>{const o=e.indexOf(s);o>-1&&e.splice(o,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function Ln(e,t,n,s,o,a=r=>r()){const r=s&&(s.enterCallbacks[o]=s.enterCallbacks[o]||[]);return()=>new Promise((i,l)=>{const c=h=>{h===!1?l(As(Ve.NAVIGATION_ABORTED,{from:n,to:t})):h instanceof Error?l(h):Rf(h)?l(As(Ve.NAVIGATION_GUARD_REDIRECT,{from:t,to:h})):(r&&s.enterCallbacks[o]===r&&typeof h=="function"&&r.push(h),i())},u=a(()=>e.call(s&&s.instances[o],t,n,c));let d=Promise.resolve(u);e.length<3&&(d=d.then(c)),d.catch(h=>l(h))})}function Ba(e,t,n,s,o=a=>a()){const a=[];for(const r of e)for(const i in r.components){let l=r.components[i];if(!(t!=="beforeRouteEnter"&&!r.instances[i]))if(gu(l)){const c=(l.__vccOpts||l)[t];c&&a.push(Ln(c,n,s,r,i,o))}else{let c=l();a.push(()=>c.then(u=>{if(!u)throw new Error(`Couldn't resolve component "${i}" at "${r.path}"`);const d=rf(u)?u.default:u;r.mods[i]=u,r.components[i]=d;const h=(d.__vccOpts||d)[t];return h&&Ln(h,n,s,r,i,o)()}))}}return a}function Bf(e,t){const n=[],s=[],o=[],a=Math.max(t.matched.length,e.matched.length);for(let r=0;r<a;r++){const i=t.matched[r];i&&(e.matched.find(c=>Cs(c,i))?s.push(i):n.push(i));const l=e.matched[r];l&&(t.matched.find(c=>Cs(c,l))||o.push(l))}return[n,s,o]}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let Hf=()=>location.protocol+"//"+location.host;function _u(e,t){const{pathname:n,search:s,hash:o}=t,a=e.indexOf("#");if(a>-1){let r=o.includes(e.slice(a))?e.slice(a).length:1,i=o.slice(r);return i[0]!=="/"&&(i="/"+i),al(i,"")}return al(n,e)+s+o}function Vf(e,t,n,s){let o=[],a=[],r=null;const i=({state:h})=>{const p=_u(e,location),g=n.value,b=t.value;let w=0;if(h){if(n.value=p,t.value=h,r&&r===g){r=null;return}w=b?h.position-b.position:0}else s(p);o.forEach(v=>{v(n.value,g,{delta:w,type:mr.pop,direction:w?w>0?Fa.forward:Fa.back:Fa.unknown})})};function l(){r=n.value}function c(h){o.push(h);const p=()=>{const g=o.indexOf(h);g>-1&&o.splice(g,1)};return a.push(p),p}function u(){if(document.visibilityState==="hidden"){const{history:h}=window;if(!h.state)return;h.replaceState(Te({},h.state,{scroll:xa()}),"")}}function d(){for(const h of a)h();a=[],window.removeEventListener("popstate",i),window.removeEventListener("pagehide",u),document.removeEventListener("visibilitychange",u)}return window.addEventListener("popstate",i),window.addEventListener("pagehide",u),document.addEventListener("visibilitychange",u),{pauseListeners:l,listen:c,destroy:d}}function ul(e,t,n,s=!1,o=!1){return{back:e,current:t,forward:n,replaced:s,position:window.history.length,scroll:o?xa():null}}function zf(e){const{history:t,location:n}=window,s={value:_u(e,n)},o={value:t.state};o.value||a(s.value,{back:null,current:s.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function a(l,c,u){const d=e.indexOf("#"),h=d>-1?(n.host&&document.querySelector("base")?e:e.slice(d))+l:Hf()+e+l;try{t[u?"replaceState":"pushState"](c,"",h),o.value=c}catch(p){console.error(p),n[u?"replace":"assign"](h)}}function r(l,c){a(l,Te({},t.state,ul(o.value.back,l,o.value.forward,!0),c,{position:o.value.position}),!0),s.value=l}function i(l,c){const u=Te({},o.value,t.state,{forward:l,scroll:xa()});a(u.current,u,!0),a(l,Te({},ul(s.value,l,null),{position:u.position+1},c),!1),s.value=l}return{location:s,state:o,push:i,replace:r}}function Uf(e){e=Cf(e);const t=zf(e),n=Vf(e,t.state,t.location,t.replace);function s(a,r=!0){r||n.pauseListeners(),history.go(a)}const o=Te({location:"",base:e,go:s,createHref:Of.bind(null,e)},t,n);return Object.defineProperty(o,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(o,"state",{enumerable:!0,get:()=>t.state.value}),o}let Xn=function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.Group=2]="Group",e}({});var Ke=function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.ParamRegExp=2]="ParamRegExp",e[e.ParamRegExpEnd=3]="ParamRegExpEnd",e[e.EscapeNext=4]="EscapeNext",e}(Ke||{});const qf={type:Xn.Static,value:""},Kf=/[a-zA-Z0-9_]/;function Wf(e){if(!e)return[[]];if(e==="/")return[[qf]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function t(p){throw new Error(`ERR (${n})/"${c}": ${p}`)}let n=Ke.Static,s=n;const o=[];let a;function r(){a&&o.push(a),a=[]}let i=0,l,c="",u="";function d(){c&&(n===Ke.Static?a.push({type:Xn.Static,value:c}):n===Ke.Param||n===Ke.ParamRegExp||n===Ke.ParamRegExpEnd?(a.length>1&&(l==="*"||l==="+")&&t(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`),a.push({type:Xn.Param,value:c,regexp:u,repeatable:l==="*"||l==="+",optional:l==="*"||l==="?"})):t("Invalid state to consume buffer"),c="")}function h(){c+=l}for(;i<e.length;){if(l=e[i++],l==="\\"&&n!==Ke.ParamRegExp){s=n,n=Ke.EscapeNext;continue}switch(n){case Ke.Static:l==="/"?(c&&d(),r()):l===":"?(d(),n=Ke.Param):h();break;case Ke.EscapeNext:h(),n=s;break;case Ke.Param:l==="("?n=Ke.ParamRegExp:Kf.test(l)?h():(d(),n=Ke.Static,l!=="*"&&l!=="?"&&l!=="+"&&i--);break;case Ke.ParamRegExp:l===")"?u[u.length-1]=="\\"?u=u.slice(0,-1)+l:n=Ke.ParamRegExpEnd:u+=l;break;case Ke.ParamRegExpEnd:d(),n=Ke.Static,l!=="*"&&l!=="?"&&l!=="+"&&i--,u="";break;default:t("Unknown state");break}}return n===Ke.ParamRegExp&&t(`Unfinished custom RegExp for param "${c}"`),d(),r(),o}const dl="[^/]+?",Gf={sensitive:!1,strict:!1,start:!0,end:!0};var bt=function(e){return e[e._multiplier=10]="_multiplier",e[e.Root=90]="Root",e[e.Segment=40]="Segment",e[e.SubSegment=30]="SubSegment",e[e.Static=40]="Static",e[e.Dynamic=20]="Dynamic",e[e.BonusCustomRegExp=10]="BonusCustomRegExp",e[e.BonusWildcard=-50]="BonusWildcard",e[e.BonusRepeatable=-20]="BonusRepeatable",e[e.BonusOptional=-8]="BonusOptional",e[e.BonusStrict=.7000000000000001]="BonusStrict",e[e.BonusCaseSensitive=.25]="BonusCaseSensitive",e}(bt||{});const Yf=/[.+*?^${}()[\]/\\]/g;function Xf(e,t){const n=Te({},Gf,t),s=[];let o=n.start?"^":"";const a=[];for(const c of e){const u=c.length?[]:[bt.Root];n.strict&&!c.length&&(o+="/");for(let d=0;d<c.length;d++){const h=c[d];let p=bt.Segment+(n.sensitive?bt.BonusCaseSensitive:0);if(h.type===Xn.Static)d||(o+="/"),o+=h.value.replace(Yf,"\\$&"),p+=bt.Static;else if(h.type===Xn.Param){const{value:g,repeatable:b,optional:w,regexp:v}=h;a.push({name:g,repeatable:b,optional:w});const x=v||dl;if(x!==dl){p+=bt.BonusCustomRegExp;try{`${x}`}catch(E){throw new Error(`Invalid custom RegExp for param "${g}" (${x}): `+E.message)}}let $=b?`((?:${x})(?:/(?:${x}))*)`:`(${x})`;d||($=w&&c.length<2?`(?:/${$})`:"/"+$),w&&($+="?"),o+=$,p+=bt.Dynamic,w&&(p+=bt.BonusOptional),b&&(p+=bt.BonusRepeatable),x===".*"&&(p+=bt.BonusWildcard)}u.push(p)}s.push(u)}if(n.strict&&n.end){const c=s.length-1;s[c][s[c].length-1]+=bt.BonusStrict}n.strict||(o+="/?"),n.end?o+="$":n.strict&&!o.endsWith("/")&&(o+="(?:/|$)");const r=new RegExp(o,n.sensitive?"":"i");function i(c){const u=c.match(r),d={};if(!u)return null;for(let h=1;h<u.length;h++){const p=u[h]||"",g=a[h-1];d[g.name]=p&&g.repeatable?p.split("/"):p}return d}function l(c){let u="",d=!1;for(const h of e){(!d||!u.endsWith("/"))&&(u+="/"),d=!1;for(const p of h)if(p.type===Xn.Static)u+=p.value;else if(p.type===Xn.Param){const{value:g,repeatable:b,optional:w}=p,v=g in c?c[g]:"";if(Yt(v)&&!b)throw new Error(`Provided param "${g}" is an array but it is not repeatable (* or + modifiers)`);const x=Yt(v)?v.join("/"):v;if(!x)if(w)h.length<2&&(u.endsWith("/")?u=u.slice(0,-1):d=!0);else throw new Error(`Missing required param "${g}"`);u+=x}}return u||"/"}return{re:r,score:s,keys:a,parse:i,stringify:l}}function Jf(e,t){let n=0;for(;n<e.length&&n<t.length;){const s=t[n]-e[n];if(s)return s;n++}return e.length<t.length?e.length===1&&e[0]===bt.Static+bt.Segment?-1:1:e.length>t.length?t.length===1&&t[0]===bt.Static+bt.Segment?1:-1:0}function Eu(e,t){let n=0;const s=e.score,o=t.score;for(;n<s.length&&n<o.length;){const a=Jf(s[n],o[n]);if(a)return a;n++}if(Math.abs(o.length-s.length)===1){if(hl(s))return 1;if(hl(o))return-1}return o.length-s.length}function hl(e){const t=e[e.length-1];return e.length>0&&t[t.length-1]<0}const Qf={strict:!1,end:!0,sensitive:!1};function Zf(e,t,n){const s=Xf(Wf(e.path),n),o=Te(s,{record:e,parent:t,children:[],alias:[]});return t&&!o.record.aliasOf==!t.record.aliasOf&&t.children.push(o),o}function em(e,t){const n=[],s=new Map;t=ol(Qf,t);function o(d){return s.get(d)}function a(d,h,p){const g=!p,b=fl(d);b.aliasOf=p&&p.record;const w=ol(t,d),v=[b];if("alias"in d){const E=typeof d.alias=="string"?[d.alias]:d.alias;for(const D of E)v.push(fl(Te({},b,{components:p?p.record.components:b.components,path:D,aliasOf:p?p.record:b})))}let x,$;for(const E of v){const{path:D}=E;if(h&&D[0]!=="/"){const X=h.record.path,le=X[X.length-1]==="/"?"":"/";E.path=h.record.path+(D&&le+D)}if(x=Zf(E,h,w),p?p.alias.push(x):($=$||x,$!==x&&$.alias.push(x),g&&d.name&&!ml(x)&&r(d.name)),Cu(x)&&l(x),b.children){const X=b.children;for(let le=0;le<X.length;le++)a(X[le],x,p&&p.children[le])}p=p||x}return $?()=>{r($)}:Ys}function r(d){if($u(d)){const h=s.get(d);h&&(s.delete(d),n.splice(n.indexOf(h),1),h.children.forEach(r),h.alias.forEach(r))}else{const h=n.indexOf(d);h>-1&&(n.splice(h,1),d.record.name&&s.delete(d.record.name),d.children.forEach(r),d.alias.forEach(r))}}function i(){return n}function l(d){const h=sm(d,n);n.splice(h,0,d),d.record.name&&!ml(d)&&s.set(d.record.name,d)}function c(d,h){let p,g={},b,w;if("name"in d&&d.name){if(p=s.get(d.name),!p)throw As(Ve.MATCHER_NOT_FOUND,{location:d});w=p.record.name,g=Te(pl(h.params,p.keys.filter($=>!$.optional).concat(p.parent?p.parent.keys.filter($=>$.optional):[]).map($=>$.name)),d.params&&pl(d.params,p.keys.map($=>$.name))),b=p.stringify(g)}else if(d.path!=null)b=d.path,p=n.find($=>$.re.test(b)),p&&(g=p.parse(b),w=p.record.name);else{if(p=h.name?s.get(h.name):n.find($=>$.re.test(h.path)),!p)throw As(Ve.MATCHER_NOT_FOUND,{location:d,currentLocation:h});w=p.record.name,g=Te({},h.params,d.params),b=p.stringify(g)}const v=[];let x=p;for(;x;)v.unshift(x.record),x=x.parent;return{name:w,path:b,params:g,matched:v,meta:nm(v)}}e.forEach(d=>a(d));function u(){n.length=0,s.clear()}return{addRoute:a,resolve:c,removeRoute:r,clearRoutes:u,getRoutes:i,getRecordMatcher:o}}function pl(e,t){const n={};for(const s of t)s in e&&(n[s]=e[s]);return n}function fl(e){const t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:tm(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function tm(e){const t={},n=e.props||!1;if("component"in e)t.default=n;else for(const s in e.components)t[s]=typeof n=="object"?n[s]:n;return t}function ml(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function nm(e){return e.reduce((t,n)=>Te(t,n.meta),{})}function sm(e,t){let n=0,s=t.length;for(;n!==s;){const a=n+s>>1;Eu(e,t[a])<0?s=a:n=a+1}const o=om(e);return o&&(s=t.lastIndexOf(o,s-1)),s}function om(e){let t=e;for(;t=t.parent;)if(Cu(t)&&Eu(e,t)===0)return t}function Cu({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function gl(e){const t=zt(ka),n=zt(ri),s=S(()=>{const l=m(e.to);return t.resolve(l)}),o=S(()=>{const{matched:l}=s.value,{length:c}=l,u=l[c-1],d=n.matched;if(!u||!d.length)return-1;const h=d.findIndex(Cs.bind(null,u));if(h>-1)return h;const p=bl(l[c-2]);return c>1&&bl(u)===p&&d[d.length-1].path!==p?d.findIndex(Cs.bind(null,l[c-2])):h}),a=S(()=>o.value>-1&&lm(n.params,s.value.params)),r=S(()=>o.value>-1&&o.value===n.matched.length-1&&ku(n.params,s.value.params));function i(l={}){if(im(l)){const c=t[m(e.replace)?"replace":"push"](m(e.to)).catch(Ys);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>c),c}return Promise.resolve()}return{route:s,href:S(()=>s.value.href),isActive:a,isExactActive:r,navigate:i}}function am(e){return e.length===1?e[0]:e}const rm=Q({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:gl,setup(e,{slots:t}){const n=Pe(gl(e)),{options:s}=zt(ka),o=S(()=>({[vl(e.activeClass,s.linkActiveClass,"router-link-active")]:n.isActive,[vl(e.exactActiveClass,s.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const a=t.default&&am(t.default(n));return e.custom?a:fu("a",{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:o.value},a)}}}),dt=rm;function im(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const t=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function lm(e,t){for(const n in t){const s=t[n],o=e[n];if(typeof s=="string"){if(s!==o)return!1}else if(!Yt(o)||o.length!==s.length||s.some((a,r)=>a.valueOf()!==o[r].valueOf()))return!1}return!0}function bl(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const vl=(e,t,n)=>e??t??n,cm=Q({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){const s=zt(br),o=S(()=>e.route||s.value),a=zt(cl,0),r=S(()=>{let c=m(a);const{matched:u}=o.value;let d;for(;(d=u[c])&&!d.components;)c++;return c}),i=S(()=>o.value.matched[r.value]);No(cl,S(()=>r.value+1)),No(Ff,i),No(br,o);const l=L();return Ae(()=>[l.value,i.value,e.name],([c,u,d],[h,p,g])=>{u&&(u.instances[d]=c,p&&p!==u&&c&&c===h&&(u.leaveGuards.size||(u.leaveGuards=p.leaveGuards),u.updateGuards.size||(u.updateGuards=p.updateGuards))),c&&u&&(!p||!Cs(u,p)||!h)&&(u.enterCallbacks[d]||[]).forEach(b=>b(c))},{flush:"post"}),()=>{const c=o.value,u=e.name,d=i.value,h=d&&d.components[u];if(!h)return yl(n.default,{Component:h,route:c});const p=d.props[u],g=p?p===!0?c.params:typeof p=="function"?p(c):p:null,w=fu(h,Te({},g,t,{onVnodeUnmounted:v=>{v.component.isUnmounted&&(d.instances[u]=null)},ref:l}));return yl(n.default,{Component:w,route:c})||w}}});function yl(e,t){if(!e)return null;const n=e(t);return n.length===1?n[0]:n}const Au=cm;function um(e){const t=em(e.routes,e),n=e.parseQuery||Nf,s=e.stringifyQuery||ll,o=e.history,a=Ps(),r=Ps(),i=Ps(),l=Yn(jn);let c=jn;ps&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const u=Na.bind(null,H=>""+H),d=Na.bind(null,wf),h=Na.bind(null,io);function p(H,de){let ie,fe;return $u(H)?(ie=t.getRecordMatcher(H),fe=de):fe=H,t.addRoute(fe,ie)}function g(H){const de=t.getRecordMatcher(H);de&&t.removeRoute(de)}function b(){return t.getRoutes().map(H=>H.record)}function w(H){return!!t.getRecordMatcher(H)}function v(H,de){if(de=Te({},de||l.value),typeof H=="string"){const M=Pa(n,H,de.path),F=t.resolve({path:M.path},de),U=o.createHref(M.fullPath);return Te(M,F,{params:h(F.params),hash:io(M.hash),redirectedFrom:void 0,href:U})}let ie;if(H.path!=null)ie=Te({},H,{path:Pa(n,H.path,de.path).path});else{const M=Te({},H.params);for(const F in M)M[F]==null&&delete M[F];ie=Te({},H,{params:d(M)}),de.params=d(de.params)}const fe=t.resolve(ie,de),$e=H.hash||"";fe.params=u(h(fe.params));const _=$f(s,Te({},H,{hash:bf($e),path:fe.path})),C=o.createHref(_);return Te({fullPath:_,hash:$e,query:s===ll?Pf(H.query):H.query||{}},fe,{redirectedFrom:void 0,href:C})}function x(H){return typeof H=="string"?Pa(n,H,l.value.path):Te({},H)}function $(H,de){if(c!==H)return As(Ve.NAVIGATION_CANCELLED,{from:de,to:H})}function E(H){return le(H)}function D(H){return E(Te(x(H),{replace:!0}))}function X(H,de){const ie=H.matched[H.matched.length-1];if(ie&&ie.redirect){const{redirect:fe}=ie;let $e=typeof fe=="function"?fe(H,de):fe;return typeof $e=="string"&&($e=$e.includes("?")||$e.includes("#")?$e=x($e):{path:$e},$e.params={}),Te({query:H.query,hash:H.hash,params:$e.path!=null?{}:H.params},$e)}}function le(H,de){const ie=c=v(H),fe=l.value,$e=H.state,_=H.force,C=H.replace===!0,M=X(ie,fe);if(M)return le(Te(x(M),{state:typeof M=="object"?Te({},$e,M.state):$e,force:_,replace:C}),de||ie);const F=ie;F.redirectedFrom=de;let U;return!_&&Sf(s,fe,ie)&&(U=As(Ve.NAVIGATION_DUPLICATED,{to:F,from:fe}),nt(fe,fe,!0,!1)),(U?Promise.resolve(U):P(F,fe)).catch(N=>pn(N)?pn(N,Ve.NAVIGATION_GUARD_REDIRECT)?N:Se(N):K(N,F,fe)).then(N=>{if(N){if(pn(N,Ve.NAVIGATION_GUARD_REDIRECT))return le(Te({replace:C},x(N.to),{state:typeof N.to=="object"?Te({},$e,N.to.state):$e,force:_}),de||F)}else N=re(F,fe,!0,C,$e);return I(F,fe,N),N})}function z(H,de){const ie=$(H,de);return ie?Promise.reject(ie):Promise.resolve()}function B(H){const de=Oe.values().next().value;return de&&typeof de.runWithContext=="function"?de.runWithContext(H):H()}function P(H,de){let ie;const[fe,$e,_]=Bf(H,de);ie=Ba(fe.reverse(),"beforeRouteLeave",H,de);for(const M of fe)M.leaveGuards.forEach(F=>{ie.push(Ln(F,H,de))});const C=z.bind(null,H,de);return ie.push(C),lt(ie).then(()=>{ie=[];for(const M of a.list())ie.push(Ln(M,H,de));return ie.push(C),lt(ie)}).then(()=>{ie=Ba($e,"beforeRouteUpdate",H,de);for(const M of $e)M.updateGuards.forEach(F=>{ie.push(Ln(F,H,de))});return ie.push(C),lt(ie)}).then(()=>{ie=[];for(const M of _)if(M.beforeEnter)if(Yt(M.beforeEnter))for(const F of M.beforeEnter)ie.push(Ln(F,H,de));else ie.push(Ln(M.beforeEnter,H,de));return ie.push(C),lt(ie)}).then(()=>(H.matched.forEach(M=>M.enterCallbacks={}),ie=Ba(_,"beforeRouteEnter",H,de,B),ie.push(C),lt(ie))).then(()=>{ie=[];for(const M of r.list())ie.push(Ln(M,H,de));return ie.push(C),lt(ie)}).catch(M=>pn(M,Ve.NAVIGATION_CANCELLED)?M:Promise.reject(M))}function I(H,de,ie){i.list().forEach(fe=>B(()=>fe(H,de,ie)))}function re(H,de,ie,fe,$e){const _=$(H,de);if(_)return _;const C=de===jn,M=ps?history.state:{};ie&&(fe||C?o.replace(H.fullPath,Te({scroll:C&&M&&M.scroll},$e)):o.push(H.fullPath,$e)),l.value=H,nt(H,de,ie,C),Se()}let V;function ne(){V||(V=o.listen((H,de,ie)=>{if(!qe.listening)return;const fe=v(H),$e=X(fe,qe.currentRoute.value);if($e){le(Te($e,{replace:!0,force:!0}),fe).catch(Ys);return}c=fe;const _=l.value;ps&&If(il(_.fullPath,ie.delta),xa()),P(fe,_).catch(C=>pn(C,Ve.NAVIGATION_ABORTED|Ve.NAVIGATION_CANCELLED)?C:pn(C,Ve.NAVIGATION_GUARD_REDIRECT)?(le(Te(x(C.to),{force:!0}),fe).then(M=>{pn(M,Ve.NAVIGATION_ABORTED|Ve.NAVIGATION_DUPLICATED)&&!ie.delta&&ie.type===mr.pop&&o.go(-1,!1)}).catch(Ys),Promise.reject()):(ie.delta&&o.go(-ie.delta,!1),K(C,fe,_))).then(C=>{C=C||re(fe,_,!1),C&&(ie.delta&&!pn(C,Ve.NAVIGATION_CANCELLED)?o.go(-ie.delta,!1):ie.type===mr.pop&&pn(C,Ve.NAVIGATION_ABORTED|Ve.NAVIGATION_DUPLICATED)&&o.go(-1,!1)),I(fe,_,C)}).catch(Ys)}))}let R=Ps(),Z=Ps(),he;function K(H,de,ie){Se(H);const fe=Z.list();return fe.length?fe.forEach($e=>$e(H,de,ie)):console.error(H),Promise.reject(H)}function ue(){return he&&l.value!==jn?Promise.resolve():new Promise((H,de)=>{R.add([H,de])})}function Se(H){return he||(he=!H,ne(),R.list().forEach(([de,ie])=>H?ie(H):de()),R.reset()),H}function nt(H,de,ie,fe){const{scrollBehavior:$e}=e;if(!ps||!$e)return Promise.resolve();const _=!ie&&jf(il(H.fullPath,0))||(fe||!ie)&&history.state&&history.state.scroll||null;return os().then(()=>$e(H,de,_)).then(C=>C&&Mf(C)).catch(C=>K(C,H,de))}const Y=H=>o.go(H);let be;const Oe=new Set,qe={currentRoute:l,listening:!0,addRoute:p,removeRoute:g,clearRoutes:t.clearRoutes,hasRoute:w,getRoutes:b,resolve:v,options:e,push:E,replace:D,go:Y,back:()=>Y(-1),forward:()=>Y(1),beforeEach:a.add,beforeResolve:r.add,afterEach:i.add,onError:Z.add,isReady:ue,install(H){H.component("RouterLink",dt),H.component("RouterView",Au),H.config.globalProperties.$router=qe,Object.defineProperty(H.config.globalProperties,"$route",{enumerable:!0,get:()=>m(l)}),ps&&!be&&l.value===jn&&(be=!0,E(o.location).catch(fe=>{}));const de={};for(const fe in jn)Object.defineProperty(de,fe,{get:()=>l.value[fe],enumerable:!0});H.provide(ka,qe),H.provide(ri,Tc(de)),H.provide(br,l);const ie=H.unmount;Oe.add(H),H.unmount=function(){Oe.delete(H),Oe.size<1&&(c=jn,V&&V(),V=null,l.value=jn,be=!1,he=!1),ie()}}};function lt(H){return H.reduce((de,ie)=>de.then(()=>B(ie)),Promise.resolve())}return qe}function ii(){return zt(ka)}function li(e){return zt(ri)}function Ha(e){const t=e.indexOf("#");if(t===-1)return e;const n=e.slice(t+1);if(n.startsWith("/"))return n.replace(/^\/+/,"/");if(!n.includes("="))return e;const[s,o]=e.slice(0,t).split("?");return`${s}?${n}${o?`&${o}`:""}`}function Va(e){const[t,n]=e.split("#"),[s,o]=t.split("?"),a=s.endsWith("/")?s:`${s}/`;return o?`${a}#${o}`:n?`${a}#${n}`:a}function dm(e){const t=Uf(e);return{base:t.base,get location(){return Ha(t.location)},get state(){return t.state},push:(n,s)=>t.push(Va(n),s),replace:(n,s)=>t.replace(Va(n),s),go:(n,s)=>t.go(n,s),listen:n=>t.listen((s,o,a)=>n(Ha(s),Ha(o),a)),createHref:n=>t.createHref(Va(n)),destroy:()=>t.destroy()}}const Fe=(e,t,n,s,o,a,r)=>({array:[...e],comparing:t,swapping:n,sorted:[...s],comparisons:o,swaps:a,done:!1,line:r}),Lt=(e,t,n,s)=>({array:[...e],comparing:[],swapping:[],sorted:e.map((o,a)=>a),comparisons:t,swaps:n,done:!0,line:s});function*hm(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0;for(let r=0;r<n-1;r++){let i=!1;for(let l=0;l<n-1-r;l++)o++,yield Fe(t,[l,l+1],[],s,o,a,2),t[l]>t[l+1]&&([t[l],t[l+1]]=[t[l+1],t[l]],a++,i=!0,yield Fe(t,[],[l,l+1],s,o,a,3));if(s.add(n-1-r),!i)break}yield Lt(t,o,a,6)}function*pm(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0;for(let r=0;r<n;r++){let i=r;for(let l=r+1;l<n;l++)o++,yield Fe(t,[i,l],[],s,o,a,3),t[l]<t[i]&&(i=l);i!==r&&([t[r],t[i]]=[t[i],t[r]],a++,yield Fe(t,[],[r,i],s,o,a,5)),s.add(r)}yield Lt(t,o,a,7)}function*fm(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0;for(let r=1;r<n;r++){let i=r;for(;i>0&&(o++,yield Fe(t,[i-1,i],[],s,o,a,2),t[i-1]>t[i]);)[t[i-1],t[i]]=[t[i],t[i-1]],a++,yield Fe(t,[],[i-1,i],s,o,a,3),i--}yield Lt(t,o,a,5)}function*mm(e){const t=[...e],n=new Set;let s=0,o=0;function*a(r,i){if(i-r<=1)return;const l=r+i>>1;yield*a(r,l),yield*a(l,i);const c=[];let u=r,d=l;for(;u<l&&d<i;)s++,yield Fe(t,[u,d],[],n,s,o,5),t[u]<=t[d]?c.push(t[u++]):c.push(t[d++]);for(;u<l;)c.push(t[u++]);for(;d<i;)c.push(t[d++]);for(let h=0;h<c.length;h++)t[r+h]=c[h],o++,yield Fe(t,[],[r+h],n,s,o,7)}yield*a(0,t.length),yield Lt(t,s,o,8)}function*gm(e){const t=[...e],n=new Set;let s=0,o=0;function*a(r,i){if(r>i)return;if(r===i){n.add(r);return}const l=t[i];let c=r;for(let u=r;u<i;u++)s++,yield Fe(t,[u,i],[],n,s,o,4),t[u]<l&&(c!==u&&([t[c],t[u]]=[t[u],t[c]],o++,yield Fe(t,[],[c,u],n,s,o,5)),c++);c!==i&&([t[c],t[i]]=[t[i],t[c]],o++,yield Fe(t,[],[c,i],n,s,o,6)),n.add(c),yield*a(r,c-1),yield*a(c+1,i)}yield*a(0,t.length-1),yield Lt(t,s,o,8)}function*bm(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0;function*r(i,l){for(;2*i+1<=l;){let c=2*i+1;if(c+1<=l&&(o++,yield Fe(t,[c,c+1],[],s,o,a,2),t[c]<t[c+1]&&c++),o++,yield Fe(t,[i,c],[],s,o,a,3),t[i]<t[c])[t[i],t[c]]=[t[c],t[i]],a++,yield Fe(t,[],[i,c],s,o,a,4),i=c;else return}}for(let i=(n>>1)-1;i>=0;i--)yield*r(i,n-1);for(let i=n-1;i>0;i--)[t[0],t[i]]=[t[i],t[0]],a++,yield Fe(t,[],[0,i],s,o,a,8),s.add(i),yield*r(0,i-1);s.add(0),yield Lt(t,o,a,10)}function*vm(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0;for(let r=Math.floor(n/2);r>0;r=Math.floor(r/2))for(let i=r;i<n;i++){let l=i;for(;l>=r&&(o++,yield Fe(t,[l-r,l],[],s,o,a,3),t[l-r]>t[l]);)[t[l-r],t[l]]=[t[l],t[l-r]],a++,yield Fe(t,[],[l-r,l],s,o,a,4),l-=r}yield Lt(t,o,a,6)}const ym=1.3;function*wm(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0,r=n,i=!0;for(;r>1||i;){r=Math.floor(r/ym),r<1&&(r=1),i=!1;for(let l=0;l+r<n;l++)o++,yield Fe(t,[l,l+r],[],s,o,a,5),t[l]>t[l+r]&&([t[l],t[l+r]]=[t[l+r],t[l]],a++,i=!0,yield Fe(t,[],[l,l+r],s,o,a,6))}yield Lt(t,o,a,7)}function*xm(e){const t=[...e],n=t.length,s=new Set,o=0;let a=0;if(n===0){yield Lt(t,o,a,8);return}const r=Math.max(...t),i=new Array(r+1).fill(0);for(let c=0;c<n;c++)yield Fe(t,[c],[],s,o,a,2),i[t[c]]++;for(let c=1;c<=r;c++)i[c]+=i[c-1];const l=new Array(n).fill(0);for(let c=n-1;c>=0;c--){const u=t[c],d=--i[u];l[d]=u,a++,yield Fe(l,[],[d],s,o,a,7)}yield Lt(l,o,a,8)}const Eo=10;function*km(e){let t=[...e];const n=t.length,s=new Set,o=0;let a=0;if(n===0){yield Lt(t,o,a,11);return}const r=Math.max(...t);for(let i=1;Math.floor(r/i)>0;i*=Eo){const l=d=>Math.floor(d/i)%Eo,c=new Array(Eo).fill(0);for(let d=0;d<n;d++)yield Fe(t,[d],[],s,o,a,4),c[l(t[d])]++;for(let d=1;d<Eo;d++)c[d]+=c[d-1];const u=new Array(n).fill(0);for(let d=n-1;d>=0;d--){const h=--c[l(t[d])];u[h]=t[d],a++,yield Fe(u,[],[h],s,o,a,9)}t=u}yield Lt(t,o,a,11)}const ln={bubble:{name:"Bubble Sort",generator:hm,description:"Repeatedly compares adjacent elements and swaps them if out of order, letting the largest values bubble to the end each pass.",complexity:{best:"O(n)",average:"O(n²)",worst:"O(n²)",space:"O(1)"},stable:!0},selection:{name:"Selection Sort",generator:pm,description:"Scans the unsorted region for the minimum element and swaps it into place, growing a sorted prefix from the front.",complexity:{best:"O(n²)",average:"O(n²)",worst:"O(n²)",space:"O(1)"},stable:!1},insertion:{name:"Insertion Sort",generator:fm,description:"Builds the sorted array one item at a time by shifting each new element left until it sits in the correct spot.",complexity:{best:"O(n)",average:"O(n²)",worst:"O(n²)",space:"O(1)"},stable:!0},merge:{name:"Merge Sort",generator:mm,description:"Divides the array in half recursively, sorts each half, then merges the sorted halves back together. Consistent O(n log n).",complexity:{best:"O(n log n)",average:"O(n log n)",worst:"O(n log n)",space:"O(n)"},stable:!0},quick:{name:"Quick Sort",generator:gm,description:"Partitions the array around a pivot so smaller values sit left and larger right, then recurses into each side. Fast in practice.",complexity:{best:"O(n log n)",average:"O(n log n)",worst:"O(n²)",space:"O(log n)"},stable:!1},heap:{name:"Heap Sort",generator:bm,description:"Builds a max-heap, then repeatedly moves the largest element to the end and re-heapifies the shrinking heap.",complexity:{best:"O(n log n)",average:"O(n log n)",worst:"O(n log n)",space:"O(1)"},stable:!1},shell:{name:"Shell Sort",generator:vm,description:"Generalizes insertion sort by comparing and swapping elements far apart first, shrinking the gap each pass until a final gap-1 pass leaves the array sorted.",complexity:{best:"O(n log n)",average:"O(n^1.5)",worst:"O(n²)",space:"O(1)"},stable:!1},comb:{name:"Comb Sort",generator:wm,description:"Improves bubble sort by comparing elements separated by a shrinking gap (÷1.3 each pass) instead of only adjacent ones, clearing small trailing values much faster.",complexity:{best:"O(n log n)",average:"O(n²/2ᵖ)",worst:"O(n²)",space:"O(1)"},stable:!1},counting:{name:"Counting Sort",generator:xm,description:"Counts how many times each value occurs, turns those counts into placement offsets, and drops every element straight into its final slot — no comparisons needed.",complexity:{best:"O(n + k)",average:"O(n + k)",worst:"O(n + k)",space:"O(n + k)"},stable:!0},radix:{name:"Radix Sort",generator:km,description:"Sorts integers one decimal digit at a time, least significant first, using a stable counting sort per digit until every digit position has been processed.",complexity:{best:"O(d·(n + b))",average:"O(d·(n + b))",worst:"O(d·(n + b))",space:"O(n + b)"},stable:!0}},ns=(e,t,n,s,o,a,r)=>({array:[...e],low:t,high:n,mid:s,checking:o,target:a,foundIndex:null,comparisons:r,done:!1}),Tt=(e,t,n,s)=>({array:[...e],low:null,high:null,mid:null,checking:null,target:t,foundIndex:n,comparisons:s,done:!0});function*$m(e,t){const n=[...e],s=n.length;let o=0;for(let a=0;a<s;a++)if(o++,yield ns(n,0,s-1,null,a,t,o),n[a]===t){yield Tt(n,t,a,o);return}yield Tt(n,t,null,o)}function*Sm(e,t){const n=[...e];let s=0,o=n.length-1,a=0;for(;s<=o;){const r=Math.floor((s+o)/2);if(a++,yield ns(n,s,o,r,r,t,a),n[r]===t){yield Tt(n,t,r,a);return}n[r]<t?s=r+1:o=r-1}yield Tt(n,t,null,a)}function*_m(e,t){const n=[...e],s=n.length;let o=0;if(s===0){yield Tt(n,t,null,o);return}const a=Math.max(1,Math.floor(Math.sqrt(s)));let r=0,i=Math.min(a,s)-1;for(;;){if(o++,yield ns(n,r,i,null,i,t,o),n[i]===t){yield Tt(n,t,i,o);return}if(n[i]>t||i===s-1)break;r=i+1,i=Math.min(i+a,s-1)}for(let l=r;l<i;l++)if(o++,yield ns(n,r,i,null,l,t,o),n[l]===t){yield Tt(n,t,l,o);return}yield Tt(n,t,null,o)}function*Em(e,t){const n=[...e];let s=0,o=n.length-1,a=0;for(;s<=o&&t>=n[s]&&t<=n[o];){let r;if(n[s]===n[o]?r=s:r=s+Math.floor((t-n[s])*(o-s)/(n[o]-n[s])),a++,yield ns(n,s,o,r,r,t,a),n[r]===t){yield Tt(n,t,r,a);return}n[r]<t?s=r+1:o=r-1}yield Tt(n,t,null,a)}function*Cm(e,t){const n=[...e],s=n.length;let o=0,a=0,r=1;for(;r<s;){if(o++,yield ns(n,a,r,null,r,t,o),n[r]===t){yield Tt(n,t,r,o);return}if(n[r]>t)break;a=r,r*=2}let i=Math.min(r,s-1);for(;a<=i;){const l=Math.floor((a+i)/2);if(o++,yield ns(n,a,i,l,l,t,o),n[l]===t){yield Tt(n,t,l,o);return}n[l]<t?a=l+1:i=l-1}yield Tt(n,t,null,o)}const mo={linear:{name:"Linear Search",generator:$m,description:"Scans the array from left to right, comparing each element to the target until a match is found or every element has been checked.",complexity:{best:"O(1)",average:"O(n)",worst:"O(n)",space:"O(1)"}},binary:{name:"Binary Search",generator:Sm,description:"Repeatedly compares the target to the middle element of a sorted array and discards the half that cannot contain it, halving the search range each step.",complexity:{best:"O(1)",average:"O(log n)",worst:"O(log n)",space:"O(1)"}},jump:{name:"Jump Search",generator:_m,description:"Advances through a sorted array in fixed-size blocks of about √n, testing only the last element of each block, then falls back to a linear scan of the block where the target must lie.",complexity:{best:"O(1)",average:"O(√n)",worst:"O(√n)",space:"O(1)"}},interpolation:{name:"Interpolation Search",generator:Em,description:"Estimates where the target should be by linearly interpolating between the values at the low and high ends of the search range, rather than always probing the midpoint like binary search.",complexity:{best:"O(1)",average:"O(log log n)",worst:"O(n)",space:"O(1)"}},exponential:{name:"Exponential Search",generator:Cm,description:"Doubles a bound (1, 2, 4, 8, ...) until it overshoots the target, then binary searches within the range that doubling identified.",complexity:{best:"O(1)",average:"O(log n)",worst:"O(log n)",space:"O(1)"}}},Ts=(e,t,n)=>({visited:[...e],frontier:[...t],current:n,path:[],done:!1}),Ye=(e,t)=>({visited:[...e],frontier:[],current:null,path:[...t],done:!0}),Ms=[[-1,0],[1,0],[0,-1],[0,1]],Ze=(e,t)=>`${e},${t}`;function Is(e){const t=e.length,n=t>0?e[0].length:0,s=(a,r)=>a>=0&&a<t&&r>=0&&r<n;return{rows:t,cols:n,inBounds:s,isOpen:(a,r)=>s(a,r)&&e[a][r]===0}}function go(e,t){const n=[t];let s=Ze(t.row,t.col);for(;e.has(s);){const o=e.get(s);n.push(o),s=Ze(o.row,o.col)}return n.reverse()}function*Am(e,t,n){const{isOpen:s}=Is(e);if(!s(t.row,t.col)||!s(n.row,n.col)){yield Ye([],[]);return}const o=new Map,a=new Set([Ze(t.row,t.col)]),r=[],i=[t];for(;i.length>0;){const l=i.shift();if(r.push(l),yield Ts(r,i,l),l.row===n.row&&l.col===n.col){yield Ye(r,go(o,n));return}for(const[c,u]of Ms){const d=l.row+c,h=l.col+u;if(!s(d,h))continue;const p=Ze(d,h);a.has(p)||(a.add(p),o.set(p,l),i.push({row:d,col:h}))}}yield Ye(r,[])}function*Om(e,t,n){const{isOpen:s}=Is(e);if(!s(t.row,t.col)||!s(n.row,n.col)){yield Ye([],[]);return}const o=new Map,a=new Set([Ze(t.row,t.col)]),r=[],i=[t];for(;i.length>0;){const l=i.pop();if(r.push(l),yield Ts(r,i,l),l.row===n.row&&l.col===n.col){yield Ye(r,go(o,n));return}for(const[c,u]of Ms){const d=l.row+c,h=l.col+u;if(!s(d,h))continue;const p=Ze(d,h);a.has(p)||(a.add(p),o.set(p,l),i.push({row:d,col:h}))}}yield Ye(r,[])}function*Tm(e,t,n){const{isOpen:s}=Is(e);if(!s(t.row,t.col)||!s(n.row,n.col)){yield Ye([],[]);return}const o=Ze(t.row,t.col),a=new Map([[o,0]]),r=new Map,i=new Set,l=new Map([[o,t]]),c=[];for(;l.size>0;){let u=null,d=null,h=1/0;for(const[p,g]of l){const b=a.get(p);b<h&&(h=b,u=p,d=g)}if(l.delete(u),i.add(u),c.push(d),yield Ts(c,[...l.values()],d),d.row===n.row&&d.col===n.col){yield Ye(c,go(r,n));return}for(const[p,g]of Ms){const b=d.row+p,w=d.col+g;if(!s(b,w))continue;const v=Ze(b,w);if(i.has(v))continue;const x=h+1;x<(a.get(v)??1/0)&&(a.set(v,x),r.set(v,d),l.set(v,{row:b,col:w}))}}yield Ye(c,[])}function wl(e,t,n){return Math.abs(e-n.row)+Math.abs(t-n.col)}function*Mm(e,t,n){const{isOpen:s}=Is(e);if(!s(t.row,t.col)||!s(n.row,n.col)){yield Ye([],[]);return}const o=Ze(t.row,t.col),a=new Map([[o,0]]),r=new Map([[o,wl(t.row,t.col,n)]]),i=new Map,l=new Set,c=new Map([[o,t]]),u=[];for(;c.size>0;){let d=null,h=null,p=1/0;for(const[b,w]of c){const v=r.get(b)??1/0;v<p&&(p=v,d=b,h=w)}if(c.delete(d),l.add(d),u.push(h),yield Ts(u,[...c.values()],h),h.row===n.row&&h.col===n.col){yield Ye(u,go(i,n));return}const g=a.get(d);for(const[b,w]of Ms){const v=h.row+b,x=h.col+w;if(!s(v,x))continue;const $=Ze(v,x);if(l.has($))continue;const E=g+1;E<(a.get($)??1/0)&&(a.set($,E),r.set($,E+wl(v,x,n)),i.set($,h),c.set($,{row:v,col:x}))}}yield Ye(u,[])}function*Im(e,t,n){const{rows:s,cols:o,isOpen:a}=Is(e);if(!a(t.row,t.col)||!a(n.row,n.col)){yield Ye([],[]);return}const r=[];for(let u=0;u<s;u++)for(let d=0;d<o;d++)a(u,d)&&r.push({row:u,col:d});const i=new Map([[Ze(t.row,t.col),0]]),l=new Map,c=[t];for(let u=0;u<r.length-1;u++){const d=[];for(const h of r){const p=i.get(Ze(h.row,h.col));if(p!==void 0)for(const[g,b]of Ms){const w=h.row+g,v=h.col+b;if(!a(w,v))continue;const x=Ze(w,v),$=p+1,E=i.get(x);E!==void 0&&$>=E||(E===void 0&&c.push({row:w,col:v}),i.set(x,$),l.set(x,h),d.push({row:w,col:v}),yield Ts(c,d,{row:w,col:v}))}}if(d.length===0)break}if(!i.has(Ze(n.row,n.col))){yield Ye(c,[]);return}yield Ye(c,go(l,n))}const jm=600;function*Rm(e,t,n){const{rows:s,cols:o,isOpen:a}=Is(e);if(!a(t.row,t.col)||!a(n.row,n.col)){yield Ye([],[]);return}const r=[],i=new Map;for(let w=0;w<s;w++)for(let v=0;v<o;v++)a(w,v)&&(i.set(Ze(w,v),r.length),r.push({row:w,col:v}));const l=r.length;if(l>jm){yield Ye([],[]);return}const c=new Float64Array(l*l).fill(1/0),u=new Int32Array(l*l).fill(-1);for(let w=0;w<l;w++){c[w*l+w]=0,u[w*l+w]=w;const{row:v,col:x}=r[w];for(const[$,E]of Ms){const D=i.get(Ze(v+$,x+E));D!==void 0&&(c[w*l+D]=1,u[w*l+D]=D)}}const d=i.get(Ze(t.row,t.col)),h=i.get(Ze(n.row,n.col)),p=()=>{const w=[];for(let v=0;v<l;v++)c[d*l+v]!==1/0&&w.push(r[v]);return w};for(let w=0;w<l;w++){const v=w*l,x=[];for(let $=0;$<l;$++){const E=$*l,D=c[E+w];if(D!==1/0)for(let X=0;X<l;X++){const le=D+c[v+X];le>=c[E+X]||(c[E+X]=le,u[E+X]=u[E+w],$===d&&x.push(r[X]))}}yield Ts(p(),[r[w],...x],r[w])}if(u[d*l+h]===-1){yield Ye(p(),[]);return}const g=[r[d]];let b=d;for(;b!==h;)b=u[b*l+h],g.push(r[b]);yield Ye(p(),g)}const bo={bfs:{name:"BFS",generator:Am,description:"Explores the grid ring by ring using a FIFO queue. Guarantees the shortest path on this unweighted grid, since every step costs the same.",complexity:{best:"O(rows×cols)",average:"O(rows×cols)",worst:"O(rows×cols)",space:"O(rows×cols)"}},dfs:{name:"DFS",generator:Om,description:"Dives down one path as far as possible before backtracking. Finds *a* connected path to the goal but does NOT guarantee the shortest one.",complexity:{best:"O(rows×cols)",average:"O(rows×cols)",worst:"O(rows×cols)",space:"O(rows×cols)"}},dijkstra:{name:"Dijkstra",generator:Tm,description:"Settles the unvisited cell with the smallest known distance each round (uniform edge weight of 1). This implementation selects that cell with a plain array scan rather than a binary heap, so it is honestly O((rows×cols)²) worst case, not the idealized heap-backed O(E log V).",complexity:{best:"O((rows×cols)²)",average:"O((rows×cols)²)",worst:"O((rows×cols)²)",space:"O(rows×cols)"}},astar:{name:"A*",generator:Mm,description:"Like Dijkstra, but prioritizes cells by distance-so-far plus a Manhattan-distance estimate to the goal, so it usually expands far fewer cells. Still selects the next cell via a plain array scan, so the worst case remains O((rows×cols)²), same as this Dijkstra implementation — the heuristic helps in practice, not in the asymptotic bound.",complexity:{best:"O(rows×cols)",average:"O((rows×cols)²)",worst:"O((rows×cols)²)",space:"O(rows×cols)"}},bellmanFord:{name:"Bellman-Ford",generator:Im,description:"Sweeps the entire edge list over and over, letting better distances trickle one hop further per pass, until a whole pass changes nothing. It reaches the same answer as Dijkstra far more slowly and with no priority queue at all — watch the frontier collapse and rebuild to see where one pass ends and the next begins. Unlike the four searches above it never stops early at the goal: it has no way to know a distance is final until the sweeps settle, so it always solves for every reachable cell.",complexity:{best:"O(rows×cols)",average:"O((rows+cols)×rows×cols)",worst:"O((rows×cols)²)",space:"O(rows×cols)"}},floydWarshall:{name:"Floyd-Warshall",generator:Rm,description:"The all-pairs algorithm: instead of searching, it fills a full every-cell-to-every-cell distance table by letting each cell in turn act as an intermediate stop. The single amber cell marching through the grid is that pivot; the answer to this particular query is one row of the table, read out at the end. Genuinely cubic — it does roughly 30 million relaxations on this grid to answer a question BFS answers in 375 — and it is here to show that shape, not to compete.",complexity:{best:"O((rows×cols)³)",average:"O((rows×cols)³)",worst:"O((rows×cols)³)",space:"O((rows×cols)²)"}}};function*Dm(e,t){const n=[],s=new Set,o=[];if(!e.has(t)){yield{visited:n,frontier:[],current:null,done:!0};return}for(o.push(t),s.add(t);o.length>0;){const a=o.shift();n.push(a);for(const r of e.get(a)??[])s.has(r)||(s.add(r),o.push(r));yield{visited:[...n],frontier:[...o],current:a,done:!1}}yield{visited:[...n],frontier:[],current:null,done:!0}}function*Lm(e,t){const n=[],s=new Set,o=[];if(!e.has(t)){yield{visited:n,frontier:[],current:null,done:!0};return}for(o.push(t);o.length>0;){const a=o.pop();if(s.has(a))continue;s.add(a),n.push(a);const r=e.get(a)??[];for(let i=r.length-1;i>=0;i--){const l=r[i];s.has(l)||o.push(l)}yield{visited:[...n],frontier:[...o],current:a,done:!1}}yield{visited:[...n],frontier:[],current:null,done:!0}}function*Nm(e,t){const n=[],s=new Set;if(!e.has(t)){yield{visited:n,frontier:[],current:null,done:!0};return}const o=[t,...[...e.keys()].filter(a=>a!==t)];for(const a of o){if(s.has(a))continue;const r=[[a,null]];for(;r.length>0;){const[i,l]=r.pop();if(s.has(i))continue;s.add(i),n.push(i);const c=e.get(i)??[];let u=!1;for(let d=c.length-1;d>=0;d--){const h=c[d];if(!u&&h===l){u=!0;continue}if(s.has(h)){yield{visited:[...n],frontier:[],current:h,done:!0};return}r.push([h,i])}yield{visited:[...n],frontier:r.map(([d])=>d),current:i,done:!1}}}yield{visited:[...n],frontier:[],current:null,done:!0}}function*Pm(e,t){const n=[],s=new Set,o=new Map;if(!e.has(t)){yield{visited:n,frontier:[],current:null,done:!0};return}const a=[t,...[...e.keys()].filter(r=>r!==t)];for(const r of a){if(s.has(r))continue;const i=[r];for(s.add(r),o.set(r,0);i.length>0;){const l=i.shift();n.push(l);const c=o.get(l),u=c===0?1:0;for(const d of e.get(l)??[])if(!s.has(d))s.add(d),o.set(d,u),i.push(d);else if(o.get(d)===c){yield{visited:[...n],frontier:[...i],current:d,done:!0};return}yield{visited:[...n],frontier:[...i],current:l,done:!1}}}yield{visited:[...n],frontier:[],current:null,done:!0}}const vo={bfs:{name:"BFS Traversal",generator:Dm,description:"Explores the graph level by level from the start node, visiting every neighbor of the current node before moving deeper, using a queue to track the frontier.",complexity:{time:"O(V + E)",space:"O(V)"}},dfs:{name:"DFS Traversal",generator:Lm,description:"Explores as far as possible down one branch from the start node before backtracking, using a stack to track nodes still waiting to be explored.",complexity:{time:"O(V + E)",space:"O(V)"}},"cycle-detection":{name:"Cycle Detection",generator:Nm,description:"Walks the graph depth-first looking for an edge back to an already-visited node other than the one just arrived from — undirected only, and sweeps every component, not just the one the start node reaches, since a cycle elsewhere still counts.",complexity:{time:"O(V + E)",space:"O(V)"}},"bipartite-check":{name:"Bipartite Check",generator:Pm,description:"Attempts to 2-colour the graph breadth-first, alternating colour with every hop; finds no valid colouring exists the moment an edge connects two same-coloured nodes. Checks every component, since one component alone being bipartite says nothing about the rest.",complexity:{time:"O(V + E)",space:"O(V)"}}},es=1/0,vr=900,Fm=2e3;function Qo(e,t){const n=e;if(n.kind!==t.kind)return`This algorithm needs a ${n.kind} input.`;const s=n.validate(t);if(s)return s;const{rows:o,cols:a}=n.dims(t),r=o*a;return r>vr?`That table would be ${o} x ${a} = ${r} cells; the limit is ${vr}.`:null}function Ou(e,t){const n=e,s=t.kind===n.kind?t:n.defaults;return{input:s,recurrence:n.recurrence,axes:n.axes(s),dims:n.dims(s),naiveCalls:n.naiveCalls(s),depsOf:(o,a,r)=>n.depsOf(s,o,a,r),generator:()=>n.generator(s)}}function Bn(e,t){return{table:Array.from({length:e},()=>new Array(t).fill(null)),path:[],cellsFilled:0}}function $t(e,t,n,s){e.table[t][n]===null&&(e.cellsFilled+=1),e.table[t][n]=s}function Mt(e,t){e.path.push({row:t.row,col:t.col})}function rs(e){return{row:e.row,col:e.col}}function Tu(e){return e.map(t=>[...t])}function Ee(e,t,n,s,o,a){return{table:Tu(e.table),cursor:t,deps:n,chosen:s,explain:o,path:[...e.path],result:null,cellsFilled:e.cellsFilled,done:!1,line:a}}function Hn(e,t,n,s){return{table:Tu(e.table),cursor:null,deps:[],chosen:null,explain:n,path:[...e.path],result:t,cellsFilled:e.cellsFilled,done:!0,line:s}}function Ge(e,t,n,s){return{row:t,col:n,label:s,value:e[t][n]}}function St(e,t){let n=null;for(const s of e)(n===null||(t==="max"?s.score>n.score:s.score<n.score))&&(n=s);return n}function ss(e){return e===null?"·":e===es?"∞":String(e)}function Qe(e){return`dp[${e}]`}function we(e,t){return`dp[${e}][${t}]`}function js(e,t){return`${e}(${t.map(n=>n.text).join(", ")})`}function Ut(e,t,n){return`${e} = ${t} = ${ss(n)}`}function En(e,t,n){return`${e} = ${ss(t)}  (${n})`}const yr=Number.MAX_SAFE_INTEGER;function ht(e,t){const n=e+t;return n>=yr?yr:n}function Mu(e){return e>=yr}function xl(e){return Mu(e)?"> 9.0e15":e<1e6?e.toLocaleString():e.toExponential(1)}function Bm(e){if(e<0)return 0;const t=[1,1];for(let n=2;n<=e;n++)t[n]=ht(1,ht(t[n-1],t[n-2]));return t[Math.min(e,t.length-1)]}function Hm(e,t){if(t<0)return 0;const n=new Array(t+1).fill(0);n[0]=1;for(let s=1;s<=t;s++){let o=1;for(const a of e)a>0&&a<=s&&(o=ht(o,n[s-a]));n[s]=o}return n[t]}function Vm(e){const t=e.length,n=new Array(t).fill(1);let s=0;for(let o=0;o<t;o++){let a=1;for(let r=0;r<o;r++)e[r]<e[o]&&(a=ht(a,n[r]));n[o]=a,s=ht(s,a)}return s}function Iu(e,t){if(t<0)return 0;let n=new Array(t+1).fill(1);for(const s of e){const o=new Array(t+1).fill(0);for(let a=0;a<=t;a++){let r=ht(1,n[a]);s>=0&&s<=a&&(r=ht(r,n[a-s])),o[a]=r}n=o}return n[t]}function zm(e,t){const n=e.length,s=t.length;let o=new Array(s+1).fill(1);for(let a=1;a<=n;a++){const r=new Array(s+1).fill(1);for(let i=1;i<=s;i++)r[i]=e[a-1]===t[i-1]?ht(1,o[i-1]):ht(1,ht(o[i],r[i-1]));o=r}return o[s]}function Um(e,t){const n=e.length,s=t.length;let o=new Array(s+1).fill(1);for(let a=1;a<=n;a++){const r=new Array(s+1).fill(1);for(let i=1;i<=s;i++)e[a-1]===t[i-1]?r[i]=ht(1,o[i-1]):r[i]=ht(1,ht(o[i-1],ht(o[i],r[i-1])));o=r}return o[s]}function qm(e){if(e<=0)return 0;const t=Array.from({length:e},()=>new Array(e).fill(1));for(let n=2;n<=e;n++)for(let s=0;s+n-1<e;s++){const o=s+n-1;let a=1;for(let r=s;r<o;r++)a=ht(a,ht(t[s][r],t[r+1][o]));t[s][o]=a}return t[0][e-1]}function ju(e,t){if(e<2)return[];const n=Ge(t,0,e-1,"f(k-1)"),s=Ge(t,0,e-2,"f(k-2)");return[{deps:[n],score:n.value??0,text:`${Qe(e-1)}=${n.value??0}`},{deps:[s],score:s.value??0,text:`${Qe(e-2)}=${s.value??0}`}]}function Km(e,t,n,s){return ju(n,s).flatMap(o=>o.deps)}function*Wm(e){const t=e.n,n=Bn(1,t+1);for(let a=0;a<=t;a++){if(a<2){$t(n,0,a,a);const d={row:0,col:a},h=En(Qe(a),a,"base case");yield Ee(n,d,[],null,h,0);continue}const r=ju(a,n.table),i=r.flatMap(d=>d.deps),l=r[0].score+r[1].score;$t(n,0,a,l);const c={row:0,col:a},u=Ut(Qe(a),r.map(d=>d.text).join(" + "),l);yield Ee(n,c,i,null,u,1)}for(let a=t;a>=0;a--){Mt(n,{row:0,col:a});const r=`${Qe(a)} = ${n.table[0][a]} contributed to every later cell`;yield Ee(n,null,[],null,r,2)}const s=n.table[0][t]??0,o=`fib(${t}) = ${s}`;yield Hn(n,o,`${Qe(t)} = ${s}`,3)}const Gm={kind:"scalar",defaults:{kind:"scalar",n:12},recurrence:"dp[k] = dp[k-1] + dp[k-2]",axes:e=>({rowHeaders:["fib(k)"],colHeaders:Array.from({length:e.n+1},(t,n)=>String(n)),rowTitle:"",colTitle:"k"}),dims:e=>({rows:1,cols:e.n+1,fillable:e.n+1}),validate:e=>Number.isInteger(e.n)&&e.n>=0&&e.n<=40?null:"n must be a whole number from 0 to 40.",depsOf:Km,generator:Wm,naiveCalls:e=>Bm(e.n)};function wr(e,t,n){if(t===0)return[];const s=[];for(const o of e.coins){if(o>t)continue;const a=Ge(n,0,t-o,`coin ${o}`),r=a.value??es,i=r===es?es:r+1;s.push({deps:[a],score:i,text:`1+${Qe(t-o)}=${ss(i)}`})}return s}function Ym(e,t,n,s){return wr(e,n,s).flatMap(o=>o.deps)}function*Xm(e){const{amount:t}=e,n=Bn(1,t+1);$t(n,0,0,0),yield Ee(n,{row:0,col:0},[],null,En(Qe(0),0,"zero coins make 0"),0);for(let l=1;l<=t;l++){const c=wr(e,l,n.table),u=c.flatMap(w=>w.deps),d=St(c,"min"),h=d===null?es:d.score;$t(n,0,l,h);const p={row:0,col:l},g=d!==null&&h!==es?rs(d.deps[0]):null,b=c.length===0?En(Qe(l),h,"no coin is small enough"):Ut(Qe(l),js("min",c),h);yield Ee(n,p,u,g,b,2)}const s=[];let o=t;const a=n.table[0][t]!==es;if(a){Mt(n,{row:0,col:o});const l=`start at ${Qe(o)} = ${ss(n.table[0][o])}`;for(yield Ee(n,null,[],null,l,3);o>0;){const c=St(wr(e,o,n.table),"min");if(c===null)break;const u=c.deps[0].col,d=o-u;s.push(d),o=u,Mt(n,{row:0,col:o});const h=`take coin ${d} — ${Qe(o+d)} came from ${Qe(o)}`;yield Ee(n,null,[],null,h,3)}}const r=n.table[0][t],i=a?`${s.join(" + ")} = ${t}  (${s.length} coin${s.length===1?"":"s"})`:`no combination of {${e.coins.join(", ")}} makes ${t}`;yield Hn(n,i,`${Qe(t)} = ${ss(r)}`,4)}const Jm={kind:"coins",defaults:{kind:"coins",coins:[1,3,4],amount:11},recurrence:"dp[a] = 1 + min(dp[a - c]) over coins c <= a",axes:e=>({rowHeaders:["min coins"],colHeaders:Array.from({length:e.amount+1},(t,n)=>String(n)),rowTitle:"",colTitle:"amount"}),dims:e=>({rows:1,cols:e.amount+1,fillable:e.amount+1}),validate:e=>e.coins.length===0?"Enter at least one coin.":e.coins.some(t=>!Number.isInteger(t)||t<1)?"Coin values must be whole numbers of at least 1.":new Set(e.coins).size!==e.coins.length?"Coin values must be distinct.":!Number.isInteger(e.amount)||e.amount<0?"Amount must be 0 or more.":null,depsOf:Ym,generator:Xm,naiveCalls:e=>Hm(e.coins,e.amount)};function xr(e,t,n){const s=e.values,o=[];for(let a=0;a<t;a++){if(s[a]>=s[t])continue;const r=Ge(n,0,a,`a[${a}]=${s[a]}`);o.push({deps:[r],score:(r.value??0)+1,text:`${Qe(a)}=${r.value??0}`})}return o}function Qm(e,t,n,s){return xr(e,n,s).flatMap(o=>o.deps)}function*Zm(e){const t=e.values,n=t.length,s=Bn(1,n);for(let u=0;u<n;u++){const d=xr(e,u,s.table),h=d.flatMap(w=>w.deps),p=St(d,"max"),g=p===null?1:p.score;$t(s,0,u,g);const b={row:0,col:u};if(p===null){const w=En(Qe(u),1,`nothing to the left is smaller than ${t[u]}`);yield Ee(s,b,h,null,w,0)}else{const w=`1 + ${js("max",d)}`,v=Ut(Qe(u),w,g);yield Ee(s,b,h,rs(p.deps[0]),v,2)}}let o=-1;for(let u=0;u<n;u++)(o===-1||(s.table[0][u]??0)>(s.table[0][o]??0))&&(o=u);const a=[];let r=o;for(;r>=0;){a.push(r),Mt(s,{row:0,col:r});const u=`a[${r}]=${t[r]} is in the subsequence (${Qe(r)}=${s.table[0][r]})`;yield Ee(s,null,[],null,u,3);const d=St(xr(e,r,s.table),"max");r=d===null?-1:d.deps[0].col}a.reverse();const i=o===-1?0:s.table[0][o]??0,l=a.map(u=>t[u]).join(", "),c=o===-1?"the sequence is empty":`[${l}]  (length ${i})`;yield Hn(s,c,`longest increasing subsequence has length ${i}`,4)}const eg={kind:"sequence",defaults:{kind:"sequence",values:[3,10,2,1,20,4,6,21,5]},recurrence:"dp[i] = 1 + max(dp[j]) over j < i with a[j] < a[i]",axes:e=>({rowHeaders:["LIS ending here"],colHeaders:e.values.map(String),rowTitle:"",colTitle:"a[i]"}),dims:e=>({rows:1,cols:e.values.length,fillable:e.values.length}),validate:e=>e.values.length===0?"Enter at least one number.":e.values.length>40?"Enter at most 40 numbers.":null,depsOf:Qm,generator:Zm,naiveCalls:e=>Vm(e.values)};function kr(e,t,n,s){if(t===0)return[];const o=e.items[t-1],a=Ge(s,t-1,n,"skip"),r=[{deps:[a],score:a.value??0,text:`${we(t-1,n)}=${a.value??0}`}];if(o.weight<=n){const i=Ge(s,t-1,n-o.weight,"take"),l=(i.value??0)+o.value,c=we(t-1,n-o.weight);r.push({deps:[i],score:l,text:`${o.value}+${c}=${l}`})}return r}function tg(e,t,n,s){return kr(e,t,n,s).flatMap(o=>o.deps)}function*ng(e){const{items:t,capacity:n}=e,s=t.length+1,o=Bn(s,n+1);for(let h=0;h<=n;h++){$t(o,0,h,0);const p={row:0,col:h},g=En(we(0,h),0,"no items to choose from");yield Ee(o,p,[],null,g,0)}for(let h=1;h<s;h++)for(let p=0;p<=n;p++){const g=kr(e,h,p,o.table),b=g.flatMap(D=>D.deps),w=St(g,"max"),v=w===null?0:w.score;$t(o,h,p,v);const x={row:h,col:p},$=w===null?null:rs(w.deps[0]),E=Ut(we(h,p),js("max",g),v);yield Ee(o,x,b,$,E,4)}const a=[];let r=s-1,i=n;for(Mt(o,{row:r,col:i}),yield Ee(o,null,[],null,`start at ${we(r,i)} = ${o.table[r][i]}`,5);r>0;){const h=St(kr(e,r,i,o.table),"max");if(h===null)break;const p=h.deps[0],g=p.label==="take";g&&a.push(r);const b=t[r-1],w=g?`take item #${r} (w=${b.weight}, v=${b.value}) — drop to ${we(p.row,p.col)}`:`skip item #${r} — ${we(r,i)} equals ${we(p.row,p.col)}`;r=p.row,i=p.col,Mt(o,{row:r,col:i}),yield Ee(o,null,[],null,w,5)}a.reverse();const l=a.reduce((h,p)=>h+t[p-1].weight,0),c=o.table[s-1][n]??0,u=a.map(h=>`#${h}`).join(", "),d=a.length?`take {${u}} — weight ${l}/${n}, value ${c}`:`take nothing — no item fits in ${n}`;yield Hn(o,d,`${we(s-1,n)} = ${c}`,6)}const sg={kind:"items",defaults:{kind:"items",items:[{weight:2,value:3},{weight:3,value:4},{weight:4,value:5},{weight:5,value:8}],capacity:9},recurrence:"dp[i][c] = max(dp[i-1][c], v_i + dp[i-1][c - w_i])",axes:e=>({rowHeaders:["—",...e.items.map((t,n)=>`#${n+1} w${t.weight} v${t.value}`)],colHeaders:Array.from({length:e.capacity+1},(t,n)=>String(n)),rowTitle:"items",colTitle:"capacity"}),dims:e=>{const t=e.items.length+1,n=e.capacity+1;return{rows:t,cols:n,fillable:t*n}},validate:e=>Ru(e,"capacity"),depsOf:tg,generator:ng,naiveCalls:e=>Iu(e.items.map(t=>t.weight),e.capacity)};function Ru(e,t){return e.items.length===0?"Enter at least one item.":e.items.some(n=>!Number.isInteger(n.weight)||n.weight<1)?"Item weights must be whole numbers of at least 1.":e.items.some(n=>!Number.isInteger(n.value)||n.value<0)?"Item values must be whole numbers of 0 or more.":!Number.isInteger(e.capacity)||e.capacity<0?`The ${t} must be 0 or more.`:null}function $r(e,t,n,s){if(t===0)return[];const o=e.items[t-1],a=Ge(s,t-1,n,"skip"),r=[{deps:[a],score:a.value??0,text:`${we(t-1,n)}=${a.value??0}`}];if(o.weight<=n){const i=Ge(s,t-1,n-o.weight,"take"),l=i.value??0;r.push({deps:[i],score:l,text:`${we(t-1,n-o.weight)}=${l}`})}return r}function og(e,t,n,s){return $r(e,t,n,s).flatMap(o=>o.deps)}function*ag(e){const{items:t,capacity:n}=e,s=t.length+1,o=Bn(s,n+1);for(let d=0;d<=n;d++){const h=d===0?1:0;$t(o,0,d,h);const p={row:0,col:d},g=En(we(0,d),h,d===0?"the empty set sums to 0":"no items yet");yield Ee(o,p,[],null,g,0)}for(let d=1;d<s;d++)for(let h=0;h<=n;h++){const p=$r(e,d,h,o.table),g=p.flatMap(D=>D.deps),b=St(p,"max"),w=b===null?0:b.score;$t(o,d,h,w);const v={row:d,col:h},x=w===1&&b!==null?rs(b.deps[0]):null,$=p.map(D=>D.text).join(" or "),E=Ut(we(d,h),$,w);yield Ee(o,v,g,x,E,4)}const a=o.table[s-1][n]===1,r=[];let i=s-1,l=n;if(a)for(Mt(o,{row:i,col:l}),yield Ee(o,null,[],null,`start at ${we(i,l)} = 1`,5);i>0;){const d=St($r(e,i,l,o.table),"max");if(d===null||d.score!==1)break;const h=d.deps[0],p=h.label==="take";p&&r.push(i);const g=t[i-1],b=p?`take item #${i} (w=${g.weight}) — drop to ${we(h.row,h.col)}`:`skip item #${i} — ${we(h.row,h.col)} is already 1`;i=h.row,l=h.col,Mt(o,{row:i,col:l}),yield Ee(o,null,[],null,b,5)}r.reverse();const c=r.map(d=>t[d-1].weight),u=a?`{${c.join(", ")}} sums to ${n}`:`no subset of {${t.map(d=>d.weight).join(", ")}} sums to ${n}`;yield Hn(o,u,`${we(s-1,n)} = ${a?1:0}`,6)}const rg={kind:"items",defaults:{kind:"items",items:[{weight:3,value:0},{weight:34,value:0},{weight:4,value:0},{weight:12,value:0},{weight:5,value:0},{weight:2,value:0}],capacity:9},recurrence:"dp[i][t] = dp[i-1][t] OR dp[i-1][t - w_i]",axes:e=>({rowHeaders:["—",...e.items.map((t,n)=>`#${n+1} w${t.weight}`)],colHeaders:Array.from({length:e.capacity+1},(t,n)=>String(n)),rowTitle:"items",colTitle:"target"}),dims:e=>{const t=e.items.length+1,n=e.capacity+1;return{rows:t,cols:n,fillable:t*n}},validate:e=>Ru(e,"target"),depsOf:og,generator:ag,naiveCalls:e=>Iu(e.items.map(t=>t.weight),e.capacity)};function Sr(e,t,n,s){if(t===0||n===0)return[];if(e.a[t-1]===e.b[n-1]){const r=Ge(s,t-1,n-1,"match"),i=(r.value??0)+1;return[{deps:[r],score:i,text:`1+${we(t-1,n-1)}=${i}`}]}const o=Ge(s,t-1,n,"drop from a"),a=Ge(s,t,n-1,"drop from b");return[{deps:[o],score:o.value??0,text:`${we(t-1,n)}=${o.value??0}`},{deps:[a],score:a.value??0,text:`${we(t,n-1)}=${a.value??0}`}]}function ig(e,t,n,s){return Sr(e,t,n,s).flatMap(o=>o.deps)}function*lg(e){const{a:t,b:n}=e,s=t.length+1,o=n.length+1,a=Bn(s,o);for(let h=0;h<s;h++)for(let p=0;p<o;p++){if(h===0||p===0){$t(a,h,p,0);const E={row:h,col:p},D=En(we(h,p),0,"one side is empty");yield Ee(a,E,[],null,D,0);continue}const g=Sr(e,h,p,a.table),b=g.flatMap(E=>E.deps),w=St(g,"max"),v=w===null?0:w.score;$t(a,h,p,v);const x={row:h,col:p},$=w===null?null:rs(w.deps[0]);if(t[h-1]===n[p-1]){const E=Ut(we(h,p),g[0].text,v);yield Ee(a,x,b,$,E,2)}else{const E=Ut(we(h,p),js("max",g),v);yield Ee(a,x,b,$,E,3)}}const r=[];let i=s-1,l=o-1;for(Mt(a,{row:i,col:l}),yield Ee(a,null,[],null,`start at ${we(i,l)} = ${a.table[i][l]}`,4);i>0&&l>0;){const h=St(Sr(e,i,l,a.table),"max");if(h===null)break;const p=h.deps[0],g=p.label==="match";g&&r.push(t[i-1]);const b=g?`'${t[i-1]}' matches — take it and step diagonally to ${we(p.row,p.col)}`:`${p.label} — ${we(i,l)} inherits ${we(p.row,p.col)}`;i=p.row,l=p.col,Mt(a,{row:i,col:l}),yield Ee(a,null,[],null,b,4)}r.reverse();const c=a.table[s-1][o-1]??0,u=r.join(""),d=c===0?"no common subsequence":`"${u}"  (length ${c})`;yield Hn(a,d,`${we(s-1,o-1)} = ${c}`,5)}function Du(e){return e.a.length===0||e.b.length===0?"Both strings need at least one character.":e.a.length>28||e.b.length>28?"Each string may be at most 28 characters.":/\s/.test(e.a)||/\s/.test(e.b)?"Whitespace is not allowed.":null}const cg={kind:"strings2",defaults:{kind:"strings2",a:"AGGTAB",b:"GXTXAYB"},recurrence:"dp[i][j] = match ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1])",axes:e=>({rowHeaders:["ε",...e.a.split("")],colHeaders:["ε",...e.b.split("")],rowTitle:"a",colTitle:"b"}),dims:e=>{const t=e.a.length+1,n=e.b.length+1;return{rows:t,cols:n,fillable:t*n}},validate:Du,depsOf:ig,generator:lg,naiveCalls:e=>zm(e.a,e.b)};function _r(e,t,n,s){if(t===0&&n===0)return[];if(n===0){const i=Ge(s,t-1,0,"delete"),l=(i.value??0)+1;return[{deps:[i],score:l,text:`1+${we(t-1,0)}=${l}`}]}if(t===0){const i=Ge(s,0,n-1,"insert"),l=(i.value??0)+1;return[{deps:[i],score:l,text:`1+${we(0,n-1)}=${l}`}]}if(e.a[t-1]===e.b[n-1]){const i=Ge(s,t-1,n-1,"match"),l=i.value??0;return[{deps:[i],score:l,text:`${we(t-1,n-1)}=${l}`}]}const o=Ge(s,t-1,n-1,"substitute"),a=Ge(s,t-1,n,"delete"),r=Ge(s,t,n-1,"insert");return[{deps:[o],score:(o.value??0)+1,text:`1+${we(t-1,n-1)}=${(o.value??0)+1}`},{deps:[a],score:(a.value??0)+1,text:`1+${we(t-1,n)}=${(a.value??0)+1}`},{deps:[r],score:(r.value??0)+1,text:`1+${we(t,n-1)}=${(r.value??0)+1}`}]}function ug(e,t,n,s){return _r(e,t,n,s).flatMap(o=>o.deps)}function dg(e,t,n){return e==="match"?`keep '${t}'`:e==="substitute"?`sub '${t}'→'${n}'`:e==="delete"?`del '${t}'`:`ins '${n}'`}function*hg(e){const{a:t,b:n}=e,s=t.length+1,o=n.length+1,a=Bn(s,o);for(let h=0;h<s;h++)for(let p=0;p<o;p++){const g=_r(e,h,p,a.table),b=g.flatMap(E=>E.deps),w=St(g,"min"),v=w===null?0:w.score;$t(a,h,p,v);const x={row:h,col:p},$=w===null?null:rs(w.deps[0]);if(h===0&&p===0){const E=En(we(0,0),0,"both prefixes are empty");yield Ee(a,x,b,null,E,0)}else if(h===0||p===0){const E=h===0?"insertions":"deletions",D=Ut(we(h,p),`${g[0].text}`,v)+`  (${E} only)`;yield Ee(a,x,b,$,D,0)}else if(t[h-1]===n[p-1]){const E=Ut(we(h,p),g[0].text,v)+`  ('${t[h-1]}' matches)`;yield Ee(a,x,b,$,E,2)}else{const E=Ut(we(h,p),js("min",g),v);yield Ee(a,x,b,$,E,3)}}const r=[];let i=s-1,l=o-1;for(Mt(a,{row:i,col:l}),yield Ee(a,null,[],null,`start at ${we(i,l)} = ${a.table[i][l]}`,4);i>0||l>0;){const h=St(_r(e,i,l,a.table),"min");if(h===null)break;const p=h.deps[0],g=i>0?t[i-1]:"",b=l>0?n[l-1]:"",w=dg(p.label,g,b);r.push(w),i=p.row,l=p.col,Mt(a,{row:i,col:l}),yield Ee(a,null,[],null,`${w} — step to ${we(i,l)}`,4)}r.reverse();const c=a.table[s-1][o-1]??0,u=r.filter(h=>!h.startsWith("keep")),d=c===0?"already identical — 0 edits":`${u.join(", ")}  (${c} edits)`;yield Hn(a,d,`${we(s-1,o-1)} = ${c}`,5)}const pg={kind:"strings2",defaults:{kind:"strings2",a:"kitten",b:"sitting"},recurrence:"dp[i][j] = match ? dp[i-1][j-1] : 1 + min(sub, del, ins)",axes:e=>({rowHeaders:["ε",...e.a.split("")],colHeaders:["ε",...e.b.split("")],rowTitle:"a",colTitle:"b"}),dims:e=>{const t=e.a.length+1,n=e.b.length+1;return{rows:t,cols:n,fillable:t*n}},validate:Du,depsOf:ug,generator:hg,naiveCalls:e=>Um(e.a,e.b)};function ci(e,t,n,s){if(t>=n)return[];const o=e.dims,a=[];for(let r=t;r<n;r++){const i=Ge(s,t,r,`split at k=${r}`),l=Ge(s,r+1,n,`split at k=${r}`),c=o[t]*o[r+1]*o[n+1],u=(i.value??0)+(l.value??0)+c;a.push({deps:[i,l],score:u,text:`k=${r}:${u}`})}return a}function fg(e,t,n,s){return ci(e,t,n,s).flatMap(o=>o.deps)}function*Er(e,t,n,s){if(Mt(t,{row:n,col:s}),n===s){const c=`A${n+1}`;return yield Ee(t,null,[],null,`${c} on its own costs nothing`,4),c}const o=St(ci(e,n,s,t.table),"min");if(o===null)return`A${n+1}..A${s+1}`;const a=o.deps[0].col,r=`split A${n+1}..A${s+1} after A${a+1} — cost ${o.score}`;yield Ee(t,null,[],null,r,4);const i=yield*Er(e,t,n,a),l=yield*Er(e,t,a+1,s);return`(${i}${l})`}function*mg(e){const n=e.dims.length-1,s=Bn(n,n);for(let i=0;i<n;i++){$t(s,i,i,0);const l={row:i,col:i},c=En(we(i,i),0,`A${i+1} alone needs no multiplication`);yield Ee(s,l,[],null,c,0)}for(let i=2;i<=n;i++)for(let l=0;l+i-1<n;l++){const c=l+i-1,u=ci(e,l,c,s.table),d=u.flatMap(v=>v.deps),h=St(u,"min"),p=h===null?0:h.score;$t(s,l,c,p);const g={row:l,col:c},b=h===null?null:rs(h.deps[0]),w=Ut(we(l,c),js("min",u),p);yield Ee(s,g,d,b,w,2)}const o=yield*Er(e,s,0,n-1),a=s.table[0][n-1]??0,r=`${o} — ${a.toLocaleString()} scalar multiplications`;yield Hn(s,r,`${we(0,n-1)} = ${a}`,5)}const gg={kind:"chain",defaults:{kind:"chain",dims:[40,20,30,10,30]},recurrence:"dp[i][j] = min over k of dp[i][k] + dp[k+1][j] + d[i]*d[k+1]*d[j+1]",axes:e=>{const t=Math.max(0,e.dims.length-1),n=Array.from({length:t},(s,o)=>`A${o+1}`);return{rowHeaders:n,colHeaders:n,rowTitle:"i",colTitle:"j"}},dims:e=>{const t=Math.max(0,e.dims.length-1);return{rows:t,cols:t,fillable:t*(t+1)/2}},validate:e=>e.dims.length<2?"Enter at least two dimensions (one matrix).":e.dims.some(t=>!Number.isInteger(t)||t<1)?"Dimensions must be whole numbers of at least 1.":e.dims.length>31?"Enter at most 31 dimensions (30 matrices).":null,depsOf:fg,generator:mg,naiveCalls:e=>qm(Math.max(0,e.dims.length-1))},Bt={fib:{...Gm,name:"Fibonacci",description:"Fills one row left to right, each cell the sum of the two before it. The smallest example of the whole idea: 40 cells replace 331 million recursive calls.",complexity:{time:"O(n)",space:"O(n)"}},"coin-change":{...Jm,name:"Coin Change",description:"Fewest coins that make each amount from 0 upwards, each cell taking the best of one more coin on top of a smaller amount. Amounts no combination can reach stay at infinity.",complexity:{time:"O(amount × coins)",space:"O(amount)"}},lis:{...eg,name:"Longest Increasing Subsequence",description:"Each cell holds the longest increasing run ending at that element, extending the best smaller element to its left. The answer is the largest cell, not the last one.",complexity:{time:"O(n²)",space:"O(n)"}},knapsack:{...sg,name:"0/1 Knapsack",description:"One row per item, one column per capacity. Each cell chooses between skipping the item and taking it, and the traceback reads those choices straight back out of the table.",complexity:{time:"O(n × capacity)",space:"O(n × capacity)"}},"subset-sum":{...rg,name:"Subset Sum",description:"Knapsack’s table answering a yes/no question instead: can any subset hit the target exactly? Same shape, same traversal, OR in place of max.",complexity:{time:"O(n × target)",space:"O(n × target)"}},lcs:{...cg,name:"Longest Common Subsequence",description:"A grid of two strings. Matching characters extend the diagonal by one; mismatches take the better of dropping a character from either side.",complexity:{time:"O(m × n)",space:"O(m × n)"}},"edit-distance":{...pg,name:"Edit Distance",description:"Fewest insert/delete/substitute operations turning one string into the other. Same grid as LCS, but a mismatch forks three ways instead of two.",complexity:{time:"O(m × n)",space:"O(m × n)"}},"matrix-chain":{...gg,name:"Matrix Chain",description:"Where to put the parentheses so a chain of matrix products costs the least. Fills along diagonals rather than row by row, because a cell needs every shorter sub-chain first.",complexity:{time:"O(n³)",space:"O(n²)"}}};class ui{constructor(t){dn(this,"n");dn(this,"parents");dn(this,"ranks");dn(this,"sizes");dn(this,"findCount",0);dn(this,"unionCount",0);dn(this,"compressionCount",0);dn(this,"componentCount");this.n=Math.max(0,Math.floor(t)),this.parents=Array.from({length:this.n},(n,s)=>s),this.ranks=new Array(this.n).fill(0),this.sizes=new Array(this.n).fill(1),this.componentCount=this.n}get components(){return this.componentCount}get finds(){return this.findCount}get unions(){return this.unionCount}get compressions(){return this.compressionCount}isRoot(t){return this.parents[t]===t}rankOf(t){return this.ranks[t]}sizeOf(t){return this.sizes[t]}pathTo(t){const n=[t];let s=t;for(;this.parents[s]!==s;)s=this.parents[s],n.push(s);return n}completeFind(t){if(this.findCount+=1,t.length===0)return[];const n=t[t.length-1],s=[];for(const o of t)o!==n&&this.parents[o]!==n&&(this.parents[o]=n,s.push(o));return this.compressionCount+=s.length,s}find(t){const n=this.pathTo(t);return this.completeFind(n),n[n.length-1]}rootOf(t){let n=t;for(;this.parents[n]!==n;)n=this.parents[n];return n}link(t,n){if(t===n)return!1;let s=t,o=n;return this.ranks[s]<this.ranks[o]&&([s,o]=[o,s]),this.parents[o]=s,this.sizes[s]+=this.sizes[o],this.ranks[s]===this.ranks[o]&&(this.ranks[s]+=1),this.unionCount+=1,this.componentCount-=1,!0}union(t,n){return this.link(this.find(t),this.find(n))}connected(t,n){return this.find(t)===this.find(n)}isConnected(t,n){return this.rootOf(t)===this.rootOf(n)}maxDepth(){const t=new Array(this.n).fill(-1);let n=0;for(let s=0;s<this.n;s++){const o=[];let a=s;for(;t[a]===-1&&this.parents[a]!==a;)o.push(a),a=this.parents[a];t[a]===-1&&(t[a]=0);let r=t[a];for(;o.length>0;)r+=1,t[o.pop()]=r;r>n&&(n=r)}return n}snapshot(t=[],n=[]){return{parent:[...this.parents],rank:[...this.ranks],setSize:[...this.sizes],findPath:[...t],compressed:[...n],finds:this.findCount,unions:this.unionCount,compressions:this.compressionCount,maxDepth:this.maxDepth()}}}const bg=1;function Zo(e){return e.weight??bg}function Cr(e,t){const n=Zo(e)-Zo(t);return n!==0?n:e.id.localeCompare(t.id)}function Lu(e){return new Map(e.map((t,n)=>[t.id,n]))}function Nu(e){return e.map(t=>t.label)}function vg(e,t,n){return e===n?t:e}const Ne=Object.freeze([]),fn=(e,t,n,s,o,a,r)=>({kind:"dsu",forest:e.snapshot(o,a),op:t,active:n,explain:s,done:!1,line:r}),yg=(e,t,n)=>({kind:"dsu",forest:e.snapshot(),op:null,active:null,explain:t,done:!0,line:n});function Pu(e){return{dsu:e,considering:null,acceptedEdges:[],rejectedEdges:[],queue:[],totalWeight:0}}const It=(e,t,n,s)=>({kind:"mst",forest:e.dsu.snapshot(n),consideringEdge:e.considering,acceptedEdges:[...e.acceptedEdges],rejectedEdges:[...e.rejectedEdges],queue:[...e.queue],totalWeight:e.totalWeight,components:e.dsu.components,explain:t,done:!1,line:s}),Ar=(e,t,n)=>({kind:"mst",forest:e.dsu.snapshot(),consideringEdge:null,acceptedEdges:[...e.acceptedEdges],rejectedEdges:[...e.rejectedEdges],queue:[],totalWeight:e.totalWeight,components:e.dsu.components,explain:t,done:!0,line:n});function Or(e,t,n){const s=e.acceptedEdges.length,o=e.dsu.components,a=e.totalWeight;return t===0?`${n} finished: the graph has no nodes.`:o===1?`${n} finished: spanning tree with ${s} edges (V - 1 = ${t-1}), total weight ${a}.`:`${n} finished: the graph is disconnected, so this is a spanning forest — ${o} components, ${s} edges (V - components = ${t} - ${o}), total weight ${a}. No spanning tree exists.`}function Fu(e,t,n){return`${e[t]??t} — ${e[n]??n}`}function*wg(e,t){const n=Math.max(0,Math.floor(e)),s=new ui(n),o=h=>h!==void 0&&h>=0&&h<n,a=t.filter(h=>h.kind==="union"?o(h.a)&&o(h.b):o(h.a)),r=t.length-a.length,i=r>0?` (${r} operation(s) skipped: node out of range)`:"",l=`${n} singleton sets — every node is its own parent, every rank 0${i}.`;yield fn(s,null,null,l,Ne,Ne,0);function*c(h,p){const g=s.pathTo(p),b=`find(${p}): walking up from ${p} to its root.`;yield fn(s,h,p,b,[p],Ne,1);for(let $=1;$<g.length;$++){const E=g[$],D=g.slice(0,$+1),le=$===g.length-1?`${E} is its own parent — that is the root of ${p}'s set.`:`parent[${g[$-1]}] = ${E}, still not a root — keep walking.`;yield fn(s,h,E,le,D,Ne,2)}const w=g[g.length-1],v=s.completeFind(g),x=v.length===0?`Nothing to compress: ${p} already pointed straight at root ${w}.`:`Path compression: ${v.join(", ")} now point straight at root ${w}.`;return yield fn(s,h,w,x,g,v,3),w}for(const h of a){if(h.kind==="find"){yield*c(h,h.a);continue}const p=h.a,g=h.b,b=`union(${p}, ${g}): find both roots first.`;yield fn(s,h,p,b,Ne,Ne,4);const w=yield*c(h,p),v=yield*c(h,g),x=`Roots are ${w} and ${v}.`;if(yield fn(s,h,v,x,Ne,Ne,5),w===v){const B=`${p} and ${g} are already in the same set — union does nothing.`;yield fn(s,h,w,B,Ne,Ne,6);continue}const $=s.rankOf(w),E=s.rankOf(v),D=$===E;s.link(w,v);const X=$>=E?w:v,z=`rank[${w}]=${$}, rank[${v}]=${E} — hang ${X===w?v:w} under ${X}.`;if(yield fn(s,h,X,z,Ne,Ne,7),D){const B=`Ranks were equal, so rank[${X}] goes up to ${$+1}.`;yield fn(s,h,X,B,Ne,Ne,8)}}const d=`Script finished: ${s.components===1?"1 set":`${s.components} sets`} remain, deepest tree is ${s.maxDepth()} level(s).`;yield yg(s,d,9)}function*xg(e){const t=e.nodes,n=t.length,s=Lu(t),o=Nu(t),a=new ui(n),r=Pu(a),i=[...e.edges].sort(Cr);r.queue=i.map(u=>u.id);const l=`Sorted ${i.length} edges by weight, lightest first.`;yield It(r,l,Ne,0);const c=`${n} singleton components — no node is connected to any other yet.`;yield It(r,c,Ne,1);for(let u=0;u<i.length;u++){const d=i[u],h=s.get(d.from),p=s.get(d.to);if(h===void 0||p===void 0)continue;const g=Zo(d);r.considering=d.id,r.queue=i.slice(u+1).map($=>$.id);const b=[...a.pathTo(h),...a.pathTo(p)],w=`Considering ${Fu(o,h,p)} (weight ${g}) — same set?`;yield It(r,w,b,2);const v=a.find(h),x=a.find(p);if(v===x){r.rejectedEdges.push(d.id);const $=`Both ends are in set ${v} already — this edge would close a cycle. Reject.`;yield It(r,$,b,3)}else{a.link(v,x),r.acceptedEdges.push(d.id),r.totalWeight+=g;const $=`Sets ${v} and ${x} were separate — accept, and merge them. Total ${r.totalWeight}.`;yield It(r,$,b,4)}if(r.acceptedEdges.length===n-1){r.considering=null,r.queue=[];const $=`${n-1} edges accepted — every node is connected, so the rest cannot help.`;yield It(r,$,Ne,5);break}}r.considering=null,r.queue=[],yield Ar(r,Or(r,n,"Kruskal"),6)}function*kg(e,t){const n=e.nodes,s=n.length,o=Lu(n),a=Nu(n),r=new ui(s),i=Pu(r);if(s===0){yield Ar(i,Or(i,s,"Prim"),6);return}const l=Array.from({length:s},()=>[]),c=new Map;for(const v of e.edges){const x=o.get(v.from),$=o.get(v.to);x===void 0||$===void 0||x===$||(l[x].push(v),l[$].push(v),c.set(v.id,[x,$]))}const u=new Array(s).fill(!1),d=[];function h(v){u[v]=!0;for(const x of l[v]){const[$,E]=c.get(x.id);u[vg($,E,v)]||d.push(x)}}function p(){return[...d].sort(Cr).map(v=>v.id)}const g=t!==void 0&&o.has(t)?o.get(t):0;h(g),i.queue=p();const b=`Starting from ${a[g]??g}; the tree is that node alone.`;yield It(i,b,Ne,0);const w=`${d.length} edge(s) leave the tree — these are the candidates.`;for(yield It(i,w,Ne,1);;){if(d.length===0){const B=u.indexOf(!1);if(B===-1)break;i.considering=null;const P=`No candidate crosses the cut, but ${a[B]??B} is still unreached — that component is done. Restarting there.`;yield It(i,P,Ne,5),h(B),i.queue=p();continue}let v=0;for(let B=1;B<d.length;B++)Cr(d[B],d[v])<0&&(v=B);const x=d[v];d.splice(v,1);const[$,E]=c.get(x.id),D=Zo(x);i.considering=x.id,i.queue=p();const X=`Lightest candidate is ${Fu(a,$,E)} (weight ${D}).`;yield It(i,X,Ne,2);const le=u[$]?E:$;if(u[$]&&u[E]){i.rejectedEdges.push(x.id),yield It(i,"Both ends joined the tree by other routes — it no longer crosses the cut, so taking it would close a cycle. Reject.",Ne,3);continue}r.link(r.find($),r.find(E)),i.acceptedEdges.push(x.id),i.totalWeight+=D,h(le),i.queue=p();const z=`Accept: ${a[le]??le} joins the tree and offers its own edges. Total ${i.totalWeight}.`;yield It(i,z,Ne,4)}i.considering=null,i.queue=[],yield Ar(i,Or(i,s,"Prim"),6)}const yo={dsu:{name:"Union-Find",mode:"dsu",generator:wg,description:"The disjoint-set forest on its own: compose a script of union and find operations and watch the trees merge. Each find walks to its root and then re-hangs the whole walk onto it — path compression — while union always hangs the shallower tree under the deeper, which is what keeps the forest from degenerating into a linked list.",complexity:{time:"O(α(n)) amortized per op",space:"O(n)"}},kruskal:{name:"Kruskal's MST",mode:"mst",generator:xg,description:'Sorts every edge by weight and walks that list once, accepting an edge whenever its endpoints are still in different components and rejecting it when they are not. The "still different?" question is answered by the disjoint set, which is the only reason the greedy rule is affordable.',complexity:{time:"O(E log E)",space:"O(V + E)"}},prim:{name:"Prim's MST",mode:"mst",generator:kg,description:"Grows a single tree from a root, repeatedly taking the cheapest edge that crosses from the tree to a node outside it. Reaches the same total weight as Kruskal on any connected graph, by a completely different route — one growing tree instead of many merging ones.",complexity:{time:"O(V · E)",space:"O(V + E)"}}},$g=2654435761;function Sg(e){let t=5381;for(let n=0;n<e.length;n++)t=(Math.imul(t,33)^e.charCodeAt(n))>>>0;return t>>>0}function _g(e){let t=0;for(let n=0;n<e.length;n++)t=Math.imul(t,31)+e.charCodeAt(n)|0;return Math.imul(t,$g)>>>8}function Eg(e){let t=0;for(let n=0;n<e.length;n++)t+=e.charCodeAt(n);return t}function Cg(e){return e.length===0?0:e.charCodeAt(0)}const ts={djb2:{name:"djb2",description:"Classic string hash — mixes every character, spreads keys evenly.",hash:Sg},knuth:{name:"Knuth",description:"Multiplicative hash against 2^32/φ; well-spread, cheap to compute.",hash:_g},mod:{name:"Sum + mod",description:"Adds the character codes. Simple, but every anagram collides.",hash:Eg},weak:{name:"Weak (first char)",description:"First character only. Awful on purpose — collisions on demand.",hash:Cg}},Bu="djb2",za=4;function $a(e){const t=Math.max(za,Math.floor(e)||za);let n=za;for(;n<t;)n*=2;return n}function Ag(e,t){return(Math.imul(e^e>>>15,739982445)>>>0)%t|1}function di(e,t){return e%t}const Og=.25,Tg=.9,Mg=4096;function Hu(e,t){const n=Math.max(Og,t);return e==="chaining"?n:Math.min(Tg,n)}function Ig(){return{entries:[],state:"empty"}}function Vu(e){const t=e.strategy,n=e.hashFnKey,s=$a(e.capacity),o=Hu(t,e.threshold),a=ts[n].hash,r=e.counters??{probes:0,collisions:0,resizes:0},i=e.arrivals??{next:1},l=Array.from({length:s},Ig),c=t==="chaining";let u=0,d=0;function h(V){return di(V,s)}function p(V){return t==="double"?Ag(V,s):1}function g(V,ne){switch(t){case"quadratic":return V*(V+1)/2;case"double":return V*ne;case"linear":return V;default:return 0}}function b(V,ne){const R=h(V);return c?{index:R,chainPos:ne}:{index:(R+g(ne,p(V)))%s,chainPos:0}}function w(V){return c?l[V].entries.length+1:s}function v(V){return l[V.index].entries[V.chainPos]??null}function x(V,ne){const R=l[V.index];if(c){const Z=R.entries[V.chainPos];return Z?Z.key===ne?"match":"occupied":"free"}return R.state==="empty"?"free":R.state==="tombstone"?"tombstone":R.entries[0].key===ne?"match":"occupied"}function $(V,ne){const R={key:ne,value:i.next++},Z=l[V.index];return c?(Z.entries.push(R),Z.state="occupied"):(Z.state==="tombstone"&&(d-=1),Z.entries=[R],Z.state="occupied"),u+=1,R}function E(V){const ne=l[V.index].entries[V.chainPos];return ne.value=i.next++,ne}function D(V){const ne=l[V.index];c?(ne.entries.splice(V.chainPos,1),ne.entries.length===0&&(ne.state="empty")):(ne.entries=[],ne.state="tombstone",d+=1),u-=1}function X(){const V=[];for(const ne of l)V.push(...ne.entries);return V}function le(){return l.map(V=>({entries:V.entries.map(ne=>({...ne})),state:V.state}))}function z(){return u+d}function B(){return z()/s>o}function P(){return s*2<=Mg}function I(){return r.resizes+=1,Vu({strategy:t,hashFnKey:n,capacity:s*2,threshold:o,counters:r,arrivals:i})}function re(V){const ne=a(V.key),R=h(ne),Z=p(ne),he=w(R);for(let K=0;K<he;K++){const ue=c?{index:R,chainPos:l[R].entries.length}:{index:(R+g(K,Z))%s};if(r.probes+=1,c||l[ue.index].state==="empty")return l[ue.index].entries=c?[...l[ue.index].entries,V]:[V],l[ue.index].state="occupied",u+=1,{hash:ne,home:R,index:ue.index,probes:K+1}}return{hash:ne,home:R,index:-1,probes:he}}return{strategy:t,hashFnKey:n,capacity:s,threshold:o,counters:r,size:()=>u,tombstones:()=>d,fill:z,loadFactor:()=>u/s,hash:a,home:h,stride:p,offset:g,cursor:b,maxProbes:w,classify:x,entryAt:v,stateAt:V=>l[V].state,chainLength:V=>l[V].entries.length,place:$,overwrite:E,remove:D,entries:X,snapshot:le,overThreshold:B,canGrow:P,growEmpty:I,insertDirect:re}}function kl(){return{op:null,key:null,hash:null,homeIndex:null,probeIndex:null,probeSeq:[],phase:"idle",explain:null}}const pt=(e,t,n)=>({buckets:e.snapshot(),capacity:e.capacity,size:e.size(),loadFactor:e.loadFactor(),op:t.op,key:t.key,hash:t.hash,homeIndex:t.homeIndex,probeIndex:t.probeIndex,probeSeq:[...t.probeSeq],probes:e.counters.probes,collisions:e.counters.collisions,resizes:e.counters.resizes,phase:t.phase,explain:t.explain,done:!1,line:n}),jg=(e,t,n)=>({...pt(e,t,n),done:!0});function Rg(e,t,n,s){return`h("${e}") = ${t} → ${t} mod ${n} = ${s}`}function Jn(e,t){return`${e} ${t}${e===1?"":"s"}`}function hi(e,t,n,s,o,a){const r=n+1;if(e.strategy==="chaining")return a?`probe ${r}: bucket ${t}, end of chain`:`probe ${r}: bucket ${t}, link ${r}`;if(n===0)return`probe 1: slot ${t} (home)`;const i=e.capacity;if(e.strategy==="double")return`probe ${r}: (${t} + ${n}×${s}) mod ${i} = ${o}`;const l=e.offset(n,s);return e.strategy==="quadratic"?`probe ${r}: (${t} + ${l}) mod ${i} = ${o}  [k(k+1)/2, k=${n}]`:`probe ${r}: (${t} + ${l}) mod ${i} = ${o}`}function*Dg(e,t,n,s,o,a){var l;let r=null;const i=e.maxProbes(o);for(let c=0;c<i;c++){const u=e.cursor(s,c),d=e.classify(u,n),h=hi(e,o,c,a,u.index,d==="free");if(e.counters.probes+=1,t.probeSeq.push(u.index),t.probeIndex=u.index,d==="match"){const b=e.overwrite(u);t.phase="updated",t.explain=`${h} — "${n}" is already here → overwrite (now #${b.value})`,yield pt(e,t,3);break}if(d==="occupied"){e.counters.collisions+=1;const b=((l=e.entryAt(u))==null?void 0:l.key)??"?";t.phase="probing",t.explain=`${h} — taken by "${b}" → collision, keep walking`,yield pt(e,t,5);continue}if(d==="tombstone"){r===null&&(r=u),t.phase="probing",t.explain=`${h} — tombstone; remember it, but keep looking for "${n}"`,yield pt(e,t,2);continue}const p=r??u,g=e.place(p,n);t.probeIndex=p.index,t.phase="inserted",t.explain=Lg(e,h,n,g.value,p,r!==null),yield pt(e,t,4);break}return e.overThreshold()&&e.canGrow()?yield*Bg(e,t):e}function Lg(e,t,n,s,o,a){if(e.strategy==="chaining"){const r=Jn(e.chainLength(o.index),"link");return`${t} → append "${n}" (#${s}); the chain is now ${r}`}return a?`${t} — free, but slot ${o.index} was a tombstone → reuse it for "${n}"`:`${t} — empty → insert "${n}" (#${s})`}function*Ng(e,t,n,s,o,a){var i;const r=e.maxProbes(o);for(let l=0;l<r;l++){const c=e.cursor(s,l),u=e.classify(c,n),d=hi(e,o,l,a,c.index,u==="free");if(e.counters.probes+=1,t.probeSeq.push(c.index),t.probeIndex=c.index,u==="match"){const h=e.entryAt(c);t.phase="found",t.explain=`${d} — found "${n}" (inserted #${h==null?void 0:h.value})`,yield pt(e,t,8);return}if(u==="free"){t.phase="not-found",t.explain=`${d} — ${zu(e)} → "${n}" is not in the table`,yield pt(e,t,9);return}t.phase="probing",t.explain=u==="tombstone"?`${d} — tombstone; a deleted slot never ends a search → keep walking`:`${d} — holds "${(i=e.entryAt(c))==null?void 0:i.key}", not "${n}" → keep walking`,yield pt(e,t,7)}t.phase="not-found",t.explain=`walked all ${r} probes without finding "${n}"`,yield pt(e,t,9)}function*Pg(e,t,n,s,o,a){const r=e.maxProbes(o);for(let i=0;i<r;i++){const l=e.cursor(s,i),c=e.classify(l,n),u=hi(e,o,i,a,l.index,c==="free");if(e.counters.probes+=1,t.probeSeq.push(l.index),t.probeIndex=l.index,c==="match"){e.remove(l),t.phase="deleted",t.explain=Fg(e,u,n,l.index),yield pt(e,t,11);return}if(c==="free"){t.phase="not-found",t.explain=`${u} — ${zu(e)} → nothing to delete`,yield pt(e,t,9);return}t.phase="probing",t.explain=`${u} — not "${n}" → keep walking`,yield pt(e,t,10)}t.phase="not-found",t.explain=`walked all ${r} probes without finding "${n}"`,yield pt(e,t,9)}function zu(e){return e.strategy==="chaining"?"chain ends here":"slot is EMPTY"}function Fg(e,t,n,s){if(e.strategy==="chaining"){const o=Jn(e.chainLength(s),"link");return`${t} — unlink "${n}"; bucket ${s}'s chain is now ${o}`}return`${t} — remove "${n}" and leave a TOMBSTONE, so probes still walk past slot ${s}`}function*Bg(e,t){const n=e.entries(),s=e.fill(),o=(s/e.capacity).toFixed(2),a=e.threshold.toFixed(2),r=e.strategy==="chaining"?`load factor ${s}/${e.capacity} = ${o}`:`slots used ${s}/${e.capacity} = ${o} (${e.size()} keys${e.tombstones()>0?` + ${e.tombstones()} tombstones`:""})`;t.phase="resizing",t.probeIndex=null,t.probeSeq=[],t.explain=`${r} > ${a} → grow to ${e.capacity*2} slots and rehash ${Jn(n.length,"key")}`,yield pt(e,t,6);const i=e.growEmpty();for(const l of n){const c=i.insertDirect(l);t.key=l.key,t.hash=c.hash,t.homeIndex=c.home,t.probeIndex=c.index,t.probeSeq=[c.index],t.phase="rehashed",t.explain=`rehash "${l.key}": ${c.hash} mod ${i.capacity} = ${c.home}`+(c.index===c.home?` → slot ${c.index}`:` → slot ${c.home} taken, landed in ${c.index}`),yield pt(i,t,6)}return i}function*Hg(e,t,n){let s=Vu({strategy:n,...t});const o=kl();for(const c of e){const u=s.hash(c.key),d=s.home(u),h=s.stride(u);o.op=c.kind,o.key=c.key,o.hash=u,o.homeIndex=d,o.probeIndex=d,o.probeSeq=[],o.phase="hashing",o.explain=Rg(c.key,u,s.capacity,d),yield pt(s,o,1),c.kind==="insert"?s=yield*Dg(s,o,c.key,u,d,h):c.kind==="search"?yield*Ng(s,o,c.key,u,d,h):yield*Pg(s,o,c.key,u,d,h)}const{probes:a,collisions:r,resizes:i}=s.counters,l=kl();l.explain=`script complete — ${Jn(e.length,"operation")}, ${Jn(a,"probe")}, ${Jn(r,"collision")}, ${Jn(i,"resize")}`,yield jg(s,l,12)}function Co(e){return(t,n)=>Hg(t,n,e)}const wo={chaining:{name:"Separate Chaining",generator:Co("chaining"),description:"Every bucket holds a list. Colliding keys are appended to the list at their home bucket, so a lookup hashes once and then walks a chain whose length is the load factor on average.",complexity:{best:"O(1)",average:"O(1 + α)",worst:"O(n)",space:"O(n + m)"}},linear:{name:"Linear Probing",generator:Co("linear"),description:"On a collision, try the very next slot, and the next. Cache-friendly and trivial to implement, but colliding keys pile into contiguous runs — primary clustering — and each run makes itself more likely to grow.",complexity:{best:"O(1)",average:"O(1 / (1 - α))",worst:"O(n)",space:"O(m)"}},quadratic:{name:"Quadratic Probing",generator:Co("quadratic"),description:"Jump k(k+1)/2 slots away on the k-th probe, so colliding keys scatter instead of forming runs. Two keys sharing a home slot still share the entire jump sequence, which is secondary clustering.",complexity:{best:"O(1)",average:"O(1 / (1 - α))",worst:"O(n)",space:"O(m)"}},double:{name:"Double Hashing",generator:Co("double"),description:"A second hash of the key decides the stride, so two keys that collide at their home slot almost never collide again. The closest of the three to the uniform-hashing ideal, at the cost of a second hash per key.",complexity:{best:"O(1)",average:"O(1 / (1 - α))",worst:"O(n)",space:"O(m)"}}},Uu="chaining",Vg={key:"racy-counter",name:"Racy counter",description:"Two threads each run counter = counter + 1, one machine step at a time.",bug:"If both threads read before either writes, both compute the same value and one increment is lost.",threads:[{name:"T0",instructions:[{label:"local = counter",exec:(e,t)=>{e.threads[t].locals.local=e.shared.counter}},{label:"local = local + 1",exec:(e,t)=>{e.threads[t].locals.local+=1}},{label:"counter = local",exec:(e,t)=>{e.shared.counter=e.threads[t].locals.local}}]},{name:"T1",instructions:[{label:"local = counter",exec:(e,t)=>{e.threads[t].locals.local=e.shared.counter}},{label:"local = local + 1",exec:(e,t)=>{e.threads[t].locals.local+=1}},{label:"counter = local",exec:(e,t)=>{e.shared.counter=e.threads[t].locals.local}}]}],invariant:{label:"counter === 2 once both threads finish",holds:(e,t)=>!t||e.shared.counter===2},createState:()=>({shared:{counter:0},locks:{},threads:[{id:0,pc:0,status:"ready",locals:{local:0}},{id:1,pc:0,status:"ready",locals:{local:0}}]})},zg={key:"mutex-violation",name:"Mutex violation",description:"Two threads guard a critical section with a check-then-acquire lock.",bug:"Checking the lock and taking it are separate steps, so both threads can see it free and both enter.",threads:[0,1].map((e,t)=>({name:`T${t}`,instructions:[{label:"saw = (lock == free)",exec:(n,s)=>{n.threads[s].locals.saw=n.locks.L===null?1:0}},{label:"if saw: take lock",exec:(n,s)=>{n.threads[s].locals.saw===1&&(n.locks.L=s,n.threads[s].status="critical")}},{label:"critical section",exec:(n,s)=>{n.shared.entered+=1}},{label:"release lock",exec:(n,s)=>{n.threads[s].status==="critical"&&(n.threads[s].status="ready",n.locks.L===s&&(n.locks.L=null))}}]})),invariant:{label:"at most one thread in the critical section",holds:e=>e.threads.filter(t=>t.status==="critical").length<=1},createState:()=>({shared:{entered:0},locks:{L:null},threads:[{id:0,pc:0,status:"ready",locals:{saw:0}},{id:1,pc:0,status:"ready",locals:{saw:0}}]})},lo={"racy-counter":Vg,"mutex-violation":zg},qu="racy-counter",Ku="algoviz-last-visited";function Ug(){try{return localStorage.getItem(Ku)||null}catch{return null}}const $l=L(Ug());function qg(e){try{localStorage.setItem(Ku,e)}catch{}}function Wu(){function e(n){$l.value=n,qg(n)}function t(n,s){n.afterEach(o=>{const a=typeof o.name=="string"?o.name:null;a&&s(a)&&e(a)})}return{lastVisited:$l,record:e,trackLastVisited:t}}const pi=[{name:"midnight",label:"Midnight",blurb:"Deep blue-black with a single cyan accent.",dark:!0,group:"Core"},{name:"daylight",label:"Daylight",blurb:"Clean and bright, crisp hairlines.",dark:!1,group:"Core"},{name:"neon",label:"Neon",blurb:"Near-black with acid mint and a glow.",dark:!0,group:"Expressive"},{name:"pastel",label:"Pastel",blurb:"Warm paper, soft fills, inked borders.",dark:!1,group:"Expressive"},{name:"mono",label:"Monochrome",blurb:"One hue. State reads as texture and outline.",dark:!0,group:"Expressive"},{name:"terminal",label:"Terminal",blurb:"Amber phosphor, square corners, all mono.",dark:!0,group:"Expressive"},{name:"paper",label:"Paper",blurb:"Risograph spot inks on off-white stock.",dark:!1,group:"Expressive"},{name:"contrast",label:"High Contrast",blurb:"Maximum contrast, colourblind-safe states.",dark:!0,group:"Accessible"}],Gu="midnight",Kg=new Set(pi.map(e=>e.name));function Yu(e){return typeof e=="string"&&Kg.has(e)}function Xu(e){return e==="dark"?"midnight":e==="light"?"daylight":Yu(e)?e:Gu}const kt={idle:"bg-tone-idle-soft",probe:"bg-tone-probe-soft",active:"bg-tone-active-soft",settled:"bg-tone-settled-soft",rejected:"bg-tone-rejected-soft",trace:"bg-tone-trace-soft",blocked:"bg-tone-blocked-soft"},Pn={idle:"text-tone-idle-ink",probe:"text-tone-probe-ink",active:"text-tone-active-ink",settled:"text-tone-settled-ink",rejected:"text-tone-rejected-ink",trace:"text-tone-trace-ink",blocked:"text-tone-blocked-ink"},Xe={idle:"border-tone-idle/60",probe:"border-tone-probe/60",active:"border-tone-active/60",settled:"border-tone-settled/60",rejected:"border-tone-rejected/60",trace:"border-tone-trace/60",blocked:"border-tone-blocked/60"},at={idle:"fill-tone-idle",probe:"fill-tone-probe",active:"fill-tone-active",settled:"fill-tone-settled",rejected:"fill-tone-rejected",trace:"fill-tone-trace",blocked:"fill-tone-blocked"},vt={idle:"stroke-tone-idle",probe:"stroke-tone-probe",active:"stroke-tone-active",settled:"stroke-tone-settled",rejected:"stroke-tone-rejected",trace:"stroke-tone-trace",blocked:"stroke-tone-blocked"},et={idle:"viz-mark bg-tone-idle [--tone-pat:var(--av-tone-idle-pat)]",probe:"viz-mark bg-tone-probe [--tone-pat:var(--av-tone-probe-pat)]",active:"viz-mark bg-tone-active [--tone-pat:var(--av-tone-active-pat)]",settled:"viz-mark bg-tone-settled [--tone-pat:var(--av-tone-settled-pat)]",rejected:"viz-mark bg-tone-rejected [--tone-pat:var(--av-tone-rejected-pat)]",trace:"viz-mark bg-tone-trace [--tone-pat:var(--av-tone-trace-pat)]",blocked:"viz-mark bg-tone-blocked [--tone-pat:var(--av-tone-blocked-pat)]"},Wg={idle:"Untouched",probe:"Comparing",active:"Current",settled:"Settled",rejected:"Rejected",trace:"Path",blocked:"Blocked"};function On(e){return e.map(t=>typeof t=="string"?{tone:t,label:Wg[t]}:t)}const Gg={key:0,viewBox:"0 0 96 44",class:"h-11 w-24","aria-hidden":"true"},Yg=["x1","y1","x2","y2"],Xg=["x","y","width","height"],Jg=["cx","cy","r"],Qg=Q({__name:"CategoryGlyph",props:{name:{}},setup(e){const t=(...a)=>a.map(([r,i],l)=>[4+l*11,40-r,8,r,i]),n={".":"idle",p:"probe",a:"active",s:"settled",t:"trace",b:"blocked"},s=(a,...r)=>r.flatMap((i,l)=>[...i].map((c,u)=>[4+u*(a+2),4+l*(a+2),a,a,n[c]])),o={sorting:{rects:t([8,"settled"],[13,"settled"],[30,"probe"],[19,"probe"],[35,"idle"],[24,"idle"],[16,"idle"],[28,"idle"])},searching:{rects:t([8,"idle"],[12,"idle"],[16,"trace"],[20,"trace"],[24,"probe"],[28,"trace"],[32,"idle"],[36,"idle"])},dp:{rects:s(10,"sssssss","ssstttt","sssta..")},pathfinding:{rects:s(7,"ssb.....b.","ttb.b.p...","stttbpp.b.","sbbttttb..")},bst:{lines:[[48,8,26,22,"idle"],[48,8,70,22,"probe"],[26,22,14,36,"idle"],[26,22,38,36,"idle"],[70,22,82,36,"probe"]],dots:[[48,8,5,"probe"],[26,22,5,"idle"],[70,22,5,"probe"],[14,36,5,"idle"],[38,36,5,"idle"],[82,36,5,"settled"]]},heap:{lines:[[48,8,26,22,"idle"],[48,8,70,22,"idle"],[26,22,14,36,"active"],[26,22,38,36,"idle"],[70,22,58,36,"idle"]],dots:[[48,8,5,"settled"],[26,22,5,"active"],[70,22,5,"idle"],[14,36,5,"active"],[38,36,5,"idle"],[58,36,5,"idle"]]},graph:{lines:[[12,22,36,8,"settled"],[12,22,34,36,"settled"],[36,8,62,14,"probe"],[34,36,62,14,"idle"],[34,36,66,36,"idle"],[62,14,86,26,"idle"]],dots:[[12,22,5,"settled"],[36,8,5,"active"],[34,36,5,"settled"],[62,14,5,"probe"],[66,36,5,"idle"],[86,26,5,"idle"]]},mst:{lines:[[14,10,42,8,"settled"],[14,10,24,34,"rejected"],[42,8,24,34,"settled"],[42,8,70,14,"settled"],[24,34,56,36,"rejected"],[70,14,56,36,"settled"]],dots:[[14,10,5,"settled"],[42,8,5,"settled"],[24,34,5,"settled"],[70,14,5,"settled"],[56,36,5,"settled"]]},hashing:{rects:[[4,4,10,7,"idle"],[4,13,10,7,"probe"],[4,22,10,7,"idle"],[4,31,10,7,"idle"],[18,4,18,7,"settled"],[18,13,18,7,"settled"],[40,13,18,7,"settled"],[62,13,18,7,"probe"],[18,31,18,7,"settled"]]},concurrency:{rects:[[4,6,18,9,"settled"],[46,6,18,9,"settled"],[68,6,18,9,"idle"],[25,24,18,9,"settled"],[46,24,18,9,"active"]]},sandbox:{rects:[[4,5,30,4,"trace"],[12,13,44,4,"idle"],[20,21,36,4,"probe"],[12,29,22,4,"idle"],[4,37,8,4,"trace"]]}};return(a,r)=>o[e.name]?(y(),k("svg",Gg,[(y(!0),k(W,null,oe(o[e.name].lines,([i,l,c,u,d],h)=>(y(),k("line",{key:`l${h}`,x1:i,y1:l,x2:c,y2:u,"stroke-width":"2",class:J(m(vt)[d])},null,10,Yg))),128)),(y(!0),k(W,null,oe(o[e.name].rects,([i,l,c,u,d],h)=>(y(),k("rect",{key:`r${h}`,x:i,y:l,width:c,height:u,rx:"1",class:J(m(at)[d])},null,10,Xg))),128)),(y(!0),k(W,null,oe(o[e.name].dots,([i,l,c,u],d)=>(y(),k("circle",{key:`d${d}`,cx:i,cy:l,r:c,class:J(m(at)[u])},null,10,Jg))),128))])):te("",!0)}}),Zg=["disabled","aria-pressed"],eb="flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none",tb="rounded-xl bg-surface-alt px-3 py-2 text-xs font-semibold text-ink-muted transition-all hover:bg-surface-raised hover:text-ink disabled:cursor-not-allowed disabled:opacity-50",nb="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-alt text-ink transition-all hover:bg-surface-raised active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40",pe=Q({__name:"AvButton",props:{variant:{default:"neutral"},active:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1}},setup(e){const t=e,n={primary:"bg-ok text-ink-inverse shadow-md shadow-ok/30 hover:bg-ok/90",warning:"bg-warn text-ink-inverse shadow-md shadow-warn/30 hover:bg-warn/90",danger:"bg-danger text-ink-inverse shadow-md shadow-danger/30 hover:bg-danger/90",neutral:"bg-surface-alt text-ink hover:bg-surface-raised"},s={primary:"hover:shadow-lg",warning:"hover:shadow-lg",danger:"hover:shadow-lg",neutral:""},o={selector:{base:"rounded-xl px-3 py-2 text-sm font-medium transition-all disabled:cursor-not-allowed",on:"bg-accent text-accent-ink shadow-md shadow-accent/30",off:"bg-surface-alt text-ink-muted hover:bg-surface-raised hover:text-ink disabled:opacity-50"},toggle:{base:"rounded-lg px-3 py-1.5 text-xs font-semibold transition-all disabled:cursor-not-allowed",on:"bg-accent text-accent-ink shadow-sm",off:"text-ink-muted hover:bg-surface-raised hover:text-ink"}},a=S(()=>t.variant==="selector"||t.variant==="toggle"),r=S(()=>{const l=t.variant;if(l==="selector"||l==="toggle"){const c=o[l];return[c.base,t.active?c.on:c.off]}return l==="quiet"?tb:l==="icon"?nb:[eb,n[l],s[l]]}),i=S(()=>a.value?t.active:void 0);return(l,c)=>(y(),k("button",{type:"button",class:J(r.value),disabled:e.disabled,"aria-pressed":i.value},[yn(l.$slots,"default")],10,Zg))}}),fi="random",Tr={random:{name:"Shuffled",note:"No order at all, which is what an average case looks like."},nearly:{name:"Nearly sorted",note:"A few neighbours have traded places. Insertion sort hardly has to work here."},reversed:{name:"Reversed",note:"Largest first. This is the worst case for bubble and insertion sort."},few:{name:"Few values",note:"Only five different values. Quick sort compares more than usual, because equal values all land on one side of its pivot."},sorted:{name:"Already sorted",note:"Bubble and insertion sort finish in one pass. Quick sort struggles, because its pivot is the last value and never splits the array."}},sb=1,ob=99;function Ju(e,t,n){const s=Array.from({length:t},()=>n.int(sb,ob));switch(e){case"random":return s;case"sorted":return s.sort((o,a)=>o-a);case"reversed":return s.sort((o,a)=>a-o);case"nearly":{s.sort((a,r)=>a-r);const o=Math.max(1,Math.round(t/10));for(let a=0;a<o&&t>1;a++){const r=n.int(0,t-2);[s[r],s[r+1]]=[s[r+1],s[r]]}return s}case"few":{const o=[15,35,55,75,95];return s.map(a=>o[a%o.length])}}}function Ue(e){let t=e>>>0;function n(){t=t+1831565813|0;let a=t;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}function s(a,r){return r<a?a:a+Math.floor(n()*(r-a+1))}function o(a){if(a.length!==0)return a[s(0,a.length-1)]}return{next:n,int:s,pick:o}}function He(){return Math.floor(Math.random()*4294967296)>>>0}function ab(e){if(e==null)return null;const t=e.trim();if(t==="")return null;const n=Number(t);return!Number.isFinite(n)||!Number.isInteger(n)?null:n>>>0}const rb=["bubble","selection","insertion","merge","quick","heap","shell","comb"],ib=["random","random","nearly","reversed","few","sorted"],Mr=40;function lb(e){return Math.floor(e.getTime()/864e5)}function cb(e,t){let n=0;for(const s of ln[e].generator(t))n=s.comparisons;return n}function ub(e){const t=Ue(e),n=t.int(1,999999),s=t.pick(ib)??fi,o=Ju(s,Mr,Ue(n)),a=[...rb],r=[];for(;r.length<3&&a.length>0;){const[l]=a.splice(t.int(0,a.length-1),1),c=cb(l,o);r.some(u=>u.comparisons===c)||r.push({key:l,name:ln[l].name,comparisons:c})}const i=[...r].sort((l,c)=>l.comparisons-c.comparisons);return{day:e,seed:n,shape:s,array:o,racers:r,ranking:i}}const db={class:"grid gap-6 rounded-xl border border-line bg-surface p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10","aria-labelledby":"daily-race"},hb={class:"mt-2 text-sm text-ink-muted"},pb={class:"mt-4 flex h-20 items-end gap-[2px] sm:gap-1","aria-hidden":"true"},fb={class:"flex flex-col justify-center",role:"status"},mb={key:0,class:"grid gap-2"},gb={class:"text-base font-semibold text-ink"},bb={class:"mt-3 space-y-2"},vb={class:"flex items-baseline justify-between gap-3 text-sm"},yb={class:"nums font-mono text-ink"},wb={class:"mt-1 block h-1.5 rounded-full bg-surface-alt"},xb={class:"mt-4 flex flex-wrap items-baseline justify-between gap-2 text-sm"},Sl="algoviz-daily",kb=Q({__name:"DailyRace",setup(e){const t=ub(lb(new Date)),n={random:"well shuffled",nearly:"nearly sorted already",reversed:"in reverse order",few:"made of only five different values",sorted:"already sorted"};function s(){var d;try{const h=JSON.parse(localStorage.getItem(Sl)??"null");return(h==null?void 0:h.day)!==t.day?null:((d=t.racers.find(p=>p.key===h.pick))==null?void 0:d.key)??null}catch{return null}}const o=L(s());function a(d){o.value=d;try{localStorage.setItem(Sl,JSON.stringify({day:t.day,pick:d}))}catch{}}const r=t.ranking[0],i=t.ranking[t.ranking.length-1],l=S(()=>o.value===r.key),c=S(()=>l.value?`Right. ${r.name} needs the fewest comparisons today.`:`Not today. ${r.name} needs the fewest comparisons.`),u=S(()=>({path:"/sorting",query:{seed:String(t.seed),size:String(Mr),...t.shape==="random"?{}:{shape:t.shape},algo:r.key,cmp:"1",algo2:l.value?t.ranking[1].key:o.value??t.ranking[1].key}}));return(d,h)=>(y(),k("section",db,[f("div",null,[h[0]||(h[0]=f("h2",{id:"daily-race",class:"font-display text-xl font-bold text-ink"},"Today's race",-1)),f("p",hb," Everyone gets the same "+O(m(Mr))+" numbers today, and they are "+O(n[m(t).shape])+". Which sort needs the fewest comparisons? ",1),f("div",pb,[(y(!0),k(W,null,oe(m(t).array,(p,g)=>(y(),k("span",{key:g,class:"flex-1 rounded-t-mark bg-tone-idle",style:wt({height:`${p}%`})},null,4))),128))])]),f("div",fb,[o.value===null?(y(),k("div",mb,[(y(!0),k(W,null,oe(m(t).racers,p=>(y(),G(pe,{key:p.key,variant:"neutral",onClick:g=>a(p.key)},{default:T(()=>[j(O(p.name),1)]),_:2},1032,["onClick"]))),128))])):(y(),k(W,{key:1},[f("p",gb,O(c.value),1),f("ol",bb,[(y(!0),k(W,null,oe(m(t).ranking,p=>(y(),k("li",{key:p.key},[f("span",vb,[f("span",{class:J(p.key===o.value?"font-semibold text-accent":"text-ink-muted")},[j(O(p.name),1),p.key===o.value?(y(),k(W,{key:0},[j(" (your pick)")],64)):te("",!0)],2),f("span",yb,O(p.comparisons),1)]),f("span",wb,[f("span",{class:J(["block h-full rounded-full",p.key===m(r).key?"bg-tone-settled":"bg-tone-idle"]),style:wt({width:`${p.comparisons/m(i).comparisons*100}%`})},null,6)])]))),128))]),f("p",xb,[A(m(dt),{to:u.value,class:"font-semibold text-accent hover:underline"},{default:T(()=>[...h[1]||(h[1]=[j("Watch them race →",-1)])]),_:1},8,["to"]),h[2]||(h[2]=f("span",{class:"text-ink-faint"},"New numbers tomorrow.",-1))])],64))])]))}}),$b=/^\s*yield\s+(?:snap|done)\(.*?,\s*(\d+)\s*\)\s*;?\s*$/;function Sb(e){const t=new Map;return e.split(`
`).forEach((n,s)=>{const o=$b.exec(n);if(!o)return;const a=Number(o[1]);t.set(a,[...t.get(a)??[],s])}),t}function Sa(e){const t=new Map;return n=>{let s=t.get(n);return s||(s=Sb(e[n].text),t.set(n,s)),s}}const _b=`import type { SortStep } from '@/types';
import { snap, done } from './_utils';

/**
 * Bubble Sort — repeatedly step through the list, comparing adjacent pairs and
 * swapping them if they are out of order. After each outer pass the largest
 * remaining element "bubbles" to its final position at the tail.
 *
 * A pass that swaps nothing proves the whole array is in order, so the sort
 * stops there. That early exit is what makes the advertised O(n) best case true:
 * without it, already-sorted input still costs the full n(n - 1) / 2 comparisons.
 *
 * @yields snapshot objects (see _utils.ts)
 */
export function* bubbleSort(input: number[]): Generator<SortStep, void, undefined> {
  const a = [...input];
  const n = a.length;
  const sorted = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      comparisons++;
      yield snap(a, [j, j + 1], [], sorted, comparisons, swaps, 2);

      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swaps++;
        swapped = true;
        yield snap(a, [], [j, j + 1], sorted, comparisons, swaps, 3);
      }
    }
    // The tail element for this pass is now in its final position.
    sorted.add(n - 1 - i);
    if (!swapped) break;
  }

  yield done(a, comparisons, swaps, 6);
}
`,Eb=`import type { SortStep } from '@/types';
import { snap, done } from './_utils';

/**
 * Selection Sort — for each position, scan the unsorted remainder to find the
 * minimum element, then swap it into place. The sorted region grows from the
 * head of the array.
 *
 * @yields snapshot objects (see _utils.ts)
 */
export function* selectionSort(input: number[]): Generator<SortStep, void, undefined> {
  const a = [...input];
  const n = a.length;
  const sorted = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      comparisons++;
      yield snap(a, [min, j], [], sorted, comparisons, swaps, 3);
      if (a[j] < a[min]) min = j;
    }

    if (min !== i) {
      [a[i], a[min]] = [a[min], a[i]];
      swaps++;
      yield snap(a, [], [i, min], sorted, comparisons, swaps, 5);
    }
    // Position i now holds its final value.
    sorted.add(i);
  }

  yield done(a, comparisons, swaps, 7);
}
`,Cb=`import type { SortStep } from '@/types';
import { snap, done } from './_utils';

/**
 * Insertion Sort — grow a sorted prefix one element at a time by shifting the
 * incoming element left past every larger neighbour until it lands in order.
 *
 * Note: the sorted prefix is only sorted *relative to itself* mid-run — elements
 * are not yet in their global final positions — so we intentionally do not mark
 * any index green until the terminal snapshot.
 *
 * @yields snapshot objects (see _utils.ts)
 */
export function* insertionSort(input: number[]): Generator<SortStep, void, undefined> {
  const a = [...input];
  const n = a.length;
  const sorted = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  for (let i = 1; i < n; i++) {
    let j = i;
    while (j > 0) {
      comparisons++;
      yield snap(a, [j - 1, j], [], sorted, comparisons, swaps, 2);
      if (a[j - 1] > a[j]) {
        [a[j - 1], a[j]] = [a[j], a[j - 1]];
        swaps++;
        yield snap(a, [], [j - 1, j], sorted, comparisons, swaps, 3);
        j--;
      } else {
        break;
      }
    }
  }

  yield done(a, comparisons, swaps, 5);
}
`,Ab=`import type { SortStep } from '@/types';
import { snap, done } from './_utils';

/**
 * Merge Sort — recursively split the array in half, sort each half, then merge
 * the two sorted halves back together. Stable and O(n log n) in all cases.
 *
 * Merge sort does not "swap" in the classic sense; instead it overwrites
 * positions while merging. We count each write into the array as a swap so the
 * stats panel still reflects data movement.
 *
 * @yields snapshot objects (see _utils.ts)
 */
export function* mergeSort(input: number[]): Generator<SortStep, void, undefined> {
  const a = [...input];
  const sorted = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  function* msort(lo: number, hi: number): Generator<SortStep, void, undefined> {
    if (hi - lo <= 1) return;
    const mid = (lo + hi) >> 1;
    yield* msort(lo, mid);
    yield* msort(mid, hi);

    // Merge a[lo..mid) and a[mid..hi) into a temporary buffer.
    const merged: number[] = [];
    let i = lo;
    let j = mid;
    while (i < mid && j < hi) {
      comparisons++;
      yield snap(a, [i, j], [], sorted, comparisons, swaps, 5);
      if (a[i] <= a[j]) merged.push(a[i++]);
      else merged.push(a[j++]);
    }
    while (i < mid) merged.push(a[i++]);
    while (j < hi) merged.push(a[j++]);

    // Write the merged run back into the array, highlighting each write.
    for (let k = 0; k < merged.length; k++) {
      a[lo + k] = merged[k];
      swaps++;
      yield snap(a, [], [lo + k], sorted, comparisons, swaps, 7);
    }
  }

  yield* msort(0, a.length);
  yield done(a, comparisons, swaps, 8);
}
`,Ob=`import type { SortStep } from '@/types';
import { snap, done } from './_utils';

/**
 * Quick Sort (Lomuto partition scheme) — pick the last element as the pivot,
 * partition the range so smaller elements sit left of the pivot and larger to
 * the right, then recurse into each side. The pivot lands in its final position
 * after every partition.
 *
 * @yields snapshot objects (see _utils.ts)
 */
export function* quickSort(input: number[]): Generator<SortStep, void, undefined> {
  const a = [...input];
  const sorted = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  function* qsort(lo: number, hi: number): Generator<SortStep, void, undefined> {
    if (lo > hi) return;
    if (lo === hi) {
      sorted.add(lo);
      return;
    }

    const pivot = a[hi]; // pivot value
    let i = lo;
    for (let j = lo; j < hi; j++) {
      comparisons++;
      // hi is the pivot index — highlight it alongside the scanned element.
      yield snap(a, [j, hi], [], sorted, comparisons, swaps, 4);
      if (a[j] < pivot) {
        if (i !== j) {
          [a[i], a[j]] = [a[j], a[i]];
          swaps++;
          yield snap(a, [], [i, j], sorted, comparisons, swaps, 5);
        }
        i++;
      }
    }

    if (i !== hi) {
      [a[i], a[hi]] = [a[hi], a[i]];
      swaps++;
      yield snap(a, [], [i, hi], sorted, comparisons, swaps, 6);
    }
    // Pivot is now in its final resting position.
    sorted.add(i);

    yield* qsort(lo, i - 1);
    yield* qsort(i + 1, hi);
  }

  yield* qsort(0, a.length - 1);
  yield done(a, comparisons, swaps, 8);
}
`,Tb=`import type { SortStep } from '@/types';
import { snap, done } from './_utils';

/**
 * Heap Sort — build a max-heap in place, then repeatedly swap the root (largest
 * remaining element) to the end of the heap and sift the new root back down.
 * The sorted region grows from the tail.
 *
 * @yields snapshot objects (see _utils.ts)
 */
export function* heapSort(input: number[]): Generator<SortStep, void, undefined> {
  const a = [...input];
  const n = a.length;
  const sorted = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  // Sift a[root] down until the subtree rooted at \`root\` satisfies the max-heap
  // property. \`hi\` is the last valid index still inside the heap.
  function* siftDown(root: number, hi: number): Generator<SortStep, void, undefined> {
    while (2 * root + 1 <= hi) {
      let child = 2 * root + 1;
      // Pick the larger of the two children.
      if (child + 1 <= hi) {
        comparisons++;
        yield snap(a, [child, child + 1], [], sorted, comparisons, swaps, 2);
        if (a[child] < a[child + 1]) child++;
      }

      comparisons++;
      yield snap(a, [root, child], [], sorted, comparisons, swaps, 3);
      if (a[root] < a[child]) {
        [a[root], a[child]] = [a[child], a[root]];
        swaps++;
        yield snap(a, [], [root, child], sorted, comparisons, swaps, 4);
        root = child;
      } else {
        return;
      }
    }
  }

  // Phase 1: heapify.
  for (let i = (n >> 1) - 1; i >= 0; i--) {
    yield* siftDown(i, n - 1);
  }

  // Phase 2: extract max repeatedly.
  for (let end = n - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end], a[0]];
    swaps++;
    yield snap(a, [], [0, end], sorted, comparisons, swaps, 8);
    sorted.add(end);
    yield* siftDown(0, end - 1);
  }
  sorted.add(0);

  yield done(a, comparisons, swaps, 10);
}
`,Mb=`import type { SortStep } from '@/types';
import { snap, done } from './_utils';

/**
 * Shell Sort — a generalization of insertion sort that first compares and
 * swaps elements far apart (using a shrinking gap sequence: n/2, n/4, ..., 1),
 * moving out-of-order values closer to their final position early. The final
 * gap-1 pass is an ordinary insertion sort over an already mostly-sorted array.
 *
 * As with insertion sort, elements are not in a globally final position until
 * the whole run completes, so no index is marked sorted mid-run.
 *
 * @yields snapshot objects (see _utils.ts)
 */
export function* shellSort(input: number[]): Generator<SortStep, void, undefined> {
  const a = [...input];
  const n = a.length;
  const sorted = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      let j = i;
      while (j >= gap) {
        comparisons++;
        yield snap(a, [j - gap, j], [], sorted, comparisons, swaps, 3);

        if (a[j - gap] > a[j]) {
          [a[j - gap], a[j]] = [a[j], a[j - gap]];
          swaps++;
          yield snap(a, [], [j - gap, j], sorted, comparisons, swaps, 4);
          j -= gap;
        } else {
          break;
        }
      }
    }
  }

  yield done(a, comparisons, swaps, 6);
}
`,Ib=`import type { SortStep } from '@/types';
import { snap, done } from './_utils';

// Standard shrink factor from the original Comb Sort paper (Box & Lacey, 1980).
const SHRINK_FACTOR = 1.3;

/**
 * Comb Sort — improves on bubble sort by comparing elements separated by a
 * gap that shrinks each pass (starting at the array length, dividing by
 * ~1.3, flooring to a minimum of 1) instead of only ever-adjacent elements.
 * This clears small values stuck near the tail ("turtles") far faster than
 * plain bubble sort. Once the gap reaches 1 it behaves like bubble sort and
 * stops as soon as a full pass makes no swaps.
 *
 * The shrinking gap means no index can be considered in its final position
 * until the terminal snapshot.
 *
 * @yields snapshot objects (see _utils.ts)
 */
export function* combSort(input: number[]): Generator<SortStep, void, undefined> {
  const a = [...input];
  const n = a.length;
  const sorted = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  let gap = n;
  let swappedLastPass = true;

  while (gap > 1 || swappedLastPass) {
    gap = Math.floor(gap / SHRINK_FACTOR);
    if (gap < 1) gap = 1;
    swappedLastPass = false;

    for (let i = 0; i + gap < n; i++) {
      comparisons++;
      yield snap(a, [i, i + gap], [], sorted, comparisons, swaps, 5);

      if (a[i] > a[i + gap]) {
        [a[i], a[i + gap]] = [a[i + gap], a[i]];
        swaps++;
        swappedLastPass = true;
        yield snap(a, [], [i, i + gap], sorted, comparisons, swaps, 6);
      }
    }
  }

  yield done(a, comparisons, swaps, 7);
}
`,jb=`import type { SortStep } from '@/types';
import { snap, done } from './_utils';

/**
 * Counting Sort — tallies how many times each value occurs, converts those
 * tallies into destination offsets via a prefix sum, then places every
 * element directly into its final slot. No two elements are ever compared
 * against each other, so the comparison counter stays at zero throughout —
 * that absence is itself the point this algorithm demonstrates. The swap
 * counter instead tracks each write into the output array.
 *
 * Assumes non-negative integer input, which holds for every array this app
 * generates.
 *
 * @yields snapshot objects (see _utils.ts)
 */
export function* countingSort(input: number[]): Generator<SortStep, void, undefined> {
  const a = [...input];
  const n = a.length;
  const sorted = new Set<number>();
  const comparisons = 0; // never incremented — this sort makes no comparisons
  let swaps = 0;

  if (n === 0) {
    // Tagged with the same final pseudocode line as the ordinary exit below.
    // The empty-array path is a second terminal yield, and the code panel would
    // otherwise clear its highlight on the one step it is guaranteed to show.
    yield done(a, comparisons, swaps, 8);
    return;
  }

  const max = Math.max(...a);
  const count = new Array(max + 1).fill(0);

  // Phase 1: tally how many times each value occurs.
  for (let i = 0; i < n; i++) {
    yield snap(a, [i], [], sorted, comparisons, swaps, 2);
    count[a[i]]++;
  }

  // Phase 2: turn counts into prefix sums — count[v] now holds the index just
  // past where the LAST occurrence of value v belongs in the output.
  //
  // Deliberately yields nothing, so the pseudocode lines for this phase are
  // never highlighted: the snapshot shape can only describe the array, and this
  // phase touches the tally table alone. Emitting a step per iteration would
  // stall the visualization on frames where every bar is visibly identical.
  for (let v = 1; v <= max; v++) {
    count[v] += count[v - 1];
  }

  // Phase 3: walk the input backwards (preserves relative order of equal
  // values, keeping the sort stable) and drop each element into its final
  // slot. The output starts zero-filled so every bar has a defined height
  // before it's placed.
  const output = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const value = a[i];
    const destination = --count[value];
    output[destination] = value;
    swaps++;
    yield snap(output, [], [destination], sorted, comparisons, swaps, 7);
  }

  yield done(output, comparisons, swaps, 8);
}
`,Rb=`import type { SortStep } from '@/types';
import { snap, done } from './_utils';

const BASE = 10; // decimal digits

/**
 * Radix Sort (LSD, base 10) — repeatedly buckets the array by one decimal
 * digit at a time, from least to most significant, using a stable counting
 * sort for each digit pass. Once every digit position up to the largest
 * number's has been processed, the array is fully ordered.
 *
 * Like Counting Sort, no two elements are ever compared directly, so the
 * comparison counter stays at zero; the swap counter tracks writes into each
 * pass's output array.
 *
 * Assumes non-negative integer input, which holds for every array this app
 * generates.
 *
 * @yields snapshot objects (see _utils.ts)
 */
export function* radixSort(input: number[]): Generator<SortStep, void, undefined> {
  let a = [...input];
  const n = a.length;
  const sorted = new Set<number>();
  const comparisons = 0; // never incremented — this sort makes no comparisons
  let swaps = 0;

  if (n === 0) {
    // Tagged with the same final pseudocode line as the ordinary exit below.
    // The empty-array path is a second terminal yield, and the code panel would
    // otherwise clear its highlight on the one step it is guaranteed to show.
    yield done(a, comparisons, swaps, 11);
    return;
  }

  const max = Math.max(...a);

  // exp = 1, 10, 100, ... selects the ones, tens, hundreds, ... digit.
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= BASE) {
    const digitOf = (value: number) => Math.floor(value / exp) % BASE;
    const count = new Array(BASE).fill(0);

    // Tally occurrences of the current digit across the array.
    for (let i = 0; i < n; i++) {
      yield snap(a, [i], [], sorted, comparisons, swaps, 4);
      count[digitOf(a[i])]++;
    }

    // Prefix-sum the digit counts into destination offsets. As in counting
    // sort, this phase yields nothing — it rearranges only the tally table, so
    // its pseudocode lines never light up.
    for (let d = 1; d < BASE; d++) {
      count[d] += count[d - 1];
    }

    // Place elements into this pass's output, walking backwards so elements
    // sharing a digit keep the relative order they had entering the pass —
    // the stability every earlier pass's ordering depends on.
    const output = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
      const destination = --count[digitOf(a[i])];
      output[destination] = a[i];
      swaps++;
      yield snap(output, [], [destination], sorted, comparisons, swaps, 9);
    }

    a = output;
  }

  yield done(a, comparisons, swaps, 11);
}
`,Qu={bubble:{file:"bubbleSort.ts",text:_b},selection:{file:"selectionSort.ts",text:Eb},insertion:{file:"insertionSort.ts",text:Cb},merge:{file:"mergeSort.ts",text:Ab},quick:{file:"quickSort.ts",text:Ob},heap:{file:"heapSort.ts",text:Tb},shell:{file:"shellSort.ts",text:Mb},comb:{file:"combSort.ts",text:Ib},counting:{file:"countingSort.ts",text:jb},radix:{file:"radixSort.ts",text:Rb}},Db=Sa(Qu),Lb={compare:{wave:"sine",freq:330,durationMs:18,gain:.25},swap:{wave:"triangle",freq:660,durationMs:28,gain:.4},hit:{wave:"triangle",freq:495,durationMs:26,gain:.35},miss:{wave:"sine",freq:220,durationMs:22,gain:.22}},cn=Object.freeze([]),Ao=e=>e.comparing.length>0?["compare"]:e.swapping.length>0?["swap"]:cn,Oo={bubble:Ao,insertion:Ao,quick:Ao,merge:Ao};function Nb(e){return S(()=>Math.max(4,Math.round(204-e.value*2)))}const Pb=5e4,Fb=2e3;function un(e){const t=e.maxSteps??Pb,n=L("idle"),s=L(-1),o=L(0),a=L(!1),r=L(!1),i=L(0);let l=[],c=null,u=null,d=0,h=null;const p=Nb(e.speed),g=S(()=>n.value==="running"),b=S(()=>n.value==="paused"),w=S(()=>n.value==="done"),v=S(()=>n.value==="idle"||n.value==="done"),x=S(()=>s.value+1),$=S(()=>s.value>=0?l[s.value]:null),E=S(()=>s.value>=0),D=S(()=>n.value==="idle"||s.value<o.value-1||!a.value);function X(){u!==null&&(clearTimeout(u),u=null)}function le(){h=Date.now()}function z(){h!==null&&(d+=Date.now()-h,h=null),i.value=d}function B(){i.value=d+(h===null?0:Date.now()-h)}function P(){if(!c)return null;if(l.length>=t)return r.value=!0,a.value=!0,c=null,null;const{value:Y,done:be}=c.next();return be||!Y?(a.value=!0,c=null,null):(l.push(Y),o.value=l.length,Y.done&&(a.value=!0,c=null),Y)}function I(Y){if(s.value=Y,Y<0){e.clearStep();return}e.applyStep(l[Y],Y)}function re(){return X(),l=[],o.value=0,s.value=-1,a.value=!1,r.value=!1,d=0,h=null,i.value=0,c=e.createGenerator(),c!==null}function V(){X(),z(),n.value="done"}function ne(){var be;if(n.value!=="running")return;let Y;if(s.value<l.length-1)Y=l[s.value+1],I(s.value+1);else{if(Y=P(),Y===null){V();return}I(l.length-1)}if((be=e.onAdvance)==null||be.call(e,Y,s.value),B(),Y.done){V();return}u=setTimeout(ne,p.value)}function R(){if(n.value!=="running"){if(n.value==="paused"){n.value="running",le(),ne();return}re()&&(n.value="running",le(),ne())}}function Z(){n.value==="running"&&(X(),z(),n.value="paused")}function he(){X(),c=null,l=[],o.value=0,s.value=-1,a.value=!1,r.value=!1,d=0,h=null,i.value=0,e.clearStep(),n.value="idle"}function K(Y){n.value==="running"&&Z();let be=Math.max(-1,Y),Oe=0;for(;be>=l.length&&c!==null&&Oe<Fb&&P()!==null;)Oe+=1;be=Math.min(be,l.length-1),I(be),be>=0&&l[be].done?n.value="done":be<0&&l.length===0?n.value="idle":n.value="paused"}function ue(){var be;if(n.value==="idle"&&!re())return;const Y=s.value;K(s.value+1),s.value>Y&&((be=e.onAdvance)==null||be.call(e,l[s.value],s.value))}function Se(){K(s.value-1)}function nt(){if(!(n.value==="idle"&&!re())){for(n.value==="running"&&Z();c!==null&&P()!==null;);I(l.length-1),z(),n.value=l.length>0?"done":"idle"}}return mc(X),{status:n,isRunning:g,isPaused:b,isDone:w,canEdit:v,delayMs:p,elapsedMs:i,cursor:s,stepCount:x,bufferedCount:o,fullyBuffered:a,truncated:r,current:$,canStepBack:E,canStepForward:D,run:R,pause:Z,reset:he,stepForward:ue,stepBack:Se,seek:K,skipToEnd:nt}}const Bb=45,Hb=.0015,_l=1e-4,Vb=.5;function zb(){try{const e=window,t=window.AudioContext??e.webkitAudioContext;return t?new t:null}catch{return null}}function El(e){Promise.resolve(e).catch(()=>{})}function Ub(e={}){const t=e.createContext??zb,n=e.minIntervalMs??Bb,s=e.now??(()=>performance.now());let o=null,a=null,r=!1,i=1,l={};const c=()=>Vb*i*i;function u(){if(o)return!0;if(r)return!1;let b=null;try{b=t()}catch{b=null}return b?(o=b,a=o.createGain(),a.gain.value=c(),a.connect(o.destination),!0):(r=!0,!1)}function d(b){i=Math.min(1,Math.max(0,b)),a&&(a.gain.value=c())}function h(){!u()||!o||o.state==="suspended"&&El(o.resume())}function p(b,w){const v=s(),x=l[w];if(x!==void 0&&v-x<n||!u()||!o||!a)return!1;try{const $=o.currentTime,E=$+b.durationMs/1e3,D=o.createOscillator(),X=o.createGain();D.type=b.wave,D.frequency.value=b.freq,X.gain.setValueAtTime(_l,$),X.gain.linearRampToValueAtTime(b.gain,Math.min($+Hb,E)),X.gain.exponentialRampToValueAtTime(_l,E),D.connect(X),X.connect(a),D.onended=()=>{D.disconnect(),X.disconnect()},D.start($),D.stop(E+.01)}catch{return!1}return l[w]=v,!0}function g(){const b=o;o=null,a=null,l={},b&&El(b.close())}return{get available(){return!r},setVolume:d,unlock:h,play:p,dispose:g}}const Zu="algoviz-audio-enabled",ed="algoviz-audio-volume",Ua=.4;function qb(){try{return localStorage.getItem(Zu)==="1"}catch{return!1}}function Kb(){try{const e=localStorage.getItem(ed);if(e===null||e==="")return Ua;const t=Number(e);return Number.isFinite(t)&&t>=0&&t<=1?t:Ua}catch{return Ua}}const fs=L(qb()),Xs=L(Kb());let gs=null;function Cl(){try{localStorage.setItem(Zu,fs.value?"1":"0"),localStorage.setItem(ed,String(Xs.value))}catch{}}function Al(){const e=gs??Ub();return gs=e,e.setVolume(Xs.value),e.unlock(),e}function xo(){function e(){fs.value=!fs.value,Cl(),fs.value&&Al()}function t(s){Xs.value=Math.min(1,Math.max(0,s)),Cl(),gs==null||gs.setVolume(Xs.value)}function n(s){if(!fs.value||s.length===0||document.hidden)return;const o=gs??Al();for(const a of s)o.play(Lb[a],a)}return{enabled:fs,volume:Xs,toggle:e,setVolume:t,play:n}}function Wb(e,t){const n=e[t],s=Array.isArray(n)?n[0]:n;return typeof s=="string"?s:void 0}function Pt(e){const t=ii(),n=Object.keys(e),s=new Set,o=t.currentRoute.value.query;for(const l of n){const c=Wb(o,l);if(c===void 0)continue;const u=e[l].decode(c);u!==void 0&&(e[l].ref.value=u,s.add(l))}let a=null;function r(){const l=t.currentRoute.value.query,c={...l};for(const d of n){const h=e[d].encode(e[d].ref.value);h===null?delete c[d]:c[d]=h}(n.some(d=>c[d]!==l[d])||Object.keys(c).length!==Object.keys(l).length)&&t.replace({query:c}).catch(()=>{})}const i=Math.max(0,...n.map(l=>e[l].debounceMs??0));return Ae(n.map(l=>e[l].ref),()=>{if(i===0){r();return}a!==null&&clearTimeout(a),a=setTimeout(r,i)},{flush:"post"}),mc(()=>{a!==null&&clearTimeout(a)}),{hydrated:s}}const Gb=1,Yb=999,Xb=200;function Nn(e,t){const n=(t==null?void 0:t.min)??Gb,s=(t==null?void 0:t.max)??Yb,o=(t==null?void 0:t.maxLength)??Xb,a=e.trim().split(/[\s,]+/).filter(Boolean);if(a.length===0)return{values:[],error:"Enter at least one number."};if(a.length>o)return{values:[],error:`Enter at most ${o} numbers.`};const r=[];for(const i of a){const l=Number(i);if(!Number.isFinite(l)||!Number.isInteger(l))return{values:[],error:`"${i}" is not a whole number.`};r.push(Math.min(s,Math.max(n,l)))}return{values:r,error:null}}function Je(e,t,n){if(e.trim()==="")return;const s=Number(e);if(!(!Number.isFinite(s)||!Number.isInteger(s)))return Math.min(n,Math.max(t,s))}function Nt(e,t){if(Object.prototype.hasOwnProperty.call(e,t))return t}function Ol(e){return`${e.row},${e.col}`}function Tl(e,t,n){const s=e.split(",");if(s.length!==2)return;const[o,a]=s;if(o.trim()===""||a.trim()==="")return;const r=Number(o),i=Number(a);if(!(!Number.isFinite(r)||!Number.isInteger(r))&&!(!Number.isFinite(i)||!Number.isInteger(i))&&!(r<0||r>=t||i<0||i>=n))return{row:r,col:i}}const td="-",Jb=64;function ea(e,t){return e.map(t.encodeOp).join(td)}function nd(e,t){const n=e.trim();if(n==="")return[];const s=n.split(td);if(s.length>(t.maxOps??Jb))return;const o=[];for(const a of s){const r=t.decodeOp(a);if(r===void 0)return;o.push(r)}return o}function Qb(e,t,n){const s=new Uint8Array(Math.ceil(t*n/8));for(let o=0;o<t*n;o++)e.has(`${Math.floor(o/n)},${o%n}`)&&(s[o>>3]|=128>>(o&7));return btoa(String.fromCharCode(...s)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Zb(e,t,n){const s=Math.ceil(t*n/8);if(!/^[\w-]+$/.test(e)||e.length!==Math.ceil(s*4/3))return;const o=atob(e.replace(/-/g,"+").replace(/_/g,"/")),a=new Set;for(let r=0;r<t*n;r++)o.charCodeAt(r>>3)&128>>(r&7)&&a.add(`${Math.floor(r/n)},${r%n}`);return a}const Rn=e=>e.cursor!==null?["compare"]:e.path.length>0?["hit"]:cn,To={fib:Rn,"coin-change":Rn,lis:Rn,knapsack:Rn,"subset-sum":Rn,lcs:Rn,"edit-distance":Rn,"matrix-chain":Rn},ev={fib:["dp[0] = 0; dp[1] = 1","for k = 2 to n:  dp[k] = dp[k - 1] + dp[k - 2]","traceback: every dp[k] fed the two cells after it","done — fib(n) = dp[n]"],"coin-change":["dp[0] = 0   // zero coins make zero","for a = 1 to amount","  dp[a] = 1 + min(dp[a - c]) over coins c <= a","traceback: subtract the winning coin, repeat","done — dp[amount] is the fewest coins"],lis:["dp[i] = 1   // a[i] on its own is a subsequence","for i = 0 to n - 1","  dp[i] = 1 + max(dp[j]) over j < i with a[j] < a[i]","traceback: from argmax dp, hop to the predecessor that won","done — the answer is max(dp), not dp[n - 1]"],knapsack:["dp[0][c] = 0 for every c   // no items, no value","for i = 1 to n","  for c = 0 to capacity","    skip = dp[i-1][c];  take = v_i + dp[i-1][c - w_i] if w_i <= c","    dp[i][c] = max(skip, take)","traceback: dp[i][c] != dp[i-1][c] means item i was taken","done — dp[n][capacity] is the best value"],"subset-sum":["dp[0][0] = 1; dp[0][t] = 0 for t > 0","for i = 1 to n","  for t = 0 to target","    skip = dp[i-1][t];  take = dp[i-1][t - w_i] if w_i <= t","    dp[i][t] = skip OR take","traceback: follow whichever branch held 1","done — dp[n][target] = 1 means the target is reachable"],lcs:["dp[i][0] = dp[0][j] = 0","for i = 1 to m, for j = 1 to n","  if a[i-1] == b[j-1]:  dp[i][j] = 1 + dp[i-1][j-1]","  else:                 dp[i][j] = max(dp[i-1][j], dp[i][j-1])","traceback: on a match take the character and step diagonally","done — dp[m][n] is the LCS length"],"edit-distance":["dp[i][0] = i   // delete everything","dp[0][j] = j   // insert everything","  if a[i-1] == b[j-1]:  dp[i][j] = dp[i-1][j-1]","  else:  dp[i][j] = 1 + min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1])","traceback: read the edit script off the winning branches","done — dp[m][n] is the edit distance"],"matrix-chain":["dp[i][i] = 0   // one matrix needs no multiplication","for len = 2 to n:  for each i, with j = i + len - 1","  dp[i][j] = min over k in [i, j) of","             dp[i][k] + dp[k+1][j] + d[i]*d[k+1]*d[j+1]","traceback: descend into the winning split on both sides","done — dp[0][n-1] is the fewest scalar multiplications"]},tv=`import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { DpBranch, DpTableData, ScalarInput } from './types';
import { baseCase, board, cell1, dep, done, formula, snap, walk, write } from './_utils';
import { naiveFibCalls } from './naiveCount';

/**
 * Fibonacci — the smallest honest example of the whole idea.
 *
 * The table is one row, \`dp[k] = fib(k)\`, filled left to right. There is no
 * choice to make at any cell, which is exactly why it goes first: every other
 * algorithm here adds a decision on top of the same machinery, and having seen
 * the machinery without one makes the decision visible when it appears.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[0] = 0; dp[1] = 1
 *   1  for k = 2 to n: dp[k] = dp[k - 1] + dp[k - 2]
 *   2  traceback: every dp[k] fed dp[k + 1] and dp[k + 2]
 *   3  done
 */

/**
 * Both branches are always taken — this is a sum, not a choice — so \`score\`
 * carries each addend's contribution and no caller ever runs \`best\` over them.
 * \`DpStep.chosen\` is correspondingly null for every Fibonacci step, which is
 * the honest answer to "which branch was selected": none, both were.
 */
function branchesOf(col: number, table: DpTableData): DpBranch[] {
  if (col < 2) return [];
  const a = dep(table, 0, col - 1, 'f(k-1)');
  const b = dep(table, 0, col - 2, 'f(k-2)');
  return [
    { deps: [a], score: a.value ?? 0, text: \`\${cell1(col - 1)}=\${a.value ?? 0}\` },
    { deps: [b], score: b.value ?? 0, text: \`\${cell1(col - 2)}=\${b.value ?? 0}\` },
  ];
}

export function depsOf(
  _input: ScalarInput,
  _row: number,
  col: number,
  table: DpTableData,
): DpDep[] {
  return branchesOf(col, table).flatMap((b) => b.deps);
}

export function* fib(input: ScalarInput): StepGenerator<DpStep> {
  const n = input.n;
  const b = board(1, n + 1);

  for (let k = 0; k <= n; k++) {
    if (k < 2) {
      write(b, 0, k, k);
      const cur = { row: 0, col: k };
      const why = baseCase(cell1(k), k, 'base case');
      yield snap(b, cur, [], null, why, 0);
      continue;
    }

    const branches = branchesOf(k, b.table);
    const deps = branches.flatMap((x) => x.deps);
    const value = branches[0].score + branches[1].score;
    write(b, 0, k, value);
    const cur = { row: 0, col: k };
    const why = formula(cell1(k), branches.map((x) => x.text).join(' + '), value);
    yield snap(b, cur, deps, null, why, 1);
  }

  // Fibonacci's "traceback" is degenerate and deliberately still shown: because
  // every cell feeds the two after it, the set of cells that contributed to
  // dp[n] is the entire row. Walking it right-to-left is what makes that fact
  // visible rather than merely true — the other seven algorithms light up a
  // thin path through a large table, and seeing this one light up everything
  // is the contrast that explains why memoization pays here at all.
  for (let k = n; k >= 0; k--) {
    walk(b, { row: 0, col: k });
    const why = \`\${cell1(k)} = \${b.table[0][k]} contributed to every later cell\`;
    yield snap(b, null, [], null, why, 2);
  }

  const answer = b.table[0][n] ?? 0;
  const result = \`fib(\${n}) = \${answer}\`;
  yield done(b, result, \`\${cell1(n)} = \${answer}\`, 3);
}

export const spec = {
  kind: 'scalar' as const,
  defaults: { kind: 'scalar' as const, n: 12 },
  recurrence: 'dp[k] = dp[k-1] + dp[k-2]',

  axes: (input: ScalarInput) => ({
    rowHeaders: ['fib(k)'],
    colHeaders: Array.from({ length: input.n + 1 }, (_, k) => String(k)),
    rowTitle: '',
    colTitle: 'k',
  }),

  dims: (input: ScalarInput) => ({ rows: 1, cols: input.n + 1, fillable: input.n + 1 }),

  // 40 rather than the 899 the cell budget would allow: fib(79) is the first
  // value past Number.MAX_SAFE_INTEGER, so a larger table would start showing
  // rounded results in a visualizer whose entire claim is that the cells are
  // the exact answers. 40 also keeps the naive call count (331,160,281) large
  // enough to make the point and small enough to print in full.
  validate: (input: ScalarInput) =>
    Number.isInteger(input.n) && input.n >= 0 && input.n <= 40
      ? null
      : 'n must be a whole number from 0 to 40.',

  depsOf,
  generator: fib,
  naiveCalls: (input: ScalarInput) => naiveFibCalls(input.n),
};
`,nv=`import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { CoinsInput, DpBranch, DpTableData } from './types';
import { UNREACHABLE } from './types';
import {
  baseCase,
  best,
  board,
  cell1,
  cellOf,
  dep,
  done,
  fmt,
  formula,
  opCall,
  snap,
  walk,
  write,
} from './_utils';
import { naiveCoinCalls } from './naiveCount';

/**
 * Coin Change (fewest coins) — one row, \`dp[a]\` = the fewest coins that make
 * amount \`a\`, filled left to right.
 *
 * This is the first algorithm in the set with a real decision at every cell,
 * and the first where a cell can legitimately have no answer at all: with coins
 * {4, 6} no combination makes 5. Unreachable amounts hold \`Infinity\` rather
 * than a sentinel like -1, so \`1 + min(...)\` keeps working unmodified and the
 * table renders them as \`∞\` — see UNREACHABLE in \`types.ts\`.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[0] = 0
 *   1  for a = 1 to amount
 *   2    dp[a] = 1 + min over coins c <= a of dp[a - c]
 *   3  traceback: subtract the winning coin and repeat
 *   4  done
 */

/**
 * One branch per usable coin. \`score\` is \`1 + dp[a-c]\` — the cost of taking
 * that coin — while the dep's own \`value\` stays \`dp[a-c]\`, per DpDep's
 * contract that it carries the dependency's contents rather than the branch's
 * result. Ordered by the coin list, so ties go to the earliest coin.
 */
function branchesOf(input: CoinsInput, col: number, table: DpTableData): DpBranch[] {
  if (col === 0) return [];

  const branches: DpBranch[] = [];
  for (const coin of input.coins) {
    if (coin > col) continue;
    const d = dep(table, 0, col - coin, \`coin \${coin}\`);
    const below = d.value ?? UNREACHABLE;
    const score = below === UNREACHABLE ? UNREACHABLE : below + 1;
    branches.push({ deps: [d], score, text: \`1+\${cell1(col - coin)}=\${fmt(score)}\` });
  }
  return branches;
}

export function depsOf(input: CoinsInput, _row: number, col: number, table: DpTableData): DpDep[] {
  return branchesOf(input, col, table).flatMap((b) => b.deps);
}

export function* coinChange(input: CoinsInput): StepGenerator<DpStep> {
  const { amount } = input;
  const b = board(1, amount + 1);

  write(b, 0, 0, 0);
  yield snap(b, { row: 0, col: 0 }, [], null, baseCase(cell1(0), 0, 'zero coins make 0'), 0);

  for (let a = 1; a <= amount; a++) {
    const branches = branchesOf(input, a, b.table);
    const deps = branches.flatMap((x) => x.deps);
    const winner = best(branches, 'min');
    const value = winner === null ? UNREACHABLE : winner.score;
    write(b, 0, a, value);

    const cur = { row: 0, col: a };
    // A winner whose score is still Infinity means every coin led somewhere
    // unreachable, so there *is* no chosen branch — null rather than pointing
    // at an arbitrary dead end, which would draw a confident arrow at a lie.
    const picked = winner !== null && value !== UNREACHABLE ? cellOf(winner.deps[0]) : null;
    const why =
      branches.length === 0
        ? baseCase(cell1(a), value, 'no coin is small enough')
        : formula(cell1(a), opCall('min', branches), value);
    yield snap(b, cur, deps, picked, why, 2);
  }

  // Traceback. Re-derives the winning coin at each hop with the same
  // \`branchesOf\` + \`best\` the fill used, rather than reading a side table of
  // choices recorded during the fill: two sources for one decision is two
  // things to keep in agreement, and \`best\`'s documented first-wins tie-break
  // is what makes the re-derivation give the identical answer.
  const used: number[] = [];
  let at = amount;
  const reachable = b.table[0][amount] !== UNREACHABLE;

  if (reachable) {
    walk(b, { row: 0, col: at });
    const start = \`start at \${cell1(at)} = \${fmt(b.table[0][at])}\`;
    yield snap(b, null, [], null, start, 3);

    while (at > 0) {
      const winner = best(branchesOf(input, at, b.table), 'min');
      if (winner === null) break;
      const next = winner.deps[0].col;
      const coin = at - next;
      used.push(coin);
      at = next;
      walk(b, { row: 0, col: at });
      const why = \`take coin \${coin} — \${cell1(at + coin)} came from \${cell1(at)}\`;
      yield snap(b, null, [], null, why, 3);
    }
  }

  const total = b.table[0][amount];
  const result = reachable
    ? \`\${used.join(' + ')} = \${amount}  (\${used.length} coin\${used.length === 1 ? '' : 's'})\`
    : \`no combination of {\${input.coins.join(', ')}} makes \${amount}\`;
  yield done(b, result, \`\${cell1(amount)} = \${fmt(total)}\`, 4);
}

export const spec = {
  kind: 'coins' as const,
  defaults: { kind: 'coins' as const, coins: [1, 3, 4], amount: 11 },
  recurrence: 'dp[a] = 1 + min(dp[a - c]) over coins c <= a',

  axes: (input: CoinsInput) => ({
    rowHeaders: ['min coins'],
    colHeaders: Array.from({ length: input.amount + 1 }, (_, a) => String(a)),
    rowTitle: '',
    colTitle: 'amount',
  }),

  dims: (input: CoinsInput) => ({ rows: 1, cols: input.amount + 1, fillable: input.amount + 1 }),

  validate: (input: CoinsInput) => {
    if (input.coins.length === 0) return 'Enter at least one coin.';
    if (input.coins.some((c) => !Number.isInteger(c) || c < 1)) {
      return 'Coin values must be whole numbers of at least 1.';
    }
    // Duplicates are not wrong — the recurrence handles them — but they add a
    // second identical branch to every cell, so the arrows double up and the
    // explain string repeats itself. Rejecting is kinder than rendering that.
    if (new Set(input.coins).size !== input.coins.length) return 'Coin values must be distinct.';
    if (!Number.isInteger(input.amount) || input.amount < 0) return 'Amount must be 0 or more.';
    return null;
  },

  depsOf,
  generator: coinChange,
  naiveCalls: (input: CoinsInput) => naiveCoinCalls(input.coins, input.amount),
};
`,sv=`import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { DpBranch, DpTableData, SequenceInput } from './types';
import {
  baseCase,
  best,
  board,
  cell1,
  cellOf,
  dep,
  done,
  formula,
  opCall,
  snap,
  walk,
  write,
} from './_utils';
import { naiveLisCalls } from './naiveCount';

/**
 * Longest Increasing Subsequence — one row, \`dp[i]\` = the length of the longest
 * increasing subsequence *ending at* i.
 *
 * "Ending at i" rather than "within a[0..i]" is the whole trick, and it is worth
 * spelling out because the other formulation looks more natural and does not
 * work: knowing the best answer over a prefix tells you nothing about whether
 * the next element can extend it, whereas knowing the best answer *ending at*
 * each earlier index does. That is also why the answer is \`max(dp)\` rather than
 * \`dp[n-1]\`, and why this is the one algorithm here whose traceback has to
 * search for its own starting cell.
 *
 * The O(n log n) patience-sorting variant is deliberately not what is shown:
 * it is faster and it is not a table, and this category is about tables.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[i] = 1 for every i
 *   1  for i = 0 to n - 1
 *   2    dp[i] = 1 + max(dp[j]) over j < i with a[j] < a[i]
 *   3  traceback: from argmax dp, hop to the predecessor that won
 *   4  done
 */

function branchesOf(input: SequenceInput, col: number, table: DpTableData): DpBranch[] {
  const values = input.values;
  const branches: DpBranch[] = [];
  for (let j = 0; j < col; j++) {
    if (values[j] >= values[col]) continue;
    const d = dep(table, 0, j, \`a[\${j}]=\${values[j]}\`);
    branches.push({ deps: [d], score: (d.value ?? 0) + 1, text: \`\${cell1(j)}=\${d.value ?? 0}\` });
  }
  return branches;
}

export function depsOf(
  input: SequenceInput,
  _row: number,
  col: number,
  table: DpTableData,
): DpDep[] {
  return branchesOf(input, col, table).flatMap((b) => b.deps);
}

export function* lis(input: SequenceInput): StepGenerator<DpStep> {
  const values = input.values;
  const n = values.length;
  const b = board(1, n);

  for (let i = 0; i < n; i++) {
    const branches = branchesOf(input, i, b.table);
    const deps = branches.flatMap((x) => x.deps);
    const winner = best(branches, 'max');
    const value = winner === null ? 1 : winner.score;
    write(b, 0, i, value);

    const cur = { row: 0, col: i };
    // Two yields rather than one with a conditional tag: \`sourceMap.ts\` reads
    // the tag off the source text with a regex that demands a literal integer
    // as the last argument, so \`winner === null ? 0 : 2\` would parse as an
    // untagged yield and silently drop this line out of the Source view.
    if (winner === null) {
      const why = baseCase(cell1(i), 1, \`nothing to the left is smaller than \${values[i]}\`);
      yield snap(b, cur, deps, null, why, 0);
    } else {
      const body = \`1 + \${opCall('max', branches)}\`;
      const why = formula(cell1(i), body, value);
      yield snap(b, cur, deps, cellOf(winner.deps[0]), why, 2);
    }
  }

  // The answer lives at whichever index holds the largest dp value, not at the
  // last one — see the header. First-wins on ties, matching \`best\`, so the
  // reconstructed subsequence is the earliest-ending longest one.
  let endAt = -1;
  for (let i = 0; i < n; i++) {
    if (endAt === -1 || (b.table[0][i] ?? 0) > (b.table[0][endAt] ?? 0)) endAt = i;
  }

  const picked: number[] = [];
  let at = endAt;
  while (at >= 0) {
    picked.push(at);
    walk(b, { row: 0, col: at });
    const why = \`a[\${at}]=\${values[at]} is in the subsequence (\${cell1(at)}=\${b.table[0][at]})\`;
    yield snap(b, null, [], null, why, 3);

    const winner = best(branchesOf(input, at, b.table), 'max');
    at = winner === null ? -1 : winner.deps[0].col;
  }

  picked.reverse();
  const length = endAt === -1 ? 0 : (b.table[0][endAt] ?? 0);
  const seq = picked.map((i) => values[i]).join(', ');
  const result = endAt === -1 ? 'the sequence is empty' : \`[\${seq}]  (length \${length})\`;
  yield done(b, result, \`longest increasing subsequence has length \${length}\`, 4);
}

export const spec = {
  kind: 'sequence' as const,
  defaults: { kind: 'sequence' as const, values: [3, 10, 2, 1, 20, 4, 6, 21, 5] },
  recurrence: 'dp[i] = 1 + max(dp[j]) over j < i with a[j] < a[i]',

  axes: (input: SequenceInput) => ({
    rowHeaders: ['LIS ending here'],
    colHeaders: input.values.map(String),
    rowTitle: '',
    colTitle: 'a[i]',
  }),

  dims: (input: SequenceInput) => ({
    rows: 1,
    cols: input.values.length,
    fillable: input.values.length,
  }),

  validate: (input: SequenceInput) => {
    if (input.values.length === 0) return 'Enter at least one number.';
    // Quadratic in n *per cell* for the naive counter and for \`branchesOf\`, and
    // a one-row table wider than this stops fitting any sane scroll. The cell
    // budget alone would allow 900, which would make \`naiveLisCalls\` do 405k
    // additions every time the input panel re-validates a keystroke.
    if (input.values.length > 40) return 'Enter at most 40 numbers.';
    return null;
  },

  depsOf,
  generator: lis,
  naiveCalls: (input: SequenceInput) => naiveLisCalls(input.values),
};
`,ov=`import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { DpBranch, DpTableData, ItemsInput } from './types';
import {
  baseCase,
  best,
  board,
  cell2,
  cellOf,
  dep,
  done,
  formula,
  opCall,
  snap,
  walk,
  write,
} from './_utils';
import { naiveItemCalls } from './naiveCount';

/**
 * 0/1 Knapsack — \`dp[i][c]\` = the best value obtainable from the first \`i\`
 * items within capacity \`c\`. Row 0 is the empty knapsack, so it is all zeros.
 *
 * The canonical two-branch recurrence, and the reason this is the example most
 * DP courses reach for: every cell is one genuine either/or, and the traceback
 * reads the decision straight back out of the table without needing anything
 * recorded alongside it — \`dp[i][c] != dp[i-1][c]\` means item i was taken.
 *
 * "0/1" is the constraint that each item is available once; the unbounded
 * variant (each item reusable) is a one-character change to the recurrence
 * (\`dp[i]\` instead of \`dp[i-1]\` on the take branch) and is deliberately not
 * offered here — coin change already *is* the unbounded case, so shipping both
 * would show the same recurrence twice under two names.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[0][c] = 0 for every c
 *   4  dp[i][c] = max(skip, take)
 *   5  traceback
 *   6  done
 */

/**
 * Skip is listed first, and \`best\`'s first-wins tie-break makes that load
 * bearing: when taking an item gains nothing, the traceback below reads a
 * value equal to \`dp[i-1][c]\` as "skipped", so the fill must have drawn its
 * chosen-arrow at the skip branch too or the arrows and the reconstruction
 * would disagree on exactly the ties.
 */
function branchesOf(input: ItemsInput, row: number, col: number, table: DpTableData): DpBranch[] {
  if (row === 0) return [];

  const item = input.items[row - 1];
  const skip = dep(table, row - 1, col, 'skip');
  const branches: DpBranch[] = [
    { deps: [skip], score: skip.value ?? 0, text: \`\${cell2(row - 1, col)}=\${skip.value ?? 0}\` },
  ];

  if (item.weight <= col) {
    const take = dep(table, row - 1, col - item.weight, 'take');
    const score = (take.value ?? 0) + item.value;
    const cellText = cell2(row - 1, col - item.weight);
    branches.push({ deps: [take], score, text: \`\${item.value}+\${cellText}=\${score}\` });
  }
  return branches;
}

export function depsOf(input: ItemsInput, row: number, col: number, table: DpTableData): DpDep[] {
  return branchesOf(input, row, col, table).flatMap((b) => b.deps);
}

export function* knapsack(input: ItemsInput): StepGenerator<DpStep> {
  const { items, capacity } = input;
  const rows = items.length + 1;
  const b = board(rows, capacity + 1);

  for (let c = 0; c <= capacity; c++) {
    write(b, 0, c, 0);
    const cur = { row: 0, col: c };
    const why = baseCase(cell2(0, c), 0, 'no items to choose from');
    yield snap(b, cur, [], null, why, 0);
  }

  for (let i = 1; i < rows; i++) {
    for (let c = 0; c <= capacity; c++) {
      const branches = branchesOf(input, i, c, b.table);
      const deps = branches.flatMap((x) => x.deps);
      const winner = best(branches, 'max');
      const value = winner === null ? 0 : winner.score;
      write(b, i, c, value);

      const cur = { row: i, col: c };
      const picked = winner === null ? null : cellOf(winner.deps[0]);
      const why = formula(cell2(i, c), opCall('max', branches), value);
      yield snap(b, cur, deps, picked, why, 4);
    }
  }

  // Traceback. Re-derives each decision from the table with the same
  // \`branchesOf\` + \`best\` the fill used — see coinChange.ts for why a side
  // table of recorded choices was rejected.
  const taken: number[] = [];
  let row = rows - 1;
  let col = capacity;
  walk(b, { row, col });
  yield snap(b, null, [], null, \`start at \${cell2(row, col)} = \${b.table[row][col]}\`, 5);

  while (row > 0) {
    const winner = best(branchesOf(input, row, col, b.table), 'max');
    if (winner === null) break;
    const next = winner.deps[0];
    const took = next.label === 'take';
    if (took) taken.push(row);
    const item = items[row - 1];
    const why = took
      ? \`take item #\${row} (w=\${item.weight}, v=\${item.value}) — drop to \${cell2(next.row, next.col)}\`
      : \`skip item #\${row} — \${cell2(row, col)} equals \${cell2(next.row, next.col)}\`;
    row = next.row;
    col = next.col;
    walk(b, { row, col });
    yield snap(b, null, [], null, why, 5);
  }

  taken.reverse();
  const weight = taken.reduce((sum, i) => sum + items[i - 1].weight, 0);
  const value = b.table[rows - 1][capacity] ?? 0;
  const names = taken.map((i) => \`#\${i}\`).join(', ');
  const result = taken.length
    ? \`take {\${names}} — weight \${weight}/\${capacity}, value \${value}\`
    : \`take nothing — no item fits in \${capacity}\`;
  yield done(b, result, \`\${cell2(rows - 1, capacity)} = \${value}\`, 6);
}

export const spec = {
  kind: 'items' as const,
  defaults: {
    kind: 'items' as const,
    items: [
      { weight: 2, value: 3 },
      { weight: 3, value: 4 },
      { weight: 4, value: 5 },
      { weight: 5, value: 8 },
    ],
    capacity: 9,
  },
  recurrence: 'dp[i][c] = max(dp[i-1][c], v_i + dp[i-1][c - w_i])',

  axes: (input: ItemsInput) => ({
    rowHeaders: ['—', ...input.items.map((it, i) => \`#\${i + 1} w\${it.weight} v\${it.value}\`)],
    colHeaders: Array.from({ length: input.capacity + 1 }, (_, c) => String(c)),
    rowTitle: 'items',
    colTitle: 'capacity',
  }),

  dims: (input: ItemsInput) => {
    const rows = input.items.length + 1;
    const cols = input.capacity + 1;
    return { rows, cols, fillable: rows * cols };
  },

  validate: (input: ItemsInput) => validateItems(input, 'capacity'),

  depsOf,
  generator: knapsack,
  naiveCalls: (input: ItemsInput) =>
    naiveItemCalls(
      input.items.map((it) => it.weight),
      input.capacity,
    ),
};

/**
 * Shared with subset-sum, which uses the same editor and the same table shape
 * and differs only in what the second axis is called. Exported from here rather
 * than from \`_utils.ts\` because it is knowledge about the \`items\` input kind,
 * not about DP snapshots.
 */
export function validateItems(input: ItemsInput, capacityWord: string): string | null {
  if (input.items.length === 0) return 'Enter at least one item.';
  if (input.items.some((it) => !Number.isInteger(it.weight) || it.weight < 1)) {
    return 'Item weights must be whole numbers of at least 1.';
  }
  if (input.items.some((it) => !Number.isInteger(it.value) || it.value < 0)) {
    return 'Item values must be whole numbers of 0 or more.';
  }
  if (!Number.isInteger(input.capacity) || input.capacity < 0) {
    return \`The \${capacityWord} must be 0 or more.\`;
  }
  return null;
}
`,av=`import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { DpBranch, DpTableData, ItemsInput } from './types';
import {
  baseCase,
  best,
  board,
  cell2,
  cellOf,
  dep,
  done,
  formula,
  snap,
  walk,
  write,
} from './_utils';
import { validateItems } from './knapsack';
import { naiveItemCalls } from './naiveCount';

/**
 * Subset Sum — \`dp[i][t]\` = 1 if some subset of the first \`i\` items sums to
 * exactly \`t\`, 0 if none does.
 *
 * It shares knapsack's table shape, its editor and its naive-call recurrence,
 * and that is the point of shipping both: side by side they show that the
 * *structure* of a DP is not about what it computes. Swap \`max\` for \`or\` and
 * drop the values, and the identical table answers a decision problem instead
 * of an optimisation one.
 *
 * Booleans are stored as 1/0 rather than as a separate cell type because
 * \`DpStep.table\` is \`(number | null)[][]\` for every algorithm in the category,
 * and a boolean variant would have rippled into the renderer, the hover
 * overlay and the snapshot type for one algorithm's benefit. The row headers
 * and the recurrence text carry the "this is a yes/no" reading instead.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[0][0] = 1; dp[0][t] = 0 for t > 0
 *   4  dp[i][t] = skip OR take
 *   5  traceback
 *   6  done
 */

/** Skip first, for the same tie-break reason knapsack lists it first. */
function branchesOf(input: ItemsInput, row: number, col: number, table: DpTableData): DpBranch[] {
  if (row === 0) return [];

  const item = input.items[row - 1];
  const skip = dep(table, row - 1, col, 'skip');
  const branches: DpBranch[] = [
    { deps: [skip], score: skip.value ?? 0, text: \`\${cell2(row - 1, col)}=\${skip.value ?? 0}\` },
  ];

  if (item.weight <= col) {
    const take = dep(table, row - 1, col - item.weight, 'take');
    const score = take.value ?? 0;
    branches.push({ deps: [take], score, text: \`\${cell2(row - 1, col - item.weight)}=\${score}\` });
  }
  return branches;
}

export function depsOf(input: ItemsInput, row: number, col: number, table: DpTableData): DpDep[] {
  return branchesOf(input, row, col, table).flatMap((b) => b.deps);
}

export function* subsetSum(input: ItemsInput): StepGenerator<DpStep> {
  const { items, capacity: target } = input;
  const rows = items.length + 1;
  const b = board(rows, target + 1);

  for (let t = 0; t <= target; t++) {
    const value = t === 0 ? 1 : 0;
    write(b, 0, t, value);
    const cur = { row: 0, col: t };
    const why = baseCase(cell2(0, t), value, t === 0 ? 'the empty set sums to 0' : 'no items yet');
    yield snap(b, cur, [], null, why, 0);
  }

  for (let i = 1; i < rows; i++) {
    for (let t = 0; t <= target; t++) {
      const branches = branchesOf(input, i, t, b.table);
      const deps = branches.flatMap((x) => x.deps);
      const winner = best(branches, 'max');
      const value = winner === null ? 0 : winner.score;
      write(b, i, t, value);

      const cur = { row: i, col: t };
      // No arrow when the cell is 0: \`chosen\` means "the branch this cell's
      // value came from", and an unreachable cell did not come from anywhere.
      // Pointing at the first branch anyway would draw a confident arrow at a
      // dead end, which is the one thing the provenance arrows must never do.
      const picked = value === 1 && winner !== null ? cellOf(winner.deps[0]) : null;
      const body = branches.map((x) => x.text).join(' or ');
      const why = formula(cell2(i, t), body, value);
      yield snap(b, cur, deps, picked, why, 4);
    }
  }

  const reachable = b.table[rows - 1][target] === 1;
  const chosenItems: number[] = [];
  let row = rows - 1;
  let col = target;

  if (reachable) {
    walk(b, { row, col });
    yield snap(b, null, [], null, \`start at \${cell2(row, col)} = 1\`, 5);

    while (row > 0) {
      const winner = best(branchesOf(input, row, col, b.table), 'max');
      if (winner === null || winner.score !== 1) break;
      const next = winner.deps[0];
      const took = next.label === 'take';
      if (took) chosenItems.push(row);
      const item = items[row - 1];
      const why = took
        ? \`take item #\${row} (w=\${item.weight}) — drop to \${cell2(next.row, next.col)}\`
        : \`skip item #\${row} — \${cell2(next.row, next.col)} is already 1\`;
      row = next.row;
      col = next.col;
      walk(b, { row, col });
      yield snap(b, null, [], null, why, 5);
    }
  }

  chosenItems.reverse();
  const weights = chosenItems.map((i) => items[i - 1].weight);
  const result = reachable
    ? \`{\${weights.join(', ')}} sums to \${target}\`
    : \`no subset of {\${items.map((it) => it.weight).join(', ')}} sums to \${target}\`;
  yield done(b, result, \`\${cell2(rows - 1, target)} = \${reachable ? 1 : 0}\`, 6);
}

export const spec = {
  kind: 'items' as const,
  defaults: {
    kind: 'items' as const,
    items: [
      { weight: 3, value: 0 },
      { weight: 34, value: 0 },
      { weight: 4, value: 0 },
      { weight: 12, value: 0 },
      { weight: 5, value: 0 },
      { weight: 2, value: 0 },
    ],
    capacity: 9,
  },
  recurrence: 'dp[i][t] = dp[i-1][t] OR dp[i-1][t - w_i]',

  axes: (input: ItemsInput) => ({
    rowHeaders: ['—', ...input.items.map((it, i) => \`#\${i + 1} w\${it.weight}\`)],
    colHeaders: Array.from({ length: input.capacity + 1 }, (_, t) => String(t)),
    rowTitle: 'items',
    colTitle: 'target',
  }),

  dims: (input: ItemsInput) => {
    const rows = input.items.length + 1;
    const cols = input.capacity + 1;
    return { rows, cols, fillable: rows * cols };
  },

  validate: (input: ItemsInput) => validateItems(input, 'target'),

  depsOf,
  generator: subsetSum,
  naiveCalls: (input: ItemsInput) =>
    naiveItemCalls(
      input.items.map((it) => it.weight),
      input.capacity,
    ),
};
`,rv=`import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { DpBranch, DpTableData, Strings2Input } from './types';
import {
  baseCase,
  best,
  board,
  cell2,
  cellOf,
  dep,
  done,
  formula,
  opCall,
  snap,
  walk,
  write,
} from './_utils';
import { naiveLcsCalls } from './naiveCount';

/**
 * Longest Common Subsequence — \`dp[i][j]\` = the length of the LCS of the first
 * \`i\` characters of \`a\` and the first \`j\` of \`b\`.
 *
 * The first algorithm here whose cell has a *different shape* of recurrence
 * depending on the data: on a matching pair there is exactly one branch and no
 * decision at all, on a mismatch there are two and a choice. That is visible in
 * the arrows — a diagonal run of single arrows through the matches, forks
 * everywhere else — and it is why LCS and edit distance are worth having
 * side by side: same table, same traversal, and edit distance turns the match
 * case into a *third* branch rather than a shortcut.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[i][0] = dp[0][j] = 0
 *   2  match:    dp[i][j] = 1 + dp[i-1][j-1]
 *   3  mismatch: dp[i][j] = max(dp[i-1][j], dp[i][j-1])
 *   4  traceback
 *   5  done
 */

/**
 * The "drop from a" branch is listed first so \`best\`'s first-wins tie-break
 * resolves an equal-length choice upwards, and the traceback re-deriving the
 * same choice lands on the same cell. Which way ties break changes *which*
 * longest common subsequence is reported when several exist, so it has to be
 * pinned somewhere; pinning it in the branch order pins it for both phases at
 * once.
 */
function branchesOf(
  input: Strings2Input,
  row: number,
  col: number,
  table: DpTableData,
): DpBranch[] {
  if (row === 0 || col === 0) return [];

  if (input.a[row - 1] === input.b[col - 1]) {
    const diag = dep(table, row - 1, col - 1, 'match');
    const score = (diag.value ?? 0) + 1;
    return [{ deps: [diag], score, text: \`1+\${cell2(row - 1, col - 1)}=\${score}\` }];
  }

  const up = dep(table, row - 1, col, 'drop from a');
  const left = dep(table, row, col - 1, 'drop from b');
  return [
    { deps: [up], score: up.value ?? 0, text: \`\${cell2(row - 1, col)}=\${up.value ?? 0}\` },
    { deps: [left], score: left.value ?? 0, text: \`\${cell2(row, col - 1)}=\${left.value ?? 0}\` },
  ];
}

export function depsOf(
  input: Strings2Input,
  row: number,
  col: number,
  table: DpTableData,
): DpDep[] {
  return branchesOf(input, row, col, table).flatMap((b) => b.deps);
}

export function* lcs(input: Strings2Input): StepGenerator<DpStep> {
  const { a, b: bStr } = input;
  const rows = a.length + 1;
  const cols = bStr.length + 1;
  const b = board(rows, cols);

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (i === 0 || j === 0) {
        write(b, i, j, 0);
        const cur = { row: i, col: j };
        const why = baseCase(cell2(i, j), 0, 'one side is empty');
        yield snap(b, cur, [], null, why, 0);
        continue;
      }

      const branches = branchesOf(input, i, j, b.table);
      const deps = branches.flatMap((x) => x.deps);
      const winner = best(branches, 'max');
      const value = winner === null ? 0 : winner.score;
      write(b, i, j, value);
      const cur = { row: i, col: j };
      const picked = winner === null ? null : cellOf(winner.deps[0]);

      // Separate yields per case: the two branches of the recurrence are
      // different pseudocode lines, and the tag has to be a literal integer
      // for \`sourceMap.ts\` to see it at all.
      if (a[i - 1] === bStr[j - 1]) {
        const why = formula(cell2(i, j), branches[0].text, value);
        yield snap(b, cur, deps, picked, why, 2);
      } else {
        const why = formula(cell2(i, j), opCall('max', branches), value);
        yield snap(b, cur, deps, picked, why, 3);
      }
    }
  }

  // Traceback: walk back from the bottom-right corner, collecting a character
  // every time the winning branch was a match.
  const chars: string[] = [];
  let row = rows - 1;
  let col = cols - 1;
  walk(b, { row, col });
  yield snap(b, null, [], null, \`start at \${cell2(row, col)} = \${b.table[row][col]}\`, 4);

  while (row > 0 && col > 0) {
    const winner = best(branchesOf(input, row, col, b.table), 'max');
    if (winner === null) break;
    const next = winner.deps[0];
    const matched = next.label === 'match';
    if (matched) chars.push(a[row - 1]);
    const why = matched
      ? \`'\${a[row - 1]}' matches — take it and step diagonally to \${cell2(next.row, next.col)}\`
      : \`\${next.label} — \${cell2(row, col)} inherits \${cell2(next.row, next.col)}\`;
    row = next.row;
    col = next.col;
    walk(b, { row, col });
    yield snap(b, null, [], null, why, 4);
  }

  chars.reverse();
  const length = b.table[rows - 1][cols - 1] ?? 0;
  const text = chars.join('');
  const result = length === 0 ? 'no common subsequence' : \`"\${text}"  (length \${length})\`;
  yield done(b, result, \`\${cell2(rows - 1, cols - 1)} = \${length}\`, 5);
}

/**
 * Shared with edit distance, which takes the same two strings and the same
 * table shape. The 28-character ceiling is per string: the shared cell budget
 * would allow a 1x899 pair, but a table that long in one dimension is
 * unreadable, and 29x29 = 841 is the largest square that fits under it.
 */
export function validateStrings2(input: Strings2Input): string | null {
  if (input.a.length === 0 || input.b.length === 0)
    return 'Both strings need at least one character.';
  if (input.a.length > 28 || input.b.length > 28)
    return 'Each string may be at most 28 characters.';
  if (/\\s/.test(input.a) || /\\s/.test(input.b)) return 'Whitespace is not allowed.';
  return null;
}

export const spec = {
  kind: 'strings2' as const,
  defaults: { kind: 'strings2' as const, a: 'AGGTAB', b: 'GXTXAYB' },
  recurrence: 'dp[i][j] = match ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1])',

  axes: (input: Strings2Input) => ({
    rowHeaders: ['ε', ...input.a.split('')],
    colHeaders: ['ε', ...input.b.split('')],
    rowTitle: 'a',
    colTitle: 'b',
  }),

  dims: (input: Strings2Input) => {
    const rows = input.a.length + 1;
    const cols = input.b.length + 1;
    return { rows, cols, fillable: rows * cols };
  },

  validate: validateStrings2,

  depsOf,
  generator: lcs,
  naiveCalls: (input: Strings2Input) => naiveLcsCalls(input.a, input.b),
};
`,iv=`import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { DpBranch, DpTableData, Strings2Input } from './types';
import {
  baseCase,
  best,
  board,
  cell2,
  cellOf,
  dep,
  done,
  formula,
  opCall,
  snap,
  walk,
  write,
} from './_utils';
import { validateStrings2 } from './lcs';
import { naiveEditCalls } from './naiveCount';

/**
 * Edit Distance (Levenshtein) — \`dp[i][j]\` = the fewest single-character edits
 * that turn the first \`i\` characters of \`a\` into the first \`j\` of \`b\`.
 *
 * Unlike every other algorithm here, its base row and column are *not* a
 * degenerate case to be filled with zeros and forgotten: \`dp[i][0] = i\` because
 * turning a prefix into the empty string means deleting all of it. Those cells
 * get real dependencies (each base cell reads the one before it) rather than an
 * empty \`deps\` list, which is what lets the traceback keep walking all the way
 * to \`dp[0][0]\` and produce a complete edit script instead of stopping at the
 * table's edge with characters unaccounted for.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[i][0] = i; dp[0][j] = j
 *   2  match:    dp[i][j] = dp[i-1][j-1]
 *   3  mismatch: dp[i][j] = 1 + min(substitute, delete, insert)
 *   4  traceback
 *   5  done
 */

/**
 * Substitute is listed first, then delete, then insert, and \`best\`'s first-wins
 * tie-break turns that order into the reported edit script's personality:
 * where several minimal scripts exist, this one prefers substituting over
 * deleting and deleting over inserting. Any order is correct; this one is
 * pinned so the fill's arrows and the traceback's re-derivation agree.
 */
function branchesOf(
  input: Strings2Input,
  row: number,
  col: number,
  table: DpTableData,
): DpBranch[] {
  if (row === 0 && col === 0) return [];

  // Base row / column: one forced branch each, which is the recurrence rather
  // than a special case — \`dp[i][0]\` really is "delete one more character than
  // dp[i-1][0] needed".
  if (col === 0) {
    const up = dep(table, row - 1, 0, 'delete');
    const score = (up.value ?? 0) + 1;
    return [{ deps: [up], score, text: \`1+\${cell2(row - 1, 0)}=\${score}\` }];
  }
  if (row === 0) {
    const left = dep(table, 0, col - 1, 'insert');
    const score = (left.value ?? 0) + 1;
    return [{ deps: [left], score, text: \`1+\${cell2(0, col - 1)}=\${score}\` }];
  }

  if (input.a[row - 1] === input.b[col - 1]) {
    const diag = dep(table, row - 1, col - 1, 'match');
    const score = diag.value ?? 0;
    return [{ deps: [diag], score, text: \`\${cell2(row - 1, col - 1)}=\${score}\` }];
  }

  const diag = dep(table, row - 1, col - 1, 'substitute');
  const up = dep(table, row - 1, col, 'delete');
  const left = dep(table, row, col - 1, 'insert');
  return [
    {
      deps: [diag],
      score: (diag.value ?? 0) + 1,
      text: \`1+\${cell2(row - 1, col - 1)}=\${(diag.value ?? 0) + 1}\`,
    },
    {
      deps: [up],
      score: (up.value ?? 0) + 1,
      text: \`1+\${cell2(row - 1, col)}=\${(up.value ?? 0) + 1}\`,
    },
    {
      deps: [left],
      score: (left.value ?? 0) + 1,
      text: \`1+\${cell2(row, col - 1)}=\${(left.value ?? 0) + 1}\`,
    },
  ];
}

export function depsOf(
  input: Strings2Input,
  row: number,
  col: number,
  table: DpTableData,
): DpDep[] {
  return branchesOf(input, row, col, table).flatMap((b) => b.deps);
}

/** One traceback hop, rendered the way an edit script reads. */
function opText(label: string, from: string, to: string): string {
  if (label === 'match') return \`keep '\${from}'\`;
  if (label === 'substitute') return \`sub '\${from}'→'\${to}'\`;
  if (label === 'delete') return \`del '\${from}'\`;
  return \`ins '\${to}'\`;
}

export function* editDistance(input: Strings2Input): StepGenerator<DpStep> {
  const { a, b: bStr } = input;
  const rows = a.length + 1;
  const cols = bStr.length + 1;
  const b = board(rows, cols);

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const branches = branchesOf(input, i, j, b.table);
      const deps = branches.flatMap((x) => x.deps);
      const winner = best(branches, 'min');
      const value = winner === null ? 0 : winner.score;
      write(b, i, j, value);
      const cur = { row: i, col: j };
      const picked = winner === null ? null : cellOf(winner.deps[0]);

      if (i === 0 && j === 0) {
        const why = baseCase(cell2(0, 0), 0, 'both prefixes are empty');
        yield snap(b, cur, deps, null, why, 0);
      } else if (i === 0 || j === 0) {
        const word = i === 0 ? 'insertions' : 'deletions';
        const why = formula(cell2(i, j), \`\${branches[0].text}\`, value) + \`  (\${word} only)\`;
        yield snap(b, cur, deps, picked, why, 0);
      } else if (a[i - 1] === bStr[j - 1]) {
        const why = formula(cell2(i, j), branches[0].text, value) + \`  ('\${a[i - 1]}' matches)\`;
        yield snap(b, cur, deps, picked, why, 2);
      } else {
        const why = formula(cell2(i, j), opCall('min', branches), value);
        yield snap(b, cur, deps, picked, why, 3);
      }
    }
  }

  // Traceback runs all the way to dp[0][0], so every character of both strings
  // is accounted for by exactly one operation.
  const script: string[] = [];
  let row = rows - 1;
  let col = cols - 1;
  walk(b, { row, col });
  yield snap(b, null, [], null, \`start at \${cell2(row, col)} = \${b.table[row][col]}\`, 4);

  while (row > 0 || col > 0) {
    const winner = best(branchesOf(input, row, col, b.table), 'min');
    if (winner === null) break;
    const next = winner.deps[0];
    const from = row > 0 ? a[row - 1] : '';
    const to = col > 0 ? bStr[col - 1] : '';
    const op = opText(next.label, from, to);
    script.push(op);
    row = next.row;
    col = next.col;
    walk(b, { row, col });
    yield snap(b, null, [], null, \`\${op} — step to \${cell2(row, col)}\`, 4);
  }

  script.reverse();
  const distance = b.table[rows - 1][cols - 1] ?? 0;
  // Keeps are not edits, so the script shown is the operations that actually
  // cost something; the count beside it is the table's own answer, which is a
  // check that the reconstruction is consistent with the fill.
  const edits = script.filter((op) => !op.startsWith('keep'));
  const result =
    distance === 0 ? 'already identical — 0 edits' : \`\${edits.join(', ')}  (\${distance} edits)\`;
  yield done(b, result, \`\${cell2(rows - 1, cols - 1)} = \${distance}\`, 5);
}

export const spec = {
  kind: 'strings2' as const,
  defaults: { kind: 'strings2' as const, a: 'kitten', b: 'sitting' },
  recurrence: 'dp[i][j] = match ? dp[i-1][j-1] : 1 + min(sub, del, ins)',

  axes: (input: Strings2Input) => ({
    rowHeaders: ['ε', ...input.a.split('')],
    colHeaders: ['ε', ...input.b.split('')],
    rowTitle: 'a',
    colTitle: 'b',
  }),

  dims: (input: Strings2Input) => {
    const rows = input.a.length + 1;
    const cols = input.b.length + 1;
    return { rows, cols, fillable: rows * cols };
  },

  validate: validateStrings2,

  depsOf,
  generator: editDistance,
  naiveCalls: (input: Strings2Input) => naiveEditCalls(input.a, input.b),
};
`,lv=`import type { DpBoard } from './_utils';
import type { DpDep, DpStep, StepGenerator } from '@/types';
import type { ChainInput, DpBranch, DpTableData } from './types';
import {
  baseCase,
  best,
  board,
  cell2,
  cellOf,
  dep,
  done,
  formula,
  opCall,
  snap,
  walk,
  write,
} from './_utils';
import { naiveChainCalls } from './naiveCount';

/**
 * Matrix Chain Multiplication — \`dp[i][j]\` = the fewest scalar multiplications
 * needed to compute the product \`A_i ... A_j\`.
 *
 * This one is in the set specifically because it does *not* fill row by row.
 * A cell depends on shorter sub-chains, which lie along the diagonals below and
 * to the left of it, so the fill order is by chain length: the main diagonal
 * first, then the one above it, and so on to the single cell in the top-right
 * corner. Flattening it to a row-major sweep would read cells that have not
 * been computed yet, and the animation would show a table filling in an order
 * that could not possibly be correct — which is exactly the misconception
 * ("DP means nested for-loops top to bottom") this algorithm exists to break.
 *
 * It is also the only algorithm here whose traceback is a *tree* rather than a
 * path: the optimal split at (i, j) creates two independent sub-problems, both
 * of which must be decoded to write the parenthesisation. The path therefore
 * grows by a pre-order descent rather than by walking backwards.
 *
 * Pseudocode lines this generator tags (see \`pseudocode.ts\`):
 *   0  dp[i][i] = 0
 *   2  dp[i][j] = min over k of dp[i][k] + dp[k+1][j] + d[i]*d[k+1]*d[j+1]
 *   4  traceback
 *   5  done
 */

/**
 * One branch per split point k. Each reads TWO cells — the left sub-chain and
 * the right one — which is why \`DpBranch.deps\` is a list rather than a single
 * dep. \`deps[0]\` (the left half, \`dp[i][k]\`) is the branch's representative and
 * becomes \`DpStep.chosen\`; the right half is still drawn as a dependency arrow
 * but not as the emphasised one. That is an acknowledged compromise of the
 * single-cell \`DpStep.chosen\` field, and the \`explain\` text names k explicitly
 * so the split is unambiguous even where the arrows under-state it.
 *
 * Branch text is deliberately terse (\`k=2:8000\`): a 30-matrix chain gives the
 * corner cell 29 branches, and spelling each one out as
 * \`dp[0][2]=4500+dp[3][7]=1200+40*20*10\` would produce a 900-character explain
 * string that no inspector panel can usefully render.
 */
function branchesOf(input: ChainInput, row: number, col: number, table: DpTableData): DpBranch[] {
  if (row >= col) return [];

  const d = input.dims;
  const branches: DpBranch[] = [];
  for (let k = row; k < col; k++) {
    const left = dep(table, row, k, \`split at k=\${k}\`);
    const right = dep(table, k + 1, col, \`split at k=\${k}\`);
    const cost = d[row] * d[k + 1] * d[col + 1];
    const score = (left.value ?? 0) + (right.value ?? 0) + cost;
    branches.push({ deps: [left, right], score, text: \`k=\${k}:\${score}\` });
  }
  return branches;
}

export function depsOf(input: ChainInput, row: number, col: number, table: DpTableData): DpDep[] {
  return branchesOf(input, row, col, table).flatMap((b) => b.deps);
}

/**
 * Pre-order descent through the optimal splits, yielding one step per
 * sub-problem visited and returning that sub-chain's parenthesisation.
 *
 * Written as a recursive generator (\`yield*\` forwards the inner steps and hands
 * back its return value) rather than an explicit stack, because the shape being
 * decoded genuinely is a binary tree and an explicit stack would obscure that
 * for no gain — the depth is bounded by the number of matrices.
 */
function* descend(
  input: ChainInput,
  b: DpBoard,
  row: number,
  col: number,
): Generator<DpStep, string, undefined> {
  walk(b, { row, col });

  if (row === col) {
    const name = \`A\${row + 1}\`;
    yield snap(b, null, [], null, \`\${name} on its own costs nothing\`, 4);
    return name;
  }

  const winner = best(branchesOf(input, row, col, b.table), 'min');
  if (winner === null) return \`A\${row + 1}..A\${col + 1}\`;

  const k = winner.deps[0].col;
  const why = \`split A\${row + 1}..A\${col + 1} after A\${k + 1} — cost \${winner.score}\`;
  yield snap(b, null, [], null, why, 4);

  const left = yield* descend(input, b, row, k);
  const right = yield* descend(input, b, k + 1, col);
  return \`(\${left}\${right})\`;
}

export function* matrixChain(input: ChainInput): StepGenerator<DpStep> {
  const d = input.dims;
  const n = d.length - 1;
  const b = board(n, n);

  for (let i = 0; i < n; i++) {
    write(b, i, i, 0);
    const cur = { row: i, col: i };
    const why = baseCase(cell2(i, i), 0, \`A\${i + 1} alone needs no multiplication\`);
    yield snap(b, cur, [], null, why, 0);
  }

  // Diagonal fill: chains of length 2 first, then 3, ... See the header — this
  // ordering is the whole reason the algorithm is in the set.
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1;
      const branches = branchesOf(input, i, j, b.table);
      const deps = branches.flatMap((x) => x.deps);
      const winner = best(branches, 'min');
      const value = winner === null ? 0 : winner.score;
      write(b, i, j, value);

      const cur = { row: i, col: j };
      const picked = winner === null ? null : cellOf(winner.deps[0]);
      const why = formula(cell2(i, j), opCall('min', branches), value);
      yield snap(b, cur, deps, picked, why, 2);
    }
  }

  const parens = yield* descend(input, b, 0, n - 1);
  const total = b.table[0][n - 1] ?? 0;
  const result = \`\${parens} — \${total.toLocaleString()} scalar multiplications\`;
  yield done(b, result, \`\${cell2(0, n - 1)} = \${total}\`, 5);
}

export const spec = {
  kind: 'chain' as const,
  defaults: { kind: 'chain' as const, dims: [40, 20, 30, 10, 30] },
  recurrence: 'dp[i][j] = min over k of dp[i][k] + dp[k+1][j] + d[i]*d[k+1]*d[j+1]',

  axes: (input: ChainInput) => {
    const n = Math.max(0, input.dims.length - 1);
    const labels = Array.from({ length: n }, (_, i) => \`A\${i + 1}\`);
    return { rowHeaders: labels, colHeaders: labels, rowTitle: 'i', colTitle: 'j' };
  },

  dims: (input: ChainInput) => {
    const n = Math.max(0, input.dims.length - 1);
    // Only the upper triangle including the diagonal is ever written; see
    // DpDims.fillable for why the distinction is carried rather than inferred.
    return { rows: n, cols: n, fillable: (n * (n + 1)) / 2 };
  },

  validate: (input: ChainInput) => {
    if (input.dims.length < 2) return 'Enter at least two dimensions (one matrix).';
    if (input.dims.some((v) => !Number.isInteger(v) || v < 1)) {
      return 'Dimensions must be whole numbers of at least 1.';
    }
    if (input.dims.length > 31) return 'Enter at most 31 dimensions (30 matrices).';
    return null;
  },

  depsOf,
  generator: matrixChain,
  naiveCalls: (input: ChainInput) => naiveChainCalls(Math.max(0, input.dims.length - 1)),
};
`,sd={fib:{file:"fib.ts",text:tv},"coin-change":{file:"coinChange.ts",text:nv},lis:{file:"lis.ts",text:sv},knapsack:{file:"knapsack.ts",text:ov},"subset-sum":{file:"subsetSum.ts",text:av},lcs:{file:"lcs.ts",text:rv},"edit-distance":{file:"editDistance.ts",text:iv},"matrix-chain":{file:"matrixChain.ts",text:lv}},cv=Sa(sd),Ml="fib";function Js(e){switch(e.kind){case"scalar":return`scalar:${e.n}`;case"coins":return`coins:${e.coins.join(",")}:${e.amount}`;case"sequence":return`sequence:${e.values.join(",")}`;case"items":return`items:${e.items.map(t=>`${t.weight}/${t.value}`).join(",")}:${e.capacity}`;case"strings2":return`strings2:${e.a}:${e.b}`;case"chain":return`chain:${e.dims.join(",")}`}}const Il="ABCDEF";function jl(e,t,n){const s=e.int(t,n);return Array.from({length:s},()=>Il[e.int(0,Il.length-1)]).join("")}function uv(e,t){switch(e){case"scalar":return{kind:"scalar",n:t.int(10,22)};case"coins":{const n=[];let s=1;for(let o=0;o<3;o++)n.push(s),s+=t.int(1,4);return{kind:"coins",coins:n,amount:t.int(9,18)}}case"sequence":return{kind:"sequence",values:Array.from({length:t.int(7,10)},()=>t.int(1,30))};case"items":{const n=t.int(3,6);return{kind:"items",items:Array.from({length:n},()=>({weight:t.int(1,7),value:t.int(1,12)})),capacity:t.int(7,14)}}case"strings2":return{kind:"strings2",a:jl(t,5,7),b:jl(t,5,7)};case"chain":return{kind:"chain",dims:Array.from({length:t.int(4,6)},()=>t.int(1,8)*5)}}}function dv(e,t){return Array.from({length:e},()=>new Array(t).fill(null))}function hv(e={}){const{audio:t=!0}=e,n=xo(),s=L(Ml),o=L(Bt[Ml].defaults),a=L(60),r=L(He()),i=L([]),l=Pe({cursor:null,deps:[],chosen:null,path:[],explain:null,result:null,cellsFilled:0}),c=L(null),u=S(()=>Bt[s.value]),d=S(()=>Ou(u.value,o.value)),h=S(()=>d.value.axes),p=S(()=>d.value.dims),g=S(()=>d.value.recurrence),b=S(()=>d.value.naiveCalls),w=S(()=>Qo(u.value,o.value)),v=S(()=>w.value===null),x=S(()=>{var ue;const R=c.value;if(R===null)return[];const{rows:Z,cols:he}=p.value,K=i.value;return K.length!==Z||(((ue=K[0])==null?void 0:ue.length)??0)!==he?[]:R.row<0||R.row>=Z||R.col<0||R.col>=he?[]:d.value.depsOf(R.row,R.col,K)}),$=S(()=>({cellsFilled:l.cellsFilled,fillable:p.value.fillable,rows:p.value.rows,cols:p.value.cols,naiveCalls:b.value,speedup:p.value.fillable>0?b.value/p.value.fillable:0}));function E(){i.value=dv(p.value.rows,p.value.cols),l.cursor=null,l.deps=[],l.chosen=null,l.path=[],l.explain=null,l.result=null,l.cellsFilled=0}const D=un({speed:a,createGenerator:()=>(E(),v.value?d.value.generator():null),applyStep:R=>{i.value=R.table,l.cursor=R.cursor,l.deps=R.deps,l.chosen=R.chosen,l.path=R.path,l.explain=R.explain,l.result=R.result,l.cellsFilled=R.cellsFilled},clearStep:E,onAdvance:t?R=>{var Z;return n.play(((Z=To[s.value])==null?void 0:Z.call(To,R))??cn)}:void 0,maxSteps:Fm});function X(R){D.canEdit.value&&(o.value=R,D.reset())}function le(){X(uv(u.value.kind,Ue(r.value)))}function z(){r.value=He(),le()}function B(R){c.value=R}Ae(s,R=>{Bt[R].kind!==o.value.kind&&(o.value=Bt[R].defaults),D.reset()});const P=S(()=>{var R;return((R=D.current.value)==null?void 0:R.line)??null}),I=S(()=>ev[s.value]),re=S(()=>sd[s.value]),V=S(()=>{var Z;const R=(Z=D.current.value)==null?void 0:Z.line;return R===void 0?[]:cv(s.value).get(R)??[]}),ne=S(()=>s.value in To);return Pt(iy({algoKey:s,input:o,speed:a,seed:r})),E(),{algoKey:s,input:o,speed:a,seed:r,currentAlgo:u,axes:h,dims:p,recurrence:g,naiveCalls:b,inputError:w,canRun:v,table:i,view:l,hoverCell:c,hoverDeps:x,stats:$,activeLine:P,pseudocodeLines:I,sourceCode:re,activeSourceLines:V,hasSoundCues:ne,status:D.status,isRunning:D.isRunning,isPaused:D.isPaused,isDone:D.isDone,canEdit:D.canEdit,delayMs:D.delayMs,elapsedMs:D.elapsedMs,stepCount:D.stepCount,cursor:D.cursor,bufferedCount:D.bufferedCount,fullyBuffered:D.fullyBuffered,truncated:D.truncated,current:D.current,canStepBack:D.canStepBack,canStepForward:D.canStepForward,setInput:X,randomizeInput:le,randomizeSeed:z,setHoverCell:B,run:D.run,pause:D.pause,reset:D.reset,stepForward:D.stepForward,stepBack:D.stepBack,seek:D.seek,skipToEnd:D.skipToEnd}}const pv=`import type { DsuOp, DsuStep } from '@/types';
import { DisjointSet } from './disjointSet';
import { dsuSnap as snap, dsuDone as done, NO_WALK } from './_utils';

/**
 * Union-Find as a standalone visualization: run a user-composed *script* of
 * operations (\`union 3 4\`, \`find 7\`, ...) one observable step at a time.
 *
 * WHY A SCRIPT, AND NOT A COMMAND BUTTON. The two neighbouring data-structure
 * views — \`useBST\` and \`useHeap\` — take the other approach: each user command
 * animates once, immediately, through a small bespoke driver. That is the
 * right shape there, because a BST insert is a single self-contained gesture
 * with an obvious beginning and end. It is the wrong shape here, and the
 * reason is that the interesting property of a disjoint set is not what one
 * operation does — it is what a *sequence* of operations does to the tree
 * height. "Union by rank keeps the forest shallow" and "path compression
 * flattens what the unions built" are both claims about history, and you
 * cannot see either of them if each command replaces the last.
 *
 * Composing the script first and then pressing Run makes the whole history one
 * generator, which buys, for free and with no code:
 *
 *   - scrubbing and stepping *backwards* through the run (useStepPlayer keeps
 *     the snapshot tape; a command-at-a-time driver has nothing to rewind to),
 *   - a URL that reproduces the exact run rather than "whatever you clicked",
 *   - the same playback controls, speed slider and code panel every other
 *     continuous category already has.
 *
 * The cost is one extra interaction — you compose, then you run — and that is
 * a deliberate trade, not an oversight. This is a departure from the BST/Heap
 * pattern next door and it should stay one.
 *
 * The walk to the root is animated node by node before the compression is
 * applied, because those two states of the parent array *are* the lesson; see
 * the header of \`disjointSet.ts\` for why \`find\` is decomposed to allow it.
 *
 * Time: O(m · α(n)) for m operations. Space: O(n).
 */
export function* dsuScript(
  nodeCount: number,
  ops: readonly DsuOp[],
): Generator<DsuStep, void, undefined> {
  const n = Math.max(0, Math.floor(nodeCount));
  const dsu = new DisjointSet(n);

  // Out-of-range operations are dropped rather than clamped. Clamping would
  // silently rewrite \`union 9 12\` into \`union 9 7\` on a 8-node forest and then
  // animate a merge the user never asked for, which is worse than doing
  // nothing; the count is surfaced in the opening explain so the drop is not
  // silent either. \`DsuOpBuilder.vue\` rejects them at entry, so in the app this
  // only fires for a hand-edited URL.
  const inRange = (i: number | undefined) => i !== undefined && i >= 0 && i < n;
  const runnable = ops.filter((op) =>
    op.kind === 'union' ? inRange(op.a) && inRange(op.b) : inRange(op.a),
  );
  const dropped = ops.length - runnable.length;

  const skipped = dropped > 0 ? \` (\${dropped} operation(s) skipped: node out of range)\` : '';
  const intro = \`\${n} singleton sets — every node is its own parent, every rank 0\${skipped}.\`;
  yield snap(dsu, null, null, intro, NO_WALK, NO_WALK, 0);

  /**
   * One find, animated: a step per node on the way up, then a step for the
   * re-hang. Yields from a helper generator via \`yield*\` so both \`find\` and
   * the two finds inside a \`union\` share exactly one implementation — the
   * alternative, inlining the walk three times, is how the union path ends up
   * quietly animating differently from the standalone one.
   */
  function* animateFind(op: DsuOp, x: number): Generator<DsuStep, number, undefined> {
    const path = dsu.pathTo(x);

    const opening = \`find(\${x}): walking up from \${x} to its root.\`;
    yield snap(dsu, op, x, opening, [x], NO_WALK, 1);

    // Prefixes of the walk, so \`findPath\` grows one pointer at a time and the
    // forest highlights exactly how far up the walk has got.
    for (let i = 1; i < path.length; i++) {
      const node = path[i];
      const walked = path.slice(0, i + 1);
      const atRoot = i === path.length - 1;
      const why = atRoot
        ? \`\${node} is its own parent — that is the root of \${x}'s set.\`
        : \`parent[\${path[i - 1]}] = \${node}, still not a root — keep walking.\`;
      yield snap(dsu, op, node, why, walked, NO_WALK, 2);
    }

    const root = path[path.length - 1];
    const compressed = dsu.completeFind(path);

    const flattened =
      compressed.length === 0
        ? \`Nothing to compress: \${x} already pointed straight at root \${root}.\`
        : \`Path compression: \${compressed.join(', ')} now point straight at root \${root}.\`;
    yield snap(dsu, op, root, flattened, path, compressed, 3);

    return root;
  }

  for (const op of runnable) {
    if (op.kind === 'find') {
      yield* animateFind(op, op.a);
      continue;
    }

    const a = op.a;
    const b = op.b as number; // \`runnable\` already rejected a union without \`b\`.

    const opening = \`union(\${a}, \${b}): find both roots first.\`;
    yield snap(dsu, op, a, opening, NO_WALK, NO_WALK, 4);

    const rootA = yield* animateFind(op, a);
    const rootB = yield* animateFind(op, b);

    const found = \`Roots are \${rootA} and \${rootB}.\`;
    yield snap(dsu, op, rootB, found, NO_WALK, NO_WALK, 5);

    if (rootA === rootB) {
      const same = \`\${a} and \${b} are already in the same set — union does nothing.\`;
      yield snap(dsu, op, rootA, same, NO_WALK, NO_WALK, 6);
      continue;
    }

    // Read the ranks before linking: \`link\` may bump the survivor's, and the
    // explain string is describing the decision, not its aftermath.
    const rankA = dsu.rankOf(rootA);
    const rankB = dsu.rankOf(rootB);
    const tied = rankA === rankB;
    dsu.link(rootA, rootB);

    const winner = rankA >= rankB ? rootA : rootB;
    const loser = winner === rootA ? rootB : rootA;
    const merged = \`rank[\${rootA}]=\${rankA}, rank[\${rootB}]=\${rankB} — hang \${loser} under \${winner}.\`;
    yield snap(dsu, op, winner, merged, NO_WALK, NO_WALK, 7);

    if (tied) {
      const bumped = \`Ranks were equal, so rank[\${winner}] goes up to \${rankA + 1}.\`;
      yield snap(dsu, op, winner, bumped, NO_WALK, NO_WALK, 8);
    }
  }

  const sets = dsu.components === 1 ? '1 set' : \`\${dsu.components} sets\`;
  const closing = \`Script finished: \${sets} remain, deepest tree is \${dsu.maxDepth()} level(s).\`;
  yield done(dsu, closing, 9);
}
`,fv=`import type { GraphModel, MstStep } from '@/types';
import { DisjointSet } from './disjointSet';
import {
  byWeightThenId,
  createMstRun,
  describeEdge,
  edgeWeight,
  indexNodes,
  mstSnap as snap,
  mstDone as done,
  nodeLabels,
  NO_WALK,
  terminalExplain,
} from './_utils';

/**
 * Kruskal's algorithm — sort every edge by weight, then walk that list once,
 * accepting an edge whenever its two endpoints are still in different
 * components and rejecting it when they are not.
 *
 * This is the algorithm the whole category exists for. The greedy rule is
 * trivial to state and completely useless without an answer to "are these two
 * nodes already connected?", asked once per edge, on a structure that is
 * changing underneath the question. A disjoint set answers it in effectively
 * constant time; the obvious alternatives are all dramatically worse — a BFS
 * per edge is O(V·E), and maintaining an explicit component-id array means
 * relabelling half the nodes on every merge. So the visualization deliberately
 * renders the forest *alongside* the graph rather than only the finished tree:
 * watching two DSU trees merge at the instant an edge turns green is the point
 * being made, not a decoration on it.
 *
 * DISCONNECTED GRAPHS. Nothing here assumes the graph is connected, and the
 * loop is not allowed to pretend otherwise. When it isn't, the result is a
 * spanning *forest*: fewer than V-1 edges are accepted, \`components\` never
 * reaches 1, and the terminal snapshot says so in as many words (see
 * \`terminalExplain\`). \`generateGraph\` always lays a ring first so the app's own
 * graphs are connected, which is exactly why this case needs a test rather
 * than a demo — it would otherwise never be exercised until someone pasted in
 * their own graph.
 *
 * Time: O(E log E) — dominated by the sort, since the E find/union operations
 * are O(E · α(V)). Space: O(V + E).
 */
export function* kruskal(graph: GraphModel): Generator<MstStep, void, undefined> {
  const nodes = graph.nodes;
  const n = nodes.length;
  const slot = indexNodes(nodes);
  const labels = nodeLabels(nodes);

  const dsu = new DisjointSet(n);
  const run = createMstRun(dsu);

  // Copy before sorting: \`graph.edges\` belongs to the caller and is rendered
  // by the canvas in its own order, so sorting it in place would visibly
  // reshuffle the diagram the moment a run started.
  const ordered = [...graph.edges].sort(byWeightThenId);
  run.queue = ordered.map((edge) => edge.id);

  const sorted = \`Sorted \${ordered.length} edges by weight, lightest first.\`;
  yield snap(run, sorted, NO_WALK, 0);

  const singletons = \`\${n} singleton components — no node is connected to any other yet.\`;
  yield snap(run, singletons, NO_WALK, 1);

  for (let i = 0; i < ordered.length; i++) {
    const edge = ordered[i];
    const u = slot.get(edge.from);
    const v = slot.get(edge.to);
    // An edge naming a node the model does not contain is malformed input, not
    // a case to interpret; skipping it keeps the run going rather than
    // throwing inside a generator the player has already started.
    if (u === undefined || v === undefined) continue;

    const weight = edgeWeight(edge);
    run.considering = edge.id;
    run.queue = ordered.slice(i + 1).map((rest) => rest.id);

    // The two walks are captured *before* either find compresses anything, so
    // the forest panel highlights the pointers as they stood when this edge
    // came up — the same "walk first, flatten after" ordering the standalone
    // DSU view animates explicitly.
    const walk = [...dsu.pathTo(u), ...dsu.pathTo(v)];
    const looking = \`Considering \${describeEdge(labels, u, v)} (weight \${weight}) — same set?\`;
    yield snap(run, looking, walk, 2);

    const rootU = dsu.find(u);
    const rootV = dsu.find(v);

    if (rootU === rootV) {
      run.rejectedEdges.push(edge.id);
      const why = \`Both ends are in set \${rootU} already — this edge would close a cycle. Reject.\`;
      yield snap(run, why, walk, 3);
    } else {
      dsu.link(rootU, rootV);
      run.acceptedEdges.push(edge.id);
      run.totalWeight += weight;
      const why = \`Sets \${rootU} and \${rootV} were separate — accept, and merge them. Total \${run.totalWeight}.\`;
      yield snap(run, why, walk, 4);
    }

    // A spanning tree of a connected graph has exactly V-1 edges, so once that
    // many are accepted every remaining edge is guaranteed to be rejected.
    // Stopping is an optimisation, not a shortcut in the result.
    if (run.acceptedEdges.length === n - 1) {
      run.considering = null;
      run.queue = [];
      const early = \`\${n - 1} edges accepted — every node is connected, so the rest cannot help.\`;
      yield snap(run, early, NO_WALK, 5);
      break;
    }
  }

  run.considering = null;
  run.queue = [];
  yield done(run, terminalExplain(run, n, 'Kruskal'), 6);
}
`,mv=`import type { GraphEdge, GraphModel, MstStep } from '@/types';
import { DisjointSet } from './disjointSet';
import {
  byWeightThenId,
  createMstRun,
  describeEdge,
  edgeWeight,
  indexNodes,
  mstSnap as snap,
  mstDone as done,
  nodeLabels,
  NO_WALK,
  otherEnd,
  terminalExplain,
} from './_utils';

/**
 * Prim's algorithm — grow one tree outward from a root, repeatedly taking the
 * cheapest edge that crosses from the tree to a node outside it.
 *
 * WHAT \`MstStep.forest\` MEANS HERE, AND WHY IT IS NOT A LIE. \`MstStep\` carries
 * a \`DsuSnapshot\` because Kruskal is *driven* by a disjoint set. Prim is not:
 * it decides with an in-tree flag and a candidate list, and it would be
 * perfectly correct with no disjoint set anywhere. So the field could have
 * been made optional, or filled with a fake.
 *
 * It is neither. This generator keeps a real \`DisjointSet\` and calls a real
 * \`link\` on it every single time it accepts an edge — the same structure, the
 * same operation, maintained honestly. That is well-defined because Prim only
 * ever accepts an edge whose far endpoint is outside the tree, so every one of
 * those unions genuinely merges two different sets. The resulting forest is
 * therefore exactly true: the grown tree is one set, every not-yet-reached
 * node is still a singleton, and \`components\` counts down to 1 precisely when
 * (and only when) the graph turns out to be connected — the same meaning the
 * number has under Kruskal.
 *
 * The honest caveat, and the reason this comment exists: the counters describe
 * work Prim *does*, not work Prim *needs*. \`unions\` is the accepted-edge count
 * and is real. \`finds\` and \`compressions\` are non-zero only because \`link\` is
 * reached through the set's own \`find\`, which Prim would not otherwise perform
 * — they measure the bookkeeping, not a decision. That is why Kruskal's find
 * count is the interesting one and Prim's is not, and the stats panel should
 * be read with that in mind. Filling the field with zeros or with a fabricated
 * "one big set" array would have been the lie; running the structure for real
 * and being clear about which numbers carry meaning is not.
 *
 * The frontier is kept as a plain candidate array with a linear scan for the
 * minimum, rather than a binary heap. A heap would take this from O(V·E) to
 * O(E log V), and it is the wrong trade here twice over: the candidate list is
 * exactly what the edge panel draws, so it wants to be an inspectable list of
 * crossing edges rather than an array-encoded heap whose order means nothing
 * on screen; and the node counts this view generates (single digits to low
 * tens) make the difference unmeasurable. Swap in a heap the day this runs on
 * a graph large enough to notice — not before.
 *
 * "Lazy" deletion, also on purpose: an edge whose far endpoint joins the tree
 * by some other route is not removed eagerly, it is left in the list and
 * *rejected* when it comes up. That gives rejection the same visible meaning
 * it has in Kruskal — "this edge would close a cycle" — instead of having
 * edges silently vanish.
 *
 * DISCONNECTED GRAPHS. When the candidate list empties with nodes still
 * unreached, the tree cannot grow any further, so the run restarts from the
 * lowest-numbered unreached node and keeps going. The result is a spanning
 * forest, \`components\` settles above 1, and the terminal snapshot says so —
 * identical handling and identical wording to Kruskal, which is what makes
 * "Kruskal's total weight equals Prim's" hold on disconnected inputs too.
 *
 * Time: O(V · E) as written. Space: O(V + E).
 */
export function* prim(graph: GraphModel, rootId?: number): Generator<MstStep, void, undefined> {
  const nodes = graph.nodes;
  const n = nodes.length;
  const slot = indexNodes(nodes);
  const labels = nodeLabels(nodes);

  const dsu = new DisjointSet(n);
  const run = createMstRun(dsu);

  if (n === 0) {
    yield done(run, terminalExplain(run, n, 'Prim'), 6);
    return;
  }

  // Incident edges per DSU slot, carrying the edge object itself (weight and
  // id included) — \`graph.adjacency\` only holds neighbour ids, which is not
  // enough to decide anything or to name an edge in a snapshot.
  const incident: GraphEdge[][] = Array.from({ length: n }, () => []);
  const ends = new Map<string, [number, number]>();
  for (const edge of graph.edges) {
    const u = slot.get(edge.from);
    const v = slot.get(edge.to);
    if (u === undefined || v === undefined || u === v) continue;
    incident[u].push(edge);
    incident[v].push(edge);
    ends.set(edge.id, [u, v]);
  }

  const inTree = new Array<boolean>(n).fill(false);
  const candidates: GraphEdge[] = [];

  /** Bring \`i\` into the tree and offer every edge that now leaves it. */
  function join(i: number) {
    inTree[i] = true;
    for (const edge of incident[i]) {
      const [u, v] = ends.get(edge.id)!;
      if (!inTree[otherEnd(u, v, i)]) candidates.push(edge);
    }
  }

  /** Candidate ids in weight order — display only; the scan below finds its own min. */
  function queueIds(): string[] {
    return [...candidates].sort(byWeightThenId).map((edge) => edge.id);
  }

  const startSlot = rootId !== undefined && slot.has(rootId) ? slot.get(rootId)! : 0;
  join(startSlot);
  run.queue = queueIds();

  const opening = \`Starting from \${labels[startSlot] ?? startSlot}; the tree is that node alone.\`;
  yield snap(run, opening, NO_WALK, 0);

  const offered = \`\${candidates.length} edge(s) leave the tree — these are the candidates.\`;
  yield snap(run, offered, NO_WALK, 1);

  while (true) {
    if (candidates.length === 0) {
      const unreached = inTree.indexOf(false);
      if (unreached === -1) break;

      // No edge crosses the cut but nodes remain: this component is finished
      // and the rest of the graph is unreachable from it.
      run.considering = null;
      const stranded = \`No candidate crosses the cut, but \${labels[unreached] ?? unreached} is still unreached — that component is done. Restarting there.\`;
      yield snap(run, stranded, NO_WALK, 5);

      join(unreached);
      run.queue = queueIds();
      continue;
    }

    // Lightest candidate, breaking ties by edge id so the run is deterministic.
    let pick = 0;
    for (let k = 1; k < candidates.length; k++) {
      if (byWeightThenId(candidates[k], candidates[pick]) < 0) pick = k;
    }
    const edge = candidates[pick];
    candidates.splice(pick, 1);

    const [u, v] = ends.get(edge.id)!;
    const weight = edgeWeight(edge);
    run.considering = edge.id;
    run.queue = queueIds();

    const looking = \`Lightest candidate is \${describeEdge(labels, u, v)} (weight \${weight}).\`;
    yield snap(run, looking, NO_WALK, 2);

    // \`considering\` deliberately stays set through the decision step, exactly
    // as it does in Kruskal: the edge being painted green or red is the same
    // edge that was just under the cursor, and clearing it first would drop
    // the highlight a frame before the verdict is shown.
    const far = inTree[u] ? v : u;
    if (inTree[u] && inTree[v]) {
      run.rejectedEdges.push(edge.id);
      const why = \`Both ends joined the tree by other routes — it no longer crosses the cut, so taking it would close a cycle. Reject.\`;
      yield snap(run, why, NO_WALK, 3);
      continue;
    }

    dsu.link(dsu.find(u), dsu.find(v));
    run.acceptedEdges.push(edge.id);
    run.totalWeight += weight;
    join(far);
    run.queue = queueIds();

    const why = \`Accept: \${labels[far] ?? far} joins the tree and offers its own edges. Total \${run.totalWeight}.\`;
    yield snap(run, why, NO_WALK, 4);
  }

  run.considering = null;
  run.queue = [];
  yield done(run, terminalExplain(run, n, 'Prim'), 6);
}
`,od={dsu:{file:"dsuOps.ts",text:pv},kruskal:{file:"kruskal.ts",text:fv},prim:{file:"prim.ts",text:mv}},gv=Sa(od),bv={dsu:["parent[i] = i, rank[i] = 0        // n singleton sets","find(x):","  walk parent pointers up to the root","  re-hang every node walked onto the root   // path compression","union(a, b):","  ra = find(a); rb = find(b)","  if ra == rb: already one set — nothing to do","  hang the lower-rank root under the higher   // union by rank","  on a tie, the surviving root’s rank goes up by 1","done — every operation in the script has run"],kruskal:["sort every edge by weight, lightest first","parent[i] = i        // every node starts as its own component","for each edge (u, v) in that order","  if find(u) == find(v): reject — u and v are already connected","  else accept (u, v) and union(u, v)","  stop early once V - 1 edges have been accepted","done — spanning tree, or a spanning forest if the graph was disconnected"],prim:["pick a start node; the tree holds just that node","offer every edge leaving the tree as a candidate","take the lightest candidate","  if both its ends are already in the tree, drop it   // it would close a cycle","  otherwise accept it: its far end joins the tree and offers its own edges","no candidate left but nodes remain — restart from an unreached node","done — spanning tree, or a spanning forest if the graph was disconnected"]},Rl=e=>{if(e.kind!=="mst")return cn;const t=e.consideringEdge;return t===null?cn:e.acceptedEdges.includes(t)?["hit"]:e.rejectedEdges.includes(t)?["miss"]:["compare"]},vv=7,yv=6,wv=2,xv=e=>e.kind!=="dsu"?cn:e.line===vv?["hit"]:e.line===yv?["miss"]:e.line===wv?["compare"]:cn,Mo={dsu:xv,kruskal:Rl,prim:Rl},Dl=400,kv=.42,$v=.35,Sv=20;function ad(e=10,t=Ue(He()),n){const s=Math.max(1,Math.floor(e)),o=Dl/2,a=Dl*kv,r=(n==null?void 0:n.weighted)??!1,i=(n==null?void 0:n.maxWeight)??Sv,l=Array.from({length:s},(g,b)=>{const w=2*Math.PI*b/s-Math.PI/2;return{id:b,label:`N${b}`,x:o+a*Math.cos(w),y:o+a*Math.sin(w)}}),c=new Set,u=[];function d(g,b){if(g===b)return;const w=g<b?`${g}-${b}`:`${b}-${g}`;if(c.has(w))return;c.add(w);const v=r?t.int(1,i):void 0;u.push(v===void 0?{id:w,from:g,to:b}:{id:w,from:g,to:b,weight:v})}for(let g=0;g<s;g++)d(g,(g+1)%s);const h=s>2?Math.max(1,Math.round(s*$v)):0;for(let g=0;g<h;g++){const b=t.int(0,s-1),w=t.int(0,s-1);d(b,w)}const p=new Map(l.map(g=>[g.id,[]]));for(const g of u)p.get(g.from).push(g.to),p.get(g.to).push(g.from);return{nodes:l,edges:u,adjacency:p}}const qa=8,rd=3,id=14,_v=20;function Ll(e){return{parent:Array.from({length:e},(t,n)=>n),rank:new Array(e).fill(0),setSize:new Array(e).fill(1),findPath:[],compressed:[],finds:0,unions:0,compressions:0,maxDepth:0}}function Ir(e,t){const n=Ue(t),s=Math.max(2,e),o=[];for(let a=0;a<Math.min(6,s-1);a++)o.push({kind:"union",a:n.int(0,s-1),b:n.int(0,s-1)});for(let a=0;a<3;a++)o.push({kind:"find",a:n.int(0,s-1)});return o}function Ev(e={}){const{audio:t=!0}=e,n=xo(),s=L("kruskal"),o=L(qa),a=L(60),r=L(He()),i=L([]),l=L(null),c=L({nodes:[],edges:[],adjacency:new Map}),u=L(Ll(qa)),d=Pe({consideringEdge:null,acceptedEdges:[],rejectedEdges:[],queue:[],totalWeight:0,components:qa}),h=L(null),p=L(null),g=L(null),b=S(()=>yo[s.value]),w=S(()=>b.value.mode==="dsu"),v=S(()=>[...c.value.edges].sort((Y,be)=>{const Oe=(Y.weight??1)-(be.weight??1);return Oe!==0?Oe:Y.id.localeCompare(be.id)}));function x(Y,be){let Oe=be;for(let qe=0;qe<Y.length&&Y[Oe]!==Oe;qe++)Oe=Y[Oe];return Oe}const $=S(()=>new Map(c.value.nodes.map((Y,be)=>[Y.id,be]))),E=S(()=>{const Y=new Map;for(const be of d.rejectedEdges)Y.set(be,"rejected");for(const be of d.acceptedEdges)Y.set(be,"accepted");return d.consideringEdge!==null&&!Y.has(d.consideringEdge)&&Y.set(d.consideringEdge,"considering"),Y}),D=S(()=>{const Y=new Map,be=new Set(d.acceptedEdges);for(const qe of c.value.edges)be.has(qe.id)&&(Y.set(qe.from,"accepted"),Y.set(qe.to,"accepted"));const Oe=c.value.edges.find(qe=>qe.id===d.consideringEdge);return Oe&&(Y.set(Oe.from,"considering"),Y.set(Oe.to,"considering")),Y}),X=S(()=>{var Oe;const Y=new Map;if(w.value)return Y;const be=u.value.parent;for(const qe of c.value.nodes){const lt=$.value.get(qe.id);if(lt===void 0||lt>=be.length)continue;const H=x(be,lt);Y.set(qe.id,`set ${((Oe=c.value.nodes[H])==null?void 0:Oe.label)??H}`)}return Y}),le=S(()=>({finds:u.value.finds,unions:u.value.unions,compressions:u.value.compressions,maxDepth:u.value.maxDepth,totalWeight:d.totalWeight,components:d.components}));function z(){d.consideringEdge=null,d.acceptedEdges=[],d.rejectedEdges=[],d.queue=[],d.totalWeight=0,d.components=w.value?o.value:c.value.nodes.length}function B(){u.value=Ll(w.value?o.value:c.value.nodes.length),h.value=null,p.value=null,g.value=null,z()}const P=un({speed:a,createGenerator:()=>{B();const Y=b.value;if(Y.mode==="dsu")return Y.generator(o.value,[...i.value]);if(c.value.nodes.length===0)return null;const be=typeof l.value=="number"?l.value:c.value.nodes[0].id;return Y.generator(c.value,be)},applyStep:Y=>{if(u.value=Y.forest,g.value=Y.explain,Y.kind==="dsu"){h.value=Y.op,p.value=Y.active,d.consideringEdge=null,d.acceptedEdges=[],d.rejectedEdges=[],d.queue=[],d.totalWeight=0,d.components=Y.forest.parent.filter((be,Oe)=>be===Oe).length;return}h.value=null,p.value=null,d.consideringEdge=Y.consideringEdge,d.acceptedEdges=Y.acceptedEdges,d.rejectedEdges=Y.rejectedEdges,d.queue=Y.queue,d.totalWeight=Y.totalWeight,d.components=Y.components},clearStep:B,onAdvance:t?Y=>{var be;return n.play(((be=Mo[s.value])==null?void 0:be.call(Mo,Y))??cn)}:void 0});function I(Y=!1){var Oe;c.value=ad(o.value,Ue(r.value),{weighted:!0,maxWeight:_v}),Y&&l.value!==null&&c.value.adjacency.has(l.value)||(l.value=((Oe=c.value.nodes[0])==null?void 0:Oe.id)??null),P.reset()}function re(Y){P.canEdit.value&&(i.value=[...Y],P.reset())}function V(){re(Ir(o.value,r.value))}function ne(Y){P.canEdit.value&&c.value.adjacency.has(Y)&&(l.value=Y)}function R(){r.value=He(),I(),V()}const Z=S(()=>{var Y;return((Y=P.current.value)==null?void 0:Y.line)??null}),he=S(()=>bv[s.value]??[]),K=S(()=>od[s.value]),ue=S(()=>{var be;const Y=(be=P.current.value)==null?void 0:be.line;return Y===void 0?[]:gv(s.value).get(Y)??[]}),Se=S(()=>s.value in Mo),{hydrated:nt}=Pt(ly({algoKey:s,nodeCount:o,speed:a,seed:r,startId:l,opScript:i}));return I(nt.has("start")),nt.has("ops")||(i.value=Ir(o.value,r.value)),{algoKey:s,nodeCount:o,speed:a,seed:r,opScript:i,startId:l,graph:c,sortedEdges:v,forest:u,highlights:d,activeOp:h,activeNode:p,explain:g,stats:le,nodeTone:D,edgeTone:E,nodeBadge:X,currentAlgo:b,isDsuMode:w,activeLine:Z,pseudocodeLines:he,sourceCode:K,activeSourceLines:ue,hasSoundCues:Se,status:P.status,isRunning:P.isRunning,isPaused:P.isPaused,isDone:P.isDone,canEdit:P.canEdit,delayMs:P.delayMs,elapsedMs:P.elapsedMs,stepCount:P.stepCount,cursor:P.cursor,bufferedCount:P.bufferedCount,fullyBuffered:P.fullyBuffered,current:P.current,canStepBack:P.canStepBack,canStepForward:P.canStepForward,generate:I,setOpScript:re,randomizeOpScript:V,randomizeSeed:R,setStart:ne,run:P.run,pause:P.pause,reset:P.reset,stepForward:P.stepForward,stepBack:P.stepBack,seek:P.seek,skipToEnd:P.skipToEnd}}const ld="abcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ",Cv=3;function*cd(){const e=[...ld],t=e.length;for(let n=1;n<=Cv;n++){const s=t**n;for(let o=0;o<s;o++){let a="",r=o;for(let i=0;i<n;i++)a=e[r%t]+a,r=Math.floor(r/t);yield a}}}function Av(e,t,n){const s=$a(n.capacity),o=ts[n.hashFnKey].hash,a=n.exclude??new Set,r=(e%s+s)%s,i=[];for(const l of cd())if(!a.has(l)&&di(o(l),s)===r&&(i.push(l),i.length>=t))break;return i}function Ov(e,t,n){const s=$a(t.capacity),o=ts[t.hashFnKey].hash,a=t.exclude??new Set;if(n!==void 0){const l=Av(n,e,t),c=(n%s+s)%s;if(l.length===e)return{bucket:c,keys:l}}const r=new Map;for(const l of cd()){if(a.has(l))continue;const c=di(o(l),s),u=r.get(c)??[];if(u.push(l),r.set(c,u),u.length>=e)return{bucket:c,keys:u}}let i={bucket:0,keys:[]};for(const[l,c]of r)c.length>i.keys.length&&(i={bucket:l,keys:c});return i}function ud(e,t,n){const s=new Set(n??[]),o=[];for(let a=0;a<t*50&&o.length<t;a++){const r=e.int(2,3);let i="";for(let l=0;l<r;l++)i+=ld[e.int(0,25)];s.has(i)||(s.add(i),o.push(i))}return o}const Tv={chaining:["insert(key):","  h = hash(key);  home = h mod capacity","  walk bucket[home]’s chain, link by link","    key already in the chain -> overwrite its value","    end of the chain reached -> append the key","    a different key here -> collision; the chain just gets longer","  if size / capacity > threshold: grow, then rehash every key","search(key): walk the same chain from the front","  key found -> report the bucket holding it","  end of chain -> the key is not in the table","delete(key): walk the chain to find the key","  unlink it; the chain simply gets shorter","done — every operation in the script has run"],linear:["insert(key):","  h = hash(key);  home = h mod capacity","  probe (home + k) mod capacity for k = 0, 1, 2, ...","    key already in this slot -> overwrite its value","    slot empty (or a reusable tombstone) -> put the key here","    a different key here -> collision; probe the next slot","  if slots used / capacity > threshold: grow, then rehash every key","search(key): walk the same probe sequence from home","  key found -> report the slot holding it","  first EMPTY slot -> the key is not in the table","delete(key): walk the sequence to find the key","  leave a TOMBSTONE behind, never an empty slot","done — every operation in the script has run"],quadratic:["insert(key):","  h = hash(key);  home = h mod capacity","  probe (home + k(k+1)/2) mod capacity for k = 0, 1, 2, ...","    key already in this slot -> overwrite its value","    slot empty (or a reusable tombstone) -> put the key here","    a different key here -> collision; widen the jump and probe again","  if slots used / capacity > threshold: grow, then rehash every key","search(key): walk the same probe sequence from home","  key found -> report the slot holding it","  first EMPTY slot -> the key is not in the table","delete(key): walk the sequence to find the key","  leave a TOMBSTONE behind, never an empty slot","done — every operation in the script has run"],double:["insert(key):","  h = hash(key);  home = h mod capacity;  step = h2(h) | 1","  probe (home + k * step) mod capacity for k = 0, 1, 2, ...","    key already in this slot -> overwrite its value","    slot empty (or a reusable tombstone) -> put the key here","    a different key here -> collision; jump another step","  if slots used / capacity > threshold: grow, then rehash every key","search(key): walk the same probe sequence from home","  key found -> report the slot holding it","  first EMPTY slot -> the key is not in the table","delete(key): walk the sequence to find the key","  leave a TOMBSTONE behind, never an empty slot","done — every operation in the script has run"]},Io=`// The generators that turn a script of hash-table operations into watchable
// steps. One step per probe — that granularity is the whole point, because a
// hash table's cost story *is* its probe sequence, and an implementation that
// reports only "inserted" hides the exact thing worth teaching.
//
// ONE probe loop covers all four strategies. \`table.ts\` exposes a \`ProbeCursor\`
// that means "slot index + chain position", so open addressing advances the
// index with the chain position pinned at 0, and chaining pins the index and
// advances the chain position. Writing two loops was the obvious alternative
// and it was tried on paper first: it duplicates every outcome branch, and —
// worse — it doubles every \`yield ... , N)\` tag site, which makes the source map
// highlight two unrelated lines for one step (see \`sourceMap.ts\`, which keys a
// tag to *every* line carrying it).
//
// TAGS: the trailing integer on each \`yield snap(...)\` / \`yield done(...)\` is a
// 0-based index into this strategy's entry in \`pseudocode.ts\`. \`buildSourceMap\`
// finds them with a regex that requires the number to be the LAST argument of a
// single-line call, so keep these yields short and on one line — a Prettier wrap
// would silently break the source-view highlight without breaking a test.

import type { HashOp, HashOpKind, HashPhase, HashStep } from '@/types';
import type { HashFnKey } from './hashFns';
import { createHashTable } from './table';
import type { CollisionStrategy, HashTable, ProbeCursor } from './table';

/** Everything a run needs beyond the script itself. Strategy comes from the registry key. */
export interface HashRunConfig {
  hashFnKey: HashFnKey;
  /** Rounded up to a power of two by the table. */
  capacity: number;
  /** Requested load-factor ceiling; floored and capped per strategy. */
  threshold: number;
}

/**
 * The per-step display fields, carried in one mutable object and copied into
 * every snapshot.
 *
 * Mutable on purpose: an operation is a walk, and each probe changes two or
 * three of these while leaving the rest alone. Rebuilding a full literal at
 * every yield would have meant restating \`op\`, \`key\`, \`hash\` and \`homeIndex\`
 * fifteen times in this file, which is exactly the sort of repetition that
 * eventually disagrees with itself. Nothing escapes: \`snap\` copies.
 */
interface Frame {
  op: HashOpKind | null;
  key: string | null;
  hash: number | null;
  homeIndex: number | null;
  probeIndex: number | null;
  probeSeq: number[];
  phase: HashPhase;
  explain: string | null;
}

function emptyFrame(): Frame {
  return {
    op: null,
    key: null,
    hash: null,
    homeIndex: null,
    probeIndex: null,
    probeSeq: [],
    phase: 'idle',
    explain: null,
  };
}

/**
 * Build an intermediate snapshot. \`buckets\` is deep-copied by the table and
 * \`probeSeq\` is copied here, so a consumer may hold a step indefinitely without
 * it changing underneath them.
 */
const snap = (table: HashTable, frame: Frame, line: number): HashStep => ({
  buckets: table.snapshot(),
  capacity: table.capacity,
  size: table.size(),
  loadFactor: table.loadFactor(),
  op: frame.op,
  key: frame.key,
  hash: frame.hash,
  homeIndex: frame.homeIndex,
  probeIndex: frame.probeIndex,
  probeSeq: [...frame.probeSeq],
  probes: table.counters.probes,
  collisions: table.counters.collisions,
  resizes: table.counters.resizes,
  phase: frame.phase,
  explain: frame.explain,
  done: false,
  line,
});

/** The terminal snapshot. Nothing is under the cursor once the script is spent. */
const done = (table: HashTable, frame: Frame, line: number): HashStep => ({
  ...snap(table, frame, line),
  done: true,
});

// ---- explain strings --------------------------------------------------------
//
// These are the teaching payload of the whole category, so they spell the
// arithmetic out with this step's real numbers rather than describing it. A
// viewer should be able to check every one of them by hand.

function hashLine(key: string, hash: number, capacity: number, home: number): string {
  return \`h("\${key}") = \${hash} → \${hash} mod \${capacity} = \${home}\`;
}

/** "1 key" / "3 keys". Pluralization is cheap; "1 collisions" in a teaching string is not. */
function plural(count: number, noun: string): string {
  return \`\${count} \${noun}\${count === 1 ? '' : 's'}\`;
}

/**
 * The left half of a probe's explain string — the arithmetic that produced the
 * index being examined. The outcome is appended by the caller.
 *
 * Probes are numbered from 1 with the home slot as probe 1, and probe 1 is
 * written as "slot 3 (home)" rather than "(3 + 0) mod 8 = 3". Stating the
 * degenerate arithmetic would be consistent, but it reads as noise at exactly
 * the moment the reader is still working out what "home" means.
 */
function probeLabel(
  table: HashTable,
  home: number,
  k: number,
  stride: number,
  index: number,
  atEnd: boolean,
): string {
  const n = k + 1;
  if (table.strategy === 'chaining') {
    return atEnd
      ? \`probe \${n}: bucket \${home}, end of chain\`
      : \`probe \${n}: bucket \${home}, link \${n}\`;
  }
  if (k === 0) return \`probe 1: slot \${home} (home)\`;

  const capacity = table.capacity;
  if (table.strategy === 'double') {
    return \`probe \${n}: (\${home} + \${k}×\${stride}) mod \${capacity} = \${index}\`;
  }
  const offset = table.offset(k, stride);
  if (table.strategy === 'quadratic') {
    return \`probe \${n}: (\${home} + \${offset}) mod \${capacity} = \${index}  [k(k+1)/2, k=\${k}]\`;
  }
  return \`probe \${n}: (\${home} + \${offset}) mod \${capacity} = \${index}\`;
}

// ---- the operations ---------------------------------------------------------

/**
 * Walk the probe sequence looking for somewhere to put \`key\`.
 *
 * Returns the table to carry on with, which is not always the one it was given:
 * an insert that pushes the table past its threshold ends by growing, and
 * growth produces a new instance rather than mutating capacity in place.
 */
function* runInsert(
  table: HashTable,
  frame: Frame,
  key: string,
  hash: number,
  home: number,
  stride: number,
): Generator<HashStep, HashTable, undefined> {
  // The first tombstone seen, if any. An insert may reuse it — but only after
  // the walk proves the key is not stored further along its own probe
  // sequence, because stopping at the tombstone would happily store a second
  // copy of a key the table already holds.
  let reusable: ProbeCursor | null = null;
  const limit = table.maxProbes(home);

  for (let k = 0; k < limit; k++) {
    const cursor = table.cursor(hash, k);
    const outcome = table.classify(cursor, key);
    const label = probeLabel(table, home, k, stride, cursor.index, outcome === 'free');

    table.counters.probes += 1;
    // Under chaining every entry here is the home bucket, so \`probeSeq.length\`
    // doubles as "how far down the chain we are" — which is what the bucket
    // view reads to highlight the link under the cursor.
    frame.probeSeq.push(cursor.index);
    frame.probeIndex = cursor.index;

    if (outcome === 'match') {
      const entry = table.overwrite(cursor);
      frame.phase = 'updated';
      frame.explain = \`\${label} — "\${key}" is already here → overwrite (now #\${entry.value})\`;
      yield snap(table, frame, 3);
      break;
    }

    if (outcome === 'occupied') {
      // Collisions are counted where they actually happen — at placement time.
      // A search walking past someone else's key is paying for a collision, not
      // causing one, and counting both would double the headline number.
      table.counters.collisions += 1;
      const other = table.entryAt(cursor)?.key ?? '?';
      frame.phase = 'probing';
      frame.explain = \`\${label} — taken by "\${other}" → collision, keep walking\`;
      yield snap(table, frame, 5);
      continue;
    }

    if (outcome === 'tombstone') {
      if (reusable === null) reusable = cursor;
      frame.phase = 'probing';
      frame.explain = \`\${label} — tombstone; remember it, but keep looking for "\${key}"\`;
      yield snap(table, frame, 2);
      continue;
    }

    const target = reusable ?? cursor;
    const entry = table.place(target, key);
    frame.probeIndex = target.index;
    frame.phase = 'inserted';
    frame.explain = placeExplain(table, label, key, entry.value, target, reusable !== null);
    yield snap(table, frame, 4);
    break;
  }

  if (table.overThreshold() && table.canGrow()) return yield* growAndRehash(table, frame);
  return table;
}

function placeExplain(
  table: HashTable,
  label: string,
  key: string,
  value: number,
  target: ProbeCursor,
  reused: boolean,
): string {
  if (table.strategy === 'chaining') {
    const length = plural(table.chainLength(target.index), 'link');
    return \`\${label} → append "\${key}" (#\${value}); the chain is now \${length}\`;
  }
  if (reused) {
    return \`\${label} — free, but slot \${target.index} was a tombstone → reuse it for "\${key}"\`;
  }
  return \`\${label} — empty → insert "\${key}" (#\${value})\`;
}

function* runSearch(
  table: HashTable,
  frame: Frame,
  key: string,
  hash: number,
  home: number,
  stride: number,
): Generator<HashStep, void, undefined> {
  const limit = table.maxProbes(home);

  for (let k = 0; k < limit; k++) {
    const cursor = table.cursor(hash, k);
    const outcome = table.classify(cursor, key);
    const label = probeLabel(table, home, k, stride, cursor.index, outcome === 'free');

    table.counters.probes += 1;
    frame.probeSeq.push(cursor.index);
    frame.probeIndex = cursor.index;

    if (outcome === 'match') {
      const entry = table.entryAt(cursor);
      frame.phase = 'found';
      frame.explain = \`\${label} — found "\${key}" (inserted #\${entry?.value})\`;
      yield snap(table, frame, 8);
      return;
    }

    if (outcome === 'free') {
      frame.phase = 'not-found';
      frame.explain = \`\${label} — \${missWord(table)} → "\${key}" is not in the table\`;
      yield snap(table, frame, 9);
      return;
    }

    frame.phase = 'probing';
    frame.explain =
      outcome === 'tombstone'
        ? \`\${label} — tombstone; a deleted slot never ends a search → keep walking\`
        : \`\${label} — holds "\${table.entryAt(cursor)?.key}", not "\${key}" → keep walking\`;
    yield snap(table, frame, 7);
  }

  // Only reachable if the probe sequence somehow failed to cover the table; the
  // threshold floor and the coprime stride are both there to make it impossible.
  frame.phase = 'not-found';
  frame.explain = \`walked all \${limit} probes without finding "\${key}"\`;
  yield snap(table, frame, 9);
}

function* runDelete(
  table: HashTable,
  frame: Frame,
  key: string,
  hash: number,
  home: number,
  stride: number,
): Generator<HashStep, void, undefined> {
  const limit = table.maxProbes(home);

  for (let k = 0; k < limit; k++) {
    const cursor = table.cursor(hash, k);
    const outcome = table.classify(cursor, key);
    const label = probeLabel(table, home, k, stride, cursor.index, outcome === 'free');

    table.counters.probes += 1;
    frame.probeSeq.push(cursor.index);
    frame.probeIndex = cursor.index;

    if (outcome === 'match') {
      table.remove(cursor);
      frame.phase = 'deleted';
      frame.explain = removeExplain(table, label, key, cursor.index);
      yield snap(table, frame, 11);
      return;
    }

    if (outcome === 'free') {
      frame.phase = 'not-found';
      frame.explain = \`\${label} — \${missWord(table)} → nothing to delete\`;
      yield snap(table, frame, 9);
      return;
    }

    frame.phase = 'probing';
    frame.explain = \`\${label} — not "\${key}" → keep walking\`;
    yield snap(table, frame, 10);
  }

  frame.phase = 'not-found';
  frame.explain = \`walked all \${limit} probes without finding "\${key}"\`;
  yield snap(table, frame, 9);
}

function missWord(table: HashTable): string {
  return table.strategy === 'chaining' ? 'chain ends here' : 'slot is EMPTY';
}

function removeExplain(table: HashTable, label: string, key: string, index: number): string {
  if (table.strategy === 'chaining') {
    const length = plural(table.chainLength(index), 'link');
    return \`\${label} — unlink "\${key}"; bucket \${index}'s chain is now \${length}\`;
  }
  return \`\${label} — remove "\${key}" and leave a TOMBSTONE, so probes still walk past slot \${index}\`;
}

/**
 * Double the capacity and move every key into it, one visible step at a time.
 *
 * The animation is the reason this category exists. A rehash done in a single
 * frame reads as "the table changed"; done key by key it reads as "every key
 * had to be re-hashed against the NEW capacity, and most of them moved" — which
 * is the fact that makes the amortized-cost argument land.
 *
 * The individual probes of each rehashed insert are not narrated: a 64-slot
 * regrow would spend a hundred steps on arithmetic the viewer has already
 * watched in detail during the ordinary inserts. They are still counted.
 */
function* growAndRehash(table: HashTable, frame: Frame): Generator<HashStep, HashTable, undefined> {
  const carried = table.entries();
  const used = table.fill();
  const ratio = (used / table.capacity).toFixed(2);
  const limit = table.threshold.toFixed(2);
  // Under chaining \`fill\` is just the key count, so calling it "slots used"
  // would be a small lie — a chaining bucket holds as many keys as it likes.
  // Open addressing names the tombstones explicitly, because a table growing
  // while its load factor looks comfortable is otherwise inexplicable.
  const measure =
    table.strategy === 'chaining'
      ? \`load factor \${used}/\${table.capacity} = \${ratio}\`
      : \`slots used \${used}/\${table.capacity} = \${ratio} (\${table.size()} keys\` +
        \`\${table.tombstones() > 0 ? \` + \${table.tombstones()} tombstones\` : ''})\`;

  frame.phase = 'resizing';
  frame.probeIndex = null;
  frame.probeSeq = [];
  frame.explain =
    \`\${measure} > \${limit} → grow to \${table.capacity * 2} slots \` +
    \`and rehash \${plural(carried.length, 'key')}\`;
  yield snap(table, frame, 6);

  const grown = table.growEmpty();
  for (const entry of carried) {
    const landed = grown.insertDirect(entry);
    frame.key = entry.key;
    frame.hash = landed.hash;
    frame.homeIndex = landed.home;
    frame.probeIndex = landed.index;
    frame.probeSeq = [landed.index];
    frame.phase = 'rehashed';
    frame.explain =
      \`rehash "\${entry.key}": \${landed.hash} mod \${grown.capacity} = \${landed.home}\` +
      (landed.index === landed.home
        ? \` → slot \${landed.index}\`
        : \` → slot \${landed.home} taken, landed in \${landed.index}\`);
    yield snap(grown, frame, 6);
  }

  return grown;
}

// ---- the runner -------------------------------------------------------------

/**
 * Execute a whole script, yielding a step per probe.
 *
 * A *script* rather than a single operation, for the same reason the
 * concurrency view replays a schedule: a hash table only becomes interesting
 * once it has a history — collisions need neighbours, tombstones need a prior
 * delete, and a resize needs enough inserts to earn one.
 */
export function* runHashScript(
  ops: readonly HashOp[],
  config: HashRunConfig,
  strategy: CollisionStrategy,
): Generator<HashStep, void, undefined> {
  let table = createHashTable({ strategy, ...config });
  const frame = emptyFrame();

  for (const op of ops) {
    const hash = table.hash(op.key);
    const home = table.home(hash);
    const stride = table.stride(hash);

    frame.op = op.kind;
    frame.key = op.key;
    frame.hash = hash;
    frame.homeIndex = home;
    frame.probeIndex = home;
    frame.probeSeq = [];
    frame.phase = 'hashing';
    frame.explain = hashLine(op.key, hash, table.capacity, home);
    yield snap(table, frame, 1);

    if (op.kind === 'insert') {
      table = yield* runInsert(table, frame, op.key, hash, home, stride);
    } else if (op.kind === 'search') {
      yield* runSearch(table, frame, op.key, hash, home, stride);
    } else {
      yield* runDelete(table, frame, op.key, hash, home, stride);
    }
  }

  const { probes, collisions, resizes } = table.counters;
  const reset = emptyFrame();
  reset.explain =
    \`script complete — \${plural(ops.length, 'operation')}, \${plural(probes, 'probe')}, \` +
    \`\${plural(collisions, 'collision')}, \${plural(resizes, 'resize')}\`;
  yield done(table, reset, 12);
}

/** Bind a strategy to the runner. One of these becomes each registry entry. */
export function hashRunner(strategy: CollisionStrategy) {
  return (ops: readonly HashOp[], config: HashRunConfig) => runHashScript(ops, config, strategy);
}
`,dd={chaining:{file:"hashtable/ops.ts",text:Io},linear:{file:"hashtable/ops.ts",text:Io},quadratic:{file:"hashtable/ops.ts",text:Io},double:{file:"hashtable/ops.ts",text:Io}},Mv=Sa(dd),Nl=Object.freeze(["compare"]),Iv=Object.freeze(["hit"]),Pl=Object.freeze(["miss"]),jv=Object.freeze(["swap"]);function Rv(e){if(e.probeIndex===null||e.key===null)return!1;const t=e.buckets[e.probeIndex];if(!t||t.state!=="occupied")return!1;const n=t.entries[e.probeSeq.length-1]??t.entries[0];return n!==void 0&&n.key!==e.key}const Dv=e=>{switch(e.phase){case"probing":return Rv(e)?Pl:Nl;case"hashing":return Nl;case"inserted":case"updated":case"found":case"deleted":return Iv;case"not-found":return Pl;case"resizing":return jv;default:return cn}},Lv=new Set(["inserted","updated","found","not-found","deleted"]),hd=8,Nv=3;function Fl(e){return Array.from({length:e},()=>({entries:[],state:"empty"}))}function pd(e,t=hd){const n=ud(Ue(e),t),s=n.map(o=>({kind:"insert",key:o}));return n.length===0||(s.push({kind:"search",key:n[Math.floor(n.length/2)]}),s.push({kind:"delete",key:n[0]})),s}function Pv(e={}){const{audio:t=!0}=e,n=xo(),s=L(Uu),o=L(Bu),a=L(8),r=L(.75),i=L(60),l=L(He()),c=L([]),u=S(()=>$a(a.value)),d=S(()=>Hu(s.value,r.value)),h=S(()=>wo[s.value]),{hydrated:p}=Pt(fy({strategyKey:s,hashFnKey:o,capacity:a,threshold:r,speed:i,seed:l,script:c}));p.has("ops")||(c.value=pd(l.value));const g=L(Fl(u.value)),b=Pe({capacity:u.value,size:0,loadFactor:0,op:null,key:null,hash:null,homeIndex:null,probeIndex:null,probeSeq:[],phase:"idle",explain:null}),w=Pe({probes:0,collisions:0,resizes:0,opsDone:0});let v=[];function*x(K){let ue=0;for(const Se of K)Lv.has(Se.phase)&&(ue+=1),v.push(ue),yield Se}function $(){g.value=Fl(u.value),b.capacity=u.value,b.size=0,b.loadFactor=0,b.op=null,b.key=null,b.hash=null,b.homeIndex=null,b.probeIndex=null,b.probeSeq=[],b.phase="idle",b.explain=null,w.probes=0,w.collisions=0,w.resizes=0,w.opsDone=0}const E=un({speed:i,createGenerator:()=>{$(),v=[];const K=c.value.map(ue=>({...ue}));return x(h.value.generator(K,{hashFnKey:o.value,capacity:a.value,threshold:r.value}))},applyStep:(K,ue)=>{g.value=K.buckets,b.capacity=K.capacity,b.size=K.size,b.loadFactor=K.loadFactor,b.op=K.op,b.key=K.key,b.hash=K.hash,b.homeIndex=K.homeIndex,b.probeIndex=K.probeIndex,b.probeSeq=K.probeSeq,b.phase=K.phase,b.explain=K.explain,w.probes=K.probes,w.collisions=K.collisions,w.resizes=K.resizes,w.opsDone=v[ue]??0},clearStep:$,onAdvance:t?K=>n.play(Dv(K)):void 0}),D=S(()=>w.opsDone===0?0:w.probes/w.opsDone);function X(){return new Set(c.value.map(K=>K.key))}function le(K){c.value=K.map(ue=>({...ue})),E.reset()}function z(K,ue){ue!==""&&(c.value=[...c.value,{kind:K,key:ue}],E.reset())}function B(K){c.value=c.value.filter((ue,Se)=>Se!==K),E.reset()}function P(){c.value=[],E.reset()}function I(K=hd){const ue=ud(Ue(l.value),K,X());c.value=[...c.value,...ue.map(Se=>({kind:"insert",key:Se}))],E.reset()}function re(K=Nv,ue){const Se=Ov(K,{hashFnKey:o.value,capacity:a.value,exclude:X()},ue);return c.value=[...c.value,...Se.keys.map(nt=>({kind:"insert",key:nt}))],E.reset(),Se.bucket}function V(){l.value=He()}Ae([s,o,a,r],()=>E.reset());const ne=S(()=>{var K;return((K=E.current.value)==null?void 0:K.line)??null}),R=S(()=>Tv[s.value]),Z=S(()=>dd[s.value]),he=S(()=>{var ue;const K=(ue=E.current.value)==null?void 0:ue.line;return K===void 0?[]:Mv(s.value).get(K)??[]});return{strategyKey:s,hashFnKey:o,capacity:a,threshold:r,speed:i,seed:l,script:c,startCapacity:u,activeThreshold:d,currentAlgo:h,buckets:g,view:b,stats:w,avgProbes:D,activeLine:ne,pseudocodeLines:R,sourceCode:Z,activeSourceLines:he,status:E.status,isRunning:E.isRunning,isPaused:E.isPaused,isDone:E.isDone,canEdit:E.canEdit,delayMs:E.delayMs,elapsedMs:E.elapsedMs,stepCount:E.stepCount,cursor:E.cursor,bufferedCount:E.bufferedCount,fullyBuffered:E.fullyBuffered,current:E.current,canStepBack:E.canStepBack,canStepForward:E.canStepForward,setScript:le,addOp:z,removeOp:B,clearScript:P,bulkLoad:I,forceCollision:re,randomizeSeed:V,run:E.run,pause:E.pause,reset:E.reset,stepForward:E.stepForward,stepBack:E.stepBack,seek:E.seek,skipToEnd:E.skipToEnd}}function mi(e){return e.threads.map(t=>t.instructions.length)}function Fv(e){return e.map(t=>({id:t.id,pc:t.pc,status:t.status,locals:{...t.locals}}))}function Bv(e,t){return e.threads.every((n,s)=>n.pc>=t[s])}function jr(e,t){const n=mi(e),s=n.map(()=>0);for(const o of t)if(!Number.isInteger(o)||o<0||o>=n.length||(s[o]+=1,s[o]>n[o]))return!1;return s.every((o,a)=>o===n[a])}function*fd(e,t){const n=mi(e),s=e.createState();for(let o=0;o<t.length;o++){const a=t[o],r=s.threads[a],i=e.threads[a].instructions[r.pc];if(!i)continue;i.exec(s,a),r.pc+=1,r.pc>=n[a]&&(r.status="done");const l=Bv(s,n);yield{threads:Fv(s.threads),sharedMem:{...s.shared},lockOwners:{...s.locks},lastAction:{threadId:a,instruction:i.label},violated:!e.invariant.holds(s,l),done:l}}}function Hv(e,t){let n=-1,s=0;for(const o of fd(e,t))o.violated&&n===-1&&(n=s),s+=1;return{schedule:[...t],violates:n!==-1,firstViolationIndex:n}}const md=6e3;function Vv(e){let t="";for(const n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function zv(e){const t=e.replace(/-/g,"+").replace(/_/g,"/");try{const n=atob(t),s=new Uint8Array(n.length);for(let o=0;o<n.length;o++)s[o]=n.charCodeAt(o);return s}catch{return}}function Uv(e){return e.length>md?null:Vv(new TextEncoder().encode(e))}function qv(e){const t=zv(e);if(t!==void 0)try{const n=new TextDecoder("utf-8",{fatal:!0}).decode(t);return n.length>md?void 0:n}catch{return}}const gi=2e4,Kv=3e3,Wv=5e3,Gv=250,co=500,gd=5,bi=60,bd=22,vd=60,Rr=`// Write any sorting algorithm you like.
// Yield a snapshot whenever you want a frame drawn.
//
//   array       the values, as they stand right now
//   comparing   indices being compared  (amber)
//   swapping    indices being written   (rose)
//   sorted      indices in final place  (emerald)
//   done        true on the very last snapshot

function* run(input) {
  const array = [...input];
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - 1 - i; j++) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [j, j + 1],
        swapping: [],
        sorted: sortedTail(array.length, i),
        comparisons,
        swaps,
        done: false,
      };

      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        swaps++;
        yield {
          array: [...array],
          comparing: [],
          swapping: [j, j + 1],
          sorted: sortedTail(array.length, i),
          comparisons,
          swaps,
          done: false,
        };
      }
    }
  }

  yield {
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: array.map((_, i) => i),
    comparisons,
    swaps,
    done: true,
  };
}

// Indices already parked at the end of the array after \`passes\` passes.
function sortedTail(length, passes) {
  const out = [];
  for (let i = length - passes; i < length; i++) out.push(i);
  return out;
}
`;function Tn(e){return String(e)}function Mn(e){const t=ab(e);return t===null?void 0:t}function ms(e){if(e.trim()==="")return;const t=Number(e);return Number.isInteger(t)?t:void 0}function Fo(e){const t=[];for(const n of e.split(",")){const s=ms(n);if(s===void 0)return;t.push(s)}return t}function yd(e){return{ref:e,encode:t=>(t==null?void 0:t.join(","))??null,decode:t=>{const{values:n,error:s}=Nn(t);return s===null?n:void 0}}}const Ka={algo:"bubble",size:45,speed:60};function Yv(e){return{algo:{ref:e.algoKey,encode:t=>t===Ka.algo?null:t,decode:t=>Nt(ln,t)},size:{ref:e.size,encode:t=>t===Ka.size?null:String(t),decode:t=>Je(t,10,100),debounceMs:250},speed:{ref:e.speed,encode:t=>t===Ka.speed?null:String(t),decode:t=>Je(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:Mn},shape:{ref:e.shape,encode:t=>t===fi?null:t,decode:t=>Nt(Tr,t)},arr:yd(e.custom)}}const jo={algo:"binary",size:20,speed:60,target:0};function Xv(e){return{algo:{ref:e.algoKey,encode:t=>t===jo.algo?null:t,decode:t=>Nt(mo,t)},size:{ref:e.size,encode:t=>t===jo.size?null:String(t),decode:t=>Je(t,10,50),debounceMs:250},speed:{ref:e.speed,encode:t=>t===jo.speed?null:String(t),decode:t=>Je(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:Mn},target:{ref:e.target,encode:t=>t===jo.target?null:String(t),decode:t=>Je(t,0,999)},arr:yd(e.custom)}}const Jv=200,Dr={values:[50,30,70,20,40,60,80],speed:60},Lr={values:[4,9,12,27,15,31,18],speed:60};function wd(e,t){return{ref:e,encode:n=>n.join()===t.join()?null:n.join(","),decode:n=>{if(n.trim()==="")return[];const s=Fo(n);return s&&s.length<=Jv?s:void 0}}}function xd(e,t){return{ref:e,encode:n=>n===t?null:String(n),decode:n=>Je(n,1,100),debounceMs:250}}function Qv(e){return{vals:wd(e.values,Dr.values),speed:xd(e.speed,Dr.speed)}}function Zv(e){return{vals:wd(e.values,Lr.values),mode:{ref:e.isMinHeap,encode:t=>t?null:"max",decode:t=>t==="max"?!1:t==="min"?!0:void 0},speed:xd(e.speed,Lr.speed)}}function ey(e,t){const n="bfs",o={row:Math.floor(t.rows/2),col:0},a={row:Math.floor(t.rows/2),col:t.cols-1},r=(i,l)=>i.row===l.row&&i.col===l.col;return{algo:{ref:e.algoKey,encode:i=>i===n?null:i,decode:i=>Nt(bo,i)},speed:{ref:e.speed,encode:i=>i===60?null:String(i),decode:i=>Je(i,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:Mn},start:{ref:e.start,encode:i=>r(i,o)?null:Ol(i),decode:i=>Tl(i,t.rows,t.cols)},end:{ref:e.end,encode:i=>r(i,a)?null:Ol(i),decode:i=>Tl(i,t.rows,t.cols)},walls:{ref:e.walls,encode:i=>Qb(i,t.rows,t.cols),decode:i=>Zb(i,t.rows,t.cols),debounceMs:250}}}function ty(e){return S({get:()=>new Set(e),set:t=>{e.clear();for(const n of t)e.add(n)}})}function Bl(e){return S({get:()=>({row:e.row,col:e.col}),set:t=>{e.row=t.row,e.col=t.col}})}const Hl={algo:"bfs",speed:60};function ny(e){return{algo:{ref:e.algoKey,encode:t=>t===Hl.algo?null:t,decode:t=>Nt(vo,t)},speed:{ref:e.speed,encode:t=>t===Hl.speed?null:String(t),decode:t=>Je(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:Mn},start:{ref:e.startId,encode:t=>t===null?null:String(t),decode:t=>Je(t,0,9999)}}}const Vl={size:bd,speed:vd};function sy(e){return{src:{ref:e.source,encode:t=>t===Rr?null:Uv(t),decode:qv,debounceMs:400},size:{ref:e.size,encode:t=>t===Vl.size?null:String(t),decode:t=>Je(t,gd,bi),debounceMs:250},speed:{ref:e.speed,encode:t=>t===Vl.speed?null:String(t),decode:t=>Je(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:Mn}}}const zl={scenario:qu,speed:60};function oy(e,t){return{scenario:{ref:e.scenarioKey,encode:n=>n===zl.scenario?null:n,decode:n=>Nt(lo,n)},speed:{ref:e.speed,encode:n=>n===zl.speed?null:String(n),decode:n=>Je(n,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:Mn},sched:{ref:S({get:()=>e.schedule.value.join(""),set:n=>{e.schedule.value=[...n].map(Number)}}),encode:n=>n===""?null:n,decode:n=>{if(/^[0-9]+$/.test(n))return jr(t(),[...n].map(Number))?n:void 0}}}}const Ul={algo:"fib",speed:60};function ay(e,t){switch(e){case"scalar":{const n=ms(t);return n===void 0?void 0:{kind:"scalar",n}}case"coins":{const n=t.split(":");if(n.length!==2)return;const s=Fo(n[0]),o=ms(n[1]);return s===void 0||o===void 0?void 0:{kind:"coins",coins:s,amount:o}}case"sequence":{const n=Fo(t);return n===void 0?void 0:{kind:"sequence",values:n}}case"items":{const n=t.split(":");if(n.length!==2)return;const s=ms(n[1]);if(s===void 0)return;const o=[];for(const a of n[0].split(",")){const r=a.split("/");if(r.length!==2)return;const i=ms(r[0]),l=ms(r[1]);if(i===void 0||l===void 0)return;o.push({weight:i,value:l})}return{kind:"items",items:o,capacity:s}}case"strings2":{const n=t.split(":");return n.length!==2?void 0:{kind:"strings2",a:n[0],b:n[1]}}case"chain":{const n=Fo(t);return n===void 0?void 0:{kind:"chain",dims:n}}}}function ry(e,t){const n=e.indexOf(":"),s=n===-1?e:e.slice(0,n),o=n===-1?"":e.slice(n+1);if(s!==t.kind)return;const a=ay(t.kind,o);if(a!==void 0)return Qo(t,a)===null?a:void 0}function iy(e){return{algo:{ref:e.algoKey,encode:t=>t===Ul.algo?null:t,decode:t=>Nt(Bt,t)},speed:{ref:e.speed,encode:t=>t===Ul.speed?null:String(t),decode:t=>Je(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:Mn},in:{ref:e.input,encode:t=>{const n=Js(t),s=Js(Bt[e.algoKey.value].defaults);return n===s?null:n},decode:t=>ry(t,Bt[e.algoKey.value])}}}const Wa={algo:"kruskal",n:8,speed:60};function ql(e){const t=n=>n>=0&&n<e;return{encodeOp:n=>n.kind==="union"?`u${n.a}.${n.b??n.a}`:`f${n.a}`,decodeOp:n=>{const s=/^([uf])(\d+)(?:\.(\d+))?$/.exec(n);if(s===null)return;const o=Number(s[2]);if(!t(o))return;if(s[1]==="f")return s[3]===void 0?{kind:"find",a:o}:void 0;if(s[3]===void 0)return;const a=Number(s[3]);return t(a)?{kind:"union",a:o,b:a}:void 0}}}function ly(e){return{algo:{ref:e.algoKey,encode:t=>t===Wa.algo?null:t,decode:t=>Nt(yo,t)},n:{ref:e.nodeCount,encode:t=>t===Wa.n?null:String(t),decode:t=>Je(t,rd,id),debounceMs:250},speed:{ref:e.speed,encode:t=>t===Wa.speed?null:String(t),decode:t=>Je(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:Mn},start:{ref:e.startId,encode:t=>t===null?null:String(t),decode:t=>Je(t,0,9999)},ops:{ref:e.opScript,encode:t=>{const n=ql(e.nodeCount.value),s=ea(t,n),o=Ir(e.nodeCount.value,e.seed.value);return s===ea(o,n)?null:s},decode:t=>nd(t,ql(e.nodeCount.value))}}}const Fs={strategy:Uu,fn:Bu,capacity:8,threshold:.75,speed:60},cy=25,uy=150,Ga=e=>Math.round(e*100),dy={insert:"i",search:"s",delete:"d"},hy={i:"insert",s:"search",d:"delete"},py=/^([isd])([A-Za-z0-9]{1,12})$/,Ya={encodeOp:e=>`${dy[e.kind]}${e.key}`,decodeOp:e=>{const t=py.exec(e);if(t!==null)return{kind:hy[t[1]],key:t[2]}}};function fy(e){return{strategy:{ref:e.strategyKey,encode:t=>t===Fs.strategy?null:t,decode:t=>Nt(wo,t)},fn:{ref:e.hashFnKey,encode:t=>t===Fs.fn?null:t,decode:t=>Nt(ts,t)},cap:{ref:e.capacity,encode:t=>t===Fs.capacity?null:String(t),decode:t=>Je(t,4,64),debounceMs:250},thr:{ref:e.threshold,encode:t=>Ga(t)===Ga(Fs.threshold)?null:String(Ga(t)),decode:t=>{const n=Je(t,cy,uy);return n===void 0?void 0:n/100},debounceMs:250},speed:{ref:e.speed,encode:t=>t===Fs.speed?null:String(t),decode:t=>Je(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:Mn},ops:{ref:e.script,encode:t=>{const n=ea(t,Ya),s=pd(e.seed.value);return n===ea(s,Ya)?null:n},decode:t=>nd(t,Ya)}}}function Nr(e={}){const{syncUrl:t=!0,audio:n=!0}=e,s=xo(),o=L(45),a=L(60),r=L("bubble"),i=L(He()),l=L(fi),c=L(null),u=L([]),d=Pe({comparing:[],swapping:[],sorted:[]}),h=Pe({comparisons:0,swaps:0}),p=L([]),g=S(()=>ln[r.value]),b=L(1);function w(){d.comparing=[],d.swapping=[],d.sorted=[]}function v(){h.comparisons=0,h.swaps=0}const x=un({speed:a,createGenerator:()=>(u.value=[...p.value],w(),v(),g.value.generator([...p.value])),applyStep:I=>{u.value=I.array,d.comparing=I.comparing,d.swapping=I.swapping,d.sorted=I.sorted,h.comparisons=I.comparisons,h.swaps=I.swaps},clearStep:()=>{u.value=[...p.value],w(),v()},onAdvance:n?I=>{var re;return s.play(((re=Oo[r.value])==null?void 0:re.call(Oo,I))??cn)}:void 0});function $(I){p.value=[...I],b.value=Math.max(...I,1),x.reset()}function E(){c.value=null,$(Ju(l.value,o.value,Ue(i.value)))}function D(I){I.length!==0&&(c.value=[...I],o.value=I.length,$(I))}const X=S(()=>{var I;return((I=x.current.value)==null?void 0:I.line)??null}),le=S(()=>Qu[r.value]),z=S(()=>{var re;const I=(re=x.current.value)==null?void 0:re.line;return I===void 0?[]:Db(r.value).get(I)??[]}),B=S(()=>r.value in Oo);function P(){i.value=He(),E()}return t&&Pt(Yv({algoKey:r,size:o,speed:a,seed:i,shape:l,custom:c})),c.value?D(c.value):E(),Ae([o,i,l],([I,re,V],[,ne,R])=>{var he;!(((he=c.value)==null?void 0:he.length)===I&&re===ne&&V===R)&&x.canEdit.value&&E()}),{size:o,speed:a,algoKey:r,seed:i,shape:l,custom:c,array:u,baseArray:p,highlights:d,stats:h,maxValue:b,currentAlgo:g,status:x.status,isRunning:x.isRunning,isPaused:x.isPaused,isDone:x.isDone,canEdit:x.canEdit,delayMs:x.delayMs,elapsedMs:x.elapsedMs,stepCount:x.stepCount,cursor:x.cursor,bufferedCount:x.bufferedCount,fullyBuffered:x.fullyBuffered,current:x.current,activeLine:X,sourceCode:le,activeSourceLines:z,hasSoundCues:B,canStepBack:x.canStepBack,canStepForward:x.canStepForward,generate:E,randomizeSeed:P,setArray:D,run:x.run,pause:x.pause,reset:x.reset,stepForward:x.stepForward,stepBack:x.stepBack,seek:x.seek,skipToEnd:x.skipToEnd}}const my={class:"av-card p-4 sm:p-5"},gy={key:0,class:"mb-3 flex items-center justify-between"},by={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},vy={key:1,class:"mb-3 text-xs font-semibold uppercase tracking-wider text-ink-faint"},ke=Q({__name:"AvPanel",props:{title:{}},setup(e){return(t,n)=>(y(),k("div",my,[t.$slots.header?(y(),k("div",gy,[f("h2",by,O(e.title),1),yn(t.$slots,"header")])):e.title?(y(),k("h2",vy,O(e.title),1)):te("",!0),yn(t.$slots,"default")]))}}),yy={class:"flex flex-wrap items-center gap-3 text-xs text-ink-muted"},Vn=Q({__name:"AvLegend",props:{items:{}},setup(e){return(t,n)=>(y(),k("div",yy,[(y(!0),k(W,null,oe(e.items,s=>(y(),k("span",{key:s.label,class:"flex items-center gap-1.5"},[f("i",{class:J(["h-3 w-3 rounded-mark",m(et)[s.tone]])},null,2),j(O(s.label),1)]))),128))]))}}),wy={key:0,class:"mt-1 select-none px-3","aria-hidden":"true"},xy={class:"flex items-start gap-[2px] sm:gap-1"},ky={key:0,class:"nums mt-0.5 font-mono text-[9px] leading-none text-ink-faint"},$y=Q({__name:"AvRulerRail",props:{length:{},step:{default:5},minLength:{default:12}},setup(e){const t=e,n=S(()=>t.length>=t.minLength),s=S(()=>{const a=Math.ceil(t.length/12);return Math.max(t.step,Math.ceil(a/t.step)*t.step)}),o=S(()=>Array.from({length:t.length},(a,r)=>({index:r,major:r%s.value===0})));return(a,r)=>n.value?(y(),k("div",wy,[f("div",xy,[(y(!0),k(W,null,oe(o.value,i=>(y(),k("div",{key:i.index,class:"flex flex-1 flex-col items-center"},[f("span",{class:J(["w-px bg-line-strong",i.major?"h-1.5 opacity-100":"h-1 opacity-40"])},null,2),i.major?(y(),k("span",ky,O(i.index),1)):te("",!0)]))),128))])])):te("",!0)}});function Sy(e,t){return e.swapping.has(t)?"active":e.comparing.has(t)?"probe":e.sorted.has(t)?"settled":"idle"}function vi(e,t){return`${e/t*98+2}%`}const _y={class:"flex min-h-0 flex-1 items-end gap-[2px] rounded-xl bg-surface-alt p-3 sm:gap-1"},Ey=["data-tone"],Cy={key:0,"data-testid":"sort-skin-item-label",class:"nums mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},Ay=Q({__name:"BarsSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(e){const t=e;return(n,s)=>(y(),k("div",_y,[(y(!0),k(W,null,oe(e.items,o=>(y(),k("div",{key:o.key,"data-testid":"sort-skin-item","data-tone":o.tone,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[e.showLabels?(y(),k("span",Cy,O(o.value),1)):te("",!0),f("div",{class:J(["w-full rounded-t-mark transition-[height,background-color] duration-150 ease-out",m(et)[o.tone]]),style:wt({height:m(vi)(o.value,t.maxValue)})},null,6)],8,Ey))),128))]))}}),Oy={class:"flex min-h-0 flex-1 flex-col rounded-xl bg-surface-alt p-3"},Ty={class:"flex flex-1 items-end gap-[2px] sm:gap-1"},My=["data-tone"],Iy={key:0,"data-testid":"sort-skin-item-label",class:"nums mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},jy=Q({__name:"SpinesSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(e){const t=e;return(n,s)=>(y(),k("div",Oy,[f("div",Ty,[(y(!0),k(W,null,oe(e.items,o=>(y(),k("div",{key:o.key,"data-testid":"sort-skin-item","data-tone":o.tone,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[e.showLabels?(y(),k("span",Iy,O(o.value),1)):te("",!0),f("div",{class:J(["relative w-full rounded-t-mark transition-[height,background-color] duration-150 ease-out",m(et)[o.tone]]),style:wt({height:m(vi)(o.value,t.maxValue)})},[...s[0]||(s[0]=[f("div",{class:"absolute inset-x-0 top-1/3 border-t border-line-strong"},null,-1)])],6)],8,My))),128))]),s[1]||(s[1]=f("div",{class:"border-t-2 border-line-strong"},null,-1))]))}}),Ry={class:"flex min-h-0 flex-1 items-end gap-[2px] rounded-xl bg-surface-alt p-3 sm:gap-1"},Dy=["data-tone"],Ly={key:0,"data-testid":"sort-skin-item-label",class:"nums mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},Ny=Q({__name:"PeopleSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(e){const t=e;return(n,s)=>(y(),k("div",Ry,[(y(!0),k(W,null,oe(e.items,o=>(y(),k("div",{key:o.key,"data-testid":"sort-skin-item","data-tone":o.tone,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[e.showLabels?(y(),k("span",Ly,O(o.value),1)):te("",!0),f("div",{class:"flex w-full flex-col items-center transition-[height] duration-150 ease-out",style:wt({height:m(vi)(o.value,t.maxValue)})},[f("div",{class:J(["aspect-square w-[55%] flex-none rounded-full transition-colors duration-150 ease-out",m(et)[o.tone]])},null,2),f("div",{class:J(["w-full min-h-0 flex-1 rounded-t-mark transition-colors duration-150 ease-out",m(et)[o.tone]])},null,2)],4)],8,Dy))),128))]))}}),Py={class:"flex min-h-0 flex-1 overflow-y-auto flex-col gap-px rounded-xl bg-surface-alt p-3"},Fy=["data-tone"],By={class:"nums w-6 shrink-0 text-right text-[10px] text-ink-faint"},Hy={class:"relative h-4 min-h-0 flex-1 rounded-mark border-b border-line"},Vy=Q({__name:"CarsSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(e){const t=e;function n(s,o){return`${s/Math.max(o,1)*92+4}%`}return(s,o)=>(y(),k("div",Py,[(y(!0),k(W,null,oe(e.items,a=>(y(),k("div",{key:a.key,"data-testid":"sort-skin-item","data-tone":a.tone,class:"relative flex min-h-3 flex-1 items-center gap-2"},[f("span",By,O(a.index),1),f("div",Hy,[f("div",{class:J(["absolute top-1/2 h-3 w-5 -translate-y-1/2 rounded-full transition-[left] duration-150 ease-out",m(et)[a.tone]]),style:wt({left:n(a.value,t.maxValue)})},null,6),e.showLabels?(y(),k("span",{key:0,class:"nums absolute top-1/2 -translate-x-1/2 -translate-y-full text-[9px] text-ink-faint",style:wt({left:n(a.value,t.maxValue)})},O(a.value),5)):te("",!0)])],8,Fy))),128))]))}}),zy={class:"flex min-h-0 flex-1 overflow-y-auto flex-wrap items-center gap-2 rounded-xl bg-surface-alt p-3"},Uy=["data-tone"],qy=Q({__name:"CardsSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(e){const t=e,n=S(()=>{const s=t.items.length;return s<=20?{card:"h-20 w-14",text:"text-2xl"}:s<=50?{card:"h-16 w-11",text:"text-lg"}:{card:"h-12 w-8",text:"text-sm"}});return(s,o)=>(y(),k("div",zy,[(y(!0),k(W,null,oe(e.items,a=>(y(),k("div",{key:a.key,"data-testid":"sort-skin-item","data-tone":a.tone,class:J(["flex shrink-0 items-center justify-center rounded-lg border-2 shadow-sm",[n.value.card,m(Xe)[a.tone],m(kt)[a.tone]]])},[f("span",{class:J(["nums font-bold",[n.value.text,m(Pn)[a.tone]]])},O(a.value),3)],10,Uy))),128))]))}}),Ss={bars:{name:"Bars",description:"The classic bar chart — value is height.",component:Ay,encoding:"magnitude"},spines:{name:"Book spines",description:"A shelf of books — taller spine, bigger value.",component:jy,encoding:"magnitude"},people:{name:"People",description:"People lining up by height — taller person, bigger value.",component:Ny,encoding:"magnitude"},cars:{name:"Race cars",description:"One lane per element — further along the track, bigger value.",component:Vy,encoding:"position",maxComfortableN:40,showsRail:!1},cards:{name:"Cards",description:"A hand of cards — the printed number is the value, not the size.",component:qy,encoding:"glyph",maxComfortableN:30,showsRail:!1}},ta="bars",Ky={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},Wy={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},Gy=["aria-label"],Qs=Q({__name:"SortStage",props:{array:{},comparing:{default:()=>[]},swapping:{default:()=>[]},sorted:{default:()=>[]},maxValue:{default:1},title:{default:"Visualization"},showLegend:{type:Boolean,default:!0},skin:{default:ta},compact:{type:Boolean,default:!1}},setup(e){const t=e,n=S(()=>Ss[t.skin]??Ss[ta]),s=S(()=>t.array.length<=25),o=S(()=>{const i={comparing:new Set(t.comparing),swapping:new Set(t.swapping),sorted:new Set(t.sorted)};return t.array.map((l,c)=>({index:c,value:l,key:c,tone:Sy(i,c)}))}),a=On([{tone:"idle",label:"Unsorted"},{tone:"probe",label:"Comparing"},{tone:"active",label:"Swapping"},{tone:"settled",label:"Sorted"}]),r=S(()=>t.swapping.length>0?`Swapping values at positions ${t.swapping.join(", ")}`:t.comparing.length>0?`Comparing values at positions ${t.comparing.join(", ")}`:t.array.length>0&&t.sorted.length===t.array.length?`${n.value.name} view: array fully sorted`:`${n.value.name} view: ${t.array.length} elements, ${t.sorted.length} sorted so far`);return(i,l)=>(y(),G(ke,null,{default:T(()=>[f("div",Ky,[f("h2",Wy,O(e.title),1),e.showLegend?(y(),G(Vn,{key:0,items:m(a)},null,8,["items"])):te("",!0)]),f("div",{role:"img","aria-label":r.value,class:J(["av-stage flex flex-col",e.compact?"av-stage-compact":""])},[(y(),G(zc(n.value.component),{items:o.value,"max-value":e.maxValue,"show-labels":s.value},null,8,["items","max-value","show-labels"]))],10,Gy),n.value.showsRail!==!1?(y(),G($y,{key:0,length:e.array.length},null,8,["length"])):te("",!0)]),_:1}))}}),Yy={class:"mt-2 flex flex-wrap items-baseline justify-between gap-2 text-xs text-ink-faint"},Xy={class:"nums font-mono"},Jy=1800,Qy=Q({__name:"HeroRun",setup(e){const t=["quick","merge","heap","shell"],n=Nr({syncUrl:!1,audio:!1});n.size.value=28,n.speed.value=70,n.algoKey.value=t[0],n.randomizeSeed();const s=S(()=>({path:"/sorting",query:{algo:n.algoKey.value,size:String(n.size.value),seed:String(n.seed.value)}}));let o=null,a=0;function r(){o=setTimeout(()=>{n.isDone.value&&(a=(a+1)%t.length,n.algoKey.value=t[a],n.randomizeSeed(),n.run()),r()},Jy)}return Os(()=>{var l;if(((l=globalThis.matchMedia)==null?void 0:l.call(globalThis,"(prefers-reduced-motion: reduce)").matches)??!1){n.skipToEnd(),n.seek(Math.floor(n.bufferedCount.value/2));return}n.run(),r()}),ba(()=>{o!==null&&clearTimeout(o)}),(i,l)=>(y(),k("div",null,[A(Qs,{compact:"",title:m(ln)[m(n).algoKey.value].name,"show-legend":!1,array:m(n).array.value,comparing:m(n).highlights.comparing,swapping:m(n).highlights.swapping,sorted:m(n).highlights.sorted,"max-value":m(n).maxValue.value},null,8,["title","array","comparing","swapping","sorted","max-value"]),f("p",Yy,[f("span",Xy,O(m(n).stats.comparisons)+" comparisons, "+O(m(n).stats.swaps)+" swaps",1),A(m(dt),{to:s.value,class:"font-semibold text-accent hover:underline"},{default:T(()=>[...l[0]||(l[0]=[j("Open this run →",-1)])]),_:1},8,["to"])])]))}}),Zy={class:"space-y-10 sm:space-y-12"},ew={class:"grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12"},tw={class:"mt-6 flex flex-wrap gap-3"},nw={class:"mt-8 flex flex-wrap gap-x-8 gap-y-3"},sw={class:"text-2xs uppercase text-ink-faint"},ow={class:"nums font-mono text-xl font-semibold text-ink"},aw={class:"mb-3 font-display text-xl font-bold text-ink"},rw={class:"grid gap-3 sm:grid-cols-2 lg:grid-cols-3"},iw={class:"min-w-0"},lw={class:"flex items-baseline gap-2"},cw={class:"font-display text-lg font-bold text-ink"},uw={key:0,class:"nums text-xs text-ink-faint"},dw={class:"mt-1 block text-sm text-ink-muted"},hw={class:"text-base text-ink-muted"},pw=Q({__name:"LandingView",setup(e){const t=S(()=>{var r;const a=new Map;for(const i of Ht){const l=((r=i.meta)==null?void 0:r.group)??"More";a.set(l,[...a.get(l)??[],i])}return[...a].map(([i,l])=>({name:i,routes:l}))}),{lastVisited:n}=Wu(),s=S(()=>n.value?Ht.find(a=>a.name===n.value):void 0),o=S(()=>[{label:"Categories",value:Ht.length},{label:"Algorithms",value:Ht.reduce((a,r)=>{var i;return a+(((i=r.meta)==null?void 0:i.count)??0)},0)},{label:"Themes",value:pi.length}]);return(a,r)=>(y(),k("div",Zy,[f("section",ew,[f("div",null,[r[2]||(r[2]=f("h1",{class:"font-display text-d-1 font-extrabold text-ink [text-wrap:balance] sm:text-d-2"}," See how algorithms actually run. ",-1)),r[3]||(r[3]=f("p",{class:"mt-4 max-w-xl text-base text-ink-muted"}," Play, pause and step backwards through every comparison, swap and visit. What you see is the real algorithm working on real data, and you can change the data. ",-1)),f("div",tw,[A(m(dt),{to:"/sorting",class:"rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"},{default:T(()=>[...r[0]||(r[0]=[j("Start with sorting",-1)])]),_:1}),s.value&&s.value.name!=="sorting"?(y(),G(m(dt),{key:0,to:s.value.path,class:"rounded-xl border border-line-strong px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"},{default:T(()=>{var i;return[j("Continue with "+O((i=s.value.meta)==null?void 0:i.label),1)]}),_:1},8,["to"])):(y(),G(m(dt),{key:1,to:"/sandbox",class:"rounded-xl border border-line-strong px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"},{default:T(()=>[...r[1]||(r[1]=[j("Write your own",-1)])]),_:1}))]),f("dl",nw,[(y(!0),k(W,null,oe(o.value,i=>(y(),k("div",{key:i.label},[f("dt",sw,O(i.label),1),f("dd",ow,O(i.value),1)]))),128))])]),A(Qy)]),A(kb),(y(!0),k(W,null,oe(t.value,i=>(y(),k("section",{key:i.name},[f("h2",aw,O(i.name),1),f("ul",rw,[(y(!0),k(W,null,oe(i.routes,l=>(y(),k("li",{key:l.path},[A(m(dt),{to:l.path,class:"flex h-full items-start justify-between gap-4 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent/50 hover:bg-surface-alt"},{default:T(()=>{var c,u,d;return[f("span",iw,[f("span",lw,[f("span",cw,O((c=l.meta)==null?void 0:c.label),1),(u=l.meta)!=null&&u.count?(y(),k("span",uw,O(l.meta.count),1)):te("",!0)]),f("span",dw,O((d=l.meta)==null?void 0:d.pitch),1)]),A(Qg,{name:String(l.name),class:"mt-1 shrink-0"},null,8,["name"])]}),_:2},1032,["to"])]))),128))])]))),128)),f("p",hw,[r[5]||(r[5]=j(" Looking for complexities instead? ",-1)),A(m(dt),{to:"/cheat-sheet",class:"font-semibold text-accent hover:underline"},{default:T(()=>[...r[4]||(r[4]=[j("The Big O cheat sheet",-1)])]),_:1}),r[6]||(r[6]=j(" has every algorithm here in one table. ",-1))])]))}});function fw(e,t,n){const s=()=>n.value?[e,t]:[e],o=c=>()=>s().forEach(c),a=c=>S(()=>s().some(c)),r=c=>S(()=>Math.max(...s().map(c))),i=a(c=>c.isRunning.value),l=S(()=>!i.value&&s().some(c=>c.isPaused.value));return{status:S(()=>i.value?"running":l.value?"paused":s().every(c=>c.status.value==="done")?"done":"idle"),isRunning:i,isPaused:l,cursor:r(c=>c.cursor.value),bufferedCount:r(c=>c.bufferedCount.value),canStepBack:a(c=>c.canStepBack.value),canStepForward:a(c=>c.canStepForward.value),run:()=>{const c=l.value;s().forEach(u=>{(!c||u.status.value!=="done")&&u.run()})},pause:o(c=>c.pause()),reset:o(c=>c.reset()),stepForward:o(c=>c.stepForward()),stepBack:()=>{const c=Math.max(...s().map(u=>u.cursor.value))-1;s().forEach(u=>u.seek(c))},seek:c=>s().forEach(u=>u.seek(c)),skipToEnd:o(c=>c.skipToEnd())}}const mw={bubble:["for i = 0 to n - 2","  for j = 0 to n - 2 - i","    if a[j] > a[j + 1]","      swap a[j] and a[j + 1]","  a[n - 1 - i] is now in its final position","  if nothing was swapped: stop early","done — array is sorted"],selection:["for i = 0 to n - 1","  min = i","  for j = i + 1 to n - 1","    if a[j] < a[min]: min = j","  if min != i","    swap a[i] and a[min]","  a[i] is now in its final position","done — array is sorted"],insertion:["for i = 1 to n - 1","  j = i","  while j > 0 and a[j - 1] > a[j]","    swap a[j - 1] and a[j]","    j = j - 1","done — array is sorted"],merge:["mergesort(lo, hi):","  if hi - lo <= 1: return","  mid = (lo + hi) / 2","  mergesort(lo, mid); mergesort(mid, hi)","  while both halves still have items","    compare a[i] and a[j]; move the smaller into buffer","  append whatever remains of either half","  copy the buffer back into a[lo..hi)","done — array is sorted"],quick:["quicksort(lo, hi):","  if lo >= hi: return","  pivot = a[hi]; i = lo","  for j = lo to hi - 1","    if a[j] < pivot","      swap a[i] and a[j]; i = i + 1","  swap a[i] and a[hi]   // pivot into its final position","  quicksort(lo, i - 1); quicksort(i + 1, hi)","done — array is sorted"],heap:["siftDown(root, hi):","  while root still has a child at or before hi","    child = the larger child of root","    if a[root] >= a[child]: stop","    swap a[root] and a[child]; root = child","build the max-heap: for i = n/2 - 1 down to 0","  siftDown(i, n - 1)","for end = n - 1 down to 1","  swap a[0] and a[end]   // the max lands in its final slot","  siftDown(0, end - 1)","done — array is sorted"],shell:["for gap = n/2; gap > 0; gap = gap/2","  for i = gap to n - 1","    j = i","    while j >= gap and a[j - gap] > a[j]","      swap a[j - gap] and a[j]","      j = j - gap","done — array is sorted"],comb:["gap = n; swapped = true","while gap > 1 or swapped","  gap = max(1, floor(gap / 1.3))","  swapped = false","  for i = 0 while i + gap < n","    if a[i] > a[i + gap]","      swap a[i] and a[i + gap]; swapped = true","done — array is sorted"],counting:["count = zeros, sized max(a) + 1","for i = 0 to n - 1","  count[a[i]] = count[a[i]] + 1","for v = 1 to max","  count[v] = count[v] + count[v - 1]   // where each value ends","for i = n - 1 down to 0   // backwards keeps equal values in order","  d = count[a[i]] - 1; count[a[i]] = d","  output[d] = a[i]","done — array is sorted"],radix:["for exp = 1, 10, 100, ... while max / exp > 0","  digit(v) = (v / exp) mod 10","  count = ten zeros","  for i = 0 to n - 1","    count[digit(a[i])] = count[digit(a[i])] + 1","  for d = 1 to 9","    count[d] = count[d] + count[d - 1]   // where each digit ends","  for i = n - 1 down to 0   // backwards keeps the pass stable","    k = count[digit(a[i])] - 1; count[digit(a[i])] = k","    output[k] = a[i]","  a = output   // now ordered by every digit up to exp","done — array is sorted"]},gw={class:"contents lg:col-start-2 lg:row-start-1 lg:flex lg:min-w-0 lg:flex-col lg:gap-4"},bw={class:"order-1 min-w-0"},vw={key:0,class:"sticky bottom-2 top-2 z-20 order-2 min-w-0 lg:static lg:z-auto"},yw={key:2,class:"order-5 flex min-w-0 flex-col gap-4"},Xt=Q({__name:"AvWorkbench",props:{wideSetup:{type:Boolean,default:!1},setupFirst:{type:Boolean,default:!1}},setup(e){return(t,n)=>(y(),k("div",{class:J(["flex flex-col gap-4 lg:grid lg:items-start",e.wideSetup?"lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)]":"lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]"])},[f("div",gw,[f("div",bw,[yn(t.$slots,"stage")]),t.$slots.transport?(y(),k("div",vw,[yn(t.$slots,"transport")])):te("",!0),t.$slots.readout?(y(),k("div",{key:1,class:J(["min-w-0",e.setupFirst?"order-4":"order-3"])},[yn(t.$slots,"readout")],2)):te("",!0),t.$slots.details?(y(),k("div",yw,[yn(t.$slots,"details")])):te("",!0)]),f("div",{class:J(["flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-1",e.setupFirst?"order-3":"order-4"])},[yn(t.$slots,"setup")],2)],2))}}),ww={key:0,class:"mt-4 rounded-xl bg-surface-alt p-4"},xw={class:"text-sm leading-relaxed text-ink-muted"},kw={class:"mt-3 flex flex-wrap gap-2"},$w={class:"uppercase tracking-wide text-[10px] text-ink-faint"},Sw={class:"font-mono font-semibold text-accent"},Fn=Q({__name:"AvAlgorithmSelector",props:Sn({algorithms:{},title:{default:"Algorithm"},disabled:{type:Boolean,default:!1},columns:{default:2}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(e){const t=e,n=as(e,"modelValue"),s=S(()=>Object.keys(t.algorithms)),o=S(()=>t.algorithms[n.value]),a=S(()=>o.value?Object.entries(o.value.complexity):[]),r={2:"grid grid-cols-2 gap-2",3:"grid grid-cols-2 gap-2 sm:grid-cols-3",4:"grid grid-cols-2 gap-2 sm:grid-cols-4"},i=S(()=>r[t.columns]);function l(c){t.disabled||(n.value=c)}return(c,u)=>(y(),G(ke,{title:e.title},{default:T(()=>[f("div",{class:J(i.value)},[(y(!0),k(W,null,oe(s.value,d=>(y(),G(pe,{key:d,variant:"selector",active:d===n.value,disabled:e.disabled,onClick:h=>l(d)},{default:T(()=>[j(O(e.algorithms[d].name),1)]),_:2},1032,["active","disabled","onClick"]))),128))],2),o.value?(y(),k("div",ww,[f("p",xw,O(o.value.description),1),f("div",kw,[(y(!0),k(W,null,oe(a.value,([d,h])=>(y(),k("span",{key:d,class:"inline-flex items-center gap-1 rounded-lg bg-surface-raised px-2.5 py-1 text-xs font-medium text-ink-muted shadow-sm"},[f("span",$w,O(d),1),f("span",Sw,O(h),1)]))),128)),o.value.stable!==void 0?(y(),k("span",{key:0,class:J(["inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium shadow-sm",o.value.stable?"bg-ok-soft text-ok-ink":"bg-warn-soft text-warn-ink"])},O(o.value.stable?"Stable":"Unstable"),3)):te("",!0)])])):te("",!0)]),_:1},8,["title"]))}}),_w={viewBox:"0 0 24 24",class:"h-4 w-4 shrink-0","aria-hidden":"true"},Ew=["d"],Cw=["d"],jt=Q({__name:"AvIcon",props:{name:{}},setup(e){const t={play:"M8 5v14l11-7z",pause:"M6 4h4v16H6zM14 4h4v16h-4z",back:"M18 5v14l-9-7zM5 5h2v14H5z",forward:"M6 5v14l9-7zM17 5h2v14h-2z",end:"M4 5v14l7-7zM11 5v14l7-7zM18 5h2v14h-2z"},n={reset:"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.36 2.64L3 8M3 3v5h5",shuffle:"M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16",trash:"M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m2 0-1 14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 6"};return(s,o)=>(y(),k("svg",_w,[t[e.name]?(y(),k("path",{key:0,d:t[e.name],fill:"currentColor"},null,8,Ew)):(y(),k("path",{key:1,d:n[e.name],fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,8,Cw))]))}}),Aw={class:"block"},Ow={class:"mb-1.5 flex items-center justify-between text-sm"},Tw={class:"font-medium text-ink-muted"},Mw={class:"font-mono text-accent"},Iw=["min","max","step","value","disabled","aria-valuetext"],Dt=Q({__name:"AvSlider",props:Sn({label:{},min:{},max:{},step:{default:1},suffix:{default:""},disabled:{type:Boolean,default:!1}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(e){const t=e,n=as(e,"modelValue"),s=S(()=>`${n.value}${t.suffix}`);function o(a){n.value=Number(a.target.value)}return(a,r)=>(y(),k("label",Aw,[f("div",Ow,[f("span",Tw,O(e.label),1),f("span",Mw,O(s.value),1)]),f("input",{type:"range",min:e.min,max:e.max,step:e.step,value:n.value,disabled:e.disabled,"aria-valuetext":s.value,class:"w-full",onInput:o},null,40,Iw)]))}}),jw={class:"mt-4 grid grid-cols-2 gap-2"},Rw={key:1,class:"mt-2 text-center text-xs text-ink-faint"},Dw=Q({__name:"ControlsPanel",props:{size:{},canEdit:{type:Boolean},compare:{type:Boolean,default:!1},sound:{type:Boolean,default:!1},volume:{default:.4},hasSoundCues:{type:Boolean,default:!0}},emits:["update:size","update:compare","update:sound","update:volume","generate"],setup(e,{emit:t}){const n=t;return(s,o)=>(y(),G(ke,{title:"Options"},{default:T(()=>[A(Dt,{label:"Array size","model-value":e.size,min:10,max:100,disabled:!e.canEdit,"onUpdate:modelValue":o[0]||(o[0]=a=>n("update:size",a))},null,8,["model-value","disabled"]),f("div",jw,[A(pe,{variant:"neutral",class:"col-span-2",disabled:!e.canEdit,onClick:o[1]||(o[1]=a=>n("generate"))},{default:T(()=>[A(jt,{name:"shuffle"}),o[5]||(o[5]=j(" Shuffle ",-1))]),_:1},8,["disabled"]),A(pe,{variant:"selector",active:e.compare,disabled:!e.canEdit,onClick:o[2]||(o[2]=a=>n("update:compare",!e.compare))},{default:T(()=>[...o[6]||(o[6]=[j(" Compare two ",-1)])]),_:1},8,["active","disabled"]),A(pe,{variant:"selector",active:e.sound,onClick:o[3]||(o[3]=a=>n("update:sound",!e.sound))},{default:T(()=>[...o[7]||(o[7]=[j(" Sound ",-1)])]),_:1},8,["active"])]),e.sound?(y(),G(Dt,{key:0,label:"Volume",class:"mt-3","model-value":Math.round(e.volume*100),min:0,max:100,suffix:"%","onUpdate:modelValue":o[4]||(o[4]=a=>n("update:volume",a/100))},null,8,["model-value"])):te("",!0),e.sound&&!e.hasSoundCues?(y(),k("p",Rw," Sound cues aren't mapped for this algorithm yet. ")):te("",!0),o[8]||(o[8]=f("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Size and algorithm lock while a sort is running. ",-1))]),_:1}))}}),Lw='input, textarea, select, [contenteditable="true"], [role="listbox"]',Nw='button, a, summary, [role="button"], [role="gridcell"]',Kl='[role="gridcell"]';function Pw(e){if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey)return null;const t=e.target instanceof Element?e.target:null;if(t!=null&&t.closest(Lw))return null;switch(e.key){case" ":return t!=null&&t.closest(Nw)?null:"toggle";case"ArrowLeft":return t!=null&&t.closest(Kl)?null:e.shiftKey?"reset":"stepBack";case"ArrowRight":return t!=null&&t.closest(Kl)?null:e.shiftKey?"skipToEnd":"stepForward";default:return null}}function Fw(e){function t(n){const s=Pw(n);s!==null&&(n.preventDefault(),e[s]())}Os(()=>window.addEventListener("keydown",t)),ba(()=>window.removeEventListener("keydown",t))}const Bw={"aria-label":"Playback",class:"av-card p-3 shadow-lg sm:p-4 lg:shadow-none"},Hw={class:"flex flex-wrap items-center gap-x-5 gap-y-3"},Vw={class:"flex flex-1 items-center gap-2 sm:flex-none"},zw={class:"grid w-full min-w-0 grid-cols-[2fr_1fr] gap-4 sm:w-auto sm:flex-1"},Uw=["aria-live"],Jt=Q({__name:"TransportBar",props:Sn({player:{},blocked:{type:Boolean,default:!1},runLabel:{default:"Run"},caption:{default:null},hint:{default:"Press Run to watch it, or use the arrow keys to go one step at a time."}},{speed:{required:!0},speedModifiers:{}}),emits:["update:speed"],setup(e){const t=e,n=as(e,"speed"),s=S(()=>t.player.isRunning.value),o=S(()=>t.player.bufferedCount.value>0),a=S(()=>s.value?"Pause":t.player.isPaused.value?"Resume":t.player.status.value==="done"?"Run again":t.runLabel);function r(){s.value?t.player.pause():t.blocked||t.player.run()}function i(){!t.blocked&&t.player.canStepForward.value&&t.player.stepForward()}function l(){t.player.canStepBack.value&&t.player.stepBack()}function c(){!t.blocked&&t.player.canStepForward.value&&t.player.skipToEnd()}function u(){t.player.reset()}return Fw({toggle:r,stepBack:l,stepForward:i,reset:u,skipToEnd:c}),(d,h)=>(y(),k("section",Bw,[f("div",Hw,[f("div",Vw,[A(pe,{variant:"icon","aria-label":"Reset",title:"Reset (Shift + ←)",onClick:u},{default:T(()=>[A(jt,{name:"reset"})]),_:1}),A(pe,{variant:"icon","aria-label":"Step back",title:"Step back (←)",disabled:!e.player.canStepBack.value,onClick:l},{default:T(()=>[A(jt,{name:"back"})]),_:1},8,["disabled"]),A(pe,{variant:s.value?"warning":"primary",class:"h-11 flex-1 whitespace-nowrap sm:w-36 sm:flex-none",title:"Play or pause (Space)",disabled:e.blocked&&!s.value,onClick:r},{default:T(()=>[A(jt,{name:s.value?"pause":"play"},null,8,["name"]),j(" "+O(a.value),1)]),_:1},8,["variant","disabled"]),A(pe,{variant:"icon","aria-label":"Step forward",title:"Step forward (→)",disabled:e.blocked||!e.player.canStepForward.value,onClick:i},{default:T(()=>[A(jt,{name:"forward"})]),_:1},8,["disabled"]),A(pe,{variant:"icon","aria-label":"Skip to end",title:"Skip to end (Shift + →)",disabled:e.blocked||!e.player.canStepForward.value,onClick:c},{default:T(()=>[A(jt,{name:"end"})]),_:1},8,["disabled"])]),f("div",zw,[A(Dt,{label:"Step",min:0,max:e.player.bufferedCount.value,suffix:` / ${e.player.bufferedCount.value}`,disabled:!o.value,"model-value":e.player.cursor.value+1,"onUpdate:modelValue":h[0]||(h[0]=p=>e.player.seek(p-1))},null,8,["max","suffix","disabled","model-value"]),A(Dt,{modelValue:n.value,"onUpdate:modelValue":h[1]||(h[1]=p=>n.value=p),label:"Speed",min:1,max:100,suffix:"%"},null,8,["modelValue"])])]),f("p",{class:J(["nums mt-3 line-clamp-3 min-h-[2.5rem] border-t border-line pt-2.5 text-sm",e.caption?"text-ink":"text-ink-faint"]),"aria-live":s.value?"off":"polite","data-testid":"step-caption"},O(e.caption??e.hint),11,Uw)]))}}),an=(e,t,n=`${t}s`)=>`${e.toLocaleString()} ${e===1?t:n}`,na=(e,t=6)=>e.length>t?`${e.slice(0,t).join(", ")} and ${e.length-t} more`:e.join(", "),qw=new Set(["merge","counting","radix"]);function Pr(e,t){const{array:n,comparing:s,swapping:o,comparisons:a,swaps:r}=e,i=l=>n[l];if(e.done){const l=t&&qw.has(t)?an(r,"write"):an(r,"swap");return a>0?`Finished after ${an(a,"comparison")} and ${l}.`:`Finished after ${l}, without comparing any two values.`}if(o.length===2){const[l,c]=o;return`Swapped ${i(c)} and ${i(l)}, at positions ${l} and ${c}.`}if(o.length>0){const[l]=o;return o.length===1?`Wrote ${i(l)} into position ${l}.`:`Moved the values at positions ${na(o)}.`}if(s.length===2){const[l,c]=s,[u,d]=[i(l),i(c)],h=u===d?"They are equal":`${Math.max(u,d)} is larger`;return`Comparing ${u} and ${d}, at positions ${l} and ${c}. ${h}.`}return s.length===1?`Reading ${i(s[0])} at position ${s[0]}.`:s.length>2?`Comparing the values at positions ${na(s)}.`:"Working through the array."}function Kw(e,t){const{array:n,target:s,checking:o,foundIndex:a,comparisons:r}=e,i=an(r,"check");if(e.done||o===null)return a===null?`${s} is not in the array. That took ${i}.`:`Found ${s} at position ${a}, after ${i}.`;const l=n[o],c=`Checking position ${o}, which holds ${l}.`;return l===s?`${c} That is the one.`:t==="linear"?`${c} Not ${s}.`:l<s?`${c} Too small, so ${s} can only be further right.`:`${c} Too large, so ${s} can only be further left.`}const Xa=({row:e,col:t})=>`row ${e+1}, column ${t+1}`;function Ww(e,t){const{current:n,frontier:s,visited:o,path:a}=e;if(e.done||!n)return a.length===0?"There is no way through. Every route is blocked.":`Found a path of ${an(a.length-1,"step")}, after visiting ${an(o.length,"cell")}.`;if(t==="floydWarshall"){const r=s.length-1;return`Trying routes through ${Xa(n)}. ${r===0?"None got shorter":`${an(r,"distance")} got shorter`}.`}return t==="bellmanFord"?`Found a shorter way to ${Xa(n)}. That is ${an(s.length,"improvement")} in this pass.`:`Visiting ${Xa(n)}. ${an(o.length,"cell")} visited, ${s.length.toLocaleString()} waiting.`}function Gw(e,t,n){const{current:s,visited:o,frontier:a}=e;if(e.done)return t==="cycle-detection"?s===null?"No cycle. There is only one way to reach every node.":`Found a cycle. There is a second way to reach ${n(s)}.`:t==="bipartite-check"?s===null?"Bipartite. The nodes split into two groups, and every link joins one to the other.":`Not bipartite. ${n(s)} is linked to a node in its own group.`:`Finished. Visited ${an(o.length,"node")} in the order ${na(o.map(n),20)}.`;if(s===null)return"Getting ready.";const r=[...new Set(a)].filter(i=>!o.includes(i));return r.length===0?`Visiting ${n(s)}. Nothing else is waiting.`:`Visiting ${n(s)}. Waiting: ${na(r.map(n))}.`}function Fr(e,t){return!e||t===null?null:e.id===t?e:Fr(e.left,t)??Fr(e.right,t)}function Yw(e,t,n){switch(e.phase){case"found":return`Found ${t}.`;case"inserted":return`Inserted ${t}.`;case"deleted":return`Deleted ${t}.`;case"not-found":return`${t} is not in the tree.`;case"removing":return`Found ${t}. Taking it out and joining up what is left.`;case"searching":{const s=Fr(e.tree,e.visiting);return s?t===s.value?n==="insert"?`${t} is already here. An equal value goes to the right.`:`Comparing ${t} with ${s.value}. They match.`:t<s.value?`Comparing ${t} with ${s.value}. It is smaller, so go left.`:`Comparing ${t} with ${s.value}. It is larger, so go right.`:`Looking for ${t}.`}}}function Xw(e,t){const{heap:n,comparing:s,swapping:o}=e;if(e.done)return e.extracted===null?"The heap is empty, so there is nothing to take.":e.extracted!==void 0?n.length===0?`Took ${e.extracted}. The heap is now empty.`:`Took ${e.extracted}. ${n[0]} is now at the top.`:`Done. ${n[0]} is at the top, the ${t?"smallest":"largest"} value.`;if(o.length===2){const[a,r]=o;return`Swapped ${n[r]} and ${n[a]}, at positions ${a} and ${r}.`}return s.length>=2?`Comparing ${s.map(a=>n[a]).join(" and ")}. The ${t?"smaller":"larger"} one belongs higher up.`:"Updating the heap."}function Jw(e){if(e.done)return e.result?`Finished. ${e.result}`:"Finished.";if(e.explain)return e.explain;const t=e.path[e.path.length-1];return t?`Tracing the answer back through row ${t.row}, column ${t.col}.`:"Setting up the table."}function Qw(e){if(!e.lastAction)return"Nothing has run yet.";const{threadId:t,instruction:n}=e.lastAction,s=`Thread T${t} ran "${n}".`;return e.violated?`${s} The rule is now broken.`:e.done?`${s} Both threads finished and the rule held.`:s}const Zw={class:"flex gap-1 rounded-xl bg-surface-alt p-1"},ex={key:0,class:"mb-2 font-mono text-[0.65rem] uppercase tracking-wider text-ink-faint"},tx={key:1,class:"text-xs text-ink-faint"},nx=["data-active"],sx={class:"whitespace-pre font-mono"},_a=Q({__name:"CodePanel",props:{lines:{},source:{},sourceFile:{default:""},activeLine:{default:null},activeSourceLines:{default:()=>[]},title:{default:"Code"}},setup(e){const t=e,n=L("pseudo"),s=S(()=>t.source.split(`
`)),o=S(()=>n.value==="source"?s.value:t.lines);function a(u){return n.value==="source"?t.activeSourceLines.includes(u):u===t.activeLine}const r=/^\s*(\/\/|\/\*|\*)/;function i(u){return n.value==="source"&&r.test(u)}const l=S(()=>n.value==="source"?t.activeSourceLines[0]??null:t.activeLine),c=L(null);return Ae([l,n],async()=>{var d,h;if(l.value===null)return;await os();const u=(d=c.value)==null?void 0:d.querySelector('[data-active="true"]');(h=u==null?void 0:u.scrollIntoView)==null||h.call(u,{block:"nearest"})}),(u,d)=>(y(),G(ke,{title:e.title,class:"max-h-96 overflow-y-auto"},{header:T(()=>[f("div",Zw,[A(pe,{variant:"toggle",active:n.value==="pseudo",onClick:d[0]||(d[0]=h=>n.value="pseudo")},{default:T(()=>[...d[2]||(d[2]=[j(" Pseudocode ",-1)])]),_:1},8,["active"]),A(pe,{variant:"toggle",active:n.value==="source",onClick:d[1]||(d[1]=h=>n.value="source")},{default:T(()=>[...d[3]||(d[3]=[j(" Source ",-1)])]),_:1},8,["active"])])]),default:T(()=>[n.value==="source"&&e.sourceFile?(y(),k("p",ex,O(e.sourceFile),1)):te("",!0),o.value.length===0?(y(),k("p",tx," Pseudocode isn't written for this algorithm yet — switch to Source to watch the generator itself. ")):(y(),k("ol",{key:2,ref_key:"list",ref:c,class:"space-y-0.5 text-xs"},[(y(!0),k(W,null,oe(o.value,(h,p)=>(y(),k("li",{key:p,"data-active":a(p),class:J(["flex gap-3 rounded px-1.5 py-0.5 transition-colors",a(p)?"bg-tone-probe/20 text-tone-probe-ink":i(h)?"text-ink-faint":"text-ink-muted"])},[f("span",{class:J(["nums w-5 flex-none text-right",a(p)?"font-semibold text-tone-probe-ink":"text-ink-faint"])},O(p+1),3),f("span",sx,O(h),1)],10,nx))),128))],512))]),_:1},8,["title"]))}}),ox={class:"block"},ax={class:"mb-1.5 flex items-center justify-between text-sm"},rx={class:"font-medium text-ink-muted"},ix=["value","placeholder","disabled","aria-invalid"],lx={key:0,class:"mt-1.5 text-xs text-danger-ink"},At=Q({__name:"AvTextField",props:Sn({label:{},placeholder:{default:""},error:{default:null},disabled:{type:Boolean,default:!1},monospace:{type:Boolean,default:!1}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(e){const t=as(e,"modelValue");function n(s){t.value=s.target.value}return(s,o)=>(y(),k("label",ox,[f("div",ax,[f("span",rx,O(e.label),1)]),f("input",{type:"text",value:t.value,placeholder:e.placeholder,disabled:e.disabled,"aria-invalid":!!e.error,class:J(["w-full rounded-xl border bg-surface-raised px-3 py-2 text-sm text-ink transition-colors disabled:cursor-not-allowed disabled:opacity-50",[e.monospace?"font-mono":"",e.error?"border-danger ring-1 ring-danger":"border-line"]]),onInput:n},null,42,ix),e.error?(y(),k("p",lx,O(e.error),1)):te("",!0)]))}}),cx={key:0,class:"mb-4"},ux={class:"grid grid-cols-2 gap-2"},dx={class:"mt-3 text-sm text-ink-muted"},hx={class:"space-y-4"},px={class:"mt-4 grid grid-cols-2 gap-2"},kd=Q({__name:"DatasetPanel",props:{seed:{},custom:{},error:{},canEdit:{type:Boolean},shape:{}},emits:["update:seed","update:custom","update:shape","apply","randomize"],setup(e,{emit:t}){const n=Object.entries(Tr),s=t;function o(a){const r=Number(a);Number.isInteger(r)&&s("update:seed",r)}return(a,r)=>(y(),G(ke,{title:"Dataset"},{default:T(()=>[e.shape?(y(),k("div",cx,[f("div",ux,[(y(!0),k(W,null,oe(m(n),([i,l])=>(y(),G(pe,{key:i,variant:"selector",active:i===e.shape,disabled:!e.canEdit,onClick:c=>s("update:shape",i)},{default:T(()=>[j(O(l.name),1)]),_:2},1032,["active","disabled","onClick"]))),128))]),f("p",dx,O(m(Tr)[e.shape].note),1)])):te("",!0),f("div",hx,[A(At,{label:"Seed",monospace:"","model-value":String(e.seed),disabled:!e.canEdit,"onUpdate:modelValue":o},null,8,["model-value","disabled"]),A(At,{label:"Custom array",monospace:"",placeholder:"e.g. 5, 3, 9, 1","model-value":e.custom,error:e.error,disabled:!e.canEdit,"onUpdate:modelValue":r[0]||(r[0]=i=>s("update:custom",i))},null,8,["model-value","error","disabled"])]),f("div",px,[A(pe,{variant:"quiet",disabled:!e.canEdit,onClick:r[1]||(r[1]=i=>s("apply"))},{default:T(()=>[...r[3]||(r[3]=[j("Apply",-1)])]),_:1},8,["disabled"]),A(pe,{variant:"quiet",disabled:!e.canEdit,onClick:r[2]||(r[2]=i=>s("randomize"))},{default:T(()=>[...r[4]||(r[4]=[j("New seed",-1)])]),_:1},8,["disabled"])]),r[5]||(r[5]=f("p",{class:"mt-3 text-xs text-ink-faint"},"The same seed always reproduces the same data.",-1))]),_:1}))}}),fx={class:"grid grid-cols-2 gap-2 sm:grid-cols-3"},mx={class:"mt-4 rounded-xl bg-surface-alt p-4"},gx={class:"text-sm leading-relaxed text-ink-muted"},bx={key:0,class:"mt-2 text-xs text-warn"},vx=Q({__name:"SkinPicker",props:Sn({count:{}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(e){const t=e,n=as(e,"modelValue"),s=S(()=>Object.keys(Ss)),o=S(()=>Ss[n.value]),a=S(()=>{const i=o.value.maxComfortableN;return i!==void 0&&t.count>i});function r(i){n.value=i}return(i,l)=>(y(),G(ke,{title:"Skin"},{default:T(()=>[f("div",fx,[(y(!0),k(W,null,oe(s.value,c=>(y(),G(pe,{key:c,variant:"selector",active:c===n.value,onClick:u=>r(c)},{default:T(()=>[j(O(m(Ss)[c].name),1)]),_:2},1032,["active","onClick"]))),128))]),f("div",mx,[f("p",gx,O(o.value.description),1),a.value?(y(),k("p",bx,O(o.value.name)+" gets crowded above ~"+O(o.value.maxComfortableN)+" items — try Bars for a large array. ",1)):te("",!0)])]),_:1}))}}),yx={class:"rounded-xl bg-surface-alt p-3 text-center"},wx={class:"nums font-mono text-xl font-bold text-ink sm:text-2xl"},xx={class:"mt-0.5 text-[11px] font-medium uppercase tracking-wide text-ink-faint"},qt=Q({__name:"AvStatCell",props:{label:{},value:{}},setup(e){return(t,n)=>(y(),k("div",yx,[f("div",wx,O(e.value),1),f("div",xx,O(e.label),1)]))}}),In=Q({__name:"AvStatusPill",props:{status:{},label:{default:""}},setup(e){const t=e,n={idle:"bg-surface-alt text-ink-muted",running:"bg-ok-soft text-ok-ink",paused:"bg-warn-soft text-warn-ink",done:"bg-accent-soft text-accent",error:"bg-danger-soft text-danger-ink"},s={idle:"Idle",running:"Running",paused:"Paused",done:"Done",error:"Error"},o=S(()=>n[t.status]),a=S(()=>t.label||s[t.status]);return(r,i)=>(y(),k("span",{class:J(["rounded-full px-2.5 py-1 text-xs font-semibold",o.value])},O(a.value),3))}}),Bo=Q({__name:"StatsDisplay",props:{comparisons:{},swaps:{},steps:{},elapsedMs:{},status:{},title:{},compact:{type:Boolean}},setup(e){const t=e,n=S(()=>`${(t.elapsedMs/1e3).toFixed(2)}s`),s=S(()=>t.status==="done"?"Sorted":void 0),o=S(()=>[{label:"Comparisons",value:t.comparisons.toLocaleString()},{label:"Swaps",value:t.swaps.toLocaleString()},{label:"Steps",value:t.steps.toLocaleString()},{label:"Elapsed",value:n.value}]);return(a,r)=>(y(),G(ke,{title:e.title??"Stats"},{header:T(()=>[A(In,{status:e.status,label:s.value},null,8,["status","label"])]),default:T(()=>[f("div",{class:J(["grid gap-2",e.compact?"sm:grid-cols-2":"grid-cols-2 sm:grid-cols-4"])},[(y(!0),k(W,null,oe(o.value,i=>(y(),G(qt,{key:i.label,label:i.label,value:i.value},null,8,["label","value"]))),128))],2)]),_:1},8,["title"]))}}),kx={key:0,class:"grid gap-4 sm:grid-cols-2"},$x={key:0,class:"grid grid-cols-2 gap-4"},Sx=Q({__name:"SortingView",setup(e){var d;const t=Nr(),n=xo(),s=Nr({syncUrl:!1,audio:!1}),o=L(!1),a=L(ta);Pt({cmp:{ref:o,encode:h=>h?"1":null,decode:h=>h==="1"},algo2:{ref:s.algoKey,encode:h=>h,decode:h=>Nt(ln,h)},skin:{ref:a,encode:h=>h===ta?null:h,decode:h=>Nt(Ss,h)}}),Ae([t.baseArray,o],()=>{o.value&&s.setArray([...t.baseArray.value])},{immediate:!0}),Ae(t.speed,h=>s.speed.value=h,{immediate:!0}),Ae(o,h=>{h||s.reset()});const r=fw(t,s,o),i=L(((d=t.custom.value)==null?void 0:d.join(", "))??""),l=L(null);function c(){const{values:h,error:p}=Nn(i.value);l.value=p,p||t.setArray(h)}Ae(t.algoKey,()=>{t.isDone.value&&t.reset()});const u=S(()=>{const h=t.current.value,p=h&&Pr(h,t.algoKey.value);if(!o.value)return p;const g=s.current.value,b=g&&Pr(g,s.algoKey.value);return p&&b?`${t.currentAlgo.value.name}: ${p} ${s.currentAlgo.value.name}: ${b}`:null});return(h,p)=>(y(),G(Xt,null,{stage:T(()=>[o.value?(y(),k("div",kx,[A(Qs,{compact:"",title:m(t).currentAlgo.value.name,array:m(t).array.value,comparing:m(t).highlights.comparing,swapping:m(t).highlights.swapping,sorted:m(t).highlights.sorted,"max-value":m(t).maxValue.value,skin:a.value},null,8,["title","array","comparing","swapping","sorted","max-value","skin"]),A(Qs,{compact:"",title:m(s).currentAlgo.value.name,array:m(s).array.value,comparing:m(s).highlights.comparing,swapping:m(s).highlights.swapping,sorted:m(s).highlights.sorted,"max-value":m(s).maxValue.value,skin:a.value},null,8,["title","array","comparing","swapping","sorted","max-value","skin"])])):(y(),G(Qs,{key:1,title:m(t).currentAlgo.value.name,array:m(t).array.value,comparing:m(t).highlights.comparing,swapping:m(t).highlights.swapping,sorted:m(t).highlights.sorted,"max-value":m(t).maxValue.value,skin:a.value},null,8,["title","array","comparing","swapping","sorted","max-value","skin"]))]),transport:T(()=>[A(Jt,{speed:m(t).speed.value,"onUpdate:speed":p[0]||(p[0]=g=>m(t).speed.value=g),player:m(r),caption:u.value},null,8,["speed","player","caption"])]),readout:T(()=>[o.value?(y(),k("div",$x,[A(Bo,{compact:"",title:m(t).currentAlgo.value.name,comparisons:m(t).stats.comparisons,swaps:m(t).stats.swaps,steps:m(t).stepCount.value,"elapsed-ms":m(t).elapsedMs.value,status:m(t).status.value},null,8,["title","comparisons","swaps","steps","elapsed-ms","status"]),A(Bo,{compact:"",title:m(s).currentAlgo.value.name,comparisons:m(s).stats.comparisons,swaps:m(s).stats.swaps,steps:m(s).stepCount.value,"elapsed-ms":m(s).elapsedMs.value,status:m(s).status.value},null,8,["title","comparisons","swaps","steps","elapsed-ms","status"])])):(y(),G(Bo,{key:1,comparisons:m(t).stats.comparisons,swaps:m(t).stats.swaps,steps:m(t).stepCount.value,"elapsed-ms":m(t).elapsedMs.value,status:m(t).status.value},null,8,["comparisons","swaps","steps","elapsed-ms","status"]))]),setup:T(()=>[A(Fn,{modelValue:m(t).algoKey.value,"onUpdate:modelValue":p[1]||(p[1]=g=>m(t).algoKey.value=g),algorithms:m(ln),columns:3,disabled:!m(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),o.value?(y(),G(Fn,{key:0,modelValue:m(s).algoKey.value,"onUpdate:modelValue":p[2]||(p[2]=g=>m(s).algoKey.value=g),title:"Compare against",algorithms:m(ln),columns:3,disabled:!m(t).canEdit.value},null,8,["modelValue","algorithms","disabled"])):te("",!0),A(Dw,{size:m(t).size.value,"onUpdate:size":p[3]||(p[3]=g=>m(t).size.value=g),compare:o.value,"onUpdate:compare":p[4]||(p[4]=g=>o.value=g),"can-edit":m(t).canEdit.value,sound:m(n).enabled.value,volume:m(n).volume.value,"has-sound-cues":m(t).hasSoundCues.value,onGenerate:p[5]||(p[5]=g=>m(t).randomizeSeed()),"onUpdate:sound":p[6]||(p[6]=g=>m(n).toggle()),"onUpdate:volume":p[7]||(p[7]=g=>m(n).setVolume(g))},null,8,["size","compare","can-edit","sound","volume","has-sound-cues"]),A(kd,{custom:i.value,"onUpdate:custom":p[8]||(p[8]=g=>i.value=g),seed:m(t).seed.value,shape:m(t).shape.value,error:l.value,"can-edit":m(t).canEdit.value,"onUpdate:shape":p[9]||(p[9]=g=>m(t).shape.value=g),"onUpdate:seed":p[10]||(p[10]=g=>m(t).seed.value=g),onApply:p[11]||(p[11]=g=>c()),onRandomize:p[12]||(p[12]=g=>m(t).randomizeSeed())},null,8,["custom","seed","shape","error","can-edit"]),A(vx,{modelValue:a.value,"onUpdate:modelValue":p[13]||(p[13]=g=>a.value=g),count:m(t).array.value.length},null,8,["modelValue","count"])]),details:T(()=>[A(_a,{lines:m(mw)[m(t).algoKey.value]??[],"active-line":m(t).activeLine.value,source:m(t).sourceCode.value.text,"source-file":m(t).sourceCode.value.file,"active-source-lines":m(t).activeSourceLines.value},null,8,["lines","active-line","source","source-file","active-source-lines"])]),_:1}))}});function _x(){const e=L(20),t=L(60),n=L("binary"),s=L(He()),o=L(0),a=L(null),r=L([]),i=Pe({low:null,high:null,mid:null,checking:null}),l=L(null),c=Pe({comparisons:0});let u=[];const d=S(()=>mo[n.value]),h=L(1);function p(z){const B=Ue(s.value);return Array.from({length:z},()=>B.int(1,99)).sort((P,I)=>P-I)}function g(z){u=[...z],r.value=[...u],h.value=Math.max(...u,1),$.reset()}function b(){i.low=null,i.high=null,i.mid=null,i.checking=null}function w(){c.comparisons=0}function v(z=Ue(He())){u.length!==0&&(o.value=u[z.int(0,u.length-1)])}function x(){const z=new Set(u);for(let B=0;B<=100;B++)if(!z.has(B)){o.value=B;return}o.value=-1}const $=un({speed:t,createGenerator:()=>(r.value=[...u],b(),w(),l.value=null,d.value.generator([...u],o.value)),applyStep:z=>{r.value=z.array,i.low=z.low,i.high=z.high,i.mid=z.mid,i.checking=z.checking,l.value=z.foundIndex,c.comparisons=z.comparisons},clearStep:()=>{r.value=[...u],b(),w(),l.value=null}});function E(z=!1){a.value=null,g(p(e.value)),z||v(Ue(s.value))}function D(z,B=!1){z.length!==0&&(a.value=[...z],e.value=z.length,g([...z].sort((P,I)=>P-I)),B||v(Ue(s.value)))}function X(){s.value=He(),E()}const{hydrated:le}=Pt(Xv({algoKey:n,size:e,speed:t,seed:s,target:o,custom:a}));return a.value?D(a.value,le.has("target")):E(le.has("target")),Ae([e,s],([z,B],[,P])=>{var re;!(((re=a.value)==null?void 0:re.length)===z&&B===P)&&$.canEdit.value&&E()}),{size:e,speed:t,algoKey:n,seed:s,custom:a,target:o,array:r,highlights:i,foundIndex:l,stats:c,maxValue:h,currentAlgo:d,status:$.status,isRunning:$.isRunning,isPaused:$.isPaused,isDone:$.isDone,canEdit:$.canEdit,delayMs:$.delayMs,elapsedMs:$.elapsedMs,stepCount:$.stepCount,cursor:$.cursor,bufferedCount:$.bufferedCount,fullyBuffered:$.fullyBuffered,current:$.current,canStepBack:$.canStepBack,canStepForward:$.canStepForward,generate:E,randomizeSeed:X,setArray:D,pickPresentTarget:v,pickMissingTarget:x,run:$.run,pause:$.pause,reset:$.reset,stepForward:$.stepForward,stepBack:$.stepBack,seek:$.seek,skipToEnd:$.skipToEnd}}const Ex={class:"space-y-4"},Cx={class:"block"},Ax=["value","disabled"],Ox={class:"mt-3 grid grid-cols-2 gap-2"},Tx=Q({__name:"SearchControls",props:{size:{},target:{},canEdit:{type:Boolean}},emits:["update:size","update:target","pick-present-target","pick-missing-target","generate"],setup(e,{emit:t}){const n=t,s=o=>n("update:target",Number(o.target.value));return(o,a)=>(y(),G(ke,{title:"Options"},{default:T(()=>[f("div",Ex,[A(Dt,{label:"Array size","model-value":e.size,min:10,max:50,disabled:!e.canEdit,"onUpdate:modelValue":a[0]||(a[0]=r=>n("update:size",r))},null,8,["model-value","disabled"]),f("label",Cx,[a[4]||(a[4]=f("div",{class:"mb-1.5 flex items-center justify-between text-sm"},[f("span",{class:"font-medium text-ink-muted"},"Target")],-1)),f("input",{type:"number",value:e.target,disabled:!e.canEdit,class:"nums w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50",onInput:s},null,40,Ax)])]),f("div",Ox,[A(pe,{variant:"quiet",disabled:!e.canEdit,onClick:a[1]||(a[1]=r=>n("pick-present-target"))},{default:T(()=>[...a[5]||(a[5]=[j(" Random present target ",-1)])]),_:1},8,["disabled"]),A(pe,{variant:"quiet",disabled:!e.canEdit,onClick:a[2]||(a[2]=r=>n("pick-missing-target"))},{default:T(()=>[...a[6]||(a[6]=[j(" Random missing target ",-1)])]),_:1},8,["disabled"])]),A(pe,{variant:"neutral",class:"mt-2 w-full",disabled:!e.canEdit,onClick:a[3]||(a[3]=r=>n("generate"))},{default:T(()=>[A(jt,{name:"shuffle"}),a[7]||(a[7]=j(" Shuffle ",-1))]),_:1},8,["disabled"]),a[8]||(a[8]=f("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Size, algorithm and target lock while a search is running. ",-1))]),_:1}))}}),Mx={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},Ix={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},jx={class:"av-stage flex items-end gap-[2px] rounded-xl bg-surface-alt p-3 sm:gap-1"},Rx={key:0,class:"mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},Dx=Q({__name:"SearchBarChart",props:{array:{},low:{default:null},high:{default:null},checking:{default:null},foundIndex:{default:null},maxValue:{default:1},target:{default:null}},setup(e){const t=e,n=S(()=>t.array.length<=25),s=S(()=>t.low!==null&&t.high!==null&&!(t.low===0&&t.high===t.array.length-1)),o=On([{tone:"idle",label:"Default"},{tone:"trace",label:"Active range"},{tone:"probe",label:"Checking"},{tone:"settled",label:"Found"}]);function a(i){return t.foundIndex!==null&&i===t.foundIndex?et.settled:t.checking!==null&&i===t.checking?et.probe:s.value&&i>=t.low&&i<=t.high?et.trace:et.idle}function r(i){return`${i/t.maxValue*98+2}%`}return(i,l)=>(y(),G(ke,null,{default:T(()=>[f("div",Mx,[f("h2",Ix,O(e.target===null?"Array":`Looking for ${e.target}`),1),A(Vn,{items:m(o)},null,8,["items"])]),f("div",jx,[(y(!0),k(W,null,oe(e.array,(c,u)=>(y(),k("div",{key:u,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[n.value?(y(),k("span",Rx,O(c),1)):te("",!0),f("div",{class:J(["w-full rounded-t-mark transition-[height,background-color] duration-150 ease-out",a(u)]),style:wt({height:r(c)})},null,6)]))),128))])]),_:1}))}}),Lx={class:"grid grid-cols-3 gap-2"},Nx=Q({__name:"SearchStats",props:{comparisons:{},steps:{},elapsedMs:{},status:{},foundIndex:{default:null}},setup(e){const t=e,n=S(()=>`${(t.elapsedMs/1e3).toFixed(2)}s`),s=S(()=>[{label:"Comparisons",value:t.comparisons.toLocaleString()},{label:"Steps",value:t.steps.toLocaleString()},{label:"Elapsed",value:n.value}]),o=S(()=>t.status==="done"),a=S(()=>t.foundIndex!==null);return(r,i)=>(y(),G(ke,{title:"Stats"},{header:T(()=>[A(In,{status:e.status},null,8,["status"])]),default:T(()=>[o.value?(y(),k("div",{key:0,class:J(["mb-3 rounded-xl p-3 text-center text-sm font-semibold",a.value?"bg-ok-soft text-ok-ink":"bg-warn-soft text-warn-ink"])},O(a.value?`Found at index ${e.foundIndex}`:"Not found"),3)):te("",!0),f("div",Lx,[(y(!0),k(W,null,oe(s.value,l=>(y(),G(qt,{key:l.label,label:l.label,value:l.value},null,8,["label","value"]))),128))])]),_:1}))}}),Px=Q({__name:"SearchView",setup(e){var r;const t=_x(),n=L(((r=t.custom.value)==null?void 0:r.join(", "))??""),s=L(null);function o(){const{values:i,error:l}=Nn(n.value);s.value=l,l||t.setArray(i)}Ae(t.algoKey,()=>{t.isDone.value&&t.reset()});const a=S(()=>{const i=t.current.value;return i&&Kw(i,t.algoKey.value)});return(i,l)=>(y(),G(Xt,null,{stage:T(()=>[A(Dx,{array:m(t).array.value,low:m(t).highlights.low,high:m(t).highlights.high,checking:m(t).highlights.checking,"found-index":m(t).foundIndex.value,"max-value":m(t).maxValue.value,target:m(t).target.value},null,8,["array","low","high","checking","found-index","max-value","target"])]),transport:T(()=>[A(Jt,{speed:m(t).speed.value,"onUpdate:speed":l[0]||(l[0]=c=>m(t).speed.value=c),player:m(t),caption:a.value},null,8,["speed","player","caption"])]),readout:T(()=>[A(Nx,{comparisons:m(t).stats.comparisons,steps:m(t).stepCount.value,"elapsed-ms":m(t).elapsedMs.value,status:m(t).status.value,"found-index":m(t).foundIndex.value},null,8,["comparisons","steps","elapsed-ms","status","found-index"])]),setup:T(()=>[A(Fn,{modelValue:m(t).algoKey.value,"onUpdate:modelValue":l[1]||(l[1]=c=>m(t).algoKey.value=c),algorithms:m(mo),columns:3,disabled:!m(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(Tx,{size:m(t).size.value,"onUpdate:size":l[2]||(l[2]=c=>m(t).size.value=c),target:m(t).target.value,"onUpdate:target":l[3]||(l[3]=c=>m(t).target.value=c),"can-edit":m(t).canEdit.value,onPickPresentTarget:l[4]||(l[4]=c=>m(t).pickPresentTarget()),onPickMissingTarget:l[5]||(l[5]=c=>m(t).pickMissingTarget()),onGenerate:l[6]||(l[6]=c=>m(t).randomizeSeed())},null,8,["size","target","can-edit"]),A(kd,{custom:n.value,"onUpdate:custom":l[7]||(l[7]=c=>n.value=c),seed:m(t).seed.value,error:s.value,"can-edit":m(t).canEdit.value,"onUpdate:seed":l[8]||(l[8]=c=>m(t).seed.value=c),onApply:l[9]||(l[9]=c=>o()),onRandomize:l[10]||(l[10]=c=>m(t).randomizeSeed())},null,8,["custom","seed","error","can-edit"])]),_:1}))}}),Fx=.14;function Bx(e,t,n,s,o){const a=(u,d)=>`${u},${d}`,r=new Set;for(let u=0;u<e;u++)for(let d=0;d<t;d++)r.add(a(u,d));const i=(u,d)=>u>=0&&u<e&&d>=0&&d<t,l=[[0,1],[1,0],[0,-1],[-1,0]],c=[{row:0,col:0}];for(r.delete(a(0,0));c.length>0;){const{row:u,col:d}=c[c.length-1],h=o.pick(l.filter(([b,w])=>i(u+2*b,d+2*w)&&r.has(a(u+2*b,d+2*w))));if(!h){c.pop();continue}const[p,g]=h;r.delete(a(u+p,d+g)),r.delete(a(u+2*p,d+2*g)),c.push({row:u+2*p,col:d+2*g})}for(let u=0;u<e;u++)for(let d=0;d<t;d++)u%2===0!=(d%2===0)&&o.next()<Fx&&r.delete(a(u,d));for(const{row:u,col:d}of[n,s])r.delete(a(u,d)),u%2===1&&d%2===1&&r.delete(a(u,d-1));return r}const qn=15,ls=25,cs=(e,t)=>`${e},${t}`;function Hx(){const e=L(60),t=L("bfs"),n=Pe(new Set),s=Pe({row:Math.floor(qn/2),col:0}),o=Pe({row:Math.floor(qn/2),col:ls-1}),a=L(He()),{hydrated:r}=Pt(ey({algoKey:t,speed:e,seed:a,start:Bl(s),end:Bl(o),walls:ty(n)},{rows:qn,cols:ls})),i=L([]),l=L([]),c=L([]),u=Pe({visitedCount:0,pathLength:0}),d=S(()=>bo[t.value]);function h(I,re){return s.row===I&&s.col===re}function p(I,re){return o.row===I&&o.col===re}function g(){const I=Array.from({length:qn},()=>Array(ls).fill(0));for(const re of n){const[V,ne]=re.split(",").map(Number);I[V][ne]=1}return I}function b(){i.value=[],l.value=[],c.value=[]}function w(){u.visitedCount=0,u.pathLength=0}const v=un({speed:e,createGenerator:()=>(b(),w(),d.value.generator(g(),{...s},{...o})),applyStep:I=>{i.value=I.visited,l.value=I.frontier,c.value=I.path,u.visitedCount=I.visited.length,u.pathLength=I.path.length},clearStep:()=>{b(),w()}});function x(I,re){if(!v.canEdit.value||h(I,re)||p(I,re))return;const V=cs(I,re);n.has(V)?n.delete(V):n.add(V),v.isDone.value&&v.reset()}function $(){v.canEdit.value&&(n.clear(),v.reset())}function E(I,re){v.canEdit.value&&(p(I,re)||n.has(cs(I,re))||(s.row=I,s.col=re,v.reset()))}function D(I,re){v.canEdit.value&&(h(I,re)||n.has(cs(I,re))||(o.row=I,o.col=re,v.reset()))}function X(I=.25){if(!v.canEdit.value)return;const re=Ue(a.value);n.clear();for(let V=0;V<qn;V++)for(let ne=0;ne<ls;ne++)h(V,ne)||p(V,ne)||re.next()<I&&n.add(cs(V,ne));v.reset()}function le(){if(v.canEdit.value){n.clear();for(const I of Bx(qn,ls,s,o,Ue(a.value)))n.add(I);v.reset()}}function z(){v.canEdit.value&&(a.value=He(),le())}const B=["seed","start","end"].some(I=>r.has(I));r.has("walls")?(n.delete(cs(s.row,s.col)),n.delete(cs(o.row,o.col))):B||le();function P(){v.canEdit.value&&(a.value=He(),X())}return{rows:qn,cols:ls,speed:e,algoKey:t,walls:n,start:s,end:o,seed:a,visited:i,frontier:l,path:c,stats:u,currentAlgo:d,status:v.status,isRunning:v.isRunning,isPaused:v.isPaused,isDone:v.isDone,canEdit:v.canEdit,delayMs:v.delayMs,elapsedMs:v.elapsedMs,stepCount:v.stepCount,cursor:v.cursor,bufferedCount:v.bufferedCount,fullyBuffered:v.fullyBuffered,current:v.current,canStepBack:v.canStepBack,canStepForward:v.canStepForward,toggleWall:x,clearWalls:$,placeStart:E,placeEnd:D,randomizeWalls:X,shuffleWalls:P,newMaze:z,run:v.run,pause:v.pause,reset:v.reset,stepForward:v.stepForward,stepBack:v.stepBack,seek:v.seek,skipToEnd:v.skipToEnd}}const Vx={class:"grid grid-cols-2 gap-2"},zx=Q({__name:"PathfindingControls",props:{canEdit:{type:Boolean}},emits:["clear-walls","randomize-walls","new-maze"],setup(e,{emit:t}){const n=t;return(s,o)=>(y(),G(ke,{title:"Options"},{default:T(()=>[f("div",Vx,[A(pe,{variant:"neutral",class:"col-span-2",disabled:!e.canEdit,onClick:o[0]||(o[0]=a=>n("new-maze"))},{default:T(()=>[A(jt,{name:"shuffle"}),o[3]||(o[3]=j(" New maze ",-1))]),_:1},8,["disabled"]),A(pe,{variant:"neutral",disabled:!e.canEdit,onClick:o[1]||(o[1]=a=>n("randomize-walls"))},{default:T(()=>[A(jt,{name:"shuffle"}),o[4]||(o[4]=j(" Random walls ",-1))]),_:1},8,["disabled"]),A(pe,{variant:"neutral",disabled:!e.canEdit,onClick:o[2]||(o[2]=a=>n("clear-walls"))},{default:T(()=>[A(jt,{name:"trash"}),o[5]||(o[5]=j(" Clear walls ",-1))]),_:1},8,["disabled"])]),o[6]||(o[6]=f("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Walls, start and end lock while a search is running. ",-1))]),_:1}))}}),Ux={class:"mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2"},qx={class:"mb-3 grid grid-cols-3 gap-2"},Kx=["aria-label"],Wx=["data-key","tabindex","aria-label","onPointerdown","onPointerenter","onKeydown"],Gx={key:0,class:"flex h-[70%] w-[70%] items-center justify-center rounded-full bg-ok text-[8px] font-bold text-ink-inverse shadow"},Yx={key:1,class:"flex h-[70%] w-[70%] items-center justify-center rounded-full bg-danger text-[8px] font-bold text-ink-inverse shadow"},Xx=Q({__name:"GridCanvas",props:{rows:{},cols:{},walls:{},start:{},end:{},visited:{default:()=>[]},frontier:{default:()=>[]},path:{default:()=>[]},canEdit:{type:Boolean}},emits:["toggle-wall","place-start","place-end"],setup(e,{emit:t}){const n=e,s=t,o=(R,Z)=>`${R},${Z}`,a=L("wall"),r={wall:"Draw Walls",start:"Move Start",end:"Move End"},i=Object.entries(r),l=S(()=>new Set(n.visited.map(R=>o(R.row,R.col)))),c=S(()=>new Set(n.frontier.map(R=>o(R.row,R.col)))),u=S(()=>new Set(n.path.map(R=>o(R.row,R.col)))),d=S(()=>{const R=[];for(let Z=0;Z<n.rows;Z++){const he=[];for(let K=0;K<n.cols;K++)he.push({row:Z,col:K,key:o(Z,K)});R.push(he)}return R});function h(R,Z){return n.start.row===R&&n.start.col===Z}function p(R,Z){return n.end.row===R&&n.end.col===Z}const g=On([{tone:"blocked",label:"Wall"},{tone:"probe",label:"Frontier"},{tone:"settled",label:"Visited"},{tone:"trace",label:"Path"}]);function b(R){const Z=R.key;return n.walls.has(Z)?et.blocked:u.value.has(Z)?et.trace:c.value.has(Z)?et.probe:l.value.has(Z)?et.settled:"bg-surface-alt"}function w(R){return h(R.row,R.col)?"start":p(R.row,R.col)?"end":n.walls.has(R.key)?"wall":u.value.has(R.key)?"path":c.value.has(R.key)?"frontier":l.value.has(R.key)?"visited":"empty"}function v(R){return`Row ${R.row+1}, column ${R.col+1}, ${w(R)}`}const x=S(()=>`Pathfinding grid, ${r[a.value]} mode`),$=L(!1);let E=!0;function D(){$.value=!1}Os(()=>{window.addEventListener("pointerup",D),window.addEventListener("pointercancel",D)}),ti(()=>{window.removeEventListener("pointerup",D),window.removeEventListener("pointercancel",D)});const X=L({row:0,col:0}),le=L(null),z=(R,Z)=>Math.min(Math.max(R,0),Z-1);function B(R,Z){var he,K;X.value={row:R,col:Z},(K=(he=le.value)==null?void 0:he.querySelector(`[data-key="${R},${Z}"]`))==null||K.focus()}function P(R,Z,he){B(z(R.row+Z,n.rows),z(R.col+he,n.cols))}function I(R){if(n.canEdit){if(X.value={row:R.row,col:R.col},a.value==="start"){s("place-start",{row:R.row,col:R.col});return}if(a.value==="end"){s("place-end",{row:R.row,col:R.col});return}h(R.row,R.col)||p(R.row,R.col)||(E=!n.walls.has(R.key),s("toggle-wall",{row:R.row,col:R.col}),$.value=!0)}}function re(R,Z){var he,K;(K=(he=R.currentTarget).releasePointerCapture)==null||K.call(he,R.pointerId),I(Z)}function V(R){I(R),$.value=!1}function ne(R){if(!n.canEdit||a.value!=="wall"||!$.value||h(R.row,R.col)||p(R.row,R.col))return;n.walls.has(R.key)!==E&&s("toggle-wall",{row:R.row,col:R.col})}return(R,Z)=>(y(),G(ke,null,{default:T(()=>[f("div",Ux,[Z[1]||(Z[1]=f("h2",{class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},"Grid",-1)),A(Vn,{items:m(g)},null,8,["items"])]),f("div",qx,[(y(!0),k(W,null,oe(m(i),([he,K])=>(y(),G(pe,{key:he,variant:"toggle",active:a.value===he,disabled:!e.canEdit,onClick:ue=>a.value=he},{default:T(()=>[j(O(K),1)]),_:2},1032,["active","disabled","onClick"]))),128))]),f("div",{ref_key:"gridEl",ref:le,role:"grid","aria-label":x.value,"aria-describedby":"grid-help",class:J(["mx-auto grid w-full select-none gap-px rounded-xl bg-line p-1",e.canEdit?"touch-none":""]),style:wt({gridTemplateColumns:`repeat(${e.cols}, minmax(0, 1fr))`,gridTemplateRows:`repeat(${e.rows}, minmax(0, 1fr))`,aspectRatio:`${e.cols} / ${e.rows}`,maxWidth:`max(340px, 46vh * ${e.cols/e.rows})`}),onDragstart:Z[0]||(Z[0]=Ft(()=>{},["prevent"]))},[(y(!0),k(W,null,oe(d.value,(he,K)=>(y(),k("div",{key:K,role:"row",class:"contents"},[(y(!0),k(W,null,oe(he,ue=>(y(),k("div",{key:ue.key,role:"gridcell","data-key":ue.key,tabindex:X.value.row===ue.row&&X.value.col===ue.col?0:-1,"aria-label":v(ue),class:J(["relative flex items-center justify-center rounded-mark transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",[b(ue),e.canEdit?"cursor-pointer":"cursor-default"]]),onPointerdown:Ft(Se=>re(Se,ue),["prevent"]),onPointerenter:Se=>ne(ue),onKeydown:[Ct(Ft(Se=>P(ue,-1,0),["prevent"]),["up"]),Ct(Ft(Se=>P(ue,1,0),["prevent"]),["down"]),Ct(Ft(Se=>P(ue,0,-1),["prevent"]),["left"]),Ct(Ft(Se=>P(ue,0,1),["prevent"]),["right"]),Ct(Ft(Se=>B(ue.row,0),["prevent"]),["home"]),Ct(Ft(Se=>B(ue.row,e.cols-1),["prevent"]),["end"]),Ct(Ft(Se=>V(ue),["prevent"]),["space"]),Ct(Se=>V(ue),["enter"])]},[h(ue.row,ue.col)?(y(),k("span",Gx,"S")):p(ue.row,ue.col)?(y(),k("span",Yx,"E")):te("",!0)],42,Wx))),128))]))),128))],46,Kx),Z[2]||(Z[2]=f("p",{id:"grid-help",class:"mt-3 text-center text-xs text-ink-faint"}," Drag or press Space to draw walls. Arrow keys move, Enter places. Switch mode to relocate start/end. ",-1))]),_:1}))}}),Jx={class:"grid grid-cols-3 gap-2"},Qx={key:0,class:"mt-3 rounded-xl bg-ok-soft px-3 py-2 text-center text-sm font-semibold text-ok-ink"},Zx={key:1,class:"mt-3 rounded-xl bg-warn-soft px-3 py-2 text-center text-sm font-semibold text-warn-ink"},e1=Q({__name:"PathfindingStats",props:{visitedCount:{},pathLength:{},elapsedMs:{},status:{}},setup(e){const t=e,n=S(()=>`${(t.elapsedMs/1e3).toFixed(2)}s`),s=S(()=>t.status==="done"?"Finished":void 0),o=S(()=>[{label:"Visited",value:t.visitedCount.toLocaleString()},{label:"Path Length",value:t.pathLength.toLocaleString()},{label:"Elapsed",value:n.value}]),a=S(()=>t.status==="done"&&t.pathLength>0),r=S(()=>t.status==="done"&&t.pathLength===0),i=S(()=>Math.max(t.pathLength-1,0));return(l,c)=>(y(),G(ke,{title:"Stats"},{header:T(()=>[A(In,{status:e.status,label:s.value},null,8,["status","label"])]),default:T(()=>[f("div",Jx,[(y(!0),k(W,null,oe(o.value,u=>(y(),G(qt,{key:u.label,label:u.label,value:u.value},null,8,["label","value"]))),128))]),a.value?(y(),k("div",Qx," Path found ("+O(i.value)+" steps) ",1)):r.value?(y(),k("div",Zx," No path exists ")):te("",!0)]),_:1}))}}),t1=Q({__name:"PathfindingView",setup(e){const t=Hx();Ae(t.algoKey,()=>{t.isDone.value&&t.reset()});const n=S(()=>{const s=t.current.value;return s&&Ww(s,t.algoKey.value)});return(s,o)=>(y(),G(Xt,null,{stage:T(()=>[A(Xx,{rows:m(t).rows,cols:m(t).cols,walls:m(t).walls,start:m(t).start,end:m(t).end,visited:m(t).visited.value,frontier:m(t).frontier.value,path:m(t).path.value,"can-edit":m(t).canEdit.value,onToggleWall:o[0]||(o[0]=a=>m(t).toggleWall(a.row,a.col)),onPlaceStart:o[1]||(o[1]=a=>m(t).placeStart(a.row,a.col)),onPlaceEnd:o[2]||(o[2]=a=>m(t).placeEnd(a.row,a.col))},null,8,["rows","cols","walls","start","end","visited","frontier","path","can-edit"])]),transport:T(()=>[A(Jt,{speed:m(t).speed.value,"onUpdate:speed":o[3]||(o[3]=a=>m(t).speed.value=a),player:m(t),caption:n.value},null,8,["speed","player","caption"])]),readout:T(()=>[A(e1,{"visited-count":m(t).stats.visitedCount,"path-length":m(t).stats.pathLength,"elapsed-ms":m(t).elapsedMs.value,status:m(t).status.value},null,8,["visited-count","path-length","elapsed-ms","status"])]),setup:T(()=>[A(Fn,{modelValue:m(t).algoKey.value,"onUpdate:modelValue":o[4]||(o[4]=a=>m(t).algoKey.value=a),algorithms:m(bo),columns:3,disabled:!m(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(zx,{"can-edit":m(t).canEdit.value,onClearWalls:o[5]||(o[5]=a=>m(t).clearWalls()),onRandomizeWalls:o[6]||(o[6]=a=>m(t).shuffleWalls()),onNewMaze:o[7]||(o[7]=a=>m(t).newMaze())},null,8,["can-edit"])]),_:1}))}});let n1=1;function Ja(e){return{id:n1++,value:e,left:null,right:null}}function rt(e){return e?{id:e.id,value:e.value,left:rt(e.left),right:rt(e.right)}:null}function*$d(e,t){const n=rt(e);if(!n){const o=Ja(t);yield{tree:rt(o),visiting:o.id,phase:"inserted",done:!0};return}let s=n;for(;;)if(yield{tree:rt(n),visiting:s.id,phase:"searching",done:!1},t<s.value){if(!s.left){s.left=Ja(t),yield{tree:rt(n),visiting:s.left.id,phase:"inserted",done:!0};return}s=s.left}else{if(!s.right){s.right=Ja(t),yield{tree:rt(n),visiting:s.right.id,phase:"inserted",done:!0};return}s=s.right}}function*s1(e,t){const n=rt(e);let s=n,o=null;for(;s&&s.value!==t;)yield{tree:rt(n),visiting:s.id,phase:"searching",done:!1},o=s,s=t<s.value?s.left:s.right;if(!s){yield{tree:rt(n),visiting:null,phase:"not-found",done:!0};return}yield{tree:rt(n),visiting:s.id,phase:"removing",done:!1};const a=s.id;if(s.left&&s.right){let r=s,i=s.right;for(;i.left;)r=i,i=i.left;s.value=i.value,r.left===i?r.left=i.right:r.right=i.right}else{const r=s.left||s.right;if(!o){yield{tree:r?rt(r):null,visiting:null,phase:"deleted",done:!0};return}o.left===s?o.left=r:o.right=r}yield{tree:rt(n),visiting:a,phase:"deleted",done:!0}}function*o1(e,t){const n=rt(e);let s=n;for(;s;){if(yield{tree:rt(n),visiting:s.id,phase:"searching",done:!1},s.value===t){yield{tree:rt(n),visiting:s.id,phase:"found",done:!0};return}s=t<s.value?s.left:s.right}yield{tree:rt(n),visiting:null,phase:"not-found",done:!0}}function Wl(e){let t=null;for(const n of e)for(const s of $d(t,n))t=s.tree;return t}function Br(e){return e?[e.value,...Br(e.left),...Br(e.right)]:[]}function Sd(e,t){const n=Yn(e),s=Yn(e),o=Yn(e),a=Pe({comparisons:0,swaps:0}),r=Yn(null),i=S(()=>r.value!==null);function*l(g){var v;let b=0,w=0;for(const x of g)t.comparing(x)&&(b+=1),(v=t.swapping)!=null&&v.call(t,x)&&(w+=1),yield{step:x,comparisons:b,swaps:w,done:x.done}}const c=un({speed:t.speed,createGenerator:()=>r.value?l(r.value(n.value)):null,applyStep:({step:g,comparisons:b,swaps:w})=>{s.value=t.read(g),a.comparisons=b,a.swaps=w},clearStep:()=>{s.value=n.value,a.comparisons=0,a.swaps=0}}),u=S(()=>!c.isRunning.value);function d(){c.isPaused.value&&c.skipToEnd(),n.value=s.value}function h(g){u.value&&(d(),r.value=g,c.reset(),c.run())}function p(g){r.value=null,n.value=g,c.reset()}return Ae([s,c.status],()=>{(c.status.value==="idle"||c.status.value==="done")&&(o.value=s.value)},{flush:"sync"}),{shown:s,settled:o,stats:a,canEdit:u,hasOperation:i,step:S(()=>{var g;return((g=c.current.value)==null?void 0:g.step)??null}),start:h,commit:d,install:p,player:c}}function _d(e){const{status:t,isRunning:n,isPaused:s,isDone:o,cursor:a,bufferedCount:r,stepCount:i}=e,{canStepBack:l,canStepForward:c,run:u,pause:d,reset:h,seek:p}=e,{stepBack:g,stepForward:b,skipToEnd:w}=e;return{status:t,isRunning:n,isPaused:s,isDone:o,cursor:a,bufferedCount:r,stepCount:i,canStepBack:l,canStepForward:c,run:u,pause:d,reset:h,seek:p,stepBack:g,stepForward:b,skipToEnd:w}}function a1(){const e=L([...Dr.values]),t=L(60),n=L(null),s=L(null);Pt(Qv({values:e,speed:t}));const o=Sd(Wl(e.value),{speed:t,read:g=>g.tree,comparing:g=>g.phase==="searching"}),{player:a,step:r}=o;function i(g,b,w){o.canEdit.value&&(typeof b!="number"||!Number.isFinite(b)||(n.value=g,s.value=b,o.start(v=>w(v,b))))}const l=g=>i("insert",g,$d),c=g=>i("search",g,o1),u=g=>i("delete",g,s1);function d(g){n.value=null,s.value=null,o.install(g)}function h(){o.canEdit.value&&d(null)}function p(g){if(!o.canEdit.value)return;const b=Math.min(Math.max(0,Math.floor(g)),200),w=new Set,v=Ue(He());for(let x=0;w.size<b&&x<b*50+100;x++)w.add(v.int(1,999));d(Wl([...w]))}return Ae(o.settled,g=>{e.value=Br(g)}),{tree:o.shown,speed:t,stats:o.stats,visiting:S(()=>{var g;return((g=r.value)==null?void 0:g.visiting)??null}),phase:S(()=>{var g;return((g=r.value)==null?void 0:g.phase)??null}),operation:n,operand:s,step:r,canEdit:o.canEdit,hasOperation:o.hasOperation,insert:l,search:c,remove:u,clear:h,seed:p,..._d(a)}}const r1={class:"block"},i1=["disabled"],l1={class:"mt-3 grid grid-cols-3 gap-2"},c1={class:"mt-4 grid grid-cols-2 gap-2"},u1=Q({__name:"BstControls",props:{canEdit:{type:Boolean}},emits:["insert","search","remove","seed","clear"],setup(e,{emit:t}){const n=e,s=t,o=L(""),a=S(()=>String(o.value).trim()===""?!1:Number.isFinite(Number(o.value)));function r(){!a.value||!n.canEdit||(s("insert",Number(o.value)),o.value="")}function i(){!a.value||!n.canEdit||s("search",Number(o.value))}function l(){!a.value||!n.canEdit||(s("remove",Number(o.value)),o.value="")}return(c,u)=>(y(),G(ke,{title:"Change it"},{default:T(()=>[f("label",r1,[u[3]||(u[3]=f("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"},"Value",-1)),ws(f("input",{"onUpdate:modelValue":u[0]||(u[0]=d=>o.value=d),type:"number",placeholder:"e.g. 42",disabled:!e.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent disabled:cursor-not-allowed disabled:opacity-50",onKeyup:Ct(r,["enter"])},null,40,i1),[[ro,o.value]])]),f("div",l1,[A(pe,{variant:"primary",disabled:!e.canEdit||!a.value,onClick:r},{default:T(()=>[...u[4]||(u[4]=[j(" Insert ",-1)])]),_:1},8,["disabled"]),A(pe,{variant:"neutral",disabled:!e.canEdit||!a.value,onClick:i},{default:T(()=>[...u[5]||(u[5]=[j(" Search ",-1)])]),_:1},8,["disabled"]),A(pe,{variant:"danger",disabled:!e.canEdit||!a.value,onClick:l},{default:T(()=>[...u[6]||(u[6]=[j(" Delete ",-1)])]),_:1},8,["disabled"])]),f("div",c1,[A(pe,{variant:"neutral",disabled:!e.canEdit,onClick:u[1]||(u[1]=d=>s("seed",10))},{default:T(()=>[...u[7]||(u[7]=[j(" Random tree ",-1)])]),_:1},8,["disabled"]),A(pe,{variant:"neutral",disabled:!e.canEdit,onClick:u[2]||(u[2]=d=>s("clear"))},{default:T(()=>[...u[8]||(u[8]=[j(" Clear ",-1)])]),_:1},8,["disabled"])])]),_:1}))}}),d1=["viewBox"],h1=["x1","y1","x2","y2"],p1=["cx","cy"],f1=["x","y"],Ed=Q({__name:"TreeDiagram",props:{nodes:{},edges:{},viewBoxWidth:{default:600},viewBoxHeight:{default:320}},setup(e){const t=e,n={default:{fill:at.idle,stroke:vt.idle},visiting:{fill:at.probe,stroke:vt.probe},removing:{fill:at.active,stroke:vt.active},inserted:{fill:at.settled,stroke:vt.settled}};function s(a){return n[a??"default"]??n.default}function o(a){return t.nodes.find(r=>r.id===a)}return(a,r)=>(y(),k("svg",{viewBox:`0 0 ${e.viewBoxWidth} ${e.viewBoxHeight}`,class:"h-full w-full",preserveAspectRatio:"xMidYMin meet"},[(y(!0),k(W,null,oe(e.edges,(i,l)=>{var c,u,d,h;return y(),k("line",{key:`edge-${l}`,x1:(c=o(i.from))==null?void 0:c.x,y1:(u=o(i.from))==null?void 0:u.y,x2:(d=o(i.to))==null?void 0:d.x,y2:(h=o(i.to))==null?void 0:h.y,class:"stroke-line","stroke-width":"2"},null,8,h1)}),128)),(y(!0),k(W,null,oe(e.nodes,i=>(y(),k("g",{key:i.id},[f("circle",{cx:i.x,cy:i.y,r:"18","stroke-width":"2",class:J(["transition-all duration-300",[s(i.state).fill,s(i.state).stroke]])},null,10,p1),f("text",{x:i.x,y:i.y,"text-anchor":"middle","dominant-baseline":"central",class:"select-none fill-ink-inverse text-xs font-semibold"},O(i.value),9,f1)]))),128))],8,d1))}}),m1={class:"av-stage flex items-center justify-center rounded-xl bg-surface-alt p-3"},g1={key:0,class:"text-sm text-ink-faint"},b1={class:"grid grid-cols-2 gap-2"},Gl=50,Yl=60,Qa=40,Xl=40,v1=Q({__name:"BstView",setup(e){const t=a1();function n(d){const h=[],p=[];let g=0;function b(w,v){if(!w)return;b(w.left,v+1);const x=Qa+g*Gl,$=Xl+v*Yl;g+=1,h.push({id:w.id,x,y:$,value:w.value,node:w,depth:v}),b(w.right,v+1),w.left&&p.push({from:w.id,to:w.left.id}),w.right&&p.push({from:w.id,to:w.right.id})}return b(d,0),{nodes:h,edges:p,slotCount:g}}const s=S(()=>n(t.tree.value)),o=S(()=>s.value.nodes.map(d=>({id:d.id,x:d.x,y:d.y,value:d.value,state:d.id===t.visiting.value?a(t.phase.value):"default"})));function a(d){return d==="searching"?"visiting":d==="removing"?"removing":d==="inserted"||d==="deleted"||d==="found"?"inserted":"default"}const r=S(()=>s.value.edges),i=S(()=>Math.max(Qa*2,Qa*2+(s.value.slotCount-1)*Gl)),l=S(()=>{const d=s.value.nodes.reduce((h,p)=>Math.max(h,p.depth),0);return Math.max(200,Xl*2+d*Yl)}),c=S(()=>t.tree.value===null),u=S(()=>{const d=t.step.value,h=t.operand.value,p=t.operation.value;return!d||h===null||p===null?null:Yw(d,h,p)});return(d,h)=>(y(),G(Xt,{"setup-first":""},{stage:T(()=>[A(ke,{title:"Tree"},{default:T(()=>[f("div",m1,[c.value?(y(),k("p",g1," The tree is empty — insert a value to get started. ")):(y(),G(Ed,{key:1,nodes:o.value,edges:r.value,"view-box-width":i.value,"view-box-height":l.value},null,8,["nodes","edges","view-box-width","view-box-height"]))])]),_:1})]),transport:T(()=>[A(Jt,{speed:m(t).speed.value,"onUpdate:speed":h[0]||(h[0]=p=>m(t).speed.value=p),player:m(t),caption:u.value,blocked:!m(t).hasOperation.value,hint:"Insert, search for or delete a value to see how the tree handles it."},null,8,["speed","player","caption","blocked"])]),readout:T(()=>[A(ke,{title:"Stats"},{header:T(()=>[A(In,{status:m(t).status.value},null,8,["status"])]),default:T(()=>[f("div",b1,[A(qt,{label:"Comparisons",value:String(m(t).stats.comparisons)},null,8,["value"]),A(qt,{label:"Steps",value:String(m(t).stepCount.value)},null,8,["value"])])]),_:1})]),setup:T(()=>[A(u1,{"can-edit":m(t).canEdit.value,onInsert:h[1]||(h[1]=p=>m(t).insert(p)),onSearch:h[2]||(h[2]=p=>m(t).search(p)),onRemove:h[3]||(h[3]=p=>m(t).remove(p)),onSeed:h[4]||(h[4]=p=>m(t).seed(p)),onClear:h[5]||(h[5]=p=>m(t).clear())},null,8,["can-edit"])]),_:1}))}});function Hr(e,t,n){return n?e<t:e>t}function*Cd(e,t,n){const s=[...e,t];let o=s.length-1;for(;o>0;){const a=o-1>>1;if(yield{heap:[...s],comparing:[o,a],swapping:[],done:!1},Hr(s[o],s[a],n))[s[o],s[a]]=[s[a],s[o]],yield{heap:[...s],comparing:[],swapping:[o,a],done:!1},o=a;else break}yield{heap:[...s],comparing:[],swapping:[],done:!0}}function Za(e,t){let n=[];for(const s of e)for(const o of Cd(n,s,t))n=o.heap;return n}function*y1(e,t){if(e.length===0){yield{heap:[],comparing:[],swapping:[],done:!0,extracted:null};return}const n=[...e],s=n[0],o=n.pop();if(n.length===0){yield{heap:[],comparing:[],swapping:[],done:!0,extracted:s};return}n[0]=o;let a=0;const r=n.length;for(;;){const i=2*a+1,l=2*a+2;let c=a;if(i<r&&(yield{heap:[...n],comparing:[c,i],swapping:[],done:!1},Hr(n[i],n[c],t)&&(c=i)),l<r&&(yield{heap:[...n],comparing:[c,l],swapping:[],done:!1},Hr(n[l],n[c],t)&&(c=l)),c===a)break;[n[a],n[c]]=[n[c],n[a]],yield{heap:[...n],comparing:[],swapping:[a,c],done:!1},a=c}yield{heap:[...n],comparing:[],swapping:[],done:!0,extracted:s}}const Jl=[];function w1(){const e=L(!0),t=L([...Lr.values]),n=L(60);Pt(Zv({values:t,isMinHeap:e,speed:n}));const s=Sd(Za(t.value,e.value),{speed:n,read:d=>d.heap,comparing:d=>d.comparing.length>0,swapping:d=>d.swapping.length>0}),{player:o,step:a}=s;function r(d){if(typeof d!="number"||!Number.isFinite(d))return;const h=e.value;s.start(p=>Cd(p,d,h))}function i(){const d=e.value;s.start(h=>y1(h,d))}function l(){s.canEdit.value&&(s.commit(),e.value=!e.value,s.install(Za(s.shown.value,e.value)))}function c(){s.canEdit.value&&s.install([])}function u(d){if(!s.canEdit.value)return;const h=Math.min(Math.max(0,Math.floor(d)),200),p=Ue(He());s.install(Za(Array.from({length:h},()=>p.int(1,99)),e.value))}return Ae(s.settled,d=>{t.value=[...d]}),{heap:s.shown,isMinHeap:e,speed:n,comparing:S(()=>{var d;return((d=a.value)==null?void 0:d.comparing)??Jl}),swapping:S(()=>{var d;return((d=a.value)==null?void 0:d.swapping)??Jl}),stats:s.stats,step:a,canEdit:s.canEdit,hasOperation:s.hasOperation,insert:r,extractRoot:i,toggleMode:l,clear:c,seed:u,..._d(o)}}const x1={class:"mb-4 flex items-center justify-between rounded-xl bg-surface-alt p-2"},k1={class:"grid grid-cols-2 gap-1"},$1={class:"block"},S1=["disabled"],_1={class:"mt-3 grid grid-cols-2 gap-2"},E1={class:"mt-4 grid grid-cols-2 gap-2"},C1=Q({__name:"HeapControls",props:{canEdit:{type:Boolean},isMinHeap:{type:Boolean}},emits:["insert","extract","toggle-mode","seed","clear"],setup(e,{emit:t}){const n=e,s=t,o=L(""),a=S(()=>String(o.value).trim()===""?!1:Number.isFinite(Number(o.value)));function r(){!a.value||!n.canEdit||(s("insert",Number(o.value)),o.value="")}return(i,l)=>(y(),G(ke,{title:"Change it"},{default:T(()=>[f("div",x1,[l[8]||(l[8]=f("span",{class:"pl-2 text-sm font-medium text-ink-muted"},"Mode",-1)),f("div",k1,[A(pe,{variant:"toggle",active:e.isMinHeap,disabled:!e.canEdit,onClick:l[0]||(l[0]=c=>!e.isMinHeap&&s("toggle-mode"))},{default:T(()=>[...l[6]||(l[6]=[j(" Min ",-1)])]),_:1},8,["active","disabled"]),A(pe,{variant:"toggle",active:!e.isMinHeap,disabled:!e.canEdit,onClick:l[1]||(l[1]=c=>e.isMinHeap&&s("toggle-mode"))},{default:T(()=>[...l[7]||(l[7]=[j(" Max ",-1)])]),_:1},8,["active","disabled"])])]),f("label",$1,[l[9]||(l[9]=f("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"},"Value",-1)),ws(f("input",{"onUpdate:modelValue":l[2]||(l[2]=c=>o.value=c),type:"number",placeholder:"e.g. 42",disabled:!e.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent disabled:cursor-not-allowed disabled:opacity-50",onKeyup:Ct(r,["enter"])},null,40,S1),[[ro,o.value]])]),f("div",_1,[A(pe,{variant:"primary",disabled:!e.canEdit||!a.value,onClick:r},{default:T(()=>[...l[10]||(l[10]=[j(" Insert ",-1)])]),_:1},8,["disabled"]),A(pe,{variant:"danger",disabled:!e.canEdit,onClick:l[3]||(l[3]=c=>s("extract"))},{default:T(()=>[j(" Extract "+O(e.isMinHeap?"Min":"Max"),1)]),_:1},8,["disabled"])]),f("div",E1,[A(pe,{variant:"neutral",disabled:!e.canEdit,onClick:l[4]||(l[4]=c=>s("seed",10))},{default:T(()=>[...l[11]||(l[11]=[j(" Random heap ",-1)])]),_:1},8,["disabled"]),A(pe,{variant:"neutral",disabled:!e.canEdit,onClick:l[5]||(l[5]=c=>s("clear"))},{default:T(()=>[...l[12]||(l[12]=[j(" Clear ",-1)])]),_:1},8,["disabled"])])]),_:1}))}}),A1={class:"av-stage flex items-center justify-center rounded-xl bg-surface-alt p-3"},O1={key:0,class:"text-sm text-ink-faint"},T1={class:"flex flex-col gap-4"},M1={key:0,class:"text-sm text-ink-faint"},I1={key:1,class:"flex flex-wrap gap-1.5"},j1={class:"w-full bg-surface-raised/70 py-0.5 text-center text-[10px] font-medium text-ink-muted"},R1={class:"nums py-1 font-mono text-sm font-semibold text-ink"},D1={class:"grid grid-cols-3 gap-2"},Ql=50,Zl=60,er=40,ec=40,L1=Q({__name:"HeapView",setup(e){const t={visiting:Xe.probe,inserted:Xe.settled,removing:Xe.rejected,default:"border-line"},n={visiting:kt.probe,inserted:kt.settled,removing:kt.rejected,default:"bg-surface-alt"},s=w1();function o(p){const g=[],b=[];let w=0;const v=p.length;function x($,E){if($>=v)return;const D=2*$+1,X=2*$+2;x(D,E+1);const le=er+w*Ql,z=ec+E*Zl;w+=1,g.push({id:$,x:le,y:z,value:p[$],depth:E}),x(X,E+1),D<v&&b.push({from:$,to:D}),X<v&&b.push({from:$,to:X})}return x(0,0),{nodes:g,edges:b,slotCount:w}}const a=S(()=>o(s.heap.value));function r(p){return s.comparing.value.includes(p)?"visiting":s.swapping.value.includes(p)?"inserted":"default"}const i=S(()=>a.value.nodes.map(p=>({id:p.id,x:p.x,y:p.y,value:p.value,state:r(p.id)}))),l=S(()=>a.value.edges),c=S(()=>Math.max(er*2,er*2+(a.value.slotCount-1)*Ql)),u=S(()=>{const p=a.value.nodes.reduce((g,b)=>Math.max(g,b.depth),0);return Math.max(200,ec*2+p*Zl)}),d=S(()=>s.heap.value.length===0),h=S(()=>{const p=s.step.value;return p&&Xw(p,s.isMinHeap.value)});return(p,g)=>(y(),G(Xt,{"setup-first":""},{stage:T(()=>[A(ke,{title:"Heap"},{default:T(()=>[f("div",A1,[d.value?(y(),k("p",O1," The heap is empty — insert a value to get started. ")):(y(),G(Ed,{key:1,nodes:i.value,edges:l.value,"view-box-width":c.value,"view-box-height":u.value},null,8,["nodes","edges","view-box-width","view-box-height"]))])]),_:1})]),transport:T(()=>[A(Jt,{speed:m(s).speed.value,"onUpdate:speed":g[0]||(g[0]=b=>m(s).speed.value=b),player:m(s),caption:h.value,blocked:!m(s).hasOperation.value,hint:"Insert a value, or take the top one, to see the heap repair itself."},null,8,["speed","player","caption","blocked"])]),readout:T(()=>[f("div",T1,[A(ke,{title:"Backing Array"},{default:T(()=>[d.value?(y(),k("div",M1,"Empty.")):(y(),k("div",I1,[(y(!0),k(W,null,oe(m(s).heap.value,(b,w)=>(y(),k("div",{key:w,class:J(["flex w-12 flex-col items-center overflow-hidden rounded-lg border transition-colors",[t[r(w)],n[r(w)]]])},[f("div",j1,O(w),1),f("div",R1,O(b),1)],2))),128))]))]),_:1}),A(ke,{title:"Stats"},{header:T(()=>[A(In,{status:m(s).status.value},null,8,["status"])]),default:T(()=>[f("div",D1,[A(qt,{label:"Comparisons",value:String(m(s).stats.comparisons)},null,8,["value"]),A(qt,{label:"Swaps",value:String(m(s).stats.swaps)},null,8,["value"]),A(qt,{label:"Steps",value:String(m(s).stepCount.value)},null,8,["value"])])]),_:1})])]),setup:T(()=>[A(C1,{"can-edit":m(s).canEdit.value,"is-min-heap":m(s).isMinHeap.value,onInsert:g[1]||(g[1]=b=>m(s).insert(b)),onExtract:g[2]||(g[2]=b=>m(s).extractRoot()),onToggleMode:g[3]||(g[3]=b=>m(s).toggleMode()),onSeed:g[4]||(g[4]=b=>m(s).seed(b)),onClear:g[5]||(g[5]=b=>m(s).clear())},null,8,["can-edit","is-min-heap"])]),_:1}))}}),N1=10;function P1(){const e=L({nodes:[],edges:[],adjacency:new Map}),t=L("bfs"),n=L(null),s=L(60),o=L(He()),a=Pe({visited:[],frontier:[],current:null}),r=Pe({visitedCount:0,totalNodes:0}),i=S(()=>vo[t.value]),l=S(()=>{const v=new Map,x=new Set(a.visited),$=new Set(a.frontier);for(const E of e.value.nodes)E.id===a.current?v.set(E.id,"current"):x.has(E.id)?v.set(E.id,"visited"):$.has(E.id)&&v.set(E.id,"frontier");return v}),c=S(()=>{const v=new Map,x=new Set(a.visited);for(const $ of e.value.edges)x.has($.from)&&x.has($.to)&&v.set($.id,"visited");return v});function u(){a.visited=[],a.frontier=[],a.current=null}function d(){r.visitedCount=0,r.totalNodes=e.value.nodes.length}const h=un({speed:s,createGenerator:()=>n.value===null?null:(u(),d(),i.value.generator(e.value.adjacency,n.value)),applyStep:v=>{a.visited=v.visited,a.frontier=v.frontier,a.current=v.current,r.visitedCount=v.visited.length},clearStep:()=>{u(),d()}});function p(v=!1){var $;e.value=ad(N1,Ue(o.value)),v&&n.value!==null&&e.value.adjacency.has(n.value)||(n.value=(($=e.value.nodes[0])==null?void 0:$.id)??null),h.reset()}function g(v){h.canEdit.value&&e.value.adjacency.has(v)&&(n.value=v)}function b(){h.canEdit.value&&(o.value=He(),p())}const{hydrated:w}=Pt(ny({algoKey:t,speed:s,seed:o,startId:n}));return p(w.has("start")),{graph:e,algoKey:t,startId:n,speed:s,seed:o,highlights:a,nodeTone:l,edgeTone:c,stats:r,currentAlgo:i,status:h.status,isRunning:h.isRunning,isPaused:h.isPaused,isDone:h.isDone,canEdit:h.canEdit,delayMs:h.delayMs,elapsedMs:h.elapsedMs,stepCount:h.stepCount,cursor:h.cursor,bufferedCount:h.bufferedCount,fullyBuffered:h.fullyBuffered,current:h.current,canStepBack:h.canStepBack,canStepForward:h.canStepForward,generate:p,randomizeSeed:b,setStart:g,run:h.run,pause:h.pause,reset:h.reset,stepForward:h.stepForward,stepBack:h.stepBack,seek:h.seek,skipToEnd:h.skipToEnd}}const F1=Q({__name:"GraphControls",props:{canEdit:{type:Boolean}},emits:["generate"],setup(e,{emit:t}){const n=t;return(s,o)=>(y(),G(ke,{title:"Options"},{default:T(()=>[A(pe,{variant:"neutral",class:"w-full",disabled:!e.canEdit,onClick:o[0]||(o[0]=a=>n("generate"))},{default:T(()=>[A(jt,{name:"shuffle"}),o[1]||(o[1]=j(" New graph ",-1))]),_:1},8,["disabled"]),o[2]||(o[2]=f("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Pick a node in the diagram to set the start point. ",-1))]),_:1}))}}),Ro={idle:"idle",frontier:"probe",current:"active",visited:"settled"},B1={idle:at.idle,frontier:at.probe,current:at.active,visited:at.settled,considering:at.probe,accepted:at.settled,rejected:at.rejected},H1={idle:vt.idle,frontier:vt.probe,current:vt.active,visited:vt.settled,considering:vt.probe,accepted:vt.settled,rejected:vt.rejected},V1=On([{tone:Ro.idle,label:"Unvisited"},{tone:Ro.frontier,label:"Frontier"},{tone:Ro.current,label:"Current"},{tone:Ro.visited,label:"Visited"}]),z1={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},U1={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},q1={class:"av-stage flex items-center justify-center rounded-xl bg-surface-alt p-3"},K1=["aria-label"],W1=["x1","y1","x2","y2","stroke-width"],G1=["x","y"],Y1=["x","y"],X1=["tabindex","aria-disabled","aria-pressed","aria-label","onClick","onKeydown"],J1=["cx","cy","stroke-width"],Q1=["x","y"],Z1=["x","y"],ek={class:"mt-3 text-center text-xs text-ink-faint"},Ad=Q({__name:"GraphCanvas",props:{nodes:{},edges:{},nodeTone:{default:()=>new Map},edgeTone:{default:()=>new Map},nodeBadge:{default:()=>new Map},showWeights:{type:Boolean,default:!1},legend:{default:()=>V1},title:{default:"Graph"},hint:{default:"Click a node to set the traversal start point."},startId:{default:null},canEdit:{type:Boolean,default:!1}},emits:["set-start"],setup(e,{emit:t}){const n=e,s=t,o=S(()=>new Map(n.nodes.map(h=>[h.id,h]))),a=S(()=>{const h=new Map;for(const p of n.edges){const g=o.value.get(p.from),b=o.value.get(p.to);g&&b&&h.set(p.id,{x:(g.x+b.x)/2,y:(g.y+b.y)/2})}return h});function r(h){return B1[n.nodeTone.get(h)??"idle"]}function i(h){return H1[n.edgeTone.get(h.id)??"idle"]}function l(h){return n.edgeTone.get(h.id)==="accepted"?3:2}function c(h){const p=n.edges.filter(b=>b.from===h.id||b.to===h.id).map(b=>{const w=o.value.get(b.from===h.id?b.to:b.from);return`${w==null?void 0:w.label}${n.showWeights?` at ${b.weight}`:""}`}),g=h.id===n.startId?", the starting point":"";return`${h.label}${g}, linked to ${p.length?p.join(", "):"nothing"}`}const u=S(()=>`Graph with ${n.nodes.length} nodes and ${n.edges.length} links`);function d(h){n.canEdit&&s("set-start",h)}return(h,p)=>(y(),G(ke,null,{default:T(()=>[f("div",z1,[f("h2",U1,O(e.title),1),A(Vn,{items:e.legend},null,8,["items"])]),f("div",q1,[(y(),k("svg",{viewBox:"0 0 400 400",class:"h-full w-full",role:"group","aria-label":u.value},[(y(!0),k(W,null,oe(e.edges,g=>{var b,w,v,x;return y(),k("line",{key:g.id,x1:(b=o.value.get(g.from))==null?void 0:b.x,y1:(w=o.value.get(g.from))==null?void 0:w.y,x2:(v=o.value.get(g.to))==null?void 0:v.x,y2:(x=o.value.get(g.to))==null?void 0:x.y,"stroke-width":l(g),class:J(i(g))},null,10,W1)}),128)),e.showWeights?(y(!0),k(W,{key:0},oe(e.edges,g=>(y(),k("g",{key:`w-${g.id}`},[g.weight!==void 0&&a.value.get(g.id)?(y(),k(W,{key:0},[f("rect",{x:a.value.get(g.id).x-10,y:a.value.get(g.id).y-7,width:"20",height:"14",rx:"3",class:"fill-surface-alt"},null,8,G1),f("text",{x:a.value.get(g.id).x,y:a.value.get(g.id).y,"text-anchor":"middle","dominant-baseline":"central",class:"pointer-events-none select-none fill-ink-muted text-[9px] font-semibold"},O(g.weight),9,Y1)],64)):te("",!0)]))),128)):te("",!0),(y(!0),k(W,null,oe(e.nodes,g=>(y(),k("g",{key:g.id,class:J(["av-node",e.canEdit?"cursor-pointer":""]),role:"button",tabindex:e.canEdit?0:-1,"aria-disabled":!e.canEdit,"aria-pressed":g.id===e.startId,"aria-label":c(g),onClick:b=>d(g.id),onKeydown:[Ct(Ft(b=>d(g.id),["prevent"]),["enter"]),Ct(Ft(b=>d(g.id),["prevent"]),["space"])]},[f("circle",{cx:g.x,cy:g.y,r:"16","stroke-width":g.id===e.startId?3:0,class:J(["transition-colors duration-150 ease-out",[r(g.id),g.id===e.startId?"stroke-accent":"stroke-transparent"]])},null,10,J1),f("text",{x:g.x,y:g.y,"text-anchor":"middle","dominant-baseline":"central",class:"pointer-events-none select-none fill-ink-inverse text-[10px] font-semibold"},O(g.label),9,Q1),e.nodeBadge.get(g.id)!==void 0?(y(),k("text",{key:0,x:g.x,y:g.y+27,"text-anchor":"middle",class:"pointer-events-none select-none fill-ink-muted stroke-surface-alt text-[9px] font-medium [paint-order:stroke]","stroke-width":"4"},O(e.nodeBadge.get(g.id)),9,Z1)):te("",!0)],42,X1))),128))],8,K1))]),f("p",ek,O(e.hint),1)]),_:1}))}}),tk={class:"grid grid-cols-3 gap-2"},nk=Q({__name:"GraphStats",props:{visitedCount:{},totalNodes:{},steps:{},elapsedMs:{},status:{}},setup(e){const t=e,n=S(()=>`${(t.elapsedMs/1e3).toFixed(2)}s`),s=S(()=>[{label:"Visited",value:`${t.visitedCount} / ${t.totalNodes}`},{label:"Steps",value:t.steps.toLocaleString()},{label:"Elapsed",value:n.value}]);return(o,a)=>(y(),G(ke,{title:"Stats"},{header:T(()=>[A(In,{status:e.status},null,8,["status"])]),default:T(()=>[f("div",tk,[(y(!0),k(W,null,oe(s.value,r=>(y(),G(qt,{key:r.label,label:r.label,value:r.value},null,8,["label","value"]))),128))])]),_:1}))}}),sk=Q({__name:"GraphView",setup(e){const t=P1();Ae(t.algoKey,()=>{t.isDone.value&&t.reset()});const n=S(()=>new Map(t.graph.value.nodes.map(o=>[o.id,o.label]))),s=S(()=>{const o=t.current.value;return o?Gw(o,t.algoKey.value,a=>n.value.get(a)??String(a)):null});return(o,a)=>(y(),G(Xt,null,{stage:T(()=>[A(Ad,{nodes:m(t).graph.value.nodes,edges:m(t).graph.value.edges,"node-tone":m(t).nodeTone.value,"edge-tone":m(t).edgeTone.value,"start-id":m(t).startId.value,"can-edit":m(t).canEdit.value,onSetStart:a[0]||(a[0]=r=>m(t).setStart(r))},null,8,["nodes","edges","node-tone","edge-tone","start-id","can-edit"])]),transport:T(()=>[A(Jt,{speed:m(t).speed.value,"onUpdate:speed":a[1]||(a[1]=r=>m(t).speed.value=r),player:m(t),caption:s.value,blocked:m(t).startId.value===null},null,8,["speed","player","caption","blocked"])]),readout:T(()=>[A(nk,{"visited-count":m(t).stats.visitedCount,"total-nodes":m(t).stats.totalNodes,steps:m(t).stepCount.value,"elapsed-ms":m(t).elapsedMs.value,status:m(t).status.value},null,8,["visited-count","total-nodes","steps","elapsed-ms","status"])]),setup:T(()=>[A(Fn,{modelValue:m(t).algoKey.value,"onUpdate:modelValue":a[2]||(a[2]=r=>m(t).algoKey.value=r),algorithms:m(vo),title:"Traversal Algorithm",disabled:!m(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(F1,{"can-edit":m(t).canEdit.value,onGenerate:a[3]||(a[3]=r=>m(t).randomizeSeed())},null,8,["can-edit"])]),_:1}))}}),ok=`
'use strict';

function toNumberArray(value, cap) {
  if (!Array.isArray(value)) return [];
  var out = [];
  var limit = Math.min(value.length, cap);
  for (var i = 0; i < limit; i++) {
    var n = Number(value[i]);
    out.push(isFinite(n) ? n : 0);
  }
  return out;
}

function toCount(value) {
  var n = Number(value);
  return isFinite(n) && n >= 0 ? Math.floor(n) : 0;
}

function normalize(raw, cap) {
  if (!raw || typeof raw !== 'object') return null;
  var step = {
    array: toNumberArray(raw.array, cap),
    comparing: toNumberArray(raw.comparing, cap),
    swapping: toNumberArray(raw.swapping, cap),
    sorted: toNumberArray(raw.sorted, cap),
    comparisons: toCount(raw.comparisons),
    swaps: toCount(raw.swaps),
    done: raw.done === true
  };
  var line = Number(raw.line);
  if (isFinite(line) && line >= 0) step.line = Math.floor(line);
  return step;
}

self.onmessage = function (event) {
  var data = event.data || {};
  var cap = data.arrayCap || 500;

  try {
    var factory = new Function(
      '"use strict";' + data.code + '\\n;return typeof run === "function" ? run : null;'
    );
    var runFn = factory();

    if (typeof runFn !== 'function') {
      self.postMessage({
        type: 'sandbox:error',
        message: 'No run function found. Define: function* run(input) { ... }'
      });
      return;
    }

    var iterator = runFn(data.input.slice());
    if (!iterator || typeof iterator.next !== 'function') {
      self.postMessage({
        type: 'sandbox:error',
        message: 'run did not return a generator. Declare it with function* and use yield.'
      });
      return;
    }

    var started = Date.now();
    var count = 0;
    var batch = [];
    var reason = 'complete';

    for (;;) {
      if (count >= data.maxSteps) { reason = 'step-budget'; break; }
      if (Date.now() - started > data.maxMs) { reason = 'time-budget'; break; }

      var result = iterator.next();
      if (result.done) { reason = 'complete'; break; }

      var step = normalize(result.value, cap);
      if (step === null) {
        self.postMessage({
          type: 'sandbox:error',
          message: 'Step ' + count + ' was not an object. Yield a snapshot object.'
        });
        return;
      }

      batch.push(step);
      count++;

      if (batch.length >= data.batchSize) {
        self.postMessage({ type: 'sandbox:steps', steps: batch });
        batch = [];
      }

      // A terminal snapshot ends the run without asking for one more value,
      // matching how useStepPlayer treats \`done\` on the built-in generators.
      if (step.done) { reason = 'complete'; break; }
    }

    if (batch.length) self.postMessage({ type: 'sandbox:steps', steps: batch });
    self.postMessage({ type: 'sandbox:done', reason: reason, count: count });
  } catch (err) {
    self.postMessage({
      type: 'sandbox:error',
      message: String((err && err.message) || err)
    });
  }
};
`,ak="<\/script>",rk=`<!doctype html>
<html>
<head><meta charset="utf-8"></head>
<body>
<script>
(function () {
  'use strict';
  var worker = null;

  function reply(message) {
    // '*' as targetOrigin: this document has an opaque origin and cannot name
    // the parent's. The parent authenticates by event.source instead.
    parent.postMessage(message, '*');
  }

  function cleanup() {
    if (worker) {
      try { worker.terminate(); } catch (e) { /* already gone */ }
      worker = null;
    }
  }

  window.addEventListener('message', function (event) {
    var data = event.data || {};

    if (data.type === 'sandbox:run') {
      cleanup();
      try {
        var blob = new Blob([data.workerSource], { type: 'application/javascript' });
        var url = URL.createObjectURL(blob);
        worker = new Worker(url);
        URL.revokeObjectURL(url);

        worker.onmessage = function (ev) { reply(ev.data); };
        worker.onerror = function (ev) {
          reply({ type: 'sandbox:error', message: (ev && ev.message) || 'worker failed' });
        };

        worker.postMessage({
          code: data.code,
          input: data.input,
          maxSteps: data.maxSteps,
          maxMs: data.maxMs,
          batchSize: data.batchSize,
          arrayCap: data.arrayCap
        });
        reply({ type: 'sandbox:started' });
      } catch (err) {
        reply({
          type: 'sandbox:error',
          message: 'This browser blocked the sandboxed worker: ' + String((err && err.message) || err)
        });
      }
      return;
    }

    if (data.type === 'sandbox:kill') {
      cleanup();
      reply({ type: 'sandbox:killed' });
    }
  });

  reply({ type: 'sandbox:ready' });
})();
${ak}
</body>
</html>`;function zs(e){return typeof e=="number"&&Number.isFinite(e)}function tr(e,t,n){if(e===void 0)return[];if(!Array.isArray(e))return`${n} must be an array of indices`;if(e.length>co)return`${n} has too many entries`;const s=[];for(const o of e){if(!zs(o)||!Number.isInteger(o))return`${n} must contain whole numbers`;if(o<0||o>=t)return`${n} contains index ${o}, outside the array (0..${t-1})`;s.push(o)}return s}function ik(e){if(e===null||typeof e!="object")return{ok:!1,reason:"step is not an object"};const t=e;if(!Array.isArray(t.array))return{ok:!1,reason:"step.array must be an array"};if(t.array.length>co)return{ok:!1,reason:`step.array has ${t.array.length} entries, over the ${co} limit`};const n=[];for(const i of t.array){if(!zs(i))return{ok:!1,reason:"step.array must contain finite numbers"};n.push(i)}const s=tr(t.comparing,n.length,"step.comparing");if(typeof s=="string")return{ok:!1,reason:s};const o=tr(t.swapping,n.length,"step.swapping");if(typeof o=="string")return{ok:!1,reason:o};const a=tr(t.sorted,n.length,"step.sorted");if(typeof a=="string")return{ok:!1,reason:a};if(t.comparisons!==void 0&&!zs(t.comparisons))return{ok:!1,reason:"step.comparisons must be a number"};if(t.swaps!==void 0&&!zs(t.swaps))return{ok:!1,reason:"step.swaps must be a number"};const r={array:n,comparing:s,swapping:o,sorted:a,comparisons:Math.max(0,Math.floor(t.comparisons??0)),swaps:Math.max(0,Math.floor(t.swaps??0)),done:t.done===!0};return zs(t.line)&&t.line>=0&&(r.line=Math.floor(t.line)),{ok:!0,step:r}}class Od extends Error{constructor(t){super(t),this.name="SandboxError"}}function*lk(e){for(const t of e)yield t}function ck(e){const t=e.maxSteps??gi,n=e.maxMs??Kv,s=e.silenceMs??Wv,o=[];let a=0,r=null;const i=Date.now();let l=null,c=null,u=!1,d,h;const p=new Promise(($,E)=>{d=$,h=E});function g(){var $;if(c!==null&&(clearTimeout(c),c=null),window.removeEventListener("message",x),l){try{($=l.contentWindow)==null||$.postMessage({type:"sandbox:kill"},"*")}catch{}l.remove(),l=null}}function b($){u||(u=!0,g(),d({steps:o,reason:$,rejected:a,firstRejectReason:r,elapsedMs:Date.now()-i}))}function w($){u||(u=!0,g(),h(new Od($)))}function v(){c!==null&&clearTimeout(c),c=setTimeout(()=>b("watchdog"),s)}function x($){if(!l||$.source!==l.contentWindow)return;const E=$.data;if(!(!E||typeof E!="object"||typeof E.type!="string"))switch(v(),E.type){case"sandbox:steps":{if(!Array.isArray(E.steps))return;for(const D of E.steps){const X=ik(D);if(!X.ok){a+=1,r===null&&(r=X.reason);continue}o.push(X.step)}return}case"sandbox:done":b(E.reason);return;case"sandbox:error":w(E.message||"The sandbox reported an unknown error.");return;default:return}}return window.addEventListener("message",x),l=document.createElement("iframe"),l.setAttribute("sandbox","allow-scripts"),l.setAttribute("aria-hidden","true"),l.setAttribute("title","Algorithm sandbox runner"),l.style.cssText="position:absolute;width:0;height:0;border:0;opacity:0;pointer-events:none;left:-9999px;",l.srcdoc=rk,l.addEventListener("load",()=>{var $;u||!l||($=l.contentWindow)==null||$.postMessage({type:"sandbox:run",workerSource:ok,code:e.code,input:Array.from(e.input,Number),maxSteps:t,maxMs:n,batchSize:Gv,arrayCap:co},"*")}),document.body.appendChild(l),v(),{result:p,cancel:()=>b("cancelled")}}function uk(e){switch(e.reason){case"watchdog":return"Force-stopped: the snippet stopped responding without yielding anything — that is what a loop with no yield inside it looks like. The worker was terminated; this page was never blocked.";case"step-budget":case"time-budget":return"Stopped at the budget before the snippet yielded a single snapshot.";case"cancelled":return"Cancelled before the snippet yielded anything.";default:return e.rejected>0?`Every snapshot was rejected. First problem: ${e.firstRejectReason}`:"The snippet ran but never yielded a snapshot. Use `yield` to draw a frame."}}function dk(){const e=L(Rr),t=L(bd),n=L(vd),s=L(He()),o=L("idle"),a=L(null),r=L(null),i=Yn([]);let l=null;const c=L([]),u=L([]),d=Pe({comparing:[],swapping:[],sorted:[]}),h=Pe({comparisons:0,swaps:0}),p=L(1);function g(){d.comparing=[],d.swapping=[],d.sorted=[]}function b(){h.comparisons=0,h.swaps=0}function w(){const V=Ue(s.value);c.value=Array.from({length:t.value},()=>V.int(1,99)),u.value=[...c.value],v()}function v(){let V=1;for(const ne of c.value)ne>V&&(V=ne);for(const ne of i.value)for(const R of ne.array)R>V&&(V=R);p.value=V}const x=un({speed:n,createGenerator:()=>i.value.length===0?null:(u.value=[...c.value],g(),b(),lk(i.value)),applyStep:V=>{u.value=V.array,d.comparing=V.comparing,d.swapping=V.swapping,d.sorted=V.sorted,h.comparisons=V.comparisons,h.swaps=V.swaps},clearStep:()=>{u.value=[...c.value],g(),b()}});function $(){i.value=[],x.reset(),v()}function E(){le(),w(),$(),o.value="idle",a.value=null,r.value=null}function D(){s.value=He(),E()}async function X(){le(),a.value=null,r.value=null,o.value="executing",i.value=[],x.reset();const V=ck({code:e.value,input:c.value});l=V;try{const ne=await V.result;if(l!==V)return;if(i.value=ne.steps,r.value=ne,v(),ne.steps.length===0){o.value="error",a.value=uk(ne);return}o.value="ready",x.run()}catch(ne){if(l!==V)return;o.value="error",a.value=ne instanceof Od?ne.message:"The sandbox failed to start."}finally{l===V&&(l=null)}}function le(){l&&(l.cancel(),l=null)}function z(){e.value=Rr}const{hydrated:B}=Pt(sy({source:e,size:t,speed:n,seed:s})),P=B.has("src");w();const I=S(()=>r.value!==null&&r.value.reason!=="complete"&&i.value.length>0),re=S(()=>{const V=r.value;if(!V)return null;switch(V.reason){case"complete":return null;case"step-budget":return`Stopped at the ${gi.toLocaleString()}-step budget — the snippet never finished.`;case"time-budget":return"Stopped at the time budget — the snippet was still running.";case"watchdog":return"Force-stopped: the sandbox went silent, which is what a loop that never yields looks like.";case"cancelled":return"Cancelled.";default:return null}});return{source:e,size:t,speed:n,seed:s,phase:o,error:a,lastRun:r,truncated:I,stopLabel:re,stepsCollected:S(()=>i.value.length),fromSharedLink:P,array:u,baseArray:c,highlights:d,stats:h,maxValue:p,status:x.status,isRunning:x.isRunning,isPaused:x.isPaused,isDone:x.isDone,canEdit:x.canEdit,elapsedMs:x.elapsedMs,stepCount:x.stepCount,cursor:x.cursor,bufferedCount:x.bufferedCount,fullyBuffered:x.fullyBuffered,current:x.current,canStepBack:x.canStepBack,canStepForward:x.canStepForward,activeLine:S(()=>{var V;return((V=x.current.value)==null?void 0:V.line)??null}),execute:X,cancel:le,regenerate:E,randomizeSeed:D,resetSource:z,run:x.run,pause:x.pause,reset:x.reset,stepForward:x.stepForward,stepBack:x.stepBack,seek:x.seek,skipToEnd:x.skipToEnd}}function Rs(){const e=li();return S(()=>e.meta.embed===!0)}const hk={class:"relative flex max-h-[420px] min-h-[260px] overflow-hidden rounded-xl bg-surface-alt font-mono text-xs"},pk={"aria-hidden":"true",class:"select-none overflow-hidden border-r border-line bg-surface-alt py-3 text-right",style:{minWidth:"2.75rem"}},fk=["value","disabled"],mk=Q({__name:"CodeEditor",props:{modelValue:{},disabled:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,s=t,o=L(null),a=S(()=>{const d=n.modelValue.split(`
`).length;return Array.from({length:d},(h,p)=>p+1)}),r=L(0);function i(d){r.value=d.target.scrollTop}const l=L(!1);function c(d){if(d.key==="Escape"){l.value=!0;return}if(d.key!=="Tab"||l.value)return;d.preventDefault();const h=o.value;if(!h)return;const{selectionStart:p,selectionEnd:g,value:b}=h,w=`${b.slice(0,p)}  ${b.slice(g)}`;s("update:modelValue",w),requestAnimationFrame(()=>{h.selectionStart=h.selectionEnd=p+2})}function u(d){l.value=!1,s("update:modelValue",d.target.value)}return(d,h)=>(y(),G(ke,{title:"Your algorithm"},{header:T(()=>[...h[0]||(h[0]=[f("span",{class:"text-[11px] text-ink-faint"}," Tab indents · Esc then Tab to leave ",-1)])]),default:T(()=>[f("div",hk,[f("div",pk,[f("div",{style:wt({transform:`translateY(${-r.value}px)`})},[(y(!0),k(W,null,oe(a.value,p=>(y(),k("div",{key:p,class:"px-2 leading-5 text-ink-faint"},O(p),1))),128))],4)]),f("textarea",{ref_key:"textarea",ref:o,value:e.modelValue,disabled:e.disabled,spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off","aria-label":"Algorithm source code",class:"flex-1 resize-none bg-transparent p-3 leading-5 text-ink outline-none disabled:opacity-60",onInput:u,onKeydown:c,onScroll:i},null,40,fk)])]),_:1}))}}),gk=["open"],bk={class:"flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden"},vk={class:"min-w-0"},yk={class:"block text-xs font-semibold uppercase tracking-wider text-ink-faint"},wk={key:0,class:"mt-1 block text-sm text-ink-muted"},xk={class:"mt-4 border-t border-line pt-4 text-sm"},ko=Q({__name:"AvExplainer",props:{title:{},rememberAs:{},summary:{default:""},startOpen:{type:Boolean,default:!1}},setup(e){const t=e,n=`algoviz-guide-${t.rememberAs}`;function s(){var c;try{const u=localStorage.getItem(n);if(u!==null)return u==="open"}catch{}const l=((c=globalThis.matchMedia)==null?void 0:c.call(globalThis,"(min-width: 1024px)").matches)??!0;return t.startOpen&&l}const o=L(null),a=s();let r=!1;Os(()=>setTimeout(()=>r=!0));function i(){if(!(!r||!o.value))try{localStorage.setItem(n,o.value.open?"open":"closed")}catch{}}return(l,c)=>(y(),k("details",{ref_key:"details",ref:o,class:"av-card group p-4 sm:p-5",open:m(a),onToggle:i},[f("summary",bk,[f("span",vk,[f("span",yk,O(e.title),1),e.summary?(y(),k("span",wk,O(e.summary),1)):te("",!0)]),c[0]||(c[0]=f("span",{class:"shrink-0 text-ink-faint transition-transform group-open:rotate-180","aria-hidden":"true"}," ▾ ",-1))]),f("div",xk,[yn(l.$slots,"default")])],40,gk))}}),kk={class:"mb-4 overflow-x-auto"},$k={class:"w-full border-collapse text-left text-xs"},Sk={class:"py-1.5 pr-3 font-mono font-semibold text-ink"},_k={class:"py-1.5 pr-3 font-mono text-ink-faint"},Ek={class:"py-1.5 text-ink-muted"},Ck={class:"mb-4 list-disc space-y-1.5 pl-5 text-ink-muted"},Ak=Q({__name:"SandboxGuide",setup(e){const t=[{name:"array",type:"number[]",note:"Required. The values as they stand right now."},{name:"comparing",type:"number[]",note:"Indices to mark as being compared. Defaults to none."},{name:"swapping",type:"number[]",note:"Indices to mark as swapping."},{name:"sorted",type:"number[]",note:"Indices to mark as sorted — settled for good."},{name:"comparisons",type:"number",note:"Shown in Stats. Your own running count."},{name:"swaps",type:"number",note:"Shown in Stats."},{name:"done",type:"boolean",note:"true on the final snapshot only. Ends the run."}];return(n,s)=>(y(),G(ko,{"remember-as":"sandbox",title:"How this works",summary:"Write a generator, yield a snapshot per frame. Read this first — the shape is strict.","start-open":""},{default:T(()=>[s[4]||(s[4]=f("p",{class:"mb-3 text-ink-muted"},[j(" Your code runs in a sandboxed frame on its own thread, and everything it "),f("code",{class:"font-mono text-xs"},"yield"),j("s is drawn on the chart to the right. It is the same contract every built-in algorithm here uses, so anything you write plays back with the same scrubber, speed control and step history. ")],-1)),s[5]||(s[5]=f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Required shape ",-1)),s[6]||(s[6]=f("pre",{class:"mb-4 overflow-x-auto rounded-xl bg-surface-alt p-3 font-mono text-[11px] leading-5 text-ink"},[f("code",null,`// name and function* are both required
function* run(input) {
  // copy it — mutating input breaks Reset
  const array = [...input];

  // one yield = one frame
  yield {
    array: [...array],
    comparing: [0, 1],
    swapping: [],
    sorted: [],
    comparisons: 1,
    swaps: 0,
    done: false,
  };
}`)],-1)),s[7]||(s[7]=f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Snapshot fields ",-1)),f("div",kk,[f("table",$k,[f("tbody",null,[(y(),k(W,null,oe(t,o=>f("tr",{key:o.name,class:"border-b border-line last:border-0"},[f("td",Sk,O(o.name),1),f("td",_k,O(o.type),1),f("td",Ek,O(o.note),1)])),64))])])]),s[8]||(s[8]=f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Rules worth knowing ",-1)),f("ul",Ck,[s[0]||(s[0]=f("li",null,[f("b",null,"JavaScript only."),j(" The runner evaluates JS — other languages and WebAssembly are not supported. ")],-1)),s[1]||(s[1]=f("li",null,[j(" Highlight indices must be whole numbers "),f("b",null,"inside"),j(" the array. An out-of-range index is rejected rather than clamped, because a clamped index quietly highlights the wrong bar. ")],-1)),s[2]||(s[2]=f("li",null," A rejected snapshot is skipped and reported in the Sandbox panel with the reason — the run keeps going. ",-1)),s[3]||(s[3]=f("li",null,[j(" Helper functions are fine. Only "),f("code",{class:"font-mono text-xs"},"run"),j(" is special. ")],-1)),f("li",null," Limits: "+O(m(gi).toLocaleString())+" snapshots per run, arrays up to "+O(m(co))+" entries (the size slider stops at "+O(m(bi))+"). ",1)]),s[9]||(s[9]=f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why it is safe to run a link someone sent you ",-1)),s[10]||(s[10]=f("p",{class:"mb-2 text-ink-muted"}," Code executes inside an isolated frame with no access to this page — not its DOM, its storage, or its cookies — and on a separate thread, so even an infinite loop cannot freeze the tab. A run that stops responding is terminated automatically. ",-1)),s[11]||(s[11]=f("p",{class:"text-ink-faint"},[j(" One honest limitation: isolation stops shared code touching "),f("em",null,"this app"),j(", but it can still make network requests, the same as any script on any page you open. Treat a shared snippet the way you would treat any link. ")],-1))]),_:1}))}}),Ok={class:"flex flex-col gap-3"},Tk={class:"grid grid-cols-2 gap-2"},Mk={class:"grid grid-cols-2 gap-2"},Ik=Q({__name:"SandboxControls",props:Sn({executing:{type:Boolean},canEdit:{type:Boolean},seed:{}},{size:{required:!0},sizeModifiers:{}}),emits:Sn(["execute","cancel","randomize","reset-source","update:seed"],["update:size"]),setup(e,{emit:t}){const n=as(e,"size"),s=t;function o(a){const r=Number(a);Number.isInteger(r)&&s("update:seed",r)}return(a,r)=>(y(),G(ke,{title:"Run"},{default:T(()=>[f("div",Ok,[f("div",Tk,[A(pe,{variant:"primary",class:"col-span-2",disabled:e.executing,onClick:r[0]||(r[0]=i=>s("execute"))},{default:T(()=>[j(O(e.executing?"Running in sandbox…":"▶ Run in sandbox"),1)]),_:1},8,["disabled"]),e.executing?(y(),G(pe,{key:0,variant:"danger",class:"col-span-2",onClick:r[1]||(r[1]=i=>s("cancel"))},{default:T(()=>[...r[5]||(r[5]=[j(" Stop ",-1)])]),_:1})):te("",!0)]),A(Dt,{modelValue:n.value,"onUpdate:modelValue":r[2]||(r[2]=i=>n.value=i),label:"Input size",min:m(gd),max:m(bi),disabled:!e.canEdit||e.executing},null,8,["modelValue","min","max","disabled"]),A(At,{label:"Seed",monospace:"","model-value":String(e.seed),disabled:!e.canEdit||e.executing,"onUpdate:modelValue":o},null,8,["model-value","disabled"]),f("div",Mk,[A(pe,{variant:"quiet",disabled:!e.canEdit||e.executing,onClick:r[3]||(r[3]=i=>s("randomize"))},{default:T(()=>[...r[6]||(r[6]=[j(" New seed ",-1)])]),_:1},8,["disabled"]),A(pe,{variant:"quiet",disabled:e.executing,onClick:r[4]||(r[4]=i=>s("reset-source"))},{default:T(()=>[...r[7]||(r[7]=[j(" Starter code ",-1)])]),_:1},8,["disabled"])])])]),_:1}))}}),jk={key:0,class:"mb-3 rounded-lg bg-accent-soft px-3 py-2 text-xs text-accent"},Rk={key:1,class:"text-sm text-danger"},Dk={key:0,class:"mb-2 text-sm text-warn"},Lk={key:1,class:"nums text-sm text-ink-muted"},Nk={key:0},Pk={key:2,class:"text-sm text-ink-muted"},Fk={key:3,class:"nums mt-2 text-xs text-warn"},Bk=Q({__name:"SandboxStatus",props:{phase:{},error:{},stopLabel:{},stepsCollected:{},rejected:{},firstRejectReason:{},elapsedMs:{},fromSharedLink:{type:Boolean}},setup(e){const t=e,n=S(()=>t.phase==="error"?"error":t.stopLabel||t.rejected>0?"warn":t.phase==="ready"?"ok":"idle"),s=S(()=>({idle:"bg-surface-alt text-ink-muted",ok:"bg-ok-soft text-ok-ink",warn:"bg-warn-soft text-warn-ink",error:"bg-danger-soft text-danger-ink"})[n.value]);return(o,a)=>(y(),G(ke,{title:"Sandbox"},{header:T(()=>[f("span",{class:J(["rounded-full px-2.5 py-0.5 text-xs font-semibold",s.value])},O(e.phase==="executing"?"Executing":e.phase==="ready"?"Isolated · OK":e.phase==="error"?"Failed":"Idle"),3)]),default:T(()=>[e.fromSharedLink?(y(),k("p",jk," This code came from a shared link. It runs in an isolated frame with no access to this page, but it is not code you wrote. ")):te("",!0),e.error?(y(),k("p",Rk,O(e.error),1)):(y(),k(W,{key:2},[e.stopLabel?(y(),k("p",Dk,O(e.stopLabel),1)):te("",!0),e.phase==="ready"?(y(),k("p",Lk,[j(" Collected "+O(e.stepsCollected.toLocaleString())+" snapshots",1),e.elapsedMs!==null?(y(),k("span",Nk," in "+O((e.elapsedMs/1e3).toFixed(2))+"s",1)):te("",!0),a[0]||(a[0]=j(". ",-1))])):e.phase==="idle"?(y(),k("p",Pk," Your code runs in a sandboxed frame on its own thread. It can draw bars; it cannot reach this page. ")):te("",!0),e.rejected>0?(y(),k("p",Fk,O(e.rejected.toLocaleString())+" snapshot"+O(e.rejected===1?"":"s")+" rejected before rendering — "+O(e.firstRejectReason),1)):te("",!0)],64))]),_:1}))}}),Hk={class:"flex flex-col gap-4"},Vk=Q({__name:"SandboxView",setup(e){const t=dk(),n=Rs();Ae([t.size,t.seed],()=>{t.phase.value!=="executing"&&t.regenerate()}),Os(()=>{t.fromSharedLink&&t.execute()});const s={...t,canStepForward:S(()=>t.stepsCollected.value>0&&t.canStepForward.value),run:()=>{t.stepsCollected.value>0?t.run():t.execute()}},o=S(()=>{var l;return((l=t.lastRun.value)==null?void 0:l.elapsedMs)??null}),a=S(()=>{var l;return((l=t.lastRun.value)==null?void 0:l.rejected)??0}),r=S(()=>{var l;return((l=t.lastRun.value)==null?void 0:l.firstRejectReason)??null}),i=S(()=>{const l=t.current.value;return l&&Pr(l,null)});return(l,c)=>(y(),G(Xt,{"wide-setup":""},{stage:T(()=>[A(Qs,{title:"Your algorithm",array:m(t).array.value,comparing:m(t).highlights.comparing,swapping:m(t).highlights.swapping,sorted:m(t).highlights.sorted,"max-value":m(t).maxValue.value},null,8,["array","comparing","swapping","sorted","max-value"])]),transport:T(()=>[A(Jt,{speed:m(t).speed.value,"onUpdate:speed":c[0]||(c[0]=u=>m(t).speed.value=u),player:s,caption:i.value,blocked:m(t).phase.value==="executing"},null,8,["speed","caption","blocked"])]),readout:T(()=>[f("div",Hk,[A(Bk,{phase:m(t).phase.value,error:m(t).error.value,"stop-label":m(t).stopLabel.value,"steps-collected":m(t).stepsCollected.value,rejected:a.value,"first-reject-reason":r.value,"elapsed-ms":o.value,"from-shared-link":m(t).fromSharedLink},null,8,["phase","error","stop-label","steps-collected","rejected","first-reject-reason","elapsed-ms","from-shared-link"]),A(Bo,{comparisons:m(t).stats.comparisons,swaps:m(t).stats.swaps,steps:m(t).stepCount.value,"elapsed-ms":m(t).elapsedMs.value,status:m(t).status.value},null,8,["comparisons","swaps","steps","elapsed-ms","status"])])]),setup:T(()=>[A(mk,{modelValue:m(t).source.value,"onUpdate:modelValue":c[1]||(c[1]=u=>m(t).source.value=u),disabled:m(t).phase.value==="executing"},null,8,["modelValue","disabled"]),A(Ik,{size:m(t).size.value,"onUpdate:size":c[2]||(c[2]=u=>m(t).size.value=u),executing:m(t).phase.value==="executing","can-edit":m(t).canEdit.value,seed:m(t).seed.value,onExecute:c[3]||(c[3]=u=>m(t).execute()),onCancel:c[4]||(c[4]=u=>m(t).cancel()),onRandomize:c[5]||(c[5]=u=>m(t).randomizeSeed()),onResetSource:c[6]||(c[6]=u=>m(t).resetSource()),"onUpdate:seed":c[7]||(c[7]=u=>m(t).seed.value=u)},null,8,["size","executing","can-edit","seed"]),m(n)?te("",!0):(y(),G(Ak,{key:0}))]),_:1}))}}),zk=5e3,Uk=2e3;function qk(e){let t=e.reduce((s,o)=>s+o,0),n=1;for(const s of e){let o=1;for(let a=1;a<=s;a++)o=o*(t-s+a)/a;if(t-=s,n*=o,!Number.isFinite(n)||n>Number.MAX_SAFE_INTEGER)return 1/0}return Math.round(n)}function Kk(e){const t=e.reduce((r,i)=>r+i,0),n=[],s=e.map(()=>0),o=[];function a(){if(o.length===t){n.push([...o]);return}for(let r=0;r<e.length;r++)s[r]>=e[r]||(s[r]+=1,o.push(r),a(),o.pop(),s[r]-=1)}return a(),n}function Wk(e,t){const n=[...e],s=e.reduce((a,r)=>a+r,0),o=[];for(let a=0;a<s;a++){const r=[];for(let l=0;l<n.length;l++)for(let c=0;c<n[l];c++)r.push(l);const i=t.pick(r);if(i===void 0)break;n[i]-=1,o.push(i)}return o}function Gk(e,t){const n=mi(e),s=t.threshold??zk,o=t.sampleCount??Uk,a=qk(n),r=a<s?Kk(n):Yk(n,t.seed,o),i=a<s?"exhaustive":"sampled",l=r.map(c=>Hv(e,c));return{mode:i,totalCount:a,checkedCount:l.length,outcomes:l,violatingCount:l.filter(c=>c.violates).length}}function Yk(e,t,n){const s=Ue(t),o=new Set,a=[];for(let r=0;r<n;r++){const i=Wk(e,s),l=i.join(",");o.has(l)||(o.add(l),a.push(i))}return a}function Xk(){const e=L(qu),t=L(60),n=L(He()),s=L([]),o=S(()=>lo[e.value]),a=Yn(null);function r(){a.value=Gk(o.value,{seed:n.value})}const i=S(()=>{var z;return((z=a.value)==null?void 0:z.outcomes.filter(B=>B.violates))??[]}),l=S(()=>{var z;return((z=a.value)==null?void 0:z.outcomes.filter(B=>!B.violates))??[]}),c=S(()=>{if(!a.value||s.value.length===0)return null;const z=s.value.join(",");return a.value.outcomes.find(B=>B.schedule.join(",")===z)??null}),u=L([]),d=L({}),h=L({}),p=L(null),g=L(!1),b=Pe({executed:0,total:0});function w(){return o.value.createState().threads}function v(){const z=o.value.createState();u.value=z.threads,d.value={...z.shared},h.value={...z.locks},p.value=null,g.value=!1,b.executed=0,b.total=s.value.length}const x=un({speed:t,createGenerator:()=>s.value.length===0?null:(v(),fd(o.value,s.value)),applyStep:(z,B)=>{u.value=z.threads,d.value=z.sharedMem,h.value=z.lockOwners,p.value=z.lastAction,g.value=z.violated,b.executed=B+1},clearStep:v});function $(z){var P;if(!jr(o.value,z))return!1;s.value=[...z],x.reset();const B=(P=a.value)==null?void 0:P.outcomes.find(I=>I.schedule.join(",")===z.join(","));return B&&B.violates&&(x.stepForward(),x.seek(B.firstViolationIndex)),!0}function E(z=!1){var P;if(r(),b.total=0,z&&s.value.length>0&&jr(o.value,s.value)){$(s.value);return}const B=i.value[0]??((P=a.value)==null?void 0:P.outcomes[0]);B?$(B.schedule):(s.value=[],v())}function D(){n.value=He()}const{hydrated:X}=Pt(oy({scenarioKey:e,speed:t,seed:n,schedule:s},()=>o.value));E(X.has("sched")),Ae(e,()=>{s.value=[],E()}),Ae(n,()=>E());const le=S(()=>{const z=a.value;if(!z)return"";const B=z.violatingCount.toLocaleString();if(z.mode==="exhaustive")return`Checked all ${z.checkedCount.toLocaleString()} possible interleavings — ${B} break the invariant.`;const P=Number.isFinite(z.totalCount)?z.totalCount.toLocaleString():"astronomically many";return`Sampled ${z.checkedCount.toLocaleString()} of ${P} possible interleavings — ${B} of those break the invariant.`});return{scenarioKey:e,scenario:o,speed:t,seed:n,schedule:s,search:a,violating:i,clean:l,selected:c,summary:le,threads:u,sharedMem:d,lockOwners:h,lastAction:p,violatedNow:g,stats:b,idleThreads:w,status:x.status,isRunning:x.isRunning,isPaused:x.isPaused,isDone:x.isDone,canEdit:x.canEdit,elapsedMs:x.elapsedMs,stepCount:x.stepCount,cursor:x.cursor,bufferedCount:x.bufferedCount,fullyBuffered:x.fullyBuffered,current:x.current,canStepBack:x.canStepBack,canStepForward:x.canStepForward,analyse:E,selectSchedule:$,randomizeSeed:D,run:x.run,pause:x.pause,reset:x.reset,stepForward:x.stepForward,stepBack:x.stepBack,seek:x.seek,skipToEnd:x.skipToEnd}}const Jk={class:"flex flex-col gap-2"},Qk={class:"block"},Zk={class:"block font-semibold"},e0={class:"block text-[11px] opacity-80"},t0={class:"mt-3 rounded-lg bg-warn-soft px-3 py-2 text-xs text-warn-ink"},n0={class:"mt-4 flex flex-col gap-3"},s0=Q({__name:"ConcurrencyControls",props:Sn({canEdit:{type:Boolean},seed:{}},{scenario:{required:!0},scenarioModifiers:{}}),emits:Sn(["randomize","update:seed"],["update:scenario"]),setup(e,{emit:t}){const n=as(e,"scenario"),s=t,o=Object.entries(lo);function a(r){const i=Number(r);Number.isInteger(i)&&s("update:seed",i)}return(r,i)=>(y(),G(ke,{title:"Scenario"},{default:T(()=>[f("div",Jk,[(y(!0),k(W,null,oe(m(o),([l,c])=>(y(),G(pe,{key:l,variant:"selector",class:"text-left",active:n.value===l,disabled:!e.canEdit,onClick:u=>n.value=l},{default:T(()=>[f("span",Qk,[f("span",Zk,O(c.name),1),f("span",e0,O(c.description),1)])]),_:2},1032,["active","disabled","onClick"]))),128))]),f("p",t0,O(m(lo)[n.value].bug),1),f("div",n0,[A(At,{label:"Seed",monospace:"","model-value":String(e.seed),disabled:!e.canEdit,"onUpdate:modelValue":a},null,8,["model-value","disabled"]),A(pe,{variant:"quiet",disabled:!e.canEdit,onClick:i[0]||(i[0]=l=>s("randomize"))},{default:T(()=>[...i[1]||(i[1]=[j("New seed",-1)])]),_:1},8,["disabled"]),i[2]||(i[2]=f("p",{class:"text-[11px] text-ink-faint"}," The seed only matters once a scenario is too large to check exhaustively — then it picks which interleavings get sampled. ",-1))])]),_:1}))}}),o0=Q({__name:"ConcurrencyGuide",setup(e){return(t,n)=>(y(),G(ko,{"remember-as":"concurrency",title:"How to read this",summary:"Same code, different orderings. Some orderings are buggy — this finds which.","start-open":""},{default:T(()=>[...n[0]||(n[0]=[f("p",{class:"mb-3 text-ink-muted"},[j(" Two threads run at the same time, so their instructions can land in many different orders. The code never changes; only the "),f("em",null,"ordering"),j(" does. Most concurrency bugs are orderings that happen to be rare — which is exactly why they survive testing and surface in production. This page enumerates the orderings instead of waiting to get unlucky. ")],-1),f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Reading an interleaving ",-1),f("p",{class:"mb-3 text-ink-muted"},[j(" Each chip is one complete ordering, written as letters: "),f("code",{class:"font-mono text-xs"},"A"),j(" means T0 takes its next step, "),f("code",{class:"font-mono text-xs"},"B"),j(" means T1 does. So "),f("code",{class:"font-mono text-xs"},"ABABAB"),j(" is strict alternation, and "),f("code",{class:"font-mono text-xs"},"AAABBB"),j(" is T0 finishing completely before T1 starts. "),f("span",{class:"font-semibold text-danger"},"Chips that break the invariant are marked"),j("; click any chip to load it, and playback jumps straight to the step where it first goes wrong. ")],-1),f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," The two scenarios ",-1),f("ul",{class:"mb-4 space-y-2 text-ink-muted"},[f("li",null,[f("b",null,"Racy counter."),j(),f("code",{class:"font-mono text-xs"},"counter = counter + 1"),j(" is three machine steps, not one: read, add, write. If both threads read before either writes, they both compute the same value and one increment vanishes. Only the two orderings where one thread finishes first are safe. ")]),f("li",null,[f("b",null,"Mutex violation."),j(" Checking whether a lock is free and taking it are separate steps, so both threads can see it free and both walk in. Watch for two lanes showing "),f("em",null,"in critical section"),j(" at once — and note the state looks perfectly fine again by the last step, which is why this bug is so hard to catch after the fact. ")])],-1),f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," “Checked all” vs “sampled” ",-1),f("p",{class:"mb-2 text-ink-muted"},[j(" The number of orderings explodes as threads and instructions grow — two threads of three steps is 20, but five threads of four is over 300 billion. When the total is small enough, every single ordering is executed and checked, and the panel says "),f("b",null,"checked all N"),j(". When it is not, orderings are sampled instead and the panel says so. Both scenarios here are small enough to check exhaustively, so nothing is being missed. ")],-1),f("p",{class:"text-ink-faint"}," The seed only matters in sampled mode, where it decides which orderings get drawn. Sharing the URL reproduces the exact interleaving you are looking at. ",-1)])]),_:1}))}}),a0={class:"mb-3 text-xs text-ink-muted"},r0={class:"-m-1 flex max-h-52 flex-wrap gap-1.5 overflow-y-auto p-1",role:"listbox"},i0=["aria-selected","title","onClick"],l0={key:0,class:"nums mt-2 text-xs text-ink-faint"},c0=Q({__name:"ScheduleList",props:{outcomes:{},selected:{},summary:{},limit:{default:240}},emits:["select"],setup(e,{emit:t}){const n=e,s=t,o=S(()=>n.selected.join(",")),a=S(()=>[...n.outcomes].sort((c,u)=>Number(u.violates)-Number(c.violates))),r=S(()=>a.value.slice(0,n.limit)),i=S(()=>Math.max(0,a.value.length-r.value.length));function l(c){return c.map(u=>String.fromCharCode(65+u)).join("")}return(c,u)=>(y(),G(ke,{title:"Interleavings"},{default:T(()=>[f("p",a0,O(e.summary),1),f("div",r0,[(y(!0),k(W,null,oe(r.value,d=>(y(),k("button",{key:d.schedule.join(","),type:"button",role:"option","aria-selected":d.schedule.join(",")===o.value,title:d.violates?"Breaks the invariant":"Invariant holds throughout",class:J(["rounded-lg border px-2 py-1 font-mono text-[11px] font-semibold transition-colors",[d.violates?"border-danger/40 bg-danger-soft text-danger hover:border-danger":"border-line text-ink-muted hover:border-accent",d.schedule.join(",")===o.value?"outline outline-2 outline-offset-1 outline-accent":""]]),onClick:h=>s("select",d.schedule)},O(l(d.schedule)),11,i0))),128))]),i.value>0?(y(),k("p",l0," + "+O(i.value.toLocaleString())+" more not shown. ",1)):te("",!0),u[0]||(u[0]=f("p",{class:"mt-3 text-[11px] text-ink-faint"}," Each letter is a thread taking one step. A = T0, B = T1. ",-1))]),_:1}))}}),u0={class:"mb-4 text-xs text-ink-faint"},d0={class:"flex flex-col gap-3"},h0={class:"flex items-center gap-2"},p0={class:"font-mono text-xs font-bold text-ink-muted"},f0={class:"flex gap-1.5 overflow-x-auto pb-1"},m0={class:"mt-4 border-t border-line pt-3"},g0={class:"flex flex-wrap gap-2"},b0={key:0,class:"mt-3 font-mono text-xs text-ink-faint"},v0=Q({__name:"ThreadLanes",props:{scenario:{},threads:{},sharedMem:{},lockOwners:{},lastAction:{},violated:{type:Boolean}},setup(e){const t=e,n=S(()=>t.scenario.threads.map((i,l)=>{var u;const c=t.threads[l];return{name:i.name,instructions:i.instructions,pc:(c==null?void 0:c.pc)??0,status:(c==null?void 0:c.status)??"ready",locals:(c==null?void 0:c.locals)??{},activeIndex:((u=t.lastAction)==null?void 0:u.threadId)===l&&c?c.pc-1:-1}})),s=S(()=>Object.entries(t.sharedMem)),o=S(()=>Object.entries(t.lockOwners));function a(i,l){const c=n.value[i];return l===c.activeIndex?c.status==="critical"?`${Xe.blocked} ${kt.blocked} ${Pn.blocked}`:`${Xe.active} ${kt.active} ${Pn.active}`:l<c.pc?`${Xe.settled} ${kt.settled} ${Pn.settled}`:`${Xe.idle} ${Pn.idle}`}const r={ready:"bg-surface-alt text-ink-muted",critical:"bg-danger-soft text-danger-ink",done:"bg-ok-soft text-ok-ink"};return(i,l)=>(y(),G(ke,{title:"Threads"},{header:T(()=>[f("span",{class:J(["rounded-full px-2.5 py-0.5 text-xs font-semibold",e.violated?"bg-danger-soft text-danger-ink":"bg-ok-soft text-ok-ink"])},O(e.violated?"✕ invariant broken":"✓ invariant holds"),3)]),default:T(()=>[f("p",u0,O(e.scenario.invariant.label),1),f("div",d0,[(y(!0),k(W,null,oe(n.value,(c,u)=>(y(),k("div",{key:c.name,class:"flex flex-col gap-1.5"},[f("div",h0,[f("span",p0,O(c.name),1),f("span",{class:J(["rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",r[c.status]])},O(c.status==="critical"?"in critical section":c.status),3),(y(!0),k(W,null,oe(c.locals,(d,h)=>(y(),k("span",{key:h,class:"font-mono text-[11px] text-ink-faint"},O(h)+"="+O(d),1))),128))]),f("div",f0,[(y(!0),k(W,null,oe(c.instructions,(d,h)=>(y(),k("span",{key:h,class:J(["whitespace-nowrap rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition-colors",a(u,h)])},O(d.label),3))),128))])]))),128))]),f("div",m0,[f("div",g0,[(y(!0),k(W,null,oe(s.value,([c,u])=>(y(),k("span",{key:c,class:"rounded-lg bg-surface-alt px-2.5 py-1.5 font-mono text-xs text-ink-muted"},O(c)+": "+O(u),1))),128)),(y(!0),k(W,null,oe(o.value,([c,u])=>(y(),k("span",{key:c,class:J(["rounded-lg px-2.5 py-1.5 font-mono text-xs",u===null?"bg-surface-alt text-ink-muted":"bg-warn-soft text-warn-ink"])}," lock "+O(c)+": "+O(u===null?"free":`held by T${u}`),3))),128))]),e.lastAction?(y(),k("p",b0," T"+O(e.lastAction.threadId)+" ran “"+O(e.lastAction.instruction)+"” ",1)):te("",!0)])]),_:1}))}}),y0={class:"mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4"},w0={class:"text-sm text-ink-muted"},x0=Q({__name:"ConcurrencyView",setup(e){const t=Xk(),n=Rs(),s=S(()=>t.selected.value),o=S(()=>{const c=s.value;return c?c.violates?`This ordering breaks the invariant, first at step ${c.firstViolationIndex+1}.`:"This ordering is safe — the invariant holds at every step.":"No interleaving selected."}),a=S(()=>{var c;return(c=s.value)!=null&&c.violates?"error":"running"}),r=S(()=>{var c;return(c=s.value)!=null&&c.violates?"Buggy ordering":"Safe ordering"}),i=S(()=>{var c,u,d;return[{label:"Step",value:`${t.stats.executed} / ${t.stats.total}`},{label:"Broken",value:(((c=t.search.value)==null?void 0:c.violatingCount)??0).toLocaleString()},{label:"Checked",value:(((u=t.search.value)==null?void 0:u.checkedCount)??0).toLocaleString()},{label:"Coverage",value:((d=t.search.value)==null?void 0:d.mode)==="exhaustive"?"all":"sampled"}]}),l=S(()=>{const c=t.current.value;return c&&Qw(c)});return(c,u)=>(y(),G(Xt,null,{stage:T(()=>[A(v0,{scenario:m(t).scenario.value,threads:m(t).threads.value,"shared-mem":m(t).sharedMem.value,"lock-owners":m(t).lockOwners.value,"last-action":m(t).lastAction.value,violated:m(t).violatedNow.value},null,8,["scenario","threads","shared-mem","lock-owners","last-action","violated"])]),transport:T(()=>[A(Jt,{speed:m(t).speed.value,"onUpdate:speed":u[0]||(u[0]=d=>m(t).speed.value=d),player:m(t),caption:l.value,blocked:m(t).schedule.value.length===0},null,8,["speed","player","caption","blocked"])]),readout:T(()=>[A(ke,{title:"Search"},{header:T(()=>[A(In,{status:a.value,label:r.value},null,8,["status","label"])]),default:T(()=>[f("div",y0,[(y(!0),k(W,null,oe(i.value,d=>(y(),G(qt,{key:d.label,label:d.label,value:d.value},null,8,["label","value"]))),128))]),f("p",w0,O(o.value),1)]),_:1})]),setup:T(()=>[A(s0,{scenario:m(t).scenarioKey.value,"onUpdate:scenario":u[1]||(u[1]=d=>m(t).scenarioKey.value=d),"can-edit":m(t).canEdit.value,seed:m(t).seed.value,onRandomize:u[2]||(u[2]=d=>m(t).randomizeSeed()),"onUpdate:seed":u[3]||(u[3]=d=>m(t).seed.value=d)},null,8,["scenario","can-edit","seed"]),m(n)?te("",!0):(y(),G(o0,{key:0}))]),details:T(()=>{var d;return[A(c0,{outcomes:((d=m(t).search.value)==null?void 0:d.outcomes)??[],selected:m(t).schedule.value,summary:m(t).summary.value,onSelect:u[4]||(u[4]=h=>m(t).selectSchedule(h))},null,8,["outcomes","selected","summary"])]}),_:1}))}}),k0={key:0,class:"text-sm text-ink-muted"},$0={key:1,class:"space-y-3"},S0={key:0,class:"text-sm text-ink-muted"},_0={key:1,class:"break-words rounded-xl bg-surface-alt p-3 font-mono text-sm text-ink sm:text-base"},E0={key:2,class:"space-y-1.5 text-sm"},C0={class:"text-ink-muted"},yi=Q({__name:"AvStepInspector",props:{title:{default:"Why this step"},headline:{default:null},formula:{default:null},rows:{default:()=>[]},empty:{default:"Run a step to see how it was computed."}},setup(e){const t=e,n={neutral:"text-ink",good:"text-ok-ink",warn:"text-warn-ink",bad:"text-danger-ink"};function s(a){return n[a??"neutral"]}const o=S(()=>!t.headline&&!t.formula&&t.rows.length===0);return(a,r)=>(y(),G(ke,{title:e.title},{default:T(()=>[o.value?(y(),k("p",k0,O(e.empty),1)):(y(),k("div",$0,[e.headline?(y(),k("p",S0,O(e.headline),1)):te("",!0),e.formula?(y(),k("div",_0,O(e.formula),1)):te("",!0),e.rows.length?(y(),k("dl",E0,[(y(!0),k(W,null,oe(e.rows,i=>(y(),k("div",{key:i.label,class:"flex items-center justify-between gap-3"},[f("dt",C0,O(i.label),1),f("dd",{class:J(["break-words text-right font-mono",s(i.tone)])},O(i.value),3)]))),128))])):te("",!0)]))]),_:1},8,["title"]))}}),A0=Q({__name:"DpGuide",setup(e){return(t,n)=>(y(),G(ko,{"remember-as":"dp",title:"How to read this",summary:"Every cell is a smaller version of the same question, answered once and reused.","start-open":""},{default:T(()=>[...n[0]||(n[0]=[f("p",{class:"mb-3 text-ink-muted"},[j(" A dynamic programming table is a list of subproblems with their answers written down. Each cell asks a smaller version of the same question — "),f("em",null,"what is the best I can do with the first 3 items and a capacity of 5?"),j(" — and the recurrence at the top of the table says how to answer it using cells that are already filled in. Nothing is ever computed twice, which is the entire trick: the naive recursion asks the same subproblem over and over, and the table simply refuses to. ")],-1),f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Reading the arrows ",-1),f("p",{class:"mb-3 text-ink-muted"},[j(" The "),f("span",{class:"font-semibold text-tone-active-ink"},"cell being computed right now"),j(" is highlighted. The "),f("span",{class:"font-semibold text-tone-trace-ink"},"cells its recurrence read"),j(" are highlighted too, and an arrow runs from each of them into it. Where the recurrence has to "),f("em",null,"choose"),j(" — take the item or skip it, insert or delete or substitute — the "),f("span",{class:"font-semibold text-tone-active-ink"},"chosen branch"),j(" is drawn thicker, and the others stay thin. That thicker arrow is the decision the traceback will later follow back. ")],-1),f("p",{class:"mb-3 text-ink-muted"},[j(" Hover any cell — filled or not, at any point in the run — to see the arrows for "),f("em",null,"that"),j(" cell instead, drawn dashed. They come from the same function the animation uses, so what you see on hover is exactly what the algorithm would read. ")],-1),f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," The traceback ",-1),f("p",{class:"mb-3 text-ink-muted"},[j(" Filling the table answers the question with a "),f("em",null,"number"),j(": the length of the longest common subsequence, the cost of the cheapest parenthesisation. It does not, by itself, tell you "),f("em",null,"which"),j(" subsequence or "),f("em",null,"which"),j(" parenthesisation. The "),f("span",{class:"font-semibold text-tone-trace-ink"},"traceback path"),j(" is the second pass that recovers it, walking backwards from the answer cell and, at each step, asking which branch won there. That is why the traceback lights up a thin path through a large table — most of the cells were needed to be sure, but only a few are part of the answer. ")],-1),f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Cells versus calls ",-1),f("p",{class:"text-ink-faint"},[j(" The stats panel counts both: the cells this table costs, and the calls the naive recursion would have made on the same input. Fibonacci at n = 40 is 41 cells against 331 million calls. The call counts are exact, not estimated — and where one grows past what a JavaScript number can hold exactly, it is shown as a lower bound ("),f("code",{class:"font-mono text-xs"},"> 9.0e15"),j(") rather than as a wrong-looking round number. ")],-1)])]),_:1}))}}),O0={class:"space-y-4"},T0={class:"text-xs text-ink-faint"},M0={key:0,class:"mt-3 text-xs text-danger"},I0={key:1,class:"mt-3 text-xs text-ink-faint"},j0={class:"mt-4"},R0=Q({__name:"DpInputPanel",props:{algoKey:{},input:{},canEdit:{type:Boolean}},emits:["update:input","shuffle"],setup(e,{emit:t}){const n=e,s=t,o=Pe({n:12,coins:"",amount:11,values:"",weights:"",itemValues:"",capacity:9,a:"",b:"",dims:""});let a="";const r=S(()=>Bt[n.algoKey]),i=S(()=>Ou(r.value,n.input)),l=S(()=>r.value.kind),c=S(()=>{const v=i.value.axes.colTitle||"size";return v.charAt(0).toUpperCase()+v.slice(1)}),u=S(()=>{const{rows:v,cols:x}=i.value.dims;return{rows:v,cols:x,cells:v*x}});function d(){const v=Nn(o.weights,{min:1,max:99,maxLength:30});if(v.error)return{items:null,error:v.error};const $=o.itemValues.trim()===""?{values:v.values.map(()=>0),error:null}:Nn(o.itemValues,{min:0,max:999,maxLength:30});return $.error?{items:null,error:$.error}:$.values.length!==v.values.length?{items:null,error:`Give one value per weight — ${v.values.length} weights, ${$.values.length} values.`}:{items:v.values.map((E,D)=>({weight:E,value:$.values[D]})),error:null}}const h=S(()=>{switch(l.value){case"scalar":return{input:{kind:"scalar",n:o.n},error:null};case"coins":{const v=Nn(o.coins,{min:1,max:99,maxLength:8});return v.error?{input:null,error:v.error}:{input:{kind:"coins",coins:v.values,amount:o.amount},error:null}}case"sequence":{const v=Nn(o.values,{min:1,max:99,maxLength:40});return v.error?{input:null,error:v.error}:{input:{kind:"sequence",values:v.values},error:null}}case"items":{const{items:v,error:x}=d();return v===null?{input:null,error:x}:{input:{kind:"items",items:v,capacity:o.capacity},error:null}}case"strings2":return{input:{kind:"strings2",a:o.a,b:o.b},error:null};case"chain":{const v=Nn(o.dims,{min:1,max:999,maxLength:31});return v.error?{input:null,error:v.error}:{input:{kind:"chain",dims:v.values},error:null}}}return{input:null,error:null}}),p=S(()=>h.value.error!==null?h.value.error:h.value.input===null?null:Qo(r.value,h.value.input));function g(){const v=h.value.input;v!==null&&Qo(r.value,v)===null&&(a=Js(v),s("update:input",v))}function b(v,x){o[v]=x,g()}function w(v){switch(v.kind){case"scalar":o.n=v.n;break;case"coins":o.coins=v.coins.join(", "),o.amount=v.amount;break;case"sequence":o.values=v.values.join(", ");break;case"items":o.weights=v.items.map(x=>x.weight).join(", "),o.itemValues=v.items.map(x=>x.value).join(", "),o.capacity=v.capacity;break;case"strings2":o.a=v.a,o.b=v.b;break;case"chain":o.dims=v.dims.join(", ");break}a=Js(v)}return Ae(()=>n.input,v=>{Js(v)!==a&&w(v)},{immediate:!0,deep:!0}),(v,x)=>(y(),G(ke,{title:"Input"},{default:T(()=>[f("div",O0,[l.value==="scalar"?(y(),G(Dt,{key:0,label:"n","model-value":o.n,min:0,max:40,disabled:!e.canEdit,"onUpdate:modelValue":x[0]||(x[0]=$=>b("n",$))},null,8,["model-value","disabled"])):l.value==="coins"?(y(),k(W,{key:1},[A(At,{label:"Coin values",placeholder:"1, 3, 4",monospace:"","model-value":o.coins,disabled:!e.canEdit,"onUpdate:modelValue":x[1]||(x[1]=$=>b("coins",$))},null,8,["model-value","disabled"]),A(Dt,{label:c.value,"model-value":o.amount,min:0,max:60,disabled:!e.canEdit,"onUpdate:modelValue":x[2]||(x[2]=$=>b("amount",$))},null,8,["label","model-value","disabled"])],64)):l.value==="sequence"?(y(),G(At,{key:2,label:"Sequence",placeholder:"3, 10, 2, 1, 20",monospace:"","model-value":o.values,disabled:!e.canEdit,"onUpdate:modelValue":x[3]||(x[3]=$=>b("values",$))},null,8,["model-value","disabled"])):l.value==="items"?(y(),k(W,{key:3},[A(At,{label:"Item weights",placeholder:"2, 3, 4, 5",monospace:"","model-value":o.weights,disabled:!e.canEdit,"onUpdate:modelValue":x[4]||(x[4]=$=>b("weights",$))},null,8,["model-value","disabled"]),A(At,{label:"Item values (blank = all zero)",placeholder:"3, 4, 5, 8",monospace:"","model-value":o.itemValues,disabled:!e.canEdit,"onUpdate:modelValue":x[5]||(x[5]=$=>b("itemValues",$))},null,8,["model-value","disabled"]),A(Dt,{label:c.value,"model-value":o.capacity,min:0,max:60,disabled:!e.canEdit,"onUpdate:modelValue":x[6]||(x[6]=$=>b("capacity",$))},null,8,["label","model-value","disabled"])],64)):l.value==="strings2"?(y(),k(W,{key:4},[A(At,{label:"String a (rows)",placeholder:"kitten",monospace:"","model-value":o.a,disabled:!e.canEdit,"onUpdate:modelValue":x[7]||(x[7]=$=>b("a",$))},null,8,["model-value","disabled"]),A(At,{label:"String b (columns)",placeholder:"sitting",monospace:"","model-value":o.b,disabled:!e.canEdit,"onUpdate:modelValue":x[8]||(x[8]=$=>b("b",$))},null,8,["model-value","disabled"])],64)):(y(),k(W,{key:5},[A(At,{label:"Matrix dimensions",placeholder:"40, 20, 30, 10, 30",monospace:"","model-value":o.dims,disabled:!e.canEdit,"onUpdate:modelValue":x[9]||(x[9]=$=>b("dims",$))},null,8,["model-value","disabled"]),f("p",T0,O(u.value.rows)+" matrices — dimension i and i + 1 are the shape of matrix i. ",1)],64))]),p.value?(y(),k("p",M0,O(p.value),1)):(y(),k("p",I0," Table: "+O(u.value.rows)+" × "+O(u.value.cols)+" = "+O(u.value.cells.toLocaleString())+" cells (limit "+O(m(vr).toLocaleString())+"). ",1)),f("div",j0,[A(pe,{variant:"quiet",class:"w-full",disabled:!e.canEdit,onClick:x[10]||(x[10]=$=>s("shuffle"))},{default:T(()=>[...x[11]||(x[11]=[j(" Shuffle input ",-1)])]),_:1},8,["disabled"])])]),_:1}))}}),wi=Q({__name:"AvStatGrid",props:{cells:{},columns:{default:4}},setup(e){const t={2:"grid grid-cols-2 gap-2",3:"grid grid-cols-2 gap-2 sm:grid-cols-3",4:"grid grid-cols-2 gap-2 sm:grid-cols-4"};return(n,s)=>(y(),k("div",{class:J(t[e.columns])},[(y(!0),k(W,null,oe(e.cells,o=>(y(),G(qt,{key:o.label,label:o.label,value:o.value},null,8,["label","value"]))),128))],2))}}),D0={key:0,class:"mb-3 break-words rounded-xl bg-ok-soft p-3 text-center text-sm font-semibold text-ok-ink"},L0={key:1,class:"mb-3 rounded-xl bg-warn-soft p-3 text-center text-xs font-semibold text-warn-ink"},N0=Q({__name:"DpStats",props:{cellsFilled:{},fillable:{},rows:{},cols:{},naiveCalls:{},speedup:{},steps:{},elapsedMs:{},status:{},result:{},truncated:{type:Boolean}},setup(e){const t=e,n=S(()=>t.speedup<=0?"—":`${Mu(t.naiveCalls)?"> ":""}${xl(Math.round(t.speedup))}×`),s=S(()=>[{label:"Cells filled",value:`${t.cellsFilled.toLocaleString()} / ${t.fillable.toLocaleString()}`},{label:"Naive calls",value:xl(t.naiveCalls)},{label:"Cheaper by",value:n.value},{label:"Table",value:`${t.rows} × ${t.cols}`},{label:"Steps",value:t.steps.toLocaleString()},{label:"Elapsed",value:`${(t.elapsedMs/1e3).toFixed(2)}s`}]);return(o,a)=>(y(),G(ke,{title:"Stats"},{header:T(()=>[A(In,{status:e.status},null,8,["status"])]),default:T(()=>[e.result?(y(),k("div",D0,O(e.result),1)):te("",!0),e.truncated?(y(),k("div",L0," The step cap stopped this run early — the counts below are partial. ")):te("",!0),A(wi,{cells:s.value,columns:3},null,8,["cells"])]),_:1}))}}),P0=34,F0=4,B0=40,H0=6;function tc(e,t,n,s=0){const o=n.x-e.x,a=n.y-e.y,r=Math.hypot(o,a);if(r===0)return{x:e.x,y:e.y};const i=o/r,l=a/r,c=i===0?1/0:t.w/Math.abs(i),u=l===0?1/0:t.h/Math.abs(l),d=Math.min(c,u)+s;return{x:e.x+i*d,y:e.y+l*d}}function V0(e){const t=Math.max(0,e.rows),n=Math.max(0,e.cols),s=e.cell??P0,o=e.gap??F0,a=e.header??B0,r=e.pad??H0,i=e.rowHeader??a,l=s+o,c=r+i,u=r+a,d=n===0?c+r:c+n*l-o+r,h=t===0?u+r:u+t*l-o+r,p={w:s/2,h:s/2},g=(w,v)=>({x:c+v*l,y:u+w*l,w:s,h:s}),b=(w,v)=>({x:c+v*l+s/2,y:u+w*l+s/2});return{rows:t,cols:n,cell:s,gap:o,header:a,pad:r,width:d,height:h,viewBox:`0 0 ${d} ${h}`,cellRect:g,center:b,rowHeaderRect:w=>({x:r,y:u+w*l,w:i,h:s}),colHeaderRect:w=>({x:c+w*l,y:r,w:s,h:a}),arrow:(w,v)=>{if(w.row===v.row&&w.col===v.col)return null;const x=b(w.row,w.col),$=b(v.row,v.col),E=tc(x,p,$,1),D=tc($,p,x,3);return{x1:E.x,y1:E.y,x2:D.x,y2:D.y}}}}const z0={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},U0={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},q0={key:0,class:"rounded-lg bg-surface-alt px-2 py-1 font-mono text-xs text-accent"},K0=["width","height","viewBox"],W0=["x","y"],G0=["x","y"],Y0=["x","y"],X0=["x","y"],J0=["aria-label","data-cell","data-tone","onPointerenter"],Q0=["x","y","width","height"],Z0=["x","y","font-size"],e$={class:"pointer-events-none"},t$=["x1","y1","x2","y2"],n$=["x1","y1","x2","y2","stroke-width","marker-end"],nc=12,s$=Q({__name:"DpTable",props:{table:{},axes:{},recurrence:{default:""},cursor:{default:null},deps:{default:()=>[]},chosen:{default:null},path:{default:()=>[]},hoverCell:{default:null},hoverDeps:{default:()=>[]},title:{default:"Table"}},emits:["hover-cell"],setup(e,{emit:t}){const n=e,s=t,o={empty:"fill-tone-idle-soft",filled:"fill-tone-settled-soft",path:"fill-tone-trace-soft",dep:"fill-tone-trace-soft",focus:"fill-tone-probe-soft/60",filling:"fill-tone-active-soft"},a=On([{tone:"idle",label:"Not computed"},{tone:"settled",label:"Computed"},{tone:"active",label:"Filling now"},{tone:"trace",label:"Read by this cell"},{tone:"trace",label:"Traceback"}]);function r(B){return`${B.row},${B.col}`}const i=S(()=>n.table.length),l=S(()=>{var B;return((B=n.table[0])==null?void 0:B.length)??0}),c=S(()=>{const B=Math.max(0,...n.axes.rowHeaders.map(P=>P.length));return Math.max(40,Math.min(B,nc)*6+12)}),u=S(()=>V0({rows:i.value,cols:l.value,rowHeader:c.value})),d=S(()=>new Set(n.deps.map(r))),h=S(()=>new Set(n.hoverDeps.map(r))),p=S(()=>new Set(n.path.map(r)));function g(B,P){const I=`${B},${P}`;return n.cursor&&n.cursor.row===B&&n.cursor.col===P?"filling":n.hoverCell&&n.hoverCell.row===B&&n.hoverCell.col===P?"focus":d.value.has(I)||h.value.has(I)?"dep":p.value.has(I)?"path":n.table[B][P]===null?"empty":"filled"}function b(B){return Math.round(Math.min(13,50/Math.max(1,B.length))*2)/2}function w(B,P=7){return B.length>P?`${B.slice(0,P-1)}…`:B}const v={empty:"",filled:"",filling:", being computed now",focus:"",dep:", read by the current cell",path:", on the traceback path"},x=S(()=>{const B=[];for(let P=0;P<i.value;P++)for(let I=0;I<l.value;I++){const re=n.table[P][I],V=ss(re),ne=g(P,I),R=n.axes.rowHeaders[P]??String(P),Z=n.axes.colHeaders[I]??String(I);B.push({key:`${P},${I}`,row:P,col:I,rect:u.value.cellRect(P,I),text:V,fontSize:b(V),tone:ne,label:re===null?`${R} by ${Z}: not computed yet`:`${R} by ${Z}: ${V}${v[ne]}`})}return B}),$=S(()=>Array.from({length:l.value},(B,P)=>{const I=n.axes.colHeaders[P]??String(P),re=u.value.colHeaderRect(P);return{key:P,x:re.x+u.value.cell/2,y:re.y+re.h-8,text:w(I),full:I}})),E=S(()=>Array.from({length:i.value},(B,P)=>{const I=n.axes.rowHeaders[P]??String(P),re=u.value.rowHeaderRect(P);return{key:P,x:re.x+re.w-6,y:re.y+re.h/2,text:w(I,nc),full:I}}));function D(B,P,I){if(B===null)return[];const re=new Set,V=[];for(const ne of P){const R=r(ne);if(re.has(R))continue;re.add(R);const Z=u.value.arrow(ne,B);Z!==null&&V.push({key:R,...Z,chosen:I!==null&&I.row===ne.row&&I.col===ne.col,label:ne.label})}return V.sort((ne,R)=>Number(ne.chosen)-Number(R.chosen))}const X=S(()=>D(n.cursor,n.deps,n.chosen)),le=S(()=>{const B=n.hoverCell;return B===null?[]:n.cursor&&n.cursor.row===B.row&&n.cursor.col===B.col?[]:D(B,n.hoverDeps,null)});function z(B,P){s("hover-cell",{row:B,col:P})}return(B,P)=>(y(),G(ke,null,{default:T(()=>[f("div",z0,[f("h2",U0,O(e.title),1),e.recurrence?(y(),k("code",q0,O(e.recurrence),1)):te("",!0),A(Vn,{items:m(a)},null,8,["items"])]),f("div",{class:"max-h-[max(18rem,50vh)] overflow-auto rounded-xl bg-surface-alt p-3",onPointerleave:P[0]||(P[0]=I=>s("hover-cell",null))},[(y(),k("svg",{width:u.value.width,height:u.value.height,viewBox:u.value.viewBox,class:"mx-auto block select-none"},[P[1]||(P[1]=f("defs",null,[f("marker",{id:"dp-arrowhead",viewBox:"0 0 8 8",refX:"7",refY:"4",markerWidth:"5",markerHeight:"5",orient:"auto-start-reverse"},[f("path",{d:"M0 0 L8 4 L0 8 z",class:"fill-ink-muted"})]),f("marker",{id:"dp-arrowhead-chosen",viewBox:"0 0 8 8",refX:"7",refY:"4",markerWidth:"5",markerHeight:"5",orient:"auto-start-reverse"},[f("path",{d:"M0 0 L8 4 L0 8 z",class:"fill-tone-active"})])],-1)),(y(!0),k(W,null,oe($.value,I=>(y(),k("text",{key:`col-${I.key}`,x:I.x,y:I.y,"text-anchor":"middle","dominant-baseline":"central",class:"fill-ink-muted text-[10px] font-semibold"},[f("title",null,O(I.full),1),j(" "+O(I.text),1)],8,W0))),128)),(y(!0),k(W,null,oe(E.value,I=>(y(),k("text",{key:`row-${I.key}`,x:I.x,y:I.y,"text-anchor":"end","dominant-baseline":"central",class:"fill-ink-muted text-[10px] font-semibold"},[f("title",null,O(I.full),1),j(" "+O(I.text),1)],8,G0))),128)),e.axes.colTitle?(y(),k("text",{key:0,x:u.value.pad+4,y:u.value.pad+u.value.header/2-6,class:"fill-ink-faint text-[9px] font-semibold uppercase tracking-wide"},O(e.axes.colTitle)+" → ",9,Y0)):te("",!0),e.axes.rowTitle?(y(),k("text",{key:1,x:u.value.pad+4,y:u.value.pad+u.value.header/2+8,class:"fill-ink-faint text-[9px] font-semibold uppercase tracking-wide"},O(e.axes.rowTitle)+" ↓ ",9,X0)):te("",!0),(y(!0),k(W,null,oe(x.value,I=>(y(),k("g",{key:I.key,role:"img","aria-label":I.label,"data-cell":I.key,"data-tone":I.tone,onPointerenter:re=>z(I.row,I.col)},[f("title",null,O(I.label),1),f("rect",{x:I.rect.x,y:I.rect.y,width:I.rect.w,height:I.rect.h,rx:"4",class:J(["transition-colors duration-150 ease-out",o[I.tone]])},null,10,Q0),f("text",{x:I.rect.x+I.rect.w/2,y:I.rect.y+I.rect.h/2,"font-size":I.fontSize,"text-anchor":"middle","dominant-baseline":"central",class:J(["pointer-events-none font-semibold",I.tone==="empty"?"fill-ink-faint":"fill-ink"])},O(I.text),11,Z0)],40,J0))),128)),f("g",e$,[(y(!0),k(W,null,oe(le.value,I=>(y(),k("line",{key:`hover-${I.key}`,x1:I.x1,y1:I.y1,x2:I.x2,y2:I.y2,"stroke-width":"1.5","stroke-dasharray":"3 3","marker-end":"url(#dp-arrowhead)",class:"stroke-ink-muted"},null,8,t$))),128)),(y(!0),k(W,null,oe(X.value,I=>(y(),k("line",{key:I.key,x1:I.x1,y1:I.y1,x2:I.x2,y2:I.y2,"stroke-width":I.chosen?2.5:1.5,"marker-end":I.chosen?"url(#dp-arrowhead-chosen)":"url(#dp-arrowhead)",class:J(I.chosen?"stroke-tone-active":"stroke-ink-muted")},[f("title",null,O(I.label),1)],10,n$))),128))])],8,K0))],32),P[2]||(P[2]=f("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Hover any cell to see which cells its value was read from. ",-1))]),_:1}))}}),o$=Q({__name:"DpView",setup(e){const t=hv(),n=Rs();function s(l){return t.dims.value.rows===1?`dp[${l.col}]`:`dp[${l.row}][${l.col}]`}function o(l){const c=t.view.chosen;return c!==null&&c.row===l.row&&c.col===l.col}const a=S(()=>t.view.deps.map(l=>({label:l.label,value:`${s(l)} = ${ss(l.value)}`,tone:o(l)?"good":"neutral"}))),r=S(()=>t.current.value===null?null:t.view.cursor!==null?`Computing ${s(t.view.cursor)}`:t.view.result!==null?"Finished — the answer is decoded from the table":t.view.path.length>0?"Tracing back through the branches that won":null),i=S(()=>{const l=t.current.value;return l&&Jw(l)});return(l,c)=>(y(),G(Xt,null,{stage:T(()=>[A(s$,{table:m(t).table.value,axes:m(t).axes.value,recurrence:m(t).recurrence.value,cursor:m(t).view.cursor,deps:m(t).view.deps,chosen:m(t).view.chosen,path:m(t).view.path,"hover-cell":m(t).hoverCell.value,"hover-deps":m(t).hoverDeps.value,onHoverCell:c[0]||(c[0]=u=>m(t).setHoverCell(u))},null,8,["table","axes","recurrence","cursor","deps","chosen","path","hover-cell","hover-deps"])]),transport:T(()=>[A(Jt,{speed:m(t).speed.value,"onUpdate:speed":c[1]||(c[1]=u=>m(t).speed.value=u),player:m(t),caption:i.value,blocked:!m(t).canRun.value},null,8,["speed","player","caption","blocked"])]),readout:T(()=>[A(N0,{"cells-filled":m(t).stats.value.cellsFilled,fillable:m(t).stats.value.fillable,rows:m(t).stats.value.rows,cols:m(t).stats.value.cols,"naive-calls":m(t).stats.value.naiveCalls,speedup:m(t).stats.value.speedup,steps:m(t).stepCount.value,"elapsed-ms":m(t).elapsedMs.value,status:m(t).status.value,result:m(t).view.result,truncated:m(t).truncated.value},null,8,["cells-filled","fillable","rows","cols","naive-calls","speedup","steps","elapsed-ms","status","result","truncated"])]),setup:T(()=>[A(Fn,{modelValue:m(t).algoKey.value,"onUpdate:modelValue":c[2]||(c[2]=u=>m(t).algoKey.value=u),algorithms:m(Bt),columns:2,disabled:!m(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(R0,{"algo-key":m(t).algoKey.value,input:m(t).input.value,"can-edit":m(t).canEdit.value,"onUpdate:input":c[3]||(c[3]=u=>m(t).setInput(u)),onShuffle:c[4]||(c[4]=u=>m(t).randomizeSeed())},null,8,["algo-key","input","can-edit"]),m(n)?te("",!0):(y(),G(A0,{key:0}))]),details:T(()=>[A(yi,{headline:r.value,formula:m(t).view.explain,rows:a.value,empty:"Run a step to see how a cell was computed."},null,8,["headline","formula","rows"]),A(_a,{lines:m(t).pseudocodeLines.value,source:m(t).sourceCode.value.text,"source-file":m(t).sourceCode.value.file,"active-line":m(t).activeLine.value,"active-source-lines":m(t).activeSourceLines.value},null,8,["lines","source","source-file","active-line","active-source-lines"])]),_:1}))}}),a$=Q({__name:"MstGuide",setup(e){return(t,n)=>(y(),G(ko,{"remember-as":"mst",title:"How to read this",summary:"A disjoint set answers one question fast: are these two nodes already connected?","start-open":""},{default:T(()=>[...n[0]||(n[0]=[f("p",{class:"mb-3 text-ink-muted"},[j(" A "),f("b",null,"disjoint-set forest"),j(" (union-find) partitions a collection of elements into groups — here, nodes into the components they belong to — and supports exactly two operations: "),f("code",{class:"font-mono text-xs"},"find(x)"),j(", which returns the group's representative, and "),f("code",{class:"font-mono text-xs"},"union(a, b)"),j(", which merges two groups into one. Two elements are in the same group precisely when "),f("code",{class:"font-mono text-xs"},"find"),j(" returns the same answer for both. The forest panel on the right draws exactly that: an arrow from each node to its parent, with a self-pointing root marking a group's representative. ")],-1),f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Two optimizations, one payoff ",-1),f("ul",{class:"mb-4 space-y-2 text-ink-muted"},[f("li",null,[f("b",null,"Union by rank."),j(" When two trees merge, the shallower one is hung under the deeper one, never the other way round. Do this consistently and a forest built from n elements can never get deeper than log₂(n) — the Stats panel's "),f("b",null,"Max Depth"),j(" is that bound made visible, not just another counter. ")]),f("li",null,[f("b",null,"Path compression."),j(" Every "),f("code",{class:"font-mono text-xs"},"find"),j(" re-hangs every node it walked through directly onto the root it found. The next "),f("code",{class:"font-mono text-xs"},"find"),j(" on any of those nodes is then one hop instead of a walk — watch the forest panel's nodes flip from "),f("span",{class:"font-semibold text-tone-probe-ink"},"on find path"),j(" to "),f("span",{class:"font-semibold text-tone-settled-ink"},"re-hung"),j(" the instant this happens. ")])],-1),f("p",{class:"mb-4 text-ink-muted"},[j(" Neither optimization is required for correctness — a disjoint set built without them still answers "),f("code",{class:"font-mono text-xs"},"find"),j(" and "),f("code",{class:"font-mono text-xs"},"union"),j(" correctly, just slowly, degenerating toward a linked list under an unlucky sequence of unions. Together they bring every operation down to "),f("code",{class:"font-mono text-xs"},"O(α(n))"),j(" amortized — "),f("code",{class:"font-mono text-xs"},"α"),j(' being the inverse Ackermann function, which is under 5 for any n you could ever construct. That is "constant time" in every practical sense. ')],-1),f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why Kruskal needs exactly this ",-1),f("p",{class:"mb-2 text-ink-muted"},[j(` Kruskal's rule is trivial to state — sort every edge by weight, then accept it unless its two endpoints are already connected — and completely useless without a fast answer to "already connected?", asked once per edge, on a component structure that is changing under the question as edges get accepted. A disjoint set is the one structure built to answer that question near-instantly: `),f("code",{class:"font-mono text-xs"},"find(u) === find(v)"),j(" is the whole cycle check, and "),f("code",{class:"font-mono text-xs"},"union(u, v)"),j(" is the whole merge. The two obvious alternatives are both dramatically worse — re-running a traversal from scratch per edge to check connectivity is O(E) work E times over, and maintaining an explicit component-id array means relabelling half the graph on every merge. ")],-1),f("p",{class:"text-ink-faint"},` Prim doesn't strictly need one — it could track "in the tree / not in the tree" with a plain boolean array — but this visualization runs a real disjoint set underneath it anyway, purely so both algorithms render through the same forest panel. See prim.ts's own header comment for exactly which of its counters are meaningful as a result and which are just bookkeeping. `,-1)])]),_:1}))}}),r$={class:"space-y-4"},i$=Q({__name:"MstControls",props:{nodeCount:{},seed:{},canEdit:{type:Boolean}},emits:["update:nodeCount","update:seed","randomize"],setup(e,{emit:t}){const n=t;function s(o){const a=Number(o);Number.isInteger(a)&&n("update:seed",a)}return(o,a)=>(y(),G(ke,{title:"Options"},{default:T(()=>[f("div",r$,[A(Dt,{label:"Node count","model-value":e.nodeCount,min:m(rd),max:m(id),disabled:!e.canEdit,"onUpdate:modelValue":a[0]||(a[0]=r=>n("update:nodeCount",r))},null,8,["model-value","min","max","disabled"]),A(At,{label:"Seed",monospace:"","model-value":String(e.seed),disabled:!e.canEdit,"onUpdate:modelValue":s},null,8,["model-value","disabled"])]),A(pe,{variant:"neutral",class:"mt-4 w-full",disabled:!e.canEdit,onClick:a[1]||(a[1]=r=>n("randomize"))},{default:T(()=>[A(jt,{name:"shuffle"}),a[2]||(a[2]=j(" Shuffle ",-1))]),_:1},8,["disabled"]),a[3]||(a[3]=f("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Node count, seed & algorithm lock while a run is in progress. ",-1))]),_:1}))}}),l$={class:"flex flex-wrap items-end gap-2"},c$={class:"block"},u$=["disabled"],d$={class:"block w-16"},h$=["max","disabled"],p$={key:0,class:"block w-16"},f$=["max","disabled"],m$={key:0,class:"mt-1.5 text-xs text-danger"},g$={class:"mt-1.5 text-xs text-ink-faint"},b$={class:"mt-4"},v$={key:0,class:"text-sm text-ink-faint"},y$={key:1,class:"max-h-48 space-y-1 overflow-y-auto pr-1"},w$={class:"font-mono font-semibold text-ink"},x$=["disabled","aria-label","onClick"],k$={class:"mt-4 grid grid-cols-2 gap-2"},$$=Q({__name:"DsuOpBuilder",props:{ops:{},nodeCount:{},canEdit:{type:Boolean}},emits:["update:ops","randomize"],setup(e,{emit:t}){const n=e,s=t,o=L("union"),a=L("0"),r=L("0"),i=L(null),l=S(()=>Math.max(0,n.nodeCount-1));function c(g){const b=Number(g);return!Number.isInteger(b)||b<0||b>l.value?null:b}function u(g){return g.kind==="union"?`union(${g.a}, ${g.b})`:`find(${g.a})`}function d(){if(!n.canEdit)return;const g=c(a.value);if(g===null){i.value=`Node index must be a whole number from 0 to ${l.value}.`;return}if(o.value==="find"){i.value=null,s("update:ops",[...n.ops,{kind:"find",a:g}]);return}const b=c(r.value);if(b===null){i.value=`Node index must be a whole number from 0 to ${l.value}.`;return}i.value=null,s("update:ops",[...n.ops,{kind:"union",a:g,b}])}function h(g){n.canEdit&&s("update:ops",n.ops.filter((b,w)=>w!==g))}function p(){n.canEdit&&s("update:ops",[])}return(g,b)=>(y(),G(ke,{title:"Operation Script"},{default:T(()=>[f("div",l$,[f("label",c$,[b[5]||(b[5]=f("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"}," Op ",-1)),ws(f("select",{"onUpdate:modelValue":b[0]||(b[0]=w=>o.value=w),disabled:!e.canEdit,class:"rounded-xl border border-line bg-surface-raised px-2.5 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"},[...b[4]||(b[4]=[f("option",{value:"union"},"union",-1),f("option",{value:"find"},"find",-1)])],8,u$),[[Jp,o.value]])]),f("label",d$,[b[6]||(b[6]=f("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"}," a ",-1)),ws(f("input",{"onUpdate:modelValue":b[1]||(b[1]=w=>a.value=w),type:"number",min:0,max:l.value,disabled:!e.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-2.5 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"},null,8,h$),[[ro,a.value]])]),o.value==="union"?(y(),k("label",p$,[b[7]||(b[7]=f("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"}," b ",-1)),ws(f("input",{"onUpdate:modelValue":b[2]||(b[2]=w=>r.value=w),type:"number",min:0,max:l.value,disabled:!e.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-2.5 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"},null,8,f$),[[ro,r.value]])])):te("",!0),A(pe,{variant:"quiet",disabled:!e.canEdit,onClick:d},{default:T(()=>[...b[8]||(b[8]=[j("Add",-1)])]),_:1},8,["disabled"])]),i.value?(y(),k("p",m$,O(i.value),1)):te("",!0),f("p",g$,"Valid nodes for this forest: 0 to "+O(l.value)+".",1),f("div",b$,[e.ops.length===0?(y(),k("p",v$," No operations yet — add one above, or generate a random script. ")):(y(),k("ol",y$,[(y(!0),k(W,null,oe(e.ops,(w,v)=>(y(),k("li",{key:v,class:"flex items-center justify-between gap-2 rounded-lg border border-line bg-surface-alt px-2.5 py-1.5 text-xs"},[f("span",w$,O(v+1)+". "+O(u(w)),1),f("button",{type:"button",disabled:!e.canEdit,class:"rounded px-1.5 py-0.5 text-ink-faint transition-colors hover:bg-danger-soft hover:text-danger disabled:cursor-not-allowed disabled:opacity-50","aria-label":`Remove ${u(w)}`,onClick:x=>h(v)}," ✕ ",8,x$)]))),128))]))]),f("div",k$,[A(pe,{variant:"quiet",disabled:!e.canEdit||e.ops.length===0,onClick:p},{default:T(()=>[...b[9]||(b[9]=[j(" Clear ",-1)])]),_:1},8,["disabled"]),A(pe,{variant:"quiet",disabled:!e.canEdit,onClick:b[3]||(b[3]=w=>s("randomize"))},{default:T(()=>[...b[10]||(b[10]=[j(" Random script ",-1)])]),_:1},8,["disabled"])]),b[11]||(b[11]=f("p",{class:"mt-3 text-xs text-ink-faint"}," Compose the whole script, then press Run — see the guide above for why one continuous history is the point. ",-1))]),_:1}))}}),S$=Q({__name:"MstStats",props:{stats:{},status:{},isDsuMode:{type:Boolean,default:!1}},setup(e){const t=e,n=S(()=>[{label:"Finds",value:t.stats.finds.toLocaleString()},{label:"Unions",value:t.stats.unions.toLocaleString()},{label:"Compressions",value:t.stats.compressions.toLocaleString()},{label:"Max Depth",value:t.stats.maxDepth.toLocaleString()},{label:"MST Weight",value:t.isDsuMode?"—":t.stats.totalWeight.toLocaleString()},{label:"Components",value:t.stats.components.toLocaleString()}]);return(s,o)=>(y(),G(ke,{title:"Stats"},{header:T(()=>[A(In,{status:e.status},null,8,["status"])]),default:T(()=>[A(wi,{cells:n.value,columns:3},null,8,["cells"])]),_:1}))}}),_$={xSpacing:46,ySpacing:54,xMargin:30,yMargin:28,rootGap:1};function E$(e,t={}){const{xSpacing:n,ySpacing:s,xMargin:o,yMargin:a,rootGap:r}={..._$,...t},i=e.length,l=Array.from({length:i},()=>[]),c=[];for(let v=0;v<i;v++){const x=e[v];x===v?c.push(v):x>=0&&x<i&&l[x].push(v)}const u=new Map,d=[],h=new Set;let p=0;function g(v){const x=[{id:v,depth:0,cursor:0}];for(h.add(v);x.length>0;){const $=x[x.length-1],E=l[$.id];if($.cursor<E.length){const z=E[$.cursor];if($.cursor+=1,h.has(z))continue;h.add(z),x.push({id:z,depth:$.depth+1,cursor:0});continue}x.pop();const D=E.map(z=>u.get(z)).filter(z=>z!==void 0);let X,le;if(D.length===0){const z=p;p+=1,X=o+z*n,le=[z,z]}else{const z=D.map(B=>B.x);X=(Math.min(...z)+Math.max(...z))/2,le=[Math.min(...D.map(B=>B.span[0])),Math.max(...D.map(B=>B.span[1]))]}u.set($.id,{id:$.id,x:X,y:a+$.depth*s,depth:$.depth,parent:$.id===e[$.id]?null:e[$.id],span:le})}}for(const v of c)p>0&&(p+=r),g(v);const b=[...u.values()].sort((v,x)=>v.id-x.id);for(const v of b)v.parent!==null&&u.has(v.parent)&&d.push({from:v.parent,to:v.id});const w=b.reduce((v,x)=>Math.max(v,x.depth),0);return{nodes:b,edges:d,slotCount:p,width:Math.max(o*2,o*2+Math.max(0,p-1)*n),height:a*2+w*s}}const C$={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},A$={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},O$={key:0,class:"py-8 text-center text-sm text-ink-faint"},T$={class:"overflow-x-auto rounded-xl bg-surface-alt p-3"},M$=["viewBox","width","height"],I$=["x1","y1","x2","y2"],j$=["cx","cy"],R$=["cx","cy"],D$=["x","y"],L$=["x","y"],N$={class:"flex flex-wrap gap-1.5"},P$={class:"w-full bg-line/70 py-0.5 text-center text-[10px] font-medium text-ink-muted"},F$={class:"py-1 font-mono text-sm font-semibold text-ink"},B$={class:"mt-3 text-center text-xs text-ink-faint"},sc=Q({__name:"DsuForest",props:{parent:{},setSize:{default:()=>[]},rank:{default:()=>[]},findPath:{default:()=>[]},compressed:{default:()=>[]},active:{default:null},labels:{default:()=>[]},title:{default:"Disjoint-Set Forest"},hint:{default:"Each tree is one set. An arrow points from a node to its parent; a node pointing at itself is a root."}},setup(e){const t=e,n={cursor:at.active,compressed:at.settled,path:at.probe,root:"fill-accent",default:at.idle},s={cursor:`${Xe.active} ${kt.active}`,compressed:`${Xe.settled} ${kt.settled}`,path:`${Xe.probe} ${kt.probe}`,root:"border-accent/60 bg-accent-soft",default:`${Xe.idle} ${kt.idle}`},o=On([{tone:"probe",label:"On find path"},{tone:"settled",label:"Re-hung"},{tone:"active",label:"Cursor"}]),a=S(()=>new Set(t.findPath)),r=S(()=>new Set(t.compressed)),i=S(()=>E$(t.parent)),l=S(()=>new Map(i.value.nodes.map(g=>[g.id,g])));function c(g){return g===t.active?"cursor":r.value.has(g)?"compressed":a.value.has(g)?"path":t.parent[g]===g?"root":"default"}function u(g){return t.labels[g]??String(g)}const d=S(()=>t.parent.length===0);function h(g){return t.parent[g]!==g?null:t.rank[g]??null}function p(g){return t.parent[g]!==g?null:t.setSize[g]??null}return(g,b)=>(y(),G(ke,{class:"flex flex-col"},{default:T(()=>[f("div",C$,[f("h2",A$,O(e.title),1),b[0]||(b[0]=f("div",{class:"flex flex-wrap items-center gap-3 text-xs text-ink-muted"},[f("span",{class:"flex items-center gap-1.5"},[f("i",{class:"h-3 w-3 rounded-mark bg-accent"}),j("Root")])],-1)),A(Vn,{items:m(o)},null,8,["items"])]),d.value?(y(),k("p",O$,"The forest is empty.")):(y(),k(W,{key:1},[f("div",T$,[(y(),k("svg",{viewBox:`0 0 ${i.value.width} ${i.value.height}`,width:i.value.width,height:i.value.height,class:"mx-auto block max-h-[42vh] w-full",preserveAspectRatio:"xMidYMid meet"},[(y(!0),k(W,null,oe(i.value.edges,w=>{var v,x,$,E;return y(),k("line",{key:`${w.from}-${w.to}`,x1:(v=l.value.get(w.to))==null?void 0:v.x,y1:(x=l.value.get(w.to))==null?void 0:x.y,x2:($=l.value.get(w.from))==null?void 0:$.x,y2:(E=l.value.get(w.from))==null?void 0:E.y,"stroke-width":"2",class:J(a.value.has(w.to)&&!r.value.has(w.to)?m(vt).probe:r.value.has(w.to)?m(vt).settled:m(vt).idle)},null,10,I$)}),128)),(y(!0),k(W,null,oe(i.value.nodes,w=>(y(),k("g",{key:w.id},[w.parent===null?(y(),k("circle",{key:0,cx:w.x,cy:w.y-15,r:"6",fill:"none","stroke-width":"1.5",class:"stroke-accent/60"},null,8,j$)):te("",!0),f("circle",{cx:w.x,cy:w.y,r:"14",class:J(["transition-colors duration-150 ease-out",n[c(w.id)]])},null,10,R$),f("text",{x:w.x,y:w.y,"text-anchor":"middle","dominant-baseline":"central",class:"pointer-events-none select-none fill-ink-inverse text-[10px] font-semibold"},O(u(w.id)),9,D$),h(w.id)!==null?(y(),k("text",{key:1,x:w.x,y:w.y+25,"text-anchor":"middle",class:"pointer-events-none select-none fill-ink-faint text-[9px] font-medium"}," rank "+O(h(w.id))+" · "+O(p(w.id)),9,L$)):te("",!0)]))),128))],8,M$))]),b[1]||(b[1]=f("h3",{class:"mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," parent[] ",-1)),f("div",N$,[(y(!0),k(W,null,oe(e.parent,(w,v)=>(y(),k("div",{key:v,class:J(["flex w-11 flex-col items-center overflow-hidden rounded-lg border transition-colors",s[c(v)]])},[f("div",P$,O(v),1),f("div",F$,O(w),1)],2))),128))]),f("p",B$,O(e.hint),1)],64))]),_:1}))}}),H$={class:"mb-3 flex flex-wrap items-center justify-between gap-2"},V$={class:"text-xs text-ink-faint"},z$={key:0,class:"py-6 text-center text-sm text-ink-faint"},U$=["data-active"],q$={class:"flex items-center gap-2"},K$={class:"font-mono font-semibold text-ink"},W$={class:"font-mono text-ink-muted"},G$=Q({__name:"EdgeList",props:{edges:{},nodes:{},consideringEdge:{},acceptedEdges:{},rejectedEdges:{}},setup(e){const t=e,n=On([{tone:"idle",label:"Pending"},{tone:"probe",label:"Considering"},{tone:"settled",label:"Accepted"},{tone:"rejected",label:"Rejected"}]),s={pending:Xe.idle,considering:`${Xe.probe} ${kt.probe}`,accepted:`${Xe.settled} ${kt.settled}`,rejected:`${Xe.rejected} ${kt.rejected}`},o={pending:et.idle,considering:et.probe,accepted:et.settled,rejected:et.rejected},a=S(()=>new Set(t.acceptedEdges)),r=S(()=>new Set(t.rejectedEdges)),i=S(()=>new Map(t.nodes.map(p=>[p.id,p.label])));function l(p){return i.value.get(p)??String(p)}function c(p){return a.value.has(p.id)?"accepted":r.value.has(p.id)?"rejected":p.id===t.consideringEdge?"considering":"pending"}const u=S(()=>t.acceptedEdges.length),d=S(()=>t.rejectedEdges.length),h=L(null);return Ae(()=>t.consideringEdge,async()=>{var g,b;if(t.consideringEdge===null)return;await os();const p=(g=h.value)==null?void 0:g.querySelector('[data-active="true"]');(b=p==null?void 0:p.scrollIntoView)==null||b.call(p,{block:"nearest"})}),(p,g)=>(y(),G(ke,{title:"Edge Queue"},{default:T(()=>[f("div",H$,[A(Vn,{items:m(n)},null,8,["items"]),f("p",V$,O(u.value)+" accepted · "+O(d.value)+" rejected · "+O(e.edges.length)+" total ",1)]),e.edges.length===0?(y(),k("p",z$," No edges yet — generate a graph to build the queue. ")):(y(),k("ol",{key:1,ref_key:"list",ref:h,class:"max-h-72 space-y-1 overflow-y-auto pr-1"},[(y(!0),k(W,null,oe(e.edges,b=>(y(),k("li",{key:b.id,"data-active":b.id===e.consideringEdge,class:J(["flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition-colors",s[c(b)]])},[f("span",q$,[f("i",{class:J(["h-2.5 w-2.5 flex-none rounded-full",o[c(b)]])},null,2),f("span",K$,O(l(b.from))+" – "+O(l(b.to)),1)]),f("span",W$,"w="+O(b.weight??1),1)],10,U$))),128))],512)),g[0]||(g[0]=f("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Lightest edges first — the exact order Kruskal considers them in. ",-1))]),_:1}))}}),Y$=Q({__name:"MstView",setup(e){const t=Ev(),n=Rs();Ae(t.nodeCount,()=>{t.canEdit.value&&t.generate()}),Ae(t.seed,()=>{t.canEdit.value&&t.generate()}),Ae(t.algoKey,()=>{t.isDone.value&&t.reset()});const s=On([{tone:"idle",label:"Idle"},{tone:"probe",label:"Considering"},{tone:"settled",label:"Accepted"},{tone:"rejected",label:"Rejected"}]),o=S(()=>t.isDsuMode.value?[]:t.graph.value.nodes.map(u=>u.label)),a=S(()=>t.canEdit.value&&t.algoKey.value==="prim"),r=S(()=>t.algoKey.value==="prim"?"Click a node to set Prim's starting point — the tree grows outward from there.":"Kruskal has no starting point: edges are accepted strictly by weight, regardless of position."),i=S(()=>{if(t.isDsuMode.value){const d=t.activeOp.value;return d?d.kind==="union"?`union(${d.a}, ${d.b})`:`find(${d.a})`:null}const u=t.graph.value.edges.find(d=>d.id===t.highlights.consideringEdge);return u?`considering ${u.from}–${u.to} (weight ${u.weight??1})`:null}),l=S(()=>t.isDsuMode.value?[{label:"Active node",value:t.activeNode.value===null?"—":String(t.activeNode.value)},{label:"Sets remaining",value:String(t.stats.value.components)}]:[{label:"Accepted",value:String(t.highlights.acceptedEdges.length),tone:"good"},{label:"Rejected",value:String(t.highlights.rejectedEdges.length),tone:t.highlights.rejectedEdges.length>0?"warn":"neutral"},{label:"Components left",value:String(t.highlights.components)}]),c=S(()=>{var u;return((u=t.current.value)==null?void 0:u.explain)??null});return(u,d)=>(y(),G(Xt,null,{stage:T(()=>[m(t).isDsuMode.value?(y(),G(sc,{key:1,parent:m(t).forest.value.parent,"set-size":m(t).forest.value.setSize,rank:m(t).forest.value.rank,"find-path":m(t).forest.value.findPath,compressed:m(t).forest.value.compressed,active:m(t).activeNode.value,labels:o.value,title:"Disjoint-Set Forest"},null,8,["parent","set-size","rank","find-path","compressed","active","labels"])):(y(),G(Ad,{key:0,nodes:m(t).graph.value.nodes,edges:m(t).graph.value.edges,"node-tone":m(t).nodeTone.value,"edge-tone":m(t).edgeTone.value,"node-badge":m(t).nodeBadge.value,"show-weights":!0,legend:m(s),title:"Graph",hint:r.value,"start-id":m(t).startId.value,"can-edit":a.value,onSetStart:d[0]||(d[0]=h=>m(t).setStart(h))},null,8,["nodes","edges","node-tone","edge-tone","node-badge","legend","hint","start-id","can-edit"]))]),transport:T(()=>[A(Jt,{speed:m(t).speed.value,"onUpdate:speed":d[1]||(d[1]=h=>m(t).speed.value=h),player:m(t),caption:c.value},null,8,["speed","player","caption"])]),readout:T(()=>[A(S$,{stats:m(t).stats.value,status:m(t).status.value,"is-dsu-mode":m(t).isDsuMode.value},null,8,["stats","status","is-dsu-mode"])]),setup:T(()=>[A(Fn,{modelValue:m(t).algoKey.value,"onUpdate:modelValue":d[2]||(d[2]=h=>m(t).algoKey.value=h),algorithms:m(yo),title:"Algorithm",columns:3,disabled:!m(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(i$,{"node-count":m(t).nodeCount.value,seed:m(t).seed.value,"can-edit":m(t).canEdit.value,"onUpdate:nodeCount":d[3]||(d[3]=h=>m(t).nodeCount.value=h),"onUpdate:seed":d[4]||(d[4]=h=>m(t).seed.value=h),onRandomize:d[5]||(d[5]=h=>m(t).randomizeSeed())},null,8,["node-count","seed","can-edit"]),m(t).isDsuMode.value?(y(),G($$,{key:0,ops:m(t).opScript.value,"node-count":m(t).nodeCount.value,"can-edit":m(t).canEdit.value,"onUpdate:ops":d[6]||(d[6]=h=>m(t).setOpScript(h)),onRandomize:d[7]||(d[7]=h=>m(t).randomizeOpScript())},null,8,["ops","node-count","can-edit"])):te("",!0),m(n)?te("",!0):(y(),G(a$,{key:1}))]),details:T(()=>[A(yi,{headline:m(t).explain.value,formula:i.value,rows:l.value},null,8,["headline","formula","rows"]),m(t).isDsuMode.value?te("",!0):(y(),G(sc,{key:0,parent:m(t).forest.value.parent,"set-size":m(t).forest.value.setSize,rank:m(t).forest.value.rank,"find-path":m(t).forest.value.findPath,compressed:m(t).forest.value.compressed,active:m(t).activeNode.value,labels:o.value,title:"Underlying Disjoint-Set Forest"},null,8,["parent","set-size","rank","find-path","compressed","active","labels"])),m(t).isDsuMode.value?te("",!0):(y(),G(G$,{key:1,edges:m(t).sortedEdges.value,nodes:m(t).graph.value.nodes,"considering-edge":m(t).highlights.consideringEdge,"accepted-edges":m(t).highlights.acceptedEdges,"rejected-edges":m(t).highlights.rejectedEdges},null,8,["edges","nodes","considering-edge","accepted-edges","rejected-edges"])),A(_a,{lines:m(t).pseudocodeLines.value,source:m(t).sourceCode.value.text,"source-file":m(t).sourceCode.value.file,"active-line":m(t).activeLine.value,"active-source-lines":m(t).activeSourceLines.value,title:"Code"},null,8,["lines","source","source-file","active-line","active-source-lines"])]),_:1}))}}),X$=Q({__name:"HashGuide",setup(e){return(t,n)=>(y(),G(ko,{"remember-as":"hashing",title:"How to read this",summary:"A hash sends every key to one bucket. The interesting part is what happens when two land on the same one.","start-open":""},{default:T(()=>[...n[0]||(n[0]=[f("p",{class:"mb-3 text-ink-muted"},[j(" A hash table turns a key into a number, folds that number into a slot with "),f("code",{class:"font-mono text-xs"},"h(key) mod capacity"),j(", and stores the key there. That is the entire idea, and it is O(1) — right up until two keys pick the same slot. Everything on this page is about that moment. The inspector spells out the arithmetic for every step, so each probe can be checked by hand. ")],-1),f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Chaining vs open addressing ",-1),f("ul",{class:"mb-4 space-y-2 text-ink-muted"},[f("li",null,[f("b",null,"Separate chaining"),j(" hangs a list off each bucket. Colliding keys are appended, so a lookup hashes once and then walks a chain that averages α links long. It degrades gently, never fills up, and deletion is just unlinking — but every entry costs a pointer, and the chain is scattered through memory. ")]),f("li",null,[f("b",null,"Open addressing"),j(" keeps everything in the array: on a collision, the key walks a "),f("em",null,"probe sequence"),j(" until it finds a free slot. No pointers, excellent cache behaviour, and it is what most modern standard libraries do — at the price of everything below. ")])],-1),f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Clustering — the reason there are three probe sequences ",-1),f("p",{class:"mb-3 text-ink-muted"},[f("b",null,"Linear probing"),j(" tries the next slot along, so collisions form contiguous runs, and every run is a bigger target for the next key — a cluster grows itself. That is "),f("em",null,"primary clustering"),j(". "),f("b",null,"Quadratic probing"),j(" jumps k(k+1)/2 slots on the k-th probe, which scatters the runs; but two keys with the same home slot still follow the identical jump sequence, which is "),f("em",null,"secondary clustering"),j(". "),f("b",null,"Double hashing"),j(" derives the stride from a second hash of the key, so even keys that collide at home diverge immediately. Load the weak hash function, force a collision, and switch between the three: the badges show the probe order, and the clusters are visible. ")],-1),f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why α matters ",-1),f("p",{class:"mb-3 text-ink-muted"},[j(" The load factor α = keys / slots is what the cost actually depends on — not the number of keys. Chaining costs about 1 + α. Open addressing costs about 1/(1 − α), which is 2 probes at half full, 10 at 90%, and unbounded as the table fills. That is why the table grows: once α crosses the threshold, the capacity doubles and "),f("em",null,"every key is rehashed"),j(", because a key's slot is a function of the capacity it was inserted under. Watch the rehash step through key by key — most of them move. Each individual resize is O(n), but it only happens after n more inserts, so the amortized cost per insert stays constant. ")],-1),f("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why deletion needs a tombstone ",-1),f("p",{class:"mb-2 text-ink-muted"},[j(" Under open addressing a search stops at the first "),f("em",null,"empty"),j(" slot — that is what makes a miss cheap. So emptying a slot on delete would cut every probe sequence that ran through it, and any key stored further along its own sequence would become invisible while still sitting in the table. Instead the slot is marked "),f("span",{class:"font-mono text-tone-rejected-ink"},"✕ deleted"),j(": searches walk straight past it, and a later insert may reuse it. Delete a key from the middle of a cluster and search for one after it — the tombstone is what makes the lookup still succeed. ")],-1),f("p",{class:"text-ink-faint"}," Tombstones are not free: they hold no key but still cost a probe, so they count toward the fill that triggers a resize. A rehash is also how they get cleaned up. ",-1)])]),_:1}))}}),J$={class:"space-y-4"},Q$={key:0,class:"mt-1 text-[11px] text-ink-faint"},Z$={class:"nums font-mono"},eS={key:0,class:"mt-1 text-[11px] text-ink-faint"},tS={class:"nums font-mono"},nS={class:"mt-4"},sS={class:"grid grid-cols-2 gap-2"},oS={class:"mt-2 text-xs leading-relaxed text-ink-muted"},aS=Q({__name:"HashControls",props:{capacity:{},effectiveCapacity:{},threshold:{},activeThreshold:{},hashFnKey:{},canEdit:{type:Boolean}},emits:["update:capacity","update:threshold","update:hashFnKey"],setup(e,{emit:t}){const n=e,s=t,o=Object.keys(ts),a=S(()=>Math.round(n.threshold*100)),r=S(()=>n.capacity!==n.effectiveCapacity),i=S(()=>Math.abs(n.threshold-n.activeThreshold)>.001);return(l,c)=>(y(),G(ke,{title:"Options"},{default:T(()=>[f("div",J$,[f("div",null,[A(Dt,{label:"Capacity","model-value":e.capacity,min:4,max:64,step:4,suffix:" slots",disabled:!e.canEdit,"onUpdate:modelValue":c[0]||(c[0]=u=>s("update:capacity",u))},null,8,["model-value","disabled"]),r.value?(y(),k("p",Q$,[c[2]||(c[2]=j(" Rounded up to ",-1)),f("span",Z$,O(e.effectiveCapacity),1),c[3]||(c[3]=j(" — every capacity here is a power of two. ",-1))])):te("",!0)]),f("div",null,[A(Dt,{label:"Resize threshold","model-value":a.value,min:25,max:150,step:5,suffix:"%",disabled:!e.canEdit,"onUpdate:modelValue":c[1]||(c[1]=u=>s("update:threshold",u/100))},null,8,["model-value","disabled"]),i.value?(y(),k("p",eS,[c[4]||(c[4]=j(" Capped at ",-1)),f("span",tS,O(Math.round(e.activeThreshold*100))+"%",1),c[5]||(c[5]=j(" — open addressing stores one key per slot, so it can never reach α = 1. ",-1))])):te("",!0)])]),f("div",nS,[c[6]||(c[6]=f("div",{class:"mb-1.5 text-sm font-medium text-ink-muted"},"Hash function",-1)),f("div",sS,[(y(!0),k(W,null,oe(m(o),u=>(y(),G(pe,{key:u,variant:"selector",active:u===e.hashFnKey,disabled:!e.canEdit,onClick:d=>s("update:hashFnKey",u)},{default:T(()=>[j(O(m(ts)[u].name),1)]),_:2},1032,["active","disabled","onClick"]))),128))]),f("p",oS,O(m(ts)[e.hashFnKey].description),1)]),c[7]||(c[7]=f("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Strategy, capacity, threshold & hash function lock while a script is running. ",-1))]),_:1}))}}),rS={class:"grid grid-cols-3 gap-2"},iS={class:"mt-3 flex items-end gap-2"},lS={class:"min-w-0 flex-1"},cS={class:"mt-3 grid grid-cols-3 gap-2"},uS={key:0,class:"mt-2 text-xs text-warn-ink"},dS={class:"mt-3 block"},hS={class:"mb-1.5 flex items-center justify-between text-sm"},pS=["disabled"],fS=["value","disabled"],mS={key:1,class:"mt-4 text-sm text-ink-faint"},gS={key:2,class:"mt-4 max-h-56 space-y-1 overflow-y-auto pr-1"},bS={class:"w-6 text-right font-mono tabular-nums text-ink-faint"},vS={class:"min-w-0 flex-1 truncate font-mono text-ink-muted"},yS=["disabled","aria-label","onClick"],wS=Q({__name:"HashOpBuilder",props:{script:{},canEdit:{type:Boolean},seed:{},notice:{}},emits:["add","remove","clear","bulk-load","force-collision","update:seed","randomize-seed"],setup(e,{emit:t}){const n=e,s=t,o=[{kind:"insert",label:"Insert"},{kind:"search",label:"Search"},{kind:"delete",label:"Delete"}],a={insert:"bg-ok-soft text-ok-ink",search:"bg-accent-soft text-accent-ink",delete:"bg-danger-soft text-danger-ink"},r=L("insert"),i=L(""),l=/^[A-Za-z0-9]{1,12}$/,c=S(()=>i.value===""||l.test(i.value)?null:"Letters and digits only, up to 12 characters."),u=S(()=>n.canEdit&&i.value!==""&&c.value===null);function d(){u.value&&(s("add",r.value,i.value),i.value="")}const h=p=>s("update:seed",Number(p.target.value));return(p,g)=>(y(),G(ke,{title:"Operation script"},{default:T(()=>[f("div",rS,[(y(),k(W,null,oe(o,b=>A(pe,{key:b.kind,variant:"selector",active:r.value===b.kind,disabled:!e.canEdit,onClick:w=>r.value=b.kind},{default:T(()=>[j(O(b.label),1)]),_:2},1032,["active","disabled","onClick"])),64))]),f("div",iS,[f("div",lS,[A(At,{modelValue:i.value,"onUpdate:modelValue":g[0]||(g[0]=b=>i.value=b),label:"Key",placeholder:"cat",monospace:"",error:c.value,disabled:!e.canEdit,onKeydown:g[1]||(g[1]=Ct(b=>d(),["enter"]))},null,8,["modelValue","error","disabled"])]),A(pe,{variant:"primary",class:"mb-[1px]",disabled:!u.value,onClick:g[2]||(g[2]=b=>d())},{default:T(()=>[...g[7]||(g[7]=[j(" Add ",-1)])]),_:1},8,["disabled"])]),f("div",cS,[A(pe,{variant:"quiet",disabled:!e.canEdit,onClick:g[3]||(g[3]=b=>s("bulk-load"))},{default:T(()=>[...g[8]||(g[8]=[j(" Bulk load ",-1)])]),_:1},8,["disabled"]),A(pe,{variant:"quiet",disabled:!e.canEdit,onClick:g[4]||(g[4]=b=>s("force-collision"))},{default:T(()=>[...g[9]||(g[9]=[j(" Force collision ",-1)])]),_:1},8,["disabled"]),A(pe,{variant:"quiet",disabled:!e.canEdit||e.script.length===0,onClick:g[5]||(g[5]=b=>s("clear"))},{default:T(()=>[...g[10]||(g[10]=[j(" Clear ",-1)])]),_:1},8,["disabled"])]),e.notice?(y(),k("p",uS,O(e.notice),1)):te("",!0),f("label",dS,[f("div",hS,[g[11]||(g[11]=f("span",{class:"font-medium text-ink-muted"},"Seed",-1)),f("button",{type:"button",class:"text-xs font-semibold text-accent hover:underline disabled:opacity-50",disabled:!e.canEdit,onClick:g[6]||(g[6]=b=>s("randomize-seed"))}," Randomize ",8,pS)]),f("input",{type:"number",value:e.seed,disabled:!e.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-3 py-2 font-mono text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50",onInput:h},null,40,fS)]),e.script.length===0?(y(),k("p",mS," No operations yet — add one, or bulk load a handful of keys. ")):(y(),k("ol",gS,[(y(!0),k(W,null,oe(e.script,(b,w)=>(y(),k("li",{key:`${w}-${b.kind}-${b.key}`,class:"flex items-center gap-2 rounded-lg bg-surface-alt px-2 py-1 text-xs"},[f("span",bS,O(w+1),1),f("span",{class:J(["rounded px-1.5 py-0.5 font-semibold uppercase",a[b.kind]])},O(b.kind),3),f("span",vS,O(b.key),1),f("button",{type:"button",class:"shrink-0 rounded px-1.5 text-ink-faint hover:text-danger disabled:opacity-40",disabled:!e.canEdit,"aria-label":`Remove operation ${w+1}`,onClick:v=>s("remove",w)}," ✕ ",8,yS)]))),128))]))]),_:1}))}}),xS={class:"mb-1.5 flex items-baseline justify-between text-sm"},kS={class:"font-medium text-ink-muted"},$S={class:"nums ml-1 font-mono text-xs text-ink-faint"},SS=["aria-valuenow","aria-valuemax","aria-label"],_S={class:"mt-1 text-[11px] text-ink-faint"},ES={class:"nums font-mono"},CS=Q({__name:"LoadFactorMeter",props:{loadFactor:{},threshold:{},size:{},capacity:{}},setup(e){const t=e,n=S(()=>Math.max(1,t.threshold*1.2));function s(a){return`${Math.min(100,Math.max(0,a/n.value*100))}%`}const o=S(()=>t.loadFactor>t.threshold);return(a,r)=>(y(),k("div",null,[f("div",xS,[f("span",kS,[r[0]||(r[0]=j(" Load factor α ",-1)),f("span",$S,O(e.size)+" / "+O(e.capacity),1)]),f("span",{class:J(["nums font-mono font-semibold",o.value?"text-warn":"text-accent"])},O(e.loadFactor.toFixed(2)),3)]),f("div",{class:"relative h-2.5 w-full overflow-hidden rounded-full bg-surface-alt",role:"meter","aria-valuenow":Number(e.loadFactor.toFixed(2)),"aria-valuemin":0,"aria-valuemax":Number(n.value.toFixed(2)),"aria-label":`Load factor, resize threshold ${e.threshold.toFixed(2)}`},[f("div",{class:J(["h-full rounded-full transition-all",o.value?"bg-warn":"bg-accent"]),style:wt({width:s(e.loadFactor)})},null,6),f("div",{class:"absolute inset-y-0 w-0.5 bg-danger",style:wt({left:s(e.threshold)}),"aria-hidden":"true"},null,4)],8,SS),f("p",_S,[r[1]||(r[1]=j(" Grows past ",-1)),f("span",ES,O(e.threshold.toFixed(2)),1),r[2]||(r[2]=j("; open addressing also counts tombstones toward the fill. ",-1))])]))}}),AS={class:"mt-4"},OS=Q({__name:"HashStats",props:{size:{},capacity:{},loadFactor:{},threshold:{},probes:{},collisions:{},resizes:{},avgProbes:{}},setup(e){const t=e,n=S(()=>[{label:"Keys",value:`${t.size} / ${t.capacity}`},{label:"Load α",value:t.loadFactor.toFixed(2)},{label:"Probes",value:t.probes.toLocaleString()},{label:"Collisions",value:t.collisions.toLocaleString()},{label:"Probes / op",value:t.avgProbes===0?"—":t.avgProbes.toFixed(2)},{label:"Resizes",value:String(t.resizes)}]);return(s,o)=>(y(),G(ke,{title:"Statistics"},{default:T(()=>[A(wi,{cells:n.value,columns:3},null,8,["cells"]),f("div",AS,[A(CS,{"load-factor":e.loadFactor,threshold:e.threshold,size:e.size,capacity:e.capacity},null,8,["load-factor","threshold","size","capacity"])])]),_:1}))}}),TS={class:"max-h-[max(18rem,50vh)] overflow-y-auto pr-1"},MS={class:"space-y-1"},IS=["data-bucket","data-state","data-home","data-probing"],jS=["data-home"],RS=["data-probe-order","title"],DS={key:1},LS={class:"flex min-w-0 flex-wrap items-center gap-1"},NS=["data-key","data-link-state"],PS={key:1,"data-role":"empty",class:"font-mono text-xs text-ink-faint"},FS=Q({__name:"BucketArray",props:{buckets:{},homeIndex:{default:null},probeIndex:{default:null},probeSeq:{default:()=>[]},phase:{default:"idle"},activeKey:{default:null},chaining:{type:Boolean,default:!1}},setup(e){const t=e,n=On([{tone:"probe",label:"probing now"},{tone:"probe",label:"probed"},{tone:"rejected",label:"tombstone"},{tone:"idle",label:"empty"}]),s=S(()=>new Set(t.probeSeq));function o(c){return s.value.has(c)?t.chaining?t.probeSeq.length:t.probeSeq.indexOf(c)+1:null}const a=S(()=>t.chaining&&t.probeSeq.length>0?t.probeSeq.length-1:-1);function r(c,u){return!t.chaining||t.phase==="idle"?!1:c===t.homeIndex&&u===a.value}function i(c){return c!==t.activeKey?!1:t.phase==="found"||t.phase==="inserted"||t.phase==="updated"}function l(c){return c===t.probeIndex?"bg-tone-probe/20 ring-1 ring-tone-probe":s.value.has(c)?"bg-tone-probe/[0.07]":""}return(c,u)=>(y(),G(ke,{title:"Buckets"},{header:T(()=>[u[0]||(u[0]=f("div",{class:"flex flex-wrap items-center gap-3 text-xs text-ink-muted"},[f("span",{class:"flex items-center gap-1.5"},[f("i",{class:"h-3 w-3 rounded-mark bg-accent"}),j("home slot")])],-1)),A(Vn,{items:m(n)},null,8,["items"])]),default:T(()=>[f("div",TS,[f("ol",MS,[(y(!0),k(W,null,oe(e.buckets,(d,h)=>(y(),k("li",{key:h,"data-bucket":h,"data-state":d.state,"data-home":h===e.homeIndex?"true":void 0,"data-probing":h===e.probeIndex?"true":void 0,class:J(["grid grid-cols-[2.25rem_1.75rem_minmax(0,1fr)] items-center gap-2 rounded-lg px-1 py-1 transition-colors",l(h)])},[f("span",{"data-home":h===e.homeIndex?"true":void 0,class:J(["rounded-md py-1 text-center font-mono text-xs tabular-nums",h===e.homeIndex?"bg-accent font-bold text-accent-ink":"text-ink-muted"])},O(h),11,jS),o(h)!==null?(y(),k("span",{key:0,"data-probe-order":o(h),class:"rounded-md bg-tone-probe/80 py-0.5 text-center font-mono text-[10px] font-bold text-tone-probe-ink",title:e.chaining?"links walked":"probe number"},O(e.chaining?"↓":"")+O(o(h)),9,RS)):(y(),k("span",DS)),f("div",LS,[(y(!0),k(W,null,oe(d.entries,(p,g)=>(y(),k("span",{key:p.key,"data-role":"entry","data-key":p.key,"data-link-state":i(p.key)?"resolved":r(h,g)?"cursor":void 0,class:J(["inline-flex max-w-full items-center gap-1 truncate rounded-full border px-2 py-0.5 font-mono text-xs",i(p.key)?`${m(Xe).settled} bg-tone-settled/20 font-bold ${m(Pn).settled}`:r(h,g)?`${m(Xe).probe} bg-tone-probe/30 font-bold ${m(Pn).probe}`:"border-line bg-surface-raised text-ink-muted"])},O(p.key),11,NS))),128)),d.state==="tombstone"?(y(),k("span",{key:0,"data-role":"tombstone",class:J(`inline-flex items-center gap-1 rounded-full border border-dashed px-2 py-0.5 font-mono text-xs ${m(Xe).rejected} ${m(Pn).rejected}`)},"✕ deleted",2)):d.entries.length===0?(y(),k("span",PS,"—")):te("",!0)])],10,IS))),128))])])]),_:1}))}}),BS=Q({__name:"HashTableView",setup(e){const t=Pv(),n=Rs();Ae(t.strategyKey,()=>{t.isDone.value&&t.reset()});const s=L(null);function o(){const p=t.forceCollision();s.value=`Collision forced — 3 keys were queued to land in bucket ${p}.`}function a(){t.clearScript(),s.value=null}const r=S(()=>t.strategyKey.value==="chaining"),i={idle:"Press Run or Step to begin.",hashing:"Hashing the key to find its home slot.",probing:"Collision — walking the probe sequence.",inserted:"Inserted.",updated:"Key already present — value overwritten.",found:"Found.","not-found":"Not found.",deleted:"Deleted.",resizing:"Load factor exceeded the threshold — growing the table.",rehashed:"Rehashing an existing key into the grown table."},l={idle:"neutral",hashing:"neutral",probing:"warn",inserted:"good",updated:"good",found:"good","not-found":"bad",deleted:"good",resizing:"warn",rehashed:"neutral"},c=S(()=>t.view.op!==null),u=S(()=>c.value?i[t.view.phase]:null),d=S(()=>{if(!c.value)return[];const p=t.view,g=[{label:"Operation",value:p.op??"—"},{label:"Key",value:p.key??"—"}];return p.hash!==null&&g.push({label:"Hash",value:String(p.hash)}),p.homeIndex!==null&&g.push({label:"Home index",value:String(p.homeIndex)}),p.probeIndex!==null&&g.push({label:"Probe index",value:String(p.probeIndex)}),g.push({label:"Probes this op",value:String(p.probeSeq.length)}),g.push({label:"Phase",value:p.phase,tone:l[p.phase]}),g}),h=S(()=>{var p;return((p=t.current.value)==null?void 0:p.explain)??null});return(p,g)=>(y(),G(Xt,null,{stage:T(()=>[A(FS,{buckets:m(t).buckets.value,"home-index":m(t).view.homeIndex,"probe-index":m(t).view.probeIndex,"probe-seq":m(t).view.probeSeq,phase:m(t).view.phase,"active-key":m(t).view.key,chaining:r.value},null,8,["buckets","home-index","probe-index","probe-seq","phase","active-key","chaining"])]),transport:T(()=>[A(Jt,{speed:m(t).speed.value,"onUpdate:speed":g[0]||(g[0]=b=>m(t).speed.value=b),player:m(t),caption:h.value},null,8,["speed","player","caption"])]),readout:T(()=>[A(OS,{size:m(t).view.size,capacity:m(t).view.capacity,"load-factor":m(t).view.loadFactor,threshold:m(t).activeThreshold.value,probes:m(t).stats.probes,collisions:m(t).stats.collisions,resizes:m(t).stats.resizes,"avg-probes":m(t).avgProbes.value},null,8,["size","capacity","load-factor","threshold","probes","collisions","resizes","avg-probes"])]),setup:T(()=>[A(Fn,{modelValue:m(t).strategyKey.value,"onUpdate:modelValue":g[1]||(g[1]=b=>m(t).strategyKey.value=b),algorithms:m(wo),columns:2,disabled:!m(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(aS,{capacity:m(t).capacity.value,"effective-capacity":m(t).startCapacity.value,threshold:m(t).threshold.value,"active-threshold":m(t).activeThreshold.value,"hash-fn-key":m(t).hashFnKey.value,"can-edit":m(t).canEdit.value,"onUpdate:capacity":g[2]||(g[2]=b=>m(t).capacity.value=b),"onUpdate:threshold":g[3]||(g[3]=b=>m(t).threshold.value=b),"onUpdate:hashFnKey":g[4]||(g[4]=b=>m(t).hashFnKey.value=b)},null,8,["capacity","effective-capacity","threshold","active-threshold","hash-fn-key","can-edit"]),A(wS,{script:m(t).script.value,"can-edit":m(t).canEdit.value,seed:m(t).seed.value,notice:s.value,onAdd:m(t).addOp,onRemove:m(t).removeOp,onClear:g[5]||(g[5]=b=>a()),onBulkLoad:g[6]||(g[6]=b=>m(t).bulkLoad()),onForceCollision:g[7]||(g[7]=b=>o()),"onUpdate:seed":g[8]||(g[8]=b=>m(t).seed.value=b),onRandomizeSeed:g[9]||(g[9]=b=>m(t).randomizeSeed())},null,8,["script","can-edit","seed","notice","onAdd","onRemove"]),m(n)?te("",!0):(y(),G(X$,{key:0}))]),details:T(()=>[A(yi,{title:"Why this step",headline:u.value,formula:m(t).view.explain,rows:d.value},null,8,["headline","formula","rows"]),A(_a,{lines:m(t).pseudocodeLines.value,"active-line":m(t).activeLine.value,source:m(t).sourceCode.value.text,"source-file":m(t).sourceCode.value.file,"active-source-lines":m(t).activeSourceLines.value},null,8,["lines","active-line","source","source-file","active-source-lines"])]),_:1}))}}),Td="algoviz-theme";function HS(){try{return Xu(localStorage.getItem(Td))}catch{return Gu}}const sa=L(HS());function oc(e=!0){if(document.documentElement.setAttribute("data-theme",sa.value),!!e)try{localStorage.setItem(Td,sa.value)}catch{}}function xi(){function e(n,s={}){sa.value=n,oc(s.persist??!0)}function t(){oc()}return{theme:sa,themes:pi,setTheme:e,initTheme:t}}const VS=["href"],zS=Q({__name:"EmbedBrand",props:{category:{},query:{}},setup(e){const t=e,n=ii(),s=S(()=>{const{brand:o,...a}=t.query;return n.resolve({name:t.category,query:a}).href});return(o,a)=>(y(),k("a",{href:s.value,target:"_blank",rel:"noopener","data-testid":"embed-brand",class:"pointer-events-auto absolute bottom-2 right-2 rounded-lg border border-line bg-surface/90 px-2 py-1 text-2xs font-medium text-ink-muted shadow-sm transition-colors hover:text-accent"}," Powered by AlgoViz ↗ ",8,VS))}}),US={key:0,class:"embed-shell relative","data-testid":"embed-shell"},qS=Q({__name:"EmbedView",setup(e){const t=li(),n=ii(),s=S(()=>String(t.params.category??"")),o=S(()=>I2.find(c=>c.name===s.value)),a=S(()=>{var c;return(c=o.value)==null?void 0:c.component});o.value===void 0&&n.replace("/");const r=c=>Yu(c)||c==="light"||c==="dark",i=S(()=>t.query.theme);typeof i.value=="string"&&r(i.value)&&xi().setTheme(Xu(i.value),{persist:!1});const l=S(()=>t.query.brand!=="0");return(c,u)=>a.value?(y(),k("div",US,[(y(),G(zc(a.value))),l.value?(y(),G(zS,{key:0,category:s.value,query:m(t).query},null,8,["category","query"])):te("",!0)])):te("",!0)}}),oa="AlgoViz",aa="https://github.com/jatin389/algoviz",Md=`${aa}/issues`,Vr=[],Zs=[],KS={class:"max-w-3xl space-y-10 text-base text-ink-muted"},WS={class:"mt-4"},GS={class:"mt-3 grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-2"},YS={class:"flex gap-1"},XS={class:"text-sm"},JS={class:"mt-3"},QS=["href"],ZS={class:"mt-3"},e2=["href"],t2=["href"],n2={key:0,class:"mt-3 space-y-1"},s2=["href"],o2={key:0},a2={key:0},r2={class:"mt-3 space-y-1"},i2=["href"],l2={key:0},Bs="font-display text-xl font-bold text-ink",us="font-semibold text-accent hover:underline",c2=Q({__name:"AboutView",setup(e){const t=Ht.reduce((s,o)=>{var a;return s+(((a=o.meta)==null?void 0:a.count)??0)},0),n=[{keys:["Space"],does:"Play or pause"},{keys:["←","→"],does:"Step back or forward"},{keys:["Shift","←"],does:"Back to the start"},{keys:["Shift","→"],does:"Skip to the end"}];return(s,o)=>(y(),k("article",KS,[f("header",null,[o[0]||(o[0]=f("h1",{class:"font-display text-d-1 font-extrabold text-ink"},"About AlgoViz",-1)),f("p",WS," AlgoViz shows how algorithms run, one step at a time. There are "+O(m(t))+" of them across "+O(m(Ht).length)+" categories, and each one is the real algorithm working on real data, not a recorded animation. ",1),o[1]||(o[1]=f("p",{class:"mt-3"}," It is made for anyone learning how these work, and for anyone teaching them. It is free, there is no account, and nothing you type is sent anywhere. ",-1))]),f("section",null,[f("h2",{class:J(Bs)},"How it works"),o[2]||(o[2]=f("p",{class:"mt-3"}," Every algorithm is written so that it stops after each comparison, swap or visit and says what it just did. The page draws that moment and keeps it, which is why you can step backwards as easily as forwards, and why the numbers and the highlighted line of code always match the picture. ",-1))]),f("section",null,[f("h2",{class:J(Bs)},"Use the keyboard"),f("dl",GS,[(y(),k(W,null,oe(n,a=>(y(),k(W,{key:a.does},[f("dt",YS,[(y(!0),k(W,null,oe(a.keys,r=>(y(),k("kbd",{key:r,class:"rounded-md border border-line-strong bg-surface-alt px-2 py-0.5 font-mono text-xs text-ink"},O(r),1))),128))]),f("dd",XS,O(a.does),1)],64))),64))])]),f("section",null,[f("h2",{class:J(Bs)},"Share a run, or put one on your page"),o[5]||(o[5]=f("p",{class:"mt-3"}," The address bar always holds what you are looking at: the algorithm, the data and the settings. Copy it and someone else opens the same run. ",-1)),f("p",JS,[o[3]||(o[3]=j(" Any visualizer can also go inside a blog post or a course page. ",-1)),f("a",{href:`${m(aa)}/blob/main/docs/embedding.md`,class:J(us)},"The embedding guide",8,QS),o[4]||(o[4]=j(" has the code to paste. ",-1))])]),f("section",null,[f("h2",{class:J(Bs)},"Contact"),f("p",ZS,[o[6]||(o[6]=j(" Questions, ideas and bug reports are welcome on ",-1)),f("a",{href:m(Md),class:J(us)},"the project's GitHub page",8,e2),o[7]||(o[7]=j(". The ",-1)),f("a",{href:m(aa),class:J(us)},"source code",8,t2),o[8]||(o[8]=j(" is there too. ",-1))]),m(Vr).length?(y(),k("ul",n2,[(y(!0),k(W,null,oe(m(Vr),a=>(y(),k("li",{key:a.href},[f("a",{href:a.href,class:J(us)},O(a.label),9,s2),a.note?(y(),k("span",o2,": "+O(a.note),1)):te("",!0)]))),128))])):te("",!0)]),m(Zs).length?(y(),k("section",a2,[f("h2",{class:J(Bs)},"Other projects"),f("ul",r2,[(y(!0),k(W,null,oe(m(Zs),a=>(y(),k("li",{key:a.href},[f("a",{href:a.href,class:J(us)},O(a.label),9,i2),a.note?(y(),k("span",l2,": "+O(a.note),1)):te("",!0)]))),128))])])):te("",!0),f("p",null,[A(m(dt),{to:"/sorting",class:J(us)},{default:T(()=>[...o[9]||(o[9]=[j("Start with sorting",-1)])]),_:1})])]))}});function Kn(e,t,n,s="algo"){return Object.entries(n).map(([o,{name:a,complexity:r,stable:i}])=>({name:a,category:e,..."time"in r?{best:null,average:r.time,worst:null}:{best:r.best,average:r.average,worst:r.worst},space:r.space,stable:i??null,to:{path:t,query:{[s]:o}}}))}const nr=(e,t,n,s,o,a)=>({name:n,category:e,best:s,average:o,worst:a,space:"O(1)",stable:null,to:{path:t}}),ac=[...Kn("Sorting","/sorting",ln),...Kn("Searching","/searching",mo),...Kn("Pathfinding","/pathfinding",bo),...Kn("Graph","/graph",vo),...Kn("Union-Find & MST","/mst",yo),...Kn("Dynamic programming","/dp",Bt),...Kn("Hashing","/hashing",wo,"strategy"),nr("Search tree","/bst","Insert, search or delete","O(1)","O(log n)","O(n)"),nr("Heap","/heap","Insert","O(1)","O(1)","O(log n)"),nr("Heap","/heap","Take the top value","O(1)","O(log n)","O(log n)")],u2=[["O(1)"],["O(α(n)) amortized per op","O(1 + α)","O(1 / (1 - α))"],["O(log log n)"],["O(log n)"],["O(√n)"],["O(n)","O(m)","O(V)","O(amount)","O(n + m)","O(n + k)","O(n + b)","O(V + E)","O(rows×cols)","O(d·(n + b))"],["O(n log n)","O(E log E)"],["O(n^1.5)","O((rows+cols)×rows×cols)"],["O(n²/2ᵖ)"],["O(n²)","O(m × n)","O(n × target)","O(n × capacity)","O(amount × coins)","O(V · E)","O((rows×cols)²)"],["O(n³)","O((rows×cols)³)"]],d2=new Map(u2.flatMap((e,t)=>e.map(n=>[n,t])));function rc(e){return d2.get(e)??null}function h2(e,t,n){const s=n?-1:1,o=a=>a[t]??a.average;return[...e].sort((a,r)=>(t==="name"||t==="category"?o(a).localeCompare(o(r)):(rc(o(a))??99)-(rc(o(r))??99))*s||a.name.localeCompare(r.name))}const p2={class:"mt-6 flex flex-wrap items-center gap-2"},f2={class:"mt-4 overflow-x-auto rounded-xl border border-line bg-surface"},m2={class:"w-full min-w-[36rem] sm:min-w-[44rem] border-collapse text-left text-sm"},g2={class:"border-b border-line"},b2=["aria-sort"],v2=["onClick"],y2={"aria-hidden":"true",class:"text-accent"},w2={scope:"row",class:"sticky left-0 min-w-32 bg-surface px-3 py-2.5 font-semibold"},x2={class:"hidden whitespace-nowrap px-3 py-2.5 text-ink-muted sm:table-cell"},k2={key:0,colspan:"3",class:"px-3 py-2.5 font-mono text-ink"},$2={class:"whitespace-nowrap px-3 py-2.5 font-mono text-ink"},S2={class:"whitespace-nowrap px-3 py-2.5 font-mono text-ink"},_2={class:"whitespace-nowrap px-3 py-2.5 font-mono text-ink"},E2={class:"whitespace-nowrap px-3 py-2.5 font-mono text-ink"},C2={class:"px-3 py-2.5 text-ink-muted"},A2={key:0,class:"px-4 py-6 text-sm text-ink-muted",role:"status"},O2=Q({__name:"CheatSheetView",setup(e){const t=[{key:"name",label:"Algorithm"},{key:"category",label:"Category"},{key:"best",label:"Best"},{key:"average",label:"Average"},{key:"worst",label:"Worst"},{key:"space",label:"Space"}],n=[...new Set(ac.map(c=>c.category))],s=L(null),o=L(""),a=L(null),r=S(()=>{const c=o.value.trim().toLowerCase(),u=ac.filter(d=>(s.value===null||d.category===s.value)&&(c===""||`${d.name} ${d.category}`.toLowerCase().includes(c)));return a.value?h2(u,a.value.column,a.value.descending):u});function i(c){var u;a.value=((u=a.value)==null?void 0:u.column)===c?{column:c,descending:!a.value.descending}:{column:c,descending:!1}}function l(c){var u;return((u=a.value)==null?void 0:u.column)!==c?"none":a.value.descending?"descending":"ascending"}return(c,u)=>(y(),k("div",null,[u[4]||(u[4]=f("header",{class:"max-w-3xl"},[f("h1",{class:"font-display text-d-1 font-extrabold text-ink"},"Big O cheat sheet"),f("p",{class:"mt-3 text-base text-ink-muted"}," How the work and the memory grow with the input, for every algorithm here. Choose a name to watch it run. ")],-1)),f("div",p2,[ws(f("input",{"onUpdate:modelValue":u[0]||(u[0]=d=>o.value=d),type:"search",placeholder:"Find an algorithm","aria-label":"Find an algorithm",class:"w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent sm:w-56"},null,512),[[ro,o.value]]),A(pe,{variant:"quiet","aria-pressed":s.value===null,onClick:u[1]||(u[1]=d=>s.value=null)},{default:T(()=>[f("span",{class:J(s.value===null?"text-accent":"")},"All",2)]),_:1},8,["aria-pressed"]),(y(),k(W,null,oe(n,d=>A(pe,{key:d,variant:"quiet","aria-pressed":s.value===d,onClick:h=>s.value=d},{default:T(()=>[f("span",{class:J(s.value===d?"text-accent":"")},O(d),3)]),_:2},1032,["aria-pressed","onClick"])),64))]),f("div",f2,[f("table",m2,[u[3]||(u[3]=f("caption",{class:"sr-only"}," Time and space complexity of every algorithm. Column headings sort the table. ",-1)),f("thead",null,[f("tr",g2,[(y(),k(W,null,oe(t,d=>{var h;return f("th",{key:d.key,scope:"col","aria-sort":l(d.key),class:J(["p-0",{"sticky left-0 bg-surface":d.key==="name","hidden sm:table-cell":d.key==="category"}])},[f("button",{type:"button",class:"flex w-full items-center gap-1 px-3 py-3 text-left text-xs font-semibold uppercase tracking-wider text-ink-faint transition-colors hover:text-ink",onClick:p=>i(d.key)},[j(O(d.label)+" ",1),f("span",y2,O(((h=a.value)==null?void 0:h.column)!==d.key?"":a.value.descending?"↓":"↑"),1)],8,v2)],10,b2)}),64)),u[2]||(u[2]=f("th",{scope:"col",class:"px-3 py-3 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Stable ",-1))])]),f("tbody",null,[(y(!0),k(W,null,oe(r.value,d=>(y(),k("tr",{key:`${d.category} ${d.name}`,class:"border-b border-line last:border-0"},[f("th",w2,[A(m(dt),{to:d.to,class:"text-ink hover:text-accent"},{default:T(()=>[j(O(d.name),1)]),_:2},1032,["to"])]),f("td",x2,O(d.category),1),d.best===null||d.worst===null?(y(),k("td",k2,O(d.average),1)):(y(),k(W,{key:1},[f("td",$2,O(d.best),1),f("td",S2,O(d.average),1),f("td",_2,O(d.worst),1)],64)),f("td",E2,O(d.space),1),f("td",C2,O(d.stable===null?"":d.stable?"Yes":"No"),1)]))),128))])]),r.value.length===0?(y(),k("p",A2,' No algorithm here matches "'+O(o.value)+'". ',1)):te("",!0)]),u[5]||(u[5]=f("section",{class:"mt-10 max-w-3xl"},[f("h2",{class:"font-display text-xl font-bold text-ink"},"Reading the table"),f("p",{class:"mt-3 text-base text-ink-muted"}," Big O says how the work grows, not how long it takes. O(n) means twice the data is twice the work, O(n²) means it is four times the work, and O(log n) means it is one more step. "),f("p",{class:"mt-3 text-base text-ink-muted"}," A sort is stable when equal values keep the order they started in. That matters when you sort by one thing and then by another. α is how full a hash table is, and α(n) is a number that never passes 4 for any input that could exist. ")],-1))]))}}),T2={class:"mx-auto max-w-xl py-16 text-center"},M2=Q({__name:"NotFoundView",setup(e){return(t,n)=>(y(),k("div",T2,[n[1]||(n[1]=f("h1",{class:"font-display text-d-1 font-extrabold text-ink"},"This page does not exist.",-1)),n[2]||(n[2]=f("p",{class:"mt-4 text-base text-ink-muted"}," The address may have a typo, or the page may have moved. Every visualizer is linked at the bottom of this page. ",-1)),A(m(dt),{to:"/",class:"mt-6 inline-block rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"},{default:T(()=>[...n[0]||(n[0]=[j("Go to the home page",-1)])]),_:1})]))}}),Ht=[{path:"/sorting",name:"sorting",component:Sx,meta:{label:"Sorting",pitch:"Watch bars compare and swap their way into order.",group:"Algorithms",count:Object.keys(ln).length}},{path:"/searching",name:"searching",component:Px,meta:{label:"Searching",pitch:"Narrow down a target and see how many probes it takes.",group:"Algorithms",count:Object.keys(mo).length}},{path:"/dp",name:"dp",component:o$,meta:{label:"DP",pitch:"Fill a table cell by cell and trace the answer back out of it.",group:"Algorithms",count:Object.keys(Bt).length}},{path:"/pathfinding",name:"pathfinding",component:t1,meta:{label:"Pathfinding",pitch:"Paint walls on a grid and race algorithms to the exit.",group:"Algorithms",count:Object.keys(bo).length}},{path:"/bst",name:"bst",component:v1,meta:{label:"BST",pitch:"Insert, search and delete nodes in a binary search tree.",group:"Data structures"}},{path:"/heap",name:"heap",component:L1,meta:{label:"Heap",pitch:"Sift values up and down to keep the heap property.",group:"Data structures"}},{path:"/graph",name:"graph",component:sk,meta:{label:"Graph",pitch:"Traverse nodes and edges breadth- or depth-first.",group:"Algorithms",count:Object.keys(vo).length}},{path:"/mst",name:"mst",component:Y$,meta:{label:"Union-Find & MST",pitch:"Merge disjoint sets, then grow a minimum spanning tree from them.",group:"Algorithms",count:Object.keys(yo).length}},{path:"/hashing",name:"hashing",component:BS,meta:{label:"Hashing",pitch:"Watch keys collide, probe, and rehash as the table fills up.",group:"Data structures",count:Object.keys(wo).length}},{path:"/concurrency",name:"concurrency",component:x0,meta:{label:"Concurrency",pitch:"Find the exact thread interleaving that breaks the invariant.",group:"Systems and sandbox",count:Object.keys(lo).length}},{path:"/sandbox",name:"sandbox",component:Vk,meta:{label:"Sandbox",pitch:"Write your own algorithm and watch it run, safely isolated.",group:"Systems and sandbox"}}],I2=Ht,j2=[{path:"/",name:"landing",component:pw,meta:{label:"Home",pitch:""}},...Ht,{path:"/embed/:category",name:"embed",component:qS,meta:{label:"Embed",pitch:"",embed:!0}},{path:"/cheat-sheet",name:"cheat-sheet",component:O2,meta:{label:"Big O cheat sheet",pitch:""}},{path:"/about",name:"about",component:c2,meta:{label:"About",pitch:""}},{path:"/:pathMatch(.*)*",name:"not-found",component:M2,meta:{label:"Page not found",pitch:""}}],ki=um({history:dm("/algoviz/preview/claude-presets-maze-cheatsheet/"),routes:j2,scrollBehavior(e,t,n){return n||(e.name===t.name?!1:{top:0})}}),R2={class:"relative"},D2=["aria-expanded","title"],L2={class:"hidden text-sm font-semibold sm:inline"},N2={class:"sr-only"},P2={class:"px-2 pb-1 pt-2 text-[0.65rem] font-semibold uppercase tracking-wider text-ink-faint"},F2=["aria-selected","tabindex","onClick"],B2=["data-theme"],H2={class:"min-w-0 flex-1"},V2={class:"block text-sm font-semibold text-ink"},z2={class:"block truncate text-xs text-ink-muted"},U2={key:0,"aria-hidden":"true",class:"shrink-0 text-accent"},q2=Q({__name:"ThemePicker",setup(e){const{theme:t,themes:n,setTheme:s}=xi(),o=L(!1),a=L(null),r=L(null),i=L(0),l=S(()=>n.find(v=>v.name===t.value)??n[0]),c=S(()=>{const v=[];for(const x of n){const $=v.find(E=>E.label===x.group);$?$.items.push(x):v.push({label:x.group,items:[x]})}return v}),u=S(()=>c.value.flatMap(v=>v.items));function d(v){const x=u.value.length;i.value=(v%x+x)%x,os(()=>{var E,D;const $=(E=a.value)==null?void 0:E.querySelectorAll('[role="option"]');(D=$==null?void 0:$[i.value])==null||D.focus()})}function h(){o.value=!o.value,o.value&&d(u.value.findIndex(v=>v.name===t.value))}function p(v=!0){var x;o.value&&(o.value=!1,v&&((x=r.value)==null||x.focus()))}function g(v){s(v),p()}function b(v){switch(v.key){case"ArrowDown":v.preventDefault(),d(i.value+1);break;case"ArrowUp":v.preventDefault(),d(i.value-1);break;case"Home":v.preventDefault(),d(0);break;case"End":v.preventDefault(),d(u.value.length-1);break;case"Escape":v.preventDefault(),p();break}}function w(v){var $,E;const x=v.target;($=a.value)!=null&&$.contains(x)||(E=r.value)!=null&&E.contains(x)||p(!1)}return Ae(o,v=>{v?document.addEventListener("pointerdown",w):document.removeEventListener("pointerdown",w)}),ba(()=>document.removeEventListener("pointerdown",w)),(v,x)=>(y(),k("div",R2,[f("button",{ref_key:"trigger",ref:r,type:"button",class:"flex h-10 items-center gap-2 rounded-xl border border-line bg-surface px-3 text-ink-muted transition-colors hover:text-accent","aria-haspopup":"listbox","aria-expanded":o.value,title:`Theme: ${l.value.label}`,onClick:h},[x[0]||(x[0]=f("span",{class:"flex gap-0.5","aria-hidden":"true"},[f("i",{class:"h-4 w-1.5 rounded-sm bg-accent"}),f("i",{class:"h-4 w-1.5 rounded-sm bg-tone-probe"}),f("i",{class:"h-4 w-1.5 rounded-sm bg-tone-settled"})],-1)),f("span",L2,O(l.value.label),1),f("span",N2,"Change theme, currently "+O(l.value.label),1)],8,D2),o.value?(y(),k("div",{key:0,ref_key:"listbox",ref:a,role:"listbox","aria-label":"Theme",class:"absolute right-0 z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-line bg-surface-raised p-1.5 shadow-xl",onKeydown:b},[(y(!0),k(W,null,oe(c.value,$=>(y(),k(W,{key:$.label},[f("p",P2,O($.label),1),(y(!0),k(W,null,oe($.items,E=>{var D;return y(),k("button",{key:E.name,role:"option",type:"button","aria-selected":E.name===m(t),tabindex:((D=u.value[i.value])==null?void 0:D.name)===E.name?0:-1,class:"flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-surface-alt focus:bg-surface-alt focus:outline-none",onClick:X=>g(E.name)},[f("span",{"data-theme":E.name,class:"flex shrink-0 gap-px overflow-hidden rounded-md border border-line bg-canvas p-1","aria-hidden":"true"},[...x[1]||(x[1]=[f("i",{class:"h-5 w-2 rounded-sm bg-surface"},null,-1),f("i",{class:"h-5 w-2 rounded-sm bg-accent"},null,-1),f("i",{class:"h-5 w-2 rounded-sm bg-tone-probe"},null,-1),f("i",{class:"h-5 w-2 rounded-sm bg-tone-settled"},null,-1)])],8,B2),f("span",H2,[f("span",V2,O(E.label),1),f("span",z2,O(E.blurb),1)]),E.name===m(t)?(y(),k("span",U2,"✓")):te("",!0)],8,F2)}),128))],64))),128))],544)):te("",!0)]))}}),K2={class:"mt-12 border-t border-line"},W2={"aria-labelledby":"footer-about",class:"max-w-sm"},G2={"aria-labelledby":"footer-explore"},Y2={class:"grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3"},X2={"aria-labelledby":"footer-contact"},J2={class:"space-y-2"},Q2=["href"],Z2=["href"],e_=["href"],t_={key:0,"aria-labelledby":"footer-projects"},n_={class:"space-y-2"},s_=["href"],o_={key:0,class:"block text-xs text-ink-faint"},ds="text-ink-muted transition-colors hover:text-accent",Do="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-faint",a_=Q({__name:"SiteFooter",setup(e){return(t,n)=>(y(),k("footer",K2,[f("div",{class:J(["mx-auto grid max-w-7xl gap-x-8 gap-y-8 px-4 py-8 text-sm sm:grid-cols-2 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_minmax(0,1fr)]",m(Zs).length?"xl:grid-cols-[2fr_3fr_1fr_1fr]":""])},[f("section",W2,[f("h2",{id:"footer-about",class:J(Do)},"About"),n[1]||(n[1]=f("p",{class:"text-ink-muted"}," AlgoViz runs real algorithms on real data and shows you every step. It is free, needs no account, and its code is open to read. ",-1)),A(m(dt),{to:"/about",class:"mt-3 inline-block font-semibold text-accent hover:underline"},{default:T(()=>[...n[0]||(n[0]=[j("More about AlgoViz",-1)])]),_:1})]),f("nav",G2,[f("h2",{id:"footer-explore",class:J(Do)},"Explore"),f("ul",Y2,[(y(!0),k(W,null,oe(m(Ht),s=>(y(),k("li",{key:s.path},[A(m(dt),{to:s.path,class:J(ds)},{default:T(()=>{var o;return[j(O((o=s.meta)==null?void 0:o.label),1)]}),_:2},1032,["to"])]))),128)),f("li",null,[A(m(dt),{to:"/cheat-sheet",class:J(ds)},{default:T(()=>[...n[2]||(n[2]=[j("Big O cheat sheet",-1)])]),_:1})])])]),f("section",X2,[f("h2",{id:"footer-contact",class:J(Do)},"Contact"),f("ul",J2,[f("li",null,[f("a",{href:m(aa),class:J(ds)},"Source code",8,Q2)]),f("li",null,[f("a",{href:m(Md),class:J(ds)},"Ask or report a problem",8,Z2)]),(y(!0),k(W,null,oe(m(Vr),s=>(y(),k("li",{key:s.href},[f("a",{href:s.href,class:J(ds)},O(s.label),9,e_)]))),128))])]),m(Zs).length?(y(),k("section",t_,[f("h2",{id:"footer-projects",class:J(Do)},"Other projects"),f("ul",n_,[(y(!0),k(W,null,oe(m(Zs),s=>(y(),k("li",{key:s.href},[f("a",{href:s.href,class:J(ds)},O(s.label),9,s_),s.note?(y(),k("span",o_,O(s.note),1)):te("",!0)]))),128))])])):te("",!0)],2)]))}}),r_={class:"mt-10 max-w-3xl","aria-labelledby":"about-category"},i_={id:"about-category",class:"font-display text-xl font-bold text-ink"},l_=Q({__name:"AboutCategory",props:{page:{}},setup(e){return(t,n)=>(y(),k("section",r_,[f("h2",i_,O(e.page.heading),1),(y(!0),k(W,null,oe(e.page.about,s=>(y(),k("p",{key:s,class:"mt-3 text-base text-ink-muted"},O(s),1))),128))]))}}),Et=(e,t,n)=>({path:e,heading:t,title:`${t} | ${oa}`,...n}),Id={path:"/",heading:oa,title:`${oa}: watch algorithms run step by step`,description:"Play, pause and step backwards through sorting, searching, pathfinding, graph, dynamic programming, hashing and concurrency algorithms, on data you choose.",about:["AlgoViz shows how algorithms run, one comparison, swap or visit at a time. You can change the data, step backwards, and share the exact run as a link."]},jd=Et("/about","About AlgoViz",{description:"What AlgoViz is, how to use it with a keyboard, how to share or embed a run, and how to get in touch.",about:[]}),Rd=Et("/cheat-sheet","Big O cheat sheet",{description:"Time and space complexity of sorting, searching, graph, dynamic programming, tree and hashing algorithms in one table, each with a run you can watch.",about:[]}),$i={sorting:Et("/sorting","Sorting algorithm visualizer",{description:"Watch bubble, insertion, merge, quick, heap, shell, comb, counting and radix sort run step by step, compare two side by side, and read the code as it runs.",about:["Sorting puts a list in order. The algorithms here get there in very different ways: bubble and insertion sort move values one place at a time, merge and quick sort split the list and solve the halves, and counting and radix sort never compare two values at all.","Run two of them on the same data to see the difference for yourself. On a short or nearly sorted list the simple ones often win. On a long shuffled list they fall far behind."]}),searching:Et("/searching","Searching algorithm visualizer",{description:"See how linear, binary, jump, interpolation and exponential search look for a value, and count how many checks each one needs.",about:["Searching asks whether a value is in a list and where. Linear search checks every place in turn. The others need a sorted list, and use that order to skip most of it.","Try the same target with each one. Binary search halves what is left on every check, so even a list twice as long costs it only one more."]}),dp:Et("/dp","Dynamic programming visualizer",{description:"Fill the table for knapsack, coin change, longest common subsequence, edit distance and more, with arrows showing which cells each answer came from.",about:["Dynamic programming solves a problem by solving smaller versions of it once and writing the answers in a table. Each new cell reads a few cells that are already filled.","The arrows show exactly which ones. When the table is full, the traceback walks back through it to recover the choices behind the answer."]}),pathfinding:Et("/pathfinding","Pathfinding visualizer",{description:"Draw walls on a grid and watch BFS, DFS, Dijkstra, A*, Bellman-Ford and Floyd-Warshall look for a way through.",about:["Pathfinding looks for a route from one place to another. On this grid every step costs the same, so breadth-first search and Dijkstra both find a shortest path, and depth-first search finds a path that is often much longer.","A* adds a guess at the distance left, which steers it toward the goal. It finds a path of the same length, usually after visiting far fewer cells."]}),bst:Et("/bst","Binary search tree visualizer",{description:"Insert, search for and delete values in a binary search tree, and watch each comparison choose left or right.",about:["A binary search tree keeps smaller values to the left of each node and larger ones to the right, so each comparison rules out one whole side.","Its shape depends on the order the values arrive in. Insert values that are already sorted and the tree becomes a long line, where every search has to walk all of it."]}),heap:Et("/heap","Binary heap visualizer",{description:"Insert into and extract from a min heap or a max heap, and see the tree and the array behind it change together.",about:["A heap keeps its smallest value (or its largest) at the top, ready to take. It does not keep the rest in order, which is why it is cheap to maintain.","It is stored as a plain array: the children of position i are at 2i + 1 and 2i + 2. Priority queues and heap sort are both built on it."]}),graph:Et("/graph","Graph traversal visualizer",{description:"Step through breadth-first and depth-first traversal, cycle detection and the bipartite check on a graph you can regenerate.",about:["A graph is a set of points and the links between them. Breadth-first traversal visits everything one link away, then two, and so on. Depth-first traversal follows one route as far as it goes before turning back.","Many other questions are answered by the same walk. Finding a cycle, or checking whether the points split into two groups, takes only a little extra bookkeeping."]}),mst:Et("/mst","Union-Find and minimum spanning tree visualizer",{description:"See how Kruskal's and Prim's algorithms choose the cheapest links that connect a graph, and how union-find keeps track of the groups.",about:["A minimum spanning tree connects every point for the lowest total cost. Kruskal's algorithm takes the cheapest link anywhere that joins two separate groups. Prim's grows one group outward from a starting point.",`Union-find is the structure that answers "are these two already connected?" almost instantly, which is what makes Kruskal's rule practical.`]}),hashing:Et("/hashing","Hash table visualizer",{description:"Watch keys collide, probe and rehash with separate chaining, linear probing, quadratic probing and double hashing.",about:["A hash table turns a key into a position, so it can usually find a value without searching. Trouble starts when two keys land on the same position.","Each strategy handles that differently. Choose the weak hash function or fill the table up to see how quickly the fast case disappears."]}),concurrency:Et("/concurrency","Race condition visualizer",{description:"Find the exact order of thread steps that breaks a program. Small programs are checked in every possible order, and each one can be replayed.",about:["Two threads running the same correct code can still give a wrong answer, depending on whose step comes first. That is a race condition, and it is hard to find by testing because it may show up only once in a while.","This page tries every possible order and lists the ones that break the rule, so you can replay a bug that would otherwise depend on luck."]}),sandbox:Et("/sandbox","Algorithm sandbox",{description:"Write your own sorting algorithm in JavaScript and watch it run step by step, kept apart from the rest of the page.",about:["Write a generator function that yields a snapshot of the array whenever you want a frame drawn. AlgoViz plays the snapshots back with the same controls as every other page.","Your code is kept in the link, so you can share a finished algorithm by copying the address. It runs in an isolated frame that cannot reach this page or your data."]})},c_=`Page not found | ${oa}`;[...Object.values($i)];const u_={key:0,class:"border-b border-line"},d_={class:"mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4"},h_={key:1,class:"border-b border-line","aria-label":"Categories"},p_={class:"mx-auto max-w-7xl px-4 sm:px-6"},f_={key:0,class:"sr-only"},m_=Q({__name:"App",setup(e){const t=Rs(),n=li(),s=S(()=>$i[String(n.name)]),o=L(null);return Ae(()=>n.path,async()=>{var r;await os();const a=(r=o.value)==null?void 0:r.querySelector('[aria-current="page"]');!a||!o.value||(o.value.scrollLeft=a.offsetLeft-(o.value.clientWidth-a.offsetWidth)/2)},{immediate:!0}),(a,r)=>(y(),k("div",{class:J(m(t)?"":"min-h-screen")},[m(t)?te("",!0):(y(),k("header",u_,[f("div",d_,[A(m(dt),{to:"/",class:"group flex items-baseline gap-2.5"},{default:T(()=>[...r[0]||(r[0]=[f("span",{class:"font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl"},"AlgoViz",-1),f("span",{"aria-hidden":"true",class:"hidden h-4 w-px bg-line-strong sm:block"},null,-1),f("span",{class:"hidden text-2xs uppercase text-ink-faint sm:inline"}," Algorithm Visualizer ",-1)])]),_:1}),A(q2)])])),m(t)?te("",!0):(y(),k("nav",h_,[f("div",p_,[f("ul",{ref_key:"tabs",ref:o,class:"av-tabs relative -mb-px flex gap-1 overflow-x-auto"},[(y(!0),k(W,null,oe(m(Ht),i=>(y(),k("li",{key:i.path,class:"shrink-0"},[A(m(dt),{to:i.path,class:J(["block whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-semibold transition-colors",m(n).name===i.name?"border-accent text-accent":"border-transparent text-ink-muted hover:border-line-strong hover:text-ink"])},{default:T(()=>{var l;return[j(O((l=i.meta)==null?void 0:l.label),1)]}),_:2},1032,["to","class"])]))),128))],512)])])),f("main",{class:J(m(t)?"p-3":"mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6")},[s.value?(y(),k("h1",f_,O(s.value.heading),1)):te("",!0),A(m(Au)),s.value?(y(),G(l_,{key:1,page:s.value},null,8,["page"])):te("",!0)],2),m(t)?te("",!0):(y(),G(a_,{key:2}))],2))}});function g_(e){if(e.name==="landing")return Id;if(e.name==="about")return jd;if(e.name==="cheat-sheet")return Rd;const t=e.name==="embed"?e.params.category:e.name;return $i[String(t??"")]??null}function b_(e){e.afterEach((t,n)=>{var o,a;if(n.matched.length&&t.name===n.name)return;const s=g_(t);document.title=(s==null?void 0:s.title)??c_,s&&((o=document.querySelector('meta[name="description"]'))==null||o.setAttribute("content",s.description),(a=document.querySelector('link[rel="canonical"]'))==null||a.setAttribute("href","https://jatin389.github.io/algoviz/"+(s.path==="/"?"":`${s.path.slice(1)}/`)))})}xi().initTheme();const v_=new Set(Ht.map(e=>e.name));Wu().trackLastVisited(ki,e=>v_.has(e));b_(ki);sf(m_).use(ki).mount("#app");
