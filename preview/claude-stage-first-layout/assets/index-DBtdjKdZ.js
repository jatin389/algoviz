var nd=Object.defineProperty;var sd=(e,t,n)=>t in e?nd(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var nn=(e,t,n)=>sd(e,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();/**
* @vue/shared v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Sr(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const Ce={},cs=[],en=()=>{},Ll=()=>!1,Uo=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),zo=e=>e.startsWith("onUpdate:"),et=Object.assign,$r=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},od=Object.prototype.hasOwnProperty,je=(e,t)=>od.call(e,t),me=Array.isArray,us=e=>eo(e)==="[object Map]",qo=e=>eo(e)==="[object Set]",ri=e=>eo(e)==="[object Date]",we=e=>typeof e=="function",Be=e=>typeof e=="string",Bt=e=>typeof e=="symbol",Ie=e=>e!==null&&typeof e=="object",Nl=e=>(Ie(e)||we(e))&&we(e.then)&&we(e.catch),Pl=Object.prototype.toString,eo=e=>Pl.call(e),ad=e=>eo(e).slice(8,-1),Fl=e=>eo(e)==="[object Object]",Er=e=>Be(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Ds=Sr(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Ko=e=>{const t=Object.create(null);return n=>t[n]||(t[n]=e(n))},rd=/-\w/g,ht=Ko(e=>e.replace(rd,t=>t.slice(1).toUpperCase())),id=/\B([A-Z])/g,wn=Ko(e=>e.replace(id,"-$1").toLowerCase()),Wo=Ko(e=>e.charAt(0).toUpperCase()+e.slice(1)),ma=Ko(e=>e?`on${Wo(e)}`:""),st=(e,t)=>!Object.is(e,t),xo=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Bl=(e,t,n,s=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:s,value:n})},Go=e=>{const t=parseFloat(e);return isNaN(t)?e:t};let ii;const Yo=()=>ii||(ii=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function At(e){if(me(e)){const t={};for(let n=0;n<e.length;n++){const s=e[n],o=Be(s)?dd(s):At(s);if(o)for(const a in o)t[a]=o[a]}return t}else if(Be(e)||Ie(e))return e}const ld=/;(?![^(]*\))/g,cd=/:([^]+)/,ud=/\/\*[^]*?\*\//g;function dd(e){const t={};return e.replace(ud,"").split(ld).forEach(n=>{if(n){const s=n.split(cd);s.length>1&&(t[s[0].trim()]=s[1].trim())}}),t}function ue(e){let t="";if(Be(e))t=e;else if(me(e))for(let n=0;n<e.length;n++){const s=ue(e[n]);s&&(t+=s+" ")}else if(Ie(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const pd="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",hd=Sr(pd);function Hl(e){return!!e||e===""}function fd(e,t){if(e.length!==t.length)return!1;let n=!0;for(let s=0;n&&s<e.length;s++)n=to(e[s],t[s]);return n}function to(e,t){if(e===t)return!0;let n=ri(e),s=ri(t);if(n||s)return n&&s?e.getTime()===t.getTime():!1;if(n=Bt(e),s=Bt(t),n||s)return e===t;if(n=me(e),s=me(t),n||s)return n&&s?fd(e,t):!1;if(n=Ie(e),s=Ie(t),n||s){if(!n||!s)return!1;const o=Object.keys(e).length,a=Object.keys(t).length;if(o!==a)return!1;for(const r in e){const i=e.hasOwnProperty(r),l=t.hasOwnProperty(r);if(i&&!l||!i&&l||!to(e[r],t[r]))return!1}}return String(e)===String(t)}function md(e,t){return e.findIndex(n=>to(n,t))}const Vl=e=>!!(e&&e.__v_isRef===!0),j=e=>Be(e)?e:e==null?"":me(e)||Ie(e)&&(e.toString===Pl||!we(e.toString))?Vl(e)?j(e.value):JSON.stringify(e,Ul,2):String(e),Ul=(e,t)=>Vl(t)?Ul(e,t.value):us(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[s,o],a)=>(n[ga(s,a)+" =>"]=o,n),{})}:qo(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>ga(n))}:Bt(t)?ga(t):Ie(t)&&!me(t)&&!Fl(t)?String(t):t,ga=(e,t="")=>{var n;return Bt(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ke;class gd{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Ke&&(Ke.active?(this.parent=Ke,this.index=(Ke.scopes||(Ke.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const s=this.scopes.slice();for(t=0,n=s.length;t<n;t++)s[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const o=this.scopes.slice();for(t=0,n=o.length;t<n;t++)o[t].resume()}const s=this.effects.slice();for(t=0,n=s.length;t<n;t++)s[t].resume()}}run(t){if(this._active){const n=Ke;try{return Ke=this,t()}finally{Ke=n}}}on(){++this._on===1&&(this.prevScope=Ke,Ke=this)}off(){if(this._on>0&&--this._on===0){if(Ke===this)Ke=this.prevScope;else{let t=Ke;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const o=this.scopes.slice();for(n=0,s=o.length;n<s;n++)o[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}}function bd(){return Ke}function Xo(e,t=!1){Ke&&Ke.cleanups.push(e)}let Le;const ba=new WeakSet;class zl{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ke&&(Ke.active?Ke.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ba.has(this)&&(ba.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Kl(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,li(this),Wl(this);const t=Le,n=Lt;Le=this,Lt=!0;try{return this.fn()}finally{Gl(this),Le=t,Lt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Ar(t);this.deps=this.depsTail=void 0,li(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ba.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Va(this)&&this.run()}get dirty(){return Va(this)}}let ql=0,Ls,Ns;function Kl(e,t=!1){if(e.flags|=8,t){e.next=Ns,Ns=e;return}e.next=Ls,Ls=e}function _r(){ql++}function Cr(){if(--ql>0)return;if(Ns){let t=Ns;for(Ns=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Ls;){let t=Ls;for(Ls=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(s){e||(e=s)}t=n}}if(e)throw e}function Wl(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Gl(e){let t,n=e.depsTail,s=n;for(;s;){const o=s.prevDep;s.version===-1?(s===n&&(n=o),Ar(s),vd(s)):t=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=o}e.deps=t,e.depsTail=n}function Va(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Yl(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Yl(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===qs)||(e.globalVersion=qs,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Va(e))))return;e.flags|=2;const t=e.dep,n=Le,s=Lt;Le=e,Lt=!0;try{Wl(e);const o=e.fn(e._value);(t.version===0||st(o,e._value))&&(e.flags|=128,e._value=o,t.version++)}catch(o){throw t.version++,o}finally{Le=n,Lt=s,Gl(e),e.flags&=-3}}function Ar(e,t=!1){const{dep:n,prevSub:s,nextSub:o}=e;if(s&&(s.nextSub=o,e.prevSub=void 0),o&&(o.prevSub=s,e.nextSub=void 0),n.subs===e&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let a=n.computed.deps;a;a=a.nextDep)Ar(a,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function vd(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Lt=!0;const Xl=[];function fn(){Xl.push(Lt),Lt=!1}function mn(){const e=Xl.pop();Lt=e===void 0?!0:e}function li(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=Le;Le=void 0;try{t()}finally{Le=n}}}let qs=0;class yd{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Jo{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Le||!Lt||Le===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Le)n=this.activeLink=new yd(Le,this),Le.deps?(n.prevDep=Le.depsTail,Le.depsTail.nextDep=n,Le.depsTail=n):Le.deps=Le.depsTail=n,Jl(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Le.depsTail,n.nextDep=void 0,Le.depsTail.nextDep=n,Le.depsTail=n,Le.deps===n&&(Le.deps=s)}return n}trigger(t){this.version++,qs++,this.notify(t)}notify(t){_r();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Cr()}}}function Jl(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let s=t.deps;s;s=s.nextDep)Jl(s)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const Ua=new WeakMap,Kn=Symbol(""),za=Symbol(""),Ks=Symbol("");function ct(e,t,n){if(Lt&&Le){let s=Ua.get(e);s||Ua.set(e,s=new Map);let o=s.get(n);o||(s.set(n,o=new Jo),o.map=s,o.key=n),o.track()}}function un(e,t,n,s,o,a){const r=Ua.get(e);if(!r){qs++;return}const i=l=>{l&&l.trigger()};if(_r(),t==="clear")r.forEach(i);else{const l=me(e),c=l&&Er(n);if(l&&n==="length"){const u=Number(s);r.forEach((d,p)=>{(p==="length"||p===Ks||!Bt(p)&&p>=u)&&i(d)})}else switch((n!==void 0||r.has(void 0))&&i(r.get(n)),c&&i(r.get(Ks)),t){case"add":l?c&&i(r.get("length")):(i(r.get(Kn)),us(e)&&i(r.get(za)));break;case"delete":l||(i(r.get(Kn)),us(e)&&i(r.get(za)));break;case"set":us(e)&&i(r.get(Kn));break}}Cr()}function ns(e){const t=Me(e);return t===e?t:(ct(t,"iterate",Ks),Mt(e)?t:t.map(Ht))}function Qo(e){return ct(e=Me(e),"iterate",Ks),e}function Jt(e,t){return gn(e)?gs(Wn(e)?Ht(t):t):Ht(t)}const wd={__proto__:null,[Symbol.iterator](){return va(this,Symbol.iterator,e=>Jt(this,e))},concat(...e){return ns(this).concat(...e.map(t=>me(t)?ns(t):t))},entries(){return va(this,"entries",e=>(e[1]=Jt(this,e[1]),e))},every(e,t){return sn(this,"every",e,t,void 0,arguments)},filter(e,t){return sn(this,"filter",e,t,n=>n.map(s=>Jt(this,s)),arguments)},find(e,t){return sn(this,"find",e,t,n=>Jt(this,n),arguments)},findIndex(e,t){return sn(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return sn(this,"findLast",e,t,n=>Jt(this,n),arguments)},findLastIndex(e,t){return sn(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return sn(this,"forEach",e,t,void 0,arguments)},includes(...e){return ya(this,"includes",e)},indexOf(...e){return ya(this,"indexOf",e)},join(e){return ns(this).join(e)},lastIndexOf(...e){return ya(this,"lastIndexOf",e)},map(e,t){return sn(this,"map",e,t,void 0,arguments)},pop(){return Cs(this,"pop")},push(...e){return Cs(this,"push",e)},reduce(e,...t){return ci(this,"reduce",e,t)},reduceRight(e,...t){return ci(this,"reduceRight",e,t)},shift(){return Cs(this,"shift")},some(e,t){return sn(this,"some",e,t,void 0,arguments)},splice(...e){return Cs(this,"splice",e)},toReversed(){return ns(this).toReversed()},toSorted(e){return ns(this).toSorted(e)},toSpliced(...e){return ns(this).toSpliced(...e)},unshift(...e){return Cs(this,"unshift",e)},values(){return va(this,"values",e=>Jt(this,e))}};function va(e,t,n){const s=Qo(e),o=s[t]();return s!==e&&!Mt(e)&&(o._next=o.next,o.next=()=>{const a=o._next();return a.done||(a.value=n(a.value)),a}),o}const xd=Array.prototype;function sn(e,t,n,s,o,a){const r=Qo(e),i=r!==e&&!Mt(e),l=r[t];if(l!==xd[t]){const d=l.apply(e,a);return i?Ht(d):d}let c=n;r!==e&&(i?c=function(d,p){return n.call(this,Jt(e,d),p,e)}:n.length>2&&(c=function(d,p){return n.call(this,d,p,e)}));const u=l.call(r,c,s);return i&&o?o(u):u}function ci(e,t,n,s){const o=Qo(e),a=o!==e&&!Mt(e);let r=n,i=!1;o!==e&&(a?(i=s.length===0,r=function(c,u,d){return i&&(i=!1,c=Jt(e,c)),n.call(this,c,Jt(e,u),d,e)}):n.length>3&&(r=function(c,u,d){return n.call(this,c,u,d,e)}));const l=o[t](r,...s);return i?Jt(e,l):l}function ya(e,t,n){const s=Me(e);ct(s,"iterate",Ks);const o=s[t](...n);return(o===-1||o===!1)&&Mr(n[0])?(n[0]=Me(n[0]),s[t](...n)):o}function Cs(e,t,n=[]){fn(),_r();const s=Me(e)[t].apply(e,n);return Cr(),mn(),s}const kd=Sr("__proto__,__v_isRef,__isVue"),Ql=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Bt));function Sd(e){Bt(e)||(e=String(e));const t=Me(this);return ct(t,"has",e),t.hasOwnProperty(e)}class Zl{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,s){if(n==="__v_skip")return t.__v_skip;const o=this._isReadonly,a=this._isShallow;if(n==="__v_isReactive")return!o;if(n==="__v_isReadonly")return o;if(n==="__v_isShallow")return a;if(n==="__v_raw")return s===(o?a?Id:sc:a?nc:tc).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(s)?t:void 0;const r=me(t);if(!o){let l;if(r&&(l=wd[n]))return l;if(n==="hasOwnProperty")return Sd}const i=Reflect.get(t,n,ft(t)?t:s);if((Bt(n)?Ql.has(n):kd(n))||(o||ct(t,"get",n),a))return i;if(ft(i)){const l=r&&Er(n)?i:i.value;return o&&Ie(l)?Ka(l):l}return Ie(i)?o?Ka(i):Ne(i):i}}class ec extends Zl{constructor(t=!1){super(!1,t)}set(t,n,s,o){let a=t[n];const r=me(t)&&Er(n);if(!this._isShallow){const c=gn(a);if(!Mt(s)&&!gn(s)&&(a=Me(a),s=Me(s)),!r&&ft(a)&&!ft(s))return c||(a.value=s),!0}const i=r?Number(n)<t.length:je(t,n),l=Reflect.set(t,n,s,ft(t)?t:o);return t===Me(o)&&l&&(i?st(s,a)&&un(t,"set",n,s):un(t,"add",n,s)),l}deleteProperty(t,n){const s=je(t,n);t[n];const o=Reflect.deleteProperty(t,n);return o&&s&&un(t,"delete",n,void 0),o}has(t,n){const s=Reflect.has(t,n);return(!Bt(n)||!Ql.has(n))&&ct(t,"has",n),s}ownKeys(t){return ct(t,"iterate",me(t)?"length":Kn),Reflect.ownKeys(t)}}class $d extends Zl{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const Ed=new ec,_d=new $d,Cd=new ec(!0);const qa=e=>e,io=e=>Reflect.getPrototypeOf(e);function Ad(e,t,n){return function(...s){const o=this.__v_raw,a=Me(o),r=us(a),i=e==="entries"||e===Symbol.iterator&&r,l=e==="keys"&&r,c=o[e](...s),u=n?qa:t?gs:Ht;return!t&&ct(a,"iterate",l?za:Kn),et(Object.create(c),{next(){const{value:d,done:p}=c.next();return p?{value:d,done:p}:{value:i?[u(d[0]),u(d[1])]:u(d),done:p}}})}}function lo(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Td(e,t){const n={get(o){const a=this.__v_raw,r=Me(a),i=Me(o);e||(st(o,i)&&ct(r,"get",o),ct(r,"get",i));const{has:l}=io(r),c=t?qa:e?gs:Ht;if(l.call(r,o))return c(a.get(o));if(l.call(r,i))return c(a.get(i));a!==r&&a.get(o)},get size(){const o=this.__v_raw;return!e&&ct(Me(o),"iterate",Kn),o.size},has(o){const a=this.__v_raw,r=Me(a),i=Me(o);return e||(st(o,i)&&ct(r,"has",o),ct(r,"has",i)),o===i?a.has(o):a.has(o)||a.has(i)},forEach(o,a){const r=this,i=r.__v_raw,l=Me(i),c=t?qa:e?gs:Ht;return!e&&ct(l,"iterate",Kn),i.forEach((u,d)=>o.call(a,c(u),c(d),r))}};return et(n,e?{add:lo("add"),set:lo("set"),delete:lo("delete"),clear:lo("clear")}:{add(o){const a=Me(this),r=io(a),i=Me(o),l=!t&&!Mt(o)&&!gn(o)?i:o;return r.has.call(a,l)||st(o,l)&&r.has.call(a,o)||st(i,l)&&r.has.call(a,i)||(a.add(l),un(a,"add",l,l)),this},set(o,a){!t&&!Mt(a)&&!gn(a)&&(a=Me(a));const r=Me(this),{has:i,get:l}=io(r);let c=i.call(r,o);c||(o=Me(o),c=i.call(r,o));const u=l.call(r,o);return r.set(o,a),c?st(a,u)&&un(r,"set",o,a):un(r,"add",o,a),this},delete(o){const a=Me(this),{has:r,get:i}=io(a);let l=r.call(a,o);l||(o=Me(o),l=r.call(a,o)),i&&i.call(a,o);const c=a.delete(o);return l&&un(a,"delete",o,void 0),c},clear(){const o=Me(this),a=o.size!==0,r=o.clear();return a&&un(o,"clear",void 0,void 0),r}}),["keys","values","entries",Symbol.iterator].forEach(o=>{n[o]=Ad(o,e,t)}),n}function Tr(e,t){const n=Td(e,t);return(s,o,a)=>o==="__v_isReactive"?!e:o==="__v_isReadonly"?e:o==="__v_raw"?s:Reflect.get(je(n,o)&&o in s?n:s,o,a)}const Od={get:Tr(!1,!1)},Md={get:Tr(!1,!0)},jd={get:Tr(!0,!1)};const tc=new WeakMap,nc=new WeakMap,sc=new WeakMap,Id=new WeakMap;function Rd(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Ne(e){return gn(e)?e:Or(e,!1,Ed,Od,tc)}function oc(e){return Or(e,!1,Cd,Md,nc)}function Ka(e){return Or(e,!0,_d,jd,sc)}function Or(e,t,n,s,o){if(!Ie(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const a=o.get(e);if(a)return a;const r=Rd(ad(e));if(r===0)return e;const i=new Proxy(e,r===2?s:n);return o.set(e,i),i}function Wn(e){return gn(e)?Wn(e.__v_raw):!!(e&&e.__v_isReactive)}function gn(e){return!!(e&&e.__v_isReadonly)}function Mt(e){return!!(e&&e.__v_isShallow)}function Mr(e){return e?!!e.__v_raw:!1}function Me(e){const t=e&&e.__v_raw;return t?Me(t):e}function Dd(e){return!je(e,"__v_skip")&&Object.isExtensible(e)&&Bl(e,"__v_skip",!0),e}const Ht=e=>Ie(e)?Ne(e):e,gs=e=>Ie(e)?Ka(e):e;function ft(e){return e?e.__v_isRef===!0:!1}function L(e){return ac(e,!1)}function jr(e){return ac(e,!0)}function ac(e,t){return ft(e)?e:new Ld(e,t)}class Ld{constructor(t,n){this.dep=new Jo,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Me(t),this._value=n?t:Ht(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,s=this.__v_isShallow||Mt(t)||gn(t);t=s?t:Me(t),st(t,n)&&(this._rawValue=t,this._value=s?t:Ht(t),this.dep.trigger())}}function f(e){return ft(e)?e.value:e}const Nd={get:(e,t,n)=>t==="__v_raw"?e:f(Reflect.get(e,t,n)),set:(e,t,n,s)=>{const o=e[t];return ft(o)&&!ft(n)?(o.value=n,!0):Reflect.set(e,t,n,s)}};function rc(e){return Wn(e)?e:new Proxy(e,Nd)}class Pd{constructor(t){this.__v_isRef=!0,this._value=void 0;const n=this.dep=new Jo,{get:s,set:o}=t(n.track.bind(n),n.trigger.bind(n));this._get=s,this._set=o}get value(){return this._value=this._get()}set value(t){this._set(t)}}function Fd(e){return new Pd(e)}class Bd{constructor(t,n,s){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Jo(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=qs-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Le!==this)return Kl(this,!0),!0}get value(){const t=this.dep.track();return Yl(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Hd(e,t,n=!1){let s,o;return we(e)?s=e:(s=e.get,o=e.set),new Bd(s,o,n)}const co={},_o=new WeakMap;let Hn;function Vd(e,t=!1,n=Hn){if(n){let s=_o.get(n);s||_o.set(n,s=[]),s.push(e)}}function Ud(e,t,n=Ce){const{immediate:s,deep:o,once:a,scheduler:r,augmentJob:i,call:l}=n,c=E=>o?E:Mt(E)||o===!1||o===0?dn(E,1):dn(E);let u,d,p,h,v=!1,b=!1;if(ft(e)?(d=()=>e.value,v=Mt(e)):Wn(e)?(d=()=>c(e),v=!0):me(e)?(b=!0,v=e.some(E=>Wn(E)||Mt(E)),d=()=>e.map(E=>{if(ft(E))return E.value;if(Wn(E))return c(E);if(we(E))return l?l(E,2):E()})):we(e)?t?d=l?()=>l(e,2):e:d=()=>{if(p){fn();try{p()}finally{mn()}}const E=Hn;Hn=u;try{return l?l(e,3,[h]):e(h)}finally{Hn=E}}:d=en,t&&o){const E=d,O=o===!0?1/0:o;d=()=>dn(E(),O)}const y=bd(),g=()=>{u.stop(),y&&y.active&&$r(y.effects,u)};if(a&&t){const E=t;t=(...O)=>{const N=E(...O);return g(),N}}let x=b?new Array(e.length).fill(co):co;const S=E=>{if(!(!(u.flags&1)||!u.dirty&&!E))if(t){const O=u.run();if(E||o||v||(b?O.some((N,U)=>st(N,x[U])):st(O,x))){p&&p();const N=Hn;Hn=u;try{const U=[O,x===co?void 0:b&&x[0]===co?[]:x,h];x=O,l?l(t,3,U):t(...U)}finally{Hn=N}}}else u.run()};return i&&i(S),u=new zl(d),u.scheduler=r?()=>r(S,!1):S,h=E=>Vd(E,!1,u),p=u.onStop=()=>{const E=_o.get(u);if(E){if(l)l(E,4);else for(const O of E)O();_o.delete(u)}},t?s?S(!0):x=u.run():r?r(S.bind(null,!0),!0):u.run(),g.pause=u.pause.bind(u),g.resume=u.resume.bind(u),g.stop=g,g}function dn(e,t=1/0,n){if(t<=0||!Ie(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,ft(e))dn(e.value,t,n);else if(me(e))for(let s=0;s<e.length;s++)dn(e[s],t,n);else if(qo(e)||us(e))e.forEach(s=>{dn(s,t,n)});else if(Fl(e)){for(const s in e)dn(e[s],t,n);for(const s of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,s)&&dn(e[s],t,n)}return e}/**
* @vue/runtime-core v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function no(e,t,n,s){try{return s?e(...s):e()}catch(o){Zo(o,t,n)}}function Vt(e,t,n,s){if(we(e)){const o=no(e,t,n,s);return o&&Nl(o)&&o.catch(a=>{Zo(a,t,n)}),o}if(me(e)){const o=[];for(let a=0;a<e.length;a++)o.push(Vt(e[a],t,n,s));return o}}function Zo(e,t,n,s=!0){const o=t?t.vnode:null,{errorHandler:a,throwUnhandledErrorInProduction:r}=t&&t.appContext.config||Ce;if(t){let i=t.parent;const l=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;i;){const u=i.ec;if(u){for(let d=0;d<u.length;d++)if(u[d](e,l,c)===!1)return}i=i.parent}if(a){fn(),no(a,null,10,[e,l,c]),mn();return}}zd(e,n,o,s,r)}function zd(e,t,n,s=!0,o=!1){if(o)throw e;console.error(e)}const vt=[];let Xt=-1;const ds=[];let On=null,os=0;const ic=Promise.resolve();let Co=null;function Zn(e){const t=Co||ic;return e?t.then(this?e.bind(this):e):t}function qd(e){let t=Xt+1,n=vt.length;for(;t<n;){const s=t+n>>>1,o=vt[s],a=Ws(o);a<e||a===e&&o.flags&2?t=s+1:n=s}return t}function Ir(e){if(!(e.flags&1)){const t=Ws(e),n=vt[vt.length-1];!n||!(e.flags&2)&&t>=Ws(n)?vt.push(e):vt.splice(qd(t),0,e),e.flags|=1,lc()}}function lc(){Co||(Co=ic.then(uc))}function Kd(e){me(e)?ds.push(...e):On&&e.id===-1?On.splice(os+1,0,e):e.flags&1||(ds.push(e),e.flags|=1),lc()}function ui(e,t,n=Xt+1){for(;n<vt.length;n++){const s=vt[n];if(s&&s.flags&2){if(e&&s.id!==e.uid)continue;vt.splice(n,1),n--,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function cc(e){if(ds.length){const t=[...new Set(ds)].sort((n,s)=>Ws(n)-Ws(s));if(ds.length=0,On){On.push(...t);return}for(On=t,os=0;os<On.length;os++){const n=On[os];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}On=null,os=0}}const Ws=e=>e.id==null?e.flags&2?-1:1/0:e.id;function uc(e){try{for(Xt=0;Xt<vt.length;Xt++){const t=vt[Xt];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),no(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Xt<vt.length;Xt++){const t=vt[Xt];t&&(t.flags&=-2)}Xt=-1,vt.length=0,cc(),Co=null,(vt.length||ds.length)&&uc()}}let rt=null,dc=null;function Ao(e){const t=rt;return rt=e,dc=e&&e.type.__scopeId||null,t}function T(e,t=rt,n){if(!t||e._n)return e;const s=(...o)=>{s._d&&jo(-1);const a=Ao(t),r=hn.length;let i;try{i=e(...o)}finally{for(let l=hn.length;l>r;l--)Fr();Ao(a),s._d&&jo(1)}return i};return s._n=!0,s._c=!0,s._d=!0,s}function Ps(e,t){if(rt===null)return e;const n=oa(rt),s=e.dirs||(e.dirs=[]);for(let o=0;o<t.length;o++){let[a,r,i,l=Ce]=t[o];a&&(we(a)&&(a={mounted:a,updated:a}),a.deep&&dn(r),s.push({dir:a,instance:n,value:r,oldValue:void 0,arg:i,modifiers:l}))}return e}function Fn(e,t,n,s){const o=e.dirs,a=t&&t.dirs;for(let r=0;r<o.length;r++){const i=o[r];a&&(i.oldValue=a[r].value);let l=i.dir[s];l&&(fn(),Vt(l,n,8,[e.el,i,e,t]),mn())}}function ko(e,t){if(ut){let n=ut.provides;const s=ut.parent&&ut.parent.provides;s===n&&(n=ut.provides=Object.create(s)),n[e]=t}}function Nt(e,t,n=!1){const s=Fc();if(s||hs){let o=hs?hs._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(o&&e in o)return o[e];if(arguments.length>1)return n&&we(t)?t.call(s&&s.proxy):t}}const Wd=Symbol.for("v-scx"),Gd=()=>Nt(Wd);function Yd(e,t){return Rr(e,null,{flush:"sync"})}function Ae(e,t,n){return Rr(e,t,n)}function Rr(e,t,n=Ce){const{immediate:s,deep:o,flush:a,once:r}=n,i=et({},n),l=t&&s||!t&&a!=="post";let c;if(Xs){if(a==="sync"){const h=Gd();c=h.__watcherHandles||(h.__watcherHandles=[])}else if(!l){const h=()=>{};return h.stop=en,h.resume=en,h.pause=en,h}}const u=ut;i.call=(h,v,b)=>Vt(h,u,v,b);let d=!1;a==="post"?i.scheduler=h=>{yt(h,u&&u.suspense)}:a!=="sync"&&(d=!0,i.scheduler=(h,v)=>{v?h():Ir(h)}),i.augmentJob=h=>{t&&(h.flags|=4),d&&(h.flags|=2,u&&(h.id=u.uid,h.i=u))};const p=Ud(e,t,i);return Xs&&(c?c.push(p):l&&p()),p}function Xd(e,t,n){const s=this.proxy,o=Be(e)?e.includes(".")?pc(s,e):()=>s[e]:e.bind(s,s);let a;we(t)?a=t:(a=t.handler,n=t);const r=so(this),i=Rr(o,a.bind(s),n);return r(),i}function pc(e,t){const n=t.split(".");return()=>{let s=e;for(let o=0;o<n.length&&s;o++)s=s[n[o]];return s}}const Jd=Symbol("_vte"),Qd=e=>e.__isTeleport,wa=Symbol("_leaveCb");function Dr(e,t){e.shapeFlag&6&&e.component?(e.transition=t,Dr(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function Z(e,t){return we(e)?et({name:e.name},t,{setup:e}):e}function hc(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function di(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const To=new WeakMap;function Fs(e,t,n,s,o=!1){if(me(e)){e.forEach((b,y)=>Fs(b,t&&(me(t)?t[y]:t),n,s,o));return}if(ps(s)&&!o){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Fs(e,t,n,s.component.subTree);return}const a=s.shapeFlag&4?oa(s.component):s.el,r=o?null:a,{i,r:l}=e,c=t&&t.r,u=i.refs===Ce?i.refs={}:i.refs,d=i.setupState,p=Me(d),h=d===Ce?Ll:b=>di(u,b)?!1:je(p,b),v=(b,y)=>!(y&&di(u,y));if(c!=null&&c!==l){if(pi(t),Be(c))u[c]=null,h(c)&&(d[c]=null);else if(ft(c)){const b=t;v(c,b.k)&&(c.value=null),b.k&&(u[b.k]=null)}}if(we(l))no(l,i,12,[r,u]);else{const b=Be(l),y=ft(l);if(b||y){const g=()=>{if(e.f){const x=b?h(l)?d[l]:u[l]:v()||!e.k?l.value:u[e.k];if(o)me(x)&&$r(x,a);else if(me(x))x.includes(a)||x.push(a);else if(b)u[l]=[a],h(l)&&(d[l]=u[l]);else{const S=[a];v(l,e.k)&&(l.value=S),e.k&&(u[e.k]=S)}}else b?(u[l]=r,h(l)&&(d[l]=r)):y&&(v(l,e.k)&&(l.value=r),e.k&&(u[e.k]=r))};if(r){const x=()=>{g(),To.delete(e)};x.id=-1,To.set(e,x),yt(x,n)}else pi(e),g()}}}function pi(e){const t=To.get(e);t&&(t.flags|=8,To.delete(e))}Yo().requestIdleCallback;Yo().cancelIdleCallback;const ps=e=>!!e.type.__asyncLoader,fc=e=>e.type.__isKeepAlive;function Zd(e,t){mc(e,"a",t)}function ep(e,t){mc(e,"da",t)}function mc(e,t,n=ut){const s=e.__wdc||(e.__wdc=()=>{let o=n;for(;o;){if(o.isDeactivated)return;o=o.parent}return e()});if(ea(t,s,n),n){let o=n.parent;for(;o&&o.parent;)fc(o.parent.vnode)&&tp(s,t,n,o),o=o.parent}}function tp(e,t,n,s){const o=ea(t,e,s,!0);Lr(()=>{$r(s[t],o)},n)}function ea(e,t,n=ut,s=!1){if(n){const o=n[e]||(n[e]=[]),a=t.__weh||(t.__weh=(...r)=>{fn();const i=so(n),l=Vt(t,n,e,r);return i(),mn(),l});return s?o.unshift(a):o.push(a),a}}const xn=e=>(t,n=ut)=>{(!Xs||e==="sp")&&ea(e,(...s)=>t(...s),n)},np=xn("bm"),ws=xn("m"),sp=xn("bu"),op=xn("u"),ta=xn("bum"),Lr=xn("um"),ap=xn("sp"),rp=xn("rtg"),ip=xn("rtc");function lp(e,t=ut){ea("ec",e,t)}const cp="components",gc=Symbol.for("v-ndc");function bc(e){return Be(e)?up(cp,e,!1)||e:e||gc}function up(e,t,n=!0,s=!1){const o=rt||ut;if(o){const a=o.type;{const i=Wp(a,!1);if(i&&(i===t||i===ht(t)||i===Wo(ht(t))))return a}const r=hi(o[e]||a[e],t)||hi(o.appContext[e],t);return!r&&s?a:r}}function hi(e,t){return e&&(e[t]||e[ht(t)]||e[Wo(ht(t))])}function ce(e,t,n,s){let o;const a=n,r=me(e);if(r||Be(e)){const i=r&&Wn(e);let l=!1,c=!1;i&&(l=!Mt(e),c=gn(e),e=Qo(e)),o=new Array(e.length);for(let u=0,d=e.length;u<d;u++)o[u]=t(l?c?gs(Ht(e[u])):Ht(e[u]):e[u],u,void 0,a)}else if(typeof e=="number"){o=new Array(e);for(let i=0;i<e;i++)o[i]=t(i+1,i,void 0,a)}else if(Ie(e))if(e[Symbol.iterator])o=Array.from(e,(i,l)=>t(i,l,void 0,a));else{const i=Object.keys(e);o=new Array(i.length);for(let l=0,c=i.length;l<c;l++){const u=i[l];o[l]=t(e[u],u,l,a)}}else o=[];return o}function dp(e,t){for(let n=0;n<t.length;n++){const s=t[n];if(me(s))for(let o=0;o<s.length;o++)e[s[o].name]=s[o].fn;else s&&(e[s.name]=s.key?(...o)=>{const a=s.fn(...o);return a&&(a.key=s.key),a}:s.fn)}return e}function pn(e,t,n={},s,o,a){if(rt.ce||rt.parent&&ps(rt.parent)&&rt.parent.ce){const c=n,u=Object.keys(c).length>0;return t!=="default"&&(c.name=t),w(),Y(ee,null,[A("slot",c,s)],u?-2:64)}let r=e[t];r&&r._c&&(r._d=!1);const i=hn.length;w();let l;try{const c=r&&vc(r(n)),u=n.key||a||c&&c.key;l=Y(ee,{key:(u&&!Bt(u)?u:`_${t}`)+(!c&&s?"_fb":"")},c||(s?s():[]),c&&e._===1?64:-2)}catch(c){for(let u=hn.length;u>i;u--)Fr();throw c}finally{r&&r._c&&(r._d=!0)}return l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),l}function vc(e){return e.some(t=>Ys(t)?!(t.type===vn||t.type===ee&&!vc(t.children)):!0)?e:null}const Wa=e=>e?Bc(e)?oa(e):Wa(e.parent):null,Bs=et(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Wa(e.parent),$root:e=>Wa(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>wc(e),$forceUpdate:e=>e.f||(e.f=()=>{Ir(e.update)}),$nextTick:e=>e.n||(e.n=Zn.bind(e.proxy)),$watch:e=>Xd.bind(e)}),xa=(e,t)=>e!==Ce&&!e.__isScriptSetup&&je(e,t),pp={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:s,data:o,props:a,accessCache:r,type:i,appContext:l}=e;if(t[0]!=="$"){const p=r[t];if(p!==void 0)switch(p){case 1:return s[t];case 2:return o[t];case 4:return n[t];case 3:return a[t]}else{if(xa(s,t))return r[t]=1,s[t];if(o!==Ce&&je(o,t))return r[t]=2,o[t];if(je(a,t))return r[t]=3,a[t];if(n!==Ce&&je(n,t))return r[t]=4,n[t];Ga&&(r[t]=0)}}const c=Bs[t];let u,d;if(c)return t==="$attrs"&&ct(e.attrs,"get",""),c(e);if((u=i.__cssModules)&&(u=u[t]))return u;if(n!==Ce&&je(n,t))return r[t]=4,n[t];if(d=l.config.globalProperties,je(d,t))return d[t]},set({_:e},t,n){const{data:s,setupState:o,ctx:a}=e;return xa(o,t)?(o[t]=n,!0):s!==Ce&&je(s,t)?(s[t]=n,!0):je(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(a[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:s,appContext:o,props:a,type:r}},i){let l;return!!(n[i]||e!==Ce&&i[0]!=="$"&&je(e,i)||xa(t,i)||je(a,i)||je(s,i)||je(Bs,i)||je(o.config.globalProperties,i)||(l=r.__cssModules)&&l[i])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:je(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Oo(e){return me(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}function bn(e,t){return!e||!t?e||t:me(e)&&me(t)?e.concat(t):et({},Oo(e),Oo(t))}let Ga=!0;function hp(e){const t=wc(e),n=e.proxy,s=e.ctx;Ga=!1,t.beforeCreate&&fi(t.beforeCreate,e,"bc");const{data:o,computed:a,methods:r,watch:i,provide:l,inject:c,created:u,beforeMount:d,mounted:p,beforeUpdate:h,updated:v,activated:b,deactivated:y,beforeDestroy:g,beforeUnmount:x,destroyed:S,unmounted:E,render:O,renderTracked:N,renderTriggered:U,errorCaptured:F,serverPrefetch:I,expose:P,inheritAttrs:q,components:ke,directives:G,filters:ae}=t;if(c&&fp(c,s,null),r)for(const de in r){const W=r[de];we(W)&&(s[de]=W.bind(n))}if(o){const de=o.call(n,n);Ie(de)&&(e.data=Ne(de))}if(Ga=!0,a)for(const de in a){const W=a[de],ie=we(W)?W.bind(n,n):we(W.get)?W.get.bind(n,n):en,$e=!we(W)&&we(W.set)?W.set.bind(n):en,tt=$({get:ie,set:$e});Object.defineProperty(s,de,{enumerable:!0,configurable:!0,get:()=>tt.value,set:X=>tt.value=X})}if(i)for(const de in i)yc(i[de],s,n,de);if(l){const de=we(l)?l.call(n):l;Reflect.ownKeys(de).forEach(W=>{ko(W,de[W])})}u&&fi(u,e,"c");function J(de,W){me(W)?W.forEach(ie=>de(ie.bind(n))):W&&de(W.bind(n))}if(J(np,d),J(ws,p),J(sp,h),J(op,v),J(Zd,b),J(ep,y),J(lp,F),J(ip,N),J(rp,U),J(ta,x),J(Lr,E),J(ap,I),me(P))if(P.length){const de=e.exposed||(e.exposed={});P.forEach(W=>{Object.defineProperty(de,W,{get:()=>n[W],set:ie=>n[W]=ie,enumerable:!0})})}else e.exposed||(e.exposed={});O&&e.render===en&&(e.render=O),q!=null&&(e.inheritAttrs=q),ke&&(e.components=ke),G&&(e.directives=G),I&&hc(e)}function fp(e,t,n=en){me(e)&&(e=Ya(e));for(const s in e){const o=e[s];let a;Ie(o)?"default"in o?a=Nt(o.from||s,o.default,!0):a=Nt(o.from||s):a=Nt(o),ft(a)?Object.defineProperty(t,s,{enumerable:!0,configurable:!0,get:()=>a.value,set:r=>a.value=r}):t[s]=a}}function fi(e,t,n){Vt(me(e)?e.map(s=>s.bind(t.proxy)):e.bind(t.proxy),t,n)}function yc(e,t,n,s){let o=s.includes(".")?pc(n,s):()=>n[s];if(Be(e)){const a=t[e];we(a)&&Ae(o,a)}else if(we(e))Ae(o,e.bind(n));else if(Ie(e))if(me(e))e.forEach(a=>yc(a,t,n,s));else{const a=we(e.handler)?e.handler.bind(n):t[e.handler];we(a)&&Ae(o,a,e)}}function wc(e){const t=e.type,{mixins:n,extends:s}=t,{mixins:o,optionsCache:a,config:{optionMergeStrategies:r}}=e.appContext,i=a.get(t);let l;return i?l=i:!o.length&&!n&&!s?l=t:(l={},o.length&&o.forEach(c=>Mo(l,c,r,!0)),Mo(l,t,r)),Ie(t)&&a.set(t,l),l}function Mo(e,t,n,s=!1){const{mixins:o,extends:a}=t;a&&Mo(e,a,n,!0),o&&o.forEach(r=>Mo(e,r,n,!0));for(const r in t)if(!(s&&r==="expose")){const i=mp[r]||n&&n[r];e[r]=i?i(e[r],t[r]):t[r]}return e}const mp={data:mi,props:gi,emits:gi,methods:js,computed:js,beforeCreate:mt,created:mt,beforeMount:mt,mounted:mt,beforeUpdate:mt,updated:mt,beforeDestroy:mt,beforeUnmount:mt,destroyed:mt,unmounted:mt,activated:mt,deactivated:mt,errorCaptured:mt,serverPrefetch:mt,components:js,directives:js,watch:bp,provide:mi,inject:gp};function mi(e,t){return t?e?function(){return et(we(e)?e.call(this,this):e,we(t)?t.call(this,this):t)}:t:e}function gp(e,t){return js(Ya(e),Ya(t))}function Ya(e){if(me(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function mt(e,t){return e?[...new Set([].concat(e,t))]:t}function js(e,t){return e?et(Object.create(null),e,t):t}function gi(e,t){return e?me(e)&&me(t)?[...new Set([...e,...t])]:et(Object.create(null),Oo(e),Oo(t??{})):t}function bp(e,t){if(!e)return t;if(!t)return e;const n=et(Object.create(null),e);for(const s in t)n[s]=mt(e[s],t[s]);return n}function xc(){return{app:null,config:{isNativeTag:Ll,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let vp=0;function yp(e,t){return function(s,o=null){we(s)||(s=et({},s)),o!=null&&!Ie(o)&&(o=null);const a=xc(),r=new WeakSet,i=[];let l=!1;const c=a.app={_uid:vp++,_component:s,_props:o,_container:null,_context:a,_instance:null,version:Yp,get config(){return a.config},set config(u){},use(u,...d){return r.has(u)||(u&&we(u.install)?(r.add(u),u.install(c,...d)):we(u)&&(r.add(u),u(c,...d))),c},mixin(u){return a.mixins.includes(u)||a.mixins.push(u),c},component(u,d){return d?(a.components[u]=d,c):a.components[u]},directive(u,d){return d?(a.directives[u]=d,c):a.directives[u]},mount(u,d,p){if(!l){const h=c._ceVNode||A(s,o);return h.appContext=a,p===!0?p="svg":p===!1&&(p=void 0),e(h,u,p),l=!0,c._container=u,u.__vue_app__=c,oa(h.component)}},onUnmount(u){i.push(u)},unmount(){l&&(Vt(i,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(u,d){return a.provides[u]=d,c},runWithContext(u){const d=hs;hs=c;try{return u()}finally{hs=d}}};return c}}let hs=null;function es(e,t,n=Ce){const s=Fc(),o=ht(t),a=wn(t),r=kc(e,o),i=Fd((l,c)=>{let u,d=Ce,p;return Yd(()=>{const h=e[o];st(u,h)&&(u=h,c())}),{get(){return l(),n.get?n.get(u):u},set(h){const v=n.set?n.set(h):h;if(!st(v,u)&&!(d!==Ce&&st(h,d)))return;const b=s.vnode.props,y=!!(b&&(t in b||o in b||a in b)&&(`onUpdate:${t}`in b||`onUpdate:${o}`in b||`onUpdate:${a}`in b));y||(u=h,c()),s.emit(`update:${t}`,v),st(h,d)&&(st(h,v)&&!st(v,p)||y&&d!==Ce&&!st(v,u))&&c(),d=h,p=v}}});return i[Symbol.iterator]=()=>{let l=0;return{next(){return l<2?{value:l++?r||Ce:i,done:!1}:{done:!0}}}},i}const kc=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${ht(t)}Modifiers`]||e[`${wn(t)}Modifiers`];function wp(e,t,...n){if(e.isUnmounted)return;const s=e.vnode.props||Ce;let o=n;const a=t.startsWith("update:"),r=a&&kc(s,t.slice(7));r&&(r.trim&&(o=n.map(u=>Be(u)?u.trim():u)),r.number&&(o=n.map(Go)));let i,l=s[i=ma(t)]||s[i=ma(ht(t))];!l&&a&&(l=s[i=ma(wn(t))]),l&&Vt(l,e,6,o);const c=s[i+"Once"];if(c){if(!e.emitted)e.emitted={};else if(e.emitted[i])return;e.emitted[i]=!0,Vt(c,e,6,o)}}const xp=new WeakMap;function Sc(e,t,n=!1){const s=n?xp:t.emitsCache,o=s.get(e);if(o!==void 0)return o;const a=e.emits;let r={},i=!1;if(!we(e)){const l=c=>{const u=Sc(c,t,!0);u&&(i=!0,et(r,u))};!n&&t.mixins.length&&t.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!a&&!i?(Ie(e)&&s.set(e,null),null):(me(a)?a.forEach(l=>r[l]=null):et(r,a),Ie(e)&&s.set(e,r),r)}function na(e,t){return!e||!Uo(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),je(e,t[0].toLowerCase()+t.slice(1))||je(e,wn(t))||je(e,t))}function bi(e){const{type:t,vnode:n,proxy:s,withProxy:o,propsOptions:[a],slots:r,attrs:i,emit:l,render:c,renderCache:u,props:d,data:p,setupState:h,ctx:v,inheritAttrs:b}=e,y=Ao(e);let g,x;try{if(n.shapeFlag&4){const E=o||s,O=E;g=Qt(c.call(O,E,u,d,h,p,v)),x=i}else{const E=t;g=Qt(E.length>1?E(d,{attrs:i,slots:r,emit:l}):E(d,null)),x=t.props?i:kp(i)}}catch(E){hn.length=0,Zo(E,e,1),g=A(vn)}let S=g;if(x&&b!==!1){const E=Object.keys(x),{shapeFlag:O}=S;E.length&&O&7&&(a&&E.some(zo)&&(x=Sp(x,a)),S=bs(S,x,!1,!0))}return n.dirs&&(S=bs(S,null,!1,!0),S.dirs=S.dirs?S.dirs.concat(n.dirs):n.dirs),n.transition&&Dr(S,n.transition),g=S,Ao(y),g}const kp=e=>{let t;for(const n in e)(n==="class"||n==="style"||Uo(n))&&((t||(t={}))[n]=e[n]);return t},Sp=(e,t)=>{const n={};for(const s in e)(!zo(s)||!(s.slice(9)in t))&&(n[s]=e[s]);return n};function $p(e,t,n){const{props:s,children:o,component:a}=e,{props:r,children:i,patchFlag:l}=t,c=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return s?vi(s,r,c):!!r;if(l&8){const u=t.dynamicProps;for(let d=0;d<u.length;d++){const p=u[d];if($c(r,s,p)&&!na(c,p))return!0}}}else return(o||i)&&(!i||!i.$stable)?!0:s===r?!1:s?r?vi(s,r,c):!0:!!r;return!1}function vi(e,t,n){const s=Object.keys(t);if(s.length!==Object.keys(e).length)return!0;for(let o=0;o<s.length;o++){const a=s[o];if($c(t,e,a)&&!na(n,a))return!0}return!1}function $c(e,t,n){const s=e[n],o=t[n];return n==="style"&&Ie(s)&&Ie(o)?!to(s,o):s!==o}function Ep({vnode:e,parent:t,suspense:n},s){for(;t;){const o=t.subTree;if(o.suspense&&o.suspense.activeBranch===e&&(o.suspense.vnode.el=o.el=s,e=o),o===e)(e=t.vnode).el=s,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=s)}const Ec={},_c=()=>Object.create(Ec),Cc=e=>Object.getPrototypeOf(e)===Ec;function _p(e,t,n,s=!1){const o={},a=_c();e.propsDefaults=Object.create(null),Ac(e,t,o,a);for(const r in e.propsOptions[0])r in o||(o[r]=void 0);n?e.props=s?o:oc(o):e.type.props?e.props=o:e.props=a,e.attrs=a}function Cp(e,t,n,s){const{props:o,attrs:a,vnode:{patchFlag:r}}=e,i=Me(o),[l]=e.propsOptions;let c=!1;if((s||r>0)&&!(r&16)){if(r&8){const u=e.vnode.dynamicProps;for(let d=0;d<u.length;d++){let p=u[d];if(na(e.emitsOptions,p))continue;const h=t[p];if(l)if(je(a,p))h!==a[p]&&(a[p]=h,c=!0);else{const v=ht(p);o[v]=Xa(l,i,v,h,e,!1)}else h!==a[p]&&(a[p]=h,c=!0)}}}else{Ac(e,t,o,a)&&(c=!0);let u;for(const d in i)(!t||!je(t,d)&&((u=wn(d))===d||!je(t,u)))&&(l?n&&(n[d]!==void 0||n[u]!==void 0)&&(o[d]=Xa(l,i,d,void 0,e,!0)):delete o[d]);if(a!==i)for(const d in a)(!t||!je(t,d))&&(delete a[d],c=!0)}c&&un(e.attrs,"set","")}function Ac(e,t,n,s){const[o,a]=e.propsOptions;let r=!1,i;if(t)for(let l in t){if(Ds(l))continue;const c=t[l];let u;o&&je(o,u=ht(l))?!a||!a.includes(u)?n[u]=c:(i||(i={}))[u]=c:na(e.emitsOptions,l)||(!(l in s)||c!==s[l])&&(s[l]=c,r=!0)}if(a){const l=Me(n),c=i||Ce;for(let u=0;u<a.length;u++){const d=a[u];n[d]=Xa(o,l,d,c[d],e,!je(c,d))}}return r}function Xa(e,t,n,s,o,a){const r=e[n];if(r!=null){const i=je(r,"default");if(i&&s===void 0){const l=r.default;if(r.type!==Function&&!r.skipFactory&&we(l)){const{propsDefaults:c}=o;if(n in c)s=c[n];else{const u=so(o);s=c[n]=l.call(null,t),u()}}else s=l;o.ce&&o.ce._setProp(n,s)}r[0]&&(a&&!i?s=!1:r[1]&&(s===""||s===wn(n))&&(s=!0))}return s}const Ap=new WeakMap;function Tc(e,t,n=!1){const s=n?Ap:t.propsCache,o=s.get(e);if(o)return o;const a=e.props,r={},i=[];let l=!1;if(!we(e)){const u=d=>{l=!0;const[p,h]=Tc(d,t,!0);et(r,p),h&&i.push(...h)};!n&&t.mixins.length&&t.mixins.forEach(u),e.extends&&u(e.extends),e.mixins&&e.mixins.forEach(u)}if(!a&&!l)return Ie(e)&&s.set(e,cs),cs;if(me(a))for(let u=0;u<a.length;u++){const d=ht(a[u]);yi(d)&&(r[d]=Ce)}else if(a)for(const u in a){const d=ht(u);if(yi(d)){const p=a[u],h=r[d]=me(p)||we(p)?{type:p}:et({},p),v=h.type;let b=!1,y=!0;if(me(v))for(let g=0;g<v.length;++g){const x=v[g],S=we(x)&&x.name;if(S==="Boolean"){b=!0;break}else S==="String"&&(y=!1)}else b=we(v)&&v.name==="Boolean";h[0]=b,h[1]=y,(b||je(h,"default"))&&i.push(d)}}const c=[r,i];return Ie(e)&&s.set(e,c),c}function yi(e){return e[0]!=="$"&&!Ds(e)}const Nr=e=>e==="_"||e==="_ctx"||e==="$stable",Pr=e=>me(e)?e.map(Qt):[Qt(e)],Tp=(e,t,n)=>{if(t._n)return t;const s=T((...o)=>Pr(t(...o)),n);return s._c=!1,s},Oc=(e,t,n)=>{const s=e._ctx;for(const o in e){if(Nr(o))continue;const a=e[o];if(we(a))t[o]=Tp(o,a,s);else if(a!=null){const r=Pr(a);t[o]=()=>r}}},Mc=(e,t)=>{const n=Pr(t);e.slots.default=()=>n},jc=(e,t,n)=>{for(const s in t)(n||!Nr(s))&&(e[s]=t[s])},Op=(e,t,n)=>{const s=e.slots=_c();if(e.vnode.shapeFlag&32){const o=t._;o?(jc(s,t,n),n&&Bl(s,"_",o,!0)):Oc(t,s)}else t&&Mc(e,t)},Mp=(e,t,n)=>{const{vnode:s,slots:o}=e;let a=!0,r=Ce;if(s.shapeFlag&32){const i=t._;i?n&&i===1?a=!1:jc(o,t,n):(a=!t.$stable,Oc(t,o)),r=t}else t&&(Mc(e,t),r={default:1});if(a)for(const i in o)!Nr(i)&&r[i]==null&&delete o[i]},yt=Lp;function jp(e){return Ip(e)}function Ip(e,t){const n=Yo();n.__VUE__=!0;const{insert:s,remove:o,patchProp:a,createElement:r,createText:i,createComment:l,setText:c,setElementText:u,parentNode:d,nextSibling:p,setScopeId:h=en,insertStaticContent:v}=e,b=(k,C,M,H=null,z=null,B=null,ne=void 0,te=null,Q=!!C.dynamicChildren)=>{if(k===C)return;k&&!As(k,C)&&(H=V(k),X(k,z,B,!0),k=null),C.patchFlag===-2&&(Q=!1,C.dynamicChildren=null);const{type:K,ref:fe,shapeFlag:re}=C;switch(K){case sa:y(k,C,M,H);break;case vn:g(k,C,M,H);break;case Sa:k==null&&x(C,M,H,ne);break;case ee:ke(k,C,M,H,z,B,ne,te,Q);break;default:re&1?O(k,C,M,H,z,B,ne,te,Q):re&6?G(k,C,M,H,z,B,ne,te,Q):(re&64||re&128)&&K.process(k,C,M,H,z,B,ne,te,Q,pe)}fe!=null&&z?Fs(fe,k&&k.ref,B,C||k,!C):fe==null&&k&&k.ref!=null&&Fs(k.ref,null,B,k,!0)},y=(k,C,M,H)=>{if(k==null)s(C.el=i(C.children),M,H);else{const z=C.el=k.el;C.children!==k.children&&c(z,C.children)}},g=(k,C,M,H)=>{k==null?s(C.el=l(C.children||""),M,H):C.el=k.el},x=(k,C,M,H)=>{[k.el,k.anchor]=v(k.children,C,M,H,k.el,k.anchor)},S=({el:k,anchor:C},M,H)=>{let z;for(;k&&k!==C;)z=p(k),s(k,M,H),k=z;s(C,M,H)},E=({el:k,anchor:C})=>{let M;for(;k&&k!==C;)M=p(k),o(k),k=M;o(C)},O=(k,C,M,H,z,B,ne,te,Q)=>{if(C.type==="svg"?ne="svg":C.type==="math"&&(ne="mathml"),k==null)N(C,M,H,z,B,ne,te,Q);else{const K=k.el&&k.el._isVueCE?k.el:null;try{K&&K._beginPatch(),I(k,C,z,B,ne,te,Q)}finally{K&&K._endPatch()}}},N=(k,C,M,H,z,B,ne,te)=>{let Q,K;const{props:fe,shapeFlag:re,transition:he,dirs:ve}=k;if(Q=k.el=r(k.type,B,fe&&fe.is,fe),re&8?u(Q,k.children):re&16&&F(k.children,Q,null,H,z,ka(k,B),ne,te),ve&&Fn(k,null,H,"created"),U(Q,k,k.scopeId,ne,H),fe){for(const De in fe)De!=="value"&&!Ds(De)&&a(Q,De,null,fe[De],B,H);"value"in fe&&a(Q,"value",null,fe.value,B),(K=fe.onVnodeBeforeMount)&&Yt(K,H,k)}ve&&Fn(k,null,H,"beforeMount");const Ee=Rp(z,he);Ee&&he.beforeEnter(Q),s(Q,C,M),((K=fe&&fe.onVnodeMounted)||Ee||ve)&&yt(()=>{try{K&&Yt(K,H,k),Ee&&he.enter(Q),ve&&Fn(k,null,H,"mounted")}finally{}},z)},U=(k,C,M,H,z)=>{if(M&&h(k,M),H)for(let B=0;B<H.length;B++)h(k,H[B]);if(z){let B=z.subTree;if(C===B||Lc(B.type)&&(B.ssContent===C||B.ssFallback===C)){const ne=z.vnode;U(k,ne,ne.scopeId,ne.slotScopeIds,z.parent)}}},F=(k,C,M,H,z,B,ne,te,Q=0)=>{for(let K=Q;K<k.length;K++){const fe=k[K]=te?cn(k[K]):Qt(k[K]);b(null,fe,C,M,H,z,B,ne,te)}},I=(k,C,M,H,z,B,ne)=>{const te=C.el=k.el;let{patchFlag:Q,dynamicChildren:K,dirs:fe}=C;Q|=k.patchFlag&16;const re=k.props||Ce,he=C.props||Ce;let ve;if(M&&Bn(M,!1),(ve=he.onVnodeBeforeUpdate)&&Yt(ve,M,C,k),fe&&Fn(C,k,M,"beforeUpdate"),M&&Bn(M,!0),K&&(!k.dynamicChildren||k.dynamicChildren.length!==K.length)&&(Q=0,ne=!1,K=null),(re.innerHTML&&he.innerHTML==null||re.textContent&&he.textContent==null)&&u(te,""),K?P(k.dynamicChildren,K,te,M,H,ka(C,z),B):ne||W(k,C,te,null,M,H,ka(C,z),B,!1),Q>0){if(Q&16)q(te,re,he,M,z);else if(Q&2&&re.class!==he.class&&a(te,"class",null,he.class,z),Q&4&&a(te,"style",re.style,he.style,z),Q&8){const Ee=C.dynamicProps;for(let De=0;De<Ee.length;De++){const Re=Ee[De],Ue=re[Re],nt=he[Re];(nt!==Ue||Re==="value")&&a(te,Re,Ue,nt,z,M)}}Q&1&&k.children!==C.children&&u(te,C.children)}else!ne&&K==null&&q(te,re,he,M,z);((ve=he.onVnodeUpdated)||fe)&&yt(()=>{ve&&Yt(ve,M,C,k),fe&&Fn(C,k,M,"updated")},H)},P=(k,C,M,H,z,B,ne)=>{for(let te=0;te<C.length;te++){const Q=k[te],K=C[te],fe=Q.el&&(Q.type===ee||!As(Q,K)||Q.shapeFlag&198)?d(Q.el):M;b(Q,K,fe,null,H,z,B,ne,!0)}},q=(k,C,M,H,z)=>{if(C!==M){if(C!==Ce)for(const B in C)!Ds(B)&&!(B in M)&&a(k,B,C[B],null,z,H);for(const B in M){if(Ds(B))continue;const ne=M[B],te=C[B];ne!==te&&B!=="value"&&a(k,B,te,ne,z,H)}"value"in M&&a(k,"value",C.value,M.value,z)}},ke=(k,C,M,H,z,B,ne,te,Q)=>{const K=C.el=k?k.el:i(""),fe=C.anchor=k?k.anchor:i("");let{patchFlag:re,dynamicChildren:he,slotScopeIds:ve}=C;ve&&(te=te?te.concat(ve):ve),k==null?(s(K,M,H),s(fe,M,H),F(C.children||[],M,fe,z,B,ne,te,Q)):re>0&&re&64&&he&&k.dynamicChildren&&k.dynamicChildren.length===he.length?(P(k.dynamicChildren,he,M,z,B,ne,te),(C.key!=null||z&&C===z.subTree)&&Ic(k,C,!0)):W(k,C,M,fe,z,B,ne,te,Q)},G=(k,C,M,H,z,B,ne,te,Q)=>{C.slotScopeIds=te,k==null?C.shapeFlag&512?z.ctx.activate(C,M,H,ne,Q):ae(C,M,H,z,B,ne,Q):R(k,C,Q)},ae=(k,C,M,H,z,B,ne)=>{const te=k.component=Vp(k,H,z);if(fc(k)&&(te.ctx.renderer=pe),Up(te,!1,ne),te.asyncDep){if(z&&z.registerDep(te,J,ne),!k.el){const Q=te.subTree=A(vn);g(null,Q,C,M),k.placeholder=Q.el}}else J(te,k,C,M,z,B,ne)},R=(k,C,M)=>{const H=C.component=k.component;if($p(k,C,M))if(H.asyncDep&&!H.asyncResolved){de(H,C,M);return}else H.next=C,H.update();else C.el=k.el,H.vnode=C},J=(k,C,M,H,z,B,ne)=>{const te=()=>{if(k.isMounted){let{next:re,bu:he,u:ve,parent:Ee,vnode:De}=k;{const Wt=Rc(k);if(Wt){re&&(re.el=De.el,de(k,re,ne)),Wt.asyncDep.then(()=>{yt(()=>{k.isUnmounted||K()},z)});return}}let Re=re,Ue;Bn(k,!1),re?(re.el=De.el,de(k,re,ne)):re=De,he&&xo(he),(Ue=re.props&&re.props.onVnodeBeforeUpdate)&&Yt(Ue,Ee,re,De),Bn(k,!0);const nt=bi(k),Kt=k.subTree;k.subTree=nt,b(Kt,nt,d(Kt.el),V(Kt),k,z,B),re.el=nt.el,Re===null&&Ep(k,nt.el),ve&&yt(ve,z),(Ue=re.props&&re.props.onVnodeUpdated)&&yt(()=>Yt(Ue,Ee,re,De),z)}else{let re;const{el:he,props:ve}=C,{bm:Ee,m:De,parent:Re,root:Ue,type:nt}=k,Kt=ps(C);Bn(k,!1),Ee&&xo(Ee),!Kt&&(re=ve&&ve.onVnodeBeforeMount)&&Yt(re,Re,C),Bn(k,!0);{Ue.ce&&Ue.ce._hasShadowRoot()&&Ue.ce._injectChildStyle(nt,k.parent?k.parent.type:void 0);const Wt=k.subTree=bi(k);b(null,Wt,M,H,k,z,B),C.el=Wt.el}if(De&&yt(De,z),!Kt&&(re=ve&&ve.onVnodeMounted)){const Wt=C;yt(()=>Yt(re,Re,Wt),z)}(C.shapeFlag&256||Re&&ps(Re.vnode)&&Re.vnode.shapeFlag&256)&&k.a&&yt(k.a,z),k.isMounted=!0,C=M=H=null}};k.scope.on();const Q=k.effect=new zl(te);k.scope.off();const K=k.update=Q.run.bind(Q),fe=k.job=Q.runIfDirty.bind(Q);fe.i=k,fe.id=k.uid,Q.scheduler=()=>Ir(fe),Bn(k,!0),K()},de=(k,C,M)=>{C.component=k;const H=k.vnode.props;k.vnode=C,k.next=null,Cp(k,C.props,H,M),Mp(k,C.children,M),fn(),ui(k),mn()},W=(k,C,M,H,z,B,ne,te,Q=!1)=>{const K=k&&k.children,fe=k?k.shapeFlag:0,re=C.children,{patchFlag:he,shapeFlag:ve}=C;if(he>0){if(he&128){$e(K,re,M,H,z,B,ne,te,Q);return}else if(he&256){ie(K,re,M,H,z,B,ne,te,Q);return}}ve&8?(fe&16&&lt(K,z,B),re!==K&&u(M,re)):fe&16?ve&16?$e(K,re,M,H,z,B,ne,te,Q):lt(K,z,B,!0):(fe&8&&u(M,""),ve&16&&F(re,M,H,z,B,ne,te,Q))},ie=(k,C,M,H,z,B,ne,te,Q)=>{k=k||cs,C=C||cs;const K=k.length,fe=C.length,re=Math.min(K,fe);let he;for(he=0;he<re;he++){const ve=C[he]=Q?cn(C[he]):Qt(C[he]);b(k[he],ve,M,null,z,B,ne,te,Q)}K>fe?lt(k,z,B,!0,!1,re):F(C,M,H,z,B,ne,te,Q,re)},$e=(k,C,M,H,z,B,ne,te,Q)=>{let K=0;const fe=C.length;let re=k.length-1,he=fe-1;for(;K<=re&&K<=he;){const ve=k[K],Ee=C[K]=Q?cn(C[K]):Qt(C[K]);if(As(ve,Ee))b(ve,Ee,M,null,z,B,ne,te,Q);else break;K++}for(;K<=re&&K<=he;){const ve=k[re],Ee=C[he]=Q?cn(C[he]):Qt(C[he]);if(As(ve,Ee))b(ve,Ee,M,null,z,B,ne,te,Q);else break;re--,he--}if(K>re){if(K<=he){const ve=he+1,Ee=ve<fe?C[ve].el:H;for(;K<=he;)b(null,C[K]=Q?cn(C[K]):Qt(C[K]),M,Ee,z,B,ne,te,Q),K++}}else if(K>he)for(;K<=re;)X(k[K],z,B,!0),K++;else{const ve=K,Ee=K,De=new Map;for(K=Ee;K<=he;K++){const $t=C[K]=Q?cn(C[K]):Qt(C[K]);$t.key!=null&&De.set($t.key,K)}let Re,Ue=0;const nt=he-Ee+1;let Kt=!1,Wt=0;const _s=new Array(nt);for(K=0;K<nt;K++)_s[K]=0;for(K=ve;K<=re;K++){const $t=k[K];if(Ue>=nt){X($t,z,B,!0);continue}let Gt;if($t.key!=null)Gt=De.get($t.key);else for(Re=Ee;Re<=he;Re++)if(_s[Re-Ee]===0&&As($t,C[Re])){Gt=Re;break}Gt===void 0?X($t,z,B,!0):(_s[Gt-Ee]=K+1,Gt>=Wt?Wt=Gt:Kt=!0,b($t,C[Gt],M,null,z,B,ne,te,Q),Ue++)}const si=Kt?Dp(_s):cs;for(Re=si.length-1,K=nt-1;K>=0;K--){const $t=Ee+K,Gt=C[$t],oi=C[$t+1],ai=$t+1<fe?oi.el||Dc(oi):H;_s[K]===0?b(null,Gt,M,ai,z,B,ne,te,Q):Kt&&(Re<0||K!==si[Re]?tt(Gt,M,ai,2):Re--)}}},tt=(k,C,M,H,z=null)=>{const{el:B,type:ne,transition:te,children:Q,shapeFlag:K}=k;if(K&6){tt(k.component.subTree,C,M,H);return}if(K&128){k.suspense.move(C,M,H);return}if(K&64){ne.move(k,C,M,pe);return}if(ne===ee){s(B,C,M);for(let re=0;re<Q.length;re++)tt(Q[re],C,M,H);s(k.anchor,C,M);return}if(ne===Sa){S(k,C,M);return}if(H!==2&&K&1&&te)if(H===0)te.persisted&&!B[wa]?s(B,C,M):(te.beforeEnter(B),s(B,C,M),yt(()=>te.enter(B),z));else{const{leave:re,delayLeave:he,afterLeave:ve}=te,Ee=()=>{k.ctx.isUnmounted?o(B):s(B,C,M)},De=()=>{const Re=B._isLeaving||!!B[wa];B._isLeaving&&B[wa](!0),te.persisted&&!Re?Ee():re(B,()=>{Ee(),ve&&ve()})};he?he(B,Ee,De):De()}else s(B,C,M)},X=(k,C,M,H=!1,z=!1)=>{const{type:B,props:ne,ref:te,children:Q,dynamicChildren:K,shapeFlag:fe,patchFlag:re,dirs:he,cacheIndex:ve,memo:Ee}=k;if(re===-2&&(z=!1),te!=null&&(fn(),Fs(te,null,M,k,!0),mn()),ve!=null&&(C.renderCache[ve]=void 0),fe&256){C.ctx.deactivate(k);return}const De=fe&1&&he,Re=!ps(k);let Ue;if(Re&&(Ue=ne&&ne.onVnodeBeforeUnmount)&&Yt(Ue,C,k),fe&6)ze(k.component,M,H);else{if(fe&128){k.suspense.unmount(M,H);return}De&&Fn(k,null,C,"beforeUnmount"),fe&64?k.type.remove(k,C,M,pe,H):K&&!K.hasOnce&&(B!==ee||re>0&&re&64)?lt(K,C,M,!1,!0):(B===ee&&re&384||!z&&fe&16)&&lt(Q,C,M),H&&ge(k)}const nt=Ee!=null&&ve==null;(Re&&(Ue=ne&&ne.onVnodeUnmounted)||De||nt)&&yt(()=>{Ue&&Yt(Ue,C,k),De&&Fn(k,null,C,"unmounted"),nt&&(k.el=null)},M)},ge=k=>{const{type:C,el:M,anchor:H,transition:z}=k;if(C===ee){Te(M,H);return}if(C===Sa){E(k);return}const B=()=>{o(M),z&&!z.persisted&&z.afterLeave&&z.afterLeave()};if(k.shapeFlag&1&&z&&!z.persisted){const{leave:ne,delayLeave:te}=z,Q=()=>ne(M,B);te?te(k.el,B,Q):Q()}else B()},Te=(k,C)=>{let M;for(;k!==C;)M=p(k),o(k),k=M;o(C)},ze=(k,C,M)=>{const{bum:H,scope:z,job:B,subTree:ne,um:te,m:Q,a:K}=k;wi(Q),wi(K),H&&xo(H),z.stop(),B&&(B.flags|=8,X(ne,k,C,M)),te&&yt(te,C),yt(()=>{k.isUnmounted=!0},C)},lt=(k,C,M,H=!1,z=!1,B=0)=>{for(let ne=B;ne<k.length;ne++)X(k[ne],C,M,H,z)},V=k=>{if(k.shapeFlag&6)return V(k.component.subTree);if(k.shapeFlag&128)return k.suspense.next();const C=p(k.anchor||k.el),M=C&&C[Jd];return M?p(M):C};let le=!1;const oe=(k,C,M)=>{let H;k==null?C._vnode&&(X(C._vnode,null,null,!0),H=C._vnode.component):b(C._vnode||null,k,C,null,null,null,M),C._vnode=k,le||(le=!0,ui(H),cc(),le=!1)},pe={p:b,um:X,m:tt,r:ge,mt:ae,mc:F,pc:W,pbc:P,n:V,o:e};return{render:oe,hydrate:void 0,createApp:yp(oe)}}function ka({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Bn({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Rp(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Ic(e,t,n=!1){const s=e.children,o=t.children;if(me(s)&&me(o))for(let a=0;a<s.length;a++){const r=s[a];let i=o[a];i.shapeFlag&1&&!i.dynamicChildren&&((i.patchFlag<=0||i.patchFlag===32)&&(i=o[a]=cn(o[a]),i.el=r.el),!n&&i.patchFlag!==-2&&Ic(r,i)),i.type===sa&&(i.patchFlag===-1&&(i=o[a]=cn(i)),i.el=r.el),i.type===vn&&!i.el&&(i.el=r.el)}}function Dp(e){const t=e.slice(),n=[0];let s,o,a,r,i;const l=e.length;for(s=0;s<l;s++){const c=e[s];if(c!==0){if(o=n[n.length-1],e[o]<c){t[s]=o,n.push(s);continue}for(a=0,r=n.length-1;a<r;)i=a+r>>1,e[n[i]]<c?a=i+1:r=i;c<e[n[a]]&&(a>0&&(t[s]=n[a-1]),n[a]=s)}}for(a=n.length,r=n[a-1];a-- >0;)n[a]=r,r=t[r];return n}function Rc(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Rc(t)}function wi(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Dc(e){if(e.placeholder)return e.placeholder;const t=e.component;return t?Dc(t.subTree):null}const Lc=e=>e.__isSuspense;function Lp(e,t){t&&t.pendingBranch?me(e)?t.effects.push(...e):t.effects.push(e):Kd(e)}const ee=Symbol.for("v-fgt"),sa=Symbol.for("v-txt"),vn=Symbol.for("v-cmt"),Sa=Symbol.for("v-stc"),hn=[];let _t=null;function w(e=!1){hn.push(_t=e?null:[])}function Fr(){hn.pop(),_t=hn[hn.length-1]||null}let Gs=1;function jo(e,t=!1){Gs+=e,e<0&&_t&&t&&(_t.hasOnce=!0)}function Nc(e){return e.dynamicChildren=Gs>0?_t||cs:null,Fr(),Gs>0&&_t&&_t.push(e),e}function _(e,t,n,s,o,a){return Nc(m(e,t,n,s,o,a,!0))}function Y(e,t,n,s,o){return Nc(A(e,t,n,s,o,!0))}function Ys(e){return e?e.__v_isVNode===!0:!1}function As(e,t){return e.type===t.type&&e.key===t.key}const Pc=({key:e})=>e??null,So=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?Be(e)||ft(e)||we(e)?{i:rt,r:e,k:t,f:!!n}:e:null);function m(e,t=null,n=null,s=0,o=null,a=e===ee?0:1,r=!1,i=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Pc(t),ref:t&&So(t),scopeId:dc,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:s,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:rt};return i?(Io(l,n),a&128&&e.normalize(l)):n&&(l.shapeFlag|=Be(n)?8:16),Gs>0&&!r&&_t&&(l.patchFlag>0||a&6)&&l.patchFlag!==32&&_t.push(l),l}const A=Np;function Np(e,t=null,n=null,s=0,o=null,a=!1){if((!e||e===gc)&&(e=vn),Ys(e)){const i=bs(e,t,!0);return n&&Io(i,n),Gs>0&&!a&&_t&&(i.shapeFlag&6?_t[_t.indexOf(e)]=i:_t.push(i)),i.patchFlag=-2,i}if(Gp(e)&&(e=e.__vccOpts),t){t=Pp(t);let{class:i,style:l}=t;i&&!Be(i)&&(t.class=ue(i)),Ie(l)&&(Mr(l)&&!me(l)&&(l=et({},l)),t.style=At(l))}const r=Be(e)?1:Lc(e)?128:Qd(e)?64:Ie(e)?4:we(e)?2:0;return m(e,t,n,s,o,r,a,!0)}function Pp(e){return e?Mr(e)||Cc(e)?et({},e):e:null}function bs(e,t,n=!1,s=!1){const{props:o,ref:a,patchFlag:r,children:i,transition:l}=e,c=t?Fp(o||{},t):o,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:c,key:c&&Pc(c),ref:t&&t.ref?n&&a?me(a)?a.concat(So(t)):[a,So(t)]:So(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:i,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==ee?r===-1?16:r|16:r,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&bs(e.ssContent),ssFallback:e.ssFallback&&bs(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return l&&s&&Dr(u,l.clone(u)),u}function D(e=" ",t=0){return A(sa,null,e,t)}function se(e="",t=!1){return t?(w(),Y(vn,null,e)):A(vn,null,e)}function Qt(e){return e==null||typeof e=="boolean"?A(vn):me(e)?A(ee,null,e.slice()):Ys(e)?cn(e):A(sa,null,String(e))}function cn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:bs(e)}function Io(e,t){let n=0;const{shapeFlag:s}=e;if(t==null)t=null;else if(me(t))n=16;else if(typeof t=="object")if(s&65){const o=t.default;o&&(o._c&&(o._d=!1),Io(e,o()),o._c&&(o._d=!0));return}else{n=32;const o=t._;!o&&!Cc(t)?t._ctx=rt:o===3&&rt&&(rt.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(we(t)){if(s&65){Io(e,{default:t});return}t={default:t,_ctx:rt},n=32}else t=String(t),s&64?(n=16,t=[D(t)]):n=8;e.children=t,e.shapeFlag|=n}function Fp(...e){const t={};for(let n=0;n<e.length;n++){const s=e[n];for(const o in s)if(o==="class")t.class!==s.class&&(t.class=ue([t.class,s.class]));else if(o==="style")t.style=At([t.style,s.style]);else if(Uo(o)){const a=t[o],r=s[o];r&&a!==r&&!(me(a)&&a.includes(r))?t[o]=a?[].concat(a,r):r:r==null&&a==null&&!zo(o)&&(t[o]=r)}else o!==""&&(t[o]=s[o])}return t}function Yt(e,t,n,s=null){Vt(e,t,7,[n,s])}const Bp=xc();let Hp=0;function Vp(e,t,n){const s=e.type,o=(t?t.appContext:e.appContext)||Bp,a={uid:Hp++,vnode:e,type:s,parent:t,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new gd(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(o.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Tc(s,o),emitsOptions:Sc(s,o),emit:null,emitted:null,propsDefaults:Ce,inheritAttrs:s.inheritAttrs,ctx:Ce,data:Ce,props:Ce,attrs:Ce,slots:Ce,refs:Ce,setupState:Ce,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=t?t.root:a,a.emit=wp.bind(null,a),e.ce&&e.ce(a),a}let ut=null;const Fc=()=>ut||rt;let Ro,Ja;{const e=Yo(),t=(n,s)=>{let o;return(o=e[n])||(o=e[n]=[]),o.push(s),a=>{o.length>1?o.forEach(r=>r(a)):o[0](a)}};Ro=t("__VUE_INSTANCE_SETTERS__",n=>ut=n),Ja=t("__VUE_SSR_SETTERS__",n=>Xs=n)}const so=e=>{const t=ut;return Ro(e),e.scope.on(),()=>{e.scope.off(),Ro(t)}},xi=()=>{ut&&ut.scope.off(),Ro(null)};function Bc(e){return e.vnode.shapeFlag&4}let Xs=!1;function Up(e,t=!1,n=!1){t&&Ja(t);const{props:s,children:o}=e.vnode,a=Bc(e);_p(e,s,a,t),Op(e,o,n||t);const r=a?zp(e,t):void 0;return t&&Ja(!1),r}function zp(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,pp);const{setup:s}=n;if(s){fn();const o=e.setupContext=s.length>1?Kp(e):null,a=so(e),r=no(s,e,0,[e.props,o]),i=Nl(r);if(mn(),a(),(i||e.sp)&&!ps(e)&&hc(e),i){if(r.then(xi,xi),t)return r.then(l=>{ki(e,l)}).catch(l=>{Zo(l,e,0)});e.asyncDep=r}else ki(e,r)}else Hc(e)}function ki(e,t,n){we(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:Ie(t)&&(e.setupState=rc(t)),Hc(e)}function Hc(e,t,n){const s=e.type;e.render||(e.render=s.render||en);{const o=so(e);fn();try{hp(e)}finally{mn(),o()}}}const qp={get(e,t){return ct(e,"get",""),e[t]}};function Kp(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,qp),slots:e.slots,emit:e.emit,expose:t}}function oa(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(rc(Dd(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Bs)return Bs[n](e)},has(t,n){return n in t||n in Bs}})):e.proxy}function Wp(e,t=!0){return we(e)?e.displayName||e.name:e.name||t&&e.__name}function Gp(e){return we(e)&&"__vccOpts"in e}const $=(e,t)=>Hd(e,t,Xs);function Vc(e,t,n){try{jo(-1);const s=arguments.length;return s===2?Ie(t)&&!me(t)?Ys(t)?A(e,null,[t]):A(e,t):A(e,null,t):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&Ys(n)&&(n=[n]),A(e,t,n))}finally{jo(1)}}const Yp="3.5.40";/**
* @vue/runtime-dom v3.5.40
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Qa;const Si=typeof window<"u"&&window.trustedTypes;if(Si)try{Qa=Si.createPolicy("vue",{createHTML:e=>e})}catch{}const Uc=Qa?e=>Qa.createHTML(e):e=>e,Xp="http://www.w3.org/2000/svg",Jp="http://www.w3.org/1998/Math/MathML",ln=typeof document<"u"?document:null,$i=ln&&ln.createElement("template"),Qp={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,s)=>{const o=t==="svg"?ln.createElementNS(Xp,e):t==="mathml"?ln.createElementNS(Jp,e):n?ln.createElement(e,{is:n}):ln.createElement(e);return e==="select"&&s&&s.multiple!=null&&o.setAttribute("multiple",s.multiple),o},createText:e=>ln.createTextNode(e),createComment:e=>ln.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>ln.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,s,o,a){const r=n?n.previousSibling:t.lastChild;if(o&&(o===a||o.nextSibling))for(;t.insertBefore(o.cloneNode(!0),n),!(o===a||!(o=o.nextSibling)););else{$i.innerHTML=Uc(s==="svg"?`<svg>${e}</svg>`:s==="mathml"?`<math>${e}</math>`:e);const i=$i.content;if(s==="svg"||s==="mathml"){const l=i.firstChild;for(;l.firstChild;)i.appendChild(l.firstChild);i.removeChild(l)}t.insertBefore(i,n)}return[r?r.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Zp=Symbol("_vtc");function eh(e,t,n){const s=e[Zp];s&&(t=(t?[t,...s]:[...s]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Ei=Symbol("_vod"),th=Symbol("_vsh"),nh=Symbol(""),sh=/(?:^|;)\s*display\s*:/;function oh(e,t,n){const s=e.style,o=Be(n);let a=!1;if(n&&!o){if(t)if(Be(t))for(const r of t.split(";")){const i=r.slice(0,r.indexOf(":")).trim();n[i]==null&&Is(s,i,"")}else for(const r in t)n[r]==null&&Is(s,r,"");for(const r in n){r==="display"&&(a=!0);const i=n[r];i!=null?rh(e,r,!Be(t)&&t?t[r]:void 0,i)||Is(s,r,i):Is(s,r,"")}}else if(o){if(t!==n){const r=s[nh];r&&(n+=";"+r),s.cssText=n,a=sh.test(n)}}else t&&e.removeAttribute("style");Ei in e&&(e[Ei]=a?s.display:"",e[th]&&(s.display="none"))}const _i=/\s*!important$/;function Is(e,t,n){if(me(n))n.forEach(s=>Is(e,t,s));else if(n==null&&(n=""),t.startsWith("--"))e.setProperty(t,n);else{const s=ah(e,t);_i.test(n)?e.setProperty(wn(s),n.replace(_i,""),"important"):e[s]=n}}const Ci=["Webkit","Moz","ms"],$a={};function ah(e,t){const n=$a[t];if(n)return n;let s=ht(t);if(s!=="filter"&&s in e)return $a[t]=s;s=Wo(s);for(let o=0;o<Ci.length;o++){const a=Ci[o]+s;if(a in e)return $a[t]=a}return t}function rh(e,t,n,s){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Be(s)&&n===s}const Ai="http://www.w3.org/1999/xlink";function Ti(e,t,n,s,o,a=hd(t)){s&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Ai,t.slice(6,t.length)):e.setAttributeNS(Ai,t,n):n==null||a&&!Hl(n)?e.removeAttribute(t):e.setAttribute(t,a?"":Bt(n)?String(n):n)}function Oi(e,t,n,s,o){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?Uc(n):n);return}const a=e.tagName;if(t==="value"&&a!=="PROGRESS"&&!a.includes("-")){const i=a==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(i!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(t),e._value=n;return}let r=!1;if(n===""||n==null){const i=typeof e[t];i==="boolean"?n=Hl(n):n==null&&i==="string"?(n="",r=!0):i==="number"&&(n=0,r=!0)}try{e[t]=n}catch{}r&&e.removeAttribute(o||t)}function Vn(e,t,n,s){e.addEventListener(t,n,s)}function ih(e,t,n,s){e.removeEventListener(t,n,s)}const Mi=Symbol("_vei");function lh(e,t,n,s,o=null){const a=e[Mi]||(e[Mi]={}),r=a[t];if(s&&r)r.value=s;else{const[i,l]=dh(t);if(s){const c=a[t]=fh(s,o);Vn(e,i,c,l)}else r&&(ih(e,i,r,l),a[t]=void 0)}}const ch=/(Once|Passive|Capture)$/,uh=/^on:?(?:Once|Passive|Capture)$/;function dh(e){let t,n;for(;(n=e.match(ch))&&!uh.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):wn(e.slice(2)),t]}let Ea=0;const ph=Promise.resolve(),hh=()=>Ea||(ph.then(()=>Ea=0),Ea=Date.now());function fh(e,t){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const o=n.value;if(me(o)){const a=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{a.call(s),s._stopped=!0};const r=o.slice(),i=[s];for(let l=0;l<r.length&&!s._stopped;l++){const c=r[l];c&&Vt(c,t,5,i)}}else Vt(o,t,5,[s])};return n.value=e,n.attached=hh(),n}const ji=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,mh=(e,t,n,s,o,a)=>{const r=o==="svg";t==="class"?eh(e,s,r):t==="style"?oh(e,n,s):Uo(t)?zo(t)||lh(e,t,n,s,a):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):gh(e,t,s,r))?(Oi(e,t,s),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Ti(e,t,s,r,a,t!=="value")):e._isVueCE&&(bh(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!Be(s)))?Oi(e,ht(t),s,a,t):(t==="true-value"?e._trueValue=s:t==="false-value"&&(e._falseValue=s),Ti(e,t,s,r))};function gh(e,t,n,s){if(s)return!!(t==="innerHTML"||t==="textContent"||t in e&&ji(t)&&we(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const o=e.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return ji(t)&&Be(n)?!1:t in e}function bh(e,t){const n=e._def.props;if(!n)return!1;const s=ht(t);return Array.isArray(n)?n.some(o=>ht(o)===s):Object.keys(n).some(o=>ht(o)===s)}const Do=e=>{const t=e.props["onUpdate:modelValue"]||!1;return me(t)?n=>xo(t,n):t};function vh(e){e.target.composing=!0}function Ii(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const fs=Symbol("_assign");function Ri(e,t,n){return t&&(e=e.trim()),n&&(e=Go(e)),e}const Lo={created(e,{modifiers:{lazy:t,trim:n,number:s}},o){e[fs]=Do(o);const a=s||o.props&&o.props.type==="number";Vn(e,t?"change":"input",r=>{r.target.composing||e[fs](Ri(e.value,n,a))}),(n||a)&&Vn(e,"change",()=>{e.value=Ri(e.value,n,a)}),t||(Vn(e,"compositionstart",vh),Vn(e,"compositionend",Ii),Vn(e,"change",Ii))},mounted(e,{value:t}){e.value=t??""},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:s,trim:o,number:a}},r){if(e[fs]=Do(r),e.composing)return;const i=(a||e.type==="number")&&!/^0\d/.test(e.value)?Go(e.value):e.value,l=t??"";if(i===l)return;const c=e.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===e&&e.type!=="range"&&(s&&t===n||o&&e.value.trim()===l)||(e.value=l)}},yh={deep:!0,created(e,{value:t,modifiers:{number:n}},s){e._modelValue=t,Vn(e,"change",()=>{const o=Array.prototype.filter.call(e.options,a=>a.selected).map(a=>n?Go(No(a)):No(a));e[fs](e.multiple?qo(e._modelValue)?new Set(o):o:o[0]),e._assigning=!0,Zn(()=>{e._assigning=!1})}),e[fs]=Do(s)},mounted(e,{value:t}){Di(e,t)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[fs]=Do(n)},updated(e,{value:t}){e._assigning||Di(e,t)}};function Di(e,t){const n=e.multiple,s=me(t);if(!(n&&!s&&!qo(t))){for(let o=0,a=e.options.length;o<a;o++){const r=e.options[o],i=No(r);if(n)if(s){const l=typeof i;l==="string"||l==="number"?r.selected=t.some(c=>String(c)===String(i)):r.selected=md(t,i)>-1}else r.selected=t.has(i);else if(to(No(r),t)){e.selectedIndex!==o&&(e.selectedIndex=o);return}}!n&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function No(e){return"_value"in e?e._value:e.value}const wh=["ctrl","shift","alt","meta"],xh={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>wh.some(n=>e[`${n}Key`]&&!t.includes(n))},on=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),s=t.join(".");return n[s]||(n[s]=(o,...a)=>{for(let r=0;r<t.length;r++){const i=xh[t[r]];if(i&&i(o,t))return}return e(o,...a)})},kh={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Rt=(e,t)=>{const n=e._withKeys||(e._withKeys={}),s=t.join(".");return n[s]||(n[s]=o=>{if(!("key"in o))return;const a=wn(o.key);if(t.some(r=>r===a||kh[r]===a))return e(o)})},Sh=et({patchProp:mh},Qp);let Li;function $h(){return Li||(Li=jp(Sh))}const Eh=(...e)=>{const t=$h().createApp(...e),{mount:n}=t;return t.mount=s=>{const o=Ch(s);if(!o)return;const a=t._component;!we(a)&&!a.render&&!a.template&&(a.template=o.innerHTML),o.nodeType===1&&(o.textContent="");const r=n(o,!1,_h(o));return o instanceof Element&&(o.removeAttribute("v-cloak"),o.setAttribute("data-v-app","")),r},t};function _h(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Ch(e){return Be(e)?document.querySelector(e):e}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const as=typeof document<"u";function zc(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function Ah(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&zc(e.default)}const Oe=Object.assign;function _a(e,t){const n={};for(const s in t){const o=t[s];n[s]=Ut(o)?o.map(e):e(o)}return n}const Hs=()=>{},Ut=Array.isArray;function Ni(e,t){const n={};for(const s in e)n[s]=s in t?t[s]:e[s];return n}const qc=/#/g,Th=/&/g,Oh=/\//g,Mh=/=/g,jh=/\?/g,Kc=/\+/g,Ih=/%5B/g,Rh=/%5D/g,Wc=/%5E/g,Dh=/%60/g,Gc=/%7B/g,Lh=/%7C/g,Yc=/%7D/g,Nh=/%20/g;function Br(e){return e==null?"":encodeURI(""+e).replace(Lh,"|").replace(Ih,"[").replace(Rh,"]")}function Ph(e){return Br(e).replace(Gc,"{").replace(Yc,"}").replace(Wc,"^")}function Za(e){return Br(e).replace(Kc,"%2B").replace(Nh,"+").replace(qc,"%23").replace(Th,"%26").replace(Dh,"`").replace(Gc,"{").replace(Yc,"}").replace(Wc,"^")}function Fh(e){return Za(e).replace(Mh,"%3D")}function Bh(e){return Br(e).replace(qc,"%23").replace(jh,"%3F")}function Hh(e){return Bh(e).replace(Oh,"%2F")}function Js(e){if(e==null)return null;try{return decodeURIComponent(""+e)}catch{}return""+e}const Vh=/\/$/,Uh=e=>e.replace(Vh,"");function Ca(e,t,n="/"){let s,o={},a="",r="";const i=t.indexOf("#");let l=t.indexOf("?");return l=i>=0&&l>i?-1:l,l>=0&&(s=t.slice(0,l),a=t.slice(l,i>0?i:t.length),o=e(a.slice(1))),i>=0&&(s=s||t.slice(0,i),r=t.slice(i,t.length)),s=Wh(s??t,n),{fullPath:s+a+r,path:s,query:o,hash:Js(r)}}function zh(e,t){const n=t.query?e(t.query):"";return t.path+(n&&"?")+n+(t.hash||"")}function Pi(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||"/"}function qh(e,t,n){const s=t.matched.length-1,o=n.matched.length-1;return s>-1&&s===o&&vs(t.matched[s],n.matched[o])&&Xc(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function vs(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function Xc(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!Kh(e[n],t[n]))return!1;return!0}function Kh(e,t){return Ut(e)?Fi(e,t):Ut(t)?Fi(t,e):(e==null?void 0:e.valueOf())===(t==null?void 0:t.valueOf())}function Fi(e,t){return Ut(t)?e.length===t.length&&e.every((n,s)=>n===t[s]):e.length===1&&e[0]===t}function Wh(e,t){if(e.startsWith("/"))return e;if(!e)return t;const n=t.split("/"),s=e.split("/"),o=s[s.length-1];(o===".."||o===".")&&s.push("");let a=n.length-1,r,i;for(r=0;r<s.length;r++)if(i=s[r],i!==".")if(i==="..")a>1&&a--;else break;return n.slice(0,a).join("/")+"/"+s.slice(r).join("/")}const An={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let er=function(e){return e.pop="pop",e.push="push",e}({}),Aa=function(e){return e.back="back",e.forward="forward",e.unknown="",e}({});function Gh(e){if(!e)if(as){const t=document.querySelector("base");e=t&&t.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),Uh(e)}const Yh=/^[^#]+#/;function Xh(e,t){return e.replace(Yh,"#")+t}function Jh(e,t){const n=document.documentElement.getBoundingClientRect(),s=e.getBoundingClientRect();return{behavior:t.behavior,left:s.left-n.left-(t.left||0),top:s.top-n.top-(t.top||0)}}const aa=()=>({left:window.scrollX,top:window.scrollY});function Qh(e){let t;if("el"in e){const n=e.el,s=typeof n=="string"&&n.startsWith("#"),o=typeof n=="string"?s?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!o)return;t=Jh(o,e)}else t=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left!=null?t.left:window.scrollX,t.top!=null?t.top:window.scrollY)}function Bi(e,t){return(history.state?history.state.position-t:-1)+e}const tr=new Map;function Zh(e,t){tr.set(e,t)}function ef(e){const t=tr.get(e);return tr.delete(e),t}function tf(e){return typeof e=="string"||e&&typeof e=="object"}function Jc(e){return typeof e=="string"||typeof e=="symbol"}let He=function(e){return e[e.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",e[e.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",e[e.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",e[e.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",e[e.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",e}({});const Qc=Symbol("");He.MATCHER_NOT_FOUND+"",He.NAVIGATION_GUARD_REDIRECT+"",He.NAVIGATION_ABORTED+"",He.NAVIGATION_CANCELLED+"",He.NAVIGATION_DUPLICATED+"";function ys(e,t){return Oe(new Error,{type:e,[Qc]:!0},t)}function an(e,t){return e instanceof Error&&Qc in e&&(t==null||!!(e.type&t))}const nf=["params","query","hash"];function sf(e){if(typeof e=="string")return e;if(e.path!=null)return e.path;const t={};for(const n of nf)n in e&&(t[n]=e[n]);return JSON.stringify(t,null,2)}function of(e){const t={};if(e===""||e==="?")return t;const n=(e[0]==="?"?e.slice(1):e).split("&");for(let s=0;s<n.length;++s){const o=n[s].replace(Kc," "),a=o.indexOf("="),r=Js(a<0?o:o.slice(0,a)),i=a<0?null:Js(o.slice(a+1));if(r in t){let l=t[r];Ut(l)||(l=t[r]=[l]),l.push(i)}else t[r]=i}return t}function Hi(e){let t="";for(let n in e){const s=e[n];if(n=Fh(n),s==null){s!==void 0&&(t+=(t.length?"&":"")+n);continue}(Ut(s)?s.map(o=>o&&Za(o)):[s&&Za(s)]).forEach(o=>{o!==void 0&&(t+=(t.length?"&":"")+n,o!=null&&(t+="="+o))})}return t}function af(e){const t={};for(const n in e){const s=e[n];s!==void 0&&(t[n]=Ut(s)?s.map(o=>o==null?null:""+o):s==null?s:""+s)}return t}const rf=Symbol(""),Vi=Symbol(""),ra=Symbol(""),Hr=Symbol(""),nr=Symbol("");function Ts(){let e=[];function t(s){return e.push(s),()=>{const o=e.indexOf(s);o>-1&&e.splice(o,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function Mn(e,t,n,s,o,a=r=>r()){const r=s&&(s.enterCallbacks[o]=s.enterCallbacks[o]||[]);return()=>new Promise((i,l)=>{const c=p=>{p===!1?l(ys(He.NAVIGATION_ABORTED,{from:n,to:t})):p instanceof Error?l(p):tf(p)?l(ys(He.NAVIGATION_GUARD_REDIRECT,{from:t,to:p})):(r&&s.enterCallbacks[o]===r&&typeof p=="function"&&r.push(p),i())},u=a(()=>e.call(s&&s.instances[o],t,n,c));let d=Promise.resolve(u);e.length<3&&(d=d.then(c)),d.catch(p=>l(p))})}function Ta(e,t,n,s,o=a=>a()){const a=[];for(const r of e)for(const i in r.components){let l=r.components[i];if(!(t!=="beforeRouteEnter"&&!r.instances[i]))if(zc(l)){const c=(l.__vccOpts||l)[t];c&&a.push(Mn(c,n,s,r,i,o))}else{let c=l();a.push(()=>c.then(u=>{if(!u)throw new Error(`Couldn't resolve component "${i}" at "${r.path}"`);const d=Ah(u)?u.default:u;r.mods[i]=u,r.components[i]=d;const p=(d.__vccOpts||d)[t];return p&&Mn(p,n,s,r,i,o)()}))}}return a}function lf(e,t){const n=[],s=[],o=[],a=Math.max(t.matched.length,e.matched.length);for(let r=0;r<a;r++){const i=t.matched[r];i&&(e.matched.find(c=>vs(c,i))?s.push(i):n.push(i));const l=e.matched[r];l&&(t.matched.find(c=>vs(c,l))||o.push(l))}return[n,s,o]}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let cf=()=>location.protocol+"//"+location.host;function Zc(e,t){const{pathname:n,search:s,hash:o}=t,a=e.indexOf("#");if(a>-1){let r=o.includes(e.slice(a))?e.slice(a).length:1,i=o.slice(r);return i[0]!=="/"&&(i="/"+i),Pi(i,"")}return Pi(n,e)+s+o}function uf(e,t,n,s){let o=[],a=[],r=null;const i=({state:p})=>{const h=Zc(e,location),v=n.value,b=t.value;let y=0;if(p){if(n.value=h,t.value=p,r&&r===v){r=null;return}y=b?p.position-b.position:0}else s(h);o.forEach(g=>{g(n.value,v,{delta:y,type:er.pop,direction:y?y>0?Aa.forward:Aa.back:Aa.unknown})})};function l(){r=n.value}function c(p){o.push(p);const h=()=>{const v=o.indexOf(p);v>-1&&o.splice(v,1)};return a.push(h),h}function u(){if(document.visibilityState==="hidden"){const{history:p}=window;if(!p.state)return;p.replaceState(Oe({},p.state,{scroll:aa()}),"")}}function d(){for(const p of a)p();a=[],window.removeEventListener("popstate",i),window.removeEventListener("pagehide",u),document.removeEventListener("visibilitychange",u)}return window.addEventListener("popstate",i),window.addEventListener("pagehide",u),document.addEventListener("visibilitychange",u),{pauseListeners:l,listen:c,destroy:d}}function Ui(e,t,n,s=!1,o=!1){return{back:e,current:t,forward:n,replaced:s,position:window.history.length,scroll:o?aa():null}}function df(e){const{history:t,location:n}=window,s={value:Zc(e,n)},o={value:t.state};o.value||a(s.value,{back:null,current:s.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function a(l,c,u){const d=e.indexOf("#"),p=d>-1?(n.host&&document.querySelector("base")?e:e.slice(d))+l:cf()+e+l;try{t[u?"replaceState":"pushState"](c,"",p),o.value=c}catch(h){console.error(h),n[u?"replace":"assign"](p)}}function r(l,c){a(l,Oe({},t.state,Ui(o.value.back,l,o.value.forward,!0),c,{position:o.value.position}),!0),s.value=l}function i(l,c){const u=Oe({},o.value,t.state,{forward:l,scroll:aa()});a(u.current,u,!0),a(l,Oe({},Ui(s.value,l,null),{position:u.position+1},c),!1),s.value=l}return{location:s,state:o,push:i,replace:r}}function pf(e){e=Gh(e);const t=df(e),n=uf(e,t.state,t.location,t.replace);function s(a,r=!0){r||n.pauseListeners(),history.go(a)}const o=Oe({location:"",base:e,go:s,createHref:Xh.bind(null,e)},t,n);return Object.defineProperty(o,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(o,"state",{enumerable:!0,get:()=>t.state.value}),o}function hf(e){return e=location.host?e||location.pathname+location.search:"",e.includes("#")||(e+="#"),pf(e)}let zn=function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.Group=2]="Group",e}({});var qe=function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.ParamRegExp=2]="ParamRegExp",e[e.ParamRegExpEnd=3]="ParamRegExpEnd",e[e.EscapeNext=4]="EscapeNext",e}(qe||{});const ff={type:zn.Static,value:""},mf=/[a-zA-Z0-9_]/;function gf(e){if(!e)return[[]];if(e==="/")return[[ff]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function t(h){throw new Error(`ERR (${n})/"${c}": ${h}`)}let n=qe.Static,s=n;const o=[];let a;function r(){a&&o.push(a),a=[]}let i=0,l,c="",u="";function d(){c&&(n===qe.Static?a.push({type:zn.Static,value:c}):n===qe.Param||n===qe.ParamRegExp||n===qe.ParamRegExpEnd?(a.length>1&&(l==="*"||l==="+")&&t(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`),a.push({type:zn.Param,value:c,regexp:u,repeatable:l==="*"||l==="+",optional:l==="*"||l==="?"})):t("Invalid state to consume buffer"),c="")}function p(){c+=l}for(;i<e.length;){if(l=e[i++],l==="\\"&&n!==qe.ParamRegExp){s=n,n=qe.EscapeNext;continue}switch(n){case qe.Static:l==="/"?(c&&d(),r()):l===":"?(d(),n=qe.Param):p();break;case qe.EscapeNext:p(),n=s;break;case qe.Param:l==="("?n=qe.ParamRegExp:mf.test(l)?p():(d(),n=qe.Static,l!=="*"&&l!=="?"&&l!=="+"&&i--);break;case qe.ParamRegExp:l===")"?u[u.length-1]=="\\"?u=u.slice(0,-1)+l:n=qe.ParamRegExpEnd:u+=l;break;case qe.ParamRegExpEnd:d(),n=qe.Static,l!=="*"&&l!=="?"&&l!=="+"&&i--,u="";break;default:t("Unknown state");break}}return n===qe.ParamRegExp&&t(`Unfinished custom RegExp for param "${c}"`),d(),r(),o}const zi="[^/]+?",bf={sensitive:!1,strict:!1,start:!0,end:!0};var gt=function(e){return e[e._multiplier=10]="_multiplier",e[e.Root=90]="Root",e[e.Segment=40]="Segment",e[e.SubSegment=30]="SubSegment",e[e.Static=40]="Static",e[e.Dynamic=20]="Dynamic",e[e.BonusCustomRegExp=10]="BonusCustomRegExp",e[e.BonusWildcard=-50]="BonusWildcard",e[e.BonusRepeatable=-20]="BonusRepeatable",e[e.BonusOptional=-8]="BonusOptional",e[e.BonusStrict=.7000000000000001]="BonusStrict",e[e.BonusCaseSensitive=.25]="BonusCaseSensitive",e}(gt||{});const vf=/[.+*?^${}()[\]/\\]/g;function yf(e,t){const n=Oe({},bf,t),s=[];let o=n.start?"^":"";const a=[];for(const c of e){const u=c.length?[]:[gt.Root];n.strict&&!c.length&&(o+="/");for(let d=0;d<c.length;d++){const p=c[d];let h=gt.Segment+(n.sensitive?gt.BonusCaseSensitive:0);if(p.type===zn.Static)d||(o+="/"),o+=p.value.replace(vf,"\\$&"),h+=gt.Static;else if(p.type===zn.Param){const{value:v,repeatable:b,optional:y,regexp:g}=p;a.push({name:v,repeatable:b,optional:y});const x=g||zi;if(x!==zi){h+=gt.BonusCustomRegExp;try{`${x}`}catch(E){throw new Error(`Invalid custom RegExp for param "${v}" (${x}): `+E.message)}}let S=b?`((?:${x})(?:/(?:${x}))*)`:`(${x})`;d||(S=y&&c.length<2?`(?:/${S})`:"/"+S),y&&(S+="?"),o+=S,h+=gt.Dynamic,y&&(h+=gt.BonusOptional),b&&(h+=gt.BonusRepeatable),x===".*"&&(h+=gt.BonusWildcard)}u.push(h)}s.push(u)}if(n.strict&&n.end){const c=s.length-1;s[c][s[c].length-1]+=gt.BonusStrict}n.strict||(o+="/?"),n.end?o+="$":n.strict&&!o.endsWith("/")&&(o+="(?:/|$)");const r=new RegExp(o,n.sensitive?"":"i");function i(c){const u=c.match(r),d={};if(!u)return null;for(let p=1;p<u.length;p++){const h=u[p]||"",v=a[p-1];d[v.name]=h&&v.repeatable?h.split("/"):h}return d}function l(c){let u="",d=!1;for(const p of e){(!d||!u.endsWith("/"))&&(u+="/"),d=!1;for(const h of p)if(h.type===zn.Static)u+=h.value;else if(h.type===zn.Param){const{value:v,repeatable:b,optional:y}=h,g=v in c?c[v]:"";if(Ut(g)&&!b)throw new Error(`Provided param "${v}" is an array but it is not repeatable (* or + modifiers)`);const x=Ut(g)?g.join("/"):g;if(!x)if(y)p.length<2&&(u.endsWith("/")?u=u.slice(0,-1):d=!0);else throw new Error(`Missing required param "${v}"`);u+=x}}return u||"/"}return{re:r,score:s,keys:a,parse:i,stringify:l}}function wf(e,t){let n=0;for(;n<e.length&&n<t.length;){const s=t[n]-e[n];if(s)return s;n++}return e.length<t.length?e.length===1&&e[0]===gt.Static+gt.Segment?-1:1:e.length>t.length?t.length===1&&t[0]===gt.Static+gt.Segment?1:-1:0}function eu(e,t){let n=0;const s=e.score,o=t.score;for(;n<s.length&&n<o.length;){const a=wf(s[n],o[n]);if(a)return a;n++}if(Math.abs(o.length-s.length)===1){if(qi(s))return 1;if(qi(o))return-1}return o.length-s.length}function qi(e){const t=e[e.length-1];return e.length>0&&t[t.length-1]<0}const xf={strict:!1,end:!0,sensitive:!1};function kf(e,t,n){const s=yf(gf(e.path),n),o=Oe(s,{record:e,parent:t,children:[],alias:[]});return t&&!o.record.aliasOf==!t.record.aliasOf&&t.children.push(o),o}function Sf(e,t){const n=[],s=new Map;t=Ni(xf,t);function o(d){return s.get(d)}function a(d,p,h){const v=!h,b=Wi(d);b.aliasOf=h&&h.record;const y=Ni(t,d),g=[b];if("alias"in d){const E=typeof d.alias=="string"?[d.alias]:d.alias;for(const O of E)g.push(Wi(Oe({},b,{components:h?h.record.components:b.components,path:O,aliasOf:h?h.record:b})))}let x,S;for(const E of g){const{path:O}=E;if(p&&O[0]!=="/"){const N=p.record.path,U=N[N.length-1]==="/"?"":"/";E.path=p.record.path+(O&&U+O)}if(x=kf(E,p,y),h?h.alias.push(x):(S=S||x,S!==x&&S.alias.push(x),v&&d.name&&!Gi(x)&&r(d.name)),tu(x)&&l(x),b.children){const N=b.children;for(let U=0;U<N.length;U++)a(N[U],x,h&&h.children[U])}h=h||x}return S?()=>{r(S)}:Hs}function r(d){if(Jc(d)){const p=s.get(d);p&&(s.delete(d),n.splice(n.indexOf(p),1),p.children.forEach(r),p.alias.forEach(r))}else{const p=n.indexOf(d);p>-1&&(n.splice(p,1),d.record.name&&s.delete(d.record.name),d.children.forEach(r),d.alias.forEach(r))}}function i(){return n}function l(d){const p=_f(d,n);n.splice(p,0,d),d.record.name&&!Gi(d)&&s.set(d.record.name,d)}function c(d,p){let h,v={},b,y;if("name"in d&&d.name){if(h=s.get(d.name),!h)throw ys(He.MATCHER_NOT_FOUND,{location:d});y=h.record.name,v=Oe(Ki(p.params,h.keys.filter(S=>!S.optional).concat(h.parent?h.parent.keys.filter(S=>S.optional):[]).map(S=>S.name)),d.params&&Ki(d.params,h.keys.map(S=>S.name))),b=h.stringify(v)}else if(d.path!=null)b=d.path,h=n.find(S=>S.re.test(b)),h&&(v=h.parse(b),y=h.record.name);else{if(h=p.name?s.get(p.name):n.find(S=>S.re.test(p.path)),!h)throw ys(He.MATCHER_NOT_FOUND,{location:d,currentLocation:p});y=h.record.name,v=Oe({},p.params,d.params),b=h.stringify(v)}const g=[];let x=h;for(;x;)g.unshift(x.record),x=x.parent;return{name:y,path:b,params:v,matched:g,meta:Ef(g)}}e.forEach(d=>a(d));function u(){n.length=0,s.clear()}return{addRoute:a,resolve:c,removeRoute:r,clearRoutes:u,getRoutes:i,getRecordMatcher:o}}function Ki(e,t){const n={};for(const s of t)s in e&&(n[s]=e[s]);return n}function Wi(e){const t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:$f(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function $f(e){const t={},n=e.props||!1;if("component"in e)t.default=n;else for(const s in e.components)t[s]=typeof n=="object"?n[s]:n;return t}function Gi(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function Ef(e){return e.reduce((t,n)=>Oe(t,n.meta),{})}function _f(e,t){let n=0,s=t.length;for(;n!==s;){const a=n+s>>1;eu(e,t[a])<0?s=a:n=a+1}const o=Cf(e);return o&&(s=t.lastIndexOf(o,s-1)),s}function Cf(e){let t=e;for(;t=t.parent;)if(tu(t)&&eu(e,t)===0)return t}function tu({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function Yi(e){const t=Nt(ra),n=Nt(Hr),s=$(()=>{const l=f(e.to);return t.resolve(l)}),o=$(()=>{const{matched:l}=s.value,{length:c}=l,u=l[c-1],d=n.matched;if(!u||!d.length)return-1;const p=d.findIndex(vs.bind(null,u));if(p>-1)return p;const h=Xi(l[c-2]);return c>1&&Xi(u)===h&&d[d.length-1].path!==h?d.findIndex(vs.bind(null,l[c-2])):p}),a=$(()=>o.value>-1&&Mf(n.params,s.value.params)),r=$(()=>o.value>-1&&o.value===n.matched.length-1&&Xc(n.params,s.value.params));function i(l={}){if(Of(l)){const c=t[f(e.replace)?"replace":"push"](f(e.to)).catch(Hs);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>c),c}return Promise.resolve()}return{route:s,href:$(()=>s.value.href),isActive:a,isExactActive:r,navigate:i}}function Af(e){return e.length===1?e[0]:e}const Tf=Z({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Yi,setup(e,{slots:t}){const n=Ne(Yi(e)),{options:s}=Nt(ra),o=$(()=>({[Ji(e.activeClass,s.linkActiveClass,"router-link-active")]:n.isActive,[Ji(e.exactActiveClass,s.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const a=t.default&&Af(t.default(n));return e.custom?a:Vc("a",{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:o.value},a)}}}),jn=Tf;function Of(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const t=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function Mf(e,t){for(const n in t){const s=t[n],o=e[n];if(typeof s=="string"){if(s!==o)return!1}else if(!Ut(o)||o.length!==s.length||s.some((a,r)=>a.valueOf()!==o[r].valueOf()))return!1}return!0}function Xi(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const Ji=(e,t,n)=>e??t??n,jf=Z({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){const s=Nt(nr),o=$(()=>e.route||s.value),a=Nt(Vi,0),r=$(()=>{let c=f(a);const{matched:u}=o.value;let d;for(;(d=u[c])&&!d.components;)c++;return c}),i=$(()=>o.value.matched[r.value]);ko(Vi,$(()=>r.value+1)),ko(rf,i),ko(nr,o);const l=L();return Ae(()=>[l.value,i.value,e.name],([c,u,d],[p,h,v])=>{u&&(u.instances[d]=c,h&&h!==u&&c&&c===p&&(u.leaveGuards.size||(u.leaveGuards=h.leaveGuards),u.updateGuards.size||(u.updateGuards=h.updateGuards))),c&&u&&(!h||!vs(u,h)||!p)&&(u.enterCallbacks[d]||[]).forEach(b=>b(c))},{flush:"post"}),()=>{const c=o.value,u=e.name,d=i.value,p=d&&d.components[u];if(!p)return Qi(n.default,{Component:p,route:c});const h=d.props[u],v=h?h===!0?c.params:typeof h=="function"?h(c):h:null,y=Vc(p,Oe({},v,t,{onVnodeUnmounted:g=>{g.component.isUnmounted&&(d.instances[u]=null)},ref:l}));return Qi(n.default,{Component:y,route:c})||y}}});function Qi(e,t){if(!e)return null;const n=e(t);return n.length===1?n[0]:n}const nu=jf;function If(e){const t=Sf(e.routes,e),n=e.parseQuery||of,s=e.stringifyQuery||Hi,o=e.history,a=Ts(),r=Ts(),i=Ts(),l=jr(An);let c=An;as&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const u=_a.bind(null,V=>""+V),d=_a.bind(null,Hh),p=_a.bind(null,Js);function h(V,le){let oe,pe;return Jc(V)?(oe=t.getRecordMatcher(V),pe=le):pe=V,t.addRoute(pe,oe)}function v(V){const le=t.getRecordMatcher(V);le&&t.removeRoute(le)}function b(){return t.getRoutes().map(V=>V.record)}function y(V){return!!t.getRecordMatcher(V)}function g(V,le){if(le=Oe({},le||l.value),typeof V=="string"){const M=Ca(n,V,le.path),H=t.resolve({path:M.path},le),z=o.createHref(M.fullPath);return Oe(M,H,{params:p(H.params),hash:Js(M.hash),redirectedFrom:void 0,href:z})}let oe;if(V.path!=null)oe=Oe({},V,{path:Ca(n,V.path,le.path).path});else{const M=Oe({},V.params);for(const H in M)M[H]==null&&delete M[H];oe=Oe({},V,{params:d(M)}),le.params=d(le.params)}const pe=t.resolve(oe,le),Se=V.hash||"";pe.params=u(p(pe.params));const k=zh(s,Oe({},V,{hash:Ph(Se),path:pe.path})),C=o.createHref(k);return Oe({fullPath:k,hash:Se,query:s===Hi?af(V.query):V.query||{}},pe,{redirectedFrom:void 0,href:C})}function x(V){return typeof V=="string"?Ca(n,V,l.value.path):Oe({},V)}function S(V,le){if(c!==V)return ys(He.NAVIGATION_CANCELLED,{from:le,to:V})}function E(V){return U(V)}function O(V){return E(Oe(x(V),{replace:!0}))}function N(V,le){const oe=V.matched[V.matched.length-1];if(oe&&oe.redirect){const{redirect:pe}=oe;let Se=typeof pe=="function"?pe(V,le):pe;return typeof Se=="string"&&(Se=Se.includes("?")||Se.includes("#")?Se=x(Se):{path:Se},Se.params={}),Oe({query:V.query,hash:V.hash,params:Se.path!=null?{}:V.params},Se)}}function U(V,le){const oe=c=g(V),pe=l.value,Se=V.state,k=V.force,C=V.replace===!0,M=N(oe,pe);if(M)return U(Oe(x(M),{state:typeof M=="object"?Oe({},Se,M.state):Se,force:k,replace:C}),le||oe);const H=oe;H.redirectedFrom=le;let z;return!k&&qh(s,pe,oe)&&(z=ys(He.NAVIGATION_DUPLICATED,{to:H,from:pe}),tt(pe,pe,!0,!1)),(z?Promise.resolve(z):P(H,pe)).catch(B=>an(B)?an(B,He.NAVIGATION_GUARD_REDIRECT)?B:$e(B):W(B,H,pe)).then(B=>{if(B){if(an(B,He.NAVIGATION_GUARD_REDIRECT))return U(Oe({replace:C},x(B.to),{state:typeof B.to=="object"?Oe({},Se,B.to.state):Se,force:k}),le||H)}else B=ke(H,pe,!0,C,Se);return q(H,pe,B),B})}function F(V,le){const oe=S(V,le);return oe?Promise.reject(oe):Promise.resolve()}function I(V){const le=Te.values().next().value;return le&&typeof le.runWithContext=="function"?le.runWithContext(V):V()}function P(V,le){let oe;const[pe,Se,k]=lf(V,le);oe=Ta(pe.reverse(),"beforeRouteLeave",V,le);for(const M of pe)M.leaveGuards.forEach(H=>{oe.push(Mn(H,V,le))});const C=F.bind(null,V,le);return oe.push(C),lt(oe).then(()=>{oe=[];for(const M of a.list())oe.push(Mn(M,V,le));return oe.push(C),lt(oe)}).then(()=>{oe=Ta(Se,"beforeRouteUpdate",V,le);for(const M of Se)M.updateGuards.forEach(H=>{oe.push(Mn(H,V,le))});return oe.push(C),lt(oe)}).then(()=>{oe=[];for(const M of k)if(M.beforeEnter)if(Ut(M.beforeEnter))for(const H of M.beforeEnter)oe.push(Mn(H,V,le));else oe.push(Mn(M.beforeEnter,V,le));return oe.push(C),lt(oe)}).then(()=>(V.matched.forEach(M=>M.enterCallbacks={}),oe=Ta(k,"beforeRouteEnter",V,le,I),oe.push(C),lt(oe))).then(()=>{oe=[];for(const M of r.list())oe.push(Mn(M,V,le));return oe.push(C),lt(oe)}).catch(M=>an(M,He.NAVIGATION_CANCELLED)?M:Promise.reject(M))}function q(V,le,oe){i.list().forEach(pe=>I(()=>pe(V,le,oe)))}function ke(V,le,oe,pe,Se){const k=S(V,le);if(k)return k;const C=le===An,M=as?history.state:{};oe&&(pe||C?o.replace(V.fullPath,Oe({scroll:C&&M&&M.scroll},Se)):o.push(V.fullPath,Se)),l.value=V,tt(V,le,oe,C),$e()}let G;function ae(){G||(G=o.listen((V,le,oe)=>{if(!ze.listening)return;const pe=g(V),Se=N(pe,ze.currentRoute.value);if(Se){U(Oe(Se,{replace:!0,force:!0}),pe).catch(Hs);return}c=pe;const k=l.value;as&&Zh(Bi(k.fullPath,oe.delta),aa()),P(pe,k).catch(C=>an(C,He.NAVIGATION_ABORTED|He.NAVIGATION_CANCELLED)?C:an(C,He.NAVIGATION_GUARD_REDIRECT)?(U(Oe(x(C.to),{force:!0}),pe).then(M=>{an(M,He.NAVIGATION_ABORTED|He.NAVIGATION_DUPLICATED)&&!oe.delta&&oe.type===er.pop&&o.go(-1,!1)}).catch(Hs),Promise.reject()):(oe.delta&&o.go(-oe.delta,!1),W(C,pe,k))).then(C=>{C=C||ke(pe,k,!1),C&&(oe.delta&&!an(C,He.NAVIGATION_CANCELLED)?o.go(-oe.delta,!1):oe.type===er.pop&&an(C,He.NAVIGATION_ABORTED|He.NAVIGATION_DUPLICATED)&&o.go(-1,!1)),q(pe,k,C)}).catch(Hs)}))}let R=Ts(),J=Ts(),de;function W(V,le,oe){$e(V);const pe=J.list();return pe.length?pe.forEach(Se=>Se(V,le,oe)):console.error(V),Promise.reject(V)}function ie(){return de&&l.value!==An?Promise.resolve():new Promise((V,le)=>{R.add([V,le])})}function $e(V){return de||(de=!V,ae(),R.list().forEach(([le,oe])=>V?oe(V):le()),R.reset()),V}function tt(V,le,oe,pe){const{scrollBehavior:Se}=e;if(!as||!Se)return Promise.resolve();const k=!oe&&ef(Bi(V.fullPath,0))||(pe||!oe)&&history.state&&history.state.scroll||null;return Zn().then(()=>Se(V,le,k)).then(C=>C&&Qh(C)).catch(C=>W(C,V,le))}const X=V=>o.go(V);let ge;const Te=new Set,ze={currentRoute:l,listening:!0,addRoute:h,removeRoute:v,clearRoutes:t.clearRoutes,hasRoute:y,getRoutes:b,resolve:g,options:e,push:E,replace:O,go:X,back:()=>X(-1),forward:()=>X(1),beforeEach:a.add,beforeResolve:r.add,afterEach:i.add,onError:J.add,isReady:ie,install(V){V.component("RouterLink",jn),V.component("RouterView",nu),V.config.globalProperties.$router=ze,Object.defineProperty(V.config.globalProperties,"$route",{enumerable:!0,get:()=>f(l)}),as&&!ge&&l.value===An&&(ge=!0,E(o.location).catch(pe=>{}));const le={};for(const pe in An)Object.defineProperty(le,pe,{get:()=>l.value[pe],enumerable:!0});V.provide(ra,ze),V.provide(Hr,oc(le)),V.provide(nr,l);const oe=V.unmount;Te.add(V),V.unmount=function(){Te.delete(V),Te.size<1&&(c=An,G&&G(),G=null,l.value=An,ge=!1,de=!1),oe()}}};function lt(V){return V.reduce((le,oe)=>le.then(()=>I(oe)),Promise.resolve())}return ze}function Vr(){return Nt(ra)}function Ur(e){return Nt(Hr)}const Fe=(e,t,n,s,o,a,r)=>({array:[...e],comparing:t,swapping:n,sorted:[...s],comparisons:o,swaps:a,done:!1,line:r}),jt=(e,t,n,s)=>({array:[...e],comparing:[],swapping:[],sorted:e.map((o,a)=>a),comparisons:t,swaps:n,done:!0,line:s});function*Rf(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0;for(let r=0;r<n-1;r++){let i=!1;for(let l=0;l<n-1-r;l++)o++,yield Fe(t,[l,l+1],[],s,o,a,2),t[l]>t[l+1]&&([t[l],t[l+1]]=[t[l+1],t[l]],a++,i=!0,yield Fe(t,[],[l,l+1],s,o,a,3));if(s.add(n-1-r),!i)break}yield jt(t,o,a,6)}function*Df(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0;for(let r=0;r<n;r++){let i=r;for(let l=r+1;l<n;l++)o++,yield Fe(t,[i,l],[],s,o,a,3),t[l]<t[i]&&(i=l);i!==r&&([t[r],t[i]]=[t[i],t[r]],a++,yield Fe(t,[],[r,i],s,o,a,5)),s.add(r)}yield jt(t,o,a,7)}function*Lf(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0;for(let r=1;r<n;r++){let i=r;for(;i>0&&(o++,yield Fe(t,[i-1,i],[],s,o,a,2),t[i-1]>t[i]);)[t[i-1],t[i]]=[t[i],t[i-1]],a++,yield Fe(t,[],[i-1,i],s,o,a,3),i--}yield jt(t,o,a,5)}function*Nf(e){const t=[...e],n=new Set;let s=0,o=0;function*a(r,i){if(i-r<=1)return;const l=r+i>>1;yield*a(r,l),yield*a(l,i);const c=[];let u=r,d=l;for(;u<l&&d<i;)s++,yield Fe(t,[u,d],[],n,s,o,5),t[u]<=t[d]?c.push(t[u++]):c.push(t[d++]);for(;u<l;)c.push(t[u++]);for(;d<i;)c.push(t[d++]);for(let p=0;p<c.length;p++)t[r+p]=c[p],o++,yield Fe(t,[],[r+p],n,s,o,7)}yield*a(0,t.length),yield jt(t,s,o,8)}function*Pf(e){const t=[...e],n=new Set;let s=0,o=0;function*a(r,i){if(r>i)return;if(r===i){n.add(r);return}const l=t[i];let c=r;for(let u=r;u<i;u++)s++,yield Fe(t,[u,i],[],n,s,o,4),t[u]<l&&(c!==u&&([t[c],t[u]]=[t[u],t[c]],o++,yield Fe(t,[],[c,u],n,s,o,5)),c++);c!==i&&([t[c],t[i]]=[t[i],t[c]],o++,yield Fe(t,[],[c,i],n,s,o,6)),n.add(c),yield*a(r,c-1),yield*a(c+1,i)}yield*a(0,t.length-1),yield jt(t,s,o,8)}function*Ff(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0;function*r(i,l){for(;2*i+1<=l;){let c=2*i+1;if(c+1<=l&&(o++,yield Fe(t,[c,c+1],[],s,o,a,2),t[c]<t[c+1]&&c++),o++,yield Fe(t,[i,c],[],s,o,a,3),t[i]<t[c])[t[i],t[c]]=[t[c],t[i]],a++,yield Fe(t,[],[i,c],s,o,a,4),i=c;else return}}for(let i=(n>>1)-1;i>=0;i--)yield*r(i,n-1);for(let i=n-1;i>0;i--)[t[0],t[i]]=[t[i],t[0]],a++,yield Fe(t,[],[0,i],s,o,a,8),s.add(i),yield*r(0,i-1);s.add(0),yield jt(t,o,a,10)}function*Bf(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0;for(let r=Math.floor(n/2);r>0;r=Math.floor(r/2))for(let i=r;i<n;i++){let l=i;for(;l>=r&&(o++,yield Fe(t,[l-r,l],[],s,o,a,3),t[l-r]>t[l]);)[t[l-r],t[l]]=[t[l],t[l-r]],a++,yield Fe(t,[],[l-r,l],s,o,a,4),l-=r}yield jt(t,o,a,6)}const Hf=1.3;function*Vf(e){const t=[...e],n=t.length,s=new Set;let o=0,a=0,r=n,i=!0;for(;r>1||i;){r=Math.floor(r/Hf),r<1&&(r=1),i=!1;for(let l=0;l+r<n;l++)o++,yield Fe(t,[l,l+r],[],s,o,a,5),t[l]>t[l+r]&&([t[l],t[l+r]]=[t[l+r],t[l]],a++,i=!0,yield Fe(t,[],[l,l+r],s,o,a,6))}yield jt(t,o,a,7)}function*Uf(e){const t=[...e],n=t.length,s=new Set,o=0;let a=0;if(n===0){yield jt(t,o,a,8);return}const r=Math.max(...t),i=new Array(r+1).fill(0);for(let c=0;c<n;c++)yield Fe(t,[c],[],s,o,a,2),i[t[c]]++;for(let c=1;c<=r;c++)i[c]+=i[c-1];const l=new Array(n).fill(0);for(let c=n-1;c>=0;c--){const u=t[c],d=--i[u];l[d]=u,a++,yield Fe(l,[],[d],s,o,a,7)}yield jt(l,o,a,8)}const uo=10;function*zf(e){let t=[...e];const n=t.length,s=new Set,o=0;let a=0;if(n===0){yield jt(t,o,a,11);return}const r=Math.max(...t);for(let i=1;Math.floor(r/i)>0;i*=uo){const l=d=>Math.floor(d/i)%uo,c=new Array(uo).fill(0);for(let d=0;d<n;d++)yield Fe(t,[d],[],s,o,a,4),c[l(t[d])]++;for(let d=1;d<uo;d++)c[d]+=c[d-1];const u=new Array(n).fill(0);for(let d=n-1;d>=0;d--){const p=--c[l(t[d])];u[p]=t[d],a++,yield Fe(u,[],[p],s,o,a,9)}t=u}yield jt(t,o,a,11)}const Gn={bubble:{name:"Bubble Sort",generator:Rf,description:"Repeatedly compares adjacent elements and swaps them if out of order, letting the largest values bubble to the end each pass.",complexity:{best:"O(n)",average:"O(n²)",worst:"O(n²)",space:"O(1)"},stable:!0},selection:{name:"Selection Sort",generator:Df,description:"Scans the unsorted region for the minimum element and swaps it into place, growing a sorted prefix from the front.",complexity:{best:"O(n²)",average:"O(n²)",worst:"O(n²)",space:"O(1)"},stable:!1},insertion:{name:"Insertion Sort",generator:Lf,description:"Builds the sorted array one item at a time by shifting each new element left until it sits in the correct spot.",complexity:{best:"O(n)",average:"O(n²)",worst:"O(n²)",space:"O(1)"},stable:!0},merge:{name:"Merge Sort",generator:Nf,description:"Divides the array in half recursively, sorts each half, then merges the sorted halves back together. Consistent O(n log n).",complexity:{best:"O(n log n)",average:"O(n log n)",worst:"O(n log n)",space:"O(n)"},stable:!0},quick:{name:"Quick Sort",generator:Pf,description:"Partitions the array around a pivot so smaller values sit left and larger right, then recurses into each side. Fast in practice.",complexity:{best:"O(n log n)",average:"O(n log n)",worst:"O(n²)",space:"O(log n)"},stable:!1},heap:{name:"Heap Sort",generator:Ff,description:"Builds a max-heap, then repeatedly moves the largest element to the end and re-heapifies the shrinking heap.",complexity:{best:"O(n log n)",average:"O(n log n)",worst:"O(n log n)",space:"O(1)"},stable:!1},shell:{name:"Shell Sort",generator:Bf,description:"Generalizes insertion sort by comparing and swapping elements far apart first, shrinking the gap each pass until a final gap-1 pass leaves the array sorted.",complexity:{best:"O(n log n)",average:"O(n^1.5)",worst:"O(n²)",space:"O(1)"},stable:!1},comb:{name:"Comb Sort",generator:Vf,description:"Improves bubble sort by comparing elements separated by a shrinking gap (÷1.3 each pass) instead of only adjacent ones, clearing small trailing values much faster.",complexity:{best:"O(n log n)",average:"O(n²/2ᵖ)",worst:"O(n²)",space:"O(1)"},stable:!1},counting:{name:"Counting Sort",generator:Uf,description:"Counts how many times each value occurs, turns those counts into placement offsets, and drops every element straight into its final slot — no comparisons needed.",complexity:{best:"O(n + k)",average:"O(n + k)",worst:"O(n + k)",space:"O(n + k)"},stable:!0},radix:{name:"Radix Sort",generator:zf,description:"Sorts integers one decimal digit at a time, least significant first, using a stable counting sort per digit until every digit position has been processed.",complexity:{best:"O(d·(n + b))",average:"O(d·(n + b))",worst:"O(d·(n + b))",space:"O(n + b)"},stable:!0}},Jn=(e,t,n,s,o,a,r)=>({array:[...e],low:t,high:n,mid:s,checking:o,target:a,foundIndex:null,comparisons:r,done:!1}),Ct=(e,t,n,s)=>({array:[...e],low:null,high:null,mid:null,checking:null,target:t,foundIndex:n,comparisons:s,done:!0});function*qf(e,t){const n=[...e],s=n.length;let o=0;for(let a=0;a<s;a++)if(o++,yield Jn(n,0,s-1,null,a,t,o),n[a]===t){yield Ct(n,t,a,o);return}yield Ct(n,t,null,o)}function*Kf(e,t){const n=[...e];let s=0,o=n.length-1,a=0;for(;s<=o;){const r=Math.floor((s+o)/2);if(a++,yield Jn(n,s,o,r,r,t,a),n[r]===t){yield Ct(n,t,r,a);return}n[r]<t?s=r+1:o=r-1}yield Ct(n,t,null,a)}function*Wf(e,t){const n=[...e],s=n.length;let o=0;if(s===0){yield Ct(n,t,null,o);return}const a=Math.max(1,Math.floor(Math.sqrt(s)));let r=0,i=Math.min(a,s)-1;for(;;){if(o++,yield Jn(n,r,i,null,i,t,o),n[i]===t){yield Ct(n,t,i,o);return}if(n[i]>t||i===s-1)break;r=i+1,i=Math.min(i+a,s-1)}for(let l=r;l<i;l++)if(o++,yield Jn(n,r,i,null,l,t,o),n[l]===t){yield Ct(n,t,l,o);return}yield Ct(n,t,null,o)}function*Gf(e,t){const n=[...e];let s=0,o=n.length-1,a=0;for(;s<=o&&t>=n[s]&&t<=n[o];){let r;if(n[s]===n[o]?r=s:r=s+Math.floor((t-n[s])*(o-s)/(n[o]-n[s])),a++,yield Jn(n,s,o,r,r,t,a),n[r]===t){yield Ct(n,t,r,a);return}n[r]<t?s=r+1:o=r-1}yield Ct(n,t,null,a)}function*Yf(e,t){const n=[...e],s=n.length;let o=0,a=0,r=1;for(;r<s;){if(o++,yield Jn(n,a,r,null,r,t,o),n[r]===t){yield Ct(n,t,r,o);return}if(n[r]>t)break;a=r,r*=2}let i=Math.min(r,s-1);for(;a<=i;){const l=Math.floor((a+i)/2);if(o++,yield Jn(n,a,i,l,l,t,o),n[l]===t){yield Ct(n,t,l,o);return}n[l]<t?a=l+1:i=l-1}yield Ct(n,t,null,o)}const ia={linear:{name:"Linear Search",generator:qf,description:"Scans the array from left to right, comparing each element to the target until a match is found or every element has been checked.",complexity:{best:"O(1)",average:"O(n)",worst:"O(n)",space:"O(1)"}},binary:{name:"Binary Search",generator:Kf,description:"Repeatedly compares the target to the middle element of a sorted array and discards the half that cannot contain it, halving the search range each step.",complexity:{best:"O(1)",average:"O(log n)",worst:"O(log n)",space:"O(1)"}},jump:{name:"Jump Search",generator:Wf,description:"Advances through a sorted array in fixed-size blocks of about √n, testing only the last element of each block, then falls back to a linear scan of the block where the target must lie.",complexity:{best:"O(1)",average:"O(√n)",worst:"O(√n)",space:"O(1)"}},interpolation:{name:"Interpolation Search",generator:Gf,description:"Estimates where the target should be by linearly interpolating between the values at the low and high ends of the search range, rather than always probing the midpoint like binary search.",complexity:{best:"O(1)",average:"O(log log n)",worst:"O(n)",space:"O(1)"}},exponential:{name:"Exponential Search",generator:Yf,description:"Doubles a bound (1, 2, 4, 8, ...) until it overshoots the target, then binary searches within the range that doubling identified.",complexity:{best:"O(1)",average:"O(log n)",worst:"O(log n)",space:"O(1)"}}},xs=(e,t,n)=>({visited:[...e],frontier:[...t],current:n,path:[],done:!1}),Ge=(e,t)=>({visited:[...e],frontier:[],current:null,path:[...t],done:!0}),ks=[[-1,0],[1,0],[0,-1],[0,1]],Qe=(e,t)=>`${e},${t}`;function Ss(e){const t=e.length,n=t>0?e[0].length:0,s=(a,r)=>a>=0&&a<t&&r>=0&&r<n;return{rows:t,cols:n,inBounds:s,isOpen:(a,r)=>s(a,r)&&e[a][r]===0}}function oo(e,t){const n=[t];let s=Qe(t.row,t.col);for(;e.has(s);){const o=e.get(s);n.push(o),s=Qe(o.row,o.col)}return n.reverse()}function*Xf(e,t,n){const{isOpen:s}=Ss(e);if(!s(t.row,t.col)||!s(n.row,n.col)){yield Ge([],[]);return}const o=new Map,a=new Set([Qe(t.row,t.col)]),r=[],i=[t];for(;i.length>0;){const l=i.shift();if(r.push(l),yield xs(r,i,l),l.row===n.row&&l.col===n.col){yield Ge(r,oo(o,n));return}for(const[c,u]of ks){const d=l.row+c,p=l.col+u;if(!s(d,p))continue;const h=Qe(d,p);a.has(h)||(a.add(h),o.set(h,l),i.push({row:d,col:p}))}}yield Ge(r,[])}function*Jf(e,t,n){const{isOpen:s}=Ss(e);if(!s(t.row,t.col)||!s(n.row,n.col)){yield Ge([],[]);return}const o=new Map,a=new Set([Qe(t.row,t.col)]),r=[],i=[t];for(;i.length>0;){const l=i.pop();if(r.push(l),yield xs(r,i,l),l.row===n.row&&l.col===n.col){yield Ge(r,oo(o,n));return}for(const[c,u]of ks){const d=l.row+c,p=l.col+u;if(!s(d,p))continue;const h=Qe(d,p);a.has(h)||(a.add(h),o.set(h,l),i.push({row:d,col:p}))}}yield Ge(r,[])}function*Qf(e,t,n){const{isOpen:s}=Ss(e);if(!s(t.row,t.col)||!s(n.row,n.col)){yield Ge([],[]);return}const o=Qe(t.row,t.col),a=new Map([[o,0]]),r=new Map,i=new Set,l=new Map([[o,t]]),c=[];for(;l.size>0;){let u=null,d=null,p=1/0;for(const[h,v]of l){const b=a.get(h);b<p&&(p=b,u=h,d=v)}if(l.delete(u),i.add(u),c.push(d),yield xs(c,[...l.values()],d),d.row===n.row&&d.col===n.col){yield Ge(c,oo(r,n));return}for(const[h,v]of ks){const b=d.row+h,y=d.col+v;if(!s(b,y))continue;const g=Qe(b,y);if(i.has(g))continue;const x=p+1;x<(a.get(g)??1/0)&&(a.set(g,x),r.set(g,d),l.set(g,{row:b,col:y}))}}yield Ge(c,[])}function Zi(e,t,n){return Math.abs(e-n.row)+Math.abs(t-n.col)}function*Zf(e,t,n){const{isOpen:s}=Ss(e);if(!s(t.row,t.col)||!s(n.row,n.col)){yield Ge([],[]);return}const o=Qe(t.row,t.col),a=new Map([[o,0]]),r=new Map([[o,Zi(t.row,t.col,n)]]),i=new Map,l=new Set,c=new Map([[o,t]]),u=[];for(;c.size>0;){let d=null,p=null,h=1/0;for(const[b,y]of c){const g=r.get(b)??1/0;g<h&&(h=g,d=b,p=y)}if(c.delete(d),l.add(d),u.push(p),yield xs(u,[...c.values()],p),p.row===n.row&&p.col===n.col){yield Ge(u,oo(i,n));return}const v=a.get(d);for(const[b,y]of ks){const g=p.row+b,x=p.col+y;if(!s(g,x))continue;const S=Qe(g,x);if(l.has(S))continue;const E=v+1;E<(a.get(S)??1/0)&&(a.set(S,E),r.set(S,E+Zi(g,x,n)),i.set(S,p),c.set(S,{row:g,col:x}))}}yield Ge(u,[])}function*em(e,t,n){const{rows:s,cols:o,isOpen:a}=Ss(e);if(!a(t.row,t.col)||!a(n.row,n.col)){yield Ge([],[]);return}const r=[];for(let u=0;u<s;u++)for(let d=0;d<o;d++)a(u,d)&&r.push({row:u,col:d});const i=new Map([[Qe(t.row,t.col),0]]),l=new Map,c=[t];for(let u=0;u<r.length-1;u++){const d=[];for(const p of r){const h=i.get(Qe(p.row,p.col));if(h!==void 0)for(const[v,b]of ks){const y=p.row+v,g=p.col+b;if(!a(y,g))continue;const x=Qe(y,g),S=h+1,E=i.get(x);E!==void 0&&S>=E||(E===void 0&&c.push({row:y,col:g}),i.set(x,S),l.set(x,p),d.push({row:y,col:g}),yield xs(c,d,{row:y,col:g}))}}if(d.length===0)break}if(!i.has(Qe(n.row,n.col))){yield Ge(c,[]);return}yield Ge(c,oo(l,n))}const tm=600;function*nm(e,t,n){const{rows:s,cols:o,isOpen:a}=Ss(e);if(!a(t.row,t.col)||!a(n.row,n.col)){yield Ge([],[]);return}const r=[],i=new Map;for(let y=0;y<s;y++)for(let g=0;g<o;g++)a(y,g)&&(i.set(Qe(y,g),r.length),r.push({row:y,col:g}));const l=r.length;if(l>tm){yield Ge([],[]);return}const c=new Float64Array(l*l).fill(1/0),u=new Int32Array(l*l).fill(-1);for(let y=0;y<l;y++){c[y*l+y]=0,u[y*l+y]=y;const{row:g,col:x}=r[y];for(const[S,E]of ks){const O=i.get(Qe(g+S,x+E));O!==void 0&&(c[y*l+O]=1,u[y*l+O]=O)}}const d=i.get(Qe(t.row,t.col)),p=i.get(Qe(n.row,n.col)),h=()=>{const y=[];for(let g=0;g<l;g++)c[d*l+g]!==1/0&&y.push(r[g]);return y};for(let y=0;y<l;y++){const g=y*l,x=[];for(let S=0;S<l;S++){const E=S*l,O=c[E+y];if(O!==1/0)for(let N=0;N<l;N++){const U=O+c[g+N];U>=c[E+N]||(c[E+N]=U,u[E+N]=u[E+y],S===d&&x.push(r[N]))}}yield xs(h(),[r[y],...x],r[y])}if(u[d*l+p]===-1){yield Ge(h(),[]);return}const v=[r[d]];let b=d;for(;b!==p;)b=u[b*l+p],v.push(r[b]);yield Ge(h(),v)}const la={bfs:{name:"BFS",generator:Xf,description:"Explores the grid ring by ring using a FIFO queue. Guarantees the shortest path on this unweighted grid, since every step costs the same.",complexity:{best:"O(rows×cols)",average:"O(rows×cols)",worst:"O(rows×cols)",space:"O(rows×cols)"}},dfs:{name:"DFS",generator:Jf,description:"Dives down one path as far as possible before backtracking. Finds *a* connected path to the goal but does NOT guarantee the shortest one.",complexity:{best:"O(rows×cols)",average:"O(rows×cols)",worst:"O(rows×cols)",space:"O(rows×cols)"}},dijkstra:{name:"Dijkstra",generator:Qf,description:"Settles the unvisited cell with the smallest known distance each round (uniform edge weight of 1). This implementation selects that cell with a plain array scan rather than a binary heap, so it is honestly O((rows×cols)²) worst case, not the idealized heap-backed O(E log V).",complexity:{best:"O((rows×cols)²)",average:"O((rows×cols)²)",worst:"O((rows×cols)²)",space:"O(rows×cols)"}},astar:{name:"A*",generator:Zf,description:"Like Dijkstra, but prioritizes cells by distance-so-far plus a Manhattan-distance estimate to the goal, so it usually expands far fewer cells. Still selects the next cell via a plain array scan, so the worst case remains O((rows×cols)²), same as this Dijkstra implementation — the heuristic helps in practice, not in the asymptotic bound.",complexity:{best:"O(rows×cols)",average:"O((rows×cols)²)",worst:"O((rows×cols)²)",space:"O(rows×cols)"}},bellmanFord:{name:"Bellman-Ford",generator:em,description:"Sweeps the entire edge list over and over, letting better distances trickle one hop further per pass, until a whole pass changes nothing. It reaches the same answer as Dijkstra far more slowly and with no priority queue at all — watch the frontier collapse and rebuild to see where one pass ends and the next begins. Unlike the four searches above it never stops early at the goal: it has no way to know a distance is final until the sweeps settle, so it always solves for every reachable cell.",complexity:{best:"O(rows×cols)",average:"O((rows+cols)×rows×cols)",worst:"O((rows×cols)²)",space:"O(rows×cols)"}},floydWarshall:{name:"Floyd-Warshall",generator:nm,description:"The all-pairs algorithm: instead of searching, it fills a full every-cell-to-every-cell distance table by letting each cell in turn act as an intermediate stop. The single amber cell marching through the grid is that pivot; the answer to this particular query is one row of the table, read out at the end. Genuinely cubic — it does roughly 30 million relaxations on this grid to answer a question BFS answers in 375 — and it is here to show that shape, not to compete.",complexity:{best:"O((rows×cols)³)",average:"O((rows×cols)³)",worst:"O((rows×cols)³)",space:"O((rows×cols)²)"}}};function*sm(e,t){const n=[],s=new Set,o=[];if(!e.has(t)){yield{visited:n,frontier:[],current:null,done:!0};return}for(o.push(t),s.add(t);o.length>0;){const a=o.shift();n.push(a);for(const r of e.get(a)??[])s.has(r)||(s.add(r),o.push(r));yield{visited:[...n],frontier:[...o],current:a,done:!1}}yield{visited:[...n],frontier:[],current:null,done:!0}}function*om(e,t){const n=[],s=new Set,o=[];if(!e.has(t)){yield{visited:n,frontier:[],current:null,done:!0};return}for(o.push(t);o.length>0;){const a=o.pop();if(s.has(a))continue;s.add(a),n.push(a);const r=e.get(a)??[];for(let i=r.length-1;i>=0;i--){const l=r[i];s.has(l)||o.push(l)}yield{visited:[...n],frontier:[...o],current:a,done:!1}}yield{visited:[...n],frontier:[],current:null,done:!0}}function*am(e,t){const n=[],s=new Set;if(!e.has(t)){yield{visited:n,frontier:[],current:null,done:!0};return}const o=[t,...[...e.keys()].filter(a=>a!==t)];for(const a of o){if(s.has(a))continue;const r=[[a,null]];for(;r.length>0;){const[i,l]=r.pop();if(s.has(i))continue;s.add(i),n.push(i);const c=e.get(i)??[];let u=!1;for(let d=c.length-1;d>=0;d--){const p=c[d];if(!u&&p===l){u=!0;continue}if(s.has(p)){yield{visited:[...n],frontier:[],current:p,done:!0};return}r.push([p,i])}yield{visited:[...n],frontier:r.map(([d])=>d),current:i,done:!1}}}yield{visited:[...n],frontier:[],current:null,done:!0}}function*rm(e,t){const n=[],s=new Set,o=new Map;if(!e.has(t)){yield{visited:n,frontier:[],current:null,done:!0};return}const a=[t,...[...e.keys()].filter(r=>r!==t)];for(const r of a){if(s.has(r))continue;const i=[r];for(s.add(r),o.set(r,0);i.length>0;){const l=i.shift();n.push(l);const c=o.get(l),u=c===0?1:0;for(const d of e.get(l)??[])if(!s.has(d))s.add(d),o.set(d,u),i.push(d);else if(o.get(d)===c){yield{visited:[...n],frontier:[...i],current:d,done:!0};return}yield{visited:[...n],frontier:[...i],current:l,done:!1}}}yield{visited:[...n],frontier:[],current:null,done:!0}}const ca={bfs:{name:"BFS Traversal",generator:sm,description:"Explores the graph level by level from the start node, visiting every neighbor of the current node before moving deeper, using a queue to track the frontier.",complexity:{time:"O(V + E)",space:"O(V)"}},dfs:{name:"DFS Traversal",generator:om,description:"Explores as far as possible down one branch from the start node before backtracking, using a stack to track nodes still waiting to be explored.",complexity:{time:"O(V + E)",space:"O(V)"}},"cycle-detection":{name:"Cycle Detection",generator:am,description:"Walks the graph depth-first looking for an edge back to an already-visited node other than the one just arrived from — undirected only, and sweeps every component, not just the one the start node reaches, since a cycle elsewhere still counts.",complexity:{time:"O(V + E)",space:"O(V)"}},"bipartite-check":{name:"Bipartite Check",generator:rm,description:"Attempts to 2-colour the graph breadth-first, alternating colour with every hop; finds no valid colouring exists the moment an edge connects two same-coloured nodes. Checks every component, since one component alone being bipartite says nothing about the rest.",complexity:{time:"O(V + E)",space:"O(V)"}}},Yn=1/0,sr=900,im=2e3;function Po(e,t){const n=e;if(n.kind!==t.kind)return`This algorithm needs a ${n.kind} input.`;const s=n.validate(t);if(s)return s;const{rows:o,cols:a}=n.dims(t),r=o*a;return r>sr?`That table would be ${o} x ${a} = ${r} cells; the limit is ${sr}.`:null}function su(e,t){const n=e,s=t.kind===n.kind?t:n.defaults;return{input:s,recurrence:n.recurrence,axes:n.axes(s),dims:n.dims(s),naiveCalls:n.naiveCalls(s),depsOf:(o,a,r)=>n.depsOf(s,o,a,r),generator:()=>n.generator(s)}}function Ln(e,t){return{table:Array.from({length:e},()=>new Array(t).fill(null)),path:[],cellsFilled:0}}function kt(e,t,n,s){e.table[t][n]===null&&(e.cellsFilled+=1),e.table[t][n]=s}function Tt(e,t){e.path.push({row:t.row,col:t.col})}function ts(e){return{row:e.row,col:e.col}}function ou(e){return e.map(t=>[...t])}function _e(e,t,n,s,o,a){return{table:ou(e.table),cursor:t,deps:n,chosen:s,explain:o,path:[...e.path],result:null,cellsFilled:e.cellsFilled,done:!1,line:a}}function Nn(e,t,n,s){return{table:ou(e.table),cursor:null,deps:[],chosen:null,explain:n,path:[...e.path],result:t,cellsFilled:e.cellsFilled,done:!0,line:s}}function We(e,t,n,s){return{row:t,col:n,label:s,value:e[t][n]}}function St(e,t){let n=null;for(const s of e)(n===null||(t==="max"?s.score>n.score:s.score<n.score))&&(n=s);return n}function Qn(e){return e===null?"·":e===Yn?"∞":String(e)}function Je(e){return`dp[${e}]`}function ye(e,t){return`dp[${e}][${t}]`}function $s(e,t){return`${e}(${t.map(n=>n.text).join(", ")})`}function Pt(e,t,n){return`${e} = ${t} = ${Qn(n)}`}function yn(e,t,n){return`${e} = ${Qn(t)}  (${n})`}const or=Number.MAX_SAFE_INTEGER;function dt(e,t){const n=e+t;return n>=or?or:n}function au(e){return e>=or}function el(e){return au(e)?"> 9.0e15":e<1e6?e.toLocaleString():e.toExponential(1)}function lm(e){if(e<0)return 0;const t=[1,1];for(let n=2;n<=e;n++)t[n]=dt(1,dt(t[n-1],t[n-2]));return t[Math.min(e,t.length-1)]}function cm(e,t){if(t<0)return 0;const n=new Array(t+1).fill(0);n[0]=1;for(let s=1;s<=t;s++){let o=1;for(const a of e)a>0&&a<=s&&(o=dt(o,n[s-a]));n[s]=o}return n[t]}function um(e){const t=e.length,n=new Array(t).fill(1);let s=0;for(let o=0;o<t;o++){let a=1;for(let r=0;r<o;r++)e[r]<e[o]&&(a=dt(a,n[r]));n[o]=a,s=dt(s,a)}return s}function ru(e,t){if(t<0)return 0;let n=new Array(t+1).fill(1);for(const s of e){const o=new Array(t+1).fill(0);for(let a=0;a<=t;a++){let r=dt(1,n[a]);s>=0&&s<=a&&(r=dt(r,n[a-s])),o[a]=r}n=o}return n[t]}function dm(e,t){const n=e.length,s=t.length;let o=new Array(s+1).fill(1);for(let a=1;a<=n;a++){const r=new Array(s+1).fill(1);for(let i=1;i<=s;i++)r[i]=e[a-1]===t[i-1]?dt(1,o[i-1]):dt(1,dt(o[i],r[i-1]));o=r}return o[s]}function pm(e,t){const n=e.length,s=t.length;let o=new Array(s+1).fill(1);for(let a=1;a<=n;a++){const r=new Array(s+1).fill(1);for(let i=1;i<=s;i++)e[a-1]===t[i-1]?r[i]=dt(1,o[i-1]):r[i]=dt(1,dt(o[i-1],dt(o[i],r[i-1])));o=r}return o[s]}function hm(e){if(e<=0)return 0;const t=Array.from({length:e},()=>new Array(e).fill(1));for(let n=2;n<=e;n++)for(let s=0;s+n-1<e;s++){const o=s+n-1;let a=1;for(let r=s;r<o;r++)a=dt(a,dt(t[s][r],t[r+1][o]));t[s][o]=a}return t[0][e-1]}function iu(e,t){if(e<2)return[];const n=We(t,0,e-1,"f(k-1)"),s=We(t,0,e-2,"f(k-2)");return[{deps:[n],score:n.value??0,text:`${Je(e-1)}=${n.value??0}`},{deps:[s],score:s.value??0,text:`${Je(e-2)}=${s.value??0}`}]}function fm(e,t,n,s){return iu(n,s).flatMap(o=>o.deps)}function*mm(e){const t=e.n,n=Ln(1,t+1);for(let a=0;a<=t;a++){if(a<2){kt(n,0,a,a);const d={row:0,col:a},p=yn(Je(a),a,"base case");yield _e(n,d,[],null,p,0);continue}const r=iu(a,n.table),i=r.flatMap(d=>d.deps),l=r[0].score+r[1].score;kt(n,0,a,l);const c={row:0,col:a},u=Pt(Je(a),r.map(d=>d.text).join(" + "),l);yield _e(n,c,i,null,u,1)}for(let a=t;a>=0;a--){Tt(n,{row:0,col:a});const r=`${Je(a)} = ${n.table[0][a]} contributed to every later cell`;yield _e(n,null,[],null,r,2)}const s=n.table[0][t]??0,o=`fib(${t}) = ${s}`;yield Nn(n,o,`${Je(t)} = ${s}`,3)}const gm={kind:"scalar",defaults:{kind:"scalar",n:12},recurrence:"dp[k] = dp[k-1] + dp[k-2]",axes:e=>({rowHeaders:["fib(k)"],colHeaders:Array.from({length:e.n+1},(t,n)=>String(n)),rowTitle:"",colTitle:"k"}),dims:e=>({rows:1,cols:e.n+1,fillable:e.n+1}),validate:e=>Number.isInteger(e.n)&&e.n>=0&&e.n<=40?null:"n must be a whole number from 0 to 40.",depsOf:fm,generator:mm,naiveCalls:e=>lm(e.n)};function ar(e,t,n){if(t===0)return[];const s=[];for(const o of e.coins){if(o>t)continue;const a=We(n,0,t-o,`coin ${o}`),r=a.value??Yn,i=r===Yn?Yn:r+1;s.push({deps:[a],score:i,text:`1+${Je(t-o)}=${Qn(i)}`})}return s}function bm(e,t,n,s){return ar(e,n,s).flatMap(o=>o.deps)}function*vm(e){const{amount:t}=e,n=Ln(1,t+1);kt(n,0,0,0),yield _e(n,{row:0,col:0},[],null,yn(Je(0),0,"zero coins make 0"),0);for(let l=1;l<=t;l++){const c=ar(e,l,n.table),u=c.flatMap(y=>y.deps),d=St(c,"min"),p=d===null?Yn:d.score;kt(n,0,l,p);const h={row:0,col:l},v=d!==null&&p!==Yn?ts(d.deps[0]):null,b=c.length===0?yn(Je(l),p,"no coin is small enough"):Pt(Je(l),$s("min",c),p);yield _e(n,h,u,v,b,2)}const s=[];let o=t;const a=n.table[0][t]!==Yn;if(a){Tt(n,{row:0,col:o});const l=`start at ${Je(o)} = ${Qn(n.table[0][o])}`;for(yield _e(n,null,[],null,l,3);o>0;){const c=St(ar(e,o,n.table),"min");if(c===null)break;const u=c.deps[0].col,d=o-u;s.push(d),o=u,Tt(n,{row:0,col:o});const p=`take coin ${d} — ${Je(o+d)} came from ${Je(o)}`;yield _e(n,null,[],null,p,3)}}const r=n.table[0][t],i=a?`${s.join(" + ")} = ${t}  (${s.length} coin${s.length===1?"":"s"})`:`no combination of {${e.coins.join(", ")}} makes ${t}`;yield Nn(n,i,`${Je(t)} = ${Qn(r)}`,4)}const ym={kind:"coins",defaults:{kind:"coins",coins:[1,3,4],amount:11},recurrence:"dp[a] = 1 + min(dp[a - c]) over coins c <= a",axes:e=>({rowHeaders:["min coins"],colHeaders:Array.from({length:e.amount+1},(t,n)=>String(n)),rowTitle:"",colTitle:"amount"}),dims:e=>({rows:1,cols:e.amount+1,fillable:e.amount+1}),validate:e=>e.coins.length===0?"Enter at least one coin.":e.coins.some(t=>!Number.isInteger(t)||t<1)?"Coin values must be whole numbers of at least 1.":new Set(e.coins).size!==e.coins.length?"Coin values must be distinct.":!Number.isInteger(e.amount)||e.amount<0?"Amount must be 0 or more.":null,depsOf:bm,generator:vm,naiveCalls:e=>cm(e.coins,e.amount)};function rr(e,t,n){const s=e.values,o=[];for(let a=0;a<t;a++){if(s[a]>=s[t])continue;const r=We(n,0,a,`a[${a}]=${s[a]}`);o.push({deps:[r],score:(r.value??0)+1,text:`${Je(a)}=${r.value??0}`})}return o}function wm(e,t,n,s){return rr(e,n,s).flatMap(o=>o.deps)}function*xm(e){const t=e.values,n=t.length,s=Ln(1,n);for(let u=0;u<n;u++){const d=rr(e,u,s.table),p=d.flatMap(y=>y.deps),h=St(d,"max"),v=h===null?1:h.score;kt(s,0,u,v);const b={row:0,col:u};if(h===null){const y=yn(Je(u),1,`nothing to the left is smaller than ${t[u]}`);yield _e(s,b,p,null,y,0)}else{const y=`1 + ${$s("max",d)}`,g=Pt(Je(u),y,v);yield _e(s,b,p,ts(h.deps[0]),g,2)}}let o=-1;for(let u=0;u<n;u++)(o===-1||(s.table[0][u]??0)>(s.table[0][o]??0))&&(o=u);const a=[];let r=o;for(;r>=0;){a.push(r),Tt(s,{row:0,col:r});const u=`a[${r}]=${t[r]} is in the subsequence (${Je(r)}=${s.table[0][r]})`;yield _e(s,null,[],null,u,3);const d=St(rr(e,r,s.table),"max");r=d===null?-1:d.deps[0].col}a.reverse();const i=o===-1?0:s.table[0][o]??0,l=a.map(u=>t[u]).join(", "),c=o===-1?"the sequence is empty":`[${l}]  (length ${i})`;yield Nn(s,c,`longest increasing subsequence has length ${i}`,4)}const km={kind:"sequence",defaults:{kind:"sequence",values:[3,10,2,1,20,4,6,21,5]},recurrence:"dp[i] = 1 + max(dp[j]) over j < i with a[j] < a[i]",axes:e=>({rowHeaders:["LIS ending here"],colHeaders:e.values.map(String),rowTitle:"",colTitle:"a[i]"}),dims:e=>({rows:1,cols:e.values.length,fillable:e.values.length}),validate:e=>e.values.length===0?"Enter at least one number.":e.values.length>40?"Enter at most 40 numbers.":null,depsOf:wm,generator:xm,naiveCalls:e=>um(e.values)};function ir(e,t,n,s){if(t===0)return[];const o=e.items[t-1],a=We(s,t-1,n,"skip"),r=[{deps:[a],score:a.value??0,text:`${ye(t-1,n)}=${a.value??0}`}];if(o.weight<=n){const i=We(s,t-1,n-o.weight,"take"),l=(i.value??0)+o.value,c=ye(t-1,n-o.weight);r.push({deps:[i],score:l,text:`${o.value}+${c}=${l}`})}return r}function Sm(e,t,n,s){return ir(e,t,n,s).flatMap(o=>o.deps)}function*$m(e){const{items:t,capacity:n}=e,s=t.length+1,o=Ln(s,n+1);for(let p=0;p<=n;p++){kt(o,0,p,0);const h={row:0,col:p},v=yn(ye(0,p),0,"no items to choose from");yield _e(o,h,[],null,v,0)}for(let p=1;p<s;p++)for(let h=0;h<=n;h++){const v=ir(e,p,h,o.table),b=v.flatMap(O=>O.deps),y=St(v,"max"),g=y===null?0:y.score;kt(o,p,h,g);const x={row:p,col:h},S=y===null?null:ts(y.deps[0]),E=Pt(ye(p,h),$s("max",v),g);yield _e(o,x,b,S,E,4)}const a=[];let r=s-1,i=n;for(Tt(o,{row:r,col:i}),yield _e(o,null,[],null,`start at ${ye(r,i)} = ${o.table[r][i]}`,5);r>0;){const p=St(ir(e,r,i,o.table),"max");if(p===null)break;const h=p.deps[0],v=h.label==="take";v&&a.push(r);const b=t[r-1],y=v?`take item #${r} (w=${b.weight}, v=${b.value}) — drop to ${ye(h.row,h.col)}`:`skip item #${r} — ${ye(r,i)} equals ${ye(h.row,h.col)}`;r=h.row,i=h.col,Tt(o,{row:r,col:i}),yield _e(o,null,[],null,y,5)}a.reverse();const l=a.reduce((p,h)=>p+t[h-1].weight,0),c=o.table[s-1][n]??0,u=a.map(p=>`#${p}`).join(", "),d=a.length?`take {${u}} — weight ${l}/${n}, value ${c}`:`take nothing — no item fits in ${n}`;yield Nn(o,d,`${ye(s-1,n)} = ${c}`,6)}const Em={kind:"items",defaults:{kind:"items",items:[{weight:2,value:3},{weight:3,value:4},{weight:4,value:5},{weight:5,value:8}],capacity:9},recurrence:"dp[i][c] = max(dp[i-1][c], v_i + dp[i-1][c - w_i])",axes:e=>({rowHeaders:["—",...e.items.map((t,n)=>`#${n+1} w${t.weight} v${t.value}`)],colHeaders:Array.from({length:e.capacity+1},(t,n)=>String(n)),rowTitle:"items",colTitle:"capacity"}),dims:e=>{const t=e.items.length+1,n=e.capacity+1;return{rows:t,cols:n,fillable:t*n}},validate:e=>lu(e,"capacity"),depsOf:Sm,generator:$m,naiveCalls:e=>ru(e.items.map(t=>t.weight),e.capacity)};function lu(e,t){return e.items.length===0?"Enter at least one item.":e.items.some(n=>!Number.isInteger(n.weight)||n.weight<1)?"Item weights must be whole numbers of at least 1.":e.items.some(n=>!Number.isInteger(n.value)||n.value<0)?"Item values must be whole numbers of 0 or more.":!Number.isInteger(e.capacity)||e.capacity<0?`The ${t} must be 0 or more.`:null}function lr(e,t,n,s){if(t===0)return[];const o=e.items[t-1],a=We(s,t-1,n,"skip"),r=[{deps:[a],score:a.value??0,text:`${ye(t-1,n)}=${a.value??0}`}];if(o.weight<=n){const i=We(s,t-1,n-o.weight,"take"),l=i.value??0;r.push({deps:[i],score:l,text:`${ye(t-1,n-o.weight)}=${l}`})}return r}function _m(e,t,n,s){return lr(e,t,n,s).flatMap(o=>o.deps)}function*Cm(e){const{items:t,capacity:n}=e,s=t.length+1,o=Ln(s,n+1);for(let d=0;d<=n;d++){const p=d===0?1:0;kt(o,0,d,p);const h={row:0,col:d},v=yn(ye(0,d),p,d===0?"the empty set sums to 0":"no items yet");yield _e(o,h,[],null,v,0)}for(let d=1;d<s;d++)for(let p=0;p<=n;p++){const h=lr(e,d,p,o.table),v=h.flatMap(O=>O.deps),b=St(h,"max"),y=b===null?0:b.score;kt(o,d,p,y);const g={row:d,col:p},x=y===1&&b!==null?ts(b.deps[0]):null,S=h.map(O=>O.text).join(" or "),E=Pt(ye(d,p),S,y);yield _e(o,g,v,x,E,4)}const a=o.table[s-1][n]===1,r=[];let i=s-1,l=n;if(a)for(Tt(o,{row:i,col:l}),yield _e(o,null,[],null,`start at ${ye(i,l)} = 1`,5);i>0;){const d=St(lr(e,i,l,o.table),"max");if(d===null||d.score!==1)break;const p=d.deps[0],h=p.label==="take";h&&r.push(i);const v=t[i-1],b=h?`take item #${i} (w=${v.weight}) — drop to ${ye(p.row,p.col)}`:`skip item #${i} — ${ye(p.row,p.col)} is already 1`;i=p.row,l=p.col,Tt(o,{row:i,col:l}),yield _e(o,null,[],null,b,5)}r.reverse();const c=r.map(d=>t[d-1].weight),u=a?`{${c.join(", ")}} sums to ${n}`:`no subset of {${t.map(d=>d.weight).join(", ")}} sums to ${n}`;yield Nn(o,u,`${ye(s-1,n)} = ${a?1:0}`,6)}const Am={kind:"items",defaults:{kind:"items",items:[{weight:3,value:0},{weight:34,value:0},{weight:4,value:0},{weight:12,value:0},{weight:5,value:0},{weight:2,value:0}],capacity:9},recurrence:"dp[i][t] = dp[i-1][t] OR dp[i-1][t - w_i]",axes:e=>({rowHeaders:["—",...e.items.map((t,n)=>`#${n+1} w${t.weight}`)],colHeaders:Array.from({length:e.capacity+1},(t,n)=>String(n)),rowTitle:"items",colTitle:"target"}),dims:e=>{const t=e.items.length+1,n=e.capacity+1;return{rows:t,cols:n,fillable:t*n}},validate:e=>lu(e,"target"),depsOf:_m,generator:Cm,naiveCalls:e=>ru(e.items.map(t=>t.weight),e.capacity)};function cr(e,t,n,s){if(t===0||n===0)return[];if(e.a[t-1]===e.b[n-1]){const r=We(s,t-1,n-1,"match"),i=(r.value??0)+1;return[{deps:[r],score:i,text:`1+${ye(t-1,n-1)}=${i}`}]}const o=We(s,t-1,n,"drop from a"),a=We(s,t,n-1,"drop from b");return[{deps:[o],score:o.value??0,text:`${ye(t-1,n)}=${o.value??0}`},{deps:[a],score:a.value??0,text:`${ye(t,n-1)}=${a.value??0}`}]}function Tm(e,t,n,s){return cr(e,t,n,s).flatMap(o=>o.deps)}function*Om(e){const{a:t,b:n}=e,s=t.length+1,o=n.length+1,a=Ln(s,o);for(let p=0;p<s;p++)for(let h=0;h<o;h++){if(p===0||h===0){kt(a,p,h,0);const E={row:p,col:h},O=yn(ye(p,h),0,"one side is empty");yield _e(a,E,[],null,O,0);continue}const v=cr(e,p,h,a.table),b=v.flatMap(E=>E.deps),y=St(v,"max"),g=y===null?0:y.score;kt(a,p,h,g);const x={row:p,col:h},S=y===null?null:ts(y.deps[0]);if(t[p-1]===n[h-1]){const E=Pt(ye(p,h),v[0].text,g);yield _e(a,x,b,S,E,2)}else{const E=Pt(ye(p,h),$s("max",v),g);yield _e(a,x,b,S,E,3)}}const r=[];let i=s-1,l=o-1;for(Tt(a,{row:i,col:l}),yield _e(a,null,[],null,`start at ${ye(i,l)} = ${a.table[i][l]}`,4);i>0&&l>0;){const p=St(cr(e,i,l,a.table),"max");if(p===null)break;const h=p.deps[0],v=h.label==="match";v&&r.push(t[i-1]);const b=v?`'${t[i-1]}' matches — take it and step diagonally to ${ye(h.row,h.col)}`:`${h.label} — ${ye(i,l)} inherits ${ye(h.row,h.col)}`;i=h.row,l=h.col,Tt(a,{row:i,col:l}),yield _e(a,null,[],null,b,4)}r.reverse();const c=a.table[s-1][o-1]??0,u=r.join(""),d=c===0?"no common subsequence":`"${u}"  (length ${c})`;yield Nn(a,d,`${ye(s-1,o-1)} = ${c}`,5)}function cu(e){return e.a.length===0||e.b.length===0?"Both strings need at least one character.":e.a.length>28||e.b.length>28?"Each string may be at most 28 characters.":/\s/.test(e.a)||/\s/.test(e.b)?"Whitespace is not allowed.":null}const Mm={kind:"strings2",defaults:{kind:"strings2",a:"AGGTAB",b:"GXTXAYB"},recurrence:"dp[i][j] = match ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1])",axes:e=>({rowHeaders:["ε",...e.a.split("")],colHeaders:["ε",...e.b.split("")],rowTitle:"a",colTitle:"b"}),dims:e=>{const t=e.a.length+1,n=e.b.length+1;return{rows:t,cols:n,fillable:t*n}},validate:cu,depsOf:Tm,generator:Om,naiveCalls:e=>dm(e.a,e.b)};function ur(e,t,n,s){if(t===0&&n===0)return[];if(n===0){const i=We(s,t-1,0,"delete"),l=(i.value??0)+1;return[{deps:[i],score:l,text:`1+${ye(t-1,0)}=${l}`}]}if(t===0){const i=We(s,0,n-1,"insert"),l=(i.value??0)+1;return[{deps:[i],score:l,text:`1+${ye(0,n-1)}=${l}`}]}if(e.a[t-1]===e.b[n-1]){const i=We(s,t-1,n-1,"match"),l=i.value??0;return[{deps:[i],score:l,text:`${ye(t-1,n-1)}=${l}`}]}const o=We(s,t-1,n-1,"substitute"),a=We(s,t-1,n,"delete"),r=We(s,t,n-1,"insert");return[{deps:[o],score:(o.value??0)+1,text:`1+${ye(t-1,n-1)}=${(o.value??0)+1}`},{deps:[a],score:(a.value??0)+1,text:`1+${ye(t-1,n)}=${(a.value??0)+1}`},{deps:[r],score:(r.value??0)+1,text:`1+${ye(t,n-1)}=${(r.value??0)+1}`}]}function jm(e,t,n,s){return ur(e,t,n,s).flatMap(o=>o.deps)}function Im(e,t,n){return e==="match"?`keep '${t}'`:e==="substitute"?`sub '${t}'→'${n}'`:e==="delete"?`del '${t}'`:`ins '${n}'`}function*Rm(e){const{a:t,b:n}=e,s=t.length+1,o=n.length+1,a=Ln(s,o);for(let p=0;p<s;p++)for(let h=0;h<o;h++){const v=ur(e,p,h,a.table),b=v.flatMap(E=>E.deps),y=St(v,"min"),g=y===null?0:y.score;kt(a,p,h,g);const x={row:p,col:h},S=y===null?null:ts(y.deps[0]);if(p===0&&h===0){const E=yn(ye(0,0),0,"both prefixes are empty");yield _e(a,x,b,null,E,0)}else if(p===0||h===0){const E=p===0?"insertions":"deletions",O=Pt(ye(p,h),`${v[0].text}`,g)+`  (${E} only)`;yield _e(a,x,b,S,O,0)}else if(t[p-1]===n[h-1]){const E=Pt(ye(p,h),v[0].text,g)+`  ('${t[p-1]}' matches)`;yield _e(a,x,b,S,E,2)}else{const E=Pt(ye(p,h),$s("min",v),g);yield _e(a,x,b,S,E,3)}}const r=[];let i=s-1,l=o-1;for(Tt(a,{row:i,col:l}),yield _e(a,null,[],null,`start at ${ye(i,l)} = ${a.table[i][l]}`,4);i>0||l>0;){const p=St(ur(e,i,l,a.table),"min");if(p===null)break;const h=p.deps[0],v=i>0?t[i-1]:"",b=l>0?n[l-1]:"",y=Im(h.label,v,b);r.push(y),i=h.row,l=h.col,Tt(a,{row:i,col:l}),yield _e(a,null,[],null,`${y} — step to ${ye(i,l)}`,4)}r.reverse();const c=a.table[s-1][o-1]??0,u=r.filter(p=>!p.startsWith("keep")),d=c===0?"already identical — 0 edits":`${u.join(", ")}  (${c} edits)`;yield Nn(a,d,`${ye(s-1,o-1)} = ${c}`,5)}const Dm={kind:"strings2",defaults:{kind:"strings2",a:"kitten",b:"sitting"},recurrence:"dp[i][j] = match ? dp[i-1][j-1] : 1 + min(sub, del, ins)",axes:e=>({rowHeaders:["ε",...e.a.split("")],colHeaders:["ε",...e.b.split("")],rowTitle:"a",colTitle:"b"}),dims:e=>{const t=e.a.length+1,n=e.b.length+1;return{rows:t,cols:n,fillable:t*n}},validate:cu,depsOf:jm,generator:Rm,naiveCalls:e=>pm(e.a,e.b)};function zr(e,t,n,s){if(t>=n)return[];const o=e.dims,a=[];for(let r=t;r<n;r++){const i=We(s,t,r,`split at k=${r}`),l=We(s,r+1,n,`split at k=${r}`),c=o[t]*o[r+1]*o[n+1],u=(i.value??0)+(l.value??0)+c;a.push({deps:[i,l],score:u,text:`k=${r}:${u}`})}return a}function Lm(e,t,n,s){return zr(e,t,n,s).flatMap(o=>o.deps)}function*dr(e,t,n,s){if(Tt(t,{row:n,col:s}),n===s){const c=`A${n+1}`;return yield _e(t,null,[],null,`${c} on its own costs nothing`,4),c}const o=St(zr(e,n,s,t.table),"min");if(o===null)return`A${n+1}..A${s+1}`;const a=o.deps[0].col,r=`split A${n+1}..A${s+1} after A${a+1} — cost ${o.score}`;yield _e(t,null,[],null,r,4);const i=yield*dr(e,t,n,a),l=yield*dr(e,t,a+1,s);return`(${i}${l})`}function*Nm(e){const n=e.dims.length-1,s=Ln(n,n);for(let i=0;i<n;i++){kt(s,i,i,0);const l={row:i,col:i},c=yn(ye(i,i),0,`A${i+1} alone needs no multiplication`);yield _e(s,l,[],null,c,0)}for(let i=2;i<=n;i++)for(let l=0;l+i-1<n;l++){const c=l+i-1,u=zr(e,l,c,s.table),d=u.flatMap(g=>g.deps),p=St(u,"min"),h=p===null?0:p.score;kt(s,l,c,h);const v={row:l,col:c},b=p===null?null:ts(p.deps[0]),y=Pt(ye(l,c),$s("min",u),h);yield _e(s,v,d,b,y,2)}const o=yield*dr(e,s,0,n-1),a=s.table[0][n-1]??0,r=`${o} — ${a.toLocaleString()} scalar multiplications`;yield Nn(s,r,`${ye(0,n-1)} = ${a}`,5)}const Pm={kind:"chain",defaults:{kind:"chain",dims:[40,20,30,10,30]},recurrence:"dp[i][j] = min over k of dp[i][k] + dp[k+1][j] + d[i]*d[k+1]*d[j+1]",axes:e=>{const t=Math.max(0,e.dims.length-1),n=Array.from({length:t},(s,o)=>`A${o+1}`);return{rowHeaders:n,colHeaders:n,rowTitle:"i",colTitle:"j"}},dims:e=>{const t=Math.max(0,e.dims.length-1);return{rows:t,cols:t,fillable:t*(t+1)/2}},validate:e=>e.dims.length<2?"Enter at least two dimensions (one matrix).":e.dims.some(t=>!Number.isInteger(t)||t<1)?"Dimensions must be whole numbers of at least 1.":e.dims.length>31?"Enter at most 31 dimensions (30 matrices).":null,depsOf:Lm,generator:Nm,naiveCalls:e=>hm(Math.max(0,e.dims.length-1))},Zt={fib:{...gm,name:"Fibonacci",description:"Fills one row left to right, each cell the sum of the two before it. The smallest example of the whole idea: 40 cells replace 331 million recursive calls.",complexity:{time:"O(n)",space:"O(n)"}},"coin-change":{...ym,name:"Coin Change",description:"Fewest coins that make each amount from 0 upwards, each cell taking the best of one more coin on top of a smaller amount. Amounts no combination can reach stay at infinity.",complexity:{time:"O(amount × coins)",space:"O(amount)"}},lis:{...km,name:"Longest Increasing Subsequence",description:"Each cell holds the longest increasing run ending at that element, extending the best smaller element to its left. The answer is the largest cell, not the last one.",complexity:{time:"O(n²)",space:"O(n)"}},knapsack:{...Em,name:"0/1 Knapsack",description:"One row per item, one column per capacity. Each cell chooses between skipping the item and taking it, and the traceback reads those choices straight back out of the table.",complexity:{time:"O(n × capacity)",space:"O(n × capacity)"}},"subset-sum":{...Am,name:"Subset Sum",description:"Knapsack’s table answering a yes/no question instead: can any subset hit the target exactly? Same shape, same traversal, OR in place of max.",complexity:{time:"O(n × target)",space:"O(n × target)"}},lcs:{...Mm,name:"Longest Common Subsequence",description:"A grid of two strings. Matching characters extend the diagonal by one; mismatches take the better of dropping a character from either side.",complexity:{time:"O(m × n)",space:"O(m × n)"}},"edit-distance":{...Dm,name:"Edit Distance",description:"Fewest insert/delete/substitute operations turning one string into the other. Same grid as LCS, but a mismatch forks three ways instead of two.",complexity:{time:"O(m × n)",space:"O(m × n)"}},"matrix-chain":{...Pm,name:"Matrix Chain",description:"Where to put the parentheses so a chain of matrix products costs the least. Fills along diagonals rather than row by row, because a cell needs every shorter sub-chain first.",complexity:{time:"O(n³)",space:"O(n²)"}}};class qr{constructor(t){nn(this,"n");nn(this,"parents");nn(this,"ranks");nn(this,"sizes");nn(this,"findCount",0);nn(this,"unionCount",0);nn(this,"compressionCount",0);nn(this,"componentCount");this.n=Math.max(0,Math.floor(t)),this.parents=Array.from({length:this.n},(n,s)=>s),this.ranks=new Array(this.n).fill(0),this.sizes=new Array(this.n).fill(1),this.componentCount=this.n}get components(){return this.componentCount}get finds(){return this.findCount}get unions(){return this.unionCount}get compressions(){return this.compressionCount}isRoot(t){return this.parents[t]===t}rankOf(t){return this.ranks[t]}sizeOf(t){return this.sizes[t]}pathTo(t){const n=[t];let s=t;for(;this.parents[s]!==s;)s=this.parents[s],n.push(s);return n}completeFind(t){if(this.findCount+=1,t.length===0)return[];const n=t[t.length-1],s=[];for(const o of t)o!==n&&this.parents[o]!==n&&(this.parents[o]=n,s.push(o));return this.compressionCount+=s.length,s}find(t){const n=this.pathTo(t);return this.completeFind(n),n[n.length-1]}rootOf(t){let n=t;for(;this.parents[n]!==n;)n=this.parents[n];return n}link(t,n){if(t===n)return!1;let s=t,o=n;return this.ranks[s]<this.ranks[o]&&([s,o]=[o,s]),this.parents[o]=s,this.sizes[s]+=this.sizes[o],this.ranks[s]===this.ranks[o]&&(this.ranks[s]+=1),this.unionCount+=1,this.componentCount-=1,!0}union(t,n){return this.link(this.find(t),this.find(n))}connected(t,n){return this.find(t)===this.find(n)}isConnected(t,n){return this.rootOf(t)===this.rootOf(n)}maxDepth(){const t=new Array(this.n).fill(-1);let n=0;for(let s=0;s<this.n;s++){const o=[];let a=s;for(;t[a]===-1&&this.parents[a]!==a;)o.push(a),a=this.parents[a];t[a]===-1&&(t[a]=0);let r=t[a];for(;o.length>0;)r+=1,t[o.pop()]=r;r>n&&(n=r)}return n}snapshot(t=[],n=[]){return{parent:[...this.parents],rank:[...this.ranks],setSize:[...this.sizes],findPath:[...t],compressed:[...n],finds:this.findCount,unions:this.unionCount,compressions:this.compressionCount,maxDepth:this.maxDepth()}}}const Fm=1;function Fo(e){return e.weight??Fm}function pr(e,t){const n=Fo(e)-Fo(t);return n!==0?n:e.id.localeCompare(t.id)}function uu(e){return new Map(e.map((t,n)=>[t.id,n]))}function du(e){return e.map(t=>t.label)}function Bm(e,t,n){return e===n?t:e}const Pe=Object.freeze([]),rn=(e,t,n,s,o,a,r)=>({kind:"dsu",forest:e.snapshot(o,a),op:t,active:n,explain:s,done:!1,line:r}),Hm=(e,t,n)=>({kind:"dsu",forest:e.snapshot(),op:null,active:null,explain:t,done:!0,line:n});function pu(e){return{dsu:e,considering:null,acceptedEdges:[],rejectedEdges:[],queue:[],totalWeight:0}}const Ot=(e,t,n,s)=>({kind:"mst",forest:e.dsu.snapshot(n),consideringEdge:e.considering,acceptedEdges:[...e.acceptedEdges],rejectedEdges:[...e.rejectedEdges],queue:[...e.queue],totalWeight:e.totalWeight,components:e.dsu.components,explain:t,done:!1,line:s}),hr=(e,t,n)=>({kind:"mst",forest:e.dsu.snapshot(),consideringEdge:null,acceptedEdges:[...e.acceptedEdges],rejectedEdges:[...e.rejectedEdges],queue:[],totalWeight:e.totalWeight,components:e.dsu.components,explain:t,done:!0,line:n});function fr(e,t,n){const s=e.acceptedEdges.length,o=e.dsu.components,a=e.totalWeight;return t===0?`${n} finished: the graph has no nodes.`:o===1?`${n} finished: spanning tree with ${s} edges (V - 1 = ${t-1}), total weight ${a}.`:`${n} finished: the graph is disconnected, so this is a spanning forest — ${o} components, ${s} edges (V - components = ${t} - ${o}), total weight ${a}. No spanning tree exists.`}function hu(e,t,n){return`${e[t]??t} — ${e[n]??n}`}function*Vm(e,t){const n=Math.max(0,Math.floor(e)),s=new qr(n),o=p=>p!==void 0&&p>=0&&p<n,a=t.filter(p=>p.kind==="union"?o(p.a)&&o(p.b):o(p.a)),r=t.length-a.length,i=r>0?` (${r} operation(s) skipped: node out of range)`:"",l=`${n} singleton sets — every node is its own parent, every rank 0${i}.`;yield rn(s,null,null,l,Pe,Pe,0);function*c(p,h){const v=s.pathTo(h),b=`find(${h}): walking up from ${h} to its root.`;yield rn(s,p,h,b,[h],Pe,1);for(let S=1;S<v.length;S++){const E=v[S],O=v.slice(0,S+1),U=S===v.length-1?`${E} is its own parent — that is the root of ${h}'s set.`:`parent[${v[S-1]}] = ${E}, still not a root — keep walking.`;yield rn(s,p,E,U,O,Pe,2)}const y=v[v.length-1],g=s.completeFind(v),x=g.length===0?`Nothing to compress: ${h} already pointed straight at root ${y}.`:`Path compression: ${g.join(", ")} now point straight at root ${y}.`;return yield rn(s,p,y,x,v,g,3),y}for(const p of a){if(p.kind==="find"){yield*c(p,p.a);continue}const h=p.a,v=p.b,b=`union(${h}, ${v}): find both roots first.`;yield rn(s,p,h,b,Pe,Pe,4);const y=yield*c(p,h),g=yield*c(p,v),x=`Roots are ${y} and ${g}.`;if(yield rn(s,p,g,x,Pe,Pe,5),y===g){const I=`${h} and ${v} are already in the same set — union does nothing.`;yield rn(s,p,y,I,Pe,Pe,6);continue}const S=s.rankOf(y),E=s.rankOf(g),O=S===E;s.link(y,g);const N=S>=E?y:g,F=`rank[${y}]=${S}, rank[${g}]=${E} — hang ${N===y?g:y} under ${N}.`;if(yield rn(s,p,N,F,Pe,Pe,7),O){const I=`Ranks were equal, so rank[${N}] goes up to ${S+1}.`;yield rn(s,p,N,I,Pe,Pe,8)}}const d=`Script finished: ${s.components===1?"1 set":`${s.components} sets`} remain, deepest tree is ${s.maxDepth()} level(s).`;yield Hm(s,d,9)}function*Um(e){const t=e.nodes,n=t.length,s=uu(t),o=du(t),a=new qr(n),r=pu(a),i=[...e.edges].sort(pr);r.queue=i.map(u=>u.id);const l=`Sorted ${i.length} edges by weight, lightest first.`;yield Ot(r,l,Pe,0);const c=`${n} singleton components — no node is connected to any other yet.`;yield Ot(r,c,Pe,1);for(let u=0;u<i.length;u++){const d=i[u],p=s.get(d.from),h=s.get(d.to);if(p===void 0||h===void 0)continue;const v=Fo(d);r.considering=d.id,r.queue=i.slice(u+1).map(S=>S.id);const b=[...a.pathTo(p),...a.pathTo(h)],y=`Considering ${hu(o,p,h)} (weight ${v}) — same set?`;yield Ot(r,y,b,2);const g=a.find(p),x=a.find(h);if(g===x){r.rejectedEdges.push(d.id);const S=`Both ends are in set ${g} already — this edge would close a cycle. Reject.`;yield Ot(r,S,b,3)}else{a.link(g,x),r.acceptedEdges.push(d.id),r.totalWeight+=v;const S=`Sets ${g} and ${x} were separate — accept, and merge them. Total ${r.totalWeight}.`;yield Ot(r,S,b,4)}if(r.acceptedEdges.length===n-1){r.considering=null,r.queue=[];const S=`${n-1} edges accepted — every node is connected, so the rest cannot help.`;yield Ot(r,S,Pe,5);break}}r.considering=null,r.queue=[],yield hr(r,fr(r,n,"Kruskal"),6)}function*zm(e,t){const n=e.nodes,s=n.length,o=uu(n),a=du(n),r=new qr(s),i=pu(r);if(s===0){yield hr(i,fr(i,s,"Prim"),6);return}const l=Array.from({length:s},()=>[]),c=new Map;for(const g of e.edges){const x=o.get(g.from),S=o.get(g.to);x===void 0||S===void 0||x===S||(l[x].push(g),l[S].push(g),c.set(g.id,[x,S]))}const u=new Array(s).fill(!1),d=[];function p(g){u[g]=!0;for(const x of l[g]){const[S,E]=c.get(x.id);u[Bm(S,E,g)]||d.push(x)}}function h(){return[...d].sort(pr).map(g=>g.id)}const v=t!==void 0&&o.has(t)?o.get(t):0;p(v),i.queue=h();const b=`Starting from ${a[v]??v}; the tree is that node alone.`;yield Ot(i,b,Pe,0);const y=`${d.length} edge(s) leave the tree — these are the candidates.`;for(yield Ot(i,y,Pe,1);;){if(d.length===0){const I=u.indexOf(!1);if(I===-1)break;i.considering=null;const P=`No candidate crosses the cut, but ${a[I]??I} is still unreached — that component is done. Restarting there.`;yield Ot(i,P,Pe,5),p(I),i.queue=h();continue}let g=0;for(let I=1;I<d.length;I++)pr(d[I],d[g])<0&&(g=I);const x=d[g];d.splice(g,1);const[S,E]=c.get(x.id),O=Fo(x);i.considering=x.id,i.queue=h();const N=`Lightest candidate is ${hu(a,S,E)} (weight ${O}).`;yield Ot(i,N,Pe,2);const U=u[S]?E:S;if(u[S]&&u[E]){i.rejectedEdges.push(x.id),yield Ot(i,"Both ends joined the tree by other routes — it no longer crosses the cut, so taking it would close a cycle. Reject.",Pe,3);continue}r.link(r.find(S),r.find(E)),i.acceptedEdges.push(x.id),i.totalWeight+=O,p(U),i.queue=h();const F=`Accept: ${a[U]??U} joins the tree and offers its own edges. Total ${i.totalWeight}.`;yield Ot(i,F,Pe,4)}i.considering=null,i.queue=[],yield hr(i,fr(i,s,"Prim"),6)}const ua={dsu:{name:"Union-Find",mode:"dsu",generator:Vm,description:"The disjoint-set forest on its own: compose a script of union and find operations and watch the trees merge. Each find walks to its root and then re-hangs the whole walk onto it — path compression — while union always hangs the shallower tree under the deeper, which is what keeps the forest from degenerating into a linked list.",complexity:{time:"O(α(n)) amortized per op",space:"O(n)"}},kruskal:{name:"Kruskal's MST",mode:"mst",generator:Um,description:'Sorts every edge by weight and walks that list once, accepting an edge whenever its endpoints are still in different components and rejecting it when they are not. The "still different?" question is answered by the disjoint set, which is the only reason the greedy rule is affordable.',complexity:{time:"O(E log E)",space:"O(V + E)"}},prim:{name:"Prim's MST",mode:"mst",generator:zm,description:"Grows a single tree from a root, repeatedly taking the cheapest edge that crosses from the tree to a node outside it. Reaches the same total weight as Kruskal on any connected graph, by a completely different route — one growing tree instead of many merging ones.",complexity:{time:"O(V · E)",space:"O(V + E)"}}},qm=2654435761;function Km(e){let t=5381;for(let n=0;n<e.length;n++)t=(Math.imul(t,33)^e.charCodeAt(n))>>>0;return t>>>0}function Wm(e){let t=0;for(let n=0;n<e.length;n++)t=Math.imul(t,31)+e.charCodeAt(n)|0;return Math.imul(t,qm)>>>8}function Gm(e){let t=0;for(let n=0;n<e.length;n++)t+=e.charCodeAt(n);return t}function Ym(e){return e.length===0?0:e.charCodeAt(0)}const Xn={djb2:{name:"djb2",description:"Classic string hash — mixes every character, spreads keys evenly.",hash:Km},knuth:{name:"Knuth",description:"Multiplicative hash against 2^32/φ; well-spread, cheap to compute.",hash:Wm},mod:{name:"Sum + mod",description:"Adds the character codes. Simple, but every anagram collides.",hash:Gm},weak:{name:"Weak (first char)",description:"First character only. Awful on purpose — collisions on demand.",hash:Ym}},fu="djb2",Oa=4;function da(e){const t=Math.max(Oa,Math.floor(e)||Oa);let n=Oa;for(;n<t;)n*=2;return n}function Xm(e,t){return(Math.imul(e^e>>>15,739982445)>>>0)%t|1}function Kr(e,t){return e%t}const Jm=.25,Qm=.9,Zm=4096;function mu(e,t){const n=Math.max(Jm,t);return e==="chaining"?n:Math.min(Qm,n)}function eg(){return{entries:[],state:"empty"}}function gu(e){const t=e.strategy,n=e.hashFnKey,s=da(e.capacity),o=mu(t,e.threshold),a=Xn[n].hash,r=e.counters??{probes:0,collisions:0,resizes:0},i=e.arrivals??{next:1},l=Array.from({length:s},eg),c=t==="chaining";let u=0,d=0;function p(G){return Kr(G,s)}function h(G){return t==="double"?Xm(G,s):1}function v(G,ae){switch(t){case"quadratic":return G*(G+1)/2;case"double":return G*ae;case"linear":return G;default:return 0}}function b(G,ae){const R=p(G);return c?{index:R,chainPos:ae}:{index:(R+v(ae,h(G)))%s,chainPos:0}}function y(G){return c?l[G].entries.length+1:s}function g(G){return l[G.index].entries[G.chainPos]??null}function x(G,ae){const R=l[G.index];if(c){const J=R.entries[G.chainPos];return J?J.key===ae?"match":"occupied":"free"}return R.state==="empty"?"free":R.state==="tombstone"?"tombstone":R.entries[0].key===ae?"match":"occupied"}function S(G,ae){const R={key:ae,value:i.next++},J=l[G.index];return c?(J.entries.push(R),J.state="occupied"):(J.state==="tombstone"&&(d-=1),J.entries=[R],J.state="occupied"),u+=1,R}function E(G){const ae=l[G.index].entries[G.chainPos];return ae.value=i.next++,ae}function O(G){const ae=l[G.index];c?(ae.entries.splice(G.chainPos,1),ae.entries.length===0&&(ae.state="empty")):(ae.entries=[],ae.state="tombstone",d+=1),u-=1}function N(){const G=[];for(const ae of l)G.push(...ae.entries);return G}function U(){return l.map(G=>({entries:G.entries.map(ae=>({...ae})),state:G.state}))}function F(){return u+d}function I(){return F()/s>o}function P(){return s*2<=Zm}function q(){return r.resizes+=1,gu({strategy:t,hashFnKey:n,capacity:s*2,threshold:o,counters:r,arrivals:i})}function ke(G){const ae=a(G.key),R=p(ae),J=h(ae),de=y(R);for(let W=0;W<de;W++){const ie=c?{index:R,chainPos:l[R].entries.length}:{index:(R+v(W,J))%s};if(r.probes+=1,c||l[ie.index].state==="empty")return l[ie.index].entries=c?[...l[ie.index].entries,G]:[G],l[ie.index].state="occupied",u+=1,{hash:ae,home:R,index:ie.index,probes:W+1}}return{hash:ae,home:R,index:-1,probes:de}}return{strategy:t,hashFnKey:n,capacity:s,threshold:o,counters:r,size:()=>u,tombstones:()=>d,fill:F,loadFactor:()=>u/s,hash:a,home:p,stride:h,offset:v,cursor:b,maxProbes:y,classify:x,entryAt:g,stateAt:G=>l[G].state,chainLength:G=>l[G].entries.length,place:S,overwrite:E,remove:O,entries:N,snapshot:U,overThreshold:I,canGrow:P,growEmpty:q,insertDirect:ke}}function tl(){return{op:null,key:null,hash:null,homeIndex:null,probeIndex:null,probeSeq:[],phase:"idle",explain:null}}const pt=(e,t,n)=>({buckets:e.snapshot(),capacity:e.capacity,size:e.size(),loadFactor:e.loadFactor(),op:t.op,key:t.key,hash:t.hash,homeIndex:t.homeIndex,probeIndex:t.probeIndex,probeSeq:[...t.probeSeq],probes:e.counters.probes,collisions:e.counters.collisions,resizes:e.counters.resizes,phase:t.phase,explain:t.explain,done:!1,line:n}),tg=(e,t,n)=>({...pt(e,t,n),done:!0});function ng(e,t,n,s){return`h("${e}") = ${t} → ${t} mod ${n} = ${s}`}function qn(e,t){return`${e} ${t}${e===1?"":"s"}`}function Wr(e,t,n,s,o,a){const r=n+1;if(e.strategy==="chaining")return a?`probe ${r}: bucket ${t}, end of chain`:`probe ${r}: bucket ${t}, link ${r}`;if(n===0)return`probe 1: slot ${t} (home)`;const i=e.capacity;if(e.strategy==="double")return`probe ${r}: (${t} + ${n}×${s}) mod ${i} = ${o}`;const l=e.offset(n,s);return e.strategy==="quadratic"?`probe ${r}: (${t} + ${l}) mod ${i} = ${o}  [k(k+1)/2, k=${n}]`:`probe ${r}: (${t} + ${l}) mod ${i} = ${o}`}function*sg(e,t,n,s,o,a){var l;let r=null;const i=e.maxProbes(o);for(let c=0;c<i;c++){const u=e.cursor(s,c),d=e.classify(u,n),p=Wr(e,o,c,a,u.index,d==="free");if(e.counters.probes+=1,t.probeSeq.push(u.index),t.probeIndex=u.index,d==="match"){const b=e.overwrite(u);t.phase="updated",t.explain=`${p} — "${n}" is already here → overwrite (now #${b.value})`,yield pt(e,t,3);break}if(d==="occupied"){e.counters.collisions+=1;const b=((l=e.entryAt(u))==null?void 0:l.key)??"?";t.phase="probing",t.explain=`${p} — taken by "${b}" → collision, keep walking`,yield pt(e,t,5);continue}if(d==="tombstone"){r===null&&(r=u),t.phase="probing",t.explain=`${p} — tombstone; remember it, but keep looking for "${n}"`,yield pt(e,t,2);continue}const h=r??u,v=e.place(h,n);t.probeIndex=h.index,t.phase="inserted",t.explain=og(e,p,n,v.value,h,r!==null),yield pt(e,t,4);break}return e.overThreshold()&&e.canGrow()?yield*lg(e,t):e}function og(e,t,n,s,o,a){if(e.strategy==="chaining"){const r=qn(e.chainLength(o.index),"link");return`${t} → append "${n}" (#${s}); the chain is now ${r}`}return a?`${t} — free, but slot ${o.index} was a tombstone → reuse it for "${n}"`:`${t} — empty → insert "${n}" (#${s})`}function*ag(e,t,n,s,o,a){var i;const r=e.maxProbes(o);for(let l=0;l<r;l++){const c=e.cursor(s,l),u=e.classify(c,n),d=Wr(e,o,l,a,c.index,u==="free");if(e.counters.probes+=1,t.probeSeq.push(c.index),t.probeIndex=c.index,u==="match"){const p=e.entryAt(c);t.phase="found",t.explain=`${d} — found "${n}" (inserted #${p==null?void 0:p.value})`,yield pt(e,t,8);return}if(u==="free"){t.phase="not-found",t.explain=`${d} — ${bu(e)} → "${n}" is not in the table`,yield pt(e,t,9);return}t.phase="probing",t.explain=u==="tombstone"?`${d} — tombstone; a deleted slot never ends a search → keep walking`:`${d} — holds "${(i=e.entryAt(c))==null?void 0:i.key}", not "${n}" → keep walking`,yield pt(e,t,7)}t.phase="not-found",t.explain=`walked all ${r} probes without finding "${n}"`,yield pt(e,t,9)}function*rg(e,t,n,s,o,a){const r=e.maxProbes(o);for(let i=0;i<r;i++){const l=e.cursor(s,i),c=e.classify(l,n),u=Wr(e,o,i,a,l.index,c==="free");if(e.counters.probes+=1,t.probeSeq.push(l.index),t.probeIndex=l.index,c==="match"){e.remove(l),t.phase="deleted",t.explain=ig(e,u,n,l.index),yield pt(e,t,11);return}if(c==="free"){t.phase="not-found",t.explain=`${u} — ${bu(e)} → nothing to delete`,yield pt(e,t,9);return}t.phase="probing",t.explain=`${u} — not "${n}" → keep walking`,yield pt(e,t,10)}t.phase="not-found",t.explain=`walked all ${r} probes without finding "${n}"`,yield pt(e,t,9)}function bu(e){return e.strategy==="chaining"?"chain ends here":"slot is EMPTY"}function ig(e,t,n,s){if(e.strategy==="chaining"){const o=qn(e.chainLength(s),"link");return`${t} — unlink "${n}"; bucket ${s}'s chain is now ${o}`}return`${t} — remove "${n}" and leave a TOMBSTONE, so probes still walk past slot ${s}`}function*lg(e,t){const n=e.entries(),s=e.fill(),o=(s/e.capacity).toFixed(2),a=e.threshold.toFixed(2),r=e.strategy==="chaining"?`load factor ${s}/${e.capacity} = ${o}`:`slots used ${s}/${e.capacity} = ${o} (${e.size()} keys${e.tombstones()>0?` + ${e.tombstones()} tombstones`:""})`;t.phase="resizing",t.probeIndex=null,t.probeSeq=[],t.explain=`${r} > ${a} → grow to ${e.capacity*2} slots and rehash ${qn(n.length,"key")}`,yield pt(e,t,6);const i=e.growEmpty();for(const l of n){const c=i.insertDirect(l);t.key=l.key,t.hash=c.hash,t.homeIndex=c.home,t.probeIndex=c.index,t.probeSeq=[c.index],t.phase="rehashed",t.explain=`rehash "${l.key}": ${c.hash} mod ${i.capacity} = ${c.home}`+(c.index===c.home?` → slot ${c.index}`:` → slot ${c.home} taken, landed in ${c.index}`),yield pt(i,t,6)}return i}function*cg(e,t,n){let s=gu({strategy:n,...t});const o=tl();for(const c of e){const u=s.hash(c.key),d=s.home(u),p=s.stride(u);o.op=c.kind,o.key=c.key,o.hash=u,o.homeIndex=d,o.probeIndex=d,o.probeSeq=[],o.phase="hashing",o.explain=ng(c.key,u,s.capacity,d),yield pt(s,o,1),c.kind==="insert"?s=yield*sg(s,o,c.key,u,d,p):c.kind==="search"?yield*ag(s,o,c.key,u,d,p):yield*rg(s,o,c.key,u,d,p)}const{probes:a,collisions:r,resizes:i}=s.counters,l=tl();l.explain=`script complete — ${qn(e.length,"operation")}, ${qn(a,"probe")}, ${qn(r,"collision")}, ${qn(i,"resize")}`,yield tg(s,l,12)}function po(e){return(t,n)=>cg(t,n,e)}const pa={chaining:{name:"Separate Chaining",generator:po("chaining"),description:"Every bucket holds a list. Colliding keys are appended to the list at their home bucket, so a lookup hashes once and then walks a chain whose length is the load factor on average.",complexity:{best:"O(1)",average:"O(1 + α)",worst:"O(n)",space:"O(n + m)"}},linear:{name:"Linear Probing",generator:po("linear"),description:"On a collision, try the very next slot, and the next. Cache-friendly and trivial to implement, but colliding keys pile into contiguous runs — primary clustering — and each run makes itself more likely to grow.",complexity:{best:"O(1)",average:"O(1 / (1 - α))",worst:"O(n)",space:"O(m)"}},quadratic:{name:"Quadratic Probing",generator:po("quadratic"),description:"Jump k(k+1)/2 slots away on the k-th probe, so colliding keys scatter instead of forming runs. Two keys sharing a home slot still share the entire jump sequence, which is secondary clustering.",complexity:{best:"O(1)",average:"O(1 / (1 - α))",worst:"O(n)",space:"O(m)"}},double:{name:"Double Hashing",generator:po("double"),description:"A second hash of the key decides the stride, so two keys that collide at their home slot almost never collide again. The closest of the three to the uniform-hashing ideal, at the cost of a second hash per key.",complexity:{best:"O(1)",average:"O(1 / (1 - α))",worst:"O(n)",space:"O(m)"}}},vu="chaining",ug={key:"racy-counter",name:"Racy counter",description:"Two threads each run counter = counter + 1, one machine step at a time.",bug:"If both threads read before either writes, both compute the same value and one increment is lost.",threads:[{name:"T0",instructions:[{label:"local = counter",exec:(e,t)=>{e.threads[t].locals.local=e.shared.counter}},{label:"local = local + 1",exec:(e,t)=>{e.threads[t].locals.local+=1}},{label:"counter = local",exec:(e,t)=>{e.shared.counter=e.threads[t].locals.local}}]},{name:"T1",instructions:[{label:"local = counter",exec:(e,t)=>{e.threads[t].locals.local=e.shared.counter}},{label:"local = local + 1",exec:(e,t)=>{e.threads[t].locals.local+=1}},{label:"counter = local",exec:(e,t)=>{e.shared.counter=e.threads[t].locals.local}}]}],invariant:{label:"counter === 2 once both threads finish",holds:(e,t)=>!t||e.shared.counter===2},createState:()=>({shared:{counter:0},locks:{},threads:[{id:0,pc:0,status:"ready",locals:{local:0}},{id:1,pc:0,status:"ready",locals:{local:0}}]})},dg={key:"mutex-violation",name:"Mutex violation",description:"Two threads guard a critical section with a check-then-acquire lock.",bug:"Checking the lock and taking it are separate steps, so both threads can see it free and both enter.",threads:[0,1].map((e,t)=>({name:`T${t}`,instructions:[{label:"saw = (lock == free)",exec:(n,s)=>{n.threads[s].locals.saw=n.locks.L===null?1:0}},{label:"if saw: take lock",exec:(n,s)=>{n.threads[s].locals.saw===1&&(n.locks.L=s,n.threads[s].status="critical")}},{label:"critical section",exec:(n,s)=>{n.shared.entered+=1}},{label:"release lock",exec:(n,s)=>{n.threads[s].status==="critical"&&(n.threads[s].status="ready",n.locks.L===s&&(n.locks.L=null))}}]})),invariant:{label:"at most one thread in the critical section",holds:e=>e.threads.filter(t=>t.status==="critical").length<=1},createState:()=>({shared:{entered:0},locks:{L:null},threads:[{id:0,pc:0,status:"ready",locals:{saw:0}},{id:1,pc:0,status:"ready",locals:{saw:0}}]})},Qs={"racy-counter":ug,"mutex-violation":dg},yu="racy-counter",wu="algoviz-last-visited";function pg(){try{return localStorage.getItem(wu)||null}catch{return null}}const nl=L(pg());function hg(e){try{localStorage.setItem(wu,e)}catch{}}function xu(){function e(n){nl.value=n,hg(n)}function t(n,s){n.afterEach(o=>{const a=typeof o.name=="string"?o.name:null;a&&s(a)&&e(a)})}return{lastVisited:nl,record:e,trackLastVisited:t}}const Gr=[{name:"midnight",label:"Midnight",blurb:"Deep blue-black with a single cyan accent.",dark:!0,group:"Core"},{name:"daylight",label:"Daylight",blurb:"Clean and bright, crisp hairlines.",dark:!1,group:"Core"},{name:"neon",label:"Neon",blurb:"Near-black with acid mint and a glow.",dark:!0,group:"Expressive"},{name:"pastel",label:"Pastel",blurb:"Warm paper, soft fills, inked borders.",dark:!1,group:"Expressive"},{name:"mono",label:"Monochrome",blurb:"One hue. State reads as texture and outline.",dark:!0,group:"Expressive"},{name:"terminal",label:"Terminal",blurb:"Amber phosphor, square corners, all mono.",dark:!0,group:"Expressive"},{name:"paper",label:"Paper",blurb:"Risograph spot inks on off-white stock.",dark:!1,group:"Expressive"},{name:"contrast",label:"High Contrast",blurb:"Maximum contrast, colourblind-safe states.",dark:!0,group:"Accessible"}],ku="midnight",fg=new Set(Gr.map(e=>e.name));function Su(e){return typeof e=="string"&&fg.has(e)}function $u(e){return e==="dark"?"midnight":e==="light"?"daylight":Su(e)?e:ku}const wt={idle:"bg-tone-idle-soft",probe:"bg-tone-probe-soft",active:"bg-tone-active-soft",settled:"bg-tone-settled-soft",rejected:"bg-tone-rejected-soft",trace:"bg-tone-trace-soft",blocked:"bg-tone-blocked-soft"},In={idle:"text-tone-idle-ink",probe:"text-tone-probe-ink",active:"text-tone-active-ink",settled:"text-tone-settled-ink",rejected:"text-tone-rejected-ink",trace:"text-tone-trace-ink",blocked:"text-tone-blocked-ink"},Ye={idle:"border-tone-idle/60",probe:"border-tone-probe/60",active:"border-tone-active/60",settled:"border-tone-settled/60",rejected:"border-tone-rejected/60",trace:"border-tone-trace/60",blocked:"border-tone-blocked/60"},ot={idle:"fill-tone-idle",probe:"fill-tone-probe",active:"fill-tone-active",settled:"fill-tone-settled",rejected:"fill-tone-rejected",trace:"fill-tone-trace",blocked:"fill-tone-blocked"},bt={idle:"stroke-tone-idle",probe:"stroke-tone-probe",active:"stroke-tone-active",settled:"stroke-tone-settled",rejected:"stroke-tone-rejected",trace:"stroke-tone-trace",blocked:"stroke-tone-blocked"},Ze={idle:"viz-mark bg-tone-idle [--tone-pat:var(--av-tone-idle-pat)]",probe:"viz-mark bg-tone-probe [--tone-pat:var(--av-tone-probe-pat)]",active:"viz-mark bg-tone-active [--tone-pat:var(--av-tone-active-pat)]",settled:"viz-mark bg-tone-settled [--tone-pat:var(--av-tone-settled-pat)]",rejected:"viz-mark bg-tone-rejected [--tone-pat:var(--av-tone-rejected-pat)]",trace:"viz-mark bg-tone-trace [--tone-pat:var(--av-tone-trace-pat)]",blocked:"viz-mark bg-tone-blocked [--tone-pat:var(--av-tone-blocked-pat)]"},mg={idle:"Untouched",probe:"Comparing",active:"Current",settled:"Settled",rejected:"Rejected",trace:"Path",blocked:"Blocked"};function kn(e){return e.map(t=>typeof t=="string"?{tone:t,label:mg[t]}:t)}const gg={key:0,viewBox:"0 0 96 44",class:"h-11 w-24","aria-hidden":"true"},bg=["x1","y1","x2","y2"],vg=["x","y","width","height"],yg=["cx","cy","r"],wg=Z({__name:"CategoryGlyph",props:{name:{}},setup(e){const t=(...a)=>a.map(([r,i],l)=>[4+l*11,40-r,8,r,i]),n={".":"idle",p:"probe",a:"active",s:"settled",t:"trace",b:"blocked"},s=(a,...r)=>r.flatMap((i,l)=>[...i].map((c,u)=>[4+u*(a+2),4+l*(a+2),a,a,n[c]])),o={sorting:{rects:t([8,"settled"],[13,"settled"],[30,"probe"],[19,"probe"],[35,"idle"],[24,"idle"],[16,"idle"],[28,"idle"])},searching:{rects:t([8,"idle"],[12,"idle"],[16,"trace"],[20,"trace"],[24,"probe"],[28,"trace"],[32,"idle"],[36,"idle"])},dp:{rects:s(10,"sssssss","ssstttt","sssta..")},pathfinding:{rects:s(7,"ssb.....b.","ttb.b.p...","stttbpp.b.","sbbttttb..")},bst:{lines:[[48,8,26,22,"idle"],[48,8,70,22,"probe"],[26,22,14,36,"idle"],[26,22,38,36,"idle"],[70,22,82,36,"probe"]],dots:[[48,8,5,"probe"],[26,22,5,"idle"],[70,22,5,"probe"],[14,36,5,"idle"],[38,36,5,"idle"],[82,36,5,"settled"]]},heap:{lines:[[48,8,26,22,"idle"],[48,8,70,22,"idle"],[26,22,14,36,"active"],[26,22,38,36,"idle"],[70,22,58,36,"idle"]],dots:[[48,8,5,"settled"],[26,22,5,"active"],[70,22,5,"idle"],[14,36,5,"active"],[38,36,5,"idle"],[58,36,5,"idle"]]},graph:{lines:[[12,22,36,8,"settled"],[12,22,34,36,"settled"],[36,8,62,14,"probe"],[34,36,62,14,"idle"],[34,36,66,36,"idle"],[62,14,86,26,"idle"]],dots:[[12,22,5,"settled"],[36,8,5,"active"],[34,36,5,"settled"],[62,14,5,"probe"],[66,36,5,"idle"],[86,26,5,"idle"]]},mst:{lines:[[14,10,42,8,"settled"],[14,10,24,34,"rejected"],[42,8,24,34,"settled"],[42,8,70,14,"settled"],[24,34,56,36,"rejected"],[70,14,56,36,"settled"]],dots:[[14,10,5,"settled"],[42,8,5,"settled"],[24,34,5,"settled"],[70,14,5,"settled"],[56,36,5,"settled"]]},hashing:{rects:[[4,4,10,7,"idle"],[4,13,10,7,"probe"],[4,22,10,7,"idle"],[4,31,10,7,"idle"],[18,4,18,7,"settled"],[18,13,18,7,"settled"],[40,13,18,7,"settled"],[62,13,18,7,"probe"],[18,31,18,7,"settled"]]},concurrency:{rects:[[4,6,18,9,"settled"],[46,6,18,9,"settled"],[68,6,18,9,"idle"],[25,24,18,9,"settled"],[46,24,18,9,"active"]]},sandbox:{rects:[[4,5,30,4,"trace"],[12,13,44,4,"idle"],[20,21,36,4,"probe"],[12,29,22,4,"idle"],[4,37,8,4,"trace"]]}};return(a,r)=>o[e.name]?(w(),_("svg",gg,[(w(!0),_(ee,null,ce(o[e.name].lines,([i,l,c,u,d],p)=>(w(),_("line",{key:`l${p}`,x1:i,y1:l,x2:c,y2:u,"stroke-width":"2",class:ue(f(bt)[d])},null,10,bg))),128)),(w(!0),_(ee,null,ce(o[e.name].rects,([i,l,c,u,d],p)=>(w(),_("rect",{key:`r${p}`,x:i,y:l,width:c,height:u,rx:"1",class:ue(f(ot)[d])},null,10,vg))),128)),(w(!0),_(ee,null,ce(o[e.name].dots,([i,l,c,u],d)=>(w(),_("circle",{key:`d${d}`,cx:i,cy:l,r:c,class:ue(f(ot)[u])},null,10,yg))),128))])):se("",!0)}}),xg=/^\s*yield\s+(?:snap|done)\(.*?,\s*(\d+)\s*\)\s*;?\s*$/;function kg(e){const t=new Map;return e.split(`
`).forEach((n,s)=>{const o=xg.exec(n);if(!o)return;const a=Number(o[1]);t.set(a,[...t.get(a)??[],s])}),t}function ha(e){const t=new Map;return n=>{let s=t.get(n);return s||(s=kg(e[n].text),t.set(n,s)),s}}const Sg=`import type { SortStep } from '@/types';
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
`,$g=`import type { SortStep } from '@/types';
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
`,Eg=`import type { SortStep } from '@/types';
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
`,_g=`import type { SortStep } from '@/types';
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
`,Cg=`import type { SortStep } from '@/types';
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
`,Ag=`import type { SortStep } from '@/types';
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
`,Tg=`import type { SortStep } from '@/types';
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
`,Og=`import type { SortStep } from '@/types';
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
`,Mg=`import type { SortStep } from '@/types';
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
`,jg=`import type { SortStep } from '@/types';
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
`,Eu={bubble:{file:"bubbleSort.ts",text:Sg},selection:{file:"selectionSort.ts",text:$g},insertion:{file:"insertionSort.ts",text:Eg},merge:{file:"mergeSort.ts",text:_g},quick:{file:"quickSort.ts",text:Cg},heap:{file:"heapSort.ts",text:Ag},shell:{file:"shellSort.ts",text:Tg},comb:{file:"combSort.ts",text:Og},counting:{file:"countingSort.ts",text:Mg},radix:{file:"radixSort.ts",text:jg}},Ig=ha(Eu),Rg={compare:{wave:"sine",freq:330,durationMs:18,gain:.25},swap:{wave:"triangle",freq:660,durationMs:28,gain:.4},hit:{wave:"triangle",freq:495,durationMs:26,gain:.35},miss:{wave:"sine",freq:220,durationMs:22,gain:.22}},tn=Object.freeze([]),ho=e=>e.comparing.length>0?["compare"]:e.swapping.length>0?["swap"]:tn,fo={bubble:ho,insertion:ho,quick:ho,merge:ho};function it(e){let t=e>>>0;function n(){t=t+1831565813|0;let a=t;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}function s(a,r){return r<a?a:a+Math.floor(n()*(r-a+1))}function o(a){if(a.length!==0)return a[s(0,a.length-1)]}return{next:n,int:s,pick:o}}function Ve(){return Math.floor(Math.random()*4294967296)>>>0}function Dg(e){if(e==null)return null;const t=e.trim();if(t==="")return null;const n=Number(t);return!Number.isFinite(n)||!Number.isInteger(n)?null:n>>>0}function Yr(e){return $(()=>Math.max(4,Math.round(204-e.value*2)))}const Lg=5e4,Ng=2e3;function Sn(e){const t=e.maxSteps??Lg,n=L("idle"),s=L(-1),o=L(0),a=L(!1),r=L(!1),i=L(0);let l=[],c=null,u=null,d=0,p=null;const h=Yr(e.speed),v=$(()=>n.value==="running"),b=$(()=>n.value==="paused"),y=$(()=>n.value==="done"),g=$(()=>n.value==="idle"||n.value==="done"),x=$(()=>s.value+1),S=$(()=>s.value>=0?l[s.value]:null),E=$(()=>s.value>=0),O=$(()=>n.value==="idle"||s.value<o.value-1||!a.value);function N(){u!==null&&(clearTimeout(u),u=null)}function U(){p=Date.now()}function F(){p!==null&&(d+=Date.now()-p,p=null),i.value=d}function I(){i.value=d+(p===null?0:Date.now()-p)}function P(){if(!c)return null;if(l.length>=t)return r.value=!0,a.value=!0,c=null,null;const{value:X,done:ge}=c.next();return ge||!X?(a.value=!0,c=null,null):(l.push(X),o.value=l.length,X.done&&(a.value=!0,c=null),X)}function q(X){if(s.value=X,X<0){e.clearStep();return}e.applyStep(l[X],X)}function ke(){return N(),l=[],o.value=0,s.value=-1,a.value=!1,r.value=!1,d=0,p=null,i.value=0,c=e.createGenerator(),c!==null}function G(){N(),F(),n.value="done"}function ae(){var ge;if(n.value!=="running")return;let X;if(s.value<l.length-1)X=l[s.value+1],q(s.value+1);else{if(X=P(),X===null){G();return}q(l.length-1)}if((ge=e.onAdvance)==null||ge.call(e,X,s.value),I(),X.done){G();return}u=setTimeout(ae,h.value)}function R(){if(n.value!=="running"){if(n.value==="paused"){n.value="running",U(),ae();return}ke()&&(n.value="running",U(),ae())}}function J(){n.value==="running"&&(N(),F(),n.value="paused")}function de(){N(),c=null,l=[],o.value=0,s.value=-1,a.value=!1,r.value=!1,d=0,p=null,i.value=0,e.clearStep(),n.value="idle"}function W(X){n.value==="running"&&J();let ge=Math.max(-1,X),Te=0;for(;ge>=l.length&&c!==null&&Te<Ng&&P()!==null;)Te+=1;ge=Math.min(ge,l.length-1),q(ge),ge>=0&&l[ge].done?n.value="done":ge<0&&l.length===0?n.value="idle":n.value="paused"}function ie(){var ge;if(n.value==="idle"&&!ke())return;const X=s.value;W(s.value+1),s.value>X&&((ge=e.onAdvance)==null||ge.call(e,l[s.value],s.value))}function $e(){W(s.value-1)}function tt(){if(!(n.value==="idle"&&!ke())){for(n.value==="running"&&J();c!==null&&P()!==null;);q(l.length-1),F(),n.value=l.length>0?"done":"idle"}}return Xo(N),{status:n,isRunning:v,isPaused:b,isDone:y,canEdit:g,delayMs:h,elapsedMs:i,cursor:s,stepCount:x,bufferedCount:o,fullyBuffered:a,truncated:r,current:S,canStepBack:E,canStepForward:O,run:R,pause:J,reset:de,stepForward:ie,stepBack:$e,seek:W,skipToEnd:tt}}const Pg=45,Fg=.0015,sl=1e-4,Bg=.5;function Hg(){try{const e=window,t=window.AudioContext??e.webkitAudioContext;return t?new t:null}catch{return null}}function ol(e){Promise.resolve(e).catch(()=>{})}function Vg(e={}){const t=e.createContext??Hg,n=e.minIntervalMs??Pg,s=e.now??(()=>performance.now());let o=null,a=null,r=!1,i=1,l={};const c=()=>Bg*i*i;function u(){if(o)return!0;if(r)return!1;let b=null;try{b=t()}catch{b=null}return b?(o=b,a=o.createGain(),a.gain.value=c(),a.connect(o.destination),!0):(r=!0,!1)}function d(b){i=Math.min(1,Math.max(0,b)),a&&(a.gain.value=c())}function p(){!u()||!o||o.state==="suspended"&&ol(o.resume())}function h(b,y){const g=s(),x=l[y];if(x!==void 0&&g-x<n||!u()||!o||!a)return!1;try{const S=o.currentTime,E=S+b.durationMs/1e3,O=o.createOscillator(),N=o.createGain();O.type=b.wave,O.frequency.value=b.freq,N.gain.setValueAtTime(sl,S),N.gain.linearRampToValueAtTime(b.gain,Math.min(S+Fg,E)),N.gain.exponentialRampToValueAtTime(sl,E),O.connect(N),N.connect(a),O.onended=()=>{O.disconnect(),N.disconnect()},O.start(S),O.stop(E+.01)}catch{return!1}return l[y]=g,!0}function v(){const b=o;o=null,a=null,l={},b&&ol(b.close())}return{get available(){return!r},setVolume:d,unlock:p,play:h,dispose:v}}const _u="algoviz-audio-enabled",Cu="algoviz-audio-volume",Ma=.4;function Ug(){try{return localStorage.getItem(_u)==="1"}catch{return!1}}function zg(){try{const e=localStorage.getItem(Cu);if(e===null||e==="")return Ma;const t=Number(e);return Number.isFinite(t)&&t>=0&&t<=1?t:Ma}catch{return Ma}}const rs=L(Ug()),Vs=L(zg());let ls=null;function al(){try{localStorage.setItem(_u,rs.value?"1":"0"),localStorage.setItem(Cu,String(Vs.value))}catch{}}function rl(){const e=ls??Vg();return ls=e,e.setVolume(Vs.value),e.unlock(),e}function ao(){function e(){rs.value=!rs.value,al(),rs.value&&rl()}function t(s){Vs.value=Math.min(1,Math.max(0,s)),al(),ls==null||ls.setVolume(Vs.value)}function n(s){if(!rs.value||s.length===0||document.hidden)return;const o=ls??rl();for(const a of s)o.play(Rg[a],a)}return{enabled:rs,volume:Vs,toggle:e,setVolume:t,play:n}}function qg(e,t){const n=e[t],s=Array.isArray(n)?n[0]:n;return typeof s=="string"?s:void 0}function It(e){const t=Vr(),n=Object.keys(e),s=new Set,o=t.currentRoute.value.query;for(const l of n){const c=qg(o,l);if(c===void 0)continue;const u=e[l].decode(c);u!==void 0&&(e[l].ref.value=u,s.add(l))}let a=null;function r(){const l=t.currentRoute.value.query,c={...l};for(const d of n){const p=e[d].encode(e[d].ref.value);p===null?delete c[d]:c[d]=p}(n.some(d=>c[d]!==l[d])||Object.keys(c).length!==Object.keys(l).length)&&t.replace({query:c}).catch(()=>{})}const i=Math.max(0,...n.map(l=>e[l].debounceMs??0));return Ae(n.map(l=>e[l].ref),()=>{if(i===0){r();return}a!==null&&clearTimeout(a),a=setTimeout(r,i)},{flush:"post"}),Xo(()=>{a!==null&&clearTimeout(a)}),{hydrated:s}}const Kg=1,Wg=999,Gg=200;function Un(e,t){const n=(t==null?void 0:t.min)??Kg,s=(t==null?void 0:t.max)??Wg,o=(t==null?void 0:t.maxLength)??Gg,a=e.trim().split(/[\s,]+/).filter(Boolean);if(a.length===0)return{values:[],error:"Enter at least one number."};if(a.length>o)return{values:[],error:`Enter at most ${o} numbers.`};const r=[];for(const i of a){const l=Number(i);if(!Number.isFinite(l)||!Number.isInteger(l))return{values:[],error:`"${i}" is not a whole number.`};r.push(Math.min(s,Math.max(n,l)))}return{values:r,error:null}}function Xe(e,t,n){if(e.trim()==="")return;const s=Number(e);if(!(!Number.isFinite(s)||!Number.isInteger(s)))return Math.min(n,Math.max(t,s))}function zt(e,t){if(Object.prototype.hasOwnProperty.call(e,t))return t}function il(e){return`${e.row},${e.col}`}function ll(e,t,n){const s=e.split(",");if(s.length!==2)return;const[o,a]=s;if(o.trim()===""||a.trim()==="")return;const r=Number(o),i=Number(a);if(!(!Number.isFinite(r)||!Number.isInteger(r))&&!(!Number.isFinite(i)||!Number.isInteger(i))&&!(r<0||r>=t||i<0||i>=n))return{row:r,col:i}}const Au="-",Yg=64;function Bo(e,t){return e.map(t.encodeOp).join(Au)}function Tu(e,t){const n=e.trim();if(n==="")return[];const s=n.split(Au);if(s.length>(t.maxOps??Yg))return;const o=[];for(const a of s){const r=t.decodeOp(a);if(r===void 0)return;o.push(r)}return o}const Tn=e=>e.cursor!==null?["compare"]:e.path.length>0?["hit"]:tn,mo={fib:Tn,"coin-change":Tn,lis:Tn,knapsack:Tn,"subset-sum":Tn,lcs:Tn,"edit-distance":Tn,"matrix-chain":Tn},Xg={fib:["dp[0] = 0; dp[1] = 1","for k = 2 to n:  dp[k] = dp[k - 1] + dp[k - 2]","traceback: every dp[k] fed the two cells after it","done — fib(n) = dp[n]"],"coin-change":["dp[0] = 0   // zero coins make zero","for a = 1 to amount","  dp[a] = 1 + min(dp[a - c]) over coins c <= a","traceback: subtract the winning coin, repeat","done — dp[amount] is the fewest coins"],lis:["dp[i] = 1   // a[i] on its own is a subsequence","for i = 0 to n - 1","  dp[i] = 1 + max(dp[j]) over j < i with a[j] < a[i]","traceback: from argmax dp, hop to the predecessor that won","done — the answer is max(dp), not dp[n - 1]"],knapsack:["dp[0][c] = 0 for every c   // no items, no value","for i = 1 to n","  for c = 0 to capacity","    skip = dp[i-1][c];  take = v_i + dp[i-1][c - w_i] if w_i <= c","    dp[i][c] = max(skip, take)","traceback: dp[i][c] != dp[i-1][c] means item i was taken","done — dp[n][capacity] is the best value"],"subset-sum":["dp[0][0] = 1; dp[0][t] = 0 for t > 0","for i = 1 to n","  for t = 0 to target","    skip = dp[i-1][t];  take = dp[i-1][t - w_i] if w_i <= t","    dp[i][t] = skip OR take","traceback: follow whichever branch held 1","done — dp[n][target] = 1 means the target is reachable"],lcs:["dp[i][0] = dp[0][j] = 0","for i = 1 to m, for j = 1 to n","  if a[i-1] == b[j-1]:  dp[i][j] = 1 + dp[i-1][j-1]","  else:                 dp[i][j] = max(dp[i-1][j], dp[i][j-1])","traceback: on a match take the character and step diagonally","done — dp[m][n] is the LCS length"],"edit-distance":["dp[i][0] = i   // delete everything","dp[0][j] = j   // insert everything","  if a[i-1] == b[j-1]:  dp[i][j] = dp[i-1][j-1]","  else:  dp[i][j] = 1 + min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1])","traceback: read the edit script off the winning branches","done — dp[m][n] is the edit distance"],"matrix-chain":["dp[i][i] = 0   // one matrix needs no multiplication","for len = 2 to n:  for each i, with j = i + len - 1","  dp[i][j] = min over k in [i, j) of","             dp[i][k] + dp[k+1][j] + d[i]*d[k+1]*d[j+1]","traceback: descend into the winning split on both sides","done — dp[0][n-1] is the fewest scalar multiplications"]},Jg=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,Qg=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,Zg=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,eb=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,tb=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,nb=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,sb=`import type { DpDep, DpStep, StepGenerator } from '@/types';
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
`,ob=`import type { DpBoard } from './_utils';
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
`,Ou={fib:{file:"fib.ts",text:Jg},"coin-change":{file:"coinChange.ts",text:Qg},lis:{file:"lis.ts",text:Zg},knapsack:{file:"knapsack.ts",text:eb},"subset-sum":{file:"subsetSum.ts",text:tb},lcs:{file:"lcs.ts",text:nb},"edit-distance":{file:"editDistance.ts",text:sb},"matrix-chain":{file:"matrixChain.ts",text:ob}},ab=ha(Ou),cl="fib";function Us(e){switch(e.kind){case"scalar":return`scalar:${e.n}`;case"coins":return`coins:${e.coins.join(",")}:${e.amount}`;case"sequence":return`sequence:${e.values.join(",")}`;case"items":return`items:${e.items.map(t=>`${t.weight}/${t.value}`).join(",")}:${e.capacity}`;case"strings2":return`strings2:${e.a}:${e.b}`;case"chain":return`chain:${e.dims.join(",")}`}}const ul="ABCDEF";function dl(e,t,n){const s=e.int(t,n);return Array.from({length:s},()=>ul[e.int(0,ul.length-1)]).join("")}function rb(e,t){switch(e){case"scalar":return{kind:"scalar",n:t.int(10,22)};case"coins":{const n=[];let s=1;for(let o=0;o<3;o++)n.push(s),s+=t.int(1,4);return{kind:"coins",coins:n,amount:t.int(9,18)}}case"sequence":return{kind:"sequence",values:Array.from({length:t.int(7,10)},()=>t.int(1,30))};case"items":{const n=t.int(3,6);return{kind:"items",items:Array.from({length:n},()=>({weight:t.int(1,7),value:t.int(1,12)})),capacity:t.int(7,14)}}case"strings2":return{kind:"strings2",a:dl(t,5,7),b:dl(t,5,7)};case"chain":return{kind:"chain",dims:Array.from({length:t.int(4,6)},()=>t.int(1,8)*5)}}}function ib(e,t){return Array.from({length:e},()=>new Array(t).fill(null))}function lb(e={}){const{audio:t=!0}=e,n=ao(),s=L(cl),o=L(Zt[cl].defaults),a=L(60),r=L(Ve()),i=L([]),l=Ne({cursor:null,deps:[],chosen:null,path:[],explain:null,result:null,cellsFilled:0}),c=L(null),u=$(()=>Zt[s.value]),d=$(()=>su(u.value,o.value)),p=$(()=>d.value.axes),h=$(()=>d.value.dims),v=$(()=>d.value.recurrence),b=$(()=>d.value.naiveCalls),y=$(()=>Po(u.value,o.value)),g=$(()=>y.value===null),x=$(()=>{var ie;const R=c.value;if(R===null)return[];const{rows:J,cols:de}=h.value,W=i.value;return W.length!==J||(((ie=W[0])==null?void 0:ie.length)??0)!==de?[]:R.row<0||R.row>=J||R.col<0||R.col>=de?[]:d.value.depsOf(R.row,R.col,W)}),S=$(()=>({cellsFilled:l.cellsFilled,fillable:h.value.fillable,rows:h.value.rows,cols:h.value.cols,naiveCalls:b.value,speedup:h.value.fillable>0?b.value/h.value.fillable:0}));function E(){i.value=ib(h.value.rows,h.value.cols),l.cursor=null,l.deps=[],l.chosen=null,l.path=[],l.explain=null,l.result=null,l.cellsFilled=0}const O=Sn({speed:a,createGenerator:()=>(E(),g.value?d.value.generator():null),applyStep:R=>{i.value=R.table,l.cursor=R.cursor,l.deps=R.deps,l.chosen=R.chosen,l.path=R.path,l.explain=R.explain,l.result=R.result,l.cellsFilled=R.cellsFilled},clearStep:E,onAdvance:t?R=>{var J;return n.play(((J=mo[s.value])==null?void 0:J.call(mo,R))??tn)}:void 0,maxSteps:im});function N(R){O.canEdit.value&&(o.value=R,O.reset())}function U(){N(rb(u.value.kind,it(r.value)))}function F(){r.value=Ve(),U()}function I(R){c.value=R}Ae(s,R=>{Zt[R].kind!==o.value.kind&&(o.value=Zt[R].defaults),O.reset()});const P=$(()=>{var R;return((R=O.current.value)==null?void 0:R.line)??null}),q=$(()=>Xg[s.value]),ke=$(()=>Ou[s.value]),G=$(()=>{var J;const R=(J=O.current.value)==null?void 0:J.line;return R===void 0?[]:ab(s.value).get(R)??[]}),ae=$(()=>s.value in mo);return It(nv({algoKey:s,input:o,speed:a,seed:r})),E(),{algoKey:s,input:o,speed:a,seed:r,currentAlgo:u,axes:p,dims:h,recurrence:v,naiveCalls:b,inputError:y,canRun:g,table:i,view:l,hoverCell:c,hoverDeps:x,stats:S,activeLine:P,pseudocodeLines:q,sourceCode:ke,activeSourceLines:G,hasSoundCues:ae,status:O.status,isRunning:O.isRunning,isPaused:O.isPaused,isDone:O.isDone,canEdit:O.canEdit,delayMs:O.delayMs,elapsedMs:O.elapsedMs,stepCount:O.stepCount,cursor:O.cursor,bufferedCount:O.bufferedCount,fullyBuffered:O.fullyBuffered,truncated:O.truncated,current:O.current,canStepBack:O.canStepBack,canStepForward:O.canStepForward,setInput:N,randomizeInput:U,randomizeSeed:F,setHoverCell:I,run:O.run,pause:O.pause,reset:O.reset,stepForward:O.stepForward,stepBack:O.stepBack,seek:O.seek,skipToEnd:O.skipToEnd}}const cb=`import type { DsuOp, DsuStep } from '@/types';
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
`,ub=`import type { GraphModel, MstStep } from '@/types';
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
`,db=`import type { GraphEdge, GraphModel, MstStep } from '@/types';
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
`,Mu={dsu:{file:"dsuOps.ts",text:cb},kruskal:{file:"kruskal.ts",text:ub},prim:{file:"prim.ts",text:db}},pb=ha(Mu),hb={dsu:["parent[i] = i, rank[i] = 0        // n singleton sets","find(x):","  walk parent pointers up to the root","  re-hang every node walked onto the root   // path compression","union(a, b):","  ra = find(a); rb = find(b)","  if ra == rb: already one set — nothing to do","  hang the lower-rank root under the higher   // union by rank","  on a tie, the surviving root’s rank goes up by 1","done — every operation in the script has run"],kruskal:["sort every edge by weight, lightest first","parent[i] = i        // every node starts as its own component","for each edge (u, v) in that order","  if find(u) == find(v): reject — u and v are already connected","  else accept (u, v) and union(u, v)","  stop early once V - 1 edges have been accepted","done — spanning tree, or a spanning forest if the graph was disconnected"],prim:["pick a start node; the tree holds just that node","offer every edge leaving the tree as a candidate","take the lightest candidate","  if both its ends are already in the tree, drop it   // it would close a cycle","  otherwise accept it: its far end joins the tree and offers its own edges","no candidate left but nodes remain — restart from an unreached node","done — spanning tree, or a spanning forest if the graph was disconnected"]},pl=e=>{if(e.kind!=="mst")return tn;const t=e.consideringEdge;return t===null?tn:e.acceptedEdges.includes(t)?["hit"]:e.rejectedEdges.includes(t)?["miss"]:["compare"]},fb=7,mb=6,gb=2,bb=e=>e.kind!=="dsu"?tn:e.line===fb?["hit"]:e.line===mb?["miss"]:e.line===gb?["compare"]:tn,go={dsu:bb,kruskal:pl,prim:pl},hl=400,vb=.42,yb=.35,wb=20;function ju(e=10,t=it(Ve()),n){const s=Math.max(1,Math.floor(e)),o=hl/2,a=hl*vb,r=(n==null?void 0:n.weighted)??!1,i=(n==null?void 0:n.maxWeight)??wb,l=Array.from({length:s},(v,b)=>{const y=2*Math.PI*b/s-Math.PI/2;return{id:b,label:`N${b}`,x:o+a*Math.cos(y),y:o+a*Math.sin(y)}}),c=new Set,u=[];function d(v,b){if(v===b)return;const y=v<b?`${v}-${b}`:`${b}-${v}`;if(c.has(y))return;c.add(y);const g=r?t.int(1,i):void 0;u.push(g===void 0?{id:y,from:v,to:b}:{id:y,from:v,to:b,weight:g})}for(let v=0;v<s;v++)d(v,(v+1)%s);const p=s>2?Math.max(1,Math.round(s*yb)):0;for(let v=0;v<p;v++){const b=t.int(0,s-1),y=t.int(0,s-1);d(b,y)}const h=new Map(l.map(v=>[v.id,[]]));for(const v of u)h.get(v.from).push(v.to),h.get(v.to).push(v.from);return{nodes:l,edges:u,adjacency:h}}const ja=8,Iu=3,Ru=14,xb=20;function fl(e){return{parent:Array.from({length:e},(t,n)=>n),rank:new Array(e).fill(0),setSize:new Array(e).fill(1),findPath:[],compressed:[],finds:0,unions:0,compressions:0,maxDepth:0}}function mr(e,t){const n=it(t),s=Math.max(2,e),o=[];for(let a=0;a<Math.min(6,s-1);a++)o.push({kind:"union",a:n.int(0,s-1),b:n.int(0,s-1)});for(let a=0;a<3;a++)o.push({kind:"find",a:n.int(0,s-1)});return o}function kb(e={}){const{audio:t=!0}=e,n=ao(),s=L("kruskal"),o=L(ja),a=L(60),r=L(Ve()),i=L([]),l=L(null),c=L({nodes:[],edges:[],adjacency:new Map}),u=L(fl(ja)),d=Ne({consideringEdge:null,acceptedEdges:[],rejectedEdges:[],queue:[],totalWeight:0,components:ja}),p=L(null),h=L(null),v=L(null),b=$(()=>ua[s.value]),y=$(()=>b.value.mode==="dsu"),g=$(()=>[...c.value.edges].sort((X,ge)=>{const Te=(X.weight??1)-(ge.weight??1);return Te!==0?Te:X.id.localeCompare(ge.id)}));function x(X,ge){let Te=ge;for(let ze=0;ze<X.length&&X[Te]!==Te;ze++)Te=X[Te];return Te}const S=$(()=>new Map(c.value.nodes.map((X,ge)=>[X.id,ge]))),E=$(()=>{const X=new Map;for(const ge of d.rejectedEdges)X.set(ge,"rejected");for(const ge of d.acceptedEdges)X.set(ge,"accepted");return d.consideringEdge!==null&&!X.has(d.consideringEdge)&&X.set(d.consideringEdge,"considering"),X}),O=$(()=>{const X=new Map,ge=new Set(d.acceptedEdges);for(const ze of c.value.edges)ge.has(ze.id)&&(X.set(ze.from,"accepted"),X.set(ze.to,"accepted"));const Te=c.value.edges.find(ze=>ze.id===d.consideringEdge);return Te&&(X.set(Te.from,"considering"),X.set(Te.to,"considering")),X}),N=$(()=>{var Te;const X=new Map;if(y.value)return X;const ge=u.value.parent;for(const ze of c.value.nodes){const lt=S.value.get(ze.id);if(lt===void 0||lt>=ge.length)continue;const V=x(ge,lt);X.set(ze.id,`set ${((Te=c.value.nodes[V])==null?void 0:Te.label)??V}`)}return X}),U=$(()=>({finds:u.value.finds,unions:u.value.unions,compressions:u.value.compressions,maxDepth:u.value.maxDepth,totalWeight:d.totalWeight,components:d.components}));function F(){d.consideringEdge=null,d.acceptedEdges=[],d.rejectedEdges=[],d.queue=[],d.totalWeight=0,d.components=y.value?o.value:c.value.nodes.length}function I(){u.value=fl(y.value?o.value:c.value.nodes.length),p.value=null,h.value=null,v.value=null,F()}const P=Sn({speed:a,createGenerator:()=>{I();const X=b.value;if(X.mode==="dsu")return X.generator(o.value,[...i.value]);if(c.value.nodes.length===0)return null;const ge=typeof l.value=="number"?l.value:c.value.nodes[0].id;return X.generator(c.value,ge)},applyStep:X=>{if(u.value=X.forest,v.value=X.explain,X.kind==="dsu"){p.value=X.op,h.value=X.active,d.consideringEdge=null,d.acceptedEdges=[],d.rejectedEdges=[],d.queue=[],d.totalWeight=0,d.components=X.forest.parent.filter((ge,Te)=>ge===Te).length;return}p.value=null,h.value=null,d.consideringEdge=X.consideringEdge,d.acceptedEdges=X.acceptedEdges,d.rejectedEdges=X.rejectedEdges,d.queue=X.queue,d.totalWeight=X.totalWeight,d.components=X.components},clearStep:I,onAdvance:t?X=>{var ge;return n.play(((ge=go[s.value])==null?void 0:ge.call(go,X))??tn)}:void 0});function q(X=!1){var Te;c.value=ju(o.value,it(r.value),{weighted:!0,maxWeight:xb}),X&&l.value!==null&&c.value.adjacency.has(l.value)||(l.value=((Te=c.value.nodes[0])==null?void 0:Te.id)??null),P.reset()}function ke(X){P.canEdit.value&&(i.value=[...X],P.reset())}function G(){ke(mr(o.value,r.value))}function ae(X){P.canEdit.value&&c.value.adjacency.has(X)&&(l.value=X)}function R(){r.value=Ve(),q(),G()}const J=$(()=>{var X;return((X=P.current.value)==null?void 0:X.line)??null}),de=$(()=>hb[s.value]??[]),W=$(()=>Mu[s.value]),ie=$(()=>{var ge;const X=(ge=P.current.value)==null?void 0:ge.line;return X===void 0?[]:pb(s.value).get(X)??[]}),$e=$(()=>s.value in go),{hydrated:tt}=It(sv({algoKey:s,nodeCount:o,speed:a,seed:r,startId:l,opScript:i}));return q(tt.has("start")),tt.has("ops")||(i.value=mr(o.value,r.value)),{algoKey:s,nodeCount:o,speed:a,seed:r,opScript:i,startId:l,graph:c,sortedEdges:g,forest:u,highlights:d,activeOp:p,activeNode:h,explain:v,stats:U,nodeTone:O,edgeTone:E,nodeBadge:N,currentAlgo:b,isDsuMode:y,activeLine:J,pseudocodeLines:de,sourceCode:W,activeSourceLines:ie,hasSoundCues:$e,status:P.status,isRunning:P.isRunning,isPaused:P.isPaused,isDone:P.isDone,canEdit:P.canEdit,delayMs:P.delayMs,elapsedMs:P.elapsedMs,stepCount:P.stepCount,cursor:P.cursor,bufferedCount:P.bufferedCount,fullyBuffered:P.fullyBuffered,current:P.current,canStepBack:P.canStepBack,canStepForward:P.canStepForward,generate:q,setOpScript:ke,randomizeOpScript:G,randomizeSeed:R,setStart:ae,run:P.run,pause:P.pause,reset:P.reset,stepForward:P.stepForward,stepBack:P.stepBack,seek:P.seek,skipToEnd:P.skipToEnd}}const Du="abcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ",Sb=3;function*Lu(){const e=[...Du],t=e.length;for(let n=1;n<=Sb;n++){const s=t**n;for(let o=0;o<s;o++){let a="",r=o;for(let i=0;i<n;i++)a=e[r%t]+a,r=Math.floor(r/t);yield a}}}function $b(e,t,n){const s=da(n.capacity),o=Xn[n.hashFnKey].hash,a=n.exclude??new Set,r=(e%s+s)%s,i=[];for(const l of Lu())if(!a.has(l)&&Kr(o(l),s)===r&&(i.push(l),i.length>=t))break;return i}function Eb(e,t,n){const s=da(t.capacity),o=Xn[t.hashFnKey].hash,a=t.exclude??new Set;if(n!==void 0){const l=$b(n,e,t),c=(n%s+s)%s;if(l.length===e)return{bucket:c,keys:l}}const r=new Map;for(const l of Lu()){if(a.has(l))continue;const c=Kr(o(l),s),u=r.get(c)??[];if(u.push(l),r.set(c,u),u.length>=e)return{bucket:c,keys:u}}let i={bucket:0,keys:[]};for(const[l,c]of r)c.length>i.keys.length&&(i={bucket:l,keys:c});return i}function Nu(e,t,n){const s=new Set(n??[]),o=[];for(let a=0;a<t*50&&o.length<t;a++){const r=e.int(2,3);let i="";for(let l=0;l<r;l++)i+=Du[e.int(0,25)];s.has(i)||(s.add(i),o.push(i))}return o}const _b={chaining:["insert(key):","  h = hash(key);  home = h mod capacity","  walk bucket[home]’s chain, link by link","    key already in the chain -> overwrite its value","    end of the chain reached -> append the key","    a different key here -> collision; the chain just gets longer","  if size / capacity > threshold: grow, then rehash every key","search(key): walk the same chain from the front","  key found -> report the bucket holding it","  end of chain -> the key is not in the table","delete(key): walk the chain to find the key","  unlink it; the chain simply gets shorter","done — every operation in the script has run"],linear:["insert(key):","  h = hash(key);  home = h mod capacity","  probe (home + k) mod capacity for k = 0, 1, 2, ...","    key already in this slot -> overwrite its value","    slot empty (or a reusable tombstone) -> put the key here","    a different key here -> collision; probe the next slot","  if slots used / capacity > threshold: grow, then rehash every key","search(key): walk the same probe sequence from home","  key found -> report the slot holding it","  first EMPTY slot -> the key is not in the table","delete(key): walk the sequence to find the key","  leave a TOMBSTONE behind, never an empty slot","done — every operation in the script has run"],quadratic:["insert(key):","  h = hash(key);  home = h mod capacity","  probe (home + k(k+1)/2) mod capacity for k = 0, 1, 2, ...","    key already in this slot -> overwrite its value","    slot empty (or a reusable tombstone) -> put the key here","    a different key here -> collision; widen the jump and probe again","  if slots used / capacity > threshold: grow, then rehash every key","search(key): walk the same probe sequence from home","  key found -> report the slot holding it","  first EMPTY slot -> the key is not in the table","delete(key): walk the sequence to find the key","  leave a TOMBSTONE behind, never an empty slot","done — every operation in the script has run"],double:["insert(key):","  h = hash(key);  home = h mod capacity;  step = h2(h) | 1","  probe (home + k * step) mod capacity for k = 0, 1, 2, ...","    key already in this slot -> overwrite its value","    slot empty (or a reusable tombstone) -> put the key here","    a different key here -> collision; jump another step","  if slots used / capacity > threshold: grow, then rehash every key","search(key): walk the same probe sequence from home","  key found -> report the slot holding it","  first EMPTY slot -> the key is not in the table","delete(key): walk the sequence to find the key","  leave a TOMBSTONE behind, never an empty slot","done — every operation in the script has run"]},bo=`// The generators that turn a script of hash-table operations into watchable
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
`,Pu={chaining:{file:"hashtable/ops.ts",text:bo},linear:{file:"hashtable/ops.ts",text:bo},quadratic:{file:"hashtable/ops.ts",text:bo},double:{file:"hashtable/ops.ts",text:bo}},Cb=ha(Pu),ml=Object.freeze(["compare"]),Ab=Object.freeze(["hit"]),gl=Object.freeze(["miss"]),Tb=Object.freeze(["swap"]);function Ob(e){if(e.probeIndex===null||e.key===null)return!1;const t=e.buckets[e.probeIndex];if(!t||t.state!=="occupied")return!1;const n=t.entries[e.probeSeq.length-1]??t.entries[0];return n!==void 0&&n.key!==e.key}const Mb=e=>{switch(e.phase){case"probing":return Ob(e)?gl:ml;case"hashing":return ml;case"inserted":case"updated":case"found":case"deleted":return Ab;case"not-found":return gl;case"resizing":return Tb;default:return tn}},jb=new Set(["inserted","updated","found","not-found","deleted"]),Fu=8,Ib=3;function bl(e){return Array.from({length:e},()=>({entries:[],state:"empty"}))}function Bu(e,t=Fu){const n=Nu(it(e),t),s=n.map(o=>({kind:"insert",key:o}));return n.length===0||(s.push({kind:"search",key:n[Math.floor(n.length/2)]}),s.push({kind:"delete",key:n[0]})),s}function Rb(e={}){const{audio:t=!0}=e,n=ao(),s=L(vu),o=L(fu),a=L(8),r=L(.75),i=L(60),l=L(Ve()),c=L([]),u=$(()=>da(a.value)),d=$(()=>mu(s.value,r.value)),p=$(()=>pa[s.value]),{hydrated:h}=It(cv({strategyKey:s,hashFnKey:o,capacity:a,threshold:r,speed:i,seed:l,script:c}));h.has("ops")||(c.value=Bu(l.value));const v=L(bl(u.value)),b=Ne({capacity:u.value,size:0,loadFactor:0,op:null,key:null,hash:null,homeIndex:null,probeIndex:null,probeSeq:[],phase:"idle",explain:null}),y=Ne({probes:0,collisions:0,resizes:0,opsDone:0});let g=[];function*x(W){let ie=0;for(const $e of W)jb.has($e.phase)&&(ie+=1),g.push(ie),yield $e}function S(){v.value=bl(u.value),b.capacity=u.value,b.size=0,b.loadFactor=0,b.op=null,b.key=null,b.hash=null,b.homeIndex=null,b.probeIndex=null,b.probeSeq=[],b.phase="idle",b.explain=null,y.probes=0,y.collisions=0,y.resizes=0,y.opsDone=0}const E=Sn({speed:i,createGenerator:()=>{S(),g=[];const W=c.value.map(ie=>({...ie}));return x(p.value.generator(W,{hashFnKey:o.value,capacity:a.value,threshold:r.value}))},applyStep:(W,ie)=>{v.value=W.buckets,b.capacity=W.capacity,b.size=W.size,b.loadFactor=W.loadFactor,b.op=W.op,b.key=W.key,b.hash=W.hash,b.homeIndex=W.homeIndex,b.probeIndex=W.probeIndex,b.probeSeq=W.probeSeq,b.phase=W.phase,b.explain=W.explain,y.probes=W.probes,y.collisions=W.collisions,y.resizes=W.resizes,y.opsDone=g[ie]??0},clearStep:S,onAdvance:t?W=>n.play(Mb(W)):void 0}),O=$(()=>y.opsDone===0?0:y.probes/y.opsDone);function N(){return new Set(c.value.map(W=>W.key))}function U(W){c.value=W.map(ie=>({...ie})),E.reset()}function F(W,ie){ie!==""&&(c.value=[...c.value,{kind:W,key:ie}],E.reset())}function I(W){c.value=c.value.filter((ie,$e)=>$e!==W),E.reset()}function P(){c.value=[],E.reset()}function q(W=Fu){const ie=Nu(it(l.value),W,N());c.value=[...c.value,...ie.map($e=>({kind:"insert",key:$e}))],E.reset()}function ke(W=Ib,ie){const $e=Eb(W,{hashFnKey:o.value,capacity:a.value,exclude:N()},ie);return c.value=[...c.value,...$e.keys.map(tt=>({kind:"insert",key:tt}))],E.reset(),$e.bucket}function G(){l.value=Ve()}Ae([s,o,a,r],()=>E.reset());const ae=$(()=>{var W;return((W=E.current.value)==null?void 0:W.line)??null}),R=$(()=>_b[s.value]),J=$(()=>Pu[s.value]),de=$(()=>{var ie;const W=(ie=E.current.value)==null?void 0:ie.line;return W===void 0?[]:Cb(s.value).get(W)??[]});return{strategyKey:s,hashFnKey:o,capacity:a,threshold:r,speed:i,seed:l,script:c,startCapacity:u,activeThreshold:d,currentAlgo:p,buckets:v,view:b,stats:y,avgProbes:O,activeLine:ae,pseudocodeLines:R,sourceCode:J,activeSourceLines:de,status:E.status,isRunning:E.isRunning,isPaused:E.isPaused,isDone:E.isDone,canEdit:E.canEdit,delayMs:E.delayMs,elapsedMs:E.elapsedMs,stepCount:E.stepCount,cursor:E.cursor,bufferedCount:E.bufferedCount,fullyBuffered:E.fullyBuffered,current:E.current,canStepBack:E.canStepBack,canStepForward:E.canStepForward,setScript:U,addOp:F,removeOp:I,clearScript:P,bulkLoad:q,forceCollision:ke,randomizeSeed:G,run:E.run,pause:E.pause,reset:E.reset,stepForward:E.stepForward,stepBack:E.stepBack,seek:E.seek,skipToEnd:E.skipToEnd}}function Xr(e){return e.threads.map(t=>t.instructions.length)}function Db(e){return e.map(t=>({id:t.id,pc:t.pc,status:t.status,locals:{...t.locals}}))}function Lb(e,t){return e.threads.every((n,s)=>n.pc>=t[s])}function gr(e,t){const n=Xr(e),s=n.map(()=>0);for(const o of t)if(!Number.isInteger(o)||o<0||o>=n.length||(s[o]+=1,s[o]>n[o]))return!1;return s.every((o,a)=>o===n[a])}function*Hu(e,t){const n=Xr(e),s=e.createState();for(let o=0;o<t.length;o++){const a=t[o],r=s.threads[a],i=e.threads[a].instructions[r.pc];if(!i)continue;i.exec(s,a),r.pc+=1,r.pc>=n[a]&&(r.status="done");const l=Lb(s,n);yield{threads:Db(s.threads),sharedMem:{...s.shared},lockOwners:{...s.locks},lastAction:{threadId:a,instruction:i.label},violated:!e.invariant.holds(s,l),done:l}}}function Nb(e,t){let n=-1,s=0;for(const o of Hu(e,t))o.violated&&n===-1&&(n=s),s+=1;return{schedule:[...t],violates:n!==-1,firstViolationIndex:n}}const Vu=6e3;function Pb(e){let t="";for(const n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Fb(e){const t=e.replace(/-/g,"+").replace(/_/g,"/");try{const n=atob(t),s=new Uint8Array(n.length);for(let o=0;o<n.length;o++)s[o]=n.charCodeAt(o);return s}catch{return}}function Bb(e){return e.length>Vu?null:Pb(new TextEncoder().encode(e))}function Hb(e){const t=Fb(e);if(t!==void 0)try{const n=new TextDecoder("utf-8",{fatal:!0}).decode(t);return n.length>Vu?void 0:n}catch{return}}const Jr=2e4,Vb=3e3,Ub=5e3,zb=250,Zs=500,Uu=5,Qr=60,zu=22,qu=60,br=`// Write any sorting algorithm you like.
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
`;function $n(e){return String(e)}function En(e){const t=Dg(e);return t===null?void 0:t}function is(e){if(e.trim()==="")return;const t=Number(e);return Number.isInteger(t)?t:void 0}function $o(e){const t=[];for(const n of e.split(",")){const s=is(n);if(s===void 0)return;t.push(s)}return t}const Ia={algo:"bubble",size:45,speed:60};function qb(e){return{algo:{ref:e.algoKey,encode:t=>t===Ia.algo?null:t,decode:t=>zt(Gn,t)},size:{ref:e.size,encode:t=>t===Ia.size?null:String(t),decode:t=>Xe(t,10,100),debounceMs:250},speed:{ref:e.speed,encode:t=>t===Ia.speed?null:String(t),decode:t=>Xe(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:$n,decode:En}}}const vo={algo:"binary",size:20,speed:60,target:0};function Kb(e){return{algo:{ref:e.algoKey,encode:t=>t===vo.algo?null:t,decode:t=>zt(ia,t)},size:{ref:e.size,encode:t=>t===vo.size?null:String(t),decode:t=>Xe(t,10,50),debounceMs:250},speed:{ref:e.speed,encode:t=>t===vo.speed?null:String(t),decode:t=>Xe(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:$n,decode:En},target:{ref:e.target,encode:t=>t===vo.target?null:String(t),decode:t=>Xe(t,0,99)}}}const Wb=200,vr={values:[50,30,70,20,40,60,80],speed:60},yr={values:[4,9,12,27,15,31,18],speed:60};function Ku(e,t){return{ref:e,encode:n=>n.join()===t.join()?null:n.join(","),decode:n=>{if(n.trim()==="")return[];const s=$o(n);return s&&s.length<=Wb?s:void 0}}}function Wu(e,t){return{ref:e,encode:n=>n===t?null:String(n),decode:n=>Xe(n,1,100),debounceMs:250}}function Gb(e){return{vals:Ku(e.values,vr.values),speed:Wu(e.speed,vr.speed)}}function Yb(e){return{vals:Ku(e.values,yr.values),mode:{ref:e.isMinHeap,encode:t=>t?null:"max",decode:t=>t==="max"?!1:t==="min"?!0:void 0},speed:Wu(e.speed,yr.speed)}}function Xb(e,t){const n="bfs",o={row:Math.floor(t.rows/2),col:0},a={row:Math.floor(t.rows/2),col:t.cols-1},r=(i,l)=>i.row===l.row&&i.col===l.col;return{algo:{ref:e.algoKey,encode:i=>i===n?null:i,decode:i=>zt(la,i)},speed:{ref:e.speed,encode:i=>i===60?null:String(i),decode:i=>Xe(i,1,100),debounceMs:250},seed:{ref:e.seed,encode:$n,decode:En},start:{ref:e.start,encode:i=>r(i,o)?null:il(i),decode:i=>ll(i,t.rows,t.cols)},end:{ref:e.end,encode:i=>r(i,a)?null:il(i),decode:i=>ll(i,t.rows,t.cols)}}}function vl(e){return $({get:()=>({row:e.row,col:e.col}),set:t=>{e.row=t.row,e.col=t.col}})}const yl={algo:"bfs",speed:60};function Jb(e){return{algo:{ref:e.algoKey,encode:t=>t===yl.algo?null:t,decode:t=>zt(ca,t)},speed:{ref:e.speed,encode:t=>t===yl.speed?null:String(t),decode:t=>Xe(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:$n,decode:En},start:{ref:e.startId,encode:t=>t===null?null:String(t),decode:t=>Xe(t,0,9999)}}}const wl={size:zu,speed:qu};function Qb(e){return{src:{ref:e.source,encode:t=>t===br?null:Bb(t),decode:Hb,debounceMs:400},size:{ref:e.size,encode:t=>t===wl.size?null:String(t),decode:t=>Xe(t,Uu,Qr),debounceMs:250},speed:{ref:e.speed,encode:t=>t===wl.speed?null:String(t),decode:t=>Xe(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:$n,decode:En}}}const xl={scenario:yu,speed:60};function Zb(e,t){return{scenario:{ref:e.scenarioKey,encode:n=>n===xl.scenario?null:n,decode:n=>zt(Qs,n)},speed:{ref:e.speed,encode:n=>n===xl.speed?null:String(n),decode:n=>Xe(n,1,100),debounceMs:250},seed:{ref:e.seed,encode:$n,decode:En},sched:{ref:$({get:()=>e.schedule.value.join(""),set:n=>{e.schedule.value=[...n].map(Number)}}),encode:n=>n===""?null:n,decode:n=>{if(/^[0-9]+$/.test(n))return gr(t(),[...n].map(Number))?n:void 0}}}}const kl={algo:"fib",speed:60};function ev(e,t){switch(e){case"scalar":{const n=is(t);return n===void 0?void 0:{kind:"scalar",n}}case"coins":{const n=t.split(":");if(n.length!==2)return;const s=$o(n[0]),o=is(n[1]);return s===void 0||o===void 0?void 0:{kind:"coins",coins:s,amount:o}}case"sequence":{const n=$o(t);return n===void 0?void 0:{kind:"sequence",values:n}}case"items":{const n=t.split(":");if(n.length!==2)return;const s=is(n[1]);if(s===void 0)return;const o=[];for(const a of n[0].split(",")){const r=a.split("/");if(r.length!==2)return;const i=is(r[0]),l=is(r[1]);if(i===void 0||l===void 0)return;o.push({weight:i,value:l})}return{kind:"items",items:o,capacity:s}}case"strings2":{const n=t.split(":");return n.length!==2?void 0:{kind:"strings2",a:n[0],b:n[1]}}case"chain":{const n=$o(t);return n===void 0?void 0:{kind:"chain",dims:n}}}}function tv(e,t){const n=e.indexOf(":"),s=n===-1?e:e.slice(0,n),o=n===-1?"":e.slice(n+1);if(s!==t.kind)return;const a=ev(t.kind,o);if(a!==void 0)return Po(t,a)===null?a:void 0}function nv(e){return{algo:{ref:e.algoKey,encode:t=>t===kl.algo?null:t,decode:t=>zt(Zt,t)},speed:{ref:e.speed,encode:t=>t===kl.speed?null:String(t),decode:t=>Xe(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:$n,decode:En},in:{ref:e.input,encode:t=>{const n=Us(t),s=Us(Zt[e.algoKey.value].defaults);return n===s?null:n},decode:t=>tv(t,Zt[e.algoKey.value])}}}const Ra={algo:"kruskal",n:8,speed:60};function Sl(e){const t=n=>n>=0&&n<e;return{encodeOp:n=>n.kind==="union"?`u${n.a}.${n.b??n.a}`:`f${n.a}`,decodeOp:n=>{const s=/^([uf])(\d+)(?:\.(\d+))?$/.exec(n);if(s===null)return;const o=Number(s[2]);if(!t(o))return;if(s[1]==="f")return s[3]===void 0?{kind:"find",a:o}:void 0;if(s[3]===void 0)return;const a=Number(s[3]);return t(a)?{kind:"union",a:o,b:a}:void 0}}}function sv(e){return{algo:{ref:e.algoKey,encode:t=>t===Ra.algo?null:t,decode:t=>zt(ua,t)},n:{ref:e.nodeCount,encode:t=>t===Ra.n?null:String(t),decode:t=>Xe(t,Iu,Ru),debounceMs:250},speed:{ref:e.speed,encode:t=>t===Ra.speed?null:String(t),decode:t=>Xe(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:$n,decode:En},start:{ref:e.startId,encode:t=>t===null?null:String(t),decode:t=>Xe(t,0,9999)},ops:{ref:e.opScript,encode:t=>{const n=Sl(e.nodeCount.value),s=Bo(t,n),o=mr(e.nodeCount.value,e.seed.value);return s===Bo(o,n)?null:s},decode:t=>Tu(t,Sl(e.nodeCount.value))}}}const Os={strategy:vu,fn:fu,capacity:8,threshold:.75,speed:60},ov=25,av=150,Da=e=>Math.round(e*100),rv={insert:"i",search:"s",delete:"d"},iv={i:"insert",s:"search",d:"delete"},lv=/^([isd])([A-Za-z0-9]{1,12})$/,La={encodeOp:e=>`${rv[e.kind]}${e.key}`,decodeOp:e=>{const t=lv.exec(e);if(t!==null)return{kind:iv[t[1]],key:t[2]}}};function cv(e){return{strategy:{ref:e.strategyKey,encode:t=>t===Os.strategy?null:t,decode:t=>zt(pa,t)},fn:{ref:e.hashFnKey,encode:t=>t===Os.fn?null:t,decode:t=>zt(Xn,t)},cap:{ref:e.capacity,encode:t=>t===Os.capacity?null:String(t),decode:t=>Xe(t,4,64),debounceMs:250},thr:{ref:e.threshold,encode:t=>Da(t)===Da(Os.threshold)?null:String(Da(t)),decode:t=>{const n=Xe(t,ov,av);return n===void 0?void 0:n/100},debounceMs:250},speed:{ref:e.speed,encode:t=>t===Os.speed?null:String(t),decode:t=>Xe(t,1,100),debounceMs:250},seed:{ref:e.seed,encode:$n,decode:En},ops:{ref:e.script,encode:t=>{const n=Bo(t,La),s=Bu(e.seed.value);return n===Bo(s,La)?null:n},decode:t=>Tu(t,La)}}}function wr(e={}){const{syncUrl:t=!0,audio:n=!0}=e,s=ao(),o=L(45),a=L(60),r=L("bubble"),i=L(Ve()),l=L([]),c=Ne({comparing:[],swapping:[],sorted:[]}),u=Ne({comparisons:0,swaps:0}),d=L([]),p=$(()=>Gn[r.value]),h=L(1);function v(I){const P=it(i.value);return Array.from({length:I},()=>P.int(1,99))}function b(){c.comparing=[],c.swapping=[],c.sorted=[]}function y(){u.comparisons=0,u.swaps=0}const g=Sn({speed:a,createGenerator:()=>(l.value=[...d.value],b(),y(),p.value.generator([...d.value])),applyStep:I=>{l.value=I.array,c.comparing=I.comparing,c.swapping=I.swapping,c.sorted=I.sorted,u.comparisons=I.comparisons,u.swaps=I.swaps},clearStep:()=>{l.value=[...d.value],b(),y()},onAdvance:n?I=>{var P;return s.play(((P=fo[r.value])==null?void 0:P.call(fo,I))??tn)}:void 0});function x(){d.value=v(o.value),h.value=Math.max(...d.value,1),g.reset()}function S(I){I.length!==0&&(d.value=[...I],o.value=I.length,h.value=Math.max(...I,1),g.reset())}const E=$(()=>{var I;return((I=g.current.value)==null?void 0:I.line)??null}),O=$(()=>Eu[r.value]),N=$(()=>{var P;const I=(P=g.current.value)==null?void 0:P.line;return I===void 0?[]:Ig(r.value).get(I)??[]}),U=$(()=>r.value in fo);function F(){i.value=Ve(),x()}return t&&It(qb({algoKey:r,size:o,speed:a,seed:i})),x(),{size:o,speed:a,algoKey:r,seed:i,array:l,baseArray:d,highlights:c,stats:u,maxValue:h,currentAlgo:p,status:g.status,isRunning:g.isRunning,isPaused:g.isPaused,isDone:g.isDone,canEdit:g.canEdit,delayMs:g.delayMs,elapsedMs:g.elapsedMs,stepCount:g.stepCount,cursor:g.cursor,bufferedCount:g.bufferedCount,fullyBuffered:g.fullyBuffered,current:g.current,activeLine:E,sourceCode:O,activeSourceLines:N,hasSoundCues:U,canStepBack:g.canStepBack,canStepForward:g.canStepForward,generate:x,randomizeSeed:F,setArray:S,run:g.run,pause:g.pause,reset:g.reset,stepForward:g.stepForward,stepBack:g.stepBack,seek:g.seek,skipToEnd:g.skipToEnd}}const uv={class:"av-card p-4 sm:p-5"},dv={key:0,class:"mb-3 flex items-center justify-between"},pv={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},hv={key:1,class:"mb-3 text-xs font-semibold uppercase tracking-wider text-ink-faint"},xe=Z({__name:"AvPanel",props:{title:{}},setup(e){return(t,n)=>(w(),_("div",uv,[t.$slots.header?(w(),_("div",dv,[m("h2",pv,j(e.title),1),pn(t.$slots,"header")])):e.title?(w(),_("h2",hv,j(e.title),1)):se("",!0),pn(t.$slots,"default")]))}}),fv={class:"flex flex-wrap items-center gap-3 text-xs text-ink-muted"},Pn=Z({__name:"AvLegend",props:{items:{}},setup(e){return(t,n)=>(w(),_("div",fv,[(w(!0),_(ee,null,ce(e.items,s=>(w(),_("span",{key:s.label,class:"flex items-center gap-1.5"},[m("i",{class:ue(["h-3 w-3 rounded-mark",f(Ze)[s.tone]])},null,2),D(j(s.label),1)]))),128))]))}}),mv={key:0,class:"mt-1 select-none px-3","aria-hidden":"true"},gv={class:"flex items-start gap-[2px] sm:gap-1"},bv={key:0,class:"nums mt-0.5 font-mono text-[9px] leading-none text-ink-faint"},vv=Z({__name:"AvRulerRail",props:{length:{},step:{default:5},minLength:{default:12}},setup(e){const t=e,n=$(()=>t.length>=t.minLength),s=$(()=>{const a=Math.ceil(t.length/12);return Math.max(t.step,Math.ceil(a/t.step)*t.step)}),o=$(()=>Array.from({length:t.length},(a,r)=>({index:r,major:r%s.value===0})));return(a,r)=>n.value?(w(),_("div",mv,[m("div",gv,[(w(!0),_(ee,null,ce(o.value,i=>(w(),_("div",{key:i.index,class:"flex flex-1 flex-col items-center"},[m("span",{class:ue(["w-px bg-line-strong",i.major?"h-1.5 opacity-100":"h-1 opacity-40"])},null,2),i.major?(w(),_("span",bv,j(i.index),1)):se("",!0)]))),128))])])):se("",!0)}});function yv(e,t){return e.swapping.has(t)?"active":e.comparing.has(t)?"probe":e.sorted.has(t)?"settled":"idle"}function Zr(e,t){return`${e/t*98+2}%`}const wv={class:"flex min-h-0 flex-1 items-end gap-[2px] rounded-xl bg-surface-alt p-3 sm:gap-1"},xv=["data-tone"],kv={key:0,"data-testid":"sort-skin-item-label",class:"nums mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},Sv=Z({__name:"BarsSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(e){const t=e;return(n,s)=>(w(),_("div",wv,[(w(!0),_(ee,null,ce(e.items,o=>(w(),_("div",{key:o.key,"data-testid":"sort-skin-item","data-tone":o.tone,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[e.showLabels?(w(),_("span",kv,j(o.value),1)):se("",!0),m("div",{class:ue(["w-full rounded-t-mark transition-[height,background-color] duration-150 ease-out",f(Ze)[o.tone]]),style:At({height:f(Zr)(o.value,t.maxValue)})},null,6)],8,xv))),128))]))}}),$v={class:"flex min-h-0 flex-1 flex-col rounded-xl bg-surface-alt p-3"},Ev={class:"flex flex-1 items-end gap-[2px] sm:gap-1"},_v=["data-tone"],Cv={key:0,"data-testid":"sort-skin-item-label",class:"nums mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},Av=Z({__name:"SpinesSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(e){const t=e;return(n,s)=>(w(),_("div",$v,[m("div",Ev,[(w(!0),_(ee,null,ce(e.items,o=>(w(),_("div",{key:o.key,"data-testid":"sort-skin-item","data-tone":o.tone,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[e.showLabels?(w(),_("span",Cv,j(o.value),1)):se("",!0),m("div",{class:ue(["relative w-full rounded-t-mark transition-[height,background-color] duration-150 ease-out",f(Ze)[o.tone]]),style:At({height:f(Zr)(o.value,t.maxValue)})},[...s[0]||(s[0]=[m("div",{class:"absolute inset-x-0 top-1/3 border-t border-line-strong"},null,-1)])],6)],8,_v))),128))]),s[1]||(s[1]=m("div",{class:"border-t-2 border-line-strong"},null,-1))]))}}),Tv={class:"flex min-h-0 flex-1 items-end gap-[2px] rounded-xl bg-surface-alt p-3 sm:gap-1"},Ov=["data-tone"],Mv={key:0,"data-testid":"sort-skin-item-label",class:"nums mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},jv=Z({__name:"PeopleSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(e){const t=e;return(n,s)=>(w(),_("div",Tv,[(w(!0),_(ee,null,ce(e.items,o=>(w(),_("div",{key:o.key,"data-testid":"sort-skin-item","data-tone":o.tone,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[e.showLabels?(w(),_("span",Mv,j(o.value),1)):se("",!0),m("div",{class:"flex w-full flex-col items-center transition-[height] duration-150 ease-out",style:At({height:f(Zr)(o.value,t.maxValue)})},[m("div",{class:ue(["aspect-square w-[55%] flex-none rounded-full transition-colors duration-150 ease-out",f(Ze)[o.tone]])},null,2),m("div",{class:ue(["w-full min-h-0 flex-1 rounded-t-mark transition-colors duration-150 ease-out",f(Ze)[o.tone]])},null,2)],4)],8,Ov))),128))]))}}),Iv={class:"flex min-h-0 flex-1 overflow-y-auto flex-col gap-px rounded-xl bg-surface-alt p-3"},Rv=["data-tone"],Dv={class:"nums w-6 shrink-0 text-right text-[10px] text-ink-faint"},Lv={class:"relative h-4 min-h-0 flex-1 rounded-mark border-b border-line"},Nv=Z({__name:"CarsSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(e){const t=e;function n(s,o){return`${s/Math.max(o,1)*92+4}%`}return(s,o)=>(w(),_("div",Iv,[(w(!0),_(ee,null,ce(e.items,a=>(w(),_("div",{key:a.key,"data-testid":"sort-skin-item","data-tone":a.tone,class:"relative flex min-h-3 flex-1 items-center gap-2"},[m("span",Dv,j(a.index),1),m("div",Lv,[m("div",{class:ue(["absolute top-1/2 h-3 w-5 -translate-y-1/2 rounded-full transition-[left] duration-150 ease-out",f(Ze)[a.tone]]),style:At({left:n(a.value,t.maxValue)})},null,6),e.showLabels?(w(),_("span",{key:0,class:"nums absolute top-1/2 -translate-x-1/2 -translate-y-full text-[9px] text-ink-faint",style:At({left:n(a.value,t.maxValue)})},j(a.value),5)):se("",!0)])],8,Rv))),128))]))}}),Pv={class:"flex min-h-0 flex-1 overflow-y-auto flex-wrap items-center gap-2 rounded-xl bg-surface-alt p-3"},Fv=["data-tone"],Bv=Z({__name:"CardsSkin",props:{items:{},maxValue:{},showLabels:{type:Boolean}},setup(e){const t=e,n=$(()=>{const s=t.items.length;return s<=20?{card:"h-20 w-14",text:"text-2xl"}:s<=50?{card:"h-16 w-11",text:"text-lg"}:{card:"h-12 w-8",text:"text-sm"}});return(s,o)=>(w(),_("div",Pv,[(w(!0),_(ee,null,ce(e.items,a=>(w(),_("div",{key:a.key,"data-testid":"sort-skin-item","data-tone":a.tone,class:ue(["flex shrink-0 items-center justify-center rounded-lg border-2 shadow-sm",[n.value.card,f(Ye)[a.tone],f(wt)[a.tone]]])},[m("span",{class:ue(["nums font-bold",[n.value.text,f(In)[a.tone]]])},j(a.value),3)],10,Fv))),128))]))}}),ms={bars:{name:"Bars",description:"The classic bar chart — value is height.",component:Sv,encoding:"magnitude"},spines:{name:"Book spines",description:"A shelf of books — taller spine, bigger value.",component:Av,encoding:"magnitude"},people:{name:"People",description:"People lining up by height — taller person, bigger value.",component:jv,encoding:"magnitude"},cars:{name:"Race cars",description:"One lane per element — further along the track, bigger value.",component:Nv,encoding:"position",maxComfortableN:40,showsRail:!1},cards:{name:"Cards",description:"A hand of cards — the printed number is the value, not the size.",component:Bv,encoding:"glyph",maxComfortableN:30,showsRail:!1}},Ho="bars",Hv={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},Vv={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},Uv=["aria-label"],zs=Z({__name:"SortStage",props:{array:{},comparing:{default:()=>[]},swapping:{default:()=>[]},sorted:{default:()=>[]},maxValue:{default:1},title:{default:"Visualization"},showLegend:{type:Boolean,default:!0},skin:{default:Ho},compact:{type:Boolean,default:!1}},setup(e){const t=e,n=$(()=>ms[t.skin]??ms[Ho]),s=$(()=>t.array.length<=25),o=$(()=>{const i={comparing:new Set(t.comparing),swapping:new Set(t.swapping),sorted:new Set(t.sorted)};return t.array.map((l,c)=>({index:c,value:l,key:c,tone:yv(i,c)}))}),a=kn([{tone:"idle",label:"Unsorted"},{tone:"probe",label:"Comparing"},{tone:"active",label:"Swapping"},{tone:"settled",label:"Sorted"}]),r=$(()=>t.swapping.length>0?`Swapping values at positions ${t.swapping.join(", ")}`:t.comparing.length>0?`Comparing values at positions ${t.comparing.join(", ")}`:t.array.length>0&&t.sorted.length===t.array.length?`${n.value.name} view: array fully sorted`:`${n.value.name} view: ${t.array.length} elements, ${t.sorted.length} sorted so far`);return(i,l)=>(w(),Y(xe,null,{default:T(()=>[m("div",Hv,[m("h2",Vv,j(e.title),1),e.showLegend?(w(),Y(Pn,{key:0,items:f(a)},null,8,["items"])):se("",!0)]),m("div",{role:"img","aria-label":r.value,class:ue(["av-stage flex flex-col",e.compact?"av-stage-compact":""])},[(w(),Y(bc(n.value.component),{items:o.value,"max-value":e.maxValue,"show-labels":s.value},null,8,["items","max-value","show-labels"]))],10,Uv),n.value.showsRail!==!1?(w(),Y(vv,{key:0,length:e.array.length},null,8,["length"])):se("",!0)]),_:1}))}}),zv={class:"mt-2 flex flex-wrap items-baseline justify-between gap-2 text-xs text-ink-faint"},qv={class:"nums font-mono"},Kv=1800,Wv=Z({__name:"HeroRun",setup(e){const t=["quick","merge","heap","shell"],n=wr({syncUrl:!1,audio:!1});n.size.value=28,n.speed.value=70,n.algoKey.value=t[0],n.randomizeSeed();const s=$(()=>({path:"/sorting",query:{algo:n.algoKey.value,size:String(n.size.value),seed:String(n.seed.value)}}));let o=null,a=0;function r(){o=setTimeout(()=>{n.isDone.value&&(a=(a+1)%t.length,n.algoKey.value=t[a],n.randomizeSeed(),n.run()),r()},Kv)}return ws(()=>{var l;if(((l=globalThis.matchMedia)==null?void 0:l.call(globalThis,"(prefers-reduced-motion: reduce)").matches)??!1){n.skipToEnd(),n.seek(Math.floor(n.bufferedCount.value/2));return}n.run(),r()}),ta(()=>{o!==null&&clearTimeout(o)}),(i,l)=>(w(),_("div",null,[A(zs,{compact:"",title:f(Gn)[f(n).algoKey.value].name,"show-legend":!1,array:f(n).array.value,comparing:f(n).highlights.comparing,swapping:f(n).highlights.swapping,sorted:f(n).highlights.sorted,"max-value":f(n).maxValue.value},null,8,["title","array","comparing","swapping","sorted","max-value"]),m("p",zv,[m("span",qv,j(f(n).stats.comparisons)+" comparisons, "+j(f(n).stats.swaps)+" swaps",1),A(f(jn),{to:s.value,class:"font-semibold text-accent hover:underline"},{default:T(()=>[...l[0]||(l[0]=[D("Open this run →",-1)])]),_:1},8,["to"])])]))}}),Gv={class:"space-y-10 sm:space-y-12"},Yv={class:"grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12"},Xv={class:"mt-6 flex flex-wrap gap-3"},Jv={class:"mt-8 flex flex-wrap gap-x-8 gap-y-3"},Qv={class:"text-2xs uppercase text-ink-faint"},Zv={class:"nums font-mono text-xl font-semibold text-ink"},ey={class:"mb-3 font-display text-xl font-bold text-ink"},ty={class:"grid gap-3 sm:grid-cols-2 lg:grid-cols-3"},ny={class:"min-w-0"},sy={class:"flex items-baseline gap-2"},oy={class:"font-display text-lg font-bold text-ink"},ay={key:0,class:"nums text-xs text-ink-faint"},ry={class:"mt-1 block text-sm text-ink-muted"},iy=Z({__name:"LandingView",setup(e){const t=$(()=>{var r;const a=new Map;for(const i of Rn){const l=((r=i.meta)==null?void 0:r.group)??"More";a.set(l,[...a.get(l)??[],i])}return[...a].map(([i,l])=>({name:i,routes:l}))}),{lastVisited:n}=xu(),s=$(()=>n.value?Rn.find(a=>a.name===n.value):void 0),o=$(()=>[{label:"Categories",value:Rn.length},{label:"Algorithms",value:Rn.reduce((a,r)=>{var i;return a+(((i=r.meta)==null?void 0:i.count)??0)},0)},{label:"Themes",value:Gr.length}]);return(a,r)=>(w(),_("div",Gv,[m("section",Yv,[m("div",null,[r[2]||(r[2]=m("h1",{class:"font-display text-d-1 font-extrabold text-ink [text-wrap:balance] sm:text-d-2"}," See how algorithms actually run. ",-1)),r[3]||(r[3]=m("p",{class:"mt-4 max-w-xl text-base text-ink-muted"}," Play, pause and step backwards through every comparison, swap and visit. What you see is the real algorithm working on real data, and you can change the data. ",-1)),m("div",Xv,[A(f(jn),{to:"/sorting",class:"rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"},{default:T(()=>[...r[0]||(r[0]=[D("Start with sorting",-1)])]),_:1}),s.value&&s.value.name!=="sorting"?(w(),Y(f(jn),{key:0,to:s.value.path,class:"rounded-xl border border-line-strong px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"},{default:T(()=>{var i;return[D("Continue with "+j((i=s.value.meta)==null?void 0:i.label),1)]}),_:1},8,["to"])):(w(),Y(f(jn),{key:1,to:"/sandbox",class:"rounded-xl border border-line-strong px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"},{default:T(()=>[...r[1]||(r[1]=[D("Write your own",-1)])]),_:1}))]),m("dl",Jv,[(w(!0),_(ee,null,ce(o.value,i=>(w(),_("div",{key:i.label},[m("dt",Qv,j(i.label),1),m("dd",Zv,j(i.value),1)]))),128))])]),A(Wv)]),(w(!0),_(ee,null,ce(t.value,i=>(w(),_("section",{key:i.name},[m("h2",ey,j(i.name),1),m("ul",ty,[(w(!0),_(ee,null,ce(i.routes,l=>(w(),_("li",{key:l.path},[A(f(jn),{to:l.path,class:"flex h-full items-start justify-between gap-4 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent/50 hover:bg-surface-alt"},{default:T(()=>{var c,u,d;return[m("span",ny,[m("span",sy,[m("span",oy,j((c=l.meta)==null?void 0:c.label),1),(u=l.meta)!=null&&u.count?(w(),_("span",ay,j(l.meta.count),1)):se("",!0)]),m("span",ry,j((d=l.meta)==null?void 0:d.pitch),1)]),A(wg,{name:String(l.name),class:"mt-1 shrink-0"},null,8,["name"])]}),_:2},1032,["to"])]))),128))])]))),128))]))}});function ly(e,t,n){const s=()=>n.value?[e,t]:[e],o=c=>()=>s().forEach(c),a=c=>$(()=>s().some(c)),r=c=>$(()=>Math.max(...s().map(c))),i=a(c=>c.isRunning.value),l=$(()=>!i.value&&s().some(c=>c.isPaused.value));return{status:$(()=>i.value?"running":l.value?"paused":s().every(c=>c.status.value==="done")?"done":"idle"),isRunning:i,isPaused:l,cursor:r(c=>c.cursor.value),bufferedCount:r(c=>c.bufferedCount.value),canStepBack:a(c=>c.canStepBack.value),canStepForward:a(c=>c.canStepForward.value),run:()=>{const c=l.value;s().forEach(u=>{(!c||u.status.value!=="done")&&u.run()})},pause:o(c=>c.pause()),reset:o(c=>c.reset()),stepForward:o(c=>c.stepForward()),stepBack:()=>{const c=Math.max(...s().map(u=>u.cursor.value))-1;s().forEach(u=>u.seek(c))},seek:c=>s().forEach(u=>u.seek(c)),skipToEnd:o(c=>c.skipToEnd())}}const cy={bubble:["for i = 0 to n - 2","  for j = 0 to n - 2 - i","    if a[j] > a[j + 1]","      swap a[j] and a[j + 1]","  a[n - 1 - i] is now in its final position","  if nothing was swapped: stop early","done — array is sorted"],selection:["for i = 0 to n - 1","  min = i","  for j = i + 1 to n - 1","    if a[j] < a[min]: min = j","  if min != i","    swap a[i] and a[min]","  a[i] is now in its final position","done — array is sorted"],insertion:["for i = 1 to n - 1","  j = i","  while j > 0 and a[j - 1] > a[j]","    swap a[j - 1] and a[j]","    j = j - 1","done — array is sorted"],merge:["mergesort(lo, hi):","  if hi - lo <= 1: return","  mid = (lo + hi) / 2","  mergesort(lo, mid); mergesort(mid, hi)","  while both halves still have items","    compare a[i] and a[j]; move the smaller into buffer","  append whatever remains of either half","  copy the buffer back into a[lo..hi)","done — array is sorted"],quick:["quicksort(lo, hi):","  if lo >= hi: return","  pivot = a[hi]; i = lo","  for j = lo to hi - 1","    if a[j] < pivot","      swap a[i] and a[j]; i = i + 1","  swap a[i] and a[hi]   // pivot into its final position","  quicksort(lo, i - 1); quicksort(i + 1, hi)","done — array is sorted"],heap:["siftDown(root, hi):","  while root still has a child at or before hi","    child = the larger child of root","    if a[root] >= a[child]: stop","    swap a[root] and a[child]; root = child","build the max-heap: for i = n/2 - 1 down to 0","  siftDown(i, n - 1)","for end = n - 1 down to 1","  swap a[0] and a[end]   // the max lands in its final slot","  siftDown(0, end - 1)","done — array is sorted"],shell:["for gap = n/2; gap > 0; gap = gap/2","  for i = gap to n - 1","    j = i","    while j >= gap and a[j - gap] > a[j]","      swap a[j - gap] and a[j]","      j = j - gap","done — array is sorted"],comb:["gap = n; swapped = true","while gap > 1 or swapped","  gap = max(1, floor(gap / 1.3))","  swapped = false","  for i = 0 while i + gap < n","    if a[i] > a[i + gap]","      swap a[i] and a[i + gap]; swapped = true","done — array is sorted"],counting:["count = zeros, sized max(a) + 1","for i = 0 to n - 1","  count[a[i]] = count[a[i]] + 1","for v = 1 to max","  count[v] = count[v] + count[v - 1]   // where each value ends","for i = n - 1 down to 0   // backwards keeps equal values in order","  d = count[a[i]] - 1; count[a[i]] = d","  output[d] = a[i]","done — array is sorted"],radix:["for exp = 1, 10, 100, ... while max / exp > 0","  digit(v) = (v / exp) mod 10","  count = ten zeros","  for i = 0 to n - 1","    count[digit(a[i])] = count[digit(a[i])] + 1","  for d = 1 to 9","    count[d] = count[d] + count[d - 1]   // where each digit ends","  for i = n - 1 down to 0   // backwards keeps the pass stable","    k = count[digit(a[i])] - 1; count[digit(a[i])] = k","    output[k] = a[i]","  a = output   // now ordered by every digit up to exp","done — array is sorted"]},uy={class:"contents lg:col-start-2 lg:row-start-1 lg:flex lg:min-w-0 lg:flex-col lg:gap-4"},dy={class:"order-1 min-w-0"},py={key:0,class:"sticky bottom-2 top-2 z-20 order-2 min-w-0 lg:static lg:z-auto"},hy={key:1,class:"order-3 min-w-0"},fy={key:2,class:"order-5 flex min-w-0 flex-col gap-4"},my={class:"order-4 flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-1"},qt=Z({__name:"AvWorkbench",props:{wideSetup:{type:Boolean,default:!1}},setup(e){return(t,n)=>(w(),_("div",{class:ue(["flex flex-col gap-4 lg:grid lg:items-start",e.wideSetup?"lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)]":"lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]"])},[m("div",uy,[m("div",dy,[pn(t.$slots,"stage")]),t.$slots.transport?(w(),_("div",py,[pn(t.$slots,"transport")])):se("",!0),t.$slots.readout?(w(),_("div",hy,[pn(t.$slots,"readout")])):se("",!0),t.$slots.details?(w(),_("div",fy,[pn(t.$slots,"details")])):se("",!0)]),m("div",my,[pn(t.$slots,"setup")])],2))}}),gy=["disabled","aria-pressed"],by="flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none",vy="rounded-xl bg-surface-alt px-3 py-2 text-xs font-semibold text-ink-muted transition-all hover:bg-surface-raised hover:text-ink disabled:cursor-not-allowed disabled:opacity-50",yy="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-alt text-ink transition-all hover:bg-surface-raised active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40",be=Z({__name:"AvButton",props:{variant:{default:"neutral"},active:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1}},setup(e){const t=e,n={primary:"bg-ok text-ink-inverse shadow-md shadow-ok/30 hover:bg-ok/90",warning:"bg-warn text-ink-inverse shadow-md shadow-warn/30 hover:bg-warn/90",danger:"bg-danger text-ink-inverse shadow-md shadow-danger/30 hover:bg-danger/90",neutral:"bg-surface-alt text-ink hover:bg-surface-raised"},s={primary:"hover:shadow-lg",warning:"hover:shadow-lg",danger:"hover:shadow-lg",neutral:""},o={selector:{base:"rounded-xl px-3 py-2 text-sm font-medium transition-all disabled:cursor-not-allowed",on:"bg-accent text-accent-ink shadow-md shadow-accent/30",off:"bg-surface-alt text-ink-muted hover:bg-surface-raised hover:text-ink disabled:opacity-50"},toggle:{base:"rounded-lg px-3 py-1.5 text-xs font-semibold transition-all disabled:cursor-not-allowed",on:"bg-accent text-accent-ink shadow-sm",off:"text-ink-muted hover:bg-surface-raised hover:text-ink"}},a=$(()=>t.variant==="selector"||t.variant==="toggle"),r=$(()=>{const l=t.variant;if(l==="selector"||l==="toggle"){const c=o[l];return[c.base,t.active?c.on:c.off]}return l==="quiet"?vy:l==="icon"?yy:[by,n[l],s[l]]}),i=$(()=>a.value?t.active:void 0);return(l,c)=>(w(),_("button",{type:"button",class:ue(r.value),disabled:e.disabled,"aria-pressed":i.value},[pn(l.$slots,"default")],10,gy))}}),wy={key:0,class:"mt-4 rounded-xl bg-surface-alt p-4"},xy={class:"text-sm leading-relaxed text-ink-muted"},ky={class:"mt-3 flex flex-wrap gap-2"},Sy={class:"uppercase tracking-wide text-[10px] text-ink-faint"},$y={class:"font-mono font-semibold text-accent"},Dn=Z({__name:"AvAlgorithmSelector",props:bn({algorithms:{},title:{default:"Algorithm"},disabled:{type:Boolean,default:!1},columns:{default:2}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(e){const t=e,n=es(e,"modelValue"),s=$(()=>Object.keys(t.algorithms)),o=$(()=>t.algorithms[n.value]),a=$(()=>o.value?Object.entries(o.value.complexity):[]),r={2:"grid grid-cols-2 gap-2",3:"grid grid-cols-2 gap-2 sm:grid-cols-3",4:"grid grid-cols-2 gap-2 sm:grid-cols-4"},i=$(()=>r[t.columns]);function l(c){t.disabled||(n.value=c)}return(c,u)=>(w(),Y(xe,{title:e.title},{default:T(()=>[m("div",{class:ue(i.value)},[(w(!0),_(ee,null,ce(s.value,d=>(w(),Y(be,{key:d,variant:"selector",active:d===n.value,disabled:e.disabled,onClick:p=>l(d)},{default:T(()=>[D(j(e.algorithms[d].name),1)]),_:2},1032,["active","disabled","onClick"]))),128))],2),o.value?(w(),_("div",wy,[m("p",xy,j(o.value.description),1),m("div",ky,[(w(!0),_(ee,null,ce(a.value,([d,p])=>(w(),_("span",{key:d,class:"inline-flex items-center gap-1 rounded-lg bg-surface-raised px-2.5 py-1 text-xs font-medium text-ink-muted shadow-sm"},[m("span",Sy,j(d),1),m("span",$y,j(p),1)]))),128)),o.value.stable!==void 0?(w(),_("span",{key:0,class:ue(["inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium shadow-sm",o.value.stable?"bg-ok-soft text-ok-ink":"bg-warn-soft text-warn-ink"])},j(o.value.stable?"Stable":"Unstable"),3)):se("",!0)])])):se("",!0)]),_:1},8,["title"]))}}),Ey={viewBox:"0 0 24 24",class:"h-4 w-4 shrink-0","aria-hidden":"true"},_y=["d"],Cy=["d"],Dt=Z({__name:"AvIcon",props:{name:{}},setup(e){const t={play:"M8 5v14l11-7z",pause:"M6 4h4v16H6zM14 4h4v16h-4z",back:"M18 5v14l-9-7zM5 5h2v14H5z",forward:"M6 5v14l9-7zM17 5h2v14h-2z",end:"M4 5v14l7-7zM11 5v14l7-7zM18 5h2v14h-2z"},n={reset:"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.36 2.64L3 8M3 3v5h5",shuffle:"M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16",trash:"M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m2 0-1 14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 6"};return(s,o)=>(w(),_("svg",Ey,[t[e.name]?(w(),_("path",{key:0,d:t[e.name],fill:"currentColor"},null,8,_y)):(w(),_("path",{key:1,d:n[e.name],fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,8,Cy))]))}}),Ay={class:"block"},Ty={class:"mb-1.5 flex items-center justify-between text-sm"},Oy={class:"font-medium text-ink-muted"},My={class:"font-mono text-accent"},jy=["min","max","step","value","disabled","aria-valuetext"],xt=Z({__name:"AvSlider",props:bn({label:{},min:{},max:{},step:{default:1},suffix:{default:""},disabled:{type:Boolean,default:!1}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(e){const t=e,n=es(e,"modelValue"),s=$(()=>`${n.value}${t.suffix}`);function o(a){n.value=Number(a.target.value)}return(a,r)=>(w(),_("label",Ay,[m("div",Ty,[m("span",Oy,j(e.label),1),m("span",My,j(s.value),1)]),m("input",{type:"range",min:e.min,max:e.max,step:e.step,value:n.value,disabled:e.disabled,"aria-valuetext":s.value,class:"w-full",onInput:o},null,40,jy)]))}}),Iy={class:"mt-4 grid grid-cols-2 gap-2"},Ry={key:1,class:"mt-2 text-center text-xs text-ink-faint"},Dy=Z({__name:"ControlsPanel",props:{size:{},canEdit:{type:Boolean},compare:{type:Boolean,default:!1},sound:{type:Boolean,default:!1},volume:{default:.4},hasSoundCues:{type:Boolean,default:!0}},emits:["update:size","update:compare","update:sound","update:volume","generate"],setup(e,{emit:t}){const n=t;return(s,o)=>(w(),Y(xe,{title:"Options"},{default:T(()=>[A(xt,{label:"Array size","model-value":e.size,min:10,max:100,disabled:!e.canEdit,"onUpdate:modelValue":o[0]||(o[0]=a=>n("update:size",a))},null,8,["model-value","disabled"]),m("div",Iy,[A(be,{variant:"neutral",class:"col-span-2",disabled:!e.canEdit,onClick:o[1]||(o[1]=a=>n("generate"))},{default:T(()=>[A(Dt,{name:"shuffle"}),o[5]||(o[5]=D(" Shuffle ",-1))]),_:1},8,["disabled"]),A(be,{variant:"selector",active:e.compare,disabled:!e.canEdit,onClick:o[2]||(o[2]=a=>n("update:compare",!e.compare))},{default:T(()=>[...o[6]||(o[6]=[D(" Compare two ",-1)])]),_:1},8,["active","disabled"]),A(be,{variant:"selector",active:e.sound,onClick:o[3]||(o[3]=a=>n("update:sound",!e.sound))},{default:T(()=>[...o[7]||(o[7]=[D(" Sound ",-1)])]),_:1},8,["active"])]),e.sound?(w(),Y(xt,{key:0,label:"Volume",class:"mt-3","model-value":Math.round(e.volume*100),min:0,max:100,suffix:"%","onUpdate:modelValue":o[4]||(o[4]=a=>n("update:volume",a/100))},null,8,["model-value"])):se("",!0),e.sound&&!e.hasSoundCues?(w(),_("p",Ry," Sound cues aren't mapped for this algorithm yet. ")):se("",!0),o[8]||(o[8]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Size and algorithm lock while a sort is running. ",-1))]),_:1}))}}),Ly='input, textarea, select, [contenteditable="true"], [role="listbox"]',Ny='button, a, summary, [role="button"], [role="gridcell"]',$l='[role="gridcell"]';function Py(e){if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey)return null;const t=e.target instanceof Element?e.target:null;if(t!=null&&t.closest(Ly))return null;switch(e.key){case" ":return t!=null&&t.closest(Ny)?null:"toggle";case"ArrowLeft":return t!=null&&t.closest($l)?null:e.shiftKey?"reset":"stepBack";case"ArrowRight":return t!=null&&t.closest($l)?null:e.shiftKey?"skipToEnd":"stepForward";default:return null}}function Fy(e){function t(n){const s=Py(n);s!==null&&(n.preventDefault(),e[s]())}ws(()=>window.addEventListener("keydown",t)),ta(()=>window.removeEventListener("keydown",t))}const By={"aria-label":"Playback",class:"av-card p-3 shadow-lg sm:p-4 lg:shadow-none"},Hy={class:"flex flex-wrap items-center gap-x-5 gap-y-3"},Vy={class:"flex flex-1 items-center gap-2 sm:flex-none"},Uy={class:"grid w-full min-w-0 grid-cols-[2fr_1fr] gap-4 sm:w-auto sm:flex-1"},_n=Z({__name:"TransportBar",props:bn({player:{},blocked:{type:Boolean,default:!1},runLabel:{default:"Run"}},{speed:{required:!0},speedModifiers:{}}),emits:["update:speed"],setup(e){const t=e,n=es(e,"speed"),s=$(()=>t.player.isRunning.value),o=$(()=>Math.max(0,t.player.bufferedCount.value-1)),a=$(()=>t.player.bufferedCount.value>0),r=$(()=>s.value?"Pause":t.player.isPaused.value?"Resume":t.player.status.value==="done"?"Run again":t.runLabel);function i(){s.value?t.player.pause():t.blocked||t.player.run()}function l(){!t.blocked&&t.player.canStepForward.value&&t.player.stepForward()}function c(){t.player.canStepBack.value&&t.player.stepBack()}function u(){!t.blocked&&t.player.canStepForward.value&&t.player.skipToEnd()}function d(){t.player.reset()}return Fy({toggle:i,stepBack:c,stepForward:l,reset:d,skipToEnd:u}),(p,h)=>(w(),_("section",By,[m("div",Hy,[m("div",Vy,[A(be,{variant:"icon","aria-label":"Reset",title:"Reset (Shift + ←)",onClick:d},{default:T(()=>[A(Dt,{name:"reset"})]),_:1}),A(be,{variant:"icon","aria-label":"Step back",title:"Step back (←)",disabled:!e.player.canStepBack.value,onClick:c},{default:T(()=>[A(Dt,{name:"back"})]),_:1},8,["disabled"]),A(be,{variant:s.value?"warning":"primary",class:"h-11 flex-1 whitespace-nowrap sm:w-36 sm:flex-none",title:"Play or pause (Space)",disabled:e.blocked&&!s.value,onClick:i},{default:T(()=>[A(Dt,{name:s.value?"pause":"play"},null,8,["name"]),D(" "+j(r.value),1)]),_:1},8,["variant","disabled"]),A(be,{variant:"icon","aria-label":"Step forward",title:"Step forward (→)",disabled:e.blocked||!e.player.canStepForward.value,onClick:l},{default:T(()=>[A(Dt,{name:"forward"})]),_:1},8,["disabled"]),A(be,{variant:"icon","aria-label":"Skip to end",title:"Skip to end (Shift + →)",disabled:e.blocked||!e.player.canStepForward.value,onClick:u},{default:T(()=>[A(Dt,{name:"end"})]),_:1},8,["disabled"])]),m("div",Uy,[A(xt,{label:"Step",min:0,max:o.value,suffix:` / ${o.value}`,disabled:!a.value,"model-value":Math.max(0,e.player.cursor.value),"onUpdate:modelValue":h[0]||(h[0]=v=>e.player.seek(v))},null,8,["max","suffix","disabled","model-value"]),A(xt,{modelValue:n.value,"onUpdate:modelValue":h[1]||(h[1]=v=>n.value=v),label:"Speed",min:1,max:100,suffix:"%"},null,8,["modelValue"])])])]))}}),zy={class:"flex gap-1 rounded-xl bg-surface-alt p-1"},qy={key:0,class:"mb-2 font-mono text-[0.65rem] uppercase tracking-wider text-ink-faint"},Ky={key:1,class:"text-xs text-ink-faint"},Wy=["data-active"],Gy={class:"whitespace-pre font-mono"},fa=Z({__name:"CodePanel",props:{lines:{},source:{},sourceFile:{default:""},activeLine:{default:null},activeSourceLines:{default:()=>[]},title:{default:"Code"}},setup(e){const t=e,n=L("pseudo"),s=$(()=>t.source.split(`
`)),o=$(()=>n.value==="source"?s.value:t.lines);function a(u){return n.value==="source"?t.activeSourceLines.includes(u):u===t.activeLine}const r=/^\s*(\/\/|\/\*|\*)/;function i(u){return n.value==="source"&&r.test(u)}const l=$(()=>n.value==="source"?t.activeSourceLines[0]??null:t.activeLine),c=L(null);return Ae([l,n],async()=>{var d,p;if(l.value===null)return;await Zn();const u=(d=c.value)==null?void 0:d.querySelector('[data-active="true"]');(p=u==null?void 0:u.scrollIntoView)==null||p.call(u,{block:"nearest"})}),(u,d)=>(w(),Y(xe,{title:e.title,class:"max-h-96 overflow-y-auto"},{header:T(()=>[m("div",zy,[A(be,{variant:"toggle",active:n.value==="pseudo",onClick:d[0]||(d[0]=p=>n.value="pseudo")},{default:T(()=>[...d[2]||(d[2]=[D(" Pseudocode ",-1)])]),_:1},8,["active"]),A(be,{variant:"toggle",active:n.value==="source",onClick:d[1]||(d[1]=p=>n.value="source")},{default:T(()=>[...d[3]||(d[3]=[D(" Source ",-1)])]),_:1},8,["active"])])]),default:T(()=>[n.value==="source"&&e.sourceFile?(w(),_("p",qy,j(e.sourceFile),1)):se("",!0),o.value.length===0?(w(),_("p",Ky," Pseudocode isn't written for this algorithm yet — switch to Source to watch the generator itself. ")):(w(),_("ol",{key:2,ref_key:"list",ref:c,class:"space-y-0.5 text-xs"},[(w(!0),_(ee,null,ce(o.value,(p,h)=>(w(),_("li",{key:h,"data-active":a(h),class:ue(["flex gap-3 rounded px-1.5 py-0.5 transition-colors",a(h)?"bg-tone-probe/20 text-tone-probe-ink":i(p)?"text-ink-faint":"text-ink-muted"])},[m("span",{class:ue(["nums w-5 flex-none text-right",a(h)?"font-semibold text-tone-probe-ink":"text-ink-faint"])},j(h+1),3),m("span",Gy,j(p),1)],10,Wy))),128))],512))]),_:1},8,["title"]))}}),Yy={class:"block"},Xy={class:"mb-1.5 flex items-center justify-between text-sm"},Jy={class:"font-medium text-ink-muted"},Qy=["value","placeholder","disabled","aria-invalid"],Zy={key:0,class:"mt-1.5 text-xs text-danger-ink"},Et=Z({__name:"AvTextField",props:bn({label:{},placeholder:{default:""},error:{default:null},disabled:{type:Boolean,default:!1},monospace:{type:Boolean,default:!1}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(e){const t=es(e,"modelValue");function n(s){t.value=s.target.value}return(s,o)=>(w(),_("label",Yy,[m("div",Xy,[m("span",Jy,j(e.label),1)]),m("input",{type:"text",value:t.value,placeholder:e.placeholder,disabled:e.disabled,"aria-invalid":!!e.error,class:ue(["w-full rounded-xl border bg-surface-raised px-3 py-2 text-sm text-ink transition-colors disabled:cursor-not-allowed disabled:opacity-50",[e.monospace?"font-mono":"",e.error?"border-danger ring-1 ring-danger":"border-line"]]),onInput:n},null,42,Qy),e.error?(w(),_("p",Zy,j(e.error),1)):se("",!0)]))}}),ew={class:"space-y-4"},tw={class:"mt-4 grid grid-cols-2 gap-2"},Gu=Z({__name:"DatasetPanel",props:{seed:{},custom:{},error:{},canEdit:{type:Boolean}},emits:["update:seed","update:custom","apply","randomize"],setup(e,{emit:t}){const n=t;function s(o){const a=Number(o);Number.isInteger(a)&&n("update:seed",a)}return(o,a)=>(w(),Y(xe,{title:"Dataset"},{default:T(()=>[m("div",ew,[A(Et,{label:"Seed",monospace:"","model-value":String(e.seed),disabled:!e.canEdit,"onUpdate:modelValue":s},null,8,["model-value","disabled"]),A(Et,{label:"Custom array",monospace:"",placeholder:"e.g. 5, 3, 9, 1","model-value":e.custom,error:e.error,disabled:!e.canEdit,"onUpdate:modelValue":a[0]||(a[0]=r=>n("update:custom",r))},null,8,["model-value","error","disabled"])]),m("div",tw,[A(be,{variant:"quiet",disabled:!e.canEdit,onClick:a[1]||(a[1]=r=>n("apply"))},{default:T(()=>[...a[3]||(a[3]=[D("Apply",-1)])]),_:1},8,["disabled"]),A(be,{variant:"quiet",disabled:!e.canEdit,onClick:a[2]||(a[2]=r=>n("randomize"))},{default:T(()=>[...a[4]||(a[4]=[D("New seed",-1)])]),_:1},8,["disabled"])]),a[5]||(a[5]=m("p",{class:"mt-3 text-xs text-ink-faint"},"The same seed always reproduces the same data.",-1))]),_:1}))}}),nw={class:"grid grid-cols-2 gap-2 sm:grid-cols-3"},sw={class:"mt-4 rounded-xl bg-surface-alt p-4"},ow={class:"text-sm leading-relaxed text-ink-muted"},aw={key:0,class:"mt-2 text-xs text-warn"},rw=Z({__name:"SkinPicker",props:bn({count:{}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(e){const t=e,n=es(e,"modelValue"),s=$(()=>Object.keys(ms)),o=$(()=>ms[n.value]),a=$(()=>{const i=o.value.maxComfortableN;return i!==void 0&&t.count>i});function r(i){n.value=i}return(i,l)=>(w(),Y(xe,{title:"Skin"},{default:T(()=>[m("div",nw,[(w(!0),_(ee,null,ce(s.value,c=>(w(),Y(be,{key:c,variant:"selector",active:c===n.value,onClick:u=>r(c)},{default:T(()=>[D(j(f(ms)[c].name),1)]),_:2},1032,["active","onClick"]))),128))]),m("div",sw,[m("p",ow,j(o.value.description),1),a.value?(w(),_("p",aw,j(o.value.name)+" gets crowded above ~"+j(o.value.maxComfortableN)+" items — try Bars for a large array. ",1)):se("",!0)])]),_:1}))}}),iw={class:"rounded-xl bg-surface-alt p-3 text-center"},lw={class:"nums font-mono text-xl font-bold text-ink sm:text-2xl"},cw={class:"mt-0.5 text-[11px] font-medium uppercase tracking-wide text-ink-faint"},Ft=Z({__name:"AvStatCell",props:{label:{},value:{}},setup(e){return(t,n)=>(w(),_("div",iw,[m("div",lw,j(e.value),1),m("div",cw,j(e.label),1)]))}}),Cn=Z({__name:"AvStatusPill",props:{status:{},label:{default:""}},setup(e){const t=e,n={idle:"bg-surface-alt text-ink-muted",running:"bg-ok-soft text-ok-ink",paused:"bg-warn-soft text-warn-ink",done:"bg-accent-soft text-accent",error:"bg-danger-soft text-danger-ink"},s={idle:"Idle",running:"Running",paused:"Paused",done:"Done",error:"Error"},o=$(()=>n[t.status]),a=$(()=>t.label||s[t.status]);return(r,i)=>(w(),_("span",{class:ue(["rounded-full px-2.5 py-1 text-xs font-semibold",o.value])},j(a.value),3))}}),Eo=Z({__name:"StatsDisplay",props:{comparisons:{},swaps:{},steps:{},elapsedMs:{},status:{},compact:{type:Boolean}},setup(e){const t=e,n=$(()=>`${(t.elapsedMs/1e3).toFixed(2)}s`),s=$(()=>t.status==="done"?"Sorted":void 0),o=$(()=>[{label:"Comparisons",value:t.comparisons.toLocaleString()},{label:"Swaps",value:t.swaps.toLocaleString()},{label:"Steps",value:t.steps.toLocaleString()},{label:"Elapsed",value:n.value}]);return(a,r)=>(w(),Y(xe,{title:"Stats"},{header:T(()=>[A(Cn,{status:e.status,label:s.value},null,8,["status","label"])]),default:T(()=>[m("div",{class:ue(["grid grid-cols-2 gap-2",e.compact?"":"sm:grid-cols-4"])},[(w(!0),_(ee,null,ce(o.value,i=>(w(),Y(Ft,{key:i.label,label:i.label,value:i.value},null,8,["label","value"]))),128))],2)]),_:1}))}}),uw={key:0,class:"grid gap-4 sm:grid-cols-2"},dw={class:"flex min-w-0 flex-col gap-4"},pw={class:"flex min-w-0 flex-col gap-4"},hw=Z({__name:"SortingView",setup(e){const t=wr(),n=ao(),s=wr({syncUrl:!1,audio:!1}),o=L(!1),a=L(Ho);It({cmp:{ref:o,encode:u=>u?"1":null,decode:u=>u==="1"},algo2:{ref:s.algoKey,encode:u=>u,decode:u=>zt(Gn,u)},skin:{ref:a,encode:u=>u===Ho?null:u,decode:u=>zt(ms,u)}}),Ae([t.baseArray,o],()=>{o.value&&s.setArray([...t.baseArray.value])},{immediate:!0}),Ae(t.speed,u=>s.speed.value=u,{immediate:!0}),Ae(o,u=>{u||s.reset()});const r=ly(t,s,o),i=L(""),l=L(null);function c(){const{values:u,error:d}=Un(i.value);l.value=d,d||t.setArray(u)}return Ae(t.size,()=>{t.canEdit.value&&t.generate()}),Ae(t.seed,()=>{t.canEdit.value&&t.generate()}),Ae(t.algoKey,()=>{t.isDone.value&&t.reset()}),(u,d)=>(w(),Y(qt,null,dp({stage:T(()=>[o.value?(w(),_("div",uw,[m("div",dw,[A(zs,{compact:"",title:f(t).currentAlgo.value.name,array:f(t).array.value,comparing:f(t).highlights.comparing,swapping:f(t).highlights.swapping,sorted:f(t).highlights.sorted,"max-value":f(t).maxValue.value,skin:a.value},null,8,["title","array","comparing","swapping","sorted","max-value","skin"]),A(Eo,{compact:"",comparisons:f(t).stats.comparisons,swaps:f(t).stats.swaps,steps:f(t).stepCount.value,"elapsed-ms":f(t).elapsedMs.value,status:f(t).status.value},null,8,["comparisons","swaps","steps","elapsed-ms","status"])]),m("div",pw,[A(zs,{compact:"",title:f(s).currentAlgo.value.name,array:f(s).array.value,comparing:f(s).highlights.comparing,swapping:f(s).highlights.swapping,sorted:f(s).highlights.sorted,"max-value":f(s).maxValue.value,skin:a.value},null,8,["title","array","comparing","swapping","sorted","max-value","skin"]),A(Eo,{compact:"",comparisons:f(s).stats.comparisons,swaps:f(s).stats.swaps,steps:f(s).stepCount.value,"elapsed-ms":f(s).elapsedMs.value,status:f(s).status.value},null,8,["comparisons","swaps","steps","elapsed-ms","status"])])])):(w(),Y(zs,{key:1,title:f(t).currentAlgo.value.name,array:f(t).array.value,comparing:f(t).highlights.comparing,swapping:f(t).highlights.swapping,sorted:f(t).highlights.sorted,"max-value":f(t).maxValue.value,skin:a.value},null,8,["title","array","comparing","swapping","sorted","max-value","skin"]))]),transport:T(()=>[A(_n,{speed:f(t).speed.value,"onUpdate:speed":d[0]||(d[0]=p=>f(t).speed.value=p),player:f(r)},null,8,["speed","player"])]),setup:T(()=>[A(Dn,{modelValue:f(t).algoKey.value,"onUpdate:modelValue":d[1]||(d[1]=p=>f(t).algoKey.value=p),algorithms:f(Gn),columns:3,disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),o.value?(w(),Y(Dn,{key:0,modelValue:f(s).algoKey.value,"onUpdate:modelValue":d[2]||(d[2]=p=>f(s).algoKey.value=p),title:"Compare against",algorithms:f(Gn),columns:3,disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"])):se("",!0),A(Dy,{size:f(t).size.value,"onUpdate:size":d[3]||(d[3]=p=>f(t).size.value=p),compare:o.value,"onUpdate:compare":d[4]||(d[4]=p=>o.value=p),"can-edit":f(t).canEdit.value,sound:f(n).enabled.value,volume:f(n).volume.value,"has-sound-cues":f(t).hasSoundCues.value,onGenerate:d[5]||(d[5]=p=>f(t).randomizeSeed()),"onUpdate:sound":d[6]||(d[6]=p=>f(n).toggle()),"onUpdate:volume":d[7]||(d[7]=p=>f(n).setVolume(p))},null,8,["size","compare","can-edit","sound","volume","has-sound-cues"]),A(Gu,{custom:i.value,"onUpdate:custom":d[8]||(d[8]=p=>i.value=p),seed:f(t).seed.value,error:l.value,"can-edit":f(t).canEdit.value,"onUpdate:seed":d[9]||(d[9]=p=>f(t).seed.value=p),onApply:d[10]||(d[10]=p=>c()),onRandomize:d[11]||(d[11]=p=>f(t).randomizeSeed())},null,8,["custom","seed","error","can-edit"]),A(rw,{modelValue:a.value,"onUpdate:modelValue":d[12]||(d[12]=p=>a.value=p),count:f(t).array.value.length},null,8,["modelValue","count"])]),details:T(()=>[A(fa,{lines:f(cy)[f(t).algoKey.value]??[],"active-line":f(t).activeLine.value,source:f(t).sourceCode.value.text,"source-file":f(t).sourceCode.value.file,"active-source-lines":f(t).activeSourceLines.value},null,8,["lines","active-line","source","source-file","active-source-lines"])]),_:2},[o.value?void 0:{name:"readout",fn:T(()=>[A(Eo,{comparisons:f(t).stats.comparisons,swaps:f(t).stats.swaps,steps:f(t).stepCount.value,"elapsed-ms":f(t).elapsedMs.value,status:f(t).status.value},null,8,["comparisons","swaps","steps","elapsed-ms","status"])]),key:"0"}]),1024))}});function fw(){const e=L(20),t=L(60),n=L("binary"),s=L(Ve()),o=L(0),a=L([]),r=Ne({low:null,high:null,mid:null,checking:null}),i=L(null),l=Ne({comparisons:0});let c=[];const u=$(()=>ia[n.value]),d=L(1);function p(N){const U=it(s.value);return Array.from({length:N},()=>U.int(1,99)).sort((F,I)=>F-I)}function h(){r.low=null,r.high=null,r.mid=null,r.checking=null}function v(){l.comparisons=0}function b(N=it(Ve())){c.length!==0&&(o.value=c[N.int(0,c.length-1)])}function y(){const N=new Set(c);for(let U=0;U<=100;U++)if(!N.has(U)){o.value=U;return}o.value=-1}const g=Sn({speed:t,createGenerator:()=>(a.value=[...c],h(),v(),i.value=null,u.value.generator([...c],o.value)),applyStep:N=>{a.value=N.array,r.low=N.low,r.high=N.high,r.mid=N.mid,r.checking=N.checking,i.value=N.foundIndex,l.comparisons=N.comparisons},clearStep:()=>{a.value=[...c],h(),v(),i.value=null}});function x(N=!1){c=p(e.value),a.value=[...c],d.value=Math.max(...c,1),g.reset(),N||b(it(s.value))}function S(N){N.length!==0&&(c=[...N].sort((U,F)=>U-F),a.value=[...c],e.value=c.length,d.value=Math.max(...c,1),g.reset(),b(it(s.value)))}function E(){s.value=Ve(),x()}const{hydrated:O}=It(Kb({algoKey:n,size:e,speed:t,seed:s,target:o}));return x(O.has("target")),{size:e,speed:t,algoKey:n,seed:s,target:o,array:a,highlights:r,foundIndex:i,stats:l,maxValue:d,currentAlgo:u,status:g.status,isRunning:g.isRunning,isPaused:g.isPaused,isDone:g.isDone,canEdit:g.canEdit,delayMs:g.delayMs,elapsedMs:g.elapsedMs,stepCount:g.stepCount,cursor:g.cursor,bufferedCount:g.bufferedCount,fullyBuffered:g.fullyBuffered,current:g.current,canStepBack:g.canStepBack,canStepForward:g.canStepForward,generate:x,randomizeSeed:E,setArray:S,pickPresentTarget:b,pickMissingTarget:y,run:g.run,pause:g.pause,reset:g.reset,stepForward:g.stepForward,stepBack:g.stepBack,seek:g.seek,skipToEnd:g.skipToEnd}}const mw={class:"space-y-4"},gw={class:"block"},bw=["value","disabled"],vw={class:"mt-3 grid grid-cols-2 gap-2"},yw=Z({__name:"SearchControls",props:{size:{},target:{},canEdit:{type:Boolean}},emits:["update:size","update:target","pick-present-target","pick-missing-target","generate"],setup(e,{emit:t}){const n=t,s=o=>n("update:target",Number(o.target.value));return(o,a)=>(w(),Y(xe,{title:"Options"},{default:T(()=>[m("div",mw,[A(xt,{label:"Array size","model-value":e.size,min:10,max:50,disabled:!e.canEdit,"onUpdate:modelValue":a[0]||(a[0]=r=>n("update:size",r))},null,8,["model-value","disabled"]),m("label",gw,[a[4]||(a[4]=m("div",{class:"mb-1.5 flex items-center justify-between text-sm"},[m("span",{class:"font-medium text-ink-muted"},"Target")],-1)),m("input",{type:"number",value:e.target,disabled:!e.canEdit,class:"nums w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50",onInput:s},null,40,bw)])]),m("div",vw,[A(be,{variant:"quiet",disabled:!e.canEdit,onClick:a[1]||(a[1]=r=>n("pick-present-target"))},{default:T(()=>[...a[5]||(a[5]=[D(" Random present target ",-1)])]),_:1},8,["disabled"]),A(be,{variant:"quiet",disabled:!e.canEdit,onClick:a[2]||(a[2]=r=>n("pick-missing-target"))},{default:T(()=>[...a[6]||(a[6]=[D(" Random missing target ",-1)])]),_:1},8,["disabled"])]),A(be,{variant:"neutral",class:"mt-2 w-full",disabled:!e.canEdit,onClick:a[3]||(a[3]=r=>n("generate"))},{default:T(()=>[A(Dt,{name:"shuffle"}),a[7]||(a[7]=D(" Shuffle ",-1))]),_:1},8,["disabled"]),a[8]||(a[8]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Size, algorithm and target lock while a search is running. ",-1))]),_:1}))}}),ww={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},xw={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},kw={class:"av-stage flex items-end gap-[2px] rounded-xl bg-surface-alt p-3 sm:gap-1"},Sw={key:0,class:"mb-1 text-[10px] font-medium text-ink-faint sm:text-xs"},$w=Z({__name:"SearchBarChart",props:{array:{},low:{default:null},high:{default:null},checking:{default:null},foundIndex:{default:null},maxValue:{default:1},target:{default:null}},setup(e){const t=e,n=$(()=>t.array.length<=25),s=$(()=>t.low!==null&&t.high!==null&&!(t.low===0&&t.high===t.array.length-1)),o=kn([{tone:"idle",label:"Default"},{tone:"trace",label:"Active range"},{tone:"probe",label:"Checking"},{tone:"settled",label:"Found"}]);function a(i){return t.foundIndex!==null&&i===t.foundIndex?Ze.settled:t.checking!==null&&i===t.checking?Ze.probe:s.value&&i>=t.low&&i<=t.high?Ze.trace:Ze.idle}function r(i){return`${i/t.maxValue*98+2}%`}return(i,l)=>(w(),Y(xe,null,{default:T(()=>[m("div",ww,[m("h2",xw,j(e.target===null?"Array":`Looking for ${e.target}`),1),A(Pn,{items:f(o)},null,8,["items"])]),m("div",kw,[(w(!0),_(ee,null,ce(e.array,(c,u)=>(w(),_("div",{key:u,class:"flex flex-1 flex-col items-center justify-end",style:{height:"100%"}},[n.value?(w(),_("span",Sw,j(c),1)):se("",!0),m("div",{class:ue(["w-full rounded-t-mark transition-[height,background-color] duration-150 ease-out",a(u)]),style:At({height:r(c)})},null,6)]))),128))])]),_:1}))}}),Ew={class:"grid grid-cols-3 gap-2"},_w=Z({__name:"SearchStats",props:{comparisons:{},steps:{},elapsedMs:{},status:{},foundIndex:{default:null}},setup(e){const t=e,n=$(()=>`${(t.elapsedMs/1e3).toFixed(2)}s`),s=$(()=>[{label:"Comparisons",value:t.comparisons.toLocaleString()},{label:"Steps",value:t.steps.toLocaleString()},{label:"Elapsed",value:n.value}]),o=$(()=>t.status==="done"),a=$(()=>t.foundIndex!==null);return(r,i)=>(w(),Y(xe,{title:"Stats"},{header:T(()=>[A(Cn,{status:e.status},null,8,["status"])]),default:T(()=>[o.value?(w(),_("div",{key:0,class:ue(["mb-3 rounded-xl p-3 text-center text-sm font-semibold",a.value?"bg-ok-soft text-ok-ink":"bg-warn-soft text-warn-ink"])},j(a.value?`Found at index ${e.foundIndex}`:"Not found"),3)):se("",!0),m("div",Ew,[(w(!0),_(ee,null,ce(s.value,l=>(w(),Y(Ft,{key:l.label,label:l.label,value:l.value},null,8,["label","value"]))),128))])]),_:1}))}}),Cw=Z({__name:"SearchView",setup(e){const t=fw(),n=L(""),s=L(null);function o(){const{values:a,error:r}=Un(n.value);s.value=r,r||t.setArray(a)}return Ae(t.size,()=>{t.canEdit.value&&t.generate()}),Ae(t.seed,()=>{t.canEdit.value&&t.generate()}),Ae(t.algoKey,()=>{t.isDone.value&&t.reset()}),(a,r)=>(w(),Y(qt,null,{stage:T(()=>[A($w,{array:f(t).array.value,low:f(t).highlights.low,high:f(t).highlights.high,checking:f(t).highlights.checking,"found-index":f(t).foundIndex.value,"max-value":f(t).maxValue.value,target:f(t).target.value},null,8,["array","low","high","checking","found-index","max-value","target"])]),transport:T(()=>[A(_n,{speed:f(t).speed.value,"onUpdate:speed":r[0]||(r[0]=i=>f(t).speed.value=i),player:f(t)},null,8,["speed","player"])]),readout:T(()=>[A(_w,{comparisons:f(t).stats.comparisons,steps:f(t).stepCount.value,"elapsed-ms":f(t).elapsedMs.value,status:f(t).status.value,"found-index":f(t).foundIndex.value},null,8,["comparisons","steps","elapsed-ms","status","found-index"])]),setup:T(()=>[A(Dn,{modelValue:f(t).algoKey.value,"onUpdate:modelValue":r[1]||(r[1]=i=>f(t).algoKey.value=i),algorithms:f(ia),columns:3,disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(yw,{size:f(t).size.value,"onUpdate:size":r[2]||(r[2]=i=>f(t).size.value=i),target:f(t).target.value,"onUpdate:target":r[3]||(r[3]=i=>f(t).target.value=i),"can-edit":f(t).canEdit.value,onPickPresentTarget:r[4]||(r[4]=i=>f(t).pickPresentTarget()),onPickMissingTarget:r[5]||(r[5]=i=>f(t).pickMissingTarget()),onGenerate:r[6]||(r[6]=i=>f(t).randomizeSeed())},null,8,["size","target","can-edit"]),A(Gu,{custom:n.value,"onUpdate:custom":r[7]||(r[7]=i=>n.value=i),seed:f(t).seed.value,error:s.value,"can-edit":f(t).canEdit.value,"onUpdate:seed":r[8]||(r[8]=i=>f(t).seed.value=i),onApply:r[9]||(r[9]=i=>o()),onRandomize:r[10]||(r[10]=i=>f(t).randomizeSeed())},null,8,["custom","seed","error","can-edit"])]),_:1}))}}),ss=15,Ms=25,yo=(e,t)=>`${e},${t}`;function Aw(){const e=L(60),t=L("bfs"),n=Ne(new Set),s=Ne({row:Math.floor(ss/2),col:0}),o=Ne({row:Math.floor(ss/2),col:Ms-1}),a=L(Ve());It(Xb({algoKey:t,speed:e,seed:a,start:vl(s),end:vl(o)},{rows:ss,cols:Ms}));const r=L([]),i=L([]),l=L([]),c=Ne({visitedCount:0,pathLength:0}),u=$(()=>la[t.value]);function d(U,F){return s.row===U&&s.col===F}function p(U,F){return o.row===U&&o.col===F}function h(){const U=Array.from({length:ss},()=>Array(Ms).fill(0));for(const F of n){const[I,P]=F.split(",").map(Number);U[I][P]=1}return U}function v(){r.value=[],i.value=[],l.value=[]}function b(){c.visitedCount=0,c.pathLength=0}const y=Sn({speed:e,createGenerator:()=>(v(),b(),u.value.generator(h(),{...s},{...o})),applyStep:U=>{r.value=U.visited,i.value=U.frontier,l.value=U.path,c.visitedCount=U.visited.length,c.pathLength=U.path.length},clearStep:()=>{v(),b()}});function g(U,F){if(!y.canEdit.value||d(U,F)||p(U,F))return;const I=yo(U,F);n.has(I)?n.delete(I):n.add(I),y.isDone.value&&y.reset()}function x(){y.canEdit.value&&(n.clear(),y.reset())}function S(U,F){y.canEdit.value&&(p(U,F)||n.has(yo(U,F))||(s.row=U,s.col=F,y.reset()))}function E(U,F){y.canEdit.value&&(d(U,F)||n.has(yo(U,F))||(o.row=U,o.col=F,y.reset()))}function O(U=.25){if(!y.canEdit.value)return;const F=it(a.value);n.clear();for(let I=0;I<ss;I++)for(let P=0;P<Ms;P++)d(I,P)||p(I,P)||F.next()<U&&n.add(yo(I,P));y.reset()}function N(){y.canEdit.value&&(a.value=Ve(),O())}return{rows:ss,cols:Ms,speed:e,algoKey:t,walls:n,start:s,end:o,seed:a,visited:r,frontier:i,path:l,stats:c,currentAlgo:u,status:y.status,isRunning:y.isRunning,isPaused:y.isPaused,isDone:y.isDone,canEdit:y.canEdit,delayMs:y.delayMs,elapsedMs:y.elapsedMs,stepCount:y.stepCount,cursor:y.cursor,bufferedCount:y.bufferedCount,fullyBuffered:y.fullyBuffered,current:y.current,canStepBack:y.canStepBack,canStepForward:y.canStepForward,toggleWall:g,clearWalls:x,placeStart:S,placeEnd:E,randomizeWalls:O,shuffleWalls:N,run:y.run,pause:y.pause,reset:y.reset,stepForward:y.stepForward,stepBack:y.stepBack,seek:y.seek,skipToEnd:y.skipToEnd}}const Tw={class:"grid grid-cols-2 gap-2"},Ow=Z({__name:"PathfindingControls",props:{canEdit:{type:Boolean}},emits:["clear-walls","randomize-walls"],setup(e,{emit:t}){const n=t;return(s,o)=>(w(),Y(xe,{title:"Options"},{default:T(()=>[m("div",Tw,[A(be,{variant:"neutral",disabled:!e.canEdit,onClick:o[0]||(o[0]=a=>n("randomize-walls"))},{default:T(()=>[A(Dt,{name:"shuffle"}),o[2]||(o[2]=D(" Random walls ",-1))]),_:1},8,["disabled"]),A(be,{variant:"neutral",disabled:!e.canEdit,onClick:o[1]||(o[1]=a=>n("clear-walls"))},{default:T(()=>[A(Dt,{name:"trash"}),o[3]||(o[3]=D(" Clear walls ",-1))]),_:1},8,["disabled"])]),o[4]||(o[4]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Walls, start and end lock while a search is running. ",-1))]),_:1}))}}),Mw={class:"mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2"},jw={class:"mb-3 grid grid-cols-3 gap-2"},Iw=["aria-label"],Rw=["data-key","tabindex","aria-label","onPointerdown","onPointerenter","onKeydown"],Dw={key:0,class:"flex h-[70%] w-[70%] items-center justify-center rounded-full bg-ok text-[8px] font-bold text-ink-inverse shadow"},Lw={key:1,class:"flex h-[70%] w-[70%] items-center justify-center rounded-full bg-danger text-[8px] font-bold text-ink-inverse shadow"},Nw=Z({__name:"GridCanvas",props:{rows:{},cols:{},walls:{},start:{},end:{},visited:{default:()=>[]},frontier:{default:()=>[]},path:{default:()=>[]},canEdit:{type:Boolean}},emits:["toggle-wall","place-start","place-end"],setup(e,{emit:t}){const n=e,s=t,o=(R,J)=>`${R},${J}`,a=L("wall"),r={wall:"Draw Walls",start:"Move Start",end:"Move End"},i=Object.entries(r),l=$(()=>new Set(n.visited.map(R=>o(R.row,R.col)))),c=$(()=>new Set(n.frontier.map(R=>o(R.row,R.col)))),u=$(()=>new Set(n.path.map(R=>o(R.row,R.col)))),d=$(()=>{const R=[];for(let J=0;J<n.rows;J++){const de=[];for(let W=0;W<n.cols;W++)de.push({row:J,col:W,key:o(J,W)});R.push(de)}return R});function p(R,J){return n.start.row===R&&n.start.col===J}function h(R,J){return n.end.row===R&&n.end.col===J}const v=kn([{tone:"blocked",label:"Wall"},{tone:"probe",label:"Frontier"},{tone:"settled",label:"Visited"},{tone:"trace",label:"Path"}]);function b(R){const J=R.key;return n.walls.has(J)?Ze.blocked:u.value.has(J)?Ze.trace:c.value.has(J)?Ze.probe:l.value.has(J)?Ze.settled:"bg-surface-alt"}function y(R){return p(R.row,R.col)?"start":h(R.row,R.col)?"end":n.walls.has(R.key)?"wall":u.value.has(R.key)?"path":c.value.has(R.key)?"frontier":l.value.has(R.key)?"visited":"empty"}function g(R){return`Row ${R.row+1}, column ${R.col+1}, ${y(R)}`}const x=$(()=>`Pathfinding grid, ${r[a.value]} mode`),S=L(!1);let E=!0;function O(){S.value=!1}ws(()=>{window.addEventListener("pointerup",O),window.addEventListener("pointercancel",O)}),Lr(()=>{window.removeEventListener("pointerup",O),window.removeEventListener("pointercancel",O)});const N=L({row:0,col:0}),U=L(null),F=(R,J)=>Math.min(Math.max(R,0),J-1);function I(R,J){var de,W;N.value={row:R,col:J},(W=(de=U.value)==null?void 0:de.querySelector(`[data-key="${R},${J}"]`))==null||W.focus()}function P(R,J,de){I(F(R.row+J,n.rows),F(R.col+de,n.cols))}function q(R){if(n.canEdit){if(N.value={row:R.row,col:R.col},a.value==="start"){s("place-start",{row:R.row,col:R.col});return}if(a.value==="end"){s("place-end",{row:R.row,col:R.col});return}p(R.row,R.col)||h(R.row,R.col)||(E=!n.walls.has(R.key),s("toggle-wall",{row:R.row,col:R.col}),S.value=!0)}}function ke(R,J){var de,W;(W=(de=R.currentTarget).releasePointerCapture)==null||W.call(de,R.pointerId),q(J)}function G(R){q(R),S.value=!1}function ae(R){if(!n.canEdit||a.value!=="wall"||!S.value||p(R.row,R.col)||h(R.row,R.col))return;n.walls.has(R.key)!==E&&s("toggle-wall",{row:R.row,col:R.col})}return(R,J)=>(w(),Y(xe,null,{default:T(()=>[m("div",Mw,[J[1]||(J[1]=m("h2",{class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},"Grid",-1)),A(Pn,{items:f(v)},null,8,["items"])]),m("div",jw,[(w(!0),_(ee,null,ce(f(i),([de,W])=>(w(),Y(be,{key:de,variant:"toggle",active:a.value===de,disabled:!e.canEdit,onClick:ie=>a.value=de},{default:T(()=>[D(j(W),1)]),_:2},1032,["active","disabled","onClick"]))),128))]),m("div",{ref_key:"gridEl",ref:U,role:"grid","aria-label":x.value,"aria-describedby":"grid-help",class:ue(["mx-auto grid w-full select-none gap-px rounded-xl bg-line p-1",e.canEdit?"touch-none":""]),style:At({gridTemplateColumns:`repeat(${e.cols}, minmax(0, 1fr))`,gridTemplateRows:`repeat(${e.rows}, minmax(0, 1fr))`,aspectRatio:`${e.cols} / ${e.rows}`,maxWidth:`max(340px, 46vh * ${e.cols/e.rows})`}),onDragstart:J[0]||(J[0]=on(()=>{},["prevent"]))},[(w(!0),_(ee,null,ce(d.value,(de,W)=>(w(),_("div",{key:W,role:"row",class:"contents"},[(w(!0),_(ee,null,ce(de,ie=>(w(),_("div",{key:ie.key,role:"gridcell","data-key":ie.key,tabindex:N.value.row===ie.row&&N.value.col===ie.col?0:-1,"aria-label":g(ie),class:ue(["relative flex items-center justify-center rounded-mark transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",[b(ie),e.canEdit?"cursor-pointer":"cursor-default"]]),onPointerdown:on($e=>ke($e,ie),["prevent"]),onPointerenter:$e=>ae(ie),onKeydown:[Rt(on($e=>P(ie,-1,0),["prevent"]),["up"]),Rt(on($e=>P(ie,1,0),["prevent"]),["down"]),Rt(on($e=>P(ie,0,-1),["prevent"]),["left"]),Rt(on($e=>P(ie,0,1),["prevent"]),["right"]),Rt(on($e=>I(ie.row,0),["prevent"]),["home"]),Rt(on($e=>I(ie.row,e.cols-1),["prevent"]),["end"]),Rt(on($e=>G(ie),["prevent"]),["space"]),Rt($e=>G(ie),["enter"])]},[p(ie.row,ie.col)?(w(),_("span",Dw,"S")):h(ie.row,ie.col)?(w(),_("span",Lw,"E")):se("",!0)],42,Rw))),128))]))),128))],46,Iw),J[2]||(J[2]=m("p",{id:"grid-help",class:"mt-3 text-center text-xs text-ink-faint"}," Drag or press Space to draw walls. Arrow keys move, Enter places. Switch mode to relocate start/end. ",-1))]),_:1}))}}),Pw={class:"grid grid-cols-3 gap-2"},Fw={key:0,class:"mt-3 rounded-xl bg-ok-soft px-3 py-2 text-center text-sm font-semibold text-ok-ink"},Bw={key:1,class:"mt-3 rounded-xl bg-warn-soft px-3 py-2 text-center text-sm font-semibold text-warn-ink"},Hw=Z({__name:"PathfindingStats",props:{visitedCount:{},pathLength:{},elapsedMs:{},status:{}},setup(e){const t=e,n=$(()=>`${(t.elapsedMs/1e3).toFixed(2)}s`),s=$(()=>t.status==="done"?"Finished":void 0),o=$(()=>[{label:"Visited",value:t.visitedCount.toLocaleString()},{label:"Path Length",value:t.pathLength.toLocaleString()},{label:"Elapsed",value:n.value}]),a=$(()=>t.status==="done"&&t.pathLength>0),r=$(()=>t.status==="done"&&t.pathLength===0),i=$(()=>Math.max(t.pathLength-1,0));return(l,c)=>(w(),Y(xe,{title:"Stats"},{header:T(()=>[A(Cn,{status:e.status,label:s.value},null,8,["status","label"])]),default:T(()=>[m("div",Pw,[(w(!0),_(ee,null,ce(o.value,u=>(w(),Y(Ft,{key:u.label,label:u.label,value:u.value},null,8,["label","value"]))),128))]),a.value?(w(),_("div",Fw," Path found ("+j(i.value)+" steps) ",1)):r.value?(w(),_("div",Bw," No path exists ")):se("",!0)]),_:1}))}}),Vw=Z({__name:"PathfindingView",setup(e){const t=Aw();return Ae(t.algoKey,()=>{t.isDone.value&&t.reset()}),(n,s)=>(w(),Y(qt,null,{stage:T(()=>[A(Nw,{rows:f(t).rows,cols:f(t).cols,walls:f(t).walls,start:f(t).start,end:f(t).end,visited:f(t).visited.value,frontier:f(t).frontier.value,path:f(t).path.value,"can-edit":f(t).canEdit.value,onToggleWall:s[0]||(s[0]=o=>f(t).toggleWall(o.row,o.col)),onPlaceStart:s[1]||(s[1]=o=>f(t).placeStart(o.row,o.col)),onPlaceEnd:s[2]||(s[2]=o=>f(t).placeEnd(o.row,o.col))},null,8,["rows","cols","walls","start","end","visited","frontier","path","can-edit"])]),transport:T(()=>[A(_n,{speed:f(t).speed.value,"onUpdate:speed":s[3]||(s[3]=o=>f(t).speed.value=o),player:f(t)},null,8,["speed","player"])]),readout:T(()=>[A(Hw,{"visited-count":f(t).stats.visitedCount,"path-length":f(t).stats.pathLength,"elapsed-ms":f(t).elapsedMs.value,status:f(t).status.value},null,8,["visited-count","path-length","elapsed-ms","status"])]),setup:T(()=>[A(Dn,{modelValue:f(t).algoKey.value,"onUpdate:modelValue":s[4]||(s[4]=o=>f(t).algoKey.value=o),algorithms:f(la),columns:3,disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(Ow,{"can-edit":f(t).canEdit.value,onClearWalls:s[5]||(s[5]=o=>f(t).clearWalls()),onRandomizeWalls:s[6]||(s[6]=o=>f(t).shuffleWalls())},null,8,["can-edit"])]),_:1}))}});let Uw=1;function Na(e){return{id:Uw++,value:e,left:null,right:null}}function at(e){return e?{id:e.id,value:e.value,left:at(e.left),right:at(e.right)}:null}function*Yu(e,t){const n=at(e);if(!n){const o=Na(t);yield{tree:at(o),visiting:o.id,phase:"inserted",done:!0};return}let s=n;for(;;)if(yield{tree:at(n),visiting:s.id,phase:"searching",done:!1},t<s.value){if(!s.left){s.left=Na(t),yield{tree:at(n),visiting:s.left.id,phase:"inserted",done:!0};return}s=s.left}else{if(!s.right){s.right=Na(t),yield{tree:at(n),visiting:s.right.id,phase:"inserted",done:!0};return}s=s.right}}function*zw(e,t){const n=at(e);let s=n,o=null;for(;s&&s.value!==t;)yield{tree:at(n),visiting:s.id,phase:"searching",done:!1},o=s,s=t<s.value?s.left:s.right;if(!s){yield{tree:at(n),visiting:null,phase:"not-found",done:!0};return}yield{tree:at(n),visiting:s.id,phase:"removing",done:!1};const a=s.id;if(s.left&&s.right){let r=s,i=s.right;for(;i.left;)r=i,i=i.left;s.value=i.value,r.left===i?r.left=i.right:r.right=i.right}else{const r=s.left||s.right;if(!o){yield{tree:r?at(r):null,visiting:null,phase:"deleted",done:!0};return}o.left===s?o.left=r:o.right=r}yield{tree:at(n),visiting:a,phase:"deleted",done:!0}}function*qw(e,t){const n=at(e);let s=n;for(;s;){if(yield{tree:at(n),visiting:s.id,phase:"searching",done:!1},s.value===t){yield{tree:at(n),visiting:s.id,phase:"found",done:!0};return}s=t<s.value?s.left:s.right}yield{tree:at(n),visiting:null,phase:"not-found",done:!0}}function El(e){let t=null;for(const n of e)for(const s of Yu(t,n))t=s.tree;return t}function xr(e){return e?[e.value,...xr(e.left),...xr(e.right)]:[]}function Kw(){const e=L(null),t=L([...vr.values]),n=L("idle"),s=L(60),o=Ne({comparisons:0,steps:0}),a=L(null),r=L(null),i=L(null);let l=null;const c=Yr(s),u=$(()=>n.value!=="running");function d(){l!==null&&(clearTimeout(l),l=null)}function p(){o.comparisons=0,o.steps=0}function h(O){e.value=O.tree,a.value=O.visiting??null,r.value=O.phase,O.phase==="searching"&&(o.comparisons+=1),o.steps+=1}function v(O,N){p(),n.value="running";function U(){const{value:F,done:I}=O.next();if(I||!F){n.value="done";return}if(h(F),F.done){n.value="done";return}l=setTimeout(U,c.value)}U()}function b(O){u.value&&(typeof O!="number"||!Number.isFinite(O)||(i.value=O,v(Yu(e.value,O))))}function y(O){u.value&&(typeof O!="number"||!Number.isFinite(O)||(i.value=O,v(qw(e.value,O))))}function g(O){u.value&&(typeof O!="number"||!Number.isFinite(O)||(i.value=O,v(zw(e.value,O))))}function x(O){d(),e.value=O,a.value=null,r.value=null,i.value=null,p(),n.value="idle"}function S(){x(null)}function E(O){if(!u.value)return;const N=Math.min(Math.max(0,Math.floor(O)),200),U=new Set,F=it(Ve());for(let I=0;U.size<N&&I<N*50+100;I++)U.add(F.int(1,999));x(El([...U]))}return It(Gb({values:t,speed:s})),x(El(t.value)),Ae([e,n],()=>{n.value!=="running"&&(t.value=xr(e.value))}),Xo(d),{tree:e,status:n,speed:s,stats:o,visiting:a,phase:r,operand:i,canEdit:u,insert:b,search:y,remove:g,reset:S,seed:E}}const Ww={class:"block"},Gw=["disabled"],Yw={class:"mt-3 grid grid-cols-3 gap-2"},Xw={class:"mt-4 grid grid-cols-2 gap-2"},Jw=Z({__name:"BstControls",props:{canEdit:{type:Boolean},speed:{}},emits:["insert","search","remove","seed","reset","update:speed"],setup(e,{emit:t}){const n=e,s=t,o=L(""),a=$(()=>String(o.value).trim()===""?!1:Number.isFinite(Number(o.value)));function r(){!a.value||!n.canEdit||(s("insert",Number(o.value)),o.value="")}function i(){!a.value||!n.canEdit||s("search",Number(o.value))}function l(){!a.value||!n.canEdit||(s("remove",Number(o.value)),o.value="")}return(c,u)=>(w(),Y(xe,{title:"BST Controls"},{default:T(()=>[m("label",Ww,[u[4]||(u[4]=m("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"},"Value",-1)),Ps(m("input",{"onUpdate:modelValue":u[0]||(u[0]=d=>o.value=d),type:"number",placeholder:"e.g. 42",disabled:!e.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent disabled:cursor-not-allowed disabled:opacity-50",onKeyup:Rt(r,["enter"])},null,40,Gw),[[Lo,o.value]])]),m("div",Yw,[A(be,{variant:"primary",disabled:!e.canEdit||!a.value,onClick:r},{default:T(()=>[...u[5]||(u[5]=[D(" Insert ",-1)])]),_:1},8,["disabled"]),A(be,{variant:"neutral",disabled:!e.canEdit||!a.value,onClick:i},{default:T(()=>[...u[6]||(u[6]=[D(" Search ",-1)])]),_:1},8,["disabled"]),A(be,{variant:"danger",disabled:!e.canEdit||!a.value,onClick:l},{default:T(()=>[...u[7]||(u[7]=[D(" Delete ",-1)])]),_:1},8,["disabled"])]),A(xt,{label:"Speed",class:"mt-4","model-value":e.speed,min:1,max:100,suffix:"%","onUpdate:modelValue":u[1]||(u[1]=d=>s("update:speed",d))},null,8,["model-value"]),m("div",Xw,[A(be,{variant:"neutral",disabled:!e.canEdit,onClick:u[2]||(u[2]=d=>s("seed",10))},{default:T(()=>[...u[8]||(u[8]=[D(" Random tree ",-1)])]),_:1},8,["disabled"]),A(be,{variant:"neutral",disabled:!e.canEdit,onClick:u[3]||(u[3]=d=>s("reset"))},{default:T(()=>[...u[9]||(u[9]=[D(" Clear ",-1)])]),_:1},8,["disabled"])]),u[10]||(u[10]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Controls lock while an operation is playing. ",-1))]),_:1}))}}),Qw=["viewBox"],Zw=["x1","y1","x2","y2"],ex=["cx","cy"],tx=["x","y"],Xu=Z({__name:"TreeDiagram",props:{nodes:{},edges:{},viewBoxWidth:{default:600},viewBoxHeight:{default:320}},setup(e){const t=e,n={default:{fill:ot.idle,stroke:bt.idle},visiting:{fill:ot.probe,stroke:bt.probe},removing:{fill:ot.active,stroke:bt.active},inserted:{fill:ot.settled,stroke:bt.settled}};function s(a){return n[a??"default"]??n.default}function o(a){return t.nodes.find(r=>r.id===a)}return(a,r)=>(w(),_("svg",{viewBox:`0 0 ${e.viewBoxWidth} ${e.viewBoxHeight}`,class:"h-full w-full",preserveAspectRatio:"xMidYMin meet"},[(w(!0),_(ee,null,ce(e.edges,(i,l)=>{var c,u,d,p;return w(),_("line",{key:`edge-${l}`,x1:(c=o(i.from))==null?void 0:c.x,y1:(u=o(i.from))==null?void 0:u.y,x2:(d=o(i.to))==null?void 0:d.x,y2:(p=o(i.to))==null?void 0:p.y,class:"stroke-line","stroke-width":"2"},null,8,Zw)}),128)),(w(!0),_(ee,null,ce(e.nodes,i=>(w(),_("g",{key:i.id},[m("circle",{cx:i.x,cy:i.y,r:"18","stroke-width":"2",class:ue(["transition-all duration-300",[s(i.state).fill,s(i.state).stroke]])},null,10,ex),m("text",{x:i.x,y:i.y,"text-anchor":"middle","dominant-baseline":"central",class:"select-none fill-ink-inverse text-xs font-semibold"},j(i.value),9,tx)]))),128))],8,Qw))}}),nx={class:"av-stage flex items-center justify-center rounded-xl bg-surface-alt p-3"},sx={key:0,class:"text-sm text-ink-faint"},ox={class:"grid grid-cols-2 gap-2"},ax={key:0,class:"mt-3 text-center text-sm font-semibold text-ink",role:"status"},_l=50,Cl=60,Pa=40,Al=40,rx=Z({__name:"BstView",setup(e){const t=Kw();function n(d){const p=[],h=[];let v=0;function b(y,g){if(!y)return;b(y.left,g+1);const x=Pa+v*_l,S=Al+g*Cl;v+=1,p.push({id:y.id,x,y:S,value:y.value,node:y,depth:g}),b(y.right,g+1),y.left&&h.push({from:y.id,to:y.left.id}),y.right&&h.push({from:y.id,to:y.right.id})}return b(d,0),{nodes:p,edges:h,slotCount:v}}const s=$(()=>n(t.tree.value)),o=$(()=>s.value.nodes.map(d=>({id:d.id,x:d.x,y:d.y,value:d.value,state:d.id===t.visiting.value?a(t.phase.value):"default"})));function a(d){return d==="searching"?"visiting":d==="removing"?"removing":d==="inserted"||d==="deleted"||d==="found"?"inserted":"default"}const r=$(()=>s.value.edges),i=$(()=>Math.max(Pa*2,Pa*2+(s.value.slotCount-1)*_l)),l=$(()=>{const d=s.value.nodes.reduce((p,h)=>Math.max(p,h.depth),0);return Math.max(200,Al*2+d*Cl)}),c=$(()=>{const d=t.operand.value;if(t.status.value!=="done"||d===null)return null;const p=`${t.stats.comparisons} ${t.stats.comparisons===1?"comparison":"comparisons"}`;return t.phase.value==="found"?`Found ${d} after ${p}.`:t.phase.value==="not-found"?`${d} is not in the tree (${p}).`:t.phase.value==="inserted"?`Inserted ${d} after ${p}.`:t.phase.value==="deleted"?`Deleted ${d}.`:null}),u=$(()=>t.tree.value===null);return(d,p)=>(w(),Y(qt,null,{stage:T(()=>[A(xe,{title:"Tree"},{default:T(()=>[m("div",nx,[u.value?(w(),_("p",sx," The tree is empty — insert a value to get started. ")):(w(),Y(Xu,{key:1,nodes:o.value,edges:r.value,"view-box-width":i.value,"view-box-height":l.value},null,8,["nodes","edges","view-box-width","view-box-height"]))])]),_:1})]),readout:T(()=>[A(xe,{title:"Stats"},{header:T(()=>[A(Cn,{status:f(t).status.value},null,8,["status"])]),default:T(()=>[m("div",ox,[A(Ft,{label:"Comparisons",value:String(f(t).stats.comparisons)},null,8,["value"]),A(Ft,{label:"Steps",value:String(f(t).stats.steps)},null,8,["value"])]),c.value?(w(),_("p",ax,j(c.value),1)):se("",!0)]),_:1})]),setup:T(()=>[A(Jw,{"can-edit":f(t).canEdit.value,speed:f(t).speed.value,onInsert:p[0]||(p[0]=h=>f(t).insert(h)),onSearch:p[1]||(p[1]=h=>f(t).search(h)),onRemove:p[2]||(p[2]=h=>f(t).remove(h)),onSeed:p[3]||(p[3]=h=>f(t).seed(h)),onReset:p[4]||(p[4]=h=>f(t).reset()),"onUpdate:speed":p[5]||(p[5]=h=>f(t).speed.value=h)},null,8,["can-edit","speed"])]),_:1}))}});function kr(e,t,n){return n?e<t:e>t}function*Ju(e,t,n){const s=[...e,t];let o=s.length-1;for(;o>0;){const a=o-1>>1;if(yield{heap:[...s],comparing:[o,a],swapping:[],done:!1},kr(s[o],s[a],n))[s[o],s[a]]=[s[a],s[o]],yield{heap:[...s],comparing:[],swapping:[o,a],done:!1},o=a;else break}yield{heap:[...s],comparing:[],swapping:[],done:!0}}function Fa(e,t){let n=[];for(const s of e)for(const o of Ju(n,s,t))n=o.heap;return n}function*ix(e,t){if(e.length===0){yield{heap:[],comparing:[],swapping:[],done:!0,extracted:null};return}const n=[...e],s=n[0],o=n.pop();if(n.length===0){yield{heap:[],comparing:[],swapping:[],done:!0,extracted:s};return}n[0]=o;let a=0;const r=n.length;for(;;){const i=2*a+1,l=2*a+2;let c=a;if(i<r&&(yield{heap:[...n],comparing:[c,i],swapping:[],done:!1},kr(n[i],n[c],t)&&(c=i)),l<r&&(yield{heap:[...n],comparing:[c,l],swapping:[],done:!1},kr(n[l],n[c],t)&&(c=l)),c===a)break;[n[a],n[c]]=[n[c],n[a]],yield{heap:[...n],comparing:[],swapping:[a,c],done:!1},a=c}yield{heap:[...n],comparing:[],swapping:[],done:!0,extracted:s}}function lx(){const e=L([]),t=L(!0),n=L([...yr.values]),s=L("idle"),o=L(60),a=Ne({comparing:[],swapping:[]}),r=Ne({comparisons:0,swaps:0,steps:0}),i=L(null);let l=null;const c=Yr(o),u=$(()=>s.value!=="running");function d(){l!==null&&(clearTimeout(l),l=null)}function p(){r.comparisons=0,r.swaps=0,r.steps=0}function h(){a.comparing=[],a.swapping=[]}function v(N){e.value=N.heap,a.comparing=N.comparing,a.swapping=N.swapping,N.comparing.length>0&&(r.comparisons+=1),N.swapping.length>0&&(r.swaps+=1),r.steps+=1}function b(N,U){p(),h(),s.value="running";function F(){const{value:I,done:P}=N.next();if(P||!I){s.value="done";return}if(v(I),I.done){"extracted"in I&&(i.value=I.extracted),h(),s.value="done";return}l=setTimeout(F,c.value)}F()}function y(N){u.value&&(typeof N!="number"||!Number.isFinite(N)||b(Ju(e.value,N,t.value)))}function g(){u.value&&b(ix(e.value,t.value))}function x(){u.value&&(t.value=!t.value,S(Fa(e.value,t.value)))}function S(N){d(),e.value=N,i.value=null,h(),p(),s.value="idle"}function E(){S([])}function O(N){if(!u.value)return;const U=Math.min(Math.max(0,Math.floor(N)),200),F=it(Ve());S(Fa(Array.from({length:U},()=>F.int(1,99)),t.value))}return It(Yb({values:n,isMinHeap:t,speed:o})),S(Fa(n.value,t.value)),Ae([e,s],()=>{s.value!=="running"&&(n.value=[...e.value])}),Xo(d),{heap:e,isMinHeap:t,status:s,speed:o,highlights:a,stats:r,lastExtracted:i,canEdit:u,insert:y,extractRoot:g,toggleMode:x,reset:E,seed:O}}const cx={class:"mb-4 flex items-center justify-between rounded-xl bg-surface-alt p-2"},ux={class:"grid grid-cols-2 gap-1"},dx={class:"block"},px=["disabled"],hx={class:"mt-3 grid grid-cols-2 gap-2"},fx={class:"mt-4 grid grid-cols-2 gap-2"},mx=Z({__name:"HeapControls",props:{canEdit:{type:Boolean},speed:{},isMinHeap:{type:Boolean}},emits:["insert","extract","toggle-mode","seed","reset","update:speed"],setup(e,{emit:t}){const n=e,s=t,o=L(""),a=$(()=>String(o.value).trim()===""?!1:Number.isFinite(Number(o.value)));function r(){!a.value||!n.canEdit||(s("insert",Number(o.value)),o.value="")}return(i,l)=>(w(),Y(xe,{title:"Heap Controls"},{default:T(()=>[m("div",cx,[l[9]||(l[9]=m("span",{class:"pl-2 text-sm font-medium text-ink-muted"},"Mode",-1)),m("div",ux,[A(be,{variant:"toggle",active:e.isMinHeap,disabled:!e.canEdit,onClick:l[0]||(l[0]=c=>!e.isMinHeap&&s("toggle-mode"))},{default:T(()=>[...l[7]||(l[7]=[D(" Min ",-1)])]),_:1},8,["active","disabled"]),A(be,{variant:"toggle",active:!e.isMinHeap,disabled:!e.canEdit,onClick:l[1]||(l[1]=c=>e.isMinHeap&&s("toggle-mode"))},{default:T(()=>[...l[8]||(l[8]=[D(" Max ",-1)])]),_:1},8,["active","disabled"])])]),m("label",dx,[l[10]||(l[10]=m("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"},"Value",-1)),Ps(m("input",{"onUpdate:modelValue":l[2]||(l[2]=c=>o.value=c),type:"number",placeholder:"e.g. 42",disabled:!e.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent disabled:cursor-not-allowed disabled:opacity-50",onKeyup:Rt(r,["enter"])},null,40,px),[[Lo,o.value]])]),m("div",hx,[A(be,{variant:"primary",disabled:!e.canEdit||!a.value,onClick:r},{default:T(()=>[...l[11]||(l[11]=[D(" Insert ",-1)])]),_:1},8,["disabled"]),A(be,{variant:"danger",disabled:!e.canEdit,onClick:l[3]||(l[3]=c=>s("extract"))},{default:T(()=>[D(" Extract "+j(e.isMinHeap?"Min":"Max"),1)]),_:1},8,["disabled"])]),A(xt,{label:"Speed",class:"mt-4","model-value":e.speed,min:1,max:100,suffix:"%","onUpdate:modelValue":l[4]||(l[4]=c=>s("update:speed",c))},null,8,["model-value"]),m("div",fx,[A(be,{variant:"neutral",disabled:!e.canEdit,onClick:l[5]||(l[5]=c=>s("seed",10))},{default:T(()=>[...l[12]||(l[12]=[D(" Random heap ",-1)])]),_:1},8,["disabled"]),A(be,{variant:"neutral",disabled:!e.canEdit,onClick:l[6]||(l[6]=c=>s("reset"))},{default:T(()=>[...l[13]||(l[13]=[D(" Clear ",-1)])]),_:1},8,["disabled"])]),l[14]||(l[14]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Controls lock while an insert/extract animation is playing. ",-1))]),_:1}))}}),gx={class:"av-stage flex items-center justify-center rounded-xl bg-surface-alt p-3"},bx={key:0,class:"text-sm text-ink-faint"},vx={class:"flex flex-col gap-4"},yx={key:0,class:"text-sm text-ink-faint"},wx={key:1,class:"flex flex-wrap gap-1.5"},xx={class:"w-full bg-surface-raised/70 py-0.5 text-center text-[10px] font-medium text-ink-muted"},kx={class:"nums py-1 font-mono text-sm font-semibold text-ink"},Sx={class:"grid grid-cols-3 gap-2"},$x={key:0,class:"mt-3 text-center text-xs text-ink-faint"},Ex={class:"nums font-mono font-semibold text-accent"},Tl=50,Ol=60,Ba=40,Ml=40,_x=Z({__name:"HeapView",setup(e){const t={visiting:Ye.probe,inserted:Ye.settled,removing:Ye.rejected,default:"border-line"},n={visiting:wt.probe,inserted:wt.settled,removing:wt.rejected,default:"bg-surface-alt"},s=lx();function o(p){const h=[],v=[];let b=0;const y=p.length;function g(x,S){if(x>=y)return;const E=2*x+1,O=2*x+2;g(E,S+1);const N=Ba+b*Tl,U=Ml+S*Ol;b+=1,h.push({id:x,x:N,y:U,value:p[x],depth:S}),g(O,S+1),E<y&&v.push({from:x,to:E}),O<y&&v.push({from:x,to:O})}return g(0,0),{nodes:h,edges:v,slotCount:b}}const a=$(()=>o(s.heap.value));function r(p){return s.highlights.comparing.includes(p)?"visiting":s.highlights.swapping.includes(p)?"inserted":"default"}const i=$(()=>a.value.nodes.map(p=>({id:p.id,x:p.x,y:p.y,value:p.value,state:r(p.id)}))),l=$(()=>a.value.edges),c=$(()=>Math.max(Ba*2,Ba*2+(a.value.slotCount-1)*Tl)),u=$(()=>{const p=a.value.nodes.reduce((h,v)=>Math.max(h,v.depth),0);return Math.max(200,Ml*2+p*Ol)}),d=$(()=>s.heap.value.length===0);return(p,h)=>(w(),Y(qt,null,{stage:T(()=>[A(xe,{title:"Heap"},{default:T(()=>[m("div",gx,[d.value?(w(),_("p",bx," The heap is empty — insert a value to get started. ")):(w(),Y(Xu,{key:1,nodes:i.value,edges:l.value,"view-box-width":c.value,"view-box-height":u.value},null,8,["nodes","edges","view-box-width","view-box-height"]))])]),_:1})]),readout:T(()=>[m("div",vx,[A(xe,{title:"Backing Array"},{default:T(()=>[d.value?(w(),_("div",yx,"Empty.")):(w(),_("div",wx,[(w(!0),_(ee,null,ce(f(s).heap.value,(v,b)=>(w(),_("div",{key:b,class:ue(["flex w-12 flex-col items-center overflow-hidden rounded-lg border transition-colors",[t[r(b)],n[r(b)]]])},[m("div",xx,j(b),1),m("div",kx,j(v),1)],2))),128))]))]),_:1}),A(xe,{title:"Stats"},{header:T(()=>[A(Cn,{status:f(s).status.value},null,8,["status"])]),default:T(()=>[m("div",Sx,[A(Ft,{label:"Comparisons",value:String(f(s).stats.comparisons)},null,8,["value"]),A(Ft,{label:"Swaps",value:String(f(s).stats.swaps)},null,8,["value"]),A(Ft,{label:"Steps",value:String(f(s).stats.steps)},null,8,["value"])]),f(s).lastExtracted.value!==null?(w(),_("p",$x,[h[6]||(h[6]=D(" Last extracted: ",-1)),m("span",Ex,j(f(s).lastExtracted.value),1)])):se("",!0)]),_:1})])]),setup:T(()=>[A(mx,{"can-edit":f(s).canEdit.value,speed:f(s).speed.value,"is-min-heap":f(s).isMinHeap.value,onInsert:h[0]||(h[0]=v=>f(s).insert(v)),onExtract:h[1]||(h[1]=v=>f(s).extractRoot()),onToggleMode:h[2]||(h[2]=v=>f(s).toggleMode()),onSeed:h[3]||(h[3]=v=>f(s).seed(v)),onReset:h[4]||(h[4]=v=>f(s).reset()),"onUpdate:speed":h[5]||(h[5]=v=>f(s).speed.value=v)},null,8,["can-edit","speed","is-min-heap"])]),_:1}))}}),Cx=10;function Ax(){const e=L({nodes:[],edges:[],adjacency:new Map}),t=L("bfs"),n=L(null),s=L(60),o=L(Ve()),a=Ne({visited:[],frontier:[],current:null}),r=Ne({visitedCount:0,totalNodes:0}),i=$(()=>ca[t.value]),l=$(()=>{const g=new Map,x=new Set(a.visited),S=new Set(a.frontier);for(const E of e.value.nodes)E.id===a.current?g.set(E.id,"current"):x.has(E.id)?g.set(E.id,"visited"):S.has(E.id)&&g.set(E.id,"frontier");return g}),c=$(()=>{const g=new Map,x=new Set(a.visited);for(const S of e.value.edges)x.has(S.from)&&x.has(S.to)&&g.set(S.id,"visited");return g});function u(){a.visited=[],a.frontier=[],a.current=null}function d(){r.visitedCount=0,r.totalNodes=e.value.nodes.length}const p=Sn({speed:s,createGenerator:()=>n.value===null?null:(u(),d(),i.value.generator(e.value.adjacency,n.value)),applyStep:g=>{a.visited=g.visited,a.frontier=g.frontier,a.current=g.current,r.visitedCount=g.visited.length},clearStep:()=>{u(),d()}});function h(g=!1){var S;e.value=ju(Cx,it(o.value)),g&&n.value!==null&&e.value.adjacency.has(n.value)||(n.value=((S=e.value.nodes[0])==null?void 0:S.id)??null),p.reset()}function v(g){p.canEdit.value&&e.value.adjacency.has(g)&&(n.value=g)}function b(){p.canEdit.value&&(o.value=Ve(),h())}const{hydrated:y}=It(Jb({algoKey:t,speed:s,seed:o,startId:n}));return h(y.has("start")),{graph:e,algoKey:t,startId:n,speed:s,seed:o,highlights:a,nodeTone:l,edgeTone:c,stats:r,currentAlgo:i,status:p.status,isRunning:p.isRunning,isPaused:p.isPaused,isDone:p.isDone,canEdit:p.canEdit,delayMs:p.delayMs,elapsedMs:p.elapsedMs,stepCount:p.stepCount,cursor:p.cursor,bufferedCount:p.bufferedCount,fullyBuffered:p.fullyBuffered,current:p.current,canStepBack:p.canStepBack,canStepForward:p.canStepForward,generate:h,randomizeSeed:b,setStart:v,run:p.run,pause:p.pause,reset:p.reset,stepForward:p.stepForward,stepBack:p.stepBack,seek:p.seek,skipToEnd:p.skipToEnd}}const Tx=Z({__name:"GraphControls",props:{canEdit:{type:Boolean}},emits:["generate"],setup(e,{emit:t}){const n=t;return(s,o)=>(w(),Y(xe,{title:"Options"},{default:T(()=>[A(be,{variant:"neutral",class:"w-full",disabled:!e.canEdit,onClick:o[0]||(o[0]=a=>n("generate"))},{default:T(()=>[A(Dt,{name:"shuffle"}),o[1]||(o[1]=D(" New graph ",-1))]),_:1},8,["disabled"]),o[2]||(o[2]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Pick a node in the diagram to set the start point. ",-1))]),_:1}))}}),wo={idle:"idle",frontier:"probe",current:"active",visited:"settled"},Ox={idle:ot.idle,frontier:ot.probe,current:ot.active,visited:ot.settled,considering:ot.probe,accepted:ot.settled,rejected:ot.rejected},Mx={idle:bt.idle,frontier:bt.probe,current:bt.active,visited:bt.settled,considering:bt.probe,accepted:bt.settled,rejected:bt.rejected},jx=kn([{tone:wo.idle,label:"Unvisited"},{tone:wo.frontier,label:"Frontier"},{tone:wo.current,label:"Current"},{tone:wo.visited,label:"Visited"}]),Ix={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},Rx={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},Dx={class:"av-stage flex items-center justify-center rounded-xl bg-surface-alt p-3"},Lx={viewBox:"0 0 400 400",class:"h-full w-full"},Nx=["x1","y1","x2","y2","stroke-width"],Px=["x","y"],Fx=["x","y"],Bx=["onClick"],Hx=["cx","cy","stroke-width"],Vx=["x","y"],Ux=["x","y"],zx={class:"mt-3 text-center text-xs text-ink-faint"},Qu=Z({__name:"GraphCanvas",props:{nodes:{},edges:{},nodeTone:{default:()=>new Map},edgeTone:{default:()=>new Map},nodeBadge:{default:()=>new Map},showWeights:{type:Boolean,default:!1},legend:{default:()=>jx},title:{default:"Graph"},hint:{default:"Click a node to set the traversal start point."},startId:{default:null},canEdit:{type:Boolean,default:!1}},emits:["set-start"],setup(e,{emit:t}){const n=e,s=t,o=$(()=>new Map(n.nodes.map(u=>[u.id,u]))),a=$(()=>{const u=new Map;for(const d of n.edges){const p=o.value.get(d.from),h=o.value.get(d.to);p&&h&&u.set(d.id,{x:(p.x+h.x)/2,y:(p.y+h.y)/2})}return u});function r(u){return Ox[n.nodeTone.get(u)??"idle"]}function i(u){return Mx[n.edgeTone.get(u.id)??"idle"]}function l(u){return n.edgeTone.get(u.id)==="accepted"?3:2}function c(u){n.canEdit&&s("set-start",u)}return(u,d)=>(w(),Y(xe,null,{default:T(()=>[m("div",Ix,[m("h2",Rx,j(e.title),1),A(Pn,{items:e.legend},null,8,["items"])]),m("div",Dx,[(w(),_("svg",Lx,[(w(!0),_(ee,null,ce(e.edges,p=>{var h,v,b,y;return w(),_("line",{key:p.id,x1:(h=o.value.get(p.from))==null?void 0:h.x,y1:(v=o.value.get(p.from))==null?void 0:v.y,x2:(b=o.value.get(p.to))==null?void 0:b.x,y2:(y=o.value.get(p.to))==null?void 0:y.y,"stroke-width":l(p),class:ue(i(p))},null,10,Nx)}),128)),e.showWeights?(w(!0),_(ee,{key:0},ce(e.edges,p=>(w(),_("g",{key:`w-${p.id}`},[p.weight!==void 0&&a.value.get(p.id)?(w(),_(ee,{key:0},[m("rect",{x:a.value.get(p.id).x-10,y:a.value.get(p.id).y-7,width:"20",height:"14",rx:"3",class:"fill-surface-alt"},null,8,Px),m("text",{x:a.value.get(p.id).x,y:a.value.get(p.id).y,"text-anchor":"middle","dominant-baseline":"central",class:"pointer-events-none select-none fill-ink-muted text-[9px] font-semibold"},j(p.weight),9,Fx)],64)):se("",!0)]))),128)):se("",!0),(w(!0),_(ee,null,ce(e.nodes,p=>(w(),_("g",{key:p.id,class:"cursor-pointer",onClick:h=>c(p.id)},[m("circle",{cx:p.x,cy:p.y,r:"16","stroke-width":p.id===e.startId?3:0,class:ue(["transition-colors duration-150 ease-out",[r(p.id),p.id===e.startId?"stroke-accent":"stroke-transparent"]])},null,10,Hx),m("text",{x:p.x,y:p.y,"text-anchor":"middle","dominant-baseline":"central",class:"pointer-events-none select-none fill-ink-inverse text-[10px] font-semibold"},j(p.label),9,Vx),e.nodeBadge.get(p.id)!==void 0?(w(),_("text",{key:0,x:p.x,y:p.y+27,"text-anchor":"middle",class:"pointer-events-none select-none fill-ink-muted stroke-surface-alt text-[9px] font-medium [paint-order:stroke]","stroke-width":"4"},j(e.nodeBadge.get(p.id)),9,Ux)):se("",!0)],8,Bx))),128))]))]),m("p",zx,j(e.hint),1)]),_:1}))}}),qx={class:"grid grid-cols-3 gap-2"},Kx=Z({__name:"GraphStats",props:{visitedCount:{},totalNodes:{},steps:{},elapsedMs:{},status:{}},setup(e){const t=e,n=$(()=>`${(t.elapsedMs/1e3).toFixed(2)}s`),s=$(()=>[{label:"Visited",value:`${t.visitedCount} / ${t.totalNodes}`},{label:"Steps",value:t.steps.toLocaleString()},{label:"Elapsed",value:n.value}]);return(o,a)=>(w(),Y(xe,{title:"Stats"},{header:T(()=>[A(Cn,{status:e.status},null,8,["status"])]),default:T(()=>[m("div",qx,[(w(!0),_(ee,null,ce(s.value,r=>(w(),Y(Ft,{key:r.label,label:r.label,value:r.value},null,8,["label","value"]))),128))])]),_:1}))}}),Wx=Z({__name:"GraphView",setup(e){const t=Ax();return Ae(t.algoKey,()=>{t.isDone.value&&t.reset()}),(n,s)=>(w(),Y(qt,null,{stage:T(()=>[A(Qu,{nodes:f(t).graph.value.nodes,edges:f(t).graph.value.edges,"node-tone":f(t).nodeTone.value,"edge-tone":f(t).edgeTone.value,"start-id":f(t).startId.value,"can-edit":f(t).canEdit.value,onSetStart:s[0]||(s[0]=o=>f(t).setStart(o))},null,8,["nodes","edges","node-tone","edge-tone","start-id","can-edit"])]),transport:T(()=>[A(_n,{speed:f(t).speed.value,"onUpdate:speed":s[1]||(s[1]=o=>f(t).speed.value=o),player:f(t),blocked:f(t).startId.value===null},null,8,["speed","player","blocked"])]),readout:T(()=>[A(Kx,{"visited-count":f(t).stats.visitedCount,"total-nodes":f(t).stats.totalNodes,steps:f(t).stepCount.value,"elapsed-ms":f(t).elapsedMs.value,status:f(t).status.value},null,8,["visited-count","total-nodes","steps","elapsed-ms","status"])]),setup:T(()=>[A(Dn,{modelValue:f(t).algoKey.value,"onUpdate:modelValue":s[2]||(s[2]=o=>f(t).algoKey.value=o),algorithms:f(ca),title:"Traversal Algorithm",disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(Tx,{"can-edit":f(t).canEdit.value,onGenerate:s[3]||(s[3]=o=>f(t).randomizeSeed())},null,8,["can-edit"])]),_:1}))}}),Gx=`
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
`,Yx="<\/script>",Xx=`<!doctype html>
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
${Yx}
</body>
</html>`;function Rs(e){return typeof e=="number"&&Number.isFinite(e)}function Ha(e,t,n){if(e===void 0)return[];if(!Array.isArray(e))return`${n} must be an array of indices`;if(e.length>Zs)return`${n} has too many entries`;const s=[];for(const o of e){if(!Rs(o)||!Number.isInteger(o))return`${n} must contain whole numbers`;if(o<0||o>=t)return`${n} contains index ${o}, outside the array (0..${t-1})`;s.push(o)}return s}function Jx(e){if(e===null||typeof e!="object")return{ok:!1,reason:"step is not an object"};const t=e;if(!Array.isArray(t.array))return{ok:!1,reason:"step.array must be an array"};if(t.array.length>Zs)return{ok:!1,reason:`step.array has ${t.array.length} entries, over the ${Zs} limit`};const n=[];for(const i of t.array){if(!Rs(i))return{ok:!1,reason:"step.array must contain finite numbers"};n.push(i)}const s=Ha(t.comparing,n.length,"step.comparing");if(typeof s=="string")return{ok:!1,reason:s};const o=Ha(t.swapping,n.length,"step.swapping");if(typeof o=="string")return{ok:!1,reason:o};const a=Ha(t.sorted,n.length,"step.sorted");if(typeof a=="string")return{ok:!1,reason:a};if(t.comparisons!==void 0&&!Rs(t.comparisons))return{ok:!1,reason:"step.comparisons must be a number"};if(t.swaps!==void 0&&!Rs(t.swaps))return{ok:!1,reason:"step.swaps must be a number"};const r={array:n,comparing:s,swapping:o,sorted:a,comparisons:Math.max(0,Math.floor(t.comparisons??0)),swaps:Math.max(0,Math.floor(t.swaps??0)),done:t.done===!0};return Rs(t.line)&&t.line>=0&&(r.line=Math.floor(t.line)),{ok:!0,step:r}}class Zu extends Error{constructor(t){super(t),this.name="SandboxError"}}function*Qx(e){for(const t of e)yield t}function Zx(e){const t=e.maxSteps??Jr,n=e.maxMs??Vb,s=e.silenceMs??Ub,o=[];let a=0,r=null;const i=Date.now();let l=null,c=null,u=!1,d,p;const h=new Promise((S,E)=>{d=S,p=E});function v(){var S;if(c!==null&&(clearTimeout(c),c=null),window.removeEventListener("message",x),l){try{(S=l.contentWindow)==null||S.postMessage({type:"sandbox:kill"},"*")}catch{}l.remove(),l=null}}function b(S){u||(u=!0,v(),d({steps:o,reason:S,rejected:a,firstRejectReason:r,elapsedMs:Date.now()-i}))}function y(S){u||(u=!0,v(),p(new Zu(S)))}function g(){c!==null&&clearTimeout(c),c=setTimeout(()=>b("watchdog"),s)}function x(S){if(!l||S.source!==l.contentWindow)return;const E=S.data;if(!(!E||typeof E!="object"||typeof E.type!="string"))switch(g(),E.type){case"sandbox:steps":{if(!Array.isArray(E.steps))return;for(const O of E.steps){const N=Jx(O);if(!N.ok){a+=1,r===null&&(r=N.reason);continue}o.push(N.step)}return}case"sandbox:done":b(E.reason);return;case"sandbox:error":y(E.message||"The sandbox reported an unknown error.");return;default:return}}return window.addEventListener("message",x),l=document.createElement("iframe"),l.setAttribute("sandbox","allow-scripts"),l.setAttribute("aria-hidden","true"),l.setAttribute("title","Algorithm sandbox runner"),l.style.cssText="position:absolute;width:0;height:0;border:0;opacity:0;pointer-events:none;left:-9999px;",l.srcdoc=Xx,l.addEventListener("load",()=>{var S;u||!l||(S=l.contentWindow)==null||S.postMessage({type:"sandbox:run",workerSource:Gx,code:e.code,input:Array.from(e.input,Number),maxSteps:t,maxMs:n,batchSize:zb,arrayCap:Zs},"*")}),document.body.appendChild(l),g(),{result:h,cancel:()=>b("cancelled")}}function e1(e){switch(e.reason){case"watchdog":return"Force-stopped: the snippet stopped responding without yielding anything — that is what a loop with no yield inside it looks like. The worker was terminated; this page was never blocked.";case"step-budget":case"time-budget":return"Stopped at the budget before the snippet yielded a single snapshot.";case"cancelled":return"Cancelled before the snippet yielded anything.";default:return e.rejected>0?`Every snapshot was rejected. First problem: ${e.firstRejectReason}`:"The snippet ran but never yielded a snapshot. Use `yield` to draw a frame."}}function t1(){const e=L(br),t=L(zu),n=L(qu),s=L(Ve()),o=L("idle"),a=L(null),r=L(null),i=jr([]);let l=null;const c=L([]),u=L([]),d=Ne({comparing:[],swapping:[],sorted:[]}),p=Ne({comparisons:0,swaps:0}),h=L(1);function v(){d.comparing=[],d.swapping=[],d.sorted=[]}function b(){p.comparisons=0,p.swaps=0}function y(){const G=it(s.value);c.value=Array.from({length:t.value},()=>G.int(1,99)),u.value=[...c.value],g()}function g(){let G=1;for(const ae of c.value)ae>G&&(G=ae);for(const ae of i.value)for(const R of ae.array)R>G&&(G=R);h.value=G}const x=Sn({speed:n,createGenerator:()=>i.value.length===0?null:(u.value=[...c.value],v(),b(),Qx(i.value)),applyStep:G=>{u.value=G.array,d.comparing=G.comparing,d.swapping=G.swapping,d.sorted=G.sorted,p.comparisons=G.comparisons,p.swaps=G.swaps},clearStep:()=>{u.value=[...c.value],v(),b()}});function S(){i.value=[],x.reset(),g()}function E(){U(),y(),S(),o.value="idle",a.value=null,r.value=null}function O(){s.value=Ve(),E()}async function N(){U(),a.value=null,r.value=null,o.value="executing",i.value=[],x.reset();const G=Zx({code:e.value,input:c.value});l=G;try{const ae=await G.result;if(l!==G)return;if(i.value=ae.steps,r.value=ae,g(),ae.steps.length===0){o.value="error",a.value=e1(ae);return}o.value="ready",x.run()}catch(ae){if(l!==G)return;o.value="error",a.value=ae instanceof Zu?ae.message:"The sandbox failed to start."}finally{l===G&&(l=null)}}function U(){l&&(l.cancel(),l=null)}function F(){e.value=br}const{hydrated:I}=It(Qb({source:e,size:t,speed:n,seed:s})),P=I.has("src");y();const q=$(()=>r.value!==null&&r.value.reason!=="complete"&&i.value.length>0),ke=$(()=>{const G=r.value;if(!G)return null;switch(G.reason){case"complete":return null;case"step-budget":return`Stopped at the ${Jr.toLocaleString()}-step budget — the snippet never finished.`;case"time-budget":return"Stopped at the time budget — the snippet was still running.";case"watchdog":return"Force-stopped: the sandbox went silent, which is what a loop that never yields looks like.";case"cancelled":return"Cancelled.";default:return null}});return{source:e,size:t,speed:n,seed:s,phase:o,error:a,lastRun:r,truncated:q,stopLabel:ke,stepsCollected:$(()=>i.value.length),fromSharedLink:P,array:u,baseArray:c,highlights:d,stats:p,maxValue:h,status:x.status,isRunning:x.isRunning,isPaused:x.isPaused,isDone:x.isDone,canEdit:x.canEdit,elapsedMs:x.elapsedMs,stepCount:x.stepCount,cursor:x.cursor,bufferedCount:x.bufferedCount,fullyBuffered:x.fullyBuffered,current:x.current,canStepBack:x.canStepBack,canStepForward:x.canStepForward,activeLine:$(()=>{var G;return((G=x.current.value)==null?void 0:G.line)??null}),execute:N,cancel:U,regenerate:E,randomizeSeed:O,resetSource:F,run:x.run,pause:x.pause,reset:x.reset,stepForward:x.stepForward,stepBack:x.stepBack,seek:x.seek,skipToEnd:x.skipToEnd}}function Es(){const e=Ur();return $(()=>e.meta.embed===!0)}const n1={class:"relative flex max-h-[420px] min-h-[260px] overflow-hidden rounded-xl bg-surface-alt font-mono text-xs"},s1={"aria-hidden":"true",class:"select-none overflow-hidden border-r border-line bg-surface-alt py-3 text-right",style:{minWidth:"2.75rem"}},o1=["value","disabled"],a1=Z({__name:"CodeEditor",props:{modelValue:{},disabled:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,s=t,o=L(null),a=$(()=>{const d=n.modelValue.split(`
`).length;return Array.from({length:d},(p,h)=>h+1)}),r=L(0);function i(d){r.value=d.target.scrollTop}const l=L(!1);function c(d){if(d.key==="Escape"){l.value=!0;return}if(d.key!=="Tab"||l.value)return;d.preventDefault();const p=o.value;if(!p)return;const{selectionStart:h,selectionEnd:v,value:b}=p,y=`${b.slice(0,h)}  ${b.slice(v)}`;s("update:modelValue",y),requestAnimationFrame(()=>{p.selectionStart=p.selectionEnd=h+2})}function u(d){l.value=!1,s("update:modelValue",d.target.value)}return(d,p)=>(w(),Y(xe,{title:"Your algorithm"},{header:T(()=>[...p[0]||(p[0]=[m("span",{class:"text-[11px] text-ink-faint"}," Tab indents · Esc then Tab to leave ",-1)])]),default:T(()=>[m("div",n1,[m("div",s1,[m("div",{style:At({transform:`translateY(${-r.value}px)`})},[(w(!0),_(ee,null,ce(a.value,h=>(w(),_("div",{key:h,class:"px-2 leading-5 text-ink-faint"},j(h),1))),128))],4)]),m("textarea",{ref_key:"textarea",ref:o,value:e.modelValue,disabled:e.disabled,spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off","aria-label":"Algorithm source code",class:"flex-1 resize-none bg-transparent p-3 leading-5 text-ink outline-none disabled:opacity-60",onInput:u,onKeydown:c,onScroll:i},null,40,o1)])]),_:1}))}}),r1=["open"],i1={class:"flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden"},l1={class:"min-w-0"},c1={class:"block text-xs font-semibold uppercase tracking-wider text-ink-faint"},u1={key:0,class:"mt-1 block text-sm text-ink-muted"},d1={class:"mt-4 border-t border-line pt-4 text-sm"},ro=Z({__name:"AvExplainer",props:{title:{},rememberAs:{},summary:{default:""},startOpen:{type:Boolean,default:!1}},setup(e){const t=e,n=`algoviz-guide-${t.rememberAs}`;function s(){var c;try{const u=localStorage.getItem(n);if(u!==null)return u==="open"}catch{}const l=((c=globalThis.matchMedia)==null?void 0:c.call(globalThis,"(min-width: 1024px)").matches)??!0;return t.startOpen&&l}const o=L(null),a=s();let r=!1;ws(()=>setTimeout(()=>r=!0));function i(){if(!(!r||!o.value))try{localStorage.setItem(n,o.value.open?"open":"closed")}catch{}}return(l,c)=>(w(),_("details",{ref_key:"details",ref:o,class:"av-card group p-4 sm:p-5",open:f(a),onToggle:i},[m("summary",i1,[m("span",l1,[m("span",c1,j(e.title),1),e.summary?(w(),_("span",u1,j(e.summary),1)):se("",!0)]),c[0]||(c[0]=m("span",{class:"shrink-0 text-ink-faint transition-transform group-open:rotate-180","aria-hidden":"true"}," ▾ ",-1))]),m("div",d1,[pn(l.$slots,"default")])],40,r1))}}),p1={class:"mb-4 overflow-x-auto"},h1={class:"w-full border-collapse text-left text-xs"},f1={class:"py-1.5 pr-3 font-mono font-semibold text-ink"},m1={class:"py-1.5 pr-3 font-mono text-ink-faint"},g1={class:"py-1.5 text-ink-muted"},b1={class:"mb-4 list-disc space-y-1.5 pl-5 text-ink-muted"},v1=Z({__name:"SandboxGuide",setup(e){const t=[{name:"array",type:"number[]",note:"Required. The values as they stand right now."},{name:"comparing",type:"number[]",note:"Indices to mark as being compared. Defaults to none."},{name:"swapping",type:"number[]",note:"Indices to mark as swapping."},{name:"sorted",type:"number[]",note:"Indices to mark as sorted — settled for good."},{name:"comparisons",type:"number",note:"Shown in Stats. Your own running count."},{name:"swaps",type:"number",note:"Shown in Stats."},{name:"done",type:"boolean",note:"true on the final snapshot only. Ends the run."}];return(n,s)=>(w(),Y(ro,{"remember-as":"sandbox",title:"How this works",summary:"Write a generator, yield a snapshot per frame. Read this first — the shape is strict.","start-open":""},{default:T(()=>[s[4]||(s[4]=m("p",{class:"mb-3 text-ink-muted"},[D(" Your code runs in a sandboxed frame on its own thread, and everything it "),m("code",{class:"font-mono text-xs"},"yield"),D("s is drawn on the chart to the right. It is the same contract every built-in algorithm here uses, so anything you write plays back with the same scrubber, speed control and step history. ")],-1)),s[5]||(s[5]=m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Required shape ",-1)),s[6]||(s[6]=m("pre",{class:"mb-4 overflow-x-auto rounded-xl bg-surface-alt p-3 font-mono text-[11px] leading-5 text-ink"},[m("code",null,`// name and function* are both required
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
}`)],-1)),s[7]||(s[7]=m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Snapshot fields ",-1)),m("div",p1,[m("table",h1,[m("tbody",null,[(w(),_(ee,null,ce(t,o=>m("tr",{key:o.name,class:"border-b border-line last:border-0"},[m("td",f1,j(o.name),1),m("td",m1,j(o.type),1),m("td",g1,j(o.note),1)])),64))])])]),s[8]||(s[8]=m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Rules worth knowing ",-1)),m("ul",b1,[s[0]||(s[0]=m("li",null,[m("b",null,"JavaScript only."),D(" The runner evaluates JS — other languages and WebAssembly are not supported. ")],-1)),s[1]||(s[1]=m("li",null,[D(" Highlight indices must be whole numbers "),m("b",null,"inside"),D(" the array. An out-of-range index is rejected rather than clamped, because a clamped index quietly highlights the wrong bar. ")],-1)),s[2]||(s[2]=m("li",null," A rejected snapshot is skipped and reported in the Sandbox panel with the reason — the run keeps going. ",-1)),s[3]||(s[3]=m("li",null,[D(" Helper functions are fine. Only "),m("code",{class:"font-mono text-xs"},"run"),D(" is special. ")],-1)),m("li",null," Limits: "+j(f(Jr).toLocaleString())+" snapshots per run, arrays up to "+j(f(Zs))+" entries (the size slider stops at "+j(f(Qr))+"). ",1)]),s[9]||(s[9]=m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why it is safe to run a link someone sent you ",-1)),s[10]||(s[10]=m("p",{class:"mb-2 text-ink-muted"}," Code executes inside an isolated frame with no access to this page — not its DOM, its storage, or its cookies — and on a separate thread, so even an infinite loop cannot freeze the tab. A run that stops responding is terminated automatically. ",-1)),s[11]||(s[11]=m("p",{class:"text-ink-faint"},[D(" One honest limitation: isolation stops shared code touching "),m("em",null,"this app"),D(", but it can still make network requests, the same as any script on any page you open. Treat a shared snippet the way you would treat any link. ")],-1))]),_:1}))}}),y1={class:"flex flex-col gap-3"},w1={class:"grid grid-cols-2 gap-2"},x1={class:"grid grid-cols-2 gap-2"},k1=Z({__name:"SandboxControls",props:bn({executing:{type:Boolean},canEdit:{type:Boolean},seed:{}},{size:{required:!0},sizeModifiers:{}}),emits:bn(["execute","cancel","randomize","reset-source","update:seed"],["update:size"]),setup(e,{emit:t}){const n=es(e,"size"),s=t;function o(a){const r=Number(a);Number.isInteger(r)&&s("update:seed",r)}return(a,r)=>(w(),Y(xe,{title:"Run"},{default:T(()=>[m("div",y1,[m("div",w1,[A(be,{variant:"primary",class:"col-span-2",disabled:e.executing,onClick:r[0]||(r[0]=i=>s("execute"))},{default:T(()=>[D(j(e.executing?"Running in sandbox…":"▶ Run in sandbox"),1)]),_:1},8,["disabled"]),e.executing?(w(),Y(be,{key:0,variant:"danger",class:"col-span-2",onClick:r[1]||(r[1]=i=>s("cancel"))},{default:T(()=>[...r[5]||(r[5]=[D(" Stop ",-1)])]),_:1})):se("",!0)]),A(xt,{modelValue:n.value,"onUpdate:modelValue":r[2]||(r[2]=i=>n.value=i),label:"Input size",min:f(Uu),max:f(Qr),disabled:!e.canEdit||e.executing},null,8,["modelValue","min","max","disabled"]),A(Et,{label:"Seed",monospace:"","model-value":String(e.seed),disabled:!e.canEdit||e.executing,"onUpdate:modelValue":o},null,8,["model-value","disabled"]),m("div",x1,[A(be,{variant:"quiet",disabled:!e.canEdit||e.executing,onClick:r[3]||(r[3]=i=>s("randomize"))},{default:T(()=>[...r[6]||(r[6]=[D(" New seed ",-1)])]),_:1},8,["disabled"]),A(be,{variant:"quiet",disabled:e.executing,onClick:r[4]||(r[4]=i=>s("reset-source"))},{default:T(()=>[...r[7]||(r[7]=[D(" Starter code ",-1)])]),_:1},8,["disabled"])])])]),_:1}))}}),S1={key:0,class:"mb-3 rounded-lg bg-accent-soft px-3 py-2 text-xs text-accent"},$1={key:1,class:"text-sm text-danger"},E1={key:0,class:"mb-2 text-sm text-warn"},_1={key:1,class:"nums text-sm text-ink-muted"},C1={key:0},A1={key:2,class:"text-sm text-ink-muted"},T1={key:3,class:"nums mt-2 text-xs text-warn"},O1=Z({__name:"SandboxStatus",props:{phase:{},error:{},stopLabel:{},stepsCollected:{},rejected:{},firstRejectReason:{},elapsedMs:{},fromSharedLink:{type:Boolean}},setup(e){const t=e,n=$(()=>t.phase==="error"?"error":t.stopLabel||t.rejected>0?"warn":t.phase==="ready"?"ok":"idle"),s=$(()=>({idle:"bg-surface-alt text-ink-muted",ok:"bg-ok-soft text-ok-ink",warn:"bg-warn-soft text-warn-ink",error:"bg-danger-soft text-danger-ink"})[n.value]);return(o,a)=>(w(),Y(xe,{title:"Sandbox"},{header:T(()=>[m("span",{class:ue(["rounded-full px-2.5 py-0.5 text-xs font-semibold",s.value])},j(e.phase==="executing"?"Executing":e.phase==="ready"?"Isolated · OK":e.phase==="error"?"Failed":"Idle"),3)]),default:T(()=>[e.fromSharedLink?(w(),_("p",S1," This code came from a shared link. It runs in an isolated frame with no access to this page, but it is not code you wrote. ")):se("",!0),e.error?(w(),_("p",$1,j(e.error),1)):(w(),_(ee,{key:2},[e.stopLabel?(w(),_("p",E1,j(e.stopLabel),1)):se("",!0),e.phase==="ready"?(w(),_("p",_1,[D(" Collected "+j(e.stepsCollected.toLocaleString())+" snapshots",1),e.elapsedMs!==null?(w(),_("span",C1," in "+j((e.elapsedMs/1e3).toFixed(2))+"s",1)):se("",!0),a[0]||(a[0]=D(". ",-1))])):e.phase==="idle"?(w(),_("p",A1," Your code runs in a sandboxed frame on its own thread. It can draw bars; it cannot reach this page. ")):se("",!0),e.rejected>0?(w(),_("p",T1,j(e.rejected.toLocaleString())+" snapshot"+j(e.rejected===1?"":"s")+" rejected before rendering — "+j(e.firstRejectReason),1)):se("",!0)],64))]),_:1}))}}),M1={class:"flex flex-col gap-4"},j1=Z({__name:"SandboxView",setup(e){const t=t1(),n=Es();Ae([t.size,t.seed],()=>{t.phase.value!=="executing"&&t.regenerate()}),ws(()=>{t.fromSharedLink&&t.execute()});const s={...t,canStepForward:$(()=>t.stepsCollected.value>0&&t.canStepForward.value),run:()=>{t.stepsCollected.value>0?t.run():t.execute()}},o=$(()=>{var i;return((i=t.lastRun.value)==null?void 0:i.elapsedMs)??null}),a=$(()=>{var i;return((i=t.lastRun.value)==null?void 0:i.rejected)??0}),r=$(()=>{var i;return((i=t.lastRun.value)==null?void 0:i.firstRejectReason)??null});return(i,l)=>(w(),Y(qt,{"wide-setup":""},{stage:T(()=>[A(zs,{title:"Your algorithm",array:f(t).array.value,comparing:f(t).highlights.comparing,swapping:f(t).highlights.swapping,sorted:f(t).highlights.sorted,"max-value":f(t).maxValue.value},null,8,["array","comparing","swapping","sorted","max-value"])]),transport:T(()=>[A(_n,{speed:f(t).speed.value,"onUpdate:speed":l[0]||(l[0]=c=>f(t).speed.value=c),player:s,blocked:f(t).phase.value==="executing"},null,8,["speed","blocked"])]),readout:T(()=>[m("div",M1,[A(O1,{phase:f(t).phase.value,error:f(t).error.value,"stop-label":f(t).stopLabel.value,"steps-collected":f(t).stepsCollected.value,rejected:a.value,"first-reject-reason":r.value,"elapsed-ms":o.value,"from-shared-link":f(t).fromSharedLink},null,8,["phase","error","stop-label","steps-collected","rejected","first-reject-reason","elapsed-ms","from-shared-link"]),A(Eo,{comparisons:f(t).stats.comparisons,swaps:f(t).stats.swaps,steps:f(t).stepCount.value,"elapsed-ms":f(t).elapsedMs.value,status:f(t).status.value},null,8,["comparisons","swaps","steps","elapsed-ms","status"])])]),setup:T(()=>[A(a1,{modelValue:f(t).source.value,"onUpdate:modelValue":l[1]||(l[1]=c=>f(t).source.value=c),disabled:f(t).phase.value==="executing"},null,8,["modelValue","disabled"]),A(k1,{size:f(t).size.value,"onUpdate:size":l[2]||(l[2]=c=>f(t).size.value=c),executing:f(t).phase.value==="executing","can-edit":f(t).canEdit.value,seed:f(t).seed.value,onExecute:l[3]||(l[3]=c=>f(t).execute()),onCancel:l[4]||(l[4]=c=>f(t).cancel()),onRandomize:l[5]||(l[5]=c=>f(t).randomizeSeed()),onResetSource:l[6]||(l[6]=c=>f(t).resetSource()),"onUpdate:seed":l[7]||(l[7]=c=>f(t).seed.value=c)},null,8,["size","executing","can-edit","seed"]),f(n)?se("",!0):(w(),Y(v1,{key:0}))]),_:1}))}}),I1=5e3,R1=2e3;function D1(e){let t=e.reduce((s,o)=>s+o,0),n=1;for(const s of e){let o=1;for(let a=1;a<=s;a++)o=o*(t-s+a)/a;if(t-=s,n*=o,!Number.isFinite(n)||n>Number.MAX_SAFE_INTEGER)return 1/0}return Math.round(n)}function L1(e){const t=e.reduce((r,i)=>r+i,0),n=[],s=e.map(()=>0),o=[];function a(){if(o.length===t){n.push([...o]);return}for(let r=0;r<e.length;r++)s[r]>=e[r]||(s[r]+=1,o.push(r),a(),o.pop(),s[r]-=1)}return a(),n}function N1(e,t){const n=[...e],s=e.reduce((a,r)=>a+r,0),o=[];for(let a=0;a<s;a++){const r=[];for(let l=0;l<n.length;l++)for(let c=0;c<n[l];c++)r.push(l);const i=t.pick(r);if(i===void 0)break;n[i]-=1,o.push(i)}return o}function P1(e,t){const n=Xr(e),s=t.threshold??I1,o=t.sampleCount??R1,a=D1(n),r=a<s?L1(n):F1(n,t.seed,o),i=a<s?"exhaustive":"sampled",l=r.map(c=>Nb(e,c));return{mode:i,totalCount:a,checkedCount:l.length,outcomes:l,violatingCount:l.filter(c=>c.violates).length}}function F1(e,t,n){const s=it(t),o=new Set,a=[];for(let r=0;r<n;r++){const i=N1(e,s),l=i.join(",");o.has(l)||(o.add(l),a.push(i))}return a}function B1(){const e=L(yu),t=L(60),n=L(Ve()),s=L([]),o=$(()=>Qs[e.value]),a=jr(null);function r(){a.value=P1(o.value,{seed:n.value})}const i=$(()=>{var F;return((F=a.value)==null?void 0:F.outcomes.filter(I=>I.violates))??[]}),l=$(()=>{var F;return((F=a.value)==null?void 0:F.outcomes.filter(I=>!I.violates))??[]}),c=$(()=>{if(!a.value||s.value.length===0)return null;const F=s.value.join(",");return a.value.outcomes.find(I=>I.schedule.join(",")===F)??null}),u=L([]),d=L({}),p=L({}),h=L(null),v=L(!1),b=Ne({executed:0,total:0});function y(){return o.value.createState().threads}function g(){const F=o.value.createState();u.value=F.threads,d.value={...F.shared},p.value={...F.locks},h.value=null,v.value=!1,b.executed=0,b.total=s.value.length}const x=Sn({speed:t,createGenerator:()=>s.value.length===0?null:(g(),Hu(o.value,s.value)),applyStep:(F,I)=>{u.value=F.threads,d.value=F.sharedMem,p.value=F.lockOwners,h.value=F.lastAction,v.value=F.violated,b.executed=I+1},clearStep:g});function S(F){var P;if(!gr(o.value,F))return!1;s.value=[...F],x.reset();const I=(P=a.value)==null?void 0:P.outcomes.find(q=>q.schedule.join(",")===F.join(","));return I&&I.violates&&(x.stepForward(),x.seek(I.firstViolationIndex)),!0}function E(F=!1){var P;if(r(),b.total=0,F&&s.value.length>0&&gr(o.value,s.value)){S(s.value);return}const I=i.value[0]??((P=a.value)==null?void 0:P.outcomes[0]);I?S(I.schedule):(s.value=[],g())}function O(){n.value=Ve()}const{hydrated:N}=It(Zb({scenarioKey:e,speed:t,seed:n,schedule:s},()=>o.value));E(N.has("sched")),Ae(e,()=>{s.value=[],E()}),Ae(n,()=>E());const U=$(()=>{const F=a.value;if(!F)return"";const I=F.violatingCount.toLocaleString();if(F.mode==="exhaustive")return`Checked all ${F.checkedCount.toLocaleString()} possible interleavings — ${I} break the invariant.`;const P=Number.isFinite(F.totalCount)?F.totalCount.toLocaleString():"astronomically many";return`Sampled ${F.checkedCount.toLocaleString()} of ${P} possible interleavings — ${I} of those break the invariant.`});return{scenarioKey:e,scenario:o,speed:t,seed:n,schedule:s,search:a,violating:i,clean:l,selected:c,summary:U,threads:u,sharedMem:d,lockOwners:p,lastAction:h,violatedNow:v,stats:b,idleThreads:y,status:x.status,isRunning:x.isRunning,isPaused:x.isPaused,isDone:x.isDone,canEdit:x.canEdit,elapsedMs:x.elapsedMs,stepCount:x.stepCount,cursor:x.cursor,bufferedCount:x.bufferedCount,fullyBuffered:x.fullyBuffered,current:x.current,canStepBack:x.canStepBack,canStepForward:x.canStepForward,analyse:E,selectSchedule:S,randomizeSeed:O,run:x.run,pause:x.pause,reset:x.reset,stepForward:x.stepForward,stepBack:x.stepBack,seek:x.seek,skipToEnd:x.skipToEnd}}const H1={class:"flex flex-col gap-2"},V1={class:"block"},U1={class:"block font-semibold"},z1={class:"block text-[11px] opacity-80"},q1={class:"mt-3 rounded-lg bg-warn-soft px-3 py-2 text-xs text-warn-ink"},K1={class:"mt-4 flex flex-col gap-3"},W1=Z({__name:"ConcurrencyControls",props:bn({canEdit:{type:Boolean},seed:{}},{scenario:{required:!0},scenarioModifiers:{}}),emits:bn(["randomize","update:seed"],["update:scenario"]),setup(e,{emit:t}){const n=es(e,"scenario"),s=t,o=Object.entries(Qs);function a(r){const i=Number(r);Number.isInteger(i)&&s("update:seed",i)}return(r,i)=>(w(),Y(xe,{title:"Scenario"},{default:T(()=>[m("div",H1,[(w(!0),_(ee,null,ce(f(o),([l,c])=>(w(),Y(be,{key:l,variant:"selector",class:"text-left",active:n.value===l,disabled:!e.canEdit,onClick:u=>n.value=l},{default:T(()=>[m("span",V1,[m("span",U1,j(c.name),1),m("span",z1,j(c.description),1)])]),_:2},1032,["active","disabled","onClick"]))),128))]),m("p",q1,j(f(Qs)[n.value].bug),1),m("div",K1,[A(Et,{label:"Seed",monospace:"","model-value":String(e.seed),disabled:!e.canEdit,"onUpdate:modelValue":a},null,8,["model-value","disabled"]),A(be,{variant:"quiet",disabled:!e.canEdit,onClick:i[0]||(i[0]=l=>s("randomize"))},{default:T(()=>[...i[1]||(i[1]=[D("New seed",-1)])]),_:1},8,["disabled"]),i[2]||(i[2]=m("p",{class:"text-[11px] text-ink-faint"}," The seed only matters once a scenario is too large to check exhaustively — then it picks which interleavings get sampled. ",-1))])]),_:1}))}}),G1=Z({__name:"ConcurrencyGuide",setup(e){return(t,n)=>(w(),Y(ro,{"remember-as":"concurrency",title:"How to read this",summary:"Same code, different orderings. Some orderings are buggy — this finds which.","start-open":""},{default:T(()=>[...n[0]||(n[0]=[m("p",{class:"mb-3 text-ink-muted"},[D(" Two threads run at the same time, so their instructions can land in many different orders. The code never changes; only the "),m("em",null,"ordering"),D(" does. Most concurrency bugs are orderings that happen to be rare — which is exactly why they survive testing and surface in production. This page enumerates the orderings instead of waiting to get unlucky. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Reading an interleaving ",-1),m("p",{class:"mb-3 text-ink-muted"},[D(" Each chip is one complete ordering, written as letters: "),m("code",{class:"font-mono text-xs"},"A"),D(" means T0 takes its next step, "),m("code",{class:"font-mono text-xs"},"B"),D(" means T1 does. So "),m("code",{class:"font-mono text-xs"},"ABABAB"),D(" is strict alternation, and "),m("code",{class:"font-mono text-xs"},"AAABBB"),D(" is T0 finishing completely before T1 starts. "),m("span",{class:"font-semibold text-danger"},"Chips that break the invariant are marked"),D("; click any chip to load it, and playback jumps straight to the step where it first goes wrong. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," The two scenarios ",-1),m("ul",{class:"mb-4 space-y-2 text-ink-muted"},[m("li",null,[m("b",null,"Racy counter."),D(),m("code",{class:"font-mono text-xs"},"counter = counter + 1"),D(" is three machine steps, not one: read, add, write. If both threads read before either writes, they both compute the same value and one increment vanishes. Only the two orderings where one thread finishes first are safe. ")]),m("li",null,[m("b",null,"Mutex violation."),D(" Checking whether a lock is free and taking it are separate steps, so both threads can see it free and both walk in. Watch for two lanes showing "),m("em",null,"in critical section"),D(" at once — and note the state looks perfectly fine again by the last step, which is why this bug is so hard to catch after the fact. ")])],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," “Checked all” vs “sampled” ",-1),m("p",{class:"mb-2 text-ink-muted"},[D(" The number of orderings explodes as threads and instructions grow — two threads of three steps is 20, but five threads of four is over 300 billion. When the total is small enough, every single ordering is executed and checked, and the panel says "),m("b",null,"checked all N"),D(". When it is not, orderings are sampled instead and the panel says so. Both scenarios here are small enough to check exhaustively, so nothing is being missed. ")],-1),m("p",{class:"text-ink-faint"}," The seed only matters in sampled mode, where it decides which orderings get drawn. Sharing the URL reproduces the exact interleaving you are looking at. ",-1)])]),_:1}))}}),Y1={class:"mb-3 text-xs text-ink-muted"},X1={class:"-m-1 flex max-h-52 flex-wrap gap-1.5 overflow-y-auto p-1",role:"listbox"},J1=["aria-selected","title","onClick"],Q1={key:0,class:"nums mt-2 text-xs text-ink-faint"},Z1=Z({__name:"ScheduleList",props:{outcomes:{},selected:{},summary:{},limit:{default:240}},emits:["select"],setup(e,{emit:t}){const n=e,s=t,o=$(()=>n.selected.join(",")),a=$(()=>[...n.outcomes].sort((c,u)=>Number(u.violates)-Number(c.violates))),r=$(()=>a.value.slice(0,n.limit)),i=$(()=>Math.max(0,a.value.length-r.value.length));function l(c){return c.map(u=>String.fromCharCode(65+u)).join("")}return(c,u)=>(w(),Y(xe,{title:"Interleavings"},{default:T(()=>[m("p",Y1,j(e.summary),1),m("div",X1,[(w(!0),_(ee,null,ce(r.value,d=>(w(),_("button",{key:d.schedule.join(","),type:"button",role:"option","aria-selected":d.schedule.join(",")===o.value,title:d.violates?"Breaks the invariant":"Invariant holds throughout",class:ue(["rounded-lg border px-2 py-1 font-mono text-[11px] font-semibold transition-colors",[d.violates?"border-danger/40 bg-danger-soft text-danger hover:border-danger":"border-line text-ink-muted hover:border-accent",d.schedule.join(",")===o.value?"outline outline-2 outline-offset-1 outline-accent":""]]),onClick:p=>s("select",d.schedule)},j(l(d.schedule)),11,J1))),128))]),i.value>0?(w(),_("p",Q1," + "+j(i.value.toLocaleString())+" more not shown. ",1)):se("",!0),u[0]||(u[0]=m("p",{class:"mt-3 text-[11px] text-ink-faint"}," Each letter is a thread taking one step. A = T0, B = T1. ",-1))]),_:1}))}}),ek={class:"mb-4 text-xs text-ink-faint"},tk={class:"flex flex-col gap-3"},nk={class:"flex items-center gap-2"},sk={class:"font-mono text-xs font-bold text-ink-muted"},ok={class:"flex gap-1.5 overflow-x-auto pb-1"},ak={class:"mt-4 border-t border-line pt-3"},rk={class:"flex flex-wrap gap-2"},ik={key:0,class:"mt-3 font-mono text-xs text-ink-faint"},lk=Z({__name:"ThreadLanes",props:{scenario:{},threads:{},sharedMem:{},lockOwners:{},lastAction:{},violated:{type:Boolean}},setup(e){const t=e,n=$(()=>t.scenario.threads.map((i,l)=>{var u;const c=t.threads[l];return{name:i.name,instructions:i.instructions,pc:(c==null?void 0:c.pc)??0,status:(c==null?void 0:c.status)??"ready",locals:(c==null?void 0:c.locals)??{},activeIndex:((u=t.lastAction)==null?void 0:u.threadId)===l&&c?c.pc-1:-1}})),s=$(()=>Object.entries(t.sharedMem)),o=$(()=>Object.entries(t.lockOwners));function a(i,l){const c=n.value[i];return l===c.activeIndex?c.status==="critical"?`${Ye.blocked} ${wt.blocked} ${In.blocked}`:`${Ye.active} ${wt.active} ${In.active}`:l<c.pc?`${Ye.settled} ${wt.settled} ${In.settled}`:`${Ye.idle} ${In.idle}`}const r={ready:"bg-surface-alt text-ink-muted",critical:"bg-danger-soft text-danger-ink",done:"bg-ok-soft text-ok-ink"};return(i,l)=>(w(),Y(xe,{title:"Threads"},{header:T(()=>[m("span",{class:ue(["rounded-full px-2.5 py-0.5 text-xs font-semibold",e.violated?"bg-danger-soft text-danger-ink":"bg-ok-soft text-ok-ink"])},j(e.violated?"✕ invariant broken":"✓ invariant holds"),3)]),default:T(()=>[m("p",ek,j(e.scenario.invariant.label),1),m("div",tk,[(w(!0),_(ee,null,ce(n.value,(c,u)=>(w(),_("div",{key:c.name,class:"flex flex-col gap-1.5"},[m("div",nk,[m("span",sk,j(c.name),1),m("span",{class:ue(["rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",r[c.status]])},j(c.status==="critical"?"in critical section":c.status),3),(w(!0),_(ee,null,ce(c.locals,(d,p)=>(w(),_("span",{key:p,class:"font-mono text-[11px] text-ink-faint"},j(p)+"="+j(d),1))),128))]),m("div",ok,[(w(!0),_(ee,null,ce(c.instructions,(d,p)=>(w(),_("span",{key:p,class:ue(["whitespace-nowrap rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition-colors",a(u,p)])},j(d.label),3))),128))])]))),128))]),m("div",ak,[m("div",rk,[(w(!0),_(ee,null,ce(s.value,([c,u])=>(w(),_("span",{key:c,class:"rounded-lg bg-surface-alt px-2.5 py-1.5 font-mono text-xs text-ink-muted"},j(c)+": "+j(u),1))),128)),(w(!0),_(ee,null,ce(o.value,([c,u])=>(w(),_("span",{key:c,class:ue(["rounded-lg px-2.5 py-1.5 font-mono text-xs",u===null?"bg-surface-alt text-ink-muted":"bg-warn-soft text-warn-ink"])}," lock "+j(c)+": "+j(u===null?"free":`held by T${u}`),3))),128))]),e.lastAction?(w(),_("p",ik," T"+j(e.lastAction.threadId)+" ran “"+j(e.lastAction.instruction)+"” ",1)):se("",!0)])]),_:1}))}}),ck={class:"mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4"},uk={class:"text-sm text-ink-muted"},dk=Z({__name:"ConcurrencyView",setup(e){const t=B1(),n=Es(),s=$(()=>t.selected.value),o=$(()=>{const l=s.value;return l?l.violates?`This ordering breaks the invariant, first at step ${l.firstViolationIndex+1}.`:"This ordering is safe — the invariant holds at every step.":"No interleaving selected."}),a=$(()=>{var l;return(l=s.value)!=null&&l.violates?"error":"running"}),r=$(()=>{var l;return(l=s.value)!=null&&l.violates?"Buggy ordering":"Safe ordering"}),i=$(()=>{var l,c,u;return[{label:"Step",value:`${t.stats.executed} / ${t.stats.total}`},{label:"Broken",value:(((l=t.search.value)==null?void 0:l.violatingCount)??0).toLocaleString()},{label:"Checked",value:(((c=t.search.value)==null?void 0:c.checkedCount)??0).toLocaleString()},{label:"Coverage",value:((u=t.search.value)==null?void 0:u.mode)==="exhaustive"?"all":"sampled"}]});return(l,c)=>(w(),Y(qt,null,{stage:T(()=>[A(lk,{scenario:f(t).scenario.value,threads:f(t).threads.value,"shared-mem":f(t).sharedMem.value,"lock-owners":f(t).lockOwners.value,"last-action":f(t).lastAction.value,violated:f(t).violatedNow.value},null,8,["scenario","threads","shared-mem","lock-owners","last-action","violated"])]),transport:T(()=>[A(_n,{speed:f(t).speed.value,"onUpdate:speed":c[0]||(c[0]=u=>f(t).speed.value=u),player:f(t),blocked:f(t).schedule.value.length===0},null,8,["speed","player","blocked"])]),readout:T(()=>[A(xe,{title:"Search"},{header:T(()=>[A(Cn,{status:a.value,label:r.value},null,8,["status","label"])]),default:T(()=>[m("div",ck,[(w(!0),_(ee,null,ce(i.value,u=>(w(),Y(Ft,{key:u.label,label:u.label,value:u.value},null,8,["label","value"]))),128))]),m("p",uk,j(o.value),1)]),_:1})]),setup:T(()=>[A(W1,{scenario:f(t).scenarioKey.value,"onUpdate:scenario":c[1]||(c[1]=u=>f(t).scenarioKey.value=u),"can-edit":f(t).canEdit.value,seed:f(t).seed.value,onRandomize:c[2]||(c[2]=u=>f(t).randomizeSeed()),"onUpdate:seed":c[3]||(c[3]=u=>f(t).seed.value=u)},null,8,["scenario","can-edit","seed"]),f(n)?se("",!0):(w(),Y(G1,{key:0}))]),details:T(()=>{var u;return[A(Z1,{outcomes:((u=f(t).search.value)==null?void 0:u.outcomes)??[],selected:f(t).schedule.value,summary:f(t).summary.value,onSelect:c[4]||(c[4]=d=>f(t).selectSchedule(d))},null,8,["outcomes","selected","summary"])]}),_:1}))}}),pk={key:0,class:"text-sm text-ink-muted"},hk={key:1,class:"space-y-3"},fk={key:0,class:"text-sm text-ink-muted"},mk={key:1,class:"break-words rounded-xl bg-surface-alt p-3 font-mono text-sm text-ink sm:text-base"},gk={key:2,class:"space-y-1.5 text-sm"},bk={class:"text-ink-muted"},ei=Z({__name:"AvStepInspector",props:{title:{default:"Why this step"},headline:{default:null},formula:{default:null},rows:{default:()=>[]},empty:{default:"Run a step to see how it was computed."}},setup(e){const t=e,n={neutral:"text-ink",good:"text-ok-ink",warn:"text-warn-ink",bad:"text-danger-ink"};function s(a){return n[a??"neutral"]}const o=$(()=>!t.headline&&!t.formula&&t.rows.length===0);return(a,r)=>(w(),Y(xe,{title:e.title},{default:T(()=>[o.value?(w(),_("p",pk,j(e.empty),1)):(w(),_("div",hk,[e.headline?(w(),_("p",fk,j(e.headline),1)):se("",!0),e.formula?(w(),_("div",mk,j(e.formula),1)):se("",!0),e.rows.length?(w(),_("dl",gk,[(w(!0),_(ee,null,ce(e.rows,i=>(w(),_("div",{key:i.label,class:"flex items-center justify-between gap-3"},[m("dt",bk,j(i.label),1),m("dd",{class:ue(["break-words text-right font-mono",s(i.tone)])},j(i.value),3)]))),128))])):se("",!0)]))]),_:1},8,["title"]))}}),vk=Z({__name:"DpGuide",setup(e){return(t,n)=>(w(),Y(ro,{"remember-as":"dp",title:"How to read this",summary:"Every cell is a smaller version of the same question, answered once and reused.","start-open":""},{default:T(()=>[...n[0]||(n[0]=[m("p",{class:"mb-3 text-ink-muted"},[D(" A dynamic programming table is a list of subproblems with their answers written down. Each cell asks a smaller version of the same question — "),m("em",null,"what is the best I can do with the first 3 items and a capacity of 5?"),D(" — and the recurrence at the top of the table says how to answer it using cells that are already filled in. Nothing is ever computed twice, which is the entire trick: the naive recursion asks the same subproblem over and over, and the table simply refuses to. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Reading the arrows ",-1),m("p",{class:"mb-3 text-ink-muted"},[D(" The "),m("span",{class:"font-semibold text-tone-active-ink"},"cell being computed right now"),D(" is highlighted. The "),m("span",{class:"font-semibold text-tone-trace-ink"},"cells its recurrence read"),D(" are highlighted too, and an arrow runs from each of them into it. Where the recurrence has to "),m("em",null,"choose"),D(" — take the item or skip it, insert or delete or substitute — the "),m("span",{class:"font-semibold text-tone-active-ink"},"chosen branch"),D(" is drawn thicker, and the others stay thin. That thicker arrow is the decision the traceback will later follow back. ")],-1),m("p",{class:"mb-3 text-ink-muted"},[D(" Hover any cell — filled or not, at any point in the run — to see the arrows for "),m("em",null,"that"),D(" cell instead, drawn dashed. They come from the same function the animation uses, so what you see on hover is exactly what the algorithm would read. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," The traceback ",-1),m("p",{class:"mb-3 text-ink-muted"},[D(" Filling the table answers the question with a "),m("em",null,"number"),D(": the length of the longest common subsequence, the cost of the cheapest parenthesisation. It does not, by itself, tell you "),m("em",null,"which"),D(" subsequence or "),m("em",null,"which"),D(" parenthesisation. The "),m("span",{class:"font-semibold text-tone-trace-ink"},"traceback path"),D(" is the second pass that recovers it, walking backwards from the answer cell and, at each step, asking which branch won there. That is why the traceback lights up a thin path through a large table — most of the cells were needed to be sure, but only a few are part of the answer. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Cells versus calls ",-1),m("p",{class:"text-ink-faint"},[D(" The stats panel counts both: the cells this table costs, and the calls the naive recursion would have made on the same input. Fibonacci at n = 40 is 41 cells against 331 million calls. The call counts are exact, not estimated — and where one grows past what a JavaScript number can hold exactly, it is shown as a lower bound ("),m("code",{class:"font-mono text-xs"},"> 9.0e15"),D(") rather than as a wrong-looking round number. ")],-1)])]),_:1}))}}),yk={class:"space-y-4"},wk={class:"text-xs text-ink-faint"},xk={key:0,class:"mt-3 text-xs text-danger"},kk={key:1,class:"mt-3 text-xs text-ink-faint"},Sk={class:"mt-4"},$k=Z({__name:"DpInputPanel",props:{algoKey:{},input:{},canEdit:{type:Boolean}},emits:["update:input","shuffle"],setup(e,{emit:t}){const n=e,s=t,o=Ne({n:12,coins:"",amount:11,values:"",weights:"",itemValues:"",capacity:9,a:"",b:"",dims:""});let a="";const r=$(()=>Zt[n.algoKey]),i=$(()=>su(r.value,n.input)),l=$(()=>r.value.kind),c=$(()=>{const g=i.value.axes.colTitle||"size";return g.charAt(0).toUpperCase()+g.slice(1)}),u=$(()=>{const{rows:g,cols:x}=i.value.dims;return{rows:g,cols:x,cells:g*x}});function d(){const g=Un(o.weights,{min:1,max:99,maxLength:30});if(g.error)return{items:null,error:g.error};const S=o.itemValues.trim()===""?{values:g.values.map(()=>0),error:null}:Un(o.itemValues,{min:0,max:999,maxLength:30});return S.error?{items:null,error:S.error}:S.values.length!==g.values.length?{items:null,error:`Give one value per weight — ${g.values.length} weights, ${S.values.length} values.`}:{items:g.values.map((E,O)=>({weight:E,value:S.values[O]})),error:null}}const p=$(()=>{switch(l.value){case"scalar":return{input:{kind:"scalar",n:o.n},error:null};case"coins":{const g=Un(o.coins,{min:1,max:99,maxLength:8});return g.error?{input:null,error:g.error}:{input:{kind:"coins",coins:g.values,amount:o.amount},error:null}}case"sequence":{const g=Un(o.values,{min:1,max:99,maxLength:40});return g.error?{input:null,error:g.error}:{input:{kind:"sequence",values:g.values},error:null}}case"items":{const{items:g,error:x}=d();return g===null?{input:null,error:x}:{input:{kind:"items",items:g,capacity:o.capacity},error:null}}case"strings2":return{input:{kind:"strings2",a:o.a,b:o.b},error:null};case"chain":{const g=Un(o.dims,{min:1,max:999,maxLength:31});return g.error?{input:null,error:g.error}:{input:{kind:"chain",dims:g.values},error:null}}}return{input:null,error:null}}),h=$(()=>p.value.error!==null?p.value.error:p.value.input===null?null:Po(r.value,p.value.input));function v(){const g=p.value.input;g!==null&&Po(r.value,g)===null&&(a=Us(g),s("update:input",g))}function b(g,x){o[g]=x,v()}function y(g){switch(g.kind){case"scalar":o.n=g.n;break;case"coins":o.coins=g.coins.join(", "),o.amount=g.amount;break;case"sequence":o.values=g.values.join(", ");break;case"items":o.weights=g.items.map(x=>x.weight).join(", "),o.itemValues=g.items.map(x=>x.value).join(", "),o.capacity=g.capacity;break;case"strings2":o.a=g.a,o.b=g.b;break;case"chain":o.dims=g.dims.join(", ");break}a=Us(g)}return Ae(()=>n.input,g=>{Us(g)!==a&&y(g)},{immediate:!0,deep:!0}),(g,x)=>(w(),Y(xe,{title:"Input"},{default:T(()=>[m("div",yk,[l.value==="scalar"?(w(),Y(xt,{key:0,label:"n","model-value":o.n,min:0,max:40,disabled:!e.canEdit,"onUpdate:modelValue":x[0]||(x[0]=S=>b("n",S))},null,8,["model-value","disabled"])):l.value==="coins"?(w(),_(ee,{key:1},[A(Et,{label:"Coin values",placeholder:"1, 3, 4",monospace:"","model-value":o.coins,disabled:!e.canEdit,"onUpdate:modelValue":x[1]||(x[1]=S=>b("coins",S))},null,8,["model-value","disabled"]),A(xt,{label:c.value,"model-value":o.amount,min:0,max:60,disabled:!e.canEdit,"onUpdate:modelValue":x[2]||(x[2]=S=>b("amount",S))},null,8,["label","model-value","disabled"])],64)):l.value==="sequence"?(w(),Y(Et,{key:2,label:"Sequence",placeholder:"3, 10, 2, 1, 20",monospace:"","model-value":o.values,disabled:!e.canEdit,"onUpdate:modelValue":x[3]||(x[3]=S=>b("values",S))},null,8,["model-value","disabled"])):l.value==="items"?(w(),_(ee,{key:3},[A(Et,{label:"Item weights",placeholder:"2, 3, 4, 5",monospace:"","model-value":o.weights,disabled:!e.canEdit,"onUpdate:modelValue":x[4]||(x[4]=S=>b("weights",S))},null,8,["model-value","disabled"]),A(Et,{label:"Item values (blank = all zero)",placeholder:"3, 4, 5, 8",monospace:"","model-value":o.itemValues,disabled:!e.canEdit,"onUpdate:modelValue":x[5]||(x[5]=S=>b("itemValues",S))},null,8,["model-value","disabled"]),A(xt,{label:c.value,"model-value":o.capacity,min:0,max:60,disabled:!e.canEdit,"onUpdate:modelValue":x[6]||(x[6]=S=>b("capacity",S))},null,8,["label","model-value","disabled"])],64)):l.value==="strings2"?(w(),_(ee,{key:4},[A(Et,{label:"String a (rows)",placeholder:"kitten",monospace:"","model-value":o.a,disabled:!e.canEdit,"onUpdate:modelValue":x[7]||(x[7]=S=>b("a",S))},null,8,["model-value","disabled"]),A(Et,{label:"String b (columns)",placeholder:"sitting",monospace:"","model-value":o.b,disabled:!e.canEdit,"onUpdate:modelValue":x[8]||(x[8]=S=>b("b",S))},null,8,["model-value","disabled"])],64)):(w(),_(ee,{key:5},[A(Et,{label:"Matrix dimensions",placeholder:"40, 20, 30, 10, 30",monospace:"","model-value":o.dims,disabled:!e.canEdit,"onUpdate:modelValue":x[9]||(x[9]=S=>b("dims",S))},null,8,["model-value","disabled"]),m("p",wk,j(u.value.rows)+" matrices — dimension i and i + 1 are the shape of matrix i. ",1)],64))]),h.value?(w(),_("p",xk,j(h.value),1)):(w(),_("p",kk," Table: "+j(u.value.rows)+" × "+j(u.value.cols)+" = "+j(u.value.cells.toLocaleString())+" cells (limit "+j(f(sr).toLocaleString())+"). ",1)),m("div",Sk,[A(be,{variant:"quiet",class:"w-full",disabled:!e.canEdit,onClick:x[10]||(x[10]=S=>s("shuffle"))},{default:T(()=>[...x[11]||(x[11]=[D(" Shuffle input ",-1)])]),_:1},8,["disabled"])])]),_:1}))}}),ti=Z({__name:"AvStatGrid",props:{cells:{},columns:{default:4}},setup(e){const t={2:"grid grid-cols-2 gap-2",3:"grid grid-cols-2 gap-2 sm:grid-cols-3",4:"grid grid-cols-2 gap-2 sm:grid-cols-4"};return(n,s)=>(w(),_("div",{class:ue(t[e.columns])},[(w(!0),_(ee,null,ce(e.cells,o=>(w(),Y(Ft,{key:o.label,label:o.label,value:o.value},null,8,["label","value"]))),128))],2))}}),Ek={key:0,class:"mb-3 break-words rounded-xl bg-ok-soft p-3 text-center text-sm font-semibold text-ok-ink"},_k={key:1,class:"mb-3 rounded-xl bg-warn-soft p-3 text-center text-xs font-semibold text-warn-ink"},Ck=Z({__name:"DpStats",props:{cellsFilled:{},fillable:{},rows:{},cols:{},naiveCalls:{},speedup:{},steps:{},elapsedMs:{},status:{},result:{},truncated:{type:Boolean}},setup(e){const t=e,n=$(()=>t.speedup<=0?"—":`${au(t.naiveCalls)?"> ":""}${el(Math.round(t.speedup))}×`),s=$(()=>[{label:"Cells filled",value:`${t.cellsFilled.toLocaleString()} / ${t.fillable.toLocaleString()}`},{label:"Naive calls",value:el(t.naiveCalls)},{label:"Cheaper by",value:n.value},{label:"Table",value:`${t.rows} × ${t.cols}`},{label:"Steps",value:t.steps.toLocaleString()},{label:"Elapsed",value:`${(t.elapsedMs/1e3).toFixed(2)}s`}]);return(o,a)=>(w(),Y(xe,{title:"Stats"},{header:T(()=>[A(Cn,{status:e.status},null,8,["status"])]),default:T(()=>[e.result?(w(),_("div",Ek,j(e.result),1)):se("",!0),e.truncated?(w(),_("div",_k," The step cap stopped this run early — the counts below are partial. ")):se("",!0),A(ti,{cells:s.value,columns:3},null,8,["cells"])]),_:1}))}}),Ak=34,Tk=4,Ok=40,Mk=6;function jl(e,t,n,s=0){const o=n.x-e.x,a=n.y-e.y,r=Math.hypot(o,a);if(r===0)return{x:e.x,y:e.y};const i=o/r,l=a/r,c=i===0?1/0:t.w/Math.abs(i),u=l===0?1/0:t.h/Math.abs(l),d=Math.min(c,u)+s;return{x:e.x+i*d,y:e.y+l*d}}function jk(e){const t=Math.max(0,e.rows),n=Math.max(0,e.cols),s=e.cell??Ak,o=e.gap??Tk,a=e.header??Ok,r=e.pad??Mk,i=e.rowHeader??a,l=s+o,c=r+i,u=r+a,d=n===0?c+r:c+n*l-o+r,p=t===0?u+r:u+t*l-o+r,h={w:s/2,h:s/2},v=(y,g)=>({x:c+g*l,y:u+y*l,w:s,h:s}),b=(y,g)=>({x:c+g*l+s/2,y:u+y*l+s/2});return{rows:t,cols:n,cell:s,gap:o,header:a,pad:r,width:d,height:p,viewBox:`0 0 ${d} ${p}`,cellRect:v,center:b,rowHeaderRect:y=>({x:r,y:u+y*l,w:i,h:s}),colHeaderRect:y=>({x:c+y*l,y:r,w:s,h:a}),arrow:(y,g)=>{if(y.row===g.row&&y.col===g.col)return null;const x=b(y.row,y.col),S=b(g.row,g.col),E=jl(x,h,S,1),O=jl(S,h,x,3);return{x1:E.x,y1:E.y,x2:O.x,y2:O.y}}}}const Ik={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},Rk={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},Dk={key:0,class:"rounded-lg bg-surface-alt px-2 py-1 font-mono text-xs text-accent"},Lk=["width","height","viewBox"],Nk=["x","y"],Pk=["x","y"],Fk=["x","y"],Bk=["x","y"],Hk=["aria-label","data-cell","data-tone","onPointerenter"],Vk=["x","y","width","height"],Uk=["x","y","font-size"],zk={class:"pointer-events-none"},qk=["x1","y1","x2","y2"],Kk=["x1","y1","x2","y2","stroke-width","marker-end"],Il=12,Wk=Z({__name:"DpTable",props:{table:{},axes:{},recurrence:{default:""},cursor:{default:null},deps:{default:()=>[]},chosen:{default:null},path:{default:()=>[]},hoverCell:{default:null},hoverDeps:{default:()=>[]},title:{default:"Table"}},emits:["hover-cell"],setup(e,{emit:t}){const n=e,s=t,o={empty:"fill-tone-idle-soft",filled:"fill-tone-settled-soft",path:"fill-tone-trace-soft",dep:"fill-tone-trace-soft",focus:"fill-tone-probe-soft/60",filling:"fill-tone-active-soft"},a=kn([{tone:"idle",label:"Not computed"},{tone:"settled",label:"Computed"},{tone:"active",label:"Filling now"},{tone:"trace",label:"Read by this cell"},{tone:"trace",label:"Traceback"}]);function r(I){return`${I.row},${I.col}`}const i=$(()=>n.table.length),l=$(()=>{var I;return((I=n.table[0])==null?void 0:I.length)??0}),c=$(()=>{const I=Math.max(0,...n.axes.rowHeaders.map(P=>P.length));return Math.max(40,Math.min(I,Il)*6+12)}),u=$(()=>jk({rows:i.value,cols:l.value,rowHeader:c.value})),d=$(()=>new Set(n.deps.map(r))),p=$(()=>new Set(n.hoverDeps.map(r))),h=$(()=>new Set(n.path.map(r)));function v(I,P){const q=`${I},${P}`;return n.cursor&&n.cursor.row===I&&n.cursor.col===P?"filling":n.hoverCell&&n.hoverCell.row===I&&n.hoverCell.col===P?"focus":d.value.has(q)||p.value.has(q)?"dep":h.value.has(q)?"path":n.table[I][P]===null?"empty":"filled"}function b(I){return Math.round(Math.min(13,50/Math.max(1,I.length))*2)/2}function y(I,P=7){return I.length>P?`${I.slice(0,P-1)}…`:I}const g={empty:"",filled:"",filling:", being computed now",focus:"",dep:", read by the current cell",path:", on the traceback path"},x=$(()=>{const I=[];for(let P=0;P<i.value;P++)for(let q=0;q<l.value;q++){const ke=n.table[P][q],G=Qn(ke),ae=v(P,q),R=n.axes.rowHeaders[P]??String(P),J=n.axes.colHeaders[q]??String(q);I.push({key:`${P},${q}`,row:P,col:q,rect:u.value.cellRect(P,q),text:G,fontSize:b(G),tone:ae,label:ke===null?`${R} by ${J}: not computed yet`:`${R} by ${J}: ${G}${g[ae]}`})}return I}),S=$(()=>Array.from({length:l.value},(I,P)=>{const q=n.axes.colHeaders[P]??String(P),ke=u.value.colHeaderRect(P);return{key:P,x:ke.x+u.value.cell/2,y:ke.y+ke.h-8,text:y(q),full:q}})),E=$(()=>Array.from({length:i.value},(I,P)=>{const q=n.axes.rowHeaders[P]??String(P),ke=u.value.rowHeaderRect(P);return{key:P,x:ke.x+ke.w-6,y:ke.y+ke.h/2,text:y(q,Il),full:q}}));function O(I,P,q){if(I===null)return[];const ke=new Set,G=[];for(const ae of P){const R=r(ae);if(ke.has(R))continue;ke.add(R);const J=u.value.arrow(ae,I);J!==null&&G.push({key:R,...J,chosen:q!==null&&q.row===ae.row&&q.col===ae.col,label:ae.label})}return G.sort((ae,R)=>Number(ae.chosen)-Number(R.chosen))}const N=$(()=>O(n.cursor,n.deps,n.chosen)),U=$(()=>{const I=n.hoverCell;return I===null?[]:n.cursor&&n.cursor.row===I.row&&n.cursor.col===I.col?[]:O(I,n.hoverDeps,null)});function F(I,P){s("hover-cell",{row:I,col:P})}return(I,P)=>(w(),Y(xe,null,{default:T(()=>[m("div",Ik,[m("h2",Rk,j(e.title),1),e.recurrence?(w(),_("code",Dk,j(e.recurrence),1)):se("",!0),A(Pn,{items:f(a)},null,8,["items"])]),m("div",{class:"max-h-[max(18rem,50vh)] overflow-auto rounded-xl bg-surface-alt p-3",onPointerleave:P[0]||(P[0]=q=>s("hover-cell",null))},[(w(),_("svg",{width:u.value.width,height:u.value.height,viewBox:u.value.viewBox,class:"mx-auto block select-none"},[P[1]||(P[1]=m("defs",null,[m("marker",{id:"dp-arrowhead",viewBox:"0 0 8 8",refX:"7",refY:"4",markerWidth:"5",markerHeight:"5",orient:"auto-start-reverse"},[m("path",{d:"M0 0 L8 4 L0 8 z",class:"fill-ink-muted"})]),m("marker",{id:"dp-arrowhead-chosen",viewBox:"0 0 8 8",refX:"7",refY:"4",markerWidth:"5",markerHeight:"5",orient:"auto-start-reverse"},[m("path",{d:"M0 0 L8 4 L0 8 z",class:"fill-tone-active"})])],-1)),(w(!0),_(ee,null,ce(S.value,q=>(w(),_("text",{key:`col-${q.key}`,x:q.x,y:q.y,"text-anchor":"middle","dominant-baseline":"central",class:"fill-ink-muted text-[10px] font-semibold"},[m("title",null,j(q.full),1),D(" "+j(q.text),1)],8,Nk))),128)),(w(!0),_(ee,null,ce(E.value,q=>(w(),_("text",{key:`row-${q.key}`,x:q.x,y:q.y,"text-anchor":"end","dominant-baseline":"central",class:"fill-ink-muted text-[10px] font-semibold"},[m("title",null,j(q.full),1),D(" "+j(q.text),1)],8,Pk))),128)),e.axes.colTitle?(w(),_("text",{key:0,x:u.value.pad+4,y:u.value.pad+u.value.header/2-6,class:"fill-ink-faint text-[9px] font-semibold uppercase tracking-wide"},j(e.axes.colTitle)+" → ",9,Fk)):se("",!0),e.axes.rowTitle?(w(),_("text",{key:1,x:u.value.pad+4,y:u.value.pad+u.value.header/2+8,class:"fill-ink-faint text-[9px] font-semibold uppercase tracking-wide"},j(e.axes.rowTitle)+" ↓ ",9,Bk)):se("",!0),(w(!0),_(ee,null,ce(x.value,q=>(w(),_("g",{key:q.key,role:"img","aria-label":q.label,"data-cell":q.key,"data-tone":q.tone,onPointerenter:ke=>F(q.row,q.col)},[m("title",null,j(q.label),1),m("rect",{x:q.rect.x,y:q.rect.y,width:q.rect.w,height:q.rect.h,rx:"4",class:ue(["transition-colors duration-150 ease-out",o[q.tone]])},null,10,Vk),m("text",{x:q.rect.x+q.rect.w/2,y:q.rect.y+q.rect.h/2,"font-size":q.fontSize,"text-anchor":"middle","dominant-baseline":"central",class:ue(["pointer-events-none font-semibold",q.tone==="empty"?"fill-ink-faint":"fill-ink"])},j(q.text),11,Uk)],40,Hk))),128)),m("g",zk,[(w(!0),_(ee,null,ce(U.value,q=>(w(),_("line",{key:`hover-${q.key}`,x1:q.x1,y1:q.y1,x2:q.x2,y2:q.y2,"stroke-width":"1.5","stroke-dasharray":"3 3","marker-end":"url(#dp-arrowhead)",class:"stroke-ink-muted"},null,8,qk))),128)),(w(!0),_(ee,null,ce(N.value,q=>(w(),_("line",{key:q.key,x1:q.x1,y1:q.y1,x2:q.x2,y2:q.y2,"stroke-width":q.chosen?2.5:1.5,"marker-end":q.chosen?"url(#dp-arrowhead-chosen)":"url(#dp-arrowhead)",class:ue(q.chosen?"stroke-tone-active":"stroke-ink-muted")},[m("title",null,j(q.label),1)],10,Kk))),128))])],8,Lk))],32),P[2]||(P[2]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Hover any cell to see which cells its value was read from. ",-1))]),_:1}))}}),Gk=Z({__name:"DpView",setup(e){const t=lb(),n=Es();function s(i){return t.dims.value.rows===1?`dp[${i.col}]`:`dp[${i.row}][${i.col}]`}function o(i){const l=t.view.chosen;return l!==null&&l.row===i.row&&l.col===i.col}const a=$(()=>t.view.deps.map(i=>({label:i.label,value:`${s(i)} = ${Qn(i.value)}`,tone:o(i)?"good":"neutral"}))),r=$(()=>t.current.value===null?null:t.view.cursor!==null?`Computing ${s(t.view.cursor)}`:t.view.result!==null?"Finished — the answer is decoded from the table":t.view.path.length>0?"Tracing back through the branches that won":null);return(i,l)=>(w(),Y(qt,null,{stage:T(()=>[A(Wk,{table:f(t).table.value,axes:f(t).axes.value,recurrence:f(t).recurrence.value,cursor:f(t).view.cursor,deps:f(t).view.deps,chosen:f(t).view.chosen,path:f(t).view.path,"hover-cell":f(t).hoverCell.value,"hover-deps":f(t).hoverDeps.value,onHoverCell:l[0]||(l[0]=c=>f(t).setHoverCell(c))},null,8,["table","axes","recurrence","cursor","deps","chosen","path","hover-cell","hover-deps"])]),transport:T(()=>[A(_n,{speed:f(t).speed.value,"onUpdate:speed":l[1]||(l[1]=c=>f(t).speed.value=c),player:f(t),blocked:!f(t).canRun.value},null,8,["speed","player","blocked"])]),readout:T(()=>[A(Ck,{"cells-filled":f(t).stats.value.cellsFilled,fillable:f(t).stats.value.fillable,rows:f(t).stats.value.rows,cols:f(t).stats.value.cols,"naive-calls":f(t).stats.value.naiveCalls,speedup:f(t).stats.value.speedup,steps:f(t).stepCount.value,"elapsed-ms":f(t).elapsedMs.value,status:f(t).status.value,result:f(t).view.result,truncated:f(t).truncated.value},null,8,["cells-filled","fillable","rows","cols","naive-calls","speedup","steps","elapsed-ms","status","result","truncated"])]),setup:T(()=>[A(Dn,{modelValue:f(t).algoKey.value,"onUpdate:modelValue":l[2]||(l[2]=c=>f(t).algoKey.value=c),algorithms:f(Zt),columns:2,disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A($k,{"algo-key":f(t).algoKey.value,input:f(t).input.value,"can-edit":f(t).canEdit.value,"onUpdate:input":l[3]||(l[3]=c=>f(t).setInput(c)),onShuffle:l[4]||(l[4]=c=>f(t).randomizeSeed())},null,8,["algo-key","input","can-edit"]),f(n)?se("",!0):(w(),Y(vk,{key:0}))]),details:T(()=>[A(ei,{headline:r.value,formula:f(t).view.explain,rows:a.value,empty:"Run a step to see how a cell was computed."},null,8,["headline","formula","rows"]),A(fa,{lines:f(t).pseudocodeLines.value,source:f(t).sourceCode.value.text,"source-file":f(t).sourceCode.value.file,"active-line":f(t).activeLine.value,"active-source-lines":f(t).activeSourceLines.value},null,8,["lines","source","source-file","active-line","active-source-lines"])]),_:1}))}}),Yk=Z({__name:"MstGuide",setup(e){return(t,n)=>(w(),Y(ro,{"remember-as":"mst",title:"How to read this",summary:"A disjoint set answers one question fast: are these two nodes already connected?","start-open":""},{default:T(()=>[...n[0]||(n[0]=[m("p",{class:"mb-3 text-ink-muted"},[D(" A "),m("b",null,"disjoint-set forest"),D(" (union-find) partitions a collection of elements into groups — here, nodes into the components they belong to — and supports exactly two operations: "),m("code",{class:"font-mono text-xs"},"find(x)"),D(", which returns the group's representative, and "),m("code",{class:"font-mono text-xs"},"union(a, b)"),D(", which merges two groups into one. Two elements are in the same group precisely when "),m("code",{class:"font-mono text-xs"},"find"),D(" returns the same answer for both. The forest panel on the right draws exactly that: an arrow from each node to its parent, with a self-pointing root marking a group's representative. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Two optimizations, one payoff ",-1),m("ul",{class:"mb-4 space-y-2 text-ink-muted"},[m("li",null,[m("b",null,"Union by rank."),D(" When two trees merge, the shallower one is hung under the deeper one, never the other way round. Do this consistently and a forest built from n elements can never get deeper than log₂(n) — the Stats panel's "),m("b",null,"Max Depth"),D(" is that bound made visible, not just another counter. ")]),m("li",null,[m("b",null,"Path compression."),D(" Every "),m("code",{class:"font-mono text-xs"},"find"),D(" re-hangs every node it walked through directly onto the root it found. The next "),m("code",{class:"font-mono text-xs"},"find"),D(" on any of those nodes is then one hop instead of a walk — watch the forest panel's nodes flip from "),m("span",{class:"font-semibold text-tone-probe-ink"},"on find path"),D(" to "),m("span",{class:"font-semibold text-tone-settled-ink"},"re-hung"),D(" the instant this happens. ")])],-1),m("p",{class:"mb-4 text-ink-muted"},[D(" Neither optimization is required for correctness — a disjoint set built without them still answers "),m("code",{class:"font-mono text-xs"},"find"),D(" and "),m("code",{class:"font-mono text-xs"},"union"),D(" correctly, just slowly, degenerating toward a linked list under an unlucky sequence of unions. Together they bring every operation down to "),m("code",{class:"font-mono text-xs"},"O(α(n))"),D(" amortized — "),m("code",{class:"font-mono text-xs"},"α"),D(' being the inverse Ackermann function, which is under 5 for any n you could ever construct. That is "constant time" in every practical sense. ')],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why Kruskal needs exactly this ",-1),m("p",{class:"mb-2 text-ink-muted"},[D(` Kruskal's rule is trivial to state — sort every edge by weight, then accept it unless its two endpoints are already connected — and completely useless without a fast answer to "already connected?", asked once per edge, on a component structure that is changing under the question as edges get accepted. A disjoint set is the one structure built to answer that question near-instantly: `),m("code",{class:"font-mono text-xs"},"find(u) === find(v)"),D(" is the whole cycle check, and "),m("code",{class:"font-mono text-xs"},"union(u, v)"),D(" is the whole merge. The two obvious alternatives are both dramatically worse — re-running a traversal from scratch per edge to check connectivity is O(E) work E times over, and maintaining an explicit component-id array means relabelling half the graph on every merge. ")],-1),m("p",{class:"text-ink-faint"},` Prim doesn't strictly need one — it could track "in the tree / not in the tree" with a plain boolean array — but this visualization runs a real disjoint set underneath it anyway, purely so both algorithms render through the same forest panel. See prim.ts's own header comment for exactly which of its counters are meaningful as a result and which are just bookkeeping. `,-1)])]),_:1}))}}),Xk={class:"space-y-4"},Jk=Z({__name:"MstControls",props:{nodeCount:{},seed:{},canEdit:{type:Boolean}},emits:["update:nodeCount","update:seed","randomize"],setup(e,{emit:t}){const n=t;function s(o){const a=Number(o);Number.isInteger(a)&&n("update:seed",a)}return(o,a)=>(w(),Y(xe,{title:"Options"},{default:T(()=>[m("div",Xk,[A(xt,{label:"Node count","model-value":e.nodeCount,min:f(Iu),max:f(Ru),disabled:!e.canEdit,"onUpdate:modelValue":a[0]||(a[0]=r=>n("update:nodeCount",r))},null,8,["model-value","min","max","disabled"]),A(Et,{label:"Seed",monospace:"","model-value":String(e.seed),disabled:!e.canEdit,"onUpdate:modelValue":s},null,8,["model-value","disabled"])]),A(be,{variant:"neutral",class:"mt-4 w-full",disabled:!e.canEdit,onClick:a[1]||(a[1]=r=>n("randomize"))},{default:T(()=>[A(Dt,{name:"shuffle"}),a[2]||(a[2]=D(" Shuffle ",-1))]),_:1},8,["disabled"]),a[3]||(a[3]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Node count, seed & algorithm lock while a run is in progress. ",-1))]),_:1}))}}),Qk={class:"flex flex-wrap items-end gap-2"},Zk={class:"block"},e0=["disabled"],t0={class:"block w-16"},n0=["max","disabled"],s0={key:0,class:"block w-16"},o0=["max","disabled"],a0={key:0,class:"mt-1.5 text-xs text-danger"},r0={class:"mt-1.5 text-xs text-ink-faint"},i0={class:"mt-4"},l0={key:0,class:"text-sm text-ink-faint"},c0={key:1,class:"max-h-48 space-y-1 overflow-y-auto pr-1"},u0={class:"font-mono font-semibold text-ink"},d0=["disabled","aria-label","onClick"],p0={class:"mt-4 grid grid-cols-2 gap-2"},h0=Z({__name:"DsuOpBuilder",props:{ops:{},nodeCount:{},canEdit:{type:Boolean}},emits:["update:ops","randomize"],setup(e,{emit:t}){const n=e,s=t,o=L("union"),a=L("0"),r=L("0"),i=L(null),l=$(()=>Math.max(0,n.nodeCount-1));function c(v){const b=Number(v);return!Number.isInteger(b)||b<0||b>l.value?null:b}function u(v){return v.kind==="union"?`union(${v.a}, ${v.b})`:`find(${v.a})`}function d(){if(!n.canEdit)return;const v=c(a.value);if(v===null){i.value=`Node index must be a whole number from 0 to ${l.value}.`;return}if(o.value==="find"){i.value=null,s("update:ops",[...n.ops,{kind:"find",a:v}]);return}const b=c(r.value);if(b===null){i.value=`Node index must be a whole number from 0 to ${l.value}.`;return}i.value=null,s("update:ops",[...n.ops,{kind:"union",a:v,b}])}function p(v){n.canEdit&&s("update:ops",n.ops.filter((b,y)=>y!==v))}function h(){n.canEdit&&s("update:ops",[])}return(v,b)=>(w(),Y(xe,{title:"Operation Script"},{default:T(()=>[m("div",Qk,[m("label",Zk,[b[5]||(b[5]=m("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"}," Op ",-1)),Ps(m("select",{"onUpdate:modelValue":b[0]||(b[0]=y=>o.value=y),disabled:!e.canEdit,class:"rounded-xl border border-line bg-surface-raised px-2.5 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"},[...b[4]||(b[4]=[m("option",{value:"union"},"union",-1),m("option",{value:"find"},"find",-1)])],8,e0),[[yh,o.value]])]),m("label",t0,[b[6]||(b[6]=m("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"}," a ",-1)),Ps(m("input",{"onUpdate:modelValue":b[1]||(b[1]=y=>a.value=y),type:"number",min:0,max:l.value,disabled:!e.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-2.5 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"},null,8,n0),[[Lo,a.value]])]),o.value==="union"?(w(),_("label",s0,[b[7]||(b[7]=m("span",{class:"mb-1.5 block text-sm font-medium text-ink-muted"}," b ",-1)),Ps(m("input",{"onUpdate:modelValue":b[2]||(b[2]=y=>r.value=y),type:"number",min:0,max:l.value,disabled:!e.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-2.5 py-2 text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50"},null,8,o0),[[Lo,r.value]])])):se("",!0),A(be,{variant:"quiet",disabled:!e.canEdit,onClick:d},{default:T(()=>[...b[8]||(b[8]=[D("Add",-1)])]),_:1},8,["disabled"])]),i.value?(w(),_("p",a0,j(i.value),1)):se("",!0),m("p",r0,"Valid nodes for this forest: 0 to "+j(l.value)+".",1),m("div",i0,[e.ops.length===0?(w(),_("p",l0," No operations yet — add one above, or generate a random script. ")):(w(),_("ol",c0,[(w(!0),_(ee,null,ce(e.ops,(y,g)=>(w(),_("li",{key:g,class:"flex items-center justify-between gap-2 rounded-lg border border-line bg-surface-alt px-2.5 py-1.5 text-xs"},[m("span",u0,j(g+1)+". "+j(u(y)),1),m("button",{type:"button",disabled:!e.canEdit,class:"rounded px-1.5 py-0.5 text-ink-faint transition-colors hover:bg-danger-soft hover:text-danger disabled:cursor-not-allowed disabled:opacity-50","aria-label":`Remove ${u(y)}`,onClick:x=>p(g)}," ✕ ",8,d0)]))),128))]))]),m("div",p0,[A(be,{variant:"quiet",disabled:!e.canEdit||e.ops.length===0,onClick:h},{default:T(()=>[...b[9]||(b[9]=[D(" Clear ",-1)])]),_:1},8,["disabled"]),A(be,{variant:"quiet",disabled:!e.canEdit,onClick:b[3]||(b[3]=y=>s("randomize"))},{default:T(()=>[...b[10]||(b[10]=[D(" Random script ",-1)])]),_:1},8,["disabled"])]),b[11]||(b[11]=m("p",{class:"mt-3 text-xs text-ink-faint"}," Compose the whole script, then press Run — see the guide above for why one continuous history is the point. ",-1))]),_:1}))}}),f0=Z({__name:"MstStats",props:{stats:{},status:{},isDsuMode:{type:Boolean,default:!1}},setup(e){const t=e,n=$(()=>[{label:"Finds",value:t.stats.finds.toLocaleString()},{label:"Unions",value:t.stats.unions.toLocaleString()},{label:"Compressions",value:t.stats.compressions.toLocaleString()},{label:"Max Depth",value:t.stats.maxDepth.toLocaleString()},{label:"MST Weight",value:t.isDsuMode?"—":t.stats.totalWeight.toLocaleString()},{label:"Components",value:t.stats.components.toLocaleString()}]);return(s,o)=>(w(),Y(xe,{title:"Stats"},{header:T(()=>[A(Cn,{status:e.status},null,8,["status"])]),default:T(()=>[A(ti,{cells:n.value,columns:3},null,8,["cells"])]),_:1}))}}),m0={xSpacing:46,ySpacing:54,xMargin:30,yMargin:28,rootGap:1};function g0(e,t={}){const{xSpacing:n,ySpacing:s,xMargin:o,yMargin:a,rootGap:r}={...m0,...t},i=e.length,l=Array.from({length:i},()=>[]),c=[];for(let g=0;g<i;g++){const x=e[g];x===g?c.push(g):x>=0&&x<i&&l[x].push(g)}const u=new Map,d=[],p=new Set;let h=0;function v(g){const x=[{id:g,depth:0,cursor:0}];for(p.add(g);x.length>0;){const S=x[x.length-1],E=l[S.id];if(S.cursor<E.length){const F=E[S.cursor];if(S.cursor+=1,p.has(F))continue;p.add(F),x.push({id:F,depth:S.depth+1,cursor:0});continue}x.pop();const O=E.map(F=>u.get(F)).filter(F=>F!==void 0);let N,U;if(O.length===0){const F=h;h+=1,N=o+F*n,U=[F,F]}else{const F=O.map(I=>I.x);N=(Math.min(...F)+Math.max(...F))/2,U=[Math.min(...O.map(I=>I.span[0])),Math.max(...O.map(I=>I.span[1]))]}u.set(S.id,{id:S.id,x:N,y:a+S.depth*s,depth:S.depth,parent:S.id===e[S.id]?null:e[S.id],span:U})}}for(const g of c)h>0&&(h+=r),v(g);const b=[...u.values()].sort((g,x)=>g.id-x.id);for(const g of b)g.parent!==null&&u.has(g.parent)&&d.push({from:g.parent,to:g.id});const y=b.reduce((g,x)=>Math.max(g,x.depth),0);return{nodes:b,edges:d,slotCount:h,width:Math.max(o*2,o*2+Math.max(0,h-1)*n),height:a*2+y*s}}const b0={class:"mb-3 flex flex-wrap items-center gap-x-4 gap-y-2"},v0={class:"text-xs font-semibold uppercase tracking-wider text-ink-faint"},y0={key:0,class:"py-8 text-center text-sm text-ink-faint"},w0={class:"overflow-x-auto rounded-xl bg-surface-alt p-3"},x0=["viewBox","width","height"],k0=["x1","y1","x2","y2"],S0=["cx","cy"],$0=["cx","cy"],E0=["x","y"],_0=["x","y"],C0={class:"flex flex-wrap gap-1.5"},A0={class:"w-full bg-line/70 py-0.5 text-center text-[10px] font-medium text-ink-muted"},T0={class:"py-1 font-mono text-sm font-semibold text-ink"},O0={class:"mt-3 text-center text-xs text-ink-faint"},Rl=Z({__name:"DsuForest",props:{parent:{},setSize:{default:()=>[]},rank:{default:()=>[]},findPath:{default:()=>[]},compressed:{default:()=>[]},active:{default:null},labels:{default:()=>[]},title:{default:"Disjoint-Set Forest"},hint:{default:"Each tree is one set. An arrow points from a node to its parent; a node pointing at itself is a root."}},setup(e){const t=e,n={cursor:ot.active,compressed:ot.settled,path:ot.probe,root:"fill-accent",default:ot.idle},s={cursor:`${Ye.active} ${wt.active}`,compressed:`${Ye.settled} ${wt.settled}`,path:`${Ye.probe} ${wt.probe}`,root:"border-accent/60 bg-accent-soft",default:`${Ye.idle} ${wt.idle}`},o=kn([{tone:"probe",label:"On find path"},{tone:"settled",label:"Re-hung"},{tone:"active",label:"Cursor"}]),a=$(()=>new Set(t.findPath)),r=$(()=>new Set(t.compressed)),i=$(()=>g0(t.parent)),l=$(()=>new Map(i.value.nodes.map(v=>[v.id,v])));function c(v){return v===t.active?"cursor":r.value.has(v)?"compressed":a.value.has(v)?"path":t.parent[v]===v?"root":"default"}function u(v){return t.labels[v]??String(v)}const d=$(()=>t.parent.length===0);function p(v){return t.parent[v]!==v?null:t.rank[v]??null}function h(v){return t.parent[v]!==v?null:t.setSize[v]??null}return(v,b)=>(w(),Y(xe,{class:"flex flex-col"},{default:T(()=>[m("div",b0,[m("h2",v0,j(e.title),1),b[0]||(b[0]=m("div",{class:"flex flex-wrap items-center gap-3 text-xs text-ink-muted"},[m("span",{class:"flex items-center gap-1.5"},[m("i",{class:"h-3 w-3 rounded-mark bg-accent"}),D("Root")])],-1)),A(Pn,{items:f(o)},null,8,["items"])]),d.value?(w(),_("p",y0,"The forest is empty.")):(w(),_(ee,{key:1},[m("div",w0,[(w(),_("svg",{viewBox:`0 0 ${i.value.width} ${i.value.height}`,width:i.value.width,height:i.value.height,class:"mx-auto block max-h-[42vh] w-full",preserveAspectRatio:"xMidYMid meet"},[(w(!0),_(ee,null,ce(i.value.edges,y=>{var g,x,S,E;return w(),_("line",{key:`${y.from}-${y.to}`,x1:(g=l.value.get(y.to))==null?void 0:g.x,y1:(x=l.value.get(y.to))==null?void 0:x.y,x2:(S=l.value.get(y.from))==null?void 0:S.x,y2:(E=l.value.get(y.from))==null?void 0:E.y,"stroke-width":"2",class:ue(a.value.has(y.to)&&!r.value.has(y.to)?f(bt).probe:r.value.has(y.to)?f(bt).settled:f(bt).idle)},null,10,k0)}),128)),(w(!0),_(ee,null,ce(i.value.nodes,y=>(w(),_("g",{key:y.id},[y.parent===null?(w(),_("circle",{key:0,cx:y.x,cy:y.y-15,r:"6",fill:"none","stroke-width":"1.5",class:"stroke-accent/60"},null,8,S0)):se("",!0),m("circle",{cx:y.x,cy:y.y,r:"14",class:ue(["transition-colors duration-150 ease-out",n[c(y.id)]])},null,10,$0),m("text",{x:y.x,y:y.y,"text-anchor":"middle","dominant-baseline":"central",class:"pointer-events-none select-none fill-ink-inverse text-[10px] font-semibold"},j(u(y.id)),9,E0),p(y.id)!==null?(w(),_("text",{key:1,x:y.x,y:y.y+25,"text-anchor":"middle",class:"pointer-events-none select-none fill-ink-faint text-[9px] font-medium"}," rank "+j(p(y.id))+" · "+j(h(y.id)),9,_0)):se("",!0)]))),128))],8,x0))]),b[1]||(b[1]=m("h3",{class:"mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," parent[] ",-1)),m("div",C0,[(w(!0),_(ee,null,ce(e.parent,(y,g)=>(w(),_("div",{key:g,class:ue(["flex w-11 flex-col items-center overflow-hidden rounded-lg border transition-colors",s[c(g)]])},[m("div",A0,j(g),1),m("div",T0,j(y),1)],2))),128))]),m("p",O0,j(e.hint),1)],64))]),_:1}))}}),M0={class:"mb-3 flex flex-wrap items-center justify-between gap-2"},j0={class:"text-xs text-ink-faint"},I0={key:0,class:"py-6 text-center text-sm text-ink-faint"},R0=["data-active"],D0={class:"flex items-center gap-2"},L0={class:"font-mono font-semibold text-ink"},N0={class:"font-mono text-ink-muted"},P0=Z({__name:"EdgeList",props:{edges:{},nodes:{},consideringEdge:{},acceptedEdges:{},rejectedEdges:{}},setup(e){const t=e,n=kn([{tone:"idle",label:"Pending"},{tone:"probe",label:"Considering"},{tone:"settled",label:"Accepted"},{tone:"rejected",label:"Rejected"}]),s={pending:Ye.idle,considering:`${Ye.probe} ${wt.probe}`,accepted:`${Ye.settled} ${wt.settled}`,rejected:`${Ye.rejected} ${wt.rejected}`},o={pending:Ze.idle,considering:Ze.probe,accepted:Ze.settled,rejected:Ze.rejected},a=$(()=>new Set(t.acceptedEdges)),r=$(()=>new Set(t.rejectedEdges)),i=$(()=>new Map(t.nodes.map(h=>[h.id,h.label])));function l(h){return i.value.get(h)??String(h)}function c(h){return a.value.has(h.id)?"accepted":r.value.has(h.id)?"rejected":h.id===t.consideringEdge?"considering":"pending"}const u=$(()=>t.acceptedEdges.length),d=$(()=>t.rejectedEdges.length),p=L(null);return Ae(()=>t.consideringEdge,async()=>{var v,b;if(t.consideringEdge===null)return;await Zn();const h=(v=p.value)==null?void 0:v.querySelector('[data-active="true"]');(b=h==null?void 0:h.scrollIntoView)==null||b.call(h,{block:"nearest"})}),(h,v)=>(w(),Y(xe,{title:"Edge Queue"},{default:T(()=>[m("div",M0,[A(Pn,{items:f(n)},null,8,["items"]),m("p",j0,j(u.value)+" accepted · "+j(d.value)+" rejected · "+j(e.edges.length)+" total ",1)]),e.edges.length===0?(w(),_("p",I0," No edges yet — generate a graph to build the queue. ")):(w(),_("ol",{key:1,ref_key:"list",ref:p,class:"max-h-72 space-y-1 overflow-y-auto pr-1"},[(w(!0),_(ee,null,ce(e.edges,b=>(w(),_("li",{key:b.id,"data-active":b.id===e.consideringEdge,class:ue(["flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition-colors",s[c(b)]])},[m("span",D0,[m("i",{class:ue(["h-2.5 w-2.5 flex-none rounded-full",o[c(b)]])},null,2),m("span",L0,j(l(b.from))+" – "+j(l(b.to)),1)]),m("span",N0,"w="+j(b.weight??1),1)],10,R0))),128))],512)),v[0]||(v[0]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Lightest edges first — the exact order Kruskal considers them in. ",-1))]),_:1}))}}),F0=Z({__name:"MstView",setup(e){const t=kb(),n=Es();Ae(t.nodeCount,()=>{t.canEdit.value&&t.generate()}),Ae(t.seed,()=>{t.canEdit.value&&t.generate()}),Ae(t.algoKey,()=>{t.isDone.value&&t.reset()});const s=kn([{tone:"idle",label:"Idle"},{tone:"probe",label:"Considering"},{tone:"settled",label:"Accepted"},{tone:"rejected",label:"Rejected"}]),o=$(()=>t.isDsuMode.value?[]:t.graph.value.nodes.map(c=>c.label)),a=$(()=>t.canEdit.value&&t.algoKey.value==="prim"),r=$(()=>t.algoKey.value==="prim"?"Click a node to set Prim's starting point — the tree grows outward from there.":"Kruskal has no starting point: edges are accepted strictly by weight, regardless of position."),i=$(()=>{if(t.isDsuMode.value){const u=t.activeOp.value;return u?u.kind==="union"?`union(${u.a}, ${u.b})`:`find(${u.a})`:null}const c=t.graph.value.edges.find(u=>u.id===t.highlights.consideringEdge);return c?`considering ${c.from}–${c.to} (weight ${c.weight??1})`:null}),l=$(()=>t.isDsuMode.value?[{label:"Active node",value:t.activeNode.value===null?"—":String(t.activeNode.value)},{label:"Sets remaining",value:String(t.stats.value.components)}]:[{label:"Accepted",value:String(t.highlights.acceptedEdges.length),tone:"good"},{label:"Rejected",value:String(t.highlights.rejectedEdges.length),tone:t.highlights.rejectedEdges.length>0?"warn":"neutral"},{label:"Components left",value:String(t.highlights.components)}]);return(c,u)=>(w(),Y(qt,null,{stage:T(()=>[f(t).isDsuMode.value?(w(),Y(Rl,{key:1,parent:f(t).forest.value.parent,"set-size":f(t).forest.value.setSize,rank:f(t).forest.value.rank,"find-path":f(t).forest.value.findPath,compressed:f(t).forest.value.compressed,active:f(t).activeNode.value,labels:o.value,title:"Disjoint-Set Forest"},null,8,["parent","set-size","rank","find-path","compressed","active","labels"])):(w(),Y(Qu,{key:0,nodes:f(t).graph.value.nodes,edges:f(t).graph.value.edges,"node-tone":f(t).nodeTone.value,"edge-tone":f(t).edgeTone.value,"node-badge":f(t).nodeBadge.value,"show-weights":!0,legend:f(s),title:"Graph",hint:r.value,"start-id":f(t).startId.value,"can-edit":a.value,onSetStart:u[0]||(u[0]=d=>f(t).setStart(d))},null,8,["nodes","edges","node-tone","edge-tone","node-badge","legend","hint","start-id","can-edit"]))]),transport:T(()=>[A(_n,{speed:f(t).speed.value,"onUpdate:speed":u[1]||(u[1]=d=>f(t).speed.value=d),player:f(t)},null,8,["speed","player"])]),readout:T(()=>[A(f0,{stats:f(t).stats.value,status:f(t).status.value,"is-dsu-mode":f(t).isDsuMode.value},null,8,["stats","status","is-dsu-mode"])]),setup:T(()=>[A(Dn,{modelValue:f(t).algoKey.value,"onUpdate:modelValue":u[2]||(u[2]=d=>f(t).algoKey.value=d),algorithms:f(ua),title:"Algorithm",columns:3,disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(Jk,{"node-count":f(t).nodeCount.value,seed:f(t).seed.value,"can-edit":f(t).canEdit.value,"onUpdate:nodeCount":u[3]||(u[3]=d=>f(t).nodeCount.value=d),"onUpdate:seed":u[4]||(u[4]=d=>f(t).seed.value=d),onRandomize:u[5]||(u[5]=d=>f(t).randomizeSeed())},null,8,["node-count","seed","can-edit"]),f(t).isDsuMode.value?(w(),Y(h0,{key:0,ops:f(t).opScript.value,"node-count":f(t).nodeCount.value,"can-edit":f(t).canEdit.value,"onUpdate:ops":u[6]||(u[6]=d=>f(t).setOpScript(d)),onRandomize:u[7]||(u[7]=d=>f(t).randomizeOpScript())},null,8,["ops","node-count","can-edit"])):se("",!0),f(n)?se("",!0):(w(),Y(Yk,{key:1}))]),details:T(()=>[A(ei,{headline:f(t).explain.value,formula:i.value,rows:l.value},null,8,["headline","formula","rows"]),f(t).isDsuMode.value?se("",!0):(w(),Y(Rl,{key:0,parent:f(t).forest.value.parent,"set-size":f(t).forest.value.setSize,rank:f(t).forest.value.rank,"find-path":f(t).forest.value.findPath,compressed:f(t).forest.value.compressed,active:f(t).activeNode.value,labels:o.value,title:"Underlying Disjoint-Set Forest"},null,8,["parent","set-size","rank","find-path","compressed","active","labels"])),f(t).isDsuMode.value?se("",!0):(w(),Y(P0,{key:1,edges:f(t).sortedEdges.value,nodes:f(t).graph.value.nodes,"considering-edge":f(t).highlights.consideringEdge,"accepted-edges":f(t).highlights.acceptedEdges,"rejected-edges":f(t).highlights.rejectedEdges},null,8,["edges","nodes","considering-edge","accepted-edges","rejected-edges"])),A(fa,{lines:f(t).pseudocodeLines.value,source:f(t).sourceCode.value.text,"source-file":f(t).sourceCode.value.file,"active-line":f(t).activeLine.value,"active-source-lines":f(t).activeSourceLines.value,title:"Code"},null,8,["lines","source","source-file","active-line","active-source-lines"])]),_:1}))}}),B0=Z({__name:"HashGuide",setup(e){return(t,n)=>(w(),Y(ro,{"remember-as":"hashing",title:"How to read this",summary:"A hash sends every key to one bucket. The interesting part is what happens when two land on the same one.","start-open":""},{default:T(()=>[...n[0]||(n[0]=[m("p",{class:"mb-3 text-ink-muted"},[D(" A hash table turns a key into a number, folds that number into a slot with "),m("code",{class:"font-mono text-xs"},"h(key) mod capacity"),D(", and stores the key there. That is the entire idea, and it is O(1) — right up until two keys pick the same slot. Everything on this page is about that moment. The inspector spells out the arithmetic for every step, so each probe can be checked by hand. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Chaining vs open addressing ",-1),m("ul",{class:"mb-4 space-y-2 text-ink-muted"},[m("li",null,[m("b",null,"Separate chaining"),D(" hangs a list off each bucket. Colliding keys are appended, so a lookup hashes once and then walks a chain that averages α links long. It degrades gently, never fills up, and deletion is just unlinking — but every entry costs a pointer, and the chain is scattered through memory. ")]),m("li",null,[m("b",null,"Open addressing"),D(" keeps everything in the array: on a collision, the key walks a "),m("em",null,"probe sequence"),D(" until it finds a free slot. No pointers, excellent cache behaviour, and it is what most modern standard libraries do — at the price of everything below. ")])],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Clustering — the reason there are three probe sequences ",-1),m("p",{class:"mb-3 text-ink-muted"},[m("b",null,"Linear probing"),D(" tries the next slot along, so collisions form contiguous runs, and every run is a bigger target for the next key — a cluster grows itself. That is "),m("em",null,"primary clustering"),D(". "),m("b",null,"Quadratic probing"),D(" jumps k(k+1)/2 slots on the k-th probe, which scatters the runs; but two keys with the same home slot still follow the identical jump sequence, which is "),m("em",null,"secondary clustering"),D(". "),m("b",null,"Double hashing"),D(" derives the stride from a second hash of the key, so even keys that collide at home diverge immediately. Load the weak hash function, force a collision, and switch between the three: the badges show the probe order, and the clusters are visible. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why α matters ",-1),m("p",{class:"mb-3 text-ink-muted"},[D(" The load factor α = keys / slots is what the cost actually depends on — not the number of keys. Chaining costs about 1 + α. Open addressing costs about 1/(1 − α), which is 2 probes at half full, 10 at 90%, and unbounded as the table fills. That is why the table grows: once α crosses the threshold, the capacity doubles and "),m("em",null,"every key is rehashed"),D(", because a key's slot is a function of the capacity it was inserted under. Watch the rehash step through key by key — most of them move. Each individual resize is O(n), but it only happens after n more inserts, so the amortized cost per insert stays constant. ")],-1),m("h3",{class:"mb-2 text-xs font-semibold uppercase tracking-wider text-ink-faint"}," Why deletion needs a tombstone ",-1),m("p",{class:"mb-2 text-ink-muted"},[D(" Under open addressing a search stops at the first "),m("em",null,"empty"),D(" slot — that is what makes a miss cheap. So emptying a slot on delete would cut every probe sequence that ran through it, and any key stored further along its own sequence would become invisible while still sitting in the table. Instead the slot is marked "),m("span",{class:"font-mono text-tone-rejected-ink"},"✕ deleted"),D(": searches walk straight past it, and a later insert may reuse it. Delete a key from the middle of a cluster and search for one after it — the tombstone is what makes the lookup still succeed. ")],-1),m("p",{class:"text-ink-faint"}," Tombstones are not free: they hold no key but still cost a probe, so they count toward the fill that triggers a resize. A rehash is also how they get cleaned up. ",-1)])]),_:1}))}}),H0={class:"space-y-4"},V0={key:0,class:"mt-1 text-[11px] text-ink-faint"},U0={class:"nums font-mono"},z0={key:0,class:"mt-1 text-[11px] text-ink-faint"},q0={class:"nums font-mono"},K0={class:"mt-4"},W0={class:"grid grid-cols-2 gap-2"},G0={class:"mt-2 text-xs leading-relaxed text-ink-muted"},Y0=Z({__name:"HashControls",props:{capacity:{},effectiveCapacity:{},threshold:{},activeThreshold:{},hashFnKey:{},canEdit:{type:Boolean}},emits:["update:capacity","update:threshold","update:hashFnKey"],setup(e,{emit:t}){const n=e,s=t,o=Object.keys(Xn),a=$(()=>Math.round(n.threshold*100)),r=$(()=>n.capacity!==n.effectiveCapacity),i=$(()=>Math.abs(n.threshold-n.activeThreshold)>.001);return(l,c)=>(w(),Y(xe,{title:"Options"},{default:T(()=>[m("div",H0,[m("div",null,[A(xt,{label:"Capacity","model-value":e.capacity,min:4,max:64,step:4,suffix:" slots",disabled:!e.canEdit,"onUpdate:modelValue":c[0]||(c[0]=u=>s("update:capacity",u))},null,8,["model-value","disabled"]),r.value?(w(),_("p",V0,[c[2]||(c[2]=D(" Rounded up to ",-1)),m("span",U0,j(e.effectiveCapacity),1),c[3]||(c[3]=D(" — every capacity here is a power of two. ",-1))])):se("",!0)]),m("div",null,[A(xt,{label:"Resize threshold","model-value":a.value,min:25,max:150,step:5,suffix:"%",disabled:!e.canEdit,"onUpdate:modelValue":c[1]||(c[1]=u=>s("update:threshold",u/100))},null,8,["model-value","disabled"]),i.value?(w(),_("p",z0,[c[4]||(c[4]=D(" Capped at ",-1)),m("span",q0,j(Math.round(e.activeThreshold*100))+"%",1),c[5]||(c[5]=D(" — open addressing stores one key per slot, so it can never reach α = 1. ",-1))])):se("",!0)])]),m("div",K0,[c[6]||(c[6]=m("div",{class:"mb-1.5 text-sm font-medium text-ink-muted"},"Hash function",-1)),m("div",W0,[(w(!0),_(ee,null,ce(f(o),u=>(w(),Y(be,{key:u,variant:"selector",active:u===e.hashFnKey,disabled:!e.canEdit,onClick:d=>s("update:hashFnKey",u)},{default:T(()=>[D(j(f(Xn)[u].name),1)]),_:2},1032,["active","disabled","onClick"]))),128))]),m("p",G0,j(f(Xn)[e.hashFnKey].description),1)]),c[7]||(c[7]=m("p",{class:"mt-3 text-center text-xs text-ink-faint"}," Strategy, capacity, threshold & hash function lock while a script is running. ",-1))]),_:1}))}}),X0={class:"grid grid-cols-3 gap-2"},J0={class:"mt-3 flex items-end gap-2"},Q0={class:"min-w-0 flex-1"},Z0={class:"mt-3 grid grid-cols-3 gap-2"},eS={key:0,class:"mt-2 text-xs text-warn-ink"},tS={class:"mt-3 block"},nS={class:"mb-1.5 flex items-center justify-between text-sm"},sS=["disabled"],oS=["value","disabled"],aS={key:1,class:"mt-4 text-sm text-ink-faint"},rS={key:2,class:"mt-4 max-h-56 space-y-1 overflow-y-auto pr-1"},iS={class:"w-6 text-right font-mono tabular-nums text-ink-faint"},lS={class:"min-w-0 flex-1 truncate font-mono text-ink-muted"},cS=["disabled","aria-label","onClick"],uS=Z({__name:"HashOpBuilder",props:{script:{},canEdit:{type:Boolean},seed:{},notice:{}},emits:["add","remove","clear","bulk-load","force-collision","update:seed","randomize-seed"],setup(e,{emit:t}){const n=e,s=t,o=[{kind:"insert",label:"Insert"},{kind:"search",label:"Search"},{kind:"delete",label:"Delete"}],a={insert:"bg-ok-soft text-ok-ink",search:"bg-accent-soft text-accent-ink",delete:"bg-danger-soft text-danger-ink"},r=L("insert"),i=L(""),l=/^[A-Za-z0-9]{1,12}$/,c=$(()=>i.value===""||l.test(i.value)?null:"Letters and digits only, up to 12 characters."),u=$(()=>n.canEdit&&i.value!==""&&c.value===null);function d(){u.value&&(s("add",r.value,i.value),i.value="")}const p=h=>s("update:seed",Number(h.target.value));return(h,v)=>(w(),Y(xe,{title:"Operation script"},{default:T(()=>[m("div",X0,[(w(),_(ee,null,ce(o,b=>A(be,{key:b.kind,variant:"selector",active:r.value===b.kind,disabled:!e.canEdit,onClick:y=>r.value=b.kind},{default:T(()=>[D(j(b.label),1)]),_:2},1032,["active","disabled","onClick"])),64))]),m("div",J0,[m("div",Q0,[A(Et,{modelValue:i.value,"onUpdate:modelValue":v[0]||(v[0]=b=>i.value=b),label:"Key",placeholder:"cat",monospace:"",error:c.value,disabled:!e.canEdit,onKeydown:v[1]||(v[1]=Rt(b=>d(),["enter"]))},null,8,["modelValue","error","disabled"])]),A(be,{variant:"primary",class:"mb-[1px]",disabled:!u.value,onClick:v[2]||(v[2]=b=>d())},{default:T(()=>[...v[7]||(v[7]=[D(" Add ",-1)])]),_:1},8,["disabled"])]),m("div",Z0,[A(be,{variant:"quiet",disabled:!e.canEdit,onClick:v[3]||(v[3]=b=>s("bulk-load"))},{default:T(()=>[...v[8]||(v[8]=[D(" Bulk load ",-1)])]),_:1},8,["disabled"]),A(be,{variant:"quiet",disabled:!e.canEdit,onClick:v[4]||(v[4]=b=>s("force-collision"))},{default:T(()=>[...v[9]||(v[9]=[D(" Force collision ",-1)])]),_:1},8,["disabled"]),A(be,{variant:"quiet",disabled:!e.canEdit||e.script.length===0,onClick:v[5]||(v[5]=b=>s("clear"))},{default:T(()=>[...v[10]||(v[10]=[D(" Clear ",-1)])]),_:1},8,["disabled"])]),e.notice?(w(),_("p",eS,j(e.notice),1)):se("",!0),m("label",tS,[m("div",nS,[v[11]||(v[11]=m("span",{class:"font-medium text-ink-muted"},"Seed",-1)),m("button",{type:"button",class:"text-xs font-semibold text-accent hover:underline disabled:opacity-50",disabled:!e.canEdit,onClick:v[6]||(v[6]=b=>s("randomize-seed"))}," Randomize ",8,sS)]),m("input",{type:"number",value:e.seed,disabled:!e.canEdit,class:"w-full rounded-xl border border-line bg-surface-raised px-3 py-2 font-mono text-sm text-ink disabled:cursor-not-allowed disabled:opacity-50",onInput:p},null,40,oS)]),e.script.length===0?(w(),_("p",aS," No operations yet — add one, or bulk load a handful of keys. ")):(w(),_("ol",rS,[(w(!0),_(ee,null,ce(e.script,(b,y)=>(w(),_("li",{key:`${y}-${b.kind}-${b.key}`,class:"flex items-center gap-2 rounded-lg bg-surface-alt px-2 py-1 text-xs"},[m("span",iS,j(y+1),1),m("span",{class:ue(["rounded px-1.5 py-0.5 font-semibold uppercase",a[b.kind]])},j(b.kind),3),m("span",lS,j(b.key),1),m("button",{type:"button",class:"shrink-0 rounded px-1.5 text-ink-faint hover:text-danger disabled:opacity-40",disabled:!e.canEdit,"aria-label":`Remove operation ${y+1}`,onClick:g=>s("remove",y)}," ✕ ",8,cS)]))),128))]))]),_:1}))}}),dS={class:"mb-1.5 flex items-baseline justify-between text-sm"},pS={class:"font-medium text-ink-muted"},hS={class:"nums ml-1 font-mono text-xs text-ink-faint"},fS=["aria-valuenow","aria-valuemax","aria-label"],mS={class:"mt-1 text-[11px] text-ink-faint"},gS={class:"nums font-mono"},bS=Z({__name:"LoadFactorMeter",props:{loadFactor:{},threshold:{},size:{},capacity:{}},setup(e){const t=e,n=$(()=>Math.max(1,t.threshold*1.2));function s(a){return`${Math.min(100,Math.max(0,a/n.value*100))}%`}const o=$(()=>t.loadFactor>t.threshold);return(a,r)=>(w(),_("div",null,[m("div",dS,[m("span",pS,[r[0]||(r[0]=D(" Load factor α ",-1)),m("span",hS,j(e.size)+" / "+j(e.capacity),1)]),m("span",{class:ue(["nums font-mono font-semibold",o.value?"text-warn":"text-accent"])},j(e.loadFactor.toFixed(2)),3)]),m("div",{class:"relative h-2.5 w-full overflow-hidden rounded-full bg-surface-alt",role:"meter","aria-valuenow":Number(e.loadFactor.toFixed(2)),"aria-valuemin":0,"aria-valuemax":Number(n.value.toFixed(2)),"aria-label":`Load factor, resize threshold ${e.threshold.toFixed(2)}`},[m("div",{class:ue(["h-full rounded-full transition-all",o.value?"bg-warn":"bg-accent"]),style:At({width:s(e.loadFactor)})},null,6),m("div",{class:"absolute inset-y-0 w-0.5 bg-danger",style:At({left:s(e.threshold)}),"aria-hidden":"true"},null,4)],8,fS),m("p",mS,[r[1]||(r[1]=D(" Grows past ",-1)),m("span",gS,j(e.threshold.toFixed(2)),1),r[2]||(r[2]=D("; open addressing also counts tombstones toward the fill. ",-1))])]))}}),vS={class:"mt-4"},yS=Z({__name:"HashStats",props:{size:{},capacity:{},loadFactor:{},threshold:{},probes:{},collisions:{},resizes:{},avgProbes:{}},setup(e){const t=e,n=$(()=>[{label:"Keys",value:`${t.size} / ${t.capacity}`},{label:"Load α",value:t.loadFactor.toFixed(2)},{label:"Probes",value:t.probes.toLocaleString()},{label:"Collisions",value:t.collisions.toLocaleString()},{label:"Probes / op",value:t.avgProbes===0?"—":t.avgProbes.toFixed(2)},{label:"Resizes",value:String(t.resizes)}]);return(s,o)=>(w(),Y(xe,{title:"Statistics"},{default:T(()=>[A(ti,{cells:n.value,columns:3},null,8,["cells"]),m("div",vS,[A(bS,{"load-factor":e.loadFactor,threshold:e.threshold,size:e.size,capacity:e.capacity},null,8,["load-factor","threshold","size","capacity"])])]),_:1}))}}),wS={class:"max-h-[max(18rem,50vh)] overflow-y-auto pr-1"},xS={class:"space-y-1"},kS=["data-bucket","data-state","data-home","data-probing"],SS=["data-home"],$S=["data-probe-order","title"],ES={key:1},_S={class:"flex min-w-0 flex-wrap items-center gap-1"},CS=["data-key","data-link-state"],AS={key:1,"data-role":"empty",class:"font-mono text-xs text-ink-faint"},TS=Z({__name:"BucketArray",props:{buckets:{},homeIndex:{default:null},probeIndex:{default:null},probeSeq:{default:()=>[]},phase:{default:"idle"},activeKey:{default:null},chaining:{type:Boolean,default:!1}},setup(e){const t=e,n=kn([{tone:"probe",label:"probing now"},{tone:"probe",label:"probed"},{tone:"rejected",label:"tombstone"},{tone:"idle",label:"empty"}]),s=$(()=>new Set(t.probeSeq));function o(c){return s.value.has(c)?t.chaining?t.probeSeq.length:t.probeSeq.indexOf(c)+1:null}const a=$(()=>t.chaining&&t.probeSeq.length>0?t.probeSeq.length-1:-1);function r(c,u){return!t.chaining||t.phase==="idle"?!1:c===t.homeIndex&&u===a.value}function i(c){return c!==t.activeKey?!1:t.phase==="found"||t.phase==="inserted"||t.phase==="updated"}function l(c){return c===t.probeIndex?"bg-tone-probe/20 ring-1 ring-tone-probe":s.value.has(c)?"bg-tone-probe/[0.07]":""}return(c,u)=>(w(),Y(xe,{title:"Buckets"},{header:T(()=>[u[0]||(u[0]=m("div",{class:"flex flex-wrap items-center gap-3 text-xs text-ink-muted"},[m("span",{class:"flex items-center gap-1.5"},[m("i",{class:"h-3 w-3 rounded-mark bg-accent"}),D("home slot")])],-1)),A(Pn,{items:f(n)},null,8,["items"])]),default:T(()=>[m("div",wS,[m("ol",xS,[(w(!0),_(ee,null,ce(e.buckets,(d,p)=>(w(),_("li",{key:p,"data-bucket":p,"data-state":d.state,"data-home":p===e.homeIndex?"true":void 0,"data-probing":p===e.probeIndex?"true":void 0,class:ue(["grid grid-cols-[2.25rem_1.75rem_minmax(0,1fr)] items-center gap-2 rounded-lg px-1 py-1 transition-colors",l(p)])},[m("span",{"data-home":p===e.homeIndex?"true":void 0,class:ue(["rounded-md py-1 text-center font-mono text-xs tabular-nums",p===e.homeIndex?"bg-accent font-bold text-accent-ink":"text-ink-muted"])},j(p),11,SS),o(p)!==null?(w(),_("span",{key:0,"data-probe-order":o(p),class:"rounded-md bg-tone-probe/80 py-0.5 text-center font-mono text-[10px] font-bold text-tone-probe-ink",title:e.chaining?"links walked":"probe number"},j(e.chaining?"↓":"")+j(o(p)),9,$S)):(w(),_("span",ES)),m("div",_S,[(w(!0),_(ee,null,ce(d.entries,(h,v)=>(w(),_("span",{key:h.key,"data-role":"entry","data-key":h.key,"data-link-state":i(h.key)?"resolved":r(p,v)?"cursor":void 0,class:ue(["inline-flex max-w-full items-center gap-1 truncate rounded-full border px-2 py-0.5 font-mono text-xs",i(h.key)?`${f(Ye).settled} bg-tone-settled/20 font-bold ${f(In).settled}`:r(p,v)?`${f(Ye).probe} bg-tone-probe/30 font-bold ${f(In).probe}`:"border-line bg-surface-raised text-ink-muted"])},j(h.key),11,CS))),128)),d.state==="tombstone"?(w(),_("span",{key:0,"data-role":"tombstone",class:ue(`inline-flex items-center gap-1 rounded-full border border-dashed px-2 py-0.5 font-mono text-xs ${f(Ye).rejected} ${f(In).rejected}`)},"✕ deleted",2)):d.entries.length===0?(w(),_("span",AS,"—")):se("",!0)])],10,kS))),128))])])]),_:1}))}}),OS=Z({__name:"HashTableView",setup(e){const t=Rb(),n=Es();Ae(t.strategyKey,()=>{t.isDone.value&&t.reset()});const s=L(null);function o(){const p=t.forceCollision();s.value=`Collision forced — 3 keys were queued to land in bucket ${p}.`}function a(){t.clearScript(),s.value=null}const r=$(()=>t.strategyKey.value==="chaining"),i={idle:"Press Run or Step to begin.",hashing:"Hashing the key to find its home slot.",probing:"Collision — walking the probe sequence.",inserted:"Inserted.",updated:"Key already present — value overwritten.",found:"Found.","not-found":"Not found.",deleted:"Deleted.",resizing:"Load factor exceeded the threshold — growing the table.",rehashed:"Rehashing an existing key into the grown table."},l={idle:"neutral",hashing:"neutral",probing:"warn",inserted:"good",updated:"good",found:"good","not-found":"bad",deleted:"good",resizing:"warn",rehashed:"neutral"},c=$(()=>t.view.op!==null),u=$(()=>c.value?i[t.view.phase]:null),d=$(()=>{if(!c.value)return[];const p=t.view,h=[{label:"Operation",value:p.op??"—"},{label:"Key",value:p.key??"—"}];return p.hash!==null&&h.push({label:"Hash",value:String(p.hash)}),p.homeIndex!==null&&h.push({label:"Home index",value:String(p.homeIndex)}),p.probeIndex!==null&&h.push({label:"Probe index",value:String(p.probeIndex)}),h.push({label:"Probes this op",value:String(p.probeSeq.length)}),h.push({label:"Phase",value:p.phase,tone:l[p.phase]}),h});return(p,h)=>(w(),Y(qt,null,{stage:T(()=>[A(TS,{buckets:f(t).buckets.value,"home-index":f(t).view.homeIndex,"probe-index":f(t).view.probeIndex,"probe-seq":f(t).view.probeSeq,phase:f(t).view.phase,"active-key":f(t).view.key,chaining:r.value},null,8,["buckets","home-index","probe-index","probe-seq","phase","active-key","chaining"])]),transport:T(()=>[A(_n,{speed:f(t).speed.value,"onUpdate:speed":h[0]||(h[0]=v=>f(t).speed.value=v),player:f(t)},null,8,["speed","player"])]),readout:T(()=>[A(yS,{size:f(t).view.size,capacity:f(t).view.capacity,"load-factor":f(t).view.loadFactor,threshold:f(t).activeThreshold.value,probes:f(t).stats.probes,collisions:f(t).stats.collisions,resizes:f(t).stats.resizes,"avg-probes":f(t).avgProbes.value},null,8,["size","capacity","load-factor","threshold","probes","collisions","resizes","avg-probes"])]),setup:T(()=>[A(Dn,{modelValue:f(t).strategyKey.value,"onUpdate:modelValue":h[1]||(h[1]=v=>f(t).strategyKey.value=v),algorithms:f(pa),columns:2,disabled:!f(t).canEdit.value},null,8,["modelValue","algorithms","disabled"]),A(Y0,{capacity:f(t).capacity.value,"effective-capacity":f(t).startCapacity.value,threshold:f(t).threshold.value,"active-threshold":f(t).activeThreshold.value,"hash-fn-key":f(t).hashFnKey.value,"can-edit":f(t).canEdit.value,"onUpdate:capacity":h[2]||(h[2]=v=>f(t).capacity.value=v),"onUpdate:threshold":h[3]||(h[3]=v=>f(t).threshold.value=v),"onUpdate:hashFnKey":h[4]||(h[4]=v=>f(t).hashFnKey.value=v)},null,8,["capacity","effective-capacity","threshold","active-threshold","hash-fn-key","can-edit"]),A(uS,{script:f(t).script.value,"can-edit":f(t).canEdit.value,seed:f(t).seed.value,notice:s.value,onAdd:f(t).addOp,onRemove:f(t).removeOp,onClear:h[5]||(h[5]=v=>a()),onBulkLoad:h[6]||(h[6]=v=>f(t).bulkLoad()),onForceCollision:h[7]||(h[7]=v=>o()),"onUpdate:seed":h[8]||(h[8]=v=>f(t).seed.value=v),onRandomizeSeed:h[9]||(h[9]=v=>f(t).randomizeSeed())},null,8,["script","can-edit","seed","notice","onAdd","onRemove"]),f(n)?se("",!0):(w(),Y(B0,{key:0}))]),details:T(()=>[A(ei,{title:"Why this step",headline:u.value,formula:f(t).view.explain,rows:d.value},null,8,["headline","formula","rows"]),A(fa,{lines:f(t).pseudocodeLines.value,"active-line":f(t).activeLine.value,source:f(t).sourceCode.value.text,"source-file":f(t).sourceCode.value.file,"active-source-lines":f(t).activeSourceLines.value},null,8,["lines","active-line","source","source-file","active-source-lines"])]),_:1}))}}),ed="algoviz-theme";function MS(){try{return $u(localStorage.getItem(ed))}catch{return ku}}const Vo=L(MS());function Dl(e=!0){if(document.documentElement.setAttribute("data-theme",Vo.value),!!e)try{localStorage.setItem(ed,Vo.value)}catch{}}function ni(){function e(n,s={}){Vo.value=n,Dl(s.persist??!0)}function t(){Dl()}return{theme:Vo,themes:Gr,setTheme:e,initTheme:t}}const jS=["href"],IS=Z({__name:"EmbedBrand",props:{category:{},query:{}},setup(e){const t=e,n=Vr(),s=$(()=>{const{brand:o,...a}=t.query;return n.resolve({name:t.category,query:a}).href});return(o,a)=>(w(),_("a",{href:s.value,target:"_blank",rel:"noopener","data-testid":"embed-brand",class:"pointer-events-auto absolute bottom-2 right-2 rounded-lg border border-line bg-surface/90 px-2 py-1 text-2xs font-medium text-ink-muted shadow-sm transition-colors hover:text-accent"}," Powered by AlgoViz ↗ ",8,jS))}}),RS={key:0,class:"embed-shell relative","data-testid":"embed-shell"},DS=Z({__name:"EmbedView",setup(e){const t=Ur(),n=Vr(),s=$(()=>String(t.params.category??"")),o=$(()=>LS.find(c=>c.name===s.value)),a=$(()=>{var c;return(c=o.value)==null?void 0:c.component});o.value===void 0&&n.replace("/");const r=c=>Su(c)||c==="light"||c==="dark",i=$(()=>t.query.theme);typeof i.value=="string"&&r(i.value)&&ni().setTheme($u(i.value),{persist:!1});const l=$(()=>t.query.brand!=="0");return(c,u)=>a.value?(w(),_("div",RS,[(w(),Y(bc(a.value))),l.value?(w(),Y(IS,{key:0,category:s.value,query:f(t).query},null,8,["category","query"])):se("",!0)])):se("",!0)}}),Rn=[{path:"/sorting",name:"sorting",component:hw,meta:{label:"Sorting",pitch:"Watch bars compare and swap their way into order.",group:"Algorithms",count:Object.keys(Gn).length}},{path:"/searching",name:"searching",component:Cw,meta:{label:"Searching",pitch:"Narrow down a target and see how many probes it takes.",group:"Algorithms",count:Object.keys(ia).length}},{path:"/dp",name:"dp",component:Gk,meta:{label:"DP",pitch:"Fill a table cell by cell and trace the answer back out of it.",group:"Algorithms",count:Object.keys(Zt).length}},{path:"/pathfinding",name:"pathfinding",component:Vw,meta:{label:"Pathfinding",pitch:"Paint walls on a grid and race algorithms to the exit.",group:"Algorithms",count:Object.keys(la).length}},{path:"/bst",name:"bst",component:rx,meta:{label:"BST",pitch:"Insert, search and delete nodes in a binary search tree.",group:"Data structures"}},{path:"/heap",name:"heap",component:_x,meta:{label:"Heap",pitch:"Sift values up and down to keep the heap property.",group:"Data structures"}},{path:"/graph",name:"graph",component:Wx,meta:{label:"Graph",pitch:"Traverse nodes and edges breadth- or depth-first.",group:"Algorithms",count:Object.keys(ca).length}},{path:"/mst",name:"mst",component:F0,meta:{label:"Union-Find & MST",pitch:"Merge disjoint sets, then grow a minimum spanning tree from them.",group:"Algorithms",count:Object.keys(ua).length}},{path:"/hashing",name:"hashing",component:OS,meta:{label:"Hashing",pitch:"Watch keys collide, probe, and rehash as the table fills up.",group:"Data structures",count:Object.keys(pa).length}},{path:"/concurrency",name:"concurrency",component:dk,meta:{label:"Concurrency",pitch:"Find the exact thread interleaving that breaks the invariant.",group:"Systems and sandbox",count:Object.keys(Qs).length}},{path:"/sandbox",name:"sandbox",component:j1,meta:{label:"Sandbox",pitch:"Write your own algorithm and watch it run, safely isolated.",group:"Systems and sandbox"}}],LS=Rn,NS=[{path:"/",name:"landing",component:iy,meta:{label:"Home",pitch:""}},...Rn,{path:"/embed/:category",name:"embed",component:DS,meta:{label:"Embed",pitch:"",embed:!0}},{path:"/:pathMatch(.*)*",redirect:"/"}],td=If({history:hf("/algoviz/preview/claude-stage-first-layout/"),routes:NS,scrollBehavior(e,t,n){return n||(e.path===t.path?!1:{top:0})}}),PS={class:"relative"},FS=["aria-expanded","title"],BS={class:"hidden text-sm font-semibold sm:inline"},HS={class:"sr-only"},VS={class:"px-2 pb-1 pt-2 text-[0.65rem] font-semibold uppercase tracking-wider text-ink-faint"},US=["aria-selected","tabindex","onClick"],zS=["data-theme"],qS={class:"min-w-0 flex-1"},KS={class:"block text-sm font-semibold text-ink"},WS={class:"block truncate text-xs text-ink-muted"},GS={key:0,"aria-hidden":"true",class:"shrink-0 text-accent"},YS=Z({__name:"ThemePicker",setup(e){const{theme:t,themes:n,setTheme:s}=ni(),o=L(!1),a=L(null),r=L(null),i=L(0),l=$(()=>n.find(g=>g.name===t.value)??n[0]),c=$(()=>{const g=[];for(const x of n){const S=g.find(E=>E.label===x.group);S?S.items.push(x):g.push({label:x.group,items:[x]})}return g}),u=$(()=>c.value.flatMap(g=>g.items));function d(g){const x=u.value.length;i.value=(g%x+x)%x,Zn(()=>{var E,O;const S=(E=a.value)==null?void 0:E.querySelectorAll('[role="option"]');(O=S==null?void 0:S[i.value])==null||O.focus()})}function p(){o.value=!o.value,o.value&&d(u.value.findIndex(g=>g.name===t.value))}function h(g=!0){var x;o.value&&(o.value=!1,g&&((x=r.value)==null||x.focus()))}function v(g){s(g),h()}function b(g){switch(g.key){case"ArrowDown":g.preventDefault(),d(i.value+1);break;case"ArrowUp":g.preventDefault(),d(i.value-1);break;case"Home":g.preventDefault(),d(0);break;case"End":g.preventDefault(),d(u.value.length-1);break;case"Escape":g.preventDefault(),h();break}}function y(g){var S,E;const x=g.target;(S=a.value)!=null&&S.contains(x)||(E=r.value)!=null&&E.contains(x)||h(!1)}return Ae(o,g=>{g?document.addEventListener("pointerdown",y):document.removeEventListener("pointerdown",y)}),ta(()=>document.removeEventListener("pointerdown",y)),(g,x)=>(w(),_("div",PS,[m("button",{ref_key:"trigger",ref:r,type:"button",class:"flex h-10 items-center gap-2 rounded-xl border border-line bg-surface px-3 text-ink-muted transition-colors hover:text-accent","aria-haspopup":"listbox","aria-expanded":o.value,title:`Theme: ${l.value.label}`,onClick:p},[x[0]||(x[0]=m("span",{class:"flex gap-0.5","aria-hidden":"true"},[m("i",{class:"h-4 w-1.5 rounded-sm bg-accent"}),m("i",{class:"h-4 w-1.5 rounded-sm bg-tone-probe"}),m("i",{class:"h-4 w-1.5 rounded-sm bg-tone-settled"})],-1)),m("span",BS,j(l.value.label),1),m("span",HS,"Change theme, currently "+j(l.value.label),1)],8,FS),o.value?(w(),_("div",{key:0,ref_key:"listbox",ref:a,role:"listbox","aria-label":"Theme",class:"absolute right-0 z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-line bg-surface-raised p-1.5 shadow-xl",onKeydown:b},[(w(!0),_(ee,null,ce(c.value,S=>(w(),_(ee,{key:S.label},[m("p",VS,j(S.label),1),(w(!0),_(ee,null,ce(S.items,E=>{var O;return w(),_("button",{key:E.name,role:"option",type:"button","aria-selected":E.name===f(t),tabindex:((O=u.value[i.value])==null?void 0:O.name)===E.name?0:-1,class:"flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-surface-alt focus:bg-surface-alt focus:outline-none",onClick:N=>v(E.name)},[m("span",{"data-theme":E.name,class:"flex shrink-0 gap-px overflow-hidden rounded-md border border-line bg-canvas p-1","aria-hidden":"true"},[...x[1]||(x[1]=[m("i",{class:"h-5 w-2 rounded-sm bg-surface"},null,-1),m("i",{class:"h-5 w-2 rounded-sm bg-accent"},null,-1),m("i",{class:"h-5 w-2 rounded-sm bg-tone-probe"},null,-1),m("i",{class:"h-5 w-2 rounded-sm bg-tone-settled"},null,-1)])],8,zS),m("span",qS,[m("span",KS,j(E.label),1),m("span",WS,j(E.blurb),1)]),E.name===f(t)?(w(),_("span",GS,"✓")):se("",!0)],8,US)}),128))],64))),128))],544)):se("",!0)]))}}),XS={key:0,class:"border-b border-line"},JS={class:"mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4"},QS={key:1,class:"border-b border-line","aria-label":"Categories"},ZS={class:"mx-auto max-w-7xl px-4 sm:px-6"},e$={key:0,class:"sr-only"},t$={key:1,class:"mt-10 border-t border-line pt-5 text-xs text-ink-faint"},n$=Z({__name:"App",setup(e){const t=Es(),n=Ur(),s=L(null);return Ae(()=>n.path,async()=>{var a;await Zn();const o=(a=s.value)==null?void 0:a.querySelector('[aria-current="page"]');!o||!s.value||(s.value.scrollLeft=o.offsetLeft-(s.value.clientWidth-o.offsetWidth)/2)},{immediate:!0}),(o,a)=>(w(),_("div",{class:ue(f(t)?"":"min-h-screen")},[f(t)?se("",!0):(w(),_("header",XS,[m("div",JS,[A(f(jn),{to:"/",class:"group flex items-baseline gap-2.5"},{default:T(()=>[...a[0]||(a[0]=[m("span",{class:"font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl"},"AlgoViz",-1),m("span",{"aria-hidden":"true",class:"hidden h-4 w-px bg-line-strong sm:block"},null,-1),m("span",{class:"hidden text-2xs uppercase text-ink-faint sm:inline"}," Algorithm Visualizer ",-1)])]),_:1}),A(YS)])])),f(t)?se("",!0):(w(),_("nav",QS,[m("div",ZS,[m("ul",{ref_key:"tabs",ref:s,class:"av-tabs relative -mb-px flex gap-1 overflow-x-auto"},[(w(!0),_(ee,null,ce(f(Rn),r=>(w(),_("li",{key:r.path,class:"shrink-0"},[A(f(jn),{to:r.path,class:ue(["block whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-semibold transition-colors",f(n).path===r.path?"border-accent text-accent":"border-transparent text-ink-muted hover:border-line-strong hover:text-ink"])},{default:T(()=>{var i;return[D(j((i=r.meta)==null?void 0:i.label),1)]}),_:2},1032,["to","class"])]))),128))],512)])])),m("main",{class:ue(f(t)?"p-3":"mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6")},[f(n).name!=="landing"?(w(),_("h1",e$,j(f(n).meta.label)+" visualizer",1)):se("",!0),A(f(nu)),f(t)?se("",!0):(w(),_("footer",t$," Every algorithm here is a generator that yields a snapshot after each meaningful step — nothing is pre-rendered. "))],2)],2))}});ni().initTheme();const s$=new Set(Rn.map(e=>e.name));xu().trackLastVisited(td,e=>s$.has(e));Eh(n$).use(td).mount("#app");
