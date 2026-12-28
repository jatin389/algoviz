var Sd=Object.defineProperty;var _d=(e,t,n)=>t in e?Sd(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var un=(e,t,n)=>_d(e,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();/**
* @vue/shared v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Fr(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const Ae={},ps=[],rn=()=>{},Zl=()=>!1,ea=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),ta=e=>e.startsWith("onUpdate:"),et=Object.assign,Br=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},Ed=Object.prototype.hasOwnProperty,Ie=(e,t)=>Ed.call(e,t),be=Array.isArray,fs=e=>io(e)==="[object Map]",na=e=>io(e)==="[object Set]",ki=e=>io(e)==="[object Date]",we=e=>typeof e=="function",Be=e=>typeof e=="string",Ut=e=>typeof e=="symbol",je=e=>e!==null&&typeof e=="object",ec=e=>(je(e)||we(e))&&we(e.then)&&we(e.catch),tc=Object.prototype.toString,io=e=>tc.call(e),Cd=e=>io(e).slice(8,-1),nc=e=>io(e)==="[object Object]",Vr=e=>Be(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Vs=Fr(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),sa=e=>{const t=Object.create(null);return n=>t[n]||(t[n]=e(n))},Ad=/-\w/g,pt=sa(e=>e.replace(Ad,t=>t.slice(1).toUpperCase())),Td=/\B([A-Z])/g,En=sa(e=>e.replace(Td,"-$1").toLowerCase()),oa=sa(e=>e.charAt(0).toUpperCase()+e.slice(1)),_a=sa(e=>e?`on${oa(e)}`:""),st=(e,t)=>!Object.is(e,t),To=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},sc=(e,t,n,s=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:s,value:n})},aa=e=>{const t=parseFloat(e);return isNaN(t)?e:t};let $i;const ra=()=>$i||($i=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function At(e){if(be(e)){const t={};for(let n=0;n<e.length;n++){const s=e[n],o=Be(s)?jd(s):At(s);if(o)for(const a in o)t[a]=o[a]}return t}else if(Be(e)||je(e))return e}const Od=/;(?![^(]*\))/g,Md=/:([^]+)/,Id=/\/\*[^]*?\*\//g;function jd(e){const t={};return e.replace(Id,"").split(Od).forEach(n=>{if(n){const s=n.split(Md);s.length>1&&(t[s[0].trim()]=s[1].trim())}}),t}function ee(e){let t="";if(Be(e))t=e;else if(be(e))for(let n=0;n<e.length;n++){const s=ee(e[n]);s&&(t+=s+" ")}else if(je(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const Rd="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Dd=Fr(Rd);function oc(e){return!!e||e===""}function Ld(e,t){if(e.length!==t.length)return!1;let n=!0;for(let s=0;n&&s<e.length;s++)n=lo(e[s],t[s]);return n}function lo(e,t){if(e===t)return!0;let n=ki(e),s=ki(t);if(n||s)return n&&s?e.getTime()===t.getTime():!1;if(n=Ut(e),s=Ut(t),n||s)return e===t;if(n=be(e),s=be(t),n||s)return n&&s?Ld(e,t):!1;if(n=je(e),s=je(t),n||s){if(!n||!s)return!1;const o=Object.keys(e).length,a=Object.keys(t).length;if(o!==a)return!1;for(const r in e){const i=e.hasOwnProperty(r),l=t.hasOwnProperty(r);if(i&&!l||!i&&l||!lo(e[r],t[r]))return!1}}return String(e)===String(t)}function Nd(e,t){return e.findIndex(n=>lo(n,t))}const ac=e=>!!(e&&e.__v_isRef===!0),T=e=>Be(e)?e:e==null?"":be(e)||je(e)&&(e.toString===tc||!we(e.toString))?ac(e)?T(e.value):JSON.stringify(e,rc,2):String(e),rc=(e,t)=>ac(t)?rc(e,t.value):fs(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[s,o],a)=>(n[Ea(s,a)+" =>"]=o,n),{})}:na(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>Ea(n))}:Ut(t)?Ea(t):je(t)&&!be(t)&&!nc(t)?String(t):t,Ea=(e,t="")=>{var n;return Ut(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ke;class Pd{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Ke&&(Ke.active?(this.parent=Ke,this.index=(Ke.scopes||(Ke.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const s=this.scopes.slice();for(t=0,n=s.length;t<n;t++)s[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const o=this.scopes.slice();for(t=0,n=o.length;t<n;t++)o[t].resume()}const s=this.effects.slice();for(t=0,n=s.length;t<n;t++)s[t].resume()}}run(t){if(this._active){const n=Ke;try{return Ke=this,t()}finally{Ke=n}}}on(){++this._on===1&&(this.prevScope=Ke,Ke=this)}off(){if(this._on>0&&--this._on===0){if(Ke===this)Ke=this.prevScope;else{let t=Ke;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const o=this.scopes.slice();for(n=0,s=o.length;n<s;n++)o[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}}function Fd(){return Ke}function ic(e,t=!1){Ke&&Ke.cleanups.push(e)}let Le;const Ca=new WeakSet;class lc{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ke&&(Ke.active?Ke.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ca.has(this)&&(Ca.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||uc(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Si(this),dc(this);const t=Le,n=Bt;Le=this,Bt=!0;try{return this.fn()}finally{hc(this),Le=t,Bt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Ur(t);this.deps=this.depsTail=void 0,Si(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ca.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){tr(this)&&this.run()}get dirty(){return tr(this)}}let cc=0,Hs,zs;function uc(e,t=!1){if(e.flags|=8,t){e.next=zs,zs=e;return}e.next=Hs,Hs=e}function Hr(){cc++}function zr(){if(--cc>0)return;if(zs){let t=zs;for(zs=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Hs;){let t=Hs;for(Hs=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(s){e||(e=s)}t=n}}if(e)throw e}function dc(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function hc(e){let t,n=e.depsTail,s=n;for(;s;){const o=s.prevDep;s.version===-1?(s===n&&(n=o),Ur(s),Bd(s)):t=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=o}e.deps=t,e.depsTail=n}function tr(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(pc(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function pc(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Qs)||(e.globalVersion=Qs,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!tr(e))))return;e.flags|=2;const t=e.dep,n=Le,s=Bt;Le=e,Bt=!0;try{dc(e);const o=e.fn(e._value);(t.version===0||st(o,e._value))&&(e.flags|=128,e._value=o,t.version++)}catch(o){throw t.version++,o}finally{Le=n,Bt=s,hc(e),e.flags&=-3}}function Ur(e,t=!1){const{dep:n,prevSub:s,nextSub:o}=e;if(s&&(s.nextSub=o,e.prevSub=void 0),o&&(o.prevSub=s,e.nextSub=void 0),n.subs===e&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let a=n.computed.deps;a;a=a.nextDep)Ur(a,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Bd(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Bt=!0;const fc=[];function wn(){fc.push(Bt),Bt=!1}function xn(){const e=fc.pop();Bt=e===void 0?!0:e}function Si(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=Le;Le=void 0;try{t()}finally{Le=n}}}let Qs=0;class Vd{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class ia{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Le||!Bt||Le===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Le)n=this.activeLink=new Vd(Le,this),Le.deps?(n.prevDep=Le.depsTail,Le.depsTail.nextDep=n,Le.depsTail=n):Le.deps=Le.depsTail=n,mc(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Le.depsTail,n.nextDep=void 0,Le.depsTail.nextDep=n,Le.depsTail=n,Le.deps===n&&(Le.deps=s)}return n}trigger(t){this.version++,Qs++,this.notify(t)}notify(t){Hr();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{zr()}}}function mc(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let s=t.deps;s;s=s.nextDep)mc(s)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const nr=new WeakMap,Yn=Symbol(""),sr=Symbol(""),Zs=Symbol("");function ct(e,t,n){if(Bt&&Le){let s=nr.get(e);s||nr.set(e,s=new Map);let o=s.get(n);o||(s.set(n,o=new ia),o.map=s,o.key=n),o.track()}}function gn(e,t,n,s,o,a){const r=nr.get(e);if(!r){Qs++;return}const i=l=>{l&&l.trigger()};if(Hr(),t==="clear")r.forEach(i);else{const l=be(e),c=l&&Vr(n);if(l&&n==="length"){const d=Number(s);r.forEach((u,h)=>{(h==="length"||h===Zs||!Ut(h)&&h>=d)&&i(u)})}else switch((n!==void 0||r.has(void 0))&&i(r.get(n)),c&&i(r.get(Zs)),t){case"add":l?c&&i(r.get("length")):(i(r.get(Yn)),fs(e)&&i(r.get(sr)));break;case"delete":l||(i(r.get(Yn)),fs(e)&&i(r.get(sr)));break;case"set":fs(e)&&i(r.get(Yn));break}}zr()}function as(e){const t=Me(e);return t===e?t:(ct(t,"iterate",Zs),jt(e)?t:t.map(qt))}function la(e){return ct(e=Me(e),"iterate",Zs),e}function nn(e,t){return kn(e)?ws(Xn(e)?qt(t):t):qt(t)}const Hd={__proto__:null,[Symbol.iterator](){return Aa(this,Symbol.iterator,e=>nn(this,e))},concat(...e){return as(this).concat(...e.map(t=>be(t)?as(t):t))},entries(){return Aa(this,"entries",e=>(e[1]=nn(this,e[1]),e))},every(e,t){return dn(this,"every",e,t,void 0,arguments)},filter(e,t){return dn(this,"filter",e,t,n=>n.map(s=>nn(this,s)),arguments)},find(e,t){return dn(this,"find",e,t,n=>nn(this,n),arguments)},findIndex(e,t){return dn(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return dn(this,"findLast",e,t,n=>nn(this,n),arguments)},findLastIndex(e,t){return dn(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return dn(this,"forEach",e,t,void 0,arguments)},includes(...e){return Ta(this,"includes",e)},indexOf(...e){return Ta(this,"indexOf",e)},join(e){return as(this).join(e)},lastIndexOf(...e){return Ta(this,"lastIndexOf",e)},map(e,t){return dn(this,"map",e,t,void 0,arguments)},pop(){return Ms(this,"pop")},push(...e){return Ms(this,"push",e)},reduce(e,...t){return _i(this,"reduce",e,t)},reduceRight(e,...t){return _i(this,"reduceRight",e,t)},shift(){return Ms(this,"shift")},some(e,t){return dn(this,"some",e,t,void 0,arguments)},splice(...e){return Ms(this,"splice",e)},toReversed(){return as(this).toReversed()},toSorted(e){return as(this).toSorted(e)},toSpliced(...e){return as(this).toSpliced(...e)},unshift(...e){return Ms(this,"unshift",e)},values(){return Aa(this,"values",e=>nn(this,e))}};function Aa(e,t,n){const s=la(e),o=s[t]();return s!==e&&!jt(e)&&(o._next=o.next,o.next=()=>{const a=o._next();return a.done||(a.value=n(a.value)),a}),o}const zd=Array.prototype;function dn(e,t,n,s,o,a){const r=la(e),i=r!==e&&!jt(e),l=r[t];if(l!==zd[t]){const u=l.apply(e,a);return i?qt(u):u}let c=n;r!==e&&(i?c=function(u,h){return n.call(this,nn(e,u),h,e)}:n.length>2&&(c=function(u,h){return n.call(this,u,h,e)}));const d=l.call(r,c,s);return i&&o?o(d):d}function _i(e,t,n,s){const o=la(e),a=o!==e&&!jt(e);let r=n,i=!1;o!==e&&(a?(i=s.length===0,r=function(c,d,u){return i&&(i=!1,c=nn(e,c)),n.call(this,c,nn(e,d),u,e)}):n.length>3&&(r=function(c,d,u){return n.call(this,c,d,u,e)}));const l=o[t](r,...s);return i?nn(e,l):l}function Ta(e,t,n){const s=Me(e);ct(s,"iterate",Zs);const o=s[t](...n);return(o===-1||o===!1)&&Wr(n[0])?(n[0]=Me(n[0]),s[t](...n)):o}function Ms(e,t,n=[]){wn(),Hr();const s=Me(e)[t].apply(e,n);return zr(),xn(),s}const Ud=Fr("__proto__,__v_isRef,__isVue"),gc=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Ut));function qd(e){Ut(e)||(e=String(e));const t=Me(this);return ct(t,"has",e),t.hasOwnProperty(e)}class bc{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,s){if(n==="__v_skip")return t.__v_skip;const o=this._isReadonly,a=this._isShallow;if(n==="__v_isReactive")return!o;if(n==="__v_isReadonly")return o;if(n==="__v_isShallow")return a;if(n==="__v_raw")return s===(o?a?th:xc:a?wc:yc).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(s)?t:void 0;const r=be(t);if(!o){let l;if(r&&(l=Hd[n]))return l;if(n==="hasOwnProperty")return qd}const i=Reflect.get(t,n,ft(t)?t:s);if((Ut(n)?gc.has(n):Ud(n))||(o||ct(t,"get",n),a))return i;if(ft(i)){const l=r&&Vr(n)?i:i.value;return o&&je(l)?ar(l):l}return je(i)?o?ar(i):Pe(i):i}}class vc extends bc{constructor(t=!1){super(!1,t)}set(t,n,s,o){let a=t[n];const r=be(t)&&Vr(n);if(!this._isShallow){const c=kn(a);if(!jt(s)&&!kn(s)&&(a=Me(a),s=Me(s)),!r&&ft(a)&&!ft(s))return c||(a.value=s),!0}const i=r?Number(n)<t.length:Ie(t,n),l=Reflect.set(t,n,s,ft(t)?t:o);return t===Me(o)&&l&&(i?st(s,a)&&gn(t,"set",n,s):gn(t,"add",n,s)),l}deleteProperty(t,n){const s=Ie(t,n);t[n];const o=Reflect.deleteProperty(t,n);return o&&s&&gn(t,"delete",n,void 0),o}has(t,n){const s=Reflect.has(t,n);return(!Ut(n)||!gc.has(n))&&ct(t,"has",n),s}ownKeys(t){return ct(t,"iterate",be(t)?"length":Yn),Reflect.ownKeys(t)}}class Kd extends bc{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const Wd=new vc,Gd=new Kd,Yd=new vc(!0);const or=e=>e,mo=e=>Reflect.getPrototypeOf(e);function Xd(e,t,n){return function(...s){const o=this.__v_raw,a=Me(o),r=fs(a),i=e==="entries"||e===Symbol.iterator&&r,l=e==="keys"&&r,c=o[e](...s),d=n?or:t?ws:qt;return!t&&ct(a,"iterate",l?sr:Yn),et(Object.create(c),{next(){const{value:u,done:h}=c.next();return h?{value:u,done:h}:{value:i?[d(u[0]),d(u[1])]:d(u),done:h}}})}}function go(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Jd(e,t){const n={get(o){const a=this.__v_raw,r=Me(a),i=Me(o);e||(st(o,i)&&ct(r,"get",o),ct(r,"get",i));const{has:l}=mo(r),c=t?or:e?ws:qt;if(l.call(r,o))return c(a.get(o));if(l.call(r,i))return c(a.get(i));a!==r&&a.get(o)},get size(){const o=this.__v_raw;return!e&&ct(Me(o),"iterate",Yn),o.size},has(o){const a=this.__v_raw,r=Me(a),i=Me(o);return e||(st(o,i)&&ct(r,"has",o),ct(r,"has",i)),o===i?a.has(o):a.has(o)||a.has(i)},forEach(o,a){const r=this,i=r.__v_raw,l=Me(i),c=t?or:e?ws:qt;return!e&&ct(l,"iterate",Yn),i.forEach((d,u)=>o.call(a,c(d),c(u),r))}};return et(n,e?{add:go("add"),set:go("set"),delete:go("delete"),clear:go("clear")}:{add(o){const a=Me(this),r=mo(a),i=Me(o),l=!t&&!jt(o)&&!kn(o)?i:o;return r.has.call(a,l)||st(o,l)&&r.has.call(a,o)||st(i,l)&&r.has.call(a,i)||(a.add(l),gn(a,"add",l,l)),this},set(o,a){!t&&!jt(a)&&!kn(a)&&(a=Me(a));const r=Me(this),{has:i,get:l}=mo(r);let c=i.call(r,o);c||(o=Me(o),c=i.call(r,o));const d=l.call(r,o);return r.set(o,a),c?st(a,d)&&gn(r,"set",o,a):gn(r,"add",o,a),this},delete(o){const a=Me(this),{has:r,get:i}=mo(a);let l=r.call(a,o);l||(o=Me(o),l=r.call(a,o)),i&&i.call(a,o);const c=a.delete(o);return l&&gn(a,"delete",o,void 0),c},clear(){const o=Me(this),a=o.size!==0,r=o.clear();return a&&gn(o,"clear",void 0,void 0),r}}),["keys","values","entries",Symbol.iterator].forEach(o=>{n[o]=Xd(o,e,t)}),n}function qr(e,t){const n=Jd(e,t);return(s,o,a)=>o==="__v_isReactive"?!e:o==="__v_isReadonly"?e:o==="__v_raw"?s:Reflect.get(Ie(n,o)&&o in s?n:s,o,a)}const Qd={get:qr(!1,!1)},Zd={get:qr(!1,!0)},eh={get:qr(!0,!1)};const yc=new WeakMap,wc=new WeakMap,xc=new WeakMap,th=new WeakMap;function nh(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Pe(e){return kn(e)?e:Kr(e,!1,Wd,Qd,yc)}function kc(e){return Kr(e,!1,Yd,Zd,wc)}function ar(e){return Kr(e,!0,Gd,eh,xc)}function Kr(e,t,n,s,o){if(!je(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const a=o.get(e);if(a)return a;const r=nh(Cd(e));if(r===0)return e;const i=new Proxy(e,r===2?s:n);return o.set(e,i),i}function Xn(e){return kn(e)?Xn(e.__v_raw):!!(e&&e.__v_isReactive)}function kn(e){return!!(e&&e.__v_isReadonly)}function jt(e){return!!(e&&e.__v_isShallow)}function Wr(e){return e?!!e.__v_raw:!1}function Me(e){const t=e&&e.__v_raw;return t?Me(t):e}function sh(e){return!Ie(e,"__v_skip")&&Object.isExtensible(e)&&sc(e,"__v_skip",!0),e}const qt=e=>je(e)?Pe(e):e,ws=e=>je(e)?ar(e):e;function ft(e){return e?e.__v_isRef===!0:!1}function N(e){return $c(e,!1)}function Kn(e){return $c(e,!0)}function $c(e,t){return ft(e)?e:new oh(e,t)}class oh{constructor(t,n){this.dep=new ia,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Me(t),this._value=n?t:qt(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,s=this.__v_isShallow||jt(t)||kn(t);t=s?t:Me(t),st(t,n)&&(this._rawValue=t,this._value=s?t:qt(t),this.dep.trigger())}}function f(e){return ft(e)?e.value:e}const ah={get:(e,t,n)=>t==="__v_raw"?e:f(Reflect.get(e,t,n)),set:(e,t,n,s)=>{const o=e[t];return ft(o)&&!ft(n)?(o.value=n,!0):Reflect.set(e,t,n,s)}};function Sc(e){return Xn(e)?e:new Proxy(e,ah)}class rh{constructor(t){this.__v_isRef=!0,this._value=void 0;const n=this.dep=new ia,{get:s,set:o}=t(n.track.bind(n),n.trigger.bind(n));this._get=s,this._set=o}get value(){return this._value=this._get()}set value(t){this._set(t)}}function ih(e){return new rh(e)}class lh{constructor(t,n,s){this.fn=t,this.setter=n,this._value=void 0,this.dep=new ia(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Qs-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Le!==this)return uc(this,!0),!0}get value(){const t=this.dep.track();return pc(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function ch(e,t,n=!1){let s,o;return we(e)?s=e:(s=e.get,o=e.set),new lh(s,o,n)}const bo={},Ro=new WeakMap;let zn;function uh(e,t=!1,n=zn){if(n){let s=Ro.get(n);s||Ro.set(n,s=[]),s.push(e)}}function dh(e,t,n=Ae){const{immediate:s,deep:o,once:a,scheduler:r,augmentJob:i,call:l}=n,c=E=>o?E:jt(E)||o===!1||o===0?bn(E,1):bn(E);let d,u,h,p,g=!1,b=!1;if(ft(e)?(u=()=>e.value,g=jt(e)):Xn(e)?(u=()=>c(e),g=!0):be(e)?(b=!0,g=e.some(E=>Xn(E)||jt(E)),u=()=>e.map(E=>{if(ft(E))return E.value;if(Xn(E))return c(E);if(we(E))return l?l(E,2):E()})):we(e)?t?u=l?()=>l(e,2):e:u=()=>{if(h){wn();try{h()}finally{xn()}}const E=zn;zn=d;try{return l?l(e,3,[p]):e(p)}finally{zn=E}}:u=rn,t&&o){const E=u,R=o===!0?1/0:o;u=()=>bn(E(),R)}const w=Fd(),v=()=>{d.stop(),w&&w.active&&Br(w.effects,d)};if(a&&t){const E=t;t=(...R)=>{const H=E(...R);return v(),H}}let x=b?new Array(e.length).fill(bo):bo;const _=E=>{if(!(!(d.flags&1)||!d.dirty&&!E))if(t){const R=d.run();if(E||o||g||(b?R.some((H,K)=>st(H,x[K])):st(R,x))){h&&h();const H=zn;zn=d;try{const K=[R,x===bo?void 0:b&&x[0]===bo?[]:x,p];x=R,l?l(t,3,K):t(...K)}finally{zn=H}}}else d.run()};return i&&i(_),d=new lc(u),d.scheduler=r?()=>r(_,!1):_,p=E=>uh(E,!1,d),h=d.onStop=()=>{const E=Ro.get(d);if(E){if(l)l(E,4);else for(const R of E)R();Ro.delete(d)}},t?s?_(!0):x=d.run():r?r(_.bind(null,!0),!0):d.run(),v.pause=d.pause.bind(d),v.resume=d.resume.bind(d),v.stop=v,v}function bn(e,t=1/0,n){if(t<=0||!je(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,ft(e))bn(e.value,t,n);else if(be(e))for(let s=0;s<e.length;s++)bn(e[s],t,n);else if(na(e)||fs(e))e.forEach(s=>{bn(s,t,n)});else if(nc(e)){for(const s in e)bn(e[s],t,n);for(const s of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,s)&&bn(e[s],t,n)}return e}/**
* @vue/runtime-core v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function co(e,t,n,s){try{return s?e(...s):e()}catch(o){ca(o,t,n)}}function Kt(e,t,n,s){if(we(e)){const o=co(e,t,n,s);return o&&ec(o)&&o.catch(a=>{ca(a,t,n)}),o}if(be(e)){const o=[];for(let a=0;a<e.length;a++)o.push(Kt(e[a],t,n,s));return o}}function ca(e,t,n,s=!0){const o=t?t.vnode:null,{errorHandler:a,throwUnhandledErrorInProduction:r}=t&&t.appContext.config||Ae;if(t){let i=t.parent;const l=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;i;){const d=i.ec;if(d){for(let u=0;u<d.length;u++)if(d[u](e,l,c)===!1)return}i=i.parent}if(a){wn(),co(a,null,10,[e,l,c]),xn();return}}hh(e,n,o,s,r)}function hh(e,t,n,s=!0,o=!1){if(o)throw e;console.error(e)}const vt=[];let tn=-1;const ms=[];let Rn=null,ls=0;const _c=Promise.resolve();let Do=null;function ns(e){const t=Do||_c;return e?t.then(this?e.bind(this):e):t}function ph(e){let t=tn+1,n=vt.length;for(;t<n;){const s=t+n>>>1,o=vt[s],a=eo(o);a<e||a===e&&o.flags&2?t=s+1:n=s}return t}function Gr(e){if(!(e.flags&1)){const t=eo(e),n=vt[vt.length-1];!n||!(e.flags&2)&&t>=eo(n)?vt.push(e):vt.splice(ph(t),0,e),e.flags|=1,Ec()}}function Ec(){Do||(Do=_c.then(Ac))}function fh(e){be(e)?ms.push(...e):Rn&&e.id===-1?Rn.splice(ls+1,0,e):e.flags&1||(ms.push(e),e.flags|=1),Ec()}function Ei(e,t,n=tn+1){for(;n<vt.length;n++){const s=vt[n];if(s&&s.flags&2){if(e&&s.id!==e.uid)continue;vt.splice(n,1),n--,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function Cc(e){if(ms.length){const t=[...new Set(ms)].sort((n,s)=>eo(n)-eo(s));if(ms.length=0,Rn){Rn.push(...t);return}for(Rn=t,ls=0;ls<Rn.length;ls++){const n=Rn[ls];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Rn=null,ls=0}}const eo=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Ac(e){try{for(tn=0;tn<vt.length;tn++){const t=vt[tn];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),co(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;tn<vt.length;tn++){const t=vt[tn];t&&(t.flags&=-2)}tn=-1,vt.length=0,Cc(),Do=null,(vt.length||ms.length)&&Ac()}}let rt=null,Tc=null;function Lo(e){const t=rt;return rt=e,Tc=e&&e.type.__scopeId||null,t}function O(e,t=rt,n){if(!t||e._n)return e;const s=(...o)=>{s._d&&Bo(-1);const a=Lo(t),r=yn.length;let i;try{i=e(...o)}finally{for(let l=yn.length;l>r;l--)ei();Lo(a),s._d&&Bo(1)}return i};return s._n=!0,s._c=!0,s._d=!0,s}function Us(e,t){if(rt===null)return e;const n=fa(rt),s=e.dirs||(e.dirs=[]);for(let o=0;o<t.length;o++){let[a,r,i,l=Ae]=t[o];a&&(we(a)&&(a={mounted:a,updated:a}),a.deep&&bn(r),s.push({dir:a,instance:n,value:r,oldValue:void 0,arg:i,modifiers:l}))}return e}function Vn(e,t,n,s){const o=e.dirs,a=t&&t.dirs;for(let r=0;r<o.length;r++){const i=o[r];a&&(i.oldValue=a[r].value);let l=i.dir[s];l&&(wn(),Kt(l,n,8,[e.el,i,e,t]),xn())}}function Oo(e,t){if(ut){let n=ut.provides;const s=ut.parent&&ut.parent.provides;s===n&&(n=ut.provides=Object.create(s)),n[e]=t}}function Vt(e,t,n=!1){const s=su();if(s||bs){let o=bs?bs._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(o&&e in o)return o[e];if(arguments.length>1)return n&&we(t)?t.call(s&&s.proxy):t}}const mh=Symbol.for("v-scx"),gh=()=>Vt(mh);function bh(e,t){return Yr(e,null,{flush:"sync"})}function Ee(e,t,n){return Yr(e,t,n)}function Yr(e,t,n=Ae){const{immediate:s,deep:o,flush:a,once:r}=n,i=et({},n),l=t&&s||!t&&a!=="post";let c;if(so){if(a==="sync"){const p=gh();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){const p=()=>{};return p.stop=rn,p.resume=rn,p.pause=rn,p}}const d=ut;i.call=(p,g,b)=>Kt(p,d,g,b);let u=!1;a==="post"?i.scheduler=p=>{yt(p,d&&d.suspense)}:a!=="sync"&&(u=!0,i.scheduler=(p,g)=>{g?p():Gr(p)}),i.augmentJob=p=>{t&&(p.flags|=4),u&&(p.flags|=2,d&&(p.id=d.uid,p.i=d))};const h=dh(e,t,i);return so&&(c?c.push(h):l&&h()),h}function vh(e,t,n){const s=this.proxy,o=Be(e)?e.includes(".")?Oc(s,e):()=>s[e]:e.bind(s,s);let a;we(t)?a=t:(a=t.handler,n=t);const r=uo(this),i=Yr(o,a.bind(s),n);return r(),i}function Oc(e,t){const n=t.split(".");return()=>{let s=e;for(let o=0;o<n.length&&s;o++)s=s[n[o]];return s}}const yh=Symbol("_vte"),wh=e=>e.__isTeleport,Oa=Symbol("_leaveCb");function Xr(e,t){e.shapeFlag&6&&e.component?(e.transition=t,Xr(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function Q(e,t){return we(e)?et({name:e.name},t,{setup:e}):e}function Mc(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Ci(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const No=new WeakMap;function qs(e,t,n,s,o=!1){if(be(e)){e.forEach((b,w)=>qs(b,t&&(be(t)?t[w]:t),n,s,o));return}if(gs(s)&&!o){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&qs(e,t,n,s.component.subTree);return}const a=s.shapeFlag&4?fa(s.component):s.el,r=o?null:a,{i,r:l}=e,c=t&&t.r,d=i.refs===Ae?i.refs={}:i.refs,u=i.setupState,h=Me(u),p=u===Ae?Zl:b=>Ci(d,b)?!1:Ie(h,b),g=(b,w)=>!(w&&Ci(d,w));if(c!=null&&c!==l){if(Ai(t),Be(c))d[c]=null,p(c)&&(u[c]=null);else if(ft(c)){const b=t;g(c,b.k)&&(c.value=null),b.k&&(d[b.k]=null)}}if(we(l))co(l,i,12,[r,d]);else{const b=Be(l),w=ft(l);if(b||w){const v=()=>{if(e.f){const x=b?p(l)?u[l]:d[l]:g()||!e.k?l.value:d[e.k];if(o)be(x)&&Br(x,a);else if(be(x))x.includes(a)||x.push(a);else if(b)d[l]=[a],p(l)&&(u[l]=d[l]);else{const _=[a];g(l,e.k)&&(l.value=_),e.k&&(d[e.k]=_)}}else b?(d[l]=r,p(l)&&(u[l]=r)):w&&(g(l,e.k)&&(l.value=r),e.k&&(d[e.k]=r))};if(r){const x=()=>{v(),No.delete(e)};x.id=-1,No.set(e,x),yt(x,n)}else Ai(e),v()}}}function Ai(e){const t=No.get(e);t&&(t.flags|=8,No.delete(e))}ra().requestIdleCallback;ra().cancelIdleCallback;const gs=e=>!!e.type.__asyncLoader,Ic=e=>e.type.__isKeepAlive;function xh(e,t){jc(e,"a",t)}function kh(e,t){jc(e,"da",t)}function jc(e,t,n=ut){const s=e.__wdc||(e.__wdc=()=>{let o=n;for(;o;){if(o.isDeactivated)return;o=o.parent}return e()});if(ua(t,s,n),n){let o=n.parent;for(;o&&o.parent;)Ic(o.parent.vnode)&&$h(s,t,n,o),o=o.parent}}function $h(e,t,n,s){const o=ua(t,e,s,!0);Jr(()=>{Br(s[t],o)},n)}function ua(e,t,n=ut,s=!1){if(n){const o=n[e]||(n[e]=[]),a=t.__weh||(t.__weh=(...r)=>{wn();const i=uo(n),l=Kt(t,n,e,r);return i(),xn(),l});return s?o.unshift(a):o.push(a),a}}const Cn=e=>(t,n=ut)=>{(!so||e==="sp")&&ua(e,(...s)=>t(...s),n)},Sh=Cn("bm"),Ss=Cn("m"),_h=Cn("bu"),Eh=Cn("u"),da=Cn("bum"),Jr=Cn("um"),Ch=Cn("sp"),Ah=Cn("rtg"),Th=Cn("rtc");function Oh(e,t=ut){ua("ec",e,t)}const Mh="components",Rc=Symbol.for("v-ndc");function Dc(e){return Be(e)?Ih(Mh,e,!1)||e:e||Rc}function Ih(e,t,n=!0,s=!1){const o=rt||ut;if(o){const a=o.type;{const i=fp(a,!1);if(i&&(i===t||i===pt(t)||i===oa(pt(t))))return a}const r=Ti(o[e]||a[e],t)||Ti(o.appContext[e],t);return!r&&s?a:r}}function Ti(e,t){return e&&(e[t]||e[pt(t)]||e[oa(pt(t))])}function le(e,t,n,s){let o;const a=n,r=be(e);if(r||Be(e)){const i=r&&Xn(e);let l=!1,c=!1;i&&(l=!jt(e),c=kn(e),e=la(e)),o=new Array(e.length);for(let d=0,u=e.length;d<u;d++)o[d]=t(l?c?ws(qt(e[d])):qt(e[d]):e[d],d,void 0,a)}else if(typeof e=="number"){o=new Array(e);for(let i=0;i<e;i++)o[i]=t(i+1,i,void 0,a)}else if(je(e))if(e[Symbol.iterator])o=Array.from(e,(i,l)=>t(i,l,void 0,a));else{const i=Object.keys(e);o=new Array(i.length);for(let l=0,c=i.length;l<c;l++){const d=i[l];o[l]=t(e[d],d,l,a)}}else o=[];return o}function vn(e,t,n={},s,o,a){if(rt.ce||rt.parent&&gs(rt.parent)&&rt.parent.ce){const c=n,d=Object.keys(c).length>0;return t!=="default"&&(c.name=t),y(),Y(J,null,[A("slot",c,s)],d?-2:64)}let r=e[t];r&&r._c&&(r._d=!1);const i=yn.length;y();let l;try{const c=r&&Lc(r(n)),d=n.key||a||c&&c.key;l=Y(J,{key:(d&&!Ut(d)?d:`_${t}`)+(!c&&s?"_fb":"")},c||(s?s():[]),c&&e._===1?64:-2)}catch(c){for(let d=yn.length;d>i;d--)ei();throw c}finally{r&&r._c&&(r._d=!0)}return l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),l}function Lc(e){return e.some(t=>no(t)?!(t.type===Sn||t.type===J&&!Lc(t.children)):!0)?e:null}const rr=e=>e?ou(e)?fa(e):rr(e.parent):null,Ks=et(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>rr(e.parent),$root:e=>rr(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Pc(e),$forceUpdate:e=>e.f||(e.f=()=>{Gr(e.update)}),$nextTick:e=>e.n||(e.n=ns.bind(e.proxy)),$watch:e=>vh.bind(e)}),Ma=(e,t)=>e!==Ae&&!e.__isScriptSetup&&Ie(e,t),jh={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:s,data:o,props:a,accessCache:r,type:i,appContext:l}=e;if(t[0]!=="$"){const h=r[t];if(h!==void 0)switch(h){case 1:return s[t];case 2:return o[t];case 4:return n[t];case 3:return a[t]}else{if(Ma(s,t))return r[t]=1,s[t];if(o!==Ae&&Ie(o,t))return r[t]=2,o[t];if(Ie(a,t))return r[t]=3,a[t];if(n!==Ae&&Ie(n,t))return r[t]=4,n[t];ir&&(r[t]=0)}}const c=Ks[t];let d,u;if(c)return t==="$attrs"&&ct(e.attrs,"get",""),c(e);if((d=i.__cssModules)&&(d=d[t]))return d;if(n!==Ae&&Ie(n,t))return r[t]=4,n[t];if(u=l.config.globalProperties,Ie(u,t))return u[t]},set({_:e},t,n){const{data:s,setupState:o,ctx:a}=e;return Ma(o,t)?(o[t]=n,!0):s!==Ae&&Ie(s,t)?(s[t]=n,!0):Ie(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(a[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:s,appContext:o,props:a,type:r}},i){let l;return!!(n[i]||e!==Ae&&i[0]!=="$"&&Ie(e,i)||Ma(t,i)||Ie(a,i)||Ie(s,i)||Ie(Ks,i)||Ie(o.config.globalProperties,i)||(l=r.__cssModules)&&l[i])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:Ie(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Po(e){return be(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}function $n(e,t){return!e||!t?e||t:be(e)&&be(t)?e.concat(t):et({},Po(e),Po(t))}let ir=!0;function Rh(e){const t=Pc(e),n=e.proxy,s=e.ctx;ir=!1,t.beforeCreate&&Oi(t.beforeCreate,e,"bc");const{data:o,computed:a,methods:r,watch:i,provide:l,inject:c,created:d,beforeMount:u,mounted:h,beforeUpdate:p,updated:g,activated:b,deactivated:w,beforeDestroy:v,beforeUnmount:x,destroyed:_,unmounted:E,render:R,renderTracked:H,renderTriggered:K,errorCaptured:V,serverPrefetch:D,expose:L,inheritAttrs:U,components:ke,directives:G,filters:re}=t;if(c&&Dh(c,s,null),r)for(const de in r){const W=r[de];we(W)&&(s[de]=W.bind(n))}if(o){const de=o.call(n,n);je(de)&&(e.data=Pe(de))}if(ir=!0,a)for(const de in a){const W=a[de],ce=we(W)?W.bind(n,n):we(W.get)?W.get.bind(n,n):rn,Se=!we(W)&&we(W.set)?W.set.bind(n):rn,tt=k({get:ce,set:Se});Object.defineProperty(s,de,{enumerable:!0,configurable:!0,get:()=>tt.value,set:X=>tt.value=X})}if(i)for(const de in i)Nc(i[de],s,n,de);if(l){const de=we(l)?l.call(n):l;Reflect.ownKeys(de).forEach(W=>{Oo(W,de[W])})}d&&Oi(d,e,"c");function Z(de,W){be(W)?W.forEach(ce=>de(ce.bind(n))):W&&de(W.bind(n))}if(Z(Sh,u),Z(Ss,h),Z(_h,p),Z(Eh,g),Z(xh,b),Z(kh,w),Z(Oh,V),Z(Th,H),Z(Ah,K),Z(da,x),Z(Jr,E),Z(Ch,D),be(L))if(L.length){const de=e.exposed||(e.exposed={});L.forEach(W=>{Object.defineProperty(de,W,{get:()=>n[W],set:ce=>n[W]=ce,enumerable:!0})})}else e.exposed||(e.exposed={});R&&e.render===rn&&(e.render=R),U!=null&&(e.inheritAttrs=U),ke&&(e.components=ke),G&&(e.directives=G),D&&Mc(e)}function Dh(e,t,n=rn){be(e)&&(e=lr(e));for(const s in e){const o=e[s];let a;je(o)?"default"in o?a=Vt(o.from||s,o.default,!0):a=Vt(o.from||s):a=Vt(o),ft(a)?Object.defineProperty(t,s,{enumerable:!0,configurable:!0,get:()=>a.value,set:r=>a.value=r}):t[s]=a}}function Oi(e,t,n){Kt(be(e)?e.map(s=>s.bind(t.proxy)):e.bind(t.proxy),t,n)}function Nc(e,t,n,s){let o=s.includes(".")?Oc(n,s):()=>n[s];if(Be(e)){const a=t[e];we(a)&&Ee(o,a)}else if(we(e))Ee(o,e.bind(n));else if(je(e))if(be(e))e.forEach(a=>Nc(a,t,n,s));else{const a=we(e.handler)?e.handler.bind(n):t[e.handler];we(a)&&Ee(o,a,e)}}function Pc(e){const t=e.type,{mixins:n,extends:s}=t,{mixins:o,optionsCache:a,config:{optionMergeStrategies:r}}=e.appContext,i=a.get(t);let l;return i?l=i:!o.length&&!n&&!s?l=t:(l={},o.length&&o.forEach(c=>Fo(l,c,r,!0)),Fo(l,t,r)),je(t)&&a.set(t,l),l}function Fo(e,t,n,s=!1){const{mixins:o,extends:a}=t;a&&Fo(e,a,n,!0),o&&o.forEach(r=>Fo(e,r,n,!0));for(const r in t)if(!(s&&r==="expose")){const i=Lh[r]||n&&n[r];e[r]=i?i(e[r],t[r]):t[r]}return e}const Lh={data:Mi,props:Ii,emits:Ii,methods:Ps,computed:Ps,beforeCreate:mt,created:mt,beforeMount:mt,mounted:mt,beforeUpdate:mt,updated:mt,beforeDestroy:mt,beforeUnmount:mt,destroyed:mt,unmounted:mt,activated:mt,deactivated:mt,errorCaptured:mt,serverPrefetch:mt,components:Ps,directives:Ps,watch:Ph,provide:Mi,inject:Nh};function Mi(e,t){return t?e?function(){return et(we(e)?e.call(this,this):e,we(t)?t.call(this,this):t)}:t:e}function Nh(e,t){return Ps(lr(e),lr(t))}function lr(e){if(be(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function mt(e,t){return e?[...new Set([].concat(e,t))]:t}function Ps(e,t){return e?et(Object.create(null),e,t):t}function Ii(e,t){return e?be(e)&&be(t)?[...new Set([...e,...t])]:et(Object.create(null),Po(e),Po(t??{})):t}function Ph(e,t){if(!e)return t;if(!t)return e;const n=et(Object.create(null),e);for(const s in t)n[s]=mt(e[s],t[s]);return n}function Fc(){return{app:null,config:{isNativeTag:Zl,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Fh=0;function Bh(e,t){return function(s,o=null){we(s)||(s=et({},s)),o!=null&&!je(o)&&(o=null);const a=Fc(),r=new WeakSet,i=[];let l=!1;const c=a.app={_uid:Fh++,_component:s,_props:o,_container:null,_context:a,_instance:null,version:gp,get config(){return a.config},set config(d){},use(d,...u){return r.has(d)||(d&&we(d.install)?(r.add(d),d.install(c,...u)):we(d)&&(r.add(d),d(c,...u))),c},mixin(d){return a.mixins.includes(d)||a.mixins.push(d),c},component(d,u){return u?(a.components[d]=u,c):a.components[d]},directive(d,u){return u?(a.directives[d]=u,c):a.directives[d]},mount(d,u,h){if(!l){const p=c._ceVNode||A(s,o);return p.appContext=a,h===!0?h="svg":h===!1&&(h=void 0),e(p,d,h),l=!0,c._container=d,d.__vue_app__=c,fa(p.component)}},onUnmount(d){i.push(d)},unmount(){l&&(Kt(i,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(d,u){return a.provides[d]=u,c},runWithContext(d){const u=bs;bs=c;try{return d()}finally{bs=u}}};return c}}let bs=null;function ss(e,t,n=Ae){const s=su(),o=pt(t),a=En(t),r=Bc(e,o),i=ih((l,c)=>{let d,u=Ae,h;return bh(()=>{const p=e[o];st(d,p)&&(d=p,c())}),{get(){return l(),n.get?n.get(d):d},set(p){const g=n.set?n.set(p):p;if(!st(g,d)&&!(u!==Ae&&st(p,u)))return;const b=s.vnode.props,w=!!(b&&(t in b||o in b||a in b)&&(`onUpdate:${t}`in b||`onUpdate:${o}`in b||`onUpdate:${a}`in b));w||(d=p,c()),s.emit(`update:${t}`,g),st(p,u)&&(st(p,g)&&!st(g,h)||w&&u!==Ae&&!st(g,d))&&c(),u=p,h=g}}});return i[Symbol.iterator]=()=>{let l=0;return{next(){return l<2?{value:l++?r||Ae:i,done:!1}:{done:!0}}}},i}const Bc=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${pt(t)}Modifiers`]||e[`${En(t)}Modifiers`];function Vh(e,t,...n){if(e.isUnmounted)return;const s=e.vnode.props||Ae;let o=n;const a=t.startsWith("update:"),r=a&&Bc(s,t.slice(7));r&&(r.trim&&(o=n.map(d=>Be(d)?d.trim():d)),r.number&&(o=n.map(aa)));let i,l=s[i=_a(t)]||s[i=_a(pt(t))];!l&&a&&(l=s[i=_a(En(t))]),l&&Kt(l,e,6,o);const c=s[i+"Once"];if(c){if(!e.emitted)e.emitted={};else if(e.emitted[i])return;e.emitted[i]=!0,Kt(c,e,6,o)}}const Hh=new WeakMap;function Vc(e,t,n=!1){const s=n?Hh:t.emitsCache,o=s.get(e);if(o!==void 0)return o;const a=e.emits;let r={},i=!1;if(!we(e)){const l=c=>{const d=Vc(c,t,!0);d&&(i=!0,et(r,d))};!n&&t.mixins.length&&t.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!a&&!i?(je(e)&&s.set(e,null),null):(be(a)?a.forEach(l=>r[l]=null):et(r,a),je(e)&&s.set(e,r),r)}function ha(e,t){return!e||!ea(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),Ie(e,t[0].toLowerCase()+t.slice(1))||Ie(e,En(t))||Ie(e,t))}function ji(e){const{type:t,vnode:n,proxy:s,withProxy:o,propsOptions:[a],slots:r,attrs:i,emit:l,render:c,renderCache:d,props:u,data:h,setupState:p,ctx:g,inheritAttrs:b}=e,w=Lo(e);let v,x;try{if(n.shapeFlag&4){const E=o||s,R=E;v=sn(c.call(R,E,d,u,p,h,g)),x=i}else{const E=t;v=sn(E.length>1?E(u,{attrs:i,slots:r,emit:l}):E(u,null)),x=t.props?i:zh(i)}}catch(E){yn.length=0,ca(E,e,1),v=A(Sn)}let _=v;if(x&&b!==!1){const E=Object.keys(x),{shapeFlag:R}=_;E.length&&R&7&&(a&&E.some(ta)&&(x=Uh(x,a)),_=xs(_,x,!1,!0))}return n.dirs&&(_=xs(_,null,!1,!0),_.dirs=_.dirs?_.dirs.concat(n.dirs):n.dirs),n.transition&&Xr(_,n.transition),v=_,Lo(w),v}const zh=e=>{let t;for(const n in e)(n==="class"||n==="style"||ea(n))&&((t||(t={}))[n]=e[n]);return t},Uh=(e,t)=>{const n={};for(const s in e)(!ta(s)||!(s.slice(9)in t))&&(n[s]=e[s]);return n};function qh(e,t,n){const{props:s,children:o,component:a}=e,{props:r,children:i,patchFlag:l}=t,c=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return s?Ri(s,r,c):!!r;if(l&8){const d=t.dynamicProps;for(let u=0;u<d.length;u++){const h=d[u];if(Hc(r,s,h)&&!ha(c,h))return!0}}}else return(o||i)&&(!i||!i.$stable)?!0:s===r?!1:s?r?Ri(s,r,c):!0:!!r;return!1}function Ri(e,t,n){const s=Object.keys(t);if(s.length!==Object.keys(e).length)return!0;for(let o=0;o<s.length;o++){const a=s[o];if(Hc(t,e,a)&&!ha(n,a))return!0}return!1}function Hc(e,t,n){const s=e[n],o=t[n];return n==="style"&&je(s)&&je(o)?!lo(s,o):s!==o}function Kh({vnode:e,parent:t,suspense:n},s){for(;t;){const o=t.subTree;if(o.suspense&&o.suspense.activeBranch===e&&(o.suspense.vnode.el=o.el=s,e=o),o===e)(e=t.vnode).el=s,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=s)}const zc={},Uc=()=>Object.create(zc),qc=e=>Object.getPrototypeOf(e)===zc;function Wh(e,t,n,s=!1){const o={},a=Uc();e.propsDefaults=Object.create(null),Kc(e,t,o,a);for(const r in e.propsOptions[0])r in o||(o[r]=void 0);n?e.props=s?o:kc(o):e.type.props?e.props=o:e.props=a,e.attrs=a}function Gh(e,t,n,s){const{props:o,attrs:a,vnode:{patchFlag:r}}=e,i=Me(o),[l]=e.propsOptions;let c=!1;if((s||r>0)&&!(r&16)){if(r&8){const d=e.vnode.dynamicProps;for(let u=0;u<d.length;u++){let h=d[u];if(ha(e.emitsOptions,h))continue;const p=t[h];if(l)if(Ie(a,h))p!==a[h]&&(a[h]=p,c=!0);else{const g=pt(h);o[g]=cr(l,i,g,p,e,!1)}else p!==a[h]&&(a[h]=p,c=!0)}}}else{Kc(e,t,o,a)&&(c=!0);let d;for(const u in i)(!t||!Ie(t,u)&&((d=En(u))===u||!Ie(t,d)))&&(l?n&&(n[u]!==void 0||n[d]!==void 0)&&(o[u]=cr(l,i,u,void 0,e,!0)):delete o[u]);if(a!==i)for(const u in a)(!t||!Ie(t,u))&&(delete a[u],c=!0)}c&&gn(e.attrs,"set","")}function Kc(e,t,n,s){const[o,a]=e.propsOptions;let r=!1,i;if(t)for(let l in t){if(Vs(l))continue;const c=t[l];let d;o&&Ie(o,d=pt(l))?!a||!a.includes(d)?n[d]=c:(i||(i={}))[d]=c:ha(e.emitsOptions,l)||(!(l in s)||c!==s[l])&&(s[l]=c,r=!0)}if(a){const l=Me(n),c=i||Ae;for(let d=0;d<a.length;d++){const u=a[d];n[u]=cr(o,l,u,c[u],e,!Ie(c,u))}}return r}function cr(e,t,n,s,o,a){const r=e[n];if(r!=null){const i=Ie(r,"default");if(i&&s===void 0){const l=r.default;if(r.type!==Function&&!r.skipFactory&&we(l)){const{propsDefaults:c}=o;if(n in c)s=c[n];else{const d=uo(o);s=c[n]=l.call(null,t),d()}}else s=l;o.ce&&o.ce._setProp(n,s)}r[0]&&(a&&!i?s=!1:r[1]&&(s===""||s===En(n))&&(s=!0))}return s}const Yh=new WeakMap;function Wc(e,t,n=!1){const s=n?Yh:t.propsCache,o=s.get(e);if(o)return o;const a=e.props,r={},i=[];let l=!1;if(!we(e)){const d=u=>{l=!0;const[h,p]=Wc(u,t,!0);et(r,h),p&&i.push(...p)};!n&&t.mixins.length&&t.mixins.forEach(d),e.extends&&d(e.extends),e.mixins&&e.mixins.forEach(d)}if(!a&&!l)return je(e)&&s.set(e,ps),ps;if(be(a))for(let d=0;d<a.length;d++){const u=pt(a[d]);Di(u)&&(r[u]=Ae)}else if(a)for(const d in a){const u=pt(d);if(Di(u)){const h=a[d],p=r[u]=be(h)||we(h)?{type:h}:et({},h),g=p.type;let b=!1,w=!0;if(be(g))for(let v=0;v<g.length;++v){const x=g[v],_=we(x)&&x.name;if(_==="Boolean"){b=!0;break}else _==="String"&&(w=!1)}else b=we(g)&&g.name==="Boolean";p[0]=b,p[1]=w,(b||Ie(p,"default"))&&i.push(u)}}const c=[r,i];return je(e)&&s.set(e,c),c}function Di(e){return e[0]!=="$"&&!Vs(e)}const Qr=e=>e==="_"||e==="_ctx"||e==="$stable",Zr=e=>be(e)?e.map(sn):[sn(e)],Xh=(e,t,n)=>{if(t._n)return t;const s=O((...o)=>Zr(t(...o)),n);return s._c=!1,s},Gc=(e,t,n)=>{const s=e._ctx;for(const o in e){if(Qr(o))continue;const a=e[o];if(we(a))t[o]=Xh(o,a,s);else if(a!=null){const r=Zr(a);t[o]=()=>r}}},Yc=(e,t)=>{const n=Zr(t);e.slots.default=()=>n},Xc=(e,t,n)=>{for(const s in t)(n||!Qr(s))&&(e[s]=t[s])},Jh=(e,t,n)=>{const s=e.slots=Uc();if(e.vnode.shapeFlag&32){const o=t._;o?(Xc(s,t,n),n&&sc(s,"_",o,!0)):Gc(t,s)}else t&&Yc(e,t)},Qh=(e,t,n)=>{const{vnode:s,slots:o}=e;let a=!0,r=Ae;if(s.shapeFlag&32){const i=t._;i?n&&i===1?a=!1:Xc(o,t,n):(a=!t.$stable,Gc(t,o)),r=t}else t&&(Yc(e,t),r={default:1});if(a)for(const i in o)!Qr(i)&&r[i]==null&&delete o[i]},yt=sp;function Zh(e){return ep(e)}function ep(e,t){const n=ra();n.__VUE__=!0;const{insert:s,remove:o,patchProp:a,createElement:r,createText:i,createComment:l,setText:c,setElementText:d,parentNode:u,nextSibling:h,setScopeId:p=rn,insertStaticContent:g}=e,b=(S,C,M,F=null,z=null,P=null,oe=void 0,ne=null,te=!!C.dynamicChildren)=>{if(S===C)return;S&&!Is(S,C)&&(F=B(S),X(S,z,P,!0),S=null),C.patchFlag===-2&&(te=!1,C.dynamicChildren=null);const{type:q,ref:fe,shapeFlag:ie}=C;switch(q){case pa:w(S,C,M,F);break;case Sn:v(S,C,M,F);break;case ja:S==null&&x(C,M,F,oe);break;case J:ke(S,C,M,F,z,P,oe,ne,te);break;default:ie&1?R(S,C,M,F,z,P,oe,ne,te):ie&6?G(S,C,M,F,z,P,oe,ne,te):(ie&64||ie&128)&&q.process(S,C,M,F,z,P,oe,ne,te,he)}fe!=null&&z?qs(fe,S&&S.ref,P,C||S,!C):fe==null&&S&&S.ref!=null&&qs(S.ref,null,P,S,!0)},w=(S,C,M,F)=>{if(S==null)s(C.el=i(C.children),M,F);else{const z=C.el=S.el;C.children!==S.children&&c(z,C.children)}},v=(S,C,M,F)=>{S==null?s(C.el=l(C.children||""),M,F):C.el=S.el},x=(S,C,M,F)=>{[S.el,S.anchor]=g(S.children,C,M,F,S.el,S.anchor)},_=({el:S,anchor:C},M,F)=>{let z;for(;S&&S!==C;)z=h(S),s(S,M,F),S=z;s(C,M,F)},E=({el:S,anchor:C})=>{let M;for(;S&&S!==C;)M=h(S),o(S),S=M;o(C)},R=(S,C,M,F,z,P,oe,ne,te)=>{if(C.type==="svg"?oe="svg":C.type==="math"&&(oe="mathml"),S==null)H(C,M,F,z,P,oe,ne,te);else{const q=S.el&&S.el._isVueCE?S.el:null;try{q&&q._beginPatch(),D(S,C,z,P,oe,ne,te)}finally{q&&q._endPatch()}}},H=(S,C,M,F,z,P,oe,ne)=>{let te,q;const{props:fe,shapeFlag:ie,transition:pe,dirs:ve}=S;if(te=S.el=r(S.type,P,fe&&fe.is,fe),ie&8?d(te,S.children):ie&16&&V(S.children,te,null,F,z,Ia(S,P),oe,ne),ve&&Vn(S,null,F,"created"),K(te,S,S.scopeId,oe,F),fe){for(const De in fe)De!=="value"&&!Vs(De)&&a(te,De,null,fe[De],P,F);"value"in fe&&a(te,"value",null,fe.value,P),(q=fe.onVnodeBeforeMount)&&en(q,F,S)}ve&&Vn(S,null,F,"beforeMount");const _e=tp(z,pe);_e&&pe.beforeEnter(te),s(te,C,M),((q=fe&&fe.onVnodeMounted)||_e||ve)&&yt(()=>{try{q&&en(q,F,S),_e&&pe.enter(te),ve&&Vn(S,null,F,"mounted")}finally{}},z)},K=(S,C,M,F,z)=>{if(M&&p(S,M),F)for(let P=0;P<F.length;P++)p(S,F[P]);if(z){let P=z.subTree;if(C===P||eu(P.type)&&(P.ssContent===C||P.ssFallback===C)){const oe=z.vnode;K(S,oe,oe.scopeId,oe.slotScopeIds,z.parent)}}},V=(S,C,M,F,z,P,oe,ne,te=0)=>{for(let q=te;q<S.length;q++){const fe=S[q]=ne?mn(S[q]):sn(S[q]);b(null,fe,C,M,F,z,P,oe,ne)}},D=(S,C,M,F,z,P,oe)=>{const ne=C.el=S.el;let{patchFlag:te,dynamicChildren:q,dirs:fe}=C;te|=S.patchFlag&16;const ie=S.props||Ae,pe=C.props||Ae;let ve;if(M&&Hn(M,!1),(ve=pe.onVnodeBeforeUpdate)&&en(ve,M,C,S),fe&&Vn(C,S,M,"beforeUpdate"),M&&Hn(M,!0),q&&(!S.dynamicChildren||S.dynamicChildren.length!==q.length)&&(te=0,oe=!1,q=null),(ie.innerHTML&&pe.innerHTML==null||ie.textContent&&pe.textContent==null)&&d(ne,""),q?L(S.dynamicChildren,q,ne,M,F,Ia(C,z),P):oe||W(S,C,ne,null,M,F,Ia(C,z),P,!1),te>0){if(te&16)U(ne,ie,pe,M,z);else if(te&2&&ie.class!==pe.class&&a(ne,"class",null,pe.class,z),te&4&&a(ne,"style",ie.style,pe.style,z),te&8){const _e=C.dynamicProps;for(let De=0;De<_e.length;De++){const Re=_e[De],ze=ie[Re],nt=pe[Re];(nt!==ze||Re==="value")&&a(ne,Re,ze,nt,z,M)}}te&1&&S.children!==C.children&&d(ne,C.children)}else!oe&&q==null&&U(ne,ie,pe,M,z);((ve=pe.onVnodeUpdated)||fe)&&yt(()=>{ve&&en(ve,M,C,S),fe&&Vn(C,S,M,"updated")},F)},L=(S,C,M,F,z,P,oe)=>{for(let ne=0;ne<C.length;ne++){const te=S[ne],q=C[ne],fe=te.el&&(te.type===J||!Is(te,q)||te.shapeFlag&198)?u(te.el):M;b(te,q,fe,null,F,z,P,oe,!0)}},U=(S,C,M,F,z)=>{if(C!==M){if(C!==Ae)for(const P in C)!Vs(P)&&!(P in M)&&a(S,P,C[P],null,z,F);for(const P in M){if(Vs(P))continue;const oe=M[P],ne=C[P];oe!==ne&&P!=="value"&&a(S,P,ne,oe,z,F)}"value"in M&&a(S,"value",C.value,M.value,z)}},ke=(S,C,M,F,z,P,oe,ne,te)=>{const q=C.el=S?S.el:i(""),fe=C.anchor=S?S.anchor:i("");let{patchFlag:ie,dynamicChildren:pe,slotScopeIds:ve}=C;ve&&(ne=ne?ne.concat(ve):ve),S==null?(s(q,M,F),s(fe,M,F),V(C.children||[],M,fe,z,P,oe,ne,te)):ie>0&&ie&64&&pe&&S.dynamicChildren&&S.dynamicChildren.length===pe.length?(L(S.dynamicChildren,pe,M,z,P,oe,ne),(C.key!=null||z&&C===z.subTree)&&Jc(S,C,!0)):W(S,C,M,fe,z,P,oe,ne,te)},G=(S,C,M,F,z,P,oe,ne,te)=>{C.slotScopeIds=ne,S==null?C.shapeFlag&512?z.ctx.activate(C,M,F,oe,te):re(C,M,F,z,P,oe,te):j(S,C,te)},re=(S,C,M,F,z,P,oe)=>{const ne=S.component=cp(S,F,z);if(Ic(S)&&(ne.ctx.renderer=he),up(ne,!1,oe),ne.asyncDep){if(z&&z.registerDep(ne,Z,oe),!S.el){const te=ne.subTree=A(Sn);v(null,te,C,M),S.placeholder=te.el}}else Z(ne,S,C,M,z,P,oe)},j=(S,C,M)=>{const F=C.component=S.component;if(qh(S,C,M))if(F.asyncDep&&!F.asyncResolved){de(F,C,M);return}else F.next=C,F.update();else C.el=S.el,F.vnode=C},Z=(S,C,M,F,z,P,oe)=>{const ne=()=>{if(S.isMounted){let{next:ie,bu:pe,u:ve,parent:_e,vnode:De}=S;{const Qt=Qc(S);if(Qt){ie&&(ie.el=De.el,de(S,ie,oe)),Qt.asyncDep.then(()=>{yt(()=>{S.isUnmounted||q()},z)});return}}let Re=ie,ze;Hn(S,!1),ie?(ie.el=De.el,de(S,ie,oe)):ie=De,pe&&To(pe),(ze=ie.props&&ie.props.onVnodeBeforeUpdate)&&en(ze,_e,ie,De),Hn(S,!0);const nt=ji(S),Jt=S.subTree;S.subTree=nt,b(Jt,nt,u(Jt.el),B(Jt),S,z,P),ie.el=nt.el,Re===null&&Kh(S,nt.el),ve&&yt(ve,z),(ze=ie.props&&ie.props.onVnodeUpdated)&&yt(()=>en(ze,_e,ie,De),z)}else{let ie;const{el:pe,props:ve}=C,{bm:_e,m:De,parent:Re,root:ze,type:nt}=S,Jt=gs(C);Hn(S,!1),_e&&To(_e),!Jt&&(ie=ve&&ve.onVnodeBeforeMount)&&en(ie,Re,C),Hn(S,!0);{ze.ce&&ze.ce._hasShadowRoot()&&ze.ce._injectChildStyle(nt,S.parent?S.parent.type:void 0);const Qt=S.subTree=ji(S);b(null,Qt,M,F,S,z,P),C.el=Qt.el}if(De&&yt(De,z),!Jt&&(ie=ve&&ve.onVnodeMounted)){const Qt=C;yt(()=>en(ie,Re,Qt),z)}(C.shapeFlag&256||Re&&gs(Re.vnode)&&Re.vnode.shapeFlag&256)&&S.a&&yt(S.a,z),S.isMounted=!0,C=M=F=null}};S.scope.on();const te=S.effect=new lc(ne);S.scope.off();const q=S.update=te.run.bind(te),fe=S.job=te.runIfDirty.bind(te);fe.i=S,fe.id=S.uid,te.scheduler=()=>Gr(fe),Hn(S,!0),q()},de=(S,C,M)=>{C.component=S;const F=S.vnode.props;S.vnode=C,S.next=null,Gh(S,C.props,F,M),Qh(S,C.children,M),wn(),Ei(S),xn()},W=(S,C,M,F,z,P,oe,ne,te=!1)=>{const q=S&&S.children,fe=S?S.shapeFlag:0,ie=C.children,{patchFlag:pe,shapeFlag:ve}=C;if(pe>0){if(pe&128){Se(q,ie,M,F,z,P,oe,ne,te);return}else if(pe&256){ce(q,ie,M,F,z,P,oe,ne,te);return}}ve&8?(fe&16&&lt(q,z,P),ie!==q&&d(M,ie)):fe&16?ve&16?Se(q,ie,M,F,z,P,oe,ne,te):lt(q,z,P,!0):(fe&8&&d(M,""),ve&16&&V(ie,M,F,z,P,oe,ne,te))},ce=(S,C,M,F,z,P,oe,ne,te)=>{S=S||ps,C=C||ps;const q=S.length,fe=C.length,ie=Math.min(q,fe);let pe;for(pe=0;pe<ie;pe++){const ve=C[pe]=te?mn(C[pe]):sn(C[pe]);b(S[pe],ve,M,null,z,P,oe,ne,te)}q>fe?lt(S,z,P,!0,!1,ie):V(C,M,F,z,P,oe,ne,te,ie)},Se=(S,C,M,F,z,P,oe,ne,te)=>{let q=0;const fe=C.length;let ie=S.length-1,pe=fe-1;for(;q<=ie&&q<=pe;){const ve=S[q],_e=C[q]=te?mn(C[q]):sn(C[q]);if(Is(ve,_e))b(ve,_e,M,null,z,P,oe,ne,te);else break;q++}for(;q<=ie&&q<=pe;){const ve=S[ie],_e=C[pe]=te?mn(C[pe]):sn(C[pe]);if(Is(ve,_e))b(ve,_e,M,null,z,P,oe,ne,te);else break;ie--,pe--}if(q>ie){if(q<=pe){const ve=pe+1,_e=ve<fe?C[ve].el:F;for(;q<=pe;)b(null,C[q]=te?mn(C[q]):sn(C[q]),M,_e,z,P,oe,ne,te),q++}}else if(q>pe)for(;q<=ie;)X(S[q],z,P,!0),q++;else{const ve=q,_e=q,De=new Map;for(q=_e;q<=pe;q++){const $t=C[q]=te?mn(C[q]):sn(C[q]);$t.key!=null&&De.set($t.key,q)}let Re,ze=0;const nt=pe-_e+1;let Jt=!1,Qt=0;const Os=new Array(nt);for(q=0;q<nt;q++)Os[q]=0;for(q=ve;q<=ie;q++){const $t=S[q];if(ze>=nt){X($t,z,P,!0);continue}let Zt;if($t.key!=null)Zt=De.get($t.key);else for(Re=_e;Re<=pe;Re++)if(Os[Re-_e]===0&&Is($t,C[Re])){Zt=Re;break}Zt===void 0?X($t,z,P,!0):(Os[Zt-_e]=q+1,Zt>=Qt?Qt=Zt:Jt=!0,b($t,C[Zt],M,null,z,P,oe,ne,te),ze++)}const yi=Jt?np(Os):ps;for(Re=yi.length-1,q=nt-1;q>=0;q--){const $t=_e+q,Zt=C[$t],wi=C[$t+1],xi=$t+1<fe?wi.el||Zc(wi):F;Os[q]===0?b(null,Zt,M,xi,z,P,oe,ne,te):Jt&&(Re<0||q!==yi[Re]?tt(Zt,M,xi,2):Re--)}}},tt=(S,C,M,F,z=null)=>{const{el:P,type:oe,transition:ne,children:te,shapeFlag:q}=S;if(q&6){tt(S.component.subTree,C,M,F);return}if(q&128){S.suspense.move(C,M,F);return}if(q&64){oe.move(S,C,M,he);return}if(oe===J){s(P,C,M);for(let ie=0;ie<te.length;ie++)tt(te[ie],C,M,F);s(S.anchor,C,M);return}if(oe===ja){_(S,C,M);return}if(F!==2&&q&1&&ne)if(F===0)ne.persisted&&!P[Oa]?s(P,C,M):(ne.beforeEnter(P),s(P,C,M),yt(()=>ne.enter(P),z));else{const{leave:ie,delayLeave:pe,afterLeave:ve}=ne,_e=()=>{S.ctx.isUnmounted?o(P):s(P,C,M)},De=()=>{const Re=P._isLeaving||!!P[Oa];P._isLeaving&&P[Oa](!0),ne.persisted&&!Re?_e():ie(P,()=>{_e(),ve&&ve()})};pe?pe(P,_e,De):De()}else s(P,C,M)},X=(S,C,M,F=!1,z=!1)=>{const{type:P,props:oe,ref:ne,children:te,dynamicChildren:q,shapeFlag:fe,patchFlag:ie,dirs:pe,cacheIndex:ve,memo:_e}=S;if(ie===-2&&(z=!1),ne!=null&&(wn(),qs(ne,null,M,S,!0),xn()),ve!=null&&(C.renderCache[ve]=void 0),fe&256){C.ctx.deactivate(S);return}const De=fe&1&&pe,Re=!gs(S);let ze;if(Re&&(ze=oe&&oe.onVnodeBeforeUnmount)&&en(ze,C,S),fe&6)Ue(S.component,M,F);else{if(fe&128){S.suspense.unmount(M,F);return}De&&Vn(S,null,C,"beforeUnmount"),fe&64?S.type.remove(S,C,M,he,F):q&&!q.hasOnce&&(P!==J||ie>0&&ie&64)?lt(q,C,M,!1,!0):(P===J&&ie&384||!z&&fe&16)&&lt(te,C,M),F&&me(S)}const nt=_e!=null&&ve==null;(Re&&(ze=oe&&oe.onVnodeUnmounted)||De||nt)&&yt(()=>{ze&&en(ze,C,S),De&&Vn(S,null,C,"unmounted"),nt&&(S.el=null)},M)},me=S=>{const{type:C,el:M,anchor:F,transition:z}=S;if(C===J){Te(M,F);return}if(C===ja){E(S);return}const P=()=>{o(M),z&&!z.persisted&&z.afterLeave&&z.afterLeave()};if(S.shapeFlag&1&&z&&!z.persisted){const{leave:oe,delayLeave:ne}=z,te=()=>oe(M,P);ne?ne(S.el,P,te):te()}else P()},Te=(S,C)=>{let M;for(;S!==C;)M=h(S),o(S),S=M;o(C)},Ue=(S,C,M)=>{const{bum:F,scope:z,job:P,subTree:oe,um:ne,m:te,a:q}=S;Li(te),Li(q),F&&To(F),z.stop(),P&&(P.flags|=8,X(oe,S,C,M)),ne&&yt(ne,C),yt(()=>{S.isUnmounted=!0},C)},lt=(S,C,M,F=!1,z=!1,P=0)=>{for(let oe=P;oe<S.length;oe++)X(S[oe],C,M,F,z)},B=S=>{if(S.shapeFlag&6)return B(S.component.subTree);if(S.shapeFlag&128)return S.suspense.next();const C=h(S.anchor||S.el),M=C&&C[yh];return M?h(M):C};let ue=!1;const ae=(S,C,M)=>{let F;S==null?C._vnode&&(X(C._vnode,null,null,!0),F=C._vnode.component):b(C._vnode||null,S,C,null,null,null,M),C._vnode=S,ue||(ue=!0,Ei(F),Cc(),ue=!1)},he={p:b,um:X,m:tt,r:me,mt:re,mc:V,pc:W,pbc:L,n:B,o:e};return{render:ae,hydrate:void 0,createApp:Bh(ae)}}function Ia({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Hn({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function tp(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Jc(e,t,n=!1){const s=e.children,o=t.children;if(be(s)&&be(o))for(let a=0;a<s.length;a++){const r=s[a];let i=o[a];i.shapeFlag&1&&!i.dynamicChildren&&((i.patchFlag<=0||i.patchFlag===32)&&(i=o[a]=mn(o[a]),i.el=r.el),!n&&i.patchFlag!==-2&&Jc(r,i)),i.type===pa&&(i.patchFlag===-1&&(i=o[a]=mn(i)),i.el=r.el),i.type===Sn&&!i.el&&(i.el=r.el)}}function np(e){const t=e.slice(),n=[0];let s,o,a,r,i;const l=e.length;for(s=0;s<l;s++){const c=e[s];if(c!==0){if(o=n[n.length-1],e[o]<c){t[s]=o,n.push(s);continue}for(a=0,r=n.length-1;a<r;)i=a+r>>1,e[n[i]]<c?a=i+1:r=i;c<e[n[a]]&&(a>0&&(t[s]=n[a-1]),n[a]=s)}}for(a=n.length,r=n[a-1];a-- >0;)n[a]=r,r=t[r];return n}function Qc(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Qc(t)}function Li(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Zc(e){if(e.placeholder)return e.placeholder;const t=e.component;return t?Zc(t.subTree):null}const eu=e=>e.__isSuspense;function sp(e,t){t&&t.pendingBranch?be(e)?t.effects.push(...e):t.effects.push(e):fh(e)}const J=Symbol.for("v-fgt"),pa=Symbol.for("v-txt"),Sn=Symbol.for("v-cmt"),ja=Symbol.for("v-stc"),yn=[];let Et=null;function y(e=!1){yn.push(Et=e?null:[])}function ei(){yn.pop(),Et=yn[yn.length-1]||null}let to=1;function Bo(e,t=!1){to+=e,e<0&&Et&&t&&(Et.hasOnce=!0)}function tu(e){return e.dynamicChildren=to>0?Et||ps:null,ei(),to>0&&Et&&Et.push(e),e}function $(e,t,n,s,o,a){return tu(m(e,t,n,s,o,a,!0))}function Y(e,t,n,s,o){return tu(A(e,t,n,s,o,!0))}function no(e){return e?e.__v_isVNode===!0:!1}function Is(e,t){return e.type===t.type&&e.key===t.key}const nu=({key:e})=>e??null,Mo=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?Be(e)||ft(e)||we(e)?{i:rt,r:e,k:t,f:!!n}:e:null);function m(e,t=null,n=null,s=0,o=null,a=e===J?0:1,r=!1,i=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&nu(t),ref:t&&Mo(t),scopeId:Tc,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:s,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:rt};return i?(Vo(l,n),a&128&&e.normalize(l)):n&&(l.shapeFlag|=Be(n)?8:16),to>0&&!r&&Et&&(l.patchFlag>0||a&6)&&l.patchFlag!==32&&Et.push(l),l}const A=op;function op(e,t=null,n=null,s=0,o=null,a=!1){if((!e||e===Rc)&&(e=Sn),no(e)){const i=xs(e,t,!0);return n&&Vo(i,n),to>0&&!a&&Et&&(i.shapeFlag&6?Et[Et.indexOf(e)]=i:Et.push(i)),i.patchFlag=-2,i}if(mp(e)&&(e=e.__vccOpts),t){t=ap(t);let{class:i,style:l}=t;i&&!Be(i)&&(t.class=ee(i)),je(l)&&(Wr(l)&&!be(l)&&(l=et({},l)),t.style=At(l))}const r=Be(e)?1:eu(e)?128:wh(e)?64:je(e)?4:we(e)?2:0;return m(e,t,n,s,o,r,a,!0)}function ap(e){return e?Wr(e)||qc(e)?et({},e):e:null}function xs(e,t,n=!1,s=!1){const{props:o,ref:a,patchFlag:r,children:i,transition:l}=e,c=t?rp(o||{},t):o,d={__v_isVNode:!0,__v_skip:!0,type:e.type,props:c,key:c&&nu(c),ref:t&&t.ref?n&&a?be(a)?a.concat(Mo(t)):[a,Mo(t)]:Mo(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:i,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==J?r===-1?16:r|16:r,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&xs(e.ssContent),ssFallback:e.ssFallback&&xs(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return l&&s&&Xr(d,l.clone(d)),d}function I(e=" ",t=0){return A(pa,null,e,t)}function se(e="",t=!1){return t?(y(),Y(Sn,null,e)):A(Sn,null,e)}function sn(e){return e==null||typeof e=="boolean"?A(Sn):be(e)?A(J,null,e.slice()):no(e)?mn(e):A(pa,null,String(e))}function mn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:xs(e)}function Vo(e,t){let n=0;const{shapeFlag:s}=e;if(t==null)t=null;else if(be(t))n=16;else if(typeof t=="object")if(s&65){const o=t.default;o&&(o._c&&(o._d=!1),Vo(e,o()),o._c&&(o._d=!0));return}else{n=32;const o=t._;!o&&!qc(t)?t._ctx=rt:o===3&&rt&&(rt.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(we(t)){if(s&65){Vo(e,{default:t});return}t={default:t,_ctx:rt},n=32}else t=String(t),s&64?(n=16,t=[I(t)]):n=8;e.children=t,e.shapeFlag|=n}function rp(...e){const t={};for(let n=0;n<e.length;n++){const s=e[n];for(const o in s)if(o==="class")t.class!==s.class&&(t.class=ee([t.class,s.class]));else if(o==="style")t.style=At([t.style,s.style]);else if(ea(o)){const a=t[o],r=s[o];r&&a!==r&&!(be(a)&&a.includes(r))?t[o]=a?[].concat(a,r):r:r==null&&a==null&&!ta(o)&&(t[o]=r)}else o!==""&&(t[o]=s[o])}return t}function en(e,t,n,s=null){Kt(e,t,7,[n,s])}const ip=Fc();let lp=0;function cp(e,t,n){const s=e.type,o=(t?t.appContext:e.appContext)||ip,a={uid:lp++,vnode:e,type:s,parent:t,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Pd(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(o.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Wc(s,o),emitsOptions:Vc(s,o),emit:null,emitted:null,propsDefaults:Ae,inheritAttrs:s.inheritAttrs,ctx:Ae,data:Ae,props:Ae,attrs:Ae,slots:Ae,refs:Ae,setupState:Ae,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=t?t.root:a,a.emit=Vh.bind(null,a),e.ce&&e.ce(a),a}let ut=null;const su=()=>ut||rt;let Ho,ur;{const e=ra(),t=(n,s)=>{let o;return(o=e[n])||(o=e[n]=[]),o.push(s),a=>{o.length>1?o.forEach(r=>r(a)):o[0](a)}};Ho=t("__VUE_INSTANCE_SETTERS__",n=>ut=n),ur=t("__VUE_SSR_SETTERS__",n=>so=n)}const uo=e=>{const t=ut;return Ho(e),e.scope.on(),()=>{e.scope.off(),Ho(t)}},Ni=()=>{ut&&ut.scope.off(),Ho(null)};function ou(e){return e.vnode.shapeFlag&4}let so=!1;function up(e,t=!1,n=!1){t&&ur(t);const{props:s,children:o}=e.vnode,a=ou(e);Wh(e,s,a,t),Jh(e,o,n||t);const r=a?dp(e,t):void 0;return t&&ur(!1),r}function dp(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,jh);const{setup:s}=n;if(s){wn();const o=e.setupContext=s.length>1?pp(e):null,a=uo(e),r=co(s,e,0,[e.props,o]),i=ec(r);if(xn(),a(),(i||e.sp)&&!gs(e)&&Mc(e),i){if(r.then(Ni,Ni),t)return r.then(l=>{Pi(e,l)}).catch(l=>{ca(l,e,0)});e.asyncDep=r}else Pi(e,r)}else au(e)}function Pi(e,t,n){we(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:je(t)&&(e.setupState=Sc(t)),au(e)}function au(e,t,n){const s=e.type;e.render||(e.render=s.render||rn);{const o=uo(e);wn();try{Rh(e)}finally{xn(),o()}}}const hp={get(e,t){return ct(e,"get",""),e[t]}};function pp(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,hp),slots:e.slots,emit:e.emit,expose:t}}function fa(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Sc(sh(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Ks)return Ks[n](e)},has(t,n){return n in t||n in Ks}})):e.proxy}function fp(e,t=!0){return we(e)?e.displayName||e.name:e.name||t&&e.__name}function mp(e){return we(e)&&"__vccOpts"in e}const k=(e,t)=>ch(e,t,so);function ru(e,t,n){try{Bo(-1);const s=arguments.length;return s===2?je(t)&&!be(t)?no(t)?A(e,null,[t]):A(e,t):A(e,null,t):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&no(n)&&(n=[n]),A(e,t,n))}finally{Bo(1)}}const gp="3.5.40";/**
* @vue/runtime-dom v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let dr;const Fi=typeof window<"u"&&window.trustedTypes;if(Fi)try{dr=Fi.createPolicy("vue",{createHTML:e=>e})}catch{}const iu=dr?e=>dr.createHTML(e):e=>e,bp="http://www.w3.org/2000/svg",vp="http://www.w3.org/1998/Math/MathML",fn=typeof document<"u"?document:null,Bi=fn&&fn.createElement("template"),yp={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,s)=>{const o=t==="svg"?fn.createElementNS(bp,e):t==="mathml"?fn.createElementNS(vp,e):n?fn.createElement(e,{is:n}):fn.createElement(e);return e==="select"&&s&&s.multiple!=null&&o.setAttribute("multiple",s.multiple),o},createText:e=>fn.createTextNode(e),createComment:e=>fn.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>fn.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,s,o,a){const r=n?n.previousSibling:t.lastChild;if(o&&(o===a||o.nextSibling))for(;t.insertBefore(o.cloneNode(!0),n),!(o===a||!(o=o.nextSibling)););else{Bi.innerHTML=iu(s==="svg"?`<svg>${e}</svg>`:s==="mathml"?`<math>${e}</math>`:e);const i=Bi.content;if(s==="svg"||s==="mathml"){const l=i.firstChild;for(;l.firstChild;)i.appendChild(l.firstChild);i.removeChild(l)}t.insertBefore(i,n)}return[r?r.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},wp=Symbol("_vtc");function xp(e,t,n){const s=e[wp];s&&(t=(t?[t,...s]:[...s]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Vi=Symbol("_vod"),kp=Symbol("_vsh"),$p=Symbol(""),Sp=/(?:^|;)\s*display\s*:/;function _p(e,t,n){const s=e.style,o=Be(n);let a=!1;if(n&&!o){if(t)if(Be(t))for(const r of t.split(";")){const i=r.slice(0,r.indexOf(":")).trim();n[i]==null&&Fs(s,i,"")}else for(const r in t)n[r]==null&&Fs(s,r,"");for(const r in n){r==="display"&&(a=!0);const i=n[r];i!=null?Cp(e,r,!Be(t)&&t?t[r]:void 0,i)||Fs(s,r,i):Fs(s,r,"")}}else if(o){if(t!==n){const r=s[$p];r&&(n+=";"+r),s.cssText=n,a=Sp.test(n)}}else t&&e.removeAttribute("style");Vi in e&&(e[Vi]=a?s.display:"",e[kp]&&(s.display="none"))}const Hi=/\s*!important$/;function Fs(e,t,n){if(be(n))n.forEach(s=>Fs(e,t,s));else if(n==null&&(n=""),t.startsWith("--"))e.setProperty(t,n);else{const s=Ep(e,t);Hi.test(n)?e.setProperty(En(s),n.replace(Hi,""),"important"):e[s]=n}}const zi=["Webkit","Moz","ms"],Ra={};function Ep(e,t){const n=Ra[t];if(n)return n;let s=pt(t);if(s!=="filter"&&s in e)return Ra[t]=s;s=oa(s);for(let o=0;o<zi.length;o++){const a=zi[o]+s;if(a in e)return Ra[t]=a}return t}function Cp(e,t,n,s){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Be(s)&&n===s}const Ui="http://www.w3.org/1999/xlink";function qi(e,t,n,s,o,a=Dd(t)){s&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Ui,t.slice(6,t.length)):e.setAttributeNS(Ui,t,n):n==null||a&&!oc(n)?e.removeAttribute(t):e.setAttribute(t,a?"":Ut(n)?String(n):n)}function Ki(e,t,n,s,o){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?iu(n):n);return}const a=e.tagName;if(t==="value"&&a!=="PROGRESS"&&!a.includes("-")){const i=a==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(i!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(t),e._value=n;return}let r=!1;if(n===""||n==null){const i=typeof e[t];i==="boolean"?n=oc(n):n==null&&i==="string"?(n="",r=!0):i==="number"&&(n=0,r=!0)}try{e[t]=n}catch{}r&&e.removeAttribute(o||t)}function Un(e,t,n,s){e.addEventListener(t,n,s)}function Ap(e,t,n,s){e.removeEventListener(t,n,s)}const Wi=Symbol("_vei");function Tp(e,t,n,s,o=null){const a=e[Wi]||(e[Wi]={}),r=a[t];if(s&&r)r.value=s;else{const[i,l]=Ip(t);if(s){const c=a[t]=Dp(s,o);Un(e,i,c,l)}else r&&(Ap(e,i,r,l),a[t]=void 0)}}const Op=/(Once|Passive|Capture)$/,Mp=/^on:?(?:Once|Passive|Capture)$/;function Ip(e){let t,n;for(;(n=e.match(Op))&&!Mp.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):En(e.slice(2)),t]}let Da=0;const jp=Promise.resolve(),Rp=()=>Da||(jp.then(()=>Da=0),Da=Date.now());function Dp(e,t){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const o=n.value;if(be(o)){const a=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{a.call(s),s._stopped=!0};const r=o.slice(),i=[s];for(let l=0;l<r.length&&!s._stopped;l++){const c=r[l];c&&Kt(c,t,5,i)}}else Kt(o,t,5,[s])};return n.value=e,n.attached=Rp(),n}const Gi=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Lp=(e,t,n,s,o,a)=>{const r=o==="svg";t==="class"?xp(e,s,r):t==="style"?_p(e,n,s):ea(t)?ta(t)||Tp(e,t,n,s,a):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Np(e,t,s,r))?(Ki(e,t,s),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&qi(e,t,s,r,a,t!=="value")):e._isVueCE&&(Pp(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!Be(s)))?Ki(e,pt(t),s,a,t):(t==="true-value"?e._trueValue=s:t==="false-value"&&(e._falseValue=s),qi(e,t,s,r))};function Np(e,t,n,s){if(s)return!!(t==="innerHTML"||t==="textContent"||t in e&&Gi(t)&&we(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const o=e.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return Gi(t)&&Be(n)?!1:t in e}function Pp(e,t){const n=e._def.props;if(!n)return!1;const s=pt(t);return Array.isArray(n)?n.some(o=>pt(o)===s):Object.keys(n).some(o=>pt(o)===s)}const zo=e=>{const t=e.props["onUpdate:modelValue"]||!1;return be(t)?n=>To(t,n):t};function Fp(e){e.target.composing=!0}function Yi(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const vs=Symbol("_assign");function Xi(e,t,n){return t&&(e=e.trim()),n&&(e=aa(e)),e}const Uo={created(e,{modifiers:{lazy:t,trim:n,number:s}},o){e[vs]=zo(o);const a=s||o.props&&o.props.type==="number";Un(e,t?"change":"input",r=>{r.target.composing||e[vs](Xi(e.value,n,a))}),(n||a)&&Un(e,"change",()=>{e.value=Xi(e.value,n,a)}),t||(Un(e,"compositionstart",Fp),Un(e,"compositionend",Yi),Un(e,"change",Yi))},mounted(e,{value:t}){e.value=t??""},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:s,trim:o,number:a}},r){if(e[vs]=zo(r),e.composing)return;const i=(a||e.type==="number")&&!/^0\d/.test(e.value)?aa(e.value):e.value,l=t??"";if(i===l)return;const c=e.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===e&&e.type!=="range"&&(s&&t===n||o&&e.value.trim()===l)||(e.value=l)}},Bp={deep:!0,created(e,{value:t,modifiers:{number:n}},s){e._modelValue=t,Un(e,"change",()=>{const o=Array.prototype.filter.call(e.options,a=>a.selected).map(a=>n?aa(qo(a)):qo(a));e[vs](e.multiple?na(e._modelValue)?new Set(o):o:o[0]),e._assigning=!0,ns(()=>{e._assigning=!1})}),e[vs]=zo(s)},mounted(e,{value:t}){Ji(e,t)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[vs]=zo(n)},updated(e,{value:t}){e._assigning||Ji(e,t)}};function Ji(e,t){const n=e.multiple,s=be(t);if(!(n&&!s&&!na(t))){for(let o=0,a=e.options.length;o<a;o++){const r=e.options[o],i=qo(r);if(n)if(s){const l=typeof i;l==="string"||l==="number"?r.selected=t.some(c=>String(c)===String(i)):r.selected=Nd(t,i)>-1}else r.selected=t.has(i);else if(lo(qo(r),t)){e.selectedIndex!==o&&(e.selectedIndex=o);return}}!n&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function qo(e){return"_value"in e?e._value:e.value}const Vp=["ctrl","shift","alt","meta"],Hp={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>Vp.some(n=>e[`${n}Key`]&&!t.includes(n))},Nt=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),s=t.join(".");return n[s]||(n[s]=(o,...a)=>{for(let r=0;r<t.length;r++){const i=Hp[t[r]];if(i&&i(o,t))return}return e(o,...a)})},zp={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},St=(e,t)=>{const n=e._withKeys||(e._withKeys={}),s=t.join(".");return n[s]||(n[s]=o=>{if(!("key"in o))return;const a=En(o.key);if(t.some(r=>r===a||zp[r]===a))return e(o)})},Up=et({patchProp:Lp},yp);let Qi;function qp(){return Qi||(Qi=Zh(Up))}const Kp=(...e)=>{const t=qp().createApp(...e),{mount:n}=t;return t.mount=s=>{const o=Gp(s);if(!o)return;const a=t._component;!we(a)&&!a.render&&!a.template&&(a.template=o.innerHTML),o.nodeType===1&&(o.textContent="");const r=n(o,!1,Wp(o));return o instanceof Element&&(o.removeAttribute("v-cloak"),o.setAttribute("data-v-app","")),r},t};function Wp(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Gp(e){return Be(e)?document.querySelector(e):e}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const cs=typeof document<"u";function lu(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function Yp(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&lu(e.default)}const Oe=Object.assign;function La(e,t){const n={};for(const s in t){const o=t[s];n[s]=Wt(o)?o.map(e):e(o)}return n}const Ws=()=>{},Wt=Array.isArray;function Zi(e,t){const n={};for(const s in e)n[s]=s in t?t[s]:e[s];return n}const cu=/#/g,Xp=/&/g,Jp=/\//g,Qp=/=/g,Zp=/\?/g,uu=/\+/g,ef=/%5B/g,tf=/%5D/g,du=/%5E/g,nf=/%60/g,hu=/%7B/g,sf=/%7C/g,pu=/%7D/g,of=/%20/g;function ti(e){return e==null?"":encodeURI(""+e).replace(sf,"|").replace(ef,"[").replace(tf,"]")}function af(e){return ti(e).replace(hu,"{").replace(pu,"}").replace(du,"^")}function hr(e){return ti(e).replace(uu,"%2B").replace(of,"+").replace(cu,"%23").replace(Xp,"%26").replace(nf,"`").replace(hu,"{").replace(pu,"}").replace(du,"^")}function rf(e){return hr(e).replace(Qp,"%3D")}function lf(e){return ti(e).replace(cu,"%23").replace(Zp,"%3F")}function cf(e){return lf(e).replace(Jp,"%2F")}function oo(e){if(e==null)return null;try{return decodeURIComponent(""+e)}catch{}return""+e}const uf=/\/$/,df=e=>e.replace(uf,"");function Na(e,t,n="/"){let s,o={},a="",r="";const i=t.indexOf("#");let l=t.indexOf("?");return l=i>=0&&l>i?-1:l,l>=0&&(s=t.slice(0,l),a=t.slice(l,i>0?i:t.length),o=e(a.slice(1))),i>=0&&(s=s||t.slice(0,i),r=t.slice(i,t.length)),s=mf(s??t,n),{fullPath:s+a+r,path:s,query:o,hash:oo(r)}}function hf(e,t){const n=t.query?e(t.query):"";return t.path+(n&&"?")+n+(t.hash||"")}function el(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||"/"}function pf(e,t,n){const s=t.matched.length-1,o=n.matched.length-1;return s>-1&&s===o&&ks(t.matched[s],n.matched[o])&&fu(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function ks(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function fu(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!ff(e[n],t[n]))return!1;return!0}function ff(e,t){return Wt(e)?tl(e,t):Wt(t)?tl(t,e):(e==null?void 0:e.valueOf())===(t==null?void 0:t.valueOf())}function tl(e,t){return Wt(t)?e.length===t.length&&e.every((n,s)=>n===t[s]):e.length===1&&e[0]===t}function mf(e,t){if(e.startsWith("/"))return e;if(!e)return t;const n=t.split("/"),s=e.split("/"),o=s[s.length-1];(o===".."||o===".")&&s.push("");let a=n.length-1,r,i;for(r=0;r<s.length;r++)if(i=s[r],i!==".")if(i==="..")a>1&&a--;else break;return n.slice(0,a).join("/")+"/"+s.slice(r).join("/")}const In={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let pr=function(e){return e.pop="pop",e.push="push",e}({}),Pa=function(e){return e.back="back",e.forward="forward",e.unknown="",e}({});function gf(e){if(!e)if(cs){const t=document.querySelector("base");e=t&&t.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),df(e)}const bf=/^[^#]+#/;function vf(e,t){return e.replace(bf,"#")+t}function yf(e,t){const n=document.documentElement.getBoundingClientRect(),s=e.getBoundingClientRect();return{behavior:t.behavior,left:s.left-n.left-(t.left||0),top:s.top-n.top-(t.top||0)}}const ma=()=>({left:window.scrollX,top:window.scrollY});function wf(e){let t;if("el"in e){const n=e.el,s=typeof n=="string"&&n.startsWith("#"),o=typeof n=="string"?s?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!o)return;t=yf(o,e)}else t=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left!=null?t.left:window.scrollX,t.top!=null?t.top:window.scrollY)}function nl(e,t){return(history.state?history.state.position-t:-1)+e}const fr=new Map;function xf(e,t){fr.set(e,t)}function kf(e){const t=fr.get(e);return fr.delete(e),t}function $f(e){return typeof e=="string"||e&&typeof e=="object"}function mu(e){return typeof e=="string"||typeof e=="symbol"}let Ve=function(e){return e[e.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",e[e.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",e[e.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",e[e.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",e[e.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",e}({});const gu=Symbol("");Ve.MATCHER_NOT_FOUND+"",Ve.NAVIGATION_GUARD_REDIRECT+"",Ve.NAVIGATION_ABORTED+"",Ve.NAVIGATION_CANCELLED+"",Ve.NAVIGATION_DUPLICATED+"";function $s(e,t){return Oe(new Error,{type:e,[gu]:!0},t)}function hn(e,t){return e instanceof Error&&gu in e&&(t==null||!!(e.type&t))}const Sf=["params","query","hash"];function _f(e){if(typeof e=="string")return e;if(e.path!=null)return e.path;const t={};for(const n of Sf)n in e&&(t[n]=e[n]);return JSON.stringify(t,null,2)}function Ef(e){const t={};if(e===""||e==="?")return t;const n=(e[0]==="?"?e.slice(1):e).split("&");for(let s=0;s<n.length;++s){const o=n[s].replace(uu," "),a=o.indexOf("="),r=oo(a<0?o:o.slice(0,a)),i=a<0?null:oo(o.slice(a+1));if(r in t){let l=t[r];Wt(l)||(l=t[r]=[l]),l.push(i)}else t[r]=i}return t}function sl(e){let t="";for(let n in e){const s=e[n];if(n=rf(n),s==null){s!==void 0&&(t+=(t.length?"&":"")+n);continue}(Wt(s)?s.map(o=>o&&hr(o)):[s&&hr(s)]).forEach(o=>{o!==void 0&&(t+=(t.length?"&":"")+n,o!=null&&(t+="="+o))})}return t}function Cf(e){const t={};for(const n in e){const s=e[n];s!==void 0&&(t[n]=Wt(s)?s.map(o=>o==null?null:""+o):s==null?s:""+s)}return t}const Af=Symbol(""),ol=Symbol(""),ga=Symbol(""),ni=Symbol(""),mr=Symbol("");function js(){let e=[];function t(s){return e.push(s),()=>{const o=e.indexOf(s);o>-1&&e.splice(o,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function Dn(e,t,n,s,o,a=r=>r()){const r=s&&(s.enterCallbacks[o]=s.enterCallbacks[o]||[]);return()=>new Promise((i,l)=>{const c=h=>{h===!1?l($s(Ve.NAVIGATION_ABORTED,{from:n,to:t})):h instanceof Error?l(h):$f(h)?l($s(Ve.NAVIGATION_GUARD_REDIRECT,{from:t,to:h})):(r&&s.enterCallbacks[o]===r&&typeof h=="function"&&r.push(h),i())},d=a(()=>e.call(s&&s.instances[o],t,n,c));let u=Promise.resolve(d);e.length<3&&(u=u.then(c)),u.catch(h=>l(h))})}function Fa(e,t,n,s,o=a=>a()){const a=[];for(const r of e)for(const i in r.components){let l=r.components[i];if(!(t!=="beforeRouteEnter"&&!r.instances[i]))if(lu(l)){const c=(l.__vccOpts||l)[t];c&&a.push(Dn(c,n,s,r,i,o))}else{let c=l();a.push(()=>c.then(d=>{if(!d)throw new Error(`Couldn't resolve component "${i}" at "${r.path}"`);const u=Yp(d)?d.default:d;r.mods[i]=d,r.components[i]=u;const h=(u.__vccOpts||u)[t];return h&&Dn(h,n,s,r,i,o)()}))}}return a}function Tf(e,t){const n=[],s=[],o=[],a=Math.max(t.matched.length,e.matched.length);for(let r=0;r<a;r++){const i=t.matched[r];i&&(e.matched.find(c=>ks(c,i))?s.push(i):n.push(i));const l=e.matched[r];l&&(t.matched.find(c=>ks(c,l))||o.push(l))}return[n,s,o]}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let Of=()=>location.protocol+"//"+location.host;function bu(e,t){const{pathname:n,search:s,hash:o}=t,a=e.indexOf("#");if(a>-1){let r=o.includes(e.slice(a))?e.slice(a).length:1,i=o.slice(r);return i[0]!=="/"&&(i="/"+i),el(i,"")}return el(n,e)+s+o}function Mf(e,t,n,s){let o=[],a=[],r=null;const i=({state:h})=>{const p=bu(e,location),g=n.value,b=t.value;let w=0;if(h){if(n.value=p,t.value=h,r&&r===g){r=null;return}w=b?h.position-b.position:0}else s(p);o.forEach(v=>{v(n.value,g,{delta:w,type:pr.pop,direction:w?w>0?Pa.forward:Pa.back:Pa.unknown})})};function l(){r=n.value}function c(h){o.push(h);const p=()=>{const g=o.indexOf(h);g>-1&&o.splice(g,1)};return a.push(p),p}function d(){if(document.visibilityState==="hidden"){const{history:h}=window;if(!h.state)return;h.replaceState(Oe({},h.state,{scroll:ma()}),"")}}function u(){for(const h of a)h();a=[],window.removeEventListener("popstate",i),window.removeEventListener("pagehide",d),document.removeEventListener("visibilitychange",d)}return window.addEventListener("popstate",i),window.addEventListener("pagehide",d),document.addEventListener("visibilitychange",d),{pauseListeners:l,listen:c,destroy:u}}function al(e,t,n,s=!1,o=!1){return{back:e,current:t,forward:n,replaced:s,position:window.history.length,scroll:o?ma():null}}function If(e){const{history:t,location:n}=window,s={value:bu(e,n)},o={value:t.state};o.value||a(s.value,{back:null,current:s.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function a(l,c,d){const u=e.indexOf("#"),h=u>-1?(n.host&&document.querySelector("base")?e:e.slice(u))+l:Of()+e+l;try{t[d?"replaceState":"pushState"](c,"",h),o.value=c}catch(p){console.error(p),n[d?"replace":"assign"](h)}}function r(l,c){a(l,Oe({},t.state,al(o.value.back,l,o.value.forward,!0),c,{position:o.value.position}),!0),s.value=l}function i(l,c){const d=Oe({},o.value,t.state,{forward:l,scroll:ma()});a(d.current,d,!0),a(l,Oe({},al(s.value,l,null),{position:d.position+1},c),!1),s.value=l}return{location:s,state:o,push:i,replace:r}}function jf(e){e=gf(e);const t=If(e),n=Mf(e,t.state,t.location,t.replace);function s(a,r=!0){r||n.pauseListeners(),history.go(a)}const o=Oe({location:"",base:e,go:s,createHref:vf.bind(null,e)},t,n);return Object.defineProperty(o,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(o,"state",{enumerable:!0,get:()=>t.state.value}),o}let Wn=function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.Group=2]="Group",e}({});var qe=function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.ParamRegExp=2]="ParamRegExp",e[e.ParamRegExpEnd=3]="ParamRegExpEnd",e[e.EscapeNext=4]="EscapeNext",e}(qe||{});const Rf={type:Wn.Static,value:""},Df=/[a-zA-Z0-9_]/;function Lf(e){if(!e)return[[]];if(e==="/")return[[Rf]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function t(p){throw new Error(`ERR (${n})/"${c}": ${p}`)}let n=qe.Static,s=n;const o=[];let a;function r(){a&&o.push(a),a=[]}let i=0,l,c="",d="";function u(){c&&(n===qe.Static?a.push({type:Wn.Static,value:c}):n===qe.Param||n===qe.ParamRegExp||n===qe.ParamRegExpEnd?(a.length>1&&(l==="*"||l==="+")&&t(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`),a.push({type:Wn.Param,value:c,regexp:d,repeatable:l==="*"||l==="+",optional:l==="*"||l==="?"})):t("Invalid state to consume buffer"),c="")}function h(){c+=l}for(;i<e.length;){if(l=e[i++],l==="\\"&&n!==qe.ParamRegExp){s=n,n=qe.EscapeNext;continue}switch(n){case qe.Static:l==="/"?(c&&u(),r()):l===":"?(u(),n=qe.Param):h();break;case qe.EscapeNext:h(),n=s;break;case qe.Param:l==="("?n=qe.ParamRegExp:Df.test(l)?h():(u(),n=qe.Static,l!=="*"&&l!=="?"&&l!=="+"&&i--);break;case qe.ParamRegExp:l===")"?d[d.length-1]=="\\"?d=d.slice(0,-1)+l:n=qe.ParamRegExpEnd:d+=l;break;case qe.ParamRegExpEnd:u(),n=qe.Static,l!=="*"&&l!=="?"&&l!=="+"&&i--,d="";break;default:t("Unknown state");break}}return n===qe.ParamRegExp&&t(`Unfinished custom RegExp for param "${c}"`),u(),r(),o}const rl="[^/]+?",Nf={sensitive:!1,strict:!1,start:!0,end:!0};var gt=function(e){return e[e._multiplier=10]="_multiplier",e[e.Root=90]="Root",e[e.Segment=40]="Segment",e[e.SubSegment=30]="SubSegment",e[e.Static=40]="Static",e[e.Dynamic=20]="Dynamic",e[e.BonusCustomRegExp=10]="BonusCustomRegExp",e[e.BonusWildcard=-50]="BonusWildcard",e[e.BonusRepeatable=-20]="BonusRepeatable",e[e.BonusOptional=-8]="BonusOptional",e[e.BonusStrict=.7000000000000001]="BonusStrict",e[e.BonusCaseSensitive=.25]="BonusCaseSensitive",e}(gt||{});const Pf=/[.+*?^${}()[\]/\\]/g;function Ff(e,t){const n=Oe({},Nf,t),s=[];let o=n.start?"^":"";const a=[];for(const c of e){const d=c.length?[]:[gt.Root];n.strict&&!c.length&&(o+="/");for(let u=0;u<c.length;u++){const h=c[u];let p=gt.Segment+(n.sensitive?gt.BonusCaseSensitive:0);if(h.type===Wn.Static)u||(o+="/"),o+=h.value.replace(Pf,"\\$&"),p+=gt.Static;else if(h.type===Wn.Param){const{value:g,repeatable:b,optional:w,regexp:v}=h;a.push({name:g,repeatable:b,optional:w});const x=v||rl;if(x!==rl){p+=gt.BonusCustomRegExp;try{`${x}`}catch(E){throw new Error(`Invalid custom RegExp for param "${g}" (${x}): `+E.message)}}let _=b?`((?:${x})(?:/(?:${x}))*)`:`(${x})`;u||(_=w&&c.length<2?`(?:/${_})`:"/"+_),w&&(_+="?"),o+=_,p+=gt.Dynamic,w&&(p+=gt.BonusOptional),b&&(p+=gt.BonusRepeatable),x===".*"&&(p+=gt.BonusWildcard)}d.push(p)}s.push(d)}if(n.strict&&n.end){const c=s.length-1;s[c][s[c].length-1]+=gt.BonusStrict}n.strict||(o+="/?"),n.end?o+="$":n.strict&&!o.endsWith("/")&&(o+="(?:/|$)");const r=new RegExp(o,n.sensitive?"":"i");function i(c){const d=c.match(r),u={};if(!d)return null;for(let h=1;h<d.length;h++){const p=d[h]||"",g=a[h-1];u[g.name]=p&&g.repeatable?p.split("/"):p}return u}function l(c){let d="",u=!1;for(const h of e){(!u||!d.endsWith("/"))&&(d+="/"),u=!1;for(const p of h)if(p.type===Wn.Static)d+=p.value;else if(p.type===Wn.Param){const{value:g,repeatable:b,optional:w}=p,v=g in c?c[g]:"";if(Wt(v)&&!b)throw new Error(`Provided param "${g}" is an array but it is not repeatable (* or + modifiers)`);const x=Wt(v)?v.join("/"):v;if(!x)if(w)h.length<2&&(d.endsWith("/")?d=d.slice(0,-1):u=!0);else throw new Error(`Missing required param "${g}"`);d+=x}}return d||"/"}return{re:r,score:s,keys:a,parse:i,stringify:l}}function Bf(e,t){let n=0;for(;n<e.length&&n<t.length;){const s=t[n]-e[n];if(s)return s;n++}return e.length<t.length?e.length===1&&e[0]===gt.Static+gt.Segment?-1:1:e.length>t.length?t.length===1&&t[0]===gt.Static+gt.Segment?1:-1:0}function vu(e,t){let n=0;const s=e.score,o=t.score;for(;n<s.length&&n<o.length;){const a=Bf(s[n],o[n]);if(a)return a;n++}if(Math.abs(o.length-s.length)===1){if(il(s))return 1;if(il(o))return-1}return o.length-s.length}function il(e){const t=e[e.length-1];return e.length>0&&t[t.length-1]<0}const Vf={strict:!1,end:!0,sensitive:!1};function Hf(e,t,n){const s=Ff(Lf(e.path),n),o=Oe(s,{record:e,parent:t,children:[],alias:[]});return t&&!o.record.aliasOf==!t.record.aliasOf&&t.children.push(o),o}function zf(e,t){const n=[],s=new Map;t=Zi(Vf,t);function o(u){return s.get(u)}function a(u,h,p){const g=!p,b=cl(u);b.aliasOf=p&&p.record;const w=Zi(t,u),v=[b];if("alias"in u){const E=typeof u.alias=="string"?[u.alias]:u.alias;for(const R of E)v.push(cl(Oe({},b,{components:p?p.record.components:b.components,path:R,aliasOf:p?p.record:b})))}let x,_;for(const E of v){const{path:R}=E;if(h&&R[0]!=="/"){const H=h.record.path,K=H[H.length-1]==="/"?"":"/";E.path=h.record.path+(R&&K+R)}if(x=Hf(E,h,w),p?p.alias.push(x):(_=_||x,_!==x&&_.alias.push(x),g&&u.name&&!ul(x)&&r(u.name)),yu(x)&&l(x),b.children){const H=b.children;for(let K=0;K<H.length;K++)a(H[K],x,p&&p.children[K])}p=p||x}return _?()=>{r(_)}:Ws}function r(u){if(mu(u)){const h=s.get(u);h&&(s.delete(u),n.splice(n.indexOf(h),1),h.children.forEach(r),h.alias.forEach(r))}else{const h=n.indexOf(u);h>-1&&(n.splice(h,1),u.record.name&&s.delete(u.record.name),u.children.forEach(r),u.alias.forEach(r))}}function i(){return n}function l(u){const h=Kf(u,n);n.splice(h,0,u),u.record.name&&!ul(u)&&s.set(u.record.name,u)}function c(u,h){let p,g={},b,w;if("name"in u&&u.name){if(p=s.get(u.name),!p)throw $s(Ve.MATCHER_NOT_FOUND,{location:u});w=p.record.name,g=Oe(ll(h.params,p.keys.filter(_=>!_.optional).concat(p.parent?p.parent.keys.filter(_=>_.optional):[]).map(_=>_.name)),u.params&&ll(u.params,p.keys.map(_=>_.name))),b=p.stringify(g)}else if(u.path!=null)b=u.path,p=n.find(_=>_.re.test(b)),p&&(g=p.parse(b),w=p.record.name);else{if(p=h.name?s.get(h.name):n.find(_=>_.re.test(h.path)),!p)throw $s(Ve.MATCHER_NOT_FOUND,{location:u,currentLocation:h});w=p.record.name,g=Oe({},h.params,u.params),b=p.stringify(g)}const v=[];let x=p;for(;x;)v.unshift(x.record),x=x.parent;return{name:w,path:b,params:g,matched:v,meta:qf(v)}}e.forEach(u=>a(u));function d(){n.length=0,s.clear()}return{addRoute:a,resolve:c,removeRoute:r,clearRoutes:d,getRoutes:i,getRecordMatcher:o}}function ll(e,t){const n={};for(const s of t)s in e&&(n[s]=e[s]);return n}function cl(e){const t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:Uf(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function Uf(e){const t={},n=e.props||!1;if("component"in e)t.default=n;else for(const s in e.components)t[s]=typeof n=="object"?n[s]:n;return t}function ul(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function qf(e){return e.reduce((t,n)=>Oe(t,n.meta),{})}function Kf(e,t){let n=0,s=t.length;for(;n!==s;){const a=n+s>>1;vu(e,t[a])<0?s=a:n=a+1}const o=Wf(e);return o&&(s=t.lastIndexOf(o,s-1)),s}function Wf(e){let t=e;for(;t=t.parent;)if(yu(t)&&vu(e,t)===0)return t}function yu({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function dl(e){const t=Vt(ga),n=Vt(ni),s=k(()=>{const l=f(e.to);return t.resolve(l)}),o=k(()=>{const{matched:l}=s.value,{length:c}=l,d=l[c-1],u=n.matched;if(!d||!u.length)return-1;const h=u.findIndex(ks.bind(null,d));if(h>-1)return h;const p=hl(l[c-2]);return c>1&&hl(d)===p&&u[u.length-1].path!==p?u.findIndex(ks.bind(null,l[c-2])):h}),a=k(()=>o.value>-1&&Jf(n.params,s.value.params)),r=k(()=>o.value>-1&&o.value===n.matched.length-1&&fu(n.params,s.value.params));function i(l={}){if(Xf(l)){const c=t[f(e.replace)?"replace":"push"](f(e.to)).catch(Ws);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>c),c}return Promise.resolve()}return{route:s,href:k(()=>s.value.href),isActive:a,isExactActive:r,navigate:i}}function Gf(e){return e.length===1?e[0]:e}const Yf=Q({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:dl,setup(e,{slots:t}){const n=Pe(dl(e)),{options:s}=Vt(ga),o=k(()=>({[pl(e.activeClass,s.linkActiveClass,"router-link-active")]:n.isActive,[pl(e.exactActiveClass,s.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const a=t.default&&Gf(t.default(n));return e.custom?a:ru("a",{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:o.value},a)}}}),It=Yf;function Xf(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const t=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function Jf(e,t){for(const n in t){const s=t[n],o=e[n];if(typeof s=="string"){if(s!==o)return!1}else if(!Wt(o)||o.length!==s.length||s.some((a,r)=>a.valueOf()!==o[r].valueOf()))return!1}return!0}function hl(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const pl=(e,t,n)=>e??t??n,Qf=Q({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){const s=Vt(mr),o=k(()=>e.route||s.value),a=Vt(ol,0),r=k(()=>{let c=f(a);const{matched:d}=o.value;let u;for(;(u=d[c])&&!u.components;)c++;return c}),i=k(()=>o.value.matched[r.value]);Oo(ol,k(()=>r.value+1)),Oo(Af,i),Oo(mr,o);const l=N();return Ee(()=>[l.value,i.value,e.name],([c,d,u],[h,p,g])=>{d&&(d.instances[u]=c,p&&p!==d&&c&&c===h&&(d.leaveGuards.size||(d.leaveGuards=p.leaveGuards),d.updateGuards.size||(d.updateGuards=p.updateGuards))),c&&d&&(!p||!ks(d,p)||!h)&&(d.enterCallbacks[u]||[]).forEach(b=>b(c))},{flush:"post"}),()=>{const c=o.value,d=e.name,u=i.value,h=u&&u.components[d];if(!h)return fl(n.default,{Component:h,route:c});const p=u.props[d],g=p?p===!0?c.params:typeof p=="function"?p(c):p:null,w=ru(h,Oe({},g,t,{onVnodeUnmounted:v=>{v.component.isUnmounted&&(u.instances[d]=null)},ref:l}));return fl(n.default,{Component:w,route:c})||w}}});function fl(e,t){if(!e)return null;const n=e(t);return n.length===1?n[0]:n}const wu=Qf;function Zf(e){const t=zf(e.routes,e),n=e.parseQuery||Ef,s=e.stringifyQuery||sl,o=e.history,a=js(),r=js(),i=js(),l=Kn(In);let c=In;cs&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const d=La.bind(null,B=>""+B),u=La.bind(null,cf),h=La.bind(null,oo);function p(B,ue){let ae,he;return mu(B)?(ae=t.getRecordMatcher(B),he=ue):he=B,t.addRoute(he,ae)}function g(B){const ue=t.getRecordMatcher(B);ue&&t.removeRoute(ue)}function b(){return t.getRoutes().map(B=>B.record)}function w(B){return!!t.getRecordMatcher(B)}function v(B,ue){if(ue=Oe({},ue||l.value),typeof B=="string"){const M=Na(n,B,ue.path),F=t.resolve({path:M.path},ue),z=o.createHref(M.fullPath);return Oe(M,F,{params:h(F.params),hash:oo(M.hash),redirectedFrom:void 0,href:z})}let ae;if(B.path!=null)ae=Oe({},B,{path:Na(n,B.path,ue.path).path});else{const M=Oe({},B.params);for(const F in M)M[F]==null&&delete M[F];ae=Oe({},B,{params:u(M)}),ue.params=u(ue.params)}const he=t.resolve(ae,ue),$e=B.hash||"";he.params=d(h(he.params));const S=hf(s,Oe({},B,{hash:af($e),path:he.path})),C=o.createHref(S);return Oe({fullPath:S,hash:$e,query:s===sl?Cf(B.query):B.query||{}},he,{redirectedFrom:void 0,href:C})}function x(B){return typeof B=="string"?Na(n,B,l.value.path):Oe({},B)}function _(B,ue){if(c!==B)return $s(Ve.NAVIGATION_CANCELLED,{from:ue,to:B})}function E(B){return K(B)}function R(B){return E(Oe(x(B),{replace:!0}))}function H(B,ue){const ae=B.matched[B.matched.length-1];if(ae&&ae.redirect){const{redirect:he}=ae;let $e=typeof he=="function"?he(B,ue):he;return typeof $e=="string"&&($e=$e.includes("?")||$e.includes("#")?$e=x($e):{path:$e},$e.params={}),Oe({query:B.query,hash:B.hash,params:$e.path!=null?{}:B.params},$e)}}function K(B,ue){const ae=c=v(B),he=l.value,$e=B.state,S=B.force,C=B.replace===!0,M=H(ae,he);if(M)return K(Oe(x(M),{state:typeof M=="object"?Oe({},$e,M.state):$e,force:S,replace:C}),ue||ae);const F=ae;F.redirectedFrom=ue;let z;return!S&&pf(s,he,ae)&&(z=$s(Ve.NAVIGATION_DUPLICATED,{to:F,from:he}),tt(he,he,!0,!1)),(z?Promise.resolve(z):L(F,he)).catch(P=>hn(P)?hn(P,Ve.NAVIGATION_GUARD_REDIRECT)?P:Se(P):W(P,F,he)).then(P=>{if(P){if(hn(P,Ve.NAVIGATION_GUARD_REDIRECT))return K(Oe({replace:C},x(P.to),{state:typeof P.to=="object"?Oe({},$e,P.to.state):$e,force:S}),ue||F)}else P=ke(F,he,!0,C,$e);return U(F,he,P),P})}function V(B,ue){const ae=_(B,ue);return ae?Promise.reject(ae):Promise.resolve()}function D(B){const ue=Te.values().next().value;return ue&&typeof ue.runWithContext=="function"?ue.runWithContext(B):B()}function L(B,ue){let ae;const[he,$e,S]=Tf(B,ue);ae=Fa(he.reverse(),"beforeRouteLeave",B,ue);for(const M of he)M.leaveGuards.forEach(F=>{ae.push(Dn(F,B,ue))});const C=V.bind(null,B,ue);return ae.push(C),lt(ae).then(()=>{ae=[];for(const M of a.list())ae.push(Dn(M,B,ue));return ae.push(C),lt(ae)}).then(()=>{ae=Fa($e,"beforeRouteUpdate",B,ue);for(const M of $e)M.updateGuards.forEach(F=>{ae.push(Dn(F,B,ue))});return ae.push(C),lt(ae)}).then(()=>{ae=[];for(const M of S)if(M.beforeEnter)if(Wt(M.beforeEnter))for(const F of M.beforeEnter)ae.push(Dn(F,B,ue));else ae.push(Dn(M.beforeEnter,B,ue));return ae.push(C),lt(ae)}).then(()=>(B.matched.forEach(M=>M.enterCallbacks={}),ae=Fa(S,"beforeRouteEnter",B,ue,D),ae.push(C),lt(ae))).then(()=>{ae=[];for(const M of r.list())ae.push(Dn(M,B,ue));return ae.push(C),lt(ae)}).catch(M=>hn(M,Ve.NAVIGATION_CANCELLED)?M:Promise.reject(M))}function U(B,ue,ae){i.list().forEach(he=>D(()=>he(B,ue,ae)))}function ke(B,ue,ae,he,$e){const S=_(B,ue);if(S)return S;const C=ue===In,M=cs?history.state:{};ae&&(he||C?o.replace(B.fullPath,Oe({scroll:C&&M&&M.scroll},$e)):o.push(B.fullPath,$e)),l.value=B,tt(B,ue,ae,C),Se()}let G;function re(){G||(G=o.listen((B,ue,ae)=>{if(!Ue.listening)return;const he=v(B),$e=H(he,Ue.currentRoute.value);if($e){K(Oe($e,{replace:!0,force:!0}),he).catch(Ws);return}c=he;const S=l.value;cs&&xf(nl(S.fullPath,ae.delta),ma()),L(he,S).catch(C=>hn(C,Ve.NAVIGATION_ABORTED|Ve.NAVIGATION_CANCELLED)?C:hn(C,Ve.NAVIGATION_GUARD_REDIRECT)?(K(Oe(x(C.to),{force:!0}),he).then(M=>{hn(M,Ve.NAVIGATION_ABORTED|Ve.NAVIGATION_DUPLICATED)&&!ae.delta&&ae.type===pr.pop&&o.go(-1,!1)}).catch(Ws),Promise.reject()):(ae.delta&&o.go(-ae.delta,!1),W(C,he,S))).then(C=>{C=C||ke(he,S,!1),C&&(ae.delta&&!hn(C,Ve.NAVIGATION_CANCELLED)?o.go(-ae.delta,!1):ae.type===pr.pop&&hn(C,Ve.NAVIGATION_ABORTED|Ve.NAVIGATION_DUPLICATED)&&o.go(-1,!1)),U(he,S,C)}).catch(Ws)}))}let j=js(),Z=js(),de;function W(B,ue,ae){Se(B);const he=Z.list();return he.length?he.forEach($e=>$e(B,ue,ae)):console.error(B),Promise.reject(B)}function ce(){return de&&l.value!==In?Promise.resolve():new Promise((B,ue)=>{j.add([B,ue])})}function Se(B){return de||(de=!B,re(),j.list().forEach(([ue,ae])=>B?ae(B):ue()),j.reset()),B}function tt(B,ue,ae,he){const{scrollBehavior:$e}=e;if(!cs||!$e)return Promise.resolve();const S=!ae&&kf(nl(B.fullPath,0))||(he||!ae)&&history.state&&history.state.scroll||null;return ns().then(()=>$e(B,ue,S)).then(C=>C&&wf(C)).catch(C=>W(C,B,ue))}const X=B=>o.go(B);let me;const Te=new Set,Ue={currentRoute:l,listening:!0,addRoute:p,removeRoute:g,clearRoutes:t.clearRoutes,hasRoute:w,getRoutes:b,resolve:v,options:e,push:E,replace:R,go:X,back:()=>X(-1),forward:()=>X(1),beforeEach:a.add,beforeResolve:r.add,afterEach:i.add,onError:Z.add,isReady:ce,install(B){B.component("RouterLink",It),B.component("RouterView",wu),B.config.globalProperties.$router=Ue,Object.defineProperty(B.config.globalProperties,"$route",{enumerable:!0,get:()=>f(l)}),cs&&!me&&l.value===In&&(me=!0,E(o.location).catch(he=>{}));const ue={};for(const he in In)Object.defineProperty(ue,he,{get:()=>l.value[he],enumerable:!0});B.provide(ga,Ue),B.provide(ni,kc(ue)),B.provide(mr,l);const ae=B.unmount;Te.add(B),B.unmount=function(){Te.delete(B),Te.size<1&&(c=In,G&&G(),G=null,l.value=In,me=!1,de=!1),ae()}}};function lt(B){return B.reduce((ue,ae)=>ue.then(()=>D(ae)),Promise.resolve())}return Ue}function si(){return Vt(ga)}function oi(e){return Vt(ni)}function Ba(e){const t=e.indexOf("#");if(t===-1)return e;const n=e.slice(t+1);if(n.startsWith("/"))return n.replace(/^\/+/,"/");if(!n.includes("="))return e;const[s,o]=e.slice(0,t).split("?");return`${s}?${n}${o?`&${o}`:""}`}function Va(e){const[t,n]=e.split("#"),[s,o]=t.split("?"),a=s.endsWith("/")?s:`${s}/`;return o?`${a}#${o}`:n?`${a}#${n}`:a}function em(e){const t=jf(e);return{base:t.base,get location(){return Ba(t.location)},get state(){return t.state},push:(n,s)=>t.push(Va(n),s),replace:(n,s)=>t.replace(Va(n),s),go:(n,s)=>t.go(n,s),listen:n=>t.listen((s,o,a)=>n(Ba(s),Ba(o),a)),createHref:n=>t.createHref(Va(n)),destroy:()=>t.destroy()}}const Fe=(e,t,n,s,o,a,r)=>({array:[...e],comparing:t,swapping:n,sorted:[...s],comparisons:o,swaps:a,done:!1,line:r}),Dt=(e,t,n,s)=>({array:[...e],comparing:[],swapping:[],sorted:e.map((o,a)=>a),comparisons:t,swaps:n,done:!0,line:s});function*tm(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0;for(let r=0;r<n-1;r++){let i=!1;for(let l=0;l<n-1-r;l++)o++,yield Fe(t,[l,l+1],[],s,o,a,2),t[l]>t[l+1]&&([t[l],t[l+1]]=[t[l+1],t[l]],a++,i=!0,yield Fe(t,[],[l,l+1],s,o,a,3));if(s.add(n-1-r),!i)break}yield Dt(t,o,a,6)}function*nm(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0;for(let r=0;r<n;r++){let i=r;for(let l=r+1;l<n;l++)o++,yield Fe(t,[i,l],[],s,o,a,3),t[l]<t[i]&&(i=l);i!==r&&([t[r],t[i]]=[t[i],t[r]],a++,yield Fe(t,[],[r,i],s,o,a,5)),s.add(r)}yield Dt(t,o,a,7)}function*sm(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0;for(let r=1;r<n;r++){let i=r;for(;i>0&&(o++,yield Fe(t,[i-1,i],[],s,o,a,2),t[i-1]>t[i]);)[t[i-1],t[i]]=[t[i],t[i-1]],a++,yield Fe(t,[],[i-1,i],s,o,a,3),i--}yield Dt(t,o,a,5)}function*om(e){const t=[...e],n=new Set;let s=0,o=0;function*a(r,i){if(i-r<=1)return;const l=r+i>>1;yield*a(r,l),yield*a(l,i);const c=[];let d=r,u=l;for(;d<l&&u<i;)s++,yield Fe(t,[d,u],[],n,s,o,5),t[d]<=t[u]?c.push(t[d++]):c.push(t[u++]);for(;d<l;)c.push(t[d++]);for(;u<i;)c.push(t[u++]);for(let h=0;h<c.length;h++)t[r+h]=c[h],o++,yield Fe(t,[],[r+h],n,s,o,7)}yield*a(0,t.length),yield Dt(t,s,o,8)}function*am(e){const t=[...e],n=new Set;let s=0,o=0;function*a(r,i){if(r>i)return;if(r===i){n.add(r);return}const l=t[i];let c=r;for(let d=r;d<i;d++)s++,yield Fe(t,[d,i],[],n,s,o,4),t[d]<l&&(c!==d&&([t[c],t[d]]=[t[d],t[c]],o++,yield Fe(t,[],[c,d],n,s,o,5)),c++);c!==i&&([t[c],t[i]]=[t[i],t[c]],o++,yield Fe(t,[],[c,i],n,s,o,6)),n.add(c),yield*a(r,c-1),yield*a(c+1,i)}yield*a(0,t.length-1),yield Dt(t,s,o,8)}function*rm(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0;function*r(i,l){for(;2*i+1<=l;){let c=2*i+1;if(c+1<=l&&(o++,yield Fe(t,[c,c+1],[],s,o,a,2),t[c]<t[c+1]&&c++),o++,yield Fe(t,[i,c],[],s,o,a,3),t[i]<t[c])[t[i],t[c]]=[t[c],t[i]],a++,yield Fe(t,[],[i,c],s,o,a,4),i=c;else return}}for(let i=(n>>1)-1;i>=0;i--)yield*r(i,n-1);for(let i=n-1;i>0;i--)[t[0],t[i]]=[t[i],t[0]],a++,yield Fe(t,[],[0,i],s,o,a,8),s.add(i),yield*r(0,i-1);s.add(0),yield Dt(t,o,a,10)}function*im(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0;for(let r=Math.floor(n/2);r>0;r=Math.floor(r/2))for(let i=r;i<n;i++){let l=i;for(;l>=r&&(o++,yield Fe(t,[l-r,l],[],s,o,a,3),t[l-r]>t[l]);)[t[l-r],t[l]]=[t[l],t[l-r]],a++,yield Fe(t,[],[l-r,l],s,o,a,4),l-=r}yield Dt(t,o,a,6)}const lm=1.3;function*cm(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0,r=n,i=!0;for(;r>1||i;){r=Math.floor(r/lm),r<1&&(r=1),i=!1;for(let l=0;l+r<n;l++)o++,yield Fe(t,[l,l+r],[],s,o,a,5),t[l]>t[l+r]&&([t[l],t[l+r]]=[t[l+r],t[l]],a++,i=!0,yield Fe(t,[],[l,l+r],s,o,a,6))}yield Dt(t,o,a,7)}function*um(e){const t=[...e],n=t.length,s=new Set,o=0;let a=0;if(n===0){yield Dt(t,o,a,8);return}const r=Math.max(...t),i=new Array(r+1).fill(0);for(let c=0;c<n;c++)yield Fe(t,[c],[],s,o,a,2),i[t[c]]++;for(let c=1;c<=r;c++)i[c]+=i[c-1];const l=new Array(n).fill(0);for(let c=n-1;c>=0;c--){const d=t[c],u=--i[d];l[u]=d,a++,yield Fe(l,[],[u],s,o,a,7)}yield Dt(l,o,a,8)}const vo=10;function*dm(e){let t=[...e];const n=t.length,s=new Set,o=0;let a=0;if(n===0){yield Dt(t,o,a,11);return}const r=Math.max(...t);for(let i=1;Math.floor(r/i)>0;i*=vo){const l=u=>Math.floor(u/i)%vo,c=new Array(vo).fill(0);for(let u=0;u<n;u++)yield Fe(t,[u],[],s,o,a,4),c[l(t[u])]++;for(let u=1;u<vo;u++)c[u]+=c[u-1];const d=new Array(n).fill(0);for(let u=n-1;u>=0;u--){const h=--c[l(t[u])];d[h]=t[u],a++,yield Fe(d,[],[h],s,o,a,9)}t=d}yield Dt(t,o,a,11)}const Jn={bubble:{name:"Bubble Sort",generator:tm,description:"Repeatedly compares adjacent elements and swaps them if out of order, letting the largest values bubble to the end each pass.",complexity:{best:"O(n)",average:"O(n²)",worst:"O(n²)",space:"O(1)"},stable:!0},selection:{name:"Selection Sort",generator:nm,description:"Scans the unsorted region for the minimum element and swaps it into place, growing a sorted prefix from the front.",complexity:{best:"O(n²)",average:"O(n²)",worst:"O(n²)",space:"O(1)"},stable:!1},insertion:{name:"Insertion Sort",generator:sm,description:"Builds the sorted array one item at a time by shifting each new element left until it sits in the correct spot.",complexity:{best:"O(n)",average:"O(n²)",worst:"O(n²)",space:"O(1)"},stable:!0},merge:{name:"Merge Sort",generator:om,description:"Divides the array in half recursively, sorts each half, then merges the sorted halves back together. Consistent O(n log n).",complexity:{best:"O(n log n)",average:"O(n log n)",worst:"O(n log n)",space:"O(n)"},stable:!0},quick:{name:"Quick Sort",generator:am,description:"Partitions the array around a pivot so smaller values sit left and larger right, then recurses into each side. Fast in practice.",complexity:{best:"O(n log n)",average:"O(n log n)",worst:"O(n²)",space:"O(log n)"},stable:!1},heap:{name:"Heap Sort",generator:rm,description:"Builds a max-heap, then repeatedly moves the largest element to the end and re-heapifies the shrinking heap.",complexity:{best:"O(n log n)",average:"O(n log n)",worst:"O(n log n)",space:"O(1)"},stable:!1},shell:{name:"Shell Sort",generator:im,description:"Generalizes insertion sort by comparing and swapping elements far apart first, shrinking the gap each pass until a final gap-1 pass leaves the array sorted.",complexity:{best:"O(n log n)",average:"O(n^1.5)",worst:"O(n²)",space:"O(1)"},stable:!1},comb:{name:"Comb Sort",generator:cm,description:"Improves bubble sort by comparing elements separated by a shrinking gap (÷1.3 each pass) instead of only adjacent ones, clearing small trailing values much faster.",complexity:{best:"O(n log n)",average:"O(n²/2ᵖ)",worst:"O(n²)",space:"O(1)"},stable:!1},counting:{name:"Counting Sort",generator:um,description:"Counts how many times each value occurs, turns those counts into placement offsets, and drops every element straight into its final slot — no comparisons needed.",complexity:{best:"O(n + k)",average:"O(n + k)",worst:"O(n + k)",space:"O(n + k)"},stable:!0},radix:{name:"Radix Sort",generator:dm,description:"Sorts integers one decimal digit at a time, least significant first, using a stable counting sort per digit until every digit position has been processed.",complexity:{best:"O(d·(n + b))",average:"O(d·(n + b))",worst:"O(d·(n + b))",space:"O(n + b)"},stable:!0}},es=(e,t,n,s,o,a,r)=>({array:[...e],low:t,high:n,mid:s,checking:o,target:a,foundIndex:null,comparisons:r,done:!1}),Ct=(e,t,n,s)=>({array:[...e],low:null,high:null,mid:null,checking:null,target:t,foundIndex:n,comparisons:s,done:!0});function*hm(e,t){const n=[...e],s=n.length;let o=0;for(let a=0;a<s;a++)if(o++,yield es(n,0,s-1,null,a,t,o),n[a]===t){yield Ct(n,t,a,o);return}yield Ct(n,t,null,o)}function*pm(e,t){const n=[...e];let s=0,o=n.length-1,a=0;for(;s<=o;){const r=Math.floor((s+o)/2);if(a++,yield es(n,s,o,r,r,t,a),n[r]===t){yield Ct(n,t,r,a);return}n[r]<t?s=r+1:o=r-1}yield Ct(n,t,null,a)}function*fm(e,t){const n=[...e],s=n.length;let o=0;if(s===0){yield Ct(n,t,null,o);return}const a=Math.max(1,Math.floor(Math.sqrt(s)));let r=0,i=Math.min(a,s)-1;for(;;){if(o++,yield es(n,r,i,null,i,t,o),n[i]===t){yield Ct(n,t,i,o);return}if(n[i]>t||i===s-1)break;r=i+1,i=Math.min(i+a,s-1)}for(let l=r;l<i;l++)if(o++,yield es(n,r,i,null,l,t,o),n[l]===t){yield Ct(n,t,l,o);return}yield Ct(n,t,null,o)}function*mm(e,t){const n=[...e];let s=0,o=n.length-1,a=0;for(;s<=o&&t>=n[s]&&t<=n[o];){let r;if(n[s]===n[o]?r=s:r=s+Math.floor((t-n[s])*(o-s)/(n[o]-n[s])),a++,yield es(n,s,o,r,r,t,a),n[r]===t){yield Ct(n,t,r,a);return}n[r]<t?s=r+1:o=r-1}yield Ct(n,t,null,a)}function*gm(e,t){const n=[...e],s=n.length;let o=0,a=0,r=1;for(;r<s;){if(o++,yield es(n,a,r,null,r,t,o),n[r]===t){yield Ct(n,t,r,o);return}if(n[r]>t)break;a=r,r*=2}let i=Math.min(r,s-1);for(;a<=i;){const l=Math.floor((a+i)/2);if(o++,yield es(n,a,i,l,l,t,o),n[l]===t){yield Ct(n,t,l,o);return}n[l]<t?a=l+1:i=l-1}yield Ct(n,t,null,o)}const ba={linear:{name:"Linear Search",generator:hm,description:"Scans the array from left to right, comparing each element to the target until a match is found or every element has been checked.",complexity:{best:"O(1)",average:"O(n)",worst:"O(n)",space:"O(1)"}},binary:{name:"Binary Search",generator:pm,description:"Repeatedly compares the target to the middle element of a sorted array and discards the half that cannot contain it, halving the search range each step.",complexity:{best:"O(1)",average:"O(log n)",worst:"O(log n)",space:"O(1)"}},jump:{name:"Jump Search",generator:fm,description:"Advances through a sorted array in fixed-size blocks of about √n, testing only the last element of each block, then falls back to a linear scan of the block where the target must lie.",complexity:{best:"O(1)",average:"O(√n)",worst:"O(√n)",space:"O(1)"}},interpolation:{name:"Interpolation Search",generator:mm,description:"Estimates where the target should be by linearly interpolating between the values at the low and high ends of the search range, rather than always probing the midpoint like binary search.",complexity:{best:"O(1)",average:"O(log log n)",worst:"O(n)",space:"O(1)"}},exponential:{name:"Exponential Search",generator:gm,description:"Doubles a bound (1, 2, 4, 8, ...) until it overshoots the target, then binary searches within the range that doubling identified.",complexity:{best:"O(1)",average:"O(log n)",worst:"O(log n)",space:"O(1)"}}},_s=(e,t,n)=>({visited:[...e],frontier:[...t],current:n,path:[],done:!1}),Ge=(e,t)=>({visited:[...e],frontier:[],current:null,path:[...t],done:!0}),Es=[[-1,0],[1,0],[0,-1],[0,1]],Qe=(e,t)=>`${e},${t}`;function Cs(e){const t=e.length,n=t>0?e[0].length:0,s=(a,r)=>a>=0&&a<t&&r>=0&&r<n;return{rows:t,cols:n,inBounds:s,isOpen:(a,r)=>s(a,r)&&e[a][r]===0}}function ho(e,t){const n=[t];let s=Qe(t.row,t.col);for(;e.has(s);){const o=e.get(s);n.push(o),s=Qe(o.row,o.col)}return n.reverse()}function*bm(e,t,n){const{isOpen:s}=Cs(e);if(!s(t.row,t.col)||!s(n.row,n.col)){yield Ge([],[]);return}const o=new Map,a=new Set([Qe(t.row,t.col)]),r=[],i=[t];for(;i.length>0;){const l=i.shift();if(r.push(l),yield _s(r,i,l),l.row===n.row&&l.col===n.col){yield Ge(r,ho(o,n));return}for(const[c,d]of Es){const u=l.row+c,h=l.col+d;if(!s(u,h))continue;const p=Qe(u,h);a.has(p)||(a.add(p),o.set(p,l),i.push({row:u,col:h}))}}yield Ge(r,[])}function*vm(e,t,n){const{isOpen:s}=Cs(e);if(!s(t.row,t.col)||!s(n.row,n.col)){yield Ge([],[]);return}const o=new Map,a=new Set([Qe(t.row,t.col)]),r=[],i=[t];for(;i.length>0;){const l=i.pop();if(r.push(l),yield _s(r,i,l),l.row===n.row&&l.col===n.col){yield Ge(r,ho(o,n));return}for(const[c,d]of Es){const u=l.row+c,h=l.col+d;if(!s(u,h))continue;const p=Qe(u,h);a.has(p)||(a.add(p),o.set(p,l),i.push({row:u,col:h}))}}yield Ge(r,[])}function*ym(e,t,n){const{isOpen:s}=Cs(e);if(!s(t.row,t.col)||!s(n.row,n.col)){yield Ge([],[]);return}const o=Qe(t.row,t.col),a=new Map([[o,0]]),r=new Map,i=new Set,l=new Map([[o,t]]),c=[];for(;l.size>0;){let d=null,u=null,h=1/0;for(const[p,g]of l){const b=a.get(p);b<h&&(h=b,d=p,u=g)}if(l.delete(d),i.add(d),c.push(u),yield _s(c,[...l.values()],u),u.row===n.row&&u.col===n.col){yield Ge(c,ho(r,n));return}for(const[p,g]of Es){const b=u.row+p,w=u.col+g;if(!s(b,w))continue;const v=Qe(b,w);if(i.has(v))continue;const x=h+1;x<(a.get(v)??1/0)&&(a.set(v,x),r.set(v,u),l.set(v,{row:b,col:w}))}}yield Ge(c,[])}function ml(e,t,n){return Math.abs(e-n.row)+Math.abs(t-n.col)}function*wm(e,t,n){const{isOpen:s}=Cs(e);if(!s(t.row,t.col)||!s(n.row,n.col)){yield Ge([],[]);return}const o=Qe(t.row,t.col),a=new Map([[o,0]]),r=new Map([[o,ml(t.row,t.col,n)]]),i=new Map,l=new Set,c=new Map([[o,t]]),d=[];for(;c.size>0;){let u=null,h=null,p=1/0;for(const[b,w]of c){const v=r.get(b)??1/0;v<p&&(p=v,u=b,h=w)}if(c.delete(u),l.add(u),d.push(h),yield _s(d,[...c.values()],h),h.row===n.row&&h.col===n.col){yield Ge(d,ho(i,n));return}const g=a.get(u);for(const[b,w]of Es){const v=h.row+b,x=h.col+w;if(!s(v,x))continue;const _=Qe(v,x);if(l.has(_))continue;const E=g+1;E<(a.get(_)??1/0)&&(a.set(_,E),r.set(_,E+ml(v,x,n)),i.set(_,h),c.set(_,{row:v,col:x}))}}yield Ge(d,[])}function*xm(e,t,n){const{rows:s,cols:o,isOpen:a}=Cs(e);if(!a(t.row,t.col)||!a(n.row,n.col)){yield Ge([],[]);return}const r=[];for(let d=0;d<s;d++)for(let u=0;u<o;u++)a(d,u)&&r.push({row:d,col:u});const i=new Map([[Qe(t.row,t.col),0]]),l=new Map,c=[t];for(let d=0;d<r.length-1;d++){const u=[];for(const h of r){const p=i.get(Qe(h.row,h.col));if(p!==void 0)for(const[g,b]of Es){const w=h.row+g,v=h.col+b;if(!a(w,v))continue;const x=Qe(w,v),_=p+1,E=i.get(x);E!==void 0&&_>=E||(E===void 0&&c.push({row:w,col:v}),i.set(x,_),l.set(x,h),u.push({row:w,col:v}),yield _s(c,u,{row:w,col:v}))}}if(u.length===0)break}if(!i.has(Qe(n.row,n.col))){yield Ge(c,[]);return}yield Ge(c,ho(l,n))}const km=600;function*$m(e,t,n){const{rows:s,cols:o,isOpen:a}=Cs(e);if(!a(t.row,t.col)||!a(n.row,n.col)){yield Ge([],[]);return}const r=[],i=new Map;for(let w=0;w<s;w++)for(let v=0;v<o;v++)a(w,v)&&(i.set(Qe(w,v),r.length),r.push({row:w,col:v}));const l=r.length;if(l>km){yield Ge([],[]);return}const c=new Float64Array(l*l).fill(1/0),d=new Int32Array(l*l).fill(-1);for(let w=0;w<l;w++){c[w*l+w]=0,d[w*l+w]=w;const{row:v,col:x}=r[w];for(const[_,E]of Es){const R=i.get(Qe(v+_,x+E));R!==void 0&&(c[w*l+R]=1,d[w*l+R]=R)}}const u=i.get(Qe(t.row,t.col)),h=i.get(Qe(n.row,n.col)),p=()=>{const w=[];for(let v=0;v<l;v++)c[u*l+v]!==1/0&&w.push(r[v]);return w};for(let w=0;w<l;w++){const v=w*l,x=[];for(let _=0;_<l;_++){const E=_*l,R=c[E+w];if(R!==1/0)for(let H=0;H<l;H++){const K=R+c[v+H];K>=c[E+H]||(c[E+H]=K,d[E+H]=d[E+w],_===u&&x.push(r[H]))}}yield _s(p(),[r[w],...x],r[w])}if(d[u*l+h]===-1){yield Ge(p(),[]);return}const g=[r[u]];let b=u;for(;b!==h;)b=d[b*l+h],g.push(r[b]);yield Ge(p(),g)}const va={bfs:{name:"BFS",generator:bm,description:"Explores the grid ring by ring using a FIFO queue. Guarantees the shortest path on this unweighted grid, since every step costs the same.",complexity:{best:"O(rows×cols)",average:"O(rows×cols)",worst:"O(rows×cols)",space:"O(rows×cols)"}},dfs:{name:"DFS",generator:vm,description:"Dives down one path as far as possible before backtracking. Finds *a* connected path to the goal but does NOT guarantee the shortest one.",complexity:{best:"O(rows×cols)",average:"O(rows×cols)",worst:"O(rows×cols)",space:"O(rows×cols)"}},dijkstra:{name:"Dijkstra",generator:ym,description:"Settles the unvisited cell with the smallest known distance each round (uniform edge weight of 1). This implementation selects that cell with a plain array scan rather than a binary heap, so it is honestly O((rows×cols)²) worst case, not the idealized heap-backed O(E log V).",complexity:{best:"O((rows×cols)²)",average:"O((rows×cols)²)",worst:"O((rows×cols)²)",space:"O(rows×cols)"}},astar:{name:"A*",generator:wm,description:"Like Dijkstra, but prioritizes cells by distance-so-far plus a Manhattan-distance estimate to the goal, so it usually expands far fewer cells. Still selects the next cell via a plain array scan, so the worst case remains O((rows×cols)²), same as this Dijkstra implementation — the heuristic helps in practice, not in the asymptotic bound.",complexity:{best:"O(rows×cols)",average:"O((rows×cols)²)",worst:"O((rows×cols)²)",space:"O(rows×cols)"}},bellmanFord:{name:"Bellman-Ford",generator:xm,description:"Sweeps the entire edge list over and over, letting better distances trickle one hop further per pass, until a whole pass changes nothing. It reaches the same answer as Dijkstra far more slowly and with no priority queue at all — watch the frontier collapse and rebuild to see where one pass ends and the next begins. Unlike the four searches above it never stops early at the goal: it has no way to know a distance is final until the sweeps settle, so it always solves for every reachable cell.",complexity:{best:"O(rows×cols)",average:"O((rows+cols)×rows×cols)",worst:"O((rows×cols)²)",space:"O(rows×cols)"}},floydWarshall:{name:"Floyd-Warshall",generator:$m,description:"The all-pairs algorithm: instead of searching, it fills a full every-cell-to-every-cell distance table by letting each cell in turn act as an intermediate stop. The single amber cell marching through the grid is that pivot; the answer to this particular query is one row of the table, read out at the end. Genuinely cubic — it does roughly 30 million relaxations on this grid to answer a question BFS answers in 375 — and it is here to show that shape, not to compete.",complexity:{best:"O((rows×cols)³)",average:"O((rows×cols)³)",worst:"O((rows×cols)³)",space:"O((rows×cols)²)"}}};function*Sm(e,t){const n=[],s=new Set,o=[];if(!e.has(t)){yield{visited:n,frontier:[],current:null,done:!0};return}for(o.push(t),s.add(t);o.length>0;){const a=o.shift();n.push(a);for(const r of e.get(a)??[])s.has(r)||(s.add(r),o.push(r));yield{visited:[...n],frontier:[...o],current:a,done:!1}}yield{visited:[...n],frontier:[],current:null,done:!0}}function*_m(e,t){const n=[],s=new Set,o=[];if(!e.has(t)){yield{visited:n,frontier:[],current:null,done:!0};return}for(o.push(t);o.length>0;){const a=o.pop();if(s.has(a))continue;s.add(a),n.push(a);const r=e.get(a)??[];for(let i=r.length-1;i>=0;i--){const l=r[i];s.has(l)||o.push(l)}yield{visited:[...n],frontier:[...o],current:a,done:!1}}yield{visited:[...n],frontier:[],current:null,done:!0}}function*Em(e,t){const n=[],s=new Set;if(!e.has(t)){yield{visited:n,frontier:[],current:null,done:!0};return}const o=[t,...[...e.keys()].filter(a=>a!==t)];for(const a of o){if(s.has(a))continue;const r=[[a,null]];for(;r.length>0;){const[i,l]=r.pop();if(s.has(i))continue;s.add(i),n.push(i);const c=e.get(i)??[];let d=!1;for(let u=c.length-1;u>=0;u--){const h=c[u];if(!d&&h===l){d=!0;continue}if(s.has(h)){yield{visited:[...n],frontier:[],current:h,done:!0};return}r.push([h,i])}yield{visited:[...n],frontier:r.map(([u])=>u),current:i,done:!1}}}yield{visited:[...n],frontier:[],current:null,done:!0}}function*Cm(e,t){const n=[],s=new Set,o=new Map;if(!e.has(t)){yield{visited:n,frontier:[],current:null,done:!0};return}const a=[t,...[...e.keys()].filter(r=>r!==t)];for(const r of a){if(s.has(r))continue;const i=[r];for(s.add(r),o.set(r,0);i.length>0;){const l=i.shift();n.push(l);const c=o.get(l),d=c===0?1:0;for(const u of e.get(l)??[])if(!s.has(u))s.add(u),o.set(u,d),i.push(u);else if(o.get(u)===c){yield{visited:[...n],frontier:[...i],current:u,done:!0};return}yield{visited:[...n],frontier:[...i],current:l,done:!1}}}yield{visited:[...n],frontier:[],current:null,done:!0}}const ya={bfs:{name:"BFS Traversal",generator:Sm,description:"Explores the graph level by level from the start node, visiting every neighbor of the current node before moving deeper, using a queue to track the frontier.",complexity:{time:"O(V + E)",space:"O(V)"}},dfs:{name:"DFS Traversal",generator:_m,description:"Explores as far as possible down one branch from the start node before backtracking, using a stack to track nodes still waiting to be explored.",complexity:{time:"O(V + E)",space:"O(V)"}},"cycle-detection":{name:"Cycle Detection",generator:Em,description:"Walks the graph depth-first looking for an edge back to an already-visited node other than the one just arrived from — undirected only, and sweeps every component, not just the one the start node reaches, since a cycle elsewhere still counts.",complexity:{time:"O(V + E)",space:"O(V)"}},"bipartite-check":{name:"Bipartite Check",generator:Cm,description:"Attempts to 2-colour the graph breadth-first, alternating colour with every hop; finds no valid colouring exists the moment an edge connects two same-coloured nodes. Checks every component, since one component alone being bipartite says nothing about the rest.",complexity:{time:"O(V + E)",space:"O(V)"}}},Qn=1/0,gr=900,Am=2e3;function Ko(e,t){const n=e;if(n.kind!==t.kind)return`This algorithm needs a ${n.kind} input.`;const s=n.validate(t);if(s)return s;const{rows:o,cols:a}=n.dims(t),r=o*a;return r>gr?`That table would be ${o} x ${a} = ${r} cells; the limit is ${gr}.`:null}function xu(e,t){const n=e,s=t.kind===n.kind?t:n.defaults;return{input:s,recurrence:n.recurrence,axes:n.axes(s),dims:n.dims(s),naiveCalls:n.naiveCalls(s),depsOf:(o,a,r)=>n.depsOf(s,o,a,r),generator:()=>n.generator(s)}}function Pn(e,t){return{table:Array.from({length:e},()=>new Array(t).fill(null)),path:[],cellsFilled:0}}function xt(e,t,n,s){e.table[t][n]===null&&(e.cellsFilled+=1),e.table[t][n]=s}function Tt(e,t){e.path.push({row:t.row,col:t.col})}function os(e){return{row:e.row,col:e.col}}function ku(e){return e.map(t=>[...t])}function Ce(e,t,n,s,o,a){return{table:ku(e.table),cursor:t,deps:n,chosen:s,explain:o,path:[...e.path],result:null,cellsFilled:e.cellsFilled,done:!1,line:a}}function Fn(e,t,n,s){return{table:ku(e.table),cursor:null,deps:[],chosen:null,explain:n,path:[...e.path],result:t,cellsFilled:e.cellsFilled,done:!0,line:s}}function We(e,t,n,s){return{row:t,col:n,label:s,value:e[t][n]}}function kt(e,t){let n=null;for(const s of e)(n===null||(t==="max"?s.score>n.score:s.score<n.score))&&(n=s);return n}function ts(e){return e===null?"·":e===Qn?"∞":String(e)}function Je(e){return`dp[${e}]`}function ye(e,t){return`dp[${e}][${t}]`}function As(e,t){return`${e}(${t.map(n=>n.text).join(", ")})`}function Ht(e,t,n){return`${e} = ${t} = ${ts(n)}`}function _n(e,t,n){return`${e} = ${ts(t)}  (${n})`}const br=Number.MAX_SAFE_INTEGER;function dt(e,t){const n=e+t;return n>=br?br:n}function $u(e){return e>=br}function gl(e){return $u(e)?"> 9.0e15":e<1e6?e.toLocaleString():e.toExponential(1)}function Tm(e){if(e<0)return 0;const t=[1,1];for(let n=2;n<=e;n++)t[n]=dt(1,dt(t[n-1],t[n-2]));return t[Math.min(e,t.length-1)]}function Om(e,t){if(t<0)return 0;const n=new Array(t+1).fill(0);n[0]=1;for(let s=1;s<=t;s++){let o=1;for(const a of e)a>0&&a<=s&&(o=dt(o,n[s-a]));n[s]=o}return n[t]}function Mm(e){const t=e.length,n=new Array(t).fill(1);let s=0;for(let o=0;o<t;o++){let a=1;for(let r=0;r<o;r++)e[r]<e[o]&&(a=dt(a,n[r]));n[o]=a,s=dt(s,a)}return s}function Su(e,t){if(t<0)return 0;let n=new Array(t+1).fill(1);for(const s of e){const o=new Array(t+1).fill(0);for(let a=0;a<=t;a++){let r=dt(1,n[a]);s>=0&&s<=a&&(r=dt(r,n[a-s])),o[a]=r}n=o}return n[t]}function Im(e,t){const n=e.length,s=t.length;let o=new Array(s+1).fill(1);for(let a=1;a<=n;a++){const r=new Array(s+1).fill(1);for(let i=1;i<=s;i++)r[i]=e[a-1]===t[i-1]?dt(1,o[i-1]):dt(1,dt(o[i],r[i-1]));o=r}return o[s]}function jm(e,t){const n=e.length,s=t.length;let o=new Array(s+1).fill(1);for(let a=1;a<=n;a++){const r=new Array(s+1).fill(1);for(let i=1;i<=s;i++)e[a-1]===t[i-1]?r[i]=dt(1,o[i-1]):r[i]=dt(1,dt(o[i-1],dt(o[i],r[i-1])));o=r}return o[s]}function Rm(e){if(e<=0)return 0;const t=Array.from({length:e},()=>new Array(e).fill(1));for(let n=2;n<=e;n++)for(let s=0;s+n-1<e;s++){const o=s+n-1;let a=1;for(let r=s;r<o;r++)a=dt(a,dt(t[s][r],t[r+1][o]));t[s][o]=a}return t[0][e-1]}function _u(e,t){if(e<2)return[];const n=We(t,0,e-1,"f(k-1)"),s=We(t,0,e-2,"f(k-2)");return[{deps:[n],score:n.value??0,text:`${Je(e-1)}=${n.value??0}`},{deps:[s],score:s.value??0,text:`${Je(e-2)}=${s.value??0}`}]}function Dm(e,t,n,s){return _u(n,s).flatMap(o=>o.deps)}function*Lm(e){const t=e.n,n=Pn(1,t+1);for(let a=0;a<=t;a++){if(a<2){xt(n,0,a,a);const u={row:0,col:a},h=_n(Je(a),a,"base case");yield Ce(n,u,[],null,h,0);continue}const r=_u(a,n.table),i=r.flatMap(u=>u.deps),l=r[0].score+r[1].score;xt(n,0,a,l);const c={row:0,col:a},d=Ht(Je(a),r.map(u=>u.text).join(" + "),l);yield Ce(n,c,i,null,d,1)}for(let a=t;a>=0;a--){Tt(n,{row:0,col:a});const r=`${Je(a)} = ${n.table[0][a]} contributed to every later cell`;yield Ce(n,null,[],null,r,2)}const s=n.table[0][t]??0,o=`fib(${t}) = ${s}`;yield Fn(n,o,`${Je(t)} = ${s}`,3)}const Nm={kind:"scalar",defaults:{kind:"scalar",n:12},recurrence:"dp[k] = dp[k-1] + dp[k-2]",axes:e=>({rowHeaders:["fib(k)"],colHeaders:Array.from({length:e.n+1},(t,n)=>String(n)),rowTitle:"",colTitle:"k"}),dims:e=>({rows:1,cols:e.n+1,fillable:e.n+1}),validate:e=>Number.isInteger(e.n)&&e.n>=0&&e.n<=40?null:"n must be a whole number from 0 to 40.",depsOf:Dm,generator:Lm,naiveCalls:e=>Tm(e.n)};function vr(e,t,n){if(t===0)return[];const s=[];for(const o of e.coins){if(o>t)continue;const a=We(n,0,t-o,`coin ${o}`),r=a.value??Qn,i=r===Qn?Qn:r+1;s.push({deps:[a],score:i,text:`1+${Je(t-o)}=${ts(i)}`})}return s}function Pm(e,t,n,s){return vr(e,n,s).flatMap(o=>o.deps)}function*Fm(e){const{amount:t}=e,n=Pn(1,t+1);xt(n,0,0,0),yield Ce(n,{row:0,col:0},[],null,_n(Je(0),0,"zero coins make 0"),0);for(let l=1;l<=t;l++){const c=vr(e,l,n.table),d=c.flatMap(w=>w.deps),u=kt(c,"min"),h=u===null?Qn:u.score;xt(n,0,l,h);const p={row:0,col:l},g=u!==null&&h!==Qn?os(u.deps[0]):null,b=c.length===0?_n(Je(l),h,"no coin is small enough"):Ht(Je(l),As("min",c),h);yield Ce(n,p,d,g,b,2)}const s=[];let o=t;const a=n.table[0][t]!==Qn;if(a){Tt(n,{row:0,col:o});const l=`start at ${Je(o)} = ${ts(n.table[0][o])}`;for(yield Ce(n,null,[],null,l,3);o>0;){const c=kt(vr(e,o,n.table),"min");if(c===null)break;const d=c.deps[0].col,u=o-d;s.push(u),o=d,Tt(n,{row:0,col:o});const h=`take coin ${u} — ${Je(o+u)} came from ${Je(o)}`;yield Ce(n,null,[],null,h,3)}}const r=n.table[0][t],i=a?`${s.join(" + ")} = ${t}  (${s.length} coin${s.length===1?"":"s"})`:`no combination of {${e.coins.join(", ")}} makes ${t}`;yield Fn(n,i,`${Je(t)} = ${ts(r)}`,4)}const Bm={kind:"coins",defaults:{kind:"coins",coins:[1,3,4],amount:11},recurrence:"dp[a] = 1 + min(dp[a - c]) over coins c <= a",axes:e=>({rowHeaders:["min coins"],colHeaders:Array.from({length:e.amount+1},(t,n)=>String(n)),rowTitle:"",colTitle:"amount"}),dims:e=>({rows:1,cols:e.amount+1,fillable:e.amount+1}),validate:e=>e.coins.length===0?"Enter at least one coin.":e.coins.some(t=>!Number.isInteger(t)||t<1)?"Coin values must be whole numbers of at least 1.":new Set(e.coins).size!==e.coins.length?"Coin values must be distinct.":!Number.isInteger(e.amount)||e.amount<0?"Amount must be 0 or more.":null,depsOf:Pm,generator:Fm,naiveCalls:e=>Om(e.coins,e.amount)};function yr(e,t,n){const s=e.values,o=[];for(let a=0;a<t;a++){if(s[a]>=s[t])continue;const r=We(n,0,a,`a[${a}]=${s[a]}`);o.push({deps:[r],score:(r.value??0)+1,text:`${Je(a)}=${r.value??0}`})}return o}function Vm(e,t,n,s){return yr(e,n,s).flatMap(o=>o.deps)}function*Hm(e){const t=e.values,n=t.length,s=Pn(1,n);for(let d=0;d<n;d++){const u=yr(e,d,s.table),h=u.flatMap(w=>w.deps),p=kt(u,"max"),g=p===null?1:p.score;xt(s,0,d,g);const b={row:0,col:d};if(p===null){const w=_n(Je(d),1,`nothing to the left is smaller than ${t[d]}`);yield Ce(s,b,h,null,w,0)}else{const w=`1 + ${As("max",u)}`,v=Ht(Je(d),w,g);yield Ce(s,b,h,os(p.deps[0]),v,2)}}let o=-1;for(let d=0;d<n;d++)(o===-1||(s.table[0][d]??0)>(s.table[0][o]??0))&&(o=d);const a=[];let r=o;for(;r>=0;){a.push(r),Tt(s,{row:0,col:r});const d=`a[${r}]=${t[r]} is in the subsequence (${Je(r)}=${s.table[0][r]})`;yield Ce(s,null,[],null,d,3);const u=kt(yr(e,r,s.table),"max");r=u===null?-1:u.deps[0].col}a.reverse();const i=o===-1?0:s.table[0][o]??0,l=a.map(d=>t[d]).join(", "),c=o===-1?"the sequence is empty":`[${l}]  (length ${i})`;yield Fn(s,c,`longest increasing subsequence has length ${i}`,4)}const zm={kind:"sequence",defaults:{kind:"sequence",values:[3,10,2,1,20,4,6,21,5]},recurrence:"dp[i] = 1 + max(dp[j]) over j < i with a[j] < a[i]",axes:e=>({rowHeaders:["LIS ending here"],colHeaders:e.values.map(String),rowTitle:"",colTitle:"a[i]"}),dims:e=>({rows:1,cols:e.values.length,fillable:e.values.length}),validate:e=>e.values.length===0?"Enter at least one number.":e.values.length>40?"Enter at most 40 numbers.":null,depsOf:Vm,generator:Hm,naiveCalls:e=>Mm(e.values)};function wr(e,t,n,s){if(t===0)return[];const o=e.items[t-1],a=We(s,t-1,n,"skip"),r=[{deps:[a],score:a.value??0,text:`${ye(t-1,n)}=${a.value??0}`}];if(o.weight<=n){const i=We(s,t-1,n-o.weight,"take"),l=(i.value??0)+o.value,c=ye(t-1,n-o.weight);r.push({deps:[i],score:l,text:`${o.value}+${c}=${l}`})}return r}function Um(e,t,n,s){return wr(e,t,n,s).flatMap(o=>o.deps)}function*qm(e){const{items:t,capacity:n}=e,s=t.length+1,o=Pn(s,n+1);for(let h=0;h<=n;h++){xt(o,0,h,0);const p={row:0,col:h},g=_n(ye(0,h),0,"no items to choose from");yield Ce(o,p,[],null,g,0)}for(let h=1;h<s;h++)for(let p=0;p<=n;p++){const g=wr(e,h,p,o.table),b=g.flatMap(R=>R.deps),w=kt(g,"max"),v=w===null?0:w.score;xt(o,h,p,v);const x={row:h,col:p},_=w===null?null:os(w.deps[0]),E=Ht(ye(h,p),As("max",g),v);yield Ce(o,x,b,_,E,4)}const a=[];let r=s-1,i=n;for(Tt(o,{row:r,col:i}),yield Ce(o,null,[],null,`start at ${ye(r,i)} = ${o.table[r][i]}`,5);r>0;){const h=kt(wr(e,r,i,o.table),"max");if(h===null)break;const p=h.deps[0],g=p.label==="take";g&&a.push(r);const b=t[r-1],w=g?`take item #${r} (w=${b.weight}, v=${b.value}) — drop to ${ye(p.row,p.col)}`:`skip item #${r} — ${ye(r,i)} equals ${ye(p.row,p.col)}`;r=p.row,i=p.col,Tt(o,{row:r,col:i}),yield Ce(o,null,[],null,w,5)}a.reverse();const l=a.reduce((h,p)=>h+t[p-1].weight,0),c=o.table[s-1][n]??0,d=a.map(h=>`#${h}`).join(", "),u=a.length?`take {${d}} — weight ${l}/${n}, value ${c}`:`take nothing — no item fits in ${n}`;yield Fn(o,u,`${ye(s-1,n)} = ${c}`,6)}const Km={kind:"items",defaults:{kind:"items",items:[{weight:2,value:3},{weight:3,value:4},{weight:4,value:5},{weight:5,value:8}],capacity:9},recurrence:"dp[i][c] = max(dp[i-1][c], v_i + dp[i-1][c - w_i])",axes:e=>({rowHeaders:["—",...e.items.map((t,n)=>`#${n+1} w${t.weight} v${t.value}`)],colHeaders:Array.from({length:e.capacity+1},(t,n)=>String(n)),rowTitle:"items",colTitle:"capacity"}),dims:e=>{const t=e.items.length+1,n=e.capacity+1;return{rows:t,cols:n,fillable:t*n}},validate:e=>Eu(e,"capacity"),depsOf:Um,generator:qm,naiveCalls:e=>Su(e.items.map(t=>t.weight),e.capacity)};function Eu(e,t){return e.items.length===0?"Enter at least one item.":e.items.some(n=>!Number.isInteger(n.weight)||n.weight<1)?"Item weights must be whole numbers of at least 1.":e.items.some(n=>!Number.isInteger(n.value)||n.value<0)?"Item values must be whole numbers of 0 or more.":!Number.isInteger(e.capacity)||e.capacity<0?`The ${t} must be 0 or more.`:null}function xr(e,t,n,s){if(t===0)return[];const o=e.items[t-1],a=We(s,t-1,n,"skip"),r=[{deps:[a],score:a.value??0,text:`${ye(t-1,n)}=${a.value??0}`}];if(o.weight<=n){const i=We(s,t-1,n-o.weight,"take"),l=i.value??0;r.push({deps:[i],score:l,text:`${ye(t-1,n-o.weight)}=${l}`})}return r}function Wm(e,t,n,s){return xr(e,t,n,s).flatMap(o=>o.deps)}function*Gm(e){const{items:t,capacity:n}=e,s=t.length+1,o=Pn(s,n+1);for(let u=0;u<=n;u++){const h=u===0?1:0;xt(o,0,u,h);const p={row:0,col:u},g=_n(ye(0,u),h,u===0?"the empty set sums to 0":"no items yet");yield Ce(o,p,[],null,g,0)}for(let u=1;u<s;u++)for(let h=0;h<=n;h++){const p=xr(e,u,h,o.table),g=p.flatMap(R=>R.deps),b=kt(p,"max"),w=b===null?0:b.score;xt(o,u,h,w);const v={row:u,col:h},x=w===1&&b!==null?os(b.deps[0]):null,_=p.map(R=>R.text).join(" or "),E=Ht(ye(u,h),_,w);yield Ce(o,v,g,x,E,4)}const a=o.table[s-1][n]===1,r=[];let i=s-1,l=n;if(a)for(Tt(o,{row:i,col:l}),yield Ce(o,null,[],null,`start at ${ye(i,l)} = 1`,5);i>0;){const u=kt(xr(e,i,l,o.table),"max");if(u===null||u.score!==1)break;const h=u.deps[0],p=h.label==="take";p&&r.push(i);const g=t[i-1],b=p?`take item #${i} (w=${g.weight}) — drop to ${ye(h.row,h.col)}`:`skip item #${i} — ${ye(h.row,h.col)} is already 1`;i=h.row,l=h.col,Tt(o,{row:i,col:l}),yield Ce(o,null,[],null,b,5)}r.reverse();const c=r.map(u=>t[u-1].weight),d=a?`{${c.join(", ")}} sums to ${n}`:`no subset of {${t.map(u=>u.weight).join(", ")}} sums to ${n}`;yield Fn(o,d,`${ye(s-1,n)} = ${a?1:0}`,6)}const Ym={kind:"items",defaults:{kind:"items",items:[{weight:3,value:0},{weight:34,value:0},{weight:4,value:0},{weight:12,value:0},{weight:5,value:0},{weight:2,value:0}],capacity:9},recurrence:"dp[i][t] = dp[i-1][t] OR dp[i-1][t - w_i]",axes:e=>({rowHeaders:["—",...e.items.map((t,n)=>`#${n+1} w${t.weight}`)],colHeaders:Array.from({length:e.capacity+1},(t,n)=>String(n)),rowTitle:"items",colTitle:"target"}),dims:e=>{const t=e.items.length+1,n=e.capacity+1;return{rows:t,cols:n,fillable:t*n}},validate:e=>Eu(e,"target"),depsOf:Wm,generator:Gm,naiveCalls:e=>Su(e.items.map(t=>t.weight),e.capacity)};function kr(e,t,n,s){if(t===0||n===0)return[];if(e.a[t-1]===e.b[n-1]){const r=We(s,t-1,n-1,"match"),i=(r.value??0)+1;return[{deps:[r],score:i,text:`1+${ye(t-1,n-1)}=${i}`}]}const o=We(s,t-1,n,"drop from a"),a=We(s,t,n-1,"drop from b");return[{deps:[o],score:o.value??0,text:`${ye(t-1,n)}=${o.value??0}`},{deps:[a],score:a.value??0,text:`${ye(t,n-1)}=${a.value??0}`}]}function Xm(e,t,n,s){return kr(e,t,n,s).flatMap(o=>o.deps)}function*Jm(e){const{a:t,b:n}=e,s=t.length+1,o=n.length+1,a=Pn(s,o);for(let h=0;h<s;h++)for(let p=0;p<o;p++){if(h===0||p===0){xt(a,h,p,0);const E={row:h,col:p},R=_n(ye(h,p),0,"one side is empty");yield Ce(a,E,[],null,R,0);continue}const g=kr(e,h,p,a.table),b=g.flatMap(E=>E.deps),w=kt(g,"max"),v=w===null?0:w.score;xt(a,h,p,v);const x={row:h,col:p},_=w===null?null:os(w.deps[0]);if(t[h-1]===n[p-1]){const E=Ht(ye(h,p),g[0].text,v);yield Ce(a,x,b,_,E,2)}else{const E=Ht(ye(h,p),As("max",g),v);yield Ce(a,x,b,_,E,3)}}const r=[];let i=s-1,l=o-1;for(Tt(a,{row:i,col:l}),yield Ce(a,null,[],null,`start at ${ye(i,l)} = ${a.table[i][l]}`,4);i>0&&l>0;){const h=kt(kr(e,i,l,a.table),"max");if(h===null)break;const p=h.deps[0],g=p.label==="match";g&&r.push(t[i-1]);const b=g?`'${t[i-1]}' matches — take it and step diagonally to ${ye(p.row,p.col)}`:`${p.label} — ${ye(i,l)} inherits ${ye(p.row,p.col)}`;i=p.row,l=p.col,Tt(a,{row:i,col:l}),yield Ce(a,null,[],null,b,4)}r.reverse();const c=a.table[s-1][o-1]??0,d=r.join(""),u=c===0?"no common subsequence":`"${d}"  (length ${c})`;yield Fn(a,u,`${ye(s-1,o-1)} = ${c}`,5)}function Cu(e){return e.a.length===0||e.b.length===0?"Both strings need at least one character.":e.a.length>28||e.b.length>28?"Each string may be at most 28 characters.":/\s/.test(e.a)||/\s/.test(e.b)?"Whitespace is not allowed.":null}const Qm={kind:"strings2",defaults:{kind:"strings2",a:"AGGTAB",b:"GXTXAYB"},recurrence:"dp[i][j] = match ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1])",axes:e=>({rowHeaders:["ε",...e.a.split("")],colHeaders:["ε",...e.b.split("")],rowTitle:"a",colTitle:"b"}),dims:e=>{const t=e.a.length+1,n=e.b.length+1;return{rows:t,cols:n,fillable:t*n}},validate:Cu,depsOf:Xm,generator:Jm,naiveCalls:e=>Im(e.a,e.b)};function $r(e,t,n,s){if(t===0&&n===0)return[];if(n===0){const i=We(s,t-1,0,"delete"),l=(i.value??0)+1;return[{deps:[i],score:l,text:`1+${ye(t-1,0)}=${l}`}]}if(t===0){const i=We(s,0,n-1,"insert"),l=(i.value??0)+1;return[{deps:[i],score:l,text:`1+${ye(0,n-1)}=${l}`}]}if(e.a[t-1]===e.b[n-1]){const i=We(s,t-1,n-1,"match"),l=i.value??0;return[{deps:[i],score:l,text:`${ye(t-1,n-1)}=${l}`}]}const o=We(s,t-1,n-1,"substitute"),a=We(s,t-1,n,"delete"),r=We(s,t,n-1,"insert");return[{deps:[o],score:(o.value??0)+1,text:`1+${ye(t-1,n-1)}=${(o.value??0)+1}`},{deps:[a],score:(a.value??0)+1,text:`1+${ye(t-1,n)}=${(a.value??0)+1}`},{deps:[r],score:(r.value??0)+1,text:`1+${ye(t,n-1)}=${(r.value??0)+1}`}]}function Zm(e,t,n,s){return $r(e,t,n,s).flatMap(o=>o.deps)}function eg(e,t,n){return e==="match"?`keep '${t}'`:e==="substitute"?`sub '${t}'→'${n}'`:e==="delete"?`del '${t}'`:`ins '${n}'`}function*tg(e){const{a:t,b:n}=e,s=t.length+1,o=n.length+1,a=Pn(s,o);for(let h=0;h<s;h++)for(let p=0;p<o;p++){const g=$r(e,h,p,a.table),b=g.flatMap(E=>E.deps),w=kt(g,"min"),v=w===null?0:w.score;xt(a,h,p,v);const x={row:h,col:p},_=w===null?null:os(w.deps[0]);if(h===0&&p===0){const E=_n(ye(0,0),0,"both prefixes are empty");yield Ce(a,x,b,null,E,0)}else if(h===0||p===0){const E=h===0?"insertions":"deletions",R=Ht(ye(h,p),`${g[0].text}`,v)+`  (${E} only)`;yield Ce(a,x,b,_,R,0)}else if(t[h-1]===n[p-1]){const E=Ht(ye(h,p),g[0].text,v)+`  ('${t[h-1]}' matches)`;yield Ce(a,x,b,_,E,2)}else{const E=Ht(ye(h,p),As("min",g),v);yield Ce(a,x,b,_,E,3)}}const r=[];let i=s-1,l=o-1;for(Tt(a,{row:i,col:l}),yield Ce(a,null,[],null,`start at ${ye(i,l)} = ${a.table[i][l]}`,4);i>0||l>0;){const h=kt($r(e,i,l,a.table),"min");if(h===null)break;const p=h.deps[0],g=i>0?t[i-1]:"",b=l>0?n[l-1]:"",w=eg(p.label,g,b);r.push(w),i=p.row,l=p.col,Tt(a,{row:i,col:l}),yield Ce(a,null,[],null,`${w} — step to ${ye(i,l)}`,4)}r.reverse();const c=a.table[s-1][o-1]??0,d=r.filter(h=>!h.startsWith("keep")),u=c===0?"already identical — 0 edits":`${d.join(", ")}  (${c} edits)`;yield Fn(a,u,`${ye(s-1,o-1)} = ${c}`,5)}const ng={kind:"strings2",defaults:{kind:"strings2",a:"kitten",b:"sitting"},recurrence:"dp[i][j] = match ? dp[i-1][j-1] : 1 + min(sub, del, ins)",axes:e=>({rowHeaders:["ε",...e.a.split("")],colHeaders:["ε",...e.b.split("")],rowTitle:"a",colTitle:"b"}),dims:e=>{const t=e.a.length+1,n=e.b.length+1;return{rows:t,cols:n,fillable:t*n}},validate:Cu,depsOf:Zm,generator:tg,naiveCalls:e=>jm(e.a,e.b)};function ai(e,t,n,s){if(t>=n)return[];const o=e.dims,a=[];for(let r=t;r<n;r++){const i=We(s,t,r,`split at k=${r}`),l=We(s,r+1,n,`split at k=${r}`),c=o[t]*o[r+1]*o[n+1],d=(i.value??0)+(l.value??0)+c;a.push({deps:[i,l],score:d,text:`k=${r}:${d}`})}return a}function sg(e,t,n,s){return ai(e,t,n,s).flatMap(o=>o.deps)}function*Sr(e,t,n,s){if(Tt(t,{row:n,col:s}),n===s){const c=`A${n+1}`;return yield Ce(t,null,[],null,`${c} on its own costs nothing`,4),c}const o=kt(ai(e,n,s,t.table),"min");if(o===null)return`A${n+1}..A${s+1}`;const a=o.deps[0].col,r=`split A${n+1}..A${s+1} after A${a+1} — cost ${o.score}`;yield Ce(t,null,[],null,r,4);const i=yield*Sr(e,t,n,a),l=yield*Sr(e,t,a+1,s);return`(${i}${l})`}function*og(e){const n=e.dims.length-1,s=Pn(n,n);for(let i=0;i<n;i++){xt(s,i,i,0);const l={row:i,col:i},c=_n(ye(i,i),0,`A${i+1} alone needs no multiplication`);yield Ce(s,l,[],null,c,0)}for(let i=2;i<=n;i++)for(let l=0;l+i-1<n;l++){const c=l+i-1,d=ai(e,l,c,s.table),u=d.flatMap(v=>v.deps),h=kt(d,"min"),p=h===null?0:h.score;xt(s,l,c,p);const g={row:l,col:c},b=h===null?null:os(h.deps[0]),w=Ht(ye(l,c),As("min",d),p);yield Ce(s,g,u,b,w,2)}const o=yield*Sr(e,s,0,n-1),a=s.table[0][n-1]??0,r=`${o} — ${a.toLocaleString()} scalar multiplications`;yield Fn(s,r,`${ye(0,n-1)} = ${a}`,5)}const ag={kind:"chain",defaults:{kind:"chain",dims:[40,20,30,10,30]},recurrence:"dp[i][j] = min over k of dp[i][k] + dp[k+1][j] + d[i]*d[k+1]*d[j+1]",axes:e=>{const t=Math.max(0,e.dims.length-1),n=Array.from({length:t},(s,o)=>`A${o+1}`);return{rowHeaders:n,colHeaders:n,rowTitle:"i",colTitle:"j"}},dims:e=>{const t=Math.max(0,e.dims.length-1);return{rows:t,cols:t,fillable:t*(t+1)/2}},validate:e=>e.dims.length<2?"Enter at least two dimensions (one matrix).":e.dims.some(t=>!Number.isInteger(t)||t<1)?"Dimensions must be whole numbers of at least 1.":e.dims.length>31?"Enter at most 31 dimensions (30 matrices).":null,depsOf:sg,generator:og,naiveCalls:e=>Rm(Math.max(0,e.dims.length-1))},an={fib:{...Nm,name:"Fibonacci",description:"Fills one row left to right, each cell the sum of the two before it. The smallest example of the whole idea: 40 cells replace 331 million recursive calls.",complexity:{time:"O(n)",space:"O(n)"}},"coin-change":{...Bm,name:"Coin Change",description:"Fewest coins that make each amount from 0 upwards, each cell taking the best of one more coin on top of a smaller amount. Amounts no combination can reach stay at infinity.",complexity:{time:"O(amount × coins)",space:"O(amount)"}},lis:{...zm,name:"Longest Increasing Subsequence",description:"Each cell holds the longest increasing run ending at that element, extending the best smaller element to its left. The answer is the largest cell, not the last one.",complexity:{time:"O(n²)",space:"O(n)"}},knapsack:{...Km,name:"0/1 Knapsack",description:"One row per item, one column per capacity. Each cell chooses between skipping the item and taking it, and the traceback reads those choices straight back out of the table.",complexity:{time:"O(n × capacity)",space:"O(n × capacity)"}},"subset-sum":{...Ym,name:"Subset Sum",description:"Knapsack’s table answering a yes/no question instead: can any subset hit the target exactly? Same shape, same traversal, OR in place of max.",complexity:{time:"O(n × target)",space:"O(n × target)"}},lcs:{...Qm,name:"Longest Common Subsequence",description:"A grid of two strings. Matching characters extend the diagonal by one; mismatches take the better of dropping a character from either side.",complexity:{time:"O(m × n)",space:"O(m × n)"}},"edit-distance":{...ng,name:"Edit Distance",description:"Fewest insert/delete/substitute operations turning one string into the other. Same grid as LCS, but a mismatch forks three ways instead of two.",complexity:{time:"O(m × n)",space:"O(m × n)"}},"matrix-chain":{...ag,name:"Matrix Chain",description:"Where to put the parentheses so a chain of matrix products costs the least. Fills along diagonals rather than row by row, because a cell needs every shorter sub-chain first.",complexity:{time:"O(n³)",space:"O(n²)"}}};class ri{constructor(t){un(this,"n");un(this,"parents");un(this,"ranks");un(this,"sizes");un(this,"findCount",0);un(this,"unionCount",0);un(this,"compressionCount",0);un(this,"componentCount");this.n=Math.max(0,Math.floor(t)),this.parents=Array.from({length:this.n},(n,s)=>s),this.ranks=new Array(this.n).fill(0),this.sizes=new Array(this.n).fill(1),this.componentCount=this.n}get components(){return this.componentCount}get finds(){return this.findCount}get unions(){return this.unionCount}get compressions(){return this.compressionCount}isRoot(t){return this.parents[t]===t}rankOf(t){return this.ranks[t]}sizeOf(t){return this.sizes[t]}pathTo(t){const n=[t];let s=t;for(;this.parents[s]!==s;)s=this.parents[s],n.push(s);return n}completeFind(t){if(this.findCount+=1,t.length===0)return[];const n=t[t.length-1],s=[];for(const o of t)o!==n&&this.parents[o]!==n&&(this.parents[o]=n,s.push(o));return this.compressionCount+=s.length,s}find(t){const n=this.pathTo(t);return this.completeFind(n),n[n.length-1]}rootOf(t){let n=t;for(;this.parents[n]!==n;)n=this.parents[n];return n}link(t,n){if(t===n)return!1;let s=t,o=n;return this.ranks[s]<this.ranks[o]&&([s,o]=[o,s]),this.parents[o]=s,this.sizes[s]+=this.sizes[o],this.ranks[s]===this.ranks[o]&&(this.ranks[s]+=1),this.unionCount+=1,this.componentCount-=1,!0}union(t,n){return this.link(this.find(t),this.find(n))}connected(t,n){return this.find(t)===this.find(n)}isConnected(t,n){return this.rootOf(t)===this.rootOf(n)}maxDepth(){const t=new Array(this.n).fill(-1);let n=0;for(let s=0;s<this.n;s++){const o=[];let a=s;for(;t[a]===-1&&this.parents[a]!==a;)o.push(a),a=this.parents[a];t[a]===-1&&(t[a]=0);let r=t[a];for(;o.length>0;)r+=1,t[o.pop()]=r;r>n&&(n=r)}return n}snapshot(t=[],n=[]){return{parent:[...this.parents],rank:[...this.ranks],setSize:[...this.sizes],findPath:[...t],compressed:[...n],finds:this.findCount,unions:this.unionCount,compressions:this.compressionCount,maxDepth:this.maxDepth()}}}const rg=1;function Wo(e){return e.weight??rg}function _r(e,t){const n=Wo(e)-Wo(t);return n!==0?n:e.id.localeCompare(t.id)}function Au(e){return new Map(e.map((t,n)=>[t.id,n]))}function Tu(e){return e.map(t=>t.label)}function ig(e,t,n){return e===n?t:e}const Ne=Object.freeze([]),pn=(e,t,n,s,o,a,r)=>({kind:"dsu",forest:e.snapshot(o,a),op:t,active:n,explain:s,done:!1,line:r}),lg=(e,t,n)=>({kind:"dsu",forest:e.snapshot(),op:null,active:null,explain:t,done:!0,line:n});function Ou(e){return{dsu:e,considering:null,acceptedEdges:[],rejectedEdges:[],queue:[],totalWeight:0}}const Mt=(e,t,n,s)=>({kind:"mst",forest:e.dsu.snapshot(n),consideringEdge:e.considering,acceptedEdges:[...e.acceptedEdges],rejectedEdges:[...e.rejectedEdges],queue:[...e.queue],totalWeight:e.totalWeight,components:e.dsu.components,explain:t,done:!1,line:s}),Er=(e,t,n)=>({kind:"mst",forest:e.dsu.snapshot(),consideringEdge:null,acceptedEdges:[...e.acceptedEdges],rejectedEdges:[...e.rejectedEdges],queue:[],totalWeight:e.totalWeight,components:e.dsu.components,explain:t,done:!0,line:n});function Cr(e,t,n){const s=e.acceptedEdges.length,o=e.dsu.components,a=e.totalWeight;return t===0?`${n} finished: the graph has no nodes.`:o===1?`${n} finished: spanning tree with ${s} edges (V - 1 = ${t-1}), total weight ${a}.`:`${n} finished: the graph is disconnected, so this is a spanning forest — ${o} components, ${s} edges (V - components = ${t} - ${o}), total weight ${a}. No spanning tree exists.`}function Mu(e,t,n){return`${e[t]??t} — ${e[n]??n}`}function*cg(e,t){const n=Math.max(0,Math.floor(e)),s=new ri(n),o=h=>h!==void 0&&h>=0&&h<n,a=t.filter(h=>h.kind==="union"?o(h.a)&&o(h.b):o(h.a)),r=t.length-a.length,i=r>0?` (${r} operation(s) skipped: node out of range)`:"",l=`${n} singleton sets — every node is its own parent, every rank 0${i}.`;yield pn(s,null,null,l,Ne,Ne,0);function*c(h,p){const g=s.pathTo(p),b=`find(${p}): walking up from ${p} to its root.`;yield pn(s,h,p,b,[p],Ne,1);for(let _=1;_<g.length;_++){const E=g[_],R=g.slice(0,_+1),K=_===g.length-1?`${E} is its own parent — that is the root of ${p}'s set.`:`parent[${g[_-1]}] = ${E}, still not a root — keep walking.`;yield pn(s,h,E,K,R,Ne,2)}const w=g[g.length-1],v=s.completeFind(g),x=v.length===0?`Nothing to compress: ${p} already pointed straight at root ${w}.`:`Path compression: ${v.join(", ")} now point straight at root ${w}.`;return yield pn(s,h,w,x,g,v,3),w}for(const h of a){if(h.kind==="find"){yield*c(h,h.a);continue}const p=h.a,g=h.b,b=`union(${p}, ${g}): find both roots first.`;yield pn(s,h,p,b,Ne,Ne,4);const w=yield*c(h,p),v=yield*c(h,g),x=`Roots are ${w} and ${v}.`;if(yield pn(s,h,v,x,Ne,Ne,5),w===v){const D=`${p} and ${g} are already in the same set — union does nothing.`;yield pn(s,h,w,D,Ne,Ne,6);continue}const _=s.rankOf(w),E=s.rankOf(v),R=_===E;s.link(w,v);const H=_>=E?w:v,V=`rank[${w}]=${_}, rank[${v}]=${E} — hang ${H===w?v:w} under ${H}.`;if(yield pn(s,h,H,V,Ne,Ne,7),R){const D=`Ranks were equal, so rank[${H}] goes up to ${_+1}.`;yield pn(s,h,H,D,Ne,Ne,8)}}const u=`Script finished: ${s.components===1?"1 set":`${s.components} sets`} remain, deepest tree is ${s.maxDepth()} level(s).`;yield lg(s,u,9)}function*ug(e){const t=e.nodes,n=t.length,s=Au(t),o=Tu(t),a=new ri(n),r=Ou(a),i=[...e.edges].sort(_r);r.queue=i.map(d=>d.id);const l=`Sorted ${i.length} edges by weight, lightest first.`;yield Mt(r,l,Ne,0);const c=`${n} singleton components — no node is connected to any other yet.`;yield Mt(r,c,Ne,1);for(let d=0;d<i.length;d++){const u=i[d],h=s.get(u.from),p=s.get(u.to);if(h===void 0||p===void 0)continue;const g=Wo(u);r.considering=u.id,r.queue=i.slice(d+1).map(_=>_.id);const b=[...a.pathTo(h),...a.pathTo(p)],w=`Considering ${Mu(o,h,p)} (weight ${g}) — same set?`;yield Mt(r,w,b,2);const v=a.find(h),x=a.find(p);if(v===x){r.rejectedEdges.push(u.id);const _=`Both ends are in set ${v} already — this edge would close a cycle. Reject.`;yield Mt(r,_,b,3)}else{a.link(v,x),r.acceptedEdges.push(u.id),r.totalWeight+=g;const _=`Sets ${v} and ${x} were separate — accept, and merge them. Total ${r.totalWeight}.`;yield Mt(r,_,b,4)}if(r.acceptedEdges.length===n-1){r.considering=null,r.queue=[];const _=`${n-1} edges accepted — every node is connected, so the rest cannot help.`;yield Mt(r,_,Ne,5);break}}r.considering=null,r.queue=[],yield Er(r,Cr(r,n,"Kruskal"),6)}function*dg(e,t){const n=e.nodes,s=n.length,o=Au(n),a=Tu(n),r=new ri(s),i=Ou(r);if(s===0){yield Er(i,Cr(i,s,"Prim"),6);return}const l=Array.from({length:s},()=>[]),c=new Map;for(const v of e.edges){const x=o.get(v.from),_=o.get(v.to);x===void 0||_===void 0||x===_||(l[x].push(v),l[_].push(v),c.set(v.id,[x,_]))}const d=new Array(s).fill(!1),u=[];function h(v){d[v]=!0;for(const x of l[v]){const[_,E]=c.get(x.id);d[ig(_,E,v)]||u.push(x)}}function p(){return[...u].sort(_r).map(v=>v.id)}const g=t!==void 0&&o.has(t)?o.get(t):0;h(g),i.queue=p();const b=`Starting from ${a[g]??g}; the tree is that node alone.`;yield Mt(i,b,Ne,0);const w=`${u.length} edge(s) leave the tree — these are the candidates.`;for(yield Mt(i,w,Ne,1);;){if(u.length===0){const D=d.indexOf(!1);if(D===-1)break;i.considering=null;const L=`No candidate crosses the cut, but ${a[D]??D} is still unreached — that component is done. Restarting there.`;yield Mt(i,L,Ne,5),h(D),i.queue=p();continue}let v=0;for(let D=1;D<u.length;D++)_r(u[D],u[v])<0&&(v=D);const x=u[v];u.splice(v,1);const[_,E]=c.get(x.id),R=Wo(x);i.considering=x.id,i.queue=p();const H=`Lightest candidate is ${Mu(a,_,E)} (weight ${R}).`;yield Mt(i,H,Ne,2);const K=d[_]?E:_;if(d[_]&&d[E]){i.rejectedEdges.push(x.id),yield Mt(i,"Both ends joined the tree by other routes — it no longer crosses the cut, so taking it would close a cycle. Reject.",Ne,3);continue}r.link(r.find(_),r.find(E)),i.acceptedEdges.push(x.id),i.totalWeight+=R,h(K),i.queue=p();const V=`Accept: ${a[K]??K} joins the tree and offers its own edges. Total ${i.totalWeight}.`;yield Mt(i,V,Ne,4)}i.considering=null,i.queue=[],yield Er(i,Cr(i,s,"Prim"),6)}const wa={dsu:{name:"Union-Find",mode:"dsu",generator:cg,description:"The disjoint-set forest on its own: compose a script of union and find operations and watch the trees merge. Each find walks to its root and then re-hangs the whole walk onto it — path compression — while union always hangs the shallower tree under the deeper, which is what keeps the forest from degenerating into a linked list.",complexity:{time:"O(α(n)) amortized per op",space:"O(n)"}},kruskal:{name:"Kruskal's MST",mode:"mst",generator:ug,description:'Sorts every edge by weight and walks that list once, accepting an edge whenever its endpoints are still in different components and rejecting it when they are not. The "still different?" question is answered by the disjoint set, which is the only reason the greedy rule is affordable.',complexity:{time:"O(E log E)",space:"O(V + E)"}},prim:{name:"Prim's MST",mode:"mst",generator:dg,description:"Grows a single tree from a root, repeatedly taking the cheapest edge that crosses from the tree to a node outside it. Reaches the same total weight as Kruskal on any connected graph, by a completely different route — one growing tree instead of many merging ones.",complexity:{time:"O(V · E)",space:"O(V + E)"}}},hg=2654435761;function pg(e){let t=5381;for(let n=0;n<e.length;n++)t=(Math.imul(t,33)^e.charCodeAt(n))>>>0;return t>>>0}function fg(e){let t=0;for(let n=0;n<e.length;n++)t=Math.imul(t,31)+e.charCodeAt(n)|0;return Math.imul(t,hg)>>>8}function mg(e){let t=0;for(let n=0;n<e.length;n++)t+=e.charCodeAt(n);return t}function gg(e){return e.length===0?0:e.charCodeAt(0)}const Zn={djb2:{name:"djb2",description:"Classic string hash — mixes every character, spreads keys evenly.",hash:pg},knuth:{name:"Knuth",description:"Multiplicative hash against 2^32/φ; well-spread, cheap to compute.",hash:fg},mod:{name:"Sum + mod",description:"Adds the character codes. Simple, but every anagram collides.",hash:mg},weak:{name:"Weak (first char)",description:"First character only. Awful on purpose — collisions on demand.",hash:gg}},Iu="djb2",Ha=4;function xa(e){const t=Math.max(Ha,Math.floor(e)||Ha);let n=Ha;for(;n<t;)n*=2;return n}function bg(e,t){return(Math.imul(e^e>>>15,739982445)>>>0)%t|1}function ii(e,t){return e%t}const vg=.25,yg=.9,wg=4096;function ju(e,t){const n=Math.max(vg,t);return e==="chaining"?n:Math.min(yg,n)}function xg(){return{entries:[],state:"empty"}}function Ru(e){const t=e.strategy,n=e.hashFnKey,s=xa(e.capacity),o=ju(t,e.threshold),a=Zn[n].hash,r=e.counters??{probes:0,collisions:0,resizes:0},i=e.arrivals??{next:1},l=Array.from({length:s},xg),c=t==="chaining";let d=0,u=0;function h(G){return ii(G,s)}function p(G){return t==="double"?bg(G,s):1}function g(G,re){switch(t){case"quadratic":return G*(G+1)/2;case"double":return G*re;case"linear":return G;default:return 0}}function b(G,re){const j=h(G);return c?{index:j,chainPos:re}:{index:(j+g(re,p(G)))%s,chainPos:0}}function w(G){return c?l[G].entries.length+1:s}function v(G){return l[G.index].entries[G.chainPos]??null}function x(G,re){const j=l[G.index];if(c){const Z=j.entries[G.chainPos];return Z?Z.key===re?"match":"occupied":"free"}return j.state==="empty"?"free":j.state==="tombstone"?"tombstone":j.entries[0].key===re?"match":"occupied"}function _(G,re){const j={key:re,value:i.next++},Z=l[G.index];return c?(Z.entries.push(j),Z.state="occupied"):(Z.state==="tombstone"&&(u-=1),Z.entries=[j],Z.state="occupied"),d+=1,j}function E(G){const re=l[G.index].entries[G.chainPos];return re.value=i.next++,re}function R(G){const re=l[G.index];c?(re.entries.splice(G.chainPos,1),re.entries.length===0&&(re.state="empty")):(re.entries=[],re.state="tombstone",u+=1),d-=1}function H(){const G=[];for(const re of l)G.push(...re.entries);return G}function K(){return l.map(G=>({entries:G.entries.map(re=>({...re})),state:G.state}))}function V(){return d+u}function D(){return V()/s>o}function L(){return s*2<=wg}function U(){return r.resizes+=1,Ru({strategy:t,hashFnKey:n,capacity:s*2,threshold:o,counters:r,arrivals:i})}function ke(G){const re=a(G.key),j=h(re),Z=p(re),de=w(j);for(let W=0;W<de;W++){const ce=c?{index:j,chainPos:l[j].entries.length}:{index:(j+g(W,Z))%s};if(r.probes+=1,c||l[ce.index].state==="empty")return l[ce.index].entries=c?[...l[ce.index].entries,G]:[G],l[ce.index].state="occupied",d+=1,{hash:re,home:j,index:ce.index,probes:W+1}}return{hash:re,home:j,index:-1,probes:de}}return{strategy:t,hashFnKey:n,capacity:s,threshold:o,counters:r,size:()=>d,tombstones:()=>u,fill:V,loadFactor:()=>d/s,hash:a,home:h,stride:p,offset:g,cursor:b,maxProbes:w,classify:x,entryAt:v,stateAt:G=>l[G].state,chainLength:G=>l[G].entries.length,place:_,overwrite:E,remove:R,entries:H,snapshot:K,overThreshold:D,canGrow:L,growEmpty:U,insertDirect:ke}}function bl(){return{op:null,key:null,hash:null,homeIndex:null,probeIndex:null,probeSeq:[],phase:"idle",explain:null}}const ht=(e,t,n)=>({buckets:e.snapshot(),capacity:e.capacity,size:e.size(),loadFactor:e.loadFactor(),op:t.op,key:t.key,hash:t.hash,homeIndex:t.homeIndex,probeIndex:t.probeIndex,probeSeq:[...t.probeSeq],probes:e.counters.probes,collisions:e.counters.collisions,resizes:e.counters.resizes,phase:t.phase,explain:t.explain,done:!1,line:n}),kg=(e,t,n)=>({...ht(e,t,n),done:!0});function $g(e,t,n,s){return`h("${e}") = ${t} → ${t} mod ${n} = ${s}`}function Gn(e,t){return`${e} ${t}${e===1?"":"s"}`}function li(e,t,n,s,o,a){const r=n+1;if(e.strategy==="chaining")return a?`probe ${r}: bucket ${t}, end of chain`:`probe ${r}: bucket ${t}, link ${r}`;if(n===0)return`probe 1: slot ${t} (home)`;const i=e.capacity;if(e.strategy==="double")return`probe ${r}: (${t} + ${n}×${s}) mod ${i} = ${o}`;const l=e.offset(n,s);return e.strategy==="quadratic"?`probe ${r}: (${t} + ${l}) mod ${i} = ${o}  [k(k+1)/2, k=${n}]`:`probe ${r}: (${t} + ${l}) mod ${i} = ${o}`}function*Sg(e,t,n,s,o,a){var l;let r=null;const i=e.maxProbes(o);for(let c=0;c<i;c++){const d=e.cursor(s,c),u=e.classify(d,n),h=li(e,o,c,a,d.index,u==="free");if(e.counters.probes+=1,t.probeSeq.push(d.index),t.probeIndex=d.index,u==="match"){const b=e.overwrite(d);t.phase="updated",t.explain=`${h} — "${n}" is already here → overwrite (now #${b.value})`,yield ht(e,t,3);break}if(u==="occupied"){e.counters.collisions+=1;const b=((l=e.entryAt(d))==null?void 0:l.key)??"?";t.phase="probing",t.explain=`${h} — taken by "${b}" → collision, keep walking`,yield ht(e,t,5);continue}if(u==="tombstone"){r===null&&(r=d),t.phase="probing",t.explain=`${h} — tombstone; remember it, but keep looking for "${n}"`,yield ht(e,t,2);continue}const p=r??d,g=e.place(p,n);t.probeIndex=p.index,t.phase="inserted",t.explain=_g(e,h,n,g.value,p,r!==null),yield ht(e,t,4);break}return e.overThreshold()&&e.canGrow()?yield*Tg(e,t):e}function _g(e,t,n,s,o,a){if(e.strategy==="chaining"){const r=Gn(e.chainLength(o.index),"link");return`${t} → append "${n}" (#${s}); the chain is now ${r}`}return a?`${t} — free, but slot ${o.index} was a tombstone → reuse it for "${n}"`:`${t} — empty → insert "${n}" (#${s})`}function*Eg(e,t,n,s,o,a){var i;const r=e.maxProbes(o);for(let l=0;l<r;l++){const c=e.cursor(s,l),d=e.classify(c,n),u=li(e,o,l,a,c.index,d==="free");if(e.counters.probes+=1,t.probeSeq.push(c.index),t.probeIndex=c.index,d==="match"){const h=e.entryAt(c);t.phase="found",t.explain=`${u} — found "${n}" (inserted #${h==null?void 0:h.value})`,yield ht(e,t,8);return}if(d==="free"){t.phase="not-found",t.explain=`${u} — ${Du(e)} → "${n}" is not in the table`,yield ht(e,t,9);return}t.phase="probing",t.explain=d==="tombstone"?`${u} — tombstone; a deleted slot never ends a search → keep walking`:`${u} — holds "${(i=e.entryAt(c))==null?void 0:i.key}", not "${n}" → keep walking`,yield ht(e,t,7)}t.phase="not-found",t.explain=`walked all ${r} probes without finding "${n}"`,yield ht(e,t,9)}function*Cg(e,t,n,s,o,a){const r=e.maxProbes(o);for(let i=0;i<r;i++){const l=e.cursor(s,i),c=e.classify(l,n),d=li(e,o,i,a,l.index,c==="free");if(e.counters.probes+=1,t.probeSeq.push(l.index),t.probeIndex=l.index,c==="match"){e.remove(l),t.phase="deleted",t.explain=Ag(e,d,n,l.index),yield ht(e,t,11);return}if(c==="free"){t.phase="not-found",t.explain=`${d} — ${Du(e)} → nothing to delete`,yield ht(e,t,9);return}t.phase="probing",t.explain=`${d} — not "${n}" → keep walking`,yield ht(e,t,10)}t.phase="not-found",t.explain=`walked all ${r} probes without finding "${n}"`,yield ht(e,t,9)}function Du(e){return e.strategy==="chaining"?"chain ends here":"slot is EMPTY"}function Ag(e,t,n,s){if(e.strategy==="chaining"){const o=Gn(e.chainLength(s),"link");return`${t} — unlink "${n}"; bucket ${s}'s chain is now ${o}`}return`${t} — remove "${n}" and leave a TOMBSTONE, so probes still walk past slot ${s}`}function*Tg(e,t){const n=e.entries(),s=e.fill(),o=(s/e.capacity).toFixed(2),a=e.threshold.toFixed(2),r=e.strategy==="chaining"?`load factor ${s}/${e.capacity} = ${o}`:`slots used ${s}/${e.capacity} = ${o} (${e.size()} keys${e.tombstones()>0?` + ${e.tombstones()} tombstones`:""})`;t.phase="resizing",t.probeIndex=null,t.probeSeq=[],t.explain=`${r} > ${a} → grow to ${e.capacity*2} slots and rehash ${Gn(n.length,"key")}`,yield ht(e,t,6);const i=e.growEmpty();for(const l of n){const c=i.insertDirect(l);t.key=l.key,t.hash=c.hash,t.homeIndex=c.home,t.probeIndex=c.index,t.probeSeq=[c.index],t.phase="rehashed",t.explain=`rehash "${l.key}": ${c.hash} mod ${i.capacity} = ${c.home}`+(c.index===c.home?` → slot ${c.index}`:` → slot ${c.home} taken, landed in ${c.index}`),yield ht(i,t,6)}return i}function*Og(e,t,n){let s=Ru({strategy:n,...t});const o=bl();for(const c of e){const d=s.hash(c.key),u=s.home(d),h=s.stride(d);o.op=c.kind,o.key=c.key,o.hash=d,o.homeIndex=u,o.probeIndex=u,o.probeSeq=[],o.phase="hashing",o.explain=$g(c.key,d,s.capacity,u),yield ht(s,o,1),c.kind==="insert"?s=yield*Sg(s,o,c.key,d,u,h):c.kind==="search"?yield*Eg(s,o,c.key,d,u,h):yield*Cg(s,o,c.key,d,u,h)}const{probes:a,collisions:r,resizes:i}=s.counters,l=bl();l.explain=`script complete — ${Gn(e.length,"operation")}, ${Gn(a,"probe")}, ${Gn(r,"collision")}, ${Gn(i,"resize")}`,yield kg(s,l,12)}function yo(e){return(t,n)=>Og(t,n,e)}const ka={chaining:{name:"Separate Chaining",generator:yo("chaining"),description:"Every bucket holds a list. Colliding keys are appended to the list at their home bucket, so a lookup hashes once and then walks a chain whose length is the load factor on average.",complexity:{best:"O(1)",average:"O(1 + α)",worst:"O(n)",space:"O(n + m)"}},linear:{name:"Linear Probing",generator:yo("linear"),description:"On a collision, try the very next slot, and the next. Cache-friendly and trivial to implement, but colliding keys pile into contiguous runs — primary clustering — and each run makes itself more likely to grow.",complexity:{best:"O(1)",average:"O(1 / (1 - α))",worst:"O(n)",space:"O(m)"}},quadratic:{name:"Quadratic Probing",generator:yo("quadratic"),description:"Jump k(k+1)/2 slots away on the k-th probe, so colliding keys scatter instead of forming runs. Two keys sharing a home slot still share the entire jump sequence, which is secondary clustering.",complexity:{best:"O(1)",average:"O(1 / (1 - α))",worst:"O(n)",space:"O(m)"}},double:{name:"Double Hashing",generator:yo("double"),description:"A second hash of the key decides the stride, so two keys that collide at their home slot almost never collide again. The closest of the three to the uniform-hashing ideal, at the cost of a second hash per key.",complexity:{best:"O(1)",average:"O(1 / (1 - α))",worst:"O(n)",space:"O(m)"}}},Lu="chaining",Mg={key:"racy-counter",name:"Racy counter",description:"Two threads each run counter = counter + 1, one machine step at a time.",bug:"If both threads read before either writes, both compute the same value and one increment is lost.",threads:[{name:"T0",instructions:[{label:"local = counter",exec:(e,t)=>{e.threads[t].locals.local=e.shared.counter}},{label:"local = local + 1",exec:(e,t)=>{e.threads[t].locals.local+=1}},{label:"counter = local",exec:(e,t)=>{e.shared.counter=e.threads[t].locals.local}}]},{name:"T1",instructions:[{label:"local = counter",exec:(e,t)=>{e.threads[t].locals.local=e.shared.counter}},{label:"local = local + 1",exec:(e,t)=>{e.threads[t].locals.local+=1}},{label:"counter = local",exec:(e,t)=>{e.shared.counter=e.threads[t].locals.local}}]}],invariant:{label:"counter === 2 once both threads finish",holds:(e,t)=>!t||e.shared.counter===2},createState:()=>({shared:{counter:0},locks:{},threads:[{id:0,pc:0,status:"ready",locals:{local:0}},{id:1,pc:0,status:"ready",locals:{local:0}}]})},Ig={key:"mutex-violation",name:"Mutex violation",description:"Two threads guard a critical section with a check-then-acquire lock.",bug:"Checking the lock and taking it are separate steps, so both threads can see it free and both enter.",threads:[0,1].map((e,t)=>({name:`T${t}`,instructions:[{label:"saw = (lock == free)",exec:(n,s)=>{n.threads[s].locals.saw=n.locks.L===null?1:0}},{label:"if saw: take lock",exec:(n,s)=>{n.threads[s].locals.saw===1&&(n.locks.L=s,n.threads[s].status="critical")}},{label:"critical section",exec:(n,s)=>{n.shared.entered+=1}},{label:"release lock",exec:(n,s)=>{n.threads[s].status==="critical"&&(n.threads[s].status="ready",n.locks.L===s&&(n.locks.L=null))}}]})),invariant:{label:"at most one thread in the critical section",holds:e=>e.threads.filter(t=>t.status==="critical").length<=1},createState:()=>({shared:{entered:0},locks:{L:null},threads:[{id:0,pc:0,status:"ready",locals:{saw:0}},{id:1,pc:0,status:"ready",locals:{saw:0}}]})},ao={"racy-counter":Mg,"mutex-violation":Ig},Nu="racy-counter",Pu="algoviz-last-visited";function jg(){try{return localStorage.getItem(Pu)||null}catch{return null}}const vl=N(jg());function Rg(e){try{localStorage.setItem(Pu,e)}catch{}}function Fu(){function e(n){vl.value=n,Rg(n)}function t(n,s){n.afterEach(o=>{const a=typeof o.name=="string"?o.name:null;a&&s(a)&&e(a)})}return{lastVisited:vl,record:e,trackLastVisited:t}}const ci=[{name:"midnight",label:"Midnight",blurb:"Deep blue-black with a single cyan accent.",dark:!0,group:"Core"},{name:"daylight",label:"Daylight",blurb:"Clean and bright, crisp hairlines.",dark:!1,group:"Core"},{name:"neon",label:"Neon",blurb:"Near-black with acid mint and a glow.",dark:!0,group:"Expressive"},{name:"pastel",label:"Pastel",blurb:"Warm paper, soft fills, inked borders.",dark:!1,group:"Expressive"},{name:"mono",label:"Monochrome",blurb:"One hue. State reads as texture and outline.",dark:!0,group:"Expressive"},{name:"terminal",label:"Terminal",blurb:"Amber phosphor, square corners, all mono.",dark:!0,group:"Expressive"},{name:"paper",label:"Paper",blurb:"Risograph spot inks on off-white stock.",dark:!1,group:"Expressive"},{name:"contrast",label:"High Contrast",blurb:"Maximum contrast, colourblind-safe states.",dark:!0,group:"Accessible"}],Bu="midnight",Dg=new Set(ci.map(e=>e.name));function Vu(e){return typeof e=="string"&&Dg.has(e)}function Hu(e){return e==="dark"?"midnight":e==="light"?"daylight":Vu(e)?e:Bu}const wt={idle:"bg-tone-idle-soft",probe:"bg-tone-probe-soft",active:"bg-tone-active-soft",settled:"bg-tone-settled-soft",rejected:"bg-tone-rejected-soft",trace:"bg-tone-trace-soft",blocked:"bg-tone-blocked-soft"},Ln={idle:"text-tone-idle-ink",probe:"text-tone-probe-ink",active:"text-tone-active-ink",settled:"text-tone-settled-ink",rejected:"text-tone-rejected-ink",trace:"text-tone-trace-ink",blocked:"text-tone-blocked-ink"},Ye={idle:"border-tone-idle/60",probe:"border-tone-probe/60",active:"border-tone-active/60",settled:"border-tone-settled/60",rejected:"border-tone-rejected/60",trace:"border-tone-trace/60",blocked:"border-tone-blocked/60"},ot={idle:"fill-tone-idle",probe:"fill-tone-probe",active:"fill-tone-active",settled:"fill-tone-settled",rejected:"fill-tone-rejected",trace:"fill-tone-trace",blocked:"fill-tone-blocked"},bt={idle:"stroke-tone-idle",probe:"stroke-tone-probe",active:"stroke-tone-active",settled:"stroke-tone-settled",rejected:"stroke-tone-rejected",trace:"stroke-tone-trace",blocked:"stroke-tone-blocked"},Ze={idle:"viz-mark bg-tone-idle [--tone-pat:var(--av-tone-idle-pat)]",probe:"viz-mark bg-tone-probe [--tone-pat:var(--av-tone-probe-pat)]",active:"viz-mark bg-tone-active [--tone-pat:var(--av-tone-active-pat)]",settled:"viz-mark bg-tone-settled [--tone-pat:var(--av-tone-settled-pat)]",rejected:"viz-mark bg-tone-rejected [--tone-pat:var(--av-tone-rejected-pat)]",trace:"viz-mark bg-tone-trace [--tone-pat:var(--av-tone-trace-pat)]",blocked:"viz-mark bg-tone-blocked [--tone-pat:var(--av-tone-blocked-pat)]"},Lg={idle:"Untouched",probe:"Comparing",active:"Current",settled:"Settled",rejected:"Rejected",trace:"Path",blocked:"Blocked"};function An(e){return e.map(t=>typeof t=="string"?{tone:t,label:Lg[t]}:t)}const Ng={key:0,viewBox:"0 0 96 44",class:"h-11 w-24","aria-hidden":"true"},Pg=["x1","y1","x2","y2"],Fg=["x","y","width","height"],Bg=["cx","cy","r"],Vg=Q({__name:"CategoryGlyph",props:{name:{}},setup(e){const t=(...a)=>a.map(([r,i],l)=>[4+l*11,40-r,8,r,i]),n={".":"idle",p:"probe",a:"active",s:"settled",t:"trace",b:"blocked"},s=(a,...r)=>r.flatMap((i,l)=>[...i].map((c,d)=>[4+d*(a+2),4+l*(a+2),a,a,n[c]])),o={sorting:{rects:t([8,"settled"],[13,"settled"],[30,"probe"],[19,"probe"],[35,"idle"],[24,"idle"],[16,"idle"],[28,"idle"])},searching:{rects:t([8,"idle"],[12,"idle"],[16,"trace"],[20,"trace"],[24,"probe"],[28,"trace"],[32,"idle"],[36,"idle"])},dp:{rects:s(10,"sssssss","ssstttt","sssta..")},pathfinding:{rects:s(7,"ssb.....b.","ttb.b.p...","stttbpp.b.","sbbttttb..")},bst:{lines:[[48,8,26,22,"idle"],[48,8,70,22,"probe"],[26,22,14,36,"idle"],[26,22,38,36,"idle"],[70,22,82,36,"probe"]],dots:[[48,8,5,"probe"],[26,22,5,"idle"],[70,22,5,"probe"],[14,36,5,"idle"],[38,36,5,"idle"],[82,36,5,"settled"]]},heap:{lines:[[48,8,26,22,"idle"],[48,8,70,22,"idle"],[26,22,14,36,"active"],[26,22,38,36,"idle"],[70,22,58,36,"idle"]],dots:[[48,8,5,"settled"],[26,22,5,"active"],[70,22,5,"idle"],[14,36,5,"active"],[38,36,5,"idle"],[58,36,5,"idle"]]},graph:{lines:[[12,22,36,8,"settled"],[12,22,34,36,"settled"],[36,8,62,14,"probe"],[34,36,62,14,"idle"],[34,36,66,36,"idle"],[62,14,86,26,"idle"]],dots:[[12,22,5,"settled"],[36,8,5,"active"],[34,36,5,"settled"],[62,14,5,"probe"],[66,36,5,"idle"],[86,26,5,"idle"]]},mst:{lines:[[14,10,42,8,"settled"],[14,10,24,34,"rejected"],[42,8,24,34,"settled"],[42,8,70,14,"settled"],[24,34,56,36,"rejected"],[70,14,56,36,"settled"]],dots:[[14,10,5,"settled"],[42,8,5,"settled"],[24,34,5,"settled"],[70,14,5,"settled"],[56,36,5,"settled"]]},hashing:{rects:[[4,4,10,7,"idle"],[4,13,10,7,"probe"],[4,22,10,7,"idle"],[4,31,10,7,"idle"],[18,4,18,7,"settled"],[18,13,18,7,"settled"],[40,13,18,7,"settled"],[62,13,18,7,"probe"],[18,31,18,7,"settled"]]},concurrency:{rects:[[4,6,18,9,"settled"],[46,6,18,9,"settled"],[68,6,18,9,"idle"],[25,24,18,9,"settled"],[46,24,18,9,"active"]]},sandbox:{rects:[[4,5,30,4,"trace"],[12,13,44,4,"idle"],[20,21,36,4,"probe"],[12,29,22,4,"idle"],[4,37,8,4,"trace"]]}};return(a,r)=>o[e.name]?(y(),$("svg",Ng,[(y(!0),$(J,null,le(o[e.name].lines,([i,l,c,d,u],h)=>(y(),$("line",{key:`l${h}`,x1:i,y1:l,x2:c,y2:d,"stroke-width":"2",class:ee(f(bt)[u])},null,10,Pg))),128)),(y(!0),$(J,null,le(o[e.name].rects,([i,l,c,d,u],h)=>(y(),$("rect",{key:`r${h}`,x:i,y:l,width:c,height:d,rx:"1",class:ee(f(ot)[u])},null,10,Fg))),128)),(y(!0),$(J,null,le(o[e.name].dots,([i,l,c,d],u)=>(y(),$("circle",{key:`d${u}`,cx:i,cy:l,r:c,class:ee(f(ot)[d])},null,10,Bg))),128))])):se("",!0)}}),Hg=/^\s*yield\s+(?:snap|done)\(.*?,\s*(\d+)\s*\)\s*;?\s*$/;function zg(e){const t=new Map;return e.split(`
`).forEach((n,s)=>{const o=Hg.exec(n);if(!o)return;const a=Number(o[1]);t.set(a,[...t.get(a)??[],s])}),t}function $a(e){const t=new Map;return n=>{let s=t.get(n);return s||(s=zg(e[n].text),t.set(n,s)),s}}const Ug=`import type { SortStep } from '@/types';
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
`,qg=`import type { SortStep } from '@/types';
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
`,Kg=`import type { SortStep } from '@/types';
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
`,Wg=`import type { SortStep } from '@/types';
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
`,Gg=`import type { SortStep } from '@/types';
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
`,Yg=`import type { SortStep } from '@/types';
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
`,Xg=`import type { SortStep } from '@/types';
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
`,Jg=`import type { SortStep } from '@/types';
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
`,Qg=`import type { SortStep } from '@/types';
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
`,Zg=`import type { SortStep } from '@/types';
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
`,zu={bubble:{file:"bubbleSort.ts",text:Ug},selection:{file:"selectionSort.ts",text:qg},insertion:{file:"insertionSort.ts",text:Kg},merge:{file:"mergeSort.ts",text:Wg},quick:{file:"quickSort.ts",text:Gg},heap:{file:"heapSort.ts",text:Yg},shell:{file:"shellSort.ts",text:Xg},comb:{file:"combSort.ts",text:Jg},counting:{file:"countingSort.ts",text:Qg},radix:{file:"radixSort.ts",text:Zg}},eb=$a(zu),tb={compare:{wave:"sine",freq:330,durationMs:18,gain:.25},swap:{wave:"triangle",freq:660,durationMs:28,gain:.4},hit:{wave:"triangle",freq:495,durationMs:26,gain:.35},miss:{wave:"sine",freq:220,durationMs:22,gain:.22}},ln=Object.freeze([]),wo=e=>e.comparing.length>0?["compare"]:e.swapping.length>0?["swap"]:ln,xo={bubble:wo,insertion:wo,quick:wo,merge:wo};function it(e){let t=e>>>0;function n(){t=t+1831565813|0;let a=t;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}function s(a,r){return r<a?a:a+Math.floor(n()*(r-a+1))}function o(a){if(a.length!==0)return a[s(0,a.length-1)]}return{next:n,int:s,pick:o}}function He(){return Math.floor(Math.random()*4294967296)>>>0}function nb(e){if(e==null)return null;const t=e.trim();if(t==="")return null;const n=Number(t);return!Number.isFinite(n)||!Number.isInteger(n)?null:n>>>0}function sb(e){return k(()=>Math.max(4,Math.round(204-e.value*2)))}const ob=5e4,ab=2e3;function cn(e){const t=e.maxSteps??ob,n=N("idle"),s=N(-1),o=N(0),a=N(!1),r=N(!1),i=N(0);let l=[],c=null,d=null,u=0,h=null;const p=sb(e.speed),g=k(()=>n.value==="running"),b=k(()=>n.value==="paused"),w=k(()=>n.value==="done"),v=k(()=>n.value==="idle"||n.value==="done"),x=k(()=>s.value+1),_=k(()=>s.value>=0?l[s.value]:null),E=k(()=>s.value>=0),R=k(()=>n.value==="idle"||s.value<o.value-1||!a.value);function H(){d!==null&&(clearTimeout(d),d=null)}function K(){h=Date.now()}function V(){h!==null&&(u+=Date.now()-h,h=null),i.value=u}function D(){i.value=u+(h===null?0:Date.now()-h)}function L(){if(!c)return null;if(l.length>=t)return r.value=!0,a.value=!0,c=null,null;const{value:X,done:me}=c.next();return me||!X?(a.value=!0,c=null,null):(l.push(X),o.value=l.length,X.done&&(a.value=!0,c=null),X)}function U(X){if(s.value=X,X<0){e.clearStep();return}e.applyStep(l[X],X)}function ke(){return H(),l=[],o.value=0,s.value=-1,a.value=!1,r.value=!1,u=0,h=null,i.value=0,c=e.createGenerator(),c!==null}function G(){H(),V(),n.value="done"}function re(){var me;if(n.value!=="running")return;let X;if(s.value<l.length-1)X=l[s.value+1],U(s.value+1);else{if(X=L(),X===null){G();return}U(l.length-1)}if((me=e.onAdvance)==null||me.call(e,X,s.value),D(),X.done){G();return}d=setTimeout(re,p.value)}function j(){if(n.value!=="running"){if(n.value==="paused"){n.value="running",K(),re();return}ke()&&(n.value="running",K(),re())}}function Z(){n.value==="running"&&(H(),V(),n.value="paused")}function de(){H(),c=null,l=[],o.value=0,s.value=-1,a.value=!1,r.value=!1,u=0,h=null,i.value=0,e.clearStep(),n.value="idle"}function W(X){n.value==="running"&&Z();let me=Math.max(-1,X),Te=0;for(;me>=l.length&&c!==null&&Te<ab&&L()!==null;)Te+=1;me=Math.min(me,l.length-1),U(me),me>=0&&l[me].done?n.value="done":me<0&&l.length===0?n.value="idle":n.value="paused"}function ce(){var me;if(n.value==="idle"&&!ke())return;const X=s.value;W(s.value+1),s.value>X&&((me=e.onAdvance)==null||me.call(e,l[s.value],s.value))}function Se(){W(s.value-1)}function tt(){if(!(n.value==="idle"&&!ke())){for(n.value==="running"&&Z();c!==null&&L()!==null;);U(l.length-1),V(),n.value=l.length>0?"done":"idle"}}return ic(H),{status:n,isRunning:g,isPaused:b,isDone:w,canEdit:v,delayMs:p,elapsedMs:i,cursor:s,stepCount:x,bufferedCount:o,fullyBuffered:a,truncated:r,current:_,canStepBack:E,canStepForward:R,run:j,pause:Z,reset:de,stepForward:ce,stepBack:Se,seek:W,skipToEnd:tt}}const rb=45,ib=.0015,yl=1e-4,lb=.5;function cb(){try{const e=window,t=window.AudioContext??e.webkitAudioContext;return t?new t:null}catch{return null}}function wl(e){Promise.resolve(e).catch(()=>{})}function ub(e={}){const t=e.createContext??cb,n=e.minIntervalMs??rb,s=e.now??(()=>performance.now());let o=null,a=null,r=!1,i=1,l={};const c=()=>lb*i*i;function d(){if(o)return!0;if(r)return!1;let b=null;try{b=t()}catch{b=null}return b?(o=b,a=o.createGain(),a.gain.value=c(),a.connect(o.destination),!0):(r=!0,!1)}function u(b){i=Math.min(1,Math.max(0,b)),a&&(a.gain.value=c())}function h(){!d()||!o||o.state==="suspended"&&wl(o.resume())}function p(b,w){const v=s(),x=l[w];if(x!==void 0&&v-x<n||!d()||!o||!a)return!1;try{const _=o.currentTime,E=_+b.durationMs/1e3,R=o.createOscillator(),H=o.createGain();R.type=b.wave,R.frequency.value=b.freq,H.gain.setValueAtTime(yl,_),H.gain.linearRampToValueAtTime(b.gain,Math.min(_+ib,E)),H.gain.exponentialRampToValueAtTime(yl,E),R.connect(H),H.connect(a),R.onended=()=>{R.disconnect(),H.disconnect()},R.start(_),R.stop(E+.01)}catch{return!1}return l[w]=v,!0}function g(){const b=o;o=null,a=null,l={},b&&wl(b.close())}return{get available(){return!r},setVolume:u,unlock:h,play:p,dispose:g}}const Uu="algoviz-audio-enabled",qu="algoviz-audio-volume",za=.4;function db(){try{return localStorage.getItem(Uu)==="1"}catch{return!1}}function hb(){try{const e=localStorage.getItem(qu);if(e===null||e==="")return za;const t=Number(e);return Number.isFinite(t)&&t>=0&&t<=1?t:za}catch{return za}}const us=N(db()),Gs=N(hb());let hs=null;function xl(){try{localStorage.setItem(Uu,us.value?"1":"0"),localStorage.setItem(qu,String(Gs.value))}catch{}}function kl(){const e=hs??ub();return hs=e,e.setVolume(Gs.value),e.unlock(),e}function po(){function e(){us.value=!us.value,xl(),us.value&&kl()}function t(s){Gs.value=Math.min(1,Math.max(0,s)),xl(),hs==null||hs.setVolume(Gs.value)}function n(s){if(!us.value||s.length===0||document.hidden)return;const o=hs??kl();for(const a of s)o.play(tb[a],a)}return{enabled:us,volume:Gs,toggle:e,setVolume:t,play:n}}function pb(e,t){const n=e[t],s=Array.isArray(n)?n[0]:n;return typeof s=="string"?s:void 0}function Lt(e){const t=si(),n=Object.keys(e),s=new Set,o=t.currentRoute.value.query;for(const l of n){const c=pb(o,l);if(c===void 0)continue;const d=e[l].decode(c);d!==void 0&&(e[l].ref.value=d,s.add(l))}let a=null;function r(){const l=t.currentRoute.value.query,c={...l};for(const u of n){const h=e[u].encode(e[u].ref.value);h===null?delete c[u]:c[u]=h}(n.some(u=>c[u]!==l[u])||Object.keys(c).length!==Object.keys(l).length)&&t.replace({query:c}).catch(()=>{})}const i=Math.max(0,...n.map(l=>e[l].debounceMs??0));return Ee(n.map(l=>e[l].ref),()=>{if(i===0){r();return}a!==null&&clearTimeout(a),a=setTimeout(r,i)},{flush:"post"}),ic(()=>{a!==null&&clearTimeout(a)}),{hydrated:s}}const fb=1,mb=999,gb=200;function qn(e,t){const n=(t==null?void 0:t.min)??fb,s=(t==null?void 0:t.max)??mb,o=(t==null?void 0:t.maxLength)??gb,a=e.trim().split(/[\s,]+/).filter(Boolean);if(a.length===0)return{values:[],error:"Enter at least one number."};if(a.length>o)return{values:[],error:`Enter at most ${o} numbers.`};const r=[];for(const i of a){const l=Number(i);if(!Number.isFinite(l)||!Number.isInteger(l))return{values:[],error:`"${i}" is not a whole number.`};r.push(Math.min(s,Math.max(n,l)))}return{values:r,error:null}}function Xe(e,t,n){if(e.trim()==="")return;const s=Number(e);if(!(!Number.isFinite(s)||!Number.isInteger(s)))return Math.min(n,Math.max(t,s))}function Gt(e,t){if(Object.prototype.hasOwnProperty.call(e,t))return t}function $l(e){return`${e.row},${e.col}`}function Sl(e,t,n){const s=e.split(",");if(s.length!==2)return;const[o,a]=s;if(o.trim()===""||a.trim()==="")return;const r=Number(o),i=Number(a);if(!(!Number.isFinite(r)||!Number.isInteger(r))&&!(!Number.isFinite(i)||!Number.isInteger(i))&&!(r<0||r>=t||i<0||i>=n))return{row:r,col:i}}const Ku="-",bb=64;function Go(e,t){return e.map(t.encodeOp).join(Ku)}function Wu(e,t){const n=e.trim();if(n==="")return[];const s=n.split(Ku);if(s.length>(t.maxOps??bb))return;const o=[];for(const a of s){const r=t.decodeOp(a);if(r===void 0)return;o.push(r)}return o}const jn=e=>e.cursor!==null?["compare"]:e.path.length>0?["hit"]:ln,ko={fib:jn,"coin-change":jn,lis:jn,knapsack:jn,"subset-sum":jn,lcs:jn,"edit-distance":jn,"matrix-chain":jn},vb={fib:["dp[0] = 0; dp[1] = 1","for k = 2 to n:  dp[k] = dp[k - 1] + dp[k - 2]","traceback: every dp[k] fed the two cells after it","done — fib(n) = dp[n]"],"coin-change":["dp[0] = 0   // zero coins make zero","for a = 1 to amount","  dp[a] = 1 + min(dp[a - c]) over coins c <= a","traceback: subtract the winning coin, repeat","done — dp[amount] is the fewest coins"],lis:["dp[i] = 1   // a[i] on its own is a subsequence","for i = 0 to n - 1","  dp[i] = 1 + max(dp[j]) over j < i with a[j] < a[i]","traceback: from argmax dp, hop to the predecessor that won","done — the answer is max(dp), not dp[n - 1]"],knapsack:["dp[0][c] = 0 for every c   // no items, no value","for i = 1 to n","  for c = 0 to capacity","    skip = dp[i-1][c];  take = v_i + dp[i-1][c - w_i] if w_i <= c","    dp[i][c] = max(skip, take)","traceback: dp[i][c] != dp[i-1][c] means item i was taken","done — dp[n][capacity] is the best value"],"subset-sum":["dp[0][0] = 1; dp[0][t] = 0 for t > 0","for i = 1 to n","  for t = 0 to target","    skip = dp[i-1][t];  take = dp[i-1][t - w_i] if w_i <= t","    dp[i][t] = skip OR take","traceback: follow whichever branch held 1","done — dp[n][target] = 1 means the target is reachable"],lcs:["dp[i][0] = dp[0][j] = 0","for i = 1 to m, for j = 1 to n","  if a[i-1] == b[j-1]:  dp[i][j] = 1 + dp[i-1][j-1]","  else:                 dp[i][j] = max(dp[i-1][j], dp[i][j-1])","traceback: on a match take the character and step diagonally","done — dp[m][n] is the LCS length"],"edit-distance":["dp[i][0] = i   // delete everything","dp[0][j] = j   // insert everything","  if a[i-1] == b[j-1]:  dp[i][j] = dp[i-1][j-1]","  else:  dp[i][j] = 1 + min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1])","traceback: read the edit script off the winning branches","done — dp[m][n] is the edit distance"],"matrix-chain":["dp[i][i] = 0   // one matrix needs no multiplication","for len = 2 to n:  for each i, with j = i + len - 1","  dp[i][j] = min over k in [i, j) of","             dp[i][k] + dp[k+1][j] + d[i]*d[k+1]*d[j+1]","traceback: descend into the winning split on both sides","done — dp[0][n-1] is the fewest scalar multiplications"]},yb=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,wb=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,xb=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,kb=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,$b=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,Sb=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,_b=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,Eb=`import type { DpBoard } from './_utils';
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
`,Gu={fib:{file:"fib.ts",text:yb},"coin-change":{file:"coinChange.ts",text:wb},lis:{file:"lis.ts",text:xb},knapsack:{file:"knapsack.ts",text:kb},"subset-sum":{file:"subsetSum.ts",text:$b},lcs:{file:"lcs.ts",text:Sb},"edit-distance":{file:"editDistance.ts",text:_b},"matrix-chain":{file:"matrixChain.ts",text:Eb}},Cb=$a(Gu),_l="fib";function Ys(e){switch(e.kind){case"scalar":return`scalar:${e.n}`;case"coins":return`coins:${e.coins.join(",")}:${e.amount}`;case"sequence":return`sequence:${e.values.join(",")}`;case"items":return`items:${e.items.map(t=>`${t.weight}/${t.value}`).join(",")}:${e.capacity}`;case"strings2":return`strings2:${e.a}:${e.b}`;case"chain":return`chain:${e.dims.join(",")}`}}const El="ABCDEF";function Cl(e,t,n){const s=e.int(t,n);return Array.from({length:s},()=>El[e.int(0,El.length-1)]).join("")}function Ab(e,t){switch(e){case"scalar":return{kind:"scalar",n:t.int(10,22)};case"coins":{const n=[];let s=1;for(let o=0;o<3;o++)n.push(s),s+=t.int(1,4);return{kind:"coins",coins:n,amount:t.int(9,18)}}case"sequence":return{kind:"sequence",values:Array.from({length:t.int(7,10)},()=>t.int(1,30))};case"items":{const n=t.int(3,6);return{kind:"items",items:Array.from({length:n},()=>({weight:t.int(1,7),value:t.int(1,12)})),capacity:t.int(7,14)}}case"strings2":return{kind:"strings2",a:Cl(t,5,7),b:Cl(t,5,7)};case"chain":return{kind:"chain",dims:Array.from({length:t.int(4,6)},()=>t.int(1,8)*5)}}}function Tb(e,t){return Array.from({length:e},()=>new Array(t).fill(null))}function Ob(e={}){const{audio:t=!0}=e,n=po(),s=N(_l),o=N(an[_l].defaults),a=N(60),r=N(He()),i=N([]),l=Pe({cursor:null,deps:[],chosen:null,path:[],explain:null,result:null,cellsFilled:0}),c=N(null),d=k(()=>an[s.value]),u=k(()=>xu(d.value,o.value)),h=k(()=>u.value.axes),p=k(()=>u.value.dims),g=k(()=>u.value.recurrence),b=k(()=>u.value.naiveCalls),w=k(()=>Ko(d.value,o.value)),v=k(()=>w.value===null),x=k(()=>{var ce;const j=c.value;if(j===null)return[];const{rows:Z,cols:de}=p.value,W=i.value;return W.length!==Z||(((ce=W[0])==null?void 0:ce.length)??0)!==de?[]:j.row<0||j.row>=Z||j.col<0||j.col>=de?[]:u.value.depsOf(j.row,j.col,W)}),_=k(()=>({cellsFilled:l.cellsFilled,fillable:p.value.fillable,rows:p.value.rows,cols:p.value.cols,naiveCalls:b.value,speedup:p.value.fillable>0?b.value/p.value.fillable:0}));function E(){i.value=Tb(p.value.rows,p.value.cols),l.cursor=null,l.deps=[],l.chosen=null,l.path=[],l.explain=null,l.result=null,l.cellsFilled=0}const R=cn({speed:a,createGenerator:()=>(E(),v.value?u.value.generator():null),applyStep:j=>{i.value=j.table,l.cursor=j.cursor,l.deps=j.deps,l.chosen=j.chosen,l.path=j.path,l.explain=j.explain,l.result=j.result,l.cellsFilled=j.cellsFilled},clearStep:E,onAdvance:t?j=>{var Z;return n.play(((Z=ko[s.value])==null?void 0:Z.call(ko,j))??ln)}:void 0,maxSteps:Am});function H(j){R.canEdit.value&&(o.value=j,R.reset())}function K(){H(Ab(d.value.kind,it(r.value)))}function V(){r.value=He(),K()}function D(j){c.value=j}Ee(s,j=>{an[j].kind!==o.value.kind&&(o.value=an[j].defaults),R.reset()});const L=k(()=>{var j;return((j=R.current.value)==null?void 0:j.line)??null}),U=k(()=>vb[s.value]),ke=k(()=>Gu[s.value]),G=k(()=>{var Z;const j=(Z=R.current.value)==null?void 0:Z.line;return j===void 0?[]:Cb(s.value).get(j)??[]}),re=k(()=>s.value in ko);return Lt(Sv({algoKey:s,input:o,speed:a,seed:r})),E(),{algoKey:s,input:o,speed:a,seed:r,currentAlgo:d,axes:h,dims:p,recurrence:g,naiveCalls:b,inputError:w,canRun:v,table:i,view:l,hoverCell:c,hoverDeps:x,stats:_,activeLine:L,pseudocodeLines:U,sourceCode:ke,activeSourceLines:G,hasSoundCues:re,status:R.status,isRunning:R.isRunning,isPaused:R.isPaused,isDone:R.isDone,canEdit:R.canEdit,delayMs:R.delayMs,elapsedMs:R.elapsedMs,stepCount:R.stepCount,cursor:R.cursor,bufferedCount:R.bufferedCount,fullyBuffered:R.fullyBuffered,truncated:R.truncated,current:R.current,canStepBack:R.canStepBack,canStepForward:R.canStepForward,setInput:H,randomizeInput:K,randomizeSeed:V,setHoverCell:D,run:R.run,pause:R.pause,reset:R.reset,stepForward:R.stepForward,stepBack:R.stepBack,seek:R.seek,skipToEnd:R.skipToEnd}}const Mb=`import type { DsuOp, DsuStep } from '@/types';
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
`,Ib=`import type { GraphModel, MstStep } from '@/types';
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
`,jb=`import type { GraphEdge, GraphModel, MstStep } from '@/types';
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
`,Yu={dsu:{file:"dsuOps.ts",text:Mb},kruskal:{file:"kruskal.ts",text:Ib},prim:{file:"prim.ts",text:jb}},Rb=$a(Yu),Db={dsu:["parent[i] = i, rank[i] = 0        // n singleton sets","find(x):","  walk parent pointers up to the root","  re-hang every node walked onto the root   // path compression","union(a, b):","  ra = find(a); rb = find(b)","  if ra == rb: already one set — nothing to do","  hang the lower-rank root under the higher   // union by rank","  on a tie, the surviving root’s rank goes up by 1","done — every operation in the script has run"],kruskal:["sort every edge by weight, lightest first","parent[i] = i        // every node starts as its own component","for each edge (u, v) in that order","  if find(u) == find(v): reject — u and v are already connected","  else accept (u, v) and union(u, v)","  stop early once V - 1 edges have been accepted","done — spanning tree, or a spanning forest if the graph was disconnected"],prim:["pick a start node; the tree holds just that node","offer every edge leaving the tree as a candidate","take the lightest candidate","  if both its ends are already in the tree, drop it   // it would close a cycle","  otherwise accept it: its far end joins the tree and offers its own edges","no candidate left but nodes remain — restart from an unreached node","done — spanning tree, or a spanning forest if the graph was disconnected"]},Al=e=>{if(e.kind!=="mst")return ln;const t=e.consideringEdge;return t===null?ln:e.acceptedEdges.includes(t)?["hit"]:e.rejectedEdges.includes(t)?["miss"]:["compare"]},Lb=7,Nb=6,Pb=2,Fb=e=>e.kind!=="dsu"?ln:e.line===Lb?["hit"]:e.line===Nb?["miss"]:e.line===Pb?["compare"]:ln,$o={dsu:Fb,kruskal:Al,prim:Al},Tl=400,Bb=.42,Vb=.35,Hb=20;function Xu(e=10,t=it(He()),n){const s=Math.max(1,Math.floor(e)),o=Tl/2,a=Tl*Bb,r=(n==null?void 0:n.weighted)??!1,i=(n==null?void 0:n.maxWeight)??Hb,l=Array.from({length:s},(g,b)=>{const w=2*Math.PI*b/s-Math.PI/2;return{id:b,label:`N${b}`,x:o+a*Math.cos(w),y:o+a*Math.sin(w)}}),c=new Set,d=[];function u(g,b){if(g===b)return;const w=g<b?`${g}-${b}`:`${b}-${g}`;if(c.has(w))return;c.add(w);const v=r?t.int(1,i):void 0;d.push(v===void 0?{id:w,from:g,to:b}:{id:w,from:g,to:b,weight:v})}for(let g=0;g<s;g++)u(g,(g+1)%s);const h=s>2?Math.max(1,Math.round(s*Vb)):0;for(let g=0;g<h;g++){const b=t.int(0,s-1),w=t.int(0,s-1);u(b,w)}const p=new Map(l.map(g=>[g.id,[]]));for(const g of d)p.get(g.from).push(g.to),p.get(g.to).push(g.from);return{nodes:l,edges:d,adjacency:p}}const Ua=8,Ju=3,Qu=14,zb=20;function Ol(e){return{parent:Array.from({length:e},(t,n)=>n),rank:new Array(e).fill(0),setSize:new Array(e).fill(1),findPath:[],compressed:[],finds:0,unions:0,compressions:0,maxDepth:0}}function Ar(e,t){const n=it(t),s=Math.max(2,e),o=[];for(let a=0;a<Math.min(6,s-1);a++)o.push({kind:"union",a:n.int(0,s-1),b:n.int(0,s-1)});for(let a=0;a<3;a++)o.push({kind:"find",a:n.int(0,s-1)});return o}function Ub(e={}){const{audio:t=!0}=e,n=po(),s=N("kruskal"),o=N(Ua),a=N(60),r=N(He()),i=N([]),l=N(null),c=N({nodes:[],edges:[],adjacency:new Map}),d=N(Ol(Ua)),u=Pe({consideringEdge:null,acceptedEdges:[],rejectedEdges:[],queue:[],totalWeight:0,components:Ua}),h=N(null),p=N(null),g=N(null),b=k(()=>wa[s.value]),w=k(()=>b.value.mode==="dsu"),v=k(()=>[...c.value.edges].sort((X,me)=>{const Te=(X.weight??1)-(me.weight??1);return Te!==0?Te:X.id.localeCompare(me.id)}));function x(X,me){let Te=me;for(let Ue=0;Ue<X.length&&X[Te]!==Te;Ue++)Te=X[Te];return Te}const _=k(()=>new Map(c.value.nodes.map((X,me)=>[X.id,me]))),E=k(()=>{const X=new Map;for(const me of u.rejectedEdges)X.set(me,"rejected");for(const me of u.acceptedEdges)X.set(me,"accepted");return u.consideringEdge!==null&&!X.has(u.consideringEdge)&&X.set(u.consideringEdge,"considering"),X}),R=k(()=>{const X=new Map,me=new Set(u.acceptedEdges);for(const Ue of c.value.edges)me.has(Ue.id)&&(X.set(Ue.from,"accepted"),X.set(Ue.to,"accepted"));const Te=c.value.edges.find(Ue=>Ue.id===u.consideringEdge);return Te&&(X.set(Te.from,"considering"),X.set(Te.to,"considering")),X}),H=k(()=>{var Te;const X=new Map;if(w.value)return X;const me=d.value.parent;for(const Ue of c.value.nodes){const lt=_.value.get(Ue.id);if(lt===void 0||lt>=me.length)continue;const B=x(me,lt);X.set(Ue.id,`set ${((Te=c.value.nodes[B])==null?void 0:Te.label)??B}`)}return X}),K=k(()=>({finds:d.value.finds,unions:d.value.unions,compressions:d.value.compressions,maxDepth:d.value.maxDepth,totalWeight:u.totalWeight,components:u.components}));function V(){u.consideringEdge=null,u.acceptedEdges=[],u.rejectedEdges=[],u.queue=[],u.totalWeight=0,u.components=w.value?o.value:c.value.nodes.length}function D(){d.value=Ol(w.value?o.value:c.value.nodes.length),h.value=null,p.value=null,g.value=null,V()}const L=cn({speed:a,createGenerator:()=>{D();const X=b.value;if(X.mode==="dsu")return X.generator(o.value,[...i.value]);if(c.value.nodes.length===0)return null;const me=typeof l.value=="number"?l.value:c.value.nodes[0].id;return X.generator(c.value,me)},applyStep:X=>{if(d.value=X.forest,g.value=X.explain,X.kind==="dsu"){h.value=X.op,p.value=X.active,u.consideringEdge=null,u.acceptedEdges=[],u.rejectedEdges=[],u.queue=[],u.totalWeight=0,u.components=X.forest.parent.filter((me,Te)=>me===Te).length;return}h.value=null,p.value=null,u.consideringEdge=X.consideringEdge,u.acceptedEdges=X.acceptedEdges,u.rejectedEdges=X.rejectedEdges,u.queue=X.queue,u.totalWeight=X.totalWeight,u.components=X.components},clearStep:D,onAdvance:t?X=>{var me;return n.play(((me=$o[s.value])==null?void 0:me.call($o,X))??ln)}:void 0});function U(X=!1){var Te;c.value=Xu(o.value,it(r.value),{weighted:!0,maxWeight:zb}),X&&l.value!==null&&c.value.adjacency.has(l.value)||(l.value=((Te=c.value.nodes[0])==null?void 0:Te.id)??null),L.reset()}function ke(X){L.canEdit.value&&(i.value=[...X],L.reset())}function G(){ke(Ar(o.value,r.value))}function re(X){L.canEdit.value&&c.value.adjacency.has(X)&&(l.value=X)}function j(){r.value=He(),U(),G()}const Z=k(()=>{var X;return((X=L.current.value)==null?void 0:X.line)??null}),de=k(()=>Db[s.value]??[]),W=k(()=>Yu[s.value]),ce=k(()=>{var me;const X=(me=L.current.value)==null?void 0:me.line;return X===void 0?[]:Rb(s.value).get(X)??[]}),Se=k(()=>s.value in $o),{hydrated:tt}=Lt(_v({algoKey:s,nodeCount:o,speed:a,seed:r,startId:l,opScript:i}));return U(tt.has("start")),tt.has("ops")||(i.value=Ar(o.value,r.value)),{algoKey:s,nodeCount:o,speed:a,seed:r,opScript:i,startId:l,graph:c,sortedEdges:v,forest:d,highlights:u,activeOp:h,activeNode:p,explain:g,stats:K,nodeTone:R,edgeTone:E,nodeBadge:H,currentAlgo:b,isDsuMode:w,activeLine:Z,pseudocodeLines:de,sourceCode:W,activeSourceLines:ce,hasSoundCues:Se,status:L.status,isRunning:L.isRunning,isPaused:L.isPaused,isDone:L.isDone,canEdit:L.canEdit,delayMs:L.delayMs,elapsedMs:L.elapsedMs,stepCount:L.stepCount,cursor:L.cursor,bufferedCount:L.bufferedCount,fullyBuffered:L.fullyBuffered,current:L.current,canStepBack:L.canStepBack,canStepForward:L.canStepForward,generate:U,setOpScript:ke,randomizeOpScript:G,randomizeSeed:j,setStart:re,run:L.run,pause:L.pause,reset:L.reset,stepForward:L.stepForward,stepBack:L.stepBack,seek:L.seek,skipToEnd:L.skipToEnd}}const Zu="abcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ",qb=3;function*ed(){const e=[...Zu],t=e.length;for(let n=1;n<=qb;n++){const s=t**n;for(let o=0;o<s;o++){let a="",r=o;for(let i=0;i<n;i++)a=e[r%t]+a,r=Math.floor(r/t);yield a}}}function Kb(e,t,n){const s=xa(n.capacity),o=Zn[n.hashFnKey].hash,a=n.exclude??new Set,r=(e%s+s)%s,i=[];for(const l of ed())if(!a.has(l)&&ii(o(l),s)===r&&(i.push(l),i.length>=t))break;return i}function Wb(e,t,n){const s=xa(t.capacity),o=Zn[t.hashFnKey].hash,a=t.exclude??new Set;if(n!==void 0){const l=Kb(n,e,t),c=(n%s+s)%s;if(l.length===e)return{bucket:c,keys:l}}const r=new Map;for(const l of ed()){if(a.has(l))continue;const c=ii(o(l),s),d=r.get(c)??[];if(d.push(l),r.set(c,d),d.length>=e)return{bucket:c,keys:d}}let i={bucket:0,keys:[]};for(const[l,c]of r)c.length>i.keys.length&&(i={bucket:l,keys:c});return i}function td(e,t,n){const s=new Set(n??[]),o=[];for(let a=0;a<t*50&&o.length<t;a++){const r=e.int(2,3);let i="";for(let l=0;l<r;l++)i+=Zu[e.int(0,25)];s.has(i)||(s.add(i),o.push(i))}return o}const Gb={chaining:["insert(key):","  h = hash(key);  home = h mod capacity","  walk bucket[home]’s chain, link by link","    key already in the chain -> overwrite its value","    end of the chain reached -> append the key","    a different key here -> collision; the chain just gets longer","  if size / capacity > threshold: grow, then rehash every key","search(key): walk the same chain from the front","  key found -> report the bucket holding it","  end of chain -> the key is not in the table","delete(key): walk the chain to find the key","  unlink it; the chain simply gets shorter","done — every operation in the script has run"],linear:["insert(key):","  h = hash(key);  home = h mod capacity","  probe (home + k) mod capacity for k = 0, 1, 2, ...","    key already in this slot -> overwrite its value","    slot empty (or a reusable tombstone) -> put the key here","    a different key here -> collision; probe the next slot","  if slots used / capacity > threshold: grow, then rehash every key","search(key): walk the same probe sequence from home","  key found -> report the slot holding it","  first EMPTY slot -> the key is not in the table","delete(key): walk the sequence to find the key","  leave a TOMBSTONE behind, never an empty slot","done — every operation in the script has run"],quadratic:["insert(key):","  h = hash(key);  home = h mod capacity","  probe (home + k(k+1)/2) mod capacity for k = 0, 1, 2, ...","    key already in this slot -> overwrite its value","    slot empty (or a reusable tombstone) -> put the key here","    a different key here -> collision; widen the jump and probe again","  if slots used / capacity > threshold: grow, then rehash every key","search(key): walk the same probe sequence from home","  key found -> report the slot holding it","  first EMPTY slot -> the key is not in the table","delete(key): walk the sequence to find the key","  leave a TOMBSTONE behind, never an empty slot","done — every operation in the script has run"],double:["insert(key):","  h = hash(key);  home = h mod capacity;  step = h2(h) | 1","  probe (home + k * step) mod capacity for k = 0, 1, 2, ...","    key already in this slot -> overwrite its value","    slot empty (or a reusable tombstone) -> put the key here","    a different key here -> collision; jump another step","  if slots used / capacity > threshold: grow, then rehash every key","search(key): walk the same probe sequence from home","  key found -> report the slot holding it","  first EMPTY slot -> the key is not in the table","delete(key): walk the sequence to find the key","  leave a TOMBSTONE behind, never an empty slot","done — every operation in the script has run"]},So=`// The generators that turn a script of hash-table operations into watchable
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
`,nd={chaining:{file:"hashtable/ops.ts",text:So},linear:{file:"hashtable/ops.ts",text:So},quadratic:{file:"hashtable/ops.ts",text:So},double:{file:"hashtable/ops.ts",text:So}},Yb=$a(nd),Ml=Object.freeze(["compare"]),Xb=Object.freeze(["hit"]),Il=Object.freeze(["miss"]),Jb=Object.freeze(["swap"]);function Qb(e){if(e.probeIndex===null||e.key===null)return!1;const t=e.buckets[e.probeIndex];if(!t||t.state!=="occupied")return!1;const n=t.entries[e.probeSeq.length-1]??t.entries[0];return n!==void 0&&n.key!==e.key}const Zb=e=>{switch(e.phase){case"probing":return Qb(e)?Il:Ml;case"hashing":return Ml;case"inserted":case"updated":case"found":case"deleted":return Xb;case"not-found":return Il;case"resizing":return Jb;default:return ln}},ev=new Set(["inserted","updated","found","not-found","deleted"]),sd=8,tv=3;function jl(e){return Array.from({length:e},()=>({entries:[],state:"empty"}))}function od(e,t=sd){const n=td(it(e),t),s=n.map(o=>({kind:"insert",key:o}));return n.length===0||(s.push({kind:"search",key:n[Math.floor(n.length/2)]}),s.push({kind:"delete",key:n[0]})),s}function nv(e={}){const{audio:t=!0}=e,n=po(),s=N(Lu),o=N(Iu),a=N(8),r=N(.75),i=N(60),l=N(He()),c=N([]),d=k(()=>xa(a.value)),u=k(()=>ju(s.value,r.value)),h=k(()=>ka[s.value]),{hydrated:p}=Lt(Mv({strategyKey:s,hashFnKey:o,capacity:a,threshold:r,speed:i,seed:l,script:c}));p.has("ops")||(c.value=od(l.value));const g=N(jl(d.value)),b=Pe({capacity:d.value,size:0,loadFactor:0,op:null,key:null,hash:null,homeIndex:null,probeIndex:null,probeSeq:[],phase:"idle",explain:null}),w=Pe({probes:0,collisions:0,resizes:0,opsDone:0});let v=[];function*x(W){let ce=0;for(const Se of W)ev.has(Se.phase)&&(ce+=1),v.push(ce),yield Se}function _(){g.value=jl(d.value),b.capacity=d.value,b.size=0,b.loadFactor=0,b.op=null,b.key=null,b.hash=null,b.homeIndex=null,b.probeIndex=null,b.probeSeq=[],b.phase="idle",b.explain=null,w.probes=0,w.collisions=0,w.resizes=0,w.opsDone=0}const E=cn({speed:i,createGenerator:()=>{_(),v=[];const W=c.value.map(ce=>({...ce}));return x(h.value.generator(W,{hashFnKey:o.value,capacity:a.value,threshold:r.value}))},applyStep:(W,ce)=>{g.value=W.buckets,b.capacity=W.capacity,b.size=W.size,b.loadFactor=W.loadFactor,b.op=W.op,b.key=W.key,b.hash=W.hash,b.homeIndex=W.homeIndex,b.probeIndex=W.probeIndex,b.probeSeq=W.probeSeq,b.phase=W.phase,b.explain=W.explain,w.probes=W.probes,w.collisions=W.collisions,w.resizes=W.resizes,w.opsDone=v[ce]??0},clearStep:_,onAdvance:t?W=>n.play(Zb(W)):void 0}),R=k(()=>w.opsDone===0?0:w.probes/w.opsDone);function H(){return new Set(c.value.map(W=>W.key))}function K(W){c.value=W.map(ce=>({...ce})),E.reset()}function V(W,ce){ce!==""&&(c.value=[...c.value,{kind:W,key:ce}],E.reset())}function D(W){c.value=c.value.filter((ce,Se)=>Se!==W),E.reset()}function L(){c.value=[],E.reset()}function U(W=sd){const ce=td(it(l.value),W,H());c.value=[...c.value,...ce.map(Se=>({kind:"insert",key:Se}))],E.reset()}function ke(W=tv,ce){const Se=Wb(W,{hashFnKey:o.value,capacity:a.value,exclude:H()},ce);return c.value=[...c.value,...Se.keys.map(tt=>({kind:"insert",key:tt}))],E.reset(),Se.bucket}function G(){l.value=He()}Ee([s,o,a,r],()=>E.reset());const re=k(()=>{var W;return((W=E.current.value)==null?void 0:W.line)??null}),j=k(()=>Gb[s.value]),Z=k(()=>nd[s.value]),de=k(()=>{var ce;const W=(ce=E.current.value)==null?void 0:ce.line;return W===void 0?[]:Yb(s.value).get(W)??[]});return{strategyKey:s,hashFnKey:o,capacity:a,threshold:r,speed:i,seed:l,script:c,startCapacity:d,activeThreshold:u,currentAlgo:h,buckets:g,view:b,stats:w,avgProbes:R,activeLine:re,pseudocodeLines:j,sourceCode:Z,activeSourceLines:de,status:E.status,isRunning:E.isRunning,isPaused:E.isPaused,isDone:E.isDone,canEdit:E.canEdit,delayMs:E.delayMs,elapsedMs:E.elapsedMs,stepCount:E.stepCount,cursor:E.cursor,bufferedCount:E.bufferedCount,fullyBuffered:E.fullyBuffered,current:E.current,canStepBack:E.canStepBack,canStepForward:E.canStepForward,setScript:K,addOp:V,removeOp:D,clearScript:L,bulkLoad:U,forceCollision:ke,randomizeSeed:G,run:E.run,pause:E.pause,reset:E.reset,stepForward:E.stepForward,stepBack:E.stepBack,seek:E.seek,skipToEnd:E.skipToEnd}}function ui(e){return e.threads.map(t=>t.instructions.length)}function sv(e){return e.map(t=>({id:t.id,pc:t.pc,status:t.status,locals:{...t.locals}}))}function ov(e,t){return e.threads.every((n,s)=>n.pc>=t[s])}function Tr(e,t){const n=ui(e),s=n.map(()=>0);for(const o of t)if(!Number.isInteger(o)||o<0||o>=n.length||(s[o]+=1,s[o]>n[o]))return!1;return s.every((o,a)=>o===n[a])}function*ad(e,t){const n=ui(e),s=e.createState();for(let o=0;o<t.length;o++){const a=t[o],r=s.threads[a],i=e.threads[a].instructions[r.pc];if(!i)continue;i.exec(s,a),r.pc+=1,r.pc>=n[a]&&(r.status="done");const l=ov(s,n);yield{threads:sv(s.threads),sharedMem:{...s.shared},lockOwners:{...s.locks},lastAction:{threadId:a,instruction:i.label},violated:!e.invariant.holds(s,l),done:l}}}function av(e,t){let n=-1,s=0;for(const o of ad(e,t))o.violated&&n===-1&&(n=s),s+=1;return{schedule:[...t],violates:n!==-1,firstViolationIndex:n}}const rd=6e3;function rv(e){let t="";for(const n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function iv(e){const t=e.replace(/-/g,"+").replace(/_/g,"/");try{const n=atob(t),s=new Uint8Array(n.length);for(let o=0;o<n.length;o++)s[o]=n.charCodeAt(o);return s}catch{return}}function lv(e){return e.length>rd?null:rv(new TextEncoder().encode(e))}function cv(e){const t=iv(e);if(t!==void 0)try{const n=new TextDecoder("utf-8",{fatal:!0}).decode(t);return n.length>rd?void 0:n}catch{return}}const di=2e4,uv=3e3,dv=5e3,hv=250,ro=500,id=5,hi=60,ld=22,cd=60,Or=`// Write any sorting algorithm you like.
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
`;function Tn(e){return String(e)}function On(e){const t=nb(e);return t===null?void 0:t}function ds(e){if(e.trim()==="")return;const t=Number(e);return Number.isInteger(t)?t:void 0}function Io(e){const t=[];for(const n of e.split(",")){const s=ds(n);if(s===void 0)return;t.push(s)}return t}const qa={algo:"bubble",size:45,speed:60};function pv(e){return{algo:{ref:e.algoKey,encode:t=>t===qa.algo?null:t,decode:t=>Gt(Jn,t)},size:{ref:e.size,encode:t=>t===qa.size?null:String(t),decode:t=>Xe(t,10,100),debounceMs:250},speed:{ref:e.speed,encode:t=>t===qa.speed?null:String(t),decode:t=>Xe(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:On}}}const _o={algo:"binary",size:20,speed:60,target:0};function fv(e){return{algo:{ref:e.algoKey,encode:t=>t===_o.algo?null:t,decode:t=>Gt(ba,t)},size:{ref:e.size,encode:t=>t===_o.size?null:String(t),decode:t=>Xe(t,10,50),debounceMs:250},speed:{ref:e.speed,encode:t=>t===_o.speed?null:String(t),decode:t=>Xe(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:On},target:{ref:e.target,encode:t=>t===_o.target?null:String(t),decode:t=>Xe(t,0,99)}}}const mv=200,Mr={values:[50,30,70,20,40,60,80],speed:60},Ir={values:[4,9,12,27,15,31,18],speed:60};function ud(e,t){return{ref:e,encode:n=>n.join()===t.join()?null:n.join(","),decode:n=>{if(n.trim()==="")return[];const s=Io(n);return s&&s.length<=mv?s:void 0}}}function dd(e,t){return{ref:e,encode:n=>n===t?null:String(n),decode:n=>Xe(n,1,100),debounceMs:250}}function gv(e){return{vals:ud(e.values,Mr.values),speed:dd(e.speed,Mr.speed)}}function bv(e){return{vals:ud(e.values,Ir.values),mode:{ref:e.isMinHeap,encode:t=>t?null:"max",decode:t=>t==="max"?!1:t==="min"?!0:void 0},speed:dd(e.speed,Ir.speed)}}function vv(e,t){const n="bfs",o={row:Math.floor(t.rows/2),col:0},a={row:Math.floor(t.rows/2),col:t.cols-1},r=(i,l)=>i.row===l.row&&i.col===l.col;return{algo:{ref:e.algoKey,encode:i=>i===n?null:i,decode:i=>Gt(va,i)},speed:{ref:e.speed,encode:i=>i===60?null:String(i),decode:i=>Xe(i,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:On},start:{ref:e.start,encode:i=>r(i,o)?null:$l(i),decode:i=>Sl(i,t.rows,t.cols)},end:{ref:e.end,encode:i=>r(i,a)?null:$l(i),decode:i=>Sl(i,t.rows,t.cols)}}}function Rl(e){return k({get:()=>({row:e.row,col:e.col}),set:t=>{e.row=t.row,e.col=t.col}})}const Dl={algo:"bfs",speed:60};function yv(e){return{algo:{ref:e.algoKey,encode:t=>t===Dl.algo?null:t,decode:t=>Gt(ya,t)},speed:{ref:e.speed,encode:t=>t===Dl.speed?null:String(t),decode:t=>Xe(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:On},start:{ref:e.startId,encode:t=>t===null?null:String(t),decode:t=>Xe(t,0,9999)}}}const Ll={size:ld,speed:cd};function wv(e){return{src:{ref:e.source,encode:t=>t===Or?null:lv(t),decode:cv,debounceMs:400},size:{ref:e.size,encode:t=>t===Ll.size?null:String(t),decode:t=>Xe(t,id,hi),debounceMs:250},speed:{ref:e.speed,encode:t=>t===Ll.speed?null:String(t),decode:t=>Xe(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:On}}}const Nl={scenario:Nu,speed:60};function xv(e,t){return{scenario:{ref:e.scenarioKey,encode:n=>n===Nl.scenario?null:n,decode:n=>Gt(ao,n)},speed:{ref:e.speed,encode:n=>n===Nl.speed?null:String(n),decode:n=>Xe(n,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:On},sched:{ref:k({get:()=>e.schedule.value.join(""),set:n=>{e.schedule.value=[...n].map(Number)}}),encode:n=>n===""?null:n,decode:n=>{if(/^[0-9]+$/.test(n))return Tr(t(),[...n].map(Number))?n:void 0}}}}const Pl={algo:"fib",speed:60};function kv(e,t){switch(e){case"scalar":{const n=ds(t);return n===void 0?void 0:{kind:"scalar",n}}case"coins":{const n=t.split(":");if(n.length!==2)return;const s=Io(n[0]),o=ds(n[1]);return s===void 0||o===void 0?void 0:{kind:"coins",coins:s,amount:o}}case"sequence":{const n=Io(t);return n===void 0?void 0:{kind:"sequence",values:n}}case"items":{const n=t.split(":");if(n.length!==2)return;const s=ds(n[1]);if(s===void 0)return;const o=[];for(const a of n[0].split(",")){const r=a.split("/");if(r.length!==2)return;const i=ds(r[0]),l=ds(r[1]);if(i===void 0||l===void 0)return;o.push({weight:i,value:l})}return{kind:"items",items:o,capacity:s}}case"strings2":{const n=t.split(":");return n.length!==2?void 0:{kind:"strings2",a:n[0],b:n[1]}}case"chain":{const n=Io(t);return n===void 0?void 0:{kind:"chain",dims:n}}}}function $v(e,t){const n=e.indexOf(":"),s=n===-1?e:e.slice(0,n),o=n===-1?"":e.slice(n+1);if(s!==t.kind)return;const a=kv(t.kind,o);if(a!==void 0)return Ko(t,a)===null?a:void 0}function Sv(e){return{algo:{ref:e.algoKey,encode:t=>t===Pl.algo?null:t,decode:t=>Gt(an,t)},speed:{ref:e.speed,encode:t=>t===Pl.speed?null:String(t),decode:t=>Xe(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:On},in:{ref:e.input,encode:t=>{const n=Ys(t),s=Ys(an[e.algoKey.value].defaults);return n===s?null:n},decode:t=>$v(t,an[e.algoKey.value])}}}const Ka={algo:"kruskal",n:8,speed:60};function Fl(e){const t=n=>n>=0&&n<e;return{encodeOp:n=>n.kind==="union"?`u${n.a}.${n.b??n.a}`:`f${n.a}`,decodeOp:n=>{const s=/^([uf])(\d+)(?:\.(\d+))?$/.exec(n);if(s===null)return;const o=Number(s[2]);if(!t(o))return;if(s[1]==="f")return s[3]===void 0?{kind:"find",a:o}:void 0;if(s[3]===void 0)return;const a=Number(s[3]);return t(a)?{kind:"union",a:o,b:a}:void 0}}}function _v(e){return{algo:{ref:e.algoKey,encode:t=>t===Ka.algo?null:t,decode:t=>Gt(wa,t)},n:{ref:e.nodeCount,encode:t=>t===Ka.n?null:String(t),decode:t=>Xe(t,Ju,Qu),debounceMs:250},speed:{ref:e.speed,encode:t=>t===Ka.speed?null:String(t),decode:t=>Xe(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:On},start:{ref:e.startId,encode:t=>t===null?null:String(t),decode:t=>Xe(t,0,9999)},ops:{ref:e.opScript,encode:t=>{const n=Fl(e.nodeCount.value),s=Go(t,n),o=Ar(e.nodeCount.value,e.seed.value);return s===Go(o,n)?null:s},decode:t=>Wu(t,Fl(e.nodeCount.value))}}}const Rs={strategy:Lu,fn:Iu,capacity:8,threshold:.75,speed:60},Ev=25,Cv=150,Wa=e=>Math.round(e*100),Av={insert:"i",search:"s",delete:"d"},Tv={i:"insert",s:"search",d:"delete"},Ov=/^([isd])([A-Za-z0-9]{1,12})$/,Ga={encodeOp:e=>`${Av[e.kind]}${e.key}`,decodeOp:e=>{const t=Ov.exec(e);if(t!==null)return{kind:Tv[t[1]],key:t[2]}}};function Mv(e){return{strategy:{ref:e.strategyKey,encode:t=>t===Rs.strategy?null:t,decode:t=>Gt(ka,t)},fn:{ref:e.hashFnKey,encode:t=>t===Rs.fn?null:t,decode:t=>Gt(Zn,t)},cap:{ref:e.capacity,encode:t=>t===Rs.capacity?null:String(t),decode:t=>Xe(t,4,64),debounceMs:250},thr:{ref:e.threshold,encode:t=>Wa(t)===Wa(Rs.threshold)?null:String(Wa(t)),decode:t=>{const n=Xe(t,Ev,Cv);return n===void 0?void 0:n/100},debounceMs:250},speed:{ref:e.speed,encode:t=>t===Rs.speed?null:String(t),decode:t=>Xe(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:Tn,decode:On},ops:{ref:e.script,encode:t=>{const n=Go(t,Ga),s=od(e.seed.value);return n===Go(s,Ga)?null:n},decode:t=>Wu(t,Ga)}}}function jr(e={}){const{syncUrl:t=!0,audio:n=!0}=e,s=po(),o=N(45),a=N(60),r=N("bubble"),i=N(He()),l=N([]),c=Pe({comparing:[],swapping:[],sorted:[]}),d=Pe({comparisons:0,swaps:0}),u=N([]),h=k(()=>Jn[r.value]),p=N(1);function g(D){const L=it(i.value);return Array.from({length:D},()=>L.int(1,99))}function b(){c.comparing=[],c.swapping=[],c.sorted=[]}function w(){d.comparisons=0,d.swaps=0}const v=cn({speed:a,createGenerator:()=>(l.value=[...u.value],b(),w(),h.value.generator([...u.value])),applyStep:D=>{l.value=D.array,c.comparing=D.comparing,c.swapping=D.swapping,c.sorted=D.sorted,d.comparisons=D.comparisons,d.swaps=D.swaps},clearStep:()=>{l.value=[...u.value],b(),w()},onAdvance:n?D=>{var L;return s.play(((L=xo[r.value])==null?void 0:L.call(xo,D))??ln)}:void 0});function x(){u.value=g(o.value),p.value=Math.max(...u.value,1),v.reset()}function _(D){D.length!==0&&(u.value=[...D],o.value=D.length,p.value=Math.max(...D,1),v.reset())}const E=k(()=>{var D;return((D=v.current.value)==null?void 0:D.line)??null}),R=k(()=>zu[r.value]),H=k(()=>{var L;const D=(L=v.current.value)==null?void 0:L.line;return D===void 0?[]:eb(r.value).get(D)??[]}),K=k(()=>r.value in xo);function V(){i.value=He(),x()}return t&&Lt(pv({algoKey:r,size:o,speed:a,seed:i})),x(),{size:o,speed:a,algoKey:r,seed:i,array:l,baseArray:u,highlights:c,stats:d,maxValue:p,currentAlgo:h,status:v.status,isRunning:v.isRunning,isPaused:v.isPaused,isDone:v.isDone,canEdit:v.canEdit,delayMs:v.delayMs,elapsedMs:v.elapsedMs,stepCount:v.stepCount,cursor:v.cursor,bufferedCount:v.bufferedCount,fullyBuffered:v.fullyBuffered,current:v.current,activeLine:E,sourceCode:R,activeSourceLines:H,hasSoundCues:K,canStepBack:v.canStepBack,canStepForward:v.canStepForward,generate:x,randomizeSeed:V,setArray:_,run:v.run,pause:v.pause,reset:v.reset,stepForward:v.stepForward,stepBack:v.stepBack,seek:v.seek,skipToEnd:v.skipToEnd}}const Iv={class:"av-card p-4 sm:p-5"},jv={key:0,class:"mb-3 flex items-center justify-between"},Rv={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},Dv={key:1,class:"mb-3 text-xs font-semibold uppercase tracking-wider text-ink-faint"},xe=Q({__name:"AvPanel",props:{title:{}},setup(e){return(t,n)=>(y(),$("div",Iv,[t.$slots.header?(y(),$("div",jv,[m("h2",Rv,T(e.title),1),vn(t.$slots,"header")])):e.title?(y(),$("h2",Dv,T(e.title),1)):se("",!0),vn(t.$slots,"default")]))}}),Lv={class:"flex flex-wrap items-center gap-3 text-xs text-ink-muted"},Bn=Q({__name:"AvLegend",props:{items:{}},setup(e){return(t,n)=>(y(),$("div",Lv,[(y(!0),$(J,null,le(e.items,s=>(y(),$("span",{key:s.label,class:"flex items-center gap-1.5"},[m("i",{class:ee(["h-3 w-3 rounded-mark",f(Ze)[s.tone]])},null,2),I(T(s.label),1)]))),128))]))}}),Nv={key:0,class:"mt-1 select-none px-3","aria-hidden":"true"},Pv={class:"flex items-start gap-[2px] sm:gap-1"},Fv={key:0,class:"nums mt-0.5 font-mono text-[9px] leading-none text-ink-faint"},Bv=Q({__name:"AvRulerRail",props:{length:{},step:{default:5},minLength:{default:12}},setup(e){const t=e,n=k(()=>t.length>=t.minLength),s=k(()=>{const a=Math.ceil(t.length/12);return Math.max(t.step,Math.ceil(a/t.step)*t.step)}),o=k(()=>Array.from({length:t.length},(a,r)=>({index:r,major:r%s.value===0})));return(a,r)=>n.value?(y(),$("div",Nv,[m("div",Pv,[(y(!0),$(J,null,le(o.value,i=>(y(),$("div",{key:i.index,class:"flex flex-1 flex-col items-center"},[m("span",{class:ee(["w-px bg-line-strong",i.major?"h-1.5 opacity-100":"h-1 opacity-40"])},null,2),i.major?(y(),$("span",Fv,T(i.index),1)):se("",!0)]))),128))])])):se("",!0)}});function Vv(e,t){return e.swapping.has(t)?"active":e.comparing.has(t)?"probe":e.sorted.has(t)?"settled":"idle"}function pi(e,t){return`${e/t*98+2}%`}const Hv={class:"flex min-h-0 flex-1 items-end gap-[2px] rounded-xl bg-surface-alt p-3 sm:gap-1"},zv=["data-tone"],Uv={key:0,"data-testid":"sort-skin-item-label",class:"nums mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},qv=Q({__name:"BarsSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(e){const t=e;return(n,s)=>(y(),$("div",Hv,[(y(!0),$(J,null,le(e.items,o=>(y(),$("div",{key:o.key,"data-testid":"sort-skin-item","data-tone":o.tone,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[e.showLabels?(y(),$("span",Uv,T(o.value),1)):se("",!0),m("div",{class:ee(["w-full rounded-t-mark transition-[height,background-color] duration-150 ease-out",f(Ze)[o.tone]]),style:At({height:f(pi)(o.value,t.maxValue)})},null,6)],8,zv))),128))]))}}),Kv={class:"flex min-h-0 flex-1 flex-col rounded-xl bg-surface-alt p-3"},Wv={class:"flex flex-1 items-end gap-[2px] sm:gap-1"},Gv=["data-tone"],Yv={key:0,"data-testid":"sort-skin-item-label",class:"nums mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},Xv=Q({__name:"SpinesSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(e){const t=e;return(n,s)=>(y(),$("div",Kv,[m("div",Wv,[(y(!0),$(J,null,le(e.items,o=>(y(),$("div",{key:o.key,"data-testid":"sort-skin-item","data-tone":o.tone,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[e.showLabels?(y(),$("span",Yv,T(o.value),1)):se("",!0),m("div",{class:ee(["relative w-full rounded-t-mark transition-[height,background-color] duration-150 ease-out",f(Ze)[o.tone]]),style:At({height:f(pi)(o.value,t.maxValue)})},[...s[0]||(s[0]=[m("div",{class:"absolute inset-x-0 top-1/3 border-t border-line-strong"},null,-1)])],6)],8,Gv))),128))]),s[1]||(s[1]=m("div",{class:"border-t-2 border-line-strong"},null,-1))]))}}),Jv={class:"flex min-h-0 flex-1 items-end gap-[2px] rounded-xl bg-surface-alt p-3 sm:gap-1"},Qv=["data-tone"],Zv={key:0,"data-testid":"sort-skin-item-label",class:"nums mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},ey=Q({__name:"PeopleSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(e){const t=e;return(n,s)=>(y(),$("div",Jv,[(y(!0),$(J,null,le(e.items,o=>(y(),$("div",{key:o.key,"data-testid":"sort-skin-item","data-tone":o.tone,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[e.showLabels?(y(),$("span",Zv,T(o.value),1)):se("",!0),m("div",{class:"flex w-full flex-col items-center transition-[height] duration-150 ease-out",style:At({height:f(pi)(o.value,t.maxValue)})},[m("div",{class:ee(["aspect-square w-[55%] flex-none rounded-full transition-colors duration-150 ease-out",f(Ze)[o.tone]])},null,2),m("div",{class:ee(["w-full min-h-0 flex-1 rounded-t-mark transition-colors duration-150 ease-out",f(Ze)[o.tone]])},null,2)],4)],8,Qv))),128))]))}}),ty={class:"flex min-h-0 flex-1 overflow-y-auto flex-col gap-px rounded-xl bg-surface-alt p-3"},ny=["data-tone"],sy={class:"nums w-6 shrink-0 text-right text-[10px] text-ink-faint"},oy={class:"relative h-4 min-h-0 flex-1 rounded-mark border-b border-line"},ay=Q({__name:"CarsSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(e){const t=e;function n(s,o){return`${s/Math.max(o,1)*92+4}%`}return(s,o)=>(y(),$("div",ty,[(y(!0),$(J,null,le(e.items,a=>(y(),$("div",{key:a.key,"data-testid":"sort-skin-item","data-tone":a.tone,class:"relative flex min-h-3 flex-1 items-center gap-2"},[m("span",sy,T(a.index),1),m("div",oy,[m("div",{class:ee(["absolute top-1/2 h-3 w-5 -translate-y-1/2 rounded-full transition-[left] duration-150 ease-out",f(Ze)[a.tone]]),style:At({left:n(a.value,t.maxValue)})},null,6),e.showLabels?(y(),$("span",{key:0,class:"nums absolute top-1/2 -translate-x-1/2 -translate-y-full text-[9px] text-ink-faint",style:At({left:n(a.value,t.maxValue)})},T(a.value),5)):se("",!0)])],8,ny))),128))]))}}),ry={class:"flex min-h-0 flex-1 overflow-y-auto flex-wrap items-center gap-2 rounded-xl bg-surface-alt p-3"},iy=["data-tone"],ly=Q({__name:"CardsSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(e){const t=e,n=k(()=>{const s=t.items.length;return s<=20?{card:"h-20 w-14",text:"text-2xl"}:s<=50?{card:"h-16 w-11",text:"text-lg"}:{card:"h-12 w-8",text:"text-sm"}});return(s,o)=>(y(),$("div",ry,[(y(!0),$(J,null,le(e.items,a=>(y(),$("div",{key:a.key,"data-testid":"sort-skin-item","data-tone":a.tone,class:ee(["flex shrink-0 items-center justify-center rounded-lg border-2 shadow-sm",[n.value.card,f(Ye)[a.tone],f(wt)[a.tone]]])},[m("span",{class:ee(["nums font-bold",[n.value.text,f(Ln)[a.tone]]])},T(a.value),3)],10,iy))),128))]))}}),ys={bars:{name:"Bars",description:"The classic bar chart — value is height.",component:qv,encoding:"magnitude"},spines:{name:"Book spines",description:"A shelf of books — taller spine, bigger value.",component:Xv,encoding:"magnitude"},people:{name:"People",description:"People lining up by height — taller person, bigger value.",component:ey,encoding:"magnitude"},cars:{name:"Race cars",description:"One lane per element — further along the track, bigger value.",component:ay,encoding:"position",maxComfortableN:40,showsRail:!1},cards:{name:"Cards",description:"A hand of cards — the printed number is the value, not the size.",component:ly,encoding:"glyph",maxComfortableN:30,showsRail:!1}},Yo="bars",cy={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},uy={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},dy=["aria-label"],Xs=Q({__name:"SortStage",props:{array:{},comparing:{default:()=>[]},swapping:{default:()=>[]},sorted:{default:()=>[]},maxValue:{default:1},title:{default:"Visualization"},showLegend:{type:Boolean,default:!0},skin:{default:Yo},compact:{type:Boolean,default:!1}},setup(e){const t=e,n=k(()=>ys[t.skin]??ys[Yo]),s=k(()=>t.array.length<=25),o=k(()=>{const i={comparing:new Set(t.comparing),swapping:new Set(t.swapping),sorted:new Set(t.sorted)};return t.array.map((l,c)=>({index:c,value:l,key:c,tone:Vv(i,c)}))}),a=An([{tone:"idle",label:"Unsorted"},{tone:"probe",label:"Comparing"},{tone:"active",label:"Swapping"},{tone:"settled",label:"Sorted"}]),r=k(()=>t.swapping.length>0?`Swapping values at positions ${t.swapping.join(", ")}`:t.comparing.length>0?`Comparing values at positions ${t.comparing.join(", ")}`:t.array.length>0&&t.sorted.length===t.array.length?`${n.value.name} view: array fully sorted`:`${n.value.name} view: ${t.array.length} elements, ${t.sorted.length} sorted so far`);return(i,l)=>(y(),Y(xe,null,{default:O(()=>[m("div",cy,[m("h2",uy,T(e.title),1),e.showLegend?(y(),Y(Bn,{key:0,items:f(a)},null,8,["items"])):se("",!0)]),m("div",{role:"img","aria-label":r.value,class:ee(["av-stage flex flex-col",e.compact?"av-stage-compact":""])},[(y(),Y(Dc(n.value.component),{items:o.value,"max-value":e.maxValue,"show-labels":s.value},null,8,["items","max-value","show-labels"]))],10,dy),n.value.showsRail!==!1?(y(),Y(Bv,{key:0,length:e.array.length},null,8,["length"])):se("",!0)]),_:1}))}}),hy={class:"mt-2 flex flex-wrap items-baseline justify-between gap-2 text-xs text-ink-faint"},py={class:"nums font-mono"},fy=1800,my=Q({__name:"HeroRun",setup(e){const t=["quick","merge","heap","shell"],n=jr({syncUrl:!1,audio:!1});n.size.value=28,n.speed.value=70,n.algoKey.value=t[0],n.randomizeSeed();const s=k(()=>({path:"/sorting",query:{algo:n.algoKey.value,size:String(n.size.value),seed:String(n.seed.value)}}));let o=null,a=0;function r(){o=setTimeout(()=>{n.isDone.value&&(a=(a+1)%t.length,n.algoKey.value=t[a],n.randomizeSeed(),n.run()),r()},fy)}return Ss(()=>{var l;if(((l=globalThis.matchMedia)==null?void 0:l.call(globalThis,"(prefers-reduced-motion: reduce)").matches)??!1){n.skipToEnd(),n.seek(Math.floor(n.bufferedCount.value/2));return}n.run(),r()}),da(()=>{o!==null&&clearTimeout(o)}),(i,l)=>(y(),$("div",null,[A(Xs,{compact:"",title:f(Jn)[f(n).algoKey.value].name,"show-legend":!1,array:f(n).array.value,comparing:f(n).highlights.comparing,swapping:f(n).highlights.swapping,sorted:f(n).highlights.sorted,"max-value":f(n).maxValue.value},null,8,["title","array","comparing","swapping","sorted","max-value"]),m("p",hy,[m("span",py,T(f(n).stats.comparisons)+" comparisons, "+T(f(n).stats.swaps)+" swaps",1),A(f(It),{to:s.value,class:"font-semibold text-accent hover:underline"},{default:O(()=>[...l[0]||(l[0]=[I("Open this run →",-1)])]),_:1},8,["to"])])]))}}),gy={class:"space-y-10 sm:space-y-12"},by={class:"grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12"},vy={class:"mt-6 flex flex-wrap gap-3"},yy={class:"mt-8 flex flex-wrap gap-x-8 gap-y-3"},wy={class:"text-2xs uppercase text-ink-faint"},xy={class:"nums font-mono text-xl font-semibold text-ink"},ky={class:"mb-3 font-display text-xl font-bold text-ink"},$y={class:"grid gap-3 sm:grid-cols-2 lg:grid-cols-3"},Sy={class:"min-w-0"},_y={class:"flex items-baseline gap-2"},Ey={class:"font-display text-lg font-bold text-ink"},Cy={key:0,class:"nums text-xs text-ink-faint"},Ay={class:"mt-1 block text-sm text-ink-muted"},Ty=Q({__name:"LandingView",setup(e){const t=k(()=>{var r;const a=new Map;for(const i of Ft){const l=((r=i.meta)==null?void 0:r.group)??"More";a.set(l,[...a.get(l)??[],i])}return[...a].map(([i,l])=>({name:i,routes:l}))}),{lastVisited:n}=Fu(),s=k(()=>n.value?Ft.find(a=>a.name===n.value):void 0),o=k(()=>[{label:"Categories",value:Ft.length},{label:"Algorithms",value:Ft.reduce((a,r)=>{var i;return a+(((i=r.meta)==null?void 0:i.count)??0)},0)},{label:"Themes",value:ci.length}]);return(a,r)=>(y(),$("div",gy,[m("section",by,[m("div",null,[r[2]||(r[2]=m("h1",{class:"font-display text-d-1 font-extrabold text-ink [text-wrap:balance] sm:text-d-2"}," See how algorithms actually run. ",-1)),r[3]||(r[3]=m("p",{class:"mt-4 max-w-xl text-base text-ink-muted"}," Play, pause and step backwards through every comparison, swap and visit. What you see is the real algorithm working on real data, and you can change the data. ",-1)),m("div",vy,[A(f(It),{to:"/sorting",class:"rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"},{default:O(()=>[...r[0]||(r[0]=[I("Start with sorting",-1)])]),_:1}),s.value&&s.value.name!=="sorting"?(y(),Y(f(It),{key:0,to:s.value.path,class:"rounded-xl border border-line-strong px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"},{default:O(()=>{var i;return[I("Continue with "+T((i=s.value.meta)==null?void 0:i.label),1)]}),_:1},8,["to"])):(y(),Y(f(It),{key:1,to:"/sandbox",class:"rounded-xl border border-line-strong px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"},{default:O(()=>[...r[1]||(r[1]=[I("Write your own",-1)])]),_:1}))]),m("dl",yy,[(y(!0),$(J,null,le(o.value,i=>(y(),$("div",{key:i.label},[m("dt",wy,T(i.label),1),m("dd",xy,T(i.value),1)]))),128))])]),A(my)]),(y(!0),$(J,null,le(t.value,i=>(y(),$("section",{key:i.name},[m("h2",ky,T(i.name),1),m("ul",$y,[(y(!0),$(J,null,le(i.routes,l=>(y(),$("li",{key:l.path},[A(f(It),{to:l.path,class:"flex h-full items-start justify-between gap-4 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent/50 hover:bg-surface-alt"},{default:O(()=>{var c,d,u;return[m("span",Sy,[m("span",_y,[m("span",Ey,T((c=l.meta)==null?void 0:c.label),1),(d=l.meta)!=null&&d.count?(y(),$("span",Cy,T(l.meta.count),1)):se("",!0)]),m("span",Ay,T((u=l.meta)==null?void 0:u.pitch),1)]),A(Vg,{name:String(l.name),class:"mt-1 shrink-0"},null,8,["name"])]}),_:2},1032,["to"])]))),128))])]))),128))]))}});function Oy(e,t,n){const s=()=>n.value?[e,t]:[e],o=c=>()=>s().forEach(c),a=c=>k(()=>s().some(c)),r=c=>k(()=>Math.max(...s().map(c))),i=a(c=>c.isRunning.value),l=k(()=>!i.value&&s().some(c=>c.isPaused.value));return{status:k(()=>i.value?"running":l.value?"paused":s().every(c=>c.status.value==="done")?"done":"idle"),isRunning:i,isPaused:l,cursor:r(c=>c.cursor.value),bufferedCount:r(c=>c.bufferedCount.value),canStepBack:a(c=>c.canStepBack.value),canStepForward:a(c=>c.canStepForward.value),run:()=>{const c=l.value;s().forEach(d=>{(!c||d.status.value!=="done")&&d.run()})},pause:o(c=>c.pause()),reset:o(c=>c.reset()),stepForward:o(c=>c.stepForward()),stepBack:()=>{const c=Math.max(...s().map(d=>d.cursor.value))-1;s().forEach(d=>d.seek(c))},seek:c=>s().forEach(d=>d.seek(c)),skipToEnd:o(c=>c.skipToEnd())}}const My={bubble:["for i = 0 to n - 2","  for j = 0 to n - 2 - i","    if a[j] > a[j + 1]","      swap a[j] and a[j + 1]","  a[n - 1 - i] is now in its final position","  if nothing was swapped: stop early","done — array is sorted"],selection:["for i = 0 to n - 1","  min = i","  for j = i + 1 to n - 1","    if a[j] < a[min]: min = j","  if min != i","    swap a[i] and a[min]","  a[i] is now in its final position","done — array is sorted"],insertion:["for i = 1 to n - 1","  j = i","  while j > 0 and a[j - 1] > a[j]","    swap a[j - 1] and a[j]","    j = j - 1","done — array is sorted"],merge:["mergesort(lo, hi):","  if hi - lo <= 1: return","  mid = (lo + hi) / 2","  mergesort(lo, mid); mergesort(mid, hi)","  while both halves still have items","    compare a[i] and a[j]; move the smaller into buffer","  append whatever remains of either half","  copy the buffer back into a[lo..hi)","done — array is sorted"],quick:["quicksort(lo, hi):","  if lo >= hi: return","  pivot = a[hi]; i = lo","  for j = lo to hi - 1","    if a[j] < pivot","      swap a[i] and a[j]; i = i + 1","  swap a[i] and a[hi]   // pivot into its final position","  quicksort(lo, i - 1); quicksort(i + 1, hi)","done — array is sorted"],heap:["siftDown(root, hi):","  while root still has a child at or before hi","    child = the larger child of root","    if a[root] >= a[child]: stop","    swap a[root] and a[child]; root = child","build the max-heap: for i = n/2 - 1 down to 0","  siftDown(i, n - 1)","for end = n - 1 down to 1","  swap a[0] and a[end]   // the max lands in its final slot","  siftDown(0, end - 1)","done — array is sorted"],shell:["for gap = n/2; gap > 0; gap = gap/2","  for i = gap to n - 1","    j = i","    while j >= gap and a[j - gap] > a[j]","      swap a[j - gap] and a[j]","      j = j - gap","done — array is sorted"],comb:["gap = n; swapped = true","while gap > 1 or swapped","  gap = max(1, floor(gap / 1.3))","  swapped = false","  for i = 0 while i + gap < n","    if a[i] > a[i + gap]","      swap a[i] and a[i + gap]; swapped = true","done — array is sorted"],counting:["count = zeros, sized max(a) + 1","for i = 0 to n - 1","  count[a[i]] = count[a[i]] + 1","for v = 1 to max","  count[v] = count[v] + count[v - 1]   // where each value ends","for i = n - 1 down to 0   // backwards keeps equal values in order","  d = count[a[i]] - 1; count[a[i]] = d","  output[d] = a[i]","done — array is sorted"],radix:["for exp = 1, 10, 100, ... while max / exp > 0","  digit(v) = (v / exp) mod 10","  count = ten zeros","  for i = 0 to n - 1","    count[digit(a[i])] = count[digit(a[i])] + 1","  for d = 1 to 9","    count[d] = count[d] + count[d - 1]   // where each digit ends","  for i = n - 1 down to 0   // backwards keeps the pass stable","    k = count[digit(a[i])] - 1; count[digit(a[i])] = k","    output[k] = a[i]","  a = output   // now ordered by every digit up to exp","done — array is sorted"]},Iy={class:"contents lg:col-start-2 lg:row-start-1 lg:flex lg:min-w-0 lg:flex-col lg:gap-4"},jy={class:"order-1 min-w-0"},Ry={key:0,class:"sticky bottom-2 top-2 z-20 order-2 min-w-0 lg:static lg:z-auto"},Dy={key:2,class:"order-5 flex min-w-0 flex-col gap-4"},Yt=Q({__name:"AvWorkbench",props:{wideSetup:{type:Boolean,default:!1},setupFirst:{type:Boolean,default:!1}},setup(e){return(t,n)=>(y(),$("div",{class:ee(["flex flex-col gap-4 lg:grid lg:items-start",e.wideSetup?"lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)]":"lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]"])},[m("div",Iy,[m("div",jy,[vn(t.$slots,"stage")]),t.$slots.transport?(y(),$("div",Ry,[vn(t.$slots,"transport")])):se("",!0),t.$slots.readout?(y(),$("div",{key:1,class:ee(["min-w-0",e.setupFirst?"order-4":"order-3"])},[vn(t.$slots,"readout")],2)):se("",!0),t.$slots.details?(y(),$("div",Dy,[vn(t.$slots,"details")])):se("",!0)]),m("div",{class:ee(["flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-1",e.setupFirst?"order-3":"order-4"])},[vn(t.$slots,"setup")],2)],2))}}),Ly=["disabled","aria-pressed"],Ny="flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none",Py="rounded-xl bg-surface-alt px-3 py-2 text-xs font-semibold text-ink-muted transition-all hover:bg-surface-raised hover:text-ink disabled:cursor-not-allowed disabled:opacity-50",Fy="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-alt text-ink transition-all hover:bg-surface-raised active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40",ge=Q({__name:"AvButton",props:{variant:{default:"neutral"},active:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1}},setup(e){const t=e,n={primary:"bg-ok text-ink-inverse shadow-md shadow-ok/30 hover:bg-ok/90",warning:"bg-warn text-ink-inverse shadow-md shadow-warn/30 hover:bg-warn/90",danger:"bg-danger text-ink-inverse shadow-md shadow-danger/30 hover:bg-danger/90",neutral:"bg-surface-alt text-ink hover:bg-surface-raised"},s={primary:"hover:shadow-lg",warning:"hover:shadow-lg",danger:"hover:shadow-lg",neutral:""},o={selector:{base:"rounded-xl px-3 py-2 text-sm font-medium transition-all disabled:cursor-not-allowed",on:"bg-accent text-accent-ink shadow-md shadow-accent/30",off:"bg-surface-alt text-ink-muted hover:bg-surface-raised hover:text-ink disabled:opacity-50"},toggle:{base:"rounded-lg px-3 py-1.5 text-xs font-semibold transition-all disabled:cursor-not-allowed",on:"bg-accent text-accent-ink shadow-sm",off:"text-ink-muted hover:bg-surface-raised hover:text-ink"}},a=k(()=>t.variant==="selector"||t.variant==="toggle"),r=k(()=>{const l=t.variant;if(l==="selector"||l==="toggle"){const c=o[l];return[c.base,t.active?c.on:c.off]}return l==="quiet"?Py:l==="icon"?Fy:[Ny,n[l],s[l]]}),i=k(()=>a.value?t.active:void 0);return(l,c)=>(y(),$("button",{type:"button",class:ee(r.value),disabled:e.disabled,"aria-pressed":i.value},[vn(l.$slots,"default")],10,Ly))}}),By={key:0,class:"mt-4 rounded-xl bg-surface-alt p-4"},Vy={class:"text-sm leading-relaxed text-ink-muted"},Hy={class:"mt-3 flex flex-wrap gap-2"},zy={class:"uppercase tracking-wide text-[10px] text-ink-faint"},Uy={class:"font-mono font-semibold text-accent"},Nn=Q({__name:"AvAlgorithmSelector",props:$n({algorithms:{},title:{default:"Algorithm"},disabled:{type:Boolean,default:!1},columns:{default:2}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(e){const t=e,n=ss(e,"modelValue"),s=k(()=>Object.keys(t.algorithms)),o=k(()=>t.algorithms[n.value]),a=k(()=>o.value?Object.entries(o.value.complexity):[]),r={2:"grid grid-cols-2 gap-2",3:"grid grid-cols-2 gap-2 sm:grid-cols-3",4:"grid grid-cols-2 gap-2 sm:grid-cols-4"},i=k(()=>r[t.columns]);function l(c){t.disabled||(n.value=c)}return(c,d)=>(y(),Y(xe,{title:e.title},{default:O(()=>[m("div",{class:ee(i.value)},[(y(!0),$(J,null,le(s.value,u=>(y(),Y(ge,{key:u,variant:"selector",active:u===n.value,disabled:e.disabled,onClick:h=>l(u)},{default:O(()=>[I(T(e.algorithms[u].name),1)]),_:2},1032,["active","disabled","onClick"]))),128))],2),o.value?(y(),$("div",By,[m("p",Vy,T(o.value.description),1),m("div",Hy,[(y(!0),$(J,null,le(a.value,([u,h])=>(y(),$("span",{key:u,class:"inline-flex items-center gap-1 rounded-lg bg-surface-raised px-2.5 py-1 text-xs font-medium text-ink-muted shadow-sm"},[m("span",zy,T(u),1),m("span",Uy,T(h),1)]))),128)),o.value.stable!==void 0?(y(),$("span",{key:0,class:ee(["inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium shadow-sm",o.value.stable?"bg-ok-soft text-ok-ink":"bg-warn-soft text-warn-ink"])},T(o.value.stable?"Stable":"Unstable"),3)):se("",!0)])])):se("",!0)]),_:1},8,["title"]))}}),qy={viewBox:"0 0 24 24",class:"h-4 w-4 shrink-0","aria-hidden":"true"},Ky=["d"],Wy=["d"],Pt=Q({__name:"AvIcon",props:{name:{}},setup(e){const t={play:"M8 5v14l11-7z",pause:"M6 4h4v16H6zM14 4h4v16h-4z",back:"M18 5v14l-9-7zM5 5h2v14H5z",forward:"M6 5v14l9-7zM17 5h2v14h-2z",end:"M4 5v14l7-7zM11 5v14l7-7zM18 5h2v14h-2z"},n={reset:"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.36 2.64L3 8M3 3v5h5",shuffle:"M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16",trash:"M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m2 0-1 14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 6"};return(s,o)=>(y(),$("svg",qy,[t[e.name]?(y(),$("path",{key:0,d:t[e.name],fill:"currentColor"},null,8,Ky)):(y(),$("path",{key:1,d:n[e.name],fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,8,Wy))]))}}),Gy={class:"block"},Yy={class:"mb-1.5 flex items-center justify-between text-sm"},Xy={class:"font-medium text-ink-muted"},Jy={class:"font-mono text-accent"},Qy=["min","max","step","value","disabled","aria-valuetext"],Rt=Q({__name:"AvSlider",props:$n({label:{},min:{},max:{},step:{default:1},suffix:{default:""},disabled:{type:Boolean,default:!1}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(e){const t=e,n=ss(e,"modelValue"),s=k(()=>`${n.value}${t.suffix}`);function o(a){n.value=Number(a.target.value)}return(a,r)=>(y(),$("label",Gy,[m("div",Yy,[m("span",Xy,T(e.label),1),m("span",Jy,T(s.value),1)]),m("input",{type:"range",min:e.min,max:e.max,step:e.step,value:n.value,disabled:e.disabled,"aria-valuetext":s.value,class:"w-full",onInput:o},null,40,Qy)]))}}),Zy={class:"mt-4 grid grid-cols-2 gap-2"},ew={key:1,class:"mt-2 text-center text-xs text-ink-faint"},tw=Q({__name:"ControlsPanel",props:{size:{},canEdit:{type:Boolean},compare:{type:Boolean,default:!1},sound:{type:Boolean,default:!1},volume:{default:.4},hasSoundCues:{type:Boolean,default:!0}},emits:["update:size","update:compare","update:sound","update:volume","generate"],setup(e,{emit:t}){const n=t;return(s,o)=>(y(),Y(xe,{title:"Options"},{default:O(()=>[A(Rt,{label:"Array size","model-value":e.size,min:10,max:100,disabled:!e.canEdit,"onUpdate:modelValue":o[0]||(o[0]=a=>n("update:size",a))},null,8,["model-value","disabled"]),m("div",Zy,[A(ge,{variant:"neutral",class:"col-span-2",disabled:!e.canEdit,onClick:o[1]||(o[1]=a=>n("generate"))},{default:O(()=>[A(Pt,{name:"shuffle"}),o[5]||(o[5]=I(" Shuffle ",-1))]),_:1},8,["disabled"]),A(ge,{variant:"selector",active:e.compare,disabled:!e.canEdit,onClick:o[2]||(o[2]=a=>n("update:compare",!e.compare))},{default:O(()=>[...o[6]||(o[6]=[I(" Compare two ",-1)])]),_:1},8,["active","disabled"]),A(ge,{variant:"selector",active:e.sound,onClick:o[3]||(o[3]=a=>n("update:sound",!e.sound))},{default:O(()=>[...o[7]||(o[7]=[I(" Sound ",-1)])]),_:1},8,["active"])]),e.sound?(y(),Y(Rt,{key:0,label:"Volume",class:"mt-3","model-value":Math.round(e.volume*100),min:0,max:100,suffix:"%","onUpdate:modelValue":o[4]||(o[4]=a=>n("update:volume",a/100))},null,8,["model-value"])):se("",!0),e.sound&&!e.hasSoundCues?(y(),$("p",ew," Sound cues aren't mapped for this algorithm yet. ")):se("",!0),o[8]||(o[8]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Size and algorithm lock while a sort is running. ",-1))]),_:1}))}}),nw='input, textarea, select, [contenteditable="true"], [role="listbox"]',sw='button, a, summary, [role="button"], [role="gridcell"]',Bl='[role="gridcell"]';function ow(e){if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey)return null;const t=e.target instanceof Element?e.target:null;if(t!=null&&t.closest(nw))return null;switch(e.key){case" ":return t!=null&&t.closest(sw)?null:"toggle";case"ArrowLeft":return t!=null&&t.closest(Bl)?null:e.shiftKey?"reset":"stepBack";case"ArrowRight":return t!=null&&t.closest(Bl)?null:e.shiftKey?"skipToEnd":"stepForward";default:return null}}function aw(e){function t(n){const s=ow(n);s!==null&&(n.preventDefault(),e[s]())}Ss(()=>window.addEventListener("keydown",t)),da(()=>window.removeEventListener("keydown",t))}const rw={"aria-label":"Playback",class:"av-card p-3 shadow-lg sm:p-4 lg:shadow-none"},iw={class:"flex flex-wrap items-center gap-x-5 gap-y-3"},lw={class:"flex flex-1 items-center gap-2 sm:flex-none"},cw={class:"grid w-full min-w-0 grid-cols-[2fr_1fr] gap-4 sm:w-auto sm:flex-1"},uw=["aria-live"],Xt=Q({__name:"TransportBar",props:$n({player:{},blocked:{type:Boolean,default:!1},runLabel:{default:"Run"},caption:{default:null},hint:{default:"Press Run to watch it, or use the arrow keys to go one step at a time."}},{speed:{required:!0},speedModifiers:{}}),emits:["update:speed"],setup(e){const t=e,n=ss(e,"speed"),s=k(()=>t.player.isRunning.value),o=k(()=>t.player.bufferedCount.value>0),a=k(()=>s.value?"Pause":t.player.isPaused.value?"Resume":t.player.status.value==="done"?"Run again":t.runLabel);function r(){s.value?t.player.pause():t.blocked||t.player.run()}function i(){!t.blocked&&t.player.canStepForward.value&&t.player.stepForward()}function l(){t.player.canStepBack.value&&t.player.stepBack()}function c(){!t.blocked&&t.player.canStepForward.value&&t.player.skipToEnd()}function d(){t.player.reset()}return aw({toggle:r,stepBack:l,stepForward:i,reset:d,skipToEnd:c}),(u,h)=>(y(),$("section",rw,[m("div",iw,[m("div",lw,[A(ge,{variant:"icon","aria-label":"Reset",title:"Reset (Shift + ←)",onClick:d},{default:O(()=>[A(Pt,{name:"reset"})]),_:1}),A(ge,{variant:"icon","aria-label":"Step back",title:"Step back (←)",disabled:!e.player.canStepBack.value,onClick:l},{default:O(()=>[A(Pt,{name:"back"})]),_:1},8,["disabled"]),A(ge,{variant:s.value?"warning":"primary",class:"h-11 flex-1 whitespace-nowrap sm:w-36 sm:flex-none",title:"Play or pause (Space)",disabled:e.blocked&&!s.value,onClick:r},{default:O(()=>[A(Pt,{name:s.value?"pause":"play"},null,8,["name"]),I(" "+T(a.value),1)]),_:1},8,["variant","disabled"]),A(ge,{variant:"icon","aria-label":"Step forward",title:"Step forward (→)",disabled:e.blocked||!e.player.canStepForward.value,onClick:i},{default:O(()=>[A(Pt,{name:"forward"})]),_:1},8,["disabled"]),A(ge,{variant:"icon","aria-label":"Skip to end",title:"Skip to end (Shift + →)",disabled:e.blocked||!e.player.canStepForward.value,onClick:c},{default:O(()=>[A(Pt,{name:"end"})]),_:1},8,["disabled"])]),m("div",cw,[A(Rt,{label:"Step",min:0,max:e.player.bufferedCount.value,suffix:` / ${e.player.bufferedCount.value}`,disabled:!o.value,"model-value":e.player.cursor.value+1,"onUpdate:modelValue":h[0]||(h[0]=p=>e.player.seek(p-1))},null,8,["max","suffix","disabled","model-value"]),A(Rt,{modelValue:n.value,"onUpdate:modelValue":h[1]||(h[1]=p=>n.value=p),label:"Speed",min:1,max:100,suffix:"%"},null,8,["modelValue"])])]),m("p",{class:ee(["nums mt-3 line-clamp-3 min-h-[2.5rem] border-t border-line pt-2.5 text-sm",e.caption?"text-ink":"text-ink-faint"]),"aria-live":s.value?"off":"polite","data-testid":"step-caption"},T(e.caption??e.hint),11,uw)]))}}),on=(e,t,n=`${t}s`)=>`${e.toLocaleString()} ${e===1?t:n}`,Xo=(e,t=6)=>e.length>t?`${e.slice(0,t).join(", ")} and ${e.length-t} more`:e.join(", "),dw=new Set(["merge","counting","radix"]);function Rr(e,t){const{array:n,comparing:s,swapping:o,comparisons:a,swaps:r}=e,i=l=>n[l];if(e.done){const l=t&&dw.has(t)?on(r,"write"):on(r,"swap");return a>0?`Finished after ${on(a,"comparison")} and ${l}.`:`Finished after ${l}, without comparing any two values.`}if(o.length===2){const[l,c]=o;return`Swapped ${i(c)} and ${i(l)}, at positions ${l} and ${c}.`}if(o.length>0){const[l]=o;return o.length===1?`Wrote ${i(l)} into position ${l}.`:`Moved the values at positions ${Xo(o)}.`}if(s.length===2){const[l,c]=s,[d,u]=[i(l),i(c)],h=d===u?"They are equal":`${Math.max(d,u)} is larger`;return`Comparing ${d} and ${u}, at positions ${l} and ${c}. ${h}.`}return s.length===1?`Reading ${i(s[0])} at position ${s[0]}.`:s.length>2?`Comparing the values at positions ${Xo(s)}.`:"Working through the array."}function hw(e,t){const{array:n,target:s,checking:o,foundIndex:a,comparisons:r}=e,i=on(r,"check");if(e.done||o===null)return a===null?`${s} is not in the array. That took ${i}.`:`Found ${s} at position ${a}, after ${i}.`;const l=n[o],c=`Checking position ${o}, which holds ${l}.`;return l===s?`${c} That is the one.`:t==="linear"?`${c} Not ${s}.`:l<s?`${c} Too small, so ${s} can only be further right.`:`${c} Too large, so ${s} can only be further left.`}const Ya=({row:e,col:t})=>`row ${e+1}, column ${t+1}`;function pw(e,t){const{current:n,frontier:s,visited:o,path:a}=e;if(e.done||!n)return a.length===0?"There is no way through. Every route is blocked.":`Found a path of ${on(a.length-1,"step")}, after visiting ${on(o.length,"cell")}.`;if(t==="floydWarshall"){const r=s.length-1;return`Trying routes through ${Ya(n)}. ${r===0?"None got shorter":`${on(r,"distance")} got shorter`}.`}return t==="bellmanFord"?`Found a shorter way to ${Ya(n)}. That is ${on(s.length,"improvement")} in this pass.`:`Visiting ${Ya(n)}. ${on(o.length,"cell")} visited, ${s.length.toLocaleString()} waiting.`}function fw(e,t,n){const{current:s,visited:o,frontier:a}=e;if(e.done)return t==="cycle-detection"?s===null?"No cycle. There is only one way to reach every node.":`Found a cycle. There is a second way to reach ${n(s)}.`:t==="bipartite-check"?s===null?"Bipartite. The nodes split into two groups, and every link joins one to the other.":`Not bipartite. ${n(s)} is linked to a node in its own group.`:`Finished. Visited ${on(o.length,"node")} in the order ${Xo(o.map(n),20)}.`;if(s===null)return"Getting ready.";const r=[...new Set(a)].filter(i=>!o.includes(i));return r.length===0?`Visiting ${n(s)}. Nothing else is waiting.`:`Visiting ${n(s)}. Waiting: ${Xo(r.map(n))}.`}function Dr(e,t){return!e||t===null?null:e.id===t?e:Dr(e.left,t)??Dr(e.right,t)}function mw(e,t,n){switch(e.phase){case"found":return`Found ${t}.`;case"inserted":return`Inserted ${t}.`;case"deleted":return`Deleted ${t}.`;case"not-found":return`${t} is not in the tree.`;case"removing":return`Found ${t}. Taking it out and joining up what is left.`;case"searching":{const s=Dr(e.tree,e.visiting);return s?t===s.value?n==="insert"?`${t} is already here. An equal value goes to the right.`:`Comparing ${t} with ${s.value}. They match.`:t<s.value?`Comparing ${t} with ${s.value}. It is smaller, so go left.`:`Comparing ${t} with ${s.value}. It is larger, so go right.`:`Looking for ${t}.`}}}function gw(e,t){const{heap:n,comparing:s,swapping:o}=e;if(e.done)return e.extracted===null?"The heap is empty, so there is nothing to take.":e.extracted!==void 0?n.length===0?`Took ${e.extracted}. The heap is now empty.`:`Took ${e.extracted}. ${n[0]} is now at the top.`:`Done. ${n[0]} is at the top, the ${t?"smallest":"largest"} value.`;if(o.length===2){const[a,r]=o;return`Swapped ${n[r]} and ${n[a]}, at positions ${a} and ${r}.`}return s.length>=2?`Comparing ${s.map(a=>n[a]).join(" and ")}. The ${t?"smaller":"larger"} one belongs higher up.`:"Updating the heap."}function bw(e){if(e.done)return e.result?`Finished. ${e.result}`:"Finished.";if(e.explain)return e.explain;const t=e.path[e.path.length-1];return t?`Tracing the answer back through row ${t.row}, column ${t.col}.`:"Setting up the table."}function vw(e){if(!e.lastAction)return"Nothing has run yet.";const{threadId:t,instruction:n}=e.lastAction,s=`Thread T${t} ran "${n}".`;return e.violated?`${s} The rule is now broken.`:e.done?`${s} Both threads finished and the rule held.`:s}const yw={class:"flex gap-1 rounded-xl bg-surface-alt p-1"},ww={key:0,class:"mb-2 font-mono text-[0.65rem] uppercase tracking-wider text-ink-faint"},xw={key:1,class:"text-xs text-ink-faint"},kw=["data-active"],$w={class:"whitespace-pre font-mono"},Sa=Q({__name:"CodePanel",props:{lines:{},source:{},sourceFile:{default:""},activeLine:{default:null},activeSourceLines:{default:()=>[]},title:{default:"Code"}},setup(e){const t=e,n=N("pseudo"),s=k(()=>t.source.split(`
`)),o=k(()=>n.value==="source"?s.value:t.lines);function a(d){return n.value==="source"?t.activeSourceLines.includes(d):d===t.activeLine}const r=/^\s*(\/\/|\/\*|\*)/;function i(d){return n.value==="source"&&r.test(d)}const l=k(()=>n.value==="source"?t.activeSourceLines[0]??null:t.activeLine),c=N(null);return Ee([l,n],async()=>{var u,h;if(l.value===null)return;await ns();const d=(u=c.value)==null?void 0:u.querySelector('[data-active="true"]');(h=d==null?void 0:d.scrollIntoView)==null||h.call(d,{block:"nearest"})}),(d,u)=>(y(),Y(xe,{title:e.title,class:"max-h-96 overflow-y-auto"},{header:O(()=>[m("div",yw,[A(ge,{variant:"toggle",active:n.value==="pseudo",onClick:u[0]||(u[0]=h=>n.value="pseudo")},{default:O(()=>[...u[2]||(u[2]=[I(" Pseudocode ",-1)])]),_:1},8,["active"]),A(ge,{variant:"toggle",active:n.value==="source",onClick:u[1]||(u[1]=h=>n.value="source")},{default:O(()=>[...u[3]||(u[3]=[I(" Source ",-1)])]),_:1},8,["active"])])]),default:O(()=>[n.value==="source"&&e.sourceFile?(y(),$("p",ww,T(e.sourceFile),1)):se("",!0),o.value.length===0?(y(),$("p",xw," Pseudocode isn't written for this algorithm yet — switch to Source to watch the generator itself. ")):(y(),$("ol",{key:2,ref_key:"list",ref:c,class:"space-y-0.5 text-xs"},[(y(!0),$(J,null,le(o.value,(h,p)=>(y(),$("li",{key:p,"data-active":a(p),class:ee(["flex gap-3 rounded px-1.5 py-0.5 transition-colors",a(p)?"bg-tone-probe/20 text-tone-probe-ink":i(h)?"text-ink-faint":"text-ink-muted"])},[m("span",{class:ee(["nums w-5 flex-none text-right",a(p)?"font-semibold text-tone-probe-ink":"text-ink-faint"])},T(p+1),3),m("span",$w,T(h),1)],10,kw))),128))],512))]),_:1},8,["title"]))}}),Sw={class:"block"},_w={class:"mb-1.5 flex items-center justify-between text-sm"},Ew={class:"font-medium text-ink-muted"},Cw=["value","placeholder","disabled","aria-invalid"],Aw={key:0,class:"mt-1.5 text-xs text-danger-ink"},_t=Q({__name:"AvTextField",props:$n({label:{},placeholder:{default:""},error:{default:null},disabled:{type:Boolean,default:!1},monospace:{type:Boolean,default:!1}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(e){const t=ss(e,"modelValue");function n(s){t.value=s.target.value}return(s,o)=>(y(),$("label",Sw,[m("div",_w,[m("span",Ew,T(e.label),1)]),m("input",{type:"text",value:t.value,placeholder:e.placeholder,disabled:e.disabled,"aria-invalid":!!e.error,class:ee(["w-full rounded-xl border bg-surface-raised px-3 py-2 text-sm text-ink transition-colors disabled:cursor-not-allowed disabled:opacity-50",[e.monospace?"font-mono":"",e.error?"border-danger ring-1 ring-danger":"border-line"]]),onInput:n},null,42,Cw),e.error?(y(),$("p",Aw,T(e.error),1)):se("",!0)]))}}),Tw={class:"space-y-4"},Ow={class:"mt-4 grid grid-cols-2 gap-2"},hd=Q({__name:"DatasetPanel",props:{seed:{},custom:{},error:{},canEdit:{type:Boolean}},emits:["update:seed","update:custom","apply","randomize"],setup(e,{emit:t}){const n=t;function s(o){const a=Number(o);Number.isInteger(a)&&n("update:seed",a)}return(o,a)=>(y(),Y(xe,{title:"Dataset"},{default:O(()=>[m("div",Tw,[A(_t,{label:"Seed",monospace:"","model-value":String(e.seed),disabled:!e.canEdit,"onUpdate:modelValue":s},null,8,["model-value","disabled"]),A(_t,{label:"Custom array",monospace:"",placeholder:"e.g. 5, 3, 9, 1","model-value":e.custom,error:e.error,disabled:!e.canEdit,"onUpdate:modelValue":a[0]||(a[0]=r=>n("update:custom",r))},null,8,["model-value","error","disabled"])]),m("div",Ow,[A(ge,{variant:"quiet",disabled:!e.canEdit,onClick:a[1]||(a[1]=r=>n("apply"))},{default:O(()=>[...a[3]||(a[3]=[I("Apply",-1)])]),_:1},8,["disabled"]),A(ge,{variant:"quiet",disabled:!e.canEdit,onClick:a[2]||(a[2]=r=>n("randomize"))},{default:O(()=>[...a[4]||(a[4]=[I("New seed",-1)])]),_:1},8,["disabled"])]),a[5]||(a[5]=m("p",{class:"mt-3 text-xs text-ink-faint"},"The same seed always reproduces the same data.",-1))]),_:1}))}}),Mw={class:"grid grid-cols-2 gap-2 sm:grid-cols-3"},Iw={class:"mt-4 rounded-xl bg-surface-alt p-4"},jw={class:"text-sm leading-relaxed text-ink-muted"},Rw={key:0,class:"mt-2 text-xs text-warn"},Dw=Q({__name:"SkinPicker",props:$n({count:{}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(e){const t=e,n=ss(e,"modelValue"),s=k(()=>Object.keys(ys)),o=k(()=>ys[n.value]),a=k(()=>{const i=o.value.maxComfortableN;return i!==void 0&&t.count>i});function r(i){n.value=i}return(i,l)=>(y(),Y(xe,{title:"Skin"},{default:O(()=>[m("div",Mw,[(y(!0),$(J,null,le(s.value,c=>(y(),Y(ge,{key:c,variant:"selector",active:c===n.value,onClick:d=>r(c)},{default:O(()=>[I(T(f(ys)[c].name),1)]),_:2},1032,["active","onClick"]))),128))]),m("div",Iw,[m("p",jw,T(o.value.description),1),a.value?(y(),$("p",Rw,T(o.value.name)+" gets crowded above ~"+T(o.value.maxComfortableN)+" items — try Bars for a large array. ",1)):se("",!0)])]),_:1}))}}),Lw={class:"rounded-xl bg-surface-alt p-3 text-center"},Nw={class:"nums font-mono text-xl font-bold text-ink sm:text-2xl"},Pw={class:"mt-0.5 text-[11px] font-medium uppercase tracking-wide text-ink-faint"},zt=Q({__name:"AvStatCell",props:{label:{},value:{}},setup(e){return(t,n)=>(y(),$("div",Lw,[m("div",Nw,T(e.value),1),m("div",Pw,T(e.label),1)]))}}),Mn=Q({__name:"AvStatusPill",props:{status:{},label:{default:""}},setup(e){const t=e,n={idle:"bg-surface-alt text-ink-muted",running:"bg-ok-soft text-ok-ink",paused:"bg-warn-soft text-warn-ink",done:"bg-accent-soft text-accent",error:"bg-danger-soft text-danger-ink"},s={idle:"Idle",running:"Running",paused:"Paused",done:"Done",error:"Error"},o=k(()=>n[t.status]),a=k(()=>t.label||s[t.status]);return(r,i)=>(y(),$("span",{class:ee(["rounded-full px-2.5 py-1 text-xs font-semibold",o.value])},T(a.value),3))}}),jo=Q({__name:"StatsDisplay",props:{comparisons:{},swaps:{},steps:{},elapsedMs:{},status:{},title:{},compact:{type:Boolean}},setup(e){const t=e,n=k(()=>`${(t.elapsedMs/1e3).toFixed(2)}s`),s=k(()=>t.status==="done"?"Sorted":void 0),o=k(()=>[{label:"Comparisons",value:t.comparisons.toLocaleString()},{label:"Swaps",value:t.swaps.toLocaleString()},{label:"Steps",value:t.steps.toLocaleString()},{label:"Elapsed",value:n.value}]);return(a,r)=>(y(),Y(xe,{title:e.title??"Stats"},{header:O(()=>[A(Mn,{status:e.status,label:s.value},null,8,["status","label"])]),default:O(()=>[m("div",{class:ee(["grid gap-2",e.compact?"sm:grid-cols-2":"grid-cols-2 sm:grid-cols-4"])},[(y(!0),$(J,null,le(o.value,i=>(y(),Y(zt,{key:i.label,label:i.label,value:i.value},null,8,["label","value"]))),128))],2)]),_:1},8,["title"]))}}),Fw={key:0,class:"grid gap-4 sm:grid-cols-2"},Bw={key:0,class:"grid grid-cols-2 gap-4"},Vw=Q({__name:"SortingView",setup(e){const t=jr(),n=po(),s=jr({syncUrl:!1,audio:!1}),o=N(!1),a=N(Yo);Lt({cmp:{ref:o,encode:u=>u?"1":null,decode:u=>u==="1"},algo2:{ref:s.algoKey,encode:u=>u,decode:u=>Gt(Jn,u)},skin:{ref:a,encode:u=>u===Yo?null:u,decode:u=>Gt(ys,u)}}),Ee([t.baseArray,o],()=>{o.value&&s.setArray([...t.baseArray.value])},{immediate:!0}),Ee(t.speed,u=>s.speed.value=u,{immediate:!0}),Ee(o,u=>{u||s.reset()});const r=Oy(t,s,o),i=N(""),l=N(null);function c(){const{values:u,error:h}=qn(i.value);l.value=h,h||t.setArray(u)}Ee(t.size,()=>{t.canEdit.value&&t.generate()}),Ee(t.seed,()=>{t.canEdit.value&&t.generate()}),Ee(t.algoKey,()=>{t.isDone.value&&t.reset()});const d=k(()=>{const u=t.current.value,h=u&&Rr(u,t.algoKey.value);if(!o.value)return h;const p=s.current.value,g=p&&Rr(p,s.algoKey.value);return h&&g?`${t.currentAlgo.value.name}: ${h} ${s.currentAlgo.value.name}: ${g}`:null});return(u,h)=>(y(),Y(Yt,null,{stage:O(()=>[o.value?(y(),$("div",Fw,[A(Xs,{compact:"",title:f(t).currentAlgo.value.name,array:f(t).array.value,comparing:f(t).highlights.comparing,swapping:f(t).highlights.swapping,sorted:f(t).highlights.sorted,"max-value":f(t).maxValue.value,skin:a.value},null,8,["title","array","comparing","swapping","sorted","max-value","skin"]),A(Xs,{compact:"",title:f(s).currentAlgo.value.name,array:f(s).array.value,comparing:f(s).highlights.comparing,swapping:f(s).highlights.swapping,sorted:f(s).highlights.sorted,"max-value":f(s).maxValue.value,skin:a.value},null,8,["title","array","comparing","swapping","sorted","max-value","skin"])])):(y(),Y(Xs,{key:1,title:f(t).currentAlgo.value.name,array:f(t).array.value,comparing:f(t).highlights.comparing,swapping:f(t).highlights.swapping,sorted:f(t).highlights.sorted,"max-value":f(t).maxValue.value,skin:a.value},null,8,["title","array","comparing","swapping","sorted","max-value","skin"]))]),transport:O(()=>[A(Xt,{speed:f(t).speed.value,"onUpdate:speed":h[0]||(h[0]=p=>f(t).speed.value=p),player:f(r),caption:d.value},null,8,["speed","player","caption"])]),readout:O(()=>[o.value?(y(),$("div",Bw,[A(jo,{compact:"",title:f(t).currentAlgo.value.name,comparisons:f(t).stats.comparisons,swaps:f(t).stats.swaps,steps:f(t).stepCount.value,"elapsed-ms":f(t).elapsedMs.value,status:f(t).status.value},null,8,["title","comparisons","swaps","steps","elapsed-ms","status"]),A(jo,{compact:"",title:f(s).currentAlgo.value.name,comparisons:f(s).stats.comparisons,swaps:f(s).stats.swaps,steps:f(s).stepCount.value,"elapsed-ms":f(s).elapsedMs.value,status:f(s).status.value},null,8,["title","comparisons","swaps","steps","elapsed-ms","status"])])):(y(),Y(jo,{key:1,comparisons:f(t).stats.comparisons,swaps:f(t).stats.swaps,steps:f(t).stepCount.value,"elapsed-ms":f(t).elapsedMs.value,status:f(t).status.value},null,8,["comparisons","swaps","steps","elapsed-ms","status"]))]),setup:O(()=>[A(Nn,{modelValue:f(t).algoKey.value,"onUpdate:modelValue":h[1]||(h[1]=p=>f(t).algoKey.value=p),algorithms:f(Jn),columns:3,disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),o.value?(y(),Y(Nn,{key:0,modelValue:f(s).algoKey.value,"onUpdate:modelValue":h[2]||(h[2]=p=>f(s).algoKey.value=p),title:"Compare against",algorithms:f(Jn),columns:3,disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"])):se("",!0),A(tw,{size:f(t).size.value,"onUpdate:size":h[3]||(h[3]=p=>f(t).size.value=p),compare:o.value,"onUpdate:compare":h[4]||(h[4]=p=>o.value=p),"can-edit":f(t).canEdit.value,sound:f(n).enabled.value,volume:f(n).volume.value,"has-sound-cues":f(t).hasSoundCues.value,onGenerate:h[5]||(h[5]=p=>f(t).randomizeSeed()),"onUpdate:sound":h[6]||(h[6]=p=>f(n).toggle()),"onUpdate:volume":h[7]||(h[7]=p=>f(n).setVolume(p))},null,8,["size","compare","can-edit","sound","volume","has-sound-cues"]),A(hd,{custom:i.value,"onUpdate:custom":h[8]||(h[8]=p=>i.value=p),seed:f(t).seed.value,error:l.value,"can-edit":f(t).canEdit.value,"onUpdate:seed":h[9]||(h[9]=p=>f(t).seed.value=p),onApply:h[10]||(h[10]=p=>c()),onRandomize:h[11]||(h[11]=p=>f(t).randomizeSeed())},null,8,["custom","seed","error","can-edit"]),A(Dw,{modelValue:a.value,"onUpdate:modelValue":h[12]||(h[12]=p=>a.value=p),count:f(t).array.value.length},null,8,["modelValue","count"])]),details:O(()=>[A(Sa,{lines:f(My)[f(t).algoKey.value]??[],"active-line":f(t).activeLine.value,source:f(t).sourceCode.value.text,"source-file":f(t).sourceCode.value.file,"active-source-lines":f(t).activeSourceLines.value},null,8,["lines","active-line","source","source-file","active-source-lines"])]),_:1}))}});function Hw(){const e=N(20),t=N(60),n=N("binary"),s=N(He()),o=N(0),a=N([]),r=Pe({low:null,high:null,mid:null,checking:null}),i=N(null),l=Pe({comparisons:0});let c=[];const d=k(()=>ba[n.value]),u=N(1);function h(H){const K=it(s.value);return Array.from({length:H},()=>K.int(1,99)).sort((V,D)=>V-D)}function p(){r.low=null,r.high=null,r.mid=null,r.checking=null}function g(){l.comparisons=0}function b(H=it(He())){c.length!==0&&(o.value=c[H.int(0,c.length-1)])}function w(){const H=new Set(c);for(let K=0;K<=100;K++)if(!H.has(K)){o.value=K;return}o.value=-1}const v=cn({speed:t,createGenerator:()=>(a.value=[...c],p(),g(),i.value=null,d.value.generator([...c],o.value)),applyStep:H=>{a.value=H.array,r.low=H.low,r.high=H.high,r.mid=H.mid,r.checking=H.checking,i.value=H.foundIndex,l.comparisons=H.comparisons},clearStep:()=>{a.value=[...c],p(),g(),i.value=null}});function x(H=!1){c=h(e.value),a.value=[...c],u.value=Math.max(...c,1),v.reset(),H||b(it(s.value))}function _(H){H.length!==0&&(c=[...H].sort((K,V)=>K-V),a.value=[...c],e.value=c.length,u.value=Math.max(...c,1),v.reset(),b(it(s.value)))}function E(){s.value=He(),x()}const{hydrated:R}=Lt(fv({algoKey:n,size:e,speed:t,seed:s,target:o}));return x(R.has("target")),{size:e,speed:t,algoKey:n,seed:s,target:o,array:a,highlights:r,foundIndex:i,stats:l,maxValue:u,currentAlgo:d,status:v.status,isRunning:v.isRunning,isPaused:v.isPaused,isDone:v.isDone,canEdit:v.canEdit,delayMs:v.delayMs,elapsedMs:v.elapsedMs,stepCount:v.stepCount,cursor:v.cursor,bufferedCount:v.bufferedCount,fullyBuffered:v.fullyBuffered,current:v.current,canStepBack:v.canStepBack,canStepForward:v.canStepForward,generate:x,randomizeSeed:E,setArray:_,pickPresentTarget:b,pickMissingTarget:w,run:v.run,pause:v.pause,reset:v.reset,stepForward:v.stepForward,stepBack:v.stepBack,seek:v.seek,skipToEnd:v.skipToEnd}}const zw={class:"space-y-4"},Uw={class:"block"},qw=["value","disabled"],Kw={class:"mt-3 grid grid-cols-2 gap-2"},Ww=Q({__name:"SearchControls",props:{size:{},target:{},canEdit:{type:Boolean}},emits:["update:size","update:target","pick-present-target","pick-missing-target","generate"],setup(e,{emit:t}){const n=t,s=o=>n("update:target",Number(o.target.value));return(o,a)=>(y(),Y(xe,{title:"Options"},{default:O(()=>[m("div",zw,[A(Rt,{label:"Array size","model-value":e.size,min:10,max:50,disabled:!e.canEdit,"onUpdate:modelValue":a[0]||(a[0]=r=>n("update:size",r))},null,8,["model-value","disabled"]),m("label",Uw,[a[4]||(a[4]=m("div",{class:"mb-1.5 flex items-center justify-between text-sm"},[m("span",{class:"font-medium text-ink-muted"},"Target")],-1)),m("input",{type:"number",value:e.target,disabled:!e.canEdit,class:"nums w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50",onInput:s},null,40,qw)])]),m("div",Kw,[A(ge,{variant:"quiet",disabled:!e.canEdit,onClick:a[1]||(a[1]=r=>n("pick-present-target"))},{default:O(()=>[...a[5]||(a[5]=[I(" Random present target ",-1)])]),_:1},8,["disabled"]),A(ge,{variant:"quiet",disabled:!e.canEdit,onClick:a[2]||(a[2]=r=>n("pick-missing-target"))},{default:O(()=>[...a[6]||(a[6]=[I(" Random missing target ",-1)])]),_:1},8,["disabled"])]),A(ge,{variant:"neutral",class:"mt-2 w-full",disabled:!e.canEdit,onClick:a[3]||(a[3]=r=>n("generate"))},{default:O(()=>[A(Pt,{name:"shuffle"}),a[7]||(a[7]=I(" Shuffle ",-1))]),_:1},8,["disabled"]),a[8]||(a[8]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Size, algorithm and target lock while a search is running. ",-1))]),_:1}))}}),Gw={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},Yw={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},Xw={class:"av-stage flex items-end gap-[2px] rounded-xl bg-surface-alt p-3 sm:gap-1"},Jw={key:0,class:"mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},Qw=Q({__name:"SearchBarChart",props:{array:{},low:{default:null},high:{default:null},checking:{default:null},foundIndex:{default:null},maxValue:{default:1},target:{default:null}},setup(e){const t=e,n=k(()=>t.array.length<=25),s=k(()=>t.low!==null&&t.high!==null&&!(t.low===0&&t.high===t.array.length-1)),o=An([{tone:"idle",label:"Default"},{tone:"trace",label:"Active range"},{tone:"probe",label:"Checking"},{tone:"settled",label:"Found"}]);function a(i){return t.foundIndex!==null&&i===t.foundIndex?Ze.settled:t.checking!==null&&i===t.checking?Ze.probe:s.value&&i>=t.low&&i<=t.high?Ze.trace:Ze.idle}function r(i){return`${i/t.maxValue*98+2}%`}return(i,l)=>(y(),Y(xe,null,{default:O(()=>[m("div",Gw,[m("h2",Yw,T(e.target===null?"Array":`Looking for ${e.target}`),1),A(Bn,{items:f(o)},null,8,["items"])]),m("div",Xw,[(y(!0),$(J,null,le(e.array,(c,d)=>(y(),$("div",{key:d,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[n.value?(y(),$("span",Jw,T(c),1)):se("",!0),m("div",{class:ee(["w-full rounded-t-mark transition-[height,background-color] duration-150 ease-out",a(d)]),style:At({height:r(c)})},null,6)]))),128))])]),_:1}))}}),Zw={class:"grid grid-cols-3 gap-2"},ex=Q({__name:"SearchStats",props:{comparisons:{},steps:{},elapsedMs:{},status:{},foundIndex:{default:null}},setup(e){const t=e,n=k(()=>`${(t.elapsedMs/1e3).toFixed(2)}s`),s=k(()=>[{label:"Comparisons",value:t.comparisons.toLocaleString()},{label:"Steps",value:t.steps.toLocaleString()},{label:"Elapsed",value:n.value}]),o=k(()=>t.status==="done"),a=k(()=>t.foundIndex!==null);return(r,i)=>(y(),Y(xe,{title:"Stats"},{header:O(()=>[A(Mn,{status:e.status},null,8,["status"])]),default:O(()=>[o.value?(y(),$("div",{key:0,class:ee(["mb-3 rounded-xl p-3 text-center text-sm font-semibold",a.value?"bg-ok-soft text-ok-ink":"bg-warn-soft text-warn-ink"])},T(a.value?`Found at index ${e.foundIndex}`:"Not found"),3)):se("",!0),m("div",Zw,[(y(!0),$(J,null,le(s.value,l=>(y(),Y(zt,{key:l.label,label:l.label,value:l.value},null,8,["label","value"]))),128))])]),_:1}))}}),tx=Q({__name:"SearchView",setup(e){const t=Hw(),n=N(""),s=N(null);function o(){const{values:r,error:i}=qn(n.value);s.value=i,i||t.setArray(r)}Ee(t.size,()=>{t.canEdit.value&&t.generate()}),Ee(t.seed,()=>{t.canEdit.value&&t.generate()}),Ee(t.algoKey,()=>{t.isDone.value&&t.reset()});const a=k(()=>{const r=t.current.value;return r&&hw(r,t.algoKey.value)});return(r,i)=>(y(),Y(Yt,null,{stage:O(()=>[A(Qw,{array:f(t).array.value,low:f(t).highlights.low,high:f(t).highlights.high,checking:f(t).highlights.checking,"found-index":f(t).foundIndex.value,"max-value":f(t).maxValue.value,target:f(t).target.value},null,8,["array","low","high","checking","found-index","max-value","target"])]),transport:O(()=>[A(Xt,{speed:f(t).speed.value,"onUpdate:speed":i[0]||(i[0]=l=>f(t).speed.value=l),player:f(t),caption:a.value},null,8,["speed","player","caption"])]),readout:O(()=>[A(ex,{comparisons:f(t).stats.comparisons,steps:f(t).stepCount.value,"elapsed-ms":f(t).elapsedMs.value,status:f(t).status.value,"found-index":f(t).foundIndex.value},null,8,["comparisons","steps","elapsed-ms","status","found-index"])]),setup:O(()=>[A(Nn,{modelValue:f(t).algoKey.value,"onUpdate:modelValue":i[1]||(i[1]=l=>f(t).algoKey.value=l),algorithms:f(ba),columns:3,disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(Ww,{size:f(t).size.value,"onUpdate:size":i[2]||(i[2]=l=>f(t).size.value=l),target:f(t).target.value,"onUpdate:target":i[3]||(i[3]=l=>f(t).target.value=l),"can-edit":f(t).canEdit.value,onPickPresentTarget:i[4]||(i[4]=l=>f(t).pickPresentTarget()),onPickMissingTarget:i[5]||(i[5]=l=>f(t).pickMissingTarget()),onGenerate:i[6]||(i[6]=l=>f(t).randomizeSeed())},null,8,["size","target","can-edit"]),A(hd,{custom:n.value,"onUpdate:custom":i[7]||(i[7]=l=>n.value=l),seed:f(t).seed.value,error:s.value,"can-edit":f(t).canEdit.value,"onUpdate:seed":i[8]||(i[8]=l=>f(t).seed.value=l),onApply:i[9]||(i[9]=l=>o()),onRandomize:i[10]||(i[10]=l=>f(t).randomizeSeed())},null,8,["custom","seed","error","can-edit"])]),_:1}))}}),rs=15,Ds=25,Eo=(e,t)=>`${e},${t}`;function nx(){const e=N(60),t=N("bfs"),n=Pe(new Set),s=Pe({row:Math.floor(rs/2),col:0}),o=Pe({row:Math.floor(rs/2),col:Ds-1}),a=N(He());Lt(vv({algoKey:t,speed:e,seed:a,start:Rl(s),end:Rl(o)},{rows:rs,cols:Ds}));const r=N([]),i=N([]),l=N([]),c=Pe({visitedCount:0,pathLength:0}),d=k(()=>va[t.value]);function u(K,V){return s.row===K&&s.col===V}function h(K,V){return o.row===K&&o.col===V}function p(){const K=Array.from({length:rs},()=>Array(Ds).fill(0));for(const V of n){const[D,L]=V.split(",").map(Number);K[D][L]=1}return K}function g(){r.value=[],i.value=[],l.value=[]}function b(){c.visitedCount=0,c.pathLength=0}const w=cn({speed:e,createGenerator:()=>(g(),b(),d.value.generator(p(),{...s},{...o})),applyStep:K=>{r.value=K.visited,i.value=K.frontier,l.value=K.path,c.visitedCount=K.visited.length,c.pathLength=K.path.length},clearStep:()=>{g(),b()}});function v(K,V){if(!w.canEdit.value||u(K,V)||h(K,V))return;const D=Eo(K,V);n.has(D)?n.delete(D):n.add(D),w.isDone.value&&w.reset()}function x(){w.canEdit.value&&(n.clear(),w.reset())}function _(K,V){w.canEdit.value&&(h(K,V)||n.has(Eo(K,V))||(s.row=K,s.col=V,w.reset()))}function E(K,V){w.canEdit.value&&(u(K,V)||n.has(Eo(K,V))||(o.row=K,o.col=V,w.reset()))}function R(K=.25){if(!w.canEdit.value)return;const V=it(a.value);n.clear();for(let D=0;D<rs;D++)for(let L=0;L<Ds;L++)u(D,L)||h(D,L)||V.next()<K&&n.add(Eo(D,L));w.reset()}function H(){w.canEdit.value&&(a.value=He(),R())}return{rows:rs,cols:Ds,speed:e,algoKey:t,walls:n,start:s,end:o,seed:a,visited:r,frontier:i,path:l,stats:c,currentAlgo:d,status:w.status,isRunning:w.isRunning,isPaused:w.isPaused,isDone:w.isDone,canEdit:w.canEdit,delayMs:w.delayMs,elapsedMs:w.elapsedMs,stepCount:w.stepCount,cursor:w.cursor,bufferedCount:w.bufferedCount,fullyBuffered:w.fullyBuffered,current:w.current,canStepBack:w.canStepBack,canStepForward:w.canStepForward,toggleWall:v,clearWalls:x,placeStart:_,placeEnd:E,randomizeWalls:R,shuffleWalls:H,run:w.run,pause:w.pause,reset:w.reset,stepForward:w.stepForward,stepBack:w.stepBack,seek:w.seek,skipToEnd:w.skipToEnd}}const sx={class:"grid grid-cols-2 gap-2"},ox=Q({__name:"PathfindingControls",props:{canEdit:{type:Boolean}},emits:["clear-walls","randomize-walls"],setup(e,{emit:t}){const n=t;return(s,o)=>(y(),Y(xe,{title:"Options"},{default:O(()=>[m("div",sx,[A(ge,{variant:"neutral",disabled:!e.canEdit,onClick:o[0]||(o[0]=a=>n("randomize-walls"))},{default:O(()=>[A(Pt,{name:"shuffle"}),o[2]||(o[2]=I(" Random walls ",-1))]),_:1},8,["disabled"]),A(ge,{variant:"neutral",disabled:!e.canEdit,onClick:o[1]||(o[1]=a=>n("clear-walls"))},{default:O(()=>[A(Pt,{name:"trash"}),o[3]||(o[3]=I(" Clear walls ",-1))]),_:1},8,["disabled"])]),o[4]||(o[4]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Walls, start and end lock while a search is running. ",-1))]),_:1}))}}),ax={class:"mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2"},rx={class:"mb-3 grid grid-cols-3 gap-2"},ix=["aria-label"],lx=["data-key","tabindex","aria-label","onPointerdown","onPointerenter","onKeydown"],cx={key:0,class:"flex h-[70%] w-[70%] items-center justify-center rounded-full bg-ok text-[8px] font-bold text-ink-inverse shadow"},ux={key:1,class:"flex h-[70%] w-[70%] items-center justify-center rounded-full bg-danger text-[8px] font-bold text-ink-inverse shadow"},dx=Q({__name:"GridCanvas",props:{rows:{},cols:{},walls:{},start:{},end:{},visited:{default:()=>[]},frontier:{default:()=>[]},path:{default:()=>[]},canEdit:{type:Boolean}},emits:["toggle-wall","place-start","place-end"],setup(e,{emit:t}){const n=e,s=t,o=(j,Z)=>`${j},${Z}`,a=N("wall"),r={wall:"Draw Walls",start:"Move Start",end:"Move End"},i=Object.entries(r),l=k(()=>new Set(n.visited.map(j=>o(j.row,j.col)))),c=k(()=>new Set(n.frontier.map(j=>o(j.row,j.col)))),d=k(()=>new Set(n.path.map(j=>o(j.row,j.col)))),u=k(()=>{const j=[];for(let Z=0;Z<n.rows;Z++){const de=[];for(let W=0;W<n.cols;W++)de.push({row:Z,col:W,key:o(Z,W)});j.push(de)}return j});function h(j,Z){return n.start.row===j&&n.start.col===Z}function p(j,Z){return n.end.row===j&&n.end.col===Z}const g=An([{tone:"blocked",label:"Wall"},{tone:"probe",label:"Frontier"},{tone:"settled",label:"Visited"},{tone:"trace",label:"Path"}]);function b(j){const Z=j.key;return n.walls.has(Z)?Ze.blocked:d.value.has(Z)?Ze.trace:c.value.has(Z)?Ze.probe:l.value.has(Z)?Ze.settled:"bg-surface-alt"}function w(j){return h(j.row,j.col)?"start":p(j.row,j.col)?"end":n.walls.has(j.key)?"wall":d.value.has(j.key)?"path":c.value.has(j.key)?"frontier":l.value.has(j.key)?"visited":"empty"}function v(j){return`Row ${j.row+1}, column ${j.col+1}, ${w(j)}`}const x=k(()=>`Pathfinding grid, ${r[a.value]} mode`),_=N(!1);let E=!0;function R(){_.value=!1}Ss(()=>{window.addEventListener("pointerup",R),window.addEventListener("pointercancel",R)}),Jr(()=>{window.removeEventListener("pointerup",R),window.removeEventListener("pointercancel",R)});const H=N({row:0,col:0}),K=N(null),V=(j,Z)=>Math.min(Math.max(j,0),Z-1);function D(j,Z){var de,W;H.value={row:j,col:Z},(W=(de=K.value)==null?void 0:de.querySelector(`[data-key="${j},${Z}"]`))==null||W.focus()}function L(j,Z,de){D(V(j.row+Z,n.rows),V(j.col+de,n.cols))}function U(j){if(n.canEdit){if(H.value={row:j.row,col:j.col},a.value==="start"){s("place-start",{row:j.row,col:j.col});return}if(a.value==="end"){s("place-end",{row:j.row,col:j.col});return}h(j.row,j.col)||p(j.row,j.col)||(E=!n.walls.has(j.key),s("toggle-wall",{row:j.row,col:j.col}),_.value=!0)}}function ke(j,Z){var de,W;(W=(de=j.currentTarget).releasePointerCapture)==null||W.call(de,j.pointerId),U(Z)}function G(j){U(j),_.value=!1}function re(j){if(!n.canEdit||a.value!=="wall"||!_.value||h(j.row,j.col)||p(j.row,j.col))return;n.walls.has(j.key)!==E&&s("toggle-wall",{row:j.row,col:j.col})}return(j,Z)=>(y(),Y(xe,null,{default:O(()=>[m("div",ax,[Z[1]||(Z[1]=m("h2",{class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},"Grid",-1)),A(Bn,{items:f(g)},null,8,["items"])]),m("div",rx,[(y(!0),$(J,null,le(f(i),([de,W])=>(y(),Y(ge,{key:de,variant:"toggle",active:a.value===de,disabled:!e.canEdit,onClick:ce=>a.value=de},{default:O(()=>[I(T(W),1)]),_:2},1032,["active","disabled","onClick"]))),128))]),m("div",{ref_key:"gridEl",ref:K,role:"grid","aria-label":x.value,"aria-describedby":"grid-help",class:ee(["mx-auto grid w-full select-none gap-px rounded-xl bg-line p-1",e.canEdit?"touch-none":""]),style:At({gridTemplateColumns:`repeat(${e.cols}, minmax(0, 1fr))`,gridTemplateRows:`repeat(${e.rows}, minmax(0, 1fr))`,aspectRatio:`${e.cols} / ${e.rows}`,maxWidth:`max(340px, 46vh * ${e.cols/e.rows})`}),onDragstart:Z[0]||(Z[0]=Nt(()=>{},["prevent"]))},[(y(!0),$(J,null,le(u.value,(de,W)=>(y(),$("div",{key:W,role:"row",class:"contents"},[(y(!0),$(J,null,le(de,ce=>(y(),$("div",{key:ce.key,role:"gridcell","data-key":ce.key,tabindex:H.value.row===ce.row&&H.value.col===ce.col?0:-1,"aria-label":v(ce),class:ee(["relative flex items-center justify-center rounded-mark transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",[b(ce),e.canEdit?"cursor-pointer":"cursor-default"]]),onPointerdown:Nt(Se=>ke(Se,ce),["prevent"]),onPointerenter:Se=>re(ce),onKeydown:[St(Nt(Se=>L(ce,-1,0),["prevent"]),["up"]),St(Nt(Se=>L(ce,1,0),["prevent"]),["down"]),St(Nt(Se=>L(ce,0,-1),["prevent"]),["left"]),St(Nt(Se=>L(ce,0,1),["prevent"]),["right"]),St(Nt(Se=>D(ce.row,0),["prevent"]),["home"]),St(Nt(Se=>D(ce.row,e.cols-1),["prevent"]),["end"]),St(Nt(Se=>G(ce),["prevent"]),["space"]),St(Se=>G(ce),["enter"])]},[h(ce.row,ce.col)?(y(),$("span",cx,"S")):p(ce.row,ce.col)?(y(),$("span",ux,"E")):se("",!0)],42,lx))),128))]))),128))],46,ix),Z[2]||(Z[2]=m("p",{id:"grid-help",class:"mt-3 text-center text-xs text-ink-faint"}," Drag or press Space to draw walls. Arrow keys move, Enter places. Switch mode to relocate start/end. ",-1))]),_:1}))}}),hx={class:"grid grid-cols-3 gap-2"},px={key:0,class:"mt-3 rounded-xl bg-ok-soft px-3 py-2 text-center text-sm font-semibold text-ok-ink"},fx={key:1,class:"mt-3 rounded-xl bg-warn-soft px-3 py-2 text-center text-sm font-semibold text-warn-ink"},mx=Q({__name:"PathfindingStats",props:{visitedCount:{},pathLength:{},elapsedMs:{},status:{}},setup(e){const t=e,n=k(()=>`${(t.elapsedMs/1e3).toFixed(2)}s`),s=k(()=>t.status==="done"?"Finished":void 0),o=k(()=>[{label:"Visited",value:t.visitedCount.toLocaleString()},{label:"Path Length",value:t.pathLength.toLocaleString()},{label:"Elapsed",value:n.value}]),a=k(()=>t.status==="done"&&t.pathLength>0),r=k(()=>t.status==="done"&&t.pathLength===0),i=k(()=>Math.max(t.pathLength-1,0));return(l,c)=>(y(),Y(xe,{title:"Stats"},{header:O(()=>[A(Mn,{status:e.status,label:s.value},null,8,["status","label"])]),default:O(()=>[m("div",hx,[(y(!0),$(J,null,le(o.value,d=>(y(),Y(zt,{key:d.label,label:d.label,value:d.value},null,8,["label","value"]))),128))]),a.value?(y(),$("div",px," Path found ("+T(i.value)+" steps) ",1)):r.value?(y(),$("div",fx," No path exists ")):se("",!0)]),_:1}))}}),gx=Q({__name:"PathfindingView",setup(e){const t=nx();Ee(t.algoKey,()=>{t.isDone.value&&t.reset()});const n=k(()=>{const s=t.current.value;return s&&pw(s,t.algoKey.value)});return(s,o)=>(y(),Y(Yt,null,{stage:O(()=>[A(dx,{rows:f(t).rows,cols:f(t).cols,walls:f(t).walls,start:f(t).start,end:f(t).end,visited:f(t).visited.value,frontier:f(t).frontier.value,path:f(t).path.value,"can-edit":f(t).canEdit.value,onToggleWall:o[0]||(o[0]=a=>f(t).toggleWall(a.row,a.col)),onPlaceStart:o[1]||(o[1]=a=>f(t).placeStart(a.row,a.col)),onPlaceEnd:o[2]||(o[2]=a=>f(t).placeEnd(a.row,a.col))},null,8,["rows","cols","walls","start","end","visited","frontier","path","can-edit"])]),transport:O(()=>[A(Xt,{speed:f(t).speed.value,"onUpdate:speed":o[3]||(o[3]=a=>f(t).speed.value=a),player:f(t),caption:n.value},null,8,["speed","player","caption"])]),readout:O(()=>[A(mx,{"visited-count":f(t).stats.visitedCount,"path-length":f(t).stats.pathLength,"elapsed-ms":f(t).elapsedMs.value,status:f(t).status.value},null,8,["visited-count","path-length","elapsed-ms","status"])]),setup:O(()=>[A(Nn,{modelValue:f(t).algoKey.value,"onUpdate:modelValue":o[4]||(o[4]=a=>f(t).algoKey.value=a),algorithms:f(va),columns:3,disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(ox,{"can-edit":f(t).canEdit.value,onClearWalls:o[5]||(o[5]=a=>f(t).clearWalls()),onRandomizeWalls:o[6]||(o[6]=a=>f(t).shuffleWalls())},null,8,["can-edit"])]),_:1}))}});let bx=1;function Xa(e){return{id:bx++,value:e,left:null,right:null}}function at(e){return e?{id:e.id,value:e.value,left:at(e.left),right:at(e.right)}:null}function*pd(e,t){const n=at(e);if(!n){const o=Xa(t);yield{tree:at(o),visiting:o.id,phase:"inserted",done:!0};return}let s=n;for(;;)if(yield{tree:at(n),visiting:s.id,phase:"searching",done:!1},t<s.value){if(!s.left){s.left=Xa(t),yield{tree:at(n),visiting:s.left.id,phase:"inserted",done:!0};return}s=s.left}else{if(!s.right){s.right=Xa(t),yield{tree:at(n),visiting:s.right.id,phase:"inserted",done:!0};return}s=s.right}}function*vx(e,t){const n=at(e);let s=n,o=null;for(;s&&s.value!==t;)yield{tree:at(n),visiting:s.id,phase:"searching",done:!1},o=s,s=t<s.value?s.left:s.right;if(!s){yield{tree:at(n),visiting:null,phase:"not-found",done:!0};return}yield{tree:at(n),visiting:s.id,phase:"removing",done:!1};const a=s.id;if(s.left&&s.right){let r=s,i=s.right;for(;i.left;)r=i,i=i.left;s.value=i.value,r.left===i?r.left=i.right:r.right=i.right}else{const r=s.left||s.right;if(!o){yield{tree:r?at(r):null,visiting:null,phase:"deleted",done:!0};return}o.left===s?o.left=r:o.right=r}yield{tree:at(n),visiting:a,phase:"deleted",done:!0}}function*yx(e,t){const n=at(e);let s=n;for(;s;){if(yield{tree:at(n),visiting:s.id,phase:"searching",done:!1},s.value===t){yield{tree:at(n),visiting:s.id,phase:"found",done:!0};return}s=t<s.value?s.left:s.right}yield{tree:at(n),visiting:null,phase:"not-found",done:!0}}function Vl(e){let t=null;for(const n of e)for(const s of pd(t,n))t=s.tree;return t}function Lr(e){return e?[e.value,...Lr(e.left),...Lr(e.right)]:[]}function fd(e,t){const n=Kn(e),s=Kn(e),o=Kn(e),a=Pe({comparisons:0,swaps:0}),r=Kn(null),i=k(()=>r.value!==null);function*l(g){var v;let b=0,w=0;for(const x of g)t.comparing(x)&&(b+=1),(v=t.swapping)!=null&&v.call(t,x)&&(w+=1),yield{step:x,comparisons:b,swaps:w,done:x.done}}const c=cn({speed:t.speed,createGenerator:()=>r.value?l(r.value(n.value)):null,applyStep:({step:g,comparisons:b,swaps:w})=>{s.value=t.read(g),a.comparisons=b,a.swaps=w},clearStep:()=>{s.value=n.value,a.comparisons=0,a.swaps=0}}),d=k(()=>!c.isRunning.value);function u(){c.isPaused.value&&c.skipToEnd(),n.value=s.value}function h(g){d.value&&(u(),r.value=g,c.reset(),c.run())}function p(g){r.value=null,n.value=g,c.reset()}return Ee([s,c.status],()=>{(c.status.value==="idle"||c.status.value==="done")&&(o.value=s.value)},{flush:"sync"}),{shown:s,settled:o,stats:a,canEdit:d,hasOperation:i,step:k(()=>{var g;return((g=c.current.value)==null?void 0:g.step)??null}),start:h,commit:u,install:p,player:c}}function md(e){const{status:t,isRunning:n,isPaused:s,isDone:o,cursor:a,bufferedCount:r,stepCount:i}=e,{canStepBack:l,canStepForward:c,run:d,pause:u,reset:h,seek:p}=e,{stepBack:g,stepForward:b,skipToEnd:w}=e;return{status:t,isRunning:n,isPaused:s,isDone:o,cursor:a,bufferedCount:r,stepCount:i,canStepBack:l,canStepForward:c,run:d,pause:u,reset:h,seek:p,stepBack:g,stepForward:b,skipToEnd:w}}function wx(){const e=N([...Mr.values]),t=N(60),n=N(null),s=N(null);Lt(gv({values:e,speed:t}));const o=fd(Vl(e.value),{speed:t,read:g=>g.tree,comparing:g=>g.phase==="searching"}),{player:a,step:r}=o;function i(g,b,w){o.canEdit.value&&(typeof b!="number"||!Number.isFinite(b)||(n.value=g,s.value=b,o.start(v=>w(v,b))))}const l=g=>i("insert",g,pd),c=g=>i("search",g,yx),d=g=>i("delete",g,vx);function u(g){n.value=null,s.value=null,o.install(g)}function h(){o.canEdit.value&&u(null)}function p(g){if(!o.canEdit.value)return;const b=Math.min(Math.max(0,Math.floor(g)),200),w=new Set,v=it(He());for(let x=0;w.size<b&&x<b*50+100;x++)w.add(v.int(1,999));u(Vl([...w]))}return Ee(o.settled,g=>{e.value=Lr(g)}),{tree:o.shown,speed:t,stats:o.stats,visiting:k(()=>{var g;return((g=r.value)==null?void 0:g.visiting)??null}),phase:k(()=>{var g;return((g=r.value)==null?void 0:g.phase)??null}),operation:n,operand:s,step:r,canEdit:o.canEdit,hasOperation:o.hasOperation,insert:l,search:c,remove:d,clear:h,seed:p,...md(a)}}const xx={class:"block"},kx=["disabled"],$x={class:"mt-3 grid grid-cols-3 gap-2"},Sx={class:"mt-4 grid grid-cols-2 gap-2"},_x=Q({__name:"BstControls",props:{canEdit:{type:Boolean}},emits:["insert","search","remove","seed","clear"],setup(e,{emit:t}){const n=e,s=t,o=N(""),a=k(()=>String(o.value).trim()===""?!1:Number.isFinite(Number(o.value)));function r(){!a.value||!n.canEdit||(s("insert",Number(o.value)),o.value="")}function i(){!a.value||!n.canEdit||s("search",Number(o.value))}function l(){!a.value||!n.canEdit||(s("remove",Number(o.value)),o.value="")}return(c,d)=>(y(),Y(xe,{title:"Change it"},{default:O(()=>[m("label",xx,[d[3]||(d[3]=m("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"},"Value",-1)),Us(m("input",{"onUpdate:modelValue":d[0]||(d[0]=u=>o.value=u),type:"number",placeholder:"e.g. 42",disabled:!e.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent disabled:cursor-not-allowed disabled:opacity-50",onKeyup:St(r,["enter"])},null,40,kx),[[Uo,o.value]])]),m("div",$x,[A(ge,{variant:"primary",disabled:!e.canEdit||!a.value,onClick:r},{default:O(()=>[...d[4]||(d[4]=[I(" Insert ",-1)])]),_:1},8,["disabled"]),A(ge,{variant:"neutral",disabled:!e.canEdit||!a.value,onClick:i},{default:O(()=>[...d[5]||(d[5]=[I(" Search ",-1)])]),_:1},8,["disabled"]),A(ge,{variant:"danger",disabled:!e.canEdit||!a.value,onClick:l},{default:O(()=>[...d[6]||(d[6]=[I(" Delete ",-1)])]),_:1},8,["disabled"])]),m("div",Sx,[A(ge,{variant:"neutral",disabled:!e.canEdit,onClick:d[1]||(d[1]=u=>s("seed",10))},{default:O(()=>[...d[7]||(d[7]=[I(" Random tree ",-1)])]),_:1},8,["disabled"]),A(ge,{variant:"neutral",disabled:!e.canEdit,onClick:d[2]||(d[2]=u=>s("clear"))},{default:O(()=>[...d[8]||(d[8]=[I(" Clear ",-1)])]),_:1},8,["disabled"])])]),_:1}))}}),Ex=["viewBox"],Cx=["x1","y1","x2","y2"],Ax=["cx","cy"],Tx=["x","y"],gd=Q({__name:"TreeDiagram",props:{nodes:{},edges:{},viewBoxWidth:{default:600},viewBoxHeight:{default:320}},setup(e){const t=e,n={default:{fill:ot.idle,stroke:bt.idle},visiting:{fill:ot.probe,stroke:bt.probe},removing:{fill:ot.active,stroke:bt.active},inserted:{fill:ot.settled,stroke:bt.settled}};function s(a){return n[a??"default"]??n.default}function o(a){return t.nodes.find(r=>r.id===a)}return(a,r)=>(y(),$("svg",{viewBox:`0 0 ${e.viewBoxWidth} ${e.viewBoxHeight}`,class:"h-full w-full",preserveAspectRatio:"xMidYMin meet"},[(y(!0),$(J,null,le(e.edges,(i,l)=>{var c,d,u,h;return y(),$("line",{key:`edge-${l}`,x1:(c=o(i.from))==null?void 0:c.x,y1:(d=o(i.from))==null?void 0:d.y,x2:(u=o(i.to))==null?void 0:u.x,y2:(h=o(i.to))==null?void 0:h.y,class:"stroke-line","stroke-width":"2"},null,8,Cx)}),128)),(y(!0),$(J,null,le(e.nodes,i=>(y(),$("g",{key:i.id},[m("circle",{cx:i.x,cy:i.y,r:"18","stroke-width":"2",class:ee(["transition-all duration-300",[s(i.state).fill,s(i.state).stroke]])},null,10,Ax),m("text",{x:i.x,y:i.y,"text-anchor":"middle","dominant-baseline":"central",class:"select-none fill-ink-inverse text-xs font-semibold"},T(i.value),9,Tx)]))),128))],8,Ex))}}),Ox={class:"av-stage flex items-center justify-center rounded-xl bg-surface-alt p-3"},Mx={key:0,class:"text-sm text-ink-faint"},Ix={class:"grid grid-cols-2 gap-2"},Hl=50,zl=60,Ja=40,Ul=40,jx=Q({__name:"BstView",setup(e){const t=wx();function n(u){const h=[],p=[];let g=0;function b(w,v){if(!w)return;b(w.left,v+1);const x=Ja+g*Hl,_=Ul+v*zl;g+=1,h.push({id:w.id,x,y:_,value:w.value,node:w,depth:v}),b(w.right,v+1),w.left&&p.push({from:w.id,to:w.left.id}),w.right&&p.push({from:w.id,to:w.right.id})}return b(u,0),{nodes:h,edges:p,slotCount:g}}const s=k(()=>n(t.tree.value)),o=k(()=>s.value.nodes.map(u=>({id:u.id,x:u.x,y:u.y,value:u.value,state:u.id===t.visiting.value?a(t.phase.value):"default"})));function a(u){return u==="searching"?"visiting":u==="removing"?"removing":u==="inserted"||u==="deleted"||u==="found"?"inserted":"default"}const r=k(()=>s.value.edges),i=k(()=>Math.max(Ja*2,Ja*2+(s.value.slotCount-1)*Hl)),l=k(()=>{const u=s.value.nodes.reduce((h,p)=>Math.max(h,p.depth),0);return Math.max(200,Ul*2+u*zl)}),c=k(()=>t.tree.value===null),d=k(()=>{const u=t.step.value,h=t.operand.value,p=t.operation.value;return!u||h===null||p===null?null:mw(u,h,p)});return(u,h)=>(y(),Y(Yt,{"setup-first":""},{stage:O(()=>[A(xe,{title:"Tree"},{default:O(()=>[m("div",Ox,[c.value?(y(),$("p",Mx," The tree is empty — insert a value to get started. ")):(y(),Y(gd,{key:1,nodes:o.value,edges:r.value,"view-box-width":i.value,"view-box-height":l.value},null,8,["nodes","edges","view-box-width","view-box-height"]))])]),_:1})]),transport:O(()=>[A(Xt,{speed:f(t).speed.value,"onUpdate:speed":h[0]||(h[0]=p=>f(t).speed.value=p),player:f(t),caption:d.value,blocked:!f(t).hasOperation.value,hint:"Insert, search for or delete a value to see how the tree handles it."},null,8,["speed","player","caption","blocked"])]),readout:O(()=>[A(xe,{title:"Stats"},{header:O(()=>[A(Mn,{status:f(t).status.value},null,8,["status"])]),default:O(()=>[m("div",Ix,[A(zt,{label:"Comparisons",value:String(f(t).stats.comparisons)},null,8,["value"]),A(zt,{label:"Steps",value:String(f(t).stepCount.value)},null,8,["value"])])]),_:1})]),setup:O(()=>[A(_x,{"can-edit":f(t).canEdit.value,onInsert:h[1]||(h[1]=p=>f(t).insert(p)),onSearch:h[2]||(h[2]=p=>f(t).search(p)),onRemove:h[3]||(h[3]=p=>f(t).remove(p)),onSeed:h[4]||(h[4]=p=>f(t).seed(p)),onClear:h[5]||(h[5]=p=>f(t).clear())},null,8,["can-edit"])]),_:1}))}});function Nr(e,t,n){return n?e<t:e>t}function*bd(e,t,n){const s=[...e,t];let o=s.length-1;for(;o>0;){const a=o-1>>1;if(yield{heap:[...s],comparing:[o,a],swapping:[],done:!1},Nr(s[o],s[a],n))[s[o],s[a]]=[s[a],s[o]],yield{heap:[...s],comparing:[],swapping:[o,a],done:!1},o=a;else break}yield{heap:[...s],comparing:[],swapping:[],done:!0}}function Qa(e,t){let n=[];for(const s of e)for(const o of bd(n,s,t))n=o.heap;return n}function*Rx(e,t){if(e.length===0){yield{heap:[],comparing:[],swapping:[],done:!0,extracted:null};return}const n=[...e],s=n[0],o=n.pop();if(n.length===0){yield{heap:[],comparing:[],swapping:[],done:!0,extracted:s};return}n[0]=o;let a=0;const r=n.length;for(;;){const i=2*a+1,l=2*a+2;let c=a;if(i<r&&(yield{heap:[...n],comparing:[c,i],swapping:[],done:!1},Nr(n[i],n[c],t)&&(c=i)),l<r&&(yield{heap:[...n],comparing:[c,l],swapping:[],done:!1},Nr(n[l],n[c],t)&&(c=l)),c===a)break;[n[a],n[c]]=[n[c],n[a]],yield{heap:[...n],comparing:[],swapping:[a,c],done:!1},a=c}yield{heap:[...n],comparing:[],swapping:[],done:!0,extracted:s}}const ql=[];function Dx(){const e=N(!0),t=N([...Ir.values]),n=N(60);Lt(bv({values:t,isMinHeap:e,speed:n}));const s=fd(Qa(t.value,e.value),{speed:n,read:u=>u.heap,comparing:u=>u.comparing.length>0,swapping:u=>u.swapping.length>0}),{player:o,step:a}=s;function r(u){if(typeof u!="number"||!Number.isFinite(u))return;const h=e.value;s.start(p=>bd(p,u,h))}function i(){const u=e.value;s.start(h=>Rx(h,u))}function l(){s.canEdit.value&&(s.commit(),e.value=!e.value,s.install(Qa(s.shown.value,e.value)))}function c(){s.canEdit.value&&s.install([])}function d(u){if(!s.canEdit.value)return;const h=Math.min(Math.max(0,Math.floor(u)),200),p=it(He());s.install(Qa(Array.from({length:h},()=>p.int(1,99)),e.value))}return Ee(s.settled,u=>{t.value=[...u]}),{heap:s.shown,isMinHeap:e,speed:n,comparing:k(()=>{var u;return((u=a.value)==null?void 0:u.comparing)??ql}),swapping:k(()=>{var u;return((u=a.value)==null?void 0:u.swapping)??ql}),stats:s.stats,step:a,canEdit:s.canEdit,hasOperation:s.hasOperation,insert:r,extractRoot:i,toggleMode:l,clear:c,seed:d,...md(o)}}const Lx={class:"mb-4 flex items-center justify-between rounded-xl bg-surface-alt p-2"},Nx={class:"grid grid-cols-2 gap-1"},Px={class:"block"},Fx=["disabled"],Bx={class:"mt-3 grid grid-cols-2 gap-2"},Vx={class:"mt-4 grid grid-cols-2 gap-2"},Hx=Q({__name:"HeapControls",props:{canEdit:{type:Boolean},isMinHeap:{type:Boolean}},emits:["insert","extract","toggle-mode","seed","clear"],setup(e,{emit:t}){const n=e,s=t,o=N(""),a=k(()=>String(o.value).trim()===""?!1:Number.isFinite(Number(o.value)));function r(){!a.value||!n.canEdit||(s("insert",Number(o.value)),o.value="")}return(i,l)=>(y(),Y(xe,{title:"Change it"},{default:O(()=>[m("div",Lx,[l[8]||(l[8]=m("span",{class:"pl-2 text-sm font-medium text-ink-muted"},"Mode",-1)),m("div",Nx,[A(ge,{variant:"toggle",active:e.isMinHeap,disabled:!e.canEdit,onClick:l[0]||(l[0]=c=>!e.isMinHeap&&s("toggle-mode"))},{default:O(()=>[...l[6]||(l[6]=[I(" Min ",-1)])]),_:1},8,["active","disabled"]),A(ge,{variant:"toggle",active:!e.isMinHeap,disabled:!e.canEdit,onClick:l[1]||(l[1]=c=>e.isMinHeap&&s("toggle-mode"))},{default:O(()=>[...l[7]||(l[7]=[I(" Max ",-1)])]),_:1},8,["active","disabled"])])]),m("label",Px,[l[9]||(l[9]=m("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"},"Value",-1)),Us(m("input",{"onUpdate:modelValue":l[2]||(l[2]=c=>o.value=c),type:"number",placeholder:"e.g. 42",disabled:!e.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent disabled:cursor-not-allowed disabled:opacity-50",onKeyup:St(r,["enter"])},null,40,Fx),[[Uo,o.value]])]),m("div",Bx,[A(ge,{variant:"primary",disabled:!e.canEdit||!a.value,onClick:r},{default:O(()=>[...l[10]||(l[10]=[I(" Insert ",-1)])]),_:1},8,["disabled"]),A(ge,{variant:"danger",disabled:!e.canEdit,onClick:l[3]||(l[3]=c=>s("extract"))},{default:O(()=>[I(" Extract "+T(e.isMinHeap?"Min":"Max"),1)]),_:1},8,["disabled"])]),m("div",Vx,[A(ge,{variant:"neutral",disabled:!e.canEdit,onClick:l[4]||(l[4]=c=>s("seed",10))},{default:O(()=>[...l[11]||(l[11]=[I(" Random heap ",-1)])]),_:1},8,["disabled"]),A(ge,{variant:"neutral",disabled:!e.canEdit,onClick:l[5]||(l[5]=c=>s("clear"))},{default:O(()=>[...l[12]||(l[12]=[I(" Clear ",-1)])]),_:1},8,["disabled"])])]),_:1}))}}),zx={class:"av-stage flex items-center justify-center rounded-xl bg-surface-alt p-3"},Ux={key:0,class:"text-sm text-ink-faint"},qx={class:"flex flex-col gap-4"},Kx={key:0,class:"text-sm text-ink-faint"},Wx={key:1,class:"flex flex-wrap gap-1.5"},Gx={class:"w-full bg-surface-raised/70 py-0.5 text-center text-[10px] font-medium text-ink-muted"},Yx={class:"nums py-1 font-mono text-sm font-semibold text-ink"},Xx={class:"grid grid-cols-3 gap-2"},Kl=50,Wl=60,Za=40,Gl=40,Jx=Q({__name:"HeapView",setup(e){const t={visiting:Ye.probe,inserted:Ye.settled,removing:Ye.rejected,default:"border-line"},n={visiting:wt.probe,inserted:wt.settled,removing:wt.rejected,default:"bg-surface-alt"},s=Dx();function o(p){const g=[],b=[];let w=0;const v=p.length;function x(_,E){if(_>=v)return;const R=2*_+1,H=2*_+2;x(R,E+1);const K=Za+w*Kl,V=Gl+E*Wl;w+=1,g.push({id:_,x:K,y:V,value:p[_],depth:E}),x(H,E+1),R<v&&b.push({from:_,to:R}),H<v&&b.push({from:_,to:H})}return x(0,0),{nodes:g,edges:b,slotCount:w}}const a=k(()=>o(s.heap.value));function r(p){return s.comparing.value.includes(p)?"visiting":s.swapping.value.includes(p)?"inserted":"default"}const i=k(()=>a.value.nodes.map(p=>({id:p.id,x:p.x,y:p.y,value:p.value,state:r(p.id)}))),l=k(()=>a.value.edges),c=k(()=>Math.max(Za*2,Za*2+(a.value.slotCount-1)*Kl)),d=k(()=>{const p=a.value.nodes.reduce((g,b)=>Math.max(g,b.depth),0);return Math.max(200,Gl*2+p*Wl)}),u=k(()=>s.heap.value.length===0),h=k(()=>{const p=s.step.value;return p&&gw(p,s.isMinHeap.value)});return(p,g)=>(y(),Y(Yt,{"setup-first":""},{stage:O(()=>[A(xe,{title:"Heap"},{default:O(()=>[m("div",zx,[u.value?(y(),$("p",Ux," The heap is empty — insert a value to get started. ")):(y(),Y(gd,{key:1,nodes:i.value,edges:l.value,"view-box-width":c.value,"view-box-height":d.value},null,8,["nodes","edges","view-box-width","view-box-height"]))])]),_:1})]),transport:O(()=>[A(Xt,{speed:f(s).speed.value,"onUpdate:speed":g[0]||(g[0]=b=>f(s).speed.value=b),player:f(s),caption:h.value,blocked:!f(s).hasOperation.value,hint:"Insert a value, or take the top one, to see the heap repair itself."},null,8,["speed","player","caption","blocked"])]),readout:O(()=>[m("div",qx,[A(xe,{title:"Backing Array"},{default:O(()=>[u.value?(y(),$("div",Kx,"Empty.")):(y(),$("div",Wx,[(y(!0),$(J,null,le(f(s).heap.value,(b,w)=>(y(),$("div",{key:w,class:ee(["flex w-12 flex-col items-center overflow-hidden rounded-lg border transition-colors",[t[r(w)],n[r(w)]]])},[m("div",Gx,T(w),1),m("div",Yx,T(b),1)],2))),128))]))]),_:1}),A(xe,{title:"Stats"},{header:O(()=>[A(Mn,{status:f(s).status.value},null,8,["status"])]),default:O(()=>[m("div",Xx,[A(zt,{label:"Comparisons",value:String(f(s).stats.comparisons)},null,8,["value"]),A(zt,{label:"Swaps",value:String(f(s).stats.swaps)},null,8,["value"]),A(zt,{label:"Steps",value:String(f(s).stepCount.value)},null,8,["value"])])]),_:1})])]),setup:O(()=>[A(Hx,{"can-edit":f(s).canEdit.value,"is-min-heap":f(s).isMinHeap.value,onInsert:g[1]||(g[1]=b=>f(s).insert(b)),onExtract:g[2]||(g[2]=b=>f(s).extractRoot()),onToggleMode:g[3]||(g[3]=b=>f(s).toggleMode()),onSeed:g[4]||(g[4]=b=>f(s).seed(b)),onClear:g[5]||(g[5]=b=>f(s).clear())},null,8,["can-edit","is-min-heap"])]),_:1}))}}),Qx=10;function Zx(){const e=N({nodes:[],edges:[],adjacency:new Map}),t=N("bfs"),n=N(null),s=N(60),o=N(He()),a=Pe({visited:[],frontier:[],current:null}),r=Pe({visitedCount:0,totalNodes:0}),i=k(()=>ya[t.value]),l=k(()=>{const v=new Map,x=new Set(a.visited),_=new Set(a.frontier);for(const E of e.value.nodes)E.id===a.current?v.set(E.id,"current"):x.has(E.id)?v.set(E.id,"visited"):_.has(E.id)&&v.set(E.id,"frontier");return v}),c=k(()=>{const v=new Map,x=new Set(a.visited);for(const _ of e.value.edges)x.has(_.from)&&x.has(_.to)&&v.set(_.id,"visited");return v});function d(){a.visited=[],a.frontier=[],a.current=null}function u(){r.visitedCount=0,r.totalNodes=e.value.nodes.length}const h=cn({speed:s,createGenerator:()=>n.value===null?null:(d(),u(),i.value.generator(e.value.adjacency,n.value)),applyStep:v=>{a.visited=v.visited,a.frontier=v.frontier,a.current=v.current,r.visitedCount=v.visited.length},clearStep:()=>{d(),u()}});function p(v=!1){var _;e.value=Xu(Qx,it(o.value)),v&&n.value!==null&&e.value.adjacency.has(n.value)||(n.value=((_=e.value.nodes[0])==null?void 0:_.id)??null),h.reset()}function g(v){h.canEdit.value&&e.value.adjacency.has(v)&&(n.value=v)}function b(){h.canEdit.value&&(o.value=He(),p())}const{hydrated:w}=Lt(yv({algoKey:t,speed:s,seed:o,startId:n}));return p(w.has("start")),{graph:e,algoKey:t,startId:n,speed:s,seed:o,highlights:a,nodeTone:l,edgeTone:c,stats:r,currentAlgo:i,status:h.status,isRunning:h.isRunning,isPaused:h.isPaused,isDone:h.isDone,canEdit:h.canEdit,delayMs:h.delayMs,elapsedMs:h.elapsedMs,stepCount:h.stepCount,cursor:h.cursor,bufferedCount:h.bufferedCount,fullyBuffered:h.fullyBuffered,current:h.current,canStepBack:h.canStepBack,canStepForward:h.canStepForward,generate:p,randomizeSeed:b,setStart:g,run:h.run,pause:h.pause,reset:h.reset,stepForward:h.stepForward,stepBack:h.stepBack,seek:h.seek,skipToEnd:h.skipToEnd}}const e1=Q({__name:"GraphControls",props:{canEdit:{type:Boolean}},emits:["generate"],setup(e,{emit:t}){const n=t;return(s,o)=>(y(),Y(xe,{title:"Options"},{default:O(()=>[A(ge,{variant:"neutral",class:"w-full",disabled:!e.canEdit,onClick:o[0]||(o[0]=a=>n("generate"))},{default:O(()=>[A(Pt,{name:"shuffle"}),o[1]||(o[1]=I(" New graph ",-1))]),_:1},8,["disabled"]),o[2]||(o[2]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Pick a node in the diagram to set the start point. ",-1))]),_:1}))}}),Co={idle:"idle",frontier:"probe",current:"active",visited:"settled"},t1={idle:ot.idle,frontier:ot.probe,current:ot.active,visited:ot.settled,considering:ot.probe,accepted:ot.settled,rejected:ot.rejected},n1={idle:bt.idle,frontier:bt.probe,current:bt.active,visited:bt.settled,considering:bt.probe,accepted:bt.settled,rejected:bt.rejected},s1=An([{tone:Co.idle,label:"Unvisited"},{tone:Co.frontier,label:"Frontier"},{tone:Co.current,label:"Current"},{tone:Co.visited,label:"Visited"}]),o1={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},a1={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},r1={class:"av-stage flex items-center justify-center rounded-xl bg-surface-alt p-3"},i1=["aria-label"],l1=["x1","y1","x2","y2","stroke-width"],c1=["x","y"],u1=["x","y"],d1=["tabindex","aria-disabled","aria-pressed","aria-label","onClick","onKeydown"],h1=["cx","cy","stroke-width"],p1=["x","y"],f1=["x","y"],m1={class:"mt-3 text-center text-xs text-ink-faint"},vd=Q({__name:"GraphCanvas",props:{nodes:{},edges:{},nodeTone:{default:()=>new Map},edgeTone:{default:()=>new Map},nodeBadge:{default:()=>new Map},showWeights:{type:Boolean,default:!1},legend:{default:()=>s1},title:{default:"Graph"},hint:{default:"Click a node to set the traversal start point."},startId:{default:null},canEdit:{type:Boolean,default:!1}},emits:["set-start"],setup(e,{emit:t}){const n=e,s=t,o=k(()=>new Map(n.nodes.map(h=>[h.id,h]))),a=k(()=>{const h=new Map;for(const p of n.edges){const g=o.value.get(p.from),b=o.value.get(p.to);g&&b&&h.set(p.id,{x:(g.x+b.x)/2,y:(g.y+b.y)/2})}return h});function r(h){return t1[n.nodeTone.get(h)??"idle"]}function i(h){return n1[n.edgeTone.get(h.id)??"idle"]}function l(h){return n.edgeTone.get(h.id)==="accepted"?3:2}function c(h){const p=n.edges.filter(b=>b.from===h.id||b.to===h.id).map(b=>{const w=o.value.get(b.from===h.id?b.to:b.from);return`${w==null?void 0:w.label}${n.showWeights?` at ${b.weight}`:""}`}),g=h.id===n.startId?", the starting point":"";return`${h.label}${g}, linked to ${p.length?p.join(", "):"nothing"}`}const d=k(()=>`Graph with ${n.nodes.length} nodes and ${n.edges.length} links`);function u(h){n.canEdit&&s("set-start",h)}return(h,p)=>(y(),Y(xe,null,{default:O(()=>[m("div",o1,[m("h2",a1,T(e.title),1),A(Bn,{items:e.legend},null,8,["items"])]),m("div",r1,[(y(),$("svg",{viewBox:"0 0 400 400",class:"h-full w-full",role:"group","aria-label":d.value},[(y(!0),$(J,null,le(e.edges,g=>{var b,w,v,x;return y(),$("line",{key:g.id,x1:(b=o.value.get(g.from))==null?void 0:b.x,y1:(w=o.value.get(g.from))==null?void 0:w.y,x2:(v=o.value.get(g.to))==null?void 0:v.x,y2:(x=o.value.get(g.to))==null?void 0:x.y,"stroke-width":l(g),class:ee(i(g))},null,10,l1)}),128)),e.showWeights?(y(!0),$(J,{key:0},le(e.edges,g=>(y(),$("g",{key:`w-${g.id}`},[g.weight!==void 0&&a.value.get(g.id)?(y(),$(J,{key:0},[m("rect",{x:a.value.get(g.id).x-10,y:a.value.get(g.id).y-7,width:"20",height:"14",rx:"3",class:"fill-surface-alt"},null,8,c1),m("text",{x:a.value.get(g.id).x,y:a.value.get(g.id).y,"text-anchor":"middle","dominant-baseline":"central",class:"pointer-events-none select-none fill-ink-muted text-[9px] font-semibold"},T(g.weight),9,u1)],64)):se("",!0)]))),128)):se("",!0),(y(!0),$(J,null,le(e.nodes,g=>(y(),$("g",{key:g.id,class:ee(["av-node",e.canEdit?"cursor-pointer":""]),role:"button",tabindex:e.canEdit?0:-1,"aria-disabled":!e.canEdit,"aria-pressed":g.id===e.startId,"aria-label":c(g),onClick:b=>u(g.id),onKeydown:[St(Nt(b=>u(g.id),["prevent"]),["enter"]),St(Nt(b=>u(g.id),["prevent"]),["space"])]},[m("circle",{cx:g.x,cy:g.y,r:"16","stroke-width":g.id===e.startId?3:0,class:ee(["transition-colors duration-150 ease-out",[r(g.id),g.id===e.startId?"stroke-accent":"stroke-transparent"]])},null,10,h1),m("text",{x:g.x,y:g.y,"text-anchor":"middle","dominant-baseline":"central",class:"pointer-events-none select-none fill-ink-inverse text-[10px] font-semibold"},T(g.label),9,p1),e.nodeBadge.get(g.id)!==void 0?(y(),$("text",{key:0,x:g.x,y:g.y+27,"text-anchor":"middle",class:"pointer-events-none select-none fill-ink-muted stroke-surface-alt text-[9px] font-medium [paint-order:stroke]","stroke-width":"4"},T(e.nodeBadge.get(g.id)),9,f1)):se("",!0)],42,d1))),128))],8,i1))]),m("p",m1,T(e.hint),1)]),_:1}))}}),g1={class:"grid grid-cols-3 gap-2"},b1=Q({__name:"GraphStats",props:{visitedCount:{},totalNodes:{},steps:{},elapsedMs:{},status:{}},setup(e){const t=e,n=k(()=>`${(t.elapsedMs/1e3).toFixed(2)}s`),s=k(()=>[{label:"Visited",value:`${t.visitedCount} / ${t.totalNodes}`},{label:"Steps",value:t.steps.toLocaleString()},{label:"Elapsed",value:n.value}]);return(o,a)=>(y(),Y(xe,{title:"Stats"},{header:O(()=>[A(Mn,{status:e.status},null,8,["status"])]),default:O(()=>[m("div",g1,[(y(!0),$(J,null,le(s.value,r=>(y(),Y(zt,{key:r.label,label:r.label,value:r.value},null,8,["label","value"]))),128))])]),_:1}))}}),v1=Q({__name:"GraphView",setup(e){const t=Zx();Ee(t.algoKey,()=>{t.isDone.value&&t.reset()});const n=k(()=>new Map(t.graph.value.nodes.map(o=>[o.id,o.label]))),s=k(()=>{const o=t.current.value;return o?fw(o,t.algoKey.value,a=>n.value.get(a)??String(a)):null});return(o,a)=>(y(),Y(Yt,null,{stage:O(()=>[A(vd,{nodes:f(t).graph.value.nodes,edges:f(t).graph.value.edges,"node-tone":f(t).nodeTone.value,"edge-tone":f(t).edgeTone.value,"start-id":f(t).startId.value,"can-edit":f(t).canEdit.value,onSetStart:a[0]||(a[0]=r=>f(t).setStart(r))},null,8,["nodes","edges","node-tone","edge-tone","start-id","can-edit"])]),transport:O(()=>[A(Xt,{speed:f(t).speed.value,"onUpdate:speed":a[1]||(a[1]=r=>f(t).speed.value=r),player:f(t),caption:s.value,blocked:f(t).startId.value===null},null,8,["speed","player","caption","blocked"])]),readout:O(()=>[A(b1,{"visited-count":f(t).stats.visitedCount,"total-nodes":f(t).stats.totalNodes,steps:f(t).stepCount.value,"elapsed-ms":f(t).elapsedMs.value,status:f(t).status.value},null,8,["visited-count","total-nodes","steps","elapsed-ms","status"])]),setup:O(()=>[A(Nn,{modelValue:f(t).algoKey.value,"onUpdate:modelValue":a[2]||(a[2]=r=>f(t).algoKey.value=r),algorithms:f(ya),title:"Traversal Algorithm",disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(e1,{"can-edit":f(t).canEdit.value,onGenerate:a[3]||(a[3]=r=>f(t).randomizeSeed())},null,8,["can-edit"])]),_:1}))}}),y1=`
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
`,w1="<\/script>",x1=`<!doctype html>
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
${w1}
</body>
</html>`;function Bs(e){return typeof e=="number"&&Number.isFinite(e)}function er(e,t,n){if(e===void 0)return[];if(!Array.isArray(e))return`${n} must be an array of indices`;if(e.length>ro)return`${n} has too many entries`;const s=[];for(const o of e){if(!Bs(o)||!Number.isInteger(o))return`${n} must contain whole numbers`;if(o<0||o>=t)return`${n} contains index ${o}, outside the array (0..${t-1})`;s.push(o)}return s}function k1(e){if(e===null||typeof e!="object")return{ok:!1,reason:"step is not an object"};const t=e;if(!Array.isArray(t.array))return{ok:!1,reason:"step.array must be an array"};if(t.array.length>ro)return{ok:!1,reason:`step.array has ${t.array.length} entries, over the ${ro} limit`};const n=[];for(const i of t.array){if(!Bs(i))return{ok:!1,reason:"step.array must contain finite numbers"};n.push(i)}const s=er(t.comparing,n.length,"step.comparing");if(typeof s=="string")return{ok:!1,reason:s};const o=er(t.swapping,n.length,"step.swapping");if(typeof o=="string")return{ok:!1,reason:o};const a=er(t.sorted,n.length,"step.sorted");if(typeof a=="string")return{ok:!1,reason:a};if(t.comparisons!==void 0&&!Bs(t.comparisons))return{ok:!1,reason:"step.comparisons must be a number"};if(t.swaps!==void 0&&!Bs(t.swaps))return{ok:!1,reason:"step.swaps must be a number"};const r={array:n,comparing:s,swapping:o,sorted:a,comparisons:Math.max(0,Math.floor(t.comparisons??0)),swaps:Math.max(0,Math.floor(t.swaps??0)),done:t.done===!0};return Bs(t.line)&&t.line>=0&&(r.line=Math.floor(t.line)),{ok:!0,step:r}}class yd extends Error{constructor(t){super(t),this.name="SandboxError"}}function*$1(e){for(const t of e)yield t}function S1(e){const t=e.maxSteps??di,n=e.maxMs??uv,s=e.silenceMs??dv,o=[];let a=0,r=null;const i=Date.now();let l=null,c=null,d=!1,u,h;const p=new Promise((_,E)=>{u=_,h=E});function g(){var _;if(c!==null&&(clearTimeout(c),c=null),window.removeEventListener("message",x),l){try{(_=l.contentWindow)==null||_.postMessage({type:"sandbox:kill"},"*")}catch{}l.remove(),l=null}}function b(_){d||(d=!0,g(),u({steps:o,reason:_,rejected:a,firstRejectReason:r,elapsedMs:Date.now()-i}))}function w(_){d||(d=!0,g(),h(new yd(_)))}function v(){c!==null&&clearTimeout(c),c=setTimeout(()=>b("watchdog"),s)}function x(_){if(!l||_.source!==l.contentWindow)return;const E=_.data;if(!(!E||typeof E!="object"||typeof E.type!="string"))switch(v(),E.type){case"sandbox:steps":{if(!Array.isArray(E.steps))return;for(const R of E.steps){const H=k1(R);if(!H.ok){a+=1,r===null&&(r=H.reason);continue}o.push(H.step)}return}case"sandbox:done":b(E.reason);return;case"sandbox:error":w(E.message||"The sandbox reported an unknown error.");return;default:return}}return window.addEventListener("message",x),l=document.createElement("iframe"),l.setAttribute("sandbox","allow-scripts"),l.setAttribute("aria-hidden","true"),l.setAttribute("title","Algorithm sandbox runner"),l.style.cssText="position:absolute;width:0;height:0;border:0;opacity:0;pointer-events:none;left:-9999px;",l.srcdoc=x1,l.addEventListener("load",()=>{var _;d||!l||(_=l.contentWindow)==null||_.postMessage({type:"sandbox:run",workerSource:y1,code:e.code,input:Array.from(e.input,Number),maxSteps:t,maxMs:n,batchSize:hv,arrayCap:ro},"*")}),document.body.appendChild(l),v(),{result:p,cancel:()=>b("cancelled")}}function _1(e){switch(e.reason){case"watchdog":return"Force-stopped: the snippet stopped responding without yielding anything — that is what a loop with no yield inside it looks like. The worker was terminated; this page was never blocked.";case"step-budget":case"time-budget":return"Stopped at the budget before the snippet yielded a single snapshot.";case"cancelled":return"Cancelled before the snippet yielded anything.";default:return e.rejected>0?`Every snapshot was rejected. First problem: ${e.firstRejectReason}`:"The snippet ran but never yielded a snapshot. Use `yield` to draw a frame."}}function E1(){const e=N(Or),t=N(ld),n=N(cd),s=N(He()),o=N("idle"),a=N(null),r=N(null),i=Kn([]);let l=null;const c=N([]),d=N([]),u=Pe({comparing:[],swapping:[],sorted:[]}),h=Pe({comparisons:0,swaps:0}),p=N(1);function g(){u.comparing=[],u.swapping=[],u.sorted=[]}function b(){h.comparisons=0,h.swaps=0}function w(){const G=it(s.value);c.value=Array.from({length:t.value},()=>G.int(1,99)),d.value=[...c.value],v()}function v(){let G=1;for(const re of c.value)re>G&&(G=re);for(const re of i.value)for(const j of re.array)j>G&&(G=j);p.value=G}const x=cn({speed:n,createGenerator:()=>i.value.length===0?null:(d.value=[...c.value],g(),b(),$1(i.value)),applyStep:G=>{d.value=G.array,u.comparing=G.comparing,u.swapping=G.swapping,u.sorted=G.sorted,h.comparisons=G.comparisons,h.swaps=G.swaps},clearStep:()=>{d.value=[...c.value],g(),b()}});function _(){i.value=[],x.reset(),v()}function E(){K(),w(),_(),o.value="idle",a.value=null,r.value=null}function R(){s.value=He(),E()}async function H(){K(),a.value=null,r.value=null,o.value="executing",i.value=[],x.reset();const G=S1({code:e.value,input:c.value});l=G;try{const re=await G.result;if(l!==G)return;if(i.value=re.steps,r.value=re,v(),re.steps.length===0){o.value="error",a.value=_1(re);return}o.value="ready",x.run()}catch(re){if(l!==G)return;o.value="error",a.value=re instanceof yd?re.message:"The sandbox failed to start."}finally{l===G&&(l=null)}}function K(){l&&(l.cancel(),l=null)}function V(){e.value=Or}const{hydrated:D}=Lt(wv({source:e,size:t,speed:n,seed:s})),L=D.has("src");w();const U=k(()=>r.value!==null&&r.value.reason!=="complete"&&i.value.length>0),ke=k(()=>{const G=r.value;if(!G)return null;switch(G.reason){case"complete":return null;case"step-budget":return`Stopped at the ${di.toLocaleString()}-step budget — the snippet never finished.`;case"time-budget":return"Stopped at the time budget — the snippet was still running.";case"watchdog":return"Force-stopped: the sandbox went silent, which is what a loop that never yields looks like.";case"cancelled":return"Cancelled.";default:return null}});return{source:e,size:t,speed:n,seed:s,phase:o,error:a,lastRun:r,truncated:U,stopLabel:ke,stepsCollected:k(()=>i.value.length),fromSharedLink:L,array:d,baseArray:c,highlights:u,stats:h,maxValue:p,status:x.status,isRunning:x.isRunning,isPaused:x.isPaused,isDone:x.isDone,canEdit:x.canEdit,elapsedMs:x.elapsedMs,stepCount:x.stepCount,cursor:x.cursor,bufferedCount:x.bufferedCount,fullyBuffered:x.fullyBuffered,current:x.current,canStepBack:x.canStepBack,canStepForward:x.canStepForward,activeLine:k(()=>{var G;return((G=x.current.value)==null?void 0:G.line)??null}),execute:H,cancel:K,regenerate:E,randomizeSeed:R,resetSource:V,run:x.run,pause:x.pause,reset:x.reset,stepForward:x.stepForward,stepBack:x.stepBack,seek:x.seek,skipToEnd:x.skipToEnd}}function Ts(){const e=oi();return k(()=>e.meta.embed===!0)}const C1={class:"relative flex max-h-[420px] min-h-[260px] overflow-hidden rounded-xl bg-surface-alt font-mono text-xs"},A1={"aria-hidden":"true",class:"select-none overflow-hidden border-r border-line bg-surface-alt py-3 text-right",style:{minWidth:"2.75rem"}},T1=["value","disabled"],O1=Q({__name:"CodeEditor",props:{modelValue:{},disabled:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,s=t,o=N(null),a=k(()=>{const u=n.modelValue.split(`
`).length;return Array.from({length:u},(h,p)=>p+1)}),r=N(0);function i(u){r.value=u.target.scrollTop}const l=N(!1);function c(u){if(u.key==="Escape"){l.value=!0;return}if(u.key!=="Tab"||l.value)return;u.preventDefault();const h=o.value;if(!h)return;const{selectionStart:p,selectionEnd:g,value:b}=h,w=`${b.slice(0,p)}  ${b.slice(g)}`;s("update:modelValue",w),requestAnimationFrame(()=>{h.selectionStart=h.selectionEnd=p+2})}function d(u){l.value=!1,s("update:modelValue",u.target.value)}return(u,h)=>(y(),Y(xe,{title:"Your algorithm"},{header:O(()=>[...h[0]||(h[0]=[m("span",{class:"text-[11px] text-ink-faint"}," Tab indents · Esc then Tab to leave ",-1)])]),default:O(()=>[m("div",C1,[m("div",A1,[m("div",{style:At({transform:`translateY(${-r.value}px)`})},[(y(!0),$(J,null,le(a.value,p=>(y(),$("div",{key:p,class:"px-2 leading-5 text-ink-faint"},T(p),1))),128))],4)]),m("textarea",{ref_key:"textarea",ref:o,value:e.modelValue,disabled:e.disabled,spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off","aria-label":"Algorithm source code",class:"flex-1 resize-none bg-transparent p-3 leading-5 text-ink outline-none disabled:opacity-60",onInput:d,onKeydown:c,onScroll:i},null,40,T1)])]),_:1}))}}),M1=["open"],I1={class:"flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden"},j1={class:"min-w-0"},R1={class:"block text-xs font-semibold uppercase tracking-wider text-ink-faint"},D1={key:0,class:"mt-1 block text-sm text-ink-muted"},L1={class:"mt-4 border-t border-line pt-4 text-sm"},fo=Q({__name:"AvExplainer",props:{title:{},rememberAs:{},summary:{default:""},startOpen:{type:Boolean,default:!1}},setup(e){const t=e,n=`algoviz-guide-${t.rememberAs}`;function s(){var c;try{const d=localStorage.getItem(n);if(d!==null)return d==="open"}catch{}const l=((c=globalThis.matchMedia)==null?void 0:c.call(globalThis,"(min-width: 1024px)").matches)??!0;return t.startOpen&&l}const o=N(null),a=s();let r=!1;Ss(()=>setTimeout(()=>r=!0));function i(){if(!(!r||!o.value))try{localStorage.setItem(n,o.value.open?"open":"closed")}catch{}}return(l,c)=>(y(),$("details",{ref_key:"details",ref:o,class:"av-card group p-4 sm:p-5",open:f(a),onToggle:i},[m("summary",I1,[m("span",j1,[m("span",R1,T(e.title),1),e.summary?(y(),$("span",D1,T(e.summary),1)):se("",!0)]),c[0]||(c[0]=m("span",{class:"shrink-0 text-ink-faint transition-transform group-open:rotate-180","aria-hidden":"true"}," ▾ ",-1))]),m("div",L1,[vn(l.$slots,"default")])],40,M1))}}),N1={class:"mb-4 overflow-x-auto"},P1={class:"w-full border-collapse text-left text-xs"},F1={class:"py-1.5 pr-3 font-mono font-semibold text-ink"},B1={class:"py-1.5 pr-3 font-mono text-ink-faint"},V1={class:"py-1.5 text-ink-muted"},H1={class:"mb-4 list-disc space-y-1.5 pl-5 text-ink-muted"},z1=Q({__name:"SandboxGuide",setup(e){const t=[{name:"array",type:"number[]",note:"Required. The values as they stand right now."},{name:"comparing",type:"number[]",note:"Indices to mark as being compared. Defaults to none."},{name:"swapping",type:"number[]",note:"Indices to mark as swapping."},{name:"sorted",type:"number[]",note:"Indices to mark as sorted — settled for good."},{name:"comparisons",type:"number",note:"Shown in Stats. Your own running count."},{name:"swaps",type:"number",note:"Shown in Stats."},{name:"done",type:"boolean",note:"true on the final snapshot only. Ends the run."}];return(n,s)=>(y(),Y(fo,{"remember-as":"sandbox",title:"How this works",summary:"Write a generator, yield a snapshot per frame. Read this first — the shape is strict.","start-open":""},{default:O(()=>[s[4]||(s[4]=m("p",{class:"mb-3 text-ink-muted"},[I(" Your code runs in a sandboxed frame on its own thread, and everything it "),m("code",{class:"font-mono text-xs"},"yield"),I("s is drawn on the chart to the right. It is the same contract every built-in algorithm here uses, so anything you write plays back with the same scrubber, speed control and step history. ")],-1)),s[5]||(s[5]=m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Required shape ",-1)),s[6]||(s[6]=m("pre",{class:"mb-4 overflow-x-auto rounded-xl bg-surface-alt p-3 font-mono text-[11px] leading-5 text-ink"},[m("code",null,`// name and function* are both required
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
}`)],-1)),s[7]||(s[7]=m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Snapshot fields ",-1)),m("div",N1,[m("table",P1,[m("tbody",null,[(y(),$(J,null,le(t,o=>m("tr",{key:o.name,class:"border-b border-line last:border-0"},[m("td",F1,T(o.name),1),m("td",B1,T(o.type),1),m("td",V1,T(o.note),1)])),64))])])]),s[8]||(s[8]=m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Rules worth knowing ",-1)),m("ul",H1,[s[0]||(s[0]=m("li",null,[m("b",null,"JavaScript only."),I(" The runner evaluates JS — other languages and WebAssembly are not supported. ")],-1)),s[1]||(s[1]=m("li",null,[I(" Highlight indices must be whole numbers "),m("b",null,"inside"),I(" the array. An out-of-range index is rejected rather than clamped, because a clamped index quietly highlights the wrong bar. ")],-1)),s[2]||(s[2]=m("li",null," A rejected snapshot is skipped and reported in the Sandbox panel with the reason — the run keeps going. ",-1)),s[3]||(s[3]=m("li",null,[I(" Helper functions are fine. Only "),m("code",{class:"font-mono text-xs"},"run"),I(" is special. ")],-1)),m("li",null," Limits: "+T(f(di).toLocaleString())+" snapshots per run, arrays up to "+T(f(ro))+" entries (the size slider stops at "+T(f(hi))+"). ",1)]),s[9]||(s[9]=m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why it is safe to run a link someone sent you ",-1)),s[10]||(s[10]=m("p",{class:"mb-2 text-ink-muted"}," Code executes inside an isolated frame with no access to this page — not its DOM, its storage, or its cookies — and on a separate thread, so even an infinite loop cannot freeze the tab. A run that stops responding is terminated automatically. ",-1)),s[11]||(s[11]=m("p",{class:"text-ink-faint"},[I(" One honest limitation: isolation stops shared code touching "),m("em",null,"this app"),I(", but it can still make network requests, the same as any script on any page you open. Treat a shared snippet the way you would treat any link. ")],-1))]),_:1}))}}),U1={class:"flex flex-col gap-3"},q1={class:"grid grid-cols-2 gap-2"},K1={class:"grid grid-cols-2 gap-2"},W1=Q({__name:"SandboxControls",props:$n({executing:{type:Boolean},canEdit:{type:Boolean},seed:{}},{size:{required:!0},sizeModifiers:{}}),emits:$n(["execute","cancel","randomize","reset-source","update:seed"],["update:size"]),setup(e,{emit:t}){const n=ss(e,"size"),s=t;function o(a){const r=Number(a);Number.isInteger(r)&&s("update:seed",r)}return(a,r)=>(y(),Y(xe,{title:"Run"},{default:O(()=>[m("div",U1,[m("div",q1,[A(ge,{variant:"primary",class:"col-span-2",disabled:e.executing,onClick:r[0]||(r[0]=i=>s("execute"))},{default:O(()=>[I(T(e.executing?"Running in sandbox…":"▶ Run in sandbox"),1)]),_:1},8,["disabled"]),e.executing?(y(),Y(ge,{key:0,variant:"danger",class:"col-span-2",onClick:r[1]||(r[1]=i=>s("cancel"))},{default:O(()=>[...r[5]||(r[5]=[I(" Stop ",-1)])]),_:1})):se("",!0)]),A(Rt,{modelValue:n.value,"onUpdate:modelValue":r[2]||(r[2]=i=>n.value=i),label:"Input size",min:f(id),max:f(hi),disabled:!e.canEdit||e.executing},null,8,["modelValue","min","max","disabled"]),A(_t,{label:"Seed",monospace:"","model-value":String(e.seed),disabled:!e.canEdit||e.executing,"onUpdate:modelValue":o},null,8,["model-value","disabled"]),m("div",K1,[A(ge,{variant:"quiet",disabled:!e.canEdit||e.executing,onClick:r[3]||(r[3]=i=>s("randomize"))},{default:O(()=>[...r[6]||(r[6]=[I(" New seed ",-1)])]),_:1},8,["disabled"]),A(ge,{variant:"quiet",disabled:e.executing,onClick:r[4]||(r[4]=i=>s("reset-source"))},{default:O(()=>[...r[7]||(r[7]=[I(" Starter code ",-1)])]),_:1},8,["disabled"])])])]),_:1}))}}),G1={key:0,class:"mb-3 rounded-lg bg-accent-soft px-3 py-2 text-xs text-accent"},Y1={key:1,class:"text-sm text-danger"},X1={key:0,class:"mb-2 text-sm text-warn"},J1={key:1,class:"nums text-sm text-ink-muted"},Q1={key:0},Z1={key:2,class:"text-sm text-ink-muted"},ek={key:3,class:"nums mt-2 text-xs text-warn"},tk=Q({__name:"SandboxStatus",props:{phase:{},error:{},stopLabel:{},stepsCollected:{},rejected:{},firstRejectReason:{},elapsedMs:{},fromSharedLink:{type:Boolean}},setup(e){const t=e,n=k(()=>t.phase==="error"?"error":t.stopLabel||t.rejected>0?"warn":t.phase==="ready"?"ok":"idle"),s=k(()=>({idle:"bg-surface-alt text-ink-muted",ok:"bg-ok-soft text-ok-ink",warn:"bg-warn-soft text-warn-ink",error:"bg-danger-soft text-danger-ink"})[n.value]);return(o,a)=>(y(),Y(xe,{title:"Sandbox"},{header:O(()=>[m("span",{class:ee(["rounded-full px-2.5 py-0.5 text-xs font-semibold",s.value])},T(e.phase==="executing"?"Executing":e.phase==="ready"?"Isolated · OK":e.phase==="error"?"Failed":"Idle"),3)]),default:O(()=>[e.fromSharedLink?(y(),$("p",G1," This code came from a shared link. It runs in an isolated frame with no access to this page, but it is not code you wrote. ")):se("",!0),e.error?(y(),$("p",Y1,T(e.error),1)):(y(),$(J,{key:2},[e.stopLabel?(y(),$("p",X1,T(e.stopLabel),1)):se("",!0),e.phase==="ready"?(y(),$("p",J1,[I(" Collected "+T(e.stepsCollected.toLocaleString())+" snapshots",1),e.elapsedMs!==null?(y(),$("span",Q1," in "+T((e.elapsedMs/1e3).toFixed(2))+"s",1)):se("",!0),a[0]||(a[0]=I(". ",-1))])):e.phase==="idle"?(y(),$("p",Z1," Your code runs in a sandboxed frame on its own thread. It can draw bars; it cannot reach this page. ")):se("",!0),e.rejected>0?(y(),$("p",ek,T(e.rejected.toLocaleString())+" snapshot"+T(e.rejected===1?"":"s")+" rejected before rendering — "+T(e.firstRejectReason),1)):se("",!0)],64))]),_:1}))}}),nk={class:"flex flex-col gap-4"},sk=Q({__name:"SandboxView",setup(e){const t=E1(),n=Ts();Ee([t.size,t.seed],()=>{t.phase.value!=="executing"&&t.regenerate()}),Ss(()=>{t.fromSharedLink&&t.execute()});const s={...t,canStepForward:k(()=>t.stepsCollected.value>0&&t.canStepForward.value),run:()=>{t.stepsCollected.value>0?t.run():t.execute()}},o=k(()=>{var l;return((l=t.lastRun.value)==null?void 0:l.elapsedMs)??null}),a=k(()=>{var l;return((l=t.lastRun.value)==null?void 0:l.rejected)??0}),r=k(()=>{var l;return((l=t.lastRun.value)==null?void 0:l.firstRejectReason)??null}),i=k(()=>{const l=t.current.value;return l&&Rr(l,null)});return(l,c)=>(y(),Y(Yt,{"wide-setup":""},{stage:O(()=>[A(Xs,{title:"Your algorithm",array:f(t).array.value,comparing:f(t).highlights.comparing,swapping:f(t).highlights.swapping,sorted:f(t).highlights.sorted,"max-value":f(t).maxValue.value},null,8,["array","comparing","swapping","sorted","max-value"])]),transport:O(()=>[A(Xt,{speed:f(t).speed.value,"onUpdate:speed":c[0]||(c[0]=d=>f(t).speed.value=d),player:s,caption:i.value,blocked:f(t).phase.value==="executing"},null,8,["speed","caption","blocked"])]),readout:O(()=>[m("div",nk,[A(tk,{phase:f(t).phase.value,error:f(t).error.value,"stop-label":f(t).stopLabel.value,"steps-collected":f(t).stepsCollected.value,rejected:a.value,"first-reject-reason":r.value,"elapsed-ms":o.value,"from-shared-link":f(t).fromSharedLink},null,8,["phase","error","stop-label","steps-collected","rejected","first-reject-reason","elapsed-ms","from-shared-link"]),A(jo,{comparisons:f(t).stats.comparisons,swaps:f(t).stats.swaps,steps:f(t).stepCount.value,"elapsed-ms":f(t).elapsedMs.value,status:f(t).status.value},null,8,["comparisons","swaps","steps","elapsed-ms","status"])])]),setup:O(()=>[A(O1,{modelValue:f(t).source.value,"onUpdate:modelValue":c[1]||(c[1]=d=>f(t).source.value=d),disabled:f(t).phase.value==="executing"},null,8,["modelValue","disabled"]),A(W1,{size:f(t).size.value,"onUpdate:size":c[2]||(c[2]=d=>f(t).size.value=d),executing:f(t).phase.value==="executing","can-edit":f(t).canEdit.value,seed:f(t).seed.value,onExecute:c[3]||(c[3]=d=>f(t).execute()),onCancel:c[4]||(c[4]=d=>f(t).cancel()),onRandomize:c[5]||(c[5]=d=>f(t).randomizeSeed()),onResetSource:c[6]||(c[6]=d=>f(t).resetSource()),"onUpdate:seed":c[7]||(c[7]=d=>f(t).seed.value=d)},null,8,["size","executing","can-edit","seed"]),f(n)?se("",!0):(y(),Y(z1,{key:0}))]),_:1}))}}),ok=5e3,ak=2e3;function rk(e){let t=e.reduce((s,o)=>s+o,0),n=1;for(const s of e){let o=1;for(let a=1;a<=s;a++)o=o*(t-s+a)/a;if(t-=s,n*=o,!Number.isFinite(n)||n>Number.MAX_SAFE_INTEGER)return 1/0}return Math.round(n)}function ik(e){const t=e.reduce((r,i)=>r+i,0),n=[],s=e.map(()=>0),o=[];function a(){if(o.length===t){n.push([...o]);return}for(let r=0;r<e.length;r++)s[r]>=e[r]||(s[r]+=1,o.push(r),a(),o.pop(),s[r]-=1)}return a(),n}function lk(e,t){const n=[...e],s=e.reduce((a,r)=>a+r,0),o=[];for(let a=0;a<s;a++){const r=[];for(let l=0;l<n.length;l++)for(let c=0;c<n[l];c++)r.push(l);const i=t.pick(r);if(i===void 0)break;n[i]-=1,o.push(i)}return o}function ck(e,t){const n=ui(e),s=t.threshold??ok,o=t.sampleCount??ak,a=rk(n),r=a<s?ik(n):uk(n,t.seed,o),i=a<s?"exhaustive":"sampled",l=r.map(c=>av(e,c));return{mode:i,totalCount:a,checkedCount:l.length,outcomes:l,violatingCount:l.filter(c=>c.violates).length}}function uk(e,t,n){const s=it(t),o=new Set,a=[];for(let r=0;r<n;r++){const i=lk(e,s),l=i.join(",");o.has(l)||(o.add(l),a.push(i))}return a}function dk(){const e=N(Nu),t=N(60),n=N(He()),s=N([]),o=k(()=>ao[e.value]),a=Kn(null);function r(){a.value=ck(o.value,{seed:n.value})}const i=k(()=>{var V;return((V=a.value)==null?void 0:V.outcomes.filter(D=>D.violates))??[]}),l=k(()=>{var V;return((V=a.value)==null?void 0:V.outcomes.filter(D=>!D.violates))??[]}),c=k(()=>{if(!a.value||s.value.length===0)return null;const V=s.value.join(",");return a.value.outcomes.find(D=>D.schedule.join(",")===V)??null}),d=N([]),u=N({}),h=N({}),p=N(null),g=N(!1),b=Pe({executed:0,total:0});function w(){return o.value.createState().threads}function v(){const V=o.value.createState();d.value=V.threads,u.value={...V.shared},h.value={...V.locks},p.value=null,g.value=!1,b.executed=0,b.total=s.value.length}const x=cn({speed:t,createGenerator:()=>s.value.length===0?null:(v(),ad(o.value,s.value)),applyStep:(V,D)=>{d.value=V.threads,u.value=V.sharedMem,h.value=V.lockOwners,p.value=V.lastAction,g.value=V.violated,b.executed=D+1},clearStep:v});function _(V){var L;if(!Tr(o.value,V))return!1;s.value=[...V],x.reset();const D=(L=a.value)==null?void 0:L.outcomes.find(U=>U.schedule.join(",")===V.join(","));return D&&D.violates&&(x.stepForward(),x.seek(D.firstViolationIndex)),!0}function E(V=!1){var L;if(r(),b.total=0,V&&s.value.length>0&&Tr(o.value,s.value)){_(s.value);return}const D=i.value[0]??((L=a.value)==null?void 0:L.outcomes[0]);D?_(D.schedule):(s.value=[],v())}function R(){n.value=He()}const{hydrated:H}=Lt(xv({scenarioKey:e,speed:t,seed:n,schedule:s},()=>o.value));E(H.has("sched")),Ee(e,()=>{s.value=[],E()}),Ee(n,()=>E());const K=k(()=>{const V=a.value;if(!V)return"";const D=V.violatingCount.toLocaleString();if(V.mode==="exhaustive")return`Checked all ${V.checkedCount.toLocaleString()} possible interleavings — ${D} break the invariant.`;const L=Number.isFinite(V.totalCount)?V.totalCount.toLocaleString():"astronomically many";return`Sampled ${V.checkedCount.toLocaleString()} of ${L} possible interleavings — ${D} of those break the invariant.`});return{scenarioKey:e,scenario:o,speed:t,seed:n,schedule:s,search:a,violating:i,clean:l,selected:c,summary:K,threads:d,sharedMem:u,lockOwners:h,lastAction:p,violatedNow:g,stats:b,idleThreads:w,status:x.status,isRunning:x.isRunning,isPaused:x.isPaused,isDone:x.isDone,canEdit:x.canEdit,elapsedMs:x.elapsedMs,stepCount:x.stepCount,cursor:x.cursor,bufferedCount:x.bufferedCount,fullyBuffered:x.fullyBuffered,current:x.current,canStepBack:x.canStepBack,canStepForward:x.canStepForward,analyse:E,selectSchedule:_,randomizeSeed:R,run:x.run,pause:x.pause,reset:x.reset,stepForward:x.stepForward,stepBack:x.stepBack,seek:x.seek,skipToEnd:x.skipToEnd}}const hk={class:"flex flex-col gap-2"},pk={class:"block"},fk={class:"block font-semibold"},mk={class:"block text-[11px] opacity-80"},gk={class:"mt-3 rounded-lg bg-warn-soft px-3 py-2 text-xs text-warn-ink"},bk={class:"mt-4 flex flex-col gap-3"},vk=Q({__name:"ConcurrencyControls",props:$n({canEdit:{type:Boolean},seed:{}},{scenario:{required:!0},scenarioModifiers:{}}),emits:$n(["randomize","update:seed"],["update:scenario"]),setup(e,{emit:t}){const n=ss(e,"scenario"),s=t,o=Object.entries(ao);function a(r){const i=Number(r);Number.isInteger(i)&&s("update:seed",i)}return(r,i)=>(y(),Y(xe,{title:"Scenario"},{default:O(()=>[m("div",hk,[(y(!0),$(J,null,le(f(o),([l,c])=>(y(),Y(ge,{key:l,variant:"selector",class:"text-left",active:n.value===l,disabled:!e.canEdit,onClick:d=>n.value=l},{default:O(()=>[m("span",pk,[m("span",fk,T(c.name),1),m("span",mk,T(c.description),1)])]),_:2},1032,["active","disabled","onClick"]))),128))]),m("p",gk,T(f(ao)[n.value].bug),1),m("div",bk,[A(_t,{label:"Seed",monospace:"","model-value":String(e.seed),disabled:!e.canEdit,"onUpdate:modelValue":a},null,8,["model-value","disabled"]),A(ge,{variant:"quiet",disabled:!e.canEdit,onClick:i[0]||(i[0]=l=>s("randomize"))},{default:O(()=>[...i[1]||(i[1]=[I("New seed",-1)])]),_:1},8,["disabled"]),i[2]||(i[2]=m("p",{class:"text-[11px] text-ink-faint"}," The seed only matters once a scenario is too large to check exhaustively — then it picks which interleavings get sampled. ",-1))])]),_:1}))}}),yk=Q({__name:"ConcurrencyGuide",setup(e){return(t,n)=>(y(),Y(fo,{"remember-as":"concurrency",title:"How to read this",summary:"Same code, different orderings. Some orderings are buggy — this finds which.","start-open":""},{default:O(()=>[...n[0]||(n[0]=[m("p",{class:"mb-3 text-ink-muted"},[I(" Two threads run at the same time, so their instructions can land in many different orders. The code never changes; only the "),m("em",null,"ordering"),I(" does. Most concurrency bugs are orderings that happen to be rare — which is exactly why they survive testing and surface in production. This page enumerates the orderings instead of waiting to get unlucky. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Reading an interleaving ",-1),m("p",{class:"mb-3 text-ink-muted"},[I(" Each chip is one complete ordering, written as letters: "),m("code",{class:"font-mono text-xs"},"A"),I(" means T0 takes its next step, "),m("code",{class:"font-mono text-xs"},"B"),I(" means T1 does. So "),m("code",{class:"font-mono text-xs"},"ABABAB"),I(" is strict alternation, and "),m("code",{class:"font-mono text-xs"},"AAABBB"),I(" is T0 finishing completely before T1 starts. "),m("span",{class:"font-semibold text-danger"},"Chips that break the invariant are marked"),I("; click any chip to load it, and playback jumps straight to the step where it first goes wrong. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," The two scenarios ",-1),m("ul",{class:"mb-4 space-y-2 text-ink-muted"},[m("li",null,[m("b",null,"Racy counter."),I(),m("code",{class:"font-mono text-xs"},"counter = counter + 1"),I(" is three machine steps, not one: read, add, write. If both threads read before either writes, they both compute the same value and one increment vanishes. Only the two orderings where one thread finishes first are safe. ")]),m("li",null,[m("b",null,"Mutex violation."),I(" Checking whether a lock is free and taking it are separate steps, so both threads can see it free and both walk in. Watch for two lanes showing "),m("em",null,"in critical section"),I(" at once — and note the state looks perfectly fine again by the last step, which is why this bug is so hard to catch after the fact. ")])],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," “Checked all” vs “sampled” ",-1),m("p",{class:"mb-2 text-ink-muted"},[I(" The number of orderings explodes as threads and instructions grow — two threads of three steps is 20, but five threads of four is over 300 billion. When the total is small enough, every single ordering is executed and checked, and the panel says "),m("b",null,"checked all N"),I(". When it is not, orderings are sampled instead and the panel says so. Both scenarios here are small enough to check exhaustively, so nothing is being missed. ")],-1),m("p",{class:"text-ink-faint"}," The seed only matters in sampled mode, where it decides which orderings get drawn. Sharing the URL reproduces the exact interleaving you are looking at. ",-1)])]),_:1}))}}),wk={class:"mb-3 text-xs text-ink-muted"},xk={class:"-m-1 flex max-h-52 flex-wrap gap-1.5 overflow-y-auto p-1",role:"listbox"},kk=["aria-selected","title","onClick"],$k={key:0,class:"nums mt-2 text-xs text-ink-faint"},Sk=Q({__name:"ScheduleList",props:{outcomes:{},selected:{},summary:{},limit:{default:240}},emits:["select"],setup(e,{emit:t}){const n=e,s=t,o=k(()=>n.selected.join(",")),a=k(()=>[...n.outcomes].sort((c,d)=>Number(d.violates)-Number(c.violates))),r=k(()=>a.value.slice(0,n.limit)),i=k(()=>Math.max(0,a.value.length-r.value.length));function l(c){return c.map(d=>String.fromCharCode(65+d)).join("")}return(c,d)=>(y(),Y(xe,{title:"Interleavings"},{default:O(()=>[m("p",wk,T(e.summary),1),m("div",xk,[(y(!0),$(J,null,le(r.value,u=>(y(),$("button",{key:u.schedule.join(","),type:"button",role:"option","aria-selected":u.schedule.join(",")===o.value,title:u.violates?"Breaks the invariant":"Invariant holds throughout",class:ee(["rounded-lg border px-2 py-1 font-mono text-[11px] font-semibold transition-colors",[u.violates?"border-danger/40 bg-danger-soft text-danger hover:border-danger":"border-line text-ink-muted hover:border-accent",u.schedule.join(",")===o.value?"outline outline-2 outline-offset-1 outline-accent":""]]),onClick:h=>s("select",u.schedule)},T(l(u.schedule)),11,kk))),128))]),i.value>0?(y(),$("p",$k," + "+T(i.value.toLocaleString())+" more not shown. ",1)):se("",!0),d[0]||(d[0]=m("p",{class:"mt-3 text-[11px] text-ink-faint"}," Each letter is a thread taking one step. A = T0, B = T1. ",-1))]),_:1}))}}),_k={class:"mb-4 text-xs text-ink-faint"},Ek={class:"flex flex-col gap-3"},Ck={class:"flex items-center gap-2"},Ak={class:"font-mono text-xs font-bold text-ink-muted"},Tk={class:"flex gap-1.5 overflow-x-auto pb-1"},Ok={class:"mt-4 border-t border-line pt-3"},Mk={class:"flex flex-wrap gap-2"},Ik={key:0,class:"mt-3 font-mono text-xs text-ink-faint"},jk=Q({__name:"ThreadLanes",props:{scenario:{},threads:{},sharedMem:{},lockOwners:{},lastAction:{},violated:{type:Boolean}},setup(e){const t=e,n=k(()=>t.scenario.threads.map((i,l)=>{var d;const c=t.threads[l];return{name:i.name,instructions:i.instructions,pc:(c==null?void 0:c.pc)??0,status:(c==null?void 0:c.status)??"ready",locals:(c==null?void 0:c.locals)??{},activeIndex:((d=t.lastAction)==null?void 0:d.threadId)===l&&c?c.pc-1:-1}})),s=k(()=>Object.entries(t.sharedMem)),o=k(()=>Object.entries(t.lockOwners));function a(i,l){const c=n.value[i];return l===c.activeIndex?c.status==="critical"?`${Ye.blocked} ${wt.blocked} ${Ln.blocked}`:`${Ye.active} ${wt.active} ${Ln.active}`:l<c.pc?`${Ye.settled} ${wt.settled} ${Ln.settled}`:`${Ye.idle} ${Ln.idle}`}const r={ready:"bg-surface-alt text-ink-muted",critical:"bg-danger-soft text-danger-ink",done:"bg-ok-soft text-ok-ink"};return(i,l)=>(y(),Y(xe,{title:"Threads"},{header:O(()=>[m("span",{class:ee(["rounded-full px-2.5 py-0.5 text-xs font-semibold",e.violated?"bg-danger-soft text-danger-ink":"bg-ok-soft text-ok-ink"])},T(e.violated?"✕ invariant broken":"✓ invariant holds"),3)]),default:O(()=>[m("p",_k,T(e.scenario.invariant.label),1),m("div",Ek,[(y(!0),$(J,null,le(n.value,(c,d)=>(y(),$("div",{key:c.name,class:"flex flex-col gap-1.5"},[m("div",Ck,[m("span",Ak,T(c.name),1),m("span",{class:ee(["rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",r[c.status]])},T(c.status==="critical"?"in critical section":c.status),3),(y(!0),$(J,null,le(c.locals,(u,h)=>(y(),$("span",{key:h,class:"font-mono text-[11px] text-ink-faint"},T(h)+"="+T(u),1))),128))]),m("div",Tk,[(y(!0),$(J,null,le(c.instructions,(u,h)=>(y(),$("span",{key:h,class:ee(["whitespace-nowrap rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition-colors",a(d,h)])},T(u.label),3))),128))])]))),128))]),m("div",Ok,[m("div",Mk,[(y(!0),$(J,null,le(s.value,([c,d])=>(y(),$("span",{key:c,class:"rounded-lg bg-surface-alt px-2.5 py-1.5 font-mono text-xs text-ink-muted"},T(c)+": "+T(d),1))),128)),(y(!0),$(J,null,le(o.value,([c,d])=>(y(),$("span",{key:c,class:ee(["rounded-lg px-2.5 py-1.5 font-mono text-xs",d===null?"bg-surface-alt text-ink-muted":"bg-warn-soft text-warn-ink"])}," lock "+T(c)+": "+T(d===null?"free":`held by T${d}`),3))),128))]),e.lastAction?(y(),$("p",Ik," T"+T(e.lastAction.threadId)+" ran “"+T(e.lastAction.instruction)+"” ",1)):se("",!0)])]),_:1}))}}),Rk={class:"mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4"},Dk={class:"text-sm text-ink-muted"},Lk=Q({__name:"ConcurrencyView",setup(e){const t=dk(),n=Ts(),s=k(()=>t.selected.value),o=k(()=>{const c=s.value;return c?c.violates?`This ordering breaks the invariant, first at step ${c.firstViolationIndex+1}.`:"This ordering is safe — the invariant holds at every step.":"No interleaving selected."}),a=k(()=>{var c;return(c=s.value)!=null&&c.violates?"error":"running"}),r=k(()=>{var c;return(c=s.value)!=null&&c.violates?"Buggy ordering":"Safe ordering"}),i=k(()=>{var c,d,u;return[{label:"Step",value:`${t.stats.executed} / ${t.stats.total}`},{label:"Broken",value:(((c=t.search.value)==null?void 0:c.violatingCount)??0).toLocaleString()},{label:"Checked",value:(((d=t.search.value)==null?void 0:d.checkedCount)??0).toLocaleString()},{label:"Coverage",value:((u=t.search.value)==null?void 0:u.mode)==="exhaustive"?"all":"sampled"}]}),l=k(()=>{const c=t.current.value;return c&&vw(c)});return(c,d)=>(y(),Y(Yt,null,{stage:O(()=>[A(jk,{scenario:f(t).scenario.value,threads:f(t).threads.value,"shared-mem":f(t).sharedMem.value,"lock-owners":f(t).lockOwners.value,"last-action":f(t).lastAction.value,violated:f(t).violatedNow.value},null,8,["scenario","threads","shared-mem","lock-owners","last-action","violated"])]),transport:O(()=>[A(Xt,{speed:f(t).speed.value,"onUpdate:speed":d[0]||(d[0]=u=>f(t).speed.value=u),player:f(t),caption:l.value,blocked:f(t).schedule.value.length===0},null,8,["speed","player","caption","blocked"])]),readout:O(()=>[A(xe,{title:"Search"},{header:O(()=>[A(Mn,{status:a.value,label:r.value},null,8,["status","label"])]),default:O(()=>[m("div",Rk,[(y(!0),$(J,null,le(i.value,u=>(y(),Y(zt,{key:u.label,label:u.label,value:u.value},null,8,["label","value"]))),128))]),m("p",Dk,T(o.value),1)]),_:1})]),setup:O(()=>[A(vk,{scenario:f(t).scenarioKey.value,"onUpdate:scenario":d[1]||(d[1]=u=>f(t).scenarioKey.value=u),"can-edit":f(t).canEdit.value,seed:f(t).seed.value,onRandomize:d[2]||(d[2]=u=>f(t).randomizeSeed()),"onUpdate:seed":d[3]||(d[3]=u=>f(t).seed.value=u)},null,8,["scenario","can-edit","seed"]),f(n)?se("",!0):(y(),Y(yk,{key:0}))]),details:O(()=>{var u;return[A(Sk,{outcomes:((u=f(t).search.value)==null?void 0:u.outcomes)??[],selected:f(t).schedule.value,summary:f(t).summary.value,onSelect:d[4]||(d[4]=h=>f(t).selectSchedule(h))},null,8,["outcomes","selected","summary"])]}),_:1}))}}),Nk={key:0,class:"text-sm text-ink-muted"},Pk={key:1,class:"space-y-3"},Fk={key:0,class:"text-sm text-ink-muted"},Bk={key:1,class:"break-words rounded-xl bg-surface-alt p-3 font-mono text-sm text-ink sm:text-base"},Vk={key:2,class:"space-y-1.5 text-sm"},Hk={class:"text-ink-muted"},fi=Q({__name:"AvStepInspector",props:{title:{default:"Why this step"},headline:{default:null},formula:{default:null},rows:{default:()=>[]},empty:{default:"Run a step to see how it was computed."}},setup(e){const t=e,n={neutral:"text-ink",good:"text-ok-ink",warn:"text-warn-ink",bad:"text-danger-ink"};function s(a){return n[a??"neutral"]}const o=k(()=>!t.headline&&!t.formula&&t.rows.length===0);return(a,r)=>(y(),Y(xe,{title:e.title},{default:O(()=>[o.value?(y(),$("p",Nk,T(e.empty),1)):(y(),$("div",Pk,[e.headline?(y(),$("p",Fk,T(e.headline),1)):se("",!0),e.formula?(y(),$("div",Bk,T(e.formula),1)):se("",!0),e.rows.length?(y(),$("dl",Vk,[(y(!0),$(J,null,le(e.rows,i=>(y(),$("div",{key:i.label,class:"flex items-center justify-between gap-3"},[m("dt",Hk,T(i.label),1),m("dd",{class:ee(["break-words text-right font-mono",s(i.tone)])},T(i.value),3)]))),128))])):se("",!0)]))]),_:1},8,["title"]))}}),zk=Q({__name:"DpGuide",setup(e){return(t,n)=>(y(),Y(fo,{"remember-as":"dp",title:"How to read this",summary:"Every cell is a smaller version of the same question, answered once and reused.","start-open":""},{default:O(()=>[...n[0]||(n[0]=[m("p",{class:"mb-3 text-ink-muted"},[I(" A dynamic programming table is a list of subproblems with their answers written down. Each cell asks a smaller version of the same question — "),m("em",null,"what is the best I can do with the first 3 items and a capacity of 5?"),I(" — and the recurrence at the top of the table says how to answer it using cells that are already filled in. Nothing is ever computed twice, which is the entire trick: the naive recursion asks the same subproblem over and over, and the table simply refuses to. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Reading the arrows ",-1),m("p",{class:"mb-3 text-ink-muted"},[I(" The "),m("span",{class:"font-semibold text-tone-active-ink"},"cell being computed right now"),I(" is highlighted. The "),m("span",{class:"font-semibold text-tone-trace-ink"},"cells its recurrence read"),I(" are highlighted too, and an arrow runs from each of them into it. Where the recurrence has to "),m("em",null,"choose"),I(" — take the item or skip it, insert or delete or substitute — the "),m("span",{class:"font-semibold text-tone-active-ink"},"chosen branch"),I(" is drawn thicker, and the others stay thin. That thicker arrow is the decision the traceback will later follow back. ")],-1),m("p",{class:"mb-3 text-ink-muted"},[I(" Hover any cell — filled or not, at any point in the run — to see the arrows for "),m("em",null,"that"),I(" cell instead, drawn dashed. They come from the same function the animation uses, so what you see on hover is exactly what the algorithm would read. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," The traceback ",-1),m("p",{class:"mb-3 text-ink-muted"},[I(" Filling the table answers the question with a "),m("em",null,"number"),I(": the length of the longest common subsequence, the cost of the cheapest parenthesisation. It does not, by itself, tell you "),m("em",null,"which"),I(" subsequence or "),m("em",null,"which"),I(" parenthesisation. The "),m("span",{class:"font-semibold text-tone-trace-ink"},"traceback path"),I(" is the second pass that recovers it, walking backwards from the answer cell and, at each step, asking which branch won there. That is why the traceback lights up a thin path through a large table — most of the cells were needed to be sure, but only a few are part of the answer. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Cells versus calls ",-1),m("p",{class:"text-ink-faint"},[I(" The stats panel counts both: the cells this table costs, and the calls the naive recursion would have made on the same input. Fibonacci at n = 40 is 41 cells against 331 million calls. The call counts are exact, not estimated — and where one grows past what a JavaScript number can hold exactly, it is shown as a lower bound ("),m("code",{class:"font-mono text-xs"},"> 9.0e15"),I(") rather than as a wrong-looking round number. ")],-1)])]),_:1}))}}),Uk={class:"space-y-4"},qk={class:"text-xs text-ink-faint"},Kk={key:0,class:"mt-3 text-xs text-danger"},Wk={key:1,class:"mt-3 text-xs text-ink-faint"},Gk={class:"mt-4"},Yk=Q({__name:"DpInputPanel",props:{algoKey:{},input:{},canEdit:{type:Boolean}},emits:["update:input","shuffle"],setup(e,{emit:t}){const n=e,s=t,o=Pe({n:12,coins:"",amount:11,values:"",weights:"",itemValues:"",capacity:9,a:"",b:"",dims:""});let a="";const r=k(()=>an[n.algoKey]),i=k(()=>xu(r.value,n.input)),l=k(()=>r.value.kind),c=k(()=>{const v=i.value.axes.colTitle||"size";return v.charAt(0).toUpperCase()+v.slice(1)}),d=k(()=>{const{rows:v,cols:x}=i.value.dims;return{rows:v,cols:x,cells:v*x}});function u(){const v=qn(o.weights,{min:1,max:99,maxLength:30});if(v.error)return{items:null,error:v.error};const _=o.itemValues.trim()===""?{values:v.values.map(()=>0),error:null}:qn(o.itemValues,{min:0,max:999,maxLength:30});return _.error?{items:null,error:_.error}:_.values.length!==v.values.length?{items:null,error:`Give one value per weight — ${v.values.length} weights, ${_.values.length} values.`}:{items:v.values.map((E,R)=>({weight:E,value:_.values[R]})),error:null}}const h=k(()=>{switch(l.value){case"scalar":return{input:{kind:"scalar",n:o.n},error:null};case"coins":{const v=qn(o.coins,{min:1,max:99,maxLength:8});return v.error?{input:null,error:v.error}:{input:{kind:"coins",coins:v.values,amount:o.amount},error:null}}case"sequence":{const v=qn(o.values,{min:1,max:99,maxLength:40});return v.error?{input:null,error:v.error}:{input:{kind:"sequence",values:v.values},error:null}}case"items":{const{items:v,error:x}=u();return v===null?{input:null,error:x}:{input:{kind:"items",items:v,capacity:o.capacity},error:null}}case"strings2":return{input:{kind:"strings2",a:o.a,b:o.b},error:null};case"chain":{const v=qn(o.dims,{min:1,max:999,maxLength:31});return v.error?{input:null,error:v.error}:{input:{kind:"chain",dims:v.values},error:null}}}return{input:null,error:null}}),p=k(()=>h.value.error!==null?h.value.error:h.value.input===null?null:Ko(r.value,h.value.input));function g(){const v=h.value.input;v!==null&&Ko(r.value,v)===null&&(a=Ys(v),s("update:input",v))}function b(v,x){o[v]=x,g()}function w(v){switch(v.kind){case"scalar":o.n=v.n;break;case"coins":o.coins=v.coins.join(", "),o.amount=v.amount;break;case"sequence":o.values=v.values.join(", ");break;case"items":o.weights=v.items.map(x=>x.weight).join(", "),o.itemValues=v.items.map(x=>x.value).join(", "),o.capacity=v.capacity;break;case"strings2":o.a=v.a,o.b=v.b;break;case"chain":o.dims=v.dims.join(", ");break}a=Ys(v)}return Ee(()=>n.input,v=>{Ys(v)!==a&&w(v)},{immediate:!0,deep:!0}),(v,x)=>(y(),Y(xe,{title:"Input"},{default:O(()=>[m("div",Uk,[l.value==="scalar"?(y(),Y(Rt,{key:0,label:"n","model-value":o.n,min:0,max:40,disabled:!e.canEdit,"onUpdate:modelValue":x[0]||(x[0]=_=>b("n",_))},null,8,["model-value","disabled"])):l.value==="coins"?(y(),$(J,{key:1},[A(_t,{label:"Coin values",placeholder:"1, 3, 4",monospace:"","model-value":o.coins,disabled:!e.canEdit,"onUpdate:modelValue":x[1]||(x[1]=_=>b("coins",_))},null,8,["model-value","disabled"]),A(Rt,{label:c.value,"model-value":o.amount,min:0,max:60,disabled:!e.canEdit,"onUpdate:modelValue":x[2]||(x[2]=_=>b("amount",_))},null,8,["label","model-value","disabled"])],64)):l.value==="sequence"?(y(),Y(_t,{key:2,label:"Sequence",placeholder:"3, 10, 2, 1, 20",monospace:"","model-value":o.values,disabled:!e.canEdit,"onUpdate:modelValue":x[3]||(x[3]=_=>b("values",_))},null,8,["model-value","disabled"])):l.value==="items"?(y(),$(J,{key:3},[A(_t,{label:"Item weights",placeholder:"2, 3, 4, 5",monospace:"","model-value":o.weights,disabled:!e.canEdit,"onUpdate:modelValue":x[4]||(x[4]=_=>b("weights",_))},null,8,["model-value","disabled"]),A(_t,{label:"Item values (blank = all zero)",placeholder:"3, 4, 5, 8",monospace:"","model-value":o.itemValues,disabled:!e.canEdit,"onUpdate:modelValue":x[5]||(x[5]=_=>b("itemValues",_))},null,8,["model-value","disabled"]),A(Rt,{label:c.value,"model-value":o.capacity,min:0,max:60,disabled:!e.canEdit,"onUpdate:modelValue":x[6]||(x[6]=_=>b("capacity",_))},null,8,["label","model-value","disabled"])],64)):l.value==="strings2"?(y(),$(J,{key:4},[A(_t,{label:"String a (rows)",placeholder:"kitten",monospace:"","model-value":o.a,disabled:!e.canEdit,"onUpdate:modelValue":x[7]||(x[7]=_=>b("a",_))},null,8,["model-value","disabled"]),A(_t,{label:"String b (columns)",placeholder:"sitting",monospace:"","model-value":o.b,disabled:!e.canEdit,"onUpdate:modelValue":x[8]||(x[8]=_=>b("b",_))},null,8,["model-value","disabled"])],64)):(y(),$(J,{key:5},[A(_t,{label:"Matrix dimensions",placeholder:"40, 20, 30, 10, 30",monospace:"","model-value":o.dims,disabled:!e.canEdit,"onUpdate:modelValue":x[9]||(x[9]=_=>b("dims",_))},null,8,["model-value","disabled"]),m("p",qk,T(d.value.rows)+" matrices — dimension i and i + 1 are the shape of matrix i. ",1)],64))]),p.value?(y(),$("p",Kk,T(p.value),1)):(y(),$("p",Wk," Table: "+T(d.value.rows)+" × "+T(d.value.cols)+" = "+T(d.value.cells.toLocaleString())+" cells (limit "+T(f(gr).toLocaleString())+"). ",1)),m("div",Gk,[A(ge,{variant:"quiet",class:"w-full",disabled:!e.canEdit,onClick:x[10]||(x[10]=_=>s("shuffle"))},{default:O(()=>[...x[11]||(x[11]=[I(" Shuffle input ",-1)])]),_:1},8,["disabled"])])]),_:1}))}}),mi=Q({__name:"AvStatGrid",props:{cells:{},columns:{default:4}},setup(e){const t={2:"grid grid-cols-2 gap-2",3:"grid grid-cols-2 gap-2 sm:grid-cols-3",4:"grid grid-cols-2 gap-2 sm:grid-cols-4"};return(n,s)=>(y(),$("div",{class:ee(t[e.columns])},[(y(!0),$(J,null,le(e.cells,o=>(y(),Y(zt,{key:o.label,label:o.label,value:o.value},null,8,["label","value"]))),128))],2))}}),Xk={key:0,class:"mb-3 break-words rounded-xl bg-ok-soft p-3 text-center text-sm font-semibold text-ok-ink"},Jk={key:1,class:"mb-3 rounded-xl bg-warn-soft p-3 text-center text-xs font-semibold text-warn-ink"},Qk=Q({__name:"DpStats",props:{cellsFilled:{},fillable:{},rows:{},cols:{},naiveCalls:{},speedup:{},steps:{},elapsedMs:{},status:{},result:{},truncated:{type:Boolean}},setup(e){const t=e,n=k(()=>t.speedup<=0?"—":`${$u(t.naiveCalls)?"> ":""}${gl(Math.round(t.speedup))}×`),s=k(()=>[{label:"Cells filled",value:`${t.cellsFilled.toLocaleString()} / ${t.fillable.toLocaleString()}`},{label:"Naive calls",value:gl(t.naiveCalls)},{label:"Cheaper by",value:n.value},{label:"Table",value:`${t.rows} × ${t.cols}`},{label:"Steps",value:t.steps.toLocaleString()},{label:"Elapsed",value:`${(t.elapsedMs/1e3).toFixed(2)}s`}]);return(o,a)=>(y(),Y(xe,{title:"Stats"},{header:O(()=>[A(Mn,{status:e.status},null,8,["status"])]),default:O(()=>[e.result?(y(),$("div",Xk,T(e.result),1)):se("",!0),e.truncated?(y(),$("div",Jk," The step cap stopped this run early — the counts below are partial. ")):se("",!0),A(mi,{cells:s.value,columns:3},null,8,["cells"])]),_:1}))}}),Zk=34,e0=4,t0=40,n0=6;function Yl(e,t,n,s=0){const o=n.x-e.x,a=n.y-e.y,r=Math.hypot(o,a);if(r===0)return{x:e.x,y:e.y};const i=o/r,l=a/r,c=i===0?1/0:t.w/Math.abs(i),d=l===0?1/0:t.h/Math.abs(l),u=Math.min(c,d)+s;return{x:e.x+i*u,y:e.y+l*u}}function s0(e){const t=Math.max(0,e.rows),n=Math.max(0,e.cols),s=e.cell??Zk,o=e.gap??e0,a=e.header??t0,r=e.pad??n0,i=e.rowHeader??a,l=s+o,c=r+i,d=r+a,u=n===0?c+r:c+n*l-o+r,h=t===0?d+r:d+t*l-o+r,p={w:s/2,h:s/2},g=(w,v)=>({x:c+v*l,y:d+w*l,w:s,h:s}),b=(w,v)=>({x:c+v*l+s/2,y:d+w*l+s/2});return{rows:t,cols:n,cell:s,gap:o,header:a,pad:r,width:u,height:h,viewBox:`0 0 ${u} ${h}`,cellRect:g,center:b,rowHeaderRect:w=>({x:r,y:d+w*l,w:i,h:s}),colHeaderRect:w=>({x:c+w*l,y:r,w:s,h:a}),arrow:(w,v)=>{if(w.row===v.row&&w.col===v.col)return null;const x=b(w.row,w.col),_=b(v.row,v.col),E=Yl(x,p,_,1),R=Yl(_,p,x,3);return{x1:E.x,y1:E.y,x2:R.x,y2:R.y}}}}const o0={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},a0={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},r0={key:0,class:"rounded-lg bg-surface-alt px-2 py-1 font-mono text-xs text-accent"},i0=["width","height","viewBox"],l0=["x","y"],c0=["x","y"],u0=["x","y"],d0=["x","y"],h0=["aria-label","data-cell","data-tone","onPointerenter"],p0=["x","y","width","height"],f0=["x","y","font-size"],m0={class:"pointer-events-none"},g0=["x1","y1","x2","y2"],b0=["x1","y1","x2","y2","stroke-width","marker-end"],Xl=12,v0=Q({__name:"DpTable",props:{table:{},axes:{},recurrence:{default:""},cursor:{default:null},deps:{default:()=>[]},chosen:{default:null},path:{default:()=>[]},hoverCell:{default:null},hoverDeps:{default:()=>[]},title:{default:"Table"}},emits:["hover-cell"],setup(e,{emit:t}){const n=e,s=t,o={empty:"fill-tone-idle-soft",filled:"fill-tone-settled-soft",path:"fill-tone-trace-soft",dep:"fill-tone-trace-soft",focus:"fill-tone-probe-soft/60",filling:"fill-tone-active-soft"},a=An([{tone:"idle",label:"Not computed"},{tone:"settled",label:"Computed"},{tone:"active",label:"Filling now"},{tone:"trace",label:"Read by this cell"},{tone:"trace",label:"Traceback"}]);function r(D){return`${D.row},${D.col}`}const i=k(()=>n.table.length),l=k(()=>{var D;return((D=n.table[0])==null?void 0:D.length)??0}),c=k(()=>{const D=Math.max(0,...n.axes.rowHeaders.map(L=>L.length));return Math.max(40,Math.min(D,Xl)*6+12)}),d=k(()=>s0({rows:i.value,cols:l.value,rowHeader:c.value})),u=k(()=>new Set(n.deps.map(r))),h=k(()=>new Set(n.hoverDeps.map(r))),p=k(()=>new Set(n.path.map(r)));function g(D,L){const U=`${D},${L}`;return n.cursor&&n.cursor.row===D&&n.cursor.col===L?"filling":n.hoverCell&&n.hoverCell.row===D&&n.hoverCell.col===L?"focus":u.value.has(U)||h.value.has(U)?"dep":p.value.has(U)?"path":n.table[D][L]===null?"empty":"filled"}function b(D){return Math.round(Math.min(13,50/Math.max(1,D.length))*2)/2}function w(D,L=7){return D.length>L?`${D.slice(0,L-1)}…`:D}const v={empty:"",filled:"",filling:", being computed now",focus:"",dep:", read by the current cell",path:", on the traceback path"},x=k(()=>{const D=[];for(let L=0;L<i.value;L++)for(let U=0;U<l.value;U++){const ke=n.table[L][U],G=ts(ke),re=g(L,U),j=n.axes.rowHeaders[L]??String(L),Z=n.axes.colHeaders[U]??String(U);D.push({key:`${L},${U}`,row:L,col:U,rect:d.value.cellRect(L,U),text:G,fontSize:b(G),tone:re,label:ke===null?`${j} by ${Z}: not computed yet`:`${j} by ${Z}: ${G}${v[re]}`})}return D}),_=k(()=>Array.from({length:l.value},(D,L)=>{const U=n.axes.colHeaders[L]??String(L),ke=d.value.colHeaderRect(L);return{key:L,x:ke.x+d.value.cell/2,y:ke.y+ke.h-8,text:w(U),full:U}})),E=k(()=>Array.from({length:i.value},(D,L)=>{const U=n.axes.rowHeaders[L]??String(L),ke=d.value.rowHeaderRect(L);return{key:L,x:ke.x+ke.w-6,y:ke.y+ke.h/2,text:w(U,Xl),full:U}}));function R(D,L,U){if(D===null)return[];const ke=new Set,G=[];for(const re of L){const j=r(re);if(ke.has(j))continue;ke.add(j);const Z=d.value.arrow(re,D);Z!==null&&G.push({key:j,...Z,chosen:U!==null&&U.row===re.row&&U.col===re.col,label:re.label})}return G.sort((re,j)=>Number(re.chosen)-Number(j.chosen))}const H=k(()=>R(n.cursor,n.deps,n.chosen)),K=k(()=>{const D=n.hoverCell;return D===null?[]:n.cursor&&n.cursor.row===D.row&&n.cursor.col===D.col?[]:R(D,n.hoverDeps,null)});function V(D,L){s("hover-cell",{row:D,col:L})}return(D,L)=>(y(),Y(xe,null,{default:O(()=>[m("div",o0,[m("h2",a0,T(e.title),1),e.recurrence?(y(),$("code",r0,T(e.recurrence),1)):se("",!0),A(Bn,{items:f(a)},null,8,["items"])]),m("div",{class:"max-h-[max(18rem,50vh)] overflow-auto rounded-xl bg-surface-alt p-3",onPointerleave:L[0]||(L[0]=U=>s("hover-cell",null))},[(y(),$("svg",{width:d.value.width,height:d.value.height,viewBox:d.value.viewBox,class:"mx-auto block select-none"},[L[1]||(L[1]=m("defs",null,[m("marker",{id:"dp-arrowhead",viewBox:"0 0 8 8",refX:"7",refY:"4",markerWidth:"5",markerHeight:"5",orient:"auto-start-reverse"},[m("path",{d:"M0 0 L8 4 L0 8 z",class:"fill-ink-muted"})]),m("marker",{id:"dp-arrowhead-chosen",viewBox:"0 0 8 8",refX:"7",refY:"4",markerWidth:"5",markerHeight:"5",orient:"auto-start-reverse"},[m("path",{d:"M0 0 L8 4 L0 8 z",class:"fill-tone-active"})])],-1)),(y(!0),$(J,null,le(_.value,U=>(y(),$("text",{key:`col-${U.key}`,x:U.x,y:U.y,"text-anchor":"middle","dominant-baseline":"central",class:"fill-ink-muted text-[10px] font-semibold"},[m("title",null,T(U.full),1),I(" "+T(U.text),1)],8,l0))),128)),(y(!0),$(J,null,le(E.value,U=>(y(),$("text",{key:`row-${U.key}`,x:U.x,y:U.y,"text-anchor":"end","dominant-baseline":"central",class:"fill-ink-muted text-[10px] font-semibold"},[m("title",null,T(U.full),1),I(" "+T(U.text),1)],8,c0))),128)),e.axes.colTitle?(y(),$("text",{key:0,x:d.value.pad+4,y:d.value.pad+d.value.header/2-6,class:"fill-ink-faint text-[9px] font-semibold uppercase tracking-wide"},T(e.axes.colTitle)+" → ",9,u0)):se("",!0),e.axes.rowTitle?(y(),$("text",{key:1,x:d.value.pad+4,y:d.value.pad+d.value.header/2+8,class:"fill-ink-faint text-[9px] font-semibold uppercase tracking-wide"},T(e.axes.rowTitle)+" ↓ ",9,d0)):se("",!0),(y(!0),$(J,null,le(x.value,U=>(y(),$("g",{key:U.key,role:"img","aria-label":U.label,"data-cell":U.key,"data-tone":U.tone,onPointerenter:ke=>V(U.row,U.col)},[m("title",null,T(U.label),1),m("rect",{x:U.rect.x,y:U.rect.y,width:U.rect.w,height:U.rect.h,rx:"4",class:ee(["transition-colors duration-150 ease-out",o[U.tone]])},null,10,p0),m("text",{x:U.rect.x+U.rect.w/2,y:U.rect.y+U.rect.h/2,"font-size":U.fontSize,"text-anchor":"middle","dominant-baseline":"central",class:ee(["pointer-events-none font-semibold",U.tone==="empty"?"fill-ink-faint":"fill-ink"])},T(U.text),11,f0)],40,h0))),128)),m("g",m0,[(y(!0),$(J,null,le(K.value,U=>(y(),$("line",{key:`hover-${U.key}`,x1:U.x1,y1:U.y1,x2:U.x2,y2:U.y2,"stroke-width":"1.5","stroke-dasharray":"3 3","marker-end":"url(#dp-arrowhead)",class:"stroke-ink-muted"},null,8,g0))),128)),(y(!0),$(J,null,le(H.value,U=>(y(),$("line",{key:U.key,x1:U.x1,y1:U.y1,x2:U.x2,y2:U.y2,"stroke-width":U.chosen?2.5:1.5,"marker-end":U.chosen?"url(#dp-arrowhead-chosen)":"url(#dp-arrowhead)",class:ee(U.chosen?"stroke-tone-active":"stroke-ink-muted")},[m("title",null,T(U.label),1)],10,b0))),128))])],8,i0))],32),L[2]||(L[2]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Hover any cell to see which cells its value was read from. ",-1))]),_:1}))}}),y0=Q({__name:"DpView",setup(e){const t=Ob(),n=Ts();function s(l){return t.dims.value.rows===1?`dp[${l.col}]`:`dp[${l.row}][${l.col}]`}function o(l){const c=t.view.chosen;return c!==null&&c.row===l.row&&c.col===l.col}const a=k(()=>t.view.deps.map(l=>({label:l.label,value:`${s(l)} = ${ts(l.value)}`,tone:o(l)?"good":"neutral"}))),r=k(()=>t.current.value===null?null:t.view.cursor!==null?`Computing ${s(t.view.cursor)}`:t.view.result!==null?"Finished — the answer is decoded from the table":t.view.path.length>0?"Tracing back through the branches that won":null),i=k(()=>{const l=t.current.value;return l&&bw(l)});return(l,c)=>(y(),Y(Yt,null,{stage:O(()=>[A(v0,{table:f(t).table.value,axes:f(t).axes.value,recurrence:f(t).recurrence.value,cursor:f(t).view.cursor,deps:f(t).view.deps,chosen:f(t).view.chosen,path:f(t).view.path,"hover-cell":f(t).hoverCell.value,"hover-deps":f(t).hoverDeps.value,onHoverCell:c[0]||(c[0]=d=>f(t).setHoverCell(d))},null,8,["table","axes","recurrence","cursor","deps","chosen","path","hover-cell","hover-deps"])]),transport:O(()=>[A(Xt,{speed:f(t).speed.value,"onUpdate:speed":c[1]||(c[1]=d=>f(t).speed.value=d),player:f(t),caption:i.value,blocked:!f(t).canRun.value},null,8,["speed","player","caption","blocked"])]),readout:O(()=>[A(Qk,{"cells-filled":f(t).stats.value.cellsFilled,fillable:f(t).stats.value.fillable,rows:f(t).stats.value.rows,cols:f(t).stats.value.cols,"naive-calls":f(t).stats.value.naiveCalls,speedup:f(t).stats.value.speedup,steps:f(t).stepCount.value,"elapsed-ms":f(t).elapsedMs.value,status:f(t).status.value,result:f(t).view.result,truncated:f(t).truncated.value},null,8,["cells-filled","fillable","rows","cols","naive-calls","speedup","steps","elapsed-ms","status","result","truncated"])]),setup:O(()=>[A(Nn,{modelValue:f(t).algoKey.value,"onUpdate:modelValue":c[2]||(c[2]=d=>f(t).algoKey.value=d),algorithms:f(an),columns:2,disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(Yk,{"algo-key":f(t).algoKey.value,input:f(t).input.value,"can-edit":f(t).canEdit.value,"onUpdate:input":c[3]||(c[3]=d=>f(t).setInput(d)),onShuffle:c[4]||(c[4]=d=>f(t).randomizeSeed())},null,8,["algo-key","input","can-edit"]),f(n)?se("",!0):(y(),Y(zk,{key:0}))]),details:O(()=>[A(fi,{headline:r.value,formula:f(t).view.explain,rows:a.value,empty:"Run a step to see how a cell was computed."},null,8,["headline","formula","rows"]),A(Sa,{lines:f(t).pseudocodeLines.value,source:f(t).sourceCode.value.text,"source-file":f(t).sourceCode.value.file,"active-line":f(t).activeLine.value,"active-source-lines":f(t).activeSourceLines.value},null,8,["lines","source","source-file","active-line","active-source-lines"])]),_:1}))}}),w0=Q({__name:"MstGuide",setup(e){return(t,n)=>(y(),Y(fo,{"remember-as":"mst",title:"How to read this",summary:"A disjoint set answers one question fast: are these two nodes already connected?","start-open":""},{default:O(()=>[...n[0]||(n[0]=[m("p",{class:"mb-3 text-ink-muted"},[I(" A "),m("b",null,"disjoint-set forest"),I(" (union-find) partitions a collection of elements into groups — here, nodes into the components they belong to — and supports exactly two operations: "),m("code",{class:"font-mono text-xs"},"find(x)"),I(", which returns the group's representative, and "),m("code",{class:"font-mono text-xs"},"union(a, b)"),I(", which merges two groups into one. Two elements are in the same group precisely when "),m("code",{class:"font-mono text-xs"},"find"),I(" returns the same answer for both. The forest panel on the right draws exactly that: an arrow from each node to its parent, with a self-pointing root marking a group's representative. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Two optimizations, one payoff ",-1),m("ul",{class:"mb-4 space-y-2 text-ink-muted"},[m("li",null,[m("b",null,"Union by rank."),I(" When two trees merge, the shallower one is hung under the deeper one, never the other way round. Do this consistently and a forest built from n elements can never get deeper than log₂(n) — the Stats panel's "),m("b",null,"Max Depth"),I(" is that bound made visible, not just another counter. ")]),m("li",null,[m("b",null,"Path compression."),I(" Every "),m("code",{class:"font-mono text-xs"},"find"),I(" re-hangs every node it walked through directly onto the root it found. The next "),m("code",{class:"font-mono text-xs"},"find"),I(" on any of those nodes is then one hop instead of a walk — watch the forest panel's nodes flip from "),m("span",{class:"font-semibold text-tone-probe-ink"},"on find path"),I(" to "),m("span",{class:"font-semibold text-tone-settled-ink"},"re-hung"),I(" the instant this happens. ")])],-1),m("p",{class:"mb-4 text-ink-muted"},[I(" Neither optimization is required for correctness — a disjoint set built without them still answers "),m("code",{class:"font-mono text-xs"},"find"),I(" and "),m("code",{class:"font-mono text-xs"},"union"),I(" correctly, just slowly, degenerating toward a linked list under an unlucky sequence of unions. Together they bring every operation down to "),m("code",{class:"font-mono text-xs"},"O(α(n))"),I(" amortized — "),m("code",{class:"font-mono text-xs"},"α"),I(' being the inverse Ackermann function, which is under 5 for any n you could ever construct. That is "constant time" in every practical sense. ')],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why Kruskal needs exactly this ",-1),m("p",{class:"mb-2 text-ink-muted"},[I(` Kruskal's rule is trivial to state — sort every edge by weight, then accept it unless its two endpoints are already connected — and completely useless without a fast answer to "already connected?", asked once per edge, on a component structure that is changing under the question as edges get accepted. A disjoint set is the one structure built to answer that question near-instantly: `),m("code",{class:"font-mono text-xs"},"find(u) === find(v)"),I(" is the whole cycle check, and "),m("code",{class:"font-mono text-xs"},"union(u, v)"),I(" is the whole merge. The two obvious alternatives are both dramatically worse — re-running a traversal from scratch per edge to check connectivity is O(E) work E times over, and maintaining an explicit component-id array means relabelling half the graph on every merge. ")],-1),m("p",{class:"text-ink-faint"},` Prim doesn't strictly need one — it could track "in the tree / not in the tree" with a plain boolean array — but this visualization runs a real disjoint set underneath it anyway, purely so both algorithms render through the same forest panel. See prim.ts's own header comment for exactly which of its counters are meaningful as a result and which are just bookkeeping. `,-1)])]),_:1}))}}),x0={class:"space-y-4"},k0=Q({__name:"MstControls",props:{nodeCount:{},seed:{},canEdit:{type:Boolean}},emits:["update:nodeCount","update:seed","randomize"],setup(e,{emit:t}){const n=t;function s(o){const a=Number(o);Number.isInteger(a)&&n("update:seed",a)}return(o,a)=>(y(),Y(xe,{title:"Options"},{default:O(()=>[m("div",x0,[A(Rt,{label:"Node count","model-value":e.nodeCount,min:f(Ju),max:f(Qu),disabled:!e.canEdit,"onUpdate:modelValue":a[0]||(a[0]=r=>n("update:nodeCount",r))},null,8,["model-value","min","max","disabled"]),A(_t,{label:"Seed",monospace:"","model-value":String(e.seed),disabled:!e.canEdit,"onUpdate:modelValue":s},null,8,["model-value","disabled"])]),A(ge,{variant:"neutral",class:"mt-4 w-full",disabled:!e.canEdit,onClick:a[1]||(a[1]=r=>n("randomize"))},{default:O(()=>[A(Pt,{name:"shuffle"}),a[2]||(a[2]=I(" Shuffle ",-1))]),_:1},8,["disabled"]),a[3]||(a[3]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Node count, seed & algorithm lock while a run is in progress. ",-1))]),_:1}))}}),$0={class:"flex flex-wrap items-end gap-2"},S0={class:"block"},_0=["disabled"],E0={class:"block w-16"},C0=["max","disabled"],A0={key:0,class:"block w-16"},T0=["max","disabled"],O0={key:0,class:"mt-1.5 text-xs text-danger"},M0={class:"mt-1.5 text-xs text-ink-faint"},I0={class:"mt-4"},j0={key:0,class:"text-sm text-ink-faint"},R0={key:1,class:"max-h-48 space-y-1 overflow-y-auto pr-1"},D0={class:"font-mono font-semibold text-ink"},L0=["disabled","aria-label","onClick"],N0={class:"mt-4 grid grid-cols-2 gap-2"},P0=Q({__name:"DsuOpBuilder",props:{ops:{},nodeCount:{},canEdit:{type:Boolean}},emits:["update:ops","randomize"],setup(e,{emit:t}){const n=e,s=t,o=N("union"),a=N("0"),r=N("0"),i=N(null),l=k(()=>Math.max(0,n.nodeCount-1));function c(g){const b=Number(g);return!Number.isInteger(b)||b<0||b>l.value?null:b}function d(g){return g.kind==="union"?`union(${g.a}, ${g.b})`:`find(${g.a})`}function u(){if(!n.canEdit)return;const g=c(a.value);if(g===null){i.value=`Node index must be a whole number from 0 to ${l.value}.`;return}if(o.value==="find"){i.value=null,s("update:ops",[...n.ops,{kind:"find",a:g}]);return}const b=c(r.value);if(b===null){i.value=`Node index must be a whole number from 0 to ${l.value}.`;return}i.value=null,s("update:ops",[...n.ops,{kind:"union",a:g,b}])}function h(g){n.canEdit&&s("update:ops",n.ops.filter((b,w)=>w!==g))}function p(){n.canEdit&&s("update:ops",[])}return(g,b)=>(y(),Y(xe,{title:"Operation Script"},{default:O(()=>[m("div",$0,[m("label",S0,[b[5]||(b[5]=m("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"}," Op ",-1)),Us(m("select",{"onUpdate:modelValue":b[0]||(b[0]=w=>o.value=w),disabled:!e.canEdit,class:"rounded-xl border border-line bg-surface-raised px-2.5 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"},[...b[4]||(b[4]=[m("option",{value:"union"},"union",-1),m("option",{value:"find"},"find",-1)])],8,_0),[[Bp,o.value]])]),m("label",E0,[b[6]||(b[6]=m("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"}," a ",-1)),Us(m("input",{"onUpdate:modelValue":b[1]||(b[1]=w=>a.value=w),type:"number",min:0,max:l.value,disabled:!e.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-2.5 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"},null,8,C0),[[Uo,a.value]])]),o.value==="union"?(y(),$("label",A0,[b[7]||(b[7]=m("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"}," b ",-1)),Us(m("input",{"onUpdate:modelValue":b[2]||(b[2]=w=>r.value=w),type:"number",min:0,max:l.value,disabled:!e.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-2.5 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"},null,8,T0),[[Uo,r.value]])])):se("",!0),A(ge,{variant:"quiet",disabled:!e.canEdit,onClick:u},{default:O(()=>[...b[8]||(b[8]=[I("Add",-1)])]),_:1},8,["disabled"])]),i.value?(y(),$("p",O0,T(i.value),1)):se("",!0),m("p",M0,"Valid nodes for this forest: 0 to "+T(l.value)+".",1),m("div",I0,[e.ops.length===0?(y(),$("p",j0," No operations yet — add one above, or generate a random script. ")):(y(),$("ol",R0,[(y(!0),$(J,null,le(e.ops,(w,v)=>(y(),$("li",{key:v,class:"flex items-center justify-between gap-2 rounded-lg border border-line bg-surface-alt px-2.5 py-1.5 text-xs"},[m("span",D0,T(v+1)+". "+T(d(w)),1),m("button",{type:"button",disabled:!e.canEdit,class:"rounded px-1.5 py-0.5 text-ink-faint transition-colors hover:bg-danger-soft hover:text-danger disabled:cursor-not-allowed disabled:opacity-50","aria-label":`Remove ${d(w)}`,onClick:x=>h(v)}," ✕ ",8,L0)]))),128))]))]),m("div",N0,[A(ge,{variant:"quiet",disabled:!e.canEdit||e.ops.length===0,onClick:p},{default:O(()=>[...b[9]||(b[9]=[I(" Clear ",-1)])]),_:1},8,["disabled"]),A(ge,{variant:"quiet",disabled:!e.canEdit,onClick:b[3]||(b[3]=w=>s("randomize"))},{default:O(()=>[...b[10]||(b[10]=[I(" Random script ",-1)])]),_:1},8,["disabled"])]),b[11]||(b[11]=m("p",{class:"mt-3 text-xs text-ink-faint"}," Compose the whole script, then press Run — see the guide above for why one continuous history is the point. ",-1))]),_:1}))}}),F0=Q({__name:"MstStats",props:{stats:{},status:{},isDsuMode:{type:Boolean,default:!1}},setup(e){const t=e,n=k(()=>[{label:"Finds",value:t.stats.finds.toLocaleString()},{label:"Unions",value:t.stats.unions.toLocaleString()},{label:"Compressions",value:t.stats.compressions.toLocaleString()},{label:"Max Depth",value:t.stats.maxDepth.toLocaleString()},{label:"MST Weight",value:t.isDsuMode?"—":t.stats.totalWeight.toLocaleString()},{label:"Components",value:t.stats.components.toLocaleString()}]);return(s,o)=>(y(),Y(xe,{title:"Stats"},{header:O(()=>[A(Mn,{status:e.status},null,8,["status"])]),default:O(()=>[A(mi,{cells:n.value,columns:3},null,8,["cells"])]),_:1}))}}),B0={xSpacing:46,ySpacing:54,xMargin:30,yMargin:28,rootGap:1};function V0(e,t={}){const{xSpacing:n,ySpacing:s,xMargin:o,yMargin:a,rootGap:r}={...B0,...t},i=e.length,l=Array.from({length:i},()=>[]),c=[];for(let v=0;v<i;v++){const x=e[v];x===v?c.push(v):x>=0&&x<i&&l[x].push(v)}const d=new Map,u=[],h=new Set;let p=0;function g(v){const x=[{id:v,depth:0,cursor:0}];for(h.add(v);x.length>0;){const _=x[x.length-1],E=l[_.id];if(_.cursor<E.length){const V=E[_.cursor];if(_.cursor+=1,h.has(V))continue;h.add(V),x.push({id:V,depth:_.depth+1,cursor:0});continue}x.pop();const R=E.map(V=>d.get(V)).filter(V=>V!==void 0);let H,K;if(R.length===0){const V=p;p+=1,H=o+V*n,K=[V,V]}else{const V=R.map(D=>D.x);H=(Math.min(...V)+Math.max(...V))/2,K=[Math.min(...R.map(D=>D.span[0])),Math.max(...R.map(D=>D.span[1]))]}d.set(_.id,{id:_.id,x:H,y:a+_.depth*s,depth:_.depth,parent:_.id===e[_.id]?null:e[_.id],span:K})}}for(const v of c)p>0&&(p+=r),g(v);const b=[...d.values()].sort((v,x)=>v.id-x.id);for(const v of b)v.parent!==null&&d.has(v.parent)&&u.push({from:v.parent,to:v.id});const w=b.reduce((v,x)=>Math.max(v,x.depth),0);return{nodes:b,edges:u,slotCount:p,width:Math.max(o*2,o*2+Math.max(0,p-1)*n),height:a*2+w*s}}const H0={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},z0={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},U0={key:0,class:"py-8 text-center text-sm text-ink-faint"},q0={class:"overflow-x-auto rounded-xl bg-surface-alt p-3"},K0=["viewBox","width","height"],W0=["x1","y1","x2","y2"],G0=["cx","cy"],Y0=["cx","cy"],X0=["x","y"],J0=["x","y"],Q0={class:"flex flex-wrap gap-1.5"},Z0={class:"w-full bg-line/70 py-0.5 text-center text-[10px] font-medium text-ink-muted"},e$={class:"py-1 font-mono text-sm font-semibold text-ink"},t$={class:"mt-3 text-center text-xs text-ink-faint"},Jl=Q({__name:"DsuForest",props:{parent:{},setSize:{default:()=>[]},rank:{default:()=>[]},findPath:{default:()=>[]},compressed:{default:()=>[]},active:{default:null},labels:{default:()=>[]},title:{default:"Disjoint-Set Forest"},hint:{default:"Each tree is one set. An arrow points from a node to its parent; a node pointing at itself is a root."}},setup(e){const t=e,n={cursor:ot.active,compressed:ot.settled,path:ot.probe,root:"fill-accent",default:ot.idle},s={cursor:`${Ye.active} ${wt.active}`,compressed:`${Ye.settled} ${wt.settled}`,path:`${Ye.probe} ${wt.probe}`,root:"border-accent/60 bg-accent-soft",default:`${Ye.idle} ${wt.idle}`},o=An([{tone:"probe",label:"On find path"},{tone:"settled",label:"Re-hung"},{tone:"active",label:"Cursor"}]),a=k(()=>new Set(t.findPath)),r=k(()=>new Set(t.compressed)),i=k(()=>V0(t.parent)),l=k(()=>new Map(i.value.nodes.map(g=>[g.id,g])));function c(g){return g===t.active?"cursor":r.value.has(g)?"compressed":a.value.has(g)?"path":t.parent[g]===g?"root":"default"}function d(g){return t.labels[g]??String(g)}const u=k(()=>t.parent.length===0);function h(g){return t.parent[g]!==g?null:t.rank[g]??null}function p(g){return t.parent[g]!==g?null:t.setSize[g]??null}return(g,b)=>(y(),Y(xe,{class:"flex flex-col"},{default:O(()=>[m("div",H0,[m("h2",z0,T(e.title),1),b[0]||(b[0]=m("div",{class:"flex flex-wrap items-center gap-3 text-xs text-ink-muted"},[m("span",{class:"flex items-center gap-1.5"},[m("i",{class:"h-3 w-3 rounded-mark bg-accent"}),I("Root")])],-1)),A(Bn,{items:f(o)},null,8,["items"])]),u.value?(y(),$("p",U0,"The forest is empty.")):(y(),$(J,{key:1},[m("div",q0,[(y(),$("svg",{viewBox:`0 0 ${i.value.width} ${i.value.height}`,width:i.value.width,height:i.value.height,class:"mx-auto block max-h-[42vh] w-full",preserveAspectRatio:"xMidYMid meet"},[(y(!0),$(J,null,le(i.value.edges,w=>{var v,x,_,E;return y(),$("line",{key:`${w.from}-${w.to}`,x1:(v=l.value.get(w.to))==null?void 0:v.x,y1:(x=l.value.get(w.to))==null?void 0:x.y,x2:(_=l.value.get(w.from))==null?void 0:_.x,y2:(E=l.value.get(w.from))==null?void 0:E.y,"stroke-width":"2",class:ee(a.value.has(w.to)&&!r.value.has(w.to)?f(bt).probe:r.value.has(w.to)?f(bt).settled:f(bt).idle)},null,10,W0)}),128)),(y(!0),$(J,null,le(i.value.nodes,w=>(y(),$("g",{key:w.id},[w.parent===null?(y(),$("circle",{key:0,cx:w.x,cy:w.y-15,r:"6",fill:"none","stroke-width":"1.5",class:"stroke-accent/60"},null,8,G0)):se("",!0),m("circle",{cx:w.x,cy:w.y,r:"14",class:ee(["transition-colors duration-150 ease-out",n[c(w.id)]])},null,10,Y0),m("text",{x:w.x,y:w.y,"text-anchor":"middle","dominant-baseline":"central",class:"pointer-events-none select-none fill-ink-inverse text-[10px] font-semibold"},T(d(w.id)),9,X0),h(w.id)!==null?(y(),$("text",{key:1,x:w.x,y:w.y+25,"text-anchor":"middle",class:"pointer-events-none select-none fill-ink-faint text-[9px] font-medium"}," rank "+T(h(w.id))+" · "+T(p(w.id)),9,J0)):se("",!0)]))),128))],8,K0))]),b[1]||(b[1]=m("h3",{class:"mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," parent[] ",-1)),m("div",Q0,[(y(!0),$(J,null,le(e.parent,(w,v)=>(y(),$("div",{key:v,class:ee(["flex w-11 flex-col items-center overflow-hidden rounded-lg border transition-colors",s[c(v)]])},[m("div",Z0,T(v),1),m("div",e$,T(w),1)],2))),128))]),m("p",t$,T(e.hint),1)],64))]),_:1}))}}),n$={class:"mb-3 flex flex-wrap items-center justify-between gap-2"},s$={class:"text-xs text-ink-faint"},o$={key:0,class:"py-6 text-center text-sm text-ink-faint"},a$=["data-active"],r$={class:"flex items-center gap-2"},i$={class:"font-mono font-semibold text-ink"},l$={class:"font-mono text-ink-muted"},c$=Q({__name:"EdgeList",props:{edges:{},nodes:{},consideringEdge:{},acceptedEdges:{},rejectedEdges:{}},setup(e){const t=e,n=An([{tone:"idle",label:"Pending"},{tone:"probe",label:"Considering"},{tone:"settled",label:"Accepted"},{tone:"rejected",label:"Rejected"}]),s={pending:Ye.idle,considering:`${Ye.probe} ${wt.probe}`,accepted:`${Ye.settled} ${wt.settled}`,rejected:`${Ye.rejected} ${wt.rejected}`},o={pending:Ze.idle,considering:Ze.probe,accepted:Ze.settled,rejected:Ze.rejected},a=k(()=>new Set(t.acceptedEdges)),r=k(()=>new Set(t.rejectedEdges)),i=k(()=>new Map(t.nodes.map(p=>[p.id,p.label])));function l(p){return i.value.get(p)??String(p)}function c(p){return a.value.has(p.id)?"accepted":r.value.has(p.id)?"rejected":p.id===t.consideringEdge?"considering":"pending"}const d=k(()=>t.acceptedEdges.length),u=k(()=>t.rejectedEdges.length),h=N(null);return Ee(()=>t.consideringEdge,async()=>{var g,b;if(t.consideringEdge===null)return;await ns();const p=(g=h.value)==null?void 0:g.querySelector('[data-active="true"]');(b=p==null?void 0:p.scrollIntoView)==null||b.call(p,{block:"nearest"})}),(p,g)=>(y(),Y(xe,{title:"Edge Queue"},{default:O(()=>[m("div",n$,[A(Bn,{items:f(n)},null,8,["items"]),m("p",s$,T(d.value)+" accepted · "+T(u.value)+" rejected · "+T(e.edges.length)+" total ",1)]),e.edges.length===0?(y(),$("p",o$," No edges yet — generate a graph to build the queue. ")):(y(),$("ol",{key:1,ref_key:"list",ref:h,class:"max-h-72 space-y-1 overflow-y-auto pr-1"},[(y(!0),$(J,null,le(e.edges,b=>(y(),$("li",{key:b.id,"data-active":b.id===e.consideringEdge,class:ee(["flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition-colors",s[c(b)]])},[m("span",r$,[m("i",{class:ee(["h-2.5 w-2.5 flex-none rounded-full",o[c(b)]])},null,2),m("span",i$,T(l(b.from))+" – "+T(l(b.to)),1)]),m("span",l$,"w="+T(b.weight??1),1)],10,a$))),128))],512)),g[0]||(g[0]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Lightest edges first — the exact order Kruskal considers them in. ",-1))]),_:1}))}}),u$=Q({__name:"MstView",setup(e){const t=Ub(),n=Ts();Ee(t.nodeCount,()=>{t.canEdit.value&&t.generate()}),Ee(t.seed,()=>{t.canEdit.value&&t.generate()}),Ee(t.algoKey,()=>{t.isDone.value&&t.reset()});const s=An([{tone:"idle",label:"Idle"},{tone:"probe",label:"Considering"},{tone:"settled",label:"Accepted"},{tone:"rejected",label:"Rejected"}]),o=k(()=>t.isDsuMode.value?[]:t.graph.value.nodes.map(d=>d.label)),a=k(()=>t.canEdit.value&&t.algoKey.value==="prim"),r=k(()=>t.algoKey.value==="prim"?"Click a node to set Prim's starting point — the tree grows outward from there.":"Kruskal has no starting point: edges are accepted strictly by weight, regardless of position."),i=k(()=>{if(t.isDsuMode.value){const u=t.activeOp.value;return u?u.kind==="union"?`union(${u.a}, ${u.b})`:`find(${u.a})`:null}const d=t.graph.value.edges.find(u=>u.id===t.highlights.consideringEdge);return d?`considering ${d.from}–${d.to} (weight ${d.weight??1})`:null}),l=k(()=>t.isDsuMode.value?[{label:"Active node",value:t.activeNode.value===null?"—":String(t.activeNode.value)},{label:"Sets remaining",value:String(t.stats.value.components)}]:[{label:"Accepted",value:String(t.highlights.acceptedEdges.length),tone:"good"},{label:"Rejected",value:String(t.highlights.rejectedEdges.length),tone:t.highlights.rejectedEdges.length>0?"warn":"neutral"},{label:"Components left",value:String(t.highlights.components)}]),c=k(()=>{var d;return((d=t.current.value)==null?void 0:d.explain)??null});return(d,u)=>(y(),Y(Yt,null,{stage:O(()=>[f(t).isDsuMode.value?(y(),Y(Jl,{key:1,parent:f(t).forest.value.parent,"set-size":f(t).forest.value.setSize,rank:f(t).forest.value.rank,"find-path":f(t).forest.value.findPath,compressed:f(t).forest.value.compressed,active:f(t).activeNode.value,labels:o.value,title:"Disjoint-Set Forest"},null,8,["parent","set-size","rank","find-path","compressed","active","labels"])):(y(),Y(vd,{key:0,nodes:f(t).graph.value.nodes,edges:f(t).graph.value.edges,"node-tone":f(t).nodeTone.value,"edge-tone":f(t).edgeTone.value,"node-badge":f(t).nodeBadge.value,"show-weights":!0,legend:f(s),title:"Graph",hint:r.value,"start-id":f(t).startId.value,"can-edit":a.value,onSetStart:u[0]||(u[0]=h=>f(t).setStart(h))},null,8,["nodes","edges","node-tone","edge-tone","node-badge","legend","hint","start-id","can-edit"]))]),transport:O(()=>[A(Xt,{speed:f(t).speed.value,"onUpdate:speed":u[1]||(u[1]=h=>f(t).speed.value=h),player:f(t),caption:c.value},null,8,["speed","player","caption"])]),readout:O(()=>[A(F0,{stats:f(t).stats.value,status:f(t).status.value,"is-dsu-mode":f(t).isDsuMode.value},null,8,["stats","status","is-dsu-mode"])]),setup:O(()=>[A(Nn,{modelValue:f(t).algoKey.value,"onUpdate:modelValue":u[2]||(u[2]=h=>f(t).algoKey.value=h),algorithms:f(wa),title:"Algorithm",columns:3,disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(k0,{"node-count":f(t).nodeCount.value,seed:f(t).seed.value,"can-edit":f(t).canEdit.value,"onUpdate:nodeCount":u[3]||(u[3]=h=>f(t).nodeCount.value=h),"onUpdate:seed":u[4]||(u[4]=h=>f(t).seed.value=h),onRandomize:u[5]||(u[5]=h=>f(t).randomizeSeed())},null,8,["node-count","seed","can-edit"]),f(t).isDsuMode.value?(y(),Y(P0,{key:0,ops:f(t).opScript.value,"node-count":f(t).nodeCount.value,"can-edit":f(t).canEdit.value,"onUpdate:ops":u[6]||(u[6]=h=>f(t).setOpScript(h)),onRandomize:u[7]||(u[7]=h=>f(t).randomizeOpScript())},null,8,["ops","node-count","can-edit"])):se("",!0),f(n)?se("",!0):(y(),Y(w0,{key:1}))]),details:O(()=>[A(fi,{headline:f(t).explain.value,formula:i.value,rows:l.value},null,8,["headline","formula","rows"]),f(t).isDsuMode.value?se("",!0):(y(),Y(Jl,{key:0,parent:f(t).forest.value.parent,"set-size":f(t).forest.value.setSize,rank:f(t).forest.value.rank,"find-path":f(t).forest.value.findPath,compressed:f(t).forest.value.compressed,active:f(t).activeNode.value,labels:o.value,title:"Underlying Disjoint-Set Forest"},null,8,["parent","set-size","rank","find-path","compressed","active","labels"])),f(t).isDsuMode.value?se("",!0):(y(),Y(c$,{key:1,edges:f(t).sortedEdges.value,nodes:f(t).graph.value.nodes,"considering-edge":f(t).highlights.consideringEdge,"accepted-edges":f(t).highlights.acceptedEdges,"rejected-edges":f(t).highlights.rejectedEdges},null,8,["edges","nodes","considering-edge","accepted-edges","rejected-edges"])),A(Sa,{lines:f(t).pseudocodeLines.value,source:f(t).sourceCode.value.text,"source-file":f(t).sourceCode.value.file,"active-line":f(t).activeLine.value,"active-source-lines":f(t).activeSourceLines.value,title:"Code"},null,8,["lines","source","source-file","active-line","active-source-lines"])]),_:1}))}}),d$=Q({__name:"HashGuide",setup(e){return(t,n)=>(y(),Y(fo,{"remember-as":"hashing",title:"How to read this",summary:"A hash sends every key to one bucket. The interesting part is what happens when two land on the same one.","start-open":""},{default:O(()=>[...n[0]||(n[0]=[m("p",{class:"mb-3 text-ink-muted"},[I(" A hash table turns a key into a number, folds that number into a slot with "),m("code",{class:"font-mono text-xs"},"h(key) mod capacity"),I(", and stores the key there. That is the entire idea, and it is O(1) — right up until two keys pick the same slot. Everything on this page is about that moment. The inspector spells out the arithmetic for every step, so each probe can be checked by hand. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Chaining vs open addressing ",-1),m("ul",{class:"mb-4 space-y-2 text-ink-muted"},[m("li",null,[m("b",null,"Separate chaining"),I(" hangs a list off each bucket. Colliding keys are appended, so a lookup hashes once and then walks a chain that averages α links long. It degrades gently, never fills up, and deletion is just unlinking — but every entry costs a pointer, and the chain is scattered through memory. ")]),m("li",null,[m("b",null,"Open addressing"),I(" keeps everything in the array: on a collision, the key walks a "),m("em",null,"probe sequence"),I(" until it finds a free slot. No pointers, excellent cache behaviour, and it is what most modern standard libraries do — at the price of everything below. ")])],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Clustering — the reason there are three probe sequences ",-1),m("p",{class:"mb-3 text-ink-muted"},[m("b",null,"Linear probing"),I(" tries the next slot along, so collisions form contiguous runs, and every run is a bigger target for the next key — a cluster grows itself. That is "),m("em",null,"primary clustering"),I(". "),m("b",null,"Quadratic probing"),I(" jumps k(k+1)/2 slots on the k-th probe, which scatters the runs; but two keys with the same home slot still follow the identical jump sequence, which is "),m("em",null,"secondary clustering"),I(". "),m("b",null,"Double hashing"),I(" derives the stride from a second hash of the key, so even keys that collide at home diverge immediately. Load the weak hash function, force a collision, and switch between the three: the badges show the probe order, and the clusters are visible. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why α matters ",-1),m("p",{class:"mb-3 text-ink-muted"},[I(" The load factor α = keys / slots is what the cost actually depends on — not the number of keys. Chaining costs about 1 + α. Open addressing costs about 1/(1 − α), which is 2 probes at half full, 10 at 90%, and unbounded as the table fills. That is why the table grows: once α crosses the threshold, the capacity doubles and "),m("em",null,"every key is rehashed"),I(", because a key's slot is a function of the capacity it was inserted under. Watch the rehash step through key by key — most of them move. Each individual resize is O(n), but it only happens after n more inserts, so the amortized cost per insert stays constant. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why deletion needs a tombstone ",-1),m("p",{class:"mb-2 text-ink-muted"},[I(" Under open addressing a search stops at the first "),m("em",null,"empty"),I(" slot — that is what makes a miss cheap. So emptying a slot on delete would cut every probe sequence that ran through it, and any key stored further along its own sequence would become invisible while still sitting in the table. Instead the slot is marked "),m("span",{class:"font-mono text-tone-rejected-ink"},"✕ deleted"),I(": searches walk straight past it, and a later insert may reuse it. Delete a key from the middle of a cluster and search for one after it — the tombstone is what makes the lookup still succeed. ")],-1),m("p",{class:"text-ink-faint"}," Tombstones are not free: they hold no key but still cost a probe, so they count toward the fill that triggers a resize. A rehash is also how they get cleaned up. ",-1)])]),_:1}))}}),h$={class:"space-y-4"},p$={key:0,class:"mt-1 text-[11px] text-ink-faint"},f$={class:"nums font-mono"},m$={key:0,class:"mt-1 text-[11px] text-ink-faint"},g$={class:"nums font-mono"},b$={class:"mt-4"},v$={class:"grid grid-cols-2 gap-2"},y$={class:"mt-2 text-xs leading-relaxed text-ink-muted"},w$=Q({__name:"HashControls",props:{capacity:{},effectiveCapacity:{},threshold:{},activeThreshold:{},hashFnKey:{},canEdit:{type:Boolean}},emits:["update:capacity","update:threshold","update:hashFnKey"],setup(e,{emit:t}){const n=e,s=t,o=Object.keys(Zn),a=k(()=>Math.round(n.threshold*100)),r=k(()=>n.capacity!==n.effectiveCapacity),i=k(()=>Math.abs(n.threshold-n.activeThreshold)>.001);return(l,c)=>(y(),Y(xe,{title:"Options"},{default:O(()=>[m("div",h$,[m("div",null,[A(Rt,{label:"Capacity","model-value":e.capacity,min:4,max:64,step:4,suffix:" slots",disabled:!e.canEdit,"onUpdate:modelValue":c[0]||(c[0]=d=>s("update:capacity",d))},null,8,["model-value","disabled"]),r.value?(y(),$("p",p$,[c[2]||(c[2]=I(" Rounded up to ",-1)),m("span",f$,T(e.effectiveCapacity),1),c[3]||(c[3]=I(" — every capacity here is a power of two. ",-1))])):se("",!0)]),m("div",null,[A(Rt,{label:"Resize threshold","model-value":a.value,min:25,max:150,step:5,suffix:"%",disabled:!e.canEdit,"onUpdate:modelValue":c[1]||(c[1]=d=>s("update:threshold",d/100))},null,8,["model-value","disabled"]),i.value?(y(),$("p",m$,[c[4]||(c[4]=I(" Capped at ",-1)),m("span",g$,T(Math.round(e.activeThreshold*100))+"%",1),c[5]||(c[5]=I(" — open addressing stores one key per slot, so it can never reach α = 1. ",-1))])):se("",!0)])]),m("div",b$,[c[6]||(c[6]=m("div",{class:"mb-1.5 text-sm font-medium text-ink-muted"},"Hash function",-1)),m("div",v$,[(y(!0),$(J,null,le(f(o),d=>(y(),Y(ge,{key:d,variant:"selector",active:d===e.hashFnKey,disabled:!e.canEdit,onClick:u=>s("update:hashFnKey",d)},{default:O(()=>[I(T(f(Zn)[d].name),1)]),_:2},1032,["active","disabled","onClick"]))),128))]),m("p",y$,T(f(Zn)[e.hashFnKey].description),1)]),c[7]||(c[7]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Strategy, capacity, threshold & hash function lock while a script is running. ",-1))]),_:1}))}}),x$={class:"grid grid-cols-3 gap-2"},k$={class:"mt-3 flex items-end gap-2"},$$={class:"min-w-0 flex-1"},S$={class:"mt-3 grid grid-cols-3 gap-2"},_$={key:0,class:"mt-2 text-xs text-warn-ink"},E$={class:"mt-3 block"},C$={class:"mb-1.5 flex items-center justify-between text-sm"},A$=["disabled"],T$=["value","disabled"],O$={key:1,class:"mt-4 text-sm text-ink-faint"},M$={key:2,class:"mt-4 max-h-56 space-y-1 overflow-y-auto pr-1"},I$={class:"w-6 text-right font-mono tabular-nums text-ink-faint"},j$={class:"min-w-0 flex-1 truncate font-mono text-ink-muted"},R$=["disabled","aria-label","onClick"],D$=Q({__name:"HashOpBuilder",props:{script:{},canEdit:{type:Boolean},seed:{},notice:{}},emits:["add","remove","clear","bulk-load","force-collision","update:seed","randomize-seed"],setup(e,{emit:t}){const n=e,s=t,o=[{kind:"insert",label:"Insert"},{kind:"search",label:"Search"},{kind:"delete",label:"Delete"}],a={insert:"bg-ok-soft text-ok-ink",search:"bg-accent-soft text-accent-ink",delete:"bg-danger-soft text-danger-ink"},r=N("insert"),i=N(""),l=/^[A-Za-z0-9]{1,12}$/,c=k(()=>i.value===""||l.test(i.value)?null:"Letters and digits only, up to 12 characters."),d=k(()=>n.canEdit&&i.value!==""&&c.value===null);function u(){d.value&&(s("add",r.value,i.value),i.value="")}const h=p=>s("update:seed",Number(p.target.value));return(p,g)=>(y(),Y(xe,{title:"Operation script"},{default:O(()=>[m("div",x$,[(y(),$(J,null,le(o,b=>A(ge,{key:b.kind,variant:"selector",active:r.value===b.kind,disabled:!e.canEdit,onClick:w=>r.value=b.kind},{default:O(()=>[I(T(b.label),1)]),_:2},1032,["active","disabled","onClick"])),64))]),m("div",k$,[m("div",$$,[A(_t,{modelValue:i.value,"onUpdate:modelValue":g[0]||(g[0]=b=>i.value=b),label:"Key",placeholder:"cat",monospace:"",error:c.value,disabled:!e.canEdit,onKeydown:g[1]||(g[1]=St(b=>u(),["enter"]))},null,8,["modelValue","error","disabled"])]),A(ge,{variant:"primary",class:"mb-[1px]",disabled:!d.value,onClick:g[2]||(g[2]=b=>u())},{default:O(()=>[...g[7]||(g[7]=[I(" Add ",-1)])]),_:1},8,["disabled"])]),m("div",S$,[A(ge,{variant:"quiet",disabled:!e.canEdit,onClick:g[3]||(g[3]=b=>s("bulk-load"))},{default:O(()=>[...g[8]||(g[8]=[I(" Bulk load ",-1)])]),_:1},8,["disabled"]),A(ge,{variant:"quiet",disabled:!e.canEdit,onClick:g[4]||(g[4]=b=>s("force-collision"))},{default:O(()=>[...g[9]||(g[9]=[I(" Force collision ",-1)])]),_:1},8,["disabled"]),A(ge,{variant:"quiet",disabled:!e.canEdit||e.script.length===0,onClick:g[5]||(g[5]=b=>s("clear"))},{default:O(()=>[...g[10]||(g[10]=[I(" Clear ",-1)])]),_:1},8,["disabled"])]),e.notice?(y(),$("p",_$,T(e.notice),1)):se("",!0),m("label",E$,[m("div",C$,[g[11]||(g[11]=m("span",{class:"font-medium text-ink-muted"},"Seed",-1)),m("button",{type:"button",class:"text-xs font-semibold text-accent hover:underline disabled:opacity-50",disabled:!e.canEdit,onClick:g[6]||(g[6]=b=>s("randomize-seed"))}," Randomize ",8,A$)]),m("input",{type:"number",value:e.seed,disabled:!e.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-3 py-2 font-mono text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50",onInput:h},null,40,T$)]),e.script.length===0?(y(),$("p",O$," No operations yet — add one, or bulk load a handful of keys. ")):(y(),$("ol",M$,[(y(!0),$(J,null,le(e.script,(b,w)=>(y(),$("li",{key:`${w}-${b.kind}-${b.key}`,class:"flex items-center gap-2 rounded-lg bg-surface-alt px-2 py-1 text-xs"},[m("span",I$,T(w+1),1),m("span",{class:ee(["rounded px-1.5 py-0.5 font-semibold uppercase",a[b.kind]])},T(b.kind),3),m("span",j$,T(b.key),1),m("button",{type:"button",class:"shrink-0 rounded px-1.5 text-ink-faint hover:text-danger disabled:opacity-40",disabled:!e.canEdit,"aria-label":`Remove operation ${w+1}`,onClick:v=>s("remove",w)}," ✕ ",8,R$)]))),128))]))]),_:1}))}}),L$={class:"mb-1.5 flex items-baseline justify-between text-sm"},N$={class:"font-medium text-ink-muted"},P$={class:"nums ml-1 font-mono text-xs text-ink-faint"},F$=["aria-valuenow","aria-valuemax","aria-label"],B$={class:"mt-1 text-[11px] text-ink-faint"},V$={class:"nums font-mono"},H$=Q({__name:"LoadFactorMeter",props:{loadFactor:{},threshold:{},size:{},capacity:{}},setup(e){const t=e,n=k(()=>Math.max(1,t.threshold*1.2));function s(a){return`${Math.min(100,Math.max(0,a/n.value*100))}%`}const o=k(()=>t.loadFactor>t.threshold);return(a,r)=>(y(),$("div",null,[m("div",L$,[m("span",N$,[r[0]||(r[0]=I(" Load factor α ",-1)),m("span",P$,T(e.size)+" / "+T(e.capacity),1)]),m("span",{class:ee(["nums font-mono font-semibold",o.value?"text-warn":"text-accent"])},T(e.loadFactor.toFixed(2)),3)]),m("div",{class:"relative h-2.5 w-full overflow-hidden rounded-full bg-surface-alt",role:"meter","aria-valuenow":Number(e.loadFactor.toFixed(2)),"aria-valuemin":0,"aria-valuemax":Number(n.value.toFixed(2)),"aria-label":`Load factor, resize threshold ${e.threshold.toFixed(2)}`},[m("div",{class:ee(["h-full rounded-full transition-all",o.value?"bg-warn":"bg-accent"]),style:At({width:s(e.loadFactor)})},null,6),m("div",{class:"absolute inset-y-0 w-0.5 bg-danger",style:At({left:s(e.threshold)}),"aria-hidden":"true"},null,4)],8,F$),m("p",B$,[r[1]||(r[1]=I(" Grows past ",-1)),m("span",V$,T(e.threshold.toFixed(2)),1),r[2]||(r[2]=I("; open addressing also counts tombstones toward the fill. ",-1))])]))}}),z$={class:"mt-4"},U$=Q({__name:"HashStats",props:{size:{},capacity:{},loadFactor:{},threshold:{},probes:{},collisions:{},resizes:{},avgProbes:{}},setup(e){const t=e,n=k(()=>[{label:"Keys",value:`${t.size} / ${t.capacity}`},{label:"Load α",value:t.loadFactor.toFixed(2)},{label:"Probes",value:t.probes.toLocaleString()},{label:"Collisions",value:t.collisions.toLocaleString()},{label:"Probes / op",value:t.avgProbes===0?"—":t.avgProbes.toFixed(2)},{label:"Resizes",value:String(t.resizes)}]);return(s,o)=>(y(),Y(xe,{title:"Statistics"},{default:O(()=>[A(mi,{cells:n.value,columns:3},null,8,["cells"]),m("div",z$,[A(H$,{"load-factor":e.loadFactor,threshold:e.threshold,size:e.size,capacity:e.capacity},null,8,["load-factor","threshold","size","capacity"])])]),_:1}))}}),q$={class:"max-h-[max(18rem,50vh)] overflow-y-auto pr-1"},K$={class:"space-y-1"},W$=["data-bucket","data-state","data-home","data-probing"],G$=["data-home"],Y$=["data-probe-order","title"],X$={key:1},J$={class:"flex min-w-0 flex-wrap items-center gap-1"},Q$=["data-key","data-link-state"],Z$={key:1,"data-role":"empty",class:"font-mono text-xs text-ink-faint"},eS=Q({__name:"BucketArray",props:{buckets:{},homeIndex:{default:null},probeIndex:{default:null},probeSeq:{default:()=>[]},phase:{default:"idle"},activeKey:{default:null},chaining:{type:Boolean,default:!1}},setup(e){const t=e,n=An([{tone:"probe",label:"probing now"},{tone:"probe",label:"probed"},{tone:"rejected",label:"tombstone"},{tone:"idle",label:"empty"}]),s=k(()=>new Set(t.probeSeq));function o(c){return s.value.has(c)?t.chaining?t.probeSeq.length:t.probeSeq.indexOf(c)+1:null}const a=k(()=>t.chaining&&t.probeSeq.length>0?t.probeSeq.length-1:-1);function r(c,d){return!t.chaining||t.phase==="idle"?!1:c===t.homeIndex&&d===a.value}function i(c){return c!==t.activeKey?!1:t.phase==="found"||t.phase==="inserted"||t.phase==="updated"}function l(c){return c===t.probeIndex?"bg-tone-probe/20 ring-1 ring-tone-probe":s.value.has(c)?"bg-tone-probe/[0.07]":""}return(c,d)=>(y(),Y(xe,{title:"Buckets"},{header:O(()=>[d[0]||(d[0]=m("div",{class:"flex flex-wrap items-center gap-3 text-xs text-ink-muted"},[m("span",{class:"flex items-center gap-1.5"},[m("i",{class:"h-3 w-3 rounded-mark bg-accent"}),I("home slot")])],-1)),A(Bn,{items:f(n)},null,8,["items"])]),default:O(()=>[m("div",q$,[m("ol",K$,[(y(!0),$(J,null,le(e.buckets,(u,h)=>(y(),$("li",{key:h,"data-bucket":h,"data-state":u.state,"data-home":h===e.homeIndex?"true":void 0,"data-probing":h===e.probeIndex?"true":void 0,class:ee(["grid grid-cols-[2.25rem_1.75rem_minmax(0,1fr)] items-center gap-2 rounded-lg px-1 py-1 transition-colors",l(h)])},[m("span",{"data-home":h===e.homeIndex?"true":void 0,class:ee(["rounded-md py-1 text-center font-mono text-xs tabular-nums",h===e.homeIndex?"bg-accent font-bold text-accent-ink":"text-ink-muted"])},T(h),11,G$),o(h)!==null?(y(),$("span",{key:0,"data-probe-order":o(h),class:"rounded-md bg-tone-probe/80 py-0.5 text-center font-mono text-[10px] font-bold text-tone-probe-ink",title:e.chaining?"links walked":"probe number"},T(e.chaining?"↓":"")+T(o(h)),9,Y$)):(y(),$("span",X$)),m("div",J$,[(y(!0),$(J,null,le(u.entries,(p,g)=>(y(),$("span",{key:p.key,"data-role":"entry","data-key":p.key,"data-link-state":i(p.key)?"resolved":r(h,g)?"cursor":void 0,class:ee(["inline-flex max-w-full items-center gap-1 truncate rounded-full border px-2 py-0.5 font-mono text-xs",i(p.key)?`${f(Ye).settled} bg-tone-settled/20 font-bold ${f(Ln).settled}`:r(h,g)?`${f(Ye).probe} bg-tone-probe/30 font-bold ${f(Ln).probe}`:"border-line bg-surface-raised text-ink-muted"])},T(p.key),11,Q$))),128)),u.state==="tombstone"?(y(),$("span",{key:0,"data-role":"tombstone",class:ee(`inline-flex items-center gap-1 rounded-full border border-dashed px-2 py-0.5 font-mono text-xs ${f(Ye).rejected} ${f(Ln).rejected}`)},"✕ deleted",2)):u.entries.length===0?(y(),$("span",Z$,"—")):se("",!0)])],10,W$))),128))])])]),_:1}))}}),tS=Q({__name:"HashTableView",setup(e){const t=nv(),n=Ts();Ee(t.strategyKey,()=>{t.isDone.value&&t.reset()});const s=N(null);function o(){const p=t.forceCollision();s.value=`Collision forced — 3 keys were queued to land in bucket ${p}.`}function a(){t.clearScript(),s.value=null}const r=k(()=>t.strategyKey.value==="chaining"),i={idle:"Press Run or Step to begin.",hashing:"Hashing the key to find its home slot.",probing:"Collision — walking the probe sequence.",inserted:"Inserted.",updated:"Key already present — value overwritten.",found:"Found.","not-found":"Not found.",deleted:"Deleted.",resizing:"Load factor exceeded the threshold — growing the table.",rehashed:"Rehashing an existing key into the grown table."},l={idle:"neutral",hashing:"neutral",probing:"warn",inserted:"good",updated:"good",found:"good","not-found":"bad",deleted:"good",resizing:"warn",rehashed:"neutral"},c=k(()=>t.view.op!==null),d=k(()=>c.value?i[t.view.phase]:null),u=k(()=>{if(!c.value)return[];const p=t.view,g=[{label:"Operation",value:p.op??"—"},{label:"Key",value:p.key??"—"}];return p.hash!==null&&g.push({label:"Hash",value:String(p.hash)}),p.homeIndex!==null&&g.push({label:"Home index",value:String(p.homeIndex)}),p.probeIndex!==null&&g.push({label:"Probe index",value:String(p.probeIndex)}),g.push({label:"Probes this op",value:String(p.probeSeq.length)}),g.push({label:"Phase",value:p.phase,tone:l[p.phase]}),g}),h=k(()=>{var p;return((p=t.current.value)==null?void 0:p.explain)??null});return(p,g)=>(y(),Y(Yt,null,{stage:O(()=>[A(eS,{buckets:f(t).buckets.value,"home-index":f(t).view.homeIndex,"probe-index":f(t).view.probeIndex,"probe-seq":f(t).view.probeSeq,phase:f(t).view.phase,"active-key":f(t).view.key,chaining:r.value},null,8,["buckets","home-index","probe-index","probe-seq","phase","active-key","chaining"])]),transport:O(()=>[A(Xt,{speed:f(t).speed.value,"onUpdate:speed":g[0]||(g[0]=b=>f(t).speed.value=b),player:f(t),caption:h.value},null,8,["speed","player","caption"])]),readout:O(()=>[A(U$,{size:f(t).view.size,capacity:f(t).view.capacity,"load-factor":f(t).view.loadFactor,threshold:f(t).activeThreshold.value,probes:f(t).stats.probes,collisions:f(t).stats.collisions,resizes:f(t).stats.resizes,"avg-probes":f(t).avgProbes.value},null,8,["size","capacity","load-factor","threshold","probes","collisions","resizes","avg-probes"])]),setup:O(()=>[A(Nn,{modelValue:f(t).strategyKey.value,"onUpdate:modelValue":g[1]||(g[1]=b=>f(t).strategyKey.value=b),algorithms:f(ka),columns:2,disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(w$,{capacity:f(t).capacity.value,"effective-capacity":f(t).startCapacity.value,threshold:f(t).threshold.value,"active-threshold":f(t).activeThreshold.value,"hash-fn-key":f(t).hashFnKey.value,"can-edit":f(t).canEdit.value,"onUpdate:capacity":g[2]||(g[2]=b=>f(t).capacity.value=b),"onUpdate:threshold":g[3]||(g[3]=b=>f(t).threshold.value=b),"onUpdate:hashFnKey":g[4]||(g[4]=b=>f(t).hashFnKey.value=b)},null,8,["capacity","effective-capacity","threshold","active-threshold","hash-fn-key","can-edit"]),A(D$,{script:f(t).script.value,"can-edit":f(t).canEdit.value,seed:f(t).seed.value,notice:s.value,onAdd:f(t).addOp,onRemove:f(t).removeOp,onClear:g[5]||(g[5]=b=>a()),onBulkLoad:g[6]||(g[6]=b=>f(t).bulkLoad()),onForceCollision:g[7]||(g[7]=b=>o()),"onUpdate:seed":g[8]||(g[8]=b=>f(t).seed.value=b),onRandomizeSeed:g[9]||(g[9]=b=>f(t).randomizeSeed())},null,8,["script","can-edit","seed","notice","onAdd","onRemove"]),f(n)?se("",!0):(y(),Y(d$,{key:0}))]),details:O(()=>[A(fi,{title:"Why this step",headline:d.value,formula:f(t).view.explain,rows:u.value},null,8,["headline","formula","rows"]),A(Sa,{lines:f(t).pseudocodeLines.value,"active-line":f(t).activeLine.value,source:f(t).sourceCode.value.text,"source-file":f(t).sourceCode.value.file,"active-source-lines":f(t).activeSourceLines.value},null,8,["lines","active-line","source","source-file","active-source-lines"])]),_:1}))}}),wd="algoviz-theme";function nS(){try{return Hu(localStorage.getItem(wd))}catch{return Bu}}const Jo=N(nS());function Ql(e=!0){if(document.documentElement.setAttribute("data-theme",Jo.value),!!e)try{localStorage.setItem(wd,Jo.value)}catch{}}function gi(){function e(n,s={}){Jo.value=n,Ql(s.persist??!0)}function t(){Ql()}return{theme:Jo,themes:ci,setTheme:e,initTheme:t}}const sS=["href"],oS=Q({__name:"EmbedBrand",props:{category:{},query:{}},setup(e){const t=e,n=si(),s=k(()=>{const{brand:o,...a}=t.query;return n.resolve({name:t.category,query:a}).href});return(o,a)=>(y(),$("a",{href:s.value,target:"_blank",rel:"noopener","data-testid":"embed-brand",class:"pointer-events-auto absolute bottom-2 right-2 rounded-lg border border-line bg-surface/90 px-2 py-1 text-2xs font-medium text-ink-muted shadow-sm transition-colors hover:text-accent"}," Powered by AlgoViz ↗ ",8,sS))}}),aS={key:0,class:"embed-shell relative","data-testid":"embed-shell"},rS=Q({__name:"EmbedView",setup(e){const t=oi(),n=si(),s=k(()=>String(t.params.category??"")),o=k(()=>CS.find(c=>c.name===s.value)),a=k(()=>{var c;return(c=o.value)==null?void 0:c.component});o.value===void 0&&n.replace("/");const r=c=>Vu(c)||c==="light"||c==="dark",i=k(()=>t.query.theme);typeof i.value=="string"&&r(i.value)&&gi().setTheme(Hu(i.value),{persist:!1});const l=k(()=>t.query.brand!=="0");return(c,d)=>a.value?(y(),$("div",aS,[(y(),Y(Dc(a.value))),l.value?(y(),Y(oS,{key:0,category:s.value,query:f(t).query},null,8,["category","query"])):se("",!0)])):se("",!0)}}),Qo="AlgoViz",Zo="https://github.com/jatin389/algoviz",xd=`${Zo}/issues`,Pr=[],Js=[],iS={class:"max-w-3xl space-y-10 text-base text-ink-muted"},lS={class:"mt-4"},cS={class:"mt-3 grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-2"},uS={class:"flex gap-1"},dS={class:"text-sm"},hS={class:"mt-3"},pS=["href"],fS={class:"mt-3"},mS=["href"],gS=["href"],bS={key:0,class:"mt-3 space-y-1"},vS=["href"],yS={key:0},wS={key:0},xS={class:"mt-3 space-y-1"},kS=["href"],$S={key:0},Ls="font-display text-xl font-bold text-ink",is="font-semibold text-accent hover:underline",SS=Q({__name:"AboutView",setup(e){const t=Ft.reduce((s,o)=>{var a;return s+(((a=o.meta)==null?void 0:a.count)??0)},0),n=[{keys:["Space"],does:"Play or pause"},{keys:["←","→"],does:"Step back or forward"},{keys:["Shift","←"],does:"Back to the start"},{keys:["Shift","→"],does:"Skip to the end"}];return(s,o)=>(y(),$("article",iS,[m("header",null,[o[0]||(o[0]=m("h1",{class:"font-display text-d-1 font-extrabold text-ink"},"About AlgoViz",-1)),m("p",lS," AlgoViz shows how algorithms run, one step at a time. There are "+T(f(t))+" of them across "+T(f(Ft).length)+" categories, and each one is the real algorithm working on real data, not a recorded animation. ",1),o[1]||(o[1]=m("p",{class:"mt-3"}," It is made for anyone learning how these work, and for anyone teaching them. It is free, there is no account, and nothing you type is sent anywhere. ",-1))]),m("section",null,[m("h2",{class:ee(Ls)},"How it works"),o[2]||(o[2]=m("p",{class:"mt-3"}," Every algorithm is written so that it stops after each comparison, swap or visit and says what it just did. The page draws that moment and keeps it, which is why you can step backwards as easily as forwards, and why the numbers and the highlighted line of code always match the picture. ",-1))]),m("section",null,[m("h2",{class:ee(Ls)},"Use the keyboard"),m("dl",cS,[(y(),$(J,null,le(n,a=>(y(),$(J,{key:a.does},[m("dt",uS,[(y(!0),$(J,null,le(a.keys,r=>(y(),$("kbd",{key:r,class:"rounded-md border border-line-strong bg-surface-alt px-2 py-0.5 font-mono text-xs text-ink"},T(r),1))),128))]),m("dd",dS,T(a.does),1)],64))),64))])]),m("section",null,[m("h2",{class:ee(Ls)},"Share a run, or put one on your page"),o[5]||(o[5]=m("p",{class:"mt-3"}," The address bar always holds what you are looking at: the algorithm, the data and the settings. Copy it and someone else opens the same run. ",-1)),m("p",hS,[o[3]||(o[3]=I(" Any visualizer can also go inside a blog post or a course page. ",-1)),m("a",{href:`${f(Zo)}/blob/main/docs/embedding.md`,class:ee(is)},"The embedding guide",8,pS),o[4]||(o[4]=I(" has the code to paste. ",-1))])]),m("section",null,[m("h2",{class:ee(Ls)},"Contact"),m("p",fS,[o[6]||(o[6]=I(" Questions, ideas and bug reports are welcome on ",-1)),m("a",{href:f(xd),class:ee(is)},"the project's GitHub page",8,mS),o[7]||(o[7]=I(". The ",-1)),m("a",{href:f(Zo),class:ee(is)},"source code",8,gS),o[8]||(o[8]=I(" is there too. ",-1))]),f(Pr).length?(y(),$("ul",bS,[(y(!0),$(J,null,le(f(Pr),a=>(y(),$("li",{key:a.href},[m("a",{href:a.href,class:ee(is)},T(a.label),9,vS),a.note?(y(),$("span",yS,": "+T(a.note),1)):se("",!0)]))),128))])):se("",!0)]),f(Js).length?(y(),$("section",wS,[m("h2",{class:ee(Ls)},"Other projects"),m("ul",xS,[(y(!0),$(J,null,le(f(Js),a=>(y(),$("li",{key:a.href},[m("a",{href:a.href,class:ee(is)},T(a.label),9,kS),a.note?(y(),$("span",$S,": "+T(a.note),1)):se("",!0)]))),128))])])):se("",!0),m("p",null,[A(f(It),{to:"/sorting",class:ee(is)},{default:O(()=>[...o[9]||(o[9]=[I("Start with sorting",-1)])]),_:1})])]))}}),_S={class:"mx-auto max-w-xl py-16 text-center"},ES=Q({__name:"NotFoundView",setup(e){return(t,n)=>(y(),$("div",_S,[n[1]||(n[1]=m("h1",{class:"font-display text-d-1 font-extrabold text-ink"},"This page does not exist.",-1)),n[2]||(n[2]=m("p",{class:"mt-4 text-base text-ink-muted"}," The address may have a typo, or the page may have moved. Every visualizer is linked at the bottom of this page. ",-1)),A(f(It),{to:"/",class:"mt-6 inline-block rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"},{default:O(()=>[...n[0]||(n[0]=[I("Go to the home page",-1)])]),_:1})]))}}),Ft=[{path:"/sorting",name:"sorting",component:Vw,meta:{label:"Sorting",pitch:"Watch bars compare and swap their way into order.",group:"Algorithms",count:Object.keys(Jn).length}},{path:"/searching",name:"searching",component:tx,meta:{label:"Searching",pitch:"Narrow down a target and see how many probes it takes.",group:"Algorithms",count:Object.keys(ba).length}},{path:"/dp",name:"dp",component:y0,meta:{label:"DP",pitch:"Fill a table cell by cell and trace the answer back out of it.",group:"Algorithms",count:Object.keys(an).length}},{path:"/pathfinding",name:"pathfinding",component:gx,meta:{label:"Pathfinding",pitch:"Paint walls on a grid and race algorithms to the exit.",group:"Algorithms",count:Object.keys(va).length}},{path:"/bst",name:"bst",component:jx,meta:{label:"BST",pitch:"Insert, search and delete nodes in a binary search tree.",group:"Data structures"}},{path:"/heap",name:"heap",component:Jx,meta:{label:"Heap",pitch:"Sift values up and down to keep the heap property.",group:"Data structures"}},{path:"/graph",name:"graph",component:v1,meta:{label:"Graph",pitch:"Traverse nodes and edges breadth- or depth-first.",group:"Algorithms",count:Object.keys(ya).length}},{path:"/mst",name:"mst",component:u$,meta:{label:"Union-Find & MST",pitch:"Merge disjoint sets, then grow a minimum spanning tree from them.",group:"Algorithms",count:Object.keys(wa).length}},{path:"/hashing",name:"hashing",component:tS,meta:{label:"Hashing",pitch:"Watch keys collide, probe, and rehash as the table fills up.",group:"Data structures",count:Object.keys(ka).length}},{path:"/concurrency",name:"concurrency",component:Lk,meta:{label:"Concurrency",pitch:"Find the exact thread interleaving that breaks the invariant.",group:"Systems and sandbox",count:Object.keys(ao).length}},{path:"/sandbox",name:"sandbox",component:sk,meta:{label:"Sandbox",pitch:"Write your own algorithm and watch it run, safely isolated.",group:"Systems and sandbox"}}],CS=Ft,AS=[{path:"/",name:"landing",component:Ty,meta:{label:"Home",pitch:""}},...Ft,{path:"/embed/:category",name:"embed",component:rS,meta:{label:"Embed",pitch:"",embed:!0}},{path:"/about",name:"about",component:SS,meta:{label:"About",pitch:""}},{path:"/:pathMatch(.*)*",name:"not-found",component:ES,meta:{label:"Page not found",pitch:""}}],bi=Zf({history:em("/algoviz/preview/claude-narration-accessibility/"),routes:AS,scrollBehavior(e,t,n){return n||(e.name===t.name?!1:{top:0})}}),TS={class:"relative"},OS=["aria-expanded","title"],MS={class:"hidden text-sm font-semibold sm:inline"},IS={class:"sr-only"},jS={class:"px-2 pb-1 pt-2 text-[0.65rem] font-semibold uppercase tracking-wider text-ink-faint"},RS=["aria-selected","tabindex","onClick"],DS=["data-theme"],LS={class:"min-w-0 flex-1"},NS={class:"block text-sm font-semibold text-ink"},PS={class:"block truncate text-xs text-ink-muted"},FS={key:0,"aria-hidden":"true",class:"shrink-0 text-accent"},BS=Q({__name:"ThemePicker",setup(e){const{theme:t,themes:n,setTheme:s}=gi(),o=N(!1),a=N(null),r=N(null),i=N(0),l=k(()=>n.find(v=>v.name===t.value)??n[0]),c=k(()=>{const v=[];for(const x of n){const _=v.find(E=>E.label===x.group);_?_.items.push(x):v.push({label:x.group,items:[x]})}return v}),d=k(()=>c.value.flatMap(v=>v.items));function u(v){const x=d.value.length;i.value=(v%x+x)%x,ns(()=>{var E,R;const _=(E=a.value)==null?void 0:E.querySelectorAll('[role="option"]');(R=_==null?void 0:_[i.value])==null||R.focus()})}function h(){o.value=!o.value,o.value&&u(d.value.findIndex(v=>v.name===t.value))}function p(v=!0){var x;o.value&&(o.value=!1,v&&((x=r.value)==null||x.focus()))}function g(v){s(v),p()}function b(v){switch(v.key){case"ArrowDown":v.preventDefault(),u(i.value+1);break;case"ArrowUp":v.preventDefault(),u(i.value-1);break;case"Home":v.preventDefault(),u(0);break;case"End":v.preventDefault(),u(d.value.length-1);break;case"Escape":v.preventDefault(),p();break}}function w(v){var _,E;const x=v.target;(_=a.value)!=null&&_.contains(x)||(E=r.value)!=null&&E.contains(x)||p(!1)}return Ee(o,v=>{v?document.addEventListener("pointerdown",w):document.removeEventListener("pointerdown",w)}),da(()=>document.removeEventListener("pointerdown",w)),(v,x)=>(y(),$("div",TS,[m("button",{ref_key:"trigger",ref:r,type:"button",class:"flex h-10 items-center gap-2 rounded-xl border border-line bg-surface px-3 text-ink-muted transition-colors hover:text-accent","aria-haspopup":"listbox","aria-expanded":o.value,title:`Theme: ${l.value.label}`,onClick:h},[x[0]||(x[0]=m("span",{class:"flex gap-0.5","aria-hidden":"true"},[m("i",{class:"h-4 w-1.5 rounded-sm bg-accent"}),m("i",{class:"h-4 w-1.5 rounded-sm bg-tone-probe"}),m("i",{class:"h-4 w-1.5 rounded-sm bg-tone-settled"})],-1)),m("span",MS,T(l.value.label),1),m("span",IS,"Change theme, currently "+T(l.value.label),1)],8,OS),o.value?(y(),$("div",{key:0,ref_key:"listbox",ref:a,role:"listbox","aria-label":"Theme",class:"absolute right-0 z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-line bg-surface-raised p-1.5 shadow-xl",onKeydown:b},[(y(!0),$(J,null,le(c.value,_=>(y(),$(J,{key:_.label},[m("p",jS,T(_.label),1),(y(!0),$(J,null,le(_.items,E=>{var R;return y(),$("button",{key:E.name,role:"option",type:"button","aria-selected":E.name===f(t),tabindex:((R=d.value[i.value])==null?void 0:R.name)===E.name?0:-1,class:"flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-surface-alt focus:bg-surface-alt focus:outline-none",onClick:H=>g(E.name)},[m("span",{"data-theme":E.name,class:"flex shrink-0 gap-px overflow-hidden rounded-md border border-line bg-canvas p-1","aria-hidden":"true"},[...x[1]||(x[1]=[m("i",{class:"h-5 w-2 rounded-sm bg-surface"},null,-1),m("i",{class:"h-5 w-2 rounded-sm bg-accent"},null,-1),m("i",{class:"h-5 w-2 rounded-sm bg-tone-probe"},null,-1),m("i",{class:"h-5 w-2 rounded-sm bg-tone-settled"},null,-1)])],8,DS),m("span",LS,[m("span",NS,T(E.label),1),m("span",PS,T(E.blurb),1)]),E.name===f(t)?(y(),$("span",FS,"✓")):se("",!0)],8,RS)}),128))],64))),128))],544)):se("",!0)]))}}),VS={class:"mt-12 border-t border-line"},HS={"aria-labelledby":"footer-about",class:"max-w-sm"},zS={"aria-labelledby":"footer-explore"},US={class:"grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3"},qS={"aria-labelledby":"footer-contact"},KS={class:"space-y-2"},WS=["href"],GS=["href"],YS=["href"],XS={key:0,"aria-labelledby":"footer-projects"},JS={class:"space-y-2"},QS=["href"],ZS={key:0,class:"block text-xs text-ink-faint"},Ns="text-ink-muted transition-colors hover:text-accent",Ao="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-faint",e2=Q({__name:"SiteFooter",setup(e){return(t,n)=>(y(),$("footer",VS,[m("div",{class:ee(["mx-auto grid max-w-7xl gap-x-8 gap-y-8 px-4 py-8 text-sm sm:grid-cols-2 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_minmax(0,1fr)]",f(Js).length?"xl:grid-cols-[2fr_3fr_1fr_1fr]":""])},[m("section",HS,[m("h2",{id:"footer-about",class:ee(Ao)},"About"),n[1]||(n[1]=m("p",{class:"text-ink-muted"}," AlgoViz runs real algorithms on real data and shows you every step. It is free, needs no account, and its code is open to read. ",-1)),A(f(It),{to:"/about",class:"mt-3 inline-block font-semibold text-accent hover:underline"},{default:O(()=>[...n[0]||(n[0]=[I("More about AlgoViz",-1)])]),_:1})]),m("nav",zS,[m("h2",{id:"footer-explore",class:ee(Ao)},"Explore"),m("ul",US,[(y(!0),$(J,null,le(f(Ft),s=>(y(),$("li",{key:s.path},[A(f(It),{to:s.path,class:ee(Ns)},{default:O(()=>{var o;return[I(T((o=s.meta)==null?void 0:o.label),1)]}),_:2},1032,["to"])]))),128))])]),m("section",qS,[m("h2",{id:"footer-contact",class:ee(Ao)},"Contact"),m("ul",KS,[m("li",null,[m("a",{href:f(Zo),class:ee(Ns)},"Source code",8,WS)]),m("li",null,[m("a",{href:f(xd),class:ee(Ns)},"Ask or report a problem",8,GS)]),(y(!0),$(J,null,le(f(Pr),s=>(y(),$("li",{key:s.href},[m("a",{href:s.href,class:ee(Ns)},T(s.label),9,YS)]))),128))])]),f(Js).length?(y(),$("section",XS,[m("h2",{id:"footer-projects",class:ee(Ao)},"Other projects"),m("ul",JS,[(y(!0),$(J,null,le(f(Js),s=>(y(),$("li",{key:s.href},[m("a",{href:s.href,class:ee(Ns)},T(s.label),9,QS),s.note?(y(),$("span",ZS,T(s.note),1)):se("",!0)]))),128))])])):se("",!0)],2)]))}}),t2={class:"mt-10 max-w-3xl","aria-labelledby":"about-category"},n2={id:"about-category",class:"font-display text-xl font-bold text-ink"},s2=Q({__name:"AboutCategory",props:{page:{}},setup(e){return(t,n)=>(y(),$("section",t2,[m("h2",n2,T(e.page.heading),1),(y(!0),$(J,null,le(e.page.about,s=>(y(),$("p",{key:s,class:"mt-3 text-base text-ink-muted"},T(s),1))),128))]))}}),Ot=(e,t,n)=>({path:e,heading:t,title:`${t} | ${Qo}`,...n}),kd={path:"/",heading:Qo,title:`${Qo}: watch algorithms run step by step`,description:"Play, pause and step backwards through sorting, searching, pathfinding, graph, dynamic programming, hashing and concurrency algorithms, on data you choose.",about:["AlgoViz shows how algorithms run, one comparison, swap or visit at a time. You can change the data, step backwards, and share the exact run as a link."]},$d=Ot("/about","About AlgoViz",{description:"What AlgoViz is, how to use it with a keyboard, how to share or embed a run, and how to get in touch.",about:[]}),vi={sorting:Ot("/sorting","Sorting algorithm visualizer",{description:"Watch bubble, insertion, merge, quick, heap, shell, comb, counting and radix sort run step by step, compare two side by side, and read the code as it runs.",about:["Sorting puts a list in order. The algorithms here get there in very different ways: bubble and insertion sort move values one place at a time, merge and quick sort split the list and solve the halves, and counting and radix sort never compare two values at all.","Run two of them on the same data to see the difference for yourself. On a short or nearly sorted list the simple ones often win. On a long shuffled list they fall far behind."]}),searching:Ot("/searching","Searching algorithm visualizer",{description:"See how linear, binary, jump, interpolation and exponential search look for a value, and count how many checks each one needs.",about:["Searching asks whether a value is in a list and where. Linear search checks every place in turn. The others need a sorted list, and use that order to skip most of it.","Try the same target with each one. Binary search halves what is left on every check, so even a list twice as long costs it only one more."]}),dp:Ot("/dp","Dynamic programming visualizer",{description:"Fill the table for knapsack, coin change, longest common subsequence, edit distance and more, with arrows showing which cells each answer came from.",about:["Dynamic programming solves a problem by solving smaller versions of it once and writing the answers in a table. Each new cell reads a few cells that are already filled.","The arrows show exactly which ones. When the table is full, the traceback walks back through it to recover the choices behind the answer."]}),pathfinding:Ot("/pathfinding","Pathfinding visualizer",{description:"Draw walls on a grid and watch BFS, DFS, Dijkstra, A*, Bellman-Ford and Floyd-Warshall look for a way through.",about:["Pathfinding looks for a route from one place to another. On this grid every step costs the same, so breadth-first search and Dijkstra both find a shortest path, and depth-first search finds a path that is often much longer.","A* adds a guess at the distance left, which steers it toward the goal. It finds a path of the same length, usually after visiting far fewer cells."]}),bst:Ot("/bst","Binary search tree visualizer",{description:"Insert, search for and delete values in a binary search tree, and watch each comparison choose left or right.",about:["A binary search tree keeps smaller values to the left of each node and larger ones to the right, so each comparison rules out one whole side.","Its shape depends on the order the values arrive in. Insert values that are already sorted and the tree becomes a long line, where every search has to walk all of it."]}),heap:Ot("/heap","Binary heap visualizer",{description:"Insert into and extract from a min heap or a max heap, and see the tree and the array behind it change together.",about:["A heap keeps its smallest value (or its largest) at the top, ready to take. It does not keep the rest in order, which is why it is cheap to maintain.","It is stored as a plain array: the children of position i are at 2i + 1 and 2i + 2. Priority queues and heap sort are both built on it."]}),graph:Ot("/graph","Graph traversal visualizer",{description:"Step through breadth-first and depth-first traversal, cycle detection and the bipartite check on a graph you can regenerate.",about:["A graph is a set of points and the links between them. Breadth-first traversal visits everything one link away, then two, and so on. Depth-first traversal follows one route as far as it goes before turning back.","Many other questions are answered by the same walk. Finding a cycle, or checking whether the points split into two groups, takes only a little extra bookkeeping."]}),mst:Ot("/mst","Union-Find and minimum spanning tree visualizer",{description:"See how Kruskal's and Prim's algorithms choose the cheapest links that connect a graph, and how union-find keeps track of the groups.",about:["A minimum spanning tree connects every point for the lowest total cost. Kruskal's algorithm takes the cheapest link anywhere that joins two separate groups. Prim's grows one group outward from a starting point.",`Union-find is the structure that answers "are these two already connected?" almost instantly, which is what makes Kruskal's rule practical.`]}),hashing:Ot("/hashing","Hash table visualizer",{description:"Watch keys collide, probe and rehash with separate chaining, linear probing, quadratic probing and double hashing.",about:["A hash table turns a key into a position, so it can usually find a value without searching. Trouble starts when two keys land on the same position.","Each strategy handles that differently. Choose the weak hash function or fill the table up to see how quickly the fast case disappears."]}),concurrency:Ot("/concurrency","Race condition visualizer",{description:"Find the exact order of thread steps that breaks a program. Small programs are checked in every possible order, and each one can be replayed.",about:["Two threads running the same correct code can still give a wrong answer, depending on whose step comes first. That is a race condition, and it is hard to find by testing because it may show up only once in a while.","This page tries every possible order and lists the ones that break the rule, so you can replay a bug that would otherwise depend on luck."]}),sandbox:Ot("/sandbox","Algorithm sandbox",{description:"Write your own sorting algorithm in JavaScript and watch it run step by step, kept apart from the rest of the page.",about:["Write a generator function that yields a snapshot of the array whenever you want a frame drawn. AlgoViz plays the snapshots back with the same controls as every other page.","Your code is kept in the link, so you can share a finished algorithm by copying the address. It runs in an isolated frame that cannot reach this page or your data."]})},o2=`Page not found | ${Qo}`;[...Object.values(vi)];const a2={key:0,class:"border-b border-line"},r2={class:"mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4"},i2={key:1,class:"border-b border-line","aria-label":"Categories"},l2={class:"mx-auto max-w-7xl px-4 sm:px-6"},c2={key:0,class:"sr-only"},u2=Q({__name:"App",setup(e){const t=Ts(),n=oi(),s=k(()=>vi[String(n.name)]),o=N(null);return Ee(()=>n.path,async()=>{var r;await ns();const a=(r=o.value)==null?void 0:r.querySelector('[aria-current="page"]');!a||!o.value||(o.value.scrollLeft=a.offsetLeft-(o.value.clientWidth-a.offsetWidth)/2)},{immediate:!0}),(a,r)=>(y(),$("div",{class:ee(f(t)?"":"min-h-screen")},[f(t)?se("",!0):(y(),$("header",a2,[m("div",r2,[A(f(It),{to:"/",class:"group flex items-baseline gap-2.5"},{default:O(()=>[...r[0]||(r[0]=[m("span",{class:"font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl"},"AlgoViz",-1),m("span",{"aria-hidden":"true",class:"hidden h-4 w-px bg-line-strong sm:block"},null,-1),m("span",{class:"hidden text-2xs uppercase text-ink-faint sm:inline"}," Algorithm Visualizer ",-1)])]),_:1}),A(BS)])])),f(t)?se("",!0):(y(),$("nav",i2,[m("div",l2,[m("ul",{ref_key:"tabs",ref:o,class:"av-tabs relative -mb-px flex gap-1 overflow-x-auto"},[(y(!0),$(J,null,le(f(Ft),i=>(y(),$("li",{key:i.path,class:"shrink-0"},[A(f(It),{to:i.path,class:ee(["block whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-semibold transition-colors",f(n).name===i.name?"border-accent text-accent":"border-transparent text-ink-muted hover:border-line-strong hover:text-ink"])},{default:O(()=>{var l;return[I(T((l=i.meta)==null?void 0:l.label),1)]}),_:2},1032,["to","class"])]))),128))],512)])])),m("main",{class:ee(f(t)?"p-3":"mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6")},[s.value?(y(),$("h1",c2,T(s.value.heading),1)):se("",!0),A(f(wu)),s.value?(y(),Y(s2,{key:1,page:s.value},null,8,["page"])):se("",!0)],2),f(t)?se("",!0):(y(),Y(e2,{key:2}))],2))}});function d2(e){if(e.name==="landing")return kd;if(e.name==="about")return $d;const t=e.name==="embed"?e.params.category:e.name;return vi[String(t??"")]??null}function h2(e){e.afterEach((t,n)=>{var o,a;if(n.matched.length&&t.name===n.name)return;const s=d2(t);document.title=(s==null?void 0:s.title)??o2,s&&((o=document.querySelector('meta[name="description"]'))==null||o.setAttribute("content",s.description),(a=document.querySelector('link[rel="canonical"]'))==null||a.setAttribute("href","https://jatin389.github.io/algoviz/"+(s.path==="/"?"":`${s.path.slice(1)}/`)))})}gi().initTheme();const p2=new Set(Ft.map(e=>e.name));Fu().trackLastVisited(bi,e=>p2.has(e));h2(bi);Kp(u2).use(bi).mount("#app");
